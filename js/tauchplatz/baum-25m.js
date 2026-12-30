/* Der Baum: steht aufrecht auf 25 m, rund 8 m hoch, ohne Laub */
const BAUM = { aeste: [] };
{
  const x = 53.5,
    z = zAt(x, 25.6),
    y = ground(x, z),
    teile = [];
  /* ein Ast als gebogenes, sich verjüngendes Rohr */
  const ast = (p, d, l, r, tiefe, n) => {
    const N = tiefe ? 7 : 14,
      K = [],
      q = p.clone(),
      e = d.clone();
    for (let i = 0; i <= N; i++) {
      K.push(q.clone());
      const k = 0.1 + tiefe * 0.07;
      e.x += (hash(n + i, 71) - 0.5) * k * 2;
      e.z += (hash(n + i, 72) - 0.5) * k * 2;
      e.y += (tiefe ? 0.045 : 0.03) - (hash(n + i, 73) - 0.5) * k;
      e.normalize();
      q.addScaledVector(e, l / N);
    }
    const kurve = new THREE.CatmullRomCurve3(K),
      S = tiefe > 2 ? 5 : tiefe ? 8 : 14,
      g = new THREE.TubeGeometry(kurve, N * 2, 1, S, false),
      a = g.attributes.position,
      c = V3(0, 0, 0);
    for (let i = 0; i < a.count; i++) {
      const v = Math.floor(i / (S + 1)) / (N * 2);
      kurve.getPointAt(v, c);
      let w = r * (1 - v * 0.72);
      /* der Stamm wird unten breiter */
      if (!tiefe) w *= 1 + 0.9 * Math.exp(-v * 16) + 0.12 * Math.sin((i % (S + 1)) * 2.7 + v * 9);
      a.setXYZ(i, c.x + (a.getX(i) - c.x) * w, c.y + (a.getY(i) - c.y) * w, c.z + (a.getZ(i) - c.z) * w);
    }
    g.computeVertexNormals();
    teile.push(g);
    if (!tiefe) Object.assign(BAUM, { stamm: kurve, x, y, z });
    /* dicke Äste merken: daran ist der Lichtleiter gewickelt */
    if (tiefe === 1) BAUM.aeste.push({ kurve, r });
    if (tiefe > 3) return;
    const m = [9, 5, 4, 3][tiefe];
    for (let i = 0; i < m; i++) {
      const v = tiefe ? 0.35 + (0.6 * (i + hash(n, i + 80) * 0.6)) / m : 0.3 + (0.68 * (i + 0.4)) / m,
        w = n * 1.3 + i * 2.4,
        t = kurve.getTangentAt(v),
        s = V3(Math.cos(w), 0, Math.sin(w))
          .addScaledVector(t, 0.55 + 0.35 * v)
          .normalize();
      ast(
        kurve.getPointAt(v),
        s,
        l * (tiefe ? 0.55 : 0.44) * (1.15 - v * 0.55),
        r * (tiefe ? 0.42 : 0.36) * (1.2 - v * 0.6),
        tiefe + 1,
        n * 3 + i * 7 + 1,
      );
    }
  };
  ast(V3(0, -0.4, 0), V3(-0.05, 1, -0.07).normalize(), 8.2, 0.3, 0, 2);
  /* Wurzeln */
  for (let i = 0; i < 5; i++) {
    const w = i * 1.27 + 0.3;
    ast(V3(0, 0.25, 0), V3(Math.cos(w), -0.35, Math.sin(w)).normalize(), 1.3, 0.13, 4, 40 + i);
  }
  /* alles zu einem einzigen Netz verbinden */
  let nv = 0;
  const P = [],
    N_ = [],
    U_ = [],
    I = [];
  for (const g of teile) {
    const p = g.attributes.position;
    P.push(...p.array);
    N_.push(...g.attributes.normal.array);
    U_.push(...g.attributes.uv.array);
    for (const i of g.index.array) I.push(i + nv);
    nv += p.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N_, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U_, 2));
  g.setIndex(I);
  const m = mesh(g, rindeM);
  W(m, x, y, z);
  /* um den Stamm herumtauchen */
  for (let h = 0.6; h < 7; h += 1.1) KUGELN.push([x - h * 0.05, y + h, z - h * 0.07, 0.32]);
  spot('baum', 'Der Baum auf 25 m, rund 8 m hoch', x, y + 3.2, z, 6);
}
