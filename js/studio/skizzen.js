/* Die 20 Skizzenblätter */
/* Blätter: 4 x 5 Skizzen, die letzte Reihe unfertig (für die zerknüllten) */
const BW = 320,
  BH = 432,
  BLATT = canvasTex(BW * 4, BH * 5, (g, W, H) => {
    g.fillStyle = '#f6f3ea';
    g.fillRect(0, 0, W, H);
    const bl = (i, f) => {
        const x = (i % 4) * BW,
          y = ((i / 4) | 0) * BH;
        g.save();
        g.beginPath();
        g.rect(x, y, BW, BH);
        g.clip();
        g.translate(x, y);
        g.fillStyle = ['#f7f4eb', '#fbfaf6', '#efe6d2', '#f4f1ea'][i % 4];
        g.fillRect(0, 0, BW, BH);
        if (i % 5 === 2)
          for (let k = 0; k < 30; k++) {
            g.strokeStyle = 'rgba(90,130,170,.16)';
            g.lineWidth = 1;
            g.beginPath();
            g.moveTo(k * 16, 0);
            g.lineTo(k * 16, BH);
            g.moveTo(0, k * 16);
            g.lineTo(BW, k * 16);
            g.stroke();
          }
        f(STIFT(g, i + 3));
        g.restore();
      },
      rot = '#b8452e',
      pe = '#1f7a80',
      gr = '#5d9a2c',
      bv = '#2b4f9c';
    bl(0, (s) => {
      s.tee(160, 190, 215, { farbe: '#2c8f97' });
      s.mot.hecht(160, 185, 52, { c: gr });
      s.text('Hecht, gross!', 30, 370, 25);
      s.pfeil([80, 345], [130, 215]);
      s.text('Stick?', 220, 400, 22, rot);
    });
    bl(1, (s) => {
      s.hood(160, 225, 220, { farbe: '#22304e', fa: 0.3 });
      s.mot.logo(205, 195, 17, {});
      s.text('Kordel dünn', 26, 45, 23, rot);
      s.pfeil([95, 55], [142, 150]);
      s.text('Bio-Baumwolle', 90, 400, 24);
    });
    bl(2, (s) => {
      s.tee(160, 185, 210);
      s.mot.welle(160, 190, 44, { c: pe });
      s.text('Sonne + Wellen', 60, 355, 25);
      for (let i = 0; i < 5; i++) {
        g.fillStyle = ['#f2a07a', '#e0457b', '#1f7a80', '#22304e', '#f2c230'][i];
        g.globalAlpha = 0.8;
        g.fillRect(45 + i * 48, 375, 36, 30);
      }
      g.globalAlpha = 1;
    });
    bl(3, (s) => {
      s.hood(160, 225, 215, { hinten: 1, farbe: '#777' });
      s.mot.logo(160, 235, 46, {});
      s.text('Rücken', 28, 48, 28);
      s.text('28 cm', 215, 48, 22, rot);
      s.linie(
        [
          [108, 300],
          [212, 300],
        ],
        { c: rot, n: 1 },
      );
    });
    bl(4, (s) => {
      s.mot.hecht(160, 120, 125, { c: '#33363b' });
      s.mot.hecht(150, 235, 85, { c: gr });
      s.mot.hecht(190, 320, 60, { c: bv });
      s.text('Blick böser!', 40, 400, 27, rot);
      s.pfeil([90, 378], [76, 165]);
    });
    bl(5, (s) => {
      s.tee(160, 190, 215, { farbe: '#111', fa: 0.55 });
      s.mot.flasche(160, 190, 38, { c: '#f4f1ea', a: 1 });
      s.text('D12 weiss auf schwarz', 28, 365, 22);
      s.schraff(40, 385, 230, 22);
    });
    bl(6, (s) => {
      s.hood(160, 220, 215, { farbe: '#d8405a', fa: 0.18 });
      s.mot.maske(160, 185, 36, {});
      s.text('Tasche tiefer', 150, 405, 23, rot);
      s.pfeil([215, 385], [195, 320]);
    });
    bl(7, (s) => {
      s.tee(95, 130, 135);
      s.tee(230, 130, 135, { hinten: 1 });
      s.mot.blasen(95, 130, 30, { c: pe });
      s.mot.blasen(230, 130, 60, { c: pe });
      s.text('vorne', 70, 235, 20);
      s.text('hinten', 205, 235, 20);
      s.hood(160, 335, 120);
      s.text('oder so?', 235, 390, 20, rot);
    });
    bl(8, (s) => {
      s.tee(160, 190, 210, { farbe: '#7cc6b0' });
      s.mot.krake(160, 190, 42, { c: rot });
      s.text('für Kinder', 95, 365, 27);
      s.text('8 Arme!', 215, 48, 22, rot);
    });
    bl(9, (s) => {
      s.hood(160, 225, 215);
      s.mot.hecht(160, 200, 48, { c: gr });
      s.schraff(105, 250, 110, 70);
      s.text('XS – 3XL', 30, 48, 25);
      s.text('Ärmel -2 cm', 185, 410, 20, rot);
    });
    bl(10, (s) => {
      s.mot.logo(160, 150, 95, { w: 2 });
      s.mot.logo(75, 325, 40, { c: pe });
      s.mot.logo(170, 325, 40, { c: rot });
      s.mot.logo(260, 325, 32, { c: gr });
      s.text('Gabel feiner', 95, 405, 24);
    });
    bl(11, (s) => {
      s.tee(160, 190, 215, { hinten: 1, farbe: '#22304e', fa: 0.35 });
      s.linie(
        [
          [160, 120],
          [150, 160],
          [168, 200],
          [152, 240],
          [165, 285],
        ],
        { c: '#f4f1ea', a: 1, w: 3 },
      );
      for (let k = 1; k < 4; k++)
        s.kurve(
          [
            [160 - k * 13, 130],
            [148 - k * 13, 180],
            [162 - k * 13, 235],
            [150 - k * 11, 280],
          ],
          { c: '#f4f1ea', n: 1 },
        );
      s.text('Tiefenlinien', 85, 365, 26);
    });
    bl(12, (s) => {
      s.hood(160, 225, 215, { farbe: gr, fa: 0.2 });
      s.mot.flasche(160, 190, 20, {});
      s.text('Tanks an Kordel :)', 55, 400, 24);
    });
    bl(13, (s) => {
      s.tee(160, 190, 215);
      s.text('dive', 105, 185, 44, pe, -0.08);
      s.text('slow', 130, 230, 44, pe, -0.08);
      s.text('Schrift offen', 90, 365, 24);
    });
    bl(14, (s) => {
      for (let i = 0; i < 6; i++) {
        s.tee(62 + (i % 3) * 98, 110 + ((i / 3) | 0) * 150, 78, {
          farbe: ['#d8405a', '#f2c230', '#1f7a80', '#22304e', '#777', '#7cc6b0'][i],
          fa: 0.5,
        });
      }
      s.text('Farben Sommer', 70, 350, 26);
      s.text('Petrol!!', 185, 395, 24, rot);
    });
    bl(15, (s) => {
      s.mot.maske(160, 120, 85, {});
      s.mot.blasen(245, 200, 60, { c: pe });
      s.hood(150, 310, 125);
      s.text('?', 235, 360, 60, rot);
    });
    bl(16, (s) => {
      s.tee(160, 190, 215, { zu: 0.45 });
      s.mot.hecht(150, 190, 48, { zu: 0.5 });
      s.linie(
        [
          [60, 60],
          [260, 350],
        ],
        { c: rot, w: 4, n: 3, z: 7 },
      );
      s.linie(
        [
          [255, 70],
          [70, 340],
        ],
        { c: rot, w: 4, n: 3, z: 7 },
      );
    });
    bl(17, (s) => {
      s.hood(160, 225, 215, { zu: 0.4 });
      s.text('nein', 120, 390, 40, rot);
      for (let k = 0; k < 3; k++)
        s.kurve(
          Array.from({ length: 26 }, (_, i) => [110 + i * 4 + (i % 2 ? 20 : -20), 190 + k * 14 + (i % 3) * 12]),
          { n: 2, w: 2.4 },
        );
    });
    bl(18, (s) => {
      s.mot.logo(160, 170, 85, { zu: 0.4 });
      s.mot.hecht(160, 320, 95, { zu: 0.6 });
      s.linie(
        [
          [40, 330],
          [285, 300],
        ],
        { w: 3, n: 4, z: 9 },
      );
    });
    bl(19, (s) => {
      s.tee(160, 190, 215, { zu: 0.6 });
      s.mot.krake(160, 195, 45, { zu: 0.45 });
      s.text('zu brav', 95, 390, 34, rot);
    });
  });
