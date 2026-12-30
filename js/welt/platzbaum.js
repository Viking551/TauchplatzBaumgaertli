/* Grosser Baum auf dem Platz */
{
  // grosser Baum auf dem Platz
  const t = new THREE.Group();
  t.add(mesh(cyl(0.2, 0.34, 4.4, 10), rindeM, 0, 2.2, 0));
  const LM = std('#c9d6a4', { map: LB, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.75, envMapIntensity: 0.5 });
  for (const [a, b, c, s] of [
    [0, 5.4, 0, 2.3],
    [1.5, 4.3, 0.6, 1.6],
    [-1.5, 4.5, -0.4, 1.7],
    [0.2, 7.1, 0.2, 1.6],
    [-0.3, 4.6, 1.4, 1.5],
    [0, 0.5, 0, 1],
  ]) {
    const m = mesh(krone(60, 0.85, (b * 3) | 0), LM, a, b, c);
    m.scale.setScalar(s);
    t.add(m);
  }
  W(t, -33.6, Y0, 18.6);
  block.push([-33.6, 18.6, 1.2]);
}
