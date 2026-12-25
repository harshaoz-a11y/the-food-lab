// Turning the page. The home page and the consults page are the two sides of one sheet: going to consults
// lifts the sheet by its corner and turns it over the left edge; going back lays it flat again.
// The browser holds a picture of the page being left (view transitions) and this draws the fold between them.
// Browsers without that, and anyone who asks for less motion, simply open the page.
(() => {
  const root = document.documentElement,
    LONG = 1200;
  let land;
  // settles when the page is flat enough to be looked at
  window.pageTurned = new Promise((r) => (land = r));

  // the part of a shape on one side of the fold
  const cut = (shape, nx, ny, d, side) => {
    const out = [];
    shape.forEach((a, i) => {
      const b = shape[(i + 1) % shape.length],
        p = (a[0] * nx + a[1] * ny - d) * side,
        q = (b[0] * nx + b[1] * ny - d) * side;
      if (p >= 0) out.push(a);
      if (p * q < 0)
        out.push([
          a[0] + ((b[0] - a[0]) * p) / (p - q),
          a[1] + ((b[1] - a[1]) * p) / (p - q),
        ]);
    });
    return out;
  };

  window.turnPage = (change, over) => {
    root.dataset.turn = over ? "over" : "back";
    root.style.setProperty("--sheet", over ? "none" : "polygon(0 0,0 0,0 0)");
    const cv = document.createElement("canvas"),
      c = cv.getContext("2d"),
      W = innerWidth,
      H = innerHeight,
      k = Math.min(2, devicePixelRatio || 1);
    cv.id = "leaf-turn";
    cv.setAttribute("aria-hidden", "true");
    cv.width = W * k;
    cv.height = H * k;
    root.append(cv);
    const clear = () => {
      cv.remove();
      delete root.dataset.turn;
      root.style.removeProperty("--sheet");
      land();
    };
    change.finished.then(clear, clear);

    const draw = (t, dx, dy) => {
      // how far over it is, slow to lift and slow to land
      const u =
          t < 0.5 ? 2.83 * Math.pow(t, 2.5) : 1 - 2.83 * Math.pow(1 - t, 2.5),
        g = over ? u : 1 - u,
        slant = (0.72 - 0.6 * g) * (W > H ? 0.8 : 0.62),
        nx = Math.cos(slant),
        ny = Math.sin(slant),
        far = W * nx + H * ny,
        d = far * (1 - g) - 2 * g,
        page = [
          [0, 0],
          [W, 0],
          [W, H],
          [0, H],
        ],
        kept = cut(page, nx, ny, d, -1),
        flap = cut(page, nx, ny, d, 1).map(([x, y]) => {
          const m = 2 * (x * nx + y * ny - d);
          return [x - m * nx, y - m * ny];
        });
      root.style.setProperty(
        "--sheet",
        kept.length > 2
          ? `polygon(${kept.map(([x, y]) => `${(x + dx).toFixed(1)}px ${(y + dy).toFixed(1)}px`).join()})`
          : "polygon(0 0,0 0,0 0)",
      );
      c.setTransform(k, 0, 0, k, 0, 0);
      c.clearRect(0, 0, W, H);
      const lift = Math.min(1, (far - d) / 260),
        across = (from, to, stops) => {
          const f = c.createLinearGradient(
            nx * from,
            ny * from,
            nx * to,
            ny * to,
          );
          stops.forEach(([at, colour]) => f.addColorStop(at, colour));
          return f;
        },
        trace = (shape) => {
          c.beginPath();
          shape.forEach(([x, y]) => c.lineTo(x, y));
          c.closePath();
        };
      // the shade it throws on the page underneath
      const deep = 30 + 110 * lift;
      trace(cut(page, nx, ny, d, 1));
      c.fillStyle = across(d, d + deep, [
        [0, `rgba(15,58,47,${0.3 * lift})`],
        [0.35, `rgba(15,58,47,${0.11 * lift})`],
        [1, "rgba(15,58,47,0)"],
      ]);
      c.fill();
      if (flap.length < 3) return;
      // the back of the sheet, already the colour of the consults page
      trace(flap);
      c.lineJoin = "round";
      c.strokeStyle = `rgba(15,58,47,${0.028 * lift})`;
      for (let w = 6; w < 64; w += 10) {
        c.lineWidth = w * lift;
        c.stroke();
      }
      c.fillStyle = "#e8f0ec";
      c.fill();
      const roll = 40 + 90 * lift;
      c.fillStyle = across(d, d - roll * 2.4, [
        [0, "rgba(15,58,47,.2)"],
        [0.07, "rgba(15,58,47,.11)"],
        [0.24, "rgba(255,255,255,.6)"],
        [0.44, "rgba(255,255,255,.42)"],
        [0.74, "rgba(15,58,47,.035)"],
        [1, "rgba(15,58,47,0)"],
      ]);
      c.fill();
    };

    change.ready.then(
      () => {
        // a phone's address bar is part of the picture, so find where the page starts in it
        const at = getComputedStyle(
            root,
            "::view-transition-group(leaf-turn)",
          ).transform,
          m = at && at != "none" ? new DOMMatrix(at) : { e: 0, f: 0 };
        // hold still until the new page has finished waking up, so the turn itself never stumbles
        const asked = performance.now();
        let from,
          last = 0,
          calm = 0;
        const step = (now) => {
          if (!from) {
            calm = now - last < 40 ? calm + 1 : 0;
            last = now;
            if (calm < 3 && performance.now() - asked < 600)
              return requestAnimationFrame(step);
            from = now;
          }
          const t = Math.min(1, (now - from) / LONG);
          draw(t, m.e, m.f);
          if (t > 0.62) land();
          if (t < 1) requestAnimationFrame(step);
          else change.skipTransition();
        };
        draw(0, m.e, m.f);
        requestAnimationFrame(step);
      },
      () => {},
    );
  };

  // have the other side ready, so it turns the moment it is asked to
  const other = document.createElement("link");
  other.rel = "prefetch";
  other.href = location.pathname.startsWith("/consults") ? "/" : "/consults/";
  addEventListener("load", () => document.head.append(other));

  if (!("onpagereveal" in window)) return land();
  addEventListener("pagereveal", (e) => {
    if (!e.viewTransition) return land();
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      e.viewTransition.ready.catch(() => {});
      e.viewTransition.skipTransition();
      return land();
    }
    window.turnPage(
      e.viewTransition,
      location.pathname.startsWith("/consults"),
    );
  });
})();
