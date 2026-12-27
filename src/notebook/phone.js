// The phone on the page: what is said, what can be tapped or written, and the thank you at the end.
// The Fit Call (chat.js) and the Protein 11 order (order.js) each hold their own.
export const BOT = "https://foodlab-whatsapp.harshaoz.workers.dev/web/";
export const MAIL = "harsha@thefoodlab.in";

export const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);
export const isNumber = (v) => {
  const n = v.replace(/\D/g, "").replace(/^0+/, "");
  return /^[+\d\s().-]+$/.test(v) && n.length > 9 && n.length < 16;
};
export const get = (path) =>
  fetch(BOT + path, { signal: AbortSignal.timeout(12000) })
    .then((r) => r.json())
    .catch(() => null);
export const post = (path, body) =>
  fetch(BOT + path, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  })
    .then((r) => r.json())
    .catch(() => ({}));
export const line = (k, v) => (v ? `${k}: ${v}\n` : "");

export const phone = (tel, still, { link, hash, begin, reply }) => {
  const box = tel.querySelector(".msgs"),
    chips = tel.querySelector(".chips"),
    form = tel.querySelector(".wr1"),
    inp = form.querySelector("input"),
    go = form.querySelector("button"),
    shut = tel.querySelector(".x");
  let begun = false;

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
  // Dots while something is fetched.
  const during = async (p) => {
    const d = dots();
    const r = await p;
    d.remove();
    return r;
  };
  // What can be answered now: chips to tap, words to write, or only one of the two.
  const offer = (list, write, { hint = "", fill = "off", focus = false } = {}) => {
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
    inp.placeholder = write || hint;
    inp.autocomplete = fill;
    if (write && focus) inp.focus({ preventScroll: true });
    else if (!write && typing && chips.firstChild) chips.firstChild.focus({ preventScroll: true });
    box.scrollTop = box.scrollHeight;
  };
  const fine = (t) => {
    const f = document.createElement("p");
    f.className = "fine";
    f.textContent = t;
    box.append(f);
  };
  const mail = (subject, body) => {
    const a = document.createElement("a");
    a.className = "do";
    a.textContent = "Send it by email";
    a.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return a;
  };
  // One clear thing to press, under the last message.
  const press = (t, then) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "do";
    b.textContent = t;
    b.onclick = () => {
      b.remove();
      then();
    };
    box.append(b);
    box.scrollTop = box.scrollHeight;
    b.focus({ preventScroll: true });
  };
  // The bot has it but could not email it: the visitor's own email carries it, then the thank you.
  const carry = async (a, then) => {
    await say("Almost there. One tap to email it to us.");
    a.onclick = () => setTimeout(then, 600);
    box.append(a);
    box.scrollTop = box.scrollHeight;
    a.focus({ preventScroll: true });
  };
  const over = () => tel.classList.add("over");
  // Thank you, what was agreed circled in red, and where the answer will go.
  const thanks = (name, [first, second], lines, end) => {
    const el = (tag, c, t) => {
      const e = document.createElement(tag);
      e.className = c;
      e.textContent = t;
      return e;
    };
    const h = el("h2", "", `Thank you, ${name}.`),
      w = el("p", "when", first),
      t = el("div", "thanks", "");
    h.tabIndex = -1;
    w.append(el("span", "", second));
    w.insertAdjacentHTML(
      "beforeend",
      '<svg viewBox="0 0 260 84" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M36 15C96 -1 236 -4 254 32C268 72 150 85 74 80C2 76 -10 36 30 16C84 -6 178 -3 226 7"/></svg>',
    );
    t.append(h, w, ...lines.map((x) => el("p", "", x)), el("p", "to", end.replace("@", "\u200b@")));
    box.replaceChildren(t);
    over();
    h.focus({ preventScroll: true });
  };

  form.onsubmit = (e) => {
    e.preventDefault();
    reply(inp.value, inp.value, () => (inp.value = ""));
  };
  chips.onclick = (e) => {
    const b = e.target.closest("button");
    b && reply(b.value, b.textContent, () => (inp.value = ""));
  };

  const fit = () => tel.style.setProperty("--vh", (window.visualViewport ? visualViewport.height : innerHeight) + "px");
  window.visualViewport &&
    visualViewport.addEventListener("resize", () => {
      fit();
      box.scrollTop = box.scrollHeight;
    });
  const ring = () => {
    const d = new Date();
    tel.querySelector(".top span").textContent =
      `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")} ${d.getHours() < 12 ? "am" : "pm"}`;
    fit();
    tel.showModal();
    if (matchMedia("(hover:hover)").matches && !inp.disabled && !tel.classList.contains("over")) inp.focus();
    else shut.focus();
    // Closed halfway and opened again, the chat is where it was left.
    if (begun) return;
    begun = true;
    begin();
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a && link.test(a.textContent) && !tel.contains(a) && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      ring();
    }
  });
  // A link straight to this chat, such as the brochure's QR code: the page's address ends in the hash.
  const opened = () => hash && location.hash == hash && !tel.open && ring();
  setTimeout(opened); // after the caller has its handle on this phone
  addEventListener("hashchange", opened);
  shut.onclick = () => tel.close();
  tel.addEventListener("click", (e) => {
    if (e.target == tel) tel.close();
  });
  return { put, say, offer, during, fine, mail, press, carry, over, thanks, box };
};
