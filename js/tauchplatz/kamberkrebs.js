/* Kamberkrebs */
{
  // Kamberkrebs
  const g = new THREE.Group(),
    c = '#a8452c',
    b = mesh(ball(0.16), c, 0, 0.14, 0);
  b.scale.set(1.7, 0.8, 1);
  g.add(b);
  for (const s of [-1, 1]) {
    const a = mesh(ball(0.09), c, 0.36, 0.14, s * 0.2);
    a.scale.x = 1.7;
    g.add(a);
    g.add(mesh(ball(0.03), '#111', 0.24, 0.26, s * 0.07, null));
  }
  const x = 2,
    z = zAt(2, 1.3);
  W(g, x, ground(x, z) + 0.03, z);
  world.krebs = g;
  spot('krebs', 'Ein Kamberkrebs im Flachen', x, ground(x, z), z, 2.6);
}
