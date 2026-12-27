// The little man, fully fit and drawn large. His head is the one from the notebook; the body is new.
// A pose is a set of numbers, and he springs from one pose to the next, so no movement has to be drawn twice.
import { mini } from "../notebook/man";

const INK = "#2a1d14",
  SKIN = "#fdfeff",
  // the colour of a shadow on white paper in the morning
  SHADE = "#b4cbde",
  // where the light comes from
  LX = -0.62,
  LY = -0.78;
const head = (() => {
  const s = mini("proud", 1);
  const h = s.slice(s.indexOf('<g class="hd">'), s.indexOf('<g class="af">')),
    // light falls from the upper left: jaw, cheek, nose and the band all turn away from it
    skull = h.indexOf("/>") + 2,
    nose = h.indexOf("/>", h.indexOf('d="M95 51')) + 2,
    lens = h.indexOf("/>", h.indexOf('cx="85" cy="48"')) + 2,
    band = h.indexOf("</g>", h.indexOf('class="hb"')),
    put = [
      [skull, `<path d="M102.600 58C101 72 98 80 91 86C84 91 70 94 58 88C66 100 92 99 99 88C102 80 104 68 102.600 58Z" fill="${SHADE}" opacity=".85"/><path d="M49 66C52 82 62 90 74 91C92 90 98 76 101 58C96 70 90 79 77 80C64 80 55 74 49 66Z" fill="${SHADE}" opacity=".34"/><path d="M50 36C64 28 88 27 101 33L101 38C86 32 66 33 51 41Z" fill="${SHADE}" opacity=".8"/>`],
      [lens, `<path d="M79 53L88 40M83.500 55.500L91 44.500" stroke="#dcebf7" stroke-width="2.200" stroke-linecap="round" opacity=".9"/>`],
      [nose, `<path d="M102 64C110 68.500 123 68 124.300 59.500C121 64.500 110 65.500 101 61Z" fill="${SHADE}"/><path d="M104 53.500C109 50.800 115 51.400 119 53.600" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`],
      [band, `<path d="M52 33.500C65 25.500 87 24.500 99.500 30" fill="none" stroke="#7d1608" stroke-width="2.200" opacity=".6"/><path d="M56 26C67 20.500 84 19.600 96 23.300" fill="none" stroke="#ff9a83" stroke-width="1.700" stroke-linecap="round" opacity=".85"/>`],
    ].sort((a, b) => b[0] - a[0]);
  return put.reduce((t, [i, x]) => t.slice(0, i) + x + t.slice(i), h);
})();

// The floor is y 0 and he stands on x 0. px, py: hips. lean, h: how far body and head tip over.
// a, b: the arm nearest us; c, d: the far one (shoulder to elbow, elbow to wrist; 0 hangs down, 90 points right, 180 up).
// lx, ly, rx, ry: his feet, and lf, rf the way they point. lk, rk: which way each knee bends. m: how hard the arms are working.
export const POSES = {
  air: { px: 0, py: -112, lean: -6, h: -8, a: -128, b: -168, c: 132, d: 164, lx: -34, ly: -34, lf: -0.8, rx: 38, ry: -22, rf: 1, lk: -1, rk: 1, m: 0.3 },
  land: { px: -4, py: -56, lean: 21, h: 12, a: -78, b: -112, c: 64, d: 26, lx: -58, ly: 0, lf: -1, rx: 52, ry: 0, rf: 1, lk: -1, rk: 1, m: 0.5 },
  hero: { px: 0, py: -108, lean: -3, h: -7, a: -48, b: 48, c: 48, d: -48, lx: -38, ly: 0, lf: -1, rx: 40, ry: 0, rf: 1, lk: -1, rk: 1, m: 0.25 },
  flex: { px: 0, py: -106, lean: -2, h: -5, a: -104, b: 166, c: 104, d: -166, lx: -44, ly: 0, lf: -1, rx: 46, ry: 0, rf: 1, lk: -1, rk: 1, m: 1 },
  run: { px: -14, py: -82, lean: 22, h: -8, a: -58, b: 28, c: 58, d: 148, lx: -98, ly: -5, lf: 0.9, rx: 38, ry: 0, rf: 1, lk: 1, rk: 1, m: 0.7 },
  watch: { px: 2, py: -110, lean: 3, h: 13, a: 16, b: 112, c: 50, d: -46, lx: -27, ly: 0, lf: -1, rx: 33, ry: 0, rf: 1, lk: -1, rk: 1, m: 0.35 },
};
// at the end he holds one out
POSES.offer = { px: -32, py: -108, lean: -3, h: -4, a: -48, b: 48, c: 82, d: 128, lx: -56, ly: 0, lf: -1, rx: 22, ry: 0, rf: 1, lk: -1, rk: 1, m: 0.35, hold: 1 };
const FACE = { offer: "yum",  air: "wow", land: "yuck", hero: "proud", flex: "yum", run: "run", watch: "glance" };

