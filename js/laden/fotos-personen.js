/* Kurz ein grosses Bild einblenden, danach geht es weiter: zeigBild(Datei, Beschreibung, Millisekunden, danach) */
const zeigBild = (() => {
  let uhr = 0,
    weiter = null;
  const e = $('person'),
    zu = () => {
      if (!e.classList.contains('an')) return;
      clearTimeout(uhr);
      e.classList.remove('an');
      uhr = setTimeout(() => (e.hidden = true), 300);
      weiter();
    };
  e.onclick = zu;
  addEventListener('keydown', (k) => k.key === 'Escape' && !e.hidden && zu());
  return (datei, text, ms, danach) => {
    clearTimeout(uhr);
    weiter = danach;
    e.classList.remove('an');
    e.innerHTML = `<figure><img src="bilder/${datei}" alt="${text}"></figure>`;
    e.hidden = false;
    /* erst nach dem Laden einblenden, damit kein leerer Rahmen erscheint */
    const an = () => {
      if (e.hidden) return;
      e.classList.add('an');
      uhr = setTimeout(zu, ms);
    };
    const b = e.querySelector('img');
    b.decode ? b.decode().then(an, an) : (b.onload = an);
  };
})();
/* Wer aus dem 5bar-Team trägt was? Erst das Foto (aus dem Shop auf 5bar.ch), dann kommt Mia dazu
   und flüstert (leise: true) oder sagt den Satz ganz normal */
const PERSONEN = {
  d12bio: {
    bild: 'markus',
    name: 'Markus',
    text: 'Psst, ich glaube, Markus ist noch Single. Und das Shirt ist oversize: Hier empfehle ich generell eine Grösse kleiner.',
    leise: true,
    /* was die eigene Figur darauf sagt */
    antwort: {
      m: 'Alles klar, das muss ich meiner Kollegin weitererzählen.',
      f: 'Oh, spannend! Gibst du mir seine Telefonnummer?',
    },
    /* und was Mia darauf erwidert */
    schluss: { f: 'Schreib uns auf info@5bar.ch, wir leiten es gerne weiter.' },
  },
  retro: { bild: 'claudia', name: 'Claudia', text: 'Claudia isch en cooli, gäl?', leise: false },
};
const personFoto = (id) => {
  const p = PERSONEN[id];
  if (!p) return false;
  zeigBild(`personen/${p.bild}.webp`, `${p.name} trägt dieses Shirt`, 2600, () => {
    /* draussen am Schaufenster ist Mia nicht dabei */
    if (!fluestern(p.text, p.leise, p.antwort?.[save.sex], p.schluss?.[save.sex]))
      say((p.leise ? 'Mia flüstert: ' : 'Mia: ') + p.text, 4200 + p.text.length * 25);
  });
  return true;
};
