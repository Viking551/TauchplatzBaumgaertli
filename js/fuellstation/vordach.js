/* Füllstation: Vordach, Licht, Schild */
{
  const { X0, X1, Z0_, Y, ku } = FST;
  /* Vordach: Stahlrahmen, Holzuntersicht, leichtes Gefälle nach vorne */
  const D = new THREE.Group();
  D.position.set((X0 + X1) / 2 - 0.03, Y0 + 2.98, Z0_ + 1.72);
  D.rotation.x = 0.035;
  world.add(D);
  D.add(
    mesh(box(3.62, 0.05, 4.05), std('#2a2d2f', { metalness: 0.55, roughness: 0.45 }), 0, 0.11, 0),
    mesh(
      wuv(box(3.5, 0.03, 3.9), 0.6),
      std('#ffffff', { map: HOLZT, roughness: 0.7, emissive: '#ffdcae', emissiveMap: HOLZT, emissiveIntensity: 0.16 }),
      0,
      0.055,
      0,
    ),
  );
  for (const e of [-1, 1])
    D.add(
      mesh(box(0.07, 0.17, 4.05), std('#1b1e20', { metalness: 0.5, roughness: 0.45 }), e * 1.79, 0.07, 0),
      mesh(box(3.62, 0.17, 0.07), std('#1b1e20', { metalness: 0.5, roughness: 0.45 }), 0, 0.07, e * 2.0),
    );
  for (const z of [-1.1, 0, 1.1]) {
    const l = new THREE.Mesh(
      box(1.7, 0.012, 0.05),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0d6').multiplyScalar(1.7) }),
    );
    l.position.set(0, 0.034, z);
    D.add(l);
  }
  for (const x of [X0 + 0.1, X1 - 0.1]) {
    ku('metall', 0.08, 2.92, 0.08, '#33373a', x, Y0 + 1.6, Z0_ + 0.12);
    ku('metall', 0.17, 0.02, 0.17, '#33373a', x, Y + 0.012, Z0_ + 0.12);
  }
  {
    const t = canvasTex(1024, 150, (g, w, h) => {
        g.fillStyle = '#0b2226';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#fff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.font = '700 104px "Barlow Condensed","Arial Narrow",Arial';
        g.fillText('5bar Füllstation', w / 2, h * 0.55);
      }),
      m = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 0.3), new THREE.MeshBasicMaterial({ map: t }));
    m.position.set((X0 + X1) / 2, Y0 + 2.92, Z0_ - 0.4);
    m.rotation.y = Math.PI;
    world.add(m);
    ku('matt', 2.11, 0.36, 0.04, '#14181a', (X0 + X1) / 2, Y0 + 2.92, Z0_ - 0.375);
  }
}
