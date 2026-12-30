/* Studio: Bauhelfer */
const STUDIO = {};
{
  const bag = { p: [], n: [], c: [], i: [] },
    pap = { p: [], n: [], u: [], i: [] },
    v = V3(0, 0, 0),
    nm = new THREE.Matrix3();
  const rein = (m, c) => {
    m.updateMatrixWorld(true);
    const q = m.geometry,
      P = q.attributes.position,
      N = q.attributes.normal,
      o = bag.p.length / 3,
      a = c || m.material.color;
    nm.getNormalMatrix(m.matrixWorld);
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld);
      bag.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
      bag.n.push(v.x, v.y, v.z);
      bag.c.push(a.r, a.g, a.b);
    }
    if (q.index) for (let i = 0; i < q.index.count; i++) bag.i.push(o + q.index.getX(i));
    else for (let i = 0; i < P.count; i++) bag.i.push(o + i);
  };
  const alle = (g) => {
      g.updateMatrixWorld(true);
      g.traverse((m) => m.isMesh && rein(m));
    },
    b_ = (w, h, d, c, x, y, z) => rein(mesh(box(w, h, d), c, x, y, z)),
    A = (m, x, y, z) => {
      m.position.set(x, y, z);
      stu.add(m);
      return m;
    },
    pl = (w, h, mat, x, y, z, ry = 0, rx = 0) => {
      const m = A(new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat), x, y, z);
      m.rotation.set(rx, ry, 0);
      m.receiveShadow = true;
      return m;
    };
  /* ein Blatt aufs Sammelnetz legen */
  const blatt = (k, M, b = 0.21, geo) => {
    const g = geo || new THREE.PlaneGeometry(b, b * 1.35, 1, 1),
      P = g.attributes.position,
      U = g.attributes.uv,
      N = g.attributes.normal,
      o = pap.p.length / 3,
      cx = k % 4,
      cy = (k / 4) | 0;
    nm.getNormalMatrix(M);
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(M);
      pap.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
      pap.n.push(v.x, v.y, v.z);
      pap.u.push((cx + 0.01 + U.getX(i) * 0.98) / 4, 1 - (cy + 0.99 - U.getY(i) * 0.98) / 5);
    }
    for (let i = 0; i < g.index.count; i++) pap.i.push(o + g.index.getX(i));
  };
  const M_ = (x, y, z, ry = 0, rx = 0, rz = 0) =>
    new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z);
  Object.assign(STUDIO, { bag, pap, rein, alle, b_, A, pl, blatt, M_ });
}
