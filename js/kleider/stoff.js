/* Stoff und Aufdrucke: Position, Farbe, Logo */
/* Stoffbild: Farbe, Webstruktur, Nähte und der echte Druck */
const bilder = {},
  holBild = (n) =>
    bilder[n] ||
    (bilder[n] = new Promise((r) => {
      const i = new Image();
      BILDER.itemStart(n);
      i.onload = () => (BILDER.itemEnd(n), r(i));
      i.onerror = () => (BILDER.itemEnd(n), r(null));
      i.src = BILD[n];
    }));
let WEB = null;
const web = () =>
  WEB ||
  (WEB = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d'),
      I = g.createImageData(256, 256);
    for (let i = 0; i < 65536; i++) {
      const x = i % 256,
        y = i >> 8,
        v = 128 + (hash(x, y) - 0.5) * 34 + (fbm(x / 22, y / 22, 3) - 0.5) * 40;
      I.data[i * 4] = I.data[i * 4 + 1] = I.data[i * 4 + 2] = v;
      I.data[i * 4 + 3] = 255;
    }
    g.putImageData(I, 0, 0);
    return c;
  })());
const STOFF = {};
function stoff(s, art, sp, klein, hint) {
  const key = s + art + JSON.stringify(sp) + (klein || '') + (hint ? 'h' : '');
  if (STOFF[key]) return STOFF[key];
  const K = schneide(s, art, klein),
    m = K.m,
    h = klein || 1024,
    w = klein ? klein * 2 : 1024,
    c = klein ? stoff.c || (stoff.c = document.createElement('canvas')) : document.createElement('canvas');
  if (c.width !== w) c.width = w;
  if (c.height !== h) c.height = h;
  const g = c.getContext('2d'),
    ziel = klein ? document.createElement('canvas') : c;
  if (klein) ziel.width = ziel.height = klein;
  const t = sr(new THREE.CanvasTexture(ziel)),
    half = w / 2,
    px = (x, b) => (clamp(((b ? -x : x) / K.X) * 0.5 + 0.5, -1, 2) * 0.5 + (b ? 0.5 : 0)) * w,
    py = (y) => (1 - (y - K.Y0) / (K.Y1 - K.Y0)) * h,
    ux = half / (2 * K.X),
    uy = h / (K.Y1 - K.Y0),
    bott = K.S.bein != null;
  const mal = (B) => {
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    g.fillStyle = art === 'jeans' ? sp.c || '#3a4f6e' : sp.c || '#eee';
    g.fillRect(0, 0, w, h);
    /* Muster auf Hosen und Vollflächendrucke */
    const mu = sp.t && B['d-' + sp.t],
      hp = art === 'hose' && B['d-hechtg'];
    if (mu && bott)
      for (const b of [0, 1])
        for (const q of [-1, 1]) {
          const x0 = px(q > 0 ? 0 : -K.X * 0.78, b),
            x1 = px(q > 0 ? K.X * 0.78 : 0, b),
            a = Math.min(x0, x1),
            r = Math.abs(x1 - x0);
          if (art === 'boxer') {
            g.drawImage(mu, a, 0, r, h);
          } else {
            const hh = h * 0.52;
            for (let y = 0; y < h; y += hh) g.drawImage(mu, a, y, r, hh + 1);
          }
        }
    if (hp && sp.q) {
      for (let y = 0, i = 0; y < h; y += h * 0.034, i++)
        for (let k = 0; k < 5; k++) {
          const a = hash(i, k * 3 + 1),
            r = w * (0.034 + 0.03 * hash(i, k * 3 + 2));
          if (hash(i, k * 3 + 3) < 0.3) continue;
          g.drawImage(hp, ((k + 0.1 + a * 0.6) / 5) * w, y + hash(k, i) * h * 0.02, r, r * 0.31);
        }
    } else if (hp) {
      const r = w * 0.046,
        z = r * 0.31;
      for (let y = 0, i = 0; y < h; y += z * 2.6, i++)
        for (let x = (i % 2) * r * 0.8; x < w; x += r * 1.6) g.drawImage(hp, x, y, r, z);
    }
    /* Drucke */
    const druck = (f, b) => {
      const i = B['d-' + f[0]];
      if (!i || (b && sp.bb)) return;
      const W_ = f[1] * m.K,
        H_ = f[2] * m.K * (f[0].startsWith('bra') ? 1 : 1),
        y = m.saum + (f[4] + 0.42) * m.K,
        x = (b ? -1 : 1) * f[3] * m.K * 0.92;
      if (f[0].startsWith('bra')) {
        g.drawImage(i, b ? half : 0, py(m.brust + 0.09 * m.f), half, 0.2 * m.f * uy);
        return;
      }
      g.drawImage(i, px(x, b) - (W_ / 2) * ux, py(y) - (H_ / 2) * uy, W_ * ux, H_ * uy);
    };
    if (sp.f) druck(sp.f, 0);
    if (sp.b) druck(sp.b, 1);
    /* kleines Logo im Nacken: nur wo es im Shop auch ist */
    if (!bott && !K.S.aus && art !== 'tjacke' && !sp.n && sp.z) {
      const [n, w_, y_] = Array.isArray(sp.z)
        ? sp.z
        : [
            sp.z,
            art === 'hoodie' ? 0.056 : art === 'rash' ? 0.075 : 0.06,
            art === 'hoodie' ? 0.155 : art === 'rash' ? 0.3 : 0.325,
          ];
      druck([n, w_, w_, 0, y_], 1);
    }
    if (sp.bb) {
      g.fillStyle = sp.bb;
      g.fillRect(half, 0, half, h);
    }
    if (sp.m && B['d-badge']) {
      const x = m.J('upperleg.L').x + 0.055 * m.f,
        y = beinY(m, K.S.bein) + 0.045 * m.f,
        S = 0.045 * m.f;
      g.drawImage(B['d-badge'], px(x, 0) - (S / 2) * ux, py(y) - (S / 2) * uy, S * ux, S * uy);
    }
    if (sp.h && B['d-logob']) {
      const S = 0.075 * m.f;
      g.drawImage(B['d-logob'], px(-0.115 * m.f, 0) - (S / 2) * ux, py(m.hip - 0.005) - (S / 2) * uy, S * ux, S * uy);
    }
    /* Trockenanzug: Reissverschluss schräg über die Brust, Schulterpartie, Knieverstärkung */
    if (art === 'tjacke' || art === 'those') {
      const pe = sp.v === 'petrol',
        Fm = m.f,
        L = (P, b, c, lw, z) => {
          g.strokeStyle = c;
          g.lineWidth = lw * uy;
          g.lineJoin = 'round';
          g.setLineDash(z || []);
          g.beginPath();
          P.forEach(([x, y], i) => (i ? g.lineTo(px(x * Fm, b), py(y)) : g.moveTo(px(x * Fm, b), py(y))));
          g.stroke();
          g.setLineDash([]);
        },
        Fl = (P, b, c) => {
          g.fillStyle = c;
          g.beginPath();
          P.forEach(([x, y], i) => (i ? g.lineTo(px(x * Fm, b), py(y)) : g.moveTo(px(x * Fm, b), py(y))));
          g.closePath();
          g.fill();
        },
        h0 = m.hals,
        b0 = m.brust,
        s0 = m.saum;
      if (art === 'tjacke') {
        if (pe)
          for (const b of [0, 1])
            for (const q of [-1, 1]) {
              Fl(
                [
                  [q * 0.36, s0 - 0.02],
                  [q * 0.1, s0 - 0.02],
                  [q * 0.115, s0 + 0.1 * Fm],
                  [q * 0.155, b0 - 0.06 * Fm],
                  [q * 0.36, b0 - 0.02 * Fm],
                ],
                b,
                '#141618',
              );
            }
        for (const b of [0, 1])
          for (const q of [-1, 1])
            Fl(
              [
                [q * 0.05, h0 + 0.08],
                [q * 0.36, h0 + 0.08],
                [q * 0.36, b0 + 0.09 * Fm],
                [q * 0.17, b0 + 0.075 * Fm],
                [q * 0.09, b0 + 0.12 * Fm],
              ],
              b,
              pe ? '#2c4046' : '#101113',
            );
        /* schwarz: rechte Schulter zur linken Hüfte, petrol: gespiegelt. Das Ventil liegt frei darüber */ const zs = pe ? -1 : 1,
          Z = [
            [-0.2 * zs, b0 + 0.105 * Fm],
            [-0.075 * zs, b0 - 0.05 * Fm],
            [0.17 * zs, s0 + 0.1 * Fm],
          ];
        L(Z, 0, '#0c0d0e', 0.062);
        L(Z, 0, pe ? '#2d3236' : '#24272a', 0.05);
        L(Z, 0, '#0a0a0b', 0.017);
        L(Z, 0, '#7d8285', 0.009, [3, 3]);
        L(
          [
            [-0.36, b0 - 0.1 * Fm],
            [-0.15, b0 - 0.085 * Fm],
          ],
          0,
          'rgba(150,158,162,.5)',
          0.003,
        );
        L(
          [
            [0.05, b0 - 0.075 * Fm],
            [0.17, b0 - 0.085 * Fm],
            [0.36, b0 - 0.06 * Fm],
          ],
          0,
          'rgba(150,158,162,.5)',
          0.003,
        );
        L(
          [
            [-0.36, b0 + 0.05 * Fm],
            [-0.14, b0 + 0.06 * Fm],
            [0.14, b0 + 0.06 * Fm],
            [0.36, b0 + 0.05 * Fm],
          ],
          1,
          'rgba(150,158,162,.45)',
          0.003,
        );
        L(
          [
            [-0.36, s0 + 0.045 * Fm],
            [0.36, s0 + 0.045 * Fm],
          ],
          0,
          '#0b0c0d',
          0.05,
        );
        for (const b of [0, 1])
          Fl(
            [
              [-0.4, s0 - 0.06],
              [0.4, s0 - 0.06],
              [0.4, s0 + 0.03 * Fm],
              [-0.4, s0 + 0.03 * Fm],
            ],
            b,
            '#121416',
          );
        L(
          [
            [-0.36, s0 + 0.045 * Fm],
            [0.36, s0 + 0.045 * Fm],
          ],
          1,
          '#0b0c0d',
          0.05,
        );
        const lo = B['d-logo'];
        if (lo) {
          const S = 0.17 * Fm;
          g.globalAlpha = 0.85;
          g.drawImage(lo, px(0, 1) - (S / 2) * ux, py(b0 + 0.045 * Fm) - (S / 2) * uy, S * ux, S * uy);
          const T_ = 0.05 * Fm;
          g.drawImage(
            lo,
            px((pe ? -0.115 : 0.105) * Fm, 0) - (T_ / 2) * ux,
            py(b0 + 0.045 * Fm) - (T_ / 2) * uy,
            T_ * ux,
            T_ * uy,
          );
          g.globalAlpha = 1;
        }
      } else
        for (const q of [-1, 1]) {
          const kx = m.J('lowerleg.L').x / Fm,
            ky = m.knie,
            K = [
              [q * (kx - 0.062), ky + 0.15 * Fm],
              [q * (kx + 0.062), ky + 0.15 * Fm],
              [q * (kx + 0.07), ky],
              [q * (kx + 0.052), ky - 0.17 * Fm],
              [q * (kx - 0.052), ky - 0.17 * Fm],
              [q * (kx - 0.068), ky],
            ];
          Fl(K, 0, pe ? '#26282a' : '#0d0e0f');
          L([...K, K[0]], 0, 'rgba(130,136,140,.45)', 0.003);
          g.save();
          g.clip();
          g.restore();
          Fl(
            [
              [q * 0.0, m.bund],
              [q * 0.2, m.bund],
              [q * 0.17, ky + 0.3 * Fm],
              [q * 0.02, ky + 0.3 * Fm],
            ],
            1,
            '#0f1011',
          );
          for (let i = 0; i < 22; i++)
            L(
              [
                [q * (0.015 + i * 0.008), m.bund - 0.05],
                [q * (0.02 + i * 0.0068), ky + 0.31 * Fm],
              ],
              1,
              'rgba(120,126,130,.22)',
              0.0016,
            );
        }
    }
    /* Nähte, Bündchen, Tasche */
    const dk = isDark(sp.c || '#eee'),
      li = (a, b, al, d) => {
        g.strokeStyle = dk ? `rgba(255,255,255,${al * 0.5})` : `rgba(0,0,0,${al})`;
        g.lineWidth = Math.max(1, h / 700);
        g.setLineDash(d || []);
        g.beginPath();
        g.moveTo(...a);
        g.lineTo(...b);
        g.stroke();
        g.setLineDash([]);
      };
    if (!klein) {
      if (!bott) {
        const sa = m.saum + (K.S.kurz || 0) * m.f,
          bund = art === 'hoodie' || art === 'pulli'; // nur diese haben ein Rippbündchen
        for (const e of [0.02, 0.024])
          li([0, py(sa + e + (bund ? 0.03 * m.f : 0))], [w, py(sa + e + (bund ? 0.03 * m.f : 0))], 0.22, [4, 3]);
        if (bund) {
          g.fillStyle = dk ? 'rgba(0,0,0,.22)' : 'rgba(0,0,0,.1)';
          g.fillRect(0, py(sa + 0.05 * m.f), w, h);
          g.strokeStyle = dk ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.09)';
          g.lineWidth = 1.5;
          for (let x = 0; x < w; x += 5) {
            g.beginPath();
            g.moveTo(x, py(sa + 0.05 * m.f));
            g.lineTo(x, h);
            g.stroke();
          }
        }
        if (art === 'hoodie') {
          const y0 = sa + 0.055 * m.f,
            y1 = y0 + 0.16 * m.f,
            p = [
              [-0.155, y0],
              [-0.155, y0 + 0.06 * m.f],
              [-0.1, y1],
              [0.1, y1],
              [0.155, y0 + 0.06 * m.f],
              [0.155, y0],
            ].map(([x, y]) => [px(x * m.f, 0), py(y)]);
          g.beginPath();
          p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q)));
          g.closePath();
          g.save();
          g.shadowColor = 'rgba(0,0,0,.75)';
          g.shadowBlur = 9;
          g.fillStyle = sp.c;
          g.fill();
          g.restore();
          g.strokeStyle = dk ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.25)';
          g.setLineDash([4, 3]);
          g.lineWidth = 1.4;
          g.stroke();
          g.setLineDash([]);
        }
        if (art === 'polo') {
          g.fillStyle = dk ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.05)';
          g.fillRect(px(-0.016 * m.f, 0), py(m.hals + 0.02), 0.032 * m.f * ux, 0.13 * m.f * uy);
          g.fillStyle = '#e8e8e8';
          for (const y of [-0.015, -0.055, -0.095]) {
            g.beginPath();
            g.arc(px(0, 0), py(m.hals + y * m.f), 3.4, 0, 7);
            g.fill();
          }
        }
        if (art === 'rash')
          for (const b of [0, 1])
            for (const q of [-1, 1]) {
              g.strokeStyle = 'rgba(215,220,226,.75)';
              g.lineWidth = 2.4;
              g.beginPath();
              g.moveTo(px(q * 0.062 * m.f, b), py(m.hals + 0.02));
              g.quadraticCurveTo(
                px(q * 0.09 * m.f, b),
                py(m.brust + 0.06 * m.f),
                px(q * 0.165 * m.f, b),
                py(m.brust - 0.0 * m.f),
              );
              g.stroke();
            }
      } else if (art === 'jeans') {
        g.globalCompositeOperation = 'soft-light';
        for (const b of [0, 1])
          for (const q of [-1, 1]) {
            const x = px(q * 0.09 * m.f, b),
              r = g.createRadialGradient(x, py(m.hip - 0.18 * m.f), 4, x, py(m.hip - 0.18 * m.f), h * 0.2);
            r.addColorStop(0, 'rgba(255,255,255,.55)');
            r.addColorStop(1, 'rgba(255,255,255,0)');
            g.fillStyle = r;
            g.fillRect(0, 0, w, h);
          }
        g.globalCompositeOperation = 'source-over';
        for (const q of [-1, 1]) {
          g.strokeStyle = 'rgba(210,160,90,.55)';
          g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(px(q * 0.15 * m.f, 0), py(m.bund - 0.09 * m.f));
          g.quadraticCurveTo(px(q * 0.085 * m.f, 0), py(m.bund - 0.085 * m.f), px(q * 0.08 * m.f, 0), py(m.bund - 0.035 * m.f));
          g.stroke();
          g.strokeRect(px(q * 0.08 * m.f, 1) - 0.05 * m.f * ux, py(m.bund - 0.07 * m.f), 0.1 * m.f * ux, 0.11 * m.f * uy);
        }
      }
      if (bott) li([0, py(m.bund - 0.035 * m.f)], [w, py(m.bund - 0.035 * m.f)], 0.35);
    }
    g.globalCompositeOperation = 'overlay';
    g.globalAlpha = istTee(art) ? 0.3 : art === 'jeans' ? 0.34 : klein ? 0.5 : 0.8;
    const pt = g.createPattern(web(), 'repeat');
    g.fillStyle = pt;
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
    if (klein) ziel.getContext('2d').drawImage(c, hint ? half : 0, 0, half, h, 0, 0, klein, klein);
    t.needsUpdate = true;
  };
  mal({});
  const need = [
    ...(sp.f ? ['d-' + sp.f[0]] : []),
    ...(sp.b ? ['d-' + sp.b[0]] : []),
    ...(sp.t ? ['d-' + sp.t] : []),
    ...(art === 'hose' ? ['d-hechtg'] : []),
    'd-logo',
    'd-logob',
    'd-logog',
    'd-badge',
    ...(Array.isArray(sp.z) ? ['d-' + sp.z[0]] : []),
  ];
  Promise.all(need.map((n) => holBild(n).then((i) => [n, i]))).then((a) => mal(Object.fromEntries(a)));
  const alt = Object.keys(STOFF);
  if (!klein && alt.length > 150) delete STOFF[alt[0]];
  return (STOFF[key] = t);
}
const tuch = (t, art) =>
  new THREE.MeshStandardMaterial({
    map: t,
    roughness: art === 'rash' || art === 'leggings' || art === 'badeanzug' ? 0.55 : 0.92,
    normalMap: FALTEN,
    normalScale: new THREE.Vector2(1, 1).multiplyScalar(
      {
        hoodie: 0.42,
        pulli: 0.4,
        tee: 0.09,
        polo: 0.3,
        hose: 0.45,
        tjacke: 0.5,
        those: 0.55,
        jeans: 0.22,
        shorts: 0.35,
        tank: 0.26,
      }[art] || 0.1,
    ),
    side: THREE.DoubleSide,
    envMapIntensity: 0.55,
  });
