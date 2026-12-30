/* 5bar-Laden von aussen: Fassade, Fenster, Logo */
const FASSADE = {};
{
  const g = new THREE.Group(),
    MET = std('#1a1c1e', { metalness: 0.7, roughness: 0.35 });
  g.add(
    mesh(
      wuv(box(11, 0.24, 10.6), 0.4),
      std('#ffffff', { map: HOLZ([126, 96, 66], [178, 146, 108], 6), roughness: 0.8 }),
      0,
      0.05,
      -0.9,
    ),
    mesh(box(10.9, 0.3, 8.2), std('#3a3d40', { metalness: 0.6, roughness: 0.45 }), 0, 3.95, -0.1),
  );
  /* Fassade mit echten Fensteröffnungen, dahinter ein eingerichteter Raum */
  {
    const FM = std('#ffffff', {
        map: rep(HOLZ([34, 36, 38], [66, 68, 70], 5)),
        normalMap: FELSN,
        normalScale: new THREE.Vector2(0.2, 0.2),
        roughness: 0.75,
      }),
      teil_ = (x0, x1, y0, y1, z0, z1, m) => {
        const b = wuv(box(x1 - x0, y1 - y0, z1 - z0), 0.55),
          c = mesh(b, m || FM, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
        g.add(c);
        return c;
      };
    teil_(-5, 5, 0.15, 0.6, -3.3, -3.1);
    teil_(-5, 5, 2.9, 3.85, -3.3, -3.1);
    for (const e of [-1, 1]) teil_(Math.min(e * 4.75, e * 5), Math.max(e * 4.75, e * 5), 0.6, 2.9, -3.3, -3.1);
    teil_(-1.75, 1.75, 0.6, 2.9, -3.3, -3.1);
    for (const e of [-1, 1]) teil_(Math.min(e * 4.85, e * 5), Math.max(e * 4.85, e * 5), 0.15, 3.85, -3.1, 3.7);
    teil_(-5, 5, 0.15, 3.85, 3.55, 3.7);
    const wa = std('#2f5254', { map: PUTZ, roughness: 0.95, emissive: '#4d8a86', emissiveIntensity: 0.07 }),
      bo = std('#ffffff', { map: HOLZT, roughness: 0.6, emissive: '#ffdcae', emissiveMap: HOLZT, emissiveIntensity: 0.14 });
    teil_(-4.85, 4.85, 0.15, 3.5, -0.5, -0.4, wa);
    teil_(-4.85, 4.85, 0.15, 0.46, -3.1, -0.5, bo);
    teil_(-4.85, 4.85, 3.4, 3.5, -3.1, -0.5, std('#2b2e30'));
    for (const e of [-1, 1]) {
      teil_(Math.min(e * 4.8, e * 4.85), Math.max(e * 4.8, e * 4.85), 0.4, 3.4, -3.1, -0.5, wa);
      teil_(Math.min(e * 1.68, e * 1.73), Math.max(e * 1.68, e * 1.73), 0.4, 3.4, -3.1, -0.5, wa);
    }
    /* Stange mit T-Shirts, Lampen */
    const T_ = KATALOG.filter((p) => p.tab === 'shirt' && p.s.k === 'tee');
    [-3.25, 3.25].forEach((x, w) => {
      const st_ = mesh(cylG(0.014, 0.014, 2.9, 10), '#1b1d1f', x, 2.62, -0.85);
      st_.rotation.z = Math.PI / 2;
      g.add(st_);
      for (let i = 0; i < 6; i++) {
        const p = T_[(w * 6 + i * 2 + 1) % T_.length],
          se = /Damen/.test(p.name) ? 'f' : 'm',
          h = haengend(se, 'tee'),
          b = !!p.s.b,
          q = new THREE.Mesh(h.g, tuch(stoff(se, 'tee', p.s, 320, b), 'tee'));
        q.position.set(x + (i - 2.5) * 0.48, 2.46 - h.m.hals, -0.85);
        if (!b) q.rotation.y = Math.PI;
        g.add(q);
        g.add(mesh(cylG(0.004, 0.004, 0.2, 6), '#a4a9ac', x + (i - 2.5) * 0.48, 2.55, -0.85));
      }
      for (const d of [-0.9, 0, 0.9]) {
        const l = mesh(cylG(0.05, 0.06, 0.16, 16), '#0e0f10', x + d, 3.32, -2.2);
        g.add(l);
        const k = new THREE.Mesh(
          new THREE.CircleGeometry(0.05, 16),
          new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe6bd').multiplyScalar(2.5) }),
        );
        k.rotation.x = Math.PI / 2;
        k.position.set(x + d, 3.238, -2.2);
        g.add(k);
      }
    });
    const li = new THREE.PointLight('#ffe3bd', 1.5, 6.2, 1);
    li.position.set(0, 2.5, -1.7);
    g.add(li);
  }
  for (const x of [-3.25, 3.25]) {
    {
      const gl = new THREE.Mesh(
        new THREE.PlaneGeometry(3, 2.3),
        std('#dcecef', {
          transparent: true,
          opacity: 0.13,
          roughness: 0.03,
          metalness: 0.1,
          envMapIntensity: 2.2,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      gl.position.set(x, 1.75, -3.24);
      gl.rotation.y = Math.PI;
      gl.renderOrder = 1;
      g.add(gl);
      const lo = new THREE.Mesh(
        new THREE.PlaneGeometry(2.05, 2.05),
        new THREE.MeshBasicMaterial({
          map: T('logo'),
          transparent: true,
          opacity: 0.92,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      lo.position.set(x, 1.75, -3.252);
      lo.rotation.y = Math.PI;
      lo.renderOrder = 2;
      g.add(lo);
    }
    for (const [a, b, c, d] of [
      [3.2, 0.12, 0, 1.2],
      [3.2, 0.12, 0, -1.2],
    ])
      g.add(mesh(box(a, b, 0.2), MET, x + c, 1.75 + d, -3.34));
    for (const d of [-1.55, 1.55]) g.add(mesh(box(0.12, 2.5, 0.2), MET, x + d, 1.75, -3.34));
  }
  g.add(
    mesh(box(1.9, 2.75, 0.14), MET, 0, 1.5, -3.3),
    mesh(box(1.6, 2.55, 0.2), std('#0d4a4a', { roughness: 0.35, metalness: 0.2 }), 0, 1.42, -3.32),
    mesh(box(1.2, 1.5, 0.02), glas, 0, 1.75, -3.43),
    mesh(cylG(0.022, 0.022, 0.7, 12), std('#c9ccce', { metalness: 1, roughness: 0.2 }), 0.64, 1.3, -3.5),
  );
  const lg = new THREE.Mesh(new THREE.CircleGeometry(1.3, 40), new THREE.MeshBasicMaterial({ color: '#101416' }));
  lg.position.set(0, 5.15, -3.72);
  lg.rotation.y = Math.PI;
  const l2 = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 2.4),
    new THREE.MeshBasicMaterial({ map: T('logo'), transparent: true }),
  );
  l2.position.set(0, 5.15, -3.74);
  l2.rotation.y = Math.PI;
  const rim = mesh(
    new THREE.TorusGeometry(1.3, 0.05, 10, 48),
    std('#d9dcdd', { metalness: 0.9, roughness: 0.25 }),
    0,
    5.15,
    -3.7,
  );
  const dk = mesh(cyl(1.32, 1.32, 0.2, 36), '#101416', 0, 5.15, -3.58, null);
  dk.rotation.x = Math.PI / 2;
  g.add(lg, l2, rim, dk);
  const nm = canvasTex(512, 128, (q) => {
    q.fillStyle = '#fff';
    q.font = '700 96px Arial';
    q.textAlign = 'center';
    q.fillText('5bar.ch', 256, 96);
  });
  for (const x of [-3.3, 3.3]) {
    const n = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.55), new THREE.MeshBasicMaterial({ map: nm, transparent: true }));
    n.position.set(x, 3.38, -3.4);
    n.rotation.y = Math.PI;
    g.add(n);
  }
  W(g, 9, Y0, 26.6);
  block.push([3.6, 14.4, 23, 30.6]);
}
