/* Alles, was sich draussen bewegt (pro Bild) */
const _d = new THREE.Object3D();
function tickWorld(t, pp) {
  uT.value = t;
  arrow.position.y = 6.5 + Math.sin(t * 3) * 0.18;
  arrow.rotation.y = t * 1.5;
  {
    const p = world.flag.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      p.setZ(i, (Math.sin(x * 4 - t * 5) * 0.12 * (x + 0.9)) / 1.8);
    }
    p.needsUpdate = true;
  }
  for (const k of pikes) {
    const a = t * k.v,
      x = k.cx + Math.cos(a) * k.rx,
      z = k.cz + Math.sin(a) * k.rz,
      dx = -Math.sin(a) * k.rx * k.v,
      dz = Math.cos(a) * k.rz * k.v;
    k.m.position.set(x, Math.max(ground(x, z) + 0.7, k.y + Math.sin(t * 0.5 + k.cx) * 0.35), z);
    if (k.m.position.y > -0.6) k.m.position.y = -0.6;
    k.m.rotation.y = -Math.atan2(dz, dx);
    k.m.rotation.z = Math.sin(t * 0.5 + k.cx) * 0.05;
    k.z.value = t * 3.4 + k.cx;
  }
  spots.find((s) => s.id === 'hecht').p.copy(pikes[0].m.position);
  for (let i = 0; i < NF; i++) {
    const s = (i / 24) | 0,
      a = t * [0.16, -0.13, 0.1][s] + [0, 2, 4][s],
      R = [11, 14, 12][s],
      cx = [-6, 6, 56][s],
      cz = [-9, -44, -34][s],
      y0 = [-2.2, -14, -17][s],
      dir = Math.sign([0.16, -0.13, 0.1][s]),
      aa = a + (i % 6) * 0.055,
      rr = R + ((i % 4) - 1.5) * 0.9;
    const x = cx + Math.cos(aa) * rr,
      z = cz + Math.sin(aa) * rr * 0.45;
    _d.position.set(x, Math.min(-0.4, Math.max(ground(x, z) + 0.5, y0 + Math.sin(i * 2.7) * 1 + Math.sin(t * 2 + i) * 0.1)), z);
    _d.rotation.y = -Math.atan2(Math.cos(aa) * 0.45 * dir, -Math.sin(aa) * dir);
    _d.updateMatrix();
    _d.scale.setScalar(0.3 + hash(i, 8) * 0.16);
    _d.updateMatrix();
    shoal.setMatrixAt(i, _d.matrix);
  }
  shoal.instanceMatrix.needsUpdate = true;
  world.krebs.position.x = 2 + Math.sin(t * 0.5) * 0.7;
  /* Jungfische ziehen gemeinsam, jeder hält seinen Platz im Schwarm */
  {
    const a = t * 0.11,
      cx = 4 + Math.cos(a) * 11,
      cz = -15 + Math.sin(a) * 4.5,
      ri = Math.atan2(Math.cos(a) * 4.5, -Math.sin(a) * 11),
      co = Math.cos(ri),
      si = Math.sin(ri);
    JUNG.set(cx, Math.min(-0.8, ground(cx, cz) + 1.6), cz);
    for (let i = 0; i < NJ; i++) {
      const l = (hash(i, 21) + hash(i, 22) - 1) * 5.2 + Math.sin(t * 0.5 + i) * 0.25,
        q = (hash(i, 23) - 0.5) * 3.4,
        x = cx + co * l - si * q,
        z = cz + si * l + co * q,
        gr = ground(x, z);
      _d.position.set(
        x,
        Math.min(-0.35, Math.max(gr + 0.35, gr + 0.5 + hash(i, 24) * Math.min(3, -gr - 1) + Math.sin(t * 0.9 + i * 1.3) * 0.08)),
        z,
      );
      _d.rotation.set(0, -ri + Math.sin(t * 0.7 + i * 2.1) * 0.14, 0);
      _d.scale.setScalar(0.24 + hash(i, 25) * 0.14);
      _d.updateMatrix();
      jung.setMatrixAt(i, _d.matrix);
    }
    jung.instanceMatrix.needsUpdate = true;
  }
  /* Einzelne Fische stehen fast still */
  for (const [i, f] of [...NEUGIERIG, ...SONNEN].entries()) {
    f.rotation.y = f.r0 + Math.sin(t * 0.35 + i * 1.9) * 0.45;
    f.position.y = f.y0 + Math.sin(t * 0.8 + i) * 0.05;
  }
}
