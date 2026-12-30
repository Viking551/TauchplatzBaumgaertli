/* Laden: Kasse mit Extras */
{
  const { teil, bake, one, sign, put, of } = LADEN;
  LADEN.Z = teil([1.45, 5.65, 4.95, 6.05], 1.55);
  /* Kasse mit Extras */
  of('extra').forEach((p, i) => put([p], 2.2 + i * 0.85, [1.08], 5.35, 0, -1, 1.05, 'extra'));
  one(mesh(box(4, 1, 0.9), '#1b2527'), 3.55, 0.5, 5.5);
  one(mesh(box(4.1, 0.06, 1), '#9a8468'), 3.55, 1.04, 5.5);
  one(mesh(box(0.4, 0.12, 0.4), '#2a2d30'), 4.75, 1.13, 5.5);
  const sc = mesh(box(0.42, 0.3, 0.03), '#0c0e10');
  sc.rotation.x = -0.25;
  const sg = new THREE.Group();
  sg.add(sc);
  bake(sg, 4.75, 1.35, 5.45);
  sign('Kasse', 3.95, 0.55, 5.04, Math.PI, 1.7);
  wBlock.push([1.45, 5.65, 4.95, 6.05]);
}
