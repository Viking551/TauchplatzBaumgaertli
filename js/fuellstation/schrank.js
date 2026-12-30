/* Füllstation: Schrank, Blech, Anleitung */
{
  const { ZR, Y, FX, rein } = FST;
  /* Schrank: x nach rechts aus Sicht des Tauchers */
  const S = new THREE.Group();
  S.position.set(FX, Y, ZR - 0.02);
  S.rotation.y = Math.PI;
  world.add(S);
  S.updateMatrixWorld(true);
  const an = (m, k) => {
      S.add(m);
      rein(m, k);
      S.remove(m);
      return m;
    },
    q = (k, w, h, d, c, x, y, z, rx = 0, rz = 0) => {
      const m = mesh(box(w, h, d), c, x, y, z);
      m.rotation.set(rx, 0, rz);
      return an(m, k);
    },
    zy = (k, r, h, c, x, y, z, ax = 'y', n = 14) => {
      const m = mesh(cylG(r, r, h, n), c, x, y, z);
      if (ax === 'x') m.rotation.z = Math.PI / 2;
      if (ax === 'z') m.rotation.x = Math.PI / 2;
      return an(m, k);
    },
    rohr = (k, P, r, c, n) =>
      an(
        mesh(
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(
              P.map((p) => V3(...p)),
              false,
              'centripetal',
            ),
            n || P.length * 6,
            r,
            8,
          ),
          c,
        ),
        k,
      );
  const GR = '#a5a497',
    ST = '#b9bfc2',
    TF = 0.4;
  q('lack', 1.26, 2.12, 0.02, GR, 0, 1.1, 0.01);
  for (const e of [-1, 1]) {
    q('lack', 0.03, 2.12, TF, GR, e * 0.615, 1.1, TF / 2);
    q('lack', 0.05, 2.12, 0.03, GR, e * 0.605, 1.1, TF);
    q('metall', 0.035, 1.98, 0.05, '#c4c8c9', e * 0.565, 1.1, TF - 0.06);
    for (let i = 0; i < 38; i++) q('matt', 0.01, 0.02, 0.052, '#3a3d3e', e * 0.565, 0.16 + i * 0.05, TF - 0.06);
  }
  q('lack', 1.26, 0.03, TF, GR, 0, 2.145, TF / 2);
  q('lack', 1.26, 0.05, 0.03, GR, 0, 2.13, TF);
  q('metall', 1.1, 0.03, 0.05, '#c4c8c9', 0, 2.08, TF - 0.06);
  q('lack', 1.26, 0.1, TF, '#6f7069', 0, 0.05, TF / 2);
  /* Rückwand aus Blech in Feldern */
  q('metall', 1.16, 1.0, 0.012, '#8e9598', 0, 1.58, 0.028);
  q('metall', 1.16, 0.95, 0.012, '#7f8789', 0, 0.6, 0.026);
  q('metall', 0.3, 0.92, 0.014, '#a3aaad', -0.42, 1.42, 0.036);
  q('metall', 0.27, 0.92, 0.014, '#a3aaad', 0.44, 1.42, 0.036);
  for (const [x, y] of [
    [-0.55, 1.86],
    [-0.29, 1.86],
    [-0.55, 0.98],
    [-0.29, 0.98],
    [0.32, 1.86],
    [0.56, 1.86],
    [0.32, 0.98],
    [0.56, 0.98],
  ])
    zy('metall', 0.008, 0.008, '#6e7476', x, y, 0.046, 'z', 8);
  /* Abdeckhaube aus Edelstahl mit Anleitung */
  q('metall', 0.74, 0.3, 0.09, '#c9ced0', -0.02, 1.62, 0.085);
  q('metall', 0.74, 0.22, 0.012, '#d5dadc', -0.02, 1.36, 0.155, -0.1);
  for (const e of [-1, 1]) q('metall', 0.012, 0.22, 0.12, '#aeb5b8', -0.02 + e * 0.365, 1.36, 0.095);
  {
    const t = canvasTex(720, 560, (g, w, h) => {
        g.fillStyle = '#fbfcfc';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#e4f0f1';
        g.fillRect(24, 24, 300, h - 48);
        g.strokeStyle = '#1f7a80';
        g.lineWidth = 9;
        g.beginPath();
        g.arc(176, 170, 58, 0, 7);
        g.stroke();
        g.lineWidth = 6;
        g.beginPath();
        g.moveTo(176, 170);
        g.lineTo(212, 138);
        g.stroke();
        g.strokeStyle = '#22282b';
        g.lineWidth = 13;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(176, 232);
        g.bezierCurveTo(176, 320, 80, 300, 90, 390);
        g.bezierCurveTo(100, 470, 200, 440, 226, 400);
        g.stroke();
        g.fillStyle = '#7cb33a';
        g.fillRect(214, 352, 62, 130);
        g.fillStyle = '#22282b';
        g.fillRect(232, 326, 26, 28);
        g.fillStyle = '#14363a';
        g.font = '700 40px Barlow,Arial';
        g.fillText('Flaschen füllen', 350, 72);
        g.font = '500 25px Barlow,Arial';
        g.fillStyle = '#2b3336';
        [
          '1  Prüfdatum kontrollieren',
          '2  Schlauch anschliessen',
          '3  Ventil langsam öffnen',
          '4  Bis 230 bar füllen',
          '5  Zudrehen, entlüften',
          '6  Schlauch aufhängen',
        ].forEach((s, i) => g.fillText(s, 350, 132 + i * 50));
        g.fillStyle = '#b8302a';
        g.font = '700 25px Barlow,Arial';
        g.fillText('Nur für geschulte Personen', 350, 470);
        g.fillStyle = '#1f7a80';
        g.fillText('Luft  /  Nitrox 32', 350, 512);
      }),
      m = new THREE.Mesh(
        new THREE.PlaneGeometry(0.38, 0.295),
        std('#fff', { map: t, roughness: 0.45, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.22 }),
      );
    m.position.set(-0.05, 1.625, 0.133);
    S.add(m);
  }
  Object.assign(FST, { S, an, q, zy, rohr, GR, ST, TF });
}
