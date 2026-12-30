/* Füllstation: Boden und Wände */
{
  const { X0, X1, Z0_, ZR } = FST;
  /* Boden, Wände, Stufe an den Hang */
  const holz = std('#ffffff', { map: HOLZ([126, 96, 66], [178, 146, 108], 6), roughness: 0.8 }),
    bet = std('#9b9c99', { map: PUTZ, roughness: 0.92, emissive: '#6d7070', emissiveIntensity: 0.1 });
  W(mesh(wuv(box(X1 - X0 + 0.02, 0.24, 3.5), 0.4), holz), (X0 + X1) / 2 - 0.01, Y0 + 0.05, Z0_ + 1.75);
  W(mesh(wuv(box(X1 - X0 + 0.2, 3.0, 0.14), 0.5), bet), (X0 + X1) / 2 - 0.05, Y0 + 1.45, ZR + 0.07);
  W(mesh(wuv(box(0.14, 2.5, 3.1), 0.5), bet), X0 + 0.02, Y0 + 1.2, Z0_ + 1.95);
}
