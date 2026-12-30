/* Büsche */
{
  const { M, Q, E, C, inst, blatt } = PFLANZEN;
  const bs = [];
  for (let i = 0; i < 90; i++) {
    const x = -24 + i * 0.75,
      z = 4.2 + ((i * 5.3) % 4.6);
    if (x > -11 && x < 1.6) continue;
    bs.push([x, z, 0.42 + (i % 4) * 0.12]);
  }
  for (let i = 0; i < 34; i++) {
    const x = i < 18 ? -19 + i * 1.1 : 18.5 + (i - 18) * 1.6;
    /* Laden, Füllstation und freie Sicht auf die Partnerwand */
    if (x > -6.6 && x < 4) continue;
    bs.push([x, 21.6 + (i % 3) * 0.4, 0.75 + (i % 3) * 0.2]);
  }
  for (let i = 0; i < 80; i++) {
    const x = 46 + i * 1.6,
      s = i % 2 ? 1 : -1,
      z = strasseZ(x) + s * (3.9 + hash(i, 41) * 1.6);
    if ((x < 53 && s > 0) || (s < 0 && x > 54 && x < 106)) continue;
    bs.push([x, z, 0.5 + hash(i, 42) * 0.5]);
  }
  const b = inst(krone(38, 1.0, 4), blatt(0.03), bs.length, true);
  bs.forEach(([x, z, s], i) => {
    soft.push([x, ground(x, z) + s * 0.4, z, s * 1.25]);
    M.compose(V3(x, ground(x, z) + s * 0.45, z), Q.setFromEuler(E.set(0, i, 0)), V3(s * 1.25, s * 0.95, s * 1.15));
    b.setMatrixAt(i, M);
    b.setColorAt(i, C.setHSL(0.21 + hash(i, 3) * 0.05, 0.35, 0.6 + hash(i, 1) * 0.3));
  });
}
