/* Narcosis-Schriftzug seitlich am Bein */
/* Statische Kleider für Ständer und Schaufenster: Arme hängen lassen */
/* Narcosis-Leggings: Schriftzug aussen am rechten Bein, um das Bein gewickelt */
const SEITE = {};
function seitendruck(s, g, flach = 1) {
  const k = s + flach + g.attributes.position.count + (g.index ? g.index.count : 0);
  if (SEITE[k]) return SEITE[k];
  const m = mass(s),
    p = g.attributes.position,
    nn = g.attributes.normal,
    y0 = m.bund - 0.055 * m.f,
    y1 = beinY(m, 1.88),
    B = 26,
    lo = beinY(m, 1.95),
    hi = m.bund + 0.02,
    b = Array.from({ length: B }, () => [9, -9, 9, -9]),
    bi = (y) => clamp((y - lo) / (hi - lo)) * (B - 1);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i);
    if (x > -0.004) continue;
    const q = b[Math.round(bi(y))],
      z = p.getZ(i);
    q[0] = Math.min(q[0], x);
    q[1] = Math.max(q[1], x);
    q[2] = Math.min(q[2], z);
    q[3] = Math.max(q[3], z);
  }
  for (let i = 1; i < B; i++) if (b[i][0] > 8) b[i] = b[i - 1];
  const mi = (y) => {
      const f = bi(y),
        a = b[Math.floor(f)],
        c = b[Math.min(B - 1, Math.ceil(f))],
        t = f % 1,
        L = (k) => a[k] + (c[k] - a[k]) * t,
        x0 = L(0),
        x1 = L(1);
      return [
        Math.max((x0 + x1) / 2, x0 + 0.085 * m.f * 1.15 < (x0 + x1) / 2 ? x0 + 0.095 * m.f : x0),
        (L(2) + L(3)) / 2,
        Math.min((x1 - x0) / 2, 0.095 * m.f),
      ];
    },
    H = y0 - y1,
    Wd = 0.142 * m.f;
  const o = g.clone(),
    u = new Float32Array(p.count * 2),
    A = new Float32Array(p.count),
    P = p.clone();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      [cx, cz, rr] = mi(y),
      a = Math.atan2(-(x - cx), (z - cz) / flach);
    A[i] = x > 0.0 ? 9 : a;
    u[i * 2] = 0.5 - ((a - Math.PI / 2 + 0.16) * rr) / Wd;
    u[i * 2 + 1] = (y - y1) / H;
    P.setXYZ(i, x + nn.getX(i) * 0.0014, y, z + nn.getZ(i) * 0.0014);
  }
  const I = [],
    V = (i) => (g.index ? g.index.getX(i) : i),
    N = g.index ? g.index.count : p.count;
  for (let i = 0; i < N; i += 3) {
    const t = [V(i), V(i + 1), V(i + 2)];
    if (t.every((v) => Math.abs(A[v] - Math.PI / 2) < 1.2)) I.push(...t);
  }
  o.setAttribute('position', P);
  o.setAttribute('uv', new THREE.BufferAttribute(u, 2));
  o.setIndex(I);
  return (SEITE[k] = o);
}
let NARC = null;
const narcT = () =>
    NARC ||
    (NARC = (() => {
      const t = canvasTex(220, 1536, (g, w, h) => {
        g.clearRect(0, 0, w, h);
        g.fillStyle = '#f3f3f1';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        [...'narcosis'].forEach((c, i) => {
          const y = ((i + 0.5) / 8) * h;
          g.font = '700 206px Arial,Helvetica,sans-serif';
          g.fillText(c, w / 2, y);
          if (!i) {
            g.font = 'italic 700 52px Arial,Helvetica,sans-serif';
            g.fillText('\u2019N', 26, y - 44);
          }
        });
      });
      t.anisotropy = 8;
      return t;
    })()),
  narcM = () =>
    new THREE.MeshStandardMaterial({
      map: narcT(),
      transparent: true,
      alphaTest: 0.35,
      roughness: 0.6,
      side: THREE.DoubleSide,
      envMapIntensity: 0.5,
    });
