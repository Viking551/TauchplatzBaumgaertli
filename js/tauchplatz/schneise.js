/* Schneise der Zerstörung: hier kommen alle hinaus, darum wächst nichts und es liegt nur Geröll */
{
  const n = 420,
    g = brocken(4, 0.3, 2),
    a = new THREE.InstancedMesh(g, felsM(), n),
    M = new THREE.Matrix4(),
    Q = new THREE.Quaternion(),
    E = new THREE.Euler(),
    C = new THREE.Color();
  let k = 0;
  for (let i = 0; k < n && i < 4000; i++) {
    const x = -12 + hash(i, 1) * 20,
      z = -4.5 - hash(i, 2) * 27;
    if (hash(i, 3) > schneise(x, z)) continue;
    const s = 0.07 + hash(i, 4) ** 3 * 0.34;
    M.compose(V3(x, ground(x, z) + s * 0.25, z), Q.setFromEuler(E.set(i, i * 2, i * 3)), V3(s * 1.3, s * 0.8, s));
    a.setMatrixAt(k, M);
    a.setColorAt(k++, C.set(['#efe9dd', '#ddd5c8', '#d8b9a6', '#ffffff', '#c6beb2'][i % 5]));
  }
  a.count = k;
  a.frustumCulled = false;
  a.receiveShadow = true;
  world.add(a);
  /* Felsblöcke links und rechts vom Einstieg */
  for (const [x, z, s, q] of [
    [5.6, -3.6, 1.5, 0.4],
    [3.9, -7.6, 1.15, 1.7],
    [-7.2, -4.4, 1.35, 2.6],
  ])
    felsblock(x, z, s, q, 0.1);
}
