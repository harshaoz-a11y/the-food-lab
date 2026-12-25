// A glint passes over polished things as they move up the screen.
export const shine = (what) => {
  const all = [...document.querySelectorAll(what)],
    pass = () => {
      for (const e of all) {
        const b = e.getBoundingClientRect();
        if (b.bottom > 0 && b.top < innerHeight)
          e.style.setProperty("--gl", ((b.top + b.height / 2) / innerHeight).toFixed(3));
      }
    };
  pass();
  addEventListener("scroll", () => requestAnimationFrame(pass), { passive: true });
};
