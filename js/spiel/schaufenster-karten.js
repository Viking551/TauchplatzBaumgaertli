/* Karten am Schaufenster */
let zeit = -99;
const FENSTER = [
  { x: 12.3, z: 22.4, it: [{ p: byId.tro1 }, { p: byId.tro2 }] },
  { x: 5.75, z: 22.4, it: [{ p: byId.estd }] },
];
function fenster() {
  if (fuellen() || bankKarte() || nikKarte() || lwlKarte()) return;
  const c = !swim && !BUDDY.an && FENSTER.find((f) => Math.hypot(pos.x - f.x, pos.z - f.z) < 2.8),
    key = c ? 'f' + c.it.map((o) => o.p.id + (fitNow()[o.p.slot] === o.p.id)).join() : null;
  if (key === karte) return;
  karte = key;
  const e = $('card');
  e.style.opacity = 1;
  e.style.pointerEvents = '';
  e.hidden = !key;
  if (c) e.innerHTML = c.it.map(kaertchen).join('');
}
