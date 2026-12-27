// The Protein 11 page. He drops in, strikes a pose, and three cards turn round him as you scroll.
import { metals } from "../notebook/ink";
import { order as sell } from "../notebook/order";
import { paper } from "../notebook/paper";
import { hero } from "./hero";
import { barScene } from "./balance";
import { lone } from "./morsels";
import { clockScene, relayScene } from "./scenes";

const still = matchMedia("(prefers-reduced-motion:reduce)").matches,
  $ = (id) => document.getElementById(id),
  act = $("act"),
  stage = $("stage"),
  quip = $("quip"),
  stay = act.firstElementChild,
  show = stay.querySelector(".show"),
  sheet3 = $("sheet3"),
  order = $("order3"),
  tells = [...$("tells").children],
  ropes = [...document.querySelectorAll(".rope")];
metals();
document.querySelectorAll(".p-names > div").forEach((e) => e.insertAdjacentHTML("afterbegin", lone(e.dataset.m)));
document
  .querySelector("#bead")
  .insertAdjacentHTML(
    "afterend",
    '<radialGradient id="ruby" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffc4b6"/><stop offset=".25" stop-color="#e2553d"/><stop offset=".7" stop-color="#b32412"/><stop offset="1" stop-color="#7d1608"/></radialGradient>',
  );

// two small runners on one six-hour line, the baton between them
const runner = (x, y, s, fill, kind) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 9L-12 18L-21 14M3 9L11 14L9 24" /><path d="M-8 -3L-17 2L-13 9M8 -3L17 -7L24 -4"/><path class="${fill}" d="${kind}"/><path d="M4 -5v.1M9 -6v.1" stroke-width="3" ${fill == "f" ? 'style="stroke:#fdfeff"' : ""}/></g>`;
const ticks = [
  [8, 45],
  [10, 15],
  [11, 30],
  [0, 30],
  [4, 0],
].map(([h, m]) => (h + m / 60) * 30);
const CARDS = [
  {
    name: "Our benefits",
    pose: "flex",
    quip: "Team effort.",
    art: `<img src="/home/inside.webp" alt="">`,
  },
  {
    name: "What happens next?",
    pose: "run",
    quip: "Pass me the baton.",
    art: `<svg viewBox="0 0 240 124"><path d="M6 104H234M6 100v8M44 101v6M82 101v6M120 101v6M158 101v6M196 101v6M234 100v8" stroke-width="1.6"/><text x="8" y="121">0 h</text><text x="120" y="121">3 h</text><text x="230" y="121">6 h</text><path class="ju" d="M6 98C28 92 40 44 78 44S120 66 152 62S208 78 234 88"/>${runner(70, 20, 1.15, "wh", "M0 -15C8 -7 12 -1 10 5C7 12 -7 12 -10 5C-12 -1 -8 -7 0 -15Z")}${runner(133, 30, 1.2, "f", "M-11 -6C-8 -14 8 -14 12 -6C15 4 8 11 0 11S-14 4 -11 -6Z")}<path class="rd" d="M96 17L112 20" stroke-width="4.5"/></svg>`,
  },
  {
    name: "Where does it fit?",
    pose: "watch",
    quip: "Four o’clock. Finally.",
    art: `<svg viewBox="0 0 124 124"><circle cx="62" cy="62" r="55" fill="url(#dial)" stroke="#2a1d14" stroke-width="2"/><circle cx="62" cy="62" r="52" stroke="url(#bez)" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => `<path d="M62 ${i % 3 ? 17 : 15}V${i % 3 ? 20 : 23}" transform="rotate(${i * 30} 62 62)" stroke-width="${i % 3 ? 1.4 : 2.4}"/>`).join("")}${ticks.map((a) => `<g transform="rotate(${a} 62 62)" stroke="none"><circle cx="62" cy="27" r="4.200" fill="url(#ruby)"/></g>`).join("")}<g transform="translate(2 3.500)" opacity=".28" style="stroke:#4a7396"><path d="M62 62L79 72" stroke-width="4"/><path d="M62 62V31" stroke-width="2.600"/></g><path d="M62 62L79 72" stroke-width="4"/><path d="M62 62V31" stroke-width="2.600"/><circle cx="62" cy="62" r="4" fill="url(#bead)" stroke="#2a1d14" stroke-width="1"/><path d="M23 50A41 41 0 0 1 74 22C58 30 42 38 23 50Z" fill="#fff" opacity=".3" stroke="none"/></svg>`,
  },
];
const N = CARDS.length;
// the bar stands out in front of its glass; the drawings sit behind theirs
const GLASS = '<i class="glass"><i></i></i>';
const cards = CARDS.map((c, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "card3";
  b.innerHTML = `<i class="hook" aria-hidden="true"></i><span class="face3" aria-hidden="true">${i ? c.art + GLASS : GLASS + c.art}</span><b>${c.name}</b><i class="veil" aria-hidden="true"></i>`;
  // the one in front opens; another one comes to the front
  b.addEventListener("click", () => {
    if (i == front) scrollTo({ top: stop(i, true), behavior: still ? "auto" : "smooth" });
    else leap(stop(i));
  });
  stage.append(b);
  return b;
});

