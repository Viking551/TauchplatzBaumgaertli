/* Studio: Zeichenprogramm auf dem Bildschirm */
/* Bildschirm: Zeichenprogramm, in dem der Hecht Strich für Strich entsteht */
{
  const W = 1200,
    H = 504,
    c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d'),
    grund = document.createElement('canvas');
  grund.width = W;
  grund.height = H;
  const b = grund.getContext('2d'),
    s = STIFT(b, 5);
  b.fillStyle = '#23272c';
  b.fillRect(0, 0, W, H);
  b.fillStyle = '#15181c';
  b.fillRect(0, 0, W, 30);
  b.fillRect(0, 30, 52, H);
  b.fillStyle = '#1b1f24';
  b.fillRect(W - 250, 30, 250, H);
  b.fillStyle = '#dfe4e8';
  b.font = '600 16px Barlow,Arial';
  b.fillText('5bar Design Studio    Datei   Bearbeiten   Ansicht   Stoff', 64, 21);
  ['#d8405a', '#f2c230', '#5d9a2c'].forEach((q, i) => {
    b.fillStyle = q;
    b.beginPath();
    b.arc(16 + i * 14, 15, 4.5, 0, 7);
    b.fill();
  });
  for (let i = 0; i < 10; i++) {
    b.fillStyle = i === 3 ? '#2a8f97' : '#30363d';
    b.fillRect(10, 44 + i * 43, 32, 32);
    b.strokeStyle = '#dfe4e8';
    b.lineWidth = 2;
    b.beginPath();
    if (i % 3 === 0) {
      b.moveTo(18, 68 + i * 43);
      b.lineTo(34, 52 + i * 43);
    } else if (i % 3 === 1) b.arc(26, 60 + i * 43, 8, 0, 7);
    else b.rect(18, 52 + i * 43, 16, 16);
    b.stroke();
  }
  b.fillStyle = '#f3f1ec';
  b.fillRect(78, 48, W - 354, H - 66);
  s.hood(270, 310, 262, { farbe: '#22304e', fa: 0.95, c: '#0f1626', a: 0.9 });
  s.hood(705, 310, 262, { hinten: 1, farbe: '#22304e', fa: 0.95, c: '#0f1626', a: 0.9 });
  s.text('vorne', 92, 80, 20, '#7a7f85', 0);
  s.text('hinten', 500, 80, 20, '#7a7f85', 0);
  b.fillStyle = '#dfe4e8';
  b.font = '600 16px Barlow,Arial';
  b.fillText('Farben', W - 234, 58);
  ['#22304e', '#1f7a80', '#d8405a', '#f2c230', '#5d9a2c', '#ece8df', '#1c1c20', '#7cc6b0', '#e07a2c', '#8d3f62'].forEach(
    (q, i) => {
      b.fillStyle = q;
      b.fillRect(W - 234 + (i % 5) * 43, 70 + ((i / 5) | 0) * 43, 37, 37);
    },
  );
  b.fillStyle = '#dfe4e8';
  b.fillText('Ebenen', W - 234, 186);
  ['Hecht Linien', 'Schuppen', 'Logo Nacken', 'Kordeln', 'Stoff'].forEach((q, i) => {
    b.fillStyle = i ? '#262b31' : '#2a5f66';
    b.fillRect(W - 238, 198 + i * 40, 226, 34);
    b.fillStyle = '#dfe4e8';
    b.fillText(q, W - 196, 220 + i * 40);
    b.fillStyle = '#5b636b';
    b.fillRect(W - 230, 204 + i * 40, 24, 22);
  });
  const tx = sr(new THREE.CanvasTexture(c));
  LINA.schirm.material.map = tx;
  LINA.schirm.material.needsUpdate = true;
  const kv = (P, z) =>
      new THREE.CatmullRomCurve3(
        P.map((p) => V3(...p, 0)),
        z,
        'centripetal',
      ),
    Z = [];
  const hx = 705,
    hy = 320,
    hb = 82;
  const HPx = s.HP.map((p) => [hx + p[0] * hb, hy + p[1] * hb]);
  Z.push(kv(HPx).getPoints(110));
  Z.push(
    kv([
      [hx - 0.5 * hb, hy - 0.13 * hb],
      [hx - 0.44 * hb, hy],
      [hx - 0.5 * hb, hy + 0.11 * hb],
    ]).getPoints(8),
  );
  for (let i = 0; i < 11; i++)
    Z.push(
      kv([
        [hx + (-0.32 + i * 0.095) * hb, hy - 0.1 * hb],
        [hx + (-0.29 + i * 0.095) * hb, hy],
        [hx + (-0.33 + i * 0.095) * hb, hy + 0.1 * hb],
      ]).getPoints(8),
    );
  const ges = Z.reduce((a, z) => a + z.length, 0);
  let uhr = 0,
    n = 40;
  LINA.cv = [c, grund];
  LINA.malen = (dt, arbeitet) => {
    uhr -= dt;
    if (uhr > 0) return;
    uhr = 0.2;
    if (arbeitet) n = (n + 2) % (ges + 26);
    g.drawImage(grund, 0, 0);
    g.strokeStyle = '#b9e34f';
    g.lineWidth = 3;
    g.lineCap = 'round';
    let r = n,
      x = hx,
      y = hy;
    for (const z of Z) {
      if (r <= 0) break;
      g.beginPath();
      for (let i = 0; i < z.length && i < r; i++) {
        g[i ? 'lineTo' : 'moveTo'](z[i].x, z[i].y);
        x = z[i].x;
        y = z[i].y;
      }
      g.stroke();
      r -= z.length;
    }
    g.fillStyle = '#fff';
    g.strokeStyle = '#111';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + 4, y + 21);
    g.lineTo(x + 9, y + 15);
    g.lineTo(x + 17, y + 15);
    g.closePath();
    g.fill();
    g.stroke();
    tx.needsUpdate = true;
  };
  LINA.malen(1, true);
}
