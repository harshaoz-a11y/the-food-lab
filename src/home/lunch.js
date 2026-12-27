// The opening. He asks where to begin; the answer is already on his plate.
// Red dots of iron leave his lunch. What happens around the lunch decides how many reach him.
const NS = "http://www.w3.org/2000/svg";
// percent of the drawing: desktop, then phone
const AT = {
  meal: [[71, 25], [62, 33]],
  way: [[43, 45], [46, 62]],
  cup: [[71, 78], [73, 78]],
  from: [[61, 31], [48, 37]],
  bend: [[44, 28], [46, 70]],
  him: [[19, 69], [27, 81]],
  iron: [[38, 63], [75, 57]],
  noon: [[92, 41], [84, 50]],
  two: [[88, 78], [73, 91]],
};
// what he says, how he looks, how much gets through, how long we stay
const TELL = [
  { cap: "I eat well. Nothing changes.", mood: "think", say: "" },
  { cap: "Good ingredients.", mood: "think", say: "Every day at one.", ms: 2600 },
  { cap: "Little gets through.", mood: "sad", say: "", gets: 0.2, life: 0.4, ms: 4000 },
  { cap: "Lime helps.", mood: "wow", say: "", gets: 0.88, life: 1, ms: 3700 },
  { cap: "Tea gets in the way.", mood: "guilty", say: "Not the tea.", gets: 0.88, life: 0.5, ms: 3700 },
  { cap: "An hour apart, it doesn’t.", mood: "relief", say: "That’s all?", gets: 0.88, life: 1, ms: 3900 },
  { cap: "Same ingredients. Better interactions.", mood: "relief", say: "Deal.", gets: 0.88, life: 1 },
];
const CUP = {
  tea: ["tea at two", "I’m a coffee person", "Same ingredients. Better interactions.", "Deal."],
  coffee: ["coffee at noon", "Back to tea", "Coffee goes an hour before.", "Noon it is."],
};

