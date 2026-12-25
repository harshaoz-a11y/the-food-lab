// What every page of the notebook is written with.

// Every heading is inked word by word; the pen is dipped every fifth word.
export const inkHeadings = () => {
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
};

// The gradients behind everything polished: pins, beads, rims, gold.
export const metals = () => {
  document.body.insertAdjacentHTML(
    "afterbegin",
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="vol" x1="0" y1=".1" x2="1" y2=".55"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#4a7396" stop-opacity=".07"/><stop offset="1" stop-color="#4a7396" stop-opacity=".42"/></linearGradient><radialGradient id="old" cx=".36" cy=".27" r=".86" fx=".32" fy=".22"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset=".48" stop-color="#5d7c98" stop-opacity=".07"/><stop offset=".74" stop-color="#3f6485" stop-opacity=".34"/><stop offset=".86" stop-color="#2f5273" stop-opacity=".5"/><stop offset=".95" stop-color="#8fb2cf" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></radialGradient><linearGradient id="win" x1=".1" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fff" stop-opacity=".82"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient><radialGradient id="bead" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#eef4f9"/><stop offset=".55" stop-color="#93a6b6"/><stop offset=".72" stop-color="#53687a"/><stop offset=".86" stop-color="#b9c9d6"/><stop offset="1" stop-color="#f2f7fb"/></radialGradient><linearGradient id="bez" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".16" stop-color="#90a4b6"/><stop offset=".3" stop-color="#f7fbfe"/><stop offset=".47" stop-color="#5f7689"/><stop offset=".6" stop-color="#fff"/><stop offset=".76" stop-color="#a7b8c6"/><stop offset=".9" stop-color="#4f6577"/><stop offset="1" stop-color="#e8eff5"/></linearGradient><radialGradient id="dial" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fbfdff"/><stop offset="1" stop-color="#d9e6f1"/></radialGradient><linearGradient id="gold" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff6d2"/><stop offset=".28" stop-color="#eab63c"/><stop offset=".46" stop-color="#fff3c0"/><stop offset=".54" stop-color="#c98a14"/><stop offset=".8" stop-color="#e9b236"/><stop offset="1" stop-color="#9a660c"/></linearGradient><radialGradient id="dome" cx=".4" cy=".2" r=".95"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#fff"/><stop offset=".86" stop-color="#dfebf5"/><stop offset=".95" stop-color="#c9dcec"/><stop offset="1" stop-color="#f7fbff"/></radialGradient><radialGradient id="cst"><stop offset="0" stop-color="#4a7396" stop-opacity=".5"/><stop offset=".55" stop-color="#4a7396" stop-opacity=".22"/><stop offset="1" stop-color="#4a7396" stop-opacity="0"/></radialGradient></defs></svg>',
  );
};

// Anything marked .v is drawn when it first comes into view.
export const reveal = () => {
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
};
