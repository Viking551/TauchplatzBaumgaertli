/* Hoodie Tanks (Doppelflasche als Kordelstopper) */
/* Kordeln: liegen auf der Brust auf und hängen vom höchsten Punkt frei weiter. teile = [[Geometrie, Faktor z]] */
const auflage = (teile) => (x, y) => {
  let z = -9;
  for (const [g, k] of teile) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++)
      if (Math.abs(p.getX(i) - x) < 0.013 && Math.abs(p.getY(i) - y) < 0.013) z = Math.max(z, p.getZ(i) * k);
  }
  return z;
};
/* Hoodie Tanks: Doppelflasche als Kordelstopper, Ursprung in der Mitte, Achse y */
function tankPaar() {
  const g = new THREE.Group(),
    sw = std('#141417', { roughness: 0.42 }),
    gr = std('#c9cccd', { roughness: 0.5 }),
    D = 0.0148,
    pr = [
      [0.0032, 0.0285],
      [0.005, 0.029],
      [0.0062, 0.0262],
      [0.008, 0.019],
      [0.0088, 0.011],
      [0.0088, -0.019],
      [0.0078, -0.0245],
      [0.0056, -0.0282],
      [0.0032, -0.0288],
    ]
      .map((q) => new THREE.Vector2(...q))
      .reverse(),
    la = new THREE.LatheGeometry(pr, 24);
  for (const d of [-1, 1]) {
    g.add(mesh(la, sw, d * D, 0, 0));
    for (const y of [0.0085, -0.0095]) g.add(mesh(cylG(0.0097, 0.0097, 0.0062, 24), gr, d * D, y, 0));
  }
  for (const y of [0.0085, -0.0095]) {
    g.add(mesh(box(0.013, 0.0056, 0.005), gr, 0, y, 0));
    const b = mesh(cylG(0.0014, 0.0014, 0.0068, 10), std('#8f9598', { metalness: 0.8, roughness: 0.3 }), 0, y, 0);
    b.rotation.x = Math.PI / 2;
    g.add(b);
  }
  return g;
}
