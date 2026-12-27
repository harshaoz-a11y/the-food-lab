// 1. What is in the bar, hung in balance. Every one of the sixteen has an opposite.
// One side lands and its rod tips; the other side lands and it levels. The fibre at the bottom steadies the lot.
import { HUNG, PAINT } from "./morsels";
const PIC = [1149, 567],
  INK = "#2a1d14",
  mix = (a, b, t) => a + (b - a) * t,
  clamp = (v) => Math.min(1, Math.max(0, v)),
  ease = (v) => ((v = clamp(v)), v * v * (3 - 2 * v)),
  n = (v) => v.toFixed(1);
// how far down its rod hangs, how long each arm is, and when each side lands. "in" is a rod hung from the right end of another
const RODS = [
    { y: 34, l: 96, r: 84, a: 0.05, b: [0.14, 0.2] },
    { in: 0, y: 24, l: 45, r: 45, a: 0.14, b: [0.2] },
    { y: 194, l: 64, r: 96, a: 0.3, b: [0.38] },
    { y: 312, l: 100, r: 72, a: 0.56, b: [0.48] },
    { y: 440, l: 98, r: 102, a: 0.66, b: [0.73] },
  ],
  // what hangs where: its rod, which end, when
  THINGS = [
    ["peanut", 0, -1, 0.05],
    ["whey", 1, -1, 0.14],
    ["casein", 1, 1, 0.2],
    ["crunch", 2, -1, 0.3],
    ["milk", 2, 1, 0.38],
    ["sweet", 3, 1, 0.48],
    ["cocoa", 3, -1, 0.56],
    ["zest", 4, -1, 0.66],
    ["salt", 4, 1, 0.73],
    ["steady", -1, 0, 0.84],
  ],
  LOW = 508, // where the last one hangs
  DEEP = 614, // and how far down it all goes
  SAG = 7, // the rods bow a little
  STEADY = 0.84,
  TIP = 0.21;
