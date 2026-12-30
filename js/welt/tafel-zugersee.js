/* Tafel mit Zugersee-Karte */
/* Infotafel mit Zugersee-Karte und Tauchflagge */
{
  const BW = 1.55,
    BH = 3.1,
    t = canvasTex(1024, 2048, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, '#12333b');
      q.addColorStop(1, '#0a2128');
      g.fillStyle = q;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,.55)';
      g.lineWidth = 4;
      g.strokeRect(22, 22, w - 44, h - 44);
      g.textAlign = 'center';
      g.fillStyle = '#ffd84a';
      g.font = '700 128px "Barlow Condensed","Arial Narrow",Arial';
      g.fillText('Baumgärtli', w / 2, 168);
      g.fillStyle = '#dfeaec';
      g.font = '500 46px Barlow,Arial';
      g.fillText('Tauchplatz Immensee, Zugersee', w / 2, 236);
      const k = 1650 / KARTE.h;
      g.save();
      g.translate((w - KARTE.w * k) / 2 + 18, 300);
      g.scale(k, k);
      const aus = new Path2D(KARTE.f);
      g.fillStyle = '#1b5a6b';
      g.fill(aus);
      g.fillStyle = '#ffffff';
      g.fill(new Path2D(KARTE.p), 'evenodd');
      g.textBaseline = 'middle';
      for (const [n, x, y, s] of KARTE.o) {
        const da = n === 'Baumgärtli';
        if (!da) {
          g.fillStyle = '#fff';
          g.beginPath();
          g.arc(x, y, 17, 0, 7);
          g.fill();
        }
        g.fillStyle = da ? '#ff4b3e' : '#fff';
        g.font = (da ? '700 150px' : '600 112px') + ' Barlow,Arial';
        g.textAlign = s > 0 ? 'left' : 'right';
        if (da) {
          g.textAlign = 'right';
          g.fillText(n, x - 40, y + 150);
        } else g.fillText(n, x + s * 50, y + 4);
      }
      {
        const [, x, y] = KARTE.o.find((o) => o[0] === 'Baumgärtli');
        g.translate(x, y);
        g.lineWidth = 26;
        g.strokeStyle = 'rgba(255,60,48,.9)';
        g.beginPath();
        g.ellipse(0, 0, 120, 52, 0, 0, 7);
        g.stroke();
        g.fillStyle = '#e8261b';
        g.strokeStyle = '#fff';
        g.lineWidth = 20;
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(-40, -120, -150, -200, -150, -320);
        g.arc(0, -320, 150, Math.PI, 0);
        g.bezierCurveTo(150, -200, 40, -120, 0, 0);
        g.fill();
        g.stroke();
        g.fillStyle = '#fff';
        g.beginPath();
        g.arc(0, -320, 58, 0, 7);
        g.fill();
      }
      g.restore();
    });
  t.anisotropy = 16;
  const g = new THREE.Group(),
    al = std('#8f969a', { metalness: 0.8, roughness: 0.35 });
  g.add(mesh(box(BW + 0.05, BH + 0.05, 0.05), std('#20282b', { metalness: 0.5, roughness: 0.45 }), 0, 2.1, 0));
  for (const x of [-1, 1]) g.add(mesh(cylG(0.04, 0.04, 3.8, 16), al, x * (BW / 2 + 0.07), 1.8, 0));
  for (const y of [1, 3.2]) g.add(mesh(box(BW + 0.16, 0.05, 0.03), al, 0, y, 0));
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(BW, BH),
      std('#ffffff', {
        map: t,
        roughness: 0.5,
        emissive: '#ffffff',
        emissiveMap: t,
        emissiveIntensity: 0.35,
        envMapIntensity: 0.4,
      }),
    );
    m.position.set(0, 2.1, s * 0.031);
    if (s < 0) m.rotation.y = Math.PI;
    g.add(m);
  }
  g.rotation.y = 0.2;
  W(g, 1.7, Y0 - 0.1, 10.9);
  block.push([1.7, 10.9, 0.8]);
}
