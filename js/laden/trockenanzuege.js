/* Laden: Trockenanzüge auf Puppen */
{
  /* Trockenanzüge auf Puppen neben dem Podest */
  for (const [id, x] of [
    ['tro1', -1.75],
    ['tro2', 1.75],
  ]) {
    const d = makeFigure({ sex: 'm', doll: true, fit: { anzug: id } });
    d.root.position.set(x, 0.1, -4.75);
    d.root.rotation.y = -x * 0.12;
    for (let i = 0; i < 40; i++) d.animate(0.05, 1, 0);
    inn.add(d.root);
    const so = mesh(cylG(0.42, 0.44, 0.1, 36), std('#2a2d2f', { roughness: 0.6 }), x, 0.05, -4.75);
    inn.add(so);
    const p = byId[id],
      c = { x, z: -4.75, nx: 0, nz: 1, sec: 'tauch', it: [] },
      o = { p, x, y: 1.2, z: -4.75, c };
    c.it.push(o);
    ITEMS.push(o);
    COLS.push(c);
    wBlock.push([x - 0.35, x + 0.35, -5.1, -4.4]);
  }
}