const n = (v) => v.toFixed(1),
  rad = Math.PI / 180,
  to = (p, a, l) => [p[0] + Math.sin(a * rad) * l, p[1] + Math.cos(a * rad) * l],
  mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

// a smooth closed outline through points
const blob = (pts) => {
  const L = pts.length;
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 0; i < L; i++) {
    const [a, b, c, e] = [pts[(i + L - 1) % L], pts[i], pts[(i + 1) % L], pts[(i + 2) % L]];
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return d + "Z";
};
// one stroke of a brush pen: thin where it lands, full in the middle, thin where it lifts
const brush = (a, c, b, w = 1.5) => {
  const l = [],
    r = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8,
      u = 1 - t,
      x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0],
      y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1],
      dx = u * (c[0] - a[0]) + t * (b[0] - c[0]),
      dy = u * (c[1] - a[1]) + t * (b[1] - c[1]),
      q = Math.hypot(dx, dy) || 1,
      h = w * (0.18 + Math.sin(Math.PI * Math.pow(t, 0.8)) * 0.82);
    l.push([x - (dy / q) * h, y + (dx / q) * h]);
    r.unshift([x + (dy / q) * h, y - (dx / q) * h]);
  }
  return "M" + [...l, ...r].map((p) => p.map(n).join(" ")).join("L") + "Z";
};
// a limb from p to q: how thick it is at the top, on its two sides in the middle, and at the end
const limb = (p, q, r0, left, right, r1, at = 0.42) => {
  const dx = q[0] - p[0],
    dy = q[1] - p[1],
    l = Math.hypot(dx, dy) || 1,
    x = dx / l,
    y = dy / l,
    o = (t, s) => [p[0] + dx * t + y * s, p[1] + dy * t - x * s];
  return blob([
    o(-r0 / l, 0),
    o(-0.02, r0),
    o(at, left),
    o(0.9, r1),
    o(1 + r1 / l, 0),
    o(0.9, -r1),
    o(at, -right),
    o(-0.02, -r0),
  ]);
};
const bend = (p, q, l1, l2, way) => {
  const dx = q[0] - p[0],
    dy = q[1] - p[1],
    d = Math.min(l1 + l2 - 0.5, Math.hypot(dx, dy)),
    g = Math.atan2(dy, dx),
    k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  // way runs from -1 to 1, so a knee can pass through straight on its way to bending the other way
  const s = g - k * way;
  return [p[0] + Math.cos(s) * l1, p[1] + Math.sin(s) * l1];
};

