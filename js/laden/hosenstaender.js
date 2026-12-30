/* Laden: Hosenständer */
{
  const { teil, one, rod, sign, put, of } = LADEN;
  LADEN.Z = teil([-4, -3.4, -2.15, 3.65], 2.2);
  /* Hosen: freier Ständer */
  of('hose').forEach((p, i) => put([p], -3.7, [1.42], -1.6 + i * 0.78, 1, 0, 1.1, 'hose', [0], true));
  rod(5.7, 'z', -3.7, 1.66, 0.75, 0.02);
  for (const z of [-2.05, 3.55]) {
    one(mesh(cylG(0.018, 0.018, 1.68, 12), '#1b1d1f'), -3.7, 0.84, z);
    one(mesh(box(0.7, 0.03, 0.06), '#1b1d1f'), -3.7, 0.04, z);
  }
  for (const s of [-1, 1]) sign('Hosen', -3.7 + s * 0.012, 2.02, 0.75, (s * Math.PI) / 2, 1.6);
  one(mesh(box(0.02, 0.34, 1.62), '#0b2226'), -3.7, 2.02, 0.75);
  wBlock.push([-4, -3.4, -2.15, 3.65]);
}
