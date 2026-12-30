/* Mia, die Verkäuferin: Texte und Verhalten */
/* Verkäuferin */
const mia = makeFigure({ greift: true, sex: 'f', skin: 1, hair: 1, style: 'offen', fit: { oben: 'rhoodie', beine: 'leggings' } });
inn.add(mia.root);
mia.x = 1.1;
mia.z = 2.6;
mia.h = 0;
mia.v = 0;
mia.hop = 0;
mia.tt = 0;
mia.go = false;
mia.platz = [1.45, 0.1];
const herz = canvasTex(64, 64, (g) => {
    g.fillStyle = '#d8405a';
    g.beginPath();
    g.moveTo(32, 56);
    g.bezierCurveTo(-8, 28, 10, 2, 32, 20);
    g.bezierCurveTo(54, 2, 72, 28, 32, 56);
    g.fill();
  }),
  herzen = Array.from({ length: 10 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: herz, transparent: true, depthWrite: false }));
    s.visible = false;
    s.a = 0;
    inn.add(s);
    return s;
  });
const LOB = {
    id: {
      hecht: 'Der Hecht Pullover! Mein Liebling, und bei dir sieht er richtig edel aus.',
      dsw: 'Dive Switzerland! Damit erkennt dich jeder Buddy schon vom Parkplatz aus.',
      zhoodie: 'Der ganze Zugersee auf deinem Rücken. Dreh dich nochmal, das ist grossartig!',
      zshirt: 'Zeig mal den Rücken! Die Tiefenlinien sitzen perfekt.',
      bubble: 'Diese Blasen! Da möchte man gleich mit dir abtauchen.',
      mermaid: 'Wie aus dem Riff gestiegen. Wunderschön kombiniert!',
      breathe: 'Just Breathe. Mir bleibt eher die Luft weg, so gut ist das!',
      leggings: 'Narcosis bis zum Knöchel. Mutig und richtig cool!',
      hose: 'Ein ganzer Hechtschwarm! Diese Hose kann nicht jeder tragen, du schon.',
      hoseb: 'Hechte bei Nacht. Das hat Stil!',
      badehose: 'Mint steht dir ausgezeichnet. Fehlt nur noch der Steg.',
      cap: 'Die Cord Cap macht den Look komplett. Sieht aus wie für dich gemacht!',
      pom: 'Der Bommel! Ich bin ganz verliebt in diese Kombination.',
      mutze: 'Hecht auf dem Kopf, warme Ohren. Perfekte Wahl!',
      flasche: 'Und farblich passt sie auch noch. Du denkst an alles!',
      tanks: 'Die Hoodie Tanks! Ein kleines Detail mit grosser Wirkung.',
      ff1: 'Flip-Flops mit Tiefenrausch. So geht man heute an den See!',
    },
    shirt: [
      'Wow, das Shirt sitzt wie angegossen!',
      'Das ist genau deine Farbe!',
      'Sehr schöner Griff. Das Shirt hat auf dich gewartet.',
      'So würde ich dich sofort in unser Schaufenster stellen!',
    ],
    hoodie: [
      'So gemütlich und trotzdem so stilvoll. Fantastisch!',
      'Damit wird jede Oberflächenpause zum Auftritt!',
      'Den würde ich gar nicht mehr ausziehen!',
      'Oh, das ist er. Das ist dein Hoodie!',
    ],
    sport: [
      'Sportlich! Du siehst startklar aus.',
      'Damit machst du am Einstieg eine richtig gute Figur!',
      'Schnittig wie ein Hecht. Gefällt mir sehr!',
    ],
    hose: ['Was für eine Hose! Sehr stilsicher.', 'Bequem und ein echter Hingucker. Top!'],
    kopf: [
      'Das ist das Tüpfelchen auf dem i!',
      'Steht dir hervorragend, ehrlich!',
      'Mit der Kopfbedeckung ist der Look perfekt.',
    ],
    fuss: ['Von oben bis unten durchdacht. Respekt!', 'Schicke Füsse! Damit läuft es sich gleich leichter.'],
    kind: [
      'Na, wer ist denn da so cool unterwegs?',
      'Das ist ja ein Prachtstück! Super ausgesucht.',
      'Damit bist du die Heldin oder der Held am See!',
    ],
    extra: ['Eine sehr feine Ergänzung!'],
    tauch: [
      'Dicht, warm und startklar. Jetzt ab zur Steilwand!',
      'Im Trockenanzug machst du auch auf 40 Metern eine gute Figur!',
    ],
  },
  VOLL = ['Von Kopf bis Fuss 5bar. Du könntest glatt unser Model sein!', 'Dieses Outfit ist eine Wucht! Alles passt zusammen.'],
  TIPP = {
    tauch: 'Trockenanzüge zum Ausleihen. Bei 6 Grad im See wirst du froh sein!',
    shirt: 'Hier hängen alle T-Shirts. Geh ruhig nah ran, ich helfe dir gern.',
    hoodie: 'Hoodies und Pullover, für warme Momente nach dem Tauchgang.',
    sport: 'Rashguards, Tanktops und alles für den Badetag.',
    hose: 'Hosen und Leggings. Die mit den Hechten sind meine Favoriten!',
    kopf: 'Caps und Mützen. Probier ruhig ein paar aus!',
    fuss: 'Socken und Flip-Flops, falls es unten noch fehlt.',
    kind: 'Unsere Kinderecke. Hier werden die Kleinen eingekleidet.',
    extra: 'Kleine Extras direkt an der Kasse. Schau sie dir an!',
  };
