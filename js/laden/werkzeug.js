/* Laden: Möbel bauen, Schilder, Stangen */
const LADEN = {};
{
  const teil = (b, h = 2) => {
      const q = { bag: { p: [], n: [], c: [], i: [] }, g: new THREE.Group(), b, h };
      inn.add(q.g);
      TEILE.push(q);
      return q;
    },
    haupt = teil(null);
  LADEN.Z = haupt; // jedes freistehende Möbel ist ein eigenes Teil b = Grundriss und h = Höhe für die Kamera
  const _v = V3(0, 0, 0),
    _n = new THREE.Matrix3();
  /* Alles Einfarbige zu einem einzigen Netz verschmelzen, damit es auf dem Handy flüssig läuft */
  const bake = (g, x = 0, y = 0, z = 0) => {
    g.position.set(x, y, z);
    g.updateMatrixWorld(true);
    g.traverse((m) => {
      if (!m.isMesh || m.material.side === THREE.BackSide) return;
      const a = m.material;
      if (a.map || a.isMeshBasicMaterial) {
        const k = new THREE.Mesh(m.geometry, a);
        k.castShadow = !a.isMeshBasicMaterial;
        k.matrixAutoUpdate = false;
        k.matrix.copy(m.matrixWorld);
        LADEN.Z.g.add(k);
        return;
      }
      const bag = LADEN.Z.bag,
        q = m.geometry,
        P = q.attributes.position,
        N = q.attributes.normal,
        o = bag.p.length / 3;
      _n.getNormalMatrix(m.matrixWorld);
      for (let i = 0; i < P.count; i++) {
        _v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld);
        bag.p.push(_v.x, _v.y, _v.z);
        _v.fromBufferAttribute(N, i).applyMatrix3(_n).normalize();
        bag.n.push(_v.x, _v.y, _v.z);
        bag.c.push(a.color.r, a.color.g, a.color.b);
      }
      if (q.index) for (let i = 0; i < q.index.count; i++) bag.i.push(o + q.index.getX(i));
      else for (let i = 0; i < P.count; i++) bag.i.push(o + i);
    });
  };
  const one = (m, x, y, z) => {
      const g = new THREE.Group();
      g.add(m);
      m.position.set(0, 0, 0);
      bake(g, x, y, z);
    },
    A = (m, x, y, z) => {
      m.position.set(x, y, z);
      LADEN.Z.g.add(m);
      return m;
    };
  const pl = (w, h, mat, x, y, z, ry = 0) => {
    const m = A(new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat), x, y, z);
    m.rotation.y = ry;
    return m;
  };
  const rod = (l, ax, x, y, z, r = 0.016, c = '#1b1d1f') => {
    const m = mesh(cylG(r, r, l, 8), c);
    if (ax === 'x') m.rotation.z = Math.PI / 2;
    if (ax === 'z') m.rotation.x = Math.PI / 2;
    const g = new THREE.Group();
    g.add(m);
    bake(g, x, y, z);
  };
  const text = (s, w, h, bg, fg) =>
    canvasTex(512, Math.round((512 * h) / w), (g, W, H) => {
      if (bg) {
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);
      }
      g.fillStyle = fg;
      g.font = `700 ${H * 0.66}px "Barlow Condensed","Arial Narrow",Arial`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(s, W / 2, H * 0.54);
    });
  const sign = (s, x, y, z, ry, w = 2.3) =>
    pl(w, w * 0.2, new THREE.MeshBasicMaterial({ map: text(s, w, w * 0.2, '#0b2226', '#ffffff') }), x, y, z, ry);
  Object.assign(LADEN, { teil, haupt, bake, one, A, pl, rod, sign });
}
