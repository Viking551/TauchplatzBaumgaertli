/* Studio: zerknülltes Papier */
{
  const { blatt, M_, KX, KZ } = STUDIO;
  /* Zerknülltes Papier: Bälle zum Anstossen und halb zerdrückte Blätter */
  const knick = (s, n) =>
      Array.from({ length: n }, (_, i) => {
        const a = hash(s, i) * 6.283,
          z = hash(i, s + 5) * 2 - 1,
          r = Math.sqrt(1 - z * z);
        return [Math.cos(a) * r, Math.sin(a) * r, z, 1.3 + hash(s + i, 3) * 2.4, hash(i, s + 9) * 6.28];
      }),
    tri = (x) => {
      x = x / 6.2832;
      x -= Math.floor(x);
      return Math.abs(x * 2 - 1);
    };
  LINA.baelle = [16, 17, 18, 19].map((k, s) => {
    const g = new THREE.IcosahedronGeometry(1, 6),
      P = g.attributes.position,
      U = new Float32Array(P.count * 2),
      K = knick(s + 2, 9);
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i),
        y = P.getY(i),
        z = P.getZ(i);
      let r = 1.06;
      for (const q of K) r -= 0.075 * tri((x * q[0] + y * q[1] + z * q[2]) * q[3] * 3 + q[4]);
      U[i * 2] = ((k % 4) + 0.5 + x * 0.33) / 4;
      U[i * 2 + 1] = 1 - (4 + 0.44 - y * 0.3) / 5;
      P.setXYZ(i, x * r, y * r, z * r);
    }
    g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    g.computeVertexNormals();
    const m = new THREE.InstancedMesh(g, std('#fff', { map: BLATT, roughness: 0.95, flatShading: true }), 9);
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    stu.add(m);
    return m;
  });
  LINA.papier = [];
  for (let i = 0, n = 0; n < 36 && i < 900; i++) {
    const im = n < 7,
      x = im ? KX + (hash(i, 1) - 0.5) * 0.2 : n < 26 ? LINA.x + (hash(i, 1) - 0.5) * 4.6 : (hash(i, 1) - 0.5) * 7.4,
      z = im ? KZ + (hash(i, 2) - 0.5) * 0.2 : n < 26 ? LINA.z + (hash(i, 2) - 0.35) * 3.6 : (hash(i, 2) - 0.5) * 7,
      r = 0.062 + hash(i, 4) * 0.034;
    if (
      !im &&
      (Math.hypot(x - KX, z - KZ) < 0.3 ||
        x < -3.9 ||
        x > 3.4 ||
        z < -3.7 ||
        z > 3.3 ||
        (Math.abs(x) < 0.5 && z > 1.1 && z < 1.9) ||
        LINA.papier.some((q) => !q.fest && Math.hypot(q.x - x, q.z - z) < q.r + r + 0.03) ||
        Math.hypot(x - LINA.puppe[0], z - LINA.puppe[1]) < 0.45)
    )
      continue;
    LINA.papier.push({
      x,
      z,
      y: im ? 0.15 + n * 0.045 : r * 0.88,
      r,
      vx: 0,
      vz: 0,
      fest: im,
      q: new THREE.Quaternion().setFromEuler(new THREE.Euler(hash(i, 5) * 6, hash(i, 6) * 6, hash(i, 7) * 6)),
    });
    n++;
  }
  for (let i = 0; i < 13; i++) {
    const x = [-1.7, 0.9, 1.5, -2.6, 0.4, 2.1, -1.1, -3.1, 1.9, -0.9, 2.9, -2.2, 1.1][i],
      z = [0.6, -0.1, 1.2, -1.9, 0.75, -0.9, 1.7, 0.1, 2.5, -3.0, 0.3, 2.5, -2.9][i],
      hb = i % 3 !== 1,
      g = new THREE.PlaneGeometry(0.27, 0.364, hb ? 14 : 3, hb ? 18 : 4),
      P = g.attributes.position,
      K = knick(i + 20, 6);
    for (let j = 0; j < P.count; j++) {
      const a = P.getX(j) / 0.135,
        c = P.getY(j) / 0.182;
      let h = 0.004 + 0.012 * Math.max(0, a * c);
      if (hb) {
        h = 0;
        for (const q of K) h += 0.016 * tri((a * q[0] + c * q[1]) * q[3] * 2 + q[4]);
        h += 0.035 * Math.pow(Math.abs(a), 2.5) + 0.03 * Math.pow(Math.abs(c), 3);
        P.setX(j, P.getX(j) * 0.84);
        P.setY(j, P.getY(j) * 0.86);
      }
      P.setZ(j, h);
    }
    g.computeVertexNormals();
    blatt(hb ? 16 + (i % 4) : [2, 8, 13, 5][i % 4], M_(x, 0.004 + (i % 4) * 0.001, z, hash(i, 3) * 6.28, -Math.PI / 2), 0, g);
  }
}
