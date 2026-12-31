// Angel dust. The home page is the other way round: there a neat day falls apart; here the words hold
// still, and it is the loose glitter that comes together. It hangs in one long veil that winds down the
// page, each grain catching the light in its turn; it gathers under a finger, and into the headline.
// The words themselves are kept clear, so nothing speckles the reading.
const GRAINS = [
  // what it is made of: [how much of it, r, g, b]
  [0.56, 0.8, 0.59, 0.22],
  [0.2, 0.9, 0.55, 0.5],
  [0.16, 0.66, 0.56, 0.8],
  [0.08, 1, 1, 1],
];
// g: size, and where it is in its twinkle. a.z: how much of it shows
const VERT = `precision highp float;attribute vec3 a;attribute vec2 g;attribute vec4 c;uniform vec2 r;uniform float o,k,t;varying vec4 v;varying float z;
void main(){float s=sin(t*(.7+fract(g.y*7.3)*1.5)+g.y*6.283),w=s*s*s*s;vec2 p=a.xy+vec2(sin(t*.31+g.y*40.),cos(t*.23+g.y*57.))*3.;
gl_Position=vec4(p.x/r.x*2.-1.,1.-(p.y-o)/r.y*2.,0.,1.);z=g.x*k*(.8+.5*w);gl_PointSize=z*5.+1.;v=vec4(mix(c.rgb,vec3(1.),w*.25),min(1.,c.a*(.5+.7*w)*a.z));}`;
const FRAG = `precision mediump float;varying vec4 v;varying float z;void main(){vec2 p=(gl_PointCoord-.5)*(z*5.+1.);float d=length(p),h=max(0.,1.-d/(z*2.5));
vec2 q=abs(p);float ray=z>5.?max(0.,1.-min(q.x,q.y)/(z*.13))*h*h:0.,a=v.a*min(1.,1.-smoothstep(z*.5-.5,z*.5+.6,d)+h*h*.22+ray);gl_FragColor=vec4(v.rgb*a,a);}`;
const WORDS =
  "header img,header a,h1 span,h2,h3 span,h4,.lede2,.said p,.ans p,.gls b,.gls .pen,.idx span,.out,.goal,.keep,.parts dt,.parts dd,.dm p,.dm small,main li,summary,.faq p,.nb,.aft p,.i,footer p,footer .b a";

