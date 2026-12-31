/* Grundhelfer: Formen, Material, Texturen laden */
/* Realistische Figuren: Körper aus MakeHuman (CC0), Kleider werden hier aus dem Körper geschnitten und bedruckt */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z),
  $ = (i) => document.getElementById(i);
{
  const c = THREE.ColorManagement;
  if ('legacyMode' in c) c.legacyMode = false;
  if ('enabled' in c) c.enabled = true;
}
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, ...o });
const LINE = 0,
  LINE2 = 0,
  LINEH = 0,
  toon = (c, o) => std(c, o);
/* zählt für den Ladebalken, welche Bilder noch unterwegs sind */
const BILDER = THREE.DefaultLoadingManager;
{
  let da = 0,
    alle = 0;
  BILDER.offen = () => alle - da;
  const a = BILDER.itemStart,
    b = BILDER.itemEnd;
  BILDER.itemStart = (u) => (alle++, a(u));
  BILDER.itemEnd = (u) => (da++, b(u));
}
const loader = new THREE.TextureLoader(),
  sr = (t) => {
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  },
  TX = {},
  tex = (n) => TX[n] || (TX[n] = sr(loader.load(BILD[n]))),
  T = (n) => tex('d-' + n),
  HT = {},
  haut = (n) =>
    HT[n] ||
    (HT[n] = (() => {
      const t = sr(loader.load(HAUT[n]));
      t.flipY = true;
      return t;
    })());
const canvasTex = (w, h, f) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  f(c.getContext('2d'), w, h);
  return sr(new THREE.CanvasTexture(c));
};
const mesh = (geo, mat, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, typeof mat === 'string' ? std(mat) : mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
};
const cap = (r, l, a = 4, b = 12) => new THREE.CapsuleGeometry(r, l, a, b),
  ball = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b),
  cylG = (a, b, h, n = 18, o = false, s = 0, l = Math.PI * 2) => new THREE.CylinderGeometry(a, b, h, n, 1, o, s, l),
  box = (a, b, c) => new THREE.BoxGeometry(a, b, c);
/* gestickte Alpha-Flagge: weiss am Mast, blau mit Einschnitt */
BILD['d-alpha'] = (() => {
  const c = document.createElement('canvas'),
    w = (c.width = 192),
    h = (c.height = 140),
    g = c.getContext('2d');
  g.beginPath();
  g.moveTo(3, 3);
  g.lineTo(w - 3, 3);
  g.lineTo(w * 0.72, h / 2);
  g.lineTo(w - 3, h - 3);
  g.lineTo(3, h - 3);
  g.closePath();
  g.clip();
  g.fillStyle = '#e9eaec';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#1355b5';
  g.fillRect(w * 0.5, 0, w, h);
  for (let i = -h; i < w; i += 4) {
    g.strokeStyle = 'rgba(0,0,0,.2)';
    g.lineWidth = 1.3;
    g.beginPath();
    g.moveTo(i, h);
    g.lineTo(i + h * 0.6, 0);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.22)';
    g.beginPath();
    g.moveTo(i + 2, h);
    g.lineTo(i + 2 + h * 0.6, 0);
    g.stroke();
  }
  g.strokeStyle = 'rgba(0,0,0,.3)';
  g.lineWidth = 5;
  g.stroke();
  return c.toDataURL();
})();
const byId = Object.fromEntries(
  KATALOG.map(
    (p) => (
      (p.url = 'https://5bar.ch/products/' + p.u),
      (p.price = p.n ? (p.ab ? 'ab ' : '') + 'CHF ' + p.n.toFixed(2) : 'Leihausrüstung zum Tauchen'),
      [p.id, p]
    ),
  ),
);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  ss = (a, b, x) => {
    const t = clamp((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
const isDark = (c) => {
  const k = new THREE.Color(c);
  return k.r * 0.3 + k.g * 0.6 + k.b * 0.1 < 0.25;
};
