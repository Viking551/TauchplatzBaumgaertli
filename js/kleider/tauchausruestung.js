/* Tauchausrüstung: Doppelgerät, Atemregler, Flossen */
function baueTauchgeraet(teile) {
  const { body, gear, fin, rohre, an, s, m, az, top, kf, hz } = teile;

  /* Tauchausrüstung */
  const add = (b, q, x, y, z, tg = 'kopf') => {
      q.visible = false;
      q.userData.tg = tg;
      gear.push(q);
      an(b, q, x, y, z);
    },
    bz = m.J('spine01').z,
    /* Schlauch: folgt Ankern an den Knochen und wird in jedem Bild nachgeführt */
    schlauch = (L, ra, tg = 'ersatz', farbe = '#23262b') => {
      const N = 30,
        K = 8,
        an_ = L.map(([b, x, y, z]) => {
          const o = new THREE.Object3D();
          an(b, o, x, y, z);
          return o;
        }),
        g = new THREE.BufferGeometry(),
        I = [];
      g.setAttribute(
        'position',
        new THREE.BufferAttribute(new Float32Array((N + 1) * K * 3), 3).setUsage(THREE.DynamicDrawUsage),
      );
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array((N + 1) * K * 3), 3).setUsage(THREE.DynamicDrawUsage));
      for (let i = 0; i < N; i++)
        for (let v = 0; v < K; v++) {
          const a = i * K + v,
            b = i * K + ((v + 1) % K);
          I.push(a, b, a + K, b, b + K, a + K);
        }
      g.setIndex(I);
      const q = mesh(g, std(farbe, { roughness: 0.38 }));
      q.frustumCulled = false;
      q.visible = false;
      q.userData.tg = tg;
      body.add(q);
      gear.push(q);
      rohre.push({ g, q, an: an_, N, K, ra, P: L.map(() => V3(0, 0, 0)) });
    };
  /* Schläuche, die vorne am Körper liegen: Hauptregler am D-Ring, Inflator zum Trocki, Faltenschlauch der Blase, Finimeter */
  const schlaeucheVorne = (auf) => {
    const f = m.f,
      gu = std('#121317', { roughness: 0.5 }),
      cr = std('#c3c8cb', { metalness: 0.95, roughness: 0.2 }),
      ty = m.brust + 0.07 * f + 0.12,
      tz = bz - 0.215 * f + 0.078,
      ort = (x, y, o) => {
        const p = auf(x * f, m.brust + y * f, o * f);
        return ['spine01', p.x, p.y, p.z];
      },
      /* D-Ring rechts am Schultergurt, daran hängt der Hauptregler */
      dr = auf(-0.108 * f, m.brust + 0.045 * f, 0.022 * f),
      R = atemregler();
    const ri = mesh(new THREE.TorusGeometry(0.017, 0.0028, 8, 24), cr);
    add('spine01', ri, dr.x, dr.y, dr.z, 'gurt');
    const ri2 = mesh(new THREE.TorusGeometry(0.017, 0.0028, 8, 24), cr);
    add('spine01', ri2, -dr.x, dr.y, dr.z, 'gurt');
    R.scale.setScalar(0.95);
    R.rotation.set(0.12, -0.25, 0.25);
    add('spine01', R, dr.x - 0.004, dr.y - 0.062 * f, dr.z + 0.02 * f, 'haengt');
    schlauch(
      [
        ['spine03', -0.115 * f, ty + 0.01, tz],
        ['spine03', -0.17 * f, ty + 0.03, tz + 0.03 * f],
        ['spine01', -0.165 * f, m.hals + 0.045 * f, m.hz - 0.03 * f],
        ort(-0.17, 0.12, 0.03),
        ort(-0.19, 0.03, 0.035),
        ort(-0.178, -0.045, 0.04),
        ['spine01', dr.x - 0.05 * f, dr.y - 0.073 * f, dr.z + 0.03 * f],
      ],
      0.0085,
      'haengt',
    );
    /* Ersatzlampe oben rechts am Schultergurt */
    {
      const o = auf(-0.1 * f, m.brust + 0.1 * f, 0.03 * f),
        u = auf(-0.108 * f, m.brust + 0.045 * f, 0.03 * f),
        la = baueErsatzlampe();
      la.rotation.x = Math.atan2(o.z - u.z, o.y - u.y);
      la.rotation.z = -0.12;
      add('spine01', la, (o.x + u.x) / 2, (o.y + u.y) / 2 + 0.03 * f, Math.max(o.z, u.z) + 0.006, 'reserve');
    }
    /* Inflatorschlauch: rechte erste Stufe, unter dem Arm durch, quer zum Einlassventil auf der Brust */
    const vx = az.v === 'petrol' ? -0.022 : 0.012,
      v = auf(vx * f, m.brust + 0.036 * f, 0.026 * f),
      ku = new THREE.Group(),
      k1 = mesh(cylG(0.0085, 0.0085, 0.03, 16), cr, -0.012, 0, 0),
      k2 = mesh(cylG(0.011, 0.011, 0.016, 16), gu, -0.026, 0, 0);
    k1.rotation.z = k2.rotation.z = Math.PI / 2;
    ku.add(k1, k2);
    ku.rotation.z = 0.35;
    add('spine01', ku, v.x - 0.024 * f, v.y - 0.008 * f, v.z, 'ersatz');
    schlauch(
      [
        ['spine03', -0.07 * f, ty - 0.012, tz + 0.01],
        ['spine03', -0.2 * f, m.brust + 0.03 * f, bz - 0.12 * f],
        ['spine01', -0.205 * f, m.brust - 0.1 * f, m.hz + 0.0 * f],
        ort(-0.15, -0.115, 0.03),
        ort(-0.09, -0.06, 0.03),
        ['spine01', v.x - 0.075 * f, v.y - 0.035 * f, v.z + 0.004 * f],
        ['spine01', v.x - 0.048 * f, v.y - 0.017 * f, v.z],
      ],
      0.0075,
      'ersatz',
      '#7d878d',
    );
    /* Faltenschlauch der Blase über die linke Schulter, am linken D-Ring festgemacht */
    const bl = auf(0.112 * f, m.brust - 0.045 * f, 0.03 * f),
      kn = new THREE.Group();
    kn.add(
      mesh(cylG(0.019, 0.021, 0.075, 18), gu),
      mesh(cylG(0.009, 0.009, 0.05, 14), cr, 0, 0.018, 0.004),
      mesh(cylG(0.0115, 0.0115, 0.012, 16), gu, 0, -0.045, 0),
    );
    kn.children[1].rotation.x = Math.PI / 2;
    kn.rotation.z = 0.12;
    add('spine01', kn, bl.x, bl.y, bl.z, 'ersatz');
    schlauch(
      [
        ['spine03', 0.045 * f, m.hals + 0.01 * f, bz - 0.13 * f],
        ['spine01', 0.085 * f, m.hals + 0.055 * f, m.hz - 0.05 * f],
        ['spine01', 0.112 * f, m.hals + 0.03 * f, m.hz + 0.02 * f],
        ort(0.118, 0.09, 0.032),
        ort(0.114, 0.02, 0.034),
        ['spine01', bl.x + 0.004 * f, bl.y + 0.034 * f, bl.z],
      ],
      0.0135,
    );
    /* Finimeter an der linken Hüfte */
    const fi = new THREE.Group(),
      gl = new THREE.Mesh(new THREE.CircleGeometry(0.021, 24), std('#eef1ee', { roughness: 0.4 })),
      ze = mesh(box(0.003, 0.016, 0.002), '#c8322b', 0.004, 0.004, 0.0135);
    gl.position.z = 0.0125;
    ze.rotation.z = -0.6;
    const ge = mesh(cylG(0.026, 0.026, 0.022, 26), gu);
    ge.rotation.x = Math.PI / 2;
    fi.add(ge, gl, ze);
    const h = auf(0.13 * f, m.brust - 0.2 * f, 0.03 * f);
    fi.rotation.y = 0.35;
    add('spine03', fi, h.x, h.y, h.z, 'ersatz');
    schlauch(
      [
        ['spine03', 0.07 * f, ty - 0.012, tz + 0.01],
        ['spine03', 0.205 * f, m.brust + 0.02 * f, bz - 0.12 * f],
        ['spine01', 0.205 * f, m.brust - 0.12 * f, m.hz],
        ['spine03', h.x + 0.045 * f, h.y + 0.07 * f, h.z - 0.01 * f],
        ['spine03', h.x + 0.004 * f, h.y + 0.026 * f, h.z],
      ],
      0.0062,
    );
  };
  /* Doppelgerät: Flaschen, Ventile mit Handrädern, Brücke, erste Stufen, Platte und Blase */
  {
    const G = new THREE.Group(),
      q0 = m.f,
      st = std('#cfd4d6', { metalness: 0.5, roughness: 0.32 }),
      cr = std('#c3c8cb', { metalness: 0.95, roughness: 0.18 }),
      gum = std('#101114', { roughness: 0.55 }),
      X = 0.092 * q0,
      H = 0.4 * q0;
    for (const e of [-1, 1]) {
      const fl = mesh(
        new THREE.LatheGeometry(
          [
            [0, -H / 2 - 0.06],
            [0.045, -H / 2 - 0.056],
            [0.07, -H / 2 - 0.035],
            [0.082, -H / 2],
            [0.082, H / 2 - 0.02],
            [0.076, H / 2 + 0.02],
            [0.058, H / 2 + 0.055],
            [0.032, H / 2 + 0.078],
            [0.022, H / 2 + 0.088],
            [0.022, H / 2 + 0.1],
            [0, H / 2 + 0.1],
          ].map((a) => new THREE.Vector2(a[0] * q0, a[1])),
          32,
        ),
        st,
      );
      fl.position.x = e * X;
      G.add(fl);
      const y = H / 2 + 0.115;
      G.add(mesh(cylG(0.017, 0.02, 0.05, 16), cr, e * X, y, 0));
      const hr = mesh(cylG(0.021, 0.021, 0.03, 12), gum, e * (X + 0.055), y + 0.005, 0);
      hr.rotation.z = Math.PI / 2;
      const ac = mesh(cylG(0.008, 0.008, 0.06, 10), cr, e * (X + 0.03), y + 0.005, 0);
      ac.rotation.z = Math.PI / 2;
      G.add(hr, ac);
      /* erste Stufe */ const s1 = mesh(cylG(0.021, 0.021, 0.055, 20), cr, e * X, y + 0.005, 0.045),
        tu = mesh(cylG(0.0225, 0.0225, 0.022, 20), gum, e * X, y + 0.005, 0.078);
      s1.rotation.x = tu.rotation.x = Math.PI / 2;
      s1.userData.stufe = tu.userData.stufe = e;
      G.add(s1, tu);
      for (const a of [-0.5, 0.5]) {
        const n = mesh(
          cylG(0.006, 0.006, 0.02, 8),
          cr,
          e * X + Math.sin(a + e * 1.3) * 0.026,
          y + 0.005 + Math.cos(a + e * 1.3) * 0.012,
          0.078,
        );
        n.rotation.z = -(a + e * 1.3);
        n.userData.stufe = e;
        G.add(n);
      }
    }
    const br = mesh(cylG(0.0085, 0.0085, X * 2, 12), cr, 0, H / 2 + 0.112, 0);
    br.rotation.z = Math.PI / 2;
    const hr = mesh(cylG(0.017, 0.017, 0.022, 12), gum, 0, H / 2 + 0.112, -0.03);
    hr.rotation.x = Math.PI / 2;
    G.add(br, hr);
    for (const y of [0.1, -0.12]) {
      for (const e of [-1, 1]) {
        const b = mesh(new THREE.TorusGeometry(0.0835 * q0, 0.0045, 6, 36), std('#8b9296', { metalness: 0.9, roughness: 0.3 }));
        b.rotation.x = Math.PI / 2;
        b.scale.z = 4.2;
        b.position.set(e * X, y, 0);
        G.add(b);
      }
    }
    const pl = mesh(box(0.26 * q0, 0.4 * q0, 0.012), std('#33383b', { metalness: 0.7, roughness: 0.4 }), 0, -0.02, 0.112 * q0);
    G.add(pl);
    /* Tarierblase, prall aufgeblasen: ein Ring um die Platte, der sich seitlich um die Flaschen legt */
    {
      const N = 132,
        M = 20,
        P = [],
        I = [],
        naht = [],
        ring = (w) => {
          const c = Math.cos(w),
            q = Math.sin(w),
            /* oben etwas schlanker, unten am dicksten */
            r = 0.05 - 0.005 * q,
            x = 0.182 * Math.sign(c) * Math.pow(Math.abs(c), 0.8),
            y = 0.216 * Math.sign(q) * Math.pow(Math.abs(q), 0.8) + 0.028,
            /* liegt satt auf den beiden Flaschen auf */
            z = Math.sqrt(Math.max(0.0022, (0.082 + r * 0.8) ** 2 - (Math.abs(x) - 0.092) ** 2));
          return [x, y, z, r];
        };
      for (let i = 0; i <= N; i++) {
        const w = (i / N) * Math.PI * 2,
          [x, y, z, r] = ring(w),
          [x1, y1] = ring(w + 0.02),
          [x0, y0] = ring(w - 0.02),
          l = Math.hypot(x1 - x0, y1 - y0),
          nx = (y1 - y0) / l,
          ny = -(x1 - x0) / l;
        for (let j = 0; j <= M; j++) {
          const v = (j / M) * Math.PI * 2,
            /* Falten im Stoff laufen zur Naht am Rand hin */
            falte =
              1 +
              0.05 * Math.sin(w * 22 + Math.sin(w * 5) * 1.5) * Math.abs(Math.cos(v)) ** 1.5 -
              0.05 * Math.max(0, Math.cos(v)) ** 24,
            a = Math.cos(v) * r * falte,
            t = Math.sin(v) * r * 1.02;
          P.push((x + nx * a) * q0, (y + ny * a) * q0, (z + t) * q0);
          if (i < N && j < M) {
            const k = i * (M + 1) + j;
            I.push(k, k + M + 1, k + 1, k + 1, k + M + 1, k + M + 2);
          }
        }
        if (i < N) naht.push(V3((x + nx * r * 1.01) * q0, (y + ny * r * 1.01) * q0, z * q0));
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      g.setIndex(I);
      g.computeVertexNormals();
      G.add(
        mesh(g, std('#1d1f23', { roughness: 0.62, side: THREE.DoubleSide })),
        mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(naht, true), 90, 0.0042 * q0, 6, true),
          std('#34383d', { roughness: 0.7 }),
        ),
      );
    }
    add('spine03', G, 0, m.brust - 0.13 * m.f, bz - 0.215 * m.f, 'tank');
    G.userData.tank = 1;
    /* Gurte vorne über die Schultern */
    const S0 = schneide(s, top.k === 'badeanzug' || top.k === 'bra' || top.k === 'tank' ? 'tee' : top.k, true).g,
      gp = S0.attributes.position,
      gn = S0.attributes.normal,
      auf = (x, y, o) => {
        let bd = 9,
          bi = 0;
        for (let i = 0; i < gp.count; i++) {
          if (gn.getZ(i) < 0.05) continue;
          const e = (gp.getX(i) - x) ** 2 + (gp.getY(i) - y) ** 2;
          if (e < bd) {
            bd = e;
            bi = i;
          }
        }
        return V3(x, y, gp.getZ(bi) + o);
      };
    if (az) schlaeucheVorne(auf);
    for (const e of [-1, 1]) {
      const L = [
          V3(e * 0.085 * q0, m.hals - 0.035 * q0, m.hz - 0.075 * q0),
          V3(e * 0.092 * q0, m.hals + 0.012 * q0, m.hz - 0.012 * q0),
          auf(e * 0.1 * q0, m.brust + 0.075 * q0, 0.012),
          auf(e * 0.112 * q0, m.brust - 0.02 * q0, 0.011),
          auf(e * 0.135 * q0, m.brust - 0.14 * q0, 0.011),
        ],
        cu = new THREE.CatmullRomCurve3(L),
        n = 26,
        P = [],
        I = [];
      for (let i = 0; i <= n; i++) {
        const c = cu.getPoint(i / n),
          b = 0.019 * q0;
        P.push(
          c.x - b,
          c.y,
          c.z - 0.002,
          c.x - b * 0.9,
          c.y,
          c.z + 0.003,
          c.x + b * 0.9,
          c.y,
          c.z + 0.003,
          c.x + b,
          c.y,
          c.z - 0.002,
        );
      }
      for (let i = 0; i < n; i++)
        for (let v = 0; v < 3; v++) {
          const a = i * 4 + v;
          I.push(a, a + 4, a + 1, a + 1, a + 4, a + 5);
        }
      const ge = new THREE.BufferGeometry();
      ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      ge.setIndex(I);
      ge.computeVertexNormals();
      add('spine01', mesh(ge, std('#1b1d20', { roughness: 0.9, side: THREE.DoubleSide })), 0, 0, 0, 'gurt');
    }
  }
  {
    const G = baueMaske(m.f, kf);
    add('head', G, 0, m.top - 0.118 * m.f, hz + kf.z * 1.04, 'maske');
    const re = atemregler(),
      my = m.top - 0.187 * m.f,
      mz = hz + kf.z * 1.07;
    re.scale.setScalar(0.95);
    /* Ersatzregler am Halsband, beide Schläuche laufen von den ersten Stufen über die Schultern */
    const ty = m.brust - 0.13 * m.f + 0.2 * m.f + 0.12,
      tz = bz - 0.215 * m.f + 0.078,
      fz = m.hz + (az ? 0.155 : 0.145) * m.f,
      e2 = atemregler();
    e2.scale.setScalar(0.85);
    e2.rotation.x = 0.45;
    const ey = az ? 0.05 : 0;
    add('spine01', e2, 0.012 * m.f, m.brust + (0.085 + ey) * m.f, fz - ey * 0.35, 'ersatz');
    schlauch(
      [
        ['spine03', -0.115 * m.f, ty + 0.01, tz],
        ['spine03', -0.165 * m.f, ty + 0.03, tz + 0.03 * m.f],
        ['spine01', -0.165 * m.f, m.hals + 0.04 * m.f, m.hz - 0.03 * m.f],
        ['head', -0.165 * m.f, my - 0.055 * m.f, hz + 0.075 * m.f],
        ['head', -0.115 * m.f, my - 0.008 * m.f, mz + 0.012],
        ['head', -0.045, my, mz + 0.012],
      ],
      0.0085,
      'schlauch',
    );
    schlauch(
      [
        ['spine03', 0.115 * m.f, ty + 0.01, tz],
        ['spine03', 0.155 * m.f, ty + 0.025, tz + 0.03 * m.f],
        ['spine01', 0.135 * m.f, m.hals + 0.032 * m.f, m.hz - 0.01 * m.f],
        ['spine01', 0.125 * m.f, m.brust + 0.1 * m.f, fz - 0.012 * m.f],
        ['spine01', 0.04 * m.f, m.brust + (0.052 + ey) * m.f, fz + 0.022 * m.f - ey * 0.3],
        ['spine01', -0.05 * m.f, m.brust + (0.065 + ey) * m.f, fz + 0.016 * m.f - ey * 0.35],
        ['spine01', -0.026 * m.f, m.brust + (0.085 + ey) * m.f, fz + 0.006 - ey * 0.35],
      ],
      0.0082,
    );
    add('head', re, 0, my, mz, 'regler');
  }
  /* Tauchcomputer am rechten Handgelenk, Lampe auf dem linken Handrücken */
  for (const [i, q] of [
    [0, 'L'],
    [1, 'R'],
  ]) {
    const [, E, Hd] = m.A[i],
      d = V3().subVectors(Hd, E).normalize(),
      [hr, pr] = HAND[s]['v' + q].map((x) => V3(...x).normalize()),
      lang = i ? d : hr,
      oben = pr.clone().negate();
    oben.addScaledVector(lang, -oben.dot(lang)).normalize();
    const o = i ? baueComputer() : baueLampe(),
      quer = V3().crossVectors(oben, lang),
      p = i
        ? Hd.clone()
            .addScaledVector(d, -0.05 * m.f)
            .addScaledVector(oben, 0.034 * m.f)
        : Hd.clone()
            .addScaledVector(hr, 0.045 * m.f)
            .addScaledVector(oben, 0.045 * m.f);
    o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(quer, oben, lang));
    add(i ? 'lowerarm.R' : 'wrist.L', o, p.x, p.y, p.z, i ? 'rechner' : 'lampe');
  }
  for (const q of ['L', 'R']) {
    const p = m.J('foot.' + q),
      sh = new THREE.Shape();
    sh.moveTo(-0.05, 0);
    sh.lineTo(-0.095, 0.42);
    sh.quadraticCurveTo(0, 0.36, 0.095, 0.42);
    sh.lineTo(0.05, 0);
    const e = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false });
    e.rotateX(Math.PI / 2);
    const fl = mesh(e, std('#1b1c20', { side: THREE.DoubleSide, roughness: 0.45 }));
    fl.visible = false;
    fin.push(fl);
    an('foot.' + q, fl, p.x, 0.045, p.z + 0.12 * m.f);
  }
}
/* Einzelteile: am Körper und auf der Rüstbank gleich. Oben = +y, vorne = +z */
function baueComputer() {
  const G = new THREE.Group(),
    gu = std('#111316', { roughness: 0.6 }),
    bild = canvasTex(128, 96, (g, w, h) => {
      g.fillStyle = '#04110f';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#7dffb0';
      g.font = '700 44px Arial';
      g.fillText('0.0', 8, 44);
      g.fillStyle = '#ffd95e';
      g.font = '700 24px Arial';
      g.fillText('99', 88, 34);
      g.fillText('6°C', 8, 84);
      g.fillText('200', 74, 84);
    }),
    sch = new THREE.Mesh(new THREE.PlaneGeometry(0.052, 0.038), new THREE.MeshBasicMaterial({ map: bild })),
    ba = mesh(new THREE.TorusGeometry(0.036, 0.0045, 6, 28), gu, 0, -0.034, 0);
  sch.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
  sch.position.y = 0.0175;
  ba.scale.z = 4;
  G.add(mesh(box(0.052, 0.026, 0.068), gu, 0, 0.004, 0), sch, ba);
  return G;
}
function baueLampe() {
  const G = new THREE.Group(),
    al = std('#1c2023', { metalness: 0.7, roughness: 0.35 }),
    ring = std('#f2c230', { metalness: 0.3, roughness: 0.4 }),
    k = mesh(cylG(0.02, 0.018, 0.1, 22), al, 0, 0.012, 0),
    v = mesh(cylG(0.027, 0.021, 0.03, 22), ring, 0, 0.012, 0.062),
    l = new THREE.Mesh(new THREE.CircleGeometry(0.023, 22), new THREE.MeshBasicMaterial({ color: '#fffbe6' }));
  k.rotation.x = v.rotation.x = Math.PI / 2;
  l.position.set(0, 0.012, 0.0785);
  G.add(k, v, l, mesh(box(0.05, 0.006, 0.05), std('#111316', { roughness: 0.7 }), 0, -0.012, 0));
  return G;
}
/* Zweite Stufe mit Mundstück, Schlauch kommt von links (-x) */
function atemregler() {
  const R = new THREE.Group(),
    gu = std('#121317', { roughness: 0.5 }),
    cr = std('#b9bfc3', { metalness: 0.95, roughness: 0.2 }),
    k = mesh(cylG(0.03, 0.034, 0.026, 28), gu, 0, 0, 0.018),
    d = mesh(cylG(0.0225, 0.026, 0.008, 28), std('#22252a', { roughness: 0.35 }), 0, 0, 0.035),
    ri = mesh(new THREE.TorusGeometry(0.0285, 0.0022, 8, 32), cr, 0, 0, 0.031),
    mu = mesh(box(0.034, 0.018, 0.03), gu, 0, 0, -0.006),
    au = mesh(cap(0.011, 0.05, 4, 10), gu, 0, -0.03, 0.012),
    an_ = mesh(cylG(0.0085, 0.0085, 0.026, 12), cr, -0.043, 0, 0.012);
  k.rotation.x = d.rotation.x = Math.PI / 2;
  au.rotation.z = Math.PI / 2;
  an_.rotation.z = Math.PI / 2;
  R.add(k, d, ri, mu, au, an_);
  return R;
}
