/* Finger, Maus und Tastatur */
/* Eingabe */
const cv = $('c');
let tap = null;
cv.addEventListener('pointerdown', (e) => {
  if (mode === 'start') return;
  tap = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
  try {
    cv.setPointerCapture(e.pointerId);
  } catch (x) {}
  const L =
    e.pointerType !== 'mouse' &&
    (mode === 'walk' || mode === 'laden') &&
    e.clientX < innerWidth * 0.52 &&
    e.clientY > innerHeight * 0.38;
  if (L && joy.id === null) {
    joy.id = e.pointerId;
    joy.ox = e.clientX;
    joy.oy = e.clientY;
    const j = $('joy');
    j.style.left = e.clientX - 62 + 'px';
    j.style.top = e.clientY - 62 + 'px';
    j.style.bottom = 'auto';
  } else if (look.id === null) {
    look.id = e.pointerId;
    look.x = e.clientX;
    look.y = e.clientY;
  }
});
cv.addEventListener('pointermove', (e) => {
  if (e.pointerId === joy.id) {
    let x = (e.clientX - joy.ox) / 50,
      y = (e.clientY - joy.oy) / 50;
    const l = Math.hypot(x, y);
    if (l > 1) {
      x /= l;
      y /= l;
    }
    joy.x = x;
    joy.y = y;
    $('joy').firstChild.style.transform = `translate(${x * 36}px,${y * 36}px)`;
  } else if (e.pointerId === look.id) {
    const dx = e.clientX - look.x,
      dy = e.clientY - look.y;
    look.x = e.clientX;
    look.y = e.clientY;
    if (mode === 'shop') me.root.rotation.y += dx * 0.012;
    else {
      yaw -= dx * 0.0065;
      pitch = Math.max(-0.5, Math.min(1.1, pitch + dy * 0.005));
    }
    used = 1.4;
  }
});
const end = (e) => {
  if (e.pointerId === joy.id) {
    joy.id = null;
    joy.x = joy.y = 0;
    const j = $('joy');
    j.removeAttribute('style');
    j.firstChild.removeAttribute('style');
  }
  if (e.pointerId === look.id) look.id = null;
};
cv.addEventListener('pointerup', (e) => {
  end(e);
  if (
    mode === 'laden' &&
    tap &&
    tap.id === e.pointerId &&
    performance.now() - tap.t < 350 &&
    Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 12
  )
    greif(e.clientX, e.clientY);
});
cv.addEventListener('pointercancel', end);
cv.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('list').hidden) return close();
  if (e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;
  keys[e.key.toLowerCase()] = 1;
  if (e.key.startsWith('Arrow') && (mode === 'walk' || mode === 'laden')) e.preventDefault();
});
addEventListener('keyup', (e) => delete keys[e.key.toLowerCase()]);
addEventListener('blur', () => {
  for (const k in keys) delete keys[k];
  hold.up = hold.dn = 0;
});
for (const [i, k] of [
  ['up', 'up'],
  ['dn', 'dn'],
]) {
  const b = $(i);
  b.addEventListener('pointerdown', (e) => {
    hold[k] = 1;
    try {
      b.setPointerCapture(e.pointerId);
    } catch (x) {}
  });
  for (const v of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(v, () => (hold[k] = 0));
  b.addEventListener('contextmenu', (e) => e.preventDefault());
}
