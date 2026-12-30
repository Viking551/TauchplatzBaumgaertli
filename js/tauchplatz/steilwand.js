/* Die Steilwand: senkrechter, ockerfarbener Fels mit Rippen und Spalten, am Fuss leicht unterhöhlt (nach Tauchvideo) */
{
  const NU = 330,
    NV = 64,
    P = [],
    U_ = [],
    F = [],
    I = [],
    C = new THREE.Color(),
    D = new THREE.Color();
  for (let i = 0; i <= NU; i++) {
    const u = -1 + (i / NU) * 113,
      fuss = ground(...wandOrt(u, 1.6)) - 0.7,
      kopf = Math.min(-0.15, ground(...wandOrt(u, -1.6)) + 0.28),
      h = Math.max(0.3, kopf - fuss);
    for (let j = 0; j <= NV; j++) {
      const v = j / NV,
        y = j === NV ? Math.min(-0.1, ground(...wandOrt(u, -4.6)) + 0.16) : fuss + (h * j) / (NV - 1),
        /* grosse Pfeiler, senkrechte Rippen und waagrechte Risse */
        pf = (fbm(u * 0.13 + 3, y * 0.035 + 7, 3) - 0.5) * 2.6,
        ri = Math.abs(Math.sin(u * 2.1 + fbm(u * 0.5, y * 0.1, 2) * 5)) * 0.34,
        fe = (fbm(u * 1.3 + 9, y * 0.35, 4) - 0.5) * 0.9,
        sp = ss(0.6, 0.72, fbm(u * 0.25 + 40, y * 0.5, 3)) * 0.35,
        unten = ss(2.6, 0.9, y - fuss) * 0.75,
        oben = ss(0.9, 1, j / (NV - 1));
      let q = 1.25 + pf * 0.55 + ri + fe - sp - unten;
      q = Math.max(0.55, q) * (1 - oben) + -1.5 * oben;
      if (j === NV) q = -4.6;
      const [x, z] = wandOrt(u, q);
      P.push(x, y, z);
      U_.push(u * 0.21, y * 0.09 - (j === NV ? 0.3 : 0));
      const k = fbm(u * 0.4 + 20, y * 0.12 + 5, 4);
      C.set('#d3ae62').lerp(D.set('#f6e6b4'), ss(0.35, 0.7, k));
      C.lerp(D.set('#8f8a62'), ss(0.5, 0.75, fbm(u * 1.1, y * 0.18 + 60, 3)) * 0.7);
      C.multiplyScalar(0.95 + ri * 1.1 - sp * 0.9 - unten * 0.5);
      F.push(C.r, C.g, C.b);
      if (i < NU && j < NV) {
        const a = i * (NV + 1) + j,
          b = a + NV + 1;
        I.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U_, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(F, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, felsM({ vertexColors: true, side: THREE.DoubleSide, normalScale: new THREE.Vector2(1.2, 1.2) }));
  m.receiveShadow = true;
  world.add(m);
  /* Baustellentafel, die jemand am Wandfuss auf rund 22 m abgestellt hat */
  let u = 10;
  while (u < 60 && ground(...wandOrt(u, 3.4)) > -22.4) u += 0.25;
  const [x, z] = wandOrt(u, 3.4),
    [x1, z1] = wandOrt(u, 6),
    c = document.createElement('canvas');
  c.width = c.height = 256;
  const k = c.getContext('2d'),
    drei = (r, f) => {
      k.fillStyle = f;
      k.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
        k.lineTo(128 + Math.cos(a) * r, 160 + Math.sin(a) * r);
      }
      k.fill();
    };
  drei(140, '#c4352b');
  drei(98, '#f1efe4');
  k.strokeStyle = k.fillStyle = '#17181a';
  k.lineCap = 'round';
  k.lineWidth = 11;
  for (const [a, b, c_, d] of [
    [122, 134, 108, 160],
    [108, 160, 96, 194],
    [110, 162, 126, 194],
    [120, 138, 146, 158],
  ]) {
    k.beginPath();
    k.moveTo(a, b);
    k.lineTo(c_, d);
    k.stroke();
  }
  k.lineWidth = 5;
  k.beginPath();
  k.moveTo(128, 140);
  k.lineTo(160, 184);
  k.stroke();
  k.beginPath();
  k.arc(128, 116, 9, 0, 7);
  k.fill();
  k.beginPath();
  k.moveTo(150, 196);
  k.lineTo(166, 172);
  k.lineTo(184, 196);
  k.fill();
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  const s = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.95),
    std('#ffffff', { map: t, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.7 }),
  );
  s.rotation.order = 'YXZ';
  s.rotation.set(-0.28, Math.atan2(x1 - x, z1 - z), 0.12);
  s.castShadow = true;
  W(s, x, ground(x, z) + 0.42, z);
  spot('tafel', 'Baustelle auf 22 m? Die Tafel steht am Fuss der Steilwand.', x, ground(x, z) + 0.6, z, 3.4);
}
