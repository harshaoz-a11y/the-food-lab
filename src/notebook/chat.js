// The phone: two questions, a day, a time and where to send the link. The WhatsApp bot keeps the calendar,
// so a time booked there or here is gone from both. The booking emails harsha@thefoodlab.in by itself.
const BOT = "https://foodlab-whatsapp.harshaoz.workers.dev/web/";
const MAIL = "harsha@thefoodlab.in";

export const chat = (still) => {
  const $ = (i) => document.getElementById(i);
  const tel = $("tel"),
    box = $("msgs"),
    chips = $("chips"),
    inp = $("say1"),
    go = $("wr1").querySelector("button"),
    got = {};
  let step = "",
    days,
    calendar;

  const put = (t, c = "") => {
    const p = document.createElement("p");
    p.className = "m " + c;
    p.textContent = t;
    box.append(p);
    box.scrollTop = box.scrollHeight;
    return p;
  };
  const wait = (t) => new Promise((r) => setTimeout(r, still ? 0 : t));
  const dots = () => {
    const d = put("", "dots");
    d.innerHTML = "<i></i><i></i><i></i>";
    return d;
  };
  const say = async (...lines) => {
    for (const s of lines) {
      await wait(250);
      const d = dots();
      await wait(550);
      d.remove();
      put(s);
    }
  };
  // What can be answered now: chips to tap, words to write, or only one of the two.
  const offer = (list, write) => {
    const typing = document.activeElement == inp;
    chips.replaceChildren(
      ...list.map(([value, label]) => {
        const b = document.createElement("button");
        b.type = "button";
        b.value = value;
        b.textContent = label;
        return b;
      }),
    );
    inp.disabled = go.disabled = !write;
    inp.placeholder = write || (step == "day" ? "tap a day" : step == "time" ? "tap a time" : "");
    inp.autocomplete = step == "name" ? "given-name" : step == "contact" ? "tel" : "off";
    if (write && list.length == 0 && step != "") inp.focus({ preventScroll: true });
    else if (!write && typing && chips.firstChild) chips.firstChild.focus({ preventScroll: true });
    box.scrollTop = box.scrollHeight;
  };
  const same = (...a) => a.map((x) => [x, x]);

  const ask = async (s) => {
    step = "";
    offer([], s == "contact" ? " " : ""); // the keyboard stays up between the name and the number
    if (s == "stuck") {
      await say("Hi. A few taps and your free call is booked.", "First: what’s the part that never quite works?");
      step = s;
      offer(same("4 pm", "Weekends", "Dinner at ten", "I get bored"), "or write here");
    } else if (s == "tried") {
      await say("Ah. That one.", "And what have you already tried?");
      step = s;
      offer(same("Everything", "Keto, twice", "An app", "Nothing yet"), "or write here");
    } else if (s == "day") {
      if (!days) {
        await say("No judgement. Let me look at the diary.");
        const d = dots();
        days = await calendar;
        d.remove();
        if (!days) return sorry("The diary isn’t opening just now.");
      }
      if (!days.length) return sorry("The next two weeks are full.");
      await say("Which day suits you?");
      step = s;
      offer(days.map((d) => [d.date, d.label.replace(",", "")]));
    } else if (s == "time") {
      const d = days.find((x) => x.date == got.date);
      const away = new Date().getTimezoneOffset() != -330;
      await say(away ? "What time? These are in India time." : "And what time?");
      step = s;
      offer([...d.times.map((t) => [t.at, t.label.toLowerCase()]), ["", "another day"]]);
    } else if (s == "name") {
      await say("Good. What should we call you?");
      step = s;
      offer([], "your name");
    } else if (s == "contact") {
      await say(`Last one, ${got.name}. Where should we send the call link: WhatsApp or email?`);
      fine("Used only to arrange your call.");
      step = s;
      offer([], "number or email");
    }
  };
  const fine = (t) => {
    const f = document.createElement("p");
    f.className = "fine";
    f.textContent = t;
    box.append(f);
  };

  const send = async () => {
    step = "";
    offer([], "");
    const d = dots();
    let r;
    try {
      const q = await fetch(BOT + "book", {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(got),
        signal: AbortSignal.timeout(15000),
      });
      r = await q.json();
    } catch {
      r = {};
    }
    d.remove();
    if (r.ok) return thanks();
    if (r.why == "taken" && r.days) {
      days = r.days;
      got.time = "";
      await say("Someone just took that time, sorry. These are still open.");
      return ask("day");
    }
    if (r.why == "contact") {
      got.contact = "";
      return again();
    }
    sorry("That didn’t go through, sorry.", true);
  };

  const again = async () => {
    step = "";
    await say("That doesn’t look like a number or an email. Once more?");
    step = "contact";
    offer([], "number or email");
  };

  const thanks = () => {
    window.gtag && window.gtag("event", "fit_call_booked", { location: "fit_call_chat" });
    const d = days.find((x) => x.date == got.date);
    const el = (tag, c, t) => {
      const e = document.createElement(tag);
      e.className = c;
      e.textContent = t;
      return e;
    };
    const h = el("h2", "", `Thank you, ${got.name}.`),
      w = el("p", "when", d.label.replace(",", ""));
    h.tabIndex = -1;
    w.append(el("span", "", d.times.find((t) => t.at == got.time).label.toLowerCase()));
    w.insertAdjacentHTML(
      "beforeend",
      '<svg viewBox="0 0 260 84" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M36 15C96 -1 236 -4 254 32C268 72 150 85 74 80C2 76 -10 36 30 16C84 -6 178 -3 226 7"/></svg>',
    );
    const t = el("div", "thanks", "");
    t.append(h, w, el("p", "", "Twenty minutes, free."), el("p", "", "We’ll send the call link to"), el("p", "to", got.contact.replace("@", "\u200b@")));
    box.replaceChildren(t);
    tel.classList.add("over");
    h.focus({ preventScroll: true });
  };

  // Only when booking here is not possible: the same answers, ready in an email.
  const sorry = async (t, retry) => {
    await say(t);
    const line = (k, v) => (v ? `${k}: ${v}\n` : "");
    const a = document.createElement("a");
    a.className = "do";
    a.textContent = "Send it by email";
    a.href =
      `mailto:${MAIL}?subject=${encodeURIComponent("Book my free 20-min Fit Call")}&body=` +
      encodeURIComponent(
        "Hi Food Lab, I'd like to book a free 20-minute Fit Call.\n\n" +
          line("The part that never quite works", got.stuck) +
          line("What I've tried before", got.tried) +
          line("Day and time", got.time && `${got.date}, ${got.time} IST`) +
          line("Name", got.name) +
          line("Reach me at", got.contact),
      );
    box.append(a);
    if (!retry) return tel.classList.add("over");
    step = "retry";
    offer([["", "Try again"]], "");
  };

  const reply = (value, label = value) => {
    value = value.trim();
    const s = step;
    if (!s || (!value && s != "time" && s != "retry")) return;
    inp.value = "";
    if (s == "retry") {
      box.querySelector(".do")?.remove();
      return send();
    }
    put(label.trim(), "you");
    if (s == "stuck") got.stuck = value;
    if (s == "tried") got.tried = value;
    if (s == "day") got.date = value;
    if (s == "time" && !value) return ask("day");
    if (s == "time") got.time = value;
    if (s == "name") got.name = value.slice(0, 60);
    if (s == "contact") {
      const n = value.replace(/\D/g, "").replace(/^0+/, "");
      const ok = /^\S+@\S+\.\S+$/.test(value) || (/^[+\d\s().-]+$/.test(value) && n.length > 9 && n.length < 16);
      if (!ok) return again();
      got.contact = value;
    }
    // After a time was taken by someone else, the name and number are already here.
    if (s == "contact" || (s == "time" && got.contact)) return send();
    ask({ stuck: "tried", tried: "day", day: "time", time: "name", name: "contact" }[s]);
  };
  $("wr1").onsubmit = (e) => {
    e.preventDefault();
    reply(inp.value);
  };
  chips.onclick = (e) => {
    const b = e.target.closest("button");
    b && reply(b.value, b.textContent);
  };

  const fit = () => tel.style.setProperty("--vh", (window.visualViewport ? visualViewport.height : innerHeight) + "px");
  window.visualViewport &&
    visualViewport.addEventListener("resize", () => {
      fit();
      box.scrollTop = box.scrollHeight;
    });
  const ring = () => {
    const d = new Date();
    $("telt").textContent =
      `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")} ${d.getHours() < 12 ? "am" : "pm"}`;
    fit();
    tel.showModal();
    if (matchMedia("(hover:hover)").matches && !inp.disabled && !tel.classList.contains("over")) inp.focus();
    else $("telx").focus();
    // Closed halfway and opened again, the chat is where it was left.
    if (calendar) return;
    calendar = fetch(BOT + "times", { signal: AbortSignal.timeout(12000) })
      .then((r) => r.json())
      .then((r) => r.days)
      .catch(() => null);
    ask("stuck");
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a && /Fit Call/.test(a.textContent) && !tel.contains(a) && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      ring();
    }
  });
  $("telx").onclick = () => tel.close();
  tel.addEventListener("click", (e) => {
    if (e.target == tel) tel.close();
  });
};
