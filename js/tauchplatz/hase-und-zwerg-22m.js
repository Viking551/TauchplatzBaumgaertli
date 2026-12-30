/* Hase mit Hoodie-Tanks-Tafel und Gartenzwerg, links oberhalb vom Baum auf rund 22 m (nach Fotos vom Tauchplatz) */
{
  /* alles, was nach oben schaut, ist mit feinem Sediment bedeckt */
  const staub = (farbe, menge = 0.75, o = {}) => {
    const m = std(farbe, { roughness: 0.85, normalMap: KORN, normalScale: new THREE.Vector2(0.4, 0.4), ...o });
    m.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace(
        '#include <lights_physical_fragment>',
        `{vec3 oben=normalize((vec4(normal,0.)*viewMatrix).xyz);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.165,.1),smoothstep(.35,.95,oben.y)*${menge.toFixed(2)});}
        #include <lights_physical_fragment>`,
      );
    };
    m.customProgramCacheKey = () => 'staub' + menge;
    return m;
  };
  /* Teile: Kugelform [Radius, Streckung x y z, Ort x y z] */
  const el = (g, m, r, a, b, c, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const q = mesh(ball(r, 30, 22), m, x, y, z);
      q.scale.set(a, b, c);
      q.rotation.set(rx, ry, rz);
      g.add(q);
      return q;
    },
    dreh = (g, m, P, x = 0, y = 0, z = 0) => {
      const q = mesh(
        new THREE.LatheGeometry(
          new THREE.SplineCurve(P.map((p) => new THREE.Vector2(...p))).getPoints(40).map((p) => p.setX(Math.max(0.0001, p.x))),
          36,
        ),
        m,
        x,
        y,
        z,
      );
      g.add(q);
      return q;
    },
    /* gebogenes Rohr mit wechselnder Dicke */
    rohr = (g, m, P, dick, n = 28) => {
      const k = new THREE.CatmullRomCurve3(P.map((p) => V3(...p))),
        q = new THREE.TubeGeometry(k, n, 1, 18, false),
        a = q.attributes.position,
        c = V3(0, 0, 0);
      for (let i = 0; i < a.count; i++) {
        const v = Math.floor(i / 19) / n,
          w = dick(v);
        k.getPointAt(v, c);
        a.setXYZ(i, c.x + (a.getX(i) - c.x) * w, c.y + (a.getY(i) - c.y) * w, c.z + (a.getZ(i) - c.z) * w);
      }
      q.computeVertexNormals();
      g.add(mesh(q, m));
    };

  /* ein flacher Block, auf dem beide sitzen */
  const bx = 57.6,
    bz = zAt(bx, 22.4);
  felsblock(bx, bz, 1.5, 0.4, 0.3, [1.25, 0.6, 1]);
  const stein = world.children[world.children.length - 1],
    st = new THREE.Raycaster();
  stein.updateMatrixWorld(true);
  const aufStein = (x, z) => {
    st.set(V3(x, 0, z), V3(0, -1, 0));
    const h = st.intersectObject(stein)[0];
    return h ? h.point.y : ground(x, z);
  };

  /* Hase: cremeweisser Keramikhase mit kariertem Band, sitzt mit ausgestreckten Beinen */
  {
    const g = new THREE.Group(),
      w = staub('#e9dfc0', 0.55),
      o = staub('#b79f6c', 0.4),
      du = std('#1b1a18', { roughness: 0.4 });
    dreh(g, w, [
      [0, 0],
      [0.15, 0.005],
      [0.2, 0.09],
      [0.185, 0.2],
      [0.13, 0.31],
      [0.085, 0.38],
      [0, 0.4],
    ]);
    el(g, w, 0.135, 0.98, 1.1, 1, 0, 0.48, 0.02);
    el(g, w, 0.085, 1.05, 0.78, 0.9, 0, 0.445, 0.112);
    for (const e of [-1, 1]) {
      /* Ohr mit vertiefter Innenseite */
      el(g, w, 0.17, 0.33, 1, 0.2, e * 0.085, 0.72, -0.005, -0.06, 0, -e * 0.2);
      el(g, o, 0.13, 0.27, 1, 0.12, e * 0.085, 0.712, 0.027, -0.06, 0, -e * 0.2);
      el(g, du, 0.0135, 1, 1.25, 0.8, e * 0.066, 0.515, 0.138);
      el(g, w, 0.04, 1, 0.8, 0.9, e * 0.028, 0.422, 0.175);
      /* Arme vorne auf dem Bauch */
      rohr(
        g,
        w,
        [
          [e * 0.12, 0.33, 0.03],
          [e * 0.165, 0.24, 0.1],
          [e * 0.1, 0.17, 0.19],
        ],
        (v) => 0.036 + 0.01 * v,
      );
      el(g, w, 0.048, 1, 0.9, 1.1, e * 0.095, 0.165, 0.195);
      /* Beine mit grossen Pfoten, Sohlen nach vorne */
      rohr(
        g,
        w,
        [
          [e * 0.1, 0.09, 0.05],
          [e * 0.175, 0.095, 0.16],
          [e * 0.215, 0.085, 0.3],
        ],
        (v) => 0.082 - 0.024 * v,
      );
      el(g, w, 0.088, 0.82, 1.2, 0.6, e * 0.222, 0.1, 0.33, -0.12, e * 0.12, 0);
      el(g, o, 0.05, 0.8, 1, 0.3, e * 0.226, 0.082, 0.377, -0.12, e * 0.12, 0);
    }
    el(g, du, 0.021, 1.25, 0.8, 0.8, 0, 0.462, 0.187);
    /* kariertes Band */
    const karo = canvasTex(64, 64, (c) => {
      c.fillStyle = '#efe7cf';
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = 'rgba(58,72,60,.75)';
      c.fillRect(0, 0, 32, 64);
      c.fillRect(0, 0, 64, 32);
    });
    karo.wrapS = karo.wrapT = THREE.RepeatWrapping;
    karo.repeat.set(26, 3);
    const ba = std('#ffffff', { map: karo }),
      ri = mesh(new THREE.TorusGeometry(0.098, 0.021, 12, 48), ba, 0, 0.365, 0.005);
    ri.rotation.x = Math.PI / 2 - 0.12;
    g.add(ri);
    /* blaue Tafel «Hoodie Tanks» mit zwei kleinen Doppelgeräten */
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 320;
    const k = c.getContext('2d');
    k.fillStyle = '#4f9fdc';
    k.fillRect(0, 0, 256, 320);
    k.fillStyle = '#16303f';
    k.textAlign = 'center';
    k.font = '700 45px Inter, Arial, sans-serif';
    k.fillText('HOODIE', 128, 72);
    k.fillText('TANKS', 128, 122);
    const tx = new THREE.CanvasTexture(c);
    tx.encoding = THREE.sRGBEncoding;
    tx.anisotropy = 8;
    const ta = new THREE.Group(),
      bl = std('#4f9fdc', { roughness: 0.55 });
    ta.add(
      mesh(new THREE.BoxGeometry(0.2, 0.25, 0.008), [
        bl,
        bl,
        bl,
        bl,
        std('#ffffff', { map: tx, roughness: 0.55, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: 0.1 }),
        bl,
      ]),
    );
    for (const e of [-1, 1]) {
      const t_ = new THREE.Group();
      t_.add(mesh(cyl(0.021, 0.021, 0.075, 20), '#17191d'));
      for (const y of [-1, 1]) {
        const h = mesh(ball(0.021, 20, 12), '#17191d', 0, y * 0.0375, 0);
        h.scale.y = 0.75;
        t_.add(h, mesh(cyl(0.0222, 0.0222, 0.014, 20), '#eceade', 0, y * 0.018, 0));
      }
      t_.rotation.z = -0.95;
      t_.position.set(e * 0.021 + 0.005, -0.045 - e * 0.028, 0.022);
      ta.add(t_);
    }
    ta.position.set(-0.02, 0.15, 0.3);
    ta.rotation.set(-0.16, 0.02, 0.05);
    g.add(ta);
    const sch = std('#e8e2cf');
    for (const e of [-1, 1])
      rohr(
        g,
        sch,
        [
          [e * 0.05, 0.365, 0.1],
          [e * 0.075, 0.31, 0.215],
          [e * 0.03 - 0.02, 0.272, 0.283],
        ],
        () => 0.0045,
        14,
      );
    g.scale.setScalar(1.15);
    g.rotation.y = Math.PI + 0.22;
    const x = bx - 0.62,
      z = bz - 0.12;
    W(g, x, aufStein(x, z) - 0.03, z);
    spot('hase', 'Der Hase mit den Hoodie Tanks, rund 22 m', x, aufStein(x, z) + 0.45, z, 3.6);
  }

  /* Gartenzwerg: rote Zipfelmütze, dicke Backen, weisser Bart, grüne Jacke, Blume auf der Schulter */
  {
    const g = new THREE.Group(),
      rot = staub('#cf2f22', 0.7),
      hau = staub('#f3e3d6', 0.65),
      wei = staub('#f4f2ec', 0.3),
      gru = staub('#9fb52c', 0.45),
      bra = staub('#6e5146', 0.85),
      hos = staub('#c9ced4', 0.3),
      du = std('#141210', { roughness: 0.3 });
    for (const e of [-1, 1]) {
      el(g, bra, 0.105, 0.95, 0.82, 1.3, e * 0.095, 0.082, 0.06);
      /* Jackenschoss links und rechts */
      el(g, gru, 0.15, 0.95, 0.55, 1, e * 0.085, 0.315, 0.03);
      rohr(
        g,
        gru,
        [
          [e * 0.13, 0.5, 0],
          [e * 0.235, 0.41, 0.03],
          [e * 0.185, 0.335, 0.12],
        ],
        (v) => 0.062 - 0.008 * v,
      );
      el(g, hau, 0.052, 1, 0.95, 1, e * 0.165, 0.335, 0.15);
      for (let i = 0; i < 3; i++) el(g, hau, 0.02, 0.8, 1.5, 0.8, e * (0.14 + i * 0.024), 0.3 + i * 0.006, 0.178 - i * 0.006);
      el(g, hau, 0.074, 1, 0.95, 0.9, e * 0.088, 0.578, 0.12);
      el(g, hau, 0.042, 1.3, 0.9, 0.5, e * 0.165, 0.63, 0.03);
      el(g, wei, 0.024, 0.9, 1.15, 0.55, e * 0.024, 0.684, 0.146);
      el(g, du, 0.0125, 1, 1.1, 0.6, e * 0.022, 0.682, 0.1575);
    }
    dreh(g, hos, [
      [0, 0.1],
      [0.14, 0.12],
      [0.15, 0.2],
      [0.145, 0.27],
      [0, 0.28],
    ]);
    dreh(g, gru, [
      [0, 0.25],
      [0.2, 0.27],
      [0.185, 0.36],
      [0.15, 0.47],
      [0.1, 0.55],
      [0, 0.56],
    ]);
    el(g, hau, 0.145, 1, 1.12, 0.9, 0, 0.615, 0.02);
    el(g, hau, 0.064, 1.05, 0.95, 0.95, 0, 0.612, 0.178);
    el(g, std('#b5281d'), 0.018, 1.1, 0.7, 0.5, 0, 0.528, 0.185);
    /* Bart: läuft unten spitz zu, mit Strähnen */
    const bart = mesh(ball(0.17, 48, 36), wei, 0, 0.475, 0.085),
      a = bart.geometry.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i),
        y = a.getY(i),
        z = a.getZ(i),
        u = clamp((0.06 - y) / 0.23),
        s = 1 - 0.8 * u * u,
        r = 1 + 0.035 * Math.sin(Math.atan2(x, z) * 15 + y * 26) * clamp(u * 3);
      a.setXYZ(i, x * 1.02 * s * r, Math.min(y, 0.055) * (1 + 0.35 * u), z * 0.62 * s * r + 0.035 * u);
    }
    bart.geometry.computeVertexNormals();
    g.add(bart);
    /* Zipfelmütze, die Spitze kringelt sich */
    rohr(
      g,
      rot,
      [
        [0, 0.7, -0.01],
        [0, 0.81, -0.03],
        [-0.02, 0.9, -0.03],
        [-0.055, 0.985, -0.03],
        [-0.035, 1.06, -0.025],
        [0.005, 1.085, -0.02],
      ],
      (v) => (v < 0.93 ? 0.182 * Math.pow(1 - v * 0.93, 1.05) + 0.018 : (0.046 * (1 - v)) / 0.07),
      44,
    );
    const kr = mesh(new THREE.TorusGeometry(0.164, 0.028, 14, 48), rot, 0, 0.728, -0.012);
    kr.rotation.x = Math.PI / 2 - 0.22;
    kr.scale.z = 1.2;
    g.add(kr);
    /* Blume */
    const bx_ = -0.235,
      by = 0.62,
      bl = staub('#fbfaf4', 0.3);
    for (let i = 0; i < 5; i++) {
      const w = (i / 5) * Math.PI * 2 + 0.3;
      el(g, bl, 0.05, 0.75, 1.15, 0.3, bx_ + Math.sin(w) * 0.055, by + Math.cos(w) * 0.055, 0.09, 0, 0, -w);
    }
    el(g, std('#e8862a'), 0.022, 1, 1.3, 0.8, bx_, by, 0.108);
    rohr(
      g,
      gru,
      [
        [bx_ + 0.07, 0.36, 0.13],
        [bx_ + 0.02, 0.46, 0.1],
        [bx_, by - 0.03, 0.08],
      ],
      () => 0.011,
      14,
    );
    el(g, gru, 0.05, 0.5, 1.1, 0.2, bx_ + 0.0, 0.47, 0.1, 0, 0, 0.5);
    g.scale.setScalar(0.92);
    g.rotation.y = Math.PI - 0.12;
    const x = bx + 0.35,
      z = bz - 0.3;
    W(g, x, aufStein(x, z) - 0.025, z);
    spot('zwerg', 'Der Gartenzwerg, rund 22 m', x, aufStein(x, z) + 0.5, z, 3.6);
  }
}
