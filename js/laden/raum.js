/* Laden: Licht, Boden, Wände, Decke, Eingang */
{
  const { bake, one, A, pl, sign } = LADEN;
  /* Licht, Boden, Wände */
  inn.add(new THREE.HemisphereLight('#fff8f0', '#a39482', 0.5));
  const l = new THREE.DirectionalLight('#fff1dc', 0.8);
  l.position.set(2.2, 10, 4.5);
  l.castShadow = true;
  l.shadow.mapSize.set(2048, 2048);
  Object.assign(l.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 26 });
  l.shadow.normalBias = 0.05;
  inn.add(l);
  const HT = HOLZ([128, 108, 86], [186, 164, 136], 7);
  HT.repeat.set(4, 3.6);
  const HN = normalTex(256, 2, (u, v) => {
    const e = (v * 7) % 1;
    return e < 0.03 ? 0 : 0.6 + 0.2 * fbm(u * 6, v * 60, 2);
  });
  HN.repeat.set(4, 3.6);
  const fl = A(
    new THREE.Mesh(
      new THREE.PlaneGeometry(16, 15),
      std('#ffffff', { map: HT, normalMap: HN, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 0.36, envMapIntensity: 0.8 }),
    ),
    0,
    0,
    0.5,
  );
  fl.rotation.x = -Math.PI / 2;
  fl.receiveShadow = true;
  const RT_ = mal(
    pix(256, (u, v) => {
      const k = 30 + hash((u * 256) | 0, (v * 256) | 0) * 26;
      return [k * 0.55, k * 1.35, k * 1.4];
    }),
    () => {},
  );
  RT_.repeat.set(2, 7);
  const rug = A(
    new THREE.Mesh(new THREE.PlaneGeometry(2.2, 7.4), std('#ffffff', { map: RT_, roughness: 1, normalMap: KORN })),
    0,
    0.012,
    3.4,
  );
  rug.rotation.x = -Math.PI / 2;
  rug.receiveShadow = true;
  const PW = PUTZ.clone();
  PW.repeat.set(4, 1.2);
  PW.needsUpdate = true;
  const wand = (c) => std(c, { map: PW, roughness: 0.92 }),
    BR = HOLZ([66, 62, 57], [112, 103, 92], 10);
  BR.repeat.set(3, 1);
  pl(16, 4.4, std('#ffffff', { map: BR, roughness: 0.7 }), 0, 2.2, Z0);
  pl(15, 4.4, wand('#e2dacb'), -RX, 2.2, 0.5, Math.PI / 2);
  pl(15, 4.4, wand('#e2dacb'), RX, 2.2, 0.5, -Math.PI / 2);
  pl(16, 4.4, wand('#3a4044'), 0, 2.2, Z1, Math.PI);
  for (const s of [-1, 1]) one(mesh(box(0.04, 0.14, 15), '#1c1e20'), s * (RX - 0.02), 0.07, 0.5);
  const ce = A(new THREE.Mesh(new THREE.PlaneGeometry(16, 15), std('#2b2e30', { roughness: 1 })), 0, 4.4, 0.5);
  ce.rotation.x = Math.PI / 2;
  for (const x of [-5.2, 0, 5.2]) {
    one(mesh(box(0.05, 0.05, 12), '#0e0f10'), x, 4.2, 0);
    for (const z of [-4.6, -1.8, 1, 3.8]) {
      const g = new THREE.Group(),
        q = mesh(cylG(0.075, 0.09, 0.24, 16), '#0e0f10');
      q.rotation.z = x < 0 ? -0.5 : x > 0 ? 0.5 : 0;
      g.add(q);
      bake(g, x, 4.02, z);
      const b = A(
        new THREE.Mesh(
          new THREE.CircleGeometry(0.075, 16),
          new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe6bd').multiplyScalar(3) }),
        ),
        x + (x < 0 ? -0.06 : x > 0 ? 0.06 : 0),
        3.905,
        z,
      );
      b.rotation.set(Math.PI / 2, x < 0 ? 0.5 : x > 0 ? -0.5 : 0, 0);
    }
  }
  pl(1.9, 1.9, new THREE.MeshBasicMaterial({ map: T('logo'), transparent: true }), 0, 3.35, Z0 + 0.03);
  /* Eingangstür und Schaufenster von innen */
  const AUS = canvasTex(512, 512, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, '#a9c7e2');
      q.addColorStop(0.42, '#e6ecee');
      q.addColorStop(0.5, '#7f9384');
      q.addColorStop(0.56, '#4d7a80');
      q.addColorStop(0.68, '#3f6a70');
      q.addColorStop(0.7, '#5d6b3c');
      q.addColorStop(0.78, '#6d6c6a');
      q.addColorStop(1, '#565657');
      g.fillStyle = q;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) {
        const s = i % 4,
          x = [20, 170, 390, 500][s] + (hash(i, 1) - 0.5) * 120,
          y = hash(i, 2) * 190;
        g.fillStyle = ['#3f5a24', '#5b7a30', '#7b9a3d'][i % 3];
        g.globalAlpha = 0.8;
        g.beginPath();
        g.ellipse(x, y, 9, 6, i, 0, 7);
        g.fill();
      }
      g.globalAlpha = 1;
      g.fillStyle = '#4a4034';
      for (const x of [20, 170, 390, 500]) g.fillRect(x, 90, 10, 275);
    }),
    am = new THREE.MeshBasicMaterial({ map: AUS });
  pl(1.7, 2.7, am, 0, 1.35, Z1 - 0.02, Math.PI);
  for (const x of [-0.95, 0.95]) one(mesh(box(0.12, 2.9, 0.14), '#17191b'), x, 1.45, Z1 - 0.06);
  one(mesh(box(2.02, 0.14, 0.14), '#17191b'), 0, 2.85, Z1 - 0.06);
  sign('Ausgang', 0, 3.25, Z1 - 0.05, Math.PI, 1.5);
  for (const x of [-4.6, 4.6]) {
    pl(4, 2.1, am, x, 1.9, Z1 - 0.02, Math.PI);
    for (const [w, h, a, b] of [
      [4.2, 0.08, 0, 1.08],
      [4.2, 0.08, 0, -1.08],
      [0.08, 2.2, 2.06, 0],
      [0.08, 2.2, -2.06, 0],
      [0.05, 2.1, 0, 0],
    ])
      one(mesh(box(w, h, 0.1), '#17191b'), x + a, 1.9 + b, Z1 - 0.05);
  }
}
