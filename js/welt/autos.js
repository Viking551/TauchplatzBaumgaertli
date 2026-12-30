/* Parkierte Autos */
{
  const reifen = (g, x, y, r = 0.33) => {
    const w = new THREE.Group(),
      t = mesh(new THREE.TorusGeometry(r * 0.74, r * 0.27, 10, 26), std('#141416', { roughness: 0.95 })),
      f = mesh(cylG(r * 0.62, r * 0.62, 0.17, 24), std('#a7abaf', { metalness: 0.85, roughness: 0.32 }));
    t.scale.z = 1.25;
    f.rotation.x = Math.PI / 2;
    w.add(t, f);
    for (let i = 0; i < 5; i++) {
      const s = mesh(box(r * 0.16, r * 0.95, 0.19), std('#26282b', { metalness: 0.6, roughness: 0.4 }));
      s.rotation.z = (i * Math.PI) / 5;
      w.add(s);
    }
    w.rotation.y = Math.PI / 2;
    w.position.set(x, y, 0);
    return w;
  };
  const profil = (pts, b, bev) => {
      const s = new THREE.Shape();
      pts.forEach((p, i) => (i ? s.lineTo(...p) : s.moveTo(...p)));
      const g = new THREE.ExtrudeGeometry(s, {
        depth: b - bev * 2,
        bevelEnabled: true,
        bevelThickness: bev,
        bevelSize: bev,
        bevelSegments: 3,
      });
      g.translate(0, 0, -b / 2 + bev);
      g.rotateY(-Math.PI / 2);
      return mergeW(g);
    },
    mergeW = (g) => {
      /* weiche Kanten nur bei flachen Winkeln */ const p = g.attributes.position,
        n = g.attributes.normal,
        M = new Map(),
        key = (i) => p.getX(i).toFixed(3) + ',' + p.getY(i).toFixed(3) + ',' + p.getZ(i).toFixed(3);
      for (let i = 0; i < p.count; i++) {
        const k = key(i);
        (M.get(k) || M.set(k, []).get(k)).push([n.getX(i), n.getY(i), n.getZ(i)]);
      }
      for (let i = 0; i < p.count; i++) {
        const a = [n.getX(i), n.getY(i), n.getZ(i)],
          s = [0, 0, 0];
        for (const b of M.get(key(i)))
          if (a[0] * b[0] + a[1] * b[1] + a[2] * b[2] > 0.62) for (let q = 0; q < 3; q++) s[q] += b[q];
        const l = Math.hypot(...s) || 1;
        n.setXYZ(i, s[0] / l, s[1] / l, s[2] / l);
      }
      return g;
    };
  /* Profile: x = Länge (vorne negativ), y = Höhe */
  const WAG = {
    1: {
      u: [
        [-2.02, 0.32],
        [-2.08, 0.62],
        [-1.95, 0.78],
        [-1, 0.9],
        [1.35, 0.93],
        [2, 0.86],
        [2.08, 0.6],
        [2.02, 0.32],
      ],
      o: [
        [-1.0, 0.9],
        [-0.28, 1.36],
        [0.85, 1.4],
        [1.5, 0.95],
      ],
      b: 1.72,
      r: [-1.28, 1.3],
    },
    2: {
      u: [
        [-2.15, 0.38],
        [-2.22, 0.74],
        [-2.08, 0.95],
        [-1.15, 1.06],
        [2.1, 1.1],
        [2.2, 0.8],
        [2.15, 0.38],
      ],
      o: [
        [-1.15, 1.06],
        [-0.5, 1.62],
        [1.75, 1.66],
        [2.08, 1.1],
      ],
      b: 1.84,
      r: [-1.38, 1.35],
    },
    3: {
      u: [
        [-2.4, 0.4],
        [-2.46, 0.85],
        [-2.2, 1.12],
        [2.36, 1.16],
        [2.42, 0.8],
        [2.38, 0.4],
      ],
      o: [
        [-2.16, 1.12],
        [-1.55, 1.88],
        [2.2, 1.95],
        [2.35, 1.16],
      ],
      b: 1.92,
      r: [-1.6, 1.45],
    },
  };
  const car = (x, z, c, k = 1, r = 0, logo) => {
    const g = new THREE.Group(),
      w = WAG[k],
      lack = std(c, { metalness: 0.35, roughness: 0.24, envMapIntensity: 1.25 });
    g.add(mesh(profil(w.u, w.b, 0.07), lack));
    const o = w.o.map((p) => p.slice());
    g.add(mesh(profil(o, w.b * 0.86, 0.06), glas));
    const d = o.map((p) => p.slice());
    /* Dach und Säulen */ const top = d.slice(1, -1);
    const D = mesh(
      box(w.b * 0.8, 0.05, Math.abs(top[top.length - 1][0] - top[0][0])),
      lack,
      0,
      top[0][1] + 0.055,
      (-(top[0][0] + top[top.length - 1][0]) / 2) * -1,
    );
    D.rotation.x = -(top[top.length - 1][1] - top[0][1]) / (top[top.length - 1][0] - top[0][0]);
    g.add(D);
    for (const s of [-1, 1]) {
      const m = (o[1][0] + o[2][0]) / 2;
      for (const q of k === 3 ? [-0.9, 0.55] : [m - 0.05]) {
        const y0 = o[0][1],
          y1 = o[1][1];
        g.add(mesh(box(0.03, y1 - y0 + 0.04, 0.09), lack, s * w.b * 0.445, (y0 + y1) / 2, q));
      }
      const sp = mesh(box(0.16, 0.11, 0.09), lack, s * (w.b * 0.5 + 0.06), o[0][1] + 0.08, o[0][0] + 0.42);
      g.add(sp);
      for (const q of w.r) {
        const b = reifen(g, s * (w.b / 2 - 0.1), 0.33);
        b.position.z = q;
        g.add(b);
        const a = mesh(cylG(0.4, 0.4, 0.02, 26), std('#0b0b0c'), s * (w.b / 2 + 0.001), 0.36, q);
        a.rotation.z = Math.PI / 2;
        a.position.x = s * (w.b / 2 - 0.008);
        g.add(a);
      }
      const L = w.u[1][0],
        H = w.u[2][1],
        hl = mesh(
          ball(0.12, 14, 10),
          std('#eef3f5', { roughness: 0.08, metalness: 0.3, emissive: '#565a5c' }),
          s * w.b * 0.36,
          H - 0.12,
          L + 0.1,
        );
      hl.scale.set(1.5, 0.75, 0.7);
      g.add(hl);
      const E_ = w.u[w.u.length - 2][0],
        rl = mesh(
          box(0.2, 0.17, 0.05),
          std('#7d1016', { roughness: 0.2, emissive: '#33060a' }),
          s * w.b * 0.38,
          H - 0.06,
          E_ + 0.0,
        );
      g.add(rl);
    }
    g.add(mesh(box(w.b * 0.55, 0.13, 0.04), std('#0d0e10', { roughness: 0.5 }), 0, 0.52, w.u[1][0] - 0.045));
    for (const q of [w.u[1][0] - 0.05, w.u[w.u.length - 2][0] + 0.055]) g.add(mesh(box(0.46, 0.11, 0.02), '#e8e8e4', 0, 0.42, q));
    g.add(mesh(box(w.b * 0.96, 0.16, w.u[0][0] * -2 * 0.98), std('#111214'), 0, 0.3, 0));
    if (logo)
      for (const s of [-1, 1]) {
        const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), std('#fff', { map: T('logob'), transparent: true }));
        lg.position.set(s * (w.b * 0.43 + 0.075), 1.5, 0.75);
        lg.scale.setScalar(0.75);
        lg.rotation.y = (s * Math.PI) / 2;
        g.add(lg);
      }
    g.rotation.y = r;
    W(g, x, Y0, z);
    autos.push(g);
    block.push([x - 1.15, x + 1.15, z - 2.35, z + 2.35]);
    for (const d of [-1.4, 0, 1.4]) soft.push([x, Y0 + 0.8, z + d, k === 3 ? 1.7 : 1.35]);
  };
  car(8.4, 12.2, '#8e1b24');
  car(-8.9, 12.2, '#9aa0a4', 2, Math.PI);
  car(-17.2, 12.2, '#e9e9e6', 1, Math.PI);
  car(-20, 12.2, '#1f2c33');
  car(-22.7, 12.2, '#4a6484', 2);
  car(16.4, 12.3, '#eeeae0', 3, 0, true);
}
