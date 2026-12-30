/* Strasse Richtung Immensee */
/* Strasse nach Immensee: läuft weiter und verschwindet hinter dem Hang */
{
  const P = [],
    U = [],
    I = [];
  let i = 0,
    l = 0;
  for (let x = 67; x <= 236; x += 2) {
    const z = strasseZ(x),
      t = Math.atan2(strasseZ(x + 0.5) - strasseZ(x - 0.5), 1),
      nx = -Math.sin(t),
      nz = Math.cos(t);
    for (const s of [-2.7, 2.7]) {
      P.push(x + nx * s, Y0 + 0.004, z + nz * s);
      U.push(l / 5, (s + 2.7) / 5);
    }
    l += 2 / Math.cos(t);
    if (i) I.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1);
    i++;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  const m = new THREE.Mesh(
    g,
    std('#c9c8ca', {
      map: ASPH,
      normalMap: KORN,
      normalScale: new THREE.Vector2(0.5, 0.5),
      roughness: 0.92,
      side: THREE.DoubleSide,
    }),
  );
  m.receiveShadow = true;
  world.add(m);
  /* gelber Wegweiser */
  W(mesh(cylG(0.035, 0.035, 2.7, 12), '#9aa0a3'), 50.5, Y0 + 1.35, 20.6);
  const s = new THREE.Shape();
  s.moveTo(-0.62, -0.13);
  s.lineTo(0.5, -0.13);
  s.lineTo(0.68, 0);
  s.lineTo(0.5, 0.13);
  s.lineTo(-0.62, 0.13);
  const b = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }), std('#f0c020', { roughness: 0.5 }));
  W(b, 50.42, Y0 + 2.45, 20.6).rotation.y = -Math.PI / 2;
  const t = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 0.2),
    std('#fff', {
      transparent: true,
      map: canvasTex(512, 102, (g, w, h) => {
        g.fillStyle = '#111';
        g.font = '700 82px Arial';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('Immensee', w / 2, h * 0.55);
      }),
    }),
  );
  W(t, 50.39, Y0 + 2.45, 20.55).rotation.y = -Math.PI / 2;
  /* erste Häuser von Immensee am See */
  for (const [x, z, w, d, h, c, r] of [
    [182, -3, 9, 8, 5.4, '#e6dcc8', 0.2],
    [196, 1, 8, 10, 6, '#d9c3a0', -0.1],
    [205, -7, 10, 8, 5, '#ece8de', 0.3],
    [219, -2, 9, 9, 6.4, '#cfd2cf', 0],
    [231, -9, 11, 8, 5.4, '#e3cfae', 0.2],
  ]) {
    const g = new THREE.Group();
    g.add(mesh(wuv(box(w, h, d), 0.4), putz(c), 0, h / 2, 0));
    const sh = new THREE.Shape();
    sh.moveTo(-d / 2 - 0.7, 0);
    sh.lineTo(0, d * 0.42);
    sh.lineTo(d / 2 + 0.7, 0);
    const e = new THREE.ExtrudeGeometry(sh, { depth: w + 1.2, bevelEnabled: false });
    e.translate(0, 0, -(w + 1.2) / 2);
    e.rotateY(Math.PI / 2);
    g.add(mesh(wuv(e, 0.35), std('#8a5a46', { map: ZIEGEL, roughness: 0.9 }), 0, h, 0));
    for (const y of [1.7, 4.1]) for (const q of [-0.3, 0, 0.3]) g.add(mesh(box(0.06, 1.2, 0.9), glas, -w / 2 - 0.02, y, q * d));
    g.rotation.y = r;
    W(g, x, Math.max(ground(x, z), 1) - 0.2, z);
  }
}
