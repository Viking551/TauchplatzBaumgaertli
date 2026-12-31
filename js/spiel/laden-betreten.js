/* Laden betreten und verlassen */
/* Shop */
const TABS = [
  ['shirt', 'T-Shirts'],
  ['hoodie', 'Hoodies'],
  ['sport', 'Tops & Bad'],
  ['hose', 'Hosen'],
  ['kopf', 'Kopf'],
  ['fuss', 'Füsse'],
  ['kind', 'Kinder'],
  ['extra', 'Extras'],
  ['tauch', 'Tauchen'],
  ['figur', 'Figur'],
];
let tab = 'shirt',
  cur = null;
const coarse = () => matchMedia('(pointer:coarse)').matches,
  stop = () => {
    joy.id = null;
    joy.x = joy.y = 0;
    vel = 0;
  };
function enter() {
  if (mode !== 'walk') return;
  $('card').hidden = true;
  karte = null;
  mode = 'wait';
  stop();
  raumwechsel('5bar-Shop', inn, () => {
    mode = 'laden';
    BUDDY.ablegen(); // in den Laden geht man ohne Flaschen
    me.cfg.geste = null;
    ICH.wz = -99;
    ICH.dreh = 0;
    inn.add(me.root);
    pos.set(0, 0, 3.9);
    heading = yaw = Math.PI;
    pitch = 0.27;
    camY = null;
    used = 0;
    swim = false;
    me.cfg.nass = false;
    Object.assign(mia, { x: 1.45, z: 0.1, h: -0.35, platz: [1.45, 0.1], go: false });
    found('shop', '');
    $('say').className = 'off';
    ladenUI(true);
    size();
    mia.hop = 1.6;
    mia.say('Hallo und willkommen bei 5bar! Ich heisse Mia. Sag Bescheid, wenn du Hilfe brauchst.', 7);
  });
}
function ladenUI(on) {
  $('tafel').hidden = true;
  $('hud').hidden = false;
  $('kat').hidden = !on;
  $('disc').hidden = on;
  $('radar').hidden = on;
  $('joy').hidden = !coarse();
  $('swim').hidden = true;
  $('shop').hidden = true;
  $('talk').className = 'off';
  if (!on) {
    $('card').hidden = true;
    karte = null;
  }
}
function leave() {
  if (mode !== 'laden' && mode !== 'list') return;
  mode = 'wait';
  stop();
  raumwechsel('Baumgärtli', world, () => {
    mode = 'walk';
    raum = 'shop';
    world.add(me.root);
    pos.set(9, ground(9, 16), 16);
    heading = yaw = Math.PI;
    pitch = 0.2;
    camY = null;
    ladenUI(false);
    size();
    const n = Object.values(fitNow()).filter(Boolean).length;
    say(n ? 'Steht dir! Ab ans Wasser.' : 'Der See liegt vor dir, die Stufen im Fels sind rechts geradeaus.', 3800);
  });
}
