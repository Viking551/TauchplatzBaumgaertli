/* Gras */
{
  const { M, Q, E, C, inst } = PFLANZEN;
  const gg = (() => {
      const g = karten([
        [0, 0.5, 0, 1, 0, 0, 0],
        [0, 0.5, 0, 1, 0, 1.57, 0],
      ]);
      const n = g.attributes.normal;
      for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
      return g;
    })(),
    gn = [];
  for (let i = 0; i < 5200 && gn.length < 1700; i++) {
    const x = -26 + hash(i, 21) * (i % 2 ? 72 : 125),
      z = 1.6 + hash(i, 22) * 20.4,
      e = z + shore(x, z);
    if (
      e < 2.4 ||
      (z > 9.7 && z < 20.3) ||
      (x > -11 && x < 1.4 && z < 9.6) ||
      fbm(x * 0.35 + 40, z * 0.35 + 40, 3) < 0.47 ||
      (x > -0.4 && x < 15 && z > 19.9)
    )
      continue;
    gn.push([x, z]);
  }
  const gr = inst(
    gg,
    wind(std('#ffffff', { map: GB, alphaTest: 0.38, side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.4 }), 0.05),
    gn.length,
  );
  gn.forEach(([x, z], i) => {
    const s = 0.3 + hash(i, 5) * 0.42;
    M.compose(V3(x, ground(x, z) - 0.04, z), Q.setFromEuler(E.set(0, i, 0)), V3(s * 1.2, s, s * 1.2));
    gr.setMatrixAt(i, M);
    gr.setColorAt(i, C.setHSL(0.2, 0.25, 0.65 + hash(i, 6) * 0.3));
  });
}
