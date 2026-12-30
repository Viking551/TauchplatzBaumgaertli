/* Studio: Zeichentisch, Stoffrollen, Pflanze, Papierkorb */
{
  const { rein, b_, A, blatt, M_ } = STUDIO;
  /* Zeichentisch rechts mit Lichtplatte und Stoffrollen im Regal */
  b_(0.62, 0.04, 1.7, '#8a6a45', SX - 0.36, 0.86, -2.35);
  for (const z of [-3.12, -1.58]) for (const x of [-0.6, -0.1]) b_(0.04, 0.86, 0.04, '#1b1d1f', SX + x, 0.43, z);
  for (let i = 0; i < 7; i++)
    blatt(
      [3, 7, 11, 13, 5, 9, 10][i],
      M_(
        SX - 0.36 + (hash(i, 1) - 0.5) * 0.2,
        0.884 + i * 0.0012,
        -3.0 + i * 0.22,
        (Math.PI / 2) * -1 + (hash(i, 2) - 0.5) * 0.7,
        -Math.PI / 2,
      ),
      0.24,
    );
  ['#22304e', '#1f7a80', '#d8405a', '#ece8df', '#1c1c20', '#7cc6b0', '#f2c230'].forEach((c, i) => {
    const m = mesh(cylG(0.065, 0.065, 0.62, 18), c);
    m.rotation.z = Math.PI / 2;
    m.position.set(SX - 0.36, 0.12 + (i > 3 ? 0.125 : 0), -2.98 + (i % 4) * 0.15 + (i > 3 ? 0.075 : 0));
    rein(m);
  });
  /* Farbfächer an der Wand hinter dem Zeichentisch, Pflanze, Papierkorb */
  for (let i = 0; i < 12; i++)
    b_(
      0.012,
      0.16,
      0.05,
      [
        '#d8405a',
        '#e0705a',
        '#f2a07a',
        '#f2c230',
        '#a9c94a',
        '#5d9a2c',
        '#7cc6b0',
        '#1f7a80',
        '#2b6fb0',
        '#22304e',
        '#6b4a86',
        '#1c1c20',
      ][i],
      SX - 0.012,
      1.03,
      -3.1 + i * 0.056,
    );
  {
    rein(mesh(cylG(0.24, 0.19, 0.42, 20), '#ece8df', -3.65, 0.21, -3.45));
    const m = A(
      new THREE.Mesh(krone(34, 0.8, 5), std('#b9cf9a', { map: LB, alphaTest: 0.42, side: THREE.DoubleSide })),
      -3.65,
      0.92,
      -3.45,
    );
    m.scale.setScalar(0.52);
    m.castShadow = true;
    sBlock.push([-4, -3.35, -4, -3.15]);
  }
  const KX = -1.95,
    KZ = -0.75;
  LINA.korb = [KX, KZ];
  {
    const m = mesh(cylG(0.17, 0.13, 0.34, 20, true), std('#2b2f33', { side: THREE.DoubleSide }), KX, 0.17, KZ);
    rein(m);
    rein(mesh(cylG(0.13, 0.13, 0.01, 20), '#2b2f33', KX, 0.006, KZ));
  }
  Object.assign(STUDIO, { KX, KZ });
}
