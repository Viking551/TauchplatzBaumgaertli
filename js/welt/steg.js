/* Holzsteg beim Restaurant: verwitterte Bretter auf Pfählen, die bis auf den Seegrund reichen (nach Foto) */
const STEG = { x: -51, breit: 0.8, vorn: -25, unten: -2.8, oben: 1.7, deck: 0.62 };
{
  const { x, vorn, unten, oben, deck } = STEG,
    grau = HOLZ([88, 84, 78], [142, 137, 128], 4),
    brett = std('#c9c6bf', { map: grau, roughness: 0.92 }),
    balken = std('#a19b90', { map: grau, roughness: 0.95 }),
    alge = std('#7a8152', { map: grau, normalMap: KORN, roughness: 1 }),
    Y1 = ground(x, oben) + 0.04,
    M = new THREE.Matrix4(),
    Q = new THREE.Quaternion(),
    E = new THREE.Euler();
  /* Höhe der Lauffläche: erst die Treppe hinunter, dann eben */
  STEG.hoehe = (z) => (z >= unten ? deck + ((Y1 - deck) * (z - unten)) / (oben - unten) : deck);
  /* true, wenn man auf dem Steg steht (und nicht darunter schwimmt) */
  STEG.auf = (X, Z, y) => Math.abs(X - x) < STEG.breit && Z < oben && Z > vorn && y > STEG.hoehe(Z) - 0.8;
  STEG.boden = (X, Z, y) => (STEG.auf(X, Z, y) ? STEG.hoehe(Z) : tritt(X, Z));
  /* Bretter quer, jedes ein wenig anders */
  const n = Math.floor((unten - vorn) / 0.155),
    B = new THREE.InstancedMesh(wuv(box(1.6, 0.045, 0.14), 0.7), brett, n),
    C = new THREE.Color();
  for (let i = 0; i < n; i++) {
    M.compose(
      V3(x + (hash(i, 3) - 0.5) * 0.05, deck - 0.024 + (hash(i, 4) - 0.5) * 0.008, vorn + 0.08 + i * 0.155),
      Q.setFromEuler(E.set(0, (hash(i, 5) - 0.5) * 0.02, (hash(i, 6) - 0.5) * 0.012)),
      V3(1, 1, 1),
    );
    B.setMatrixAt(i, M);
    B.setColorAt(i, C.setScalar(0.78 + hash(i, 7) * 0.4));
  }
  B.castShadow = B.receiveShadow = true;
  B.frustumCulled = false;
  world.add(B);
  /* Längsbalken */
  const lang = unten - vorn;
  for (const e of [-0.6, 0.6]) W(mesh(wuv(box(0.1, 0.17, lang), 0.6), balken), x + e, deck - 0.13, (unten + vorn) / 2);
  /* Treppe vom Ufer hinunter */
  const st = 14,
    neig = Math.atan2(Y1 - deck, oben - unten),
    sl = Math.hypot(Y1 - deck, oben - unten);
  for (let i = 0; i < st; i++) {
    const z = unten + ((i + 0.5) / st) * (oben - unten),
      m = W(mesh(wuv(box(1.5, 0.05, 0.32), 0.7), brett), x, STEG.hoehe(z) - 0.03, z);
    m.receiveShadow = true;
  }
  for (const e of [-0.7, 0.7]) {
    const m = W(mesh(wuv(box(0.07, 0.2, sl + 0.2), 0.6), balken), x + e, (Y1 + deck) / 2 - 0.12, (oben + unten) / 2);
    m.rotation.x = -neig;
  }
  /* Pfähle: oben helles Holz, unter Wasser mit Algen und Muscheln bewachsen */
  const muschel = [],
    pfahl = (X, z, r, hoch, schief = 0) => {
      const g = ground(X, z),
        a = -0.12,
        o = W(mesh(wuv(cyl(r * 0.94, r, hoch - a, 16), 0.6), balken), X, (hoch + a) / 2, z),
        u = W(mesh(wuv(cyl(r * 1.05, r * 1.18, a - g + 0.5, 16, 1), 0.5), alge), X, (a + g - 0.5) / 2, z);
      o.rotation.z = u.rotation.z = schief;
      o.position.x -= (Math.sin(schief) * (hoch + a)) / 2;
      u.position.x -= (Math.sin(schief) * (a + g)) / 2;
      W(mesh(cyl(r * 0.8, r * 0.94, 0.02, 16), '#66615a'), X - Math.sin(schief) * hoch, hoch + 0.01, z);
      block.push([X, z, r - 0.18]);
      const k = Math.round((a - g) * 26);
      for (let i = 0; i < k; i++) {
        const w = hash(i, X * 3 + z) * 6.28,
          y = a - 0.3 - (a - 0.3 - g) * hash(i, z * 5 + 1);
        muschel.push([X + Math.cos(w) * r * 1.12, y, z + Math.sin(w) * r * 1.12, w, 0.018 + hash(i, z + 9) * 0.022]);
      }
    };
  const reihe = [
    /* z, Dicke, Höhe über Wasser */
    [vorn + 0.25, 0.075, 1.75],
    [-20.4, 0.125, 1.95],
    [-15.6, 0.08, 0.6],
    [-11, 0.075, 1.8],
    [-6.6, 0.075, 1.75],
    [-3, 0.085, 0.6],
  ];
  for (const [z, r, h] of reihe) {
    for (const e of [-1, 1]) pfahl(x + e * (0.82 + r), z + e * 0.12, r, h + e * 0.09, e * 0.012);
    W(mesh(wuv(box(2, 0.15, 0.13), 0.6), balken), x, deck - 0.29, z);
  }
  /* zwei einzelne Pfähle zum Festmachen */
  pfahl(-57.5, -9, 0.13, 0.9, 0.03);
  pfahl(-46.4, -14.5, 0.11, 1.1, -0.02);
  const mm = new THREE.InstancedMesh(ball(1, 7, 5), std('#ffffff', { roughness: 0.6 }), muschel.length);
  muschel.forEach(([X, y, z, w, s], i) => {
    M.compose(V3(X, y, z), Q.setFromEuler(E.set(i, -w, i * 2)), V3(s * 0.7, s * 1.3, s));
    mm.setMatrixAt(i, M);
    mm.setColorAt(i, C.set(i % 4 ? '#3b352a' : '#a89a76'));
  });
  mm.frustumCulled = false;
  world.add(mm);
  /* Leiter am Ende */
  for (const e of [-0.22, 0.22])
    W(mesh(cyl(0.022, 0.022, 2.5, 10), std('#aeb4b6', { metalness: 0.6, roughness: 0.35 })), x + e, 0.05, vorn - 0.06);
  for (let i = 0; i < 6; i++) {
    const m = W(
      mesh(cyl(0.018, 0.018, 0.44, 8), std('#aeb4b6', { metalness: 0.6, roughness: 0.35 })),
      x,
      0.45 - i * 0.28,
      vorn - 0.06,
    );
    m.rotation.z = Math.PI / 2;
  }
}
