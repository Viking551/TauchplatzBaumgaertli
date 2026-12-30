/* Studio: Schreibtisch, Bildschirm, Lampe */
{
  const { alle, blatt, M_, sl } = STUDIO;
  /* Schreibtisch */
  const D = new THREE.Group();
  D.position.set(LINA.x - Math.sin(LINA.tisch) * 0.6, 0, LINA.z - Math.cos(LINA.tisch) * 0.6);
  D.rotation.y = LINA.tisch;
  D.updateMatrixWorld(true);
  LINA.D = D;
  const d = (m, x, y, z, rx = 0, ry = 0) => {
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, 0);
      D.add(m);
      return m;
    },
    db = (w, h, t, c, x, y, z, ry = 0) => d(mesh(box(w, h, t), c), x, y, z, 0, ry);
  db(2.0, 0.04, 0.86, '#c79f6c', 0, 0.735, 0);
  for (const e of [-1, 1]) {
    for (const z of [-0.36, 0.36]) db(0.045, 0.72, 0.045, '#1b1d1f', e * 0.94, 0.36, z);
    db(0.045, 0.045, 0.7, '#1b1d1f', e * 0.94, 0.03, 0);
  }
  db(1.86, 0.05, 0.03, '#1b1d1f', 0, 0.68, -0.38);
  db(0.22, 0.46, 0.46, '#22262a', 1.22, 0.24, -0.05);
  db(0.006, 0.36, 0.3, '#8fd6ff', 1.108, 0.24, -0.05);
  /* gebogener Bildschirm */
  const RB = 0.95,
    bieg = (g, z0 = 0) => {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const a = p.getX(i) / RB,
          r = RB - p.getZ(i);
        p.setXYZ(i, Math.sin(a) * r, p.getY(i), RB - Math.cos(a) * r + z0);
      }
      g.computeVertexNormals();
      return g;
    };
  d(mesh(bieg(new THREE.BoxGeometry(1.24, 0.54, 0.026, 28, 1, 1)), '#121416'), 0, 1.17, -0.3);
  db(0.3, 0.014, 0.22, '#1a1c1f', 0, 0.762, -0.24);
  db(0.05, 0.34, 0.035, '#1a1c1f', 0, 0.93, -0.335);
  LINA.schirm = new THREE.Mesh(
    bieg(new THREE.PlaneGeometry(1.205, 0.505, 28, 1).translate(0, 0, 0.018)),
    new THREE.MeshBasicMaterial({ color: '#fff' }),
  );
  LINA.schirm.position.set(0, 1.17, -0.3);
  /* Tastatur, Maus, Tablett, Lampe, Tasse, Stifte */
  db(0.44, 0.016, 0.14, '#202428', -0.06, 0.764, 0.16);
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 13; i++)
      db(
        0.027,
        0.008,
        0.024,
        r === 3 && i > 3 && i < 9 ? '#3f464c' : '#343a40',
        -0.06 - 0.198 + i * 0.033,
        0.775,
        0.112 + r * 0.032,
      );
  {
    const m = mesh(ball(0.034, 14, 10), '#24282c');
    m.scale.set(0.9, 0.55, 1.5);
    d(m, 0.3, 0.766, 0.18);
  }
  db(0.3, 0.003, 0.25, '#1f6a70', 0.32, 0.757, 0.18);
  {
    const m = mesh(cylG(0.04, 0.036, 0.09, 20), '#1f6a70');
    d(m, -0.72, 0.8, 0.05);
    d(mesh(cylG(0.035, 0.035, 0.004, 16), '#3a2416'), -0.72, 0.838, 0.05);
    d(mesh(new THREE.TorusGeometry(0.024, 0.006, 8, 16), '#1f6a70'), -0.765, 0.8, 0.05);
  }
  d(mesh(cylG(0.04, 0.04, 0.1, 16), '#2b2f33'), 0.72, 0.8, -0.22);
  ['#d8405a', '#f2c230', '#1f7a80', '#33363b', '#5d9a2c', '#e07a2c'].forEach((c, i) => {
    const m = mesh(cylG(0.0045, 0.0045, 0.17, 6), c);
    d(m, 0.72 + ((i % 3) - 1) * 0.017, 0.87, -0.22 + ((i / 3) | 0) * 0.02 - 0.01, (hash(i, 2) - 0.5) * 0.35);
    m.rotation.z = (hash(i, 5) - 0.5) * 0.4;
  });
  {
    d(mesh(cylG(0.085, 0.095, 0.02, 24), '#f2c230'), -0.9, 0.765, -0.28);
    const a = d(mesh(cylG(0.008, 0.008, 0.42, 8), '#1b1d1f'), -0.87, 0.96, -0.28);
    a.rotation.z = -0.2;
    const c = d(mesh(cylG(0.008, 0.008, 0.34, 8), '#1b1d1f'), -0.78, 1.22, -0.2);
    c.rotation.z = -1.15;
    const k = d(mesh(cylG(0.03, 0.075, 0.1, 20, true), std('#f2c230', { side: THREE.DoubleSide })), -0.72, 1.27, -0.1);
    k.rotation.z = 0.25;
    const o = new THREE.Mesh(
      ball(0.028, 12, 8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe6bd').multiplyScalar(2) }),
    );
    o.position.set(-0.715, 1.24, -0.1);
    D.add(o);
    LINA.birne = o;
  }
  D.remove(LINA.birne);
  alle(D);
  stu.add(D);
  D.children.slice().forEach((m) => D.remove(m));
  D.add(LINA.birne, LINA.schirm);
  D.updateMatrixWorld(true);
  sl.position.copy(D.localToWorld(V3(0, 1.2, 0.12)));
  const aufT = (k, x, z, r, b, y = 0.757) =>
    blatt(k, new THREE.Matrix4().multiplyMatrices(D.matrixWorld, M_(x, y, z, 0, -Math.PI / 2, r)), b);
  aufT(6, -0.52, 0.22, 0.25, 0.21);
  aufT(2, -0.62, 0.12, -0.3, 0.21, 0.7585);
  aufT(8, -0.45, -0.08, 0.6, 0.2, 0.7595);
  aufT(12, 0.62, 0.2, -0.2, 0.22);
  aufT(4, 0.76, 0.05, 0.35, 0.21, 0.7585);
  aufT(14, 0.55, -0.05, 0.1, 0.2, 0.7595);
  Object.assign(STUDIO, { D });
}
