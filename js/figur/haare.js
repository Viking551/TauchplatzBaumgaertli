/* Offenes Haar aus Strähnen */
/* Offenes Haar aus einzelnen Strähnen: Scheitel leicht seitlich, fällt in weichen Wellen über Schultern und Kapuze */
let ST_ = null;
const STRAEHNE = () =>
  ST_ ||
  (ST_ = (() => {
    const t = canvasTex(1024, 1024, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const n = 8,
        b = w / n;
      for (let c = 0; c < n; c++) {
        const dicht = c < 2;
        for (let i = 0; i < (dicht ? 170 : 95); i++) {
          const a = hash(i, c * 7 + 1),
            x = b * (c + 0.5) + (a - 0.5) * b * 0.86,
            q = 1 - Math.abs(a - 0.5) * 1.5,
            e = h * (0.55 + 0.44 * q * (0.55 + 0.45 * hash(i, c * 7 + 2))),
            v = Math.round(118 + hash(i, c * 7 + 3) * 125),
            x1 = x + (b * (c + 0.5) - x) * (0.25 + 0.5 * hash(i, c * 7 + 5)) + (hash(i, c * 7 + 4) - 0.5) * b * 0.12;
          g.lineCap = 'round';
          for (let k = 0; k < 7; k++) {
            const u = k / 7,
              z = (k + 1) / 7,
              X = (o) => x + (x1 - x) * o * o + Math.sin(o * 5 + a * 9) * b * 0.025,
              Y = (o) => -6 + (e + 6) * o;
            g.strokeStyle = `rgb(${v},${v},${v})`;
            g.lineWidth = (dicht ? 6 : 4.4) * (1 - 0.62 * u * u);
            g.beginPath();
            g.moveTo(X(u), Y(u));
            g.lineTo(X(z), Y(z));
            g.stroke();
          }
        }
      }
    });
    t.anisotropy = 8;
    return t;
  })());
