/* Schwebeteilchen, Luftblasen, Tauchlampe */
/* Schwebeteilchen und Luftblasen */
const motes = new THREE.Points(
  new THREE.BufferGeometry().setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      Array.from({ length: 900 }, () => (Math.random() - 0.5) * 26),
      3,
    ),
  ),
  new THREE.PointsMaterial({ color: '#dff5ee', size: 0.05, transparent: true, opacity: 0.6 }),
);
motes.visible = false;
world.add(motes);
const bubs = Array.from({ length: 54 }, () => {
  const m = new THREE.Mesh(
    ball(0.07, 10, 8),
    new THREE.MeshBasicMaterial({ color: '#dff9ff', transparent: true, opacity: 0.65 }),
  );
  m.visible = false;
  world.add(m);
  return m;
});
const lamp = new THREE.PointLight('#fff1c9', 0, 22, 1.2);
world.add(lamp);