// the outline is a little heavier below and to the right, away from the light
const body = (d) =>
  `<path d="${d}" transform="translate(1 1.3)" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
const tone = (d, o) => `<path d="${d}" fill="${SHADE}" opacity="${o}"/>`;
// the side of a limb that turns from the light: a wide soft tone and a narrow deep one
const turned = (p, q, r0, left, right, r1, at = 0.42, col) => {
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1,
    x = (q[0] - p[0]) / l,
    y = (q[1] - p[1]) / l,
    dark = -(y * LX - x * LY), // how squarely the left side faces away
    s = dark >= 0 ? 1 : -1,
    k = Math.min(1, Math.abs(dark) + 0.25),
    mid = s > 0 ? left : right,
    o = (t, w) => [p[0] + (q[0] - p[0]) * t + y * w * s, p[1] + (q[1] - p[1]) * t - x * w * s],
    side = (deep) =>
      blob([o(-0.04, r0 * 0.97), o(at, mid * 0.98), o(0.92, r1 * 0.98), o(1.02, r1 * 0.6), o(0.9, r1 * (1 - deep * k)), o(at, mid * (1 - deep * k)), o(0.02, r0 * (1 - deep * 0.7 * k))]);
  if (col) return `<path d="${side(0.5)}" fill="${col}"/>`;
  return tone(side(1.05), 0.36) + tone(side(0.5), 0.75);
};
const skin = (d) => `<path d="${d}" fill="${SKIN}"/>`;
const ink = (d) => `<path d="${d}" fill="${INK}"/>`;

const arm = (S, a, b, m, near) => {
  const E = to(S, a, 37),
    W = to(E, b, 33),
    F = to(E, b, 41),
    // the muscle rises on the side the forearm folds towards
    turn = Math.sin((b - a) * rad) >= 0 ? 1 : -1,
    up = 13 + m * 8,
    under = 12.5 + m * 1.5,
    U = limb(S, E, 15.5, turn > 0 ? up : under, turn > 0 ? under : up, 9.5, 0.5),
    R = limb(E, W, 9.5, 11.5 + m, 11 + m, 7, 0.3),
    d = [Math.sin(b * rad), Math.cos(b * rad)],
    o = (x, y) => [F[0] + d[0] * y + d[1] * x, F[1] + d[1] * y - d[0] * x],
    f = [[-7.5, -7], [-10.5, 0], [-8.5, 8], [0, 10.5], [8.5, 8], [10.5, 0], [7.5, -7]].map((p) => o(...p)),
    fist = blob(f),
    c = (t, s) => {
      const x = Math.sin(a * rad),
        y = Math.cos(a * rad);
      return [S[0] + x * 37 * t + y * s, S[1] + y * 37 * t - x * s];
    },
    w = (y, s) => [E[0] + d[0] * y + d[1] * s, E[1] + d[1] * y - d[0] * s];
  const A1 = [S, E, 15.5, turn > 0 ? up : under, turn > 0 ? under : up, 9.5, 0.5],
    A2 = [E, W, 9.5, 11.5 + m, 11 + m, 7, 0.3],
    // the fist, and the forearm where the sleeve hangs over it
    low = blob([[8.5, 1], [6.5, 6], [0, 8.8], [-6.5, 6.500], [-8.5, 1], [-4, 4.5], [3, 5]].map(([i, j]) => [F[0] + i * 0.95 + 0.6, F[1] + j * 0.98 + 0.4]));
  let s = body(U) + body(R) + body(fist) + skin(U) + skin(R) + skin(fist) + turned(...A1) + turned(...A2) + tone(low, 0.7);
  s += tone(brush(c(0.74, 13.5), c(0.84, 1), c(0.74, -13.5), 3.4), 0.6);
  // fingers
  s += [-4.6, 0, 4.6].map((x) => ink(brush(o(x, 9.6), o(x * 0.9, 5), o(x * 0.8, 1.5), 0.95))).join("");
  s += ink(brush(o(-10 * turn, -1), o(-4 * turn, -2.5), o(-1 * turn, 2.5), 1.1));
  // the rolled sleeve, holding on
  s += ink(brush(c(0.6, 15 + m * 5), c(0.7, 0), c(0.6, -15 - m * 5), 1.7));
  s += ink(brush(c(0.52, 13), c(0.6, 4), c(0.55, -3), 0.8));
  s += ink(brush(c(0.28, (6 + m * 4) * turn), c(0.42, (3 + m * 6) * turn), c(0.55, (4 + m * 6) * turn), 0.5 + m * 0.7));
  s += ink(brush(w(7, -6 * turn), w(15, -7 * turn), w(22, -4 * turn), 0.8));
  if (near) {
    // the shoulder runs into the shirt without a seam
    s += `<circle cx="${n(S[0] + 5)}" cy="${n(S[1] + 3)}" r="11.5" fill="${SKIN}" opacity=".85"/>`;
    s += ink(brush(c(0.02, 14), c(0.3, 15.5 + m), c(0.52, 13 + m * 3), 1.2));
    // his watch
    const g = w(29.5, 0),
      e = (Math.atan2(d[0], d[1]) * -180) / Math.PI;
    s += `<g transform="translate(${g.map(n).join(" ")}) rotate(${n(e)})"><path d="M-8.500 -4H8.500V4H-8.500Z" fill="${INK}"/><circle r="7" fill="url(#dial)" stroke="${INK}" stroke-width="2"/><circle r="5.700" fill="none" stroke="url(#bez)" stroke-width="1.300"/><path d="M0 0V-3.800M0 0L3 1.200" stroke="${INK}" stroke-width="1.200" stroke-linecap="round" fill="none"/></g>`;
  }
  return s;
};

const leg = (H, F, face, way) => {
  const A = [F[0], F[1] - 13],
    K = bend(H, A, 48, 47, way),
    T = limb(H, K, 17, 16.5, 16.5, 12, 0.35),
    gap = (d) => `<path d="${d}" fill="${INK}" stroke="${SKIN}" stroke-width="3.2"/>`,
    ed = way < 0 ? -1 : 1,
    side = (p, q, t, s) => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1,
        m = mix(p, q, t);
      return [m[0] + ((q[1] - p[1]) / l) * s, m[1] - ((q[0] - p[0]) / l) * s];
    },
    lit = (p, q, a, b, s, w) =>
      `<path d="${brush(side(p, q, a, s), side(p, q, (a + b) / 2, s * 1.12), side(p, q, b, s * 0.8), w)}" fill="${SKIN}" opacity=".92"/>`;
  // the trouser leg ends in a turn-up over the shoe
  const B = blob([
    [2 * K[0] - side(K, A, 0.12, 0)[0], 2 * K[1] - side(K, A, 0.12, 0)[1]],
    ...[[0.02, 12], [0.34, 13.8], [0.8, 10.8], [1.04, 12], [1.1, 9], [1.1, -9], [1.04, -12], [0.8, -10.8], [0.34, -13.8], [0.02, -12]].map((q) => side(K, A, ...q)),
  ]);
  const x = (v) => n(F[0] + v * face),
    y = (v) => n(F[1] + v);
  const shoe = `M${x(-11)} ${y(-13)}C${x(-15)} ${y(-8)} ${x(-14)} ${y(-2)} ${x(-12)} ${y(0)}H${x(28)}C${x(32)} ${y(-1)} ${x(31)} ${y(-9)} ${x(24)} ${y(-11)}C${x(17)} ${y(-13)} ${x(13)} ${y(-16)} ${x(10)} ${y(-20)}C${x(4)} ${y(-17)} ${x(-6)} ${y(-17)} ${x(-11)} ${y(-13)}Z`;
  return (
    body(shoe) +
    skin(shoe) +
    `<path d="M${x(-13)} ${y(-1.500)}H${x(29)}C${x(30)} ${y(-6)} ${x(28)} ${y(-8)} ${x(24)} ${y(-9)}C${x(14)} ${y(-5)} ${x(-4)} ${y(-5)} ${x(-13)} ${y(-8)}Z" fill="${SHADE}" opacity=".62"/>` +
    `<path d="M${x(-11)} ${y(-13)}C${x(-4)} ${y(-17)} ${x(4)} ${y(-17)} ${x(10)} ${y(-20)}L${x(13)} ${y(-15)}C${x(5)} ${y(-10)} ${x(-6)} ${y(-10)} ${x(-12)} ${y(-10)}Z" fill="${SHADE}" opacity=".8"/>` +
    `<path d="M${x(-12.500)} ${y(-4)}H${x(30)}" stroke="${INK}" stroke-width="1.500" fill="none"/>` +
    ink(brush([+x(9), +y(-13)], [+x(12), +y(-14)], [+x(14), +y(-17.5)], 0.9)) +
    ink(brush([+x(13), +y(-10.5)], [+x(16), +y(-11.5)], [+x(18), +y(-14)], 0.9)) +
    gap(T) + gap(B) + ink(T) + ink(B) +
    // a little light comes back up from the floor
    turned(H, K, 14.6, 14.6, 14.6, 10, 0.35, "#6d8296").replace("/>", ' opacity=".34"/>') + turned(K, A, 10, 12, 11.4, 9.6, 0.32, "#6d8296").replace("/>", ' opacity=".4"/>') +
    // where the light catches the trousers
    lit(H, K, 0.22, 0.86, 10 * ed, 1.5) + lit(H, K, 0.4, 0.74, 6 * ed, 0.7) + lit(K, A, 0.14, 0.7, 8 * ed, 1.3) +
    `<path d="${brush(side(K, A, 0.92, 10.5), side(K, A, 0.96, 0), side(K, A, 0.92, -10.5), 0.9)}" fill="${SKIN}" opacity=".85"/>`
  );
};

export const drawing = (P) => {
  // soft: how much of the old belly is still there. side: how far his near shoulder has come round
  const so = P.soft || 0,
    cs = Math.cos(P.lean * rad),
    sn = Math.sin(P.lean * rad),
    // a point on his trunk: x across, y up from the belt
    t = (x, y) => [P.px + x * cs + y * sn, P.py + x * sn - y * cs],
    Sn = t(-37 + so * 9 + (P.side || 0) * 32, 61 - so * 2),
    Sf = t(37 - so * 9, 61 - so * 2),
    lift = (a) => Math.max(0, Math.abs(((a + 540) % 360) - 180) - 70) * 0.09,
    ln = lift(P.a),
    lf = lift(P.c),
    trunk = blob(
      [[-9, 80], [-25, 76 + ln], [-43 + so * 9, 67 + ln], [-43 + so * 10, 48], [-31, 27], [-21 - so * 6, 6], [-20 - so * 2, -4], [0, -7], [20 + so * 7, -4 - so * 3], [21 + so * 22, 8], [31 + so * 9, 27], [43 - so * 8, 48], [43 - so * 9, 67 + lf], [25, 76 + lf], [9, 80]].map((p) => t(...p)),
    ),
    seat = blob([[-20, 4], [-21, -8], [-14, -17], [0, -13], [14, -17], [21, -8], [20, 4]].map((p) => t(...p))),
    N = t(2, 80);
  const el = to(Sf, P.c, 37),
    hand = to(el, P.d, 41);
  // the bar sits on his far hand
  let s = `<image href="/home/bar.webp" x="-49" y="-35" width="98" height="34.500" opacity="${Math.min(1, Math.max(0, P.hold || 0)).toFixed(2)}" transform="translate(${n(hand[0] + 9)} ${n(hand[1] - 4)}) rotate(-7) scale(${Math.max(0.01, P.hold || 0).toFixed(2)})"/>` + arm(Sf, P.c, P.d, P.m, false);
  s += leg([P.px + 10, P.py + 6], [P.rx, P.ry], P.rf, P.rk) + leg([P.px - 10, P.py + 6], [P.lx, P.ly], P.lf, P.lk) + ink(seat);
  s += body(trunk) + skin(trunk);
  // the chest and side that turn from the light, and what the head and near arm throw across the shirt
  const wash = (o, ...p) => tone(blob(p.map((q) => t(...q))), o);
  s += `<clipPath id="shirt"><path d="${trunk}"/></clipPath><g clip-path="url(#shirt)">`;
  s += wash(0.42, [47, 70], [47, 40], [34, 16], [24, -8], [4, -8], [15, 12], [22, 34], [27, 52]) + wash(0.7, [48, 66], [48, 40], [35, 18], [25, -6], [15, -6], [23, 14], [32, 34], [38, 52]);
  s += wash(0.42, [-36, 44], [-20, 30], [-3, 38], [4, 42], [6, 34], [-6, 29], [-20, 24], [-32, 32]) + wash(0.42, [10, 40], [21, 31], [34, 42], [34, 30], [20, 24], [9, 33]);
  s += wash(0.3, [-22, 10], [0, 6], [22, 10], [22, -4], [-22, -4]);
  s += wash(0.8, [-17, 82], [-13, 66], [2, 58], [19, 60], [27, 70], [24, 82]);
  {
    const E = to(Sn, P.a, 37),
      W = to(E, P.b, 38),
      by = (p) => [p[0] + 5, p[1] + 7];
    s += tone(limb(by(Sn), by(E), 15, 14, 14, 10, 0.5), 0.62) + tone(limb(by(E), by(W), 10, 12, 12, 10, 0.3), 0.62);
  }
  s += "</g>";
  // the shirt: placket, buttons under strain, chest, side folds, pocket
  const pull = 0.5 + P.m * 0.7;
  s += ink(brush(t(3, 72), t(7, 36), t(3, 2), 1.1));
  s += [60, 43, 26].map((y) => {
    const c = t(6.5 - Math.abs(y - 40) * 0.06, y);
    return `<circle cx="${n(c[0])}" cy="${n(c[1])}" r="1.700" fill="${INK}"/>` + ink(brush(t(10, y + 0.5), t(15, y + 1), t(20, y + 3), pull)) + ink(brush(t(1, y), t(-5, y), t(-10, y + 2), pull));
  }).join("");
  s += ink(brush(t(-33, 45), t(-18, 34), t(-4, 41), 1.5)) + ink(brush(t(32, 45), t(20, 34), t(11, 40), 1.4));
  s += ink(brush(t(-25, 19), t(-17, 14), t(-9, 15), 1)) + ink(brush(t(-22, 11), t(-15, 6), t(-8, 8), 0.9)) + ink(brush(t(24, 17), t(18, 11), t(12, 12), 1));
  s += [0, 1, 2, 3].map((i) => ink(brush(t(36 - i * 2.6, 47 - i * 6), t(32 - i * 2.4, 42 - i * 6), t(29.5 - i * 2.4, 40 - i * 6), 0.7))).join("");
  const pk = [[17, 60], [30, 61], [30, 48], [24, 45], [17.5, 47]].map((p) => t(...p).map(n).join(" "));
  s += `<path d="M${pk.join("L")}Z" fill="#f3f8fc" stroke="${INK}" stroke-width="1.700" stroke-linejoin="round"/>`;
  // belt
  const bl = [[-20.5, 4], [21, 4], [20.5, -4.5], [-20.5, -4.5]].map((p) => t(...p).map(n).join(" ")),
    bk = t(3, 0);
  s += `<path d="M${bl.join("L")}Z" fill="${INK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><rect x="-5" y="-4.200" width="10" height="8.400" rx="1.500" fill="none" stroke="url(#bez)" stroke-width="2.400" transform="translate(${bk.map(n).join(" ")}) rotate(${n(P.lean)})"/>`;
  // neck, collar, head
  const nk = blob([t(-13, 74), [N[0] - 11, N[1] - 9], [N[0] + 9, N[1] - 9], t(16, 74), t(2, 69)]);
  s += body(nk) + skin(nk) + tone(nk, 0.85);
  const cl = (...p) => `<path d="M${p.map((q) => t(...q).map(n).join(" ")).join("L")}Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round"/>`;
  s += cl([-16, 80], [-17, 71], [-7, 61], [2, 72]) + cl([18, 80], [19, 71], [11, 61], [2, 72]);
  s += `<g transform="translate(${n(N[0] - 72)} ${n(N[1] - 91)}) rotate(${n(P.h + P.lean * 0.35)} 72 90)">${head}</g>`;
  return s + arm(Sn, P.a, P.b, P.m, true);
};

