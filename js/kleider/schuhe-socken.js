/* Schuhe, Socken und Flip-Flops anziehen */
function zieheSchuheAn(teile) {
  const { s, m, skin, ft, schuh } = teile;

  /* Schuhe, Socken, Flip-Flops */
  if (schuh) skin(geoOf(teil('schuh4', s)), std('#ffffff', { map: haut('schuh4'), roughness: 0.6 }));
  if (ft?.k === 'socken') {
    const b = teil('koerper', s),
      y1 = m.fuss + 0.13 * m.f,
      k = [],
      nn = b.nor,
      p = new Float32Array(b.pos);
    for (let i = 0; i < b.n; i++) for (let q = 0; q < 3; q++) p[i * 3 + q] += nn[i * 3 + q] * 0.0045;
    for (let i = 0; i < b.idx.length; i += 3) {
      let a = 1;
      for (let q = 0; q < 3; q++) if (b.pos[b.idx[i + q] * 3 + 1] > y1) a = 0;
      if (a) k.push(b.idx[i], b.idx[i + 1], b.idx[i + 2]);
    }
    const U = new Float32Array(b.n * 2);
    for (let i = 0; i < b.n; i++) {
      const X = b.pos[i * 3] - m.J('foot.' + (b.pos[i * 3] > 0 ? 'L' : 'R')).x;
      U[i * 2] = 0.5 + X / (0.11 * m.f);
      U[i * 2 + 1] = clamp(b.pos[i * 3 + 1] / y1);
    }
    const sg = geoOf({ pos: p, idx: b.idx, g: b.g, uv: U, j: b.j, w: b.w, n: b.n }, new Uint16Array(k)),
      t = canvasTex(256, 512, (c, w, h) => {
        const z = (i) => {
          c.fillStyle = '#f4f4f1';
          c.fillRect(0, 0, w, h);
          if (i) c.drawImage(i, 0, 0, w, h * 0.56);
          c.fillStyle = '#17171a';
          c.fillRect(0, h * 0.56, w, h);
          c.globalAlpha = 0.5;
          c.globalCompositeOperation = 'overlay';
          c.fillStyle = c.createPattern(web(), 'repeat');
          c.fillRect(0, 0, w, h);
          c.globalAlpha = 1;
          c.globalCompositeOperation = 'source-over';
          t2 && (t2.needsUpdate = true);
        };
        let t2 = null;
        z(null);
        if (ft.t)
          setTimeout(() =>
            holBild('d-' + ft.t).then((i) => {
              t2 = t;
              z(i);
            }),
          );
      });
    skin(sg, std('#fff', { map: t, roughness: 1 })).userData.eigen = 1;
  }
  if (ft?.k === 'flip') {
    const F = flipflop(s),
      A = std('#fff', { map: flipBild(ft.t), roughness: 0.75, side: THREE.DoubleSide }),
      S_ = std('#17171a', { roughness: 0.8, side: THREE.DoubleSide }),
      R_ = std('#141416', { roughness: 0.6, side: THREE.DoubleSide });
    for (const k of [0, 1]) {
      skin(F.top[k], A);
      skin(F.so[k], S_);
      skin(F.ri[k], R_);
    }
  }
}
