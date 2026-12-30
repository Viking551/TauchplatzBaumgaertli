/* Caps, Mützen und Beanies */
let KN = null;
const KAPN = () =>
  KN ||
  (KN = normalTex(128, 1.6, (x, y) => 0.5 + 0.5 * Math.sin((x + y) * Math.PI * 64) * 0.6 + 0.3 * noise(x * 60, y * 60, 60)));
/* Kopfbedeckungen: bemessen am Schädel */
const HUT = {
  cap(s, k) {
    /* Sechs-Panel-Cap: H Kronenhöhe, S = Punkt auf der Krone zu Winkel a (0 = vorne) und Höhe y */
    const g = new THREE.Group(),
      c = std(s.c, { roughness: 0.92, side: THREE.DoubleSide, normalMap: KAPN(), normalScale: new THREE.Vector2(0.3, 0.3) }),
      b = std(s.b || s.c, { roughness: 0.9, side: THREE.DoubleSide }),
      nd = std(new THREE.Color(s.c).lerp(new THREE.Color(isDark(s.c) ? '#ffffff' : '#000000'), 0.07), { roughness: 0.95 }),
      F = k.f,
      H = k.h * 1.03,
      X = k.x * 1.075,
      Z = k.z * 1.06;
    const rand = (a) => {
        const h = (1 - Math.cos(a)) / 2;
        return -0.004 * F - 0.04 * F * ss(0.12, 0.95, h);
      },
      S = (a, y, o = 0) => {
        const v = (1 + Math.cos(a)) / 2,
          n = 2.15 + 0.75 * v * v,
          q = Math.max(0, y) / H,
          r = Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, q), n)), 1 / n) * (y < 0 ? 1 + ((y * 1.1) / F) * (1 - v) : 1);
        return V3(Math.sin(a) * (X * r + o), y + o * (q > 0.6 ? q : 0), Math.cos(a) * (Z * r + o) + 0.004 * F * v);
      };
    {
      const U = 96,
        V = 22,
        P = [],
        I = [],
        uv = [];
      for (let u = 0; u <= U; u++) {
        const a = (u / U) * Math.PI * 2 - Math.PI,
          e = rand(a);
        for (let v = 0; v <= V; v++) {
          const t = v / V,
            y = t < 0.25 ? e * (1 - t / 0.25) : H * Math.sin((((t - 0.25) / 0.75) * Math.PI) / 2),
            na =
              Math.abs(((a / (Math.PI / 3) + 6) % 1) - 0.5) < 0.5
                ? Math.min((a / (Math.PI / 3) + 6) % 1, 1 - ((a / (Math.PI / 3) + 6) % 1))
                : 0,
            p = S(a, y, -0.0011 * F * Math.exp(-((na / 0.035) ** 2)));
          P.push(p.x, p.y, p.z);
          uv.push((u / U) * 10, t * 3);
        }
      }
      for (let u = 0; u < U; u++)
        for (let v = 0; v < V; v++) {
          const q = u * (V + 1) + v,
            w = q + V + 1;
          I.push(q, w, q + 1, w, w + 1, q + 1);
        }
      const m = new THREE.BufferGeometry();
      m.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      m.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      m.setIndex(I);
      m.computeVertexNormals();
      g.add(mesh(m, c));
    }
    /* Nähte beidseits jeder Panelkante, Ösen, Knopf */
    for (let q = 0; q < 6; q++) {
      const a = (q * Math.PI) / 3;
      for (const d of [-0.045, 0.045]) {
        const L = [];
        for (let i = 0; i <= 14; i++) {
          const y = (i / 14) * H * 0.985;
          L.push(S(a + d * (1 - (0.5 * i) / 14), y, 0.0002));
        }
        g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L), 18, 0.00055 * F, 4), nd));
      }
      const e = S(a + Math.PI / 6, H * 0.8, 0.0006),
        o = mesh(new THREE.TorusGeometry(0.0034 * F, 0.0011 * F, 6, 14), s.b && s.flat ? b : nd);
      o.position.copy(e);
      o.lookAt(e.clone().multiplyScalar(2));
      g.add(o);
    }
    const kn = mesh(ball(0.0085 * F, 16, 8), s.b && s.flat ? b : c, 0, H + 0.0005, 0.002);
    kn.scale.y = 0.5;
    g.add(kn);
    /* Randband innen und aussen, schliesst die Kante sauber ab */
    {
      const P = [],
        I = [],
        n = 96;
      for (let u = 0; u <= n; u++) {
        const a = (u / n) * Math.PI * 2 - Math.PI,
          e = rand(a);
        [
          [0, 0.013, 0.0009],
          [1, 0.001, 0.0016],
          [2, -0.0016, 0.0004],
          [3, -0.0012, -0.003],
          [4, 0.02, -0.005],
        ].forEach(([, y, o]) => {
          const p = S(a, e + y * F, o * F);
          P.push(p.x, e + y * F, p.z);
        });
      }
      for (let u = 0; u < n; u++)
        for (let v = 0; v < 4; v++) {
          const q = u * 5 + v,
            w = q + 5;
          I.push(q, q + 1, w, w, q + 1, w + 1);
        }
      const m = new THREE.BufferGeometry();
      m.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      m.setIndex(I);
      m.computeVertexNormals();
      g.add(mesh(m, std(s.c, { roughness: 0.95, side: THREE.DoubleSide })));
    }
    /* Schirm: beginnt genau an der Kante der Krone, mit Dicke und Steppnähten */
    {
      const A = 1.22,
        U = 40,
        V = 9,
        wo = (u, v) => {
          const a = ((u / U) * 2 - 1) * A,
            q = Math.cos(((a / A) * Math.PI) / 2),
            L = 0.076 * F * Math.pow(Math.max(0, q), 0.62),
            e = S(a, rand(a) + 0.003 * F, -0.0015 * F),
            x = e.x * (1 + 0.07 * v * q),
            z = e.z + L * v,
            w = x / (X * 1.02);
          return V3(
            x,
            e.y - (s.flat ? 0.006 : 0.019) * F * w * w * (0.25 + 0.75 * v) * (0.35 + q) - L * v * (s.flat ? 0.06 : 0.13),
            z,
          );
        },
        P = [],
        I = [];
      for (let u = 0; u <= U; u++) {
        for (let v = 0; v <= V; v++) {
          const p = wo(u, v / V);
          P.push(p.x, p.y + 0.0016 * F * (v === V ? 0.4 : 1), p.z);
        }
        for (let v = V; v >= 0; v--) {
          const p = wo(u, v / V);
          P.push(p.x, p.y - 0.0016 * F * (v === V ? 0.4 : 1), p.z);
        }
      }
      const W = 2 * (V + 1);
      for (let u = 0; u < U; u++)
        for (let v = 0; v < W - 1; v++) {
          const q = u * W + v,
            w = q + W;
          I.push(q, q + 1, w, w, q + 1, w + 1);
        }
      const m = new THREE.BufferGeometry();
      m.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      m.setIndex(I);
      m.computeVertexNormals();
      g.add(mesh(m, b));
      const nb = std(new THREE.Color(s.b || s.c).lerp(new THREE.Color(isDark(s.b || s.c) ? '#ffffff' : '#000000'), 0.07), {
        roughness: 0.95,
      });
      for (const v of [0.35, 0.6, 0.85]) {
        const L = [];
        for (let u = 2; u <= U - 2; u += 2) {
          const p = wo(u, v);
          p.y += 0.0021 * F;
          L.push(p);
        }
        g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L), 40, 0.0005 * F, 4), nb));
      }
    }
    const auf = (t, a0, y0, w, h) => {
        const n = new THREE.PlaneGeometry(1, 1, 14, 10),
          q = n.attributes.position;
        for (let i = 0; i < q.count; i++) {
          const p = S(a0 + (q.getX(i) * w) / Z, y0 + q.getY(i) * h, 0.0016 * F);
          q.setXYZ(i, p.x, p.y, p.z);
        }
        n.computeVertexNormals();
        g.add(
          new THREE.Mesh(
            n,
            std('#fff', { map: T(t), transparent: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }),
          ),
        );
      },
      Lw = k.x * (s.l === 'snap' ? 0.72 : 0.66);
    auf(s.l, s.a || 0, H * 0.46, Lw, Lw);
    if (s.pike) auf('pike', -1.62, H * 0.26, k.z * 0.62, k.x * 0.2);
    return g;
  },
  beanie(s, k) {
    /* vorne auf der Stirn, seitlich über die Ohren, hinten in den Nacken gezogen */
    const zieh = (geo, H) => {
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i);
        const a = Math.abs(Math.atan2(x / k.x, z / k.z)),
          q = 1 - Math.cos(Math.min(a, 2)),
          t = q - Math.log(1 + Math.exp((q - 0.96) * 9)) / 9 + 0.0 * q,
          u = Math.pow(clamp(1 - y / H), 1.3),
          h = ss(1.9, 2.8, a);
        y -= (0.086 * Math.max(0, t) + 0.006 * h) * k.f * u;
        const e = 1 - 0.13 * h * u;
        p.setXYZ(i, x * (1 + 0.012 * t * u), y, z * e);
      }
      geo.computeVertexNormals();
      /* Naht der Drehform schliessen */ const n = geo.attributes.normal,
        P = geo.parameters.points.length,
        S = geo.parameters.segments;
      for (let j = 0; j < P; j++) {
        const b = S * P + j,
          v = V3(n.getX(j) + n.getX(b), n.getY(j) + n.getY(b), n.getZ(j) + n.getZ(b)).normalize();
        n.setXYZ(j, v.x, v.y, v.z);
        n.setXYZ(b, v.x, v.y, v.z);
      }
      return geo;
    };
    const g = new THREE.Group(),
      rm = RIPP.clone();
    rm.repeat.set(9, 1);
    rm.needsUpdate = true;
    const c = std(s.c, { roughness: 1, normalMap: rm, normalScale: new THREE.Vector2(0.9, 0.9), side: THREE.DoubleSide }),
      pts = [
        [0.0, 1.13],
        [0.2, 1.12],
        [0.4, 1.07],
        [0.57, 0.98],
        [0.7, 0.88],
        [0.81, 0.76],
        [0.9, 0.62],
        [0.97, 0.46],
        [1.03, 0.3],
        [1.04, 0.15],
        [1.04, 0],
      ].map((q) => new THREE.Vector2(q[0], q[1])),
      m = mesh(zieh(new THREE.LatheGeometry(pts, 72, Math.PI).scale(k.x * 1.06, k.h * 1.02, k.z * 1.05), k.h * 1.16), c);
    g.add(m);
    const cf = mesh(
      zieh(
        new THREE.LatheGeometry(
          [
            [1.02, 0.03],
            [1.04, 0.0],
            [1.08, 0.005],
            [1.1, 0.05],
            [1.105, 0.18],
            [1.1, 0.32],
            [1.07, 0.365],
            [1.03, 0.36],
          ].map((q) => new THREE.Vector2(q[0], q[1])),
          72,
          Math.PI,
        ).scale(k.x * 1.065, k.h * 1.02, k.z * 1.055),
        k.h * 3,
      ),
      c,
    );
    cf.position.y = -0.006;
    g.add(cf);
    const w = s.l === 'flag' ? 0.65 : s.l === 'pike' ? 0.62 : 0.44,
      h = s.l === 'flag' ? 0.34 : s.l === 'pike' ? 0.2 : 0.42,
      a = new THREE.PlaneGeometry(1, 1, 10, 3),
      r = a.attributes.position;
    for (let i = 0; i < r.count; i++) {
      const t = r.getX(i) * w * 1.15,
        y = k.h * 0.18 + r.getY(i) * h * k.x;
      r.setXYZ(i, Math.sin(t) * k.x * 1.185, y, Math.cos(t) * k.z * 1.175);
    }
    a.computeVertexNormals();
    g.add(new THREE.Mesh(a, std('#fff', { map: T(s.l), transparent: true })));
    if (s.pom) {
      const pg = new THREE.IcosahedronGeometry(0.036 * k.f, 3),
        pp = pg.attributes.position;
      for (let i = 0; i < pp.count; i++) {
        const e = 0.86 + hash(i, 3) * 0.34;
        pp.setXYZ(i, pp.getX(i) * e, pp.getY(i) * e, pp.getZ(i) * e);
      }
      pg.computeVertexNormals();
      g.add(mesh(pg, std(new THREE.Color(s.c).multiplyScalar(0.7), { roughness: 1, envMapIntensity: 0.3 }), 0, k.h * 1.2, 0));
    }
    return g;
  },
};
const KOPF = {
  f: { x: 0.079, z: 0.098, h: 0.108, f: 1 },
  m: { x: 0.083, z: 0.104, h: 0.113, f: 1.05 },
  k: { x: 0.076, z: 0.094, h: 0.1, f: 0.9 },
};
