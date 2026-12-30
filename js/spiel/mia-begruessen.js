/* Mia begrüssen: Ablauf und Kamera */
/* Mia begrüssen: mit 5bar-Oberteil gibt es den Kuss auf die Wange */
let G = null,
  gk = null;
function gruss() {
  if (mode !== 'laden' || G) return;
  const F = fitNow(),
    art = save.sex === 'k' ? 'fuenf' : F.oben || F.anzug ? 'kuss' : 'hand';
  mode = 'gruss';
  stop();
  $('joy').hidden = true;
  $('card').hidden = true;
  karte = null;
  glow.forEach((g) => (g.visible = false));
  mia.go = false;
  mia.tt = 0;
  spin = 0;
  G = begruessung(me, mia, art, { x: pos.x, y: pos.y, z: pos.z, h: heading }, { x: mia.x, z: mia.z }, mia.h, mia.gruss);
  /* Kamera seitlich, dort wo am meisten Platz ist */ const a = G.richtung,
    mx = (pos.x + mia.x * 2) / 3,
    mz = (pos.z + mia.z * 2) / 3,
    D = art === 'kuss' ? 2.2 : wide() ? 2.5 : 2.9;
  let best = null,
    bw = -9;
  for (const s of [1, -1])
    for (const d of [0, 0.3, -0.3]) {
      const w = a + s * (Math.PI / 2 + d);
      let n = 0;
      for (let i = 1; i <= 8; i++) if (inFree(mx + (Math.sin(w) * D * i) / 8, mz + (Math.cos(w) * D * i) / 8)) n++;
      n -= Math.abs(d);
      if (art === 'kuss' && s > 0) n += 3;
      if (n > bw) {
        bw = n;
        best = w;
      }
    }
  let l = D;
  while (l > 1.6 && !inFree(mx + Math.sin(best) * l, mz + Math.cos(best) * l)) l -= 0.1;
  gk = { w: best, l, f: 0, p: cam.position.clone(), z: V3(pos.x, pos.y + 1.23, pos.z) };
}
function grussTick(dt) {
  G.tick(dt, t);
  const kl = save.sex === 'k',
    f = (gk.f = Math.min(1, gk.f + dt / 0.8)),
    e = f * f * (3 - 2 * f),
    cx = (G.x + G.mx) / 2,
    cz = (G.z + G.mz) / 2,
    hy = kl ? 1.05 : 1.32;
  cam.position.lerpVectors(gk.p, pv.set(cx + Math.sin(gk.w) * gk.l, hy + 0.16, cz + Math.cos(gk.w) * gk.l), e);
  cam.lookAt(gk.z.x + (cx - gk.z.x) * e, gk.z.y + (hy - gk.z.y) * e, gk.z.z + (cz - gk.z.z) * e);
  mia.tt -= dt;
  mia.zier(dt, t);
  mia.root.visible = true;
  for (const q of TEILE)
    if (q.b) {
      const b = q.b,
        x = cam.position.x,
        z = cam.position.z;
      q.g.visible = cam.position.y > q.h || !(x > b[0] - 0.4 && x < b[1] + 0.4 && z > b[2] - 0.4 && z < b[3] + 0.4);
    }
  if (G.fertig) {
    TEILE.forEach((q) => (q.g.visible = true));
    const a = G.richtung;
    pos.x = G.x;
    pos.z = G.z;
    const d = Math.hypot(pos.x - mia.x, pos.z - mia.z);
    if (d < 0.62) {
      pos.x = mia.x + Math.sin(a) * 0.62;
      pos.z = mia.z + Math.cos(a) * 0.62;
    }
    heading = a + Math.PI;
    yaw = heading + 0.5;
    pitch = 0.27;
    camY = null;
    used = 1;
    mia.h = G.mh;
    mode = 'laden';
    G = null;
    $('joy').hidden = !coarse();
  }
}
