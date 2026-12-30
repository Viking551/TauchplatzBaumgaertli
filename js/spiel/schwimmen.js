/* Ins Wasser gehen, schwimmen, tauchen */
function step(dt) {
  if (!swim && pos.x > 51.2 && t - zeit > 12) {
    zeit = t;
    say('Die Strasse führt weiter nach Immensee. Hier kehrst du um.', 3600);
  }
  const H = me.hoehe,
    tiefe = 0.7 * H,
    OB = -0.26 * H,
    wd = Math.max(0, -pos.y);
  let zuTief = false;
  /* im Wasser bremst der Widerstand, ab Brusttiefe wird geschwommen */
  /* beim Weigern bleibt die Figur stehen */
  drive(
    dt,
    t - ICH.wz < 2.6 ? 0 : swim ? 2.3 + 3.6 * (1 - (me.cfg.ob || 0)) : 2.3 * (1 - 0.62 * Math.min(1, wd / tiefe)),
    (x, z) => {
      if (!free(x, z)) return false;
      /* auf dem Steg: nicht seitlich hinunter, ausser mit Ausrüstung ins tiefe Wasser */
      if (!swim && STEG.auf(pos.x, pos.z, pos.y)) {
        if (STEG.auf(x, z, pos.y)) return true;
        if (z < STEG.oben - 0.4) return BUDDY.an && ground(x, z) < -1.8;
      }
      /* nur mit Trocki, Doppelgerät und Buddy tiefer als bis zu den Knien */
      if (!BUDDY.an && ground(x, z) < -0.42 * (H / 1.75) && ground(x, z) < ground(pos.x, pos.z)) return (zuTief = true) && false;
      return !swim || ground(x, z) < pos.y + 0.25;
    },
  );
  if (zuTief) weigern();
  const oben = !swim && STEG.auf(pos.x, pos.z, pos.y),
    g = oben ? STEG.hoehe(pos.z) : ground(pos.x, pos.z),
    was = swim;
  swim = swim ? g < -(tiefe - 0.2) || pos.y < OB - 0.55 : g < -tiefe;
  if (swim) {
    if (!was) {
      pos.y += me.ry;
      say('Halte «Runter», um abzutauchen. Rechts liegen Geröllfeld und Baum auf 25 m, dahinter die Steilwand.', 5200);
    }
    const v = (hold.up || keys[' '] || keys.e ? 1 : 0) - (hold.dn || keys.shift || keys.q ? 1 : 0);
    sink += (v * 3.6 - sink) * (1 - Math.exp(-dt * 4));
    let y = pos.y + sink * dt;
    if (y > OB) y = OB + (y - OB) * Math.exp(-dt * 5);
    pos.y = Math.min(OB + 0.35, Math.max(g + 0.42, -55, y));
    /* an grossen Felsblöcken vorbeigleiten statt hindurch */
    for (const K of KUGELN) {
      /* beim Lichtleiter darf man ganz an den Block heran */
      if (LWL.an && K === LWL.block) continue;
      const [kx, ky, kz, r] = K;
      const dx = pos.x - kx,
        dy = pos.y - ky,
        dz = pos.z - kz,
        l = Math.hypot(dx, dy, dz),
        R_ = r + 0.45;
      if (l < R_ && l > 0.01) {
        pos.x += (dx / l) * (R_ - l);
        pos.y += (dy / l) * (R_ - l);
        pos.z += (dz / l) * (R_ - l);
      }
    }
    me.cfg.ob = ss(OB - 0.85, OB - 0.1, pos.y);
  } else {
    if (was) {
      pos.y -= me.ry;
      sink = 0;
    }
    me.cfg.ob = 0;
    pos.y += (STEG.boden(pos.x, pos.z, pos.y) - pos.y) * (1 - Math.exp(-dt * 14));
  }
  me.cfg.nass = swim || pos.y < -0.12;
  ringe(dt);
  if (was !== swim) $('swim').hidden = !swim;
  if (!swim && Math.abs(pos.x - DOOR.x) < 1.15 && pos.z > 21.7 && pos.z < 23.6) enter();
}
