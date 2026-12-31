/* Prüft alle Dateien: node werkzeug/pruefen.js */
const fs = require('fs'),
  path = require('path'),
  vm = require('vm'),
  W = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(W, 'index.html'), 'utf8'),
  liste = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map((m) => m[1]);
let fehler = 0;
const melde = (s) => (fehler++, console.log('✗ ' + s));
const alle = (d) =>
  fs.readdirSync(path.join(W, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? alle(d + '/' + e.name) : [d + '/' + e.name]));
for (const f of liste) {
  if (!fs.existsSync(path.join(W, f))) melde(f + ' fehlt');
  else
    try {
      new vm.Script(fs.readFileSync(path.join(W, f), 'utf8'), { filename: f });
    } catch (e) {
      melde(f + ': ' + e.message);
    }
}
for (const f of alle('js')) if (!liste.includes(f)) melde(f + ' ist nicht in index.html eingetragen');
if (!fehler)
  try {
    new vm.Script(liste.map((f) => fs.readFileSync(path.join(W, f), 'utf8')).join('\n'));
  } catch (e) {
    melde('Name doppelt vergeben: ' + e.message);
  }
const { BILD, HAUT, KATALOG } = new Function(
  liste
    .filter((f) => f.endsWith('daten/bilder.js') || f.includes('/katalog/'))
    .map((f) => fs.readFileSync(path.join(W, f), 'utf8'))
    .join('\n') + ';return{BILD,HAUT,KATALOG}'
)();
for (const p of [...Object.values(BILD), ...Object.values(HAUT)]) if (!fs.existsSync(path.join(W, p))) melde(p + ' fehlt');
for (const a of KATALOG) if (!BILD[a.id]) melde('Artikel ' + a.id + ' hat kein Produktbild');
/* Summen für den Ladebalken in index.html nachführen */
{
  const kb = Math.round(liste.reduce((s, f) => s + fs.statSync(path.join(W, f)).size, 610000) / 1024),
    /* +1 für three.js, der Balken selbst zählt nicht mit */
    neu = html.replace(/data-anzahl="\d+" data-kb="\d+"/, `data-anzahl="${liste.length}" data-kb="${kb}"`);
  if (neu !== html) fs.writeFileSync(path.join(W, 'index.html'), neu);
}
console.log(fehler ? fehler + ' Fehler' : `Alles in Ordnung: ${liste.length} Dateien, ${KATALOG.length} Artikel`);
process.exit(fehler ? 1 : 0);
