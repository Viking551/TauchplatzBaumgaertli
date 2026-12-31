/* Design Studio betreten und verlassen */
/* Design Studio: eigener Raum hinter der Tür neben der Kasse */
let raum = 'shop';
function studioRein() {
  mode = 'wait';
  stop();
  raumwechsel('Design Studio', stu, () => {
    mode = 'laden';
    raum = 'studio';
    stu.add(me.root);
    pos.set(0.6, 0, 1.55);
    heading = yaw = Math.PI + 0.1;
    pitch = 0.2;
    camY = null;
    used = 0;
    $('card').hidden = true;
    karte = null;
    glow.forEach((g) => (g.visible = false));
    LINA.dreh = 0;
    LINA.wende = 5;
    found('studio', '');
    $('say').className = 'off';
    LINA.sagAlles([[LINA.n ? 'Da bist du ja wieder! Pass auf die Zettel auf.' : LT[0], 5], ...LINA.idee()]);
    LINA.n = Math.max(LINA.n, 2);
  });
}
function studioRaus() {
  mode = 'wait';
  stop();
  raumwechsel('5bar-Shop', inn, () => {
    mode = 'laden';
    raum = 'shop';
    inn.add(me.root);
    pos.set(6.45, 0, 5.6);
    heading = yaw = -Math.PI / 2 - 0.5;
    pitch = 0.27;
    camY = null;
    used = 0;
    $('card').hidden = true;
    karte = null;
    $('talk').className = 'off';
    mia.tt = 0;
    if (!save.st) {
      save.st = 1;
      mia.say('Na, hat dir Alea alles gezeigt?', 4);
    }
  });
}
function studio(dt) {
  drive(dt, 1.8, (x, z) => stuFrei(x, z) || (!stuFrei(pos.x, pos.z) && Math.abs(x) < SX - 0.4 && z > SZ0 + 0.4 && z < SZ1 - 0.3));
  pos.y += -pos.y * (1 - Math.exp(-dt * 14));
  if (Math.abs(pos.x) < 0.7 && pos.z > 3.2) {
    studioRaus();
    return;
  }
  const k = Math.hypot(pos.x - LINA.x, pos.z - LINA.z) < 1.9 ? 'lina' : null;
  if (k === karte) return;
  karte = k;
  const e = $('card');
  e.style.opacity = 1;
  e.style.pointerEvents = '';
  e.hidden = !k;
  if (k) e.innerHTML = '<div><button data-lina="1">Mit Alea reden</button></div>';
}
