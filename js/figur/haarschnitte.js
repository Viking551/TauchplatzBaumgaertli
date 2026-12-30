/* Geschnittene Frisuren aus einzelnen Strähnen, alle fallen vom Wirbel aus. Längen je Richtung in Metern unter der Stirnlinie:
   vorne (Pony), schlaefe, ohr, nacken. scheitel = wie stark der Pony zur Seite fällt, volumen = Fülle, wild = Unordnung */
const SCHNITTE = {
  fransen: { vorne: -0.016, schlaefe: 0.012, ohr: 0.032, nacken: 0.07, scheitel: 0.85, volumen: 0.036, wild: 1, innen: 0.014 },
  bob: { vorne: -0.016, schlaefe: 0.05, ohr: 0.118, nacken: 0.108, scheitel: 0.28, volumen: 0.036, wild: 0.25, innen: 0.016 },
};
const SCHN = {};
function haarschnitt(s, art) {
  const key = s + art;
  if (SCHN[key]) return SCHN[key];
  const S_ = SCHNITTE[art],
    m = mass(s),
    f = m.f,
    kf = KOPF[s],
    hy = m.top - kf.h * 0.98,
    b = teil('koerper', s),
    NA = 40,
    NY = 26,
    y0 = hy - 0.2,
    yh = 0.22 / NY,
    KR = new Float32Array(NA * (NY + 1));
  /* Kopfmitte und Umriss je Richtung und Höhe */
  let v = -9,
    r_ = 9;
  for (let i = 0; i < b.n; i++)
    if (Math.abs(b.pos[i * 3 + 1] - hy - 0.02) < 0.02 && Math.abs(b.pos[i * 3]) < 0.03) {
      v = Math.max(v, b.pos[i * 3 + 2]);
      r_ = Math.min(r_, b.pos[i * 3 + 2]);
    }
  const hz = (v + r_) / 2,
    ai = (x, z) => Math.floor(((Math.atan2(x, z) / (Math.PI * 2) + 1) % 1) * NA) % NA;
  for (let i = 0; i < b.n; i++) {
    const x = b.pos[i * 3],
      z = b.pos[i * 3 + 2] - hz,
      q = Math.floor((b.pos[i * 3 + 1] - y0) / yh);
    if (q < 0 || q > NY || Math.hypot(x, z) > 0.125) continue;
    const k = q * NA + ai(x, z);
    KR[k] = Math.max(KR[k], Math.hypot(x, z));
  }
  const kr = (x, y, z) => {
    const q = Math.round((y - y0) / yh);
    if (q < 0 || q > NY) return 0;
    let r = 0;
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) if (q + j >= 0 && q + j <= NY) r = Math.max(r, KR[(q + j) * NA + ((ai(x, z) + i + NA) % NA)]);
    return r;
  };
  /* Länge je Richtung: 0 vorne, PI hinten */
  const lang = (w) => {
    const a = Math.abs(w),
      L = [
        [0, S_.vorne],
        [0.62, S_.vorne + 0.003],
        [1.0, S_.schlaefe],
        [1.5, S_.ohr],
        [2.2, S_.nacken * 0.96],
        [3.2, S_.nacken],
      ];
    let i = 0;
    while (i < L.length - 2 && L[i + 1][0] < a) i++;
    const t = ss(L[i][0], L[i + 1][0], a);
    return (L[i][1] + (L[i + 1][1] - L[i][1]) * t) * f;
  };
  const pos = [],
    nor = [],
    uv = [],
    col = [],
    J = [],
    W = [],
    idx = [];
  let id = 0;
  const rnd = () => hash(id++ * 0.617 + 3, s.charCodeAt(0) + art.length),
    WI = V3(0.012 / kf.x, Math.cos(0.32), -Math.sin(0.32)).normalize(),
    TX = V3(),
    N = V3(),
    Q = V3();
  /* w = Richtung, ab = Start auf dem Weg vom Wirbel (0) nach unten, lage 0 bis 2, br = halbe Breite */
  const strahn = (w, ab, lage, br, kurz) => {
    const vorn = 1 - ss(0.55, 1.15, Math.abs(w)),
      M = 13,
      /* Pony auf einer Seite länger, das wirkt natürlicher als gerade geschnitten */
      L = lang(w) - kurz + vorn * 0.016 * f * Math.sin(w * 1.6) * (lage ? 1 : 0.5) * (S_.wild > 0.5 ? 1 : 0.4),
      hub = 1.022 + lage * 0.02 + rnd() * 0.02 * S_.wild,
      ph = rnd() * 6.3,
      am = (0.0022 + 0.004 * rnd()) * S_.wild,
      dw = (rnd() - 0.5) * 0.22 * S_.wild,
      ende = L < 0 ? Math.acos(clamp((-L / kf.h) * 1.0, 0, 1)) / (Math.PI / 2) : 1,
      bogen = kf.h * 1.45 * ende,
      weg = bogen + Math.max(0, L),
      P = [];
    for (let i = 0; i <= M; i++) {
      const t = ab + (1 - ab) * (i / M),
        d = t * weg,
        dreh = w + vorn * S_.scheitel * [0.2, 0.8, 1][lage] * ss(0.15, 1, t) + dw * t + Math.sin(ph + t * 7) * am * 5,
        o = Math.min(1, d / (kf.h * 1.45)),
        B_ = V3(Math.sin(dreh), 0, Math.cos(dreh)),
        wi = Math.acos(clamp(WI.dot(B_), -1, 1)),
        q = WI.clone()
          .multiplyScalar(Math.sin((1 - o) * wi) / Math.sin(wi))
          .addScaledVector(B_, Math.sin(o * wi) / Math.sin(wi)),
        /* Ansatz taucht unter die obere Lage, damit keine Kanten zu sehen sind */
        an_ = ab > 0.05 ? 0.045 * (1 - ss(0, 0.3, i / M)) : 0,
        h =
          hub -
          an_ +
          S_.volumen * Math.sin(Math.min(1, o * 1.15) * Math.PI * 0.62) * (0.55 + 0.45 * lage) +
          vorn * 0.03 * ss(0.7, 1, t),
        u = Math.max(0, d - kf.h * 1.45),
        p = V3(q.x * kf.x * h, hy + q.y * kf.h * (1 + (h - 1) * 0.95) - u, q.z * kf.z * h);
      if (u > 0) {
        /* unterhalb der Kopfmitte: am Kopf entlang, Spitzen leicht nach innen oder aussen */
        const l0 = Math.hypot(p.x, p.z),
          /* über dem Ohr gleichmässig etwas weiter, sonst drückt es eine Beule */
          l = l0 + 0.004 * f * Math.exp(-(((Math.abs(w) - 1.7) / 0.9) ** 2)) * ss(0, 0.07, u),
          k = Math.min(kr(p.x, p.y, p.z), l),
          frei = k ? Math.min(k + 0.004 + lage * 0.005, l + 0.001) : l,
          z = ss(0, 0.05, u),
          n = Math.max(
            frei,
            l * (1 - 0.16 * z * (Math.abs(w) > 1.9 ? 1 : 0.35)) - S_.innen * ss(0.5, 1, t) + (rnd() - 0.4) * 0.006 * S_.wild * t,
          );
        p.x *= n / l0;
        p.z *= n / l0;
      }
      p.y += Math.cos(ph + t * 6) * am * 0.6;
      p.z += hz;
      P.push(p);
    }
    const o = pos.length / 3,
      sp = lage === 0 ? Math.floor(rnd() * 2) : 2 + Math.floor(rnd() * 6),
      ton = [0.56, 0.84, 1.02][lage] * (0.84 + rnd() * 0.32),
      kipp = (rnd() - 0.5) * 0.6;
    for (let i = 0; i <= M; i++) {
      const p = P[i],
        t = i / M;
      TX.subVectors(P[Math.min(M, i + 1)], P[Math.max(0, i - 1)]).normalize();
      N.set(p.x / kf.x, Math.max(0, p.y - hy) / kf.h, (p.z - hz) / kf.z).normalize();
      Q.crossVectors(TX, N).normalize();
      N.crossVectors(Q, TX).normalize();
      const no = N.clone().addScaledVector(Q, kipp).normalize(),
        wi = br * f * (0.25 + 0.75 * ss(0, 0.28, t)) * (1 - (lage ? 0.72 : 0.4) * ss(0.55, 1, t)),
        g = ton * (0.72 + 0.28 * ss(0, 0.3, t)) * (1 + 0.16 * ss(0.5, 1, t));
      for (const c of [-1, 1]) {
        pos.push(p.x + Q.x * c * wi, p.y + Q.y * c * wi, p.z + Q.z * c * wi);
        nor.push(no.x, no.y, no.z);
        uv.push((sp + 0.5 + c * 0.47) / 8, 1 - t * 0.985);
        col.push(g * 1.02, g, g * 0.97);
        J.push(BI.head, 0, 0, 0);
        W.push(1, 0, 0, 0);
      }
    }
    for (let i = 0; i < M; i++) {
      const a = o + i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  };
  /* Grundlage deckt die Kopfhaut, darüber zwei lockere Lagen mit verschiedenen Längen */
  for (const [lage, ab, n, br, kz] of [
    [0, 0, 44, 0.017, 0.006],
    [0, 0.3, 58, 0.015, 0.0],
    [0, 0.5, 52, 0.014, 0.012],
    [1, 0, 54, 0.011, 0.022],
    [1, 0.24, 78, 0.01, 0.008],
    [2, 0.02, 60, 0.0095, 0.034],
    [2, 0.2, 70, 0.009, 0.014],
  ])
    for (let i = 0; i < n; i++) {
      const w = ((i + rnd() * 0.8) / n) * Math.PI * 2 - Math.PI;
      strahn(
        w,
        Math.max(0, ab + (rnd() - 0.5) * 0.1),
        lage,
        br * (0.85 + rnd() * 0.35),
        (kz + (rnd() - 0.35) * 0.016 * S_.wild) * f,
      );
    }
  const n = pos.length / 3;
  return (SCHN[key] = {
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
