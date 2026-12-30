/* Füllstation: zusammensetzen */
{
  const { X0, ZR, FX, netz, nadeln } = FST;
  /* Bodenmatte und Eimer mit Wasserschlauch bleiben weg, damit man gut hinkommt */
  for (const k in netz) {
    const b = netz[k],
      g = new THREE.BufferGeometry();
    for (const [n, a] of [
      ['position', 'p'],
      ['normal', 'n'],
      ['color', 'c'],
    ])
      g.setAttribute(n, new THREE.Float32BufferAttribute(b[a], 3));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, std('#fff', { vertexColors: true, side: THREE.DoubleSide, ...b.o }));
    m.castShadow = m.receiveShadow = true;
    world.add(m);
  }
  block.push([FX - 0.68, FX + 0.68, ZR - 0.5, 24.2], [X0 - 0.2, X0 + 0.42, 20.75, 23.2], [X0 - 0.2, FX - 0.5, ZR - 0.55, 24.2]);
  const ziel = nadeln[5];
  FUELL.bar = (b) => ziel(b || 50);
}
