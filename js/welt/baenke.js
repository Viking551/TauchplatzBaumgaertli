/* Sitzbänke */
{
  // Flaschenständer und Bänke
  for (const x of [-8.6, 3.4]) {
    const z = 9.7;
    W(mesh(box(2, 0.12, 0.6), std('#a57a50', { map: HOLZT, roughness: 0.8 })), x, Y0 + 0.5, z);
    W(mesh(box(2, 0.5, 0.1), std('#a57a50', { map: HOLZT, roughness: 0.8 })), x, Y0 + 0.88, z + 0.32);
    for (const d of [-0.8, 0.8]) W(mesh(box(0.12, 0.46, 0.5), '#3b4447'), x + d, Y0 + 0.24, z);
    block.push([x, z, 1.05]);
  }
}
