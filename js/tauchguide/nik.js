/* Nik, der Tauchguide vor dem Shop: Texte, Karten, Verhalten */
const nik = makeFigure({
  greift: true,
  sex: 'm',
  skin: 1,
  hair: 2,
  style: 'kurz',
  bart: true,
  fit: { oben: 'rhoodie', beine: 'hose' },
});
Object.assign(nik, { name: 'Nik', x: 6.75, z: 20.95, h: Math.PI, tt: 0, stufe: null, war: false });
nik.y = tritt(nik.x, nik.z);
nik.root.position.set(nik.x, nik.y, nik.z);
nik.root.rotation.y = nik.h;
nik.root.visible = false;
world.add(nik.root);
block.push([nik.x, nik.z, 0.3]);
/* Was man bei Nik auswählen kann */
const NIK_LEVEL = [
  ['owd', 'OWD', 'bis 18 m: Hecht, Röhre, obere Wand'],
  ['aowd', 'Advanced', 'bis 30 m: Hecht, Baum, Steilwand'],
  ['deep', 'Deep', 'bis 40 m: Baum, Steilwand, Trüschen'],
];
nik.say = (s, z = 5) => {
  $('talk').textContent = s;
  $('talk').dataset.wer = 'Nik';
  nik.tt = z;
  $('say').className = 'off';
  kumpel.tt = ICH.tt = 0;
};
/* Karte, sobald man neben Nik steht. Gibt true zurück, wenn Nik zuständig ist */
function nikKarte() {
  const da = !swim && nik.root.visible && Math.hypot(pos.x - nik.x, pos.z - nik.z) < 1.75;
  if (!da) {
    nik.stufe = null;
    return false;
  }
  const k = 'nik' + (nik.stufe || '');
  if (karte === k) return true;
  karte = k;
  const e = $('card');
  e.style.opacity = 1;
  e.style.pointerEvents = '';
  e.hidden = false;
  e.innerHTML = nik.stufe
    ? '<div class="nik">' +
      NIK_LEVEL.map(([id, n, s]) => `<button data-level="${id}"><b>${n}</b>${s}</button>`).join('') +
      '</div>'
    : '<div><button data-nik="1">Mit Nik abtauchen</button></div>';
  return true;
}
function nikFragt() {
  if (save.sex === 'k')
    return nik.say('Mit dem Doppelgerät nehme ich nur Erwachsene mit. Wechsle im Shop auf Frau oder Mann.', 6);
  nik.stufe = 'level';
  nik.say('Gerne! Welches Brevet hast du? Danach richtet sich, wie tief wir gehen.', 7);
}
/* Pro Bild: schaut dich an und grüsst einmal. true, solange er spricht */
function nikTick(dt) {
  const d = Math.hypot(pos.x - nik.x, pos.z - nik.z),
    nah = d < 3.6 && !swim;
  nik.h += wrap((nah ? Math.atan2(pos.x - nik.x, pos.z - nik.z) : Math.PI) - nik.h) * (1 - Math.exp(-dt * 3.5));
  nik.root.rotation.y = nik.h;
  if (d < 40) nik.animate(dt, t, 0, false);
  if (nah && !nik.war) nik.say('Hoi, ich bin Nik, dein Tauchguide. Soll ich dir Hecht, Wand und Baum zeigen?', 6);
  nik.war = nah || (nik.war && d < 7);
  nik.tt -= dt;
  if (nik.tt <= 0 || d > 6 || swim) return false;
  blase(nik.root, 1.98, 70, true, 22);
  return true;
}
