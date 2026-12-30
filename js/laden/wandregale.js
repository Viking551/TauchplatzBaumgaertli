/* Laden: Wände mit Shirts, Hoodies, Tops, Kinder */
{
  const { wall } = LADEN;
  wall('shirt', -RX + 0.42, -5.1, 0.88, 'l', 0.92, 'T-Shirts');
  wall('hoodie', RX - 0.44, -4.4, 1.02, 'r', 0.92, 'Hoodies & Pullover');
  wall('sport', Z0 + 0.42, -6.7, 0.72, 'z', 0.8, 'Tops & Bad');
  wall('kind', Z0 + 0.42, 1.95, 0.8, 'z', 0.78, 'Kinder');
  wBlock.push(
    [-RX, -RX + 0.85, -9, 9],
    [RX - 0.9, RX, -9, 4.7],
    [RX - 0.9, RX, 6.6, 9],
    [-9, -1.35, -9, Z0 + 0.85],
    [1.4, 9, -9, Z0 + 0.85],
  );
}
