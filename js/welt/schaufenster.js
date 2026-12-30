/* Pfeil über der Tür und Puppen im Schaufenster */
const arrow = W(
  mesh(new THREE.ConeGeometry(0.3, 0.6, 4), new THREE.MeshBasicMaterial({ color: '#f2c230', transparent: true, opacity: 0.85 })),
  9,
  6.5,
  22.2,
);
arrow.rotation.x = Math.PI;
/* Schaufensterpuppen */
for (const [x, z, ry, f] of [
  [5.2, 24.35, 0.12, { oben: 'estd', beine: 'leggings', kopf: 'trucker' }],
  [11.75, 24.3, 0.1, { anzug: 'tro1' }],
  [12.95, 24.3, -0.12, { anzug: 'tro2' }],
]) {
  const d = makeFigure({ sex: 'm', fit: f, doll: true });
  d.root.position.set(x, Y0 + 0.46, z);
  d.root.rotation.y = Math.PI + ry;
  for (let i = 0; i < 40; i++) d.animate(0.05, 1, 0);
  world.add(d.root);
}
