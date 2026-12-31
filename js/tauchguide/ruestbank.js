/* Rüstbank unter dem Vordach: hier wird angerödelt. Pro Platz Doppelgerät, Lampe, Tauchcomputer und Maske */
const BANK = { x: 3.27, z: [21.2, 22.06], plaetze: [] };
{
  const y0 = ground(BANK.x, 22) + 0.2,
    m = mass('m'),
    G = new THREE.Group(),
    holz = std('#ffffff', { map: HOLZT, roughness: 0.65 }),
    st_ = std('#23282a', { metalness: 0.6, roughness: 0.4 }),
    z0 = 20.72,
    z1 = 22.58,
    zm = (z0 + z1) / 2,
    /* so hoch, dass man rückwärts in die Gurten schlüpfen kann */
    top = m.brust - 0.13 * m.f - 0.262 - 0.05;
  BANK.top = y0 + top;
  BANK.fach = y0 + 0.257;
  for (const o of [-0.13, 0, 0.13]) G.add(mesh(box(0.115, 0.04, z1 - z0), holz, BANK.x + o, y0 + top - 0.02, zm));
  G.add(mesh(box(0.34, 0.03, z1 - z0 - 0.1), holz, BANK.x, y0 + 0.24, zm));
  for (const z of [z0 + 0.06, zm, z1 - 0.06]) {
    for (const o of [-0.15, 0.15]) G.add(mesh(box(0.045, top - 0.04, 0.045), st_, BANK.x + o, y0 + (top - 0.04) / 2, z));
    G.add(mesh(box(0.34, 0.035, 0.045), st_, BANK.x, y0 + top - 0.057, z));
  }
  /* Holzwand hinter den Flaschen: hier lehnen die Doppelgeräte an, damit nichts kippt */
  {
    const vorne = BANK.x + 0.0845 * m.f,
      hoch = 0.45;
    for (let i = 0; i < 3; i++) {
      const b = mesh(box(0.024, 0.142, z1 - z0), holz, vorne + 0.012, y0 + top + 0.078 + i * 0.15, zm);
      G.add(b);
    }
    for (const z of [z0 + 0.06, zm, z1 - 0.06])
      G.add(mesh(box(0.04, hoch + 0.03, 0.045), st_, vorne + 0.044, y0 + top + (hoch - 0.03) / 2 + 0.015, z));
  }
  const kf = KOPF.m;
  for (const z of BANK.z) {
    const t_ = nik.zeug('tank').clone(true),
      ma = baueMaske(m.f, kf),
      co = baueComputer(),
      la = baueLampe();
    t_.position.set(BANK.x, BANK.top + 0.262, z);
    t_.rotation.set(0, -Math.PI / 2, 0);
    ma.position.set(BANK.x - 0.03, BANK.top + 0.052, z + 0.3);
    ma.rotation.set(-0.85, Math.PI - 0.35, 0, 'YXZ');
    /* das Band liegt flach hinter dem Glas */
    ma.userData.band.scale.z = 0.4;
    ma.userData.band.position.z = -0.045;
    co.position.set(BANK.x - 0.07, BANK.top + 0.045, z - 0.22);
    co.rotation.y = -0.2;
    la.position.set(BANK.x - 0.03, BANK.top + 0.018, z - 0.35);
    la.rotation.y = -Math.PI / 2 - 0.3;
    /* Zusatzausrüstung liegt unten im Fach: Ersatzlampe, Ersatzmaske, Schreibtafel, Boje */
    const re = baueErsatzlampe(),
      em = baueMaske(m.f, kf),
      ta = baueTafel(),
      bo = baueBoje(),
      fach = y0 + 0.257;
    re.position.set(BANK.x - 0.08, fach + 0.017, z - 0.24);
    re.rotation.z = Math.PI / 2;
    em.position.set(BANK.x + 0.02, fach + 0.05, z + 0.05);
    em.rotation.set(-0.85, Math.PI + 0.3, 0, 'YXZ');
    em.userData.band.scale.z = 0.4;
    em.userData.band.position.z = -0.045;
    ta.position.set(BANK.x - 0.06, fach + 0.004, z - 0.1);
    ta.rotation.set(-Math.PI / 2, 0, Math.PI / 2 + 0.15);
    bo.position.set(BANK.x - 0.05, fach + 0.028, z + 0.24);
    bo.rotation.set(Math.PI / 2, 0, 0.2);
    const P = { tank: t_, maske: ma, rechner: co, lampe: la, reserve: re, emaske: em, tafel: ta, boje: bo };
    for (const k in P) {
      const q = P[k];
      q.visible = true;
      q.userData.p = q.position.clone();
      q.userData.q = q.quaternion.clone();
      G.add(q);
    }
    BANK.plaetze.push(P);
  }
  world.add(G);
  block.push([BANK.x - 0.18, BANK.x + 0.18, z0, z1]);
  /* alles wieder an seinen Platz */
  BANK.voll = () => {
    REGLER.forEach((q) => [-1, 1].forEach((e) => (q[e].gruppe.visible = true)));
    for (const P of BANK.plaetze)
      for (const k in P) {
        P[k].visible = true;
        P[k].position.copy(P[k].userData.p);
        P[k].quaternion.copy(P[k].userData.q);
      }
  };
}
