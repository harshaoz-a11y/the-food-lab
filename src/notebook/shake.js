// One milkshake, two names (Crum et al., 2011). He drinks both; only the name decides how hungry he stays.
// He stands between the two and turns from one straw to the other.
const glass = (k, name, after) =>
  `<div class="gls ${k}"><svg class="o" viewBox="0 0 130 240"><defs><clipPath id="in-${k}"><path d="M24 58L38 214Q65 224 92 214L106 58Z"/></clipPath></defs><ellipse cx="72" cy="224" rx="58" ry="9" fill="url(#cst)"/><path d="M56 206L88 6L104 2" fill="none" stroke="#2a1d14" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 206L88 6L104 2" fill="none" stroke="#c02c18" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 52L36 216Q65 228 94 216L110 52Z" fill="#fff" opacity=".8"/><g clip-path="url(#in-${k})"><g class="lvl"><path d="M10 66Q38 58 65 66T120 66V240H10Z" fill="#eda598"/><path d="M10 66Q38 58 65 66T120 66V80Q92 72 65 80T10 80Z" fill="#fbe3dc"/></g></g><path d="M20 52L36 216Q65 228 94 216L110 52Z" fill="url(#vol)"/><path class="hi" d="M32 72L42 176"/><g class="ln"><path d="M20 52L36 216Q65 228 94 216L110 52"/><ellipse cx="65" cy="52" rx="45" ry="8"/></g></svg><b><small>Sold as</small>${name}</b><span class="pen">${after}</span></div>`;

export const glasses = () =>
  `${glass("diet", "Diet", "Still hungry.")}<div class="walk"><div class="lad" data-k="shake" data-m="think" data-wait="1900"></div></div>${glass("treat", "Treat", "So full.")}`;

export const shake = ({ crew, still }) => {
  const S = document.getElementById("sips"),
    him = crew.lads.shake;
  const wait = (t) => new Promise((r) => setTimeout(r, t));
  if (still) {
    S.classList.add("a", "b", "over");
    crew.mood("shake", "yum");
    return;
  }
  const play = async () => {
    for (let i = 0; i < 80 && !him.in; i++) await wait(100);
    await wait(350);
    him.e.classList.add("flip");
    S.classList.add("near");
    await wait(400);
    S.classList.add("a");
    await wait(1300);
    crew.mood("shake", "sad");
    await wait(1500);
    him.e.classList.remove("flip");
    crew.mood("shake", "run");
    S.classList.add("over");
    await wait(850);
    crew.mood("shake", "think");
    await wait(350);
    S.classList.add("b");
    await wait(1300);
    crew.mood("shake", "yum");
  };
  new IntersectionObserver(
    (a, o) => {
      if (!a[a.length - 1].isIntersecting) return;
      o.disconnect();
      play();
    },
    { threshold: 0.6 },
  ).observe(S);
};
