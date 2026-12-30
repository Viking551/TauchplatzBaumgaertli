/* Lichtleiter beim freien Tauchen: Karte in der Nähe der Dose, Lampe ans Kabel halten, Tag oder Nacht */
function lwlKarte() {
  const d = swim ? pos.distanceTo(LWL.ende) : 99;
  if (d > (LWL.an || LWL.nacht ? 7 : 3.6)) {
    LWL.an = LWL.nacht = false;
    return false;
  }
  const k = 'lwl' + LWL.an + LWL.nacht;
  if (karte === k) return true;
  karte = k;
  const e = $('card');
  e.style.opacity = 1;
  e.style.pointerEvents = '';
  e.hidden = false;
  e.innerHTML = `<div class="nik lwl"><b>Lichtleiter</b><span>${
    LWL.an
      ? 'Das Licht deiner Lampe läuft durch das ganze Kabel.'
      : 'In der 3D-gedruckten Dose steckt ein Lichtleiter. Halte deine Lampe ans Kabelende.'
  }</span><button data-lwl="an">${LWL.an ? 'Lampe wegnehmen' : 'Lampe dranhalten'}</button><button data-lwl="nacht">${
    LWL.nacht ? 'Wieder bei Tag' : 'Bei Nacht ansehen'
  }</button></div>`;
  return true;
}
$('card').addEventListener('click', (e) => {
  const b = e.target.closest('[data-lwl]');
  if (!b) return;
  if (b.dataset.lwl === 'an') {
    LWL.an = !LWL.an;
    used = 0;
  } else LWL.nacht = !LWL.nacht;
  lwlKarte();
});
/* hingleiten und die Lampe ans Kabelende halten. Wer lenkt, lässt los */
function lwlHalten(dt) {
  if (mode !== 'walk') LWL.an = false;
  if (
    LWL.an &&
    (Math.hypot(joy.x, joy.y) > 0.25 ||
      hold.up ||
      hold.dn ||
      ['w', 'a', 's', 'd', ' ', 'e', 'q', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].some((k) => keys[k]))
  )
    LWL.an = false;
  LWL.arm = (LWL.arm || 0) + ((LWL.an && pos.distanceTo(LWL.platz) < 0.3 ? 1 : 0) - (LWL.arm || 0)) * (1 - Math.exp(-dt * 4));
  if (LWL.an) {
    pos.lerp(LWL.platz, 1 - Math.exp(-dt * 1.8));
    heading += wrap(LWL.richtung - heading) * (1 - Math.exp(-dt * 3));
    sink = 0;
    /* Kamera schwenkt zur Seite, damit Hand, Dose und Kabel zu sehen sind. Wer selbst schaut, behält die Kamera */
    if (used <= 0) {
      yaw += wrap(LWL.richtung + 1.0 - yaw) * (1 - Math.exp(-dt * 1.6));
      pitch += (0.3 - pitch) * (1 - Math.exp(-dt * 1.6));
    }
  }
  LWL.licht = LWL.arm;
  if (LWL.arm > 0.02 && swim) lampeAnsKabel(me, LWL.arm);
}
/* linke Hand mit der Lampe zum Kabelende */
function lampeAnsKabel(f, w) {
  f.root.updateMatrixWorld(true);
  const d = LWL.ende.clone().sub(f.root.position).setY(0).normalize();
  f.greifArm('L', {
    ziel: LWL.ende
      .clone()
      .addScaledVector(d, -0.2)
      .add(V3(0, -0.02, 0)),
    hd: d,
    hp: V3(0, -1, 0),
    w: ss(0, 1, w),
    pol: V3(0.4, -0.6, -0.5),
  });
}
