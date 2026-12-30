/* Laden innen: Szene, Masse, Listen */
/* Begehbarer 5bar-Laden: Ständer, Regale und Verkäuferin Mia. Eingang bei z=8, Rückwand bei z=-7 */
const inn = new THREE.Scene();
inn.background = new THREE.Color('#15181a');
/* Raumlicht für Spiegelungen */
{
  const s = new THREE.Scene(),
    b = (w, h, d, x, y, z, c, k = 1) => {
      const m = new THREE.Mesh(
        box(w, h, d),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }),
      );
      m.position.set(x, y, z);
      s.add(m);
    };
  b(16, 5, 16, 0, 1, 0, '#8d8272', 0.55);
  b(16, 0.1, 16, 0, -1.4, 0, '#7a5a3a', 0.5);
  for (const x of [-4, 0, 4]) for (const z of [-4, 0, 4]) b(1.1, 0.05, 1.1, x, 3.3, z, '#ffe9c8', 9);
  b(8, 2.4, 0.1, 0, 1, 7.8, '#dfeaf2', 2.2);
  inn.environment = pm.fromScene(s, 0.03).texture;
}
const RX = 8,
  Z0 = -7,
  Z1 = 8,
  PODEST = V3(0, 0.2, -3.2),
  wBlock = [],
  ITEMS = [],
  COLS = []; // ITEMS: ein Stück, COLS: was man an einem Platz gleichzeitig sieht
const TEILE = [];
