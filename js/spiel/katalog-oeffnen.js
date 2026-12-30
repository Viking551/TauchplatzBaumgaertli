/* Katalog öffnen und schliessen */
/* Katalog öffnen: Figur steht auf dem Podest, Mia daneben */
function katalog(k) {
  if (mode !== 'laden') return;
  mode = 'wait';
  stop();
  if (k) tab = k;
  fade(() => {
    mode = 'shop';
    if (raum !== 'shop') {
      raum = 'shop';
      inn.add(me.root);
    }
    pos.copy(PODEST);
    me.root.position.copy(PODEST);
    me.root.rotation.y = 0;
    spin = 0;
    Object.assign(mia, { x: 0.86, z: PODEST.z + 0.15, h: -0.3, go: false });
    for (const i of ['hud', 'joy', 'card']) $(i).hidden = true;
    karte = null;
    glow.forEach((g) => (g.visible = false));
    $('shop').hidden = false;
    mia.say('Such dir etwas aus, ich hole es dir sofort.', 3);
    shop();
    size();
  });
}
$('kat').onclick = () => katalog();
$('out').onclick = () => {
  if (mode !== 'shop') return;
  if (FL) FL.ende();
  mode = 'wait';
  fade(() => {
    mode = 'laden';
    Object.assign(mia, { x: 1.45, z: 0.1, h: -2.4, platz: [1.45, 0.1], go: false });
    pos.set(0, 0, -1.6);
    heading = 0;
    yaw = Math.PI;
    pitch = 0.27;
    camY = null;
    ladenUI(true);
    size();
  });
};
