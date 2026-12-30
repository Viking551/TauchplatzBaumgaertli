/* Studio: wo man gehen kann */
const stuFrei = (x, z) => {
  if (Math.abs(x) > SX - 0.42 || z < SZ0 + 0.45 || z > SZ1 - 0.3) return false;
  for (const b of sBlock) if (x > b[0] - 0.28 && x < b[1] + 0.28 && z > b[2] - 0.28 && z < b[3] + 0.28) return false;
  for (const q of LINA.sperr) if (Math.hypot(x - q[0], z - q[1]) < q[2] + 0.12) return false;
  return true;
};
