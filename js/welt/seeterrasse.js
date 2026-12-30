/* Seeterrasse mit Schirmen */
{
  // Seeterrasse
  W(
    mesh(wuv(box(13, 0.16, 7), 0.5), std('#ffffff', { map: HOLZ([120, 92, 64], [172, 140, 104], 4), roughness: 0.85 })),
    -41,
    Y0 + 0.05,
    6.2,
  ).receiveShadow = true;
  for (const [x, z, c] of [
    [-45, 4.6, '#3f73c4'],
    [-41, 4.6, '#e5442f'],
    [-37, 4.6, '#3f73c4'],
    [-43, 7.8, '#e5442f'],
    [-39, 7.8, '#3f73c4'],
  ]) {
    W(mesh(cyl(0.05, 0.05, 2.5), '#fff'), x, Y0 + 1.35, z);
    W(
      mesh(
        new THREE.ConeGeometry(1.35, 0.5, 8, 1, true),
        std(c === '#3f73c4' ? '#2f558f' : '#a8382b', { side: THREE.DoubleSide, roughness: 0.95 }),
      ),
      x,
      Y0 + 2.7,
      z,
    );
    W(mesh(cyl(0.6, 0.6, 0.08, 18), '#f4ede0'), x, Y0 + 0.9, z);
    for (const d of [-1, 1]) W(mesh(box(0.42, 0.42, 0.42), '#b5473c'), x + d * 0.95, Y0 + 0.35, z);
    block.push([x, z, 1]);
  }
  for (let i = 0; i < 9; i++) {
    W(mesh(box(1.2, 0.35, 0.35), '#8b5a3c'), -47 + i * 1.5, Y0 + 0.35, 2.9);
    W(mesh(brocken(i, 0.4, 2).scale(0.3, 0.24, 0.3), i % 2 ? '#a3293f' : '#3f6130'), -47 + i * 1.5, Y0 + 0.62, 2.9);
  }
  block.push([-49, -33.5, 2.2, 3.2]);
}