export const barScene = (room, still) => {
  const set = room.querySelector(".p-set"),
    head = room.querySelector(".p-head"),
    tags = [...room.querySelectorAll(".p-tags li")],
    kids = room.querySelector(".p-tags");
  set.innerHTML = `<div class="p-lift"><svg class="p-thr" aria-hidden="true"><defs>${PAINT}<linearGradient id="rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#a9bccb"/><stop offset="1" stop-color="#5f7688"/></linearGradient></defs><path/><path/><circle class="nail" r="4.600" fill="url(#bead)" stroke="${INK}" stroke-width="1.400"/></svg>${RODS.map(() => '<svg class="p-rod" aria-hidden="true"><path/><path/><path/><circle r="4" fill="url(#bead)"/></svg>').join("")}${THINGS.map(([k]) => `<svg class="p-hung" viewBox="-62 -4 124 64" aria-hidden="true">${HUNG[k]}</svg>`).join("")}<img class="p-col" src="/home/inside.webp" alt=""><i class="p-shelf"></i></div>`;
  const lift = set.firstChild,
    thr = lift.firstChild,
    [, back, line, nail] = thr.children,
    rods = [...lift.querySelectorAll(".p-rod")],
    hung = [...lift.querySelectorAll(".p-hung")],
    bar = lift.querySelector(".p-col"),
    shelf = lift.querySelector(".p-shelf");
  // the words hang with the things they are about
  lift.append(kids);
  let W, H, L, T, c, wide, bw, bh, cx, top, shut, full, words, phone,
    // how it hangs now: the angle and speed of each rod, the whole string, its bob and its turn
    ang = RODS.map(() => [0, 0]),
    sway = [0, 0],
    bob = [0, 0],
    yaw = [0, 0],
    want = RODS.map(() => 0),
    from = null,
    e = 0,
    dim = -1,
    t = 0,
    pan = 0,
    was = 0,
    on = false,
    last = 0,
    clock = 0;
  const here = () => e > 0.02 && room.style.opacity != 0,
    draw = () => {
      const f = ease((e - 0.45) / 0.5), // it unfolds out of the bar, and folds back into it
        by = top + bh + 5 * c + bob[0] * c,
        co = Math.cos(yaw[0]),
        at = (y) => [cx + Math.sin(sway[0]) * y * c * f, by + y * c * f],
        ends = [],
        lay = (el, x, y, r, k) => (el.style.transform = `translate(${n(x)}px,${n(y)}px) rotate(${((r * 180) / Math.PI).toFixed(2)}deg)${k ? ` scale(${k})` : ""}`);
      let d = "";
      RODS.forEach((R, i) => {
        const up = R.in == null ? at(R.y) : [ends[R.in][1][0], ends[R.in][1][1] + R.y * c * f],
          a = ang[i][0],
          tip = (x) => [up[0] + (Math.cos(a) * x * wide * co - Math.sin(a) * SAG) * c * f, up[1] + (Math.sin(a) * x * wide + Math.cos(a) * SAG) * c * f];
        ends[i] = [tip(-R.l), tip(R.r)];
        lay(rods[i], up[0], up[1], a, `${(co * f).toFixed(3)},1`);
        if (R.in != null) d += `M${n(ends[R.in][1][0])} ${n(ends[R.in][1][1])}L${n(up[0])} ${n(up[1])}`;
      });
      const [lx, ly] = at(LOW);
      d += `M${n(cx)} ${n(top + bh + bob[0] * c)}L${n(lx)} ${n(ly)}`;
      back.setAttribute("d", d);
      THINGS.forEach(([, r, side], i) => {
        const [x, y] = r < 0 ? [lx, ly] : ends[r][side < 0 ? 0 : 1],
          v = r < 0 ? sway[1] * 0.1 : -ang[r][1] * 0.1 + sway[1] * 0.08,
          up = t >= THINGS[i][3] ? 1 : 0;
        lay(hung[i], x, y, v, f.toFixed(3));
        tags[i].style.transform = `translate(${n(x)}px,${n(y + 62 * c * f)}px) translateX(-50%)`;
        hung[i].classList.toggle("on", !!up);
        tags[i].classList.toggle("on", !!up);
      });
      // what whey and casein share is written over the end they pull down
      const [mx, my] = ends[0][1];
      tags[10].style.transform = `translate(${n(mx + 6 * c)}px,${n(my - 12 * c)}px) translate(-50%,-100%)`;
      tags[10].classList.toggle("on", t >= 0.2);
      const g = clamp(e / 0.94),
        s = mix(from.w / bw, 1, g);
      bar.style.transform = `translate(${n(mix(from.x - L - from.w / 2, cx - bw / 2, g))}px,${n(mix(from.y - T - (from.w * PIC[1]) / PIC[0] / 2, top + bob[0] * c * f, g))}px) scale(${s.toFixed(4)})`;
      shelf.style.transform = `translate(${n(cx - bw * 0.52)}px,${n(top + bh - 2 + bob[0] * c)}px)`;
      const o = ease((e - 0.42) / 0.3);
      if (e != dim) {
        // these only change while the card opens or closes
        dim = e;
        thr.style.opacity = o.toFixed(2);
        kids.style.opacity = ease((e - 0.84) / 0.14).toFixed(2);
        nail.style.opacity = ease((e - 0.8) / 0.1).toFixed(2);
        shelf.style.opacity = ease((e - 0.8) / 0.15).toFixed(2);
        for (const x of rods) x.style.opacity = o.toFixed(2);
        lift.style.setProperty("--o", o.toFixed(2));
      }
      lift.style.transform = pan ? `translateY(${n(-pan * e)}px)` : "";
      nail.setAttribute("transform", `translate(${n(cx)} ${n(shut)})`);
      ropes(d, bob[0] * c);
    },
    // two threads from a nail in the page to the shelf the bar sits on
    ropes = (all, b) => {
      const y = top + bh + b,
        d = `M${n(cx)} ${n(shut)}L${n(cx - bw * 0.5)} ${n(y)}M${n(cx)} ${n(shut)}L${n(cx + bw * 0.5)} ${n(y)}`;
      line.setAttribute("d", all + (e > 0.8 ? d : ""));
    },
    spring = (s, to, k, damp, dt) => {
      s[1] += ((to - s[0]) * k - s[1] * damp) * dt;
      s[0] += s[1] * dt;
    },
    step = (now) => {
      const dt = Math.min(0.034, (now - last) / 1000 || 0.016);
      last = now;
      clock += dt;
      const calm = t >= STEADY,
        // never quite at rest until the fibre is on
        air = calm ? 0 : 1,
        damp = calm ? 3.4 : 1.7;
      let live = 0;
      for (let i = 0; i < 2; i++) {
        ang.forEach((a, j) => spring(a, want[j] + air * 0.022 * Math.sin(clock * (1.1 + j * 0.17) + j * 1.9), 30, damp, dt / 2));
        spring(sway, air * 0.012 * Math.sin(clock * 0.9), 14, damp * 0.8, dt / 2);
        spring(yaw, air * 0.26 * Math.sin(clock * 0.55) + (calm ? 0 : 0.1), 9, 3, dt / 2);
        spring(bob, 0, 120, 7, dt / 2);
      }
      ang.forEach((a, j) => (live += Math.abs(a[0] - want[j]) + Math.abs(a[1])));
      live += Math.abs(sway[0]) + Math.abs(sway[1]) + Math.abs(bob[1]) * 0.05 + Math.abs(yaw[0]) + Math.abs(yaw[1]);
      draw();
      if (here() && (air || live > 0.004)) requestAnimationFrame(step);
      else on = false;
    },
    wake = () => {
      if (still) return draw();
      if (on) return;
      on = true;
      last = performance.now();
      requestAnimationFrame(step);
    };
  // a mouse going past stirs the air, a little
  if (!still && matchMedia("(hover:hover) and (pointer:fine)").matches)
    addEventListener(
      "pointermove",
      (m) => {
        if (!here() || e < 0.95) return;
        const p = Math.max(-1, Math.min(1, m.movementX / 60)),
          r = set.getBoundingClientRect(),
          y = (m.clientY - r.top + pan - top - bh) / c;
        ang.forEach((a, i) => {
          const near = 1 - Math.min(1, Math.abs(y - (RODS[i].in == null ? RODS[i].y : 80) - 40) / 90);
          a[1] += p * near * 0.22;
        });
        yaw[1] += p * 0.12;
        wake();
      },
      { passive: true },
    );
  return {
    size() {
      W = set.clientWidth;
      H = set.clientHeight;
      L = set.offsetLeft;
      T = set.offsetTop;
      phone = innerWidth < 821 && innerHeight > 460;
      shut = phone ? head.offsetTop + head.offsetHeight - T + 9 : 8;
      // bar, shelf and hook take about 96; if a short screen cannot hold it all, the view follows it down
      const fits = (H - shut) / (DEEP + 96);
      c = Math.min(Math.max(fits, 0.86), (W - 6) / 306, 1.35);
      wide = Math.max(1, Math.min(2, (W / 2 - 70) / (118 * c)));
      full = Math.max(0, shut + (DEEP + 96) * c - H);
      room.classList.toggle("long", full > 2);
      if (full <= 2) full = 0;
      cx = W / 2 - (wide > 1 ? 0 : 3 * c);
      bw = 128 * c * Math.min(1.25, wide);
      bh = (bw * PIC[1]) / PIC[0];
      top = shut + 22 * c;
      bar.style.width = bw + "px";
      shelf.style.width = bw * 1.04 + "px";
      thr.setAttribute("viewBox", `0 0 ${W} ${H}`);
      lift.style.setProperty("--c", c.toFixed(3));
      words = Math.max(14, Math.min(20, (wide > 1.3 ? 16.5 : 15) * c));
      kids.classList.toggle("wide", wide > 1.3);
      kids.style.fontSize = words + "px";
      RODS.forEach((R, i) => {
        const l = R.l * wide * c,
          r = R.r * wide * c,
          s = SAG * c,
          d = `M${n(-l)} ${n(s)}Q${n(-l * 0.45)} ${n(-s * 0.35)} 0 0Q${n(r * 0.45)} ${n(-s * 0.35)} ${n(r)} ${n(s)}`,
          [a, b, g] = rods[i].children;
        for (const p of [a, b, g]) p.setAttribute("d", d);
        a.setAttribute("stroke-width", n(5.4 * c));
        b.setAttribute("stroke-width", n(3 * c));
        g.setAttribute("stroke-width", n(1 * c));
      });
      if (from) draw();
    },
    at(f, e1, q) {
      from = f;
      const t1 = q >= 1 ? 1 : still && q ? Math.max(0.06, q / 0.9) : clamp(q / 0.9);
      // whatever lands or leaves gives the whole string a tug
      if (!still)
        for (const [, , , w] of THINGS)
          if (t1 >= w != t >= w && Math.abs(t1 - t) < 0.3) {
            bob[1] += 26;
            yaw[1] += (w * 37) % 2 > 1 ? 0.5 : -0.5;
          }
      e = e1;
      t = t1;
      if (!still) sway[1] += Math.max(-0.05, Math.min(0.05, (q - was) * 1.6));
      was = q;
      const got = (w) => (t >= w ? 1 : 0);
      RODS.forEach((R, i) => (want[i] = still ? 0 : TIP * (R.b.reduce((s, w) => s + got(w), 0) / R.b.length - got(R.a))));
      pan = full * ease((t - 0.12) / 0.7);
      if (phone) head.style.opacity = full ? (1 - clamp(pan / 26)) * (e > 0.7 ? 1 : 0) : "";
      room.classList.toggle("told", e > 0.7);
      wake();
      if (on && !still) return;
      draw();
    },
  };
};
