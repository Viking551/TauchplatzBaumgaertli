/* Bildschirmgrösse, Meldungen, Überblenden */
const wide = () => innerWidth >= 760;
function size() {
  const w = innerWidth,
    h = innerHeight;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
  R.setSize(w, h, false);
  cam.aspect = w / h;
  cam.fov = w < h ? 62 : 50;
  if (mode === 'shop') {
    if (wide()) cam.setViewOffset(w, h, 200, 0, w, h);
    else cam.setViewOffset(w, h, 0, h * 0.24, w, h);
  } else cam.clearViewOffset();
  cam.updateProjectionMatrix();
}
addEventListener('resize', size);
let st;
const say = (s, ms = 3600) => {
  const e = $('say');
  e.textContent = s;
  e.className = '';
  clearTimeout(st);
  st = setTimeout(() => (e.className = 'off'), ms);
};
const fade = (f) => {
  $('fade').className = 'on';
  setTimeout(() => {
    f();
    setTimeout(() => ($('fade').className = ''), 60);
  }, 300);
};