/* Polardiver-Motiv auf dem Rücken: das erzählt Mia jedes Mal, gross und in Ruhe zum Lesen */
const POLARDIVER = {
  ids: ['ant1', 'ant2', 'ant3'],
  insta: 'https://www.instagram.com/polardiver87/',
  text: 'Hey, das sind die Original-Tauchplätze von Mike drauf, die er alle betaucht hat! Folge ihm doch auf Instagram: @polardiver87. Und hast du gewusst, dass 10 % vom Preis direkt an den Antarctic Research Trust gehen?',
};
/* Grössenberatung: Oversize fällt gross aus, Hoodies tragen Männer lieber locker */
const groesse = (p) =>
  save.sex === 'k' || p.tab === 'kind'
    ? ''
    : p.s.k === 'otee'
      ? 'Oversize: eine Grösse kleiner nehmen'
      : p.s.k === 'hoodie'
        ? save.sex === 'm'
          ? 'Für lockeren Sitz eine Grösse grösser'
          : 'Deine normale Grösse passt'
        : '';
let lob = {},
  alt = '';
mia.say = (s, ms = 4.6, gross = '') => {
  $('talk').dataset.gross = gross;
  $('talk').textContent = s;
  $('talk').dataset.wer = 'Mia';
  mia.tt = ms;
};
mia.lobe = (p, voll) => {
  let s;
  const polar = POLARDIVER.ids.includes(p.id);
  if (polar) s = POLARDIVER.text;
  else if (voll && !lob.voll) {
    lob.voll = 1;
    s = VOLL[0];
  } else if (LOB.id[p.id] && !lob[p.id]) {
    lob[p.id] = 1;
    s = LOB.id[p.id];
  } else {
    const a = LOB[p.tab] || LOB.shirt,
      k = 'n' + p.tab;
    lob[k] = (lob[k] ?? Math.floor(Math.random() * a.length)) + 1;
    s = a[lob[k] % a.length];
    if (s === alt) s = voll ? VOLL[1] : a[(lob[k] + 1) % a.length];
  }
  alt = s;
  /* beim ersten Hoodie ein Tipp zur Grösse: Männern flüstert sie ihn zu, sonst sagt sie ihn dazu */
  const tipp = p.s.k === 'hoodie' && groesse(p) && !lob['gr' + save.sex],
    mann = save.sex === 'm';
  if (tipp) lob['gr' + save.sex] = 1;
  if (polar)
    mia.say(
      s +
        (tipp
          ? mann
            ? ' Und nimm ihn eine Grösse grösser, dann sitzt er schön locker.'
            : ' Bei Hoodies passt dir deine normale Grösse.'
          : ''),
      tipp ? 16 : 14,
      '1',
    );
  else if (personFoto(p.id)) mia.tt = 0;
  else if (
    tipp &&
    mann &&
    fluestern('Psst, bei Hoodies empfehle ich Männern generell eine Grösse grösser. Dann sitzt er schön locker.')
  )
    mia.tt = 0;
  else
    mia.say(
      s +
        (tipp
          ? mann
            ? ' Nimm Hoodies eine Grösse grösser, für einen lockeren Sitz.'
            : ' Bei Hoodies passt dir deine normale Grösse.'
          : ''),
      tipp ? 7.5 : 5.4,
    );
  mia.hop = 2.4;
  mia.freude = true;
  let i = 0;
  for (const h of herzen) {
    h.a = 1.7 + i * 0.07;
    h.position.set(
      mia.root.position.x + (Math.random() - 0.5) * 0.9,
      1.7 + Math.random() * 0.5,
      mia.root.position.z + (Math.random() - 0.5) * 0.5,
    );
    i++;
  }
};
/* Begrüssung: Wangenkuss nur im 5bar-Look, sonst Abwehr und Händedruck, Kinder klatschen ab */
const GRUSS = {
    kuss: [
      'Links, rechts, links, so gehört sich das. Hoi!',
      'Oh! In dem Outfit darf man das. Hoi!',
      'Wer so gut angezogen ist, kriegt die Wange hin!',
      'Schon wieder? Na gut, der Look ist es wert!',
    ],
    hand: ['Gib mir die Hand, das ist genug!'],
    fuenf: ['Hoi! Gib mir fünf!', 'Und nochmal, zack!'],
  },
  gz = { kuss: 0, hand: 0, fuenf: 0 };
