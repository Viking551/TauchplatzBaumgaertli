/* Füllstation: Manometer und Rohre */
{
  const { rein, S, an, q, zy, rohr, ST } = FST;
  /* Manometer */
  const ZIFF = canvasTex(256, 256, (g, w) => {
      g.fillStyle = '#f7f8f7';
      g.beginPath();
      g.arc(128, 128, 128, 0, 7);
      g.fill();
      for (let i = 0; i <= 30; i++) {
        const a = ((-225 + i * 9) * Math.PI) / 180,
          l = i % 5 ? 12 : 24;
        g.strokeStyle = i > 24 ? '#c62f26' : '#1c2022';
        g.lineWidth = i % 5 ? 3 : 6;
        g.beginPath();
        g.moveTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112);
        g.lineTo(128 + Math.cos(a) * (112 - l), 128 + Math.sin(a) * (112 - l));
        g.stroke();
        if (i % 5 === 0) {
          g.fillStyle = '#1c2022';
          g.font = '600 24px Arial';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(i * 10, 128 + Math.cos(a) * 70, 128 + Math.sin(a) * 70);
        }
      }
      g.font = '500 22px Arial';
      g.fillText('bar', 128, 196);
    }),
    zm = std('#fff', { map: ZIFF, roughness: 0.35, emissive: '#fff', emissiveMap: ZIFF, emissiveIntensity: 0.15 }),
    nadeln = [];
  const mano = (x, y, z, r, b, rand = '#1a1c1e') => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const k = mesh(cylG(r, r, r * 0.62, 28), rand);
    k.rotation.x = Math.PI / 2;
    g.add(k);
    S.add(g);
    rein(g, rand === '#1a1c1e' ? 'gummi' : 'metall');
    g.clear();
    const f = new THREE.Mesh(new THREE.CircleGeometry(r * 0.88, 28), zm);
    f.position.z = r * 0.315;
    g.add(f);
    const n = new THREE.Mesh(box(r * 0.72, r * 0.06, r * 0.03), std('#15181a'));
    n.geometry.translate(r * 0.24, 0, 0);
    n.position.z = r * 0.34;
    const s = (b) => (n.rotation.z = ((225 - b * 0.9) * Math.PI) / 180);
    s(b);
    g.add(n);
    nadeln.push(s);
  };
  mano(-0.32, 1.945, 0.13, 0.045, 210);
  mano(0.27, 1.79, 0.13, 0.055, 232, '#aab0b3');
  mano(-0.485, 1.62, 0.13, 0.052, 225, '#aab0b3');
  {
    const m = mesh(new THREE.TorusGeometry(0.048, 0.014, 10, 28), '#d9dcdc', -0.03, 1.86, 0.15);
    an(m, 'matt');
    zy('metall', 0.03, 0.03, '#8d9396', -0.03, 1.86, 0.14, 'z');
    q('matt', 0.085, 0.012, 0.012, '#d9dcdc', -0.03, 1.86, 0.15, 0, 0.6);
    q('matt', 0.085, 0.012, 0.012, '#d9dcdc', -0.03, 1.86, 0.15, 0, -0.97);
  }
  /* Leitungen aus Edelstahl */
  rohr(
    'metall',
    [
      [-0.5, 1.55, 0.075],
      [-0.5, 1.86, 0.075],
      [-0.46, 1.9, 0.075],
      [-0.32, 1.9, 0.075],
      [-0.05, 1.86, 0.075],
      [0.2, 1.8, 0.075],
      [0.36, 1.76, 0.075],
      [0.4, 1.7, 0.075],
      [0.4, 1.3, 0.075],
      [0.4, 0.96, 0.075],
    ],
    0.0075,
    ST,
    60,
  );
  rohr(
    'metall',
    [
      [-0.32, 1.9, 0.075],
      [-0.32, 1.95, 0.09],
    ],
    0.0075,
    ST,
  );
  rohr(
    'metall',
    [
      [-0.44, 1.86, 0.09],
      [-0.36, 1.8, 0.1],
      [-0.3, 1.84, 0.09],
      [-0.2, 1.86, 0.09],
    ],
    0.006,
    '#2a2e30',
  );
  rohr(
    'metall',
    [
      [-0.36, 1.4, 0.075],
      [-0.36, 1.0, 0.075],
    ],
    0.0075,
    ST,
  );
  for (const [x, y] of [
    [-0.36, 1.32],
    [-0.36, 1.08],
    [0.4, 1.56],
    [0.4, 1.34],
    [0.4, 1.12],
    [-0.5, 1.72],
  ]) {
    q('gummi', 0.055, 0.028, 0.04, '#17191b', x, y, 0.068);
    zy('metall', 0.006, 0.01, '#c9cdd0', x, y, 0.092, 'z', 8);
  }
  zy('metall', 0.015, 0.12, '#d5d9db', -0.36, 1.21, 0.075);
  zy('metall', 0.015, 0.14, '#d5d9db', 0.4, 1.43, 0.075);
  for (const [x, c] of [
    [-0.2, '#1b1d1f'],
    [0.17, '#1b1d1f'],
  ]) {
    zy('metall', 0.018, 0.05, '#c9b26a', x, 1.835, 0.1, 'x');
    q('gummi', 0.05, 0.03, 0.03, c, x, 1.87, 0.11);
  }
  for (const [x, y] of [
    [-0.27, 1.15],
    [0.45, 1.16],
  ])
    q('matt', 0.075, 0.022, 0.004, '#f1f2f1', x, y, 0.05);
  Object.assign(FST, { nadeln, mano });
}
