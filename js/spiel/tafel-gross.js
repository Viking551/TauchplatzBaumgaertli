/* Zugersee-Tafel gross ansehen */
/* Tafel gross ansehen: bleibt beim Zoomen scharf, weil es eine Vektorzeichnung ist */
{
  const sv = $('ksvg'),
    K = KARTE,
    [, bx, by] = K.o.find((o) => o[0] === 'Baumgärtli');
  let v = null,
    fin = new Map(),
    tp = 0;
  const setz = () => {
      const W = innerWidth,
        H = innerHeight;
      v.k = Math.max(v.min, Math.min(v.min * 14, v.k));
      const w = W / v.k,
        h = H / v.k;
      v.x = Math.max(-w * 0.4, Math.min(K.w - w * 0.6, v.x));
      v.y = Math.max(-h * 0.4, Math.min(K.h - h * 0.6, v.y));
      sv.setAttribute('viewBox', `${v.x} ${v.y} ${w} ${h}`);
      const f = Math.max(0.24, Math.pow(v.min / v.k, 0.72));
      sv.querySelectorAll('[data-o]').forEach((e) => e.setAttribute('transform', `translate(${e.dataset.o}) scale(${f})`));
    },
    zoom = (f, cx, cy) => {
      const X = v.x + cx / v.k,
        Y = v.y + cy / v.k,
        k = Math.max(v.min, Math.min(v.min * 14, v.k * f));
      v.x = X - cx / k;
      v.y = Y - cy / k;
      v.k = k;
      setz();
    };
  $('tafel').onclick = () => {
    if (mode !== 'walk') return;
    von = mode;
    mode = 'list';
    joy.id = null;
    joy.x = joy.y = 0;
    vel = 0;
    if (!sv.firstChild)
      sv.innerHTML =
        `<path d="${K.f}" fill="#1b5a6b"/><path d="${K.p}" fill="#fff" fill-rule="evenodd"/>` +
        K.o
          .map(([n, x, y, s]) =>
            n === 'Baumgärtli'
              ? ''
              : `<g data-o="${x} ${y}"><circle r="20" fill="#fff"/><text x="${s * 55}" y="42" font-size="125" text-anchor="${s > 0 ? 'start' : 'end'}">${n}</text></g>`,
          )
          .join('') +
        `<g data-o="${bx} ${by}"><ellipse rx="120" ry="52" fill="none" stroke="#ff4b3e" stroke-width="26"/><path d="M0 0C-40-120-150-200-150-320A150 150 0 0 1 150-320C150-200 40-120 0 0Z" fill="#e8261b" stroke="#fff" stroke-width="20"/><circle cy="-320" r="58" fill="#fff"/><text x="-50" y="200" font-size="165" text-anchor="end" style="fill:#ff6a5e;font-weight:700">Baumgärtli</text></g>`;
    const W = innerWidth,
      H = innerHeight,
      min = Math.min(W / 3250, (H - 110) / (K.h + 150));
    v = { min, k: min, x: 0, y: 0 };
    v.x = 1290 - W / 2 / min;
    v.y = K.h / 2 - (H / 2 + 34) / min;
    $('gross').hidden = false;
    setz();
    $('kzu').focus({ preventScroll: true });
  };
  const zu = () => {
    $('gross').hidden = true;
    fin.clear();
    mode = von;
  };
  $('kzu').onclick = zu;
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('gross').hidden) zu();
  });
  sv.addEventListener('pointerdown', (e) => {
    fin.set(e.pointerId, [e.clientX, e.clientY]);
    try {
      sv.setPointerCapture(e.pointerId);
    } catch (x) {}
    if (fin.size === 1) {
      const n = performance.now();
      if (n - tp < 300) zoom(2.4, e.clientX, e.clientY);
      tp = n;
    }
  });
  sv.addEventListener('pointermove', (e) => {
    const a = fin.get(e.pointerId);
    if (!a) return;
    const n = [e.clientX, e.clientY];
    if (fin.size === 1) {
      v.x -= (n[0] - a[0]) / v.k;
      v.y -= (n[1] - a[1]) / v.k;
      setz();
    } else {
      const o = [...fin].find((q) => q[0] !== e.pointerId)[1],
        d0 = Math.hypot(a[0] - o[0], a[1] - o[1]) || 1,
        d1 = Math.hypot(n[0] - o[0], n[1] - o[1]);
      v.x -= (n[0] - a[0]) / 2 / v.k;
      v.y -= (n[1] - a[1]) / 2 / v.k;
      zoom(d1 / d0, (n[0] + o[0]) / 2, (n[1] + o[1]) / 2);
    }
    fin.set(e.pointerId, n);
  });
  for (const k of ['pointerup', 'pointercancel']) sv.addEventListener(k, (e) => fin.delete(e.pointerId));
  sv.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      zoom(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY);
    },
    { passive: false },
  );
  sv.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
}
