// The phone: two questions, then the visitor's own email app. Nothing is sent from this page.
export const chat = (still) => {
  const $ = (i) => document.getElementById(i);
  const tel = $("tel"),
    box = $("msgs"),
    inp = $("say1"),
    ASK = [
      ["Hi. No forms here, just two questions.", "What’s the part that never quite works?"],
      ["Ah. That one.", "And what have you already tried?"],
      ["No judgement. That’s enough to start."],
    ],
    CH = [
      ["4 pm", "Weekends", "Dinner at ten", "I get bored"],
      ["Everything", "Keto, twice", "An app", "Nothing yet"],
    ];
  let q = 0,
    ans = [],
    busy = [];
  const put = (t, c = "") => {
    const p = document.createElement("p");
    p.className = "m " + c;
    p.textContent = t;
    box.append(p);
    box.scrollTop = box.scrollHeight;
    return p;
  };
  const wait = (f, t) => busy.push(setTimeout(f, still ? 0 : t));
  const talk = () => {
    const L = ASK[q],
      n = q;
    $("chips").innerHTML = "";
    let t = 250;
    L.forEach((s, i) => {
      wait(() => {
        const d = put("", "dots");
        d.innerHTML = "<i></i><i></i><i></i>";
        wait(() => {
          d.remove();
          put(s);
          if (i == L.length - 1) n < 2 ? opts(n) : done();
        }, 700);
      }, t);
      t += 1150;
    });
  };
  const opts = (n) => {
    $("chips").innerHTML = CH[n].map((c) => `<button type="button">${c}</button>`).join("");
    box.scrollTop = box.scrollHeight;
  };
  const done = () => {
    tel.classList.add("over");
    const a = document.createElement("a");
    a.className = "do";
    a.textContent = "Send it from your email";
    a.href =
      "mailto:harsha@thefoodlab.in?subject=" +
      encodeURIComponent("Book my free 20-min Fit Call") +
      "&body=" +
      encodeURIComponent(
        `Hi Food Lab, I'd like to book a free 20-minute Fit Call.\n\nThe part that never quite works: ${ans[0]}\nWhat I've tried before: ${ans[1]}`,
      );
    const f = document.createElement("p");
    f.className = "fine";
    f.textContent = "Your email opens with this written in. Nothing goes until you send it. Free, 20 minutes.";
    box.append(a, f);
    box.scrollTop = box.scrollHeight;
    a.focus({ preventScroll: true });
  };
  const reply = (t) => {
    t = t.trim();
    if (!t || q > 1 || ans.length > q) return;
    ans.push(t);
    put(t, "you");
    inp.value = "";
    q++;
    talk();
  };
  $("wr1").onsubmit = (e) => {
    e.preventDefault();
    reply(inp.value);
  };
  $("chips").onclick = (e) => {
    const b = e.target.closest("button");
    b && reply(b.textContent);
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
    busy.forEach(clearTimeout);
    busy = [];
    q = 0;
    ans = [];
    box.innerHTML = "";
    inp.value = "";
    tel.classList.remove("over");
    fit();
    tel.showModal();
    if (matchMedia("(hover:hover)").matches) inp.focus();
    else $("telx").focus();
    talk();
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
