/* Augen, Wimpern, Eyeliner, Brauen */
/* Augen nach Vorlage. Frau: blau mit goldenem Kranz, dunkler Rand. Mann: helles Grün mit warmem Kern */
const AUG = {};
function augeT(s) {
  return (
    AUG[s] ||
    (AUG[s] = canvasTex(1024, 1024, (g, w) => {
      const F = s === 'f';
      g.fillStyle = '#dcc6bd';
      g.fillRect(0, 0, w, w);
      let q;
      for (const [X, Y] of [
        [722, 304],
        [300, 720],
      ]) {
        q = g.createRadialGradient(X, Y, 80, X, Y, 296);
        q.addColorStop(0, '#e6e0dd');
        q.addColorStop(0.45, '#ddd4d0');
        q.addColorStop(0.72, '#d3bdb4');
        q.addColorStop(1, '#c4958a');
        g.fillStyle = q;
        g.beginPath();
        g.arc(X, Y, 296, 0, 7);
        g.fill();
        for (let i = 0; i < 34; i++) {
          const a = hash(i, X) * 6.28,
            r0 = 178 + hash(i, 3) * 50,
            b = a + (hash(i, 9) - 0.5) * 0.25;
          g.strokeStyle = 'rgba(180,80,72,.16)';
          g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(X + Math.cos(a) * 292, Y + Math.sin(a) * 292);
          g.quadraticCurveTo(
            X + Math.cos(a + 0.1) * 240,
            Y + Math.sin(a + 0.1) * 240,
            X + Math.cos(b) * r0,
            Y + Math.sin(b) * r0,
          );
          g.stroke();
        }
        const R_ = F ? 150 : 143,
          C = F
            ? ['#3f3019', '#7a6a3c', '#64797a', '#4a6b7a', '#314a58', '#18262e']
            : ['#40361c', '#776f42', '#7c8459', '#6b7550', '#4a533a', '#23281d'],
          P = F ? 0.31 : 0.29;
        q = g.createRadialGradient(X, Y, R_ * P, X, Y, R_);
        [0, 0.16, 0.4, 0.66, 0.86, 0.96].forEach((t, i) => q.addColorStop(t, C[i]));
        q.addColorStop(1, 'rgba(40,52,60,0)');
        g.fillStyle = q;
        g.beginPath();
        g.arc(X, Y, R_, 0, 7);
        g.fill();
        /* Fasern: vom Rand zur Mitte, unregelmässig gewellt */
        const faser = (n, sd, c, r0, r1, lw, al) => {
          for (let i = 0; i < n; i++) {
            const a = ((i + hash(i, sd)) / n) * 6.2832,
              b = a + (hash(i, sd + 1) - 0.5) * 0.1,
              ra = R_ * (r0 + hash(i, sd + 2) * 0.1),
              rb = R_ * (r1 + (hash(i, sd + 3) - 0.5) * 0.22),
              rm = (ra + rb) / 2;
            g.strokeStyle = c[(hash(i, sd + 4) * c.length) | 0];
            g.globalAlpha = al * (0.5 + hash(i, sd + 5) * 0.5);
            g.lineWidth = lw * (0.6 + hash(i, sd + 6) * 0.9);
            g.beginPath();
            g.moveTo(X + Math.cos(a) * ra, Y + Math.sin(a) * ra);
            g.quadraticCurveTo(
              X + Math.cos((a + b) / 2 + (hash(i, sd + 7) - 0.5) * 0.07) * rm,
              Y + Math.sin((a + b) / 2 + (hash(i, sd + 7) - 0.5) * 0.07) * rm,
              X + Math.cos(b) * rb,
              Y + Math.sin(b) * rb,
            );
            g.stroke();
          }
          g.globalAlpha = 1;
        };
        if (F) {
          faser(170, 11, ['#9db6ba', '#7596a1', '#bccac8', '#56798a'], 0.46, 0.86, 2.6, 0.55);
          faser(120, 31, ['#27485c', '#1d3848', '#3b6076'], 0.5, 0.93, 2.4, 0.5);
          faser(110, 51, ['#a98a48', '#bd9f5c', '#8d6d34', '#7d6a38'], 0.3, 0.62, 3.4, 0.72);
          faser(40, 71, ['#b99c5a', '#a68946'], 0.32, 0.8, 2.6, 0.5);
        } else {
          faser(170, 11, ['#a9ae86', '#959b70', '#bfc19c', '#7c8459'], 0.4, 0.86, 2.6, 0.55);
          faser(120, 31, ['#49543a', '#38422c', '#5e6a45'], 0.48, 0.93, 2.4, 0.45);
          faser(90, 51, ['#a88a44', '#8c7036', '#bfa45c'], 0.29, 0.52, 3.2, 0.6);
        }
        g.lineWidth = F ? 20 : 15;
        g.strokeStyle = F ? 'rgba(24,40,50,.42)' : 'rgba(34,40,28,.38)';
        g.beginPath();
        g.arc(X, Y, R_ * 0.94, 0, 7);
        g.stroke();
        g.lineWidth = 10;
        g.strokeStyle = F ? 'rgba(24,40,50,.40)' : 'rgba(34,40,28,.36)';
        g.beginPath();
        g.arc(X, Y, R_ * 0.975, 0, 7);
        g.stroke();
        const p_ = R_ * P;
        q = g.createRadialGradient(X, Y, p_ * 0.8, X, Y, p_ * 1.16);
        q.addColorStop(0, '#050404');
        q.addColorStop(0.7, '#090706');
        q.addColorStop(1, 'rgba(12,9,7,0)');
        g.fillStyle = q;
        g.beginPath();
        g.arc(X, Y, p_ * 1.16, 0, 7);
        g.fill();
        {
          /* Lichtreflex neben der Pupille */ const hx = X + (X < 500 ? 1 : -1) * R_ * 0.4,
            hy = Y - R_ * 0.1,
            h = R_ * (F ? 0.2 : 0.15);
          q = g.createRadialGradient(hx, hy, 1, hx, hy, h);
          q.addColorStop(0, '#ffffff');
          q.addColorStop(0.55, 'rgba(248,253,255,.96)');
          q.addColorStop(0.8, 'rgba(200,226,236,.55)');
          q.addColorStop(1, 'rgba(180,212,226,0)');
          g.fillStyle = q;
          g.beginPath();
          g.arc(hx, hy, h, 0, 7);
          g.fill();
        }
      }
    }))
  );
}
/* Lidrand als Kurve, daran einzelne geschwungene Wimpern; bei Frauen dazu der Lidstrich */
const WIMP = {};
function wimpern(s_) {
  if (WIMP[s_]) return WIMP[s_];
  const F = s_ === 'f',
    d = teil('wimpern', s_),
    a = teil('augen', s_),
    C = [1, -1].map((e) => {
      let n = 0,
        x = 0,
        y = 0,
        z = 0;
      for (let i = 0; i < a.n; i++)
        if (a.pos[i * 3] * e > 0) {
          n++;
          x += a.pos[i * 3];
          y += a.pos[i * 3 + 1];
          z += a.pos[i * 3 + 2];
        }
      const c = V3(x / n, y / n, z / n);
      let r = 0;
      for (let i = 0; i < a.n; i++)
        if (a.pos[i * 3] * e > 0) r = Math.max(r, V3(a.pos[i * 3], a.pos[i * 3 + 1], a.pos[i * 3 + 2]).distanceTo(c));
      return { c, r };
    }),
    dist = [];
  for (let i = 0; i < d.n; i++) {
    const v = V3(d.pos[i * 3], d.pos[i * 3 + 1], d.pos[i * 3 + 2]),
      s = v.x > 0 ? 0 : 1;
    dist.push([s, v.distanceTo(C[s].c), v]);
  }
  const xs = dist.map((q) => Math.abs(q[2].x)),
    mx = Math.abs(C[0].c.x),
    xa = mx - 0.0128,
    xb = mx + 0.0128;
  /* Lidkante: dort, wo die Haut vor den Augapfel tritt */
  const flach = (k, e, m) => {
    const D = [];
    for (let i = 0; i < k.idx.length; i += 3) {
      const q = [0, 1, 2].map((j) => {
        const v = k.idx[i + j] * 3;
        return [k.pos[v] * e, k.pos[v + 1], k.pos[v + 2]];
      });
      if (q.every((v) => v[0] > m.x - 0.034 && v[0] < m.x + 0.034 && Math.abs(v[1] - m.y) < 0.03 && v[2] > m.z - 0.01)) D.push(q);
    }
    return (x, y) => {
      let z = -9;
      for (const [a, b, c] of D) {
        const n = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
        if (Math.abs(n) < 1e-13) continue;
        const u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / n,
          v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / n,
          w = 1 - u - v;
        if (u < -0.001 || v < -0.001 || w < -0.001) continue;
        z = Math.max(z, u * a[2] + v * b[2] + w * c[2]);
      }
      return z;
    };
  };
  const KT = [1, -1].map((e, s) => {
    const m = { x: mx, y: C[s].c.y, z: C[s].c.z },
      h = flach(teil('koerper', s_), e, m),
      au = flach(a, e, m),
      R = [];
    for (let i = 0; i <= 26; i++) {
      const x = xa + ((xb - xa) * i) / 26;
      let y0 = null;
      for (const d of [0, -0.001, 0.001, -0.002, 0.002, -0.003, 0.003, -0.004])
        if (au(x, m.y + d) > h(x, m.y + d)) {
          y0 = m.y + d;
          break;
        }
      if (y0 === null) {
        R.push(null);
        continue;
      }
      const su = (v) => {
        let y = y0;
        for (let n = 0; n < 70; n++) {
          y += v * 0.0002;
          if (h(x, y) > au(x, y)) break;
        }
        return [y, h(x, y + v * 0.0004)];
      };
      R.push([su(1), su(-1)]);
    }
    return R;
  });
  const rand = (s, o) => {
    const R = KT[s],
      L = [];
    R.forEach((q, i) => q && L.push([xa + ((xb - xa) * i) / 26, ...q[o ? 0 : 1]]));
    for (let n = 0; n < 2; n++)
      for (let i = 1; i < L.length - 1; i++) for (const k of [1, 2]) L[i][k] = L[i][k] * 0.5 + (L[i - 1][k] + L[i + 1][k]) * 0.25;
    const f = (k) => (x) => {
      let i = 0;
      while (i < L.length - 2 && L[i + 1][0] < x) i++;
      const p = L[i],
        q = L[i + 1],
        t = (x - p[0]) / (q[0] - p[0]);
      return p[k] + (q[k] - p[k]) * Math.max(-1.2, Math.min(2.2, t));
    };
    return [f(1), f(2)];
  };
  const netz = () => ({ p: [], i: [] }),
    fertig = (n) => {
      const G = new THREE.BufferGeometry();
      G.setAttribute('position', new THREE.Float32BufferAttribute(n.p, 3));
      G.setIndex(n.i);
      G.computeVertexNormals();
      return G;
    };
  const H = netz(),
    ST = netz(),
    LU = netz(),
    ecke = [];
  for (const s of [0, 1]) {
    const e = s ? -1 : 1,
      k = C[s];
    for (const o of [1, 0]) {
      const [fy, fz] = rand(s, o),
        n = o ? (F ? 58 : 46) : F ? 30 : 22;
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5 + (hash(i, s + o * 3) - 0.5) * 0.8) / n,
          x = (o ? xa + 0.0022 : xa + 0.0058) + t * (xb - xa - (o ? 0.0014 : 0.0072)),
          au = ss(0.15, 1, t),
          p = V3(e * x, fy(x), fz(x)),
          no = p.clone().sub(k.c).normalize();
        p.addScaledVector(no, 0.0007);
        /* Büschel: Spitzen ziehen sich leicht zueinander */ const bu =
            ((Math.round((t * n) / 3) * 3) / n - t) * 0.55 * (xb - xa),
          l =
            (o
              ? F
                ? 0.0056 + 0.0052 * Math.pow(au, 1.2)
                : 0.003 + 0.0016 * au
              : F
                ? 0.0022 + 0.002 * au
                : 0.0017 + 0.0008 * au) *
            (0.72 + hash(i, 7 + s) * 0.5),
          hy = o ? 1 : -1;
        const d0 = no
            .clone()
            .multiplyScalar(0.85)
            .add(V3(e * (au - 0.25) * 0.45, hy * (o ? 0.1 : 0.35), 0))
            .normalize(),
          d1 = V3(
            e * ((au - 0.3) * 1.0 + (hash(i, 17) - 0.5) * 0.35),
            hy * (o ? 1.0 - 0.35 * au : 0.75),
            o ? 0.42 : 0.35,
          ).normalize(),
          p1 = p.clone().addScaledVector(d0, l * 0.5),
          p2 = p1
            .clone()
            .addScaledVector(d1, l * 0.62)
            .add(V3(e * bu, 0, 0)),
          w = (F ? 0.00017 : 0.00014) * (o ? 1 : 0.8),
          b0 = H.p.length / 3;
        for (let j = 0; j <= 6; j++) {
          const u = j / 6,
            q = p
              .clone()
              .multiplyScalar((1 - u) * (1 - u))
              .addScaledVector(p1, 2 * u * (1 - u))
              .addScaledVector(p2, u * u),
            tn = p1
              .clone()
              .sub(p)
              .multiplyScalar(1 - u)
              .addScaledVector(p2.clone().sub(p1), u),
            q2 = V3()
              .crossVectors(tn, V3(0, 0, 1))
              .normalize()
              .multiplyScalar(w * (1.15 - u * 0.95));
          H.p.push(q.x - q2.x, q.y - q2.y, q.z - q2.z, q.x + q2.x, q.y + q2.y, q.z + q2.z);
          if (j < 6) {
            const a = b0 + j * 2;
            H.i.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
          }
        }
      }
      /* Lidstrich */
      {
        const N = o ? ST : LU,
          m = 30,
          x0 = o ? xa + 0.0006 : xa + 0.006,
          x1 = o ? xb + 0.0002 : xb - 0.0008,
          b0 = N.p.length / 3;
        for (let i = 0; i <= m; i++) {
          const t = i / m,
            xx = x0 + (x1 - x0) * Math.min(1, t * (o && F ? 1.16 : 1)),
            fl = o && F ? clamp((t - 0.862) / 0.138) : 0,
            p = V3(e * (xx + fl * 0.004), fy(xx) + fl * 0.002, fz(xx) - fl * 0.0022),
            no = p.clone().sub(k.c).normalize(),
            up = V3(0, 1, 0).addScaledVector(no, -no.y).normalize(),
            h = o
              ? F
                ? (0.0007 + 0.0013 * ss(0, 0.8, t)) * (1 - fl * 0.93) * Math.min(1, 0.2 + t * 8)
                : 0.00042 * Math.sin(Math.PI * clamp(t * 0.94 + 0.03))
              : (F ? 0.0003 : 0.0002) * Math.sin(Math.PI * clamp(t * 0.96 + 0.02));
          p.addScaledVector(no, o ? 0.0007 + (F ? 0.0017 * t * t : 0) : 0.0005);
          if (o) p.y += F ? 0.0005 : 0.0002;
          for (let j = 0; j < 4; j++) {
            const w = j / 3,
              q = p
                .clone()
                .addScaledVector(up, (o ? w * 2 - 0.6 : w - 0.5) * h)
                .addScaledVector(no, Math.sin(w * Math.PI) * 0.0003 - (o ? w * 0.0003 : 0));
            N.p.push(q.x, q.y, q.z);
          }
          if (i < m)
            for (let j = 0; j < 3; j++) {
              const a = b0 + i * 4 + j;
              N.i.push(a, a + 4, a + 1, a + 1, a + 4, a + 5);
            }
        }
      }
      if (o) ecke[s] = V3(e * (xa + 0.0016), fy(xa + 0.0016), fz(xa + 0.0016));
      else ecke[s].lerp(V3(e * (xa + 0.0016), fy(xa + 0.0016), fz(xa + 0.0016)), 0.5);
    }
  }
  return (WIMP[s_] = { haare: fertig(H), oben: fertig(ST), unten: fertig(LU), C, ecke });
}
/* Brauen aus einzelnen Härchen, genau auf die Haut gelegt */
const BRAU = {},
  BRAUT = {};
