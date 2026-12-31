/* Himmel, Sonne, Renderer, Welt-Szene */
const autos = [],
  uT = { value: 0 },
  uC = { value: 0 };
/* Himmel: Verlauf, Sonne, Wolken. Dient auch als Spiegelung */
const SONNE = V3(0.46, 0.92, -0.6).normalize(),
  SKY = '#c3cfd6',
  world = new THREE.Scene();
const himmel = canvasTex(1024, 512, (g, w, h) => {
  const I = g.createImageData(w, h),
    v = V3(0, 0, 0);
  for (let y = 0; y < h; y++) {
    const th = (0.5 - (y + 0.5) / h) * Math.PI,
      sy = Math.sin(th),
      cy = Math.cos(th);
    for (let x = 0; x < w; x++) {
      const a = ((x + 0.5) / w) * Math.PI * 2 - Math.PI;
      v.set(cy * Math.cos(a), sy, cy * Math.sin(a));
      const e = Math.max(0, sy);
      let c = mx([203, 214, 220], [62, 112, 176], Math.pow(e, 0.55));
      const d = Math.max(0, v.dot(SONNE)),
        gl = Math.pow(d, 9);
      c = mx(c, [255, 236, 204], gl * 0.55);
      if (sy > 0.015) {
        const q = 1 / (sy + 0.16),
          X = v.x * q * 1.35 + 20,
          Z = v.z * q * 1.35 + 20,
          n = fbm(X, Z, 5),
          k = ss(0.5, 0.72, n + 0.03) * ss(0.01, 0.14, sy),
          sch = fbm(X + 0.16, Z - 0.2, 4),
          hell = clamp(1 - (sch - 0.42) * 1.7);
        c = mx(c, mx([152, 163, 176], [255, 250, 242], hell), k * 0.92);
      }
      c = mx(c, [255, 252, 240], ss(0.9975, 0.9992, d));
      if (sy < 0) c = mx([150, 160, 160], [60, 74, 72], Math.min(1, -sy * 4));
      const i = (y * w + x) * 4;
      I.data[i] = c[0];
      I.data[i + 1] = c[1];
      I.data[i + 2] = c[2];
      I.data[i + 3] = 255;
    }
  }
  g.putImageData(I, 0, 0);
});
himmel.mapping = THREE.EquirectangularReflectionMapping;
let R;
try {
  R = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.querySelector('#start p').textContent = 'Dieses Gerät kann die 3D-Welt leider nicht anzeigen.';
  $('lade').hidden = true;
}
R.outputEncoding = THREE.sRGBEncoding;
R.toneMapping = THREE.ACESFilmicToneMapping;
R.toneMappingExposure = 1.02;
R.shadowMap.enabled = true;
R.shadowMap.type = THREE.PCFSoftShadowMap;
const pm = new THREE.PMREMGenerator(R),
  envT = pm.fromEquirectangular(himmel).texture,
  einfarbig = (f) => {
    const s = new THREE.Scene();
    s.background = new THREE.Color(f);
    return pm.fromScene(s).texture;
  },
  envU = einfarbig('#0b2f36'),
  envN = einfarbig('#010406'); // unter Wasser bei Nacht
world.background = himmel;
world.environment = envT;
world.fog = new THREE.Fog(SKY, 30, 420);
const hemi = new THREE.HemisphereLight('#d6e2ee', '#7d7759', 0.42),
  sun = new THREE.DirectionalLight('#ffe6c2', 1.35);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 90 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.035;
world.add(hemi, sun, sun.target);
const W = (m, x, y, z) => {
    m.position.set(x, y, z);
    world.add(m);
    return m;
  },
  cyl = (a, b, h, n = 12) => new THREE.CylinderGeometry(a, b, h, n);
const HOLZT = HOLZ([150, 120, 90], [215, 185, 150], 3),
  block = [],
  soft = [],
  Y0 = 3.3;
