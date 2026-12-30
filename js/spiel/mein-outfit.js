/* Mein Outfit */
/* Outfit-Liste */
let von = 'walk';
const close = () => {
  $('list').hidden = true;
  mode = von;
};
$('fit').onclick = () => {
  if (mode !== 'walk' && mode !== 'laden') return;
  von = mode;
  mode = 'list';
  joy.x = joy.y = 0;
  const w = KATALOG.filter((p) => p.u && fitNow()[p.slot] === p.id);
  $('lb').innerHTML = w.length
    ? `<ul>${w.map((p) => `<li><a href="${p.url}" target="_blank" rel="noopener"><img src="${BILD[p.id]}" alt=""><span>${p.name}</span>${p.price}</a></li>`).join('')}</ul><p class="sum"><span>Zusammen${w.some((p) => p.price.startsWith('ab')) ? ' ab' : ''}</span><span>CHF ${w.reduce((a, p) => a + p.n, 0).toFixed(2)}</span></p>`
    : '<p>Du trägst noch nichts von 5bar. Im Shop hängt genug.</p>';
  $('list').hidden = false;
  $('weiter').focus();
};
$('weiter').onclick = close;
$('list').onclick = (e) => {
  if (e.target === $('list')) close();
};
$('home').onclick = () => {
  $('list').hidden = true;
  if (von === 'laden') return leave();
  mode = 'wait';
  fade(() => {
    pos.set(9, ground(9, 16), 17);
    swim = false;
    $('swim').hidden = true;
    heading = 0;
    yaw = 0;
    camY = null;
    mode = 'walk';
  });
};
