/* Gehen und Kamera im Laden */
function laden(dt) {
  drive(
    dt,
    1.9,
    (x, z) =>
      (inFree(x, z) &&
        (Math.hypot(x - mia.x, z - mia.z) > 0.5 ||
          Math.hypot(x - mia.x, z - mia.z) > Math.hypot(pos.x - mia.x, pos.z - mia.z))) ||
      (!inFree(pos.x, pos.z) && Math.abs(x) < RX - 0.4 && z > Z0 + 0.4 && z < Z1 - 0.3),
  );
  const auf = Math.hypot(pos.x - PODEST.x, pos.z - PODEST.z) < 1.05 ? 0.2 : 0;
  pos.y += (auf - pos.y) * (1 - Math.exp(-dt * 14));
  if (Math.abs(pos.x) < 1 && pos.z > 7.05) {
    leave();
    return;
  }
  if (pos.x > 7.1 && pos.z > 5.2 && pos.z < 6.5) {
    studioRein();
    return;
  }
  staender();
}
let kNah = 1;
function innenKamera(dt) {
  const D = wide() ? 3.7 : 3.55,
    ty = pos.y + 1.28,
    cp = Math.cos((pitch = Math.max(-0.05, Math.min(0.9, pitch))));
  let x = -Math.sin(yaw) * D * cp,
    z = -Math.cos(yaw) * D * cp,
    k = 1;
  const lim = (v, p, a, b) => {
    if (p + v < a) k = Math.min(k, (a - p) / v);
    if (p + v > b) k = Math.min(k, (b - p) / v);
  };
  const st = raum === 'studio';
  if (st) {
    lim(x, pos.x, -SX + 0.3, SX - 0.3);
    lim(z, pos.z, SZ0 + 0.3, SZ1 - 0.25);
  } else {
    lim(x, pos.x, -RX + 0.95, Math.abs(pos.z - 5.85) < 1 ? RX - 0.5 : RX - 1);
    lim(z, pos.z, Z0 + 1, Z1 - 0.45);
  }
  k = Math.max(0.12, k);
  /* Möbel bleiben immer stehen: ist eins im Weg, rückt die Kamera näher und höher */
  const hoch = (k) => Math.min(st ? 2.75 : 3.6, ty + Math.sin(pitch) * D + (1 - k) * 1.5),
    verdeckt = (k) => {
      const y = hoch(k);
      for (const q of TEILE)
        if (q.b)
          for (let i = 2; i <= 12; i++) {
            const f = i / 12,
              X = pos.x + x * k * f,
              Z = pos.z + z * k * f,
              r = i === 12 ? 0.3 : 0.06;
            if (
              ty + (y - ty) * f < q.h + (i === 12 ? 0.2 : 0) &&
              X > q.b[0] - r &&
              X < q.b[1] + r &&
              Z > q.b[2] - r &&
              Z < q.b[3] + r
            )
              return true;
          }
      return false;
    };
  if (!st) {
    let n = k;
    while (n > 0.12 && verdeckt(n)) n -= 0.04;
    if (camY === null || Number.isNaN(kNah)) kNah = n;
    kNah += (n - kNah) * (1 - Math.exp(-dt * (n < kNah ? 12 : 3)));
    k = Math.max(0.12, Math.min(k, kNah));
  }
  const cx = pos.x + x * k,
    cz = pos.z + z * k,
    y = hoch(k);
  {
    const vx = cx - pos.x,
      vz = cz - pos.z,
      q = Math.max(0, Math.min(1, ((mia.x - pos.x) * vx + (mia.z - pos.z) * vz) / (vx * vx + vz * vz || 1)));
    mia.root.visible =
      Math.hypot(cx - mia.x, cz - mia.z) > 1.9 &&
      !(q > 0.12 && Math.hypot(pos.x + vx * q - mia.x, pos.z + vz * q - mia.z) < 0.75);
  }
  raus.visible = Math.hypot(cx - raus.position.x, cz - raus.position.z) > 2.2;
  zumStudio.visible = Math.hypot(cx - zumStudio.position.x, cz - zumStudio.position.z) > 2.2;
  if (camY === null) camY = y;
  camY += (y - camY) * (1 - Math.exp(-dt * 9));
  cam.position.set(pos.x + x * k, camY, pos.z + z * k);
  cam.lookAt(pos.x, ty - 0.05, pos.z);
}
