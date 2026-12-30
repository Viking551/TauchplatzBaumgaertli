/* Berge und Gegenufer */
/* Gegenüber Zugerberg und Rossberg, rechts die Rigi mit Schnee: gemaltes Panorama mit Dunst */
const far = new THREE.Group();
world.add(far);
{
  const berg = (w, h, W_, H_, L, o = {}) => {
    const t = canvasTex(w, h, (g) => {
      const I = g.createImageData(w, h);
      for (let x = 0; x < w; x++) {
        const X = (x / w - 0.5) * W_;
        const hs = L.map((l) => l.y(X) + (fbm(X * l.f + l.s, 3.3, 5) - 0.5) * l.a);
        for (let y = 0; y < h; y++) {
          const Y = (1 - y / h) * H_,
            i = (y * w + x) * 4;
          let c = null,
            al = 0;
          for (let k = L.length - 1; k >= 0; k--)
            if (Y < hs[k]) {
              const l = L[k],
                d = hs[k] - Y,
                n = fbm(X * l.t + l.s, Y * l.t * 1.6, 4),
                q = noise(X * l.t * 7, Y * l.t * 7);
              let b = mx(l.c1, l.c2, clamp(n * 1.25 - 0.15 + (q - 0.5) * 0.35));
              if (l.wiese) {
                const m = ss(0.52, 0.62, fbm(X * 0.035 + l.s, Y * 0.07 + 2, 3)) * ss(l.wiese, l.wiese * 0.4, Y);
                b = mx(b, [142, 160, 96], m);
              }
              if (l.schnee) {
                const s = ss(l.schnee - 16, l.schnee + 14, Y + (n - 0.5) * 50);
                b = mx(b, n > 0.5 ? [238, 242, 246] : [176, 190, 206], s * 0.9);
              }
              c = mx(b, [190, 204, 212], clamp(l.d + ss(26, 0, Y) * 0.08));
              al = clamp(d * 1.2) * 255;
              break;
            }
          if (c) {
            if (o.haus && Y < 26 && Y > 4) {
              const u = Math.floor(X / 3.4),
                v = Math.floor(Y / 2.6),
                r = hash(u, v),
                z = Math.exp(-(((X - o.haus) / 70) ** 2)) * 0.33;
              if (r < z && (X / 3.4) % 1 < 0 ? false : r < z && Math.abs((X / 3.4) % 1) < 0.7 && (Y / 2.6) % 1 < 0.8)
                c = (Y / 2.6) % 1 > 0.5 ? [150, 104, 86] : [226, 222, 212];
            }
            I.data[i] = c[0];
            I.data[i + 1] = c[1];
            I.data[i + 2] = c[2];
            I.data[i + 3] = al;
          }
        }
      }
      g.putImageData(I, 0, 0);
    });
    t.anisotropy = 8;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(W_, H_),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, depthWrite: false, side: THREE.DoubleSide }),
    );
    m.renderOrder = -5;
    return m;
  };
  const G =
    (...a) =>
    (X) =>
      a.reduce((s, [c, w, h]) => s + h * Math.exp(-(((X - c) / w) ** 2)), 0);
  const p = berg(
    1400,
    240,
    1000,
    190,
    [
      {
        y: (X) => 9 + 3 * Math.sin(X * 0.02),
        f: 0.05,
        a: 9,
        s: 4,
        t: 0.16,
        c1: [36, 58, 34],
        c2: [84, 108, 58],
        d: 0.1,
        wiese: 12,
      },
      {
        y: G([-260, 170, 62], [-60, 130, 54], [120, 120, 48], [330, 140, 58]),
        f: 0.03,
        a: 20,
        s: 9,
        t: 0.09,
        c1: [40, 66, 48],
        c2: [92, 116, 70],
        d: 0.26,
        wiese: 46,
      },
      {
        y: G([-330, 120, 72], [-90, 120, 96], [185, 70, 158], [260, 60, 120], [400, 90, 104]),
        f: 0.028,
        a: 30,
        s: 21,
        t: 0.06,
        c1: [70, 88, 96],
        c2: [120, 132, 128],
        d: 0.44,
        schnee: 92,
      },
    ],
    { haus: -60 },
  );
  p.position.set(0, 93, -420);
  far.add(p);
  for (const [X, ry, s] of [
    [-175, Math.PI / 2, 2],
    [345, -Math.PI / 2, 31],
  ]) {
    const q = berg(700, 200, 330, 90, [
      {
        y: (u) => 54 - 26 * ss(-60, 150, X < 0 ? u : -u) + 8 * Math.sin(u * 0.03),
        f: 0.12,
        a: 14,
        s,
        t: 0.22,
        c1: [30, 50, 26],
        c2: [92, 114, 52],
        d: 0.2,
      },
    ]);
    q.position.set(X, 42, -95);
    q.rotation.y = ry;
    far.add(q);
  }
}
