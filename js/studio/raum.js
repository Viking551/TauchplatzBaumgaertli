/* Studio: Licht, Boden, Wände, Tür, Fenster */
{
  const { b_, pl } = STUDIO;
  /* Licht und Raum */
  stu.add(new THREE.HemisphereLight('#f4f7ff', '#a39482', 0.55));
  const l = new THREE.DirectionalLight('#fff0da', 0.85);
  l.position.set(1.8, 7, 4);
  l.castShadow = true;
  l.shadow.mapSize.set(1024, 1024);
  Object.assign(l.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 16 });
  l.shadow.normalBias = 0.04;
  stu.add(l);
  const sl = new THREE.PointLight('#a9d4ff', 0.7, 2.6);
  stu.add(sl);
  const HT = HOLZ([150, 132, 110], [204, 184, 156], 7);
  HT.repeat.set(3, 3);
  const fl = pl(SX * 2, 8, std('#fff', { map: HT, roughness: 0.42, envMapIntensity: 0.8 }), 0, 0, 0, 0, -Math.PI / 2);
  const PW = PUTZ.clone();
  PW.repeat.set(2.4, 1);
  PW.needsUpdate = true;
  const wa = (c) => std(c, { map: PW, roughness: 0.93 });
  pl(SX * 2, SH, wa('#24474c'), 0, SH / 2, SZ0);
  pl(8, SH, wa('#9fb3ae'), -SX, SH / 2, 0, Math.PI / 2);
  pl(8, SH, wa('#9fb3ae'), SX, SH / 2, 0, -Math.PI / 2);
  pl(SX * 2, SH, wa('#e9e4d9'), 0, SH / 2, SZ1, Math.PI);
  pl(SX * 2, 8, std('#d9d5cc', { roughness: 1, emissive: '#b9b4aa', emissiveIntensity: 0.45 }), 0, SH, 0, 0, Math.PI / 2);
  b_(SX * 2, 0.1, 0.03, '#1c1e20', 0, 0.05, SZ0 + 0.015);
  for (const e of [-1, 1]) b_(0.03, 0.1, 8, '#1c1e20', e * (SX - 0.015), 0.05, 0);
  const RT_ = canvasTex(256, 256, (g, w) => {
    g.fillStyle = '#c9c2b2';
    g.fillRect(0, 0, w, w);
    for (let i = 0; i < 7000; i++) {
      g.fillStyle = `rgba(${hash(i, 1) > 0.5 ? '255,255,255' : '90,80,60'},.13)`;
      g.fillRect(hash(i, 2) * w, hash(i, 3) * w, 3, 1.5);
    }
    for (let i = 0; i < 5; i++) {
      g.strokeStyle = 'rgba(31,110,116,.75)';
      g.lineWidth = 7;
      g.beginPath();
      for (let x = 0; x <= w; x += 8) g.lineTo(x, 28 + i * 50 + Math.sin((x / w) * 12.566) * 9);
      g.stroke();
    }
  });
  pl(3.4, 2.5, std('#fff', { map: RT_, roughness: 1 }), -0.35, 0.008, -1.1, 0.0, -Math.PI / 2).rotation.z = LINA.tisch;
  /* Tür zurück in den Laden */
  b_(1.16, 2.3, 0.05, '#17191b', 0, 1.15, SZ1 - 0.03);
  b_(1.0, 2.16, 0.05, '#1f6a70', 0, 1.1, SZ1 - 0.055);
  b_(0.03, 0.3, 0.05, '#c3c7ca', 0.38, 1.05, SZ1 - 0.11);
  const schild = (s, w, h, bg, fg) =>
    new THREE.MeshBasicMaterial({
      map: canvasTex(512, Math.round((512 * h) / w), (g, W, H) => {
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);
        g.fillStyle = fg;
        g.font = `700 ${H * 0.62}px "Barlow Condensed","Arial Narrow",Arial`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(s, W / 2, H * 0.54);
      }),
    });
  pl(1.1, 0.22, schild('Zum Laden', 1.1, 0.22, '#0b2226', '#fff'), 0, 2.5, SZ1 - 0.05, Math.PI);
  /* Fenster zum See */
  const AUS = canvasTex(512, 384, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, 0, h);
    q.addColorStop(0, '#9fc2e2');
    q.addColorStop(0.45, '#e6ecee');
    q.addColorStop(0.46, '#7f9384');
    q.addColorStop(0.56, '#56707a');
    q.addColorStop(0.57, '#3f7480');
    q.addColorStop(0.86, '#4f8a90');
    q.addColorStop(0.88, '#5d6b3c');
    q.addColorStop(1, '#6b7a45');
    g.fillStyle = q;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(96,116,110,.9)';
    g.beginPath();
    g.moveTo(0, h * 0.5);
    for (let x = 0; x <= w; x += 16) g.lineTo(x, h * (0.44 - 0.09 * Math.sin(x * 0.012 + 1) - 0.03 * Math.sin(x * 0.04)));
    g.lineTo(w, h * 0.57);
    g.lineTo(0, h * 0.57);
    g.fill();
    for (let i = 0; i < 60; i++) {
      g.fillStyle = 'rgba(255,255,255,.18)';
      g.fillRect(hash(i, 1) * w, h * (0.6 + hash(i, 2) * 0.25), 20 + hash(i, 3) * 40, 1.5);
    }
  });
  pl(2.1, 1.5, new THREE.MeshBasicMaterial({ map: AUS }), -SX + 0.02, 1.75, 1.55, Math.PI / 2);
  for (const [w, h, z, y] of [
    [2.2, 0.07, 0, 0.77],
    [2.2, 0.07, 0, -0.77],
    [0.07, 1.6, 1.07, 0],
    [0.07, 1.6, -1.07, 0],
    [0.045, 1.5, 0, 0],
  ])
    b_(0.07, h, w, '#1b1d1f', -SX + 0.03, 1.75 + y, 1.55 + z);
  b_(0.24, 0.035, 2.3, '#e9e4d9', -SX + 0.12, 0.95, 1.55);
  Object.assign(STUDIO, { sl });
}
