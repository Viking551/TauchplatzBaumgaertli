/* Wrack, 53 m */
{
  // Wrack, 53 m
  const g = new THREE.Group(),
    wd = std('#8d7a62', { map: HOLZT, side: THREE.DoubleSide, roughness: 1 }),
    h = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), wd);
  h.scale.set(5, 1.9, 1.7);
  h.position.y = 1.7;
  g.add(
    h,
    mesh(box(2.2, 1.5, 1.7), std('#8f8069', { map: HOLZT }), -1.2, 2.2, 0),
    mesh(box(2.6, 0.15, 2), '#5d3c27', -1.2, 3, 0),
    mesh(cyl(0.08, 0.1, 4), '#5d3c27', 1.6, 3.5, 0),
  );
  for (const s of [-1, 1]) g.add(mesh(box(0.5, 0.5, 0.05), '#1a2426', -1.2, 2.3, s * 0.88));
  const rm = mesh(new THREE.TorusGeometry(1, 0.07, 6, 40), '#5d3c27', 0, 1.7, 0, null);
  rm.rotation.x = Math.PI / 2;
  rm.scale.set(5, 1.7, 1);
  g.add(rm);
  const x = -3,
    z = zAt(-3, 52.8) - 4,
    y = ground(x, z);
  g.rotation.set(0.16, 0.5, 0.06);
  W(g, x, y - 0.4, z);
  spot('wrack', 'Das Wrack auf 53 m. Tiefer geht es heute nicht.', x, y + 2, z, 8);
}
