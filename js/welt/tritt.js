/* Wo die Füsse stehen: Gelände plus Holzdeck, Asphalt und die Steinstufen am Einstieg */
const tritt = (() => {
  const N = 12,
    ab = (i) => 9.2 - i * 0.95,
    /* Oberkante der Stufen, siehe ufer.js */
    top = Array.from({ length: N }, (_, i) => ground(-2, ab(i)) + 0.23);
  return (x, z) => {
    const g = ground(x, z);
    if (x > 0.2 && x < 14.5 && z > 20.4) return g + 0.205;
    if (z > 10.1 && z < 20.1 && x > -43 && x < (z < 14.7 ? 28 : 68) && g > Y0 - 0.08) return Math.max(g, Y0 + 0.006);
    const s = 1 - ss(1.12, 1.24, Math.abs(x + 2)),
      t = (9.2 - z) / 0.95;
    if (s <= 0 || t < -0.72 || t > N - 0.16) return g;
    /* erst hinuntersteigen, wenn auch die Ferse über der Kante ist */
    const i = Math.floor(t);
    /* von oben auf die erste Stufe: gleich hinauf */
    if (i < 0) return g + (top[0] - g) * ss(-0.72, -0.6, t) * s;
    const a = top[i],
      b = i + 1 >= N ? g : top[i + 1],
      h = a + (b - a) * ss(0.68, 0.84, t - i);
    return Math.max(g, g + (h - g) * s);
  };
})();
