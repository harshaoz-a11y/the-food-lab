// Turning the page. The home page and the consults page are the two sides of one sheet: going to consults
// lifts the sheet by its corner and turns it over the left edge; going back lays it flat again.
// Protein 11 is different: he puts his shoulder to a heavy chest and shoves the old page off the table.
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

  // the drawings: eight steps of him, then the chest (made from src/protein11/push.js)
  const MAN = { x: -112, y: -252, w: 236, h: 260 },
    CHEST = { x: -8, y: -168, w: 214, h: 176 },
    AHEAD = 96, // from his hips to the back of the chest
    LEN = AHEAD + 197;
  let him;
  const fetchHim = () => {
    if (!him) {
      him = new Image();
      him.src = window.pushArt || "/home/push.webp";
    }
    return him.decode();
  };
  // way 1 pushes to the right, -1 to the left
  window.pushPage = (change, way) => {
    root.dataset.turn = "push";
    const cv = document.createElement("canvas"),
      c = cv.getContext("2d"),
      W = innerWidth,
      H = innerHeight,
      k = Math.min(2, devicePixelRatio || 1),
      tall = Math.min(H * 0.44, W * 0.6, 430),
      u = tall / 236,
      far = W + (LEN + 130) * u,
      long = Math.min(2300, 1500 + W * 0.42),
      // he heaves: slow, then it gives a little, then it is moving
      beat = [];
    for (let i = 0, x = 0; i <= 240; i++) {
      const t = i / 240,
        v =
          (0.16 + 1.5 * Math.pow(t, 0.9)) *
          (1 + (0.85 - 0.6 * t) * Math.sin(t * 8 * Math.PI - 1.4));
      beat.push([x, v]);
      x += v;
    }
    const whole = beat[240][0],
      top = Math.max(...beat.map((b) => b[1]));
    cv.id = "leaf-turn";
    cv.setAttribute("aria-hidden", "true");
    cv.width = W * k;
    cv.height = H * k;
    root.append(cv);
    root.style.setProperty("--shove", "none");
    const clear = () => {
      cv.remove();
      delete root.dataset.turn;
      root.style.removeProperty("--shove");
      land();
    };
    change.finished.then(clear, clear);
    const draw = (t, dy) => {
      const i = Math.min(239, Math.floor(t * 240)),
        f = t * 240 - i,
        at = (j) => beat[i][j] + (beat[i + 1][j] - beat[i][j]) * f,
        gone = (at(0) / whole) * far, // how far the edge of the old page has been pushed
        // the top of the sheet hangs back when he heaves
        lag = Math.min(gone * 0.5, (at(1) / top) * Math.min(34, W * 0.05)),
        lean = Math.atan(lag / H);
      root.style.setProperty(
        "--shove",
        `translateX(${(way * gone).toFixed(1)}px) skewX(${(way * lean).toFixed(4)}rad)`,
      );
      c.setTransform(k, 0, 0, k, 0, dy * k);
      c.clearRect(0, -dy, W, H + dy);
      if (way < 0) c.transform(-1, 0, 0, 1, W, 0);
      // the edge of the sheet, and the shade it throws on the page underneath
      c.save();
      c.transform(1, 0, -Math.tan(-lean), 1, gone - lag, 0);
      const g = c.createLinearGradient(0, 0, -70, 0);
      g.addColorStop(0, "rgba(29,60,86,.3)");
      g.addColorStop(0.12, "rgba(29,60,86,.17)");
      g.addColorStop(0.45, "rgba(29,60,86,.05)");
      g.addColorStop(1, "rgba(29,60,86,0)");
      c.fillStyle = g;
      c.fillRect(-70, 0, 70, H);
      c.fillStyle = "#8fa8bc";
      c.fillRect(-2.5, 0, 2.5, H);
      c.fillStyle = "#fff";
      c.fillRect(-1.6, 0, 1.6, H);
      c.restore();
      if (!him || !him.naturalWidth) return;
      const s = him.naturalWidth / (4 * MAN.w),
        floor = H - Math.max(16, H * 0.035),
        back = gone - LEN * u, // his hips
        shake = Math.sin(gone / (9 * u)) * 0.5 * (at(1) / top),
        put = (b, col, row, x) =>
          c.drawImage(
            him,
            col * MAN.w * s,
            row * MAN.h * s,
            b.w * s,
            b.h * s,
            x + b.x * u,
            floor + b.y * u,
            b.w * u,
            b.h * u,
          ),
        // eight drawings to two steps, and his feet stay where he puts them
        foot = Math.floor((((back / (189 * u)) % 1) + 1) * 8) % 8;
      c.save();
      c.translate(0, shake);
      const box = back + AHEAD * u;
      // going the other way everything is mirrored, but not the lettering
      if (way < 0) c.transform(-1, 0, 0, 1, 2 * box + 197 * u, 0);
      put(CHEST, 0, 2, box);
      c.restore();
      put(MAN, foot % 4, foot >> 2, back);
    };
    change.ready.then(
      () => {
        const at = getComputedStyle(
            root,
            "::view-transition-group(leaf-turn)",
          ).transform,
          m = at && at != "none" ? new DOMMatrix(at) : { f: 0 };
        const asked = performance.now();
        let from,
          last = 0,
          calm = 0,
          here = false;
        fetchHim()
          .catch(() => {})
          .then(() => (here = true));
        const step = (now) => {
          if (!from) {
            calm = now - last < 40 ? calm + 1 : 0;
            last = now;
            if ((calm < 3 || !here) && performance.now() - asked < 700)
              return requestAnimationFrame(step);
            from = now;
          }
          const t = Math.min(1, (now - from) / long);
          draw(t, m.f);
          if (t > 0.9) land();
          if (t < 1) requestAnimationFrame(step);
          else change.skipTransition();
        };
        draw(0, m.f);
        requestAnimationFrame(step);
      },
      () => {},
    );
  };

  // have the other side ready, so it turns the moment it is asked to
  const place = (path) =>
      path.startsWith("/consults")
        ? "consults"
        : path.startsWith("/protein-11")
          ? "bar"
          : "home",
    here = place(location.pathname);
  addEventListener("load", () => {
    const ready = [here == "home" ? "/consults/" : "/"];
    if (document.querySelector('a[href="/protein-11/"]')) {
      ready.push("/protein-11/");
      fetchHim().catch(() => {});
    }
    ready.forEach((href) => {
      const l = document.createElement("link");
      l.rel = "prefetch";
      l.href = href;
      document.head.append(l);
    });
  });
  // the next page needs to know which one it came from
  addEventListener("pageswap", () => {
    try {
      sessionStorage.setItem("leaf", here);
    } catch {
      /* private windows may say no */
    }
  });

  if (!("onpagereveal" in window)) return land();
  addEventListener("pagereveal", (e) => {
    if (!e.viewTransition) return land();
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      e.viewTransition.ready.catch(() => {});
      e.viewTransition.skipTransition();
      return land();
    }
    let was = "";
    try {
      was = sessionStorage.getItem("leaf");
    } catch {
      /* then it simply turns */
    }
    if (here == "bar") window.pushPage(e.viewTransition, 1);
    else if (was == "bar") window.pushPage(e.viewTransition, -1);
    else window.turnPage(e.viewTransition, here == "consults");
  });
})();
