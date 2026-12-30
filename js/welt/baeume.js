/* Bäume */
const PFLANZEN = {};
{
  const M = new THREE.Matrix4(),
    Q = new THREE.Quaternion(),
    E = new THREE.Euler(),
    C = new THREE.Color(),
    lf = trees.filter((t) => t[2] === 1),
    bu = trees.filter((t) => !t[2]),
    co = trees.filter((t) => t[2] === 2),
    inst = (g, m, n, sh = false) => {
      const q = new THREE.InstancedMesh(g, m, n);
      q.frustumCulled = false;
      q.castShadow = sh;
      q.receiveShadow = true;
      world.add(q);
      return q;
    },
    blatt = (k) =>
      wind(std('#ffffff', { map: LB, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.75, envMapIntensity: 0.5 }), k);
  const sg = new THREE.CylinderGeometry(0.55, 1, 1, 10, 6);
  {
    const p = sg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + 0.5,
        k = 1 + 0.5 * Math.exp(-y * 9);
      p.setX(i, p.getX(i) * k + Math.sin(y * 5) * 0.12);
      p.setZ(i, p.getZ(i) * k);
    }
    sg.computeVertexNormals();
  }
  const tr = inst(sg, rindeM, trees.length, true);
  trees.forEach(([x, z, t], i) => {
    const y = ground(x, z),
      h = t === 1 ? 8.2 + (i % 3) : t === 2 ? 9 : 7;
    M.compose(
      V3(x, y + h / 2 - 0.25, z),
      Q.setFromEuler(E.set(Math.sin(i) * 0.05, i, Math.cos(i) * 0.06)),
      V3(t === 1 ? 0.24 : 0.2, h, t === 1 ? 0.24 : 0.2),
    );
    tr.setMatrixAt(i, M);
  });
  const ag = new THREE.CylinderGeometry(0.35, 1, 1, 6, 1);
  ag.translate(0, 0.5, 0);
  const as = inst(ag, rindeM, lf.length * 5, true),
    kr = inst(krone(46, 1.05, 1), blatt(0.03), lf.length * 5, true),
    k2 = inst(krone(56, 0.95, 7), blatt(0.02), bu.length * 2);
  lf.forEach(([x, z], i) => {
    const y = ground(x, z),
      H = 8.2 + (i % 3);
    for (let j = 0; j < 5; j++) {
      const a = j * 1.26 + i * 2.1,
        h = H * (0.52 + j * 0.1),
        l = 1.7 + hash(i, j) * 1.1,
        d = V3(Math.cos(a) * 0.9, 0.62, Math.sin(a) * 0.9).normalize();
      if (j === 4) d.set(0, 1, 0);
      M.compose(V3(x, y + h, z), Q.setFromUnitVectors(V3(0, 1, 0), d), V3(0.085, l, 0.085));
      as.setMatrixAt(i * 5 + j, M);
      const s = 1.75 + hash(i + 3, j) * 0.75;
      M.compose(V3(x, y + h, z).addScaledVector(d, l + 0.35), Q.setFromEuler(E.set(0, i + j, 0)), V3(s, s * 0.86, s));
      kr.setMatrixAt(i * 5 + j, M);
      kr.setColorAt(i * 5 + j, C.setHSL(0.2 + hash(i, j) * 0.05, 0.3, 0.72 + hash(j, i) * 0.2));
    }
  });
  bu.forEach(([x, z], i) => {
    const y = ground(x, z);
    for (let j = 0; j < 2; j++) {
      const s = (2.6 - j * 0.7) * (0.85 + hash(i, j) * 0.4);
      M.compose(
        V3(x + (hash(i, j + 5) - 0.5) * 1.2, y + 5.4 + j * 2.7, z),
        Q.setFromEuler(E.set(0, i * 2 + j, 0)),
        V3(s, s * 1.12, s),
      );
      k2.setMatrixAt(i * 2 + j, M);
      k2.setColorAt(i * 2 + j, C.setHSL(0.2 + hash(i, 9) * 0.06, 0.3, 0.55 + hash(i, 8) * 0.28));
    }
  });
  const tg = (() => {
      const L = [];
      const g = [];
      const P = [],
        N = [],
        U = [],
        I = [];
      for (let l = 0; l < 15; l++) {
        const h = l / 15,
          r = ((1 - h) * 1 + 0.1) * (0.86 + hash(l, 2) * 0.28);
        for (let k = 0; k < 7; k++) {
          const a = (k * Math.PI * 2) / 7 + l * 0.9 + hash(l, k) * 0.35,
            ca = Math.cos(a),
            sa = Math.sin(a),
            o = P.length / 3,
            w = r * 0.5;
          for (const [u, d] of [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1],
          ]) {
            const e = (u - 0.5) * w * 2 * (0.35 + d * 0.65),
              R_ = d * r;
            P.push(
              ca * R_ - sa * e,
              h * 0.94 + 0.1 - d * r * (0.13 + hash(k, l) * 0.07) + (u - 0.5) * (hash(l, k + 4) - 0.5) * 0.05,
              sa * R_ + ca * e,
            );
            const n = V3(ca, 0.55, sa).normalize();
            N.push(n.x, n.y, n.z);
            U.push(u, 1 - d);
          }
          I.push(o, o + 1, o + 2, o, o + 2, o + 3);
        }
      }
      const q = new THREE.BufferGeometry();
      q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
      q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
      q.setIndex(I);
      return q;
    })(),
    ta = inst(
      tg,
      std('#ffffff', { map: TB, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.4 }),
      co.length,
    );
  co.forEach(([x, z], i) => {
    const s = 1 + hash(i, 4) * 0.6;
    M.compose(V3(x, ground(x, z) + 0.9, z), Q.setFromEuler(E.set(0, i, 0)), V3(2.5 * s, 11 * s, 2.5 * s));
    ta.setMatrixAt(i, M);
    ta.setColorAt(i, C.setHSL(0.3, 0.18, 0.62 + hash(i, 2) * 0.3));
  });
  Object.assign(PFLANZEN, { M, Q, E, C, inst, blatt });
}
