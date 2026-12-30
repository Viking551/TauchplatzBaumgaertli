/* Geröllfeld am Hang vor der Steilwand, 11 bis 32 m: kantige Blöcke übereinander, dazwischen Dose mit Lichtleiter, Hase, Zwerg und Anker */
const GEROELL = {};
{
  const b = (x, d, s, q, f, tief = 0.25) => {
    const z = zAt(x, d);
    return [z, felsblock(x, z, s, q, tief, f)];
  };
  const [z, y] = b(50.2, 24.6, 2.1, 2.7, [1.2, 0.72, 1]);
  GEROELL.dose = [50.35, y, z - 0.35];
  GEROELL.block = world.children[world.children.length - 1];
  GEROELL.block.updateMatrixWorld(true);
  GEROELL.kugel = KUGELN[KUGELN.length - 1];
  for (const [x, d, s, q, f] of [
    [43.2, 21.6, 2, 3.9, [1.05, 0.8, 0.9]],
    [51.4, 20.8, 1.7, 1.2, [1.2, 0.8, 0.9]],
    [44, 17.2, 1.1, 0.5, [0.8, 1, 0.9]],
    [48.6, 16.8, 1.2, 2.1, [0.9, 1, 0.8]],
    [43, 26.4, 2.2, 5.1, [1.2, 0.75, 1]],
    [48.2, 28.6, 1.8, 0.7, [1, 0.9, 1.1]],
  ])
    b(x, d, s, q, f);
  const fz = zAt(57.6, 22.4); // Platz für Hase und Zwerg
  /* der grosse Haufen vor der Wand: Platten liegen schräg aufeinander */
  for (let i = 0; i < 34; i++) {
    const x = 56 + hash(i, 41) * 23,
      d = 11 + hash(i, 42) * 20,
      zz = zAt(x, d);
    if (anDerKante(x, zz)[0] < 6 || Math.hypot(x - 53.5, zz - zAt(53.5, 26.2)) < 4 || Math.hypot(x - 57.6, zz - fz) < 4.2)
      continue;
    const s = 0.9 + hash(i, 43) ** 2 * 1.7;
    felsblock(x, zz, s, hash(i, 44) * 6, 0.05 + hash(i, 45) * 0.25, [1.15 + hash(i, 46) * 0.4, 0.5 + hash(i, 47) * 0.4, 0.9]);
  }
  /* kleinere Steine rundherum */
  const n = 420,
    r = new THREE.InstancedMesh(kantig(8, 4), felsM(), n),
    M = new THREE.Matrix4(),
    Q = new THREE.Quaternion(),
    E = new THREE.Euler(),
    az = zAt(46.5, 24.6);
  for (let i = 0; i < n; i++) {
    const x = 40.5 + hash(i, 1) * 39,
      z = zAt(x, 12 + hash(i, 2) * 20),
      s = 0.16 + hash(i, 3) ** 2 * 0.85;
    /* Platz lassen für Hase, Zwerg und Anker */
    if (Math.hypot(x - 57.6, z - fz) < 2.6 || Math.hypot(x - 46.5, z - az) < 1.5) {
      M.makeScale(0, 0, 0);
      r.setMatrixAt(i, M);
      continue;
    }
    M.compose(V3(x, ground(x, z) + s * 0.3, z), Q.setFromEuler(E.set(i, i * 2, i * 3)), V3(s * 1.3, s * 0.75, s));
    r.setMatrixAt(i, M);
  }
  r.frustumCulled = false;
  r.receiveShadow = true;
  world.add(r);
  spot('geroell', 'Das Geröllfeld. Schau zwischen die Blöcke.', 61, ground(61, zAt(61, 18)) + 1.5, zAt(61, 18), 6);
}
