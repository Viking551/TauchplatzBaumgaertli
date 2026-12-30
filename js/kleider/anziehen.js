/* Oberteil und Hose anziehen */
function zieheKleiderAn(teile) {
  let { saumU, saumY, kord, an, s, m, f, skin, top, bt, bk, TS } = teile;

  /* Kleider */
  const ts = stoff(s, top.k, top);
  skin(schneide(s, top.k).g, tuch(ts, top.k));
  if (bt) {
    let q = schneide(s, bk).g;
    if (!TS.ab && !TS.body) {
      const SA = m.saum + (TS.kurz || 0) * m.f + 0.035,
        p = q.attributes.position,
        I = q.index,
        k = [];
      for (let i = 0; i < I.count; i += 3)
        if (p.getY(I.getX(i)) < SA || p.getY(I.getX(i + 1)) < SA || p.getY(I.getX(i + 2)) < SA)
          k.push(I.getX(i), I.getX(i + 1), I.getX(i + 2));
      q = q.clone();
      q.setIndex(k);
    }
    {
      const ma = tuch(stoff(s, bk, bt), bk);
      if (!TS.ab && !TS.body) {
        saumU = { value: 9 };
        saumY = m.saum + (TS.kurz || 0) * m.f + 0.014 * m.f;
        const U = saumU;
        ma.onBeforeCompile = (z) => {
          z.uniforms.sY = U;
          z.vertexShader = z.vertexShader
            .replace('#include <common>', '#include <common>\nvarying float vSy;')
            .replace('#include <skinning_vertex>', '#include <skinning_vertex>\nvSy=transformed.y;');
          z.fragmentShader = z.fragmentShader
            .replace('#include <common>', '#include <common>\nvarying float vSy;uniform float sY;')
            .replace('#include <map_fragment>', 'if(vSy>sY)discard;\n#include <map_fragment>');
        };
      } else saumU = null;
      skin(q, ma);
      if (bt.w) skin(seitendruck(s, q), narcM());
    }
  }
  if (top.k === 'hoodie') {
    const h = mesh(
      kapuze(s),
      std(top.c, {
        roughness: 0.92,
        normalMap: FALTEN,
        normalScale: new THREE.Vector2(0.3, 0.3),
        side: THREE.DoubleSide,
        envMapIntensity: 0.55,
      }),
    );
    an('spine01', h, 0, 0, 0);
    /* Kinder-Hoodies haben im Shop weder Ösen noch Kordeln */ if (s !== 'k') {
      const K = kordeln(
        m,
        auflage([
          [kapuze(s), 1],
          [schneide(s, 'hoodie').g, 1],
        ]),
        top.c,
        f.extra === 'tanks' && !!top.bio,
        !!top.bio,
      );
      an('spine01', K.g, 0, K.y0, 0);
      kord = K.g;
    }
    if (s !== 'k')
      for (const q of [-1, 1]) {
        const o = mesh(new THREE.TorusGeometry(0.0052, 0.0018, 8, 16), std('#b9bdc0', { metalness: 0.95, roughness: 0.25 }));
        o.rotation.x = -0.5;
        an('spine01', o, q * 0.034 * m.f, m.hals - 0.032 * m.f, OEZ(s, q * 0.034 * m.f, m.hals - 0.032 * m.f) + 0.004);
      }
  }
  if (top.k === 'tee' || top.k === 'pulli')
    an(
      'spine01',
      mesh(
        rundhals(s, top.k),
        std(top.c, {
          roughness: 0.95,
          normalMap: RIPP,
          normalScale: new THREE.Vector2(0.12, 0.12),
          side: THREE.DoubleSide,
          envMapIntensity: 0.9,
        }),
      ),
      0,
      0,
      0,
    );
  if (top.arm) {
    /* Schriftzug auf dem linken Ärmel */ const G = schneide(s, top.k).g,
      gp = G.attributes.position,
      gn = G.attributes.normal,
      [a, b] = m.A[0],
      d = V3().subVectors(b, a).normalize(),
      o = V3(d.y * -1, d.x, 0).normalize(),
      c = a
        .clone()
        .lerp(b, 0.46)
        .addScaledVector(o, 0.07 * m.f),
      pg = new THREE.PlaneGeometry(1, 1, 10, 2),
      pp = pg.attributes.position;
    for (let i = 0; i < pp.count; i++) {
      const q = c
        .clone()
        .addScaledVector(V3(0, 0, -1), pp.getX(i) * 0.085 * m.f)
        .addScaledVector(d, -pp.getY(i) * 0.017 * m.f);
      let bd = 9,
        bi = 0;
      for (let k = 0; k < gp.count; k++) {
        const e = (gp.getX(k) - q.x) ** 2 + (gp.getY(k) - q.y) ** 2 + (gp.getZ(k) - q.z) ** 2;
        if (e < bd) {
          bd = e;
          bi = k;
        }
      }
      const nn = V3(gn.getX(bi), gn.getY(bi), gn.getZ(bi)),
        h = (q.x - gp.getX(bi)) * nn.x + (q.y - gp.getY(bi)) * nn.y + (q.z - gp.getZ(bi)) * nn.z;
      q.addScaledVector(nn, 0.004 - h);
      pp.setXYZ(i, q.x, q.y, q.z);
    }
    pg.computeVertexNormals();
    an(
      'upperarm.L',
      new THREE.Mesh(
        pg,
        std('#fff', {
          map: canvasTex(512, 102, (g, w, h) => {
            g.fillStyle = '#fff';
            g.font = '700 84px Arial';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText(top.arm, w / 2, h * 0.54, w * 0.96);
          }),
          transparent: true,
          side: THREE.DoubleSide,
          roughness: 0.8,
        }),
      ),
      0,
      0,
      0,
    );
  }
  if (top.k === 'polo') {
    const c = mesh(new THREE.TorusGeometry(0.066 * m.f, 0.0095 * m.f, 8, 30), std(top.c, { roughness: 0.95, normalMap: RIPP }));
    c.rotation.x = Math.PI / 2 + 0.42;
    c.scale.set(1, 1.12, 2.3);
    an('spine01', c, 0, m.hals + 0.026 * m.f, m.hz + 0.004);
  }
  return { saumU, saumY, kord };
}
