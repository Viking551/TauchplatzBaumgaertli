/* Röhre auf 5 m, läuft den Hang hinunter. Gleich daneben beginnt die Wand */
{
  const x = 58.5,
    z0 = zAt(x, 3.4),
    z1 = z0 - 5.6,
    a = V3(x, ground(x, z0) + 0.34, z0),
    b = V3(x + 0.5, ground(x + 0.5, z1) + 0.34, z1),
    d = b.clone().sub(a),
    l = d.length(),
    g = new THREE.Group(),
    be = std('#8d9a9c', { roughness: 0.9, normalMap: KORN, side: THREE.DoubleSide });
  g.add(
    mesh(new THREE.CylinderGeometry(0.46, 0.46, l, 30, 1, true), be),
    mesh(new THREE.CylinderGeometry(0.39, 0.39, l, 30, 1, true), be),
  );
  for (const e of [-1, 1]) {
    const r = mesh(new THREE.RingGeometry(0.39, 0.46, 30), be, 0, (e * l) / 2, 0);
    r.rotation.x = Math.PI / 2;
    g.add(r);
  }
  for (const u of [-0.3, 0.02, 0.34]) {
    const r = mesh(new THREE.TorusGeometry(0.475, 0.035, 8, 30), '#6c787a', 0, u * l, 0);
    r.rotation.x = Math.PI / 2;
    g.add(r);
  }
  g.quaternion.setFromUnitVectors(V3(0, -1, 0), d.clone().normalize());
  const c = a.clone().lerp(b, 0.5);
  W(g, c.x, c.y, c.z);
  KUGELN.push([c.x, c.y, c.z, 0.7]);
  spot('rohr', 'Die Röhre auf 5 m, gleich daneben beginnt die Wand', c.x, c.y, c.z, 4);
  const [wx, wz] = wandOrt(40, 4);
  spot('wand', 'Die Steilwand. Sie fällt bis auf 50 m ab.', wx, ground(wx, wz) + 7, wz, 9);
}
