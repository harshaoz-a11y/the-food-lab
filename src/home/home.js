// The home page. Everything here runs on plain DOM: the drawn man, the day that falls apart,
// the kitchen box, the treadmill and the wrapper, and the sheet of paper that gives under a finger.
import { trackCallsToAction } from "../lib/analytics";

{
  const $ = (i) => document.getElementById(i);
  // Every heading is inked word by word; the pen is dipped every fifth word.
  document.querySelectorAll("[data-ink]").forEach((h) => {
    let n = 0;
    const O = [1, 0.93, 0.86, 0.79, 0.72];
    const run = (el, fix) =>
      [...el.childNodes].forEach((c) => {
        if (c.nodeType == 3) {
          const f = document.createDocumentFragment();
          c.data.split(/(\s+)/).forEach((t) => {
            if (!t.trim()) {
              f.append(t);
              return;
            }
            const s = document.createElement("span");
            s.className = "k";
            s.style.cssText = `--n:${n};--o:${fix || O[n % 5]}`;
            s.textContent = t;
            f.append(s);
            n++;
          });
          c.replaceWith(f);
        } else if (c.className == "ct") {
          c.classList.add("k");
          c.style.cssText = `--n:${n};--o:1`;
        } else if (c.dataset && c.tagName != "BR") run(c, c.dataset.o);
      });
    run(h);
  });
  $("off").innerHTML = $("off")
    .textContent.split(" ")
    .map((t, i) => `<span style="--j:${i}">${t}</span>`)
    .join(" ");
  const D = [
    [
      "mom",
      "Working mom",
      2,
      [
        ["Breakfast", 0, "Alarm missed. Coffee, standing."],
        ["Lunch", 1, "Eaten between calls."],
        ["Snack", 1, "Nuts, at 11:05."],
        ["Dinner", 0, "Cooked for everyone. Ate last."],
      ],
    ],
    [
      "ceo",
      "CEO",
      1,
      [
        ["Breakfast", 0, "Black coffee in the car."],
        ["Lunch", 0, "Went cold beside the laptop."],
        ["Snack", 0, "Another call. Chai at six."],
        ["Dinner", 1, "Late, but at the table."],
      ],
    ],
    [
      "analyst",
      "Analyst",
      1,
      [
        ["Breakfast", 1, "Cereal at the desk."],
        ["Lunch", 0, "Whatever delivered fastest."],
        ["Snack", 0, "Fifth coffee instead."],
        ["Dinner", 0, "Home at 9:36. Too tired to cook."],
      ],
    ],
  ];

  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  // Small objects, drawn in ink with one touch of pigment: [pigment, lines, solid ink]
  const OB = {
    chai: [["#b5622c", "M33 40C42 45 58 45 67 40L63 82Q50 88 37 82Z"]],
    dal: [["#dda022", "M17 43C24 32 76 32 83 43C76 54 24 54 17 43Z"]],
    lime: [
      ["#6f9a2b", "M50 14a36 36 0 1 0 .1 0ZM50 22a28 28 0 1 1-.1 0Z"],
      ["#b9cf63", "M50 24a26 26 0 1 0 .1 0Z"],
    ],
    mango: [
      ["#eda32c", "M62 20C40 16 18 36 18 58C18 78 36 88 54 84C76 79 88 58 82 40C79 30 72 22 62 20Z"],
      ["#6f9a2b", "M62 20C66 8 80 4 90 8C86 18 74 24 62 20Z"],
    ],
    samosa: [["#d08a35", "M50 14C56 14 88 74 86 80C80 87 20 87 14 80C12 74 44 14 50 14Z"]],
    jalebi: [["#ee8a1d", "M50 14a36 36 0 1 0 .1 0Z"]],
    moon: [["#e3c777", "M60 12C32 18 22 52 42 74C54 87 76 86 86 73C62 73 47 44 60 12Z"]],
    biscuit: [["#cf9648", "M16 32Q50 25 84 32Q88 50 84 70Q50 77 16 70Q12 50 16 32Z"]],
    rice: [["#d9e0d2", "M14 52C16 76 34 87 50 87S84 76 86 52Z"]],
    egg: [["#e9c79c", "M50 12C32 12 21 44 21 61C21 79 34 89 50 89S79 79 79 61C79 44 68 12 50 12Z"]],
    wheat: [
      [
        "#d9a23a",
        "M50 8C44 16 44 22 50 30C56 22 56 16 50 8ZM46 26C35 24 32 32 34 40C44 42 48 36 46 26ZM54 26C65 24 68 32 66 40C56 42 52 36 54 26ZM46 42C35 40 32 48 34 56C44 58 48 52 46 42ZM54 42C65 40 68 48 66 56C56 58 52 52 54 42Z",
      ],
    ],
    leaf: [["#6f9a2b", "M50 6C28 16 22 40 32 62C38 70 46 72 50 72C56 72 62 70 68 62C78 40 72 16 50 6Z"]],
    shaker: [["#c8674a", "M35 34L39 88H61L65 34Z"]],
  };
  const LN = {
    chai: [
      "M30 24L37 83Q50 89 63 83L70 24",
      "M30 24C34 17 66 17 70 24C66 31 34 31 30 24Z",
      "M33 40C42 45 58 45 67 40",
      "M43 50L45 78",
      "M51 51V80",
      "M58 50L56 78",
      "M42 11c-5-5 4-7 0-13",
      "M56 11c5-5-4-7 0-13",
    ],
    dal: [
      "M11 43C18 28 82 28 89 43C82 59 18 59 11 43Z",
      "M11 43C13 73 32 86 50 86S87 73 89 43",
      "M38 40c3-2 6-2 8 0",
      "M55 45c3-2 6-2 8 0",
      "M28 45c2-1 4-1 6 0",
      "M54 38C58 30 66 30 70 36C64 41 58 42 54 38Z",
      "M20 62C27 73 36 78 44 80",
    ],
    lime: [
      "M50 13C28 13 13 29 14 50S30 87 51 86S87 70 86 49S71 13 50 13Z",
      "M50 22C34 22 23 34 23 50S35 77 50 77S77 66 77 50S66 22 50 22Z",
      "M50 50L50 26",
      "M50 50L71 38",
      "M50 50L70 64",
      "M50 50L49 74",
      "M50 50L29 63",
      "M50 50L30 37",
    ],
    mango: [
      "M62 20C40 16 18 36 18 58C18 78 36 88 54 84C76 79 88 58 82 40C79 30 72 22 62 20Z",
      "M62 20C66 8 80 4 90 8C86 18 74 24 62 20Z",
      "M62 20C61 15 60 12 57 9",
      "M28 60C29 68 34 74 40 76",
      "M66 14C73 14 80 11 86 9",
    ],
    samosa: [
      "M50 14C56 14 88 74 86 80C80 87 20 87 14 80C12 74 44 14 50 14Z",
      "M50 14C46 34 36 60 24 79",
      "M58 40l5 4",
      "M52 54l6 3",
      "M64 62l6 3",
      "M46 70l7 2",
      "M20 80q4-5 8 0t8 0 8 0 8 0 8 0 8 0 8 0",
    ],
    jalebi: [
      "M50 50C54 46 58 52 53 56C45 62 37 52 42 43C49 32 66 38 66 53C66 70 46 77 34 66C20 52 30 26 51 25C76 24 86 48 78 67C70 85 44 90 27 78C10 65 12 34 30 20",
      "M30 20C40 11 56 11 66 16",
    ],
    moon: [
      "M60 12C32 18 22 52 42 74C54 87 76 86 86 73C62 73 47 44 60 12Z",
      "M36 44L43 40",
      "M37 53L46 48",
      "M41 62L51 56",
      "M47 70L57 64",
      "M78 24V36",
      "M72 30H84",
      "M88 46V52",
      "M85 49H91",
    ],
    biscuit: [
      "M16 32Q50 25 84 32Q88 50 84 70Q50 77 16 70Q12 50 16 32Z",
      "M22 38Q50 32 78 38Q81 50 78 64Q50 70 22 64Q19 50 22 38Z",
      "M16 70L18 76Q50 83 82 76L84 70",
      "M32 45h.1",
      "M50 43h.1",
      "M68 45h.1",
      "M32 57h.1",
      "M50 59h.1",
      "M68 57h.1",
      "M41 51h.1",
      "M59 51h.1",
    ],
    rice: [
      "M11 51H89C88 76 68 87 50 87S12 76 11 51Z",
      "M17 50C20 28 36 17 51 17S80 29 83 50",
      "M33 36l6-3",
      "M46 27l6 2",
      "M58 35l6-2",
      "M42 42l6 1",
      "M69 43l5 2",
      "M27 45l5-2",
      "M56 46l5-2",
      "M20 66C27 76 36 80 44 82",
    ],
    egg: [
      "M50 12C32 12 21 44 21 61C21 79 34 89 50 89S79 79 79 61C79 44 68 12 50 12Z",
      "M66 78C72 73 74 66 74 58",
      "M60 82C64 80 67 77 69 74",
      "M34 44C36 36 39 30 43 26",
    ],
    wheat: [
      "M50 96C49 76 50 56 50 30",
      "M50 8C44 16 44 22 50 30C56 22 56 16 50 8Z",
      "M46 26C35 24 32 32 34 40C44 42 48 36 46 26Z",
      "M54 26C65 24 68 32 66 40C56 42 52 36 54 26Z",
      "M46 42C35 40 32 48 34 56C44 58 48 52 46 42Z",
      "M54 42C65 40 68 48 66 56C56 58 52 52 54 42Z",
      "M50 8V-2",
      "M34 30L27 21",
      "M66 30L73 21",
    ],
    leaf: [
      "M50 98C51 76 50 40 50 18",
      "M50 6C28 16 22 40 32 62C38 70 46 72 50 72C56 72 62 70 68 62C78 40 72 16 50 6Z",
      "M50 34L38 26",
      "M50 34L62 26",
      "M50 48L34 40",
      "M50 48L66 40",
      "M50 61L37 55",
      "M50 61L63 55",
    ],
    shaker: [
      "M34 30L39 89H61L66 30",
      "M31 18H69V30H31Z",
      "M42 18V9H56V18",
      "M36 48C44 51 56 51 64 48",
      "M55 58h6",
      "M55 67h5",
      "M54 76h5",
      "M42 56L44 80",
    ],
  };
  // Fibre, for and against: a full bowl, and one lonely pea.
  OB.full = [
    ["#6f9a2b", "M14 53C8 42 18 31 27 36C24 24 38 17 44 27C48 14 64 16 63 28C74 22 86 32 79 41C87 45 86 50 85 53Z"],
    ["#e07b1f", "M48 53L58 22L67 26L60 53Z"],
    ["#9b3b2a", "M22 47a5 5.500 0 1 0 .1 0ZM35 44a5 5.500 0 1 0 .1 0ZM76 45a5 5.500 0 1 0 .1 0Z"],
  ];
  LN.full = [
    "M11 53H89C88 77 68 88 50 88S12 77 11 53Z",
    "M14 53C8 42 18 31 27 36C24 24 38 17 44 27C48 14 64 16 63 28C74 22 86 32 79 41C87 45 86 50 85 53",
    "M48 53L58 22Q63 21 67 26L60 53",
    "M55 34l6 2",
    "M53 42l6 2",
    "M22 47a5 5.500 0 1 0 .1 0Z",
    "M35 44a5 5.500 0 1 0 .1 0Z",
    "M76 45a5 5.500 0 1 0 .1 0Z",
    "M27 36C31 38 33 42 32 45",
    "M20 68C27 78 36 82 44 84",
  ];
  OB.low = [["#6f9a2b", "M50 48a5 5 0 1 0 .1 0Z"]];
  LN.low = [
    "M11 53C18 43 82 43 89 53C82 64 18 64 11 53Z",
    "M11 53C13 77 32 88 50 88S87 77 89 53",
    "M50 48a5 5 0 1 0 .1 0Z",
    "M20 70C27 79 36 83 44 85",
  ];
  // Each thing gets a body, a light side and a shadow.
  const SIL = {
    chai: "M30 24L37 83Q50 89 63 83L70 24C66 17 34 17 30 24Z",
    dal: "M11 43C18 28 82 28 89 43C87 73 68 86 50 86S13 73 11 43Z",
    lime: LN.lime[0],
    mango: LN.mango[0] + LN.mango[1],
    samosa: LN.samosa[0],
    jalebi: OB.jalebi[0][1],
    biscuit: "M16 32Q50 25 84 32Q88 50 84 70L82 76Q50 83 18 76L16 70Q12 50 16 32Z",
    rice: "M11 51H17C20 28 36 17 51 17S80 29 83 50L89 51C88 76 68 87 50 87S12 76 11 51Z",
    egg: LN.egg[0],
    wheat: OB.wheat[0][1],
    shaker: "M42 9H56V18H69V30H66L61 89H39L34 30H31V18H42Z",
    full: "M11 53H14C8 42 18 31 27 36C24 24 38 17 44 27C48 14 64 16 63 28C74 22 86 32 79 41C87 45 86 50 85 53H89C88 77 68 88 50 88S12 77 11 53Z",
    low: "M11 53C18 43 82 43 89 53C87 77 68 88 50 88S13 77 11 53Z",
  };
  const HI = {
    chai: "M36 38L40 74",
    dal: "M18 56C21 66 26 72 32 76",
    lime: "M19 42C22 31 30 23 39 20",
    mango: "M25 52C27 42 34 33 43 29",
    samosa: "M42 34C38 46 33 58 27 68",
    biscuit: "M21 34Q34 31 46 31",
    rice: "M18 60C21 69 27 75 34 79",
    egg: "M29 58C29 48 32 38 37 31",
    shaker: "M41 40L44 78",
    full: "M18 62C21 70 27 76 34 80",
    low: "M18 63C21 71 27 77 34 81",
    jalebi: "M20 42C23 32 30 25 38 22",
  };
  document.body.insertAdjacentHTML(
    "afterbegin",
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="vol" x1="0" y1=".1" x2="1" y2=".55"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#4a7396" stop-opacity=".07"/><stop offset="1" stop-color="#4a7396" stop-opacity=".42"/></linearGradient><radialGradient id="old" cx=".36" cy=".27" r=".86" fx=".32" fy=".22"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".48" stop-color="#5d7c98" stop-opacity=".07"/><stop offset=".74" stop-color="#3f6485" stop-opacity=".34"/><stop offset=".86" stop-color="#2f5273" stop-opacity=".5"/><stop offset=".95" stop-color="#8fb2cf" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></radialGradient><linearGradient id="win" x1=".1" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fff" stop-opacity=".82"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient><radialGradient id="bead" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#eef4f9"/><stop offset=".55" stop-color="#93a6b6"/><stop offset=".72" stop-color="#53687a"/><stop offset=".86" stop-color="#b9c9d6"/><stop offset="1" stop-color="#f2f7fb"/></radialGradient><linearGradient id="bez" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".16" stop-color="#90a4b6"/><stop offset=".3" stop-color="#f7fbfe"/><stop offset=".47" stop-color="#5f7689"/><stop offset=".6" stop-color="#fff"/><stop offset=".76" stop-color="#a7b8c6"/><stop offset=".9" stop-color="#4f6577"/><stop offset="1" stop-color="#e8eff5"/></linearGradient><radialGradient id="dial" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fbfdff"/><stop offset="1" stop-color="#d9e6f1"/></radialGradient><linearGradient id="gold" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff6d2"/><stop offset=".28" stop-color="#eab63c"/><stop offset=".46" stop-color="#fff3c0"/><stop offset=".54" stop-color="#c98a14"/><stop offset=".8" stop-color="#e9b236"/><stop offset="1" stop-color="#9a660c"/></linearGradient><radialGradient id="dome" cx=".4" cy=".2" r=".95"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#fff"/><stop offset=".86" stop-color="#dfebf5"/><stop offset=".95" stop-color="#c9dcec"/><stop offset="1" stop-color="#f7fbff"/></radialGradient><radialGradient id="cst"><stop offset="0" stop-color="#4a7396" stop-opacity=".5"/><stop offset=".55" stop-color="#4a7396" stop-opacity=".22"/><stop offset="1" stop-color="#4a7396" stop-opacity="0"/></radialGradient></defs></svg>',
  );
  const SP = {
    dal: '<g transform="translate(50 52) rotate(-8)"><ellipse cx="1.6" cy="3.8" rx="11" ry="8" fill="#4a7396" opacity=".16"/><ellipse rx="10.5" ry="8.4" fill="#fff"/><ellipse class="pt" rx="10.5" ry="8.4" fill="#ee7b3c"/><ellipse rx="10.5" ry="8.4" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-5.2 -2.5Q-3.1 -5 0.5 -5.2" style="stroke-width:1.6"/><g class="ln"><ellipse rx="10.5" ry="8.4" style="stroke-width:1.8"/></g></g><g transform="translate(29 44) rotate(20)"><ellipse cx="1.6" cy="3.3" rx="8.8" ry="6.9" fill="#4a7396" opacity=".16"/><ellipse rx="8.4" ry="7.2" fill="#fff"/><ellipse class="pt" rx="8.4" ry="7.2" fill="#f08d4a"/><ellipse rx="8.4" ry="7.2" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.2 -2.2Q-2.5 -4.3 0.4 -4.5" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8.4" ry="7.2" style="stroke-width:1.8"/></g></g><g transform="translate(69 41) rotate(-22)"><ellipse cx="1.6" cy="3" rx="9" ry="6.4" fill="#4a7396" opacity=".16"/><ellipse rx="8.6" ry="6.7" fill="#fff"/><ellipse class="pt" rx="8.6" ry="6.7" fill="#e56a30"/><ellipse rx="8.6" ry="6.7" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.3 -2Q-2.6 -4 0.4 -4.2" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8.6" ry="6.7" style="stroke-width:1.8"/></g></g><g transform="translate(37 67) rotate(8)"><ellipse cx="1.6" cy="3.2" rx="9.2" ry="6.9" fill="#4a7396" opacity=".16"/><ellipse rx="8.8" ry="7.2" fill="#fff"/><ellipse class="pt" rx="8.8" ry="7.2" fill="#ee7b3c"/><ellipse rx="8.8" ry="7.2" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.4 -2.2Q-2.6 -4.3 0.4 -4.5" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8.8" ry="7.2" style="stroke-width:1.8"/></g></g><g transform="translate(63 69) rotate(-12)"><ellipse cx="1.6" cy="3.4" rx="9.5" ry="7.2" fill="#4a7396" opacity=".16"/><ellipse rx="9" ry="7.6" fill="#fff"/><ellipse class="pt" rx="9" ry="7.6" fill="#f08d4a"/><ellipse rx="9" ry="7.6" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.5 -2.3Q-2.7 -4.5 0.5 -4.7" style="stroke-width:1.6"/><g class="ln"><ellipse rx="9" ry="7.6" style="stroke-width:1.8"/></g></g><g transform="translate(83 58) rotate(30)"><ellipse cx="1.6" cy="2.9" rx="8.4" ry="6.1" fill="#4a7396" opacity=".16"/><ellipse rx="8" ry="6.4" fill="#fff"/><ellipse class="pt" rx="8" ry="6.4" fill="#e56a30"/><ellipse rx="8" ry="6.4" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4 -1.9Q-2.4 -3.8 0.4 -4" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8" ry="6.4" style="stroke-width:1.8"/></g></g><g transform="translate(16 60) rotate(-26)"><ellipse cx="1.6" cy="2.9" rx="8.2" ry="6.2" fill="#4a7396" opacity=".16"/><ellipse rx="7.8" ry="6.6" fill="#fff"/><ellipse class="pt" rx="7.8" ry="6.6" fill="#ee7b3c"/><ellipse rx="7.8" ry="6.6" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.9 -2Q-2.3 -3.9 0.4 -4.1" style="stroke-width:1.6"/><g class="ln"><ellipse rx="7.8" ry="6.6" style="stroke-width:1.8"/></g></g><g transform="translate(47 31) rotate(14)"><ellipse cx="1.6" cy="2.8" rx="8.2" ry="5.9" fill="#4a7396" opacity=".16"/><ellipse rx="7.8" ry="6.2" fill="#fff"/><ellipse class="pt" rx="7.8" ry="6.2" fill="#f08d4a"/><ellipse rx="7.8" ry="6.2" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.9 -1.9Q-2.3 -3.7 0.4 -3.9" style="stroke-width:1.6"/><g class="ln"><ellipse rx="7.8" ry="6.2" style="stroke-width:1.8"/></g></g><g transform="translate(50 84) rotate(4)"><ellipse cx="1.6" cy="3" rx="8.6" ry="6.4" fill="#4a7396" opacity=".16"/><ellipse rx="8.2" ry="6.7" fill="#fff"/><ellipse class="pt" rx="8.2" ry="6.7" fill="#e56a30"/><ellipse rx="8.2" ry="6.7" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.1 -2Q-2.5 -4 0.4 -4.2" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8.2" ry="6.7" style="stroke-width:1.8"/></g></g><g transform="translate(24 81) rotate(-14)"><ellipse cx="1.6" cy="2.7" rx="8" ry="5.6" fill="#4a7396" opacity=".16"/><ellipse rx="7.6" ry="5.9" fill="#fff"/><ellipse class="pt" rx="7.6" ry="5.9" fill="#ee7b3c"/><ellipse rx="7.6" ry="5.9" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.8 -1.8Q-2.3 -3.6 0.4 -3.7" style="stroke-width:1.6"/><g class="ln"><ellipse rx="7.6" ry="5.9" style="stroke-width:1.8"/></g></g><g transform="translate(77 81) rotate(18)"><ellipse cx="1.6" cy="3" rx="8.2" ry="6.4" fill="#4a7396" opacity=".16"/><ellipse rx="7.8" ry="6.7" fill="#fff"/><ellipse class="pt" rx="7.8" ry="6.7" fill="#f08d4a"/><ellipse rx="7.8" ry="6.7" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.9 -2Q-2.3 -4 0.4 -4.2" style="stroke-width:1.6"/><g class="ln"><ellipse rx="7.8" ry="6.7" style="stroke-width:1.8"/></g></g><g transform="translate(90 38) rotate(-8)"><ellipse cx="1.6" cy="2.4" rx="6.9" ry="5" fill="#4a7396" opacity=".16"/><ellipse rx="6.6" ry="5.3" fill="#fff"/><ellipse class="pt" rx="6.6" ry="5.3" fill="#e56a30"/><ellipse rx="6.6" ry="5.3" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.3 -1.6Q-2 -3.2 0.3 -3.3" style="stroke-width:1.6"/><g class="ln"><ellipse rx="6.6" ry="5.3" style="stroke-width:1.8"/></g></g><g transform="translate(9 42) rotate(12)"><ellipse cx="1.6" cy="2.4" rx="6.7" ry="5" fill="#4a7396" opacity=".16"/><ellipse rx="6.4" ry="5.2" fill="#fff"/><ellipse class="pt" rx="6.4" ry="5.2" fill="#ee7b3c"/><ellipse rx="6.4" ry="5.2" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.2 -1.6Q-1.9 -3.1 0.3 -3.3" style="stroke-width:1.6"/><g class="ln"><ellipse rx="6.4" ry="5.2" style="stroke-width:1.8"/></g></g>',
    rice: '<g transform="translate(50 34) rotate(-34)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(28 44) rotate(26)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(72 42) rotate(12)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(50 54) rotate(-10)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(18 62) rotate(-38)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(35 66) rotate(16)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(66 63) rotate(-28)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(86 62) rotate(34)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(52 76) rotate(22)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(28 84) rotate(-12)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(74 82) rotate(-6)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g><g transform="translate(50 93) rotate(-20)"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" transform="translate(1.4 2.2)" fill="#4a7396" opacity=".18"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="#fff"/><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" fill="url(#vol)" opacity=".5"/><g class="ln"><path d="M-11.5 0.4C-9.2 -4.9 6.3 -5.3 11.5 -0.4C8 4.7 -8 4.9 -11.5 0.4Z" style="stroke-width:1.8"/></g></g>',
    lime: '<path d="M42 33C46 17 68 10 82 19C86 21 90 21 94 24C95 28 92 31 92 35C93 53 76 64 60 60C46 56 39 46 42 33Z" fill="#fff"/><path class="pt" d="M42 33C46 17 68 10 82 19C86 21 90 21 94 24C95 28 92 31 92 35C93 53 76 64 60 60C46 56 39 46 42 33Z" fill="#5f9226"/><path d="M42 33C46 17 68 10 82 19C86 21 90 21 94 24C95 28 92 31 92 35C93 53 76 64 60 60C46 56 39 46 42 33Z" fill="url(#vol)"/><path class="hi" d="M51 32C54 25 60 21 67 20"/><path d="M66 14C60 3 46 1 36 6C42 16 54 20 66 14Z" fill="#fff"/><path class="pt" d="M66 14C60 3 46 1 36 6C42 16 54 20 66 14Z" fill="#3f7d2c"/><g class="ln"><path d="M42 33C46 17 68 10 82 19C86 21 90 21 94 24C95 28 92 31 92 35C93 53 76 64 60 60C46 56 39 46 42 33Z"/><path d="M66 14C60 3 46 1 36 6C42 16 54 20 66 14ZM66 14C56 12 47 9 41 7"/><path d="M80 44h.1M74 51h.1M84 36h.1M70 43h.1" style="stroke-width:2.4"/></g><circle cx="37" cy="61" r="26" fill="#fff"/><path class="pt" fill-rule="evenodd" d="M37 35a26 26 0 1 0 .1 0ZM37 38.5a22.5 22.5 0 1 1 -.1 0Z" fill="#5f9226"/><path class="pt" d="M40.2 62.5L56.9 65.9Q57.7 70.9 52.8 74.1ZM38.2 64.4L47.6 78.5Q44.6 82.6 38.9 81.4ZM35.5 64.2L32.1 80.9Q27.1 81.7 23.9 76.8ZM33.6 62.2L19.5 71.6Q15.4 68.6 16.6 62.9ZM33.8 59.5L17.1 56.1Q16.3 51.1 21.2 47.9ZM35.8 57.6L26.4 43.5Q29.4 39.4 35.1 40.6ZM38.5 57.8L41.9 41.1Q46.9 40.3 50.1 45.2ZM40.4 59.8L54.5 50.4Q58.6 53.4 57.4 59.1Z" fill="#b4d04e"/><g class="ln"><circle cx="37" cy="61" r="26"/><path d="M40.2 62.5L56.9 65.9Q57.7 70.9 52.8 74.1ZM38.2 64.4L47.6 78.5Q44.6 82.6 38.9 81.4ZM35.5 64.2L32.1 80.9Q27.1 81.7 23.9 76.8ZM33.6 62.2L19.5 71.6Q15.4 68.6 16.6 62.9ZM33.8 59.5L17.1 56.1Q16.3 51.1 21.2 47.9ZM35.8 57.6L26.4 43.5Q29.4 39.4 35.1 40.6ZM38.5 57.8L41.9 41.1Q46.9 40.3 50.1 45.2ZM40.4 59.8L54.5 50.4Q58.6 53.4 57.4 59.1Z" style="stroke-width:1.5"/></g>',
    chai: '<ellipse cx="50" cy="88" rx="42" ry="8" fill="url(#cst)"/><path d="M17 42H75C75 66 66 80 46 80S17 66 17 42Z" fill="#fff"/><path class="pt" d="M22 43C34 48 58 48 70 43C58 38 34 38 22 43Z" fill="#a4521f"/><path d="M17 42H75C75 66 66 80 46 80S17 66 17 42Z" fill="url(#vol)"/><g class="ln"><path d="M17 42C28 34 64 34 75 42C75 66 66 80 46 80S17 66 17 42ZM17 42C28 50 64 50 75 42"/><path d="M74 48C88 44 92 62 69 66"/><path d="M8 84C24 94 68 94 84 84"/><path d="M33 45C31 54 34 58 32 63" style="stroke-width:1.6"/><path d="M38 28c-5-5 4-8 0-14M52 27c5-5-4-8 0-14"/></g><path d="M26 62L38 64L36 76L24 74Z" fill="#fff"/><path class="pt" d="M26 62L38 64L36 76L24 74Z" fill="#c23a26"/><g class="ln"><path d="M26 62L38 64L36 76L24 74Z" style="stroke-width:1.8"/></g>',
    sprout:
      '<g transform="translate(50 52) rotate(-8)"><ellipse cx="1.6" cy="3.8" rx="11" ry="8" fill="#4a7396" opacity=".16"/><ellipse rx="10.5" ry="8.4" fill="#fff"/><ellipse class="pt" rx="10.5" ry="8.4" fill="#ee7b3c"/><ellipse rx="10.5" ry="8.4" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-5.2 -2.5Q-3.1 -5 0.5 -5.2" style="stroke-width:1.6"/><g class="ln"><ellipse rx="10.5" ry="8.4" style="stroke-width:1.8"/></g></g><g transform="translate(29 44) rotate(20)"><ellipse cx="1.6" cy="3.3" rx="8.8" ry="6.9" fill="#4a7396" opacity=".16"/><ellipse rx="8.4" ry="7.2" fill="#fff"/><ellipse class="pt" rx="8.4" ry="7.2" fill="#f08d4a"/><ellipse rx="8.4" ry="7.2" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.2 -2.2Q-2.5 -4.3 0.4 -4.5" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8.4" ry="7.2" style="stroke-width:1.8"/></g></g><g transform="translate(69 41) rotate(-22)"><ellipse cx="1.6" cy="3" rx="9" ry="6.4" fill="#4a7396" opacity=".16"/><ellipse rx="8.6" ry="6.7" fill="#fff"/><ellipse class="pt" rx="8.6" ry="6.7" fill="#e56a30"/><ellipse rx="8.6" ry="6.7" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.3 -2Q-2.6 -4 0.4 -4.2" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8.6" ry="6.7" style="stroke-width:1.8"/></g></g><g transform="translate(37 67) rotate(8)"><ellipse cx="1.6" cy="3.2" rx="9.2" ry="6.9" fill="#4a7396" opacity=".16"/><ellipse rx="8.8" ry="7.2" fill="#fff"/><ellipse class="pt" rx="8.8" ry="7.2" fill="#ee7b3c"/><ellipse rx="8.8" ry="7.2" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.4 -2.2Q-2.6 -4.3 0.4 -4.5" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8.8" ry="7.2" style="stroke-width:1.8"/></g></g><g transform="translate(63 69) rotate(-12)"><ellipse cx="1.6" cy="3.4" rx="9.5" ry="7.2" fill="#4a7396" opacity=".16"/><ellipse rx="9" ry="7.6" fill="#fff"/><ellipse class="pt" rx="9" ry="7.6" fill="#f08d4a"/><ellipse rx="9" ry="7.6" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.5 -2.3Q-2.7 -4.5 0.5 -4.7" style="stroke-width:1.6"/><g class="ln"><ellipse rx="9" ry="7.6" style="stroke-width:1.8"/></g></g><g transform="translate(83 58) rotate(30)"><ellipse cx="1.6" cy="2.9" rx="8.4" ry="6.1" fill="#4a7396" opacity=".16"/><ellipse rx="8" ry="6.4" fill="#fff"/><ellipse class="pt" rx="8" ry="6.4" fill="#e56a30"/><ellipse rx="8" ry="6.4" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4 -1.9Q-2.4 -3.8 0.4 -4" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8" ry="6.4" style="stroke-width:1.8"/></g></g><g transform="translate(16 60) rotate(-26)"><ellipse cx="1.6" cy="2.9" rx="8.2" ry="6.2" fill="#4a7396" opacity=".16"/><ellipse rx="7.8" ry="6.6" fill="#fff"/><ellipse class="pt" rx="7.8" ry="6.6" fill="#ee7b3c"/><ellipse rx="7.8" ry="6.6" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.9 -2Q-2.3 -3.9 0.4 -4.1" style="stroke-width:1.6"/><g class="ln"><ellipse rx="7.8" ry="6.6" style="stroke-width:1.8"/></g></g><g transform="translate(50 84) rotate(4)"><ellipse cx="1.6" cy="3" rx="8.6" ry="6.4" fill="#4a7396" opacity=".16"/><ellipse rx="8.2" ry="6.7" fill="#fff"/><ellipse class="pt" rx="8.2" ry="6.7" fill="#e56a30"/><ellipse rx="8.2" ry="6.7" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-4.1 -2Q-2.5 -4 0.4 -4.2" style="stroke-width:1.6"/><g class="ln"><ellipse rx="8.2" ry="6.7" style="stroke-width:1.8"/></g></g><g transform="translate(24 81) rotate(-14)"><ellipse cx="1.6" cy="2.7" rx="8" ry="5.6" fill="#4a7396" opacity=".16"/><ellipse rx="7.6" ry="5.9" fill="#fff"/><ellipse class="pt" rx="7.6" ry="5.9" fill="#ee7b3c"/><ellipse rx="7.6" ry="5.9" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.8 -1.8Q-2.3 -3.6 0.4 -3.7" style="stroke-width:1.6"/><g class="ln"><ellipse rx="7.6" ry="5.9" style="stroke-width:1.8"/></g></g><g transform="translate(77 81) rotate(18)"><ellipse cx="1.6" cy="3" rx="8.2" ry="6.4" fill="#4a7396" opacity=".16"/><ellipse rx="7.8" ry="6.7" fill="#fff"/><ellipse class="pt" rx="7.8" ry="6.7" fill="#f08d4a"/><ellipse rx="7.8" ry="6.7" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.9 -2Q-2.3 -4 0.4 -4.2" style="stroke-width:1.6"/><g class="ln"><ellipse rx="7.8" ry="6.7" style="stroke-width:1.8"/></g></g><g transform="translate(90 38) rotate(-8)"><ellipse cx="1.6" cy="2.4" rx="6.9" ry="5" fill="#4a7396" opacity=".16"/><ellipse rx="6.6" ry="5.3" fill="#fff"/><ellipse class="pt" rx="6.6" ry="5.3" fill="#e56a30"/><ellipse rx="6.6" ry="5.3" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.3 -1.6Q-2 -3.2 0.3 -3.3" style="stroke-width:1.6"/><g class="ln"><ellipse rx="6.6" ry="5.3" style="stroke-width:1.8"/></g></g><g transform="translate(9 42) rotate(12)"><ellipse cx="1.6" cy="2.4" rx="6.7" ry="5" fill="#4a7396" opacity=".16"/><ellipse rx="6.4" ry="5.2" fill="#fff"/><ellipse class="pt" rx="6.4" ry="5.2" fill="#ee7b3c"/><ellipse rx="6.4" ry="5.2" fill="url(#vol)" opacity=".7"/><path class="hi" d="M-3.2 -1.6Q-1.9 -3.1 0.3 -3.3" style="stroke-width:1.6"/><g class="ln"><ellipse rx="6.4" ry="5.2" style="stroke-width:1.8"/></g></g><path d="M50 15C39 4 25 6 19 14C29 22 42 23 50 15ZM50 15C57 2 71 0 80 7C72 18 60 21 50 15Z" fill="#fff"/><path class="pt" d="M50 15C39 4 25 6 19 14C29 22 42 23 50 15ZM50 15C57 2 71 0 80 7C72 18 60 21 50 15Z" fill="#4f9a3a"/><path d="M50 48C55 38 46 28 50 15" fill="none" stroke="#fff" stroke-width="6"/><g class="ln"><path d="M50 48C55 38 46 28 50 15" style="stroke-width:2.4"/><path d="M50 15C39 4 25 6 19 14C29 22 42 23 50 15ZM50 15C57 2 71 0 80 7C72 18 60 21 50 15Z" style="stroke-width:2.2"/><path d="M50 15C42 13 34 13 27 14M50 15C58 10 66 8 73 8" style="stroke-width:1.2"/></g>',
  };
  const ph = (k) => `<svg class="o ph" viewBox="0 0 100 100" aria-hidden="true">${SP[k]}</svg>`;
  const FLAT = { lime: 1, jalebi: 1, biscuit: 1, wheat: 1 };
  const ob = (k, st = "", c = "") =>
    `<svg class="o ${c}" style="${st}" viewBox="0 0 100 100" aria-hidden="true"><g class="cast">${FLAT[k] ? `<path d="${SIL[k]}" transform="translate(5 7)" fill="#4a7396" opacity=".2"/>` : `<ellipse cx="60" cy="${k == "samosa" ? 84 : 88}" rx="${k == "chai" || k == "shaker" ? 34 : 52}" ry="10" fill="url(#cst)"/>`}</g><path d="${SIL[k]}" fill="#ffffff"/><g class="pt" fill-rule="evenodd">${OB[k].map(([f, d]) => `<path fill="${f}" d="${d}"/>`).join("")}</g><path d="${SIL[k]}" fill="url(#vol)"/>${HI[k] ? `<path class="hi" d="${HI[k]}"/>` : ""}<g class="ln">${LN[k].map((d) => `<path d="${d}"/>`).join("")}</g></svg>`;
  // One day, three people. The sun crosses once; as it passes, each stacked tiffin comes apart.
  const HEAD = { mom: [43, 17], ceo: [42, 29.8], analyst: [46, 28.6] },
    LAND = [
      [14, 124, -7],
      [81, 123.5, 8],
      [47.5, 125, -3],
    ],
    BITE = [31, 98, 64.5],
    FOOD = { Breakfast: "egg", Lunch: "rice", Snack: "mango", Dinner: "dal" },
    TH = 8.7;
  const TIER =
      '<svg viewBox="0 0 124 36" preserveAspectRatio="none" aria-hidden="true"><path d="M5 5Q62 11 119 5L117 31Q62 37 7 31Z" fill="url(#stl)"/><path class="l" d="M5 5Q62 11 119 5L117 31Q62 37 7 31Z"/><path class="l" d="M3 4Q62 -2 121 4Q62 11 3 4Z" fill="#f3fbff"/><path class="l" d="M5 14H-1V23H6M119 14H125V23H118"/><path d="M14 13L15 28" stroke="#f6feff" stroke-width="3" stroke-linecap="round" opacity=".9"/></svg>',
    LID =
      '<svg viewBox="0 0 124 30" preserveAspectRatio="none" aria-hidden="true"><path class="l" d="M44 13C44 -2 80 -2 80 13"/><path d="M3 25Q14 11 62 11T121 25Q62 32 3 25Z" fill="url(#stl)"/><path class="l" d="M3 25Q14 11 62 11T121 25Q62 32 3 25Z"/><path d="M24 20Q36 15 52 15" stroke="#f6feff" stroke-width="2.600" stroke-linecap="round" fill="none"/></svg>';
  $("dl").innerHTML =
    `<div class="strip" id="strip"><div class="wash" aria-hidden="true"></div><svg class="sky" viewBox="0 0 300 140" aria-hidden="true"><defs><linearGradient id="stl"><stop offset="0" stop-color="#cfc8b8"/><stop offset=".16" stop-color="#fbf8ef"/><stop offset=".5" stop-color="#e9e3d5"/><stop offset=".84" stop-color="#b5ad9c"/><stop offset="1" stop-color="#d8d1c1"/></linearGradient></defs><path class="arc" d="M2 15.800Q150 -5.800 298 15.800"/><path class="gnd" d="M-6 132.500C20 131.400 38 133.300 66 132.300S118 133.200 146 132.200 196 133.300 224 132.200 282 133 306 132"/><g id="stars"><circle cx="212" cy="22" r="0.55"/><circle cx="224" cy="9" r="0.4"/><circle cx="236" cy="29" r="0.45"/><circle cx="247" cy="15" r="0.7"/><circle cx="259" cy="33" r="0.4"/><circle cx="266" cy="20" r="0.5"/><circle cx="279" cy="30" r="0.6"/><circle cx="288" cy="24" r="0.4"/><circle cx="219" cy="37" r="0.4"/><circle cx="296" cy="36" r="0.45"/></g><g id="sun"><circle r="4.200" fill="#e0a02a" class="day0"/><g class="rays">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0 -5.600V-7.200" transform="rotate(${a})"/>`).join("")}</g><path class="night" d="M1.600 -4.600A4.700 4.700 0 1 0 4.700 1.500A3.700 3.700 0 0 1 1.600 -4.600Z" fill="#d5dbe0"/></g></svg>${D.map(([k, n, c, m]) => `<article class="day"><div class="scene" data-k="${k}" style="--hx:${(-5 + HEAD[k][0] * 1.1).toFixed(1)};--hy:${(46 + HEAD[k][1] * 0.917).toFixed(1)}"><span class="t pic"><img src="/home/${k}.webp" alt="Ink sketch: ${n}, balancing a tiffin of four planned meals"><img class="c" src="/home/${k}-paint.webp" alt=""></span>${k == "ceo" ? '<svg class="stm" viewBox="0 0 20 30" aria-hidden="true"><path d="M7 28c-6-6 5-9 0-16s4-8 1-11"/><path d="M14 28c-5-6 5-8 1-14s3-7 1-10"/></svg>' : ""}<div class="tw" aria-hidden="true">${m.map(([x, h], i) => `<span class="slip" data-h="${h}" data-i="${i}">${TIER}<b>${x}</b></span>`).join("")}<span class="slip lidt">${LID}</span></div>${m.map(([x, h], i) => (h ? "" : `<span class="bite" data-i="${i}" aria-hidden="true">${ob(FOOD[x])}</span>`)).join("")}</div><p class="d">${n}</p><p class="soft">4 meals planned. Real life allowed ${c}.</p><ul>${m.map(([x, h, t]) => `<li class="${h ? "" : "x"}"><small>${h ? x : `<s>${x}</s>`}</small><span class="why">${t}</span></li>`).join("")}</ul></article>`).join("")}</div>`;
  $("dl").insertAdjacentHTML("afterend", '<p class="pen tried late">They tried. The plan couldn’t bend.</p>');
  let relay = null;
  const scenes = [...document.querySelectorAll(".scene")].map((S) => {
    const all = [...S.querySelectorAll(".slip")],
      lid = all.pop(),
      li = [...S.parentNode.querySelectorAll("li")],
      hx = +S.style.getPropertyValue("--hx"),
      hy = +S.style.getPropertyValue("--hy"),
      bites = [...S.querySelectorAll(".bite")];
    let T = [],
      up = [];
    const later = (f, t) => T.push(setTimeout(f, t)),
      pos = (x, y, r, s = 1) => `translate(calc(${x}cqw - 50%),${y}cqw) rotate(${r}deg) scale(${s})`,
      put = (e, x, y, r, s = 1) => {
        e.p = [x, y, r, s];
        e.style.transform = pos(x, y, r, s);
      },
      NUDGE = [
        [0, -1],
        [0.9, 1.2],
        [-0.7, -1.3],
        [0.6, 1.6],
      ];
    const pile = (soft) => {
      [...up, lid].forEach((e, i) => {
        const o = e.p,
          q = NUDGE[i % 4],
          y = e == lid ? -TH * i - 5.4 : -TH * (i + 1) - 0.2;
        put(e, q[0], y, q[1]);
        if (soft && !still)
          e.animate([{ transform: pos(...o) }, { transform: pos(...e.p) }], {
            duration: 430,
            easing: "cubic-bezier(.5,0,.6,1.500)",
          });
      });
    };
    const drop = (e, n) => {
      up = up.filter((u) => u != e);
      const [x, y, r] = e.p,
        g = LAND[n],
        X = g[0] - hx,
        Y = g[1] - hy,
        d = X > x ? 1 : -1;
      put(e, X, Y, g[2], 0.76);
      e.classList.add("down");
      const b = bites.find((q) => q.dataset.i == e.dataset.i),
        bx = BITE[n];
      b.style.left = bx + "cqw";
      b.classList.add("out");
      if (still) return;
      e.animate(
        [
          { transform: pos(x, y, r), easing: "cubic-bezier(.3,0,.7,.6)" },
          { transform: pos(x + d * 11, y - 2, r + d * 22), offset: 0.2, easing: "cubic-bezier(.5,0,.9,.6)" },
          { transform: pos(X - d * 3, Y, g[2] + d * 26, 0.8), offset: 0.62, easing: "cubic-bezier(.2,.6,.5,1)" },
          { transform: pos(X - d * 1, Y - 8, g[2] - d * 9, 0.78), offset: 0.79, easing: "cubic-bezier(.5,0,.8,.5)" },
          { transform: pos(X, Y, g[2], 0.76) },
        ],
        { duration: 1150 },
      );
      b.animate(
        [
          { transform: `translate(${g[0] - bx}cqw,-3cqw) scale(.2)`, opacity: 0 },
          { transform: `translate(${(g[0] - bx) * 0.5}cqw,-15cqw) rotate(${-d * 70}deg)`, opacity: 1, offset: 0.45 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 760, delay: 690, fill: "backwards", easing: "cubic-bezier(.3,.2,.6,1)" },
      );
      later(() => pile(true), 230);
    };
    const reset = () => {
      T.forEach(clearTimeout);
      T = [];
      S.classList.remove("sway");
      all.forEach((e) => {
        e.classList.remove("down");
        e.getAnimations().forEach((a) => a.cancel());
      });
      lid.getAnimations().forEach((a) => a.cancel());
      bites.forEach((b) => b.classList.remove("out"));
      li.forEach((l) => l.classList.remove("on"));
      up = [...all];
      pile();
    };
    const play = () => {
      reset();
      const F = all.filter((e) => !+e.dataset.h).reverse();
      if (still) {
        F.forEach(drop);
        pile();
        li.forEach((l) => l.classList.add("on"));
        return;
      }
      S.classList.add("sway");
      later(() => S.classList.remove("sway"), 1500);
      F.forEach((e, n) =>
        later(
          () => {
            drop(e, n);
            later(() => li[+e.dataset.i].classList.add("on"), 900);
          },
          1500 + n * 680,
        ),
      );
    };
    const F = all.filter((e) => !+e.dataset.h);
    let done = 0;
    const sway = (ms) => {
      S.classList.add("sway");
      clearTimeout(S.w);
      S.w = setTimeout(() => S.classList.remove("sway"), ms);
    };
    const to = (n) => {
      while (done < n) {
        const i = done++,
          e = F[i];
        sway(900);
        drop(e, i);
        later(() => {
          if (done > i) li[+e.dataset.i].classList.add("on");
        }, 800);
      }
      while (done > n) {
        const e = F[--done];
        e.getAnimations().forEach((a) => a.cancel());
        e.classList.remove("down");
        const b = bites.find((q) => q.dataset.i == e.dataset.i);
        b.getAnimations().forEach((a) => a.cancel());
        b.classList.remove("out");
        li[+e.dataset.i].classList.remove("on");
        up = all.filter((u) => !u.classList.contains("down"));
        pile(true);
      }
    };
    reset();
    return { play, to, sway, n: F.length };
  });
  {
    const st = $("strip"),
      dl = $("dl"),
      sun = $("sun"),
      at = (p) => {
        const x = 6 + 288 * p,
          q = (x - 150) / 148;
        st.style.setProperty("--sun", p);
        sun.setAttribute("transform", `translate(${x} ${5 + 10.8 * q * q})`);
        sun.classList.toggle("late", p > 0.62);
      };
    if (still) {
      at(0.9);
      scenes.forEach((f) => f.play());
    } else {
      at(0);
      const sec = $("days"),
        hold = document.createElement("div");
      hold.className = "still-pt";
      dl.before(hold);
      hold.append(dl);
      sec.classList.add("roll");
      const h2 = sec.querySelector("h2"),
        nowt = $("nowt"),
        nows = $("nows"),
        slipw = [...$("off").children],
        mut = sec.querySelector(".lad"),
        clk = sec.querySelector(".clk"),
        cards = [...dl.querySelectorAll(".day")],
        topOf = (e) => {
          let y = 0;
          for (; e; e = e.offsetParent) y += e.offsetTop;
          return y;
        },
        cl = (v) => Math.max(0, Math.min(1, v)),
        ease = (v) => v * v * (3 - 2 * v);
      /* let go, gather speed, land, give a little */
      const fall = (t) => {
        t = cl(t);
        return t < 0.6 ? (t / 0.6) ** 2 : 1 - 0.08 * Math.sin((Math.PI * (t - 0.6)) / 0.4);
      };
      let words = [],
        pan = [0, 0, 0],
        pt = 0,
        run = 1,
        wide = 1,
        V = innerHeight,
        C = [0, 0, 0],
        going = false,
        last = 0,
        hit = false;
      /* where each word stands decides which step it is: further right, further down */
      const lay = () => {
        V = innerHeight;
        const a = [...sec.querySelectorAll(".tread")],
          x0 = Math.min(...a.map((e) => e.offsetLeft)),
          rows = [...new Set(a.map((e) => e.offsetTop))]
            .sort((p, q) => p - q)
            .reduce((o, v) => ((o.length && v - o[o.length - 1] < 9) || o.push(v), o), []);
        wide = Math.max(...a.map((e) => e.offsetLeft + e.offsetWidth)) - x0;
        const k = innerWidth < 821 ? 0.25 : 0.2;
        words = a.map((e, i) => {
          const x = e.offsetLeft - x0,
            n = rows.findIndex((v) => Math.abs(v - e.offsetTop) < 9);
          return {
            e,
            at: Math.max(0, (x / wide) * 0.9 + (rows.length - 1 - n) * 0.05),
            y: x * k + n * (innerWidth < 821 ? 9 : 11),
            r: (i % 2 ? -1 : 1) * (1.6 + ((i * 7) % 5) * 0.5),
          };
        });
        const over = cards[2].offsetLeft - cards[0].offsetLeft,
          room = $("strip").offsetWidth - (dl.clientWidth - 2 * parseFloat(getComputedStyle(dl).paddingLeft));
        pan =
          room > 4 ? [0, Math.min(room, cards[1].offsetLeft - cards[0].offsetLeft), Math.min(room, over)] : [0, 0, 0];
        const h = dl.offsetHeight;
        pt = Math.max(-12, Math.min(28, (V - h) / 2));
        hold.pt = pt;
        dl.style.setProperty("--pt", pt + "px");
        run = pan[2] ? Math.max(1050, V * 1.45) : Math.max(820, V * 0.95);
        hold.style.height = h + run + "px";
      };
      const want = () => {
        const Y = scrollY,
          a = topOf(h2) - Y,
          b = topOf(nowt) - Y,
          c = topOf(hold) - Y;
        return [
          cl((V * 0.56 - a) / (V * 0.3)),
          cl((V * 0.6 - b) / (V * 0.34)),
          cl((V * 0.42 - c) / (V * 0.42 - pt + run)),
        ];
      };
      const FALL = [
        [0.1, 0.25],
        [0.45, 0.52, 0.59],
        [0.78, 0.84, 0.9],
      ];
      const show = () => {
        const [p, q, d] = C;
        slipw.forEach((e, j) => {
          const t = (p - Math.max(0, j - 1) * 0.17) / 0.49,
            f = fall(t);
          e.style.transform =
            j && f
              ? `translateY(${(j * j * 0.034 * f).toFixed(4)}em) rotate(${(j * 0.75 * f + 3 * j * Math.sin(Math.PI * cl(t)) * 0.5).toFixed(2)}deg)`
              : "";
        });
        /* first the muttered word, then the lines give way from left to right, like a flight of stairs */
        const m = mut.querySelector(".mut"),
          f = fall(q / 0.3);
        if (m) {
          const small = innerWidth < 821;
          m.style.translate = f ? `${(small ? 88 : 58) * f}px ${(small ? 46 : 13) * f}px` : "";
          m.style.rotate = f ? `${9 * f + 8 * Math.sin(Math.PI * cl(q / 0.3))}deg` : "";
        }
        for (const w of words) {
          const t = (q - 0.14 - w.at * 0.5) / 0.36,
            f = fall(t);
          w.e.style.transform = f
            ? `translateY(${(w.y * f).toFixed(2)}px) rotate(${(w.r * f + w.r * 3 * Math.sin(Math.PI * cl(t))).toFixed(2)}deg)`
            : "";
        }
        if (q > 0.97 != hit) {
          hit = !hit;
          if (hit && d < 0.1) scenes[0].sway(1300);
        }
        at(d * 0.96);
        const x =
          pan[0] + (pan[1] - pan[0]) * ease(cl((d - 0.31) / 0.1)) + (pan[2] - pan[1]) * ease(cl((d - 0.65) / 0.1));
        st.style.transform = pan[2] ? `translateX(${-x.toFixed(2)}px)` : "";
        if (pan[2])
          cards.forEach((c, i) =>
            c.style.setProperty("--near", cl(1.25 - Math.abs(x - pan[i]) / (pan[1] * 0.62)).toFixed(3)),
          );
        FALL.forEach((F, i) => scenes[i].to(F.filter((v) => d >= v).length));
      };
      const frame = (t) => {
        const dt = Math.min(50, t - last || 16);
        last = t;
        const w = want(),
          k = 1 - Math.exp(-dt / 95);
        let m = 0;
        C = C.map((v, i) => {
          const n = v + (w[i] - v) * k;
          m = Math.max(m, Math.abs(w[i] - n));
          return Math.abs(w[i] - n) < 0.0006 ? w[i] : n;
        });
        show();
        if (m > 0.0006) requestAnimationFrame(frame);
        else going = false;
      };
      const wake = () => {
        if (!going) {
          going = true;
          last = performance.now();
          requestAnimationFrame(frame);
        }
      };
      relay = () => {
        lay();
        show();
      };
      lay();
      C = want();
      show();
      addEventListener("scroll", wake, { passive: true });
      let iw = innerWidth,
        ih = innerHeight;
      addEventListener("resize", () => {
        if (innerWidth != iw || Math.abs(innerHeight - ih) > 160) {
          iw = innerWidth;
          ih = innerHeight;
          lay();
          wake();
        }
      });
      document.fonts &&
        document.fonts.ready.then(() => {
          lay();
          wake();
        });
      let dh = dl.offsetHeight;
      new ResizeObserver(() => {
        if (dl.offsetHeight != dh) {
          dh = dl.offsetHeight;
          lay();
          wake();
        }
      }).observe(dl);
    }
  }
  // 285 people. The 140 who couldn't say walk out of the crowd and answer together.
  const SAID = [
    {
      p: [
        [515, 894],
        [251, 64],
        [941, 305],
        [363, 1546],
        [134, 413],
        [906, 691],
        [667, 42],
        [337, 1224],
        [684, 505],
        [593, 1353],
        [397, 695],
        [328, 317],
        [49, 222],
        [662, 699],
        [750, 227],
        [233, 1398],
        [968, 498],
        [430, 63],
        [389, 992],
        [436, 1378],
        [517, 1523],
        [751, 832],
        [173, 290],
        [836, 381],
        [513, 1235],
        [797, 543],
        [809, 116],
        [535, 735],
        [394, 839],
        [253, 425],
        [611, 626],
        [278, 183],
        [48, 347],
        [128, 130],
        [647, 155],
        [822, 714],
        [425, 1066],
        [310, 1335],
        [864, 242],
        [648, 805],
        [325, 1466],
        [371, 30],
        [728, 351],
        [528, 23],
        [896, 606],
        [912, 372],
        [460, 1492],
        [418, 1281],
        [848, 478],
        [707, 584],
        [500, 1402],
        [451, 924],
        [749, 95],
        [785, 480],
        [355, 84],
        [131, 211],
        [468, 693],
        [629, 871],
        [259, 335],
        [572, 82],
        [504, 794],
        [580, 1420],
        [202, 363],
        [768, 664],
        [469, 1336],
        [583, 693],
        [437, 753],
        [801, 311],
        [433, 1215],
        [122, 339],
        [865, 320],
        [557, 1293],
        [246, 1333],
        [210, 152],
        [310, 381],
        [717, 778],
        [455, 21],
        [438, 1554],
        [844, 642],
        [256, 1469],
        [191, 442],
        [261, 263],
        [776, 164],
        [92, 277],
        [305, 1522],
        [381, 1055],
        [862, 172],
        [195, 222],
        [859, 751],
        [779, 401],
        [438, 1007],
        [390, 914],
        [317, 233],
        [796, 793],
        [287, 116],
        [282, 1270],
        [294, 1412],
        [647, 567],
        [921, 231],
        [705, 159],
        [572, 806],
        [387, 765],
        [72, 410],
        [690, 641],
        [955, 570],
        [535, 654],
        [80, 171],
        [390, 1422],
        [644, 97],
        [898, 436],
        [188, 89],
        [626, 746],
        [23, 287],
        [931, 643],
        [382, 1342],
        [743, 515],
        [306, 48],
        [571, 890],
        [733, 292],
        [743, 725],
        [528, 1355],
        [541, 1463],
        [686, 858],
        [353, 1268],
        [450, 1444],
        [709, 71],
        [393, 1491],
        [906, 517],
        [807, 228],
        [460, 851],
        [973, 425],
        [856, 551],
        [600, 37],
        [972, 358],
        [499, 62],
        [774, 603],
        [483, 1275],
        [694, 244],
        [341, 1401],
        [717, 431],
      ],
      h: 1.5831,
    },
    {
      p: [
        [277, 86],
        [991, 161],
        [644, 74],
        [13, 6],
        [460, 168],
        [86, 169],
        [804, 169],
        [155, 9],
        [407, 60],
        [607, 169],
        [529, 66],
        [347, 167],
        [704, 143],
        [166, 104],
        [899, 141],
        [32, 102],
        [245, 169],
        [725, 79],
        [72, 7],
        [344, 97],
        [532, 137],
        [448, 106],
        [638, 130],
        [154, 153],
        [278, 147],
        [586, 62],
        [416, 168],
        [36, 38],
        [320, 61],
        [46, 149],
        [240, 59],
        [167, 58],
        [740, 170],
        [195, 6],
        [725, 118],
        [652, 167],
        [961, 153],
        [690, 62],
        [427, 126],
        [58, 81],
        [832, 153],
        [560, 108],
        [367, 138],
        [904, 170],
        [443, 67],
        [705, 104],
        [259, 132],
        [362, 69],
        [548, 168],
        [618, 103],
        [516, 171],
        [61, 132],
        [426, 80],
        [340, 145],
        [48, 7],
        [532, 108],
        [447, 144],
        [277, 62],
        [272, 167],
        [621, 150],
        [819, 140],
        [625, 62],
        [638, 92],
        [557, 133],
        [556, 83],
        [291, 168],
        [881, 151],
        [165, 130],
        [58, 42],
        [428, 149],
        [616, 125],
        [71, 153],
        [279, 105],
        [973, 172],
        [980, 142],
        [165, 23],
        [131, 167],
        [722, 163],
        [822, 170],
        [33, 132],
        [374, 168],
        [913, 155],
        [36, 78],
        [706, 123],
        [167, 81],
        [340, 75],
        [364, 87],
        [563, 67],
        [260, 67],
        [296, 69],
        [724, 141],
        [258, 87],
        [711, 61],
        [256, 151],
        [138, 7],
        [669, 63],
        [55, 101],
        [366, 112],
        [705, 85],
        [32, 14],
        [687, 170],
        [727, 100],
        [446, 123],
        [448, 85],
        [543, 123],
        [389, 65],
        [641, 150],
        [568, 165],
        [358, 153],
        [425, 57],
        [343, 57],
        [62, 166],
        [330, 169],
        [55, 59],
        [531, 164],
        [55, 25],
        [619, 83],
        [176, 9],
        [806, 150],
        [890, 165],
        [279, 125],
        [975, 155],
        [46, 122],
        [340, 116],
        [353, 126],
        [637, 111],
        [166, 39],
        [548, 96],
        [548, 149],
        [428, 101],
        [260, 111],
        [630, 168],
        [34, 59],
        [105, 173],
        [545, 63],
        [702, 165],
        [605, 61],
        [440, 166],
        [535, 85],
        [513, 60],
      ],
      h: 0.1801,
    },
    {
      p: [
        [733, 161],
        [11, 75],
        [320, 145],
        [985, 96],
        [588, 8],
        [518, 182],
        [142, 179],
        [816, 77],
        [215, 84],
        [892, 162],
        [472, 84],
        [612, 116],
        [29, 181],
        [108, 75],
        [712, 77],
        [240, 182],
        [911, 81],
        [812, 153],
        [968, 178],
        [453, 148],
        [548, 86],
        [297, 79],
        [649, 181],
        [635, 60],
        [50, 134],
        [202, 142],
        [597, 180],
        [882, 113],
        [114, 135],
        [937, 116],
        [47, 73],
        [713, 112],
        [778, 75],
        [66, 182],
        [289, 175],
        [476, 120],
        [614, 73],
        [295, 117],
        [834, 181],
        [631, 11],
        [955, 76],
        [224, 117],
        [762, 179],
        [795, 112],
        [927, 178],
        [553, 164],
        [451, 123],
        [135, 106],
        [512, 68],
        [483, 177],
        [255, 68],
        [634, 149],
        [32, 144],
        [315, 107],
        [732, 113],
        [905, 143],
        [608, 28],
        [32, 99],
        [633, 83],
        [210, 163],
        [526, 99],
        [907, 115],
        [105, 181],
        [202, 104],
        [292, 147],
        [690, 73],
        [966, 116],
        [133, 154],
        [799, 178],
        [733, 136],
        [50, 156],
        [481, 155],
        [713, 152],
        [226, 168],
        [882, 142],
        [964, 99],
        [30, 78],
        [56, 89],
        [113, 114],
        [796, 137],
        [617, 181],
        [815, 126],
        [796, 83],
        [545, 104],
        [608, 10],
        [710, 93],
        [127, 80],
        [914, 159],
        [738, 183],
        [893, 95],
        [83, 76],
        [632, 127],
        [477, 102],
        [49, 176],
        [227, 96],
        [269, 184],
        [307, 164],
        [731, 76],
        [987, 164],
        [467, 138],
        [612, 94],
        [288, 93],
        [630, 34],
        [815, 100],
        [223, 144],
        [114, 160],
        [612, 138],
        [321, 124],
        [614, 52],
        [933, 68],
        [500, 176],
        [972, 79],
        [134, 132],
        [531, 78],
        [457, 100],
        [790, 163],
        [818, 175],
        [906, 175],
        [538, 177],
        [465, 167],
        [489, 74],
        [948, 182],
        [987, 113],
        [711, 132],
        [305, 134],
        [307, 91],
        [631, 106],
        [29, 162],
        [716, 172],
        [236, 74],
        [890, 128],
        [616, 158],
        [631, 173],
        [280, 72],
        [731, 96],
        [30, 124],
        [115, 95],
        [10, 182],
        [203, 125],
        [48, 111],
      ],
      h: 0.1908,
    },
  ];
  const WHO = Array.from({ length: 285 }, (_, i) => [(i * 7919) % 285, i])
      .sort((a, b) => a[0] - b[0])
      .map((a) => a[1]),
    ASKED = new Set(WHO.slice(0, 140));
  let turn = 0;
  const lay = () => {
    const B = $("folk");
    if (!B) return;
    const W = B.clientWidth,
      H = B.clientHeight;
    if (!W) return;
    const s = Math.min(W / 29, H / 8.9),
      ox = (W - 28 * s) / 2,
      oy = (H - 9 * s * 0.87) / 2,
      home = [];
    for (let r = 0; r < 10; r++)
      for (let c = 0; c < (r % 2 ? 28 : 29); c++) home.push([ox + (c + (r % 2 ? 0.5 : 0)) * s, oy + r * s * 0.87]);
    const d = s * 0.74,
      E = [...B.children];
    B.style.setProperty("--d", d + "px");
    let to = home.map((p) => [p[0], p[1], 1, 1]);
    if (turn) {
      const q = SAID[(turn - 1) % SAID.length],
        room = H - 22,
        k = Math.min(W * 0.94, room / q.h),
        x0 = (W - k) / 2,
        y0 = (room - k * q.h) / 2,
        near =
          (q.p
            .map((a, i) => Math.min(...q.p.map((b, j) => (i == j ? 1e9 : Math.hypot(a[0] - b[0], a[1] - b[1])))))
            .sort((a, b) => a - b)[60] *
            k) /
          1000;
      const by = (a, b) => home[a][0] - home[b][0],
        yes = [...ASKED].sort(by),
        T = q.p.map((p) => [x0 + (p[0] * k) / 1000, y0 + (p[1] * k) / 1000]).sort((a, b) => a[0] - b[0]);
      yes.forEach((e, i) => (to[e] = [...T[i], (near * 0.9) / d, 1]));
      const rest = home
          .map((_, i) => i)
          .filter((i) => !ASKED.has(i))
          .sort(by),
        g = Math.min(W / 74, 9);
      rest.forEach(
        (e, i) => (to[e] = [W / 2 + (Math.floor(i / 2) - 36) * g, H - 10 + (i % 2) * g * 0.95, (g * 0.62) / d, 0.3]),
      );
    }
    E.forEach((e, i) => {
      const [x, y, z, o] = to[i];
      e.style.transform = `translate(${x - d / 2}px,${y - d / 2}px) scale(${z})`;
      e.style.opacity = o;
      e.style.transitionDelay = (turn ? (home[i][0] / W) * 0.5 : 0) + "s";
    });
  };
  const folk = (ask) => {
    const B = $("folk");
    if (!B.children.length) {
      B.innerHTML = "<i></i>".repeat(285);
      new ResizeObserver(lay).observe(B);
    }
    turn = ask ? turn + 1 : 0;
    lay();
  };

  // The little man from the opening. One drawing with joints; each mood is a pose, a brow, an eye and a mouth.
  const LIMB = (x, hand) =>
    `<g class="up"><path class="a1" d="M${x} 103V124"/><g class="lo"><path class="a1" d="M${x} 124V143"/><path class="a2" d="M${x} 124V141"/>${hand}</g><path class="a2" d="M${x} 103V123"/><path class="ink" d="M${x - 6} 125.500L${x + 6} 124" stroke-width="4.200"/></g>`;
  const mini = (mood = "stand", f = 0) => {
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
  // There is only one of him. He starts on the landing page, runs out when you scroll on, and runs in wherever you go next.
  const boxed = document.createElement("div");
  boxed.className = "boxed";
  $("bar").before(boxed);
  boxed.append($("bar"));
  const tight = matchMedia("(max-width:820px),(max-aspect-ratio:11/10)"),
    seat = () =>
      (tight.matches ? document.querySelector(".ttl") : boxed).append(document.querySelector(".lad[data-k=p11]"));
  seat();
  tight.addEventListener("change", seat);
  const SAYS = {
    "macro:sad": "Day four. I miss ghee.",
    "macro:dance": "Rajma! On a Tuesday!",
    "days:late": "Traffic.",
    "con:shrug": "Is this where you take my rice?",
    "con:relief": "The rice stays!",
    "p11:peek": "What are you hiding?",
    "p11:wow": "Oh. Food.",
    "p11:stand": "I know all these words.",
    "p11:eat": "Quality check.",
    "end:proud": "For me?",
    "hero:relief": "Deal.",
    "hero:guilty": "And my tea?",
  };
  const FIT = { hero: 0, macro: 0.08, days: 0.15, egg: 0.22, con: 0.3, p11: 0.3, end: 1 };
  const lads = {};
  let whom = null,
    ready = false;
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
    L.say = t === undefined ? SAYS[k + ":" + m] : t;
    if (L.in) {
      L.s.setAttribute("class", "mini " + m);
      speak(L, L.say);
    }
  };
  document.querySelectorAll(".lad").forEach((e) => {
    const k = e.dataset.k;
    e.innerHTML = `<div class="bod">${mini("stand", FIT[k])}</div><p class="mut"></p>`;
    lads[k] = {
      k,
      e,
      b: e.firstChild,
      q: e.lastChild,
      s: e.querySelector("svg"),
      m: e.dataset.m,
      say: SAYS[k + ":" + e.dataset.m],
      in: false,
      id: 0,
    };
    new IntersectionObserver((a) => e.classList.toggle("off", !a[a.length - 1].isIntersecting)).observe(e);
  });
  const land = (L) => {
    L.in = true;
    mood(L.k, L.m, L.say);
    const f = FIT[L.k];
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
      duration: Math.min(2500, Math.max(700, Math.abs(far) * (out ? 2.2 : 3.1))) * (1.25 - 0.5 * FIT[L.k]),
      easing: out ? "cubic-bezier(.5,.2,.8,.8)" : "cubic-bezier(.35,.35,.7,1)",
      fill: out ? "forwards" : "none",
    });
  };
  const come = (L, pop) => {
    const id = ++L.id,
      r = L.e.getBoundingClientRect(),
      right = !pop && L.k != "hero" && L.m != "mill" && r.left + r.width / 2 > innerWidth / 2;
    L.b.getAnimations().forEach((a) => a.cancel());
    L.e.classList.toggle("flip", right);
    L.e.classList.add("here");
    if (still) return land(L);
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
    if (k == whom) return;
    const old = lads[whom],
      L = lads[k];
    whom = k;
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
      if (k == "hero" && !ready) continue;
      const r = lads[k].e.getBoundingClientRect(),
        c = (r.top + r.height / 2) / innerHeight;
      if (c < 0.05 || c > (k == "end" || k == "hero" ? 1.02 : 0.9)) continue;
      const d = Math.abs(c - 0.45);
      if (k == whom) cd = d;
      if (d < bd) {
        bd = d;
        best = k;
      }
    }
    if (best && best != whom && bd < cd - 0.14) go(best);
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
  // The visitor's own clock. It never leaves this page.
  const NOW = [
    ["The plan said oats at eight.", "The day said, where are the car keys?"],
    ["The plan said lunch at one.", "The day said, one more call."],
    ["The plan said nuts.", "The day said chai, and somebody’s birthday cake."],
    ["The plan said dinner by eight.", "The day said, just leaving now."],
    ["The plan is asleep.", "You and the fridge are not."],
  ];
  const steps = (e, L) => {
    e.innerHTML = L.map((l) =>
      l
        .split(" ")
        .map((w) => `<i class="tread">${w}</i>`)
        .join(" "),
    ).join("<br>");
    if (relay) relay();
  };
  let slot = -1;
  const tick = () => {
    const d = new Date(),
      h = d.getHours() + d.getMinutes() / 60,
      s = h < 4.5 || h >= 23 ? 4 : h < 11.5 ? 0 : h < 15.5 ? 1 : h < 18.75 ? 2 : 3;
    const R = (i, a) => $(i).setAttribute("transform", `rotate(${a} 50 50)`);
    R("hh", (h % 12) * 30);
    R("mh", d.getMinutes() * 6);
    if (!still) R("sh", d.getSeconds() * 6);
    const t = `${d.toLocaleDateString("en-GB", { weekday: "long" })}, ${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")} ${d.getHours() < 12 ? "am" : "pm"}.`;
    if ($("nowt").textContent != t) steps($("nowt"), [t]);
    $("telt").textContent = t.split(", ")[1].slice(0, -1);
    if (s != slot) {
      slot = s;
      steps($("nows"), NOW[s]);
      document.querySelectorAll(".day").forEach((c) => {
        c.classList.toggle("at", s < 4);
        [...c.querySelectorAll("li")].forEach((l, i) => l.classList.toggle("nowm", i == s));
      });
    }
  };
  tick();
  setInterval(tick, 1000);
  // 1. One short story, told by itself: his dal, and the company it keeps.
  const phone = matchMedia("(max-width:820px)");
  // object: desktop x,y then phone x,y (percent of the drawing)
  const T = { dal: [67, 27, 54, 47], rice: [36, 27, 18, 17], lime: [97, 27, 84, 17], chai: [67, 76, 64, 82] };
  // tie: from, desktop bend, phone bend, short note, where it sits (desktop, phone), does it get in the way?
  const TIE = [
    ["rice", -0.16, -0.2, "rice completes<br>its protein"],
    ["lime", 0.16, 0.2, "lime unlocks<br>its iron"],
    ["chai", 0, 0, "tea can wait<br>an hour", 0, 1],
  ];
  $("web").innerHTML =
    '<svg class="ties"></svg>' +
    Object.entries(T)
      .map(
        ([k, p]) =>
          `<div class="thing ${k == "dal" ? "big" : ""}" data-k="${k}" style="--x:${p[0]}%;--y:${p[1]}%;--mx:${p[2]}%;--my:${p[3]}%">${ph(k)}${k == "dal" ? ph("sprout") : ""}</div>`,
      )
      .join("") +
    TIE.map(
      (t) =>
        `<p class="pen note ${t[4] ? "bad" : ""}" data-k="${t[0]}" style="--x:${T[t[0]][0]}%;--y:${T[t[0]][1]}%;--mx:${T[t[0]][2]}%;--my:${T[t[0]][3]}%">${t[3]}</p>`,
    ).join("");
  const ties = $("web").firstChild;
  let step = 0;
  // an arrow lets it in; a bar keeps it out
  const tie = () => {
    const w = $("web").clientWidth,
      h = $("web").clientHeight,
      m = phone.matches,
      o = m ? 2 : 0,
      z = $("web").querySelector(".big").offsetWidth,
      r = z * (m ? 0.4 : 0.42),
      R = z * 0.5,
      P = (k) => [(T[k][o] * w) / 100, (T[k][o + 1] * h) / 100];
    ties.innerHTML = TIE.map((t, i) => {
      const [x, y] = P(t[0]),
        [X, Y] = P("dal"),
        q = t[m ? 2 : 1],
        dx = X - x,
        dy = Y - y,
        cx = (x + X) / 2 - dy * q,
        cy = (y + Y) / 2 + dx * q,
        A = Math.hypot(cx - x, cy - y),
        B = Math.hypot(cx - X, cy - Y),
        s = [x + ((cx - x) / A) * r, y + ((cy - y) / A) * r],
        u = (X - cx) / B,
        v = (Y - cy) / B,
        e = [X - u * R, Y - v * R],
        c = t[4] ? "no" : "",
        hd = t[4]
          ? `M${e[0] - v * 12} ${e[1] + u * 12}L${e[0] + v * 12} ${e[1] - u * 12}`
          : `M${e[0] - u * 12 - v * 7} ${e[1] - v * 12 + u * 7}L${e}L${e[0] - u * 12 + v * 7} ${e[1] - v * 12 - u * 7}`;
      if (t[5]) {
        const mx = (s[0] + e[0]) / 2,
          my = (s[1] + e[1]) / 2,
          k = m ? 14 : 19;
        return `<g data-k="${t[0]}" class="wt ${step > i + 1 ? "on" : ""}"><path d="M${s}L${e}"/><g class="ck" transform="translate(${mx} ${my})"><circle r="${k}"/><line x2="${k * 0.42}" y2="${k * 0.2}"/><svg x="${-k}" y="${-k}" width="${2 * k}" height="${2 * k}" viewBox="0 0 40 40"><line class="m" x1="20" y1="20" x2="20" y2="6" style="transform-origin:20px 20px"/></svg></g></g>`;
      }
      return `<g data-k="${t[0]}" class="${step > i + 1 ? "on" : ""}"><path class="${c}" pathLength="1" d="M${s}Q${cx} ${cy} ${e}"/><path class="hd ${c}" pathLength="1" d="${hd}"/></g>`;
    }).join("");
  };
  new ResizeObserver(tie).observe($("web"));
  const TELL = [
    ["I eat well. I walk, sometimes. So why no results?", 0],
    ["", 2300, "dal"],
    ["", 3300, "rice"],
    ["", 3300, "lime"],
    ["", 4300, "chai"],
    ["Same lentils, doing more.", 0],
  ];
  const morph = () => {
    const a = $("man").getBoundingClientRect(),
      b = lads.hero.e.getBoundingClientRect();
    $("man").style.setProperty("--dx", b.left + b.width / 2 - a.left - a.width * 0.5 + "px");
    $("man").style.setProperty("--dy", b.top + b.height * 0.5 - a.top - a.height * 0.6 + "px");
  };
  let clock, touch, nudge;
  const begin = () => {
    if (step || $("start").classList.contains("free")) return;
    clearTimeout(nudge);
    const f = $("start").querySelector(".bw"),
      a = f.getBoundingClientRect(),
      g = $("web").querySelector(".thing[data-k=dal]"),
      h = $("web").getBoundingClientRect(),
      z = g.offsetWidth,
      x = g.offsetLeft,
      y = g.offsetTop,
      b = f.cloneNode(true);
    $("start").classList.add("free");
    b.className = "flyb";
    b.style.cssText = `left:${x}px;top:${y}px;width:${z}px`;
    $("web").append(b);
    g.classList.add("hold");
    tell(1);
    b.animate(
      [
        {
          transform: `translate(${a.left + a.width / 2 - h.left - x - z / 2}px,${a.top + a.width / 2 - h.top - y - z / 2}px) scale(${a.width / z})`,
        },
        { transform: "none" },
      ],
      { duration: 1050, easing: "cubic-bezier(.5,0,.2,1)" },
    ).onfinish = () => {
      g.classList.remove("hold");
      g.style.transition = "none";
      void g.offsetWidth;
      g.style.transition = "";
      b.remove();
    };
  };
  $("start").querySelector(".bw").innerHTML = ph("dal");
  const meet = (k, c = "met") => $("web").querySelector(`.thing[data-k=${k}]`).classList.add(c);
  const tell = (i, quiet) => {
    step = i;
    const c = $("cap"),
      t = TELL[i];
    $("hero").classList.toggle("seen", i > 0);
    $("hero").classList.toggle("told", i == 5);
    $("web").classList.toggle("plated", i == 5);
    clearTimeout(touch);
    clearTimeout(nudge);
    if (!i) {
      $("start").classList.remove("free");
      nudge = setTimeout(begin, 14000);
    }
    if (!i)
      $("web")
        .querySelectorAll(".on,.met")
        .forEach((e) => e.classList.remove("on", "met", "dull"));
    if (i > 1 && t[2])
      touch = setTimeout(() => {
        meet("dal");
        meet(t[2]);
      }, 1450);
    if (t[2])
      $("web")
        .querySelectorAll(`[data-k=${t[2]}]`)
        .forEach((e) => e.classList.add("on"));
    if (quiet) c.textContent = t[0];
    else if (c.textContent != t[0]) {
      c.classList.add("out");
      setTimeout(() => {
        c.textContent = t[0];
        c.classList.remove("out");
      }, 380);
    }
    if (!i) {
      ready = false;
      const L = lads.hero;
      if (L.in || whom == "hero") {
        leave(L);
        L.e.classList.remove("here");
        L.b.getAnimations().forEach((a) => a.cancel());
        L.first = undefined;
        whom = null;
      }
      mood("hero", "think", "");
    } else if (i == 1) {
      mood("hero", "think", "Just lentils.");
      morph();
      ready = true;
      setTimeout(where, 620);
    } else if (i > 1)
      setTimeout(
        () => mood("hero", ["", "", "wow", "yum", "guilty", "relief"][i], i < 4 ? "" : undefined),
        i == 5 ? 300 : i == 4 ? 200 : 1300,
      );
    if (t[1]) clock = setTimeout(() => tell(i + 1), t[1]);
  };
  if (still) {
    ["dal", "rice", "lime", "chai"].forEach(
      (k) =>
        meet(k) ||
        $("web")
          .querySelectorAll(`[data-k=${k}]`)
          .forEach((e) => e.classList.add("on")),
    );
    step = 5;
    $("hero").classList.add("seen", "told");
    $("cap").textContent = TELL[5][0];
    $("again").remove();
  } else {
    $("start").onclick = $("man").onclick = begin;
    new IntersectionObserver((a) => {
      const e = a[a.length - 1];
      if (!e.isIntersecting && $("start").dataset.up) begin();
      if (e.isIntersecting) $("start").dataset.up = 1;
    }).observe($("man").parentNode);
    const see = new IntersectionObserver(
      (a) => {
        if (a[0].isIntersecting) {
          see.disconnect();
          tell(0, true);
        }
      },
      { threshold: 0.55 },
    );
    see.observe($("man").parentNode);
    $("again").onclick = () => {
      clearTimeout(clock);
      tell(0);
    };
  }

  // 2. The happiness macro: a grumpy week, until enjoyment turns up.
  const W = "Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday".split(",");
  const SAD = ["salad", "salad", "salad, again", "not salad", "biscuits. four.", "what plan?", "starting Monday"],
    GLAD = [
      ["extra ghee, obviously", "dal"],
      ["mum’s rajma chawal", "rice"],
      ["a biscuit. just one.", "biscuit"],
      ["samosa. no regrets.", "samosa"],
      ["mango season!", "mango"],
      ['<span class="red">ate out, happily</span>', "jalebi"],
      ["same again, please", "star"],
    ];
  const STAR =
    '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.3 1.2 15 8.4l7.9.5-6.2 4.9 2.2 7.7-6.7-4.3-6.5 4.6 2-7.9L1.3 9.2l8-.6Z"/></svg>';
  $("wk").innerHTML = W.map(
    (d, i) =>
      `<li><span>${d}</span><span class="pen">${SAD[i]}</span><span class="fd" aria-hidden="true">${GLAD[i][1] == "star" ? STAR : ob(GLAD[i][1])}</span></li>`,
  ).join("");
  const words = [...document.querySelectorAll(".mac .wd")],
    days = [...document.querySelectorAll("#wk .pen")],
    food = [...document.querySelectorAll("#wk .fd")];
  const DRY = [0.6, 0.42, 0.26],
    SL = [1.4, -2.2, 3.4],
    DY = [0, 0.05, 0.02];
  words.forEach((e, i) => {
    e.style.setProperty("--o", DRY[i]);
    e.style.setProperty("--sl", SL[i] + "deg");
    e.style.setProperty("--dy", DY[i] + "em");
  });
  $("joy").setAttribute("aria-label", "enjoyment");
  $("joy").innerHTML =
    [..."enjoyment."].map((c, i) => `<i aria-hidden="true" style="--n:${i}">${c}</i>`).join("") +
    '<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke"/></svg>';
  // the underline is a mouth: flat when bored, a grin when enjoyment is in
  const lip = $("joy").querySelector("svg path");
  let mouth = 0,
    pull = 0,
    want = 0,
    lipOn = false;
  const grin = () =>
    lip.setAttribute(
      "d",
      `M${2 - mouth * 1.5} ${5 - mouth * 3}Q50 ${5 + mouth * 24} ${98 + mouth * 1.5} ${5 - mouth * 3}`,
    );
  const lips = () => {
    pull = (pull + (want - mouth) * 0.09) * 0.84;
    mouth += pull;
    grin();
    if (Math.abs(want - mouth) + Math.abs(pull) > 0.002) requestAnimationFrame(lips);
    else {
      mouth = want;
      grin();
      lipOn = false;
    }
  };
  const smile = (v) => {
    want = v;
    if (still) {
      mouth = v;
      grin();
    } else if (!lipOn) {
      lipOn = true;
      requestAnimationFrame(lips);
    }
  };
  const say = (j) =>
    ($("res").innerHTML = j
      ? '<b style="font-weight:500">Built to repeat.</b><br><span class="soft">Tap “enjoyment” to take it out. If you dare.</span>'
      : '<b style="font-weight:500">Works on paper.</b><br><span class="soft">Nobody repeats a week they didn’t enjoy.</span>');
  const pond = $("pond");
  let drop = 0,
    late = [];
  const soon = (f, t) => late.push(setTimeout(f, t));
  const ripple = (x, y, R, ms) => {
    const c = pond.getContext("2d"),
      d = Math.min(devicePixelRatio, 1.5),
      id = ++drop,
      t0 = performance.now();
    pond.width = pond.clientWidth * d;
    pond.height = pond.clientHeight * d;
    const f = (now) => {
      if (id != drop) return;
      const t = (now - t0) / ms;
      c.setTransform(d, 0, 0, d, 0, 0);
      c.clearRect(0, 0, pond.clientWidth, pond.clientHeight);
      if (t > 1.4) return;
      ["192,44,24", "215,154,28", "111,154,43", "192,44,24"].forEach((col, k) => {
        const p = t - k * 0.09;
        if (p <= 0) return;
        const r = p * R,
          a = Math.max(0, 1 - p / 1.05) * [0.6, 0.6, 0.5, 0.25][k];
        c.beginPath();
        for (let i = 0; i <= 120; i++) {
          const g = (i / 120) * Math.PI * 2,
            w = r * (1 + 0.014 * Math.sin(g * 3 + k) + 0.008 * Math.sin(g * 7 + k * 2));
          c.lineTo(x + Math.cos(g) * w, y + Math.sin(g) * w);
        }
        c.strokeStyle = `rgba(${col},${a})`;
        c.lineWidth = [3, 2.4, 2, 1.4][k];
        c.stroke();
      });
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };
  const line = (i, j, fun) => {
    const e = days[i];
    e.innerHTML = j ? GLAD[i][0] : SAD[i];
    e.style.opacity = j ? 1 : [0.85, 0.72, 0.6, 0.6, 0.7, 0.55, 0.5][i];
    e.classList.remove("new");
    if (fun) {
      void e.offsetWidth;
      e.classList.add("new");
    }
  };
  const joy = (j, fun) => {
    const b = $("joy");
    b.setAttribute("aria-pressed", j);
    late.forEach(clearTimeout);
    late = [];
    say(j);
    smile(+j);
    b.classList.remove("go");
    food.forEach((e) => e.getAnimations().forEach((a) => a.cancel()));
    words.forEach((e, i) => {
      const f = () => {
        e.classList.toggle("up", j);
        e.classList.toggle("hop", j && fun);
        e.style.opacity = j ? 1 : "";
      };
      fun && j ? soon(f, 650 - i * 170) : f();
    });
    mood("macro", j ? "dance" : "sad");
    if (j && fun) soon(() => mood("macro", "yum", "Rajma! On a Tuesday!"), 9000);
    food.forEach((e) => e.classList.toggle("met", j && !fun));
    if (!j || !fun) {
      days.forEach((e, i) => {
        line(i, j);
        food[i].style.opacity = +j;
      });
      drop++;
      pond.getContext("2d").clearRect(0, 0, pond.width, pond.height);
      return;
    }
    void b.offsetWidth;
    b.classList.add("go");
    const S = $("macro").getBoundingClientRect(),
      B = b.getBoundingClientRect(),
      x = B.left + B.width / 2,
      y = B.top + B.height / 2;
    ripple(x - S.left, y - S.top, Math.hypot(S.width, S.height) * 0.8, 2100);
    // each day catches its food, thrown from the word
    food.forEach((e, i) => {
      const r = e.getBoundingClientRect(),
        dx = x - r.left - 24,
        dy = y - r.top - 24,
        del = 420 + i * 210,
        up = -Math.max(90, Math.abs(dy) * 0.35);
      e.style.opacity = 1;
      e.animate(
        [
          { transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: 0, offset: 0 },
          { opacity: 1, offset: 0.12 },
          {
            transform: `translate(${dx * 0.5}px,${dy * 0.5 + up}px) rotate(${i % 2 ? 200 : -200}deg) scale(1.7)`,
            offset: 0.5,
            easing: "cubic-bezier(.5,0,.8,.6)",
          },
          { transform: "translate(0,0) rotate(0) scale(1.15,.8)", offset: 0.84 },
          { transform: "translate(0,-8px) scale(.95,1.08)", offset: 0.92 },
          { transform: "none", offset: 1 },
        ],
        { duration: 1050, delay: del, fill: "backwards", easing: "cubic-bezier(.2,.6,.5,1)" },
      );
      soon(() => {
        line(i, true, true);
        if (i) {
          food[i - 1].classList.add("met");
          e.classList.add("met");
        }
      }, del + 840);
    });
  };
  let met = false;
  $("joy").onclick = () => {
    met = true;
    joy($("joy").getAttribute("aria-pressed") != "true", !still);
  };
  grin();
  joy(still, false);
  if (!still) {
    const cheer = new IntersectionObserver(
      (a) => {
        if (a[0].isIntersecting) {
          cheer.disconnect();
          setTimeout(() => met || joy(true, true), 3400);
        }
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    cheer.observe($("joy"));
  }

  // 3. The kitchen box. Every food has one thing you can do to it, and the lid shows what changes.
  let sd = 11;
  const rnd = () => {
    sd = (sd + 0x6d2b79f5) | 0;
    let t = Math.imul(sd ^ (sd >>> 15), 1 | sd);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const curve = (h) =>
    `M20 180C70 180 95 ${180 - h} 150 ${180 - h}S235 ${180 - h * 0.42} 300 ${180 - h * 0.4}S400 ${180 - h * 0.1} 580 176`;
  const F = {
    egg: [
      "Egg",
      "egg",
      '<p class="d took">protein</p><div class="art"><span class="t"><img src="/home/raw.webp" alt="A man cracking a raw egg into a glass"><img src="/home/raw-paint.webp" alt=""></span><span class="t"><img src="/home/cooked.webp" alt="The same man, smiling, frying the egg"><img src="/home/cooked-paint.webp" alt=""></span></div>',
      "Eat the egg raw and your body takes in 51% of its protein.",
      "Cook the same egg and it takes in <b>91%</b>.",
      "Cook it",
      "Crack a raw one",
      "Evenepoel et al., The Journal of Nutrition, 1998. True ileal digestibility, measured in five people.",
    ],
    rice: [
      "Rice",
      "rice",
      `<svg class="cv" viewBox="0 0 600 205" role="img" aria-label="Two hand-drawn curves of blood sugar after rice. The second is lower."><path class="g" d="${curve(158)}L580 176${""}C400 ${180 - 13} 365 ${180 - 52} 300 ${180 - 52}S205 ${180 - 130} 150 ${180 - 130}S70 180 20 180Z"/><path d="M20 183C200 181 400 185 584 182" stroke="#2a1d1455" stroke-width="1.4"/><path class="a" d="${curve(158)}"/><path class="b" pathLength="1" d="${curve(130)}"/><text x="196" y="34">blood sugar</text><text x="584" y="203" text-anchor="end">time</text></svg>`,
      "Fresh and hot, rice sends blood sugar up fast.",
      "Same rice, chilled and reheated. The rise is <b>17.8%</b> lower.",
      "Chill it a day, then reheat",
      "Cook a fresh pot",
      "Sonia et al., Asia Pacific Journal of Clinical Nutrition, 2015. 15 adults. The curves are an illustration.",
    ],
    gluten: [
      "Gluten",
      "wheat",
      '<div class="folk" id="folk"></div>',
      "Here are 285 people in India. Everyone has a view on gluten.",
      "<span><b>49.1%</b> couldn’t say what it is.</span>",
      "Ask them what it is",
      "Ask again",
      "Moitra &amp; Qureshi, Research Square preprint, 2026. One dot is one person.",
    ],
    protein: [
      "Protein",
      "shaker",
      '<div class="ten">' +
        Array.from(
          { length: 10 },
          (_, i) =>
            `<div class="tn" style="--n:${i}">${ob("shaker")}${ob([1, 4, 8].includes(i) ? "full" : "low", "", "met")}</div>`,
        ).join("") +
        "</div>",
      "Protein gets counted. Has anyone checked the fibre?",
      "About <b>7 in 10</b> fall short on fibre.",
      "Check the fibre",
      "Look away",
      "Aashirvaad Happy Tummy (ITC), 2026. Self-reported by 6.5 lakh+ people, not a nationally representative sample.",
    ],
  };
  $("tray").innerHTML = Object.entries(F)
    .map(
      ([k, f]) =>
        `<button class="pick" data-k="${k}" aria-pressed="false">${f[1] == "rice" ? ph("rice") : ob(f[1])}<span>${f[0]}</span></button>`,
    )
    .join("");
  let own = false;
  const FEEL = { egg: ["yuck", "yum"], rice: ["peek", "wow"], gluten: ["guilty", "shrug"], protein: ["stand", "wow"] },
    LINE = {
      egg: ["My gym friend said raw.", "I’m telling my gym friend."],
      rice: ["Rice. We’re not speaking.", "Leftovers win?"],
      gluten: ["I gave it up in March.", "No idea what it is, though."],
      protein: ["I count mine. Twice.", "Nobody mentioned fibre."],
    };
  const tint = (k) => document.querySelectorAll(".pick").forEach((b) => b.classList.toggle("met", b.dataset.k == k));
  const show = (k) => {
    tint();
    mood("egg", FEEL[k][0], LINE[k][0]);
    const f = F[k],
      L = $("lid"),
      I = L.querySelector(".in-lid");
    document.querySelectorAll(".pick").forEach((b) => b.setAttribute("aria-pressed", b.dataset.k == k));
    const was = L.classList.contains("shut");
    L.classList.add("shut");
    L.classList.remove("new");
    setTimeout(
      () => {
        I.className = "in-lid";
        I.onclick = (e) => {
          if (e.isTrusted) own = true;
        };
        I.innerHTML = `<div class="vis">${f[2]}</div><div class="say"><p class="d" aria-live="polite"><span>${f[3]}</span></p><button class="do" id="act">${f[5]}</button></div><p class="src">${f[7]}</p>`;
        if (k == "gluten") folk(0);
        requestAnimationFrame(() => L.classList.remove("shut"));
        $("act").onclick = () => {
          const d = k == "gluten" ? (I.classList.add("done"), folk(1), true) : I.classList.toggle("done");
          I.querySelector(".say .d").innerHTML = `<span>${d ? f[4] : f[3]}</span>`;
          $("act").textContent = d ? f[6] : f[5];
          mood("egg", FEEL[k][+d], LINE[k][+d]);
          tint(d && k != "gluten" ? k : 0);
        };
      },
      still ? 0 : was ? 160 : 780,
    );
  };
  // a kitchen curtain: cotton, two madder stripes, seven folds a side
  {
    const n = 7,
      w = 100 / n,
      hem = (y) => {
        let d = "";
        for (let i = 0; i < n; i++) d += `Q${i * w + w * 0.5} ${y + 3.4} ${(i + 1) * w} ${y}`;
        return d;
      },
      back = (y) => {
        let d = "";
        for (let i = n; i > 0; i--) d += `Q${i * w - w * 0.5} ${y + 3.4} ${(i - 1) * w} ${y}`;
        return d;
      },
      band = (y, k) => `<path d="M0 ${y}${hem(y)}L100 ${y + k}${back(y + k)}Z" fill="#b93a25"/>`;
    document.querySelectorAll(".cur").forEach((c, q) => {
      const cloth = `M0 0H100V95${back(95)}Z`;
      c.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="fold${q}" gradientUnits="userSpaceOnUse" x1="0" x2="${w}" spreadMethod="repeat"><stop offset="0" stop-color="#7fb0dc" stop-opacity=".13"/><stop offset=".22" stop-color="#7fb0dc" stop-opacity=".05"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset=".8" stop-color="#7fb0dc" stop-opacity=".08"/><stop offset="1" stop-color="#7fb0dc" stop-opacity=".13"/></linearGradient></defs><path d="${cloth}" fill="#fdfeff"/>${band(80, 3.6)}${band(85.5, 1)}<path d="${cloth}" fill="url(#fold${q})"/>${Array.from(
        { length: n - 1 },
        (_, i) => {
          const x = (i + 1) * w;
          return `<path class="fo" d="M${x} 1C${x - 1.5} 30 ${x + 1.8} 60 ${x} 95"/><path class="fo thin" d="M${x - w * 0.4} ${3 + (i % 3) * 4}C${x - w * 0.5} 20 ${x - w * 0.34} 30 ${x - w * 0.42} ${44 + ((i * 7) % 20)}"/>`;
        },
      ).join("")}<path class="fo" d="M0 0H100V95${back(95)}Z"/></svg><span>${"<i></i>".repeat(8)}</span>`;
    });
  }
  document.querySelectorAll(".pick").forEach(
    (b) =>
      (b.onclick = () => {
        own = true;
        show(b.dataset.k);
      }),
  );
  // nobody has to work out that it opens: the egg lifts itself once the box is in view
  const first = new IntersectionObserver(
    (a) => {
      if (a[0].isIntersecting) {
        first.disconnect();
        setTimeout(
          () => {
            if (own) return;
            show("egg");
            setTimeout(() => {
              const b = $("act");
              if (!own && b && !$("lid").querySelector(".done")) b.click();
            }, 5200);
          },
          still ? 0 : 4300,
        );
      }
    },
    { threshold: 0.6 },
  );
  first.observe($("box"));
  // the box is drawn freehand: every edge wanders a little, and each corner overshoots
  const frame = (e) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "fr");
    s.setAttribute("aria-hidden", "true");
    e.append(s);
    new ResizeObserver(() => {
      const w = e.clientWidth,
        h = e.clientHeight,
        l = (x, y, X, Y, k) => {
          let d = `M${x} ${y}`;
          for (let i = 1; i <= 6; i++) {
            const t = i / 6,
              z = Math.sin(i * 2.3 + k) * 1.5;
            d += `L${x + (X - x) * t + (X == x ? z : 0)} ${y + (Y - y) * t + (Y == y ? z : 0)}`;
          }
          return `<path d="${d}"/>`;
        };
      s.innerHTML = [0, 7]
        .map(
          (o) =>
            l(o - 3, o, w - o + 3, o, o) +
            l(w - o, o - 2, w - o, h - o + 3, o + 1) +
            l(w - o + 3, h - o, o - 3, h - o, o + 2) +
            l(o, h - o + 2, o, o - 2, o + 3),
        )
        .slice(0, e.id == "lid" ? 2 : 1)
        .join("");
    }).observe(e);
  };
  frame($("lid"));
  frame($("tray"));

  // 5. The path
  const S = [
    [
      "Fit Call",
      "20 minutes",
      "Free",
      "We decide together whether this is right for you. It is a conversation, not a plan.",
      "a straight answer, even if it’s no",
      "Book a free Fit Call",
    ],
    [
      "Baseline Mapping",
      "45–60 minute call",
      "₹2,999",
      "How you eat and live today, mapped before anything is changed.",
      "your Baseline Map, and the 2–3 things to redesign first",
    ],
    [
      "Interaction Blueprint",
      "60–75 minute walkthrough",
      "₹5,999",
      "Meals you already like, with better prep, pairing and timing. 3–5 key changes, not 30 rules.",
      "your whole week on one page",
    ],
    [
      "First Adaptation Review",
      "30–45 minutes, 2–3 weeks later",
      "In the Starter",
      "We look at what you actually ate, not what the plan said.",
      "a short list: keep, adjust, remove, test next",
    ],
    [
      "Adaptation Continuation",
      "Three more reviews over 6–8 weeks",
      "₹3,999",
      "Optional, after the Starter. The plan keeps up with travel, seasons and new routines.",
      "knowing how to adjust it without us",
    ],
  ];
  const wob = [
    "M17 0C27 26 6 68 17 100",
    "M17 0C5 30 28 62 17 100",
    "M17 0C24 40 10 60 17 100",
    "M17 0C8 24 25 76 17 100",
  ];
  $("path").innerHTML = S.map(
    ([n, t, p, g, y, b], i) =>
      `<li>${["dim", "wet"].map((c) => `<svg class="seg ${c}" viewBox="0 0 34 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${wob[i % 4]}"/></svg>`).join("")}<svg class="nod" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 5.4C16.4 5 18.8 8.4 18.6 12.2S15.6 18.8 12 18.6 5.2 16 5.4 12 8 5.8 12 5.4Z"/></svg><button class="st" aria-expanded="false" aria-controls="r${i}"><span>${n}<small>${t}</small></span><span class="pr">${p.startsWith("In") ? `<small>${p}</small>` : p}<i class="pl"></i></span></button><div class="room" id="r${i}"><div><p style="max-width:27em">${g}</p><dl><dt>You leave with</dt><dd class="pen">${y}</dd></dl><a class="do" href="mailto:harsha@thefoodlab.in?subject=Book%20my%20free%2020-min%20Fit%20Call&amp;body=Hi%20Food%20Lab%2C%20I%27d%20like%20to%20book%20a%20free%2020-minute%20Fit%20Call.%0A%0AMy%20main%20goal%3A%20%0AWhat%20I%27ve%20tried%20before%3A%20">${b || "Start with a free Fit Call"}</a></div></div></li>`,
  ).join("");
  const li = [...$("path").children];
  li.forEach(
    (l) =>
      (l.querySelector(".st").onclick = () => {
        const o = !l.classList.contains("open");
        li.forEach((m) => {
          m.classList.toggle("open", m == l && o);
          m.querySelector(".st").setAttribute("aria-expanded", m == l && o);
        });
        $("path").classList.toggle("some", o);
      }),
  );
  lads.con.then = () => setTimeout(() => mood("con", "relief"), still ? 0 : 2600);
  const lamp = new IntersectionObserver(
    (a) =>
      a.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("lit");
      }),
    { rootMargin: "0px 0px -32% 0px" },
  );
  li.forEach((l) => lamp.observe(l));
  if (still) {
    ready = true;
    lads.hero.m = "relief";
    lads.hero.say = SAYS["hero:relief"];
    Object.values(lads).forEach((L) => come(L));
  } else where();
  const io = new IntersectionObserver(
    (a) =>
      a.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.18 },
  );
  document.querySelectorAll(".v").forEach((e) => io.observe(e));
  // 4. Protein 11: scrolling unwraps the bar, then walks through all 16 ingredients in 11 parts.
  const PT = [
    ["whey isolate", "the fast protein", 48, 62],
    ["micellar casein", "the slow one", 8.5, 52],
    ["peanut butter powder", "plant protein, backed by dairy", 21, 43],
    ["steel-cut oats", "structure, and a chew", 93.5, 40],
    ["isabgol, flax &amp; almond milk", "holds it all together", 30.5, 28],
    ["almonds", "the crunch", 40.5, 38],
    ["walnuts", "the softer, richer bite", 88.5, 88],
    ["blueberries", "bright little pockets", 12, 74],
    ["raisins, two ways", "ground to sweeten, whole to bite", 60.5, 88],
    ["cocoa &amp; orange zest", "why you’ll want another", 76, 38],
    ["pink salt &amp; monk fruit", "a pinch and a drop", 85.5, 62],
  ];
  $("ll").innerHTML = $("ll")
    .textContent.split(" ")
    .map((t) => `<span>${t}</span>`)
    .join(" ");
  $("parts").innerHTML = PT.map((p, i) => `<li><b>${i + 1}</b><span>${p[0]}<small>${p[1]}</small></span></li>`).join(
    "",
  );
  $("bar").insertAdjacentHTML(
    "beforeend",
    PT.map((p, i) => `<span class="num" aria-hidden="true" style="left:${p[2]}%;top:${p[3]}%">${i + 1}</span>`).join(
      "",
    ),
  );
  const un = $("un"),
    ls = [...$("ll").children],
    ns = [...document.querySelectorAll(".num")],
    ps = [...$("parts").children],
    [wl, wr, wm] = ["l", "r", "m"].map((c) => document.querySelector(".wr." + c));
  // the clear wrapper tears along little teeth, like its own ends
  const teeth = (x) =>
    Array.from(
      { length: 27 },
      (_, i) => `${x + (i > 23 ? (x < 50 ? -0.9 : 0.8) : i % 2 ? 0.9 : -0.3)}% ${-9 + i * 4.5}%`,
    ).join(",");
  wl.style.clipPath = `polygon(0 -9%,${teeth(27)},27% 150%,0 150%)`;
  wr.style.clipPath = `polygon(101% -9%,${teeth(70)},70% 150%,110% 150%,110% -9%)`;
  const seg = (t, a, b) => {
    const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  let cur = -2;
  const A = 0.23,
    pin = un.querySelector(".pin"),
    L11 = lads.p11,
    le = L11.e,
    bar = $("bar");
  le.insertAdjacentHTML(
    "afterbegin",
    '<svg class="tm" viewBox="0 0 150 200" aria-hidden="true"><ellipse cx="76" cy="215" rx="104" ry="4" fill="#4a7396" opacity=".14"/><path class="ink" d="M-10 206V213M152 206V213" stroke-width="5"/><path class="ink" d="M158 198C163 170 165 140 168 104" style="stroke-width:6"/><path class="ink" d="M167 122C160 119 154 118 147 119" style="stroke-width:5"/><rect class="pa" x="-22" y="194.500" width="186" height="13" rx="6.500"/><path class="ink belt" d="M-13 201H156" stroke-dasharray="2 14" style="stroke-width:2.6"/><rect class="pa" x="146" y="79" width="50" height="25" rx="5" transform="rotate(-6 171 91)"/><text id="km" x="171" y="97" transform="rotate(-6 171 91)">0 km</text></svg>',
  );
  const mill = le.querySelector(".tm"),
    belt = mill.querySelector(".belt"),
    km = $("km"),
    man = L11.s,
    kids = [...man.querySelectorAll("*")],
    tpl = document.createElement("div");
  /* the same drawing at any fitness: only the lines that differ are touched */
  let worn = -1;
  const dress = (f) => {
    f = Math.round(f * 50) / 50;
    if (f == worn) return;
    worn = f;
    tpl.innerHTML = mini("x", f);
    const o = tpl.firstChild;
    ["--sl", "--arm", "--arm2"].forEach((v) => man.style.setProperty(v, o.style.getPropertyValue(v)));
    [...o.querySelectorAll("*")].forEach((n, i) => {
      const e = kids[i];
      for (const a of ["d", "transform", "display"]) {
        const v = n.getAttribute(a);
        if (v !== e.getAttribute(a)) v === null ? e.removeAttribute(a) : e.setAttribute(a, v);
      }
    });
  };
  let P0 = null;
  const place = () => {
    const rel = (e) => {
        let x = 0,
          y = 0;
        for (; e && e != pin; e = e.offsetParent) {
          x += e.offsetLeft;
          y += e.offsetTop;
        }
        return [x, y];
      },
      [lx, ly] = rel(le),
      [bx, by] = rel(bar),
      w = le.offsetWidth,
      h = le.offsetHeight,
      top = rel($("ll"))[1] + $("ll").offsetHeight,
      room = pin.offsetHeight - top - 24;
    const S = Math.min(
        innerWidth < 821 ? Math.min(2.45, (innerWidth * 0.94) / ((w * 220) / 150)) : 1.95,
        room / (h * 1.1),
      ),
      tx = pin.offsetWidth / 2 - (S * w * 87) / 150 - lx,
      ty = top + Math.max(4, (room - S * h * 1.08) * 0.42) - ly;
    P0 = {
      S,
      tx,
      ty,
      bx: lx + tx + (S * w * 170) / 150 - bx - bar.offsetWidth / 2,
      by: ly + ty + (S * h * 69) / 200 - by - bar.offsetHeight / 2,
      k: (S * w * 46) / 150 / (bar.offsetWidth * 1.08),
    };
  };
  /* one stride, 0 to 1: the thigh swings, the knee folds on the way back */
  const knee = (p) => {
    const K = [38, 92, 14, 4, 38],
      i = Math.min(3, (p * 4) | 0),
      u = (1 - Math.cos(Math.PI * (p * 4 - i))) / 2;
    return K[i] + (K[i + 1] - K[i]) * u;
  };
  let stp = 0,
    vel = 0,
    was = 0,
    goingOn = false,
    lt = 0,
    said = "";
  const gait = (now) => {
    const dt = Math.min(0.05, (now - lt) / 1000 || 0.016);
    lt = now;
    const q = Math.min(1, at / A);
    vel += (Math.min(1, Math.abs(at - was) / dt / 0.07) - vel) * (1 - Math.exp(-dt * 5));
    was = at;
    const a = Math.min(1, 0.36 + 0.24 * q + 0.5 * vel),
      dp = dt * (0.85 + 0.35 * q + 1.1 * vel);
    stp = (stp + dp) % 1;
    belt.style.strokeDashoffset = (belt.o = ((belt.o || 0) + dp * 170 * a) % 16).toFixed(2);
    const c = Math.cos(2 * Math.PI * stp),
      o = (stp + 0.5) % 1,
      V = (n, v, u = "deg") => man.style.setProperty(n, v.toFixed(2) + u);
    V("--t1", -5 + 51 * c * a);
    V("--t2", -5 - 51 * c * a);
    V("--k1", knee(stp) * (0.25 + 0.75 * a));
    V("--k2", knee(o) * (0.25 + 0.75 * a));
    V("--a1", 2 - 50 * c * a);
    V("--a2", 2 + 50 * c * a);
    V("--el", -26 - 56 * a);
    V("--b", 3 + 7 * a - 3 * q);
    V("--h", -2 - 3 * a);
    V("--up", -6.5 * a * Math.abs(Math.sin(2 * Math.PI * stp)), "px");
    V("--ha", -34 * vel);
    V("--ti", 46 * vel);
    const b = un.getBoundingClientRect();
    if (at < A + 0.045 && b.top < innerHeight && b.bottom > 0) requestAnimationFrame(gait);
    else goingOn = false;
  };
  const jog = () => {
    if (!still && !goingOn) {
      goingOn = true;
      lt = performance.now();
      requestAnimationFrame(gait);
    }
  };
  const draw = (x) => {
    const q = still ? 1 : Math.min(1, x / A),
      X = still ? 1 : Math.min(1, Math.max(0, (x - A - 0.004) / 0.036)),
      H = still ? 1 : seg(x, A + 0.018, A + 0.062),
      t = still ? 1 : x < A + 0.05 ? 0 : 0.1 + (0.9 * (x - A - 0.05)) / (1 - A - 0.05);
    if (!P0) place();
    dress(still ? 1 : 0.3 + 0.7 * Math.min(1, q / 0.86));
    const kk = Math.round(Math.min(1, q / 0.86) * 11) + " km";
    if (km.textContent != kk) km.textContent = kk;
    const R = 1 - H,
      on = X < 1,
      ex = (pin.offsetWidth / 2 + P0.S * le.offsetWidth) * X * (0.35 + 0.65 * X);
    le.style.transform = on
      ? `translate(${(P0.tx + ex).toFixed(2)}px,${P0.ty.toFixed(2)}px) scale(${P0.S.toFixed(4)})`
      : "";
    le.style.setProperty("--S", on ? P0.S.toFixed(3) : 1);
    mill.style.opacity = on ? 1 - seg(X, 0.35, 1) : 0;
    mill.style.transform = ex ? `translateX(${(-ex / P0.S).toFixed(2)}px)` : "";
    bar.style.transform = R
      ? `translate(${(P0.bx * R).toFixed(2)}px,${(P0.by * R).toFixed(2)}px) scale(${Math.pow(P0.k, R).toFixed(4)})`
      : "";
    ls.forEach((e, i) => e.style.setProperty("--q", 0.16 + 0.84 * seg(q, 0.04 + i * 0.08, 0.24 + i * 0.08)));
    const m = seg(t, 0.1, 0.27),
      e = seg(t, 0.22, 0.42);
    wm.style.transform = `translateY(${58 * m}%) rotate(${6 * m}deg)`;
    wm.style.opacity = 1 - seg(t, 0.2, 0.29);
    wl.style.transform = `translateX(${-24 * e}%) rotate(${-5 * e}deg)`;
    wr.style.transform = `translateX(${24 * e}%) rotate(${5 * e}deg)`;
    wl.style.opacity = wr.style.opacity = 1 - seg(t, 0.31, 0.41);
    $("bar").style.setProperty("--io", seg(t, 0.13, 0.22));
    $("bar").style.setProperty("--is", 0.7 + 0.3 * seg(t, 0.16, 0.42));
    const a = 0.44,
      d = 0.045;
    let k = -1;
    PT.forEach((_, i) => {
      const q = seg(t, a + i * d, a + i * d + 0.03);
      if (t > a + i * d + 0.01) k = i;
      ns[i].style.setProperty("--q", q);
      ps[i].style.setProperty("--q", 0.1 * H + 0.9 * q);
    });
    if (t > a + PT.length * d + 0.02) k = PT.length;
    const run1 = !still && X < 1;
    if (run1) {
      const w = q < 0.32 ? "Just a stroll." : q > 0.88 && X < 0.04 ? "This coat was tighter." : "";
      if (L11.m != "mill" || said != w) {
        said = w;
        le.classList.add("mill");
        le.classList.remove("flip");
        if (L11.m != "mill" && whom == "p11") {
          ++L11.id;
          L11.b.getAnimations().forEach((a) => a.cancel());
          le.classList.add("here");
          L11.in = true;
        }
        mood("p11", "mill", w);
      }
      man.classList.toggle("lean", L11.in && q > 0.88);
    } else if (le.classList.contains("mill")) {
      le.classList.remove("mill");
      said = "";
      L11.m = "peek";
      L11.say = SAYS["p11:peek"];
      if (!still && whom == "p11") {
        L11.in = false;
        L11.t = "";
        L11.q.classList.remove("on");
        come(L11);
      }
    }
    const fl = run1 ? "mill" : t < 0.2 ? "peek" : t < a ? "wow" : k < PT.length ? "stand" : "eat";
    if (fl != lads.p11.m) mood("p11", fl);
    if (k != cur) {
      cur = k;
      $("bar").style.setProperty("--sat", k < 1 ? 0 : Math.min(1, k / 10));
      ns.forEach((n, i) => n.classList.toggle("now", i == k));
      $("now").innerHTML =
        k < 0
          ? ""
          : k < PT.length
            ? `<b>${PT[k][0]}</b>${PT[k][1]}`
            : "<b>11 parts, one job</b>none of them works alone";
    }
  };
  // it follows the scroll, but never faster than a hand could unwrap it: about seven seconds end to end
  let at = 0,
    aim = 0,
    run = false,
    last = 0;
  const chase = (now) => {
    const dt = Math.min(0.6, (now - last) / 1000);
    last = now;
    const g = aim - at,
      s =
        Math.sign(g) *
        Math.min(Math.abs(g), dt * Math.min(at < A ? 0.085 : at < 0.52 ? 0.1 : 0.15, Math.abs(g) * 5 + 0.01));
    at += s;
    draw(at);
    if (Math.abs(aim - at) > 0.0005) requestAnimationFrame(chase);
    else run = false;
  };
  const roll = () => {
    const r = un.getBoundingClientRect();
    aim = still ? 1 : Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    if (still) {
      at = 1;
      draw(1);
      return;
    }
    if (r.top < innerHeight && r.bottom > 0 && at < A + 0.045) jog();
    if (!run) {
      run = true;
      last = performance.now();
      requestAnimationFrame(chase);
    }
  };
  addEventListener("scroll", roll, { passive: true });
  const again = () => {
    place();
    draw(at);
    roll();
  };
  addEventListener("resize", again);
  tight.addEventListener("change", again);
  draw(0);
  roll();
  document.fonts && document.fonts.ready.then(again);
  // One pen ring, drawn once.
  document.querySelectorAll(".ring").forEach((b) => {
    b.insertAdjacentHTML(
      "beforeend",
      '<svg viewBox="0 0 260 84" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M36 15C96 -1 236 -4 254 32C268 72 150 85 74 80C2 76 -10 36 30 16C84 -6 178 -3 226 7"/></svg>',
    );
    new IntersectionObserver(
      (a, o) => {
        if (a[0].isIntersecting) {
          o.disconnect();
          setTimeout(() => b.classList.add("drawn"), still ? 0 : 1500);
        }
      },
      { threshold: 1 },
    ).observe(b);
  });
  // The phone: two questions, then the visitor's own email app. Nothing is sent from this page.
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
}
/* one sheet of old lab-book paper. The spot under the finger goes with the finger; the rest is dragged along a moment later, held at the punch holes and loosest at the free edge. And a finger has weight: like a ball set down on a stretched sheet, it draws everything in towards it, strongly close by and a little far away. Dots, words and drawings are all printed on it, so they all move by the same rule */
(() => {
  const G = [...document.querySelectorAll(".go,.do,.bar,.lid")],
    shine = () => {
      for (const e of G) {
        const b = e.getBoundingClientRect();
        if (b.bottom > 0 && b.top < innerHeight)
          e.style.setProperty("--gl", ((b.top + b.height / 2) / innerHeight).toFixed(3));
      }
    };
  const plain = () => {
    shine();
    addEventListener("scroll", () => requestAnimationFrame(shine), { passive: true });
  };
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return plain();
  const bx = document.createElement("div"),
    cv = document.createElement("canvas");
  bx.id = "cloth";
  bx.setAttribute("aria-hidden", "true");
  bx.append(cv);
  const gl = cv.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "low-power",
  });
  if (!gl) return plain();
  const M = 6,
    GAP = 36,
    FAR = 130;
  const V = `precision highp float;attribute vec2 a;uniform vec2 r;uniform float o,k,R,L,C,D,B[${M}];uniform vec3 p;varying float v,z;
float h(vec2 q){q=mod(q,97.);vec3 b=fract(q.xyx*.1031);b+=dot(b,b.yzx+33.33);return fract((b.x+b.y)*b.z);}
float lag(float q){float i=min(q/${FAR}.,${M - 1}.),s=0.;for(int n=0;n<${M};n++)s+=B[n]*max(0.,1.-abs(i-float(n)));return s;}
void main(){vec2 i=a+vec2(0.,floor(o/26.));vec2 P=(i+.5)*26.+(vec2(h(i),h(i+31.))-.5)*1.3,l=P-p.xy;float n2=dot(l,l)/(R*R),q=length(l*vec2(.5,1.)),w=lag(q)*(1.-exp(-q/L))*(.7+.3*P.x/r.x);
vec2 d=(vec2(0.,w)-l/C*pow(1.+dot(l,l)/(C*C),-.85)*D*p.z)*(1.-.8*exp(-P.x*P.x/1100.));float dip=p.z*exp(-n2*.42);
P+=d;gl_Position=vec4(P.x/r.x*2.-1.,1.-(P.y-o)/r.y*2.,0.,1.);
float j=h(i+7.);z=(2.1+1.5*h(i+53.))*k;gl_PointSize=z+2.;v=(.1+.17*j)*(1.+.5*clamp(dip,0.,1.));}`,
    F = `precision mediump float;varying float v,z;void main(){float d=length(gl_PointCoord-.5)*(z+2.);float a=v*(1.-smoothstep(z*.5-.6,z*.5+.6,d));gl_FragColor=vec4(vec3(.44,.445,.455)*a,a);}`;
  const sh = (t, x) => {
      const s = gl.createShader(t);
      gl.shaderSource(s, x);
      gl.compileShader(s);
      return s;
    },
    prog = (v, f) => {
      const q = gl.createProgram();
      gl.attachShader(q, sh(gl.VERTEX_SHADER, v));
      gl.attachShader(q, sh(gl.FRAGMENT_SHADER, f));
      gl.linkProgram(q);
      if (!gl.getProgramParameter(q, gl.LINK_STATUS)) {
        console.warn(gl.getProgramInfoLog(q));
        return null;
      }
      return q;
    };
  const Q = prog(V, F);
  if (!Q) return plain();
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const U = (q, s) => Object.fromEntries(s.split(" ").map((n) => [n, gl.getUniformLocation(q, n)])),
    u = U(Q, "o k r R L C D B p"),
    at = gl.getAttribLocation(Q, "a"),
    grid = gl.createBuffer();
  document.body.prepend(bx);
  document.documentElement.classList.add("cloth");
  let W = 0,
    H = 0,
    top = 0,
    cnt = 0,
    mx = innerWidth * 0.5,
    my = innerHeight * 0.5,
    ax = mx,
    ay = my,
    touch = false,
    held = false,
    seen = -1e9,
    well = 0,
    wv = 0,
    down = false,
    sw = 0,
    sv = 0,
    vel = 0,
    y = scrollY,
    t = 0,
    on = false,
    AMP = 22,
    LEN = 230,
    DEEP = 44,
    CUP = 120,
    edge = [],
    past = [];
  const B = new Float32Array(M);
  const leaves = [...document.querySelectorAll(".leaf")],
    curls = leaves.map((l) => {
      const i = document.createElement("i");
      i.className = "curl";
      i.setAttribute("aria-hidden", "true");
      l.append(i);
      return i;
    });
  /* everything printed on the sheet, piece by piece */
  const ink = [
    ...document.querySelectorAll(
      "header img,header nav,header .fit,h1,.hero .low,#macro h2,#macro p,#macro .wk li,#days h2,#days .mom,#dl,#macro .lad,#egg .lad,footer .lad,#p11 .go,#egg h2,#egg .box,#consult h2,#consult .w>div:first-child>p,#consult .crow,#path,#consult .bun,#p11 .w>p,footer h2,footer .w>p,footer .b",
    ),
  ].map((e) => ({ e, x: 0, y: 0, s: 0, own: getComputedStyle(e).transform != "none" }));
  ink.forEach((q) => {
    q.e.classList.add("sheeted");
    if (!q.own) q.e.style.transformOrigin = "0 0";
  });
  const lay = (q) => {
    q.s = 0;
    if (q.own) q.e.style.translate = "";
    else q.e.style.transform = "";
  };
  let stay = null;
  const measure = () => {
    const b0 = bx.getBoundingClientRect().top;
    edge = [];
    for (const q of ink)
      if (q.s) {
        lay(q);
      }
    for (const q of ink) {
      const b = q.e.getBoundingClientRect();
      q.x = b.left + b.width / 2;
      q.y = b.top - b0 + b.height / 2;
      q.h = b.height / 2;
      q.w = b.width / 2;
    }
    const hd = document.querySelector(".roll .still-pt");
    if (hd) {
      const b = hd.getBoundingClientRect();
      stay = { t: b.top - b0, h: b.height, pt: hd.pt || 0 };
    }
    for (const l of leaves) {
      const b = l.getBoundingClientRect(),
        t = b.top - b0;
      edge.push(t + b.height);
    }
  };
  const lag = (q) => {
    const i = Math.min(q / FAR, M - 1),
      n = Math.min(M - 2, i | 0),
      f = i - n;
    return B[n] * (1 - f) + B[n + 1] * f;
  };
  /* where any point of the sheet has gone */
  const gone = (X, Y, py) => {
    const x = X - ax,
      y = Y - py,
      d = Math.hypot(x * 0.5, y),
      w = lag(d) * (1 - Math.exp(-d / LEN)) * (0.7 + (0.3 * X) / W),
      g = ((DEEP * well) / CUP) * Math.pow(1 + (x * x + y * y) / (CUP * CUP), -0.85);
    return [-x * g, w - y * g];
  };
  const carry = () => {
    const Y = scrollY,
      py = ay + Y,
      quiet = Math.abs(well) < 0.004 && B.every((v) => Math.abs(v) < 0.06);
    for (const q of ink) {
      if (stay && q.e.id == "dl") q.y = Math.min(Math.max(stay.t, Y + stay.pt), stay.t + stay.h - 2 * q.h) + q.h;
      if (quiet || q.y + q.h < Y - 80 || q.y - q.h > Y + innerHeight + 80) {
        if (q.s) lay(q);
        continue;
      }
      q.s = 1;
      if (q.own) {
        const d = gone(q.x, q.y, py);
        q.e.style.translate = `${d[0].toFixed(2)}px ${d[1].toFixed(2)}px`;
        continue;
      }
      /* each printed piece is bent by its four corners, so near sides are drawn in more than far ones */
      const l = q.x - q.w,
        t = q.y - q.h,
        w = q.w * 2,
        h = q.h * 2,
        a = gone(l, t, py),
        b = gone(l + w, t, py),
        c = gone(l + w, t + h, py),
        d = gone(l, t + h, py),
        x0 = a[0],
        y0 = a[1],
        x1 = w + b[0],
        y1 = b[1],
        x2 = w + c[0],
        y2 = h + c[1],
        x3 = d[0],
        y3 = h + d[1],
        sx = x0 - x1 + x2 - x3,
        sy = y0 - y1 + y2 - y3,
        p1 = x1 - x2,
        p2 = x3 - x2,
        r1 = y1 - y2,
        r2 = y3 - y2,
        n = p1 * r2 - p2 * r1;
      if (!n) continue;
      const g = (sx * r2 - p2 * sy) / n,
        k = (p1 * sy - sx * r1) / n;
      q.e.style.transform = `matrix3d(${(x1 - x0 + g * x1) / w},${(y1 - y0 + g * y1) / w},0,${g / w},${(x3 - x0 + k * x3) / h},${(y3 - y0 + k * y3) / h},0,${k / h},0,0,1,0,${x0},${y0},0,1)`;
    }
    for (let i = 0; i < curls.length; i++) {
      const b = edge[i] - Y;
      if (b > -120 && b < innerHeight + 120)
        curls[i].style.transform =
          `scale(${(1 + 0.22 * Math.min(1, Math.abs(lag(Math.abs(b - ay))) / AMP)).toFixed(3)})`;
    }
  };
  /* the canvas lies in the page, so the dots scroll with the words and never swim */
  const place = (force) => {
    const m = (H - innerHeight) / 2,
      max = Math.max(0, bx.clientHeight - H),
      want = Math.min(max, Math.max(0, scrollY - m));
    if (force || Math.abs(want - top) > m * 0.55) {
      top = want;
      cv.style.transform = `translateY(${top}px)`;
    }
  };
  const draw = () => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, grid);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(u.o, top);
    gl.uniform1fv(u.B, B);
    gl.uniform1f(u.C, CUP);
    gl.uniform1f(u.D, DEEP);
    gl.uniform3f(u.p, ax, ay + scrollY, well);
    gl.drawArrays(gl.POINTS, 0, cnt);
    gl.disableVertexAttribArray(at);
    carry();
  };
  const size = () => {
    const k = Math.min(2, devicePixelRatio || 1);
    W = bx.clientWidth;
    H = Math.round(innerHeight * 1.9);
    AMP = W < 821 ? 22 : 28;
    LEN = W < 821 ? 165 : 240;
    DEEP = W < 821 ? 50 : 66;
    CUP = W < 821 ? 120 : 185;
    cv.width = Math.round(W * k);
    cv.height = Math.round(H * k);
    cv.style.width = W + "px";
    cv.style.height = H + "px";
    gl.viewport(0, 0, cv.width, cv.height);
    gl.useProgram(Q);
    gl.uniform2f(u.r, W, H);
    gl.uniform1f(u.k, k);
    gl.uniform1f(u.R, W < 821 ? 92 : 150);
    gl.uniform1f(u.L, LEN);
    const c = Math.ceil(W / 26) + 4,
      n = Math.ceil(H / 26) + 6,
      b = new Float32Array(c * n * 2);
    cnt = c * n;
    for (let i = 0; i < cnt; i++) {
      b[i * 2] = (i % c) - 2;
      b[i * 2 + 1] = ((i / c) | 0) - 3;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, grid);
    gl.bufferData(gl.ARRAY_BUFFER, b, gl.STATIC_DRAW);
    measure();
    place(true);
    draw();
    wake();
  };
  /* the weight lands, sinks, and springs flat when it is lifted. A mouse is lighter than a finger, and stops weighing once it rests */
  const press = () => (held ? 1 : down ? 0.3 : 0);
  const sink = (dt) => {
    // a mouse presses far more lightly than a finger: about a third as deep
    const want = press() || (!touch && performance.now() - seen < 900 ? 0.15 : 0);
    for (let i = 0, s = dt / 3000; i < 3; i++) {
      wv += ((want - well) * (want ? 85 : 62) - wv * (want ? 16 : 14)) * s;
      well += wv * s;
    }
    return Math.max(Math.abs(want - well), Math.abs(wv) * 0.1);
  };
  const step = (now) => {
    const dt = Math.min(48, Math.max(1, now - t));
    t = now;
    const ny = scrollY,
      ds = ny - y,
      jump = Math.abs(ds) > innerHeight * 1.5,
      raw = jump ? 0 : ds / dt;
    y = ny;
    vel += (raw - vel) * (1 - Math.exp(-dt / 45));
    /* a finger holds one spot of the page, so that spot travels with the page; a mouse stays where it is on the screen */
    if (touch) {
      if (!held) my -= ds;
      ay -= ds;
    }
    ay = Math.max(-innerHeight * 1.2, Math.min(innerHeight * 2.2, ay));
    const ease = Math.abs(sw) < 0.6 && Math.abs(well) < 0.04 ? 1 : 1 - Math.exp(-dt / (touch ? 80 : 130)),
      ty = Math.max(-innerHeight * 1.2, Math.min(innerHeight * 2.2, my));
    ax += (mx - ax) * ease;
    ay += (ty - ay) * ease;
    const aim = AMP * Math.tanh(vel * 0.85);
    for (let i = 0, s = dt / 3000; i < 3; i++) {
      sv += ((aim - sw) * 120 - sv * 18) * s;
      sw += sv * s;
    }
    past.unshift([now, sw]);
    while (past.length > 2 && now - past[past.length - 2][0] > M * GAP) past.pop();
    for (let n = 0, i = 0; n < M; n++) {
      const w = now - n * GAP;
      while (i < past.length - 1 && past[i][0] > w) i++;
      const b = past[i],
        a = past[Math.max(0, i - 1)];
      B[n] = a == b || w <= b[0] ? b[1] : b[1] + ((a[1] - b[1]) * (w - b[0])) / (a[0] - b[0]);
    }
    const live = sink(dt),
      ring = B.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
    place();
    shine();
    draw();
    if (live > 0.004 || ring > 0.06 || Math.abs(sv) > 0.5 || Math.abs(vel) > 0.004 || performance.now() - seen < 300)
      requestAnimationFrame(step);
    else {
      sw = sv = vel = 0;
      past = [];
      B.fill(0);
      wv = 0;
      well = press();
      draw();
      on = false;
    }
  };
  const wake = (back) => {
    if (on) return;
    on = true;
    t = performance.now() - (back ? 16 : 0);
    if (!back) y = scrollY;
    past = [];
    requestAnimationFrame(step);
  };
  const hand = (e) => {
    const q = e.touches ? e.touches[0] : e;
    if (!q || (e.pointerType && e.pointerType != "mouse")) return;
    if (!e.touches && performance.now() - seen < 900 && touch) return;
    touch = !!e.touches;
    if (e.type == "touchstart") held = true;
    mx = q.clientX;
    my = q.clientY;
    seen = performance.now();
    wake();
  };
  addEventListener("scroll", () => wake(true), { passive: true });
  for (const n of ["pointermove", "touchstart", "touchmove"]) addEventListener(n, hand, { passive: true });
  addEventListener(
    "mousedown",
    () => {
      if (!touch) {
        down = true;
        wake();
      }
    },
    { passive: true },
  );
  addEventListener(
    "mouseup",
    () => {
      down = false;
      seen = performance.now();
      wake();
    },
    { passive: true },
  );
  addEventListener("dragend", () => {
    down = false;
    wake();
  });
  for (const n of ["touchend", "touchcancel"])
    addEventListener(
      n,
      () => {
        held = false;
        wake();
      },
      { passive: true },
    );
  let rw = innerWidth,
    rh = innerHeight;
  addEventListener("resize", () => {
    if (innerWidth != rw || Math.abs(innerHeight - rh) > 160) {
      rw = innerWidth;
      rh = innerHeight;
      size();
    }
  });
  new ResizeObserver(() => {
    measure();
    place(true);
    draw();
  }).observe(bx);
  document.fonts && document.fonts.ready.then(measure);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) wake();
  });
  cv.addEventListener("webglcontextlost", () => {
    on = true;
    ink.forEach(lay);
    bx.remove();
    document.documentElement.classList.remove("cloth");
  });
  shine();
  size();
})();

// Counted last, so a click that opened the Fit Call chat is told apart from one that opened an email.
trackCallsToAction();

// Links shared from the earlier home page still land on the right section.
{
  const moved = {
    question: "hero",
    "happiness-macro": "macro",
    "real-life": "days",
    demonstration: "egg",
    "how-we-help": "consult",
    "fit-peasant": "p11",
    "your-experiment": "p11",
    top: "hero",
  };
  const id = decodeURIComponent(location.hash.slice(1));
  const land = document.getElementById(moved[id] || id);
  if (land) document.fonts.ready.then(() => requestAnimationFrame(() => land.scrollIntoView()));
}
