/* Rundhals-Bündchen für T-Shirts und Pullover */
/* flaches Rippbündchen am Rundhals */
function rundhals(s, art, grob) {
  const K = schneide(s, art, grob);
  if (K.rund) return K.rund;
  const R_ = K.kragen,
    n = R_.length,
    V = 6,
    P = [],
    I = [],
    uv = [],
    br = (art === 'pulli' ? 0.021 : 0.017) * K.m.f;
  for (let i = 0; i <= n; i++) {
    const a = R_[i % n],
      b = R_[(i + 2) % n],
      c = R_[(i + n - 2) % n],
      t = V3(b[0] - c[0], b[1] - c[1], b[2] - c[2]).normalize(),
      nn = (() => {
        const q = V3(a[3], a[4], a[5]).normalize(),
          l = Math.hypot(a[0], a[2] - K.m.hz) || 1;
        /* Normale zeigt immer nach aussen oben */ if ((q.x * a[0]) / l + q.y * 0.8 + (q.z * (a[2] - K.m.hz)) / l < 0) q.negate();
        return q;
      })(),
      d = V3().crossVectors(nn, t).normalize();
    {
      const l = Math.hypot(a[0], a[2] - K.m.hz) || 1;
      if ((d.x * a[0]) / l - d.y * 0.9 + (d.z * (a[2] - K.m.hz)) / l < 0) d.negate();
    }
    for (let v = 0; v <= V; v++) {
      const q = v / V,
        e = -0.011 * K.m.f + (br + 0.004) * q,
        h = (0.0022 + 0.0042 * Math.sin(q * Math.PI)) * K.m.f - (v === 0 ? 0.004 : 0);
      P.push(a[0] + d.x * e + nn.x * h, a[1] + d.y * e + nn.y * h, a[2] + d.z * e + nn.z * h);
      uv.push((i / n) * 11, q * 0.2);
    }
  }
  for (let i = 0; i < n; i++)
    for (let v = 0; v < V; v++) {
      const a = i * (V + 1) + v,
        b = a + V + 1;
      I.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  {
    const N = g.attributes.normal;
    let q = 0;
    for (let i = 0; i <= n; i++) {
      const a = R_[i % n],
        l = Math.hypot(a[0], a[2] - K.m.hz) || 1,
        v = i * (V + 1) + 3;
      q += (N.getX(v) * a[0]) / l + N.getY(v) * 0.8 + (N.getZ(v) * (a[2] - K.m.hz)) / l;
    }
    if (q < 0) {
      for (let i = 0; i < I.length; i += 3) {
        const t = I[i];
        I[i] = I[i + 1];
        I[i + 1] = t;
      }
      g.setIndex(I);
      g.computeVertexNormals();
    }
  }
  return (K.rund = g);
}
const beinY = (m, t) => (t < 1 ? m.hip - (m.hip - m.knie) * t : m.knie - (m.knie - m.fuss) * (t - 1));
