/* Studio: Hängelampen und Logo */
{
  const { rein, A, pl } = STUDIO;
  /* Hängelampen */
  for (const x of [-2.1, 1.7]) {
    rein(mesh(cylG(0.005, 0.005, 0.6, 6), '#17191b', x, SH - 0.3, 0.3));
    rein(mesh(cylG(0.06, 0.24, 0.2, 28, true), std('#1f6a70', { side: THREE.DoubleSide }), x, SH - 0.68, 0.3));
    A(
      new THREE.Mesh(ball(0.055, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe6bd').multiplyScalar(2.4) })),
      x,
      SH - 0.74,
      0.3,
    );
  }
  pl(1.0, 1.0, new THREE.MeshBasicMaterial({ map: T('logo'), transparent: true }), 2.55, 2.45, SZ0 + 0.03);
}
