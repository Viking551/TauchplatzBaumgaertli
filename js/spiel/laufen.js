/* Laufen */
/* Laufen und Schwimmen */
function free(x, z) {
  if (
    x < (z + shore(x, z) < -0.5 ? -72 : -54) ||
    x > (z + shore(x, z) < -0.5 ? 134 : 52) ||
    z > (x < -27 ? 28 : x > 0.3 && x < 15 ? 24 : 21.6) ||
    z < -138
  )
    return false;
  for (const b of block)
    if (
      b.length === 3
        ? Math.hypot(x - b[0], z - b[1]) < b[2] + 0.32
        : x > b[0] - 0.35 && x < b[1] + 0.35 && z > b[2] - 0.35 && z < b[3] + 0.35
    )
      return false;
  return true;
}
function drive(dt, max, ok) {
  let ix = joy.x,
    iy = joy.y;
  if (keys.a || keys.arrowleft) ix -= 1;
  if (keys.d || keys.arrowright) ix += 1;
  if (keys.w || keys.arrowup) iy -= 1;
  if (keys.s || keys.arrowdown) iy += 1;
  let m = Math.min(1, Math.hypot(ix, iy));
  if (m < 0.12) m = 0;
  if (m) {
    const a = yaw + Math.atan2(-ix, -iy),
      d = wrap(a - heading);
    heading += d * (1 - Math.exp(-dt * 9));
    if (used <= 0 && Math.abs(d) < 2.4) {
      const y = wrap(heading - yaw);
      if (Math.abs(y) < 2.3) yaw += y * dt * 0.9;
    }
  }
  used -= dt;
  vel += (m * max - vel) * (1 - Math.exp(-dt * 5));
  const nx = pos.x + Math.sin(heading) * vel * dt,
    nz = pos.z + Math.cos(heading) * vel * dt;
  if (ok(nx, nz)) {
    pos.x = nx;
    pos.z = nz;
  } else if (ok(nx, pos.z)) pos.x = nx;
  else if (ok(pos.x, nz)) pos.z = nz;
  return m;
}