mia.herz = () => {
  let i = 0;
  for (const h of herzen) {
    h.a = 1.7 + i * 0.07;
    h.position.set(
      mia.root.position.x + (Math.random() - 0.5) * 0.7,
      1.6 + Math.random() * 0.4,
      mia.root.position.z + (Math.random() - 0.5) * 0.5,
    );
    i++;
  }
};
mia.gruss = (art) => {
  if (art === 'herz') return mia.herz();
  const a = GRUSS[art];
  mia.say(a[gz[art]++ % a.length], art === 'fuenf' ? 3.6 : 5);
  if (art === 'kuss') mia.herz();
};
const wrap = (a) => ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
mia.zier = (dt, t) => {
  for (const h of herzen) {
    h.a -= dt;
    h.visible = h.a > 0 && h.a < 1.7;
    if (h.visible) {
      h.position.y += dt * 0.75;
      h.position.x += Math.sin(t * 4 + h.a * 9) * dt * 0.2;
      const s = 0.09 * Math.min(1, h.a * 2);
      h.scale.set(s, s, 1);
      h.material.opacity = Math.min(1, h.a * 1.5);
    }
  }
};
mia.tick = (dt, t, px, pz, yaw, fix) => {
  /* Mia bleibt an ihrem Platz stehen und dreht sich dir zu */
  const tx = fix ? fix.x : mia.platz[0],
    tz = fix ? fix.z : mia.platz[1],
    dx = tx - mia.x,
    dz = tz - mia.z,
    d = Math.hypot(dx, dz);
  if (d > 0.4) mia.go = true;
  if (d < 0.12) mia.go = false;
  let sp = 0,
    gang = Math.atan2(dx, dz);
  if (mia.go) {
    sp = Math.min(1, d * 1.4);
    let st = sp * 1.4 * dt;
    for (let i = 0; i < 3 && st > 1e-5; i++) {
      const [wx, wz] = miaWegpunkt(i ? 0 : dt, tx, tz, px, pz),
        l = Math.hypot(wx - mia.x, wz - mia.z),
        k = l > st ? st / l : 1;
      if (l > 0.02) gang = Math.atan2(wx - mia.x, wz - mia.z);
      mia.x += (wx - mia.x) * k;
      mia.z += (wz - mia.z) * k;
      st -= l * k;
    }
  } else WEG.plan = null;

  const nah = Math.hypot(px - mia.x, pz - mia.z) < 5.5,
    zu = sp > 0.35 ? gang : nah ? Math.atan2(px - mia.x, pz - mia.z) : mia.h;
  mia.h += wrap((fix && sp < 0.35 ? -0.35 * Math.sign(fix.x) : zu) - mia.h) * (1 - Math.exp(-dt * 3.5));
  mia.hop = Math.max(0, mia.hop - dt);
  if (!mia.hop) mia.freude = false;
  mia.tt -= dt;
  mia.root.position.set(mia.x, Math.hypot(mia.x - PODEST.x, mia.z - PODEST.z) < 1.1 ? 0.2 : 0, mia.z);
  mia.root.rotation.y = mia.h;
  mia.animate(dt, t, sp * 1.4, false);
  mia.zier(dt, t);
  raus.rotation.y = t * 1.6;
  zumStudio.rotation.y = raus.rotation.y;
  zumStudio.position.y = raus.position.y = 2.2 + Math.sin(t * 3) * 0.09;
};
