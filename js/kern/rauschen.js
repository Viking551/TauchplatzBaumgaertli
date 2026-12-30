/* Rauschen und Stofffalten für alle Oberflächen */
/* Rauschen für alle Oberflächen */
const hash = (x, y) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  },
  RT = Float32Array.from({ length: 65536 }, (_, i) => hash(i & 255, i >> 8)),
  noise = (x, y, p = 0) => {
    const X = Math.floor(x),
      Y = Math.floor(y),
      f = x - X,
      g = y - Y,
      u = f * f * (3 - 2 * f),
      v = g * g * (3 - 2 * g);
    let a = X,
      b = X + 1,
      c = Y,
      d = Y + 1;
    if (p) {
      a = ((a % p) + p) % p;
      b = ((b % p) + p) % p;
      c = ((c % p) + p) % p;
      d = ((d % p) + p) % p;
    }
    a &= 255;
    b &= 255;
    c = (c & 255) << 8;
    d = (d & 255) << 8;
    return (RT[c + a] * (1 - u) + RT[c + b] * u) * (1 - v) + (RT[d + a] * (1 - u) + RT[d + b] * u) * v;
  },
  fbm = (x, y, o = 4, p = 0) => {
    let s = 0,
      a = 0.5,
      n = 0;
    for (let i = 0; i < o; i++) {
      s += a * noise(x, y, p);
      n += a;
      x *= 2;
      y *= 2;
      p *= 2;
      a *= 0.5;
    }
    return s / n;
  };
const normalTex = (n, k, h) => {
  const H = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) H[y * n + x] = h(x / n, y / n);
  const c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d'),
    I = g.createImageData(n, n),
    q = (x, y) => H[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const a = (q(x - 1, y) - q(x + 1, y)) * k,
        b = (q(x, y + 1) - q(x, y - 1)) * k,
        l = 1 / Math.hypot(a, b, 1),
        i = (y * n + x) * 4;
      I.data[i] = (a * l * 0.5 + 0.5) * 255;
      I.data[i + 1] = (b * l * 0.5 + 0.5) * 255;
      I.data[i + 2] = (l * 0.5 + 0.5) * 255;
      I.data[i + 3] = 255;
    }
  g.putImageData(I, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
};
/* Falten: oben schräg von der Achsel zur Taille, unten quer */
const FALTEN = normalTex(256, 26, (x, y) => {
    const w = fbm(x * 3, y * 3, 3) * 1.6;
    return (
      0.3 * Math.pow(Math.abs(Math.sin((x * 2.2 + y * 3.1 + w) * 3.14)), 2.2) +
      0.26 * Math.pow(fbm(x * 5 + w, y * 9, 3), 1.4) +
      0.02 * noise(x * 120, y * 120)
    );
  }),
  _f = FALTEN.repeat.set(3.4, 1.6),
  RIPP = normalTex(64, 3, (x) => Math.abs(Math.sin(x * Math.PI * 12)));
