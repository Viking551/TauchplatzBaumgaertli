/* Seegras */
/* Unter Wasser */
{
  const n = 420,
    g = new THREE.PlaneGeometry(0.13, 1, 1, 6);
  {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + 0.5;
      p.setX(i, p.getX(i) * (1 - y * y * 0.9) + Math.sin(y * 4) * 0.05);
      p.setZ(i, Math.sin(y * 5) * 0.07);
    }
    g.computeVertexNormals();
  }
  g.translate(0, 0.5, 0);
  const a = new THREE.InstancedMesh(g, wind(std('#ffffff', { side: THREE.DoubleSide }), 0.09), n),
    M = new THREE.Matrix4(),
    C = new THREE.Color(),
    Q = new THREE.Quaternion(),
    E = new THREE.Euler();
  for (let i = 0; i < n; i++) {
    const c = i % 17,
      x = -46 + c * 5.6 + (hash(i, 3) - 0.5) * 3,
      z = zAt(x, 0.9 + ((i * 3.3) % 5.4) * 0.42);
    const h = 1 + (i % 6) * 0.32;
    if ((x > -9 && x < 8) || (x > 54 && x < 80)) {
      M.makeScale(0, 0, 0);
    } else
      M.compose(V3(x, ground(x, z) - 0.05, z), Q.setFromEuler(E.set(Math.sin(i) * 0.22, 0, Math.cos(i * 3) * 0.22)), V3(1, h, 1));
    a.setMatrixAt(i, M);
    a.setColorAt(i, C.set(['#5d8f3c', '#7fa844', '#3f7a45'][i % 3]));
  }
  a.frustumCulled = false;
  world.add(a);
  const r = new THREE.InstancedMesh(brocken(5, 0.36, 3), felsM(), 90);
  for (let i = 0; i < 90; i++) {
    const x = -55 + hash(i, 11) * 110,
      z = -8 - hash(i, 12) * 88,
      s = 0.4 + ((i * 7) % 10) / 7;
    if (schneise(x, z) > 0.1 || (x > 38 && z < -16)) {
      M.makeScale(0, 0, 0);
      r.setMatrixAt(i, M);
      continue;
    }
    M.compose(V3(x, ground(x, z) + s * 0.15, z), Q.setFromEuler(E.set(i, i * 2, i * 3)), V3(s * 1.3, s * 0.8, s));
    r.setMatrixAt(i, M);
  }
  r.frustumCulled = false;
  world.add(r);
}