const WELL = {};
function wellen(s, art, hz) {
  const key = s + art;
  if (WELL[key]) return WELL[key];
  const m = mass(s),
    f = m.f,
    kf = KOPF[s],
    hy = m.top - kf.h * 0.98,
    b = teil('koerper', s),
    NA = 48,
    NY = 40;
  /* Kopfumriss je Richtung und Höhe, Kleid vorne und hinten als Relief */
  const y0 = m.hals - 0.02,
    yh = (hy + 0.02 - y0) / NY,
    KR = new Float32Array(NA * (NY + 1)),
    ai = (x, z) => Math.floor(((Math.atan2(x, z) / (Math.PI * 2) + 1) % 1) * NA) % NA;
  for (let i = 0; i < b.n; i++) {
    const x = b.pos[i * 3],
      y = b.pos[i * 3 + 1],
      z = b.pos[i * 3 + 2] - hz,
      q = Math.floor((y - y0) / yh);
    if (q < 0 || q > NY || Math.abs(x) > 0.13) continue;
    const k = q * NA + ai(x, z);
    KR[k] = Math.max(KR[k], Math.hypot(x, z));
  }
  const kr = (x, y, z) => {
    const q = Math.round((y - y0) / yh);
    if (q < 0 || q > NY) return 0;
    let r = 0;
    const a = ai(x, z);
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const Q = q + j;
        if (Q >= 0 && Q <= NY) r = Math.max(r, KR[Q * NA + ((a + i + NA) % NA)]);
      }
    return r;
  };
  const D = 0.012,
    NX = 44,
    NH = 48,
    VO = new Float32Array(NX * NH).fill(-9),
    HI = new Float32Array(NX * NH).fill(9),
    yb = m.hals + 0.1 * f;
  const auf = (g) => {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const X = Math.floor(p.getX(i) / D + NX / 2),
        Y = Math.floor((yb - p.getY(i)) / D);
      if (X < 0 || X >= NX || Y < 0 || Y >= NH) continue;
      for (let a = -1; a <= 1; a++)
        for (let c = -1; c <= 1; c++) {
          const x = X + a,
            y = Y + c;
          if (x < 0 || x >= NX || y < 0 || y >= NH) continue;
          const k = y * NX + x;
          VO[k] = Math.max(VO[k], p.getZ(i));
          HI[k] = Math.min(HI[k], p.getZ(i));
        }
    }
  };
  auf(schneide(s, art).g);
  if (art === 'hoodie') auf(kapuze(s));
  auf(geoOf(b));
  const rel = (A, x, y) => {
    const X = Math.floor(x / D + NX / 2),
      Y = Math.floor((yb - y) / D);
    return X < 0 || X >= NX || Y < 0 || Y >= NH ? null : A[Y * NX + X];
  };
  const pos = [],
    nor = [],
    uv = [],
    col = [],
    J = [],
    W = [],
    idx = [],
    sx = 0.014 * f,
    H0 = BI.head,
    S0 = BI.spine01;
  let id = 0;
  const rnd = () => hash(id++ * 0.731, s.charCodeAt(0));
  const karte = (e, u, az, lage, ph, lang, br, sp) => {
    /* e Seite, u Lage am Scheitel (0 Stirn, 1 Wirbel), az Richtung am Ohr */
    const wv = 0.98 - u * 1.75,
      A = V3((sx * (1 - u * 0.6)) / kf.x + e * 0.03, Math.cos(wv), Math.sin(wv)).normalize(),
      B_ = V3(e * Math.sin(az), -0.1, Math.cos(az)).normalize(),
      wi = Math.acos(clamp(A.dot(B_), -1, 1)),
      hub = 1.0 + [0.035, 0.075, 0.125][lage] + (rnd() - 0.5) * 0.03,
      P = [],
      N1 = 8,
      N2 = 13,
      vorn = az < 1.98,
      bue = 0.035 * Math.sin(Math.PI * 0.6);
    for (let i = 0; i <= N1; i++) {
      const t = i / N1,
        a = Math.sin((1 - t) * wi) / Math.sin(wi),
        c = Math.sin(t * wi) / Math.sin(wi),
        q = A.clone().multiplyScalar(a).addScaledVector(B_, c),
        h = hub + bue * Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.55) * (lage ? 1 : 0.3);
      P.push(V3(q.x * kf.x * h, hy + q.y * kf.h * (1 + (h - 1) * 1.0), hz + q.z * kf.z * h));
    }
    const E = P[N1].clone(),
      ye = m.brust + (vorn ? 0.035 : 0.02) * f - lang * f + (lage === 0 ? 0.05 : 0),
      xt = vorn ? e * (0.066 + 0.075 * clamp((az - 1.18) / 0.8) + sp * 0.014) * f : E.x * (1.12 + 0.25 * rnd()) + sp * 0.012 * f,
      zn = vorn ? hz + 0.045 - 0.05 * clamp((az - 1.4) / 0.58) : Math.min(E.z, hz - 0.012 - 0.05 * clamp((az - 1.98) / 0.4));
    for (let i = 1; i <= N2; i++) {
      const t = i / N2,
        y = E.y + (ye - E.y) * t,
        k = ss(0.12, 0.75, t);
      let x = E.x + (xt - E.x) * k,
        z = E.z + ((vorn && az < 1.4 ? Math.max(E.z, zn) : zn) - E.z) * k;
      const am = (0.003 + 0.0165 * ss(0, 0.5, t)) * f,
        w = ph + t * (9.4 + sp * 0.5);
      x += Math.sin(w) * am * (vorn ? 0.8 : 1);
      z += Math.cos(w * 1.0 + 0.6) * am * 0.55;
      const r = kr(x, y, z - hz),
        l = Math.hypot(x, z - hz) || 1e-4,
        ab = 0.005 + lage * 0.0045;
      if (r && l < r + ab) {
        const q = (r + ab) / l;
        x *= q;
        z = hz + (z - hz) * q;
      }
      if (vorn) {
        const q = rel(VO, x, y);
        if (q != null && q > -5) z = Math.max(z, q + 0.004 + lage * 0.004);
      } else {
        const q = rel(HI, x, y);
        if (q != null && q < 5) z = Math.min(z, q - 0.004 - lage * 0.004);
      }
      P.push(V3(x, y, z));
    }
    for (let q = 0; q < 3; q++) {
      const c = P.map((p) => p.clone());
      for (let i = N1 - 1; i < P.length - 1; i++)
        P[i]
          .copy(c[i])
          .multiplyScalar(0.5)
          .addScaledVector(c[i - 1], 0.25)
          .addScaledVector(c[i + 1], 0.25);
    }
    const o = pos.length / 3,
      n = P.length - 1,
      sp_ = lage === 0 ? Math.floor(rnd() * 2) : 2 + Math.floor(rnd() * 6),
      ton = [0.5, 0.82, 1][lage] * (0.8 + rnd() * 0.4),
      kipp = (rnd() - 0.5) * 0.7,
      T = V3(),
      N = V3(),
      S = V3();
    for (let i = 0; i <= n; i++) {
      const p = P[i],
        t = i / n;
      T.subVectors(P[Math.min(n, i + 1)], P[Math.max(0, i - 1)]).normalize();
      N.set(p.x / kf.x, p.y > hy ? (p.y - hy) / kf.h : 0, (p.z - hz) / kf.z).normalize();
      {
        const q = 1 - ss(m.hals - 0.02 * f, m.hals + 0.15 * f, p.y);
        N.lerp(V3(p.x * 5, 0.12, vorn ? 0.75 : -0.75).normalize(), q * 0.85).normalize();
      }
      S.crossVectors(T, N).normalize();
      N.crossVectors(S, T).normalize();
      const w = br * f * (i === 0 ? 0.75 : 1) * (1 - 0.35 * ss(0.7, 1, t));
      const no = N.clone().addScaledVector(S, kipp).normalize(),
        g = ton * (0.62 + 0.38 * ss(0, 0.22, t)) * (1 + 0.22 * ss(0.55, 1, t)),
        hw = 1 - ss(m.hals + 0.115 * f, m.hals + 0.01 * f, p.y);
      for (const c of [-1, 1]) {
        pos.push(p.x + S.x * c * w, p.y + S.y * c * w, p.z + S.z * c * w);
        nor.push(no.x, no.y, no.z);
        uv.push((sp_ + 0.5 + c * 0.47) / 8, 1 - t * 0.985);
        col.push(g * 1.02, g, g * 0.97);
        J.push(H0, S0, 0, 0);
        W.push(hw, 1 - hw, 0, 0);
      }
    }
    for (let i = 0; i < n; i++) {
      const a = o + i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  };
  for (const e of [-1, 1]) {
    for (let i = 0; i < 30; i++) {
      const u = i / 29;
      karte(e, u, 1.18 + (Math.PI - 1.14) * u, 0, u * 5, 0.0, 0.019, 0);
    }
    for (const [lage, n, k] of [
      [1, 15, 4],
      [2, 13, 4],
    ])
      for (let i = 0; i < n; i++) {
        const u = (i + rnd() * 0.6) / n,
          ph = rnd() * 6.3,
          la = (rnd() - 0.3) * 0.07;
        for (let j = 0; j < k; j++) {
          const uu = clamp(u + (rnd() - 0.5) * 0.09);
          karte(
            e,
            uu,
            1.2 + (Math.PI - 1.12) * uu + (rnd() - 0.5) * 0.06,
            lage,
            ph + (rnd() - 0.5) * 0.7,
            la + (rnd() - 0.5) * 0.04,
            0.0095 + rnd() * 0.006,
            rnd() * 2 - 1,
          );
        }
      }
  }
  /* Vorderseite nach aussen */
  {
    const a = V3(),
      c = V3(),
      d = V3();
    for (let i = 0; i < idx.length; i += 3) {
      const [p, q, r_] = [idx[i], idx[i + 1], idx[i + 2]];
      a.fromArray(pos, p * 3);
      c.fromArray(pos, q * 3).sub(a);
      d.fromArray(pos, r_ * 3).sub(a);
      c.cross(d);
      if (c.x * nor[p * 3] + c.y * nor[p * 3 + 1] + c.z * nor[p * 3 + 2] < 0) {
        idx[i + 1] = r_;
        idx[i + 2] = q;
      }
    }
  }
  const n = pos.length / 3;
  return (WELL[key] = {
    n,
    pos: new Float32Array(pos),
    nor: new Float32Array(nor),
    uv: new Float32Array(uv),
    idx: new Uint16Array(idx),
    j: new Uint8Array(J),
    w: new Float32Array(W),
    g: Uint16Array.from({ length: n }, (_, i) => i),
    c: new Float32Array(col),
    s,
  });
}
