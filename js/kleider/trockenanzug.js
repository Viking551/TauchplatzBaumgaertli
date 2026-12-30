/* Trockenanzug: Kragen, Ventile, Taschen, Stiefel, Haube */
function zieheTrockenanzugAn(teile) {
  const { gear, an, s, m, doll, skin, az } = teile;

  /* Trockenanzug: Kragen, Ventile, Taschen, Stiefel, beim Tauchen auch Haube und Handschuhe */
  if (az) {
    const gu = std('#0d0e10', { roughness: 0.6 }),
      ma = std('#121315', { roughness: 0.95, normalMap: RIPP }),
      mt = std('#5b6165', { metalness: 0.85, roughness: 0.35 }),
      b = teil('koerper', s),
      fk = m.f,
      nn = b.nor;
    const huelle = (ok, off, mat) => {
      const p = new Float32Array(b.pos),
        k = [],
        J = new Uint8Array(b.n);
      for (let i = 0; i < b.n; i++) {
        const e = typeof off === 'function' ? off(i) : off;
        for (let q = 0; q < 3; q++) p[i * 3 + q] += nn[i * 3 + q] * e;
        J[i] = ok(b.pos[i * 3], b.pos[i * 3 + 1], b.pos[i * 3 + 2], i) ? 1 : 0;
      }
      for (let i = 0; i < b.idx.length; i += 3)
        if (J[b.idx[i]] && J[b.idx[i + 1]] && J[b.idx[i + 2]]) k.push(b.idx[i], b.idx[i + 1], b.idx[i + 2]);
      const q = skin(geoOf({ ...b, pos: p, nor: null }, new Uint16Array(k)), mat);
      q.userData.eigen = 1;
      return q;
    };
    const kr = mesh(
      new THREE.LatheGeometry(
        [
          [0.088, -0.045],
          [0.083, -0.012],
          [0.071, 0.022],
          [0.0665, 0.05],
          [0.066, 0.078],
          [0.0635, 0.08],
          [0.063, 0.05],
        ].map((q) => new THREE.Vector2(q[0] * fk, q[1] * fk)),
        44,
      ),
      ma,
    );
    kr.scale.z = 1.1;
    kr.rotation.x = 0.36;
    an('spine01', kr, 0, m.hals + 0.012 * fk, m.hz + 0.009 * fk);
    const S1 = schneide(s, 'tjacke').g,
      S2 = schneide(s, 'those').g,
      naechst = (G, x, y, vorn, az_) => {
        const p = G.attributes.position,
          n = G.attributes.normal;
        let bd = 9,
          bi = 0;
        for (let i = 0; i < p.count; i++) {
          if (vorn && n.getZ(i) < 0.1) continue;
          const e = (p.getX(i) - x) ** 2 + (p.getY(i) - y) ** 2 + (az_ != null ? (p.getZ(i) - az_) ** 2 : 0);
          if (e < bd) {
            bd = e;
            bi = i;
          }
        }
        return [V3(p.getX(bi), p.getY(bi), p.getZ(bi)), V3(n.getX(bi), n.getY(bi), n.getZ(bi)).normalize()];
      };
    const ventil = (kn, [p, n], R) => {
      const v = new THREE.Group();
      v.add(
        mesh(cylG(R, R * 1.08, 0.014, 28), gu),
        mesh(cylG(R * 0.72, R * 0.8, 0.026, 28), gu, 0, 0.008, 0),
        mesh(cylG(R * 0.34, R * 0.34, 0.032, 20), mt, 0, 0.01, 0),
      );
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        v.add(mesh(cylG(R * 0.07, R * 0.07, 0.018, 8), mt, Math.cos(a) * R * 0.88, 0.002, Math.sin(a) * R * 0.88));
      }
      v.quaternion.setFromUnitVectors(V3(0, 1, 0), n);
      p.addScaledVector(n, 0.006);
      an(kn, v, p.x, p.y, p.z);
    };
    ventil('spine01', naechst(S1, (az.v === 'petrol' ? -0.022 : 0.012) * fk, m.brust + 0.036 * fk, true), 0.033 * fk);
    {
      const [A, E] = m.A[0],
        q = A.clone().lerp(E, 0.42);
      ventil('upperarm.L', naechst(S1, q.x + 0.075 * fk, q.y + 0.05 * fk, false, q.z + 0.02), 0.03 * fk);
    }
    /* Beintaschen */
    for (const q of ['L', 'R']) {
      const e = q === 'L' ? 1 : -1,
        h = m.J('upperleg.' + q),
        y = m.hip - 0.2 * fk,
        [p, n] = naechst(S2, h.x + e * 0.2, y, false, h.z + 0.01),
        T_ = new THREE.Group(),
        bx = (w, hh, d) => {
          const sh = new THREE.Shape(),
            rr = 0.018;
          sh.moveTo(-w / 2 + rr, -hh / 2);
          sh.lineTo(w / 2 - rr, -hh / 2);
          sh.quadraticCurveTo(w / 2, -hh / 2, w / 2, -hh / 2 + rr);
          sh.lineTo(w / 2, hh / 2 - rr);
          sh.quadraticCurveTo(w / 2, hh / 2, w / 2 - rr, hh / 2);
          sh.lineTo(-w / 2 + rr, hh / 2);
          sh.quadraticCurveTo(-w / 2, hh / 2, -w / 2, hh / 2 - rr);
          sh.lineTo(-w / 2, -hh / 2 + rr);
          sh.quadraticCurveTo(-w / 2, -hh / 2, -w / 2 + rr, -hh / 2);
          const G = new THREE.ExtrudeGeometry(sh, {
            depth: d,
            bevelEnabled: true,
            bevelSize: 0.006,
            bevelThickness: 0.008,
            bevelSegments: 3,
          });
          return G;
        },
        st = std('#1a1c1e', { roughness: 0.92 });
      T_.add(
        mesh(bx(0.15 * fk, 0.21 * fk, 0.032), st),
        mesh(bx(0.156 * fk, 0.085 * fk, 0.012), std('#141618', { roughness: 0.85 }), 0, 0.068 * fk, 0.036),
      );
      const lg = new THREE.Mesh(
        new THREE.PlaneGeometry(0.055 * fk, 0.055 * fk),
        std('#fff', { map: T('logo'), transparent: true, opacity: 0.85 }),
      );
      lg.position.set(0, -0.035 * fk, 0.043);
      T_.add(lg);
      /* was aus der Tasche schaut: links das Band der Ersatzmaske, rechts Schreibtafel und Boje */
      const rein = (o, tg, X, Y, Z, rz = 0) => {
        o.position.set(X * fk, Y * fk, Z);
        o.rotation.z = rz;
        o.visible = false;
        o.userData.tg = tg;
        T_.add(o);
        gear.push(o);
      };
      if (e > 0) {
        const o = new THREE.Group(),
          b = mesh(new THREE.TorusGeometry(0.03, 0.006, 8, 24, Math.PI), std('#1b1d20', { roughness: 0.7 }));
        b.scale.set(1.3, 0.8, 1);
        o.add(b, mesh(box(0.02, 0.012, 0.014), '#c3c8cb', -0.028, 0.012, 0));
        rein(o, 'emaske', 0, 0.108, 0.018);
      } else {
        rein(baueTafel(), 'tafel', -0.022, 0.075, 0.012, 0.08);
        rein(baueBoje(), 'boje', 0.045, 0.068, 0.022, -0.06);
      }
      T_.rotation.y = (e * Math.PI) / 2;
      T_.rotation.z = 0;
      an('upperleg.' + q, T_, p.x - e * 0.006, p.y, p.z);
    }
    /* Füsslinge */
    {
      const d4 = teil('schuh4', s),
        p = new Float32Array(d4.pos);
      d4.nor = d4.nor || normals(d4.pos, d4.idx, d4.g);
      for (let i = 0; i < p.length; i++) p[i] += d4.nor[i] * 0.0065;
      skin(geoOf({ ...d4, pos: p, nor: null }), std('#17181a', { roughness: 0.7 })).userData.eigen = 1;
      huelle((x, y) => y > m.fuss * 0.62 && y < m.fuss + 0.15 * fk, 0.014 * fk, gu);
      for (const q of ['L', 'R']) {
        const j = m.J('foot.' + q),
          r_ = mesh(new THREE.TorusGeometry(0.058 * fk, 0.007 * fk, 8, 28), std('#0a0a0b'));
        r_.rotation.x = Math.PI / 2;
        an('lowerleg.' + q, r_, j.x - (q === 'L' ? 1 : -1) * 0.002, m.fuss + 0.135 * fk, m.J('foot.' + q).z - 0.012 * fk);
      }
    }
    /* Haube und Handschuhe */
    const hj = m.J('head'),
      kf = KOPF[s],
      top_ = m.top,
      kz = hj.z + 0.018 * fk,
      ge = (x, y, z) => z > hj.z + 0.035 * fk && (x / (0.067 * fk)) ** 2 + ((y - (top_ - 0.146 * fk)) / (0.067 * fk)) ** 2 < 1;
    const ha = huelle(
      (x, y, z) =>
        y > m.hals + 0.0 * fk &&
        !ge(x, y, z) &&
        Math.abs(x) < 0.12 &&
        (y > m.hals + 0.05 * fk || Math.hypot(x, z - m.hz) < 0.085 * fk),
      (i) => {
        const y = b.pos[i * 3 + 1];
        return Math.abs(b.pos[i * 3]) > kf.x * 0.93 && y < top_ - kf.h && y > top_ - kf.h * 1.6 ? 0.003 : 0.0075;
      },
      std('#101113', { roughness: 0.85, side: THREE.DoubleSide }),
    );
    ha.visible = false;
    ha.userData.tg = 'kopf';
    gear.push(ha);
    const hs = huelle(
      (x, y, z, i) => {
        const w = armW(b, i);
        return w > 0.5 && armT(m, x, y, z, w) > 1.84;
      },
      0.0045,
      std('#141517', { roughness: 0.75 }),
    );
    if (doll) hs.visible = true;
    else {
      hs.visible = false;
      hs.userData.tg = 'kopf';
      gear.push(hs);
    }
    for (const q of [0, 1]) {
      const [, E, Hd] = m.A[q],
        r_ = mesh(cylG(0.034 * fk, 0.036 * fk, 0.03 * fk, 26), gu),
        d = V3().subVectors(Hd, E).normalize();
      r_.quaternion.setFromUnitVectors(V3(0, -1, 0), d);
      const c = Hd.clone().addScaledVector(d, -0.02 * fk);
      an('lowerarm.' + (q ? 'R' : 'L'), r_, c.x, c.y, c.z);
    }
  }
}