const glints = cards.map((c) => c.querySelector(".glass i")),
  veils = cards.map((c) => c.querySelector(".veil"));

// what the ring and its cards throw on the floor
const ground = $("ground");
ground.innerHTML = '<i class="hoop"></i>' + "<i></i>".repeat(N);
const [hoop, ...pools] = ground.children;

const man = hero($("fitman"), still);
let W = 0,
  H = 0,
  M = 0,
  waist = 0,
  rx = 0,
  ry = 0,
  angle = 0,
  speed = 0,
  open = still ? 1 : 0,
  front = -1,
  floor = 0,
  cw = 0,
  laid = -1,
  edges = [],
  mouse = 0,
  aim = 0,
  settled = still,
  on = false,
  last = 0;

const rooms = [...document.querySelectorAll(".p-room")],
  scenes = [barScene(rooms[0], still), relayScene(rooms[1], still, CARDS[1].art), clockScene(rooms[2], still)];

// the whole story, in screens of scrolling: each card opens, plays, closes, and the ring turns to the next
const PLAN = [
    ["ring", 0, 0.4],
    ["open", 0, 0.6],
    ["play", 0, 3.1],
    ["shut", 0, 0.6],
    ["turn", 0, 0.6],
    ["ring", 1, 0.15],
    ["open", 1, 0.6],
    ["play", 1, 3.2],
    ["shut", 1, 0.6],
    ["turn", 1, 0.6],
    ["ring", 2, 0.15],
    ["open", 2, 0.6],
    ["play", 2, 3],
    ["shut", 2, 0.6],
    ["end", 2, 0.8],
    ["rest", 2, 0.35],
  ],
  LONG = PLAN.reduce((s, p) => s + p[2], 0);
act.style.height = (LONG + 1) * 100 + "svh";
const room = () => act.offsetHeight - stay.offsetHeight,
  smooth = (v) => v * v * (3 - 2 * v),
  // where a card sits at the front, or where its scene begins
  stop = (i, open) => {
    let y = 0;
    for (const [what, k, len] of PLAN) {
      if (k == i && what == (open ? "play" : "ring")) break;
      y += len;
    }
    return act.offsetTop + ((y + (open ? 0.05 : i ? 0.05 : 0)) / LONG) * room();
  },
  // v which card is in front, k the scene that is open and how far (e), q how far it has played, z the ending
  read = (at) => {
    let y = at;
    for (const [what, k, len] of PLAN) {
      if (y <= len || what == "rest") {
        const t = Math.min(1, Math.max(0, y / len)),
          s = still ? Math.round(t) : smooth(t);
        if (what == "turn") return { v: k + s, k: -1, e: 0, q: 0, z: 0 };
        if (what == "open") return { v: k, k, e: s, q: 0, z: 0 };
        if (what == "play") return { v: k, k, e: 1, q: t, z: 0 };
        if (what == "shut") return { v: k, k, e: 1 - s, q: 1, z: 0 };
        return { v: k, k: -1, e: 0, q: 0, z: what == "end" ? (still ? s : t) : what == "rest" ? 1 : 0 };
      }
      y -= len;
    }
  },
  want = () => Math.min(LONG, Math.max(0, ((scrollY - act.offsetTop) / room()) * LONG));
// straight there, without running through the scenes on the way; the ring still turns by itself
const leap = (y) => {
  scrollTo({ top: y, behavior: "instant" });
  at = want();
  now = read(at);
  turn();
};
let at = want(),
  now = read(at),
  shown = -1,
  up = false,
  top = 0,
  ended = false;

