/* Felsen am Hang */
{
  const { M, Q, E, inst } = PFLANZEN;
  const rk = inst(brocken(3, 0.34, 3), felsM(), 16, true);
  for (let i = 0; i < 16; i++) {
    const x = 20 + i * 1.7;
    M.compose(V3(x, Y0 + 0.9 + (i % 3) * 0.4, 23.4 + (i % 2) * 0.4), Q.setFromEuler(E.set(i, i * 2, i)), V3(1.6, 1.9, 1.3));
    rk.setMatrixAt(i, M);
  }
}
