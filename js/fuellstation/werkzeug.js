/* Füllstation: Masse und Sammelnetze */
const FST = {};
{
  const X0 = 0.3,
    X1 = 3.5,
    Z0_ = 20.4,
    ZR = 23.72,
    Y = Y0 + 0.17,
    FX = 1.72;
  /* Sammelnetze: matt, Metall, Gummi */
  const netz = {},
    v = V3(0, 0, 0),
    nm = new THREE.Matrix3(),
    art = (n, o) => (netz[n] = { p: [], n: [], c: [], i: [], o });
  art('matt', { roughness: 0.7 });
  art('metall', { roughness: 0.32, metalness: 0.85 });
  art('lack', { roughness: 0.38, metalness: 0.25 });
  art('gummi', { roughness: 0.62 });
  const rein = (m, k) => {
    m.updateWorldMatrix(true, true);
    m.traverse((q) => {
      if (!q.isMesh) return;
      const b = netz[k],
        g = q.geometry,
        P = g.attributes.position,
        N = g.attributes.normal,
        o = b.p.length / 3,
        a = q.material.color;
      nm.getNormalMatrix(q.matrixWorld);
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(q.matrixWorld);
        b.p.push(v.x, v.y, v.z);
        v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
        b.n.push(v.x, v.y, v.z);
        b.c.push(a.r, a.g, a.b);
      }
      if (g.index) for (let i = 0; i < g.index.count; i++) b.i.push(o + g.index.getX(i));
      else for (let i = 0; i < P.count; i++) b.i.push(o + i);
    });
  };
  const ku = (k, w, h, d, c, x, y, z) => rein(mesh(box(w, h, d), c, x, y, z), k);
  Object.assign(FST, { X0, X1, Z0_, ZR, Y, FX, netz, rein, ku });
}
