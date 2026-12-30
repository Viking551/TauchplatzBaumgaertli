/* Füllstation: offene Schranktür */
{
  const { rein, S, GR, TF } = FST;
  /* offene Türe */
  {
    const T_ = new THREE.Group();
    T_.position.set(-0.63, 1.1, TF);
    T_.rotation.y = -0.25;
    const m = mesh(box(0.02, 2.12, 1.0), GR, 0, 0, 0.5),
      n = mesh(box(0.012, 1.9, 0.05), '#c4c8c9', 0.017, 0, 0.12),
      o = mesh(box(0.012, 1.9, 0.05), '#c4c8c9', 0.017, 0, 0.88);
    T_.add(m, n, o);
    S.add(T_);
    rein(T_, 'lack');
    S.remove(T_);
  }
}
