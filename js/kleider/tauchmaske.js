/* Die 5bar-Tauchmaske: zwei runde Gläser, weicher Silikonkörper, Logo auf der Stirn und am Band.
   Eigener Entwurf. Mitte zwischen den Gläsern = 0, oben = +y, vorne = +z */
const MASKE = {
  rahmen: '#15191b',
  silikon: '#101315',
  akzent: '#1c8b8b',
};
function baueMaske(f, kf) {
  const G = new THREE.Group(),
    k = f < 0.9 ? 0.86 : 1,
    /* die Maske folgt der Rundung des Gesichts */
    bieg = (x) => -x * x * 5.2,
    biege = (g) => {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + bieg(p.getX(i)));
      g.computeVertexNormals();
      return g;
    },
    /* Glas als weiche, leicht hängende Tropfenform. e = Seite, r = Zugabe rundum */
    glas_ = (e, r) => {
      const L = [];
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2,
          c = Math.cos(a),
          q = Math.sin(a),
          b = (v, n) => Math.sign(v) * Math.pow(Math.abs(v), n),
          x = 0.0375 + (0.0275 + r) * b(c, 0.8),
          y = -0.001 + (0.0262 + r) * b(q, 0.8) - (q < 0 ? 0.006 * Math.max(0, c + 0.35) : 0) + 0.003 * c;
        L.push(new THREE.Vector2(e * x, y));
      }
      return e < 0 ? L.reverse() : L;
    },
    ra = std(MASKE.rahmen, { roughness: 0.38, metalness: 0.25 }),
    ak = std(MASKE.akzent, { roughness: 0.35, metalness: 0.35 }),
    si = std(MASKE.silikon, { roughness: 0.62, side: THREE.DoubleSide }),
    scheibe = std('#cfe9ec', { transparent: true, opacity: 0.2, roughness: 0.04, envMapIntensity: 2.2, depthWrite: false }),
    ring = (e, a, b, t, z, mat) => {
      const s = new THREE.Shape(glas_(e, a));
      s.holes.push(new THREE.Path(glas_(e, b)));
      const g = new THREE.ExtrudeGeometry(s, {
        depth: t,
        bevelEnabled: true,
        bevelSize: 0.0009,
        bevelThickness: 0.0009,
        bevelSegments: 2,
      });
      g.translate(0, 0, z);
      G.add(mesh(biege(g), mat));
    };
  for (const e of [-1, 1]) {
    ring(e, 0.0052, 0.0002, 0.007, 0.004, ra);
    ring(e, 0.0008, -0.0012, 0.0015, 0.0112, ak);
    const g = new THREE.ShapeGeometry(new THREE.Shape(glas_(e, 0)));
    g.translate(0, 0, 0.0085);
    G.add(new THREE.Mesh(biege(g), scheibe));
  }
  /* Steg über der Nase */
  {
    const c = new THREE.CatmullRomCurve3([V3(-0.013, 0.009, 0.0065), V3(0, 0.0125, 0.0085), V3(0.013, 0.009, 0.0065)]);
    G.add(mesh(new THREE.TubeGeometry(c, 14, 0.0052, 10), ra));
  }
  /* Silikonkörper: vom Rahmen zurück ans Gesicht, oben mit Stirnlappen */
  {
    const N = 72,
      M_ = 7,
      P = [],
      I = [],
      rand = (a) => {
        const c = Math.cos(a),
          q = Math.sin(a),
          o = Math.max(0, q);
        return [
          0.0715 * Math.sign(c) * Math.pow(Math.abs(c), 0.72),
          q > 0 ? 0.031 * Math.pow(q, 0.62) + 0.0185 * Math.exp(-((c / 0.62) ** 4)) * o : -0.036 * Math.pow(-q, 0.6),
        ];
      };
    for (let j = 0; j <= M_; j++)
      for (let i = 0; i <= N; i++) {
        const [x, y] = rand((i / N) * Math.PI * 2),
          u = j / M_,
          w = 1 + 0.045 * Math.sin(u * Math.PI * 0.6),
          X = x * w;
        P.push(X, y * w, 0.006 + bieg(X) - 0.04 * u);
      }
    for (let j = 0; j < M_; j++)
      for (let i = 0; i < N; i++) {
        const a = j * (N + 1) + i;
        I.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    g.computeVertexNormals();
    G.add(mesh(g, si));
    /* Vorderseite um die Gläser herum */
    const v = new THREE.Shape(Array.from({ length: N }, (_, i) => new THREE.Vector2(...rand((i / N) * Math.PI * 2))));
    for (const e of [-1, 1]) v.holes.push(new THREE.Path(glas_(e, 0.0012)));
    const h = new THREE.ShapeGeometry(v);
    h.translate(0, 0, 0.0055);
    G.add(mesh(biege(h), si));
  }
  /* Nasenerker: oben schmal, unten breiter, mit zwei Griffmulden */
  {
    const g = new THREE.SphereGeometry(1, 32, 24),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i),
        u = (1 - y) / 2,
        b = 0.38 + 0.62 * ss(0, 0.7, u),
        mu = 1 - 0.16 * Math.exp(-(((u - 0.72) / 0.16) ** 2)) * Math.abs(p.getX(i));
      p.setXYZ(i, p.getX(i) * 0.0165 * b * mu, y * 0.026, p.getZ(i) * (0.008 + 0.0135 * ss(0.05, 0.75, u)));
    }
    g.computeVertexNormals();
    G.add(mesh(g, si, 0, -0.0165, 0.0035));
  }
  /* 5bar-Logo auf dem Stirnlappen */
  const logo = (d) =>
    new THREE.Mesh(
      new THREE.PlaneGeometry(d, d),
      std('#fff', {
        map: T('logo'),
        emissive: '#ffffff',
        emissiveMap: T('logo'),
        emissiveIntensity: 0.5,
        transparent: true,
        roughness: 0.5,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    );
  {
    const l = logo(0.0245);
    l.position.set(0, 0.0345, 0.0068);
    G.add(l);
  }
  /* Schnallen und Band, hinten nochmals das Logo */
  for (const e of [-1, 1]) {
    const b = mesh(box(0.012, 0.02, 0.022), ra, e * 0.0745, 0.003, -0.029);
    b.rotation.y = e * 0.55;
    const c = mesh(box(0.0035, 0.012, 0.012), ak, e * 0.0805, 0.003, -0.031);
    c.rotation.y = e * 0.55;
    G.add(b, c);
  }
  G.scale.setScalar(k);
  /* das Band läuft nur seitlich und hinten um die Haube */
  const bd = new THREE.Group(),
    ax = kf.x + 0.0105,
    az = kf.z + 0.0105,
    ri = mesh(
      new THREE.CylinderGeometry(ax / k, ax / k, 0.024 / k, 44, 1, true, 0.98, Math.PI * 2 - 1.96),
      std(MASKE.silikon, { roughness: 0.7, side: THREE.DoubleSide }),
    ),
    lb = logo(0.027 / k);
  ri.scale.z = az / ax;
  bd.position.z = (-0.098 * f) / k;
  lb.position.set(0, 0.002, -az / k - 0.0045);
  lb.rotation.y = Math.PI;
  bd.add(ri, lb);
  G.add(bd);
  G.userData.band = bd;
  return G;
}
