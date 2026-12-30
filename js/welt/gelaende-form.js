/* Form von Ufer, Steilwand und Hang: ground(x,z) gibt die Höhe */
/* Baumgärtli nachgebaut: Seegrund nach gemessener Tiefenkarte (daten/seegrund-tiefen.js), Einstieg nach Foto, Strasse und Restaurant nach Video.
   +x = Süden (Immensee), -x = Norden (Restaurant), -z = Osten (See) */
const /* Steilwand von oben gesehen: beginnt am Ufer beim Haus und zieht schräg nach Süden hinaus, ihr Fuss sinkt bis 50 m */ KANTE =
    [
      [58, -4],
      [64, -11],
      [70, -18.5],
      [78, -25.5],
      [85, -31.5],
      [90, -37],
      [96, -44],
      [102, -50],
      [110, -55.5],
      [120, -62.3],
      [132, -69],
      [150, -77],
    ],
  LAND = [
    [0, 0],
    [1.2, 0.35],
    [4.5, 1.5],
    [9.2, 3.3],
    [300, 3.3],
  ],
  TERR = [
    [0, -0.2],
    [0.5, 2.3],
    [2, 3.3],
    [300, 3.3],
  ];
const pw = (a, s) => {
  for (let i = 1; i < a.length; i++)
    if (s <= a[i][0]) {
      const t = (s - a[i - 1][0]) / (a[i][0] - a[i - 1][0]);
      return a[i - 1][1] + (a[i][1] - a[i - 1][1]) * t;
    }
  return a[a.length - 1][1];
};
const wob = (x, z) =>
  Math.sin(x * 0.21 + z * 0.13) * 0.5 + Math.sin(x * 0.53 - z * 0.37) * 0.3 + Math.sin(x * 1.3 + z * 0.9) * 0.2;
/* Uferlinie: Bucht am Einstieg, Landzunge im Süden */
/* Landzunge mit den zwei Häusern: an ihrer Spitze beginnt die Steilwand */
const LANDZUNGE = (x) => (x > 58 && x < 110 ? 12 * ss(58, 76, x) * (1 - ss(96, 110, x)) : 0);
const shore = (x, z) =>
  9 * ss(31, 48, x) +
  LANDZUNGE(x) +
  (x > 60 ? 9 * Math.exp(-(((x - 150) / 42) ** 2)) : 0) -
  (2.2 * Math.exp(-(((x - 4) / 5) ** 2)) - Math.sin(x * 0.35) * 0.55 * ss(8, 14, Math.abs(x))) * (1 - ss(4, 9, z));
/* Im Süden schiebt sich ein Hangsporn vor, die Strasse biegt dahinter Richtung Immensee ab */
const sporn = (x, b) => Math.exp(-(((x - 150) / b) ** 2)),
  strasseZ = (x) => 17.4 - 16 * sporn(x, 34);
const hillZ = (x) => 21.5 + 16 * ss(-23, -31, x) - 16 * sporn(x, 27);
/* Abstand von der Kante (positiv = über dem Abgrund) und Weg entlang der Kante ab dem Ufer */
function anDerKante(x, z) {
  let bd = 1e9,
    q = 0,
    u = 0,
    w = 0;
  for (let i = 1; i < KANTE.length; i++) {
    const [ax, az] = KANTE[i - 1],
      [bx, bz] = KANTE[i],
      dx = bx - ax,
      dz = bz - az,
      l = Math.hypot(dx, dz),
      t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (l * l))),
      d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    if (d < bd) {
      bd = d;
      q = (x - ax) * -dz + (z - az) * dx >= 0 ? -d : d;
      u = w + l * t;
    }
    w += l;
  }
  return [q, u - 12];
}
/* Ort an der Wand: u Meter der Kante entlang, q Meter davor */
function wandOrt(u, q) {
  let w = -12;
  for (let i = 1; i < KANTE.length; i++) {
    const [ax, az] = KANTE[i - 1],
      [bx, bz] = KANTE[i],
      l = Math.hypot(bx - ax, bz - az);
    if (u <= w + l || i === KANTE.length - 1) {
      const t = (u - w) / l;
      return [ax + (bx - ax) * t + ((bz - az) / l) * q, az + (bz - az) * t - ((bx - ax) / l) * q];
    }
    w += l;
  }
}
/* Tiefe aus der Karte, weich zwischen den Messpunkten. s = Abstand vom Ufer */
function seeTiefe(x, s) {
  if (s <= 0) return 0;
  const a = Math.max(0, Math.min(119.999, (x + 140) / 2.5)),
    b = Math.min(59.999, s / 2.5),
    i = a | 0,
    j = b | 0,
    w = (t) => [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6],
    u = w(a - i),
    v = w(b - j);
  let d = 0;
  for (let m = 0; m < 4; m++) {
    const I = Math.max(0, Math.min(120, i + m - 1)) * 61;
    for (let n = 0; n < 4; n++) {
      const J = j + n - 1;
      /* am Ufer gespiegelt weiterrechnen, damit die Tiefe dort genau 0 ist */
      d += u[m] * v[n] * (J < 0 ? -SEEGRUND[I + 1] : SEEGRUND[I + Math.min(60, J)]);
    }
  }
  return d + Math.max(0, s - 150) * 0.35;
}
function ground(x, z) {
  const e = z + shore(x, z);
  if (e >= 0) {
    const t = ss(-24, -30, x);
    let y = pw(LAND, e) * (1 - t) + pw(TERR, e) * t - 0.04;
    const hz = hillZ(x);
    if (z > hz) {
      const cut = Math.max(ss(16, 18, x), 1 - ss(-2.1, -0.1, x), ss(31.5, 34.5, z));
      y += ((z - hz) * 0.82 + wob(x, z) * Math.min(3, (z - hz) * 0.25)) * cut;
    } else if (e < 9) y += wob(x * 2, z * 2) * 0.12 * Math.min(1, e) * (1 - t);
    return y;
  }
  /* Unter Wasser: Tiefenkarte. An der Steilwand wird der Absatz zwischen Schulter und Fuss senkrecht gestellt */
  let s = -e,
    X = x;
  if (x > 60 && z < 6 && z > -100) {
    const [q, u] = anDerKante(x, z),
      w = ss(0, 9, u);
    if (q > -16 && q < 14 && w > 0) {
      const q2 = q < 0.3 ? -16 + ((q + 16) * 8) / 16.3 : q < 0.9 ? -8 + (q - 0.3) * 23.4 : 6 + ((q - 0.9) * 8) / 13.1,
        [x0, z0] = wandOrt(u, 0),
        [x1, z1] = wandOrt(u, 1),
        v = (q2 - q) * w;
      X = x + (x1 - x0) * v;
      const Z = z + (z1 - z0) * v;
      s = -(Z + shore(X, Z));
    }
  }
  const d = Math.max(0, seeTiefe(X, s));
  return -0.04 - d + wob(x * 1.4, z * 1.4) * Math.min(1.1, d * 0.09);
}
const zAt = (x, d) => {
  for (let z = 4; z > -150; z -= 0.1) if (ground(x, z) <= -d) return z;
  return -120;
};
/* Schneise unter dem Einstieg: 1 = mitten drin, 0 = ausserhalb */
const schneise = (x, z) => {
  const u = -z;
  return ss(3, 6, u) * (1 - ss(24, 31, u)) * (1 - ss(2.2 + u * 0.1, 3.8 + u * 0.14, Math.abs(x + 2 - u * 0.02)));
};
