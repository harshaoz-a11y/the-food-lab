/* one sheet of old lab-book paper. The spot under the finger goes with the finger; the rest is dragged along a moment later, held at the punch holes and loosest at the free edge. And a finger has weight: like a ball set down on a stretched sheet, it draws everything in towards it, strongly close by and a little far away. Dots, words and drawings are all printed on it, so they all move by the same rule */
// shiny: things a glint passes over. printed: things that bend with the sheet.
export const paper = (shiny, printed) => {
  const G = [...document.querySelectorAll(shiny)],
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
  const ink = [...document.querySelectorAll(printed)].map((e) => ({
    e,
    x: 0,
    y: 0,
    s: 0,
    own: getComputedStyle(e).transform != "none",
  }));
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
  // something heavy lands on the sheet, and it gives for a moment
  return {
    drop: (x, y) => {
      if (held) return;
      touch = false;
      mx = ax = x;
      my = ay = y;
      seen = performance.now() - 700;
      wv += 26;
      wake();
    },
  };
};
