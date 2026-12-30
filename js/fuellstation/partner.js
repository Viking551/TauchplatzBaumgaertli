/* Füllstation: Aussenwand zur Strasse mit PARTNER und den Logos. Neues Logo: Bild in bilder/motive legen, hier eintragen */
{
  const { X0, Z0_ } = FST,
    WX = X0 - 0.056,
    WZ = Z0_ + 1.95,
    /* Bild, Breite, Höhe, Lage nach rechts (von vorne gesehen), Höhe über Boden */
    PARTNER = [
      ['divepad', 0.6, 0.6, -0.74, 1.26],
      ['tauchtreff', 1.225, 0.188, 0.43, 1.27],
    ],
    auf = (map, b, h, re, y) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(b, h),
        std('#ffffff', {
          map,
          transparent: true,
          roughness: 0.9,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        }),
      );
      m.position.set(WX, Y0 + y, WZ + re);
      m.rotation.y = -Math.PI / 2;
      m.receiveShadow = true;
      world.add(m);
    };
  auf(
    canvasTex(1024, 220, (g, w, h) => {
      g.fillStyle = '#0a0a0b';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      /* so gross, dass das Wort sicher auf die Tafel passt */
      if ('letterSpacing' in g) g.letterSpacing = '26px';
      let s = 200;
      do g.font = `700 ${s}px "Barlow Condensed","Arial Narrow",Arial`;
      while (g.measureText('PARTNER').width > w - 40 && (s -= 6) > 60);
      g.fillText('PARTNER', w / 2 + 13, h * 0.54);
    }),
    1.95,
    0.42,
    0,
    1.98,
  );
  for (const [n, b, h, re, y] of PARTNER) auf(T(n), b, h, re, y);
}
