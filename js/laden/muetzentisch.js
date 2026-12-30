/* Laden: Caps und Mützen */
{
  const { teil, one, sign, put, of, zwei } = LADEN;
  LADEN.Z = teil([3.05, 4.5, -2, 3.6], 1.9);
  /* Caps und Mützen: Stufentisch */
  {
    const k = zwei(of('kopf'));
    k.forEach((p, i) => put(p, 3.75, [1.12, 1.66], -1.35 + i * 0.86, -1, 0, 0.92, 'kopf', [0.28, -0.3]));
    one(mesh(box(0.72, 0.86, 5.4), '#857059'), 3.5, 0.43, 0.8);
    one(mesh(box(0.6, 1.4, 5.4), '#6e5a46'), 4.1, 0.7, 0.8);
    const s = sign('Caps & Mützen', 4.42, 0.75, 0.8, Math.PI / 2, 2.6);
    sign('Caps & Mützen', 3.13, 0.32, 0.8, -Math.PI / 2, 2);
    wBlock.push([3.05, 4.5, -2, 3.6]);
  }
}
