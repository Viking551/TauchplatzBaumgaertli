/* Live-Tauchprofil beim geführten Deep-Tauchgang, wie im Logbuch: die Linie wächst mit dem Tauchgang mit.
   Tiefe und Zeit kommen vom gefilmten Weg, Flaschendruck von 205 auf 130 bar nach einem echten Logbucheintrag */
const PROFIL = {};
{
  const c = $('fprofil'),
    g = c.getContext('2d'),
    N = 420,
    o = V3(0, 0, 0);
  let R_ = null,
    P = [],
    ende = 0,
    tief = 0;
  const bereite = (r) => {
    R_ = r;
    P = [];
    let sd = 0,
      sg = 0;
    for (let i = 0; i <= N; i++) {
      const z = (i / N) * r.dauer,
        m = routenZeit(r, z),
        d = i && i < N ? Math.max(0, -routenOrt(r, z, o).y) : 0,
        v = P[i - 1];
      if (v) {
        const dm = m - v.m,
          q = (d + v.d) / 2;
        sd += q * dm;
        sg += (1 + q / 10) * dm;
      }
      P.push({ m, d, mittel: m ? sd / m : 0, gas: sg });
    }
    ende = P[N].m;
    tief = Math.ceil((r.tief + 3) / 5) * 5;
  };
  /* z = Zeit auf dem Weg, null blendet das Profil aus */
  PROFIL.zeig = (r, z) => {
    const da = z !== null && !!r.profil;
    c.hidden = !da;
    if (!da) return;
    if (R_ !== r) bereite(r);
    const w = c.clientWidth,
      h = c.clientHeight,
      f = Math.min(2, devicePixelRatio || 1);
    if (c.width !== Math.round(w * f) || c.height !== Math.round(h * f)) {
      c.width = Math.round(w * f);
      c.height = Math.round(h * f);
    }
    g.setTransform(f, 0, 0, f, 0, 0);
    g.clearRect(0, 0, w, h);
    const L = 28,
      O = 26,
      B = w - 10,
      U = h - 20,
      X = (m) => L + (m / ende) * (B - L),
      Y = (d) => O + (d / tief) * (U - O),
      k = clamp(z / r.dauer) * N,
      i = Math.min(N - 1, Math.floor(k)),
      u = k - i,
      a = P[i],
      b = P[i + 1],
      m = a.m + (b.m - a.m) * u,
      d = a.d + (b.d - a.d) * u,
      gas = a.gas + (b.gas - a.gas) * u;
    /* Wasser */
    const v = g.createLinearGradient(0, O, 0, U);
    v.addColorStop(0, '#a9c9e8');
    v.addColorStop(1, '#1c4488');
    g.fillStyle = v;
    g.fillRect(L, O, B - L, U - O);
    g.font = '500 11px Inter, sans-serif';
    g.fillStyle = 'rgba(255,255,255,.82)';
    g.textBaseline = 'middle';
    g.textAlign = 'right';
    for (let q = 10; q < tief; q += 10) {
      g.fillText(q, L - 6, Y(q));
      g.fillRect(L - 3, Y(q) - 0.5, 3, 1);
    }
    g.textAlign = 'center';
    for (let q = 10; q < ende; q += 10) g.fillText(q + "'", X(q), U + 11);
    /* geplanter Rest schwach, getauchter Teil gefüllt und weiss */
    const weg = (von, bis) => {
      for (let q = von; q <= bis; q++) g.lineTo(X(P[q].m), Y(P[q].d));
    };
    g.lineJoin = g.lineCap = 'round';
    g.beginPath();
    weg(0, N);
    g.strokeStyle = 'rgba(255,255,255,.28)';
    g.lineWidth = 1.2;
    g.stroke();
    g.beginPath();
    g.moveTo(X(0), O);
    weg(0, i);
    g.lineTo(X(m), Y(d));
    g.lineTo(X(m), O);
    g.fillStyle = 'rgba(255,255,255,.2)';
    g.fill();
    g.beginPath();
    weg(0, i);
    g.lineTo(X(m), Y(d));
    g.strokeStyle = '#fff';
    g.lineWidth = 2;
    g.stroke();
    /* mittlere Tiefe bis jetzt */
    const mi = a.mittel;
    if (m > 1) {
      g.strokeStyle = '#8ff08a';
      g.lineWidth = 1.3;
      g.beginPath();
      g.moveTo(X(0), Y(mi));
      g.lineTo(X(m), Y(mi));
      g.stroke();
    }
    g.fillStyle = '#ffd95e';
    g.beginPath();
    g.arc(X(m), Y(d), 4.2, 0, 7);
    g.fill();
    /* Kopfzeile */
    g.font = '600 12px Inter, sans-serif';
    g.textAlign = 'left';
    g.fillStyle = '#8ff08a';
    g.fillText('ø ' + mi.toFixed(1) + ' m', 8, 13);
    g.textAlign = 'right';
    g.fillStyle = '#fff';
    g.fillText(Math.round(205 - (75 * gas) / P[N].gas) + ' bar', w - 9, 13);
  };
}
