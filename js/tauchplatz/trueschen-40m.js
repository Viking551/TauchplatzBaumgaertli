/* Drei Trüschen am Fuss der Steilwand auf rund 40 m: sie liegen auf einer sandigen Felsplatte vor einem Überhang */
{
  /* dem Wandfuss entlang suchen, wo es 39.5 m tief ist */
  let u0 = 20,
    b_ = 99;
  for (let u = 20; u < 90; u += 0.25) {
    const d = Math.abs(-ground(...wandOrt(u, 3.6)) - 40);
    if (d < b_ - 0.05) {
      b_ = d;
      u0 = u;
    }
  }
  const [x0, z0] = wandOrt(u0, 3.5),
    [x1, z1] = wandOrt(u0, 4.5),
    ry = Math.atan2(x1 - x0, z1 - z0),
    /* so hoch, dass der Hang nirgends durch die Platte sticht */
    y0 = (() => {
      let h = -99;
      for (let a = -1.9; a <= 1.9; a += 0.2)
        for (let b = -1.2; b <= 1.3; b += 0.2)
          h = Math.max(h, ground(x0 + a * Math.cos(ry) + b * Math.sin(ry), z0 - a * Math.sin(ry) + b * Math.cos(ry)));
      return h + 0.12;
    })(),
    g = new THREE.Group(),
    /* Höhe der Platte: fast eben, feine Wellen im Sand. Darauf liegen die Fische genau auf */
    sand = (x, z) => (fbm(x * 1.6 + 9, z * 1.6 + 4, 3) - 0.5) * 0.05,
    A = 96,
    RINGE = 26,
    SEITE = 14,
    P = [],
    F = [],
    U_ = [],
    I = [],
    C = new THREE.Color(),
    D = new THREE.Color();
  for (let j = 0; j <= RINGE + SEITE; j++)
    for (let i = 0; i <= A; i++) {
      const w = (i / A) * Math.PI * 2,
        c = Math.cos(w),
        s = Math.sin(w),
        /* Umriss der Platte: abgerundetes Rechteck mit Ausbrüchen */
        r0 =
          (1 / Math.pow(Math.pow(Math.abs(c) / 2.3, 3) + Math.pow(Math.abs(s) / 1.55, 3), 1 / 3)) *
          (0.93 + 0.16 * fbm(c * 2 + 5, s * 2 + 5, 3)),
        v = Math.min(1, j / RINGE),
        t_ = Math.max(0, j - RINGE) / SEITE,
        r = r0 * v + t_ * 0.75 * (0.6 + 0.8 * fbm(c * 3 + 20, s * 3 + t_ * 4, 3)),
        x = c * r,
        z = s * r,
        kante = ss(0.86, 1, v);
      P.push(x, sand(x, z) - 0.09 * kante * kante - t_ * 4.2 - (t_ > 0 ? 0.12 * fbm(w * 9 + t_ * 30, t_ * 14, 2) : 0), z);
      U_.push(x * 0.3 + (t_ * c) / 2, z * 0.3 + t_ * 0.8);
      C.set('#b3a47c').lerp(D.set('#857a58'), fbm(x * 3, z * 3 + 40, 3) * 0.9);
      C.lerp(D.set('#7d765e'), ss(0, 0.12, t_));
      F.push(C.r, C.g, C.b);
      if (j < RINGE + SEITE && i < A) {
        const a = j * (A + 1) + i,
          b = a + A + 1;
        I.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  const p = new THREE.BufferGeometry();
  p.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  p.setAttribute('uv', new THREE.Float32BufferAttribute(U_, 2));
  p.setAttribute('color', new THREE.Float32BufferAttribute(F, 3));
  p.setIndex(I);
  p.computeVertexNormals();
  const pl = new THREE.Mesh(
    p,
    std('#ffffff', { vertexColors: true, normalMap: KORN, normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.96 }),
  );
  pl.receiveShadow = true;
  g.add(pl);
  /* Überhang dahinter: dicke Platte mit dunklem Spalt darunter */
  for (const [x, y, z, a, b, c, w, n] of [
    [-0.15, 0.62, -1.62, 2.1, 0.46, 0.9, 0.04, 31],
    [1.75, 0.2, -1.05, 0.5, 0.5, 0.55, 0.7, 12],
    [-2.0, 0.14, -0.95, 0.45, 0.42, 0.5, 0.2, 5],
  ]) {
    const m = mesh(kantig(n, 12), felsM(), x, y, z);
    m.scale.set(a, b, c);
    m.rotation.y = w;
    m.receiveShadow = true;
    g.add(m);
  }
  /* Muscheln und Steinchen */
  for (let i = 0; i < 26; i++) {
    const x = (hash(i, 61) - 0.5) * 4,
      z = (hash(i, 62) - 0.5) * 2.5,
      s = 0.012 + hash(i, 63) ** 2 * 0.03;
    if (Math.abs(z - 0.2) < 0.5 && Math.abs(x) < 1.6) continue;
    const m = mesh(brocken(i, 0.3, 2), i % 3 ? '#4d4433' : '#d8ccab', x, sand(x, z) + s * 0.3, z);
    m.scale.set(s * 1.5, s * 0.7, s);
    m.rotation.y = i;
    g.add(m);
  }
  const plan = [
    /* x, z, Drehung, Biegung, Grösse */
    [0.1, 0.35, 2.85, 0.34, 1.12],
    [-1.05, -0.35, 0.35, -0.38, 0.92],
    [1.15, -0.4, 3.5, -0.3, 0.86],
  ];
  for (const [x, z, r, bo, s] of plan) {
    const f = TRUESCHE(bo),
      m = new THREE.Mesh(f.g, f.m),
      a = f.g.attributes.position,
      c = Math.cos(r),
      e = Math.sin(r);
    /* so hoch legen, dass kein Punkt des Bauchs im Sand steckt */
    let h = -9;
    for (let i = 0; i < f.n; i++) {
      const X = a.getX(i) * s,
        Z = a.getZ(i) * s;
      h = Math.max(h, sand(x + X * c + Z * e, z - X * e + Z * c) - a.getY(i) * s);
    }
    m.castShadow = m.receiveShadow = true;
    m.scale.setScalar(s);
    m.rotation.y = r;
    m.position.set(x, h - 0.012, z);
    g.add(m);
  }
  g.rotation.y = ry;
  W(g, x0, y0, z0);
  KUGELN.push([x0, y0 - 1.2, z0, 1.1]);
  const o = V3(0, 0.12, 0.05).applyAxisAngle(V3(0, 1, 0), g.rotation.y);
  spot('trusch', 'Drei Trüschen am Fuss der Steilwand, 40 m', x0 + o.x, y0 + o.y, z0 + o.z, 5.5);
  spots[spots.length - 1].vor = V3(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y));
}
