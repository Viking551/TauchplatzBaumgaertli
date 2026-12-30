/* Zusatzausrüstung: Ersatzlampe am Gurt, Schreibtafel und Boje für die Beintasche. Oben = +y */
function baueErsatzlampe() {
  const G = new THREE.Group(),
    sw = std('#16181b', { metalness: 0.5, roughness: 0.4 }),
    gelb = std('#f2c230', { roughness: 0.45 }),
    gu = std('#0c0d0e', { roughness: 0.9 }),
    li = new THREE.Mesh(new THREE.CircleGeometry(0.0125, 20), std('#e9f0f2', { roughness: 0.15 }));
  li.rotation.x = Math.PI / 2;
  li.position.y = -0.0565;
  G.add(
    mesh(cylG(0.0125, 0.0125, 0.075, 20), sw, 0, 0, 0),
    mesh(cylG(0.0135, 0.0165, 0.022, 20), gelb, 0, -0.045, 0),
    mesh(cylG(0.0132, 0.0132, 0.014, 20), sw, 0, 0.042, 0),
    li,
  );
  /* zwei Gummiringe halten sie am Gurt, oben ein kleiner Karabiner */
  for (const y of [-0.018, 0.02]) {
    const r = mesh(new THREE.TorusGeometry(0.0145, 0.0032, 8, 22), gu, 0, y, 0);
    r.rotation.x = Math.PI / 2;
    G.add(r);
  }
  const k = mesh(
    new THREE.TorusGeometry(0.0085, 0.0018, 8, 20),
    std('#c3c8cb', { metalness: 0.95, roughness: 0.2 }),
    0,
    0.057,
    0,
  );
  k.scale.y = 1.4;
  G.add(k);
  return G;
}
function baueTafel() {
  const G = new THREE.Group(),
    bild = canvasTex(192, 256, (g, w, h) => {
      g.fillStyle = '#f4f5f0';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(70,90,100,.35)';
      g.lineWidth = 2;
      for (let y = 46; y < h - 10; y += 26) {
        g.beginPath();
        g.moveTo(14, y);
        g.lineTo(w - 14, y);
        g.stroke();
      }
      g.fillStyle = '#26343a';
      g.font = '600 20px Arial';
      g.fillText('Baumgärtli', 16, 36);
      g.fillText('40 m / 51 min', 16, 64);
      g.fillText('3 min auf 5 m', 16, 90);
    }),
    f = std('#ffffff', { map: bild, roughness: 0.6 }),
    p = std('#e9ebe5', { roughness: 0.6 });
  G.add(mesh(box(0.1, 0.135, 0.006), [p, p, p, p, f, p], 0, 0, 0));
  /* Bleistift an der Seite */
  G.add(
    mesh(cylG(0.0036, 0.0036, 0.1, 8), '#d9a21f', 0.056, 0, 0.002),
    mesh(new THREE.ConeGeometry(0.0036, 0.012, 8), '#3a2f25', 0.056, 0.056, 0.002),
  );
  return G;
}
function baueBoje() {
  const G = new THREE.Group(),
    or = std('#f0601c', { roughness: 0.6 }),
    k = mesh(cylG(0.026, 0.026, 0.135, 24), or, 0, 0, 0);
  G.add(k);
  /* aufgerollt, mit Gummi und kleinem Reel */
  for (const e of [-1, 1]) {
    const s = mesh(new THREE.TorusGeometry(0.0155, 0.0022, 6, 22), '#b8430f', 0, e * 0.0685, 0);
    s.rotation.x = Math.PI / 2;
    G.add(s);
  }
  const b = mesh(new THREE.TorusGeometry(0.0268, 0.003, 8, 26), '#141517', 0, -0.02, 0);
  b.rotation.x = Math.PI / 2;
  const r = mesh(cylG(0.022, 0.022, 0.02, 22), '#23282b', 0, -0.035, 0.04),
    w = mesh(cylG(0.0165, 0.0165, 0.022, 22), '#f3f3ea', 0, -0.035, 0.04);
  r.rotation.x = w.rotation.x = Math.PI / 2;
  G.add(b, r, w);
  return G;
}
