/* Trüsche (Quappe): lang, gelb mit dunkelbrauner Marmorierung, Flanken zum Schwanz hin blaugrau, breiter flacher Kopf, eine Bartel am Kinn */
let trueschenhaut = null;
const TRUESCHE = (bogen) => {
  const f = baueFisch({
    bogen,
    gross: 1024,
    haeute: trueschenhaut,
    welle: 0.012,
    takt: 1.6,
    glanz: 0.42,
    profil: [
      [0, 0.004, -0.012, 0.022],
      [0.02, 0.022, -0.026, 0.052],
      [0.055, 0.04, -0.038, 0.074],
      [0.11, 0.054, -0.05, 0.086],
      [0.18, 0.064, -0.06, 0.083],
      [0.27, 0.069, -0.064, 0.074],
      [0.4, 0.066, -0.06, 0.064],
      [0.55, 0.056, -0.05, 0.05],
      [0.7, 0.045, -0.039, 0.035],
      [0.83, 0.032, -0.028, 0.02],
      [0.92, 0.019, -0.018, 0.009],
    ],
    haut(g, W, H) {
      const I = g.createImageData(W, H);
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const v = y / H,
            u = x / W,
            /* gewundene, verbundene Flecken: am Kopf fein, am Körper grob */
            s = 1.35 - 0.55 * ss(0.05, 0.35, u),
            wx = (fbm(u * 14 + 60, v * 5 + 9, 3) - 0.5) * 2.2,
            a = fbm(u * 30 * s + wx + 3, v * 9 * s + 5, 3),
            b = fbm(u * 17 + 40, v * 6 + wx + 11, 3),
            netz = 1 - ss(0.05, 0.15, Math.abs(a - 0.5) * 2),
            oben = 1 - ss(0.6, 0.86, v),
            d = clamp((netz * 0.85 + ss(0.5, 0.6, b) * 0.95) * oben + (1 - ss(0, 0.16, v)) * 0.35),
            bauch = ss(0.78, 0.98, v),
            /* Flanken hinten blaugrau */
            blau = ss(0.28, 0.75, u) * ss(0.2, 0.62, v) * 0.85,
            k = 0.84 + 0.32 * fbm(u * 120, v * 60, 2),
            i = (y * W + x) * 4;
          [
            [206, 142, 204, 44],
            [182, 156, 198, 37],
            [44, 158, 176, 24],
          ].forEach(([ge, bg, ba, du], c) => {
            const f = ge + (bg - ge) * blau;
            I.data[i + c] = ((f + (ba - f) * bauch) * (1 - d * 0.93) + du * d * 0.93) * k;
          });
          I.data[i + 3] = 255;
        }
      g.putImageData(I, 0, 0);
      g.strokeStyle = 'rgba(60,50,30,.6)';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(0, H * 0.6);
      g.quadraticCurveTo(W * 0.04, H * 0.66, W * 0.07, H * 0.72);
      g.stroke();
      g.strokeStyle = 'rgba(40,36,20,.4)';
      g.beginPath();
      g.moveTo(W * 0.21, H * 0.3);
      g.quadraticCurveTo(W * 0.24, H * 0.6, W * 0.19, H * 0.92);
      g.stroke();
      malAuge(g, W * 0.092, H * 0.43, W * 0.024, '#9db6c4', '#20201a');
    },
    arten: {
      olive: {
        innen: 'rgba(104,96,42,.92)',
        aussen: 'rgba(128,118,62,.6)',
        strahl: 'rgba(210,196,120,.35)',
        dicht: 46,
        fleck: (g, y, W, H) => {
          for (let i = 0; i < 46; i++) {
            g.fillStyle = 'rgba(28,26,16,.5)';
            g.beginPath();
            g.ellipse(hash(i, 1) * W, y + hash(i, 2) * H, 9 + hash(i, 3) * 13, 9 + hash(i, 4) * 12, i, 0, 7);
            g.fill();
          }
        },
      },
      weiss: { innen: 'rgba(240,234,214,.98)', aussen: 'rgba(236,230,212,.85)', strahl: 'rgba(255,255,255,.5)', dicht: 7 },
    },
    flossen: [
      {
        art: 'olive',
        L: [
          [0.31, 0.066, 0, 0.33, 0.092, 0],
          [0.35, 0.065, 0, 0.38, 0.118, 0],
          [0.39, 0.063, 0, 0.42, 0.088, 0],
        ],
      },
      {
        art: 'olive',
        L: [
          [0.43, 0.061, 0, 0.44, 0.076, 0],
          [0.5, 0.057, 0, 0.52, 0.098, 0],
          [0.65, 0.046, 0, 0.67, 0.09, 0],
          [0.8, 0.033, 0, 0.82, 0.076, 0],
          [0.9, 0.019, 0, 0.92, 0.042, 0],
        ],
      },
      {
        art: 'olive',
        L: [
          [0.52, -0.049, 0, 0.53, -0.056, 0.012],
          [0.62, -0.042, 0, 0.64, -0.058, 0.026],
          [0.78, -0.028, 0, 0.8, -0.054, 0.024],
          [0.9, -0.016, 0, 0.92, -0.036, 0.008],
        ],
      },
      {
        art: 'olive',
        L: [
          [0.905, 0.021, 0, 0.955, 0.054, 0],
          [0.92, 0.008, 0, 1.015, 0.036, 0],
          [0.92, 0, 0, 1.03, 0, 0],
          [0.92, -0.008, 0, 1.015, -0.034, 0],
          [0.905, -0.019, 0, 0.955, -0.05, 0],
        ],
      },
      ...[-1, 1].flatMap((s) => [
        /* fächerförmige Brustflossen liegen auf dem Boden */
        {
          art: 'olive',
          L: [
            [0.2, -0.004, s * 0.078, 0.235, -0.012, s * 0.18],
            [0.215, -0.012, s * 0.078, 0.3, -0.03, s * 0.195],
            [0.23, -0.022, s * 0.075, 0.345, -0.044, s * 0.16],
            [0.24, -0.03, s * 0.07, 0.34, -0.05, s * 0.105],
          ],
        },
        /* weisse Kehlflossen */
        {
          art: 'weiss',
          L: [
            [0.155, -0.036, s * 0.034, 0.2, -0.053, s * 0.115],
            [0.17, -0.04, s * 0.036, 0.225, -0.053, s * 0.13],
            [0.185, -0.043, s * 0.036, 0.225, -0.052, s * 0.09],
          ],
        },
      ]),
      /* Bartel am Kinn, zwei kleine an der Nase */
      {
        art: 'weiss',
        L: [
          [0.032, -0.022, -0.004, 0.012, -0.062, -0.002],
          [0.04, -0.024, 0.004, 0.014, -0.063, 0.002],
        ],
      },
      ...[-1, 1].map((s) => ({
        art: 'weiss',
        L: [
          [0.018, 0.012, s * 0.02, 0.002, 0.024, s * 0.03],
          [0.024, 0.014, s * 0.02, 0.003, 0.026, s * 0.03],
        ],
      })),
    ],
  });
  trueschenhaut = f.m;
  return f;
};