const size = () => {
  W = stage.clientWidth;
  H = stage.clientHeight;
  const small = innerWidth < 821;
  // room above his head for what he mutters
  M = Math.min(H - (small || H < 420 ? 34 : 26), W * (small ? 1.28 : 0.92), 720);
  stage.style.setProperty("--man", M + "px");
  // his belt, where the ring goes round
  waist = H - M * ((16 + 101) / 300);
  const deep = (r) => Math.max(14, r * (small ? 0.17 : 0.13)),
    // the card in front hangs clear of the bottom of the page
    fits = (r) => (H - waist - deep(r) - (small ? 14 : 20)) / 0.7;
  floor = H - M * (15 / 300);
  laid = -1;
  cw = small ? Math.min(224, W * 0.58, fits(140)) : Math.min(330, W * 0.42, fits(Math.min(350, H * 0.62)));
  stage.style.setProperty("--cw", cw + "px");
  stage.style.setProperty("--ch", cw * 0.7 + "px");
  rx = small ? Math.min(W / 2 - cw * 0.34, 150) : Math.min(W / 2 - cw * 0.34, 350, H * 0.62);
  ry = deep(rx);
  for (const r of ropes) r.setAttribute("viewBox", `0 0 ${W} ${H}`);
  let o = stage;
  top = stage.offsetTop;
  while ((o = o.offsetParent) && o != stay) top += o.offsetTop;
  scenes.forEach((x) => x.size());
  shown = -1;
  place();
};

// jute, twisted: thicker as it comes towards you. way -1 is the half behind him, 1 the half in front
const twine = (cx, a, b, way) => {
  const at = (u, off) => {
      const x = Math.cos(u) * a,
        y = Math.sin(u) * b * way,
        nx = Math.cos(u) * b,
        ny = Math.sin(u) * a * way,
        l = Math.hypot(nx, ny) || 1,
        w = thick(u) * off;
      return `${(cx + x + (nx / l) * w).toFixed(1)} ${(waist + y + (ny / l) * w).toFixed(1)}`;
    },
    thick = (u) => 3.1 + Math.sin(u) * way * 1.1,
    n = Math.max(10, Math.round(a / 2.6)),
    out = [],
    back = [];
  let dark = "",
    light = "";
  for (let i = 0; i <= n; i++) {
    const u = (i / n) * Math.PI,
      v = u + (Math.PI / n) * 1.15 * way;
    out.push(at(u, 1));
    back.unshift(at(u, -1));
    if (i < n) {
      dark += `M${at(u, 1)}Q${at((u + v) / 2, 0.25)} ${at(v, -1)}`;
      light += `M${at(u + 0.5 * (Math.PI / n), -0.55 * way)}L${at(u + 0.95 * (Math.PI / n), -0.2 * way)}`;
    }
  }
  return [`M${out.join("L")}L${back.join("L")}Z`, dark, light];
};

// a card opens: its board grows until it is the page, and its picture goes with it
const reveal = () => {
  const { k, e, q } = now;
  if (k < 0 || !settled) {
    if (shown != -2) {
      rooms.forEach((r) => (r.style.opacity = 0));
      sheet3.style.opacity = 0;
      show.classList.remove("under");
      cards.forEach((c) => (c.style.visibility = ""));
      shown = -2;
    }
    return false;
  }
  if (shown != k) {
    rooms.forEach((r, i) => (r.style.opacity = i == k ? 1 : 0));
    shown = k;
  }
  const ch = cw * 0.7,
    x = stage.getBoundingClientRect().left - stay.getBoundingClientRect().left + W / 2,
    y = top + waist + ry + 14,
    g = Math.min(1, e / 0.86),
    SW = stay.clientWidth,
    SH = stay.clientHeight,
    m = (a, b) => a + (b - a) * g,
    st = sheet3.style;
  cards.forEach((c, i) => (c.style.visibility = i == k && e > 0 ? "hidden" : ""));
  st.left = m(x - cw / 2, -14).toFixed(1) + "px";
  st.top = m(y, -14).toFixed(1) + "px";
  st.width = m(cw, SW + 28).toFixed(1) + "px";
  st.height = m(ch, SH + 28).toFixed(1) + "px";
  // once it covers everything, the board is simply the page
  st.opacity = e <= 0 ? 0 : e > 0.86 ? Math.max(0, 1 - (e - 0.86) / 0.12).toFixed(2) : 1;
  show.classList.toggle("under", e > 0.86);
  scenes[k].at([{ x, y: y + ch * 0.384, w: cw * 0.965 }, { x, y: y + ch * 0.405, w: cw * 0.837 }, { x, y: y + ch * 0.405, w: cw * 0.38 }][k], e, q);
  return e > 0.9;
};

