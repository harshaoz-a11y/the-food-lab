// The consults page: the other side of the home page. There a day falls apart; here it comes together.
// Every stage has one picture: what is filled in during that step, for the same example person.
import { trackCallsToAction } from "../lib/analytics";
import { chat } from "../notebook/chat";
import { metals, reveal } from "../notebook/ink";
import { cast } from "../notebook/man";
import { glasses, shake } from "../notebook/shake";
import { shine } from "../notebook/shine";
import { sand } from "./sand";

const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const track = (name, params) => window.gtag?.("event", name, params);
metals();

document.getElementById("sips").innerHTML = glasses();
// he stands on each picture without a word, a little fitter every time
const man = cast(
  {},
  { shake: 0, b1: 0, b2: 0.15, b3: 0.35, b4: 0.55, b5: 1, end: 1 },
  still,
);

const stages = [...document.querySelectorAll(".stg")];
let queued = false;
const turn = () => {
  queued = false;
  const n = stages.filter(
    (s) => s.getBoundingClientRect().top < innerHeight * 0.6,
  ).length;
  stages.forEach((s, i) => {
    s.classList.toggle("lit", i < n);
    s.classList.toggle("now", i == n - 1);
  });
};
const later = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(turn);
};
addEventListener("scroll", later, { passive: true });
addEventListener("resize", later);
turn();

const pen = new IntersectionObserver(
  (seen) =>
    seen.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("on");
      pen.unobserve(e.target);
    }),
  { threshold: 0.35 },
);
document.querySelectorAll(".fig").forEach((e) => pen.observe(e));

// touch any part of a picture and a note opens there, saying what that part is for
let note, touched;
const shut = () => {
  note?.remove();
  note = touched = null;
};
const tell = (b) => {
  if (touched == b) return;
  shut();
  touched = b;
  const pic = b.parentNode,
    w = pic.clientWidth,
    h = pic.clientHeight,
    x = (b.dataset.x / 100) * w,
    y = (b.dataset.y / 100) * h;
  note = document.createElement("p");
  note.className = "whisper";
  note.setAttribute("aria-hidden", "true");
  note.innerHTML = "<b></b><span></span>";
  note.firstChild.textContent = b.dataset.t;
  note.lastChild.textContent = b.dataset.d;
  pic.append(note);
  const left = Math.max(
      -8,
      Math.min(w - note.offsetWidth + 8, x - note.offsetWidth / 2),
    ),
    low = y - note.offsetHeight < -14;
  note.classList.toggle("low", low);
  note.style.left = left + "px";
  note.style.top = (low ? y + 34 : y - note.offsetHeight - 9) + "px";
  note.style.setProperty(
    "--at",
    Math.max(16, Math.min(note.offsetWidth - 16, x - left)) + "px",
  );
};
document.querySelectorAll(".pict").forEach((pic) => {
  let mouse = false;
  pic.addEventListener("pointerover", (e) => {
    mouse = e.pointerType == "mouse";
    if (mouse && e.target.dataset.t) tell(e.target);
  });
  pic.addEventListener(
    "pointerleave",
    (e) => e.pointerType == "mouse" && shut(),
  );
  pic.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (touched == b && !mouse) shut();
    else tell(b);
    e.stopPropagation();
  });
  pic.addEventListener("focusout", shut);
});
addEventListener("click", shut);
addEventListener("keydown", (e) => e.key == "Escape" && shut());

// the sheets just read slide together beside the price
const file = document.querySelector(".file");
file.querySelectorAll(".sheet").forEach((s) => {
  const art = document.querySelector(s.hash + " .pict > svg");
  if (art) s.append(art.cloneNode(true));
});
const stack = () => {
  const p =
    (innerHeight - file.getBoundingClientRect().top) / (innerHeight * 0.6);
  file.style.setProperty(
    "--stacked",
    still ? 1 : 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 1.6),
  );
};
addEventListener("scroll", stack, { passive: true });
addEventListener("resize", stack);
stack();

reveal();
if (still) Object.values(man.lads).forEach((L) => man.come(L));
else {
  man.ready = true;
  man.where();
}
shake({ crew: man, still });
chat(still);
shine(".go,.do");
sand(document.querySelector("h1 .built"), still);

document.querySelectorAll(".stg details").forEach((d) =>
  d.addEventListener("toggle", () => {
    if (d.open) track("consult_detail_open", { stage: d.dataset.stage });
  }),
);
document
  .querySelectorAll(".idx a")
  .forEach((a) =>
    a.addEventListener("click", () =>
      track("consult_stage_open", { stage: a.hash.slice(1), from: "journey" }),
    ),
  );
trackCallsToAction();
