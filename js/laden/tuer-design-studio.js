/* Laden: Tür zum Design Studio */
{
  const { haupt, one, pl, sign } = LADEN;
  LADEN.Z = haupt;
  /* Tür zum Design Studio */
  {
    const z = 5.85,
      x = RX - 0.03;
    one(mesh(box(0.08, 2.5, 1.36), '#17191b'), x, 1.25, z);
    const m = canvasTex(512, 1024, (g, w, h) => {
      g.fillStyle = '#1f6a70';
      g.fillRect(0, 0, w, h);
      const q = g.createLinearGradient(0, 60, 0, 820);
      q.addColorStop(0, '#f6e7c6');
      q.addColorStop(1, '#d9b98a');
      g.fillStyle = q;
      g.fillRect(56, 60, w - 112, 760);
      g.save();
      g.beginPath();
      g.rect(56, 60, w - 112, 760);
      g.clip();
      g.filter = 'blur(5px)';
      for (let i = 0; i < 22; i++) {
        g.save();
        g.translate(90 + hash(i, 1) * 340, 90 + hash(i, 2) * 430);
        g.rotate((hash(i, 3) - 0.5) * 0.4);
        g.fillStyle = '#fbfaf4';
        g.fillRect(-32, -42, 64, 84);
        g.strokeStyle = '#777';
        g.lineWidth = 3;
        g.strokeRect(-14, -20, 28, 38);
        g.restore();
      }
      g.fillStyle = '#7a5a3a';
      g.fillRect(90, 600, 300, 22);
      g.fillStyle = '#14181c';
      g.fillRect(130, 470, 220, 110);
      g.fillStyle = '#7fc4e8';
      g.fillRect(138, 478, 204, 94);
      g.filter = 'none';
      g.restore();
      g.fillStyle = 'rgba(11,34,38,.88)';
      g.fillRect(56, 250, w - 112, 190);
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.font = '700 96px "Barlow Condensed","Arial Narrow",Arial';
      g.fillText('DESIGN', w / 2, 336);
      g.fillText('STUDIO', w / 2, 422);
      g.fillStyle = '#184f54';
      g.fillRect(56, 850, w - 112, 120);
    });
    pl(1.14, 2.28, std('#fff', { map: m, roughness: 0.4 }), RX - 0.075, 1.17, z, -Math.PI / 2);
    one(mesh(box(0.05, 0.34, 0.035), '#c3c7ca'), RX - 0.12, 1.06, z - 0.44);
    sign('Design Studio', RX - 0.05, 2.82, z, -Math.PI / 2, 1.9);
  }
}
