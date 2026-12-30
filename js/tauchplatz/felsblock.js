/* Grosse Felsblöcke unter Wasser. KUGELN: hier kann man nicht hindurchtauchen [x, y, z, Radius] */
const KUGELN = [];
/* Kantiger Block: eine Kugel, die von zufälligen Ebenen beschnitten wird, dazu feine Unebenheiten */
const kantig = (seed, fein = 9) => {
  const g = new THREE.IcosahedronGeometry(1, fein),
    p = g.attributes.position,
    v = V3(0, 0, 0),
    E = Array.from({ length: 13 }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / 13,
        a = i * 2.4 + hash(seed, i) * 1.1,
        r = Math.sqrt(1 - y * y);
      return [Math.cos(a) * r, y, Math.sin(a) * r, 0.62 + hash(seed, i + 30) * 0.3];
    });
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let r = 1.05;
    for (const [a, b, c, d] of E) {
      const k = a * v.x + b * v.y + c * v.z;
      if (k > 0.05) r = Math.min(r, d / k);
    }
    r *= 0.97 + (fbm(v.x * 4 + seed, v.y * 4 + v.z * 3 + 20, 3) - 0.5) * 0.14;
    p.setXYZ(i, v.x * r, v.y * r, v.z * r);
  }
  const n = new THREE.BufferGeometry();
  n.setAttribute('position', p);
  return mergeV(n);
};
/* s = halbe Breite in Metern, dreh = Drehung, tief = wie weit er im Boden steckt (Anteil) */
function felsblock(x, z, s, dreh = 0, tief = 0.25, form = [1.15, 0.85, 1]) {
  const m = mesh(kantig(Math.round(x * 7 + z * 3)), felsM());
  const y = ground(x, z) + s * form[1] * (1 - 2 * tief) * 0.75;
  m.scale.set(s * form[0], s * form[1], s * form[2]);
  m.rotation.set(0.1 * Math.sin(dreh * 3), dreh, 0.12 * Math.cos(dreh * 5));
  m.receiveShadow = true;
  W(m, x, y, z);
  KUGELN.push([x, y, z, s * 0.95]);
  soft.push([x, y, z, s * 1.05]);
  return y + s * form[1] * 0.86; // Höhe der Oberseite
}