export const lunch = ({ art, crew, still }) => {
  const $ = (i) => document.getElementById(i),
    { lads, mood, leave, where } = crew,
    phone = matchMedia("(max-width:820px)"),
    hero = $("hero"),
    web = $("web"),
    cap = $("cap"),
    start = $("start"),
    him = lads.hero;

  web.innerHTML =
    `<svg class="l-air"><g class="l-hour"><path/><g class="l-clock"><circle r="15"/><path class="l-hh" d="M0 0V-6"/><path class="l-mh" d="M0 0V-10"/></g></g><g class="l-dots"></g></svg>` +
    `<div class="l-meal">${art.rice}${art.dal}</div><div class="l-lime">${art.lime}<i></i><i></i><i></i></div>` +
    `<div class="l-cup met"><span class="l-tea">${art.tea}</span><span class="l-coffee">${art.coffee}</span></div>` +
    `<p class="pen l-iron">iron, for energy</p><p class="pen l-noon">lunch at one</p><p class="pen l-two"></p>`;
  const el = (c) => web.querySelector(".l-" + c),
    swap = document.createElement("button");
  swap.id = "swap";
  swap.type = "button";
  web.after(swap);

  let step = 0,
    drink = "tea",
    clock,
    nudge,
    say;
  const pt = (k) => {
    // the lime keeps close to the plate, however wide the page is
    if (k == "lime") {
      const [x, y] = pt("meal"),
        w = el("meal").offsetWidth,
        half = el("lime").offsetWidth / 2;
      return [Math.min(x + w * 0.5 + half * 0.95, web.clientWidth - half + 6), y - (phone.matches ? 54 : 44)];
    }
    const [x, y] = AT[k][+phone.matches];
    return [(x * web.clientWidth) / 100, (y * web.clientHeight) / 100];
  };
  const place = () => {
    for (const k of ["meal", "lime", "iron", "noon", "two"]) {
      const [x, y] = pt(k);
      el(k).style.left = x + "px";
      el(k).style.top = y + "px";
    }
    const [x, y] = pt(step == 4 ? "way" : "cup");
    el("cup").style.left = "0";
    el("cup").style.setProperty("--at", `${x}px,${y}px`);
    const [X, Y] = pt("two");
    swap.style.left = X + "px";
    swap.style.top = Y + (phone.matches ? 24 : 27) + "px";
    const a = pt("meal"),
      b = pt("cup"),
      m = el("meal").offsetHeight * 0.47,
      c = el("cup").offsetHeight * 0.52,
      top = a[1] + m,
      end = b[1] - c;
    el("hour").firstChild.setAttribute("d", `M${a[0]} ${top}Q${(a[0] + b[0]) / 2 + 5} ${(top + end) / 2} ${b[0]} ${end}`);
    el("clock").setAttribute("transform", `translate(${(a[0] + b[0]) / 2 + 2} ${(top + end) / 2})`);
  };

  // the iron: a dot leaves the plate, and either reaches him, drops away, or is caught by the cup
  const dots = [];
  let gets = 0,
    due = 0,
    running = false,
    seen = false,
    last = 0,
    n = 0;
  const G = el("dots");
  for (let i = 0; i < 30; i++) {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("opacity", 0);
    G.append(c);
    dots.push({ c, on: false });
  }
  const fly = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    due -= dt;
    const [a, q, b] = [pt("from"), pt("bend"), pt("him")],
      r = phone.matches ? 3.6 : 4.6;
    if (gets && due <= 0) {
      const d = dots.find((e) => !e.on);
      due = 0.13;
      if (d) {
        n++;
        // an even spread, so the difference is always easy to see
        const lucky = (n * 0.618) % 1 < gets;
        Object.assign(d, {
          on: true,
          t: 0,
          v: 0.46 + ((n * 0.37) % 1) * 0.1,
          off: (((n * 0.71) % 1) - 0.5) * (phone.matches ? 22 : 34),
          quits: lucky ? 2 : 0.24 + ((n * 0.83) % 1) * 0.4,
          y: 0,
          vy: 0,
        });
      }
    }
    let busy = gets > 0;
    for (const d of dots) {
      if (!d.on) continue;
      busy = true;
      if (d.t < d.quits) d.t += dt * d.v;
      else {
        d.vy += 260 * dt;
        d.y += d.vy * dt;
      }
      const t = Math.min(1, d.t),
        u = 1 - t,
        spread = d.off * Math.sin(Math.PI * Math.min(1, t * 1.05)),
        x = u * u * a[0] + 2 * u * t * q[0] + t * t * b[0],
        y = u * u * a[1] + 2 * u * t * q[1] + t * t * b[1] + spread + d.y,
        caught = step == 4 && t > 0.47 && t < 0.6 && !d.y,
        o = d.y ? Math.max(0, 1 - d.y / 60) : Math.min(1, t * 9, (1 - t) * 14 + 0.02);
      d.c.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      d.c.setAttribute("r", r);
      d.c.setAttribute("opacity", caught ? 0 : (o * 0.92).toFixed(2));
      if (caught || t >= 1 || o <= 0) {
        d.on = false;
        d.c.setAttribute("opacity", 0);
      }
    }
    if (busy && seen) requestAnimationFrame(fly);
    else running = false;
  };
  const flow = () => {
    if (still || running || !seen) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(fly);
  };

  const write = (t, quiet) => {
    if (cap.textContent == t) return;
    clearTimeout(say);
    if (quiet) return void (cap.textContent = t);
    cap.classList.add("out");
    say = setTimeout(() => {
      cap.textContent = t;
      cap.classList.remove("out");
    }, 330);
  };
  const pour = (d) => {
    drink = d;
    web.dataset.drink = d;
    el("two").textContent = CUP[d][0];
    swap.textContent = CUP[d][1];
  };
  const tell = (i, quiet) => {
    step = i;
    const s = TELL[i];
    clearTimeout(clock);
    clearTimeout(nudge);
    web.dataset.step = i;
    hero.classList.toggle("seen", i > 0);
    hero.classList.toggle("told", i == 6);
    for (const [k, from] of [["meal", 1], ["lime", 3], ["cup", 4], ["noon", 5], ["two", 5], ["hour", 5]])
      el(k).classList.toggle("on", i >= from);
    el("iron").classList.toggle("on", i == 2 || i == 3);
    el("meal").classList.toggle("met", i > 2);
    el("lime").classList.toggle("met", i > 2);
    gets = s.gets || 0;
    him.e.style.setProperty("--life", s.life ?? 0.6);
    if (i < 4) pour("tea");
    write(s.cap, quiet);
    place();
    flow();
    if (!i) {
      start.classList.remove("free");
      crew.ready = false;
      if (him.in || crew.whom == "hero") {
        leave(him);
        him.e.classList.remove("here");
        him.b.getAnimations().forEach((a) => a.cancel());
        him.first = undefined;
        crew.whom = null;
      }
      mood("hero", "think", "");
      nudge = setTimeout(begin, 14000);
      return;
    }
    if (i == 1) {
      mood("hero", s.mood, s.say);
      crew.ready = true;
      setTimeout(where, 620);
    } else setTimeout(() => step == i && mood("hero", s.mood, s.say), i == 3 ? 900 : 350);
    if (s.ms) clock = setTimeout(() => tell(i + 1), s.ms);
  };
  // the big man becomes the little one, and the thought becomes his lunch
  const begin = () => {
    if (step || start.classList.contains("free")) return;
    const man = $("man"),
      a = man.getBoundingClientRect(),
      b = him.e.getBoundingClientRect(),
      s = start.getBoundingClientRect(),
      meal = el("meal");
    man.style.setProperty("--dx", b.left + b.width / 2 - a.left - a.width * 0.5 + "px");
    man.style.setProperty("--dy", b.top + b.height * 0.5 - a.top - a.height * 0.6 + "px");
    start.classList.add("free");
    tell(1);
    const m = meal.getBoundingClientRect();
    meal.animate(
      [
        {
          transform: `translate(-50%,-50%) translate(${s.left + s.width / 2 - m.left - m.width / 2}px,${s.top + s.height / 2 - m.top - m.height / 2}px) scale(.35)`,
          opacity: 0,
        },
        { opacity: 1, offset: 0.35 },
        { transform: "translate(-50%,-50%)", opacity: 1 },
      ],
      { duration: 1000, easing: "cubic-bezier(.5,0,.2,1)" },
    );
  };
  swap.onclick = () => {
    if (step < 5) return;
    clearTimeout(clock);
    if (step == 5) tell(6);
    pour(drink == "tea" ? "coffee" : "tea");
    write(CUP[drink][2]);
    mood("hero", drink == "tea" ? "relief" : "wow", CUP[drink][3]);
    if (!still)
      el("cup").firstElementChild.parentNode.animate(
        [{ scale: "1" }, { scale: ".82" }, { scale: "1.06" }, { scale: "1" }],
        { duration: 460, easing: "ease-out" },
      );
  };
  new ResizeObserver(place).observe(web);
  pour("tea");
  if (still) {
    tell(6, true);
    crew.ready = true;
    $("again").remove();
    return;
  }
  start.onclick = $("man").onclick = begin;
  const fig = $("man").parentNode;
  let up = false;
  new IntersectionObserver((a) => {
    seen = a[a.length - 1].isIntersecting;
    if (!seen && up) begin();
    if (seen) up = true;
    flow();
  }).observe(fig);
  const see = new IntersectionObserver(
    (a) => {
      if (a[0].isIntersecting) {
        see.disconnect();
        if (!step) tell(0, true);
      }
    },
    { threshold: 0.55 },
  );
  see.observe(fig);
  $("again").onclick = () => tell(0);
};
