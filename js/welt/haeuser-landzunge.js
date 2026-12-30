/* Die zwei Häuser auf der Landzunge im Süden (nach Luftbild). Vor der Spitze beginnt die Steilwand */
{
  const rahmen = std('#ece7dc', { roughness: 0.6 }),
    holz = std('#6b4a35', { map: HOLZT, roughness: 0.85 }),
    /* Fensterreihe an einer Wand: a = Winkel der Wand, d = Abstand von der Mitte */
    fenster = (g, a, d, xs, y, w = 1.1, h = 1.3) => {
      for (const x of xs) {
        const f = new THREE.Group();
        f.add(mesh(box(w + 0.16, h + 0.16, 0.08), rahmen), mesh(box(w, h, 0.1), glas), mesh(box(0.06, h, 0.13), rahmen));
        f.position.set(Math.sin(a) * d + Math.cos(a) * x, y, Math.cos(a) * d - Math.sin(a) * x);
        f.rotation.y = a;
        g.add(f);
      }
    },
    /* Profil quer zum First, der Länge nach ausgezogen */
    zug = (P, b, k, mat, y) => {
      const s = new THREE.Shape();
      P.forEach(([a, c], i) => (i ? s.lineTo(a, c) : s.moveTo(a, c)));
      const e = new THREE.ExtrudeGeometry(s, { depth: b, bevelEnabled: false });
      e.translate(0, 0, -b / 2);
      e.rotateY(Math.PI / 2);
      const m = mesh(wuv(e, k), mat);
      m.position.y = y;
      return m;
    },
    haus = (b, t, hoch, first, wand, dach) => {
      const g = new THREE.Group(),
        u = t / 2 + 0.85;
      g.add(
        mesh(wuv(box(b, hoch, t), 0.4), wand, 0, hoch / 2, 0),
        zug(
          [
            [-t / 2, 0],
            [0, first],
            [t / 2, 0],
          ],
          b,
          0.4,
          wand,
          hoch,
        ),
        zug(
          [
            [-u, -0.3],
            [0, first + 0.05],
            [u, -0.3],
            [u, -0.08],
            [0, first + 0.3],
            [-u, -0.08],
          ],
          b + 1.7,
          0.35,
          dach,
          hoch,
        ),
      );
      return g;
    },
    hin = (g, x, z, a) => {
      g.rotation.y = a;
      W(g, x, ground(x, z) - 0.1, z);
    };
  /* Haus mit braunem Dach, gleich am Tiefentalweg */
  {
    const g = haus(20, 8.6, 5.2, 3, putz('#e9dfc8'), std('#75594e', { map: ZIEGEL, roughness: 0.92 }));
    g.add(mesh(box(0.9, 2, 0.9), putz('#cfc6b4'), 4, 8, 1));
    fenster(g, Math.PI, 4.3, [-8, -5, 5, 8], 1.7);
    fenster(g, Math.PI, 4.3, [-1.6, 1.6], 1.35, 2.2, 2.2);
    fenster(g, Math.PI, 4.3, [-8, -5, -1.6, 1.6, 5, 8], 4.2);
    fenster(g, 0, 4.3, [-7, -3.5, 3.5, 7], 1.7);
    fenster(g, 0, 4.3, [-7, -3.5, 0, 3.5, 7], 4.2);
    for (const e of [-1, 1]) fenster(g, (e * Math.PI) / 2, 10, [-2, 2], 4.2);
    g.add(mesh(box(1.1, 2.1, 0.12), holz, 0, 1.15, 4.32));
    /* Balkon zum See */
    g.add(mesh(box(9, 0.16, 1.6), holz, 0, 2.95, -5.1), mesh(box(9, 0.1, 0.08), holz, 0, 3.95, -5.85));
    for (let x = -4.4; x <= 4.41; x += 0.4) g.add(mesh(box(0.07, 0.95, 0.05), holz, x, 3.5, -5.85));
    for (const x of [-4.3, 0, 4.3]) g.add(mesh(box(0.16, 2.95, 0.16), holz, x, 1.47, -5.75));
    hin(g, 67, 6.6, 0.06);
    block.push([56.5, 77.5, 1.6, 11.6]);
  }
  /* Haus mit hellem Blechdach, schräg zum Ufer */
  {
    const g = haus(17, 7.6, 5, 2.1, putz('#f1efe9'), std('#dfe6ea', { metalness: 0.35, roughness: 0.45 }));
    fenster(g, Math.PI, 3.8, [-6, -2, 2, 6], 1.45, 2.4, 2.2);
    fenster(g, Math.PI, 3.8, [-6, -2, 2, 6], 4);
    fenster(g, 0, 3.8, [-6, -2, 2, 6], 4);
    for (const e of [-1, 1]) {
      fenster(g, (e * Math.PI) / 2, 8.5, [-1.8, 1.8], 1.6);
      fenster(g, (e * Math.PI) / 2, 8.5, [0], 4.2, 2.6, 1.4);
    }
    hin(g, 92, 1.5, -0.62);
  }
  /* Felsen an der Spitze, dort fällt die Wand ab */
  for (const [x, o, b, h, r] of [
    [66, 0.6, 1.5, 0.9, 0.4],
    [69.4, 0.2, 2, 1.2, 1.2],
    [73, 0.5, 2.4, 1.6, 2.2],
    [76.8, 0.1, 2.7, 1.9, 0.7],
    [80.6, 0.6, 2.2, 1.3, 2.9],
    [85, 0.4, 1.7, 1, 1.9],
    [90, 0.6, 1.5, 0.8, 0.2],
    [95, 0.5, 1.8, 0.9, 2.5],
  ]) {
    const z = -shore(x, -10) + o,
      m = mesh(brocken(Math.round(x), 0.3, 4), felsM());
    m.scale.set(b, h, b * 0.85);
    m.rotation.y = r;
    m.receiveShadow = true;
    W(m, x, ground(x, z) + h * 0.15, z);
    soft.push([x, ground(x, z), z, b]);
  }
}
