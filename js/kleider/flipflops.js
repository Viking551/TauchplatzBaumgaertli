/* Flip-Flops */
/* Sohle der Flip-Flops */
const sohle = (l, b) => {
  const s = new THREE.Shape();
  s.moveTo(-0.36 * b, -0.5 * l);
  s.bezierCurveTo(-0.62 * b, -0.2 * l, -0.36 * b, 0, -0.5 * b, 0.22 * l);
  s.bezierCurveTo(-0.55 * b, 0.5 * l, -0.1 * b, 0.56 * l, 0.18 * b, 0.5 * l);
  s.bezierCurveTo(0.62 * b, 0.42 * l, 0.5 * b, 0.1 * l, 0.4 * b, -0.1 * l);
  s.bezierCurveTo(0.42 * b, -0.6 * l, -0.2 * b, -0.62 * l, -0.36 * b, -0.5 * l);
  return s;
};

/* Flip-Flops: Sohle nach dem Umriss des Fusses, Riemen liegen auf dem Spann und laufen zwischen den Zehen zusammen. Alles biegt mit den Zehen mit */
const FLIP = {},
  FD = 0.019;
function flipflop(s) {
  if (FLIP[s]) return FLIP[s];
  const m = mass(s),
    f = m.f,
    b = teil('koerper', s),
    jf = m.J('foot.L'),
    jz = MENSCH.joints[s][MENSCH.bones.indexOf('toe1-1.L')][2],
    D = [];
  for (let i = 0; i < b.idx.length; i += 3) {
    const t = [0, 1, 2].map((k) => {
      const v = b.idx[i + k] * 3;
      return [b.pos[v], b.pos[v + 1], b.pos[v + 2]];
    });
    if (t.every((q) => q[0] > 0 && q[1] < 0.115 * f)) D.push(t);
  }
  /* Oberkante des Fusses an einer Stelle */
  const oben = (x, z) => {
    let y = -1;
    for (const [a, q, c] of D) {
      const d = (q[2] - c[2]) * (a[0] - c[0]) + (c[0] - q[0]) * (a[2] - c[2]);
      if (Math.abs(d) < 1e-12) continue;
      const u = ((q[2] - c[2]) * (x - c[0]) + (c[0] - q[0]) * (z - c[2])) / d,
        v = ((c[2] - a[2]) * (x - c[0]) + (a[0] - c[0]) * (z - c[2])) / d;
      if (u >= -0.001 && v >= -0.001 && u + v <= 1.001) y = Math.max(y, u * a[1] + v * q[1] + (1 - u - v) * c[1]);
    }
    return y;
  };
  let z0 = 9,
    z1 = -9;
  const pt = [];
  for (let i = 0; i < b.n; i++) {
    const x = b.pos[i * 3],
      y = b.pos[i * 3 + 1],
      z = b.pos[i * 3 + 2];
    if (x > 0 && y < 0.045 * f) {
      pt.push([x, z]);
      z0 = Math.min(z0, z);
      z1 = Math.max(z1, z);
    }
  }
  const N = 36,
    za = z0 - 0.009 * f,
    zb = z1 + 0.012 * f;
  zk = (k) => za + (zb - za) * (0.5 - 0.5 * Math.cos((Math.PI * k) / N));
  let L = [],
    R = [];
  for (let k = 0; k <= N; k++) {
    const z = zk(k);
    let a = 9,
      c = -9;
    for (const [x, q] of pt)
      if (Math.abs(q - Math.max(z0 + 0.012, Math.min(z1 - 0.022 * f, z))) < 0.013) {
        a = Math.min(a, x);
        c = Math.max(c, x);
      }
    L.push(a - 0.006 * f);
    R.push(c + 0.006 * f);
  }
  for (let q = 0; q < 4; q++) {
    const g = (A) => A.map((v, i) => (A[Math.max(0, i - 1)] + 2 * v + A[Math.min(N, i + 1)]) / 4);
    L = g(L);
    R = g(R);
  }
  for (let k = 0; k <= N; k++) {
    const z = zk(k),
      rv = 0.06 * f,
      rh = 0.034 * f,
      e =
        z > zb - rv
          ? Math.sqrt(Math.max(0, 1 - ((z - zb + rv) / rv) ** 2))
          : z < za + rh
            ? Math.sqrt(Math.max(0, 1 - ((za + rh - z) / rh) ** 2))
            : 1,
      c = (L[k] + R[k]) / 2,
      h = ((R[k] - L[k]) / 2) * Math.max(0.04, e);
    L[k] = c - h;
    R[k] = c + h;
  }
  const zw = (z) => ss(jz - 0.012 * f, jz + 0.022 * f, z),
    neu = () => ({ p: [], u: [], z: [], i: [] }),
    fertig = (G, sg) => {
      const g = new THREE.BufferGeometry(),
        n = G.p.length / 3,
        P = new Float32Array(G.p),
        J = new Uint8Array(n * 4),
        W = new Float32Array(n * 4),
        q = sg > 0 ? 'L' : 'R',
        I = G.i.slice();
      for (let i = 0; i < n; i++) {
        P[i * 3] *= sg;
        J[i * 4] = BI['foot.' + q];
        J[i * 4 + 1] = MENSCH.bones.indexOf('toe1-1.' + q);
        const w = zw(G.p[i * 3 + 2]);
        W[i * 4] = 1 - w;
        W[i * 4 + 1] = w;
      }
      if (sg < 0)
        for (let i = 0; i < I.length; i += 3) {
          const t = I[i];
          I[i] = I[i + 1];
          I[i + 1] = t;
        }
      g.setAttribute('position', new THREE.BufferAttribute(P, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(G.u, 2));
      g.setAttribute('skinIndex', new THREE.BufferAttribute(J, 4));
      g.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4));
      g.setIndex(I);
      g.computeVertexNormals();
      return g;
    };
  /* Deckfläche mit Motiv, darunter der schwarze Sohlenkörper */
  const top = neu(),
    so = neu(),
    C = 6;
  for (let k = 0; k <= N; k++) {
    const z = zk(k);
    for (let c = 0; c <= C; c++) {
      top.p.push(L[k] + ((R[k] - L[k]) * c) / C, 0.0012, z);
      top.u.push(1 - c / C, (z - za) / (zb - za));
    }
    const ri = [
      [L[k], 0.001],
      [L[k] - 0.0015, -0.004],
      [L[k] - 0.0015, -FD * f + 0.003],
      [L[k] + 0.002, -FD * f],
      [R[k] - 0.002, -FD * f],
      [R[k] + 0.0015, -FD * f + 0.003],
      [R[k] + 0.0015, -0.004],
      [R[k], 0.001],
    ];
    for (const [x, y] of ri) {
      so.p.push(x, y, z);
      so.u.push(0, 0);
    }
  }
  for (let k = 0; k < N; k++) {
    for (let c = 0; c < C; c++) {
      const a = k * (C + 1) + c,
        q = a + C + 1;
      top.i.push(a, q, a + 1, a + 1, q, q + 1);
    }
    for (let c = 0; c < 7; c++) {
      const a = k * 8 + c,
        q = a + 8;
      so.i.push(a, a + 1, q, a + 1, q + 1, q);
    }
  }
  for (const [k, d] of [
    [0, 1],
    [N, 0],
  ])
    for (let c = 1; c < 7; c++) {
      const a = k * 8;
      d ? so.i.push(a, a + c + 1, a + c) : so.i.push(a, a + c, a + c + 1);
    }
  /* Zehenspalt suchen: tiefste Stelle zwischen grosser und zweiter Zehe */
  const at = (A, z) => {
      const q = (Math.acos(1 - 2 * clamp((z - za) / (zb - za))) / Math.PI) * N,
        i = Math.min(N - 1, Math.floor(q));
      return A[i] + (A[i + 1] - A[i]) * (q - i);
    },
    zs = z1 - 0.04 * f;
  let xs = 0,
    yt = 9;
  {
    const a = at(L, zs),
      w = at(R, zs) - a;
    for (let i = 0; i <= 40; i++) {
      const x = a + w * (0.24 + (0.26 * i) / 40),
        y = oben(x, zs);
      if (y >= 0 && y < yt) {
        yt = y;
        xs = x;
      }
    }
  }
  /* Riemen: flaches Band entlang der Fussoberfläche */
  const ri = neu(),
    zr = jf.z + 0.03 * f;
  for (const e of [-1, 1]) {
    const xe = e < 0 ? at(L, zr) + 0.003 * f : at(R, zr) - 0.003 * f,
      M = 22,
      K = [];
    let innen = null;
    for (let i = 0; i <= M; i++) {
      const t = i / M,
        bo = Math.sin(t * Math.PI) * 0.01 * f * e,
        x = xs + (xe - xs) * Math.pow(t, 0.82) + bo * (1 - t),
        z = zs - 0.006 * f + (zr - zs + 0.006 * f) * Math.pow(t, 1.12);
      const y = oben(x, z);
      K.push(V3(x, y < 0 ? -1 : y, z));
    }
    {
      const y0 = Math.max(yt, 0.012 * f) + 0.003 * f;
      K[0].set(xs, y0, zs - 0.005 * f);
      for (let i = 1; i < 5; i++) if (K[i].y < y0) K[i].y = y0;
    }
    /* neben dem Fuss sauber zur Sohle hinunter */ let last = 0;
    for (let i = 0; i <= M; i++) if (K[i].y > 0.012 * f) last = i;
    for (let i = last + 1; i <= M; i++) {
      const t = (i - last) / (M - last);
      K[i].y = K[last].y * (1 - t) + 0.001;
    }
    for (let q = 0; q < 3; q++) {
      const c = K.map((v) => v.y);
      for (let i = 1; i < M; i++) {
        const g = (c[i - 1] + 2 * c[i] + c[i + 1]) / 4;
        K[i].y = i >= last ? g + (q ? 0 : 0.0015) : Math.max(c[i], g);
      }
    }
    const cu = new THREE.CatmullRomCurve3(K.map((v) => v.clone().add(V3(0, 0.0025 * f, 0)))),
      n = 30,
      o = ri.p.length / 3;
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        p = cu.getPoint(t),
        T_ = cu.getTangent(t),
        h = 0.004,
        gx = oben(p.x + h, p.z) - oben(p.x - h, p.z),
        gz = oben(p.x, p.z + h) - oben(p.x, p.z - h);
      let nn =
        t > 0.8 || Math.abs(gx) > 0.03 || Math.abs(gz) > 0.03 ? V3(e * (0.4 + t), 0.8, 0) : V3(-gx / (2 * h), 1, -gz / (2 * h));
      nn.addScaledVector(T_, -nn.dot(T_)).normalize();
      const S = V3().crossVectors(T_, nn).normalize(),
        w = (0.0042 + 0.005 * ss(0, 0.35, t)) * f,
        d = 0.0017 * f;
      for (const [a, c] of [
        [-1, -0.4],
        [-0.8, 1],
        [0.8, 1],
        [1, -0.4],
      ]) {
        const v = p
          .clone()
          .addScaledVector(S, a * w)
          .addScaledVector(nn, c * d);
        ri.p.push(v.x, v.y, v.z);
        ri.u.push(a, t * 6);
      }
    }
    for (let i = 0; i < n; i++)
      for (let c = 0; c < 4; c++) {
        const a = o + i * 4 + c,
          q = o + i * 4 + ((c + 1) % 4);
        ri.i.push(a, q, a + 4, q, q + 4, a + 4);
      }
  }
  /* Zehensteg */ {
    const o = ri.p.length / 3,
      yo = Math.max(yt, 0.012 * f) + 0.006 * f,
      h = 8;
    for (const y of [0, yo])
      for (let i = 0; i < h; i++) {
        const a = (i / h) * Math.PI * 2;
        ri.p.push(xs + Math.cos(a) * 0.0034 * f, y, zs - (y ? 0.005 * f : 0) + Math.sin(a) * 0.0044 * f);
        ri.u.push(0, 0);
      }
    for (let i = 0; i < h; i++) {
      const a = o + i,
        q = o + ((i + 1) % h);
      ri.i.push(a, a + h, q, q, a + h, q + h);
    }
  }
  return (FLIP[s] = {
    top: [fertig(top, 1), fertig(top, -1)],
    so: [fertig(so, 1), fertig(so, -1)],
    ri: [fertig(ri, 1), fertig(ri, -1)],
  });
}
/* Motiv ohne die aufgedruckten Riemen */
const FT = {},
  flipBild = (n) =>
    FT[n] ||
    (FT[n] = (() => {
      const t = canvasTex(256, 640, () => {});
      holBild('d-' + n).then((i) => {
        if (!i) return;
        const c = t.image,
          g = c.getContext('2d'),
          W = c.width,
          H = c.height,
          x = i.width / 198,
          y = i.height / 502;
        g.drawImage(i, 100 * x, 12 * y, 20 * x, 478 * y, 0, 0, W, H);
        g.drawImage(i, 14 * x, 0, 182 * x, i.height, 0, 0, W, H);
        g.drawImage(i, 122 * x, 128 * y, 12 * x, 238 * y, 0, (H * 128) / 502, W, (H * 238) / 502);
        t.needsUpdate = true;
      });
      return t;
    })());
