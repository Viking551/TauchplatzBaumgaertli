/* Alpha-Flagge am Mast */
{
  W(mesh(cyl(0.06, 0.06, 5), '#fff'), -4, Y0 + 2.4, 10.2);
  /* Alpha-Flagge: weiss am Mast, blau mit Einschnitt aussen */ const f = new THREE.Mesh(
    new THREE.PlaneGeometry(1.8, 1.35, 18, 6),
    std('#ffffff', {
      side: THREE.DoubleSide,
      transparent: true,
      alphaTest: 0.5,
      roughness: 0.85,
      map: canvasTex(512, 384, (q, w, h) => {
        q.fillStyle = '#f6f6f3';
        q.fillRect(0, 0, w * 0.5, h);
        q.fillStyle = '#0b3fa8';
        q.beginPath();
        q.moveTo(w * 0.5, 0);
        q.lineTo(w, 0);
        q.lineTo(w * 0.74, h / 2);
        q.lineTo(w, h);
        q.lineTo(w * 0.5, h);
        q.fill();
      }),
    }),
  );
  f.castShadow = true;
  f.position.set(-3.1, Y0 + 4.2, 10.2);
  world.add(f);
  world.flag = f;
  block.push([-4, 10.2, 0.3]);
}
