/* Karten an den Ständern */
/* An den Ständern: was in Reichweite hängt, kommt als Karte */
let karte = null,
  wahl = null,
  gezeigt = {};
function greif(x, y) {
  if (raum === 'studio') {
    pv.set(LINA.x, 1, LINA.z).project(cam);
    if (pv.z < 1 && Math.hypot(((pv.x + 1) / 2) * innerWidth - x, ((1 - pv.y) / 2) * innerHeight - y) < 90) LINA.red();
    return;
  }
  if (Math.hypot(pos.x - mia.x, pos.z - mia.z) < 2.2 && mia.root.visible) {
    pv.set(mia.x, 1.2, mia.z).project(cam);
    const o = pv.clone(),
      h = pv.set(mia.x, 1.62, mia.z).project(cam),
      H = (Math.abs(h.y - o.y) / 2) * innerHeight;
    if (o.z < 1 && Math.abs(((o.x + 1) / 2) * innerWidth - x) < H * 0.6 && Math.abs(((1 - o.y) / 2) * innerHeight - y) < H * 1.3)
      return gruss();
  }
  let b = null,
    bd = 58;
  for (const o of ITEMS) {
    pv.set(o.x, o.y, o.z).project(cam);
    if (pv.z > 1) continue;
    if (cam.position.distanceTo(pv.set(o.x, o.y, o.z)) > 9) continue;
    pv.project(cam);
    const d = Math.hypot(((pv.x + 1) / 2) * innerWidth - x, ((1 - pv.y) / 2) * innerHeight - y);
    if (d < bd) {
      bd = d;
      b = o;
    }
  }
  wahl = b && { o: b, x: pos.x, z: pos.z };
}
function staender() {
  let c = null,
    it = null,
    nx = 0,
    nz = 0;
  if (wahl && Math.hypot(pos.x - wahl.x, pos.z - wahl.z) > 0.5) wahl = null;
  if (wahl) {
    c = wahl.o.c;
    it = [wahl.o];
  } else {
    let bd = 1.15;
    for (const k of COLS)
      for (const s of k.both ? [1, -1] : [1]) {
        const d = Math.hypot(pos.x - k.x - k.nx * s * 1, pos.z - k.z - k.nz * s * 1);
        if (d < bd) {
          bd = d;
          c = k;
          it = k.it;
        }
      }
  }
  if (c) {
    const s = c.both && (pos.x - c.x) * c.nx + (pos.z - c.z) * c.nz < 0 ? -1 : 1;
    nx = c.nx * s;
    nz = c.nz * s;
  }
  glow.forEach((g, i) => {
    const o = it?.[i];
    g.visible = !!o;
    if (o) {
      const hat = c.sec === 'kopf',
        low = c.sec === 'fuss' || c.sec === 'extra';
      g.position.set(
        o.x - nx * (hat ? 0.3 : 0.27),
        o.y + (low ? 0.3 : hat ? 0 : c.sec === 'hose' ? -0.36 : 0.02),
        o.z - nz * (hat ? 0.3 : 0.27),
      );
      g.rotation.y = Math.atan2(nx, nz);
      g.scale.set(low ? 0.85 : 1, low ? 0.75 : hat ? 0.8 : 1, 1);
    }
  });
  if (c && !gezeigt[c.sec] && mia.tt <= 0) {
    gezeigt[c.sec] = 1;
    mia.say(TIPP[c.sec]);
  }
  const um = !c && Math.hypot(pos.x - PODEST.x, pos.z - PODEST.z) < 1.3,
    gr = !c && !um && Math.hypot(pos.x - mia.x, pos.z - mia.z) < 1.7,
    key = um ? 'um' : gr ? 'gruss' : it ? it.map((o) => o.p.id + (fitNow()[o.p.slot] === o.p.id)).join() : null;
  {
    const e = $('card'),
      v = t < zeig && vel < 0.5;
    if (e.dataset.w != v) {
      e.dataset.w = v;
      e.style.opacity = v ? 0 : 1;
      e.style.pointerEvents = v ? 'none' : '';
    }
  }
  if (key === karte) return;
  karte = key;
  const e = $('card');
  e.hidden = !key;
  if (gr) e.innerHTML = '<div><button data-gruss="1">Mia begrüssen</button></div>';
  else if (um) e.innerHTML = '<div><button data-um="1">Frisur und Figur ändern</button></div>';
  else if (it) e.innerHTML = it.map(kaertchen).join('');
}
const kaertchen = ({ p }) => {
  const an = fitNow()[p.slot] === p.id;
  return `<div><img src="${BILD[p.id]}" alt=""><span><b>${p.name}</b>${p.price}</span><button data-id="${p.id}" class="${an ? 'on' : ''}">${p.slot === 'hand' ? (an ? 'Zurückstellen' : 'In die Hand nehmen') : an ? 'Ausziehen' : 'Anziehen'}</button>${groesse(p) ? `<small class="gr">${groesse(p)}</small>` : ''}${an && p.u ? `<a href="${p.url}" target="_blank" rel="noopener">Im Shop ansehen</a>` : ''}${an && POLARDIVER.ids.includes(p.id) ? `<a href="${POLARDIVER.insta}" target="_blank" rel="noopener">@polardiver87 auf Instagram</a>` : ''}</div>`;
};
$('card').onclick = (e) => {
  const d = e.target.dataset;
  const lv = e.target.closest('[data-level]');
  if (mode === 'walk' && lv) return FILM.start(lv.dataset.level);
  if (mode === 'walk' && d.nik) return nikFragt();
  if (mode === 'walk' && d.bank) return bankKlick();
  if (mode === 'walk' && d.fuell) return DOPPEL.start();
  if (mode !== 'laden' && !(mode === 'walk' && d.id)) return;
  if (d.lina) LINA.red();
  else if (d.um) katalog('figur');
  else if (d.gruss) gruss();
  else if (d.id) {
    const p = byId[d.id];
    wear(p);
    if (mode === 'walk') {
      karte = null;
      say(
        fitNow()[p.slot] === p.id ? 'Sitzt! Fehlt noch das Doppelgerät, das liegt auf der Rüstbank.' : 'Zurück ins Schaufenster.',
        3200,
      );
      return;
    }
    heading = yaw + Math.PI;
    used = 3;
    if (fitNow()[p.slot] === p.id) zeig = t + 2.9;
  }
};
