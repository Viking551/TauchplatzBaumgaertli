/* Mia kommt zur Figur und flüstert ihr etwas ins Ohr (leise) oder sagt es ihr ganz normal. Für Ladenrundgang und Katalog */
let FL = null;
/* antwort: was deine Figur danach zu Mia sagt, schluss: was Mia darauf erwidert */
function fluestern(text, leise = true, antwort = '', schluss = '') {
  const imKatalog = mode === 'shop';
  if ((mode !== 'laden' && !imKatalog) || raum !== 'shop' || G) return false;
  const mitte = imKatalog ? PODEST : pos,
    h = imKatalog ? 0 : heading,
    vor = V3(Math.sin(h), 0, Math.cos(h)),
    li = V3(Math.cos(h), 0, -Math.sin(h)), // +x der Figur
    hoch = (x, z) => (Math.hypot(x - PODEST.x, z - PODEST.z) < 1.1 ? 0.2 : 0),
    ort = (s, q, v) => [mitte.x + li.x * s * q + vor.x * v, mitte.z + li.z * s * q + vor.z * v],
    platz = (s) => (leise ? ort(s, 0.6, -0.08) : ort(s, 0.8, 0.3));
  /* Seite, auf der Mia schon steht. Ist dort kein Platz, die andere */
  let s = (mia.x - mitte.x) * li.x + (mia.z - mitte.z) * li.z >= 0 ? 1 : -1;
  if (!imKatalog && !inFree(...platz(s)) && inFree(...platz(-s))) s = -s;
  const [zx, zz] = platz(s),
    frei = (x, z) => {
      for (let i = 0; i <= 12; i++) if (!inFree(x + ((zx - x) * i) / 12, z + ((zz - z) * i) / 12)) return false;
      return true;
    };
  /* Der Weg soll kurz und frei sein. Sonst kommt sie von einer freien Stelle in der Nähe */
  if (!imKatalog && (Math.hypot(mia.x - zx, mia.z - zz) > 3 || !frei(mia.x, mia.z))) {
    let b = ort(s, 1.1, 0.25);
    suche: for (const w of [2.4, 1.9, 1.4])
      for (const v of [0.5, 1.2, 0, -0.8]) {
        const p = ort(s, w, v);
        if (frei(...p)) {
          b = p;
          break suche;
        }
      }
    [mia.x, mia.z] = b;
    mia.h = Math.atan2(zx - mia.x, zz - mia.z);
  }
  if (!imKatalog) {
    mode = 'fluester';
    stop();
    $('joy').hidden = true;
    $('card').hidden = true;
    karte = null;
    glow.forEach((g) => (g.visible = false));
  }
  spin = 0;
  mia.go = false;
  mia.hop = mia.tt = 0;
  mia.freude = false;
  for (const x of herzen) x.a = 0;
  const x0 = mia.x,
    z0 = mia.z,
    h0 = mia.h,
    weg = Math.hypot(zx - x0, zz - z0),
    t1 = Math.max(0.5, weg / 1.35),
    /* längere Sätze bleiben länger stehen */
    LG = Math.max(0, text.length / 15 - 4.6),
    /* Zeit für die Antwort */
    AZ = (antwort ? 4.4 : 0) + (schluss ? 5 : 0),
    T = 6.4 + LG + AZ,
    off = V3(0, 0, 0);
  let zeit = 0,
    gesagt = false,
    neig = 0.6;
  /* Kamera von vorne, leicht von der anderen Seite, damit man beide Gesichter sieht */
  let kw = h - s * 0.2,
    kl = (wide() ? 1.65 : 1.8) + (leise ? 0 : 0.35);
  if (!imKatalog) while (kl > 1.1 && !inFree(mitte.x + Math.sin(kw) * kl, mitte.z + Math.cos(kw) * kl)) kl -= 0.1;
  const k0 = cam.position.clone(),
    b0 = V3(mitte.x, mitte.y + 1.1, mitte.z);
  FL = {
    imKatalog,
    ende() {
      me.cfg.geste = mia.cfg.geste = null;
      mia.freude = false;
      mia.root.rotation.x = 0;
      FL = null;
      mia.h = mia.root.rotation.y;
      if (imKatalog) return;
      mode = 'laden';
      camY = null;
      used = 1;
      $('joy').hidden = !coarse();
    },
    tick(dt) {
      zeit += dt;
      const u = Math.min(1, zeit / t1),
        e = u * u * (3 - 2 * u),
        q = zeit - t1,
        x = x0 + (zx - x0) * e,
        z = z0 + (zz - z0) * e,
        nah = leise ? ss(0, 0.7, q) * (1 - ss(5.2 + LG, 6 + LG, q)) : 0,
        kopfHin = (leise ? 1 : 0.7) * ss(0.2, 0.9, q) * (1 - ss(5.4 + LG + AZ, 6.1 + LG + AZ, q)),
        gang = Math.atan2(zx - x0, zz - z0),
        zuOhr = Math.atan2(mitte.x - vor.x * 0.02 - zx, mitte.z - vor.z * 0.02 - zz);
      /* deine Figur hört zu: Kopf leicht zu Mia geneigt, danach ein Blick zu ihr */
      const blick = leise ? ss(5.3 + LG, 5.7 + LG, q) : 1;
      me.cfg.geste = {
        w: kopfHin,
        spine05: [0, 0, -s * 0.08 * nah],
        spine03: [0.02, 0, -s * 0.1 * nah],
        neck: [0.03, s * 0.05 * (1 - blick) + s * 0.25 * blick, -s * 0.05],
        head: [0.05, s * 0.08 * (1 - blick) + s * 0.45 * blick, -s * 0.09],
      };
      me.root.position.set(mitte.x, mitte.y, mitte.z);
      me.root.rotation.y = h;
      me.animate(dt, t, 0, false);
      /* Mia beugt sich vor, bis ihr Mund am Ohr ist */
      const tu = Math.sin(zeit * 13) * 0.012 * nah;
      mia.cfg.geste = {
        w: nah,
        spine05: [0.05 * neig, 0, 0],
        spine03: [0.1 * neig, 0, 0],
        spine01: [0.1 * neig, 0, 0],
        neck: [0.12 * neig + tu, 0, 0],
        head: [-0.3 * neig + tu, 0, s * 0.08],
      };
      let r = u < 1 ? h0 + wrap(gang - h0) * ss(0, 0.35, u) : gang;
      r += wrap(zuOhr - r) * ss(0.72, 1, u);
      mia.x = x + off.x;
      mia.z = z + off.z;
      /* bei einer grossen Figur steht sie auf die Zehenspitzen */
      mia.root.position.set(mia.x, hoch(mia.x, mia.z) + clamp(me.hoehe - mia.hoehe, 0, 0.12) * 0.6 * nah, mia.z);
      mia.root.rotation.y = mia.h = r;
      /* aus den Füssen heraus vorlehnen, der Körper bleibt dabei neben der Figur */
      mia.root.rotation.order = 'YXZ';
      mia.root.rotation.x = 0.13 * nah * neig;
      mia.root.visible = true;
      mia.animate(dt, t, u < 1 ? (weg * 6 * u * (1 - u)) / t1 : 0, false);
      const mund = mia.ort('mund'),
        ohr = me
          .ort(s > 0 ? 'wangeL' : 'wangeR')
          .addScaledVector(li, s * 0.1)
          .addScaledVector(vor, -0.035);
      ohr.y += 0.02;
      const f = 1 - Math.exp(-dt * 9);
      off.x = clamp(off.x + ((ohr.x - mund.x + off.x) * nah - off.x) * f, -0.1, 0.1);
      off.z = clamp(off.z + ((ohr.z - mund.z + off.z) * nah - off.z) * f, -0.1, 0.1);
      /* so weit vorlehnen, bis zwischen Mund und Ohr nur noch eine Handbreit liegt */
      if (nah > 0.05) neig = clamp(neig + ((ohr.x - mund.x) * Math.sin(r) + (ohr.z - mund.z) * Math.cos(r)) * dt * 9, 0.2, 1.05);
      /* Hand vor den Mund, zur Kamera hin */
      const aussen = V3(Math.sin(r), 0, Math.cos(r)),
        seite = V3(aussen.z, 0, -aussen.x).multiplyScalar(s > 0 ? 1 : -1),
        hand = s > 0 ? 'L' : 'R';
      if (nah > 0.01)
        mia.greifArm(hand, {
          ziel: mund
            .clone()
            .addScaledVector(seite, 0.06)
            .addScaledVector(aussen, 0.015)
            .add(V3(0, -0.115, 0)),
          hd: V3(0, 1, 0).addScaledVector(aussen, 0.35).normalize(),
          hp: seite.clone().negate(),
          w: nah,
        });
      if (q > 0.65 && !gesagt) {
        gesagt = true;
        mia.say(text, 4.9 + LG, leise ? 'f' : '');
        if (!leise) mia.freude = true;
      }
      if (antwort && !FL.redet && !FL.fertig && q > 6.1 + LG) {
        FL.redet = true;
        mia.tt = 0;
        $('talk').textContent = antwort;
        $('talk').dataset.wer = 'Du';
        $('talk').dataset.gross = '';
        if (save.sex === 'm') mia.freude = true;
      }
      if (schluss && FL.redet && !FL.fertig && q > 10.2 + LG) {
        FL.fertig = true;
        FL.redet = false;
        mia.freude = true;
        mia.say(schluss, 4.8);
      }
      mia.tt -= dt;
      mia.zier(dt, t);
      /* Kamera */
      const kf = ss(0, 0.9, zeit) * (imKatalog ? 1 - ss(5.6 + LG + AZ, 6.4 + LG + AZ, q) : 1),
        hy = mitte.y + (me.hoehe + mia.hoehe) * 0.5 * 0.9,
        mx = (mitte.x + zx) / 2,
        mz = (mitte.z + zz) / 2;
      cam.position.lerpVectors(k0, pv.set(mitte.x + Math.sin(kw) * kl, hy + 0.08, mitte.z + Math.cos(kw) * kl), kf);
      cam.lookAt(b0.x + (mx - b0.x) * kf, b0.y + (hy - 0.05 - b0.y) * kf, b0.z + (mz - b0.z) * kf);
      if (q >= T) FL.ende();
    },
  };
  return true;
}
