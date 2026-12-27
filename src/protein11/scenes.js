// The scenes behind the second and third cards; the first is in balance.js. Each one starts as the picture on its card and grows into the page.
import { HANDS, PEOPLE } from "./people";
const mix = (a, b, t) => a + (b - a) * t,
  clamp = (v) => Math.min(1, Math.max(0, v)),
  ease = (v) => ((v = clamp(v)), v * v * (3 - 2 * v)),
  n = (v) => v.toFixed(1),
  INK = "#2a1d14",
  PAPER = "#fdfeff",
  SHADE = "#b4cbde";
const lit = (list, i) => list.forEach((e, j) => e.classList.toggle("on", i == j));
const box = (room) => {
  const set = room.querySelector(".p-set");
  return { set, words: [...room.querySelectorAll(".p-beats li")], W: set.clientWidth, H: set.clientHeight, L: set.offsetLeft, T: set.offsetTop };
};
// from the picture on the card to its place in the scene, as one straight zoom
const grow = (from, to, e) => {
  // the picture and its board grow together
  const s0 = from.w / to.w,
    t = clamp(e / 0.94),
    s = mix(s0, 1, t);
  return `translate(${n(mix(from.x - from.w / 2, to.x - to.w / 2, t))}px,${n(mix(from.y - (from.w * to.h) / to.w / 2, to.y - to.h / 2, t))}px) scale(${s.toFixed(4)})`;
};

// the whole scene in one paragraph, faint from the start, so it can be read at any time; each line is inked in as it happens
const say = (room) => {
  const bits = [...room.querySelectorAll(".p-say > *")];
  return (i) => bits.forEach((b, j) => b.classList.toggle("on", j <= i));
};

// 2. The relay. One hill, six hours long.
const HILL = [[40, 260, 90, 230, 140, 84, 200, 76], [200, 76, 300, 70, 400, 74, 500, 114], [500, 114, 580, 146, 630, 204, 690, 234]],
  HILL_D = "M40 260C90 230 140 84 200 76C300 70 400 74 500 114C580 146 630 204 690 234",
  BARE_D = "M40 260C80 200 120 62 170 62C230 62 300 150 380 220C440 255 520 260 690 260",
  line = HILL.flatMap(([a, b, c, d, e, f, g, h]) =>
    Array.from({ length: 24 }, (_, i) => {
      const t = i / 24,
        u = 1 - t;
      return [u * u * u * a + 3 * u * u * t * c + 3 * u * t * t * e + t * t * t * g, u * u * u * b + 3 * u * u * t * d + 3 * u * t * t * f + t * t * t * h];
    }),
  ).concat([[690, 234]]),
  high = (x) => {
    if (x <= 40) return 260;
    if (x >= 690) return 234;
    const i = line.findIndex((p) => p[0] > x),
      [p, q] = [line[i - 1], line[i] || line[line.length - 1]];
    return mix(p[1], q[1], (x - p[0]) / (q[0] - p[0] || 1));
  },
  X = (h) => 40 + (h / 6) * 650;

