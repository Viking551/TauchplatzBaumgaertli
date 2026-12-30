/* Kleider hängend am Bügel */
const HAENG = {};
function haengend(s, art) {
  const k = s + art;
  if (HAENG[k]) return HAENG[k];
  const K = schneide(s, art, true),
    g = K.g.clone(),
    m = K.m,
    f = (() => {
      const a = m.A[0];
      return Math.atan2(a[2].x - a[0].x, a[0].y - a[2].y) - 0.1;
    })();
  if (K.S.bein == null) {
    const p = g.attributes.position,
      J = g.attributes.skinIndex,
      W = g.attributes.skinWeight,
      v = V3(),
      q = V3();
    for (let i = 0; i < p.count; i++) {
      let w = 0;
      for (let c = 0; c < 4; c++) if (ARM.includes(J.array[i * 4 + c])) w += W.array[i * 4 + c];
      v.fromBufferAttribute(p, i);
      if (w > 0) {
        const e = v.x > 0 ? 1 : -1,
          a = m.A[e > 0 ? 0 : 1][0];
        q.copy(v).sub(a);
        const c = Math.cos(-e * f),
          n = Math.sin(-e * f),
          x = q.x * c - q.y * n,
          y = q.x * n + q.y * c;
        v.x += (a.x + x - v.x) * w;
        v.y += (a.y + y - v.y) * w;
      }
      v.z *= K.S.arm != null ? 0.62 : 0.6;
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
  } else {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * 0.6);
    g.computeVertexNormals();
  }
  {
    const u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) {
      const x = u.getX(i);
      u.setX(i, x < 0.5 ? x * 2 : (x - 0.5) * 2);
    }
  }
  g.deleteAttribute('skinIndex');
  g.deleteAttribute('skinWeight');
  return (HAENG[k] = { g, m, Y0: K.Y0, Y1: K.Y1 });
}