const braueT = (s) =>
  BRAUT[s] ||
  (BRAUT[s] = canvasTex(1024, 320, (g, w, h) => {
    const F = s === 'f';
    g.clearRect(0, 0, w, h);
    const mitte = (u) =>
        F ? h * (0.6 - 0.15 * Math.sin(Math.PI * Math.min(1, u / 1.22))) : h * (0.52 - 0.05 * Math.sin(Math.PI * u)),
      dick = (u) =>
        F
          ? h * 0.135 * (0.62 + 0.38 * ss(0, 0.22, u)) * (1 - 0.78 * ss(0.5, 1, u))
          : h * 0.195 * (0.6 + 0.4 * ss(0, 0.18, u)) * (1 - 0.74 * ss(0.6, 1, u));
    g.filter = 'blur(14px)';
    g.globalAlpha = F ? 0.42 : 0.52;
    g.fillStyle = '#fff';
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = 0.03 + (i / 40) * 0.93;
      g.lineTo(u * w, mitte(u) - dick(u) * 0.72);
    }
    for (let i = 40; i >= 0; i--) {
      const u = 0.03 + (i / 40) * 0.93;
      g.lineTo(u * w, mitte(u) + dick(u) * 0.72);
    }
    g.fill();
    g.filter = 'none';
    const n = F ? 430 : 640;
    for (let i = 0; i < n; i++) {
      const u = 0.02 + Math.pow(hash(i, 1), 0.92) * 0.95,
        v = (hash(i, 2) - 0.5) * 2,
        x = u * w,
        y = mitte(u) + v * dick(u),
        l = (F ? 54 : 60) * (0.6 + hash(i, 3) * 0.7) * (1 - 0.3 * u),
        wi = -1.02 + 1.16 * ss(0, 0.42, u) + 0.42 * ss(0.6, 1, u) + v * 0.34 * (u > 0.15 ? 1 : 0.3) + (hash(i, 4) - 0.5) * 0.34,
        x2 = x + Math.cos(wi) * l,
        y2 = y + Math.sin(wi) * l,
        k = 60 + hash(i, 5) * 195;
      g.strokeStyle = `rgb(${k},${k},${k})`;
      g.globalAlpha = 0.55 + hash(i, 6) * 0.45;
      g.lineCap = 'round';
      for (let j = 0; j < 3; j++) {
        const a = j / 3,
          b = (j + 1) / 3,
          bo = (t) => Math.sin(t * Math.PI) * l * 0.1;
        g.lineWidth = (F ? 3.0 : 3.4) * (1.05 - j * 0.32);
        g.beginPath();
        g.moveTo(x + (x2 - x) * a, y + (y2 - y) * a - bo(a));
        g.lineTo(x + (x2 - x) * b, y + (y2 - y) * b - bo(b));
        g.stroke();
      }
    }
    g.globalAlpha = 1;
  }));