const stroke = (d, w = 3.4, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// feet on 0,0. run 0 stands, 1 sprints. pull leans back on a rope
function runner(kind, { ph = 0, run = 1, lean = 0, baton = 0, pull = 0, tired = 0 }) {
  const leg = (o) => {
      const a = pull ? 0.62 + Math.sin(ph + o) * 0.2 : run ? Math.sin(ph + o) * 0.95 * run : o ? 0.22 : -0.22,
        k = pull ? 0.1 : (Math.max(0, Math.cos(ph + o)) * 1.35 + 0.12) * run,
        x = Math.sin(a) * 10,
        y = -20 + Math.cos(a) * 10,
        fx = x + Math.sin(a - k) * 11,
        fy = y + Math.cos(a - k) * 11;
      return stroke(`M0 -22L${n(x)} ${n(y)}L${n(fx)} ${n(fy)}l4.500 -.4`, 3.6);
    },
    arm = (o, held) => {
      if (pull) return stroke(`M2 -33L13 ${-31 + o}L23 -33`, 3.2);
      if (tired) return stroke(`M${o ? 4 : -4} -31L${o ? 9 : 3} -23L${o ? 6 : 1} -15`, 3.2);
      if (!run && !held) return stroke(o ? "M8 -34L15 -29L10 -23" : "M-8 -34L-15 -29L-10 -23", 3.2);
      const a = held ? 1.15 : Math.sin(ph + o + Math.PI) * 1.05,
        x = Math.sin(a) * 9,
        y = -34 + Math.cos(a) * 9,
        hx = x + Math.sin(a + 1.15) * 9,
        hy = y + Math.cos(a + 1.15) * 9;
      return stroke(`M0 -34L${n(x)} ${n(y)}L${n(hx)} ${n(hy)}`, 3.2) + (held ? stroke(`M${n(hx - 5)} ${n(hy + 3)}l13 -7`, 6.4) + stroke(`M${n(hx - 5)} ${n(hy + 3)}l13 -7`, 4, "#d23a24") : "");
    },
    body = {
      whey: `<path d="M0 -55C9 -45 14 -39 12.500 -31C10 -20 -10 -20 -12.500 -31C-14 -39 -9 -45 0 -55Z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><path d="M11 -36C12 -26 4 -22.500 -6 -24.500C4 -26 9 -30 11 -36Z" fill="${SHADE}"/><path d="M-5 -42C-7.500 -39 -8.500 -36 -8 -33" stroke="${SHADE}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M2 -36.500v.1M8 -37v.1" stroke="${INK}" stroke-width="3.600" stroke-linecap="round"/>${tired ? stroke("M3 -29.500a2.200 2.200 0 1 0 4 0a2.200 2.200 0 1 0 -4 0", 1.6) : stroke("M2 -30.500C4 -28 7 -28.500 8.500 -31", 1.7)}`,
      casein: `<path d="M-13 -40C-11 -51 8 -52 13 -42C17 -31 9 -20 0 -20S-17 -28 -13 -40Z" fill="${INK}"/><path d="M-9 -42C-7 -46 -3 -48 2 -48" stroke="#8ea3b5" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M12 -34C11 -27 5 -22.500 -2 -22.500" stroke="#6d8296" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M.5 -36.500H5M7.500 -37H11" stroke="${PAPER}" stroke-width="2.600" stroke-linecap="round"/><path d="M2.500 -30.500C5 -29 8 -29.500 9.500 -31.500" stroke="${PAPER}" stroke-width="1.600" fill="none" stroke-linecap="round"/>`,
      fibre: `<path d="M0 -56C11 -54 15 -42 12 -30C9 -20 -9 -20 -12 -30C-15 -42 -11 -54 0 -56Z" fill="#efd3a0" stroke="${INK}" stroke-width="3"/><path d="M11 -40C12 -29 7 -23 -3 -23.500C5 -27 9 -32 11 -40Z" fill="#c99b5c" opacity=".7"/><path d="M-4 -53C-7 -44 -7 -33 -5 -25M-9 -46C-10 -41 -10 -36 -9 -31" stroke="#a97a3e" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M2 -40v.1M8 -40.500v.1" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/><path d="M0 -45L4 -43.500M10 -44L7 -43" stroke="${INK}" stroke-width="1.500" stroke-linecap="round"/><path d="M2.500 -33H8" stroke="${INK}" stroke-width="1.700" stroke-linecap="round"/>`,
    }[kind],
    bob = run && !pull ? Math.abs(Math.cos(ph)) * -2.4 : 0;
  return `<g transform="${pull ? "translate(0 7) " : ""}rotate(${n(lean)})">${leg(Math.PI)}${arm(Math.PI)}<g transform="translate(0 ${n(bob)})">${body}</g>${leg(0)}${arm(0, baton)}${tired ? `<path d="M-17 -52C-14 -48 -15 -45 -17.500 -45S-21 -48 -17 -52ZM19 -58C22 -54 21 -51 18.500 -51S15 -54 19 -58Z" fill="#cfe3f2" stroke="${INK}" stroke-width="1.300"/>` : ""}</g>`;
}

export const relayScene = (room, still, art) => {
  const { set, words } = box(room);
  set.innerHTML = `<div class="p-ghost">${art}</div><svg class="p-run" aria-hidden="true"><defs><linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4cbde" stop-opacity=".62"/><stop offset="1" stop-color="#e4eef6" stop-opacity=".1"/></linearGradient><clipPath id="ran"><rect x="-900" y="-900" height="1900" width="10"/></clipPath></defs><path d="${HILL_D}L690 260H40Z" fill="url(#hill)"/><path class="thin" d="M-900 260H1700" stroke="${INK}" stroke-width="1.600"/><g class="hrs"></g><g class="bare"><path d="${BARE_D}" stroke="${INK}" stroke-width="1.800" stroke-dasharray="5 6" stroke-linecap="round"/><text></text></g><path class="thin" d="${HILL_D}" stroke="#c9b08c" stroke-width="2"/><path class="thin" clip-path="url(#ran)" d="${HILL_D}" stroke="${INK}" stroke-width="3.400"/><g class="who"></g><g class="tug"></g></svg><p class="p-note">An illustration, not a test of your bar.</p>`;
  const ghost = set.firstChild,
    svg = set.querySelector(".p-run"),
    ran = svg.querySelector("#ran rect"),
    hrs = svg.querySelector(".hrs"),
    bare = svg.querySelector(".bare"),
    who = svg.querySelector(".who"),
    tug = svg.querySelector(".tug"),
    note = set.querySelector(".p-note");
  let W, H, L, T, near;
  return {
    size() {
      ({ W, H, L, T } = box(room));
      near = H < 341 ? (412 * W) / H : Math.min(520, Math.max(235, W * 0.62));
      ghost.style.width = W * 0.92 + "px";
    },
    at(from, e, q) {
      const h = q < 0.34 ? mix(0, 1.72, q / 0.34) : q < 0.64 ? mix(1.72, 4.1, (q - 0.34) / 0.3) : mix(4.1, 6, clamp((q - 0.64) / 0.32)),
        z = ease((q - 0.62) / 0.2),
        far = Math.max(790, (380 * W) / H),
        vw = near * Math.pow(far / near, z),
        vh = (vw * H) / W,
        u = vw / W, // one pixel, in the drawing's own units
        c = mix(1.2, Math.min(2.25, 66 * (far / W) / 58), z),
        hw = Math.min(h, 1.72),
        hc = Math.max(2.1, h),
        first = h < 1.86,
        lead = first ? hw : hc,
        // fibre digs in on the slope and holds on, behind everyone
        hf = Math.min(lead - ((near / 2) * 1.25) / 108, 0.8),
        fx = mix(X(h) + near * 0.04, 375, z),
        fy = mix(high(X(h)) - 26, 150, z);
      svg.setAttribute("viewBox", `${n(fx - vw / 2)} ${n(fy - vh * 0.43)} ${n(vw)} ${n(vh)}`);
      ran.setAttribute("width", n(900 + X(h)));
      const g = (x, s) => `<g transform="translate(${n(x)} ${n(high(x) - 1.5)}) scale(${n(c * 100) / 100})">${s}</g>`,
        up = (x) => (Math.atan2(high(x + 9) - high(x - 9), 18) * 180) / Math.PI,
        tag = (x, t) => (z > 0.5 ? `<text class="pen" opacity="${n((z - 0.5) * 2)}" x="${n(x)}" y="${n(high(x) - 62 * c - 12 * u)}" font-size="${n(25 * u)}">${t}</text>` : ""),
        done = h >= 1.72;
      const grip = -16 + up(X(hf)) * 0.12;
      who.innerHTML =
        g(X(hf), runner("fibre", { ph: hf * 9, pull: 1, lean: grip })) +
        g(X(hw), runner("whey", done ? { run: 0, lean: 8, tired: first ? 0 : 1, baton: first } : { ph: h * 15, lean: 13 + up(X(hw)) * 0.12, baton: 1 })) +
        g(X(hc), runner("casein", h < 2.1 ? { run: 0, lean: first ? -5 : 4, baton: !first } : h >= 5.98 ? { run: 0, baton: 1 } : { ph: h * 9, run: 0.8, lean: 7 + up(X(hc)) * 0.12, baton: 1 })) +
        tag(X(hf), "fibre") + tag(X(hw), "whey") + tag(X(hc), "casein");
      // the rope runs over the hill from fibre's hands to whoever is running
      const r = (grip * Math.PI) / 180,
        a = X(hf) + (23 * Math.cos(r) + 33 * Math.sin(r)) * c,
        a1 = high(X(hf)) - 1.5 + (23 * Math.sin(r) - 33 * Math.cos(r) + 7) * c,
        off = a1 - (high(a) - 33 * c),
        b = X(lead) - 6 * c,
        pts = Array.from({ length: 23 }, (_, i) => {
          const t = i / 22,
            x = mix(a, b, t);
          return `${n(x)} ${n(high(x) - mix(33, 27, t) * c + Math.sin(t * Math.PI) * 7 * c + off * Math.pow(1 - t, 9))}`;
        }).join("L");
      tug.innerHTML = stroke("M" + pts, 5.4 * Math.max(1, u), "#4d3216") + stroke("M" + pts, 3.8 * Math.max(1, u), "#cfa468") + `<path d="M${pts}" fill="none" stroke="#7d5427" stroke-width="${n(3.6 * Math.max(1, u))}" stroke-dasharray="1.400 4.400"/>`;
      hrs.innerHTML = [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${n(X(i))} 260v${n(7 * u)}" stroke="${INK}" stroke-width="${n(1.4 * u)}"/><text x="${n(X(i))}" y="${n(260 + 25 * u)}" font-size="${n(17 * u)}">${i ? i + (W < 500 && z > 0.5 ? "" : " h") : W < 500 && z > 0.5 ? "0 h" : "you eat"}</text>`).join("");
      const d = ease((q - 0.8) / 0.12),
        t = bare.lastChild;
      bare.style.opacity = d.toFixed(2);
      if (d) {
        t.innerHTML = `<tspan x="212" y="${n(232 - 18 * u)}">same protein,</tspan><tspan x="212" y="232">no fibre</tspan>`;
        t.setAttribute("font-size", n(16 * u));
      }
      const o = ease((e - 0.55) / 0.35);
      svg.style.opacity = o.toFixed(2);
      ghost.style.opacity = (1 - ease((e - 0.2) / 0.4)).toFixed(2);
      ghost.style.transform = grow({ x: from.x - L, y: from.y - T, w: from.w }, { x: W / 2, y: H * 0.5, w: W * 0.92, h: (W * 0.92 * 124) / 240 }, e);
      note.classList.toggle("on", e > 0.93 && q > 0.02);
      lit(words, e > 0.7 ? (q < 0.36 ? 0 : q < 0.68 ? 1 : 2) : -1);
    },
  };
};

// 3. The steel clock. Its hour hand is an arm, and it brings each of the five their bar.
// minutes since midnight, where they stand (in dial radii from the pin), and how much of the scroll the hand needs to get there
const DAYS = [
    [525, [-1.27, 0.42], 1],
    [615, [-1.08, -0.94], 1.15],
    [690, [-0.52, -1.72], 1.05],
    [750, [0.64, -1.72], 1.05],
    [960, [1.13, 1.02], 1.7],
  ],
  START = 480,
  WHOLE = DAYS.reduce((s, d) => s + d[2], 0),
  // of one leg: the hand travels, reaches out, and comes back with the next one
  REACH = 0.56,
  GIVEN = 0.74;
export const clockScene = (room, still) => {
  const { set } = box(room),
    ink = say(room);
  set.innerHTML = `<div class="p-clock"><svg viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="146" fill="url(#bez)" stroke="${INK}" stroke-width="3"/><circle cx="150" cy="150" r="131" fill="url(#dial)" stroke="${INK}" stroke-width="2.500"/><circle cx="150" cy="150" r="126" stroke="#7f9bb3" stroke-opacity=".3" stroke-width="8"/>${Array.from({ length: 60 }, (_, i) => `<path d="M150 ${i % 5 ? 33 : 32}V${i % 15 ? (i % 5 ? 37 : 46) : 52}" transform="rotate(${i * 6} 150 150)" stroke-width="${i % 15 ? (i % 5 ? 1.2 : 3) : 5}"/>`).join("")}<g class="mh"><path d="M150 168V58" stroke="#3b566c" stroke-opacity=".25" stroke-width="6" transform="translate(4 7)"/><path d="M150 168V58" stroke-width="5"/></g><path d="M52 118A104 104 0 0 1 180 50C138 66 96 90 52 118Z" fill="#fff" opacity=".22" stroke="none"/></svg></div><svg class="p-day" aria-hidden="true"><g class="hh"><path class="sh"/><path class="s1"/><path class="s2"/><path class="s3"/><g class="ft"><path d="M-11 6H11V-3H-11Z" fill="${PAPER}" stroke="${INK}" stroke-width="3.400" stroke-linejoin="round"/><image href="/home/bar.webp" x="-35" y="-38" width="70" height="25"/><path d="M-12 -4C-16 -13 -12 -25 -3 -25C8 -26 15 -20 13 -10C12 -6 11 -4 10 -3Z" fill="${PAPER}" stroke="${INK}" stroke-width="3.400" stroke-linejoin="round"/><path d="M-5 -24V-15M1.500 -25V-15M8 -23V-15" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/></g></g><circle class="pin" r="11" fill="url(#bead)" stroke="${INK}" stroke-width="2"/>${PEOPLE.map((p) => `<g class="who"><g class="in">${p}</g></g>`).join("")}</svg>`;
  const clock = set.firstChild,
    day = set.lastChild,
    mh = set.querySelector(".mh"),
    hh = day.querySelector(".hh"),
    [sh, s1, s2, s3, fist] = hh.children,
    bar = fist.querySelector("image"),
    pin = day.querySelector(".pin"),
    who = [...day.querySelectorAll(".who")];
  let W, H, L, T, r, u, cx, cy;
  return {
    size() {
      ({ W, H, L, T } = box(room));
      // everything stands on circles round the dial; find the largest that fits
      r = Math.min(W / 3.34, H / 3.98, 230);
      u = r / 92; // one unit of a person
      cx = W / 2 + r * 0.05;
      cy = r * 2.3 + Math.max(0, H - r * 3.98) * 0.4;
      clock.style.width = clock.style.height = 2 * r + "px";
      day.setAttribute("viewBox", `0 0 ${W} ${H}`);
      DAYS.forEach(([, [x, y]], i) => who[i].setAttribute("transform", `translate(${n(cx + x * r)} ${n(cy + y * r + 46 * u)}) scale(${u.toFixed(3)})`));
      pin.setAttribute("transform", `translate(${n(cx)} ${n(cy)}) scale(${(r / 146).toFixed(3)})`);
    },
    at(from, e, q) {
      clock.style.transform = grow({ x: from.x - L, y: from.y - T, w: from.w }, { x: cx, y: cy, w: 2 * r, h: 2 * r }, e);
      let y = clamp(q / 0.9) * WHOLE,
        b = 0;
      while (b < 4 && y > DAYS[b][2]) y -= DAYS[b++][2];
      const f = still ? 1 : clamp(y / DAYS[b][2]),
        m = b ? mix(DAYS[b - 1][0], DAYS[b][0], ease(f / REACH)) : mix(START, DAYS[0][0], ease(f / REACH)),
        given = f >= GIVEN ? b : b - 1,
        // which hand is out, and how far
        out = f < REACH ? 0 : f < GIVEN ? ease((f - REACH) / (GIVEN - REACH)) : still ? 0 : 1 - ease((f - GIVEN) / (1 - GIVEN)),
        k = r / 146,
        a = (m / 2) * (Math.PI / 180),
        hx = who[b],
        P = hx.getAttribute("transform").match(/[-\d.]+/g),
        // from the pin to the hand that is waiting
        gx = +P[0] + HANDS[b][0] * u - cx,
        gy = +P[1] + HANDS[b][1] * u - cy,
        tip = Math.hypot(gx, gy),
        aim = Math.atan2(gx, -gy),
        near = Math.atan2(Math.sin(aim - a), Math.cos(aim - a)),
        ang = a + near * out,
        len = mix(r * 0.5, tip - 14 * k, out),
        X = Math.sin(ang),
        Y = -Math.cos(ang),
        d = (z, off = 0) => `M${n(cx - X * 16 * k + off * 4)} ${n(cy - Y * 16 * k + off * 7)}L${n(cx + X * z + off * 4)} ${n(cy + Y * z + off * 7)}`;
      mh.setAttribute("transform", `rotate(${n(m * 6)} 150 150)`);
      sh.setAttribute("d", d(len, k));
      sh.setAttribute("style", `stroke:#3b566c;opacity:.2;stroke-width:${n(19 * k)}`);
      s1.setAttribute("d", d(len));
      s1.setAttribute("style", `stroke:${INK};stroke-width:${n(23 * k)}`);
      s2.setAttribute("d", d(len));
      s2.setAttribute("style", `stroke:${PAPER};stroke-width:${n(16.4 * k)}`);
      // the side of the sleeve that turns from the light
      const o = 4.6 * k * (Y * -0.62 + X * 0.78 > 0 ? 1 : -1);
      s3.setAttribute("d", `M${n(cx - Y * o)} ${n(cy + X * o)}L${n(cx + X * len - Y * o)} ${n(cy + Y * len + X * o)}`);
      s3.setAttribute("style", `stroke:${SHADE};stroke-width:${n(5.4 * k)}`);
      fist.setAttribute("transform", `translate(${n(cx + X * len)} ${n(cy + Y * len)}) rotate(${n((ang * 180) / Math.PI)}) scale(${(k * 1.12).toFixed(3)})`);
      // the next bar is in the hand before it sets off again
      const last = given == 4,
        full = given == b ? (last ? 0 : ease((f - 0.93) / 0.07)) : 1;
      bar.setAttribute("transform", `translate(0 -20) rotate(${n((-ang * 180) / Math.PI)}) scale(${Math.max(0.01, full).toFixed(2)}) translate(0 20)`);
      day.style.opacity = ease((e - 0.62) / 0.3).toFixed(2);
      who.forEach((g, i) => {
        g.classList.toggle("fed", i <= given && q > 0);
        g.classList.toggle("next", i == b && i > given);
      });
      ink(e > 0.7 ? (f > 0.2 || !b ? b : b - 1) : -1);
      room.classList.toggle("told", e > 0.7);
    },
  };
};
