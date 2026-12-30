/* Mias Weg durch den Laden: sie geht um Tische, Ständer und die Kundschaft herum statt geradeaus dagegen */
const WEG = { r: 0.16, plan: null, alter: 0, ziel: [0, 0] };
/* freie Sicht zwischen zwei Punkten? */
const wegFrei = (ax, az, bx, bz, ok) => {
  const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.07);
  for (let i = 1; i <= n; i++) if (!ok(ax + ((bx - ax) * i) / n, az + ((bz - az) * i) / n)) return false;
  return true;
};
/* Wegpunkte von a nach b (Raster, kürzester Weg), null wenn es keinen gibt */
function wegSuchen(ax, az, bx, bz, ok) {
  const r = WEG.r,
    nx = Math.ceil((2 * RX) / r),
    nz = Math.ceil((Z1 - Z0) / r),
    ort = (k) => [-RX + (k % nx) * r, Z0 + Math.floor(k / nx) * r],
    nahe = (x, z) => {
      let b = -1,
        bd = 1;
      const i0 = Math.round((x + RX) / r),
        j0 = Math.round((z - Z0) / r);
      for (let j = Math.max(0, j0 - 5); j <= Math.min(nz - 1, j0 + 5); j++)
        for (let i = Math.max(0, i0 - 5); i <= Math.min(nx - 1, i0 + 5); i++) {
          const k = j * nx + i,
            p = ort(k),
            d = Math.hypot(p[0] - x, p[1] - z);
          if (d < bd && ok(...p)) {
            bd = d;
            b = k;
          }
        }
      return b;
    },
    a = nahe(ax, az),
    b = nahe(bx, bz);
  if (a < 0 || b < 0) return null;
  const kosten = new Float32Array(nx * nz).fill(1e9),
    von = new Int32Array(nx * nz).fill(-1),
    fertig = new Uint8Array(nx * nz),
    offen = [a],
    zb = ort(b),
    rest = (k) => {
      const p = ort(k);
      return Math.hypot(p[0] - zb[0], p[1] - zb[1]);
    };
  kosten[a] = 0;
  while (offen.length) {
    let m = 0;
    for (let i = 1; i < offen.length; i++) if (kosten[offen[i]] + rest(offen[i]) < kosten[offen[m]] + rest(offen[m])) m = i;
    const k = offen.splice(m, 1)[0];
    if (k === b) break;
    if (fertig[k]) continue;
    fertig[k] = 1;
    const i = k % nx,
      j = Math.floor(k / nx);
    for (let dj = -1; dj <= 1; dj++)
      for (let di = -1; di <= 1; di++) {
        const i2 = i + di,
          j2 = j + dj,
          k2 = j2 * nx + i2;
        if ((!di && !dj) || i2 < 0 || j2 < 0 || i2 >= nx || j2 >= nz || fertig[k2] || !ok(...ort(k2))) continue;
        const c = kosten[k] + r * Math.hypot(di, dj);
        if (c < kosten[k2]) {
          kosten[k2] = c;
          von[k2] = k;
          offen.push(k2);
        }
      }
  }
  if (a !== b && von[b] < 0) return null;
  const roh = [[bx, bz]];
  for (let k = b; k >= 0; k = von[k]) roh.push(ort(k));
  roh.reverse();
  /* unnötige Zwischenpunkte weglassen, damit sie nicht im Zickzack geht */
  const weg = [roh[0]];
  for (let i = 0; i < roh.length - 1;) {
    let j = roh.length - 1;
    while (j > i + 1 && !wegFrei(...roh[i], ...roh[j], ok)) j--;
    weg.push(roh[j]);
    i = j;
  }
  return weg;
}
/* nächster Punkt, auf den Mia zugehen soll. Alle halbe Sekunde neu, weil sich die Kundschaft bewegt */
function miaWegpunkt(dt, tx, tz, px, pz) {
  WEG.alter -= dt;
  if (!WEG.plan || WEG.alter <= 0 || Math.hypot(tx - WEG.ziel[0], tz - WEG.ziel[1]) > 0.05) {
    WEG.alter = 0.5;
    WEG.ziel = [tx, tz];
    const abstand = Math.min(0.55, Math.hypot(px - tx, pz - tz) - 0.05),
      ok = (x, z) => inFree(x, z) && Math.hypot(x - px, z - pz) > abstand;
    WEG.plan = (inFree(mia.x, mia.z) && wegFrei(mia.x, mia.z, tx, tz, ok) && [[tx, tz]]) ||
      wegSuchen(mia.x, mia.z, tx, tz, ok) ||
      wegSuchen(mia.x, mia.z, tx, tz, inFree) || [[tx, tz]];
    /* den ersten Punkt überspringen, wenn der zweite schon direkt erreichbar ist */
    while (WEG.plan.length > 1 && wegFrei(mia.x, mia.z, ...WEG.plan[1], ok)) WEG.plan.shift();
  }
  while (WEG.plan.length > 1 && Math.hypot(WEG.plan[0][0] - mia.x, WEG.plan[0][1] - mia.z) < 0.06) WEG.plan.shift();
  return WEG.plan[0];
}
