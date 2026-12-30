/* Laden: Socken und Flip-Flops */
{
  const { teil, one, sign, put, of } = LADEN;
  LADEN.Z = teil([-6.4, -1.35, 5.05, 6], 1.05);
  /* Socken und Flip-Flops */
  of('fuss').forEach((p, i) => put([p], -5.9 + i * 0.68, [0.84], 5.5, 0, -1, 1.05, 'fuss'));
  one(mesh(box(4.9, 0.8, 0.8), '#6e5a46'), -3.86, 0.4, 5.55);
  one(mesh(box(5, 0.05, 0.9), '#c8bfae'), -3.86, 0.81, 5.55);
  sign('Socken & Flip-Flops', -3.86, 0.42, 5.14, Math.PI, 2.4);
  wBlock.push([-6.4, -1.35, 5.05, 6]);
}
