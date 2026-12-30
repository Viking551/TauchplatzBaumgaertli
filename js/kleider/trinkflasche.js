/* Trinkflasche in der Hand */
function gibInDieHand(teile) {
  const { an, s, m, f } = teile;

  /* Extras */
  if (f.hand) {
    const w = m.J('wrist.L'),
      b = new THREE.Group();
    const fl = mesh(cap(0.034, 0.16, 6, 20), std('#f6f6f4', { roughness: 0.3 }));
    b.add(fl);
    b.add(
      new THREE.Mesh(cylG(0.0345, 0.0345, 0.16, 24, true), std('#fff', { map: T('bubble'), transparent: true, roughness: 0.3 })),
    );
    b.add(mesh(cylG(0.021, 0.026, 0.04, 18), std('#b9bfc2', { metalness: 0.95, roughness: 0.25 }), 0, 0.115, 0));
    /* liegt quer in der geschlossenen Hand, Verschluss auf der Daumenseite */ const H = HAND[s],
      [hd, hi] = H.vL.map((x) => V3(...x)),
      up = V3().crossVectors(hd, hi).negate().normalize(),
      sk = s === 'k' ? 0.8 : 1,
      p = w
        .clone()
        .addScaledVector(hd, H.l - 0.016 * m.f)
        .addScaledVector(hi, 0.034 * sk + 0.011 * m.f)
        .addScaledVector(up, 0.012);
    an('wrist.L', b, p.x, p.y, p.z);
    b.scale.setScalar(sk);
    b.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3().crossVectors(up, hi).normalize(), up, hi));
    b.userData.fl = 1;
  }
}
