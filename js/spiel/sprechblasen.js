/* Sprechblasen */
const LINES = [
    'Hoi! Der Hecht ist heute im Flachen.',
    'Zieh dir im Shop was Warmes an, das Wasser hat 6 Grad.',
    'Abtauchen und rechts halten: zuerst der Baum auf 25 m, dann die Steilwand.',
  ],
  pv = V3(0, 0, 0);
let li = 0,
  near = false;
let zeig = 0;
const kopf = V3(0, 0, 0),
  KOPFHOEHE = { m: 1.95, f: 1.85, k: 1.45 };
let blaseY = 0;
function blase(o, h, oben = 70, immer, luft = 16) {
  const e = $('talk'),
    neu = e.className === 'off';
  pv.copy(o.position);
  pv.y += h;
  pv.project(cam);
  const weg = pv.z > 1 || Math.abs(pv.x) > 1.15;
  if (weg) {
    if (!immer) {
      e.className = 'off';
      return;
    }
    pv.x = 0;
    pv.y = 0.72;
  }
  e.dataset.von = weg ? '1' : '';
  e.className = '';
  const w = e.offsetWidth / 2 + 8,
    H = innerHeight,
    x = Math.max(w, Math.min(innerWidth - w, ((pv.x + 1) / 2) * innerWidth));
  let y = ((1 - pv.y) / 2) * H - (weg ? 0 : luft);
  /* steht deine Figur im Weg, rückt die Blase auch über deren Kopf */
  if (immer && !weg) {
    kopf.copy(me.root.position);
    kopf.y += KOPFHOEHE[save.adult] || 1.8;
    kopf.project(cam);
    const kx = ((kopf.x + 1) / 2) * innerWidth;
    if (kopf.z < 1 && Math.abs(kx - x) < w + 30) y = Math.min(y, ((1 - kopf.y) / 2) * H - 14);
  }
  y = Math.max(oben + e.offsetHeight, Math.min(H - 40, y));
  /* weich nachführen, damit sie nicht springt */
  blaseY = neu || !(Math.abs(blaseY - y) < 400) ? y : blaseY + (y - blaseY) * 0.18;
  e.style.transform = `translate(${x}px,${blaseY}px) translate(-50%,-100%)`;
}
function talk() {
  const d = Math.hypot(pos.x - npc.root.position.x, pos.z - npc.root.position.z),
    n = d < 4.2 && !swim,
    e = $('talk');
  if (n && !near) {
    e.textContent = LINES[li++ % 3];
    e.dataset.gross = '';
  }
  near = n;
  if (n) blase(npc.root, 2.0);
  else e.className = 'off';
  const a = Math.atan2(pos.x - npc.root.position.x, pos.z - npc.root.position.z);
  if (d < 8) {
    let q = ((((a - npc.root.rotation.y + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
    npc.root.rotation.y += q * 0.06;
  }
}