function braue(s) {
  if (BRAU[s]) return BRAU[s];
  const F = s === 'f',
    d = teil(F ? 'braue_f' : 'braue_m', s),
    k = teil('koerper', s);
  let x0 = 9,
    x1 = 0,
    Y = 0;
  for (let i = 0; i < d.n; i++) {
    const x = Math.abs(d.pos[i * 3]);
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    Y += d.pos[i * 3 + 1] / d.n;
  }
  const ey = wimpern(s).C[0].c.y,
    D = [];
  for (let i = 0; i < k.idx.length; i += 3) {
    const q = [0, 1, 2].map((j) => {
      const v = k.idx[i + j] * 3;
      return [k.pos[v], k.pos[v + 1], k.pos[v + 2]];
    });
    if (q.every((v) => v[0] > -0.004 && v[0] < x1 + 0.03 && Math.abs(v[1] - Y) < 0.035 && v[2] > 0)) D.push(q);
  }
  const tiefe = (x, y) => {
    let z = null;
    for (const [a, b, c] of D) {
      const n = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
      if (Math.abs(n) < 1e-12) continue;
      const u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / n,
        v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / n,
        w = 1 - u - v;
      if (u < -0.001 || v < -0.001 || w < -0.001) continue;
      const q = u * a[2] + v * b[2] + w * c[2];
      if (z === null || q > z) z = q;
    }
    return z;
  };
  const P = [],
    U = [],
    I = [],
    n = 22,
    m = 7,
    xa = x0 + (F ? 0.0005 : -0.0015),
    xb = x1 - (F ? 0.0005 : 0.0002),
    B = F ? 0.0215 : 0.0225,
    yb = F ? Y + 0.0002 : Math.min(Y, ey + 0.0175);
  for (const e of [1, -1]) {
    const o = P.length / 3;
    let zl = 0;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        const u = i / n,
          v = j / m,
          x = xa + (xb - xa) * u,
          y = yb + (v - 0.5) * B + (F ? 0.0008 * u : 0.001 * Math.sin(u * 2.2));
        let z = tiefe(x, y);
        if (z === null) z = zl;
        zl = z;
        P.push(e * x, y, z + 0.0009);
        U.push(u, v);
        if (i < n && j < m) {
          const a = o + i * (m + 1) + j;
          I.push(
            ...(e > 0 ? [a, a + m + 1, a + 1, a + 1, a + m + 1, a + m + 2] : [a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1]),
          );
        }
      }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  return (BRAU[s] = g);
}
