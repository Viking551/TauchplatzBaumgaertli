/* Laden: wie jedes Stück ausgestellt wird */
{
  const { bake, rod, sign } = LADEN;
  /* Stücke zum Ausstellen */
  const HK = '#a4a9ac',
    buegel = (g, o, u) => {
      const m = mesh(cylG(0.004, 0.004, u - o, 6), HK, 0, (o + u) / 2, 0);
      g.add(m);
    },
    ps = (p) => (p.tab === 'kind' ? 'k' : /Damen|Bra|Badeanzug|Leggings|Bikini/i.test(p.name) ? 'f' : 'm');
  const showTop = (p, sc) => {
    const s = ps(p),
      h = haengend(s, p.s.k),
      b = !!p.s.b && s !== 'k',
      g = new THREE.Group(),
      q = new THREE.Mesh(h.g, tuch(stoff(s, p.s.k, p.s, 320, b), p.s.k)),
      oben = 0.4,
      k = s === 'k' ? 1.25 : 1.12;
    q.scale.setScalar(k);
    q.position.y = oben - (h.m.hals + 0.01) * k;
    if (b) q.rotation.y = Math.PI;
    q.material.side = THREE.DoubleSide;
    g.add(q);
    const y = oben + 0.0,
      bar = mesh(new THREE.CapsuleGeometry(0.011, 0.3 * h.m.f, 3, 8), '#8a5f38', 0, y - 0.05, 0);
    bar.rotation.z = Math.PI / 2;
    g.add(bar);
    buegel(g, y - 0.05, 0.56);
    if (p.s.k === 'tee' || p.s.k === 'pulli') {
      const m = mesh(rundhals(s, p.s.k, true), std(p.s.c, { roughness: 0.95, side: THREE.DoubleSide }));
      m.scale.set(k, k, k * 0.61);
      m.position.y = q.position.y;
      m.rotation.y = b ? Math.PI : 0;
      g.add(m);
    }
    if (p.s.k === 'hoodie') {
      const m = mesh(kapuze(s), std(p.s.c, { roughness: 0.95, side: THREE.DoubleSide }));
      m.scale.set(k, k, k * 0.72);
      m.rotation.y = b ? Math.PI : 0;
      m.position.y = q.position.y;
      if (!b) m.position.z = -0.01;
      g.add(m);
      if (!b && s !== 'k') {
        const K = kordeln(
          h.m,
          auflage([
            [kapuze(s), 0.72 / 1],
            [h.g, 1],
          ]),
          p.s.c,
          false,
          !!p.s.bio,
        ).g;
        K.scale.setScalar(k);
        K.position.set(0, q.position.y + (h.m.hals - 0.032 * h.m.f) * k, 0.002);
        g.add(K);
        for (const e of [-1, 1]) {
          const o = mesh(
            new THREE.TorusGeometry(0.0058, 0.002, 6, 14),
            std('#b9bdc0', { metalness: 0.95, roughness: 0.25 }),
            e * 0.034 * h.m.f * k,
            K.position.y,
            K.children[0].geometry.attributes.position.getZ(8) * k + 0.006,
          );
          g.add(o);
        }
      }
    }
    return g;
  };
  const showLegs = (p) => {
    const s = ps(p),
      K = haengend(s, p.s.k),
      g = new THREE.Group(),
      q = new THREE.Mesh(K.g, tuch(stoff(s, p.s.k, p.s, 320), p.s.k)),
      oben = p.tab === 'hose' ? 0.14 : 0.4;
    q.scale.setScalar(1.05);
    q.position.y = oben - K.m.bund * 1.05;
    q.position.z = 0;
    g.add(q);
    if (p.s.w) {
      const d = new THREE.Mesh(seitendruck(s, K.g, 0.6), narcM());
      d.scale.copy(q.scale);
      d.position.copy(q.position);
      g.add(d);
    }
    const e = p.tab === 'hose' ? 0.218 : 0.56;
    for (const d of [-1, 1]) {
      g.add(mesh(box(0.022, 0.05, 0.03), '#1a1c1e', d * 0.1, oben - 0.005, 0));
    }
    const b = mesh(cylG(0.005, 0.005, 0.24, 6), HK, 0, oben + 0.03, 0);
    b.rotation.z = Math.PI / 2;
    g.add(b);
    buegel(g, oben + 0.03, e);
    return g;
  };
  const KF = { x: 0.083, z: 0.104, h: 0.113, f: 1.05 },
    showHat = (p) => {
      const g = new THREE.Group(),
        q = HUT[p.s.k](p.s, KF);
      q.scale.setScalar(1.5);
      q.position.y = 0.02;
      g.add(q);
      const e = mesh(ball(0.118, 16, 12), '#cfc6b4', 0, 0.0, 0);
      e.scale.set(1, 1.2, 1.25);
      g.add(
        e,
        mesh(cylG(0.03, 0.035, 0.12, 12), '#8a5f38', 0, -0.17, 0),
        mesh(cylG(0.1, 0.1, 0.02, 20), '#8a5f38', 0, -0.235, 0),
      );
      return g;
    };
  const showFoot = (p) => {
    const g = new THREE.Group(),
      s = p.s;
    for (const d of [-1, 1])
      if (s.k === 'socken') {
        const pts = [
            [0.052, 0.36],
            [0.055, 0.3],
            [0.05, 0.2],
            [0.046, 0.12],
            [0.05, 0.08],
          ].map((q) => new THREE.Vector2(q[0], q[1])),
          b = new THREE.Mesh(
            new THREE.LatheGeometry(pts.reverse(), 20),
            std('#fff', { map: s.t ? T(s.t) : null, roughness: 1, side: THREE.DoubleSide }),
          );
        b.position.set(d * 0.08, 0, 0);
        g.add(b);
        const f = mesh(new THREE.CapsuleGeometry(0.047, 0.13, 6, 14), '#1b1b1f', d * 0.08, 0.047, 0.075);
        f.rotation.x = Math.PI / 2;
        f.scale.set(1, 1, 0.92);
        g.add(f);
      } else {
        const l = 0.27,
          w = 0.105,
          q = new THREE.Group(),
          e = new THREE.ExtrudeGeometry(sohle(l, w), { depth: 0.016, bevelEnabled: false }),
          a = new THREE.Mesh(
            new THREE.PlaneGeometry(w * 1.08, l * 1.07),
            std('#fff', { map: T(s.t), transparent: true, alphaTest: 0.4 }),
          );
        a.position.z = 0.0175;
        q.add(mesh(e, std('#17171a', { side: THREE.DoubleSide })), a);
        for (const k of [-1, 1]) {
          const c = new THREE.CatmullRomCurve3([V3(0, 0.08, 0.018), V3(k * 0.03, 0.035, 0.05), V3(k * 0.045, -0.03, 0.018)]);
          q.add(mesh(new THREE.TubeGeometry(c, 8, 0.005, 6), '#17171a'));
        }
        q.scale.x = d;
        q.rotation.x = -0.35;
        q.position.set(d * 0.075, 0.16, 0);
        g.add(q);
        g.add(mesh(box(0.02, 0.1, 0.1), '#8a5f38', d * 0.075, 0.03, -0.05));
      }
    return g;
  };
  const showExtra = (p) => {
    const g = new THREE.Group();
    if (p.id === 'tanks') {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 300;
      const x = c.getContext('2d');
      x.fillStyle = '#1c62c8';
      x.fillRect(0, 0, 256, 300);
      x.fillStyle = '#f2f4f6';
      x.beginPath();
      x.arc(128, 16, 8, 0, 7);
      x.fill();
      x.font = '700 40px Barlow,Arial,sans-serif';
      x.textAlign = 'center';
      x.fillText('H O O D I E', 128, 72);
      x.fillText('T A N K S', 128, 122);
      const t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      const k = mesh(box(0.2, 0.234, 0.008), '#1c62c8', 0, 0.14, 0),
        v = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.234), std('#fff', { map: t, roughness: 0.6 }));
      v.position.set(0, 0.14, 0.0045);
      const T = tankPaar();
      T.scale.setScalar(2.1);
      T.position.set(0, 0.09, 0.024);
      g.add(k, v, T);
    } else {
      g.add(mesh(cap(0.04, 0.2, 6, 24), '#f4f4f2', 0, 0.14, 0), mesh(cylG(0.026, 0.03, 0.05, 18), '#a9b0b3', 0, 0.285, 0));
      g
        .add(
          new THREE.Mesh(
            cylG(0.0408, 0.0408, 0.2, 24, true),
            std('#fff', { map: T('bubble'), transparent: true, roughness: 0.35 }),
          ),
        )
        .children.at(-1).position.y = 0.14;
    }
    return g;
  };
  const show = (p) =>
    p.slot === 'oben'
      ? showTop(p, p.tab === 'kind')
      : p.slot === 'beine'
        ? showLegs(p)
        : p.slot === 'kopf'
          ? showHat(p)
          : p.slot === 'fuss'
            ? showFoot(p)
            : showExtra(p);
  /* nx,nz: Richtung, in die das Stück schaut. both: von zwei Seiten erreichbar */
  const put = (ids, x, ys, z, nx, nz, sc, sec, off = [0, 0], both = false) => {
    const c = { x, z, nx, nz, sec, both, it: [] };
    ids.forEach((p, i) => {
      const g = show(p),
        X = x + nx * off[i],
        Z = z + nz * off[i];
      g.scale.setScalar(sc);
      g.rotation.y = Math.atan2(nx, nz);
      bake(g, X, ys[i], Z);
      const o = { p, x: X, y: ys[i], z: Z, c };
      c.it.push(o);
      ITEMS.push(o);
    });
    COLS.push(c);
  };
  const of = (t) => KATALOG.filter((p) => p.tab === t),
    zwei = (a) => {
      const n = Math.ceil(a.length / 2);
      return Array.from({ length: n }, (_, i) => [a[i], a[i + n]].filter(Boolean));
    };
  /* Wände: zwei Stangen übereinander */
  const wall = (tab, fix, from, gap, side, sc, label) => {
    const c = zwei(of(tab)),
      len = c.length * gap,
      mid = from + ((c.length - 1) * gap) / 2;
    c.forEach((p, i) => {
      const u = from + i * gap;
      side === 'z'
        ? put(p, u, [2.42, 1.12], fix, 0, 1, sc, tab)
        : put(p, fix, [2.42, 1.12], u, side === 'l' ? 1 : -1, 0, sc, tab);
    });
    for (const y of [2.42, 1.12]) {
      const Y = y + 0.56 * sc;
      side === 'z' ? rod(len + 0.1, 'x', mid, Y, fix) : rod(len + 0.1, 'z', fix, Y, mid);
      for (const e of [-1, 1])
        side === 'z'
          ? rod(0.42, 'z', mid + (e * len) / 2, Y, fix - 0.2)
          : rod(0.42, 'x', fix + (side === 'l' ? -0.2 : 0.2), Y, mid + (e * len) / 2);
    }
    side === 'z'
      ? sign(label, mid, 3.45, Z0 + 0.05, 0)
      : sign(label, side === 'l' ? -RX + 0.05 : RX - 0.05, 3.45, mid, side === 'l' ? Math.PI / 2 : -Math.PI / 2);
  };
  Object.assign(LADEN, { put, of, zwei, wall });
}
