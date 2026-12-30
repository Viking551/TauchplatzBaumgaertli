/* Kordeln der Hoodies */
/* Bio-Hoodies: dünne runde Kordel mit Metallspitze. Andere: flache Kordel mit Knoten */
function kordeln(m, flaeche, farbe, tanks, bio) {
  const f = m.f,
    G = new THREE.Group(),
    y0 = m.hals - 0.032 * f,
    x0 = 0.034 * f,
    R = 0.0029,
    ma = std(new THREE.Color(farbe).lerp(new THREE.Color('#fff'), 0.012), { roughness: 1, envMapIntensity: 0.35 }),
    me = std('#c3c7ca', { metalness: 0.95, roughness: 0.22 }),
    N = 22,
    L = 0.205 * f,
    yt = 0.105 * f,
    TD = 0.0148;
  const xb = (q) => (tanks ? x0 + (TD - x0) * ss(0, yt - 0.028, q) : x0 + 0.004 * Math.sin((q / L) * 2.2)),
    tief = (x, y) => {
      let z = -9;
      for (const a of tanks ? [-0.012, 0, 0.012] : [0]) z = Math.max(z, flaeche(x + a, y));
      return z < 0 ? 0.06 : z;
    };
  const E = tanks ? yt + 0.034 : L,
    W = [];
  for (let i = 0; i <= N; i++) {
    const q = (i / N) * E;
    W.push([q, xb(q), tief(xb(q), y0 - q) + R + 0.0012]);
  }
  for (let k = 0; k < 2; k++) for (let i = 1; i < N; i++) W[i][2] = Math.max(W[i][2], (W[i - 1][2] + W[i + 1][2]) / 2);
  for (let i = 1; i <= N; i++) W[i][2] = Math.max(W[i][2], W[i - 1][2] - (0.12 * E) / N);
  let T = null;
  if (tanks) {
    const a = W.filter((w) => Math.abs(w[0] - yt) < 0.034),
      o = a[0],
      u = a[a.length - 1],
      nei = Math.atan2(u[2] - o[2], u[0] - o[0]),
      z =
        Math.max(...a.map((w) => w[2] - (o[2] + ((u[2] - o[2]) * (w[0] - o[0])) / (u[0] - o[0])))) +
        o[2] +
        ((u[2] - o[2]) * (yt - o[0])) / (u[0] - o[0]) +
        0.0075;
    T = tankPaar();
    T.rotation.x = -nei;
    T.position.set(0, -yt, z);
    G.add(T);
    G.userData.z = z;
  }
  const rohr = (P, r = R) =>
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, false, 'centripetal'), P.length * 3, r, 7), ma),
    spitze = (a, d) => {
      const t = mesh(cylG(0.0033, 0.0033, 0.021, 10), me);
      t.quaternion.setFromUnitVectors(V3(0, -1, 0), d.clone().normalize());
      t.position.copy(a).addScaledVector(d.clone().normalize(), 0.0095);
      G.add(t);
    };
  for (const e of [-1, 1]) {
    const P = [V3(e * x0, 0.001, W[0][2] - 0.005), V3(e * x0, -0.0015, W[0][2] + 0.0025)];
    if (!tanks) {
      const l = e > 0 ? 1 : 0.955;
      for (let i = 2; i <= N; i++) P.push(V3(e * W[i][1], -W[i][0] * l, W[i][2]));
      const a = P[P.length - 1],
        q = rohr(P);
      G.add(q);
      if (bio) spitze(a, a.clone().sub(P[P.length - 3]));
      else {
        const p = q.geometry.attributes.position,
          c = V3();
        for (let i = 0; i < p.count; i += 8) {
          c.set(0, 0, 0);
          for (let j = 0; j < 7; j++) c.add(V3().fromBufferAttribute(p, i + j));
          c.multiplyScalar(1 / 7);
          for (let j = 0; j < 8; j++)
            p.setXYZ(i + j, c.x + (p.getX(i + j) - c.x) * 1.75, p.getY(i + j), c.z - 0.0012 + (p.getZ(i + j) - c.z) * 0.55);
        }
        q.geometry.computeVertexNormals();
        const k = mesh(new THREE.TorusKnotGeometry(0.0043, 0.003, 48, 7, 2, 3), ma);
        k.position.copy(a).add(V3(0, 0.012, 0.0012));
        k.rotation.set(0.3, e * 0.4, e * 0.5);
        G.add(k);
      }
    } else {
      const c = (y) =>
          V3(e * TD, y, 0)
            .applyEuler(T.rotation)
            .add(T.position),
        o = c(0.03),
        u = c(-0.029);
      for (let i = 2; i <= N && W[i][0] < yt - 0.036; i++) P.push(V3(e * W[i][1], -W[i][0], W[i][2]));
      P.push(o, c(0.012), c(-0.012), u);
      G.add(rohr(P));
      /* Knoten hält die Flaschen, darunter das Ende mit Metallspitze */
      const k = mesh(new THREE.TorusKnotGeometry(0.004, 0.0025, 48, 7, 2, 3), ma);
      k.position.copy(u).add(V3(0, -0.0045, 0.0005));
      k.rotation.set(0.3, e * 0.4, e * 0.5);
      G.add(k);
      const a = u.clone().add(V3(0, -0.006, 0)),
        b = a.clone().add(V3(e * (e > 0 ? 0.006 : 0.001), -0.015, 0.0005)),
        d = a.clone().add(V3(e * (e > 0 ? 0.011 : 0.002), -0.026, 0.0005));
      G.add(rohr([a, b, d]));
      spitze(d, d.clone().sub(b));
    }
  }
  return { g: G, y0 };
}
