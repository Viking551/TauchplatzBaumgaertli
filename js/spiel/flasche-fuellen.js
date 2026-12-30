/* Karte vor der Füllstation. Der Ablauf selbst steht in doppel-fuellen.js */
let fk = false;
function fuellen() {
  const nah = !swim && Math.hypot(pos.x - 1.6, pos.z - 22.3) < 1.05;
  if (!nah) {
    if (fk) {
      fk = false;
      karte = null;
      $('card').hidden = true;
    }
    return false;
  }
  if (karte !== 'fuell') {
    karte = 'fuell';
    fk = true;
    const e = $('card');
    e.style.opacity = 1;
    e.style.pointerEvents = '';
    e.hidden = false;
    e.innerHTML = '<div><button data-fuell="1">Flasche füllen</button></div>';
  }
  return true;
}
