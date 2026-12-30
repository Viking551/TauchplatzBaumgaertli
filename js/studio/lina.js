/* Alea, die Designerin: Texte und Verhalten */
/* Alea und ihr Drehstuhl */
const lina = makeFigure({
  greift: true,
  sex: 'f',
  skin: 0,
  hair: 0,
  style: 'offen',
  sitz: 1,
  fit: { oben: 'd85h', extra: 'tanks' },
});
stu.add(lina.root);
{
  const S = (LINA.stuhl = new THREE.Group()),
    sw = '#22262a',
    G = [];
  const a = (m, x, y, z) => {
    m.position.set(x, y, z);
    S.add(m);
    return m;
  };
  const si = a(mesh(cap(0.17, 0.13, 8, 22), '#1f6a70'), 0, 0.405, 0.02);
  si.rotation.z = Math.PI / 2;
  si.scale.set(0.26, 1, 1.3);
  const le = a(mesh(cap(0.16, 0.24, 8, 22), '#1f6a70'), 0, 0.8, -0.265);
  le.scale.set(1.2, 1, 0.2);
  le.rotation.x = -0.1;
  const st = a(mesh(box(0.05, 0.36, 0.025), sw), 0, 0.52, -0.27);
  a(mesh(cylG(0.028, 0.028, 0.28, 12), '#8d9396'), 0, 0.24, 0);
  for (let i = 0; i < 5; i++) {
    const w = (i / 5) * 6.283,
      b = a(mesh(box(0.035, 0.03, 0.3), sw), Math.sin(w) * 0.15, 0.085, Math.cos(w) * 0.15);
    b.rotation.y = w;
    a(mesh(ball(0.03, 10, 8), '#0f1113'), Math.sin(w) * 0.29, 0.032, Math.cos(w) * 0.29);
  }
  S.position.set(LINA.x, 0, LINA.z);
  stu.add(S);
}
const LINA_IDEE = [
  'Hey, falls du Ideen hast: Schreib mir auf info@5bar.ch oder mach ein PN auf Instagram.',
  'Ich bin immer offen für coole neue Ideen. Und wenn deine Idee realisiert wird, erhältst du gratis ein Stück davon!',
];
const LT = [
  'Hoi! Ich bin Alea. Hier entstehen die neuen Shirts und Hoodies.',
  'Der Hecht muss böser schauen. Oder netter? Ich zeichne ihn zum zwölften Mal.',
  'Die Zettel am Boden? Das waren alles einmal gute Ideen.',
  'Petrol geht immer. Bei allem anderen darfst du mitreden.',
  'Links am Tisch liegt der Sommer, rechts der Winter. Glaube ich.',
  'Der weisse Hoodie an der Puppe ist der Prototyp. Noch ganz ohne Motiv.',
];
LINA.say = (s, z = 5.5) => {
  $('talk').textContent = s;
  $('talk').dataset.wer = 'Alea';
  LINA.tt = z;
  LINA.folge = [];
};
/* Mehrere Sprechblasen nacheinander: [[Text, Sekunden], …] */
LINA.sagAlles = (l) => {
  LINA.say(...l[0]);
  LINA.folge = l.slice(1);
};
LINA.idee = () => LINA_IDEE.map((s) => [s, 8]);
LINA.red = () => {
  /* abwechselnd ein Spruch, der Versprecher und der Aufruf für Ideen */
  const w = LINA.n % 3;
  if (w === 2) LINA.say(LT[1 + (Math.floor(LINA.n / 3) % (LT.length - 1))]);
  else if (w === 0) LINA.say('Welcome to the Dark Side … ääh, ich meine Dive Site!', 5.5);
  else LINA.sagAlles(LINA.idee());
  LINA.n++;
  LINA.wende = 6;
};
LINA.y = 0.545 - MENSCH.joints.f[BI['upperleg.L']][1];
LINA.tick = (dt, t, px, pz, v, hd) => {
  LINA.tt -= dt;
  if (LINA.tt <= 0 && LINA.folge && LINA.folge.length) LINA.sagAlles(LINA.folge);
  LINA.wende = Math.max(0, (LINA.wende || 0) - dt);
  /* dreht sich mit dem Stuhl zu dir, sonst arbeitet sie */
  const nah = Math.hypot(px - LINA.x, pz - LINA.z) < 3.4,
    vor = LINA.tisch + Math.PI,
    zu = Math.atan2(px - LINA.x, pz - LINA.z),
    um = LINA.wende > 0 && nah;
  let ziel = um ? wrap(zu - vor) : 0;
  ziel = Math.max(-2.7, Math.min(2.7, ziel));
  LINA.dreh += (ziel - LINA.dreh) * (1 - Math.exp(-dt * 3));
  const h = vor + LINA.dreh,
    ar = 1 - ss(0.12, 0.6, Math.abs(LINA.dreh));
  lina.root.position.set(LINA.x - Math.sin(h) * 0.05, LINA.y, LINA.z - Math.cos(h) * 0.05);
  lina.root.rotation.y = h;
  LINA.stuhl.rotation.y = h;
  const nick = Math.sin(t * 0.7) * 0.03;
  lina.cfg.geste = {
    w: 1,
    spine03: [0.05 * ar, 0, 0],
    neck: [0.02, 0, 0],
    head: [0.05 * ar + nick, Math.sin(t * 0.45) * 0.1 * ar, 0],
    L: [0.12, 0.04, 0.8, 0.5],
    R: [0.12, 0.04, 0.8, 0.5],
  };
  lina.animate(dt, t, 0, false);
  {
    const D = LINA.D,
      p = (x, y, z) => D.localToWorld(V3(x, y, z)),
      r = (x, y, z) => V3(x, y, z).transformDirection(D.matrixWorld),
      q = (x, y, z) => lina.root.localToWorld(V3(x, y, z)),
      o = (x, y, z) => V3(x, y, z).applyAxisAngle(V3(0, 1, 0), h),
      k = Math.sin(t * 9) * 0.004 * (Math.sin(t * 0.9) > 0 ? 1 : 0),
      m = Math.sin(t * 1.7) * 0.018,
      n = Math.cos(t * 1.3) * 0.012,
      hy = 0.545 - LINA.y;
    lina.root.updateMatrixWorld(true);
    /* arbeitet: Tastatur und Maus. Gedreht: Hände liegen auf den Oberschenkeln */
    lina.greifArm('L', {
      ziel: q(0.115, hy + 0.095, 0.27).lerp(p(-0.14 + k, 0.815 + Math.abs(k), 0.31), ar),
      hd: o(-0.25, -0.25, 1).lerp(r(0.15, -0.12, -1), ar),
      hp: o(0, -1, -0.2).lerp(r(0, -1, 0.1), ar),
      w: 1,
    });
    lina.greifArm('R', {
      ziel: q(-0.115, hy + 0.095, 0.27).lerp(p(0.3 + m, 0.815, 0.31 + n), ar),
      hd: o(0.25, -0.25, 1).lerp(r(-0.05, -0.12, -1), ar),
      hp: o(0, -1, -0.2).lerp(r(0, -1, 0.1), ar),
      w: 1,
    });
  }
  LINA.malen(dt, ar > 0.5);
  /* Papierbälle rollen weg, wenn man sie anstösst */
  for (const q of LINA.papier)
    if (!q.fest) {
      const dx = q.x - px,
        dz = q.z - pz,
        d = Math.hypot(dx, dz);
      if (d < 0.2 + q.r && v > 0.15) {
        const k = 1.1 + v * 0.9,
          a = Math.atan2(dx, dz) * 0.5 + hd * 0.5;
        q.vx = (Math.sin(hd) * 0.75 + (dx / (d || 1)) * 0.5) * k;
        q.vz = (Math.cos(hd) * 0.75 + (dz / (d || 1)) * 0.5) * k;
        if (!LINA.tor && LINA.tt <= 0) {
          LINA.tor = 1;
          LINA.say('Tor! Der Papierkorb steht übrigens links vom Tisch.', 4.5);
        }
      }
      const s = Math.hypot(q.vx, q.vz);
      if (s > 0.01) {
        const nx = q.x + q.vx * dt,
          nz = q.z + q.vz * dt;
        if (Math.abs(nx) > SX - 0.12) q.vx *= -0.5;
        else q.x = nx;
        if (nz < SZ0 + 0.12 || nz > SZ1 - 0.12) q.vz *= -0.5;
        else q.z = nz;
        const w = (s * dt) / q.r;
        q.q.premultiply(stQB.setFromAxisAngle(V3(q.vz / s, 0, -q.vx / s), w));
        const b = Math.exp(-dt * 1.9);
        q.vx *= b;
        q.vz *= b;
      } else q.vx = q.vz = 0;
    }
  LINA.papier.forEach((q, i) => {
    stMB.compose(stPB.set(q.x, q.y, q.z), q.q, stGB.setScalar(q.r));
    LINA.baelle[i % 4].setMatrixAt((i / 4) | 0, stMB);
  });
  for (const m of LINA.baelle) m.instanceMatrix.needsUpdate = true;
};
const stQB = new THREE.Quaternion(),
  stMB = new THREE.Matrix4(),
  stPB = V3(0, 0, 0),
  stGB = V3(1, 1, 1);
