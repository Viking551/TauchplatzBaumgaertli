/* Die drei geführten Tauchgänge auf dem gemessenen Seegrund: vom Einstieg rechts hinunter, nach rund 8 Minuten
   der Baum auf 25 m, dann über das Geröllfeld zur Steilwand, die beim Haus am Ufer beginnt und bis 50 m reicht.
   Jeder Punkt: [x, Tiefe, z, was dort passiert]. x: 43 bis 58 Lichtleiter, Baum, Hase und Zwerg, 56 bis 80 Geröllfeld, ab 66 die Steilwand.
   text = Untertitel, bild = Kamera, halt = Sekunden Pause, zeigt = worauf Nik zeigt, min = Tauchminute auf der Anzeige */
const ROUTEN = (() => {
  const start = [
      [-2, 0.5, -4.8, { text: 'Abtauchen beim Einstieg', bild: ['hinten'], min: 0 }],
      [-1, 1.9, -9],
      [5, 4, -16.6, { text: 'Junge Egli im Schwarm', bild: ['nah', 'jung', 1.5, 0.3, -5.2] }],
      [12, 7.4, -25, { text: 'Rechts den Hang hinunter', bild: ['seite'], min: 2 }],
    ],
    heim = [
      [-2.6, 5, -20.2, { text: 'Sicherheitsstopp auf 5 m, 3 Minuten', bild: ['seite'], halt: 2.4 }],
      [-1.2, 5, -19.6, { halt: 2.4 }],
      [-1.8, 2.8, -11.4, { text: 'Auftauchen in der Schneise', bild: ['hinten'] }],
      [-2, 0.5, -4.8],
    ],
    /* zur Dose mit dem Lichtleiter, um den Baum und hinauf zu Hase und Zwerg */
    baum = [
      [20, 12.4, -33, { text: 'Der Baumgärtli-Hecht', zeigt: 'hecht', halt: 1.6, min: 4 }],
      [34, 15.6, -36],
      [43.6, 18.4, -37.8, { text: 'Quer über das Geröllfeld', bild: ['hinten'], min: 6 }],
      [
        48.8,
        21.9,
        -44.2,
        { text: 'Lampe ans Kabelende, und der Lichtleiter leuchtet', bild: ['licht'], licht: 'an', halt: 4.6, min: 7 },
      ],
      [49, 22, -44.5, { text: 'Und so sieht es bei Nacht aus', licht: 'nacht', halt: 5 }],
      [50.6, 23.4, -48, { text: 'Der Baum auf 25 m, rund 8 m hoch', bild: ['zu', 'baum'], zeigt: 'baum', halt: 2.4, min: 8 }],
      [56.6, 19.4, -47, { text: 'Einmal um die Krone herum', bild: ['seite'] }],
      [
        56.8,
        19.8,
        -38,
        { text: 'Hase und Gartenzwerg auf 22 m', bild: ['nah', 'hase', 0.4, 0.5, -3.3, 0.46], zeigt: 'hase', halt: 2.2, min: 10 },
      ],
    ],
    /* flach am Ufer entlang zurück */
    zurueck = [
      [64, 4.6, -21, { text: 'Zurück ins Flache', bild: ['vorne'] }],
      [58.8, 4.4, -19.8, { text: 'Die Röhre auf 5 m', bild: ['zu', 'rohr'], zeigt: 'rohr', halt: 1 }],
      [46, 4.6, -18.6, { text: 'Flach am Ufer entlang zurück', bild: ['hinten'] }],
      [28, 4.6, -24],
      [14, 4.6, -24],
      [5, 4.8, -21],
    ];
  return {
    owd: {
      name: 'OWD',
      tief: 18,
      punkte: [
        ...start,
        [24, 7.6, -27, { text: 'Der Baumgärtli-Hecht', zeigt: 'hecht', halt: 1.8, min: 5 }],
        [40, 9, -25, { bild: ['hinten'] }],
        [58, 10.4, -26.4, { text: 'Über dem Geröllfeld', bild: ['oben'], min: 8 }],
        [
          70,
          12.4,
          -32.5,
          { text: 'Hier beginnt die Steilwand, gleich vor dem Haus', bild: ['weit', 'wand'], zeigt: 'wand', min: 10 },
        ],
        [76, 14.2, -38.6],
        [
          82,
          18,
          -38.4,
          {
            text: '18 m. Die Wand geht weiter bis 50 m, für OWD ist hier Schluss.',
            bild: ['seite', 'wand'],
            halt: 2,
            min: 13,
          },
        ],
        [77.6, 12.4, -36, { text: 'Gemütlich zurück und langsam hinauf', bild: ['seite', 'wand'] }],
        [71, 7.4, -27, { min: 18 }],
        ...zurueck,
        ...heim,
      ],
      funde: ['hecht', 'wand', 'rohr'],
      schluss: 'Super getaucht! Mit dem Advanced zeige ich dir den Baum auf 25 m.',
    },
    aowd: {
      name: 'Advanced',
      tief: 30,
      punkte: [
        ...start,
        ...baum,
        [68, 20.4, -43, { text: 'Weiter nach rechts über das Geröllfeld', bild: ['hinten'], min: 11 }],
        [79, 22.4, -43, { text: 'Die Steilwand: vom Ufer bis auf 50 m', bild: ['weit', 'wand'], zeigt: 'wand', min: 13 }],
        [87, 27.6, -47, { bild: ['seite', 'wand'] }],
        [93, 30, -53.4, { text: '30 m. Hier ist für Advanced Schluss.', bild: ['seite', 'wand'], halt: 1.8, min: 15 }],
        [87, 22.6, -43.4, { text: 'Der Wand entlang wieder hinauf', bild: ['unten', 'wand'] }],
        [80.4, 15.4, -37.6],
        [73, 8.6, -29, { min: 22 }],
        ...zurueck,
        ...heim,
      ],
      funde: ['hecht', 'geroell', 'licht', 'baum', 'hase', 'zwerg', 'wand', 'rohr'],
      schluss: 'Stark! Mit dem Deep-Brevet tauchen wir an der Wand hinunter zu den Trüschen auf 40 m.',
    },
    deep: {
      name: 'Deep',
      tief: 40,
      profil: true, // Tauchprofil einblenden
      /* Tauchminuten nach einem echten Logbucheintrag: tiefster Punkt nach rund 16, Ende nach 51 Minuten. 'x,Tiefe': Minute */
      minuten: {
        '5,4': 2.5,
        '12,7.4': 4.5,
        '20,12.4': 6,
        '43.6,18.4': 7.5,
        '48.8,21.9': 8.5,
        '50.6,23.4': 10,
        '56.8,19.8': 11,
        '79,22.4': 12.5,
        '93,29.4': 13.5,
        '110.2,37.3': 14.8,
        '108,40': 16,
        '101,31': 19,
        '92,22.4': 22.5,
        '82.4,15.4': 29,
        '73,8.6': 36,
        '58.8,4.4': 40,
        '5,4.8': 45,
        '-2.6,5': 46,
        '-1.2,5': 48.5,
        ende: 51,
      },
      punkte: [
        ...start,
        ...baum,
        [68, 20.4, -43, { text: 'Weiter nach rechts über das Geröllfeld', bild: ['hinten'], min: 11 }],
        [79, 22.4, -43, { text: 'Die Steilwand: vom Ufer bis auf 50 m', bild: ['weit', 'wand'], zeigt: 'wand', min: 13 }],
        [93, 29.4, -52.6, { bild: ['seite', 'wand'] }],
        [
          110.2,
          37.3,
          -65.4,
          {
            text: 'Drei Trüschen am Fuss der Wand',
            bild: ['nah', 'trusch'],
            zeigt: 'trusch',
            halt: 2.6,
            min: 16,
          },
        ],
        [108, 40, -68.4, { text: '40 m, der tiefste Punkt. Die Wand reicht bis 50 m.', bild: ['seite', 'wand'], halt: 1.8 }],
        [101, 31, -57.4, { text: 'Der Wand entlang wieder hinauf', bild: ['seite', 'wand'], min: 18 }],
        [92, 22.4, -47.6],
        [82.4, 15.4, -38.8, { bild: ['unten', 'wand'], min: 23 }],
        [73, 8.6, -29],
        ...zurueck,
        ...heim,
      ],
      funde: ['hecht', 'geroell', 'licht', 'baum', 'hase', 'zwerg', 'wand', 'trusch', 'rohr'],
      schluss: 'Vierzig Meter, und du bist ruhig geblieben. Respekt, das war ein schöner Tauchgang!',
    },
  };
})();
/* Aus den Punkten Zeiten, Kameras und Untertitel ableiten. Tempo in m/s */
for (const k in ROUTEN) {
  const r = ROUTEN[k],
    TEMPO = { owd: 3, aowd: 3.4, deep: 3.7 }[k];
  Object.assign(r, { weg: [], bilder: [], texte: [], zeigt: [], licht: [], uhr: [], tempo: 1 });
  let z = 0,
    v = null;
  for (const [x, d, zz, o = {}] of r.punkte) {
    const alt = z;
    if (v) z += Math.max(1.2, Math.hypot(x - v[0], d - v[1], zz - v[2]) / TEMPO);
    const vor = v ? alt + (z - alt) * 0.45 : 0;
    const mi = r.minuten ? (r.minuten[x + ',' + d] ?? (v ? null : 0)) : o.min;
    if (mi != null) r.uhr.push([z, mi]);
    if (o.text) r.texte.push([vor, o.text]);
    if (o.bild) r.bilder.push([vor, ...o.bild]);
    if (o.zeigt === 'hecht') r.hecht = z + 0.6;
    r.weg.push([z, x, -d, zz]);
    if (o.halt) {
      /* beim Halt langsam weitergleiten */
      z += o.halt;
      const n = r.punkte[r.punkte.findIndex((q) => q[0] === x && q[1] === d && q[2] === zz) + 1],
        l = Math.hypot(n[0] - x, n[1] - d, n[2] - zz),
        f = Math.min(0.3, (0.55 * o.halt) / l);
      r.weg.push([z, x + (n[0] - x) * f, -(d + (n[1] - d) * f), zz + (n[2] - zz) * f]);
    }
    if (o.licht) r.licht.push([o.licht === 'an' ? z - (o.halt || 0) - 0.9 : z - (o.halt || 0) - 0.5, z + 0.1, o.licht]);
    if (o.zeigt) r.zeigt.push([vor + 0.6, z + 0.9, o.zeigt]);
    v = [x, d, zz];
  }
  r.dauer = z;
  /* bis zum Auftauchen vergehen noch rund 12 Minuten */
  r.uhr.push([z, r.minuten ? r.minuten.ende : r.uhr[r.uhr.length - 1][1] + 12]);
}
/* Ort auf dem Weg zur Zeit s, weich durch alle Punkte */
function routenOrt(r, s, ziel) {
  const K = r.weg,
    n = K.length - 1;
  s = Math.max(0, Math.min(r.dauer, s));
  let i = 0;
  while (i < n - 1 && K[i + 1][0] < s) i++;
  const a = K[i],
    b = K[i + 1],
    h = b[0] - a[0],
    u = (s - a[0]) / h,
    st = (j, k) => {
      if (j <= 0 || j >= n) return 0;
      return (K[j + 1][k] - K[j - 1][k]) / (K[j + 1][0] - K[j - 1][0]);
    },
    f = (k) => {
      const u2 = u * u,
        u3 = u2 * u;
      return (
        (2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * h * st(i, k) + (3 * u2 - 2 * u3) * b[k] + (u3 - u2) * h * st(i + 1, k)
      );
    };
  return ziel.set(f(1), Math.max(-r.tief, f(2)), f(3));
}
/* Tauchminute zur Zeit s */
const routenMinute = (r, s) => Math.round(routenZeit(r, s));
function routenZeit(r, s) {
  const U = r.uhr;
  let i = 1;
  while (i < U.length - 1 && U[i][0] < s) i++;
  const [a, m] = U[i - 1],
    [b, n] = U[i];
  return m + (n - m) * Math.max(0, Math.min(1, (s - a) / (b - a)));
}