export const sand = (title, still) => {
  const box = document.createElement("div"),
    cv = document.createElement("canvas"),
    gl = cv.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
  if (!gl) return;
  const prog = gl.createProgram();
  for (const [kind, text] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ]) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, text);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    return console.warn(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uni = (n) => gl.getUniformLocation(prog, n),
    U = { r: uni("r"), o: uni("o"), k: uni("k"), t: uni("t") },
    A = ["a", "g", "c"].map((n) => gl.getAttribLocation(prog, n));
  A.forEach((i) => gl.enableVertexAttribArray(i));
  box.id = "cloth";
  box.setAttribute("aria-hidden", "true");
  box.append(cv);
  document.body.prepend(box);

  const rnd = Math.random,
    bell = () => rnd() + rnd() + rnd() - 1.5;
  // size, turn, colour and strength of each grain never change; where it lies does
  const heap = (n, looks) => {
    const set = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) set.set(looks(), i * 6);
    const h = {
      n,
      at: new Float32Array(n * 3),
      set: gl.createBuffer(),
      buf: gl.createBuffer(),
    };
    gl.bindBuffer(gl.ARRAY_BUFFER, h.set);
    gl.bufferData(gl.ARRAY_BUFFER, set, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, h.buf);
    gl.bufferData(gl.ARRAY_BUFFER, h.at.byteLength, gl.DYNAMIC_DRAW);
    return h;
  };
  const drop = (h) => h && (gl.deleteBuffer(h.set), gl.deleteBuffer(h.buf));
  const scatter = (h) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, h.buf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, h.at);
    gl.vertexAttribPointer(A[0], 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, h.set);
    gl.vertexAttribPointer(A[1], 2, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(A[2], 4, gl.FLOAT, false, 24, 8);
    gl.drawArrays(gl.POINTS, 0, h.n);
  };
  const stone = () => {
    let u = rnd();
    const s = GRAINS.find((x) => (u -= x[0]) < 0) || GRAINS[0];
    return s.slice(1);
  };

  let W, H, span, all, bed, word, swept;
  let turn, hx, hy, vx, vy, away, low, stiff, ox, oy, full;
  let top = 0,
    tall = 1;
  // the veil swings from side to side down the page
  const veil = (y) =>
    W * (0.5 + 0.44 * Math.sin(y / (W < 821 ? 330 : 520) + 0.9));
  // where the words are, in squares of 6 px
  const sweep = () => {
    const w = Math.ceil(W / 6),
      q = document.createRange();
    swept = { w, on: new Uint8Array(w * Math.ceil(tall / 6)) };
    document.querySelectorAll(WORDS).forEach((e) => {
      q.selectNodeContents(e);
      for (const b of e.tagName == "IMG"
        ? [e.getBoundingClientRect()]
        : q.getClientRects()) {
        if (b.width < 2 || b.height > 260) continue;
        const x1 = Math.min(w - 1, ((b.right + 6) / 6) | 0),
          y1 = (b.bottom + scrollY) / 6;
        for (let y = Math.max(0, ((b.top + scrollY) / 6) | 0); y < y1; y++)
          for (let x = Math.max(0, ((b.left - 6) / 6) | 0); x <= x1; x++)
            swept.on[y * w + x] = 1;
      }
    });
  };
  const clear = (x, y) =>
    x >= 0 && x < W && swept.on[((y / 6) | 0) * swept.w + ((x / 6) | 0)];
  const lay = (i, n) => {
    const y = low[i] + n * span,
      j = i * 3;
    turn[i] = n;
    // most of it is in the veil, a little is anywhere
    hx[i] = bed.at[j] =
      i % 5
        ? veil(y) + away[i] * (W < 821 ? 120 : 250)
        : (away[i] / 3 + 0.5) * W;
    hy[i] = bed.at[j + 1] = y;
    full[i] = bed.at[j + 2] = clear(hx[i], y) ? 0 : 1;
    vx[i] = vy[i] = 0;
  };
  // the canvas lies in the page, so the dust scrolls with the words; it only moves along when it runs out
  const place = (force) => {
    const spare = (H - innerHeight) / 2,
      want = Math.min(
        Math.max(0, box.clientHeight - H),
        Math.max(0, scrollY - spare),
      );
    if (!force && Math.abs(want - top) <= spare * 0.55) return false;
    top = want;
    cv.style.transform = `translateY(${top}px)`;
    for (let i = 0; i < all; i++) {
      const n = Math.ceil((top - 20 - low[i]) / span);
      if (force || n != turn[i]) lay(i, n);
    }
    return true;
  };
  const draw = () => {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.o, top);
    gl.uniform1f(U.t, still ? 1 : (performance.now() / 1000) % 3600);
    scatter(bed);
    if (word) scatter(word);
  };

  // a finger has weight, a mouse much less; it lifts when the mouse rests
  let mx = innerWidth / 2,
    my = innerHeight / 2,
    ax = mx,
    ay = my,
    touch = false,
    held = false,
    down = false,
    seen = -1e9,
    pull = 0,
    slide = 0,
    was = scrollY,
    t = 0,
    on = false;
  const wanted = () =>
    touch
      ? held
        ? 1
        : 0
      : down
        ? 0.6
        : performance.now() - seen < 1100
          ? 0.26
          : 0;

  const step = (now) => {
    const dt = Math.min(0.034, Math.max(0.001, (now - t) / 1000));
    t = now;
    const ds = scrollY - was;
    was = scrollY;
    if (touch && !held) {
      my -= ds;
      ay -= ds;
    }
    const near = 1 - Math.exp(-dt / 0.05);
    if (pull < 0.02) {
      ax = mx;
      ay = my;
    }
    ax += (mx - ax) * near;
    ay += (my - ay) * near;
    const want = wanted();
    pull += (want - pull) * (1 - Math.exp(-dt / (want > pull ? 0.16 : 0.3)));
    if (!want && pull < 0.004) pull = 0;
    // scrolling stirs it a little
    const tip = Math.abs(ds) > innerHeight ? 0 : 15 * Math.tanh(ds / dt / 1500);
    slide += (tip - slide) * (1 - Math.exp(-dt / 0.09));
    if (Math.abs(slide) < 0.05) slide = 0;
    const small = W < 821,
      R = touch ? (small ? 104 : 120) : 84,
      R2 = R * R,
      size = touch ? 0.8 : 0.55,
      Y = ay + scrollY,
      at = bed.at;
    let busy = pull > 0 || slide != 0 || performance.now() - seen < 200;
    for (let i = 0, j = 0; i < all; i++, j += 3) {
      const X = hx[i],
        Z = hy[i];
      let f = 0,
        gx = X,
        gy = Z + slide * ox[i + all];
      if (pull) {
        const dx = X - ax,
          dy = Z - Y,
          d2 = dx * dx + dy * dy;
        if (d2 < R2 * 5) {
          f = 9 * pull * Math.exp(-d2 / R2);
          f /= 1 + f;
          gx += (ax + ox[i] * size - X) * f;
          gy += (Y + oy[i] * size - Z) * f;
        }
      }
      const ex = gx - at[j],
        ey = gy - at[j + 1];
      if (
        !f &&
        !slide &&
        Math.abs(ex) + Math.abs(ey) < 0.06 &&
        Math.abs(vx[i]) + Math.abs(vy[i]) < 0.5
      )
        continue;
      busy = true;
      // drawn in along a curve, each at its own pace; they settle back more slowly than they came
      const k = stiff[i] * (0.3 + 0.7 * Math.max(f, Math.abs(slide) / 15)),
        c = 1.7 * Math.sqrt(k),
        w = 0.55 * f;
      vx[i] += ((ex - w * ey) * k - vx[i] * c) * dt;
      vy[i] += ((ey + w * ex) * k - vy[i] * c) * dt;
      at[j] += vx[i] * dt;
      at[j + 1] += vy[i] * dt;
      // piled up, it shows more than it does scattered; a finger also draws it out from under the words
      at[j + 2] =
        full[i] * (1 + 1.1 * f) + (1 - full[i]) * f * f * (touch ? 1.7 : 0.25);
    }
    if (word) busy = pour(now) || busy;
    place();
    draw();
    if (busy) requestAnimationFrame(step);
    else {
      on = false;
      glow();
    }
  };
  // at rest nothing moves but the light on it: that is all done by the graphics chip, at half speed
  let lit = 0;
  const glow = () => {
    clearTimeout(lit);
    if (still || on || document.hidden) return;
    lit = setTimeout(
      () => requestAnimationFrame(() => on || (draw(), glow())),
      33,
    );
  };
  const wake = () => {
    if (still || on || !bed) return;
    on = true;
    clearTimeout(lit);
    t = performance.now() - 16;
    requestAnimationFrame(step);
  };

  // the headline is made of the same dust: grains sampled from its own letters
  const letters = (el) => {
    const b = el.getBoundingClientRect(),
      c = document.createElement("canvas"),
      w = (c.width = Math.ceil(b.width) + 8),
      h = (c.height = Math.ceil(b.height) + 8),
      x = c.getContext("2d", { willReadFrequently: true }),
      s = getComputedStyle(el),
      q = document.createRange(),
      spots = [];
    x.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    const up = x.measureText("x").fontBoundingBoxAscent;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n = walk.currentNode;
      for (let i = 0; i < n.length; i++) {
        if (!n.data[i].trim()) continue;
        q.setStart(n, i);
        q.setEnd(n, i + 1);
        const r = q.getBoundingClientRect();
        x.fillText(n.data[i], r.left - b.left + 4, r.top - b.top + 4 + up);
      }
    }
    const d = x.getImageData(0, 0, w, h).data;
    for (let i = 3; i < d.length; i += 4)
      if (d[i] > 120) {
        const p = i >> 2;
        spots.push([(p % w) - 4 + b.left, ((p / w) | 0) - 4 + b.top + scrollY]);
      }
    return spots;
  };
  let began = 0,
    from;
  const pour = (now) => {
    const s = (now - began) / 1000,
      out = 1 - Math.min(1, Math.max(0, (s - 2) / 0.7));
    if (!out) {
      drop(word);
      word = null;
      return false;
    }
    for (let i = 0; i < word.n; i++) {
      const [x0, y0, x1, y1, wait, long, bow] = from[i],
        u = Math.min(1, Math.max(0, (s - wait) / long)),
        e = 1 - Math.pow(1 - u, 3),
        b = Math.sin(Math.PI * e) * bow;
      word.at[i * 3] = x0 + (x1 - x0) * e - (y1 - y0) * b;
      word.at[i * 3 + 1] = y0 + (y1 - y0) * e + (x1 - x0) * b;
      word.at[i * 3 + 2] = Math.min(1, s * 3) * (0.35 + 0.65 * e) * out;
    }
    return true;
  };
  const gather = () => {
    if (!title) return;
    const b = title.getBoundingClientRect();
    document.body.classList.add("pour");
    if (still || b.bottom < 0) return;
    const spots = letters(title),
      n = Math.min(W < 821 ? 5200 : 9000, spots.length),
      hop = spots.length / n;
    if (!n) return;
    word = heap(n, () => [
      1 + rnd() * 0.8,
      rnd(),
      ...(rnd() < 0.35 ? [0.06, 0.23, 0.18] : stone()),
      1,
    ]);
    from = Array.from({ length: n }, (_, i) => {
      const [x, y] = spots[(i * hop + rnd() * hop) | 0] || spots[0];
      return [
        rnd() * W,
        y + bell() * innerHeight * 0.75,
        x + rnd() - 0.5,
        y + rnd() - 0.5,
        ((x - b.left) / b.width) * 0.45 + rnd() * 0.3,
        0.8 + rnd() * 0.45,
        bell() * 0.35,
      ];
    });
    began = performance.now();
    wake();
  };

  const size = () => {
    const k = Math.min(2, devicePixelRatio || 1);
    W = box.clientWidth;
    H = Math.round(innerHeight * 1.9);
    cv.width = Math.round(W * k);
    cv.height = Math.round(H * k);
    cv.style.width = W + "px";
    cv.style.height = H + "px";
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.r, W, H);
    gl.uniform1f(U.k, k);
    span = H + 40;
    all = Math.round((W < 821 ? 1.7 : 4) * span);
    drop(bed);
    bed = heap(all, () => [
      rnd() < 0.016 ? 2.4 + rnd() * 1.4 : 0.6 + rnd() * rnd() * 1.2,
      rnd(),
      ...stone(),
      0.55 + rnd() * 0.45,
    ]);
    [hx, hy, vx, vy, away, low, stiff, oy, full] = Array.from(
      { length: 9 },
      () => new Float32Array(all),
    );
    ox = new Float32Array(all * 2); // second half: how easily scrolling stirs it
    turn = new Int32Array(all).fill(-1e6);
    for (let i = 0; i < all; i++) {
      away[i] = i % 5 ? bell() * (0.35 + rnd()) : rnd() * 3 - 1.5;
      low[i] = rnd() * span;
      stiff[i] = 26 + 90 * rnd() * rnd();
      const a = rnd() * 6.28,
        d = 74 * Math.pow(rnd(), 0.6);
      ox[i] = Math.cos(a) * d;
      oy[i] = Math.sin(a) * d;
      ox[i + all] = 0.25 + rnd();
    }
    fit();
  };
  const fit = () => {
    tall = box.clientHeight;
    sweep();
    place(true);
    draw();
  };

  const hand = (e) => {
    const q = e.touches ? e.touches[0] : e;
    if (!q || (e.pointerType && e.pointerType != "mouse")) return;
    if (!e.touches && touch && performance.now() - seen < 900) return;
    touch = !!e.touches;
    if (e.type == "touchstart") held = true;
    mx = q.clientX;
    my = q.clientY;
    seen = performance.now();
    wake();
  };
  const listen = (names, f) =>
    names.forEach((n) => addEventListener(n, f, { passive: true }));
  if (still) listen(["scroll"], () => place() && draw());
  else {
    listen(["scroll"], wake);
    listen(["pointermove", "touchstart", "touchmove"], hand);
    listen(["mousedown"], () => {
      if (!touch) down = true;
      wake();
    });
    listen(["mouseup", "dragend"], () => {
      down = false;
      seen = performance.now();
    });
    listen(["touchend", "touchcancel"], () => (held = false));
  }
  let rw = innerWidth,
    rh = innerHeight;
  addEventListener("resize", () => {
    // a phone's address bar coming and going is not a resize
    if (innerWidth == rw && Math.abs(innerHeight - rh) <= 160) return;
    rw = innerWidth;
    rh = innerHeight;
    drop(word);
    word = null;
    size();
  });
  size();
  new ResizeObserver(() => box.clientHeight != tall && fit()).observe(box);
  cv.addEventListener("webglcontextlost", () => {
    on = true;
    clearTimeout(lit);
    box.remove();
  });
  document.addEventListener("visibilitychange", glow);
  glow();
  Promise.all([document.fonts.ready, window.pageTurned]).then(() => {
    fit();
    gather();
  });
};
