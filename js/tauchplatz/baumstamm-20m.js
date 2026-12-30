/* Baumstamm, liegt auf 20 m den Hang hinunter */
{
  const x = -15,
    z0 = zAt(x, 18.6),
    z1 = zAt(x + 1.6, 22.2),
    a = V3(x, ground(x, z0) + 0.42, z0),
    b = V3(x + 1.6, ground(x + 1.6, z1) + 0.42, z1),
    d = b.clone().sub(a),
    l = d.length(),
    g = new THREE.CylinderGeometry(0.36, 0.46, l, 22, 26),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i),
      Y = p.getY(i),
      Z = p.getZ(i),
      w = 1 + (fbm(Math.atan2(Z, X) * 1.6 + 9, Y * 0.9, 3) - 0.5) * 0.35;
    p.setXYZ(i, X * w, Y, Z * w);
  }
  g.computeVertexNormals();
  const m = mesh(g, rindeM);
  m.quaternion.setFromUnitVectors(V3(0, -1, 0), d.clone().normalize());
  const c = a.clone().lerp(b, 0.5);
  W(m, c.x, c.y, c.z);
  for (const [u, s, r] of [
    [0.25, 0.7, 0.5],
    [0.55, 0.5, -0.9],
    [0.8, 0.85, 0.2],
  ]) {
    const q = mesh(cylG(0.045, 0.11, s, 9), rindeM);
    q.position
      .copy(a)
      .lerp(b, u)
      .add(V3(Math.sin(r) * 0.4, 0.42, 0));
    q.rotation.set(0.3, 0, -r);
    world.add(q);
  }
  KUGELN.push([c.x, c.y, c.z, 0.6]);
  spot('stamm', 'Der Baumstamm auf 20 m', c.x, c.y + 0.6, c.z, 4.5);
}
