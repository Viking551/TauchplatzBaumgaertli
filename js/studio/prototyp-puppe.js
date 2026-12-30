/* Studio: Puppe mit Prototyp */
{
  const { rein } = STUDIO;
  /* Schneiderpuppe mit Prototyp */
  {
    const p = makeFigure({ sex: 'm', doll: true, fit: { oben: 'roh', beine: 'hoseb' } });
    p.root.position.set(2.5, 0.06, -2.55);
    p.root.rotation.y = -0.45;
    for (let i = 0; i < 40; i++) p.animate(0.05, 1, 0);
    stu.add(p.root);
    rein(mesh(cylG(0.34, 0.36, 0.06, 32), '#2a2d2f', 2.5, 0.03, -2.55));
    const R = new THREE.Matrix4().makeRotationY(-0.45).setPosition(2.5, 0.06, -2.55);
    LINA.puppe = [2.5, -2.55];
    sBlock.push([2.2, 2.8, -2.9, -2.2]);
  }
}
