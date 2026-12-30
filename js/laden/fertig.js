/* Laden: zusammensetzen */
{
  for (const { bag, g: G } of TEILE) {
    const g = new THREE.BufferGeometry();
    for (const [n, k] of [
      ['position', 'p'],
      ['normal', 'n'],
      ['color', 'c'],
    ])
      g.setAttribute(n, new THREE.Float32BufferAttribute(bag[k], 3));
    g.setIndex(bag.i);
    const M = new THREE.Mesh(
      g,
      std('#fff', { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, envMapIntensity: 0.8 }),
    );
    M.receiveShadow = true;
    M.castShadow = true;
    G.add(M);
  }
}
