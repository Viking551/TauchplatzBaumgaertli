/* Kleine Karte oben links */
/* Radar: Ausschnitt der Gegend, dreht mit der Blickrichtung */
const plan = (() => {
  const n = 512,
    c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d'),
    I = g.createImageData(n, n),
    X = (i) => 138 - (i / n) * 220,
    Z = (j) => 60 - (j / n) * 220;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      /* nur jeden zweiten Punkt rechnen, das spart Zeit beim Start */
      if (i % 2 || j % 2) {
        const v = ((j - (j % 2)) * n + i - (i % 2)) * 4;
        for (let c = 0; c < 4; c++) I.data[(j * n + i) * 4 + c] = I.data[v + c];
        continue;
      }
      const x = X(i),
        z = Z(j),
        y = ground(x, z),
        k = (j * n + i) * 4,
        d = -y;
      const q =
        d > 0
          ? [70 - Math.min(42, d * 0.8), 112 - Math.min(80, d), 122 - Math.min(72, d * 0.8)]
          : z > hillZ(x)
            ? [70, 88, 60]
            : [108, 116, 92];
      I.data[k] = q[0];
      I.data[k + 1] = q[1];
      I.data[k + 2] = q[2];
      I.data[k + 3] = 255;
    }
  g.putImageData(I, 0, 0);
  const R_ = (x0, x1, z0, z1, c) => {
    g.fillStyle = c;
    g.fillRect(((138 - x1) / 220) * n, ((60 - z1) / 220) * n, ((x1 - x0) / 220) * n, ((z1 - z0) / 220) * n);
  };
  R_(-28, 68, 14.7, 20.1, '#d3d4d2');
  R_(STEG.x - 1, STEG.x + 1, STEG.vorn, STEG.oben, '#c9b48c');
  for (let x = 67; x < 120; x++) R_(x, x + 1.3, strasseZ(x) - 2.7, strasseZ(x) + 2.7, '#d3d4d2');
  R_(-30, 28, 10.1, 14.7, '#b4b6b4');
  R_(-43, -23, 6, 26, '#c3c4c1');
  R_(4, 14, 23.3, 30, '#f2c230');
  R_(-49.5, -40.5, 12.5, 25.5, '#a4694a');
  R_(-3.2, -0.8, -1.5, 9.5, '#d8c9a4');
  return c;
})();
function karteMalen() {
  const c = $('radar'),
    s = c.width,
    g = c.getContext('2d');
  g.save();
  g.clearRect(0, 0, s, s);
  g.beginPath();
  g.arc(s / 2, s / 2, s / 2 - 3, 0, 7);
  g.clip();
  g.fillStyle = '#2b3a40';
  g.fillRect(0, 0, s, s);
  g.translate(s / 2, s * 0.6);
  g.rotate(yaw);
  const k = s / 62;
  g.scale((k * 220) / 512, (k * 220) / 512);
  g.drawImage(plan, (-(138 - pos.x) / 220) * 512, (-(60 - pos.z) / 220) * 512);
  g.restore();
  g.save();
  g.translate(s / 2, s * 0.6);
  g.rotate(yaw - heading);
  g.fillStyle = '#fff';
  g.strokeStyle = '#101416';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(0, -11);
  g.lineTo(8, 9);
  g.lineTo(0, 5);
  g.lineTo(-8, 9);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
}
