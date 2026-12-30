/* Füllstation: Flaschen, D12, Kette */
{
  const { X0, ZR, Y, FX, rein, ku } = FST;
  /* Pressluftflaschen: Zylinder mit Schulter, Hals, Ventil und Standfuss */
  const PR = [
      [0, 0.03],
      [0.095, 0.03],
      [0.1015, 0.045],
      [0.1015, 0.5],
      [0.098, 0.545],
      [0.084, 0.59],
      [0.058, 0.622],
      [0.034, 0.638],
      [0.028, 0.66],
      [0, 0.66],
    ].map((p) => new THREE.Vector2(...p)),
    LA = new THREE.LatheGeometry(PR, 28);
  const flasche = (x, z, c, ry = 0, o = {}) => {
    const g = new THREE.Group(),
      add = (k, geo, cc, a, b, d, rx = 0, rz = 0) => {
        const m = mesh(geo, cc, a, b, d);
        m.rotation.set(rx, 0, rz);
        g.add(m);
        m.kk = k;
        return m;
      };
    g.position.set(x, Y, z);
    g.rotation.y = ry;
    add('lack', LA, c, 0, 0, 0);
    add('gummi', cylG(0.108, 0.112, 0.09, 28), '#1a1c1d', 0, 0.045, 0);
    if (o.schulter)
      add(
        'lack',
        new THREE.LatheGeometry(
          PR.slice(3, 8).map((p) => new THREE.Vector2(p.x + 0.0012, p.y + 0.001)),
          28,
        ),
        o.schulter,
        0,
        0,
        0,
      );
    add('metall', cylG(0.021, 0.021, 0.07, 14), '#cdd1d3', 0, 0.69, 0);
    add('metall', cylG(0.014, 0.014, 0.09, 12), '#cdd1d3', 0.03, 0.7, 0, 0, Math.PI / 2);
    add('gummi', cylG(0.021, 0.021, 0.03, 12), '#17191b', 0.085, 0.7, 0, 0, Math.PI / 2);
    add('metall', cylG(0.016, 0.016, 0.05, 12), '#cdd1d3', 0, 0.7, 0.03, Math.PI / 2);
    if (!o.offen) add('matt', cylG(0.019, 0.019, 0.018, 12), '#e0b21e', 0, 0.7, 0.06, Math.PI / 2);
    world.add(g);
    g.updateMatrixWorld(true);
    for (const m of g.children) rein(m, m.kk);
    world.remove(g);
  };
  const band = (x, z, s, bg, fg, ry) => {
    const t = canvasTex(512, 64, (g, w, h) => {
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
        g.fillStyle = fg;
        g.font = '700 46px Arial';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        for (const u of [0.25, 0.75]) g.fillText(s, w * u, h * 0.54);
      }),
      m = new THREE.Mesh(cylG(0.1026, 0.1026, 0.1, 28, true), std('#fff', { map: t, roughness: 0.5 }));
    m.position.set(x, Y + 0.41, z);
    m.rotation.y = ry;
    m.castShadow = true;
    world.add(m);
  };
  const RX_ = X0 + 0.26,
    rei = [
      ['#e3c21d', '#1d1d1f'],
      ['#dfe3e5', '#1d1d1f'],
      ['#a32b20', '#e9ebec'],
      ['#dfe3e5', '#3fa03a'],
      ['#e3c21d', '#1d1d1f'],
      ['#1f6a70', '#e9ebec'],
    ];
  rei.forEach(([c, s], i) => {
    const z = 20.98 + i * 0.262;
    flasche(RX_, z, c, Math.PI / 2 + (hash(i, 4) - 0.5) * 0.5, { schulter: s });
  });
  band(RX_, 20.98 + 3 * 0.262, 'NITROX 32', '#e3c21d', '#1f7a2c', 1.5);
  /* Doppelgerät D12 */
  {
    const z = 22.8;
    for (const e of [-1, 1]) flasche(RX_ + 0.02, z + e * 0.112, '#202427', Math.PI / 2, { schulter: '#e9ebec' });
    for (const y of [0.2, 0.43])
      for (const e of [-1, 1]) {
        const m = mesh(
          cylG(0.105, 0.105, 0.035, 28, true),
          std('#c9cdd0', { side: THREE.DoubleSide }),
          RX_ + 0.02,
          Y + y,
          z + e * 0.112,
        );
        rein(m, 'metall');
      }
    ku('metall', 0.02, 0.27, 0.035, '#c9cdd0', RX_ + 0.13, Y + 0.315, z);
    const b = mesh(cylG(0.011, 0.011, 0.2, 12), '#cdd1d3', RX_ + 0.02, Y + 0.7, z);
    b.rotation.x = Math.PI / 2;
    rein(b, 'metall');
  }
  /* Halterung mit Kette */
  for (const y of [0.36, 0.6]) {
    const m = mesh(cylG(0.017, 0.017, 2.2, 12), '#9aa1a4', X0 + 0.125, Y + y, 21.92);
    m.rotation.x = Math.PI / 2;
    rein(m, 'metall');
  }
  for (const z of [20.86, 21.9, 23.0]) {
    ku('metall', 0.05, 0.72, 0.04, '#7f878a', X0 + 0.105, Y + 0.36, z);
  }
  {
    const c = new THREE.CatmullRomCurve3(
        Array.from({ length: 19 }, (_, i) =>
          V3(RX_ + 0.118 + 0.004 * Math.cos(i * 2), Y + 0.5 - 0.035 * Math.abs(Math.sin((i * Math.PI) / 6)), 20.86 + i * 0.099),
        ),
      ),
      n = 74;
    for (let i = 0; i < n; i++) {
      const p = c.getPointAt(i / (n - 1)),
        m = mesh(new THREE.TorusGeometry(0.011, 0.0028, 5, 10), '#b9bfc2', p.x, p.y, p.z);
      m.scale.x = 1.5;
      m.rotation.set(i % 2 ? Math.PI / 2 : 0, Math.PI / 2, 0);
      rein(m, 'metall');
    }
  }
  /* Flasche am Schlauch, steht neben dem Schrank */
  {
    const x = FX - 0.86,
      z = ZR - 0.34;
    flasche(x, z, '#e3c21d', Math.PI, { schulter: '#1d1d1f', offen: 1 });
    /* der Schlauch selbst ist beweglich: js/spiel/doppel-fuellen.js */
    FUELL.ruhe = V3(x, Y + 0.7, z - 0.045);
  }
}
