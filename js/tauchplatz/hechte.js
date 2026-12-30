/* Schwimmende Hechte */
spots.push({ id: 'hecht', t: 'Der Baumgärtli-Hecht höchstpersönlich', p: V3(0, 0, 0), r: 4.5 });
/* Hechte aus dem Original-Motiv */
const pikes = [];
for (const [s, cx, cz, rx, rz, y, v] of [
  [3.4, 2, -3.4, 9, 2.4, -1.3, 0.24],
  [2.6, 28, -25, 9, 5, -7, -0.3],
  [2.8, -16, -42, 9, 7, -16, 0.25],
  [2.3, 44, -58, 12, 6, -24, -0.28],
]) {
  const h = HECHT(s * 0.62);
  world.add(h.g);
  pikes.push({ m: h.g, z: h.z, s, cx, cz, rx, rz, y, v });
}