// the last page: the ring closes on his belt, and he holds one out beside the price
const finish = () => {
  const z = now.z,
    small = innerWidth < 821 && innerHeight > 460;
  if (!z && !ended) return;
  ended = z > 0;
  const g = smooth(Math.min(1, z / 0.7)),
    fit = small ? Math.min(1, (stay.clientHeight - order.offsetHeight - 26 - top) / H) : 1;
  stage.style.transform = g && fit < 1 ? `scale(${(1 - (1 - fit) * g).toFixed(4)})` : "";
  const o = Math.min(1, Math.max(0, (z - 0.45) / 0.4));
  order.style.opacity = o.toFixed(2);
  order.style.transform = `translateY(${((1 - o) * 14).toFixed(1)}px)`;
  order.classList.toggle("on", o > 0.5);
  $("tells").style.opacity = Math.max(0, 1 - z * 4).toFixed(2);
};

const place = () => {
  finish();
  if (reveal()) return;
  const cx = W / 2,
    left = 1 - smooth(Math.min(1, now.z / 0.55)),
    e = (1 - Math.pow(1 - open, 3)) * left,
    a = rx * e,
    b = ry * e;
  if (a != laid) {
    laid = a;
    ropes.forEach((r, i) => twine(cx, a, b, i ? 1 : -1).forEach((d, j) => r.children[j].setAttribute("d", d)));
    hoop.style.opacity = left.toFixed(2);
    ropes.forEach((r) => (r.style.opacity = left < 0.04 ? 0 : ""));
    hoop.style.transform = `translate(${cx}px,${floor}px) scale(${((a * 2.06) / 200).toFixed(3)},${((b * 1.5) / 200).toFixed(3)})`;
  }
  cards.forEach((c, i) => {
    const t = ((i - angle) * 2 * Math.PI) / N,
      z = Math.cos(t),
      s = 0.84 + 0.16 * z - 0.03 * (1 - z),
      x = cx + Math.sin(t) * a + mouse * 9 * z,
      y = waist + z * b + 14 * s;
    pools[i].style.transform = `translate(${(x + 10).toFixed(1)}px,${(floor + z * b * 0.75).toFixed(1)}px) scale(${((cw * s) / 200).toFixed(3)},${((cw * s * 0.13) / 100).toFixed(3)})`;
    pools[i].style.opacity = (open * left * (0.62 + 0.3 * z)).toFixed(2);
    // the glint slides and the card fades on layers of their own, so the card itself is not redrawn
    glints[i].style.transform = `translateX(${((Math.sin(t) + mouse * 0.25) * 55).toFixed(1)}%)`;
    veils[i].style.opacity = (Math.max(0, 0.5 - z) * 0.32).toFixed(3);
    const edge = Math.round(Math.sin(t) * 3) / 3;
    if (edges[i] !== edge) c.style.setProperty("--tilt", (edges[i] = edge).toFixed(2));
    c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)}) rotate(${(-speed * 5 * (0.6 + 0.4 * z)).toFixed(2)}deg) perspective(900px) rotateY(${(Math.sin(t) * 34).toFixed(1)}deg)`;
    c.style.zIndex = z > 0.12 ? 12 + Math.round(z * 4) : 2 + Math.round(z);
  });
  if (up && now.z > 0.05 == cards[0].classList.contains("up")) cards.forEach((c) => c.classList.toggle("up", now.z <= 0.05));
  const f = now.z > 0.3 ? N : Math.round(now.v);
  if (settled && f != front) {
    front = f;
    man.pose(f == N ? "offer" : CARDS[f].pose);
    tells.forEach((l, i) => l.classList.toggle("on", i == Math.min(f, N - 1)));
    mutter(f == N ? "Saved you one." : CARDS[f].quip, 650);
  }
};

let wait;
const mutter = (text, after) => {
  quip.classList.remove("on");
  clearTimeout(wait);
  wait = setTimeout(
    () => {
      quip.textContent = text;
      above();
      quip.classList.add("on");
    },
    still ? 0 : after,
  );
};
// above his head, inside the page
const above = () => {
  const s = stage.getBoundingClientRect(),
    hd = (man.svg.querySelector(".hd").getBoundingClientRect().top - s.top) / (s.width / W || 1);
  quip.style.transform = `translate(${(W / 2 - quip.offsetWidth / 2).toFixed(0)}px,${Math.max(-6, hd - quip.offsetHeight - 4).toFixed(0)}px) rotate(-2deg)`;
};

const step = (t) => {
  const dt = Math.min(40, t - last),
    goal = want();
  last = t;
  at += (goal - at) * (1 - Math.exp(-dt / 70));
  if (Math.abs(goal - at) < 0.002) at = goal;
  now = read(at);
  // while a card is open its ring stands still
  if (now.k >= 0 && Math.abs(now.v - angle) < 0.02) {
    angle = now.v;
    speed = 0;
  }
  const e = now.v - angle;
  for (let i = 0; i < 4; i++) {
    const s = dt / 4000,
      g = now.v - angle;
    speed += (g * 90 - speed * 17) * s;
    angle += speed * s;
  }
  mouse += (aim - mouse) * (1 - Math.exp(-dt / 160));
  if (settled) open = Math.min(1, open + dt / 850);
  place();
  if (at != goal || Math.abs(e) > 0.0006 || Math.abs(speed) > 0.002 || Math.abs(aim - mouse) > 0.004 || (settled && open < 1)) requestAnimationFrame(step);
  else {
    speed = 0;
    on = false;
  }
};
const turn = () => {
  if (still) {
    at = want();
    now = read(at);
    angle = now.v;
    return place();
  }
  if (on || !settled) return;
  on = true;
  last = performance.now();
  requestAnimationFrame(step);
};

const ring = () => {
  if (settled && !still) return;
  settled = true;
  at = want();
  now = read(at);
  if (!still) angle = now.v - (now.k < 0 ? 0.9 : 0);
  setTimeout(() => (up = true), still ? 0 : 900);
  stage.classList.add("ringed");
  cards.forEach((c, i) => setTimeout(() => c.classList.add("up"), still ? 0 : 200 + i * 130));
  turn();
};
const dust = () => {
  const d = document.createElement("span");
  d.className = "puffs";
  d.setAttribute("aria-hidden", "true");
  d.style.cssText = `left:${W / 2}px;top:${H - 22}px`;
  const k = M / 300;
  d.innerHTML = [-1, 1, -0.72, 0.72]
    .map((v, i) => `<svg viewBox="0 0 40 24" style="--x:${(v * 118 * k).toFixed(0)}px;--y:${i > 1 ? -34 : -8}px;--r:${v * 60}deg"><path d="M3 21C-1 13 8 9 11 13C12 3 26 2 27 11C35 7 41 15 36 21"/></svg>`)
    .join("");
  stage.append(d);
  setTimeout(() => d.remove(), 800);
};

size();
// also when late lettering moves the words about
new ResizeObserver(() => {
  if (stage.clientWidth == W && stage.clientHeight == H) return;
  size();
  above();
}).observe(stage);
addEventListener("scroll", turn, { passive: true });
// with a mouse, near things shift a little more than far ones
if (!still && matchMedia("(hover:hover) and (pointer:fine)").matches)
  addEventListener(
    "pointermove",
    (e) => {
      aim = (e.clientX / innerWidth) * 2 - 1;
      turn();
    },
    { passive: true },
  );
sell(still);
// a reader who tabs to the order button is taken to it
order.addEventListener("focusin", () => {
  if (now.z < 1) leap(act.offsetTop + room());
});
document.querySelector(".p-ask").addEventListener("click", (e) => {
  e.preventDefault();
  leap(act.offsetTop + room());
});
const sheet = paper(".fit", ".opener h1,.lede3,.p11page nav a");
// he waits for the lettering, but not for long
Promise.race([
  Promise.all([document.fonts.ready, document.fonts.load('30px "La Belle Aurore"')]).catch(() => 0),
  new Promise((r) => setTimeout(r, 1100)),
]).then(async () => {
  size();
  if (still) return ring();
  // not before the chest is out of the way
  await Promise.race([window.pageTurned, new Promise((r) => setTimeout(r, 4000))]);
  await man.drop(((H + 200) * 300) / M);
  man.pose("land");
  dust();
  sheet?.drop(stage.getBoundingClientRect().left + W / 2, stage.getBoundingClientRect().bottom - 20);
  setTimeout(() => {
    man.pose("hero");
    mutter("Nailed it.", 250);
  }, 420);
  setTimeout(ring, 1650);
});
