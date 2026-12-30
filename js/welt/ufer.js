/* Ufermauer, Steine und Stufen am Einstieg */
/* Einstieg: in den Fels gehauene Stufen, glatte Sandsteinplatten, Seil ins Wasser */
for (let i = 0; i < 12; i++) {
  const z = 9.2 - i * 0.95,
    m = W(
      mesh(
        (() => {
          const g = new THREE.BoxGeometry(2.3, 0.4, 1.02, 10, 2, 5),
            p = g.attributes.position;
          for (let j = 0; j < p.count; j++) {
            const x = p.getX(j),
              y = p.getY(j),
              q = p.getZ(j),
              n = fbm(x * 2 + i * 3, q * 2 + y * 3 + 9, 3) - 0.5;
            p.setXYZ(j, x * (1 + n * 0.12), y + n * 0.09, q * (1 + n * 0.16));
          }
          return wuv(g, 0.8);
        })(),
        steinM,
      ),
      -2,
      ground(-2, z) + 0.02,
      z,
    );
  m.receiveShadow = true;
  m.rotation.y = Math.sin(i * 2) * 0.05;
}
for (const [x, z, a, b, c, r] of [
  [-5.4, 1.6, 2.6, 0.75, 2.1, 0.3],
  [-7.8, 3.4, 2.2, 0.8, 2.3, -0.4],
  [-4.9, 4.6, 1.5, 0.5, 1.8, 0.1],
  [-9.8, 0.8, 1.9, 0.7, 1.5, 0.5],
  [2, 2.6, 0.8, 0.55, 0.7, 0.6],
  [5.2, 2.6, 1, 0.7, 0.9, 0.2],
  [7.6, 1.4, 0.8, 0.55, 0.7, 0.9],
  [11, 0.6, 1, 0.65, 0.8, 0.3],
]) {
  const m = W(mesh(brocken(x + z, 0.3, 4), x < 0 ? steinM : felsM()), x, ground(x, z) + b * (x < 0 ? -0.42 : 0.1), z);
  m.scale.set(a, b, c);
  m.rotation.y = r;
  m.receiveShadow = true;
  if (x > 0) {
    block.push([x, z, Math.max(a, c) * 0.8]);
    soft.push([x, ground(x, z), z, 1.3]);
  }
}
{
  const pts = [
    [-6.6, 8.4],
    [-6.2, 6.5],
    [-6.7, 4.8],
    [-6, 3],
    [-5.2, 1.6],
    [-4.6, 0.2],
    [-4.2, -1.6],
    [-4, -4],
  ].map(([x, z], i) => V3(x, i < 7 && i > 1 ? Math.max(ground(x, z) + 0.34, z < -0.5 ? -0.6 : 0.3) : ground(x, z) + 0.5, z));
  world.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.022, 7), '#c9bd98', 0, 0, 0, LINEH));
}
for (const [x, z, a] of [
  [-6.6, 8.6, 0.4],
  [-6.6, 8.6, 1.5],
  [-6.6, 8.6, 2.6],
  [0.6, 8.3, 3.4],
  [0.6, 8.3, 2.2],
  [0.6, 8.3, 4.6],
]) {
  const pts = [0, 0.7, 1.5, 2.4, 3.1].map((r, i) => {
    const b = a + Math.sin(i * 1.7 + a) * 0.28,
      X = x + Math.cos(b) * r,
      Z = z + Math.sin(b) * r * 0.8;
    return V3(X, ground(X, Z) + (i === 4 ? -0.1 : 0.07), Z);
  });
  world.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.07, 7), rindeM, 0, 0, 0, LINEH));
}
