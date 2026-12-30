/* Tieftalweg, Parkplatz, Linien */
const STRASSE = {};
{
  const ABR = canvasTex(64, 512, (g, w, h) => {
      const I = g.createImageData(w, h);
      for (let i = 0; i < w * h; i++) {
        const x = i % w,
          y = (i / w) | 0,
          n = fbm(x / 9, y / 9, 4),
          e = noise(x / 2.2, y / 2.2);
        I.data[i * 4] = I.data[i * 4 + 1] = I.data[i * 4 + 2] = 225 + e * 25;
        I.data[i * 4 + 3] = 255 * clamp(0.92 - ss(0.56, 0.7, n * 0.7 + e * 0.35) * 0.8);
      }
      g.putImageData(I, 0, 0);
    }),
    strich = (c) => {
      const t = ABR;
      return std(c, { map: t, transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -1 });
    };
  const flat = (w, d, c, x, z, y = Y0) => {
    const r = new THREE.Mesh(
      (() => {
        const g = new THREE.PlaneGeometry(w, d);
        if (w > 8 && d > 1) {
          const u = g.attributes.uv;
          for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * w + x) / 5, (u.getY(i) * d - z) / 5);
        }
        return g;
      })(),
      typeof c === 'string'
        ? d < 1 || w < 1
          ? strich(c)
          : std(c, { map: ASPH, normalMap: KORN, normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.92 })
        : c,
    );
    r.rotation.x = -Math.PI / 2;
    r.receiveShadow = true;
    return W(r, x, y, z);
  };
  flat(96, 5.4, '#c9c8ca', 20, 17.4);
  flat(58, 4.6, '#a9a8aa', -1, 12.4, Y0 + 0.004);
  flat(20, 20, '#bdbbb9', -33, 16, Y0 + 0.002);
  for (let i = 0; i < 20; i++) {
    const x = -27 + i * 2.75;
    if (x > -5.2 && x < 1.4) continue;
    flat(0.12, 4.2, '#e9e8e2', x, 12.3, Y0 + 0.02);
  }
  flat(26, 0.14, '#fff', -15.5, 14.5, Y0 + 0.02);
  flat(26, 0.14, '#fff', 14.5, 14.5, Y0 + 0.02);
  for (const x of [20, 31]) flat(17, 0.16, '#d9b04a', x + 6, 15.4, Y0 + 0.02);
  flat(7, 0.4, '#a58f7c', -24, 18.6, Y0 + 0.02);

  W(mesh(box(0.42, 1.3, 0.3), std('#2c5590', { roughness: 0.4, metalness: 0.3 })), -4.6, Y0 + 0.65, 14.4);
  block.push([-4.6, 14.4, 0.35]);
}
