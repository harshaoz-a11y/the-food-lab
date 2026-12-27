// He shoves a chest across the page when somebody goes to Protein 11 or leaves it (public/turn.js plays it).
// Not loaded by any page: these are the drawings behind public/home/push.webp, eight steps and the chest.
import { drawing } from "./hero";

const INK = "#2a1d14";
export const STEPS = 8,
  MAN = { x: -112, y: -252, w: 236, h: 260 },
  CHEST = { x: -8, y: -168, w: 214, h: 176 };
export const step = (i) => {
  const p = (i / STEPS) * 2 * Math.PI,
    // a foot is planted and driven back, then lifted and brought through
    foot = (a) => {
      a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      const s = a / (2 * Math.PI);
      if (s < 0.55) return [22 - (s / 0.55) * 104, 0, 0];
      const u = (s - 0.55) / 0.45;
      return [-82 + u * 104, -Math.sin(u * Math.PI) * 20, u];
    },
    [lx, ly] = foot(p),
    [rx, ry] = foot(p + Math.PI),
    bob = Math.cos(p * 2) * 2.2;
  const him = drawing({ px: -26, py: -84 + bob, lean: 37, h: -26, a: 80 - bob * 0.4, b: 98, c: 80 - bob * 0.4, d: 98, lx, ly, lf: 0.95, rx, ry, rf: 0.95, lk: 1, rk: 1, m: -0.35, soft: 1, side: 1 }),
    drop = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-4 6 -4.500 10 0 10.500S4.500 6 0 0Z" fill="#cfe3f2" stroke="${INK}" stroke-width="2"/>`,
    k = (i % 4) / 4;
  return `<g class="mini big yuck"><ellipse cx="-22" cy="0" rx="88" ry="7" fill="url(#cst)"/>${him}${drop(-14 - k * 26, -206 + k * 34 - Math.sin(k * 3) * 12, 1.1)}${drop(-34 - ((k + 0.5) % 1) * 24, -186 + ((k + 0.5) % 1) * 30, 0.85)}</g>`;
};
// an old travelling chest: planks, steel corners, a jute handle
export const chest = () => {
  const b = (d, f, w = 4) => `<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,
    l = (d, w = 2, c = INK, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`,
    corner = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})">${b("M0 0H30V7L22 9L9 22L7 30H0Z", "url(#bez)", 2.6)}<circle cx="7" cy="7" r="2.200" fill="${INK}"/><circle cx="21" cy="5" r="1.600" fill="${INK}"/><circle cx="5" cy="21" r="1.600" fill="${INK}"/></g>`;
  return `<ellipse cx="98" cy="0" rx="112" ry="8" fill="url(#cst)"/>${b("M4 -104H192V-4H4Z", "#dcae74")}<path d="M150 -102H190V-6H60C120 -14 146 -52 150 -102Z" fill="#a9763b" opacity=".45"/>${l("M6 -70H190M6 -37H190", 2.4)}${l("M22 -88C50 -92 70 -84 96 -88M118 -86C140 -90 158 -84 176 -88M20 -54C44 -50 60 -56 84 -53M112 -52C136 -56 160 -50 178 -54M24 -20C52 -24 74 -16 100 -20M126 -21C146 -18 162 -24 176 -20", 1.8, "#8a5a28", 0.75)}${b("M0 -104C2 -138 14 -152 34 -152H162C182 -152 194 -138 196 -104Z", "#e6bd86")}<path d="M150 -150H164C182 -150 192 -136 193 -106H120C142 -114 152 -130 150 -150Z" fill="#a9763b" opacity=".4"/>${l("M8 -124H188M22 -141H174", 2.2)}${l("M34 -147C70 -149 110 -146 150 -148", 2.4, "#fff3df", 0.9)}${b("M-2 -110H198V-98H-2Z", "url(#bez)", 3)}${b("M40 -152H54V-4H40ZM142 -152H156V-4H142Z", "url(#bez)", 2.6)}${[-144, -118, -80, -46, -14].map((y) => `<circle cx="47" cy="${y}" r="2.200" fill="${INK}"/><circle cx="149" cy="${y}" r="2.200" fill="${INK}"/>`).join("")}${corner(3, -3, 1, -1)}${corner(193, -3, -1, -1)}${b("M86 -116H110V-86C110 -80 104 -76 98 -76S86 -80 86 -86Z", "url(#bez)", 3)}<circle cx="98" cy="-96" r="3.600" fill="${INK}"/>${l("M98 -95V-87", 3.4)}<g text-anchor="middle" font-family="EB Garamond,serif" font-weight="500" fill="#7d1608"><text x="98" y="-46" font-size="17.500">PROTEIN</text><text x="98" y="-13" font-size="33">11</text></g>`;
};
