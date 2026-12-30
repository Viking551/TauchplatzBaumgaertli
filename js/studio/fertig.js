/* Studio: zusammensetzen */
{
  const { bag, pap, D, KX, KZ } = STUDIO;
  /* fertige Netze */
  const netz = (b, mat, extra) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
    if (b.c) g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
    if (b.u) g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = m.receiveShadow = true;
    stu.add(m);
    return m;
  };
  netz(bag, std('#fff', { vertexColors: true, side: THREE.DoubleSide, roughness: 0.55, envMapIntensity: 0.8 }));
  netz(pap, std('#fff', { map: BLATT, side: THREE.DoubleSide, roughness: 0.95, envMapIntensity: 0.7 }));
  /* Tisch als Kreise sperren, weil er schräg steht */
  LINA.sperr = [
    [-0.75, 0],
    [-0.4, 0],
    [0, 0],
    [0.4, 0],
    [0.75, 0],
    [1.2, -0.05],
    [0, 0.6],
  ].map(([x, z]) => {
    const p = D.localToWorld(V3(x, 0, z));
    return [p.x, p.z, z > 0.5 ? 0.42 : 0.5];
  });
  sBlock.push([SX - 0.75, SX, -3.4, -1.4], [KX - 0.1, KX + 0.1, KZ - 0.1, KZ + 0.1]);
}
