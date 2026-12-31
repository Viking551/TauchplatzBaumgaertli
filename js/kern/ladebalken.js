/* Ladebalken beim Start: zeigt, wie viele Daten, Programmteile und Bilder wirklich schon da sind.
   data-anzahl und data-kb in index.html sind die Summen aller Dateien, werkzeug/pruefen.js rechnet sie nach */
const START = { skripte: 0, bytes: 0, bilder: [0, 0], ende: 0, p: 0, gross: {} };
{
  const mich = document.currentScript?.dataset || {},
    anzahl = +mich.anzahl || 1,
    kb = +mich.kb || 1,
    $s = (i) => document.getElementById(i);
  START.zeig = () => {
    const [da, alle] = START.bilder,
      fertig = START.ende > 0,
      daten = fertig ? 1 : Math.min(1, START.bytes / 1024 / kb),
      teile = fertig ? 1 : Math.min(1, START.skripte / anzahl),
      fotos = fertig ? (alle ? da / alle : 1) : 0;
    /* nie rückwärts, auch wenn unterwegs neue Bilder dazukommen */
    START.p = Math.max(START.p, 0.35 * daten + 0.25 * teile + 0.32 * fotos + 0.08 * Math.max(0, START.ende - 1));
    const z = Math.floor(START.p * 100);
    $s('lbalken').style.transform = `scaleX(${START.p})`;
    $s('lzahl').textContent = z + ' %';
    $s('lade').setAttribute('aria-valuenow', z);
  };
  START.fehler = (text) => {
    $s('ltext').textContent = text;
    $s('lzahl').textContent = '';
  };
  /* Daten zählen, sobald eine Datei aus dem Netz da ist */
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries())
        if (/\/js\/.+\.js|\/(spiel|bilder)\.js|three\.min/.test(e.name) && !START.gross[e.name]) {
          START.gross[e.name] = 1;
          START.bytes += e.decodedBodySize || 0;
        }
      START.zeig();
    }).observe({ type: 'resource', buffered: true });
  } catch (e) {}
  document.addEventListener(
    'load',
    (e) => {
      if (e.target.tagName !== 'SCRIPT') return;
      START.skripte++;
      START.zeig();
    },
    true,
  );
  document.addEventListener(
    'error',
    (e) => {
      if (e.target.tagName === 'SCRIPT') START.fehler('Eine Datei kam nicht an. Bitte lade die Seite neu.');
    },
    true,
  );
}
