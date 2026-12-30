/* Laden: Umkleide, Podest, Pflanzen */
{
  const { one, A, rod } = LADEN;
  /* Umkleide und Podest */
  for (let i = 0; i < 8; i++)
    one(mesh(cylG(0.12, 0.13, 2.3, 8), i % 2 ? '#6d2f2a' : '#7c3a33'), -0.84 + i * 0.24, 1.16, Z0 + 0.35);
  rod(2.1, 'x', 0, 2.36, Z0 + 0.35, 0.02);
  const po = mesh(cylG(1.05, 1.08, 0.2, 48), std('#b9b1a3', { map: STEIN, roughness: 0.5 }), 0, 0.1, PODEST.z);
  po.receiveShadow = true;
  inn.add(po);
  for (const [x, z] of [
    [-1.9, 6.9],
    [1.9, 6.9],
    [-7.1, 7.2],
    [7.1, 7.2],
  ]) {
    one(mesh(cylG(0.26, 0.2, 0.45, 20), '#3a3d40'), x, 0.22, z);
    {
      const m = A(
        new THREE.Mesh(krone(34, 0.8, z | 0), std('#b9cf9a', { map: LB, alphaTest: 0.42, side: THREE.DoubleSide })),
        x,
        0.95,
        z,
      );
      m.scale.setScalar(0.52);
      m.castShadow = true;
    }
    wBlock.push([x - 0.3, x + 0.3, z - 0.3, z + 0.3]);
  }
}
