// The sixteen ingredients as small things worth hanging up. Each hangs from 0,0 and is about 50 tall.
const INK = "#2a1d14";
const o = (d, fill, w = 2.4) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,
  l = (d, c = INK, w = 1.4, a = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${a}"/>`,
  t = (d, c, a = 1) => `<path d="${d}" fill="${c}" opacity="${a}"/>`,
  put = (x, y, s, r, g) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`,
  thread = (d) => l(d, "#6d8296", 1.1);
// light from the upper left on everything: id, light, colour, shade
const BALLS = [
  ["mAlm", "#f0c48c", "#c98947", "#8a4f1f"],
  ["mWal", "#f7dfb4", "#d9ae72", "#96682f"],
  ["mPea", "#fbe3b4", "#e2b670", "#a9762f"],
  ["mWhe", "#ffffff", "#f1f7fc", "#a9c4da"],
  ["mCas", "#8fa3b5", "#2f2a2b", "#0f0b0a"],
  ["mRai", "#9a7484", "#4f3140", "#23121b"],
  ["mGri", "#c08a72", "#80493a", "#43201a"],
  ["mBlu", "#a9bfe6", "#5674ab", "#263c69"],
  ["mMon", "#d9e2a6", "#97a75a", "#56662a"],
  ["mCoc", "#b9764c", "#74391f", "#381709"],
  ["mZes", "#ffd08a", "#f0932e", "#c25a0d"],
  ["mSal", "#fff1ee", "#f4bfb6", "#d48a80"],
  ["mOat", "#fbebc8", "#e6c485", "#b1833f"],
  ["mFla", "#dc9a63", "#9a5627", "#592b10"],
  ["mIsa", "#fffaf6", "#f1dccf", "#c9a08b"],
];
export const PAINT = BALLS.map(([id, a, b, c]) => `<radialGradient id="${id}" cx=".34" cy=".26" r=".86"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join("");
const f = (id) => `url(#${id})`;

// drawn round their own middle, then hung
const almond = o("M0 -21C8 -13 13 -3 11 7C9 18 -9 18 -11 7C-13 -3 -8 -13 0 -21Z", f("mAlm")) + l("M0 -16C-3 -8 -4 2 -2 12M-5 -10C-8 -2 -8 5 -6 10M5 -11C8 -4 8 3 6 10", "#7b4719", 1.2, 0.75) + l("M-5.500 -6C-7 -2 -7 1 -6.500 4", "#ffe9c8", 2, 0.8),
  walnut = o("M0 -15C5 -20 13 -16 13 -9C18 -5 17 4 12 8C10 15 4 17 0 14C-4 17 -10 15 -12 8C-17 4 -18 -5 -13 -9C-13 -16 -5 -20 0 -15Z", f("mWal")) + l("M0 -14V13M-4 -12C-7 -9 -3 -6 -6 -3S-3 3 -7 6M4 -12C8 -9 3 -5 7 -2S3 4 7 7M-13 -4C-10 -5 -10 -1 -12 1M13 -4C10 -4 11 0 12 1", "#7d5424", 1.5),
  nut = o("M0 -24C9 -24 12 -15 8 -7C6 -3 8 0 10 5C13 15 6 21 0 21S-13 15 -10 5C-8 0 -6 -3 -8 -7C-12 -15 -9 -24 0 -24Z", f("mPea")) + l("M-4 -21C-6 -14 -5 -8 -3 -3S-7 11 -4 18M3 -21C6 -14 5 -8 3 -3S7 11 4 18M-9 -15H8M-8 -9H7M-9 5H9M-10 12H10", "#a0702e", 1.2, 0.75) + l("M-6 -17C-7 -15 -7 -13 -6 -11M-8 8V12", "#fff3d6", 2, 0.9),
  drop = o("M0 -26C9 -13 16 -4 14 7C11 21 -11 21 -14 7C-16 -4 -9 -13 0 -26Z", f("mWhe")) + l("M-7 -3C-9 1 -10 5 -8.500 9", "#fff", 3) + t("M12 4C12 15 2 18 -6 15C4 14 9 10 12 4Z", "#8fb0ca", 0.55),
  pearl = `<circle r="17" fill="${f("mCas")}" stroke="${INK}" stroke-width="2.400"/>` + t("M-10 -8C-8 -13 -2 -14 1 -12C-2 -11 -7 -8 -8 -4C-10 -4 -11 -6 -10 -8Z", "#fff", 0.75) + l("M13 5C11 10 6 13 1 13.500", "#8ea3b5", 1.6, 0.7),
  bottle =
    o("M-6 -20H6V-13C12 -9 14 -5 14 1V22C14 26 12 27 9 27H-9C-12 27 -14 26 -14 22V1C-14 -5 -12 -9 -6 -13Z", "#e3eef6") +
    t("M-12.500 0C-7 -3 -3 3 3 0S10 -2 12.500 0V22C12.500 25 11 25.700 9 25.700H-9C-11 25.700 -12.500 25 -12.500 22Z", "#fff") +
    t("M12.500 0V22C12.500 25 11 25.700 9 25.700H2C7 22 9 12 8 -1C10 -1.500 11 -1 12.500 0Z", "#b4cbde", 0.8) +
    l("M-9.500 -4V18", "#fff", 2.4) + l("M-12.500 0C-7 -3 -3 3 3 0S10 -2 12.500 0", "#9db7cb", 1.2) +
    o("M-7 -25H7V-19H-7Z", f("mAlm"), 2.2),
  raisin = o("M-2 -12C6 -14 11 -8 11 -1C11 8 5 13 -2 12C-10 11 -13 4 -11 -3C-10 -8 -7 -11 -2 -12Z", f("mRai"), 2.2) + l("M-5 -8C-2 -5 -6 -2 -3 2S-5 7 -2 9M3 -9C5 -6 2 -3 5 0S3 6 5 8", "#23121b", 1.3) + l("M-8 -3C-8.500 0 -8 2 -7 4", "#c9a7b5", 1.6, 0.8),
  mash = o("M-9 -6C-7 -12 1 -13 4 -9C10 -10 14 -4 11 0C14 5 9 11 4 9C1 13 -7 12 -8 8C-14 7 -14 -2 -9 -6Z", f("mGri"), 2.2) + l("M-4 -5C-2 -3 -5 -1 -3 1M4 -4C6 -2 3 0 5 2M-4 5C-2 4 0 6 2 5M-8 1v.1M8 5v.1M0 -8v.1", "#e0a98f", 1.4, 0.8),
  berry = `<circle r="13.500" fill="${f("mBlu")}" stroke="${INK}" stroke-width="2.200"/>` + o("M-6 -9L-3 -7L0 -11L3 -7L7 -9L5 -4L6 0L1 -2L-3 0L-3 -4Z", "#2f4778", 1.6) + l("M-9 -2C-9.500 2 -8 5 -6 7", "#dbe6fa", 2, 0.85),
  monk = `<circle r="15" fill="${f("mMon")}" stroke="${INK}" stroke-width="2.200"/>` + l("M-3 -14C-9 -6 -9 6 -4 13M3 -14C9 -6 9 6 4 13M0 -14V14", "#eff4cd", 1.1, 0.8) + l("M0 -15C0 -18 1 -20 3 -21", INK, 2.6) + l("M-10 -4C-11 -1 -10.500 2 -10 4", "#fbfde6", 2, 0.8),
  pod = o("M0 -27C9 -20 14 -9 12 4C10 18 3 23 0 27C-3 23 -10 18 -12 4C-14 -9 -9 -20 0 -27Z", f("mCoc")) + l("M0 -24V23M-4 -21C-8 -9 -8 8 -3 21M4 -21C8 -9 8 8 3 21", "#2f1206", 1.5, 0.8) + l("M-8 -9C-9.500 -3 -9.500 2 -8.500 7", "#eab38d", 2.2, 0.8) + l("M0 -27C0 -30 1 -31 3 -32", INK, 3),
  // one long peel, still curling
  peel = [["M2 -26C-15 -23 -17 -13 -1 -11C16 -9 15 2 0 4C-13 6 -13 16 1 18C8 19 10 22 8 26", INK, 11.5], ["M2 -26C-15 -23 -17 -13 -1 -11C16 -9 15 2 0 4C-13 6 -13 16 1 18C8 19 10 22 8 26", "#f0932e", 7]].map(([d, c, w]) => l(d, c, w)).join("") + l("M-1 -27C-15 -23 -15 -15 0 -13C15 -11 15 -1 0 1.500C-12 4 -11 13 2 16", "#ffd59a", 2) + l("M12 -5C11 0 6 4 1 6M-10 -15C-7 -11 -2 -9 4 -8", "#c65f12", 1.6, 0.8),
  salt = o("M-11 -14L5 -19L16 -8L14 12L1 20L-14 11Z", f("mSal")) + t("M16 -8L14 12L1 20L4 -1Z", "#cf7f75", 0.6) + l("M-11 -14L4 -1L16 -8M4 -1L1 20", "#b5675d", 1.4) + l("M-8.500 -8L-10.500 7", "#fff", 2.6) + l("M-5 -14.500L4 -17", "#fff", 1.8),
  grain = o("M0 -10C5 -5 6 4 0 11C-6 4 -5 -5 0 -10Z", f("mOat"), 2) + l("M0 -7C-1.500 -1 -1 4 0 8", "#94682b", 1.2),
  // a sprig, as it grows
  sprig = l("M0 -24C-1 -8 1 8 0 20M0 -16C-6 -14 -9 -11 -10 -7M0 -13C6 -11 9 -8 10 -4M0 -1C-5 1 -8 3 -9 7M0 1C5 3 8 5 9 9", "#a9802f", 1.8) + put(-11, 0, 0.72, 16, grain) + put(11, 3, 0.72, -16, grain) + put(-9.5, 15, 0.72, 12, grain) + put(9.5, 17, 0.72, -12, grain) + put(0, 26, 0.76, 0, grain),
  husk = o("M0 -19C8 -13 11 -3 9 5C7 15 -7 15 -9 5C-11 -3 -8 -13 0 -19Z", f("mIsa"), 2.2) + l("M1 -16C-5 -8 -6 3 -2 12M4 -12C0 -6 0 0 1 4", "#c39a86", 1.4) + l("M-6 -3C-7 0 -6.500 3 -6 5", "#fff", 2),
  seed = o("M0 -9C5 -4 7 1 5 6C3 10 -3 10 -5 6C-7 1 -5 -4 0 -9Z", f("mFla"), 1.9) + l("M-2 -3C-3.500 0 -3.500 2 -3 4", "#ffd9ae", 1.5);

export const HUNG = {
  peanut: thread("M0 0V6") + put(0, 30, 1.06, 8, nut),
  whey: thread("M0 0V6") + put(0, 32, 0.96, 0, drop),
  casein: thread("M0 0V14") + put(0, 32, 1.06, 0, pearl),
  crunch: thread("M0 0L-17 8M0 0L17 12") + put(-17, 28, 1, 6, almond) + put(18, 30, 1.05, -8, walnut),
  milk: thread("M0 0V6") + put(0, 30, 0.96, 0, bottle),
  sweet: thread("M0 0L-38 16M0 0L-13 27M0 0L14 8M0 0L41 14") + put(-39, 28, 1, -10, raisin) + put(-13, 37, 0.92, 6, mash) + put(14, 22, 1, 0, berry) + put(42, 34, 0.98, 0, monk),
  cocoa: thread("M0 0V4") + put(0, 31, 0.88, 0, pod),
  zest: thread("M0 0V6") + put(0, 31, 0.94, 0, peel),
  salt: thread("M0 0V10") + put(0, 30, 0.96, 0, salt),
  steady: thread("M0 0V4M0 0L-33 14M0 0L30 18") + put(0, 26, 0.95, 0, sprig) + put(-34, 32, 1.04, 6, husk) + put(28, 26, 0.95, -20, seed) + put(40, 32, 0.95, 14, seed) + put(31, 42, 0.95, 40, seed),
};
// one drawing on its own, with its own paint so it never depends on a closed scene
export const lone = (k) =>
  `<svg viewBox="-30 -32 60 64" aria-hidden="true"><defs>${PAINT}</defs>${{ drop, oat: sprig, almond, berry, pod }[k]}</svg>`.replace(/(id="|#)m(?=[A-Z])/g, `$1${k}-m`);
