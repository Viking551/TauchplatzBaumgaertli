/* Studio: Skizzen an Wänden und Leine */
{
  const { rein, b_, blatt, M_ } = STUDIO;
  /* Skizzen an allen Wänden, mit Klebeband oder Reissnagel */
  const tape = new THREE.Color('#e8d9a0'),
    nagel = ['#d8405a', '#f2c230', '#1f7a80', '#e9eaec'].map((c) => new THREE.Color(c));
  let kz = 0;
  const wand = (x, y, z, ry, b, k, sch) => {
    const nx = Math.sin(ry),
      nz = Math.cos(ry),
      of_ = 0.006 + (kz % 5) * 0.0022;
    x += nx * of_;
    z += nz * of_;
    blatt(k, M_(x, y, z, ry, 0, sch), b);
    const h = (b * 1.35) / 2 - 0.012,
      q = mesh(
        kz % 3 ? ball(0.009, 8, 6) : box(b * 0.28, 0.022, 0.001),
        '#fff',
        x - Math.sin(sch) * h * nz + nx * 0.005,
        y + Math.cos(sch) * h,
        z + Math.sin(sch) * h * nx + nz * 0.005,
      );
    q.rotation.y = ry;
    rein(q, kz % 3 ? nagel[kz % 4] : tape);
    kz++;
  };
  const feld = (n, rows, x0, dx, y0, dy, f) => {
    for (let r = 0; r < rows; r++)
      for (let i = 0; i < n; i++) {
        const s = r * 31 + i * 7;
        f(
          x0 + (i + (r % 2) * 0.42) * dx + (hash(s, 1) - 0.5) * 0.09,
          y0 + r * dy + (hash(s, 2) - 0.5) * 0.08,
          0.29 + hash(s, 3) * 0.1,
          (s * 5 + r) % 16,
          (hash(s, 4) - 0.5) * 0.16,
        );
      }
  };
  feld(17, 4, -3.8, 0.445, 0.98, 0.47, (x, y, b, k, q) => {
    if (Math.abs(x) < SX - 0.2) wand(x, y, SZ0, 0, b, k, q);
  });
  feld(8, 4, -3.75, 0.44, 0.98, 0.47, (z, y, b, k, q) => {
    if (z < 0.22) wand(-SX, y, z, Math.PI / 2, b, (k + 5) % 16, q);
  });
  feld(9, 3, -3.7, 0.44, 1.42, 0.47, (z, y, b, k, q) => {
    if (z < 0.3) wand(SX, y, z, -Math.PI / 2, b, (k + 9) % 16, q);
  });
  for (const e of [-1, 1])
    feld(6, 3, e > 0 ? 1.0 : -3.6, 0.47, 1.1, 0.5, (x, y, b, k, q) => {
      if (Math.abs(x) > 0.85 && Math.abs(x) < SX - 0.2) wand(x, y, SZ1, Math.PI, b, (k + 3) % 16, q);
    });
  /* zwei grosse Bogen */
  wand(-SX, 1.75, 2.98, Math.PI / 2, 0.62, 1, 0.02);
  wand(SX, 1.72, 1.0, -Math.PI / 2, 0.72, 9, -0.02);
  wand(SX, 1.72, 1.85, -Math.PI / 2, 0.72, 0, 0.03);
  /* Leine mit Klammern quer durch den Raum */
  {
    const P = (t) => V3(-SX + t * SX * 2, 2.68 - 0.34 * Math.sin(t * Math.PI), SZ0 + 0.75),
      c = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => P(i / 12)));
    rein(mesh(new THREE.TubeGeometry(c, 40, 0.003, 5), '#4a4034'));
    for (let i = 0; i < 11; i++) {
      const p = P((i + 1) / 12),
        s = (hash(i, 6) - 0.5) * 0.14;
      blatt((i * 3 + 1) % 16, M_(p.x, p.y - 0.18, p.z, (hash(i, 9) - 0.5) * 0.3, 0, s), 0.25);
      b_(0.014, 0.05, 0.014, '#b98a55', p.x, p.y - 0.005, p.z + 0.004);
    }
  }
}
