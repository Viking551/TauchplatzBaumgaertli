/* Egli (Flussbarsch), nach Fotos vom Baumgärtli: blaugrauer Rücken, heller Bauch, schwarze Querbänder,
   hohe stachlige Rückenflosse mit schwarzem Fleck. jung = schlanke, silbrige Jungfische */
const egliBau = (jung) => {
  const k = jung ? 0.68 : 1,
    f = (L) => L.map(([a, b, c, d, e, h]) => [a, b * k, c, d, e * (jung ? 0.66 : 1), h]);
  return baueFisch({
    profil: [
      [0, 0.002, -0.014, 0.01],
      [0.03, 0.022, -0.032, 0.026],
      [0.09, 0.052, -0.054, 0.042],
      [0.17, 0.088, -0.076, 0.054],
      [0.27, 0.116, -0.094, 0.06],
      [0.38, 0.12, -0.102, 0.057],
      [0.52, 0.1, -0.09, 0.046],
      [0.65, 0.07, -0.066, 0.032],
      [0.76, 0.044, -0.044, 0.02],
      [0.84, 0.032, -0.033, 0.012],
      [0.89, 0.034, -0.034, 0.006],
    ].map(([a, b, c, d]) => [a, b * k, c * k, d * k]),
    haut(g, W, H) {
      malVerlauf(
        g,
        W,
        H,
        jung
          ? [
              [0, '#6f7a55'],
              [0.2, '#a9a987'],
              [0.38, '#dcdccf'],
              [0.6, '#f2f4f6'],
              [1, '#ffffff'],
            ]
          : [
              [0, '#39463f'],
              [0.18, '#5d7379'],
              [0.36, '#93a8ae'],
              [0.56, '#cfd0c4'],
              [0.75, '#eceadf'],
              [1, '#f7f5ee'],
            ],
      );
      malSchuppen(g, W, H, 'rgba(255,255,255,.17)', 'rgba(30,40,46,.16)');
      /* Querbänder: breit am Rücken, unten spitz */
      const st = jung ? 0.24 : 0.92;
      for (const [u, l, b] of [
        [0.235, 0.7, 20],
        [0.33, 0.4, 13],
        [0.4, 0.78, 27],
        [0.51, 0.42, 15],
        [0.59, 0.72, 25],
        [0.69, 0.45, 13],
        [0.76, 0.66, 21],
        [0.88, 0.55, 17],
      ]) {
        const x = u * W;
        for (let i = 6; i > 0; i--) {
          const q = b * (0.55 + i * 0.13);
          g.fillStyle = `rgba(14,18,22,${(st * 0.27).toFixed(2)})`;
          g.beginPath();
          g.moveTo(x - q, 0);
          g.quadraticCurveTo(x - q * 0.7, H * l * 0.6, x - q * 0.1 - 6, H * l);
          g.quadraticCurveTo(x + q * 0.75, H * l * 0.55, x + q, 0);
          g.fill();
        }
      }
      /* Kiemendeckel und Maul */
      const kd = g.createRadialGradient(W * 0.17, H * 0.5, 10, W * 0.17, H * 0.5, 90);
      kd.addColorStop(0, jung ? 'rgba(255,220,225,.5)' : 'rgba(120,120,190,.45)');
      kd.addColorStop(1, 'rgba(190,170,190,0)');
      g.fillStyle = kd;
      g.fillRect(0, 0, W * 0.3, H);
      g.strokeStyle = 'rgba(24,30,34,.55)';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(W * 0.2, H * 0.2);
      g.quadraticCurveTo(W * 0.265, H * 0.52, W * 0.19, H * 0.86);
      g.stroke();
      g.beginPath();
      g.moveTo(0, H * 0.56);
      g.quadraticCurveTo(W * 0.04, H * 0.6, W * 0.075, H * 0.7);
      g.stroke();
      malAuge(g, W * 0.095, H * 0.36, jung ? 42 : 30, jung ? '#eef0ee' : '#8f86a0');
    },
    arten: {
      ruecken: {
        innen: 'rgba(120,122,120,.62)',
        aussen: 'rgba(170,168,170,.42)',
        strahl: 'rgba(245,238,240,.75)',
        dicht: 15,
        fleck: (g, y, W, H) => {
          const q = g.createRadialGradient(W * 0.93, y + H * 0.3, 5, W * 0.93, y + H * 0.3, 75);
          q.addColorStop(0, 'rgba(8,10,14,.95)');
          q.addColorStop(1, 'rgba(8,10,14,0)');
          g.fillStyle = q;
          g.fillRect(W * 0.7, y, W * 0.3, H);
        },
      },
      gelb: { innen: 'rgba(150,140,82,.65)', aussen: 'rgba(196,184,128,.4)', dicht: 16 },
      rot: { innen: jung ? 'rgba(206,150,96,.6)' : 'rgba(208,112,34,.88)', aussen: 'rgba(238,170,84,.62)', dicht: 14 },
    },
    flossen: [
      {
        art: 'ruecken',
        L: f([
          [0.22, 0.1, 0, 0.24, 0.125, 0],
          [0.28, 0.115, 0, 0.3, 0.235, 0],
          [0.36, 0.118, 0, 0.4, 0.27, 0],
          [0.44, 0.112, 0, 0.5, 0.235, 0],
          [0.52, 0.098, 0, 0.57, 0.125, 0],
        ]),
      },
      {
        art: 'gelb',
        L: f([
          [0.56, 0.088, 0, 0.58, 0.18, 0],
          [0.63, 0.073, 0, 0.67, 0.17, 0],
          [0.7, 0.056, 0, 0.75, 0.105, 0],
          [0.75, 0.044, 0, 0.79, 0.058, 0],
        ]),
      },
      {
        art: 'rot',
        L: f([
          [0.61, -0.072, 0, 0.64, -0.155, 0],
          [0.67, -0.06, 0, 0.72, -0.13, 0],
          [0.73, -0.048, 0, 0.77, -0.064, 0],
        ]),
      },
      {
        art: 'rot',
        L: f([
          [0.87, 0.032, 0, 1.03, 0.115, 0],
          [0.88, 0.015, 0, 0.99, 0.05, 0],
          [0.885, 0, 0, 0.955, 0, 0],
          [0.88, -0.015, 0, 0.99, -0.05, 0],
          [0.87, -0.032, 0, 1.03, -0.115, 0],
        ]),
      },
      ...[-1, 1].flatMap((s) => [
        {
          art: 'rot',
          L: f([
            [0.28, -0.09, s * 0.022, 0.34, -0.165, s * 0.05],
            [0.31, -0.094, s * 0.02, 0.4, -0.155, s * 0.045],
            [0.34, -0.097, s * 0.016, 0.41, -0.112, s * 0.03],
          ]),
        },
        {
          art: 'gelb',
          L: f([
            [0.215, -0.012, s * 0.054, 0.31, 0.012, s * 0.092],
            [0.22, -0.03, s * 0.054, 0.335, -0.03, s * 0.098],
            [0.225, -0.048, s * 0.052, 0.31, -0.07, s * 0.084],
          ]),
        },
      ]),
    ],
  });
};
const EGLI = egliBau(false),
  JUNGFISCH = egliBau(true);
