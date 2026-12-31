/* Hauptschleife und Start */
/* Schleife */
function loop(n) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (n - last) / 1000 || 0);
  last = n;
  t += dt;
  TON.tick(dt);
  /* ein neuer Raum wird gerade vorbereitet, der Balken braucht die Rechenzeit */
  if (RAUM.laedt) return;
  if (me && me.root.parent === stu) {
    if (mode === 'laden') studio(dt);
    if (me.root.parent === stu) {
      me.root.position.copy(pos);
      me.root.rotation.y = heading;
      me.animate(dt, t, vel, false);
      LINA.tick(dt, t, pos.x, pos.z, vel, heading);
      innenKamera(dt);
      $('where').textContent = 'Design Studio';
      $('where').hidden = false;
      $('deep').hidden = true;
      if (LINA.tt > 0 && mode !== 'list') blase(lina.root, 1.42, 62, true, 34);
      else $('talk').className = 'off';
    }
    R.render(stu, cam);
    return;
  }
  if (me && me.root.parent === inn) {
    if (spin > 0) {
      const q = Math.min(spin, dt * Math.max(1.2, spin * 3.2));
      spin -= q;
      if (spin < 0.01) spin = 0;
    }
    if (FL) {
      TEILE.forEach((q) => (q.g.visible = true));
      FL.tick(dt);
    } else if (!$('shop').hidden) {
      if (spin > 0) me.root.rotation.y = -spin;
      me.animate(dt, t, 0, false);
      TEILE.forEach((q) => (q.g.visible = true));
      mia.root.visible = true;
      cam.position.set(0, PODEST.y + 1.35, PODEST.z + (wide() ? 3.9 : 4.2));
      cam.lookAt(0, PODEST.y + 1.03, PODEST.z);
      mia.tick(dt, t, 0, PODEST.z, Math.PI, { x: 0.86, z: PODEST.z + 0.15 });
    } else if (G) grussTick(dt);
    else {
      if (mode === 'laden') laden(dt);
      me.root.position.copy(pos);
      me.root.rotation.y = heading + spin;
      me.animate(dt, t, vel, false);
      mia.tick(dt, t, pos.x, pos.z, yaw);
      innenKamera(dt);
      $('where').textContent = '5bar-Shop';
      $('where').hidden = false;
      $('deep').hidden = true;
    }
    if (FL?.redet) blase(me.root, me.hoehe + 0.12, $('shop').hidden ? 70 : 10, true);
    else if (mia.tt > 0 && mode !== 'list') blase(mia.root, 1.86, $('shop').hidden ? 70 : 10, true);
    else $('talk').className = 'off';
    R.render(inn, cam);
    return;
  }
  if (mode === 'start') {
    pair.forEach((f, i) => f.animate(dt, t + i, 0, false));
    tickWorld(t);
    const p = innerWidth < innerHeight;
    cam.position.set(9 + Math.sin(t * 0.25) * 0.3, Y0 + 1.35, p ? 16.3 : 15.9);
    cam.lookAt(9, Y0 + (p ? 1.95 : 1.7), 21);
    sun.position.set(9, Y0, 18).addScaledVector(SONNE, 46);
    sun.target.position.set(9, Y0, 20);
    R.render(world, cam);
    return;
  }
  if (FILM.an) {
    if (mode === 'film') FILM.tick(dt);
    LWL.tick(dt);
    R.render(world, cam);
    return;
  }
  if (mode === 'walk') {
    step(dt);
    if (mode === 'walk') fenster();
    const h = V3(0, 0, 0);
    for (const s of spots) {
      h.copy(pos);
      h.y += 0.1;
      if (h.distanceTo(s.p) < s.r && swim) found(s.id, s.t);
    }
  }
  $('tafel').hidden = !(mode === 'walk' && !swim && Math.hypot(pos.x - 1.7, pos.z - 10.9) < 3.4);
  me.root.position.copy(pos);
  me.root.rotation.y = heading + ICH.dreh;
  me.animate(dt, t, swim ? Math.min(1, vel / 5) : vel, swim);
  lwlHalten(dt);
  DOPPEL.tick(dt);
  npc.animate(dt, t, 0, false);
  tickWorld(t);
  bubbles(dt);
  view(dt);
  DOPPEL.kamera(dt);
  const redet = [ichTick(dt), nikTick(dt), buddyTick(dt)];
  if (!redet.includes(true)) talk();
  const d = Math.max(0, -pos.y);
  $('deep').hidden = !swim;
  if (swim) $('deep').textContent = Math.round(d) + ' m';
  $('where').hidden = swim;
  $('where').textContent = STEG.auf(pos.x, pos.z, pos.y)
    ? 'Steg'
    : pos.x < -27
      ? 'Restaurant'
      : pos.z > 14.4
        ? 'Tieftalweg'
        : pos.z > 10
          ? 'Parkplatz'
          : pos.x > -12 && pos.x < 3
            ? 'Einstieg'
            : 'Ufer';
  LWL.tick(dt);
  karteMalen();
  R.render(world, cam);
}
size();
/* Programm ist da: jetzt noch Bilder abwarten und die Welt vorbereiten, dann erscheint die Auswahl */
if (location.hash) {
  /* Direktstart */
  $('lade').hidden = true;
  document.querySelector('.pick').hidden = false;
  requestAnimationFrame(loop);
} else {
  START.ende = 1;
  RAUM.vorbereiten(
    world,
    (p) => {
      START.bilder = [p, 1];
      START.zeig();
    },
    () => {
      START.ende = 2;
      START.zeig();
      setTimeout(() => {
        $('lade').hidden = true;
        document.querySelector('.pick').hidden = false;
        requestAnimationFrame(loop);
      }, 250);
    },
  );
}
