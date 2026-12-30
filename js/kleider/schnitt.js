/* Schnittmuster: schneidet die Kleider aus dem Körper */
/* Schnittmuster: arm = Ärmellänge, kurz = kürzer am Saum, off = Abstand zur Haut, glatt = Glättung,
   fit = [Weite an der Taille: 0 hauteng, 1 gerade geschnitten; Luft in Metern] */
const SCHNITT = {
  tjacke: { arm: 1.9, off: 0.017, weit: 1.02, glatt: 4, hals: 0.012 },
  those: { bein: 1.93, off: 0.015, glatt: 3, flare: 0.016 },
  tee: {
    hals: 0.024,
    arm: 0.72,
    kurz: 0.055,
    off: 0.006,
    fit: { m: [0.34, 0.009], f: [0.3, 0.008], k: [0.55, 0.009] },
    glatt: 3,
  },
  /* Oversize: gerade und weit geschnitten, lange breite Ärmel bis zum Ellbogen, tiefer Saum */
  otee: {
    hals: 0.022,
    arm: 1.0,
    kurz: 0.012,
    off: 0.009,
    fit: { m: [1.05, 0.036], f: [1.02, 0.029], k: [1, 0.024] },
    glatt: 5,
    aermel: 0.03,
  },
  polo: {
    arm: 0.66,
    kurz: 0.045,
    off: 0.007,
    fit: { m: [0.36, 0.01], f: [0.32, 0.009], k: [0.55, 0.01] },
    glatt: 3,
    hals: 0.004,
  },
  tank: {
    arm: -1,
    kurz: 0.05,
    off: 0.006,
    fit: { m: [0.34, 0.009], f: [0.28, 0.008], k: [0.5, 0.009] },
    glatt: 4,
    hals: 0.05,
    aus: 1,
  },
  pulli: { kurz: 0.07, arm: 1.97, off: 0.01, fit: { m: [0.5, 0.014], f: [0.46, 0.013], k: [0.65, 0.013] }, glatt: 6, hals: 0.03 },
  hoodie: {
    kurz: 0.06,
    arm: 1.97,
    off: 0.013,
    fit: { m: [0.62, 0.019], f: [0.56, 0.017], k: [0.75, 0.017] },
    glatt: 7,
    hals: -0.004,
  },
  rash: {
    arm: 1.95,
    kurz: 0.055,
    off: 0.0055,
    fit: { m: [0.2, 0.004], f: [0.18, 0.004], k: [0.3, 0.004] },
    glatt: 2,
    hals: 0.006,
  },
  bra: { arm: -1, off: 0.0065, weit: 0, glatt: 2, hals: 0.055, aus: 1, ab: 1 },
  badeanzug: { arm: -1, off: 0.0065, weit: 0, glatt: 2, hals: 0.06, aus: 1, body: 1 },
  leggings: { bein: 1.95, off: 0.004, glatt: 1 },
  jeans: { bein: 1.98, off: 0.006, glatt: 4, flare: 0.004 },
  hose: { bein: 1.99, off: 0.013, glatt: 5, flare: 0.037 },
  shorts: { bein: 0.72, off: 0.014, glatt: 5, flare: 0.03 },
  boxer: { bein: 0.46, off: 0.005, glatt: 2, flare: 0.003 },
};
const istTee = (k) => k === 'tee' || k === 'otee';
const GEW = {};
/* Umriss des Rumpfs ohne Arme: R(y, Winkel) = Radius der konvexen Hülle, über die Höhe geglättet */
const HUELLE = {};
function rumpfhuelle(s) {
  if (HUELLE[s]) return HUELLE[s];
  const m = mass(s),
    b = teil('koerper', s),
    cz = m.J('spine03').z,
    B = 48,
    y0 = m.saum - 0.03 * m.f,
    y1 = m.brust + 0.06 * m.f,
    N = 40,
    dy = (y1 - y0) / N,
    T = [];
  for (let k = 0; k <= N; k++) {
    const y = y0 + k * dy,
      A = [];
    for (let i = 0; i < b.n; i++) {
      if (Math.abs(b.pos[i * 3 + 1] - y) > 0.014) continue;
      let a = 0;
      for (let q = 0; q < 4; q++) if (ARM.includes(b.j[i * 4 + q])) a += b.w[i * 4 + q];
      if (a < 0.2) A.push([b.pos[i * 3], b.pos[i * 3 + 2] - cz]);
    }
    A.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const c = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]),
      halb = (L) => {
        const S = [];
        for (const v of L) {
          while (S.length > 1 && c(S[S.length - 2], S[S.length - 1], v) <= 0) S.pop();
          S.push(v);
        }
        S.pop();
        return S;
      },
      h = halb(A).concat(halb(A.reverse()));
    T.push(
      Array.from({ length: B }, (_, w) => {
        const dx = Math.cos((w / B) * Math.PI * 2),
          dz = Math.sin((w / B) * Math.PI * 2);
        let R = 0;
        h.forEach((p, i) => {
          const q = h[(i + 1) % h.length],
            ex = q[0] - p[0],
            ez = q[1] - p[1],
            D = dx * ez - dz * ex;
          if (Math.abs(D) < 1e-9) return;
          const u = (p[0] * ez - p[1] * ex) / D,
            v = (p[0] * dz - p[1] * dx) / D;
          if (u > 0 && v >= -0.001 && v <= 1.001) R = Math.max(R, u);
        });
        return R;
      }),
    );
  }
  for (let q = 0; q < 5; q++) {
    const c = T.map((z) => z.slice());
    for (let k = 0; k <= N; k++)
      for (let w = 0; w < B; w++) {
        const o = c[Math.min(N, k + 1)][w],
          u = c[Math.max(0, k - 1)][w];
        T[k][w] = c[k][w] * 0.4 + (o + u) * 0.2 + (c[k][(w + 1) % B] + c[k][(w + B - 1) % B]) * 0.1;
      }
  }
  const R = (y, a) => {
    const f = clamp((y - y0) / dy, 0, N - 1e-4),
      g = ((((a / (Math.PI * 2)) % 1) + 1) % 1) * B,
      k = Math.floor(f),
      w = Math.floor(g) % B,
      t = f - k,
      u = g - Math.floor(g),
      z = (q) => T[q][w] * (1 - u) + T[q][(w + 1) % B] * u;
    return z(k) * (1 - t) + z(k + 1) * t;
  };
  return (HUELLE[s] = { R });
}
/* Kleidungsstück aus der Stoffhülle schneiden */
function schneide(s, art, grob) {
  const key = s + art + (grob ? 'g' : '');
  if (GEW[key]) return GEW[key];
  const S = SCHNITT[art],
    m = mass(s),
    d = teil('stoff', s),
    bott = S.bein != null;
  /* Punkte zusammenfassen */
  let P = [],
    W = [],
    F = [];
  {
    const map = new Map();
    for (let i = 0; i < d.n; i++) {
      const g = d.g[i];
      if (!map.has(g)) {
        map.set(g, P.length);
        const w = new Float32Array(NB);
        for (let k = 0; k < 4; k++) w[d.j[i * 4 + k]] += d.w[i * 4 + k];
        P.push([d.pos[i * 3], d.pos[i * 3 + 1], d.pos[i * 3 + 2]]);
        W.push(w);
      }
    }
    for (let i = 0; i < d.idx.length; i += 3)
      F.push([map.get(d.g[d.idx[i]]), map.get(d.g[d.idx[i + 1]]), map.get(d.g[d.idx[i + 2]])]);
  }
  const aw = (w) => {
      let q = 0;
      for (const a of ARM) q += w[a];
      return q;
    },
    lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const clip = (f) => {
    const v = P.map((p, i) => f(p[0], p[1], p[2], W[i])),
      E = new Map(),
      cut = (a, b) => {
        const k = a < b ? a + '_' + b : b + '_' + a;
        if (E.has(k)) return E.get(k);
        const t = v[a] / (v[a] - v[b]);
        P.push(lerp(P[a], P[b], t));
        const w = new Float32Array(NB);
        for (let i = 0; i < NB; i++) w[i] = W[a][i] + (W[b][i] - W[a][i]) * t;
        W.push(w);
        E.set(k, P.length - 1);
        return P.length - 1;
      },
      N = [];
    for (const t of F) {
      const i = t.map((a) => v[a] >= 0);
      const c = i.filter(Boolean).length;
      if (c === 3) N.push(t);
      else if (c) {
        const o = [];
        for (let k = 0; k < 3; k++) {
          const a = t[k],
            b = t[(k + 1) % 3];
          if (i[k]) o.push(a);
          if (i[k] !== i[(k + 1) % 3]) o.push(cut(a, b));
        }
        for (let k = 1; k < o.length - 1; k++) N.push([o[0], o[k], o[k + 1]]);
      }
    }
    F = N;
  };
  const nor = () => {
    const N = P.map(() => [0, 0, 0]);
    for (const [a, b, c] of F) {
      const A = P[a],
        B = P[b],
        C = P[c],
        u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]],
        v = [C[0] - A[0], C[1] - A[1], C[2] - A[2]],
        n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      for (const q of [a, b, c]) for (let k = 0; k < 3; k++) N[q][k] += n[k];
    }
    return N.map((n) => {
      const l = Math.hypot(...n) || 1;
      return n.map((x) => x / l);
    });
  };
  /* Umfang des Rumpfs je Höhe als konvexe Hülle, für den Stoffschlauch unterhalb der Taille */
  const schl = istTee(art),
    saum = m.saum + (S.kurz || 0) * m.f,
    yc = m.bund + 0.035 * m.f,
    czz = m.J('spine03').z,
    hr = [];
  if (schl) {
    for (let k = 0; k <= 16; k++) {
      const y = yc - ((yc - saum) * k) / 16,
        A = [];
      P.forEach((p, i) => {
        if (Math.abs(p[1] - y) < 0.016 && aw(W[i]) < 0.1) A.push([p[0], p[2] - czz]);
      });
      A.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const c = (o, x, q) => (x[0] - o[0]) * (q[1] - o[1]) - (x[1] - o[1]) * (q[0] - o[0]),
        h = (l) => {
          const S = [];
          for (const v of l) {
            while (S.length > 1 && c(S[S.length - 2], S[S.length - 1], v) <= 0) S.pop();
            S.push(v);
          }
          S.pop();
          return S;
        };
      hr.push(h(A).concat(h(A.reverse())));
    }
  }
  const hrad = (k, a) => {
    const h = hr[k],
      dx = Math.cos(a),
      dz = Math.sin(a);
    let R = 0;
    for (let i = 0; i < h.length; i++) {
      const p = h[i],
        q = h[(i + 1) % h.length],
        ex = q[0] - p[0],
        ez = q[1] - p[1],
        D = dx * ez - dz * ex;
      if (Math.abs(D) < 1e-9) continue;
      const u = (p[0] * ez - p[1] * ex) / D,
        w = (p[0] * dz - p[1] * dx) / D;
      if (u > 0 && w >= -0.001 && w <= 1.001) R = Math.max(R, u);
    }
    return R;
  };
  if (bott) {
    clip((x, y) => m.bund - y);
    clip((x, y) => S.bein - beinT(m, y));
    clip((x, y, z, w) => 0.5 - aw(w));
  } else {
    if (S.body) {
      clip((x, y) => y - (m.schritt - 0.02));
      clip((x, y) => y - (m.schritt - 0.004 + Math.max(0, Math.abs(x) - 0.04 * m.f) * 0.62));
    } else clip((x, y) => y - (schl ? yc : S.ab ? m.brust - 0.105 * m.f : m.saum + (S.kurz || 0) * m.f));
    if (S.arm > 0) clip((x, y, z, w) => S.arm - armT(m, x, y, z, aw(w)));
    else {
      /* Träger: innen xi, aussen xo, darunter bis unter die Achsel geschlossen */ const xo =
          (art === 'tank' ? 0.118 : 0.104) * m.f,
        xi = (art === 'tank' ? 0.066 : 0.064) * m.f,
        ya = m.brust + 0.105 * m.f,
        yb = m.brust + 0.035 * m.f;
      clip((x, y, z, w) => 0.5 + 0.3 * ss(yb - 0.02, yb + 0.03, y) - aw(w));
      const xs = m.A[0][0].x * 0.86;
      clip((x, y) => xo + (xs - xo) * ss(ya, yb - 0.015 * m.f, y) + 0.2 * ss(yb - 0.02 * m.f, yb - 0.07 * m.f, y) - Math.abs(x));
      clip((x, y, z) =>
        Math.max(
          (Math.abs(x) - xi) * 1.2,
          m.brust +
            (z > m.hz ? (art === 'tank' ? 0.062 : 0.052) : art === 'tank' ? 0.09 : art === 'badeanzug' ? -0.17 : 0.05) * m.f -
            y,
        ),
      );
    }
    if (S.arm > 0) clip((x, y, z) => halsF(m, x, y, z, S.hals || 0, 0));
  }
  /* Oberteile hängen am Becken und nicht an den Beinen, damit der Saum beim Gehen ruhig bleibt */
  if (!bott && !S.body) {
    const l = BI['upperleg.L'],
      r = BI['upperleg.R'];
    W.forEach((w, i) => {
      const t = w[l] + w[r];
      if (t <= 0) return;
      const a = ss(-0.075 * m.f, 0.075 * m.f, P[i][0]),
        b = t * 0.28;
      w[l] = b * a;
      w[r] = b * (1 - a);
      w[0] += t - b;
    });
  }
  /* einmal verfeinern */
  if (!grob) {
    const E = new Map(),
      N = [],
      mid = (a, b) => {
        const k = a < b ? a * 1e5 + b : b * 1e5 + a;
        if (E.has(k)) return E.get(k);
        P.push(lerp(P[a], P[b], 0.5));
        const w = new Float32Array(NB);
        for (let i = 0; i < NB; i++) w[i] = (W[a][i] + W[b][i]) / 2;
        W.push(w);
        E.set(k, P.length - 1);
        return P.length - 1;
      };
    for (const [a, b, c] of F) {
      const x = mid(a, b),
        y = mid(b, c),
        z = mid(c, a);
      N.push([a, x, z], [x, b, y], [z, y, c], [x, y, z]);
    }
    F = N;
  }
  {
    const used = new Map(),
      NP = [],
      NW = [];
    F = F.map((t) =>
      t.map((a) => {
        if (!used.has(a)) {
          used.set(a, NP.length);
          NP.push(P[a]);
          NW.push(W[a]);
        }
        return used.get(a);
      }),
    );
    P = NP;
    W = NW;
  }
  if (schl) {
    const c = new Map(),
      nx = new Map();
    for (const t of F)
      for (let k = 0; k < 3; k++) {
        const a = t[k],
          b = t[(k + 1) % 3],
          q = a < b ? a * 1e5 + b : b * 1e5 + a;
        c.set(q, (c.get(q) || 0) + 1);
      }
    for (const t of F)
      for (let k = 0; k < 3; k++) {
        const a = t[k],
          b = t[(k + 1) % 3],
          q = a < b ? a * 1e5 + b : b * 1e5 + a;
        if (c.get(q) === 1 && Math.abs(P[a][1] - yc) < 1e-4 && Math.abs(P[b][1] - yc) < 1e-4) nx.set(a, b);
      }
    const o = [...nx.keys()][0],
      ring = [o];
    for (let v = nx.get(o); v !== o && v != null && ring.length < 900; v = nx.get(v)) ring.push(v);
    const n = ring.length,
      RO = grob ? 5 : 14,
      l = BI['upperleg.L'],
      re = BI['upperleg.R'];
    /* Säulen gleichmässig um den Körper verteilen */ const w0 = ring.map((v) => Math.atan2(P[v][2] - czz, P[v][0])),
      rg = ring.map((v) => Math.hypot(P[v][0], P[v][2] - czz)),
      wd = (a, b) => ((((b - a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
    let ges = 0;
    for (let i = 0; i < n; i++) ges += wd(w0[i], w0[(i + 1) % n]);
    const sg = Math.sign(ges);
    let vor = ring;
    for (let k = 1; k <= RO; k++) {
      const t = k / RO,
        y = yc - (yc - saum) * t,
        h = t * 16,
        h0 = Math.min(15, Math.floor(h)),
        neu = [];
      for (let i = 0; i < n; i++) {
        const gl = w0[0] + (sg * Math.PI * 2 * i) / n,
          a = w0[i] + wd(w0[i], gl) * ss(0, 0.8, t),
          R = hrad(h0, a) * (1 - h + h0) + hrad(h0 + 1, a) * (h - h0),
          q = ss(0, 0.35, t),
          r_ = rg[i] * (1 - q) + Math.max(R, rg[i] * 0.9) * q;
        P.push([Math.cos(a) * r_, y, czz + Math.sin(a) * r_]);
        const w = new Float32Array(NB),
          b = ss(-0.075 * m.f, 0.075 * m.f, Math.cos(a) * r_),
          g = W[ring[i]],
          T_ = ss(0, 0.7, t);
        for (let j = 0; j < NB; j++) w[j] = g[j] * (1 - T_);
        w[0] += T_ * (1 - 0.28 * t);
        w[l] += T_ * 0.28 * t * b;
        w[re] += T_ * 0.28 * t * (1 - b);
        W.push(w);
        neu.push(P.length - 1);
      }
      for (let i = 0; i < n; i++) {
        const a = vor[i],
          b = vor[(i + 1) % n],
          d = neu[i],
          e = neu[(i + 1) % n];
        F.push([b, a, d], [b, d, e]);
      }
      vor = neu;
    }
  }
  /* Nachbarn und Rand */
  const nb = P.map(() => new Set()),
    ec = new Map();
  for (const t of F)
    for (let k = 0; k < 3; k++) {
      const a = t[k],
        b = t[(k + 1) % 3];
      nb[a].add(b);
      nb[b].add(a);
      const q = a < b ? a * 1e5 + b : b * 1e5 + a;
      ec.set(q, (ec.get(q) || 0) + 1);
    }
  const rand = new Uint8Array(P.length);
  for (const [q, c] of ec)
    if (c === 1) {
      rand[Math.floor(q / 1e5)] = 1;
      rand[q % 1e5] = 1;
    }
  const rn = P.map((_, i) =>
    rand[i] ? [...nb[i]].filter((b) => rand[b] && ec.get(i < b ? i * 1e5 + b : b * 1e5 + i) === 1) : null,
  );
  let N = nor();
  P = P.map((p, i) =>
    p.map((v, k) => v + N[i][k] * S.off * m.f * (bott ? 0.3 + 0.7 * ss(m.saum + 0.03, m.saum - 0.09 * m.f, p[1]) : 1)),
  );
  /* Fall des Stoffs: unterhalb der Brust gerade herunter */
  if (S.weit) {
    const B = 36,
      R = new Float32Array(B),
      cz = m.J('spine03').z,
      ang = (x, z) => ((Math.atan2(z - cz, x) / (Math.PI * 2) + 1) % 1) * B;
    P.forEach((p, i) => {
      if (aw(W[i]) < 0.15 && p[1] < m.brust + 0.05 * m.f) {
        const a = Math.floor(ang(p[0], p[2])) % B;
        R[a] = Math.max(R[a], Math.hypot(p[0], p[2] - cz));
      }
    });
    for (let q = 0; q < 4; q++) {
      const c = R.slice();
      for (let i = 0; i < B; i++) R[i] = (c[i] * 2 + c[(i + 1) % B] + c[(i + B - 1) % B]) / 4;
    }
    P.forEach((p, i) => {
      const t = ss(m.brust + 0.02, m.brust - 0.07 * m.f, p[1]) * (1 - ss(0.1, 0.4, aw(W[i])));
      if (t <= 0) return;
      const a = ang(p[0], p[2]),
        i0 = Math.floor(a) % B,
        f = a - Math.floor(a),
        r = (R[i0] * (1 - f) + R[(i0 + 1) % B] * f) * S.weit * (1 - 0.05 * ss(m.brust, m.saum, p[1])),
        l = Math.hypot(p[0], p[2] - cz) || 1e-4;
      if (l < r) {
        const k = 1 + (r / l - 1) * t * 0.92;
        p[0] *= k;
        p[2] = cz + (p[2] - cz) * k;
      }
    });
  }
  /* Auf Figur geschnitten: Querschnitte des Körpers als Hülle, dazwischen fällt der Stoff je nach Weite gerader */
  const taille = () => {
    const [k, luft] = S.fit[s],
      { R } = rumpfhuelle(s),
      cz = m.J('spine03').z,
      ob = m.brust - 0.005 * m.f;
    P.forEach((p, i) => {
      const t = ss(m.brust + 0.045 * m.f, m.brust - 0.045 * m.f, p[1]) * (1 - ss(0.08, 0.38, aw(W[i])));
      if (t <= 0) return;
      const a = Math.atan2(p[2] - cz, p[0]),
        h = R(p[1], a),
        u = clamp((ob - p[1]) / (ob - saum)),
        gerade = R(ob, a) * (1 - u) + R(saum, a) * u,
        z = h + k * Math.max(0, gerade - h) + (luft + (0.005 + 0.013 * Math.max(0, Math.sin(a))) * u * u) * m.f,
        l = Math.hypot(p[0], p[2] - cz) || 1e-4,
        f = 1 + (z / l - 1) * t;
      p[0] *= f;
      p[2] = cz + (p[2] - cz) * f;
    });
  };
  if (S.fit) taille();
  if (S.flare)
    P.forEach((p, i) => {
      const t = clamp(beinT(m, p[1]) / S.bein);
      if (t <= 0) return;
      const L = p[0] > 0 ? 'L' : 'R',
        h = m.J('upperleg.' + L),
        k = m.J('lowerleg.' + L),
        f = m.J('foot.' + L),
        q = beinT(m, p[1]),
        c = q < 1 ? lerp([h.x, h.z], [k.x, k.z], clamp(q)) : lerp([k.x, k.z], [f.x, f.z], clamp(q - 1)),
        dx = p[0] - c[0],
        dz = p[2] - c[1],
        l = Math.hypot(dx, dz) || 1,
        e = S.flare * m.f * ss(0.0, 0.6, Math.max(0, m.saum + 0.0 - p[1]) / (0.16 * m.f)) * (0.5 + 0.5 * t);
      p[0] += (dx / l) * e;
      p[2] += (dz / l) * e;
      if (Math.sign(p[0]) !== (L === 'L' ? 1 : -1)) p[0] = (L === 'L' ? 1 : -1) * 0.002;
    });
  for (let q = 0; q < (grob ? Math.min(2, S.glatt) : S.glatt); q++) {
    const c = P.map((p) => p.slice());
    for (let i = 0; i < P.length; i++) {
      const n = rand[i] ? rn[i] : [...nb[i]];
      if (!n || !n.length) continue;
      const a = [0, 0, 0];
      for (const b of n) for (let k = 0; k < 3; k++) a[k] += c[b][k] / n.length;
      const f = rand[i] ? 0.5 : 0.55;
      for (let k = 0; k < 3; k++) P[i][k] = c[i][k] + (a[k] - c[i][k]) * f;
    }
  }
  if (S.fit) taille();
  /* Ärmelsaum glätten, ohne dass er enger wird */
  if (S.fit && S.arm > 0)
    for (const e of [1, -1]) {
      const R = P.map((p, i) => i).filter((i) => rand[i] && rn[i].length === 2 && aw(W[i]) > 0.6 && P[i][0] * e > 0),
        mitte = () => [0, 1, 2].map((k) => R.reduce((q, i) => q + P[i][k], 0) / R.length),
        weite = (c) => R.reduce((q, i) => q + Math.hypot(P[i][0] - c[0], P[i][1] - c[1], P[i][2] - c[2]), 0) / R.length,
        w0 = weite(mitte());
      for (let q = 0; q < 12; q++) {
        const c = P.map((p) => p.slice());
        for (const i of R) for (let k = 0; k < 3; k++) P[i][k] = c[i][k] * 0.5 + (c[rn[i][0]][k] + c[rn[i][1]][k]) * 0.25;
      }
      const c = mitte(),
        f = (w0 / weite(c)) * 1.02;
      for (const i of R) for (let k = 0; k < 3; k++) P[i][k] = c[k] + (P[i][k] - c[k]) * f;
    }
  if (S.aus)
    for (let q = 0; q < 9; q++) {
      const c = P.map((p) => p.slice());
      for (let i = 0; i < P.length; i++)
        if (rand[i] && rn[i].length === 2 && P[i][1] > m.brust - 0.05 * m.f)
          for (let k = 0; k < 3; k++) P[i][k] = c[i][k] * 0.5 + (c[rn[i][0]][k] + c[rn[i][1]][k]) * 0.25;
    }
  /* Träger liegen auf der Schulter auf und bewegen sich mit ihr */
  if (S.aus) {
    const b = teil('koerper', s),
      K = [];
    for (let i = 0; i < b.n; i++)
      if (b.pos[i * 3 + 1] > m.brust + 0.02 * m.f && b.pos[i * 3 + 1] < m.hals + 0.05 * m.f) K.push(i);
    P.forEach((p, i) => {
      const t = ss(m.brust + 0.05 * m.f, m.brust + 0.1 * m.f, p[1]);
      if (t <= 0) return;
      const L = [];
      for (const v of K) {
        const d = Math.hypot(b.pos[v * 3] - p[0], b.pos[v * 3 + 1] - p[1], b.pos[v * 3 + 2] - p[2]);
        if (d < 0.05) L.push([d, v]);
      }
      L.sort((x, y) => x[0] - y[0]);
      if (!L.length) return;
      const nah = L.slice(0, 4),
        su = nah.reduce((q, [d]) => q + 1 / (d + 0.002), 0),
        c = [0, 0, 0],
        w = new Float32Array(NB);
      for (const [d, v] of nah) {
        const g = 1 / (d + 0.002) / su;
        for (let k = 0; k < 3; k++) c[k] += b.pos[v * 3 + k] * g;
        for (let k = 0; k < 4; k++) w[b.j[v * 4 + k]] += b.w[v * 4 + k] * g;
      }
      const l = Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) || 1e-4,
        f = 1 - t * (1 - Math.min(1, 0.0085 / l));
      for (let k = 0; k < 3; k++) p[k] = c[k] + (p[k] - c[k]) * f;
      for (let k = 0; k < NB; k++) W[i][k] += (w[k] - W[i][k]) * t;
    });
    for (let q = 0; q < 10; q++) {
      const c = P.map((p) => p.slice()),
        d = W.map((w) => w.slice());
      P.forEach((p, i) => {
        if (p[1] < m.brust + 0.045 * m.f) return;
        const n = rand[i] ? rn[i] : [...nb[i]];
        if (n.length < 2) return;
        for (let k = 0; k < 3; k++) p[k] = c[i][k] * 0.5 + (0.5 * n.reduce((z, v) => z + c[v][k], 0)) / n.length;
        for (let k = 0; k < NB; k++) W[i][k] = d[i][k] * 0.5 + (0.5 * n.reduce((z, v) => z + d[v][k], 0)) / n.length;
      });
    }
  }
  /* Saum steht vorne leicht ab, damit der Oberschenkel darunter Platz hat */
  if (!bott && !S.body && !S.ab && S.weit)
    P.forEach((p, i) => {
      if (aw(W[i]) < 0.2) {
        const y0 = m.saum + (S.kurz || 0) * m.f,
          t = ss(y0 + 0.13 * m.f, y0, p[1]) * ss(-0.02, 0.06, p[2]);
        p[2] += 0.022 * m.f * t;
        p[0] *= 1 + 0.05 * t;
      }
    });
  /* Schulterkugel flacher: der Ärmel folgt dem Arm statt sich zu wölben */
  if (S.fit && S.arm > 0) {
    const rund = { m: 0.09, f: 0.15, k: 0.12 }[s];
    P.forEach((p, i) => {
      const w = aw(W[i]);
      if (w < 0.12) return;
      const [a, b] = m.A[p[0] > 0 ? 0 : 1],
        d = [b.x - a.x, b.y - a.y, b.z - a.z],
        t = ((p[0] - a.x) * d[0] + (p[1] - a.y) * d[1] + (p[2] - a.z) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2),
        k = rund * ss(-0.45, 0, t) * (1 - ss(0.4, 0.85, t)) * ss(0.12, 0.5, w);
      for (let q = 0; q < 3; q++) p[q] += ([a.x, a.y, a.z][q] + d[q] * t - p[q]) * k;
    });
  }
  /* bequeme Weite an Ärmeln */
  if (istTee(art) || art === 'polo' || art === 'hoodie' || art === 'pulli' || art === 'tjacke') {
    N = nor();
    P.forEach((p, i) => {
      const t = armT(m, p[0], p[1], p[2], aw(W[i])),
        e =
          istTee(art) || art === 'polo'
            ? (S.aermel || 0.0055) * ss(S.aermel ? -0.1 : 0.2, S.aermel ? 0.75 : 0.65, t)
            : (art === 'tjacke' ? 0.012 : 0.009) * ss(0.3, 1.2, t) * (1 - ss(1.75, 1.95, t));
      for (let k = 0; k < 3; k++) p[k] += N[i][k] * e * m.f;
    });
  }
  N = nor();
  /* Rand am Halsausschnitt für das Rippbündchen */
  let kragen = null;
  if (istTee(art) || art === 'pulli') {
    const L = [];
    for (let i = 0; i < P.length; i++)
      if (rand[i] && aw(W[i]) < 0.45 && P[i][1] > m.brust + 0.02 && Math.abs(P[i][0]) < 0.13 * m.f)
        L.push([Math.atan2(P[i][0], P[i][2] - m.hz), P[i], N[i]]);
    L.sort((a, b) => a[0] - b[0]);
    const n = 56;
    kragen = Array.from({ length: n }, (_, k) => {
      const a = ((k / n) * 2 - 1) * Math.PI,
        s = [0, 0, 0, 0, 0, 0];
      let w = 0;
      for (const [b, p, q] of L) {
        let d = Math.abs(a - b);
        d = Math.min(d, Math.PI * 2 - d);
        const e = Math.exp(-((d / 0.13) ** 2)) + 1e-9;
        w += e;
        for (let c = 0; c < 3; c++) {
          s[c] += p[c] * e;
          s[c + 3] += q[c] * e;
        }
      }
      return s.map((x) => x / w);
    });
    for (let q = 0; q < 14; q++) {
      const c = kragen.map((x) => x.slice());
      for (let k = 0; k < n; k++)
        for (let e = 0; e < 6; e++) kragen[k][e] = c[k][e] * 0.5 + (c[(k + 1) % n][e] + c[(k + n - 1) % n][e]) * 0.25;
    }
    for (const [a, p, q] of L) {
      const f = ((a / Math.PI + 1) / 2) * n,
        i0 = Math.floor(f),
        t = f - i0,
        A = kragen[i0 % n],
        B = kragen[(i0 + 1) % n];
      const c = [0, 1, 2].map((k) => A[k] + (B[k] - A[k]) * t),
        l = Math.hypot(c[0], c[2] - m.hz) || 1;
      p[0] = c[0] * (1 + 0.0015 / l) - q[0] * 0.0025;
      p[1] = c[1] - 0.003 * m.f;
      p[2] = m.hz + (c[2] - m.hz) * (1 + 0.0015 / l) - q[2] * 0.0025;
    }
  }
  /* Vorder- und Rückseite flach aufteilen: links vorne, rechts hinten */
  const Y0 = bott ? beinY(m, S.bein) - 0.01 : S.ab ? m.brust - 0.14 * m.f : S.body ? m.schritt - 0.03 : m.saum - 0.01,
    Y1 = bott ? m.bund + 0.01 : m.hals + 0.09 * m.f,
    X = bott ? 0.34 * m.f : 0.36 * m.f,
    out = { pos: [], nor: [], uv: [], j: [], w: [], idx: [] },
    ix = new Map(),
    add = (a, b) => {
      const k = a * 2 + b;
      if (ix.has(k)) return ix.get(k);
      const p = P[a],
        n = N[a],
        i = out.pos.length / 3;
      out.pos.push(...p);
      out.nor.push(...n);
      const at = bott ? 0 : armT(m, p[0], p[1], p[2], aw(W[a])),
        px = clamp(((b ? -p[0] : p[0]) / X) * 0.5 + 0.5, 0.004, 0.996);
      out.uv.push(px * 0.5 + (b ? 0.5 : 0), clamp((p[1] - Y0) / (Y1 - Y0), 0.002, 0.998));
      const o = [...W[a]]
          .map((v, q) => [v, q])
          .sort((x, y) => y[0] - x[0])
          .slice(0, 4),
        sum = o.reduce((q, v) => q + v[0], 0) || 1;
      for (const [v, q] of o) {
        out.j.push(q);
        out.w.push(v / sum);
      }
      ix.set(k, i);
      return i;
    };
  for (const t of F) {
    const b = N[t[0]][2] + N[t[1]][2] + N[t[2]][2] < 0 ? 1 : 0;
    out.idx.push(...t.map((a) => add(a, b)));
  }
  const g = new THREE.BufferGeometry();
  for (const [n, k, c, A] of [
    ['position', 'pos', 3, Float32Array],
    ['normal', 'nor', 3, Float32Array],
    ['uv', 'uv', 2, Float32Array],
    ['skinIndex', 'j', 4, Uint8Array],
    ['skinWeight', 'w', 4, Float32Array],
  ])
    g.setAttribute(n, new THREE.BufferAttribute(new A(out[k]), c));
  g.setIndex(out.idx);
  return (GEW[key] = { g, Y0, Y1, X, m, S, kragen });
}
