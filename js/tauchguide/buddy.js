/* Buddy: ohne Trocki und Doppelgerät geht niemand ins Wasser, und nie alleine.
   An der Rüstbank anrödeln, danach folgt automatisch der Buddycheck, und der Buddy kommt mit */
/* ersatz = Ersatzregler am Halsband mit allen Schläuchen zu Trocki, Blase und Finimeter,
   haengt = Hauptregler am D-Ring (an Land), regler und schlauch = Hauptregler im Mund */
const GERAET = {
  gurt: ['tank', 'gurt', 'ersatz', 'haengt'],
  land: ['reserve', 'emaske', 'tafel', 'boje', 'tank', 'gurt', 'ersatz', 'haengt', 'kopf', 'lampe', 'rechner', 'maske'],
  voll: [
    'reserve',
    'emaske',
    'tafel',
    'boje',
    'tank',
    'gurt',
    'ersatz',
    'kopf',
    'lampe',
    'rechner',
    'maske',
    'schlauch',
    'regler',
  ],
};
/* an = ausgerüstet, f = Buddy im Trocki, der dich begleitet */
const BUDDY = { an: false, f: null, x: 0, y: 0, z: 0, h: 0, v: 0, swim: false, anzugVorher: null };
const kumpel = makeFigure({
  greift: true,
  sex: 'f',
  skin: 0,
  hair: 1,
  style: 'zoepfli',
  fit: { oben: 'bubble', beine: 'leggings' },
});
Object.assign(kumpel, { name: 'Sina', x: 4.45, z: 21.3, h: Math.PI, tt: 0, war: false });
kumpel.y = tritt(kumpel.x, kumpel.z);
kumpel.root.position.set(kumpel.x, kumpel.y, kumpel.z);
kumpel.root.rotation.y = kumpel.h;
kumpel.root.visible = false;
world.add(kumpel.root);
block.push([kumpel.x, kumpel.z, 0.28]);
kumpel.say = (s, z = 5) => {
  $('talk').textContent = s;
  $('talk').dataset.wer = kumpel.name;
  $('say').className = 'off';
  nik.tt = ICH.tt = 0;
  kumpel.tt = z;
};
/* Karte an der Rüstbank. true, wenn man dort steht */
function bankKarte() {
  const da =
    !swim &&
    kumpel.root.visible | BUDDY.an &&
    (Math.hypot(pos.x - 2.75, pos.z - 21.2) < 1.15 ||
      Math.hypot(pos.x - 3.6, pos.z - 20.2) < 1.1 ||
      Math.hypot(pos.x - kumpel.x, pos.z - kumpel.z) < 1.3);
  if (!da) return false;
  const k = 'bank' + BUDDY.an;
  if (karte === k) return true;
  karte = k;
  const e = $('card');
  e.style.opacity = 1;
  e.style.pointerEvents = '';
  e.hidden = false;
  e.innerHTML = `<div><button data-bank="1">${BUDDY.an ? 'Ausrüstung ablegen' : 'Mit ' + kumpel.name + ' anrödeln'}</button></div>`;
  return true;
}
function bankKlick() {
  if (BUDDY.an) {
    mode = 'wait';
    fade(() => {
      BUDDY.ablegen();
      mode = 'walk';
      kumpel.say('Schön war es! Sag Bescheid, wenn du wieder abtauchen willst.', 5);
    });
  } else if (save.sex === 'k') kumpel.say('Zum Tauchen bist du noch zu jung. Aber planschen am Ufer geht immer!', 5);
  else FILM.ruesten();
}
/* Trocki anbehalten, Buddy läuft mit */
BUDDY.los = (f) => {
  const F = fitNow();
  if (!BUDDY.an) BUDDY.anzugVorher = F.anzug || null;
  F.anzug = F.anzug || 'tro1';
  BUDDY.an = true;
  BUDDY.f = f;
  BUDDY.swim = f.taucht = false;
  kumpel.root.visible = false;
  f.root.visible = true;
  apply();
  me.cfg.zeig = GERAET.land;
  me.build();
  BUDDY.zuMir();
};
BUDDY.ablegen = () => {
  if (!BUDDY.an) return;
  const F = fitNow();
  if (BUDDY.anzugVorher) F.anzug = BUDDY.anzugVorher;
  else delete F.anzug;
  BUDDY.an = false;
  BUDDY.f.root.visible = false;
  kumpel.root.visible = true;
  kumpel.war = true;
  BANK.voll();
  apply();
  me.build();
};
/* Platz neben dir: leicht vorne rechts, damit man ihn sieht */
const buddyPlatz = (s = 1.15, v = 0.35) => [
  pos.x + Math.sin(heading) * v - Math.cos(heading) * s,
  pos.z + Math.cos(heading) * v + Math.sin(heading) * s,
];
BUDDY.zuMir = () => {
  for (const [s, v] of [
    [1.15, 0.35],
    [-1.15, 0.35],
    [0.5, -1.2],
    [0, -1.3],
  ]) {
    [BUDDY.x, BUDDY.z] = buddyPlatz(s, v);
    if (free(BUDDY.x, BUDDY.z)) break;
  }
  BUDDY.y = swim ? pos.y : STEG.boden(BUDDY.x, BUDDY.z, pos.y);
  BUDDY.h = heading;
  BUDDY.v = 0;
};
/* Pro Bild: Figur neben der Bank oder Buddy, der mitläuft und mittaucht */
function buddyTick(dt) {
  me.cfg.zeig = BUDDY.an ? (me.cfg.nass ? GERAET.voll : GERAET.land) : [];
  if (!BUDDY.an) {
    const d = Math.hypot(pos.x - kumpel.x, pos.z - kumpel.z),
      nah = d < 3 && !swim;
    kumpel.h += wrap((nah ? Math.atan2(pos.x - kumpel.x, pos.z - kumpel.z) : Math.PI) - kumpel.h) * (1 - Math.exp(-dt * 3.5));
    kumpel.root.rotation.y = kumpel.h;
    if (d < 40) kumpel.animate(dt, t, 0, false);
    if (nah && !kumpel.war && nik.tt <= 0)
      kumpel.say(`Hoi, ich bin ${kumpel.name}, dein Buddy. Zuerst anrödeln, dann Buddycheck, dann tauchen!`, 6);
    kumpel.war = nah || (kumpel.war && d < 7);
    kumpel.tt -= dt;
    if (kumpel.tt <= 0 || d > 6 || swim) return false;
    blase(kumpel.root, 1.86, 70, true, 22);
    return true;
  }
  kumpel.tt -= dt;
  const f = BUDDY.f,
    B = BUDDY;
  if (Math.hypot(pos.x - B.x, pos.z - B.z) > 13) B.zuMir();
  let [zx, zz] = swim ? (LWL.an ? buddyPlatz(-1.7, 0.1) : buddyPlatz(0.95, 0.85)) : buddyPlatz();
  if (!free(zx, zz)) [zx, zz] = buddyPlatz(-1.15, 0.35);
  if (!free(zx, zz)) [zx, zz] = buddyPlatz(0, -1.3);
  /* auf dem Steg hintereinander gehen */
  if (!swim && STEG.auf(pos.x, pos.z, pos.y)) {
    [zx, zz] = [
      STEG.x + clamp(-Math.sin(heading) * 1.3 + pos.x - STEG.x, -0.45, 0.45),
      Math.max(STEG.vorn + 0.4, pos.z - Math.cos(heading) * 1.3),
    ];
    if (Math.abs(zz - pos.z) < 0.9) zz = pos.z + 1.2;
  }
  const dx = zx - B.x,
    dz = zz - B.z,
    d = Math.hypot(dx, dz),
    soll = d < 0.12 ? 0 : Math.min(swim ? 6.5 : 3, Math.max(vel * 0.98, d * 1.6));
  B.v += (soll - B.v) * (1 - Math.exp(-dt * 6));
  const st = Math.min(d, B.v * dt);
  if (st > 0.0005) {
    const nx = B.x + (dx / d) * st,
      nz = B.z + (dz / d) * st;
    if (free(nx, nz) || !free(B.x, B.z)) {
      B.x = nx;
      B.z = nz;
    } else if (free(nx, B.z)) B.x = nx;
    else if (free(B.x, nz)) B.z = nz;
  }
  const g = ground(B.x, B.z),
    H = f.hoehe,
    OB = -0.26 * H,
    was = B.swim;
  B.swim = g < -0.55 * H && (swim || (B.swim && B.y < 0)) && !STEG.auf(B.x, B.z, B.y);
  if (B.swim) {
    if (!was) B.y += f.ry;
    const ziel = Math.min(OB, Math.max(g + 0.75, pos.y + 0.1 + Math.sin(t * 0.8) * 0.06));
    B.y += (ziel - B.y) * (1 - Math.exp(-dt * 2.6));
    f.cfg.ob = ss(OB - 0.85, OB - 0.1, B.y);
  } else {
    if (was) B.y -= f.ry;
    f.cfg.ob = 0;
    B.y += (STEG.boden(B.x, B.z, B.y) - B.y) * (1 - Math.exp(-dt * 12));
  }
  B.h += wrap((B.v > 0.35 && d > 0.5 ? Math.atan2(dx, dz) : heading) - B.h) * (1 - Math.exp(-dt * 4));
  f.cfg.nass = B.swim || B.y < -0.12;
  f.cfg.zeig = f.cfg.nass ? GERAET.voll : GERAET.land;
  f.root.position.set(B.x, B.y, B.z);
  f.root.rotation.set(0, B.h, 0);
  f.animate(dt, t + 1.7, B.swim ? Math.min(1, B.v / 4) : B.v, B.swim);
  /* Luftblasen des Buddys */
  B.luft = (B.luft || 0) - dt;
  if (B.swim && f.cfg.ob < 0.3 && B.luft <= 0) {
    B.luft = Math.random() < 0.65 ? 0.1 : 1.2;
    const b = bubs.find((q) => !q.visible);
    if (b) {
      b.visible = true;
      f.ortMund(b.position);
      b.scale.setScalar(0.5 + Math.random());
    }
  }
  if (kumpel.tt <= 0) return false;
  blase(f.root, B.swim ? 0.9 : 1.86, 70, true, 22);
  return true;
}
/* Deine Figur weigert sich, ohne Ausrüstung hineinzugehen */
const ICH = { tt: 0, wz: -99, n: 0, dreh: 0 };
function weigern() {
  if (t - ICH.wz < 5) return;
  ICH.wz = t;
  const T =
    save.sex === 'k'
      ? ['Weiter hinein gehe ich nicht. Tauchen darf ich erst, wenn ich gross bin!']
      : fitNow().anzug
        ? [
            'Den Trocki habe ich an, aber das Doppelgerät fehlt. So gehe ich nicht tauchen!',
            'Erst an die Rüstbank, dann Buddycheck.',
          ]
        : [
            'Nein! Ohne Trocki und Doppelgerät gehe ich da nicht hinein. 6 Grad!',
            'Vergiss es! Zuerst an der Rüstbank bei der Füllstation anrödeln.',
            'Alleine tauchen? Sicher nicht. Mein Buddy wartet bei der Füllstation.',
          ];
  $('talk').textContent = T[ICH.n++ % T.length];
  $('talk').dataset.wer = 'Du';
  nik.tt = kumpel.tt = 0;
  ICH.tt = 4.6;
}
/* Kopfschütteln mit abwehrenden Händen, dazu die Sprechblase */
function ichTick(dt) {
  const u = t - ICH.wz;
  if (u < 3) {
    const w = ss(0, 0.3, u) * (1 - ss(2.3, 2.9, u)),
      k = Math.sin(u * 8.5) * 0.42;
    ICH.dreh = w * 2.5; // dreht sich zu dir um
    me.cfg.geste = {
      w,
      hand: { flachR: w, flachL: w },
      R: [0.95, 0.14, 1.45, 0.3, 1.5],
      L: [0.95, 0.14, 1.45, 0.3, 1.5],
      spine03: [-0.08, 0, 0],
      neck: [0, k * 0.4, 0],
      head: [0.04, k, 0],
    };
  } else if (me.cfg.geste) {
    me.cfg.geste = null;
    ICH.dreh = 0;
  }
  ICH.tt -= dt;
  if (ICH.tt <= 0 || swim) return false;
  blase(me.root, me.hoehe * 1.09, 70, true, 16);
  return true;
}
