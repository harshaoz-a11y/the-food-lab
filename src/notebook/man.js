// The little man.

// The little man from the opening. One drawing with joints; each mood is a pose, a brow, an eye and a mouth.
const LIMB = (x, hand) =>
  `<g class="up"><path class="a1" d="M${x} 103V124"/><g class="lo"><path class="a1" d="M${x} 124V143"/><path class="a2" d="M${x} 124V141"/>${hand}</g><path class="a2" d="M${x} 103V123"/><path class="ink" d="M${x - 6} 125.500L${x + 6} 124" stroke-width="4.200"/></g>`;
export const mini = (mood = "stand", f = 0) => {
  const n = (a, b) => (a + (b - a) * f).toFixed(1);
  return `<svg class="mini ${mood}" style="--sl:${n(6, -4)}deg;--arm:${n(14, 17)}px;--arm2:${n(8.5, 11.5)}px" viewBox="0 0 150 200" aria-hidden="true"><ellipse cx="74" cy="194" rx="36" ry="4.5" fill="#4a7396" opacity=".16"/><g class="all">
<g class="lb"><g class="th"><path class="lg" d="M81 138V158"/><g class="sh"><path class="lg" d="M81 158V182"/><path class="sol" d="M74 183C80 178 88 180 97 187C99 191 97 193 94 193H75Z"/></g></g></g>
<g class="bd"><g class="ab">${LIMB(88, '<circle class="sk" cx="88" cy="147" r="6.5"/><g data-on class="fx-b"><path d="M78 146h22v15h-22z" transform="rotate(100 89 152)" fill="#8a5a34" stroke="#2a1d14" stroke-width="2.4" stroke-linejoin="round"/></g><g data-on class="fx-st"><path transform="rotate(150 88 152)" d="M88 137L92.600 147.500L104 148.500L95.500 156L98 167L88 161L78 167L80.500 156L72 148.500L83.400 147.500Z"/></g>')}</g></g>
<g class="lf"><g class="th"><path class="lg" d="M63 138V158"/><g class="sh"><path class="lg" d="M63 158V182"/><path class="sol" d="M56 183C62 178 70 180 79 187C81 191 79 193 76 193H57Z"/></g></g></g>
<g class="bd"><path class="sk" d="M${n(57, 48)} 91C${n(46, 40)} ${n(100, 97)} ${n(39, 50)} 120 ${n(43, 54)} 141C58 ${n(152, 146)} ${n(97, 82)} ${n(154, 146)} ${n(111, 88)} 140C${n(125, 92)} ${n(125, 122)} ${n(108, 106)} 100 ${n(89, 98)} 91Z"/><path class="ink" d="M${n(46, 54)} 134C60 ${n(144, 139)} ${n(92, 80)} ${n(145, 139)} ${n(113, 88)} ${n(132, 134)}${f < 0.45 ? `M${n(107, 100)} 121l6-2.500` : ``}" stroke-width="2"/><g transform="translate(${n(5, -5)} ${n(0, -1)})"><g class="bis"><path d="M86 104L95 102.500L96.500 114L87 115Z" fill="#cf9648" stroke="#2a1d14" stroke-width="1.800" stroke-linejoin="round"/></g><path class="sk" d="M84.500 110L97.500 108.500L98.500 120L86 121.500Z" stroke-width="2"/></g><g class="ti"${f < 1 ? `` : ` display="none"`}><path class="tie" d="M71 93L79 93L78 101C84 110 86 120 85 129L78 135L72 128C74 118 74 110 73 101Z"/></g><path class="sk" d="M60 90L72 101L75 93L80 101L88 90Z" stroke-width="2.4"/>
<g class="hd"><path class="sk" d="M46 58C42 34 52 16 74 15C94 14 103 27 103 44C104 56 ${n(106, 103)} 66 ${n(105, 101)} 76C${n(102, 97)} ${n(91, 87)} 90 ${n(96, 92)} 74 ${n(96, 92)}C${n(54, 58)} ${n(95, 91)} 48 78 46 58Z"/>
<path class="sol" d="M46 60C38 52 38 38 47 31C46 36 49 37 53 35C50 41 53 43 57 42C54 47 56 50 58 51C54 53 53 57 54 62C52 60 48 60 46 60Z"/><path class="ink hr" d="M56 20C53 12 58 6 67 6M66 16C65 8 73 3 81 6M75 15C76 9 82 7 87 10" stroke-width="2.2"/><path class="ink" d="M42 34l-6-5M40 42l-7-1M41 51l-6 3" stroke-width="2.2"/>
<path class="sk" d="M58 56C52 50 46 56 49 64C51 71 59 72 60 66" stroke-width="2.6"/><path class="ink" d="M60 53L75 49" stroke-width="2.4"/>
<ellipse class="sk" cx="85" cy="48" rx="10.500" ry="11" stroke-width="2.6"/><path class="sk" d="M99 40C104 38 108 43 107 49C106 54 102 56 99 54" stroke-width="2.6"/>
<g class="hb"${f < 1 ? ` display="none"` : ``}><path d="M50 30C64 22 88 21 101 27" fill="none" stroke="#2a1d14" stroke-width="11"/><path d="M51 30C64 22 88 21 100 27" fill="none" stroke="#c02c18" stroke-width="7"/><path d="M50 28L33 24L38 32L30 40L50 33Z" fill="#c02c18" stroke="#2a1d14" stroke-width="2" stroke-linejoin="round"/></g><g class="eyes"><g data-on class="e1"><circle class="sol" cx="88" cy="48" r="2.600"/><circle class="sol" cx="102.500" cy="47" r="2"/></g><g data-on class="e2"><circle class="sol" cx="87" cy="52" r="2.600"/><circle class="sol" cx="102" cy="51" r="2"/><path class="ink" d="M76 46C80 43 90 43 94 47" stroke-width="2.200"/></g><g data-on class="e3"><circle class="sol" cx="88" cy="49" r="3.800"/><circle class="sol" cx="102.500" cy="48" r="3"/></g><g data-on class="e4"><path class="ink" d="M80 51C82 45 89 45 91 51M100 50C101 46 104 46 105 50" stroke-width="2.800"/></g><g data-on class="e5"><circle class="sol" cx="81" cy="49" r="2.800"/><circle class="sol" cx="101" cy="48" r="2.200"/><path class="ink" d="M75 45H95M99 43.500H107" stroke-width="2.600"/></g></g>
<path class="sk" d="M95 51C101 45 125 49 126 60C126 70 110 71 101 66"/>
<path class="ink br" d="M76 35C81 30 89 30 94 34M99 34C102 31 106 31 109 34" stroke-width="4"/>
<path data-on class="m2 ink" d="M94 88C97 85 101 85 104 87" stroke-width="2.800"/><path data-on class="m3 sol" d="M94 84a5 6 0 1 0 10 0a5 6 0 1 0-10 0Z"/><path data-on class="m4" d="M88 79C91 96 109 94 111 77Z" fill="#8d2417" stroke="#2a1d14" stroke-width="2.600" stroke-linejoin="round"/><g data-on class="m5"><path class="ink" d="M92 88C95 85 97 90 100 87S105 90 108 86" stroke-width="2.800"/></g>
<g class="ms"><path class="sol" d="M84 71C89 63 99 63 104 68C110 65 118 68 119 75C120 82 118 88 114 86C112 83 108 81.500 104 81.500C98 82 94 89 88 90C81 91 80 80 84 71Z"/><path d="M90 73L86 83M97 70.500L94 79M104 71V77M112 71.500L114.500 80" fill="none" stroke="#fdfeff" stroke-width="1.300" stroke-linecap="round" opacity=".75"/></g></g>
<g class="af">${LIMB(57, '<circle class="sk" cx="57" cy="147" r="6.500"/><path class="ink" d="M52 138h10" stroke-width="5"/><circle cx="57" cy="138" r="2" fill="#fdfeff"/>')}</g></g></g>
<g data-on class="fx-s" fill="#7fb3c9" stroke="#2a1d14" stroke-width="1.800"><path d="M34 28C28 36 30 41 34 41S40 36 34 28Z"/><path d="M24 46C19 53 20 57 24 57S29 53 24 46Z"/><path d="M120 22C115 29 116 33 120 33S125 29 120 22Z"/></g>
<text data-on class="fx-q" x="116" y="24" font-family="IM Fell Double Pica,serif" font-size="40" fill="#c02c18">?</text>
<g data-on class="fx-n"><path class="ink" d="M22 40V18L36 14V34" stroke-width="2.800"/><ellipse class="sol" cx="18" cy="41" rx="5" ry="4"/><ellipse class="sol" cx="32" cy="36" rx="5" ry="4"/><path class="ink" d="M130 30V10" stroke-width="2.800" style="stroke:#c02c18"/><ellipse cx="126" cy="31" rx="5" ry="4" fill="#c02c18"/></g>
<g data-on class="fx-c" fill="#8a5a34"><circle cx="112" cy="90" r="2.400"/><circle cx="119" cy="98" r="1.800"/><circle cx="106" cy="101" r="1.600"/></g></svg>`;
};
// There is only one of him: he runs out when you scroll on, and runs in wherever you go next.
// says: "place:mood" -> his line. fit: how fit he is in each place, 0 to 1.
export const cast = (says, fit, still) => {
  const crew = { whom: null, ready: false };
  const lads = {};
  const speak = (L, t) => {
    if (t === undefined || t === L.t) return;
    L.t = t;
    L.q.classList.remove("on");
    clearTimeout(L.w);
    if (t)
      L.w = setTimeout(
        () => {
          L.q.textContent = t;
          void L.q.offsetWidth;
          L.q.classList.add("on");
          if (!still) {
            L.s.classList.add("talk");
            setTimeout(() => L.s.classList.remove("talk"), 1150);
          }
        },
        still ? 0 : 350,
      );
  };
  const mood = (k, m, t) => {
    const L = lads[k];
    if (!L) return;
    L.m = m;
    L.say = t === undefined ? says[k + ":" + m] : t;
    if (L.in) {
      L.s.setAttribute("class", "mini " + m);
      speak(L, L.say);
    }
  };
  document.querySelectorAll(".lad").forEach((e) => {
    const k = e.dataset.k;
    e.innerHTML = `<div class="bod">${mini("stand", fit[k])}</div><p class="mut"></p>`;
    lads[k] = {
      k,
      e,
      b: e.firstChild,
      q: e.lastChild,
      s: e.querySelector("svg"),
      m: e.dataset.m,
      say: says[k + ":" + e.dataset.m],
      in: false,
      id: 0,
    };
    new IntersectionObserver((a) => e.classList.toggle("off", !a[a.length - 1].isIntersecting)).observe(e);
  });
  const land = (L) => {
    L.in = true;
    mood(L.k, L.m, L.say);
    const f = fit[L.k];
    if (!still)
      L.b.animate(
        f > 0.6
          ? [
              { transform: "none" },
              { transform: "translateY(3px) scale(1.05,.93)", offset: 0.2 },
              { transform: "translateY(-20px)", offset: 0.55 },
              { transform: "translateY(2px) scale(1.05,.95)", offset: 0.88 },
              { transform: "none" },
            ]
          : [{ transform: "none" }, { transform: "translateY(4px) scale(1.06,.93)" }, { transform: "none" }],
        { duration: f > 0.6 ? 520 : 260 },
      );
    if (!still && f && f < 0.6) {
      L.s.classList.add("puff");
      setTimeout(() => L.s.classList.remove("puff"), f < 0.2 ? 2600 : 1100);
    }
    if (L.then) {
      L.then();
      L.then = null;
    }
  };
  const dash = (L, right, out) => {
    const r = L.e.getBoundingClientRect(),
      far = (right ? innerWidth - r.left + 16 : -(r.right + 16)) / (r.width / L.e.offsetWidth || 1),
      A = { transform: `translateX(${far}px)` },
      B = { transform: "none" };
    L.s.setAttribute("class", "mini run");
    return L.b.animate(out ? [B, A] : [A, B], {
      duration: Math.min(2500, Math.max(700, Math.abs(far) * (out ? 2.2 : 3.1))) * (1.25 - 0.5 * fit[L.k]),
      easing: out ? "cubic-bezier(.5,.2,.8,.8)" : "cubic-bezier(.35,.35,.7,1)",
      fill: out ? "forwards" : "none",
    });
  };
  const come = (L, pop) => {
    const id = ++L.id,
      r = L.e.getBoundingClientRect(),
      right = !pop && L.k != "hero" && !L.e.classList.contains("mill") && r.left + r.width / 2 > innerWidth / 2;
    L.b.getAnimations().forEach((a) => a.cancel());
    L.e.classList.toggle("flip", right);
    L.e.classList.add("here");
    // on the treadmill he is already running
    if (still || L.e.classList.contains("mill")) return land(L);
    const a = pop
      ? L.b.animate(
          [
            { transform: "scale(.3)", opacity: 0 },
            { transform: "scale(1.12,.94)", opacity: 1, offset: 0.7 },
            { transform: "none" },
          ],
          { duration: 520, easing: "ease-out" },
        )
      : dash(L, right);
    a.onfinish = () => id == L.id && land(L);
  };
  const leave = (L) => {
    const id = ++L.id,
      r = L.e.getBoundingClientRect(),
      seenNow = r.bottom > 0 && r.top < innerHeight && L.e.classList.contains("here");
    L.in = false;
    speak(L, "");
    L.t = "";
    const gone = () => {
      if (id == L.id) {
        L.e.classList.remove("here", "flip");
        L.b.getAnimations().forEach((a) => a.cancel());
      }
    };
    if (!seenNow || still) return (gone(), 0);
    L.e.classList.remove("flip");
    dash(L, true, true).onfinish = gone;
    return 650;
  };
  let pend;
  const go = (k) => {
    if (k == crew.whom) return;
    const old = lads[crew.whom],
      L = lads[k];
    crew.whom = k;
    clearTimeout(pend);
    const w = old ? leave(old) : 0;
    pend = setTimeout(
      () => come(L, k == "hero" && !w && L.first !== false && ((L.first = false), true)),
      Math.max(w, L.e.dataset.wait && !L.met ? +L.e.dataset.wait : 250),
    );
    L.met = true;
  };
  const where = () => {
    if (still) return;
    let best = null,
      bd = 1e9,
      cd = 1e9;
    for (const k in lads) {
      if (k == "hero" && !crew.ready) continue;
      const r = lads[k].e.getBoundingClientRect(),
        c = (r.top + r.height / 2) / innerHeight;
      if (!r.width) continue; // not on this size of screen
      if (c < (lads[k].e.dataset.top ? 0 : 0.05) || c > (k == "end" || k == "hero" ? 1.02 : 0.9)) continue;
      const d = Math.abs(c - 0.45);
      if (k == crew.whom) cd = d;
      if (d < bd) {
        bd = d;
        best = k;
      }
    }
    if (best && best != crew.whom && bd < cd - 0.14) go(best);
  };
  let wq = false;
  addEventListener(
    "scroll",
    () => {
      if (!wq) {
        wq = true;
        requestAnimationFrame(() => {
          wq = false;
          where();
        });
      }
    },
    { passive: true },
  );
  setInterval(where, 700);
  // he gets fitter while you watch
  const shape = (k, f) => {
    const L = lads[k],
      t = document.createElement("template");
    if (f == fit[k]) return;
    fit[k] = f;
    t.innerHTML = mini("stand", f);
    L.s.replaceWith(t.content.firstChild);
    L.s = L.b.firstChild;
    if (!still && L.in)
      L.b.animate([{ transform: "none" }, { transform: "translateY(-12px)" }, { transform: "none" }], 380);
  };
  return Object.assign(crew, { lads, mood, come, leave, where, shape });
};
