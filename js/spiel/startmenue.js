/* Startmenü und Entdeckungen */
/* Start */
document.querySelector('.pick').onclick = (e) => {
  const v = e.target.dataset.s;
  if (!v) return;
  save.sex = v;
  if (v !== 'k') save.adult = v;
  pair.forEach((f) => world.remove(f.root));
  me = makeFigure({ greift: true, sex: v, skin: save.skin, bart: save.bart, ...lookNow(), fit: fitNow() });
  me.cfg.schritt = (v) => TON.schritt(v);
  world.add(me.root);
  world.add(npc.root);
  nik.root.visible = true;
  /* dein Buddy: zur Frau und zum Kind passt Luca, zum Mann Sina */
  if (v !== 'm') {
    kumpel.name = 'Luca';
    Object.assign(kumpel.cfg, { sex: 'm', style: 'kurz2', fit: { oben: 'd12h', beine: 'hoseb' } });
    kumpel.build();
  }
  kumpel.root.visible = true;
  if (v === 'm') {
    Object.assign(npc.cfg, { sex: 'f', hair: 2, style: 'offen', bart: false });
    npc.build();
  }
  $('start').hidden = true;
  $('hud').hidden = false;
  $('radar').hidden = false;
  $('joy').hidden = !matchMedia('(pointer:coarse)').matches;
  pos.set(6.6, ground(6.6, 17), 16.6);
  heading = 0.25;
  yaw = 0.12;
  mode = 'walk';
  keep();
  size();
  disc();
  say(
    matchMedia('(pointer:coarse)').matches
      ? 'Links ziehen zum Laufen, rechts ziehen zum Umschauen. Der gelbe Pfeil zeigt zur Shoptür.'
      : 'Laufen mit WASD oder Pfeiltasten, umschauen mit der Maus. Der gelbe Pfeil zeigt zur Shoptür.',
    7000,
  );
};
save.disc = save.disc.filter((i) => !['figur', 'drache'].includes(i)); // die gibt es nicht mehr
const TOTAL = spots.length + 2;
const disc = () => ($('disc').textContent = `${save.disc.length}/${TOTAL} entdeckt`);
const found = (id, s) => {
  if (save.disc.includes(id)) return;
  save.disc.push(id);
  keep();
  disc();
  say(s + (save.disc.length === TOTAL ? ' Alles entdeckt!' : ''), 4600);
};
