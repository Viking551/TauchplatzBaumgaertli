/* Ton: Schritte im Takt der Füsse, dazu je nach Ort Musik oder Geräusch. Browser erlauben Ton erst nach dem ersten Antippen */
const TON = { ctx: null, schritte: [], letzter: -1, laut: 0.22 };
TON.an = () => save.ton !== 0;
TON.wecken = () => {
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A || !TON.an()) return;
  if (!TON.ctx) {
    /* iPhone: ohne das bleibt alles stumm, wenn der Lautlos-Schalter an ist */
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch (e) {}
    try {
      const c = (TON.ctx = new A()),
        s = atob(SCHRITTE.daten),
        n = SCHRITTE.n;
      for (let k = 0; (k + 1) * n * 2 <= s.length; k++) {
        const b = c.createBuffer(1, n, SCHRITTE.hz),
          d = b.getChannelData(0);
        for (let i = 0; i < n; i++) {
          const j = (k * n + i) * 2,
            v = s.charCodeAt(j) | (s.charCodeAt(j + 1) << 8);
          d[i] = (v > 32767 ? v - 65536 : v) / 32768;
        }
        TON.schritte.push(b);
      }
    } catch (e) {
      TON.ctx = null;
      return;
    }
  }
  if (TON.ctx.state !== 'running') TON.ctx.resume().catch(() => {});
};
for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, TON.wecken, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => {
  if (!TON.ctx) return;
  if (document.hidden) TON.ctx.suspend().catch(() => {});
  else TON.wecken();
});
/* Ein Schritt. v = Tempo in m/s, anteil = Lautstärke gegenüber der eigenen Figur */
TON.schritt = (v, anteil = 1) => {
  const c = TON.ctx;
  if (!c || c.state !== 'running' || !TON.an()) return;
  let k = Math.floor(Math.random() * (TON.schritte.length - 1));
  if (k >= TON.letzter) k++;
  TON.letzter = k % TON.schritte.length;
  const q = c.createBufferSource(),
    g = c.createGain();
  q.buffer = TON.schritte[TON.letzter];
  q.playbackRate.value = 0.94 + Math.random() * 0.12;
  g.gain.value = TON.laut * anteil * (0.7 + 0.2 * Math.min(1.8, v)) * (0.85 + Math.random() * 0.3);
  q.connect(g).connect(c.destination);
  q.start();
};
/* Schleifen je Ort. Jede Datei hat vorne und hinten 0.5 s Überhang, geschlauft wird genau die Länge dazwischen.
   Geladen wird erst, wenn man den Ort betritt */
TON.orte = {
  laden: { datei: 'toene/laden.mp3', dauer: 128.01297052154194, laut: 0.5, vonVorne: true },
  draussen: { datei: 'toene/natur.mp3', dauer: 120.54816326530612, laut: 0.45 },
  tauchen: { datei: 'toene/tauchen.mp3', dauer: 40, laut: 1.2 },
};
TON.wo = () => {
  if (me && me.root.parent === inn) return ['laden', 1];
  if (me && me.root.parent === stu) return ['laden', 0.55];
  return [cam.position.y < -0.05 ? 'tauchen' : 'draussen', 1];
};
TON.laden = (o) => {
  o.holt = true;
  fetch(o.datei)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((a) => new Promise((ja, nein) => TON.ctx.decodeAudioData(a, ja, nein)))
    .then((b) => (o.puffer = b))
    .catch(() => {
      /* Netz weg: später nochmals versuchen, höchstens fünfmal */
      if ((o.versuche = (o.versuche || 0) + 1) < 5) setTimeout(() => (o.holt = false), 3000);
    });
};
/* Jedes Bild: der Ton des Orts blendet ein, die anderen blenden aus */
TON.tick = (dt) => {
  const c = TON.ctx;
  if (!c || c.state !== 'running') return;
  const [ort, anteil] = TON.wo();
  for (const k in TON.orte) {
    const o = TON.orte[k],
      ziel = k === ort ? o.laut * anteil : 0;
    if (ziel && !o.holt) TON.laden(o);
    if (!o.puffer) continue;
    if (ziel && !o.quelle) {
      const q = (o.quelle = c.createBufferSource());
      o.regler = c.createGain();
      o.regler.gain.value = o.pegel = 0;
      q.buffer = o.puffer;
      q.loop = true;
      q.loopStart = 0.5;
      q.loopEnd = 0.5 + o.dauer;
      o.stelle = o.vonVorne ? 0 : o.stelle || 0;
      o.seit = c.currentTime;
      q.connect(o.regler).connect(c.destination);
      q.start(0, 0.5 + o.stelle);
    }
    if (!o.quelle) continue;
    o.pegel += (ziel - o.pegel) * (1 - Math.exp(-dt * (ziel > o.pegel ? 2 : 3.5)));
    o.regler.gain.setTargetAtTime(o.pegel, c.currentTime, 0.03);
    if (!ziel && o.pegel < 0.001) {
      o.quelle.stop();
      o.stelle = (o.stelle + c.currentTime - o.seit) % o.dauer;
      o.quelle = null;
    }
  }
};
/* Schalter im Fenster «Mein Outfit» */
{
  const b = $('ton'),
    zeig = () => {
      b.textContent = TON.an() ? 'Ton: an' : 'Ton: aus';
      b.setAttribute('aria-pressed', TON.an());
    };
  b.onclick = () => {
    save.ton = TON.an() ? 0 : 1;
    keep();
    zeig();
    if (TON.an()) TON.wecken();
    else if (TON.ctx) TON.ctx.suspend().catch(() => {});
  };
  zeig();
}
