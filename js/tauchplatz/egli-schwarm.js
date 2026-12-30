/* Egli: drei lockere Trupps, neugierige Einzelgänger am Grund und der grosse Schwarm Jungfische */
const NF = 72,
  NJ = 170,
  JUNG = V3(0, -2, -15); // Mitte des Jungfischschwarms
const shoal = new THREE.InstancedMesh(EGLI.g, EGLI.m, NF),
  jung = new THREE.InstancedMesh(JUNGFISCH.g, JUNGFISCH.m, NJ);
{
  const C = new THREE.Color();
  for (let i = 0; i < NF; i++) shoal.setColorAt(i, C.setHSL(0.14, 0.12, 0.8 + hash(i, 3) * 0.2));
  for (let i = 0; i < NJ; i++) jung.setColorAt(i, C.setHSL(0.11, 0.18 * hash(i, 5), 0.82 + hash(i, 4) * 0.18));
}
shoal.frustumCulled = jung.frustumCulled = false;
world.add(shoal, jung);
/* Einzelne Egli stehen dicht über dem Grund und schauen, wer kommt. [x, Tiefe, Blickrichtung, Länge] */
const NEUGIERIG = [
  [57, 4.4, 2.6, 0.42],
  [56.2, 4.9, 3.4, 0.36],
  [60.2, 4.8, 2.2, 0.38],
  [45.4, 19, 1.2, 0.44],
  [49.4, 20.6, 4.1, 0.4],
  [6.6, 3.2, 0.6, 0.34],
  [-7.5, 5.5, 5.2, 0.4],
].map(([x, d, r, s]) => {
  const m = new THREE.Mesh(EGLI.g, EGLI.m),
    z = zAt(x, d);
  m.scale.setScalar(s);
  m.rotation.y = r;
  m.castShadow = true;
  W(m, x, ground(x, z) + 0.22, z);
  m.r0 = r;
  m.y0 = m.position.y;
  return m;
});
spot('egli', 'Ein neugieriges Egli. Es kommt gern ganz nah heran.', 56.6, -4.2, zAt(56.6, 4.6), 3.2);
/* Sonnenbarsche im Flachen beim Seegras. [x, Tiefe, Blickrichtung, Länge] */
const SONNEN = [
  [-10.4, 2.1, 2.4, 0.3],
  [-11.6, 2.6, 0.7, 0.26],
  [-9.6, 2.9, 3.8, 0.24],
  [9.4, 2.7, 1.1, 0.28],
  [10.3, 3.1, 4.4, 0.25],
].map(([x, d, r, s]) => {
  const m = new THREE.Mesh(SONNENBARSCH.g, SONNENBARSCH.m),
    z = zAt(x, d);
  m.scale.setScalar(s);
  m.rotation.y = r;
  m.castShadow = true;
  W(m, x, ground(x, z) + 0.26, z);
  m.r0 = r;
  m.y0 = m.position.y;
  return m;
});
spot('sonne', 'Sonnenbarsche: farbig wie im Aquarium, eigentlich aus Nordamerika', -10.4, -2, zAt(-10.4, 2.4), 3.4);
