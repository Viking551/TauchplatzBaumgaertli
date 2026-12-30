/* Zum Testen direkt an einen Ort springen: index.html#laden, #studio, #fuellstation, #ufer, #tauchen, #guide */
{
  const ort = location.hash.slice(1);
  const ziele = {
    fuellstation: [1.75, 19.2, 0],
    ufer: [-2, 11, Math.PI],
    tauchen: [24, -42, Math.PI / 2],
    guide: [6.2, 19.5, 0.36],
  };
  if (ort === 'laden' || ort === 'studio' || ziele[ort]) {
    document.querySelector('.pick [data-s="' + save.adult + '"]').click();
    if (ort === 'laden') enter();
    else if (ort === 'studio') {
      enter();
      setTimeout(studioRein, 900);
    } else {
      const [x, z, richtung] = ziele[ort];
      pos.set(x, Math.max(ground(x, z), -1), z);
      heading = yaw = richtung;
      camY = null;
      if (ort === 'tauchen') FILM.sofort();
    }
  }
}