export const hero = (box, still) => {
  box.innerHTML = `<svg class="mini big proud" viewBox="0 0 320 300" aria-hidden="true"><g class="floor"><ellipse cx="0" cy="0" rx="100" ry="10" fill="url(#cst)" opacity=".62"/><ellipse class="ft" cy="-.5" rx="34" ry="4.600" fill="url(#cst)"/><ellipse class="ft" cy="-.5" rx="34" ry="4.600" fill="url(#cst)"/></g><g transform="translate(160 284)"><g class="him"></g></g></svg>`;
  const svg = box.firstChild,
    him = svg.querySelector(".him"),
    floor = svg.querySelector(".floor"),
    [soft, ...feet] = floor.children,
    now = { hold: 0, ...POSES.hero, up: 0 },
    vel = {},
    keys = Object.keys(now);
  let want = { ...now },
    on = false,
    last = 0,
    fall = null,
    name = "hero";
  // the parts are always the same ones in the same order, so only what moved is touched
  let tags = [],
    parts = [];
  const redraw = (html) => {
    const next = html.match(/<[a-zA-Z][^>]*>/g);
    if (next.length != tags.length) {
      him.innerHTML = html;
      parts = him.querySelectorAll("*");
    } else
      next.forEach((tag, i) => {
        if (tag == tags[i]) return;
        for (const [, k, v] of tag.matchAll(/([\w-]+)="([^"]*)"/g)) if (parts[i].getAttribute(k) != v) parts[i].setAttribute(k, v);
      });
    tags = next;
  };
  const draw = () => {
    redraw(drawing({ ...now, py: now.py - now.up, ly: now.ly - now.up, ry: now.ry - now.up }));
    const w = (Math.abs(now.lx) + Math.abs(now.rx)) / 2 + 34,
      f = 1 / (1 + now.up / 90);
    floor.setAttribute("transform", "translate(160 286)");
    soft.setAttribute("rx", n(w * 1.5 * (0.45 + 0.55 * f)));
    soft.setAttribute("cx", n((now.lx + now.rx) / 2 + 14));
    soft.setAttribute("opacity", n(0.7 * f * f * 10) / 10);
    // tight and dark right under each shoe, gone as soon as it lifts
    [[now.lx, now.ly, now.lf], [now.rx, now.ry, now.rf]].forEach(([x, y, d], i) => {
      feet[i].setAttribute("cx", n(x + 9 * d + 3));
      feet[i].setAttribute("opacity", Math.max(0, 1 - (now.up - y) / 14).toFixed(2));
    });
  };
  const step = (t) => {
    const dt = Math.min(40, t - last);
    last = t;
    let live = 0;
    for (let i = 0, s = dt / 4000; i < 4; i++)
      for (const k of keys) {
        if (k == "up") continue;
        const e = want[k] - now[k];
        vel[k] = (vel[k] || 0) + (e * 150 - (vel[k] || 0) * 17) * s;
        now[k] += vel[k] * s;
        live = Math.max(live, Math.abs(e), Math.abs(vel[k]) * 0.1);
      }
    if (fall) {
      fall.v += dt * 0.0052;
      now.up = Math.max(0, now.up - fall.v * dt);
      live = 9;
      if (!now.up) {
        const f = fall;
        fall = null;
        f.done();
      }
    }
    draw();
    if (live > 0.05) requestAnimationFrame(step);
    else on = false;
  };
  const wake = () => {
    if (on) return;
    on = true;
    last = performance.now();
    requestAnimationFrame(step);
  };
  const pose = (k) => {
    if (k == name) return;
    name = k;
    svg.setAttribute("class", "mini big " + FACE[k]);
    want = { hold: 0, ...POSES[k], up: 0 };
    if (still) {
      Object.assign(now, want);
      draw();
    } else wake();
  };
  draw();
  if (!still) svg.style.visibility = "hidden";
  return {
    svg,
    pose,
    // he drops in from above the page and keeps his feet
    drop: (high) =>
      new Promise((done) => {
        name = "air";
        svg.setAttribute("class", "mini big " + FACE.air);
        Object.assign(now, POSES.air, { up: high });
        want = { hold: 0, ...POSES.air };
        fall = { v: 0.12, done };
        draw();
        svg.style.visibility = "";
        wake();
      }),
  };
};
