/* Spielzustand und Speichern */
/* Steuerung, Shop und Ablauf */
const cam = new THREE.PerspectiveCamera(58, 1, 0.1, 900);
const NS = { f: { hair: 0, style: 'zoepfli' }, m: { hair: 1, style: 'kurz' }, k: { hair: 3, style: 'fransen' } },
  save = { sex: 'm', adult: 'm', skin: 0, bart: false, look: {}, fit: {}, kfit: {}, disc: [] };
try {
  Object.assign(save, JSON.parse(localStorage.getItem('5bar-baumgaertli-4') || '{}'));
} catch (e) {}
/* Jeder Start beginnt neutral mit grauem Shirt und Jeans; Frisur, Figur und Entdeckungen bleiben */
save.fit = {};
save.kfit = {};
if (!save.zopf) {
  save.zopf = 1;
  if (save.look.f && save.look.f.style === 'offen') save.look.f.style = 'zoepfli';
}
const keep = () => {
  try {
    localStorage.setItem('5bar-baumgaertli-4', JSON.stringify(save));
  } catch (e) {}
};
const fitNow = () => (save.sex === 'k' ? save.kfit : save.fit),
  lookNow = () => ({ ...NS[save.sex], ...(save.look[save.sex] || {}) }),
  apply = () => Object.assign(me.cfg, { sex: save.sex, skin: save.skin, bart: save.bart, ...lookNow(), fit: fitNow() });
let mode = 'start',
  me,
  t = 0,
  last = 0,
  yaw = 0,
  pitch = 0.24,
  heading = Math.PI,
  vel = 0,
  swim = false,
  camY = null,
  used = 0;
const pos = V3(2, 0, 12),
  joy = { id: null, x: 0, y: 0, ox: 0, oy: 0 },
  look = { id: null, x: 0, y: 0 },
  keys = {},
  hold = { up: 0, dn: 0 };
