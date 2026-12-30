/* Kapuze der Hoodies */
/* Kapuze: liegt offen im Nacken, fällt als weicher Beutel über den Rücken und läuft vorne am Hals zusammen */
const KAP = {};
function kapuze(s) {
  if (KAP[s]) return KAP[s];
  const m = mass(s),
    f = m.f,
    K = schneide(s, 'hoodie'),
    gp = K.g.attributes.position,
    gn = K.g.attributes.normal,
    U = 64,
    V = 26,
    P = [],
    I = [],
    uv = [],
    nah = [];
  for (let i = 0; i < gp.count; i++)
    if (gp.getY(i) > m.hals - 0.34 * f && Math.abs(gp.getX(i)) < 0.2 * f)
      nah.push([gp.getX(i), gp.getY(i), gp.getZ(i), gn.getX(i), gn.getY(i), gn.getZ(i)]);
  for (let u = 0; u <= U; u++) {
    const a = ((u / U) * 2 - 1) * 3.16,
      sa = Math.sin(a),
      ca = Math.cos(a),
      w = (1 + ca) / 2,
      h = Math.pow(w, 1.5),
      L = (0.03 + 0.195 * Math.pow(w, 2.2)) * f;
    for (let v = 0; v <= V; v++) {
      const t = v / V;
      let r, y;
      const lip = (-0.004 + 0.034 * h) * f,
        r0 = (0.06 + 0.004 * h) * f,
        rl = (0.07 + 0.016 * h) * f;
      if (t < 0.3) {
        const q = t / 0.3;
        r = r0 + (rl - r0) * q * q;
        y = -0.045 * f + (lip + 0.045 * f) * Math.sin((q * Math.PI) / 2);
      } else {
        const q = (t - 0.3) / 0.7,
          o = Math.min(1, q / 0.22);
        r = rl + (0.01 + 0.02 * h) * f * Math.sin((o * Math.PI) / 2) + L * q * (0.16 + 0.5 * (1 - w));
        y = lip - (0.006 + 0.006 * h) * f * (1 - Math.cos((o * Math.PI) / 2)) - L * q;
      }
      const z = -ca * r * 1.02,
        yb = m.hals + 0.022 * f - z * 0.42;
      const p = [sa * r, yb + y, m.hz - 0.002 + z];
      if (t > 0.3) {
        const q = (t - 0.3) / 0.7,
          bau =
            (0.007 +
              0.04 * h * Math.sin(Math.min(1, q * 1.06) * Math.PI) * (1 + 0.12 * Math.sin(a * 5 + q * 4)) +
              0.004 * Math.sin(a * 9) * h * q) *
            f *
            (q > 0.96 ? 0.35 : 1);
        let b = null,
          bd = 9;
        for (const n of nah) {
          const d = (n[0] - p[0]) ** 2 + (n[1] - p[1]) ** 2 + (n[2] - p[2]) ** 2;
          if (d < bd) {
            bd = d;
            b = n;
          }
        }
        if (b && q > 0.12) {
          const e = (p[0] - b[0]) * b[3] + (p[1] - b[1]) * b[4] + (p[2] - b[2]) * b[5],
            k = ss(0.1, 0.4, q) * (bau - e);
          if (k > 0 || q > 0.6) for (let c = 0; c < 3; c++) p[c] += b[3 + c] * k;
        }
      }
      P.push(p);
      uv.push((u / U) * 1.4, t * 0.8);
    }
  }
  /* glätten, damit der Stoff weich fällt */
  const W = V + 1;
  for (let q = 0; q < 5; q++) {
    const c = P.map((p) => p.slice());
    for (let u = 1; u < U; u++)
      for (let v = 2; v < V; v++) {
        const i = u * W + v;
        for (let k = 0; k < 3; k++) P[i][k] = c[i][k] * 0.5 + (c[i - 1][k] + c[i + 1][k] + c[i - W][k] + c[i + W][k]) * 0.125;
      }
  }
  for (let u = 0; u < U; u++)
    for (let v = 0; v < V; v++) {
      const a = u * W + v,
        b = a + W;
      I.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  return (KAP[s] = g);
}
const OEZ = (s, x, y) => {
  let z = -9;
  for (const g of [kapuze(s), schneide(s, 'hoodie').g]) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++)
      if (Math.abs(p.getX(i) - x) < 0.014 && Math.abs(p.getY(i) - y) < 0.014) z = Math.max(z, p.getZ(i));
  }
  return z < 0 ? 0.06 : z;
};
