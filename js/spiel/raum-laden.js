/* Raumwechsel mit Ladebalken: der neue Raum wird hinter der Blende Stück für Stück vorbereitet.
   Der Balken zählt, was schon in der Grafikkarte ist: Bilder, Materialien und Netzdaten */
const RAUM = { laedt: false, fertig: new WeakSet() };
/* alle Bilder und Materialien einer Szene, die noch nicht vorbereitet sind */
RAUM.liste = (szene) => {
  const bilder = new Set(),
    teile = [];
  szene.traverse((o) => {
    if (!o.material) return;
    let neu = false;
    for (const m of [].concat(o.material)) {
      if (!RAUM.fertig.has(m)) neu = true;
      for (const k in m) if (m[k]?.isTexture && !RAUM.fertig.has(m[k]) && !m[k].isRenderTargetTexture) bilder.add(m[k]);
    }
    if (neu) teile.push(o);
  });
  return [...[...bilder].map((b) => ['bild', b]), ...teile.map((o) => ['teil', o])];
};
/* Bereitet eine Szene in kleinen Häppchen vor, damit der Balken dazwischen gezeichnet wird. zeig(0 bis 1), danach() */
RAUM.vorbereiten = (szene, zeig, danach) => {
  const arbeit = RAUM.liste(szene),
    offen0 = BILDER.offen(),
    alle = arbeit.length + offen0 + 1,
    beginn = performance.now();
  /* dieselbe Szene, aber compile() sieht nur das aktuelle Häppchen */
  const teil = Object.create(szene);
  let i = 0;
  const weiter = () => {
    const t0 = performance.now();
    while (i < arbeit.length && performance.now() - t0 < 14) {
      const [art, o] = arbeit[i++];
      try {
        if (art === 'bild') {
          const b = o.image;
          /* noch nicht angekommene Bilder kommen beim Zeichnen dran */
          if (!b || b.complete === false || (Array.isArray(b) && b.length < 6)) continue;
          R.initTexture(o);
          RAUM.fertig.add(o);
        } else {
          teil.traverse = (f) => f(o);
          R.compile(teil, cam);
          for (const m of [].concat(o.material)) RAUM.fertig.add(m);
        }
      } catch (e) {}
    }
    /* auf Bilder aus dem Netz höchstens 12 Sekunden warten */
    const offen = performance.now() - beginn > 12000 ? 0 : Math.min(offen0, BILDER.offen());
    zeig((i + offen0 - offen) / alle);
    if (i < arbeit.length || offen > 0) setTimeout(weiter, i < arbeit.length ? 0 : 60);
    else
      setTimeout(() => {
        R.render(szene, cam);
        zeig(1);
        danach();
      }, 0);
  };
  weiter();
};
/* Blende zu, umbauen, neuen Raum laden, Blende auf */
const raumwechsel = (name, szene, umbauen) => {
  const zeig = (p) => {
    $('rbalken').style.transform = `scaleX(${p})`;
    $('rzahl').textContent = Math.floor(p * 100) + ' %';
    $('raum').setAttribute('aria-valuenow', Math.floor(p * 100));
  };
  $('rbalken').style.transition = 'none';
  zeig(0);
  $('rtext').textContent = name;
  $('raum').hidden = false;
  $('fade').className = 'on';
  setTimeout(() => {
    $('rbalken').style.transition = '';
    umbauen();
    RAUM.laedt = true;
    const beginn = performance.now();
    RAUM.vorbereiten(szene, zeig, () => {
      /* ist alles schon da, bleibt der volle Balken kurz stehen */
      setTimeout(
        () => {
          RAUM.laedt = false;
          $('fade').className = '';
          setTimeout(() => RAUM.laedt || ($('raum').hidden = true), 300);
        },
        Math.max(120, 380 - (performance.now() - beginn)),
      );
    });
  }, 300);
};
