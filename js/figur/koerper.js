/* Körper: Daten entpacken und vermessen */
/* Daten entpacken */
const raw = (s) => {
    const b = atob(s),
      a = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    return a.buffer;
  },
  BI = Object.fromEntries(MENSCH.bones.map((b, i) => [b.replace('neck01', 'neck').replace(/01(?=\.)|1-1/, ''), i])),
  NB = MENSCH.bones.length,
  TEIL = {};
/* Hände: entspannt für alle, dazu Griff und flache Hand als Verformung */
const hand_ = (s, n) => {
  const H = HAND[s],
    i = new Uint16Array(raw(H.n)),
    d = new Int16Array(raw(H[n]));
  return [i, d];
};
const HM = {},
  handMorph = (s) => {
    if (HM[s]) return HM[s];
    const d = teil('koerper', s);
    d.nor = d.nor || normals(d.pos, d.idx, d.g);
    const mk = (n, sg) => {
        const [i, q] = hand_(s, n),
          P = new Float32Array(d.pos.length),
          Z = new Float32Array(d.pos);
        i.forEach((v, k) => {
          if (d.pos[v * 3] * sg > 0)
            for (let c = 0; c < 3; c++) {
              P[v * 3 + c] = q[k * 3 + c] / 10000;
              Z[v * 3 + c] += P[v * 3 + c];
            }
        });
        const N = normals(Z, d.idx, d.g);
        for (let k = 0; k < N.length; k++)
          N[k] = P[Math.floor(k / 3) * 3] || P[Math.floor(k / 3) * 3 + 1] || P[Math.floor(k / 3) * 3 + 2] ? N[k] - d.nor[k] : 0;
        return [P, N];
      },
      A = [mk('griff', -1), mk('flach', -1), mk('flach', 1), mk('halt', 1)];
    return (HM[s] = A);
  };
const teil = (name, s) => {
  const k = name + s;
  if (TEIL[k]) return TEIL[k];
  const m = MENSCH.M[name],
    p = new Int16Array(raw(m.p[s])),
    pos = new Float32Array(p.length);
  for (let i = 0; i < p.length; i++) pos[i] = p[i] / 10000;
  if (name === 'koerper') {
    const [a, d] = hand_(s, 'ruhe');
    a.forEach((v, i) => {
      for (let c = 0; c < 3; c++) pos[v * 3 + c] += d[i * 3 + c] / 10000;
    });
  }
  const uv = new Uint16Array(raw(m.uv)),
    U = new Float32Array(uv.length);
  for (let i = 0; i < uv.length; i++) U[i] = uv[i] / 65535;
  const w = new Uint8Array(raw(m.w)),
    q = new Float32Array(w.length);
  for (let i = 0; i < w.length; i++) q[i] = w[i] / 255;
  return (TEIL[k] = {
    n: m.n,
    pos,
    uv: U,
    idx: new Uint16Array(raw(m.i)),
    j: new Uint8Array(raw(m.j)),
    w: q,
    g: new Uint16Array(raw(m.g)),
    s,
  });
};
const normals = (pos, idx, g) => {
  const n = pos.length / 3,
    N = new Float32Array(pos.length),
    G = new Float32Array(pos.length);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3,
      b = idx[i + 1] * 3,
      c = idx[i + 2] * 3,
      ux = pos[b] - pos[a],
      uy = pos[b + 1] - pos[a + 1],
      uz = pos[b + 2] - pos[a + 2],
      vx = pos[c] - pos[a],
      vy = pos[c + 1] - pos[a + 1],
      vz = pos[c + 2] - pos[a + 2],
      x = uy * vz - uz * vy,
      y = uz * vx - ux * vz,
      z = ux * vy - uy * vx;
    for (const q of [idx[i], idx[i + 1], idx[i + 2]]) {
      const k = (g ? g[q] : q) * 3;
      G[k] += x;
      G[k + 1] += y;
      G[k + 2] += z;
    }
  }
  for (let i = 0; i < n; i++) {
    const k = (g ? g[i] : i) * 3,
      l = Math.hypot(G[k], G[k + 1], G[k + 2]) || 1;
    N[i * 3] = G[k] / l;
    N[i * 3 + 1] = G[k + 1] / l;
    N[i * 3 + 2] = G[k + 2] / l;
  }
  return N;
};
const geoOf = (d, idx = d.idx) => {
  const g = new THREE.BufferGeometry();
  d.nor = d.nor || normals(d.pos, d.idx, d.g);
  g.setAttribute('position', new THREE.BufferAttribute(d.pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(d.nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(d.uv, 2));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(d.j, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(d.w, 4));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
};

/* Masse je Figur */
const MASS = {};
const mass = (s) => {
  if (MASS[s]) return MASS[s];
  const J = MENSCH.joints[s],
    j = (n) => V3(...J[BI[n]]),
    d = teil('stoff', s);
  let cr = 9;
  for (let i = 0; i < d.n; i++) if (Math.abs(d.pos[i * 3]) < 0.012 && d.pos[i * 3 + 1] < cr) cr = d.pos[i * 3 + 1];
  const m = {
    J: j,
    hip: j('upperleg.L').y,
    knie: j('lowerleg.L').y,
    fuss: j('foot.L').y,
    schritt: cr,
    hals: j('neck').y,
    hz: j('neck').z,
    brust: j('upperarm.L').y - 0.09 * (s === 'k' ? 0.7 : 1),
    A: ['L', 'R'].map((q) => [j('upperarm.' + q), j('lowerarm.' + q), j('wrist.' + q)]),
    f: s === 'k' ? 0.72 : s === 'f' ? 0.95 : 1,
    top: MENSCH.kopf[s].top,
  };
  m.saum = cr + 0.02 * m.f;
  m.bund = cr + 0.165 * m.f;
  m.K = (m.hals + 0.02 - m.saum) / 0.81;
  return (MASS[s] = m);
};
/* armT: 0 Schulter, 1 Ellbogen, 2 Handgelenk; beinT: 0 Hüfte, 1 Knie, 2 Knöchel */
const armT = (m, x, y, z, aw) => {
  if (aw < 0.12) return 0;
  const [a, b, c] = m.A[x > 0 ? 0 : 1],
    dx = b.x - a.x,
    dy = b.y - a.y,
    dz = b.z - a.z,
    t = ((x - a.x) * dx + (y - a.y) * dy + (z - a.z) * dz) / (dx * dx + dy * dy + dz * dz);
  const ex = c.x - b.x,
    ey = c.y - b.y,
    ez = c.z - b.z,
    u = ((x - b.x) * ex + (y - b.y) * ey + (z - b.z) * ez) / (ex * ex + ey * ey + ez * ez);
  return (u > 0 ? 1 + u : Math.min(1, t)) * clamp((aw - 0.12) / 0.4);
};
const beinT = (m, y) => (y > m.knie ? (m.hip - y) / (m.hip - m.knie) : 1 + (m.knie - y) / (m.knie - m.fuss));
const ARM = [BI['upperarm.L'], BI['lowerarm.L'], BI['wrist.L'], BI['upperarm.R'], BI['lowerarm.R'], BI['wrist.R']],
  armW = (d, i) => {
    let s = 0;
    for (let k = 0; k < 4; k++) if (ARM.includes(d.j[i * 4 + k])) s += d.w[i * 4 + k];
    return s;
  };
const halsF = (m, x, y, z, t = 0, weit = 0) => m.hals + (0.034 - t) * m.f - (z - m.hz) * (0.5 + weit) - y;
