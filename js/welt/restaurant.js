/* Restaurant Baumgärtli */
const RESTAURANT = {};
{
  const g = new THREE.Group(),
    w = putz('#e8cd9f'),
    FA = std('#e9f0f2', { roughness: 0.5 }),
    LAD = std('#7c2029', { roughness: 0.7 }),
    DZ = std('#ffffff', { map: rep(ZIEGEL.clone()), roughness: 0.9 });
  DZ.map.repeat.set(4, 2.2);
  DZ.map.needsUpdate = true;
  g.add(
    mesh(wuv(box(13, 6.4, 9), 0.4), putz('#e8cd9f'), 0, 3.2, 0),
    mesh(box(13.2, 0.9, 9.2), '#b9a98d', 0, 0.45, 0, null),
    mesh(box(13.3, 0.16, 9.3), '#c78f6a', 0, 3.3, 0, null),
  );
  const rf = new THREE.CylinderGeometry(3.6, 9.6, 2.9, 4, 1);
  rf.rotateY(Math.PI / 4);
  const r = mesh(rf.toNonIndexed(), DZ, 0, 7.8, 0);
  r.geometry.computeVertexNormals();
  r.scale.set(1.08, 1, 0.78);
  g.add(r);
  const r2 = new THREE.CylinderGeometry(0.6, 3.6, 1.1, 4, 1);
  r2.rotateY(Math.PI / 4);
  const q = mesh(r2.toNonIndexed(), DZ, 0, 9.75, 0);
  q.geometry.computeVertexNormals();
  q.scale.set(1.08, 1, 0.78);
  g.add(q);
  g.add(mesh(box(0.7, 1.6, 0.7), '#e9dcc3', 2.6, 10, 1));
  for (const x of [-3.6, 0, 3.6]) {
    g.add(mesh(box(1.5, 1.3, 1.6), w, x, 7.4, -3.5));
    g.add(mesh(box(0.8, 0.8, 0.1), glas, x, 7.45, -4.34));
    const d = mesh(new THREE.CylinderGeometry(0.1, 1.25, 0.7, 4, 1), '#6a4032', x, 8.35, -3.5);
    d.rotation.y = Math.PI / 4;
    g.add(d);
  }
  for (const y of [2, 4.8])
    for (const x of [-5, -2.5, 0, 2.5, 5]) {
      if (y === 2 && x === 0) {
        g.add(mesh(box(1.5, 2.5, 0.12), '#6b3f2c', 0, 1.4, -4.55));
        continue;
      }
      g.add(mesh(box(0.95, 1.35, 0.08), glas, x, y, -4.52));
      for (const [a, b, c, d] of [
        [1.06, 0.07, 0, 0.69],
        [1.06, 0.07, 0, -0.69],
        [0.07, 1.42, 0.5, 0],
        [0.07, 1.42, -0.5, 0],
        [0.05, 1.36, 0, 0],
        [0.96, 0.05, 0, 0.2],
      ])
        g.add(mesh(box(a, b, 0.12), FA, x + c, y + d, -4.54));
      for (const s of [-1, 1]) g.add(mesh(box(0.42, 1.4, 0.07), LAD, x + s * 0.78, y, -4.55, null));
      g.add(
        mesh(box(1.1, 0.2, 0.24), '#5a3b2a', x, y - 0.84, -4.66),
        mesh(brocken(x + y, 0.4, 2).scale(0.55, 0.2, 0.18), y > 4 ? '#a3293f' : '#3f6130', x, y - 0.68, -4.68),
      );
    }
  const sg = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 0.8),
    std('#fff', {
      map: canvasTex(512, 82, (c) => {
        c.fillStyle = '#5a2c1e';
        c.fillRect(0, 0, 512, 82);
        c.fillStyle = '#ffe9b8';
        c.font = '700 56px Georgia';
        c.textAlign = 'center';
        c.fillText('Baumgarten', 256, 60);
      }),
    }),
  );
  sg.position.set(0, 3.55, -4.68);
  sg.rotation.y = Math.PI;
  g.add(sg);
  g.rotation.y = -Math.PI / 2;
  W(g, -45, Y0 - 0.05, 19);
  block.push([-50, -40, 12, 26]);
}
