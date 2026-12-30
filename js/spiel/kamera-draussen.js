/* Kamera draussen und unter Wasser */
/* Kamera und Licht */
const uw = new THREE.Color(),
  cA = new THREE.Color('#2d7f78'),
  cB = new THREE.Color('#0c3a42'),
  cC = new THREE.Color('#03141a'),
  cN = new THREE.Color('#000305'),
  sky = new THREE.Color(SKY);
let under = null;
function view(dt) {
  const dist = swim ? 5.4 : wide() ? 4.9 : 4.7,
    ty = pos.y + (swim ? 0.12 + 0.42 * (me.cfg.ob || 0) : 1.42),
    cp = Math.cos(pitch);
  let x = pos.x - Math.sin(yaw) * dist * cp,
    z = pos.z - Math.cos(yaw) * dist * cp,
    y = ty + Math.sin(pitch) * dist;
  const dip = swim && pos.y < -0.95;
  let k = 1,
    yy = y;
  for (let i = 2; i <= 8; i++) {
    const f = i / 8,
      gx = pos.x + (x - pos.x) * f,
      gz = pos.z + (z - pos.z) * f;
    yy = Math.max(yy, ty + (ground(gx, gz) + 0.5 - ty) / f);
  }
  y = Math.min(yy, ty + dist * 1.5);
  for (let i = 1; i <= 12; i++) {
    const f = i / 12,
      gx = pos.x + (x - pos.x) * f,
      gz = pos.z + (z - pos.z) * f,
      gy = ty + (y - ty) * f;
    if (
      ground(gx, gz) + 0.2 > gy ||
      soft.some((b) => (gx - b[0]) ** 2 + (gy - b[1]) ** 2 + (gz - b[2]) ** 2 < b[3] * b[3]) ||
      (gx > 3.8 && gx < 14.2 && gz > 22.9 && gz < 30.5 && gy < Y0 + 4.4) ||
      (gx > -0.1 && gx < 3.7 && gz > 20.1 && gz < 24.1 && gy > Y0 + 2.62 && gy < Y0 + 3.4) ||
      (gx > 0 && gx < 3.5 && gz > 23.5 && gz < 24.2 && gy < Y0 + 3) ||
      (gx > 0.05 && gx < 0.55 && gz > 20.7 && gz < 24 && gy < Y0 + 2.6) ||
      (gx < -39.5 && gx > -50.5 && gz > 12 && gz < 26.4 && gy < Y0 + 9)
    ) {
      k = Math.max(0.36, (i - 1) / 12);
      break;
    }
  }
  x = pos.x + (x - pos.x) * k;
  z = pos.z + (z - pos.z) * k;
  y = ty + (y - ty) * k;
  y = Math.max(y, ground(x, z) + 0.35);
  y = dip ? Math.min(y, -0.3) : Math.max(y, 0.35);
  if (camY === null || Number.isNaN(camY)) camY = y;
  camY += (y - camY) * (1 - Math.exp(-dt * 12));
  if (dip) camY = Math.min(camY, -0.25);
  else camY = Math.max(camY, 0.3);
  cam.position.set(x, camY, z);
  cam.lookAt(pos.x, ty, pos.z);
  licht();
  lamp.position.set(pos.x + Math.sin(heading) * 1.6, pos.y + 1.2, pos.z + Math.cos(heading) * 1.6);
}
/* Licht, Nebel und Farbe passend zu Kamera und Tiefe */
function licht() {
  const { x, y: camH, z } = cam.position;
  const wet = cam.position.y < 0,
    d = Math.max(0, -pos.y);
  if (wet !== under) {
    under = wet;
    world.background = wet ? uw : himmel;
    world.environment = wet ? envU : envT;
    uC.value = wet ? 1 : 0;
    far.visible = !wet;
    motes.visible = wet;
    water.material.opacity = wet ? 0.5 : 0.86;
  }
  if (wet) {
    world.background = uw;
    const u = Math.min(1, d / 22),
      v = Math.max(0, Math.min(1, (d - 22) / 30));
    uw.copy(cA).lerp(cB, u).lerp(cC, v);
    const n = LWL.dunkel;
    uw.lerp(cN, n * 0.985);
    world.environment = n > 0.5 ? envN : envU;
    world.fog.color.copy(uw);
    world.fog.near = 3;
    world.fog.far = (46 - u * 10 - v * 7) * (1 - 0.35 * n);
    hemi.intensity = (0.85 - u * 0.3 - v * 0.3) * (1 - 0.97 * n);
    sun.intensity = (0.8 * (1 - u) + 0.02) * (1 - n);
    lamp.intensity = (u * 1.1 + v * 1.5) * (1 - 0.65 * n);
    motes.position.set(Math.round(pos.x / 8) * 8, Math.round(pos.y / 8) * 8, Math.round(pos.z / 8) * 8);
  } else {
    world.fog.color.copy(sky);
    world.fog.near = 30;
    world.fog.far = 420;
    hemi.intensity = 0.42;
    sun.intensity = 1.35;
    lamp.intensity = 0;
  }
  far.position.x = cam.position.x * 0.6;
  for (const a of autos) a.visible = Math.abs(x - a.position.x) > 1.35 || Math.abs(z - a.position.z) > 2.7 || camH > Y0 + 2.3;
  sun.position.copy(pos).addScaledVector(SONNE, 46);
  sun.target.position.copy(pos);
}
