/* Bleistift: Shirts, Hoodies und Motive skizzieren */
/* Bleistift: Linien mehrfach und leicht zittrig ziehen */
const STIFT = (g, s0 = 1) => {
  let q = s0 * 17.3;
  const r = () => {
      q = (q * 16807 + 11) % 2147483647;
      return q / 2147483647;
    },
    linie = (P, { c = '#33363b', w = 1.5, n = 2, z = 1.6, a = 0.75, zu = 0 } = {}) => {
      for (let k = 0; k < n; k++) {
        const L = [];
        for (let i = 0; i < P.length - 1; i++) {
          const [x, y] = P[i],
            [u, v] = P[i + 1],
            m = Math.max(1, Math.round(Math.hypot(u - x, v - y) / 16));
          for (let j = 0; j < m; j++) L.push([x + ((u - x) * j) / m, y + ((v - y) * j) / m]);
        }
        L.push(P[P.length - 1]);
        const N = Math.ceil(L.length * (1 - zu)),
          ox = (r() - 0.5) * z,
          oy = (r() - 0.5) * z;
        g.strokeStyle = c;
        g.globalAlpha = Math.min(1, a * 1.25 * (0.7 + r() * 0.3));
        g.lineWidth = w * 1.75 * (0.7 + r() * 0.6);
        g.lineCap = g.lineJoin = 'round';
        g.beginPath();
        let X = 0,
          Y = 0;
        for (let i = 0; i < N; i++) {
          X = X * 0.7 + (r() - 0.5) * z * 0.8;
          Y = Y * 0.7 + (r() - 0.5) * z * 0.8;
          g[i ? 'lineTo' : 'moveTo'](L[i][0] + ox + X, L[i][1] + oy + Y);
        }
        g.stroke();
      }
      g.globalAlpha = 1;
    },
    kurve = (P, o = {}) => {
      const c = new THREE.CatmullRomCurve3(
        P.map((p) => V3(p[0], p[1], 0)),
        !!o.ring,
        'centripetal',
      );
      linie(
        c.getPoints(P.length * 7).map((p) => [p.x, p.y]),
        o,
      );
    },
    schraff = (x, y, w, h, o = {}) => {
      for (let i = 0; i < w; i += o.d || 9)
        linie(
          [
            [x + i, y + h],
            [x + i + h * 0.45, y],
          ],
          { n: 1, a: 0.3, w: 1.1, ...o },
        );
    },
    text = (s, x, y, h = 20, c = '#33363b', w = -0.05) => {
      g.save();
      g.translate(x, y);
      g.rotate(w);
      g.fillStyle = c;
      g.globalAlpha = 0.85;
      g.font = `${h}px "Bradley Hand","Noteworthy","Segoe Print","Comic Sans MS",cursive`;
      g.fillText(s, 0, 0);
      g.restore();
    },
    pfeil = (a, b, o = {}) => {
      kurve([a, [(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.18, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.18], b], {
        n: 1,
        c: '#b8452e',
        ...o,
      });
      const w = Math.atan2(b[1] - a[1], b[0] - a[0]) + 0.35;
      for (const e of [-0.5, 0.5])
        linie([b, [b[0] - Math.cos(w + e) * 11, b[1] - Math.sin(w + e) * 11]], { n: 1, c: '#b8452e', ...o });
    };
  /* Kleider: Masse relativ zu Mitte x,y und Breite b */
  const sp = (P, x, y, b) => {
      const L = P.map(([u, v]) => [x - u * b, y + v * b]),
        Q = P.map(([u, v]) => [x + u * b, y + v * b]);
      return [L, Q];
    },
    tee = (x, y, b, o = {}) => {
      const F = o.farbe;
      if (F) {
        g.globalAlpha = o.fa || 0.22;
        g.fillStyle = F;
        g.beginPath();
        const [L, Q] = sp(
          [
            [0.15, -0.52],
            [0.3, -0.47],
            [0.62, -0.2],
            [0.47, -0.06],
            [0.33, -0.17],
            [0.33, 0.55],
          ],
          x,
          y,
          b,
        );
        L.concat(Q.reverse()).forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p));
        g.fill();
        g.globalAlpha = 1;
      }
      for (const P of sp(
        [
          [0.15, -0.52],
          [0.3, -0.47],
          [0.46, -0.34],
          [0.62, -0.2],
          [0.54, -0.12],
          [0.47, -0.06],
          [0.33, -0.17],
        ],
        x,
        y,
        b,
      ))
        linie(P, o);
      for (const P of sp(
        [
          [0.33, -0.17],
          [0.32, 0.2],
          [0.33, 0.55],
        ],
        x,
        y,
        b,
      ))
        linie(P, o);
      linie(
        [
          [x - 0.33 * b, y + 0.55 * b],
          [x, y + 0.57 * b],
          [x + 0.33 * b, y + 0.55 * b],
        ],
        o,
      );
      linie(
        [
          [x - 0.33 * b, y + 0.52 * b],
          [x, y + 0.54 * b],
          [x + 0.33 * b, y + 0.52 * b],
        ],
        { ...o, n: 1, a: 0.35, w: 1 },
      );
      kurve(
        [
          [x - 0.15 * b, y - 0.52 * b],
          [x, y - (o.hinten ? 0.48 : 0.4) * b],
          [x + 0.15 * b, y - 0.52 * b],
        ],
        o,
      );
      kurve(
        [
          [x - 0.18 * b, y - 0.51 * b],
          [x, y - (o.hinten ? 0.45 : 0.36) * b],
          [x + 0.18 * b, y - 0.51 * b],
        ],
        { ...o, n: 1 },
      );
      for (const e of [-1, 1])
        linie(
          [
            [x + e * 0.59 * b, y - 0.23 * b],
            [x + e * 0.45 * b, y - 0.09 * b],
          ],
          { ...o, n: 1, a: 0.4, w: 1 },
        );
    },
    hood = (x, y, b, o = {}) => {
      const F = o.farbe;
      if (F) {
        g.globalAlpha = o.fa || 0.22;
        g.fillStyle = F;
        g.beginPath();
        const [L, Q] = sp(
          [
            [0.12, -0.72],
            [0.22, -0.55],
            [0.36, -0.42],
            [0.58, 0.36],
            [0.45, 0.4],
            [0.35, -0.05],
            [0.34, 0.56],
          ],
          x,
          y,
          b,
        );
        L.concat(Q.reverse()).forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p));
        g.fill();
        g.globalAlpha = 1;
      }
      for (const P of sp(
        [
          [0.2, -0.48],
          [0.36, -0.42],
          [0.44, -0.2],
          [0.52, 0.1],
          [0.58, 0.36],
          [0.45, 0.4],
          [0.4, 0.12],
          [0.34, -0.12],
        ],
        x,
        y,
        b,
      ))
        linie(P, o);
      for (const P of sp(
        [
          [0.34, -0.12],
          [0.35, 0.2],
          [0.34, 0.48],
          [0.33, 0.56],
        ],
        x,
        y,
        b,
      ))
        linie(P, o);
      for (const v of [0.48, 0.56])
        linie(
          [
            [x - 0.34 * b, y + v * b],
            [x + 0.34 * b, y + v * b],
          ],
          o,
        );
      for (let i = 0; i < 16; i++)
        linie(
          [
            [x + (-0.32 + i * 0.043) * b, y + 0.49 * b],
            [x + (-0.32 + i * 0.043) * b, y + 0.55 * b],
          ],
          { n: 1, a: 0.35, w: 1, c: o.c },
        );
      kurve(
        [
          [x - 0.2 * b, y - 0.47 * b],
          [x - 0.22 * b, y - 0.62 * b],
          [x - 0.12 * b, y - 0.76 * b],
          [x, y - 0.79 * b],
          [x + 0.12 * b, y - 0.76 * b],
          [x + 0.22 * b, y - 0.62 * b],
          [x + 0.2 * b, y - 0.47 * b],
        ],
        o,
      );
      if (!o.hinten) {
        kurve(
          [
            [x - 0.2 * b, y - 0.47 * b],
            [x - 0.12 * b, y - 0.4 * b],
            [x, y - 0.34 * b],
            [x + 0.12 * b, y - 0.4 * b],
            [x + 0.2 * b, y - 0.47 * b],
          ],
          o,
        );
        kurve(
          [
            [x, y - 0.36 * b],
            [x - 0.12 * b, y - 0.5 * b],
            [x - 0.11 * b, y - 0.66 * b],
            [x, y - 0.71 * b],
            [x + 0.11 * b, y - 0.66 * b],
            [x + 0.12 * b, y - 0.5 * b],
            [x, y - 0.36 * b],
          ],
          { ...o, n: 1 },
        );
        for (const e of [-1, 1]) {
          kurve(
            [
              [x + e * 0.07 * b, y - 0.37 * b],
              [x + e * 0.075 * b, y - 0.2 * b],
              [x + e * 0.06 * b, y - 0.03 * b],
            ],
            o,
          );
          linie(
            [
              [x + e * 0.06 * b, y - 0.03 * b],
              [x + e * 0.06 * b, y + 0.02 * b],
            ],
            { ...o, w: 3 },
          );
        }
        for (const P of sp(
          [
            [0.0, 0.16],
            [0.17, 0.16],
            [0.24, 0.3],
            [0.24, 0.48],
          ],
          x,
          y,
          b,
        ))
          linie(P, { ...o, n: 1 });
      } else {
        kurve(
          [
            [x - 0.2 * b, y - 0.47 * b],
            [x - 0.1 * b, y - 0.34 * b],
            [x, y - 0.31 * b],
            [x + 0.1 * b, y - 0.34 * b],
            [x + 0.2 * b, y - 0.47 * b],
          ],
          o,
        );
        linie(
          [
            [x, y - 0.79 * b],
            [x, y - 0.31 * b],
          ],
          { ...o, n: 1, a: 0.4 },
        );
      }
    };
  /* Motive von Hand */
  const HP = [
      [-1, 0],
      [-0.72, -0.09],
      [-0.45, -0.17],
      [0, -0.2],
      [0.35, -0.17],
      [0.52, -0.33],
      [0.62, -0.15],
      [0.78, -0.09],
      [1, -0.3],
      [0.93, 0],
      [1, 0.27],
      [0.78, 0.08],
      [0.6, 0.13],
      [0.5, 0.29],
      [0.36, 0.15],
      [0, 0.2],
      [-0.4, 0.14],
      [-0.7, 0.07],
      [-1, 0.02],
    ],
    mot = {
      hecht: (x, y, b, o = {}) => {
        linie(
          HP.map((p) => [x + p[0] * b, y + p[1] * b]),
          { n: 2, ...o },
        );
        linie(
          [
            [x - 1 * b, y + 0.01 * b],
            [x - 0.72 * b, y + 0.015 * b],
          ],
          { n: 1, ...o },
        );
        kurve(
          [
            [x - 0.5 * b, y - 0.13 * b],
            [x - 0.44 * b, y],
            [x - 0.5 * b, y + 0.11 * b],
          ],
          { n: 1, ...o },
        );
        g.fillStyle = o.c || '#33363b';
        g.beginPath();
        g.arc(x - 0.66 * b, y - 0.045 * b, b * 0.025 + 1, 0, 7);
        g.fill();
        if (!o.zu)
          for (let i = 0; i < 11; i++)
            kurve(
              [
                [x + (-0.32 + i * 0.095) * b, y - 0.1 * b],
                [x + (-0.29 + i * 0.095) * b, y],
                [x + (-0.33 + i * 0.095) * b, y + 0.1 * b],
              ],
              { n: 1, a: 0.4, w: 1, ...o },
            );
      },
      maske: (x, y, b, o = {}) => {
        kurve(
          [
            [x - b, y - 0.3 * b],
            [x, y - 0.45 * b],
            [x + b, y - 0.3 * b],
            [x + 0.95 * b, y + 0.3 * b],
            [x + 0.4 * b, y + 0.5 * b],
            [x, y + 0.1 * b],
            [x - 0.4 * b, y + 0.5 * b],
            [x - 0.95 * b, y + 0.3 * b],
          ],
          { ring: 1, ...o },
        );
        linie(
          [
            [x - b, y],
            [x - 1.35 * b, y - 0.12 * b],
          ],
          o,
        );
        linie(
          [
            [x + b, y],
            [x + 1.35 * b, y - 0.12 * b],
          ],
          o,
        );
        if (!o.zu) schraff(x - 0.75 * b, y - 0.18 * b, 0.5 * b, 0.3 * b, { c: o.c });
      },
      logo: (x, y, b, o = {}) => {
        kurve(
          Array.from({ length: 14 }, (_, i) => [x + Math.cos((i / 14) * 6.283) * b, y + Math.sin((i / 14) * 6.283) * b]),
          { ring: 1, ...o },
        );
        for (const e of [-1, 1]) {
          linie(
            [
              [x + e * 0.6 * b, y + 0.6 * b],
              [x - e * 0.35 * b, y - 0.35 * b],
            ],
            o,
          );
          for (const k of [-0.16, 0, 0.16])
            linie(
              [
                [x - e * 0.35 * b + k * b, y - 0.35 * b + k * e * b],
                [x - e * 0.6 * b + k * b, y - 0.6 * b + k * e * b],
              ],
              { n: 1, ...o },
            );
        }
        if (!o.zu) {
          text('5', x - 0.12 * b, y - 0.25 * b, b * 0.5, o.c, 0);
          text('b', x - 0.75 * b, y + 0.15 * b, b * 0.4, o.c, 0);
          text('a', x - 0.12 * b, y + 0.75 * b, b * 0.4, o.c, 0);
          text('r', x + 0.55 * b, y + 0.15 * b, b * 0.4, o.c, 0);
        }
      },
      flasche: (x, y, b, o = {}) => {
        for (const e of [-1, 1]) {
          kurve(
            [
              [x + e * 0.35 * b - 0.25 * b, y + 0.9 * b],
              [x + e * 0.35 * b - 0.27 * b, y - 0.5 * b],
              [x + e * 0.35 * b, y - 0.85 * b],
              [x + e * 0.35 * b + 0.27 * b, y - 0.5 * b],
              [x + e * 0.35 * b + 0.25 * b, y + 0.9 * b],
            ],
            o,
          );
          linie(
            [
              [x + e * 0.35 * b - 0.25 * b, y + 0.9 * b],
              [x + e * 0.35 * b + 0.25 * b, y + 0.9 * b],
            ],
            o,
          );
        }
        for (const v of [-0.2, 0.4])
          for (const d of [0, 0.12])
            linie(
              [
                [x - 0.65 * b, y + (v + d) * b],
                [x + 0.65 * b, y + (v + d) * b],
              ],
              { n: 1, ...o },
            );
        linie(
          [
            [x - 0.35 * b, y - 1 * b],
            [x + 0.35 * b, y - 1 * b],
          ],
          o,
        );
      },
      welle: (x, y, b, o = {}) => {
        for (let k = 0; k < 4; k++)
          kurve(
            Array.from({ length: 9 }, (_, i) => [x - b + (i * b) / 4, y + (k * 0.24 - 0.3 + (i % 2 ? 0.09 : -0.09)) * b]),
            { n: 2, ...o },
          );
        kurve(
          [
            [x - 0.5 * b, y - 0.35 * b],
            [x - 0.35 * b, y - 0.75 * b],
            [x, y - 0.92 * b],
            [x + 0.35 * b, y - 0.75 * b],
            [x + 0.5 * b, y - 0.35 * b],
          ],
          o,
        );
      },
      blasen: (x, y, b, o = {}) => {
        for (let i = 0; i < 9; i++) {
          const a = x + (hash(i, 3) - 0.5) * b * 1.2,
            c = y + (0.8 - i * 0.2) * b,
            d = (0.06 + hash(i, 8) * 0.13) * b;
          kurve(
            [
              [a - d, c],
              [a, c - d],
              [a + d, c],
              [a, c + d],
            ],
            { ring: 1, n: 1, ...o },
          );
        }
      },
      krake: (x, y, b, o = {}) => {
        kurve(
          [
            [x - 0.4 * b, y + 0.1 * b],
            [x - 0.5 * b, y - 0.4 * b],
            [x, y - 0.85 * b],
            [x + 0.5 * b, y - 0.4 * b],
            [x + 0.4 * b, y + 0.1 * b],
          ],
          o,
        );
        for (let i = 0; i < 6; i++) {
          const u = -0.4 + i * 0.16;
          kurve(
            [
              [x + u * b, y + 0.05 * b],
              [x + u * 1.7 * b, y + 0.4 * b],
              [x + u * 2.4 * b, y + 0.6 * b],
              [x + (u * 2.2 + (i < 3 ? -0.18 : 0.18)) * b, y + 0.85 * b],
            ],
            o,
          );
        }
        for (const e of [-1, 1])
          kurve(
            [
              [x + e * 0.18 * b - 0.09 * b, y - 0.25 * b],
              [x + e * 0.18 * b, y - 0.35 * b],
              [x + e * 0.18 * b + 0.09 * b, y - 0.25 * b],
              [x + e * 0.18 * b, y - 0.15 * b],
            ],
            { ring: 1, ...o },
          );
      },
    };
  return { linie, kurve, schraff, text, pfeil, tee, hood, mot, HP };
};
