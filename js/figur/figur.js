/* Figur: zusammenbauen, anziehen, gehen, schwimmen */
const BEIN0 = { f: '#3d5474', m: '#3d5474', k: '#3d5474' };
/* Gangkurven: [Phase, Wert]. Hüfte normiert (1 = Bein vorne), Knie und Knöchel in Grad */
const HUEFTE = [
    [0, 1],
    [0.08, 0.9],
    [0.2, 0.45],
    [0.32, -0.12],
    [0.44, -0.72],
    [0.52, -1],
    [0.58, -0.95],
    [0.66, -0.42],
    [0.75, 0.38],
    [0.84, 0.98],
    [0.91, 1.1],
    [0.96, 1.05],
  ],
  KNIE = [
    [0, 4],
    [0.06, 11],
    [0.14, 17],
    [0.24, 13],
    [0.36, 6],
    [0.44, 7],
    [0.52, 17],
    [0.6, 37],
    [0.68, 56],
    [0.73, 60],
    [0.8, 50],
    [0.88, 24],
    [0.95, 5],
  ],
  KNOECHEL = [
    [0, 1],
    [0.06, -6],
    [0.13, 0],
    [0.25, 6],
    [0.38, 10],
    [0.46, 9],
    [0.54, -4],
    [0.61, -17],
    [0.68, -10],
    [0.77, 0],
    [0.88, 3],
    [0.95, 2],
  ];
const kurve = (K, p) => {
  const n = K.length;
  let i = n - 1;
  while (i > 0 && K[i][0] > p) i--;
  const P = (j) => {
      const q = ((j % n) + n) % n,
        o = Math.floor(j / n);
      return [K[q][0] + o, K[q][1]];
    },
    a = P(i - 1),
    b = P(i),
    c = P(i + 1),
    d = P(i + 2),
    h = c[0] - b[0],
    t = (p - b[0]) / h,
    m0 = ((c[1] - a[1]) / (c[0] - a[0])) * h,
    m1 = ((d[1] - b[1]) / (d[0] - b[0])) * h,
    t2 = t * t,
    t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * b[1] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * c[1] + (t3 - t2) * m1;
};
const SENK = 0.13; // so weit sinken die Schultern (Bogenmass)
function makeFigure(o) {
  const root = new THREE.Group(),
    cfg = { sex: 'm', skin: 0, hair: 1, style: 'kurz', bart: false, fit: {}, ...o },
    body = new THREE.Group();
  root.add(body);
  let B = [],
    skel = null,
    gear = [],
    land = [],
    fin = [],
    rohre = [],
    war = false,
    saumU = null,
    saumY = 0,
    fall = 0,
    ax1 = 0,
    ax2 = 0,
    gb = null,
    haut3 = null,
    kord = null,
    ph = Math.random() * 6,
    tritte = 0,
    M = null;
  const an = (b, m, x, y, z) => {
    const p = MENSCH.joints[cfg.sex][BI[b]];
    m.position.set(x - p[0], y - p[1], z - p[2]);
    B[BI[b]].add(m);
    return m;
  };
  function build() {
    body.traverse((m) => {
      if (m.isMesh && m.userData.eigen) m.geometry.dispose();
    });
    body.clear();
    saumU = null;
    kord = null;
    gb = null;
    gear = [];
    fin = [];
    rohre.forEach((h) => h.g.dispose());
    rohre = [];
    const s = cfg.sex,
      m = (M = mass(s)),
      f = cfg.fit,
      doll = cfg.doll,
      spec = (x) => byId[f[x]]?.s;
    const J = MENSCH.joints[s];
    B = MENSCH.bones.map((n, i) => {
      const b = new THREE.Bone();
      b.name = n;
      const p = MENSCH.par[i],
        q = p < 0 ? [0, 0, 0] : J[p];
      b.position.set(J[i][0] - q[0], J[i][1] - q[1], J[i][2] - q[2]);
      return b;
    });
    MENSCH.par.forEach((p, i) => (p < 0 ? body.add(B[i]) : B[p].add(B[i])));
    body.updateMatrixWorld(true);
    root.updateMatrixWorld(true);
    const inv = body.matrixWorld.clone().invert();
    skel = new THREE.Skeleton(
      B,
      B.map((b, i) => new THREE.Matrix4().makeTranslation(-J[i][0], -J[i][1], -J[i][2])),
    );
    const skin = (g, mat) => {
      const k = new THREE.SkinnedMesh(g, mat);
      k.castShadow = k.receiveShadow = true;
      k.frustumCulled = false;
      k.bind(skel, new THREE.Matrix4());
      body.add(k);
      return k;
    };
    const az = spec('anzug'),
      top = az
        ? { k: 'tjacke', v: az.v, c: az.v === 'petrol' ? '#3a5158' : '#1b1d1f' }
        : spec('oben') || { k: 'tee', c: '#8f9296', n: 1 },
      ganz = top.k === 'badeanzug',
      bt = az ? { k: 'those', v: az.v, c: '#17191b' } : spec('beine') || (ganz ? null : { k: 'jeans', c: BEIN0[s] }),
      bk = bt?.k,
      ft = az ? null : spec('fuss'),
      ht = spec('kopf');
    land = [];
    /* Haut: nur zeigen, was nicht unter Stoff liegt */
    const d = teil('koerper', s),
      TS = SCHNITT[top.k],
      BS = bk && SCHNITT[bk],
      zu = new Uint8Array(d.n),
      schuh = !ft && !doll && !az && !ganz;
    for (let i = 0; i < d.n; i++) {
      const x = d.pos[i * 3],
        y = d.pos[i * 3 + 1],
        z = d.pos[i * 3 + 2],
        w = armW(d, i),
        t = w > 0.12 ? armT(m, x, y, z, w) : 0;
      let v = 0;
      if (TS.arm > 0) {
        if (
          y > m.saum + (TS.kurz || 0) * m.f + 0.02 &&
          halsF(m, x, y, z, TS.hals || 0) > 0.022 &&
          (w < 0.5 ? true : t < TS.arm - (top.k === 'tee' ? 0.26 : 0.07))
        )
          v = 1;
        if (w > 0.5 && t >= TS.arm - (top.k === 'tee' ? 0.26 : 0.07)) v = 0;
      } else if (
        /* Brustpartie unter Tanktop, Bikini und Badeanzug: immer vom Stoff bedeckt */
        z > m.hz &&
        w < 0.35 &&
        Math.abs(x) < 0.125 * m.f &&
        y > m.brust - 0.06 * m.f &&
        y < m.brust + 0.032 * m.f
      )
        v = 1;
      else if (
        y > (TS.ab ? m.brust - 0.07 * m.f : m.saum + 0.02) &&
        y < m.brust - 0.02 &&
        w < 0.05 &&
        !(ganz && z < m.hz && y > m.brust - 0.21 * m.f)
      )
        v = 1;
      else if (
        ganz &&
        y > m.schritt + 0.028 + Math.max(0, Math.abs(x) - 0.04 * m.f) * 0.62 &&
        y < m.brust - 0.02 &&
        w < 0.05 &&
        !(z < m.hz && y > m.brust - 0.21 * m.f)
      )
        v = 1;
      if (BS && w < 0.5 && y < m.bund - 0.02 && beinT(m, y) < BS.bein - 0.06) v = 1;
      if (schuh && y < m.fuss * 0.86) v = 1;
      if (ft?.k === 'socken' && y < m.fuss + 0.1 * m.f) v = 1;
      if (az && y < m.fuss + 0.12 * m.f) v = 1;
      if (ht) {
        const Y = y - (m.top - KOPF[s].h * 0.98);
        if (Y > 0.036 * m.f || (ht.k === 'beanie' && Y > -0.045 * m.f && z < m.J('head').z + 0.012 * m.f && w < 0.05)) v = 1;
      }
      zu[i] = v;
    }
    const idx = [];
    for (let i = 0; i < d.idx.length; i += 3)
      if (!(zu[d.idx[i]] && zu[d.idx[i + 1]] && zu[d.idx[i + 2]])) idx.push(d.idx[i], d.idx[i + 1], d.idx[i + 2]);
    const dunkel = cfg.skin > 2,
      g = geoOf(d, new Uint16Array(idx));
    g.userData = {};
    const hm = doll
      ? std('#e9e6e0', { roughness: 0.35 })
      : std(SKIN[cfg.skin], {
          map: haut('haut_' + (s === 'm' || (s === 'k' && cfg.style.startsWith('kurz')) ? 'm' : 'f') + (dunkel ? 'd' : '')),
          roughness: 0.52,
          envMapIntensity: 0.5,
        });
    if (cfg.greift) {
      const A = handMorph(s);
      g.morphTargetsRelative = true;
      g.morphAttributes.position = A.map((a) => new THREE.BufferAttribute(a[0], 3));
      g.morphAttributes.normal = A.map((a) => new THREE.BufferAttribute(a[1], 3));
    }
    haut3 = skin(g, hm);
    haut3.userData.eigen = 1;
    schmueckeGesicht({ cfg, an, s, doll, skin });
    ({ saumU, saumY, kord } = zieheKleiderAn({ saumU, saumY, kord, an, s, m, f, skin, top, bt, bk, TS }));
    zieheSchuheAn({ s, m, skin, ft, schuh });
    const { kf, hz } = setzeFrisurAuf({ cfg, land, an, s, m, doll, skin, az, top, ht });
    zieheTrockenanzugAn({ gear, an, s, m, doll, skin, az });
    gibInDieHand({ an, s, m, f });
    baueTauchgeraet({ body, gear, fin, rohre, an, s, m, az, top, kf, hz });
    /* Winkel, um die Arme aus der A-Haltung zu senken */
    const a = m.A[0];
    fall = Math.atan2(a[1].x - a[0].x, a[0].y - a[1].y);
    {
      /* Beinachsen der Ruhehaltung */ const h = m.J('upperleg.L'),
        k_ = m.J('lowerleg.L'),
        f_ = m.J('foot.L');
      ax1 = Math.atan2(k_.x - h.x, h.y - k_.y);
      ax2 = Math.atan2(f_.x - k_.x, k_.y - f_.y);
    }
    body.userData.fall = fall;
  }
  build();
  const Q = new THREE.Quaternion(),
    AX = V3(1, 0, 0),
    E = new THREE.Euler(),
    set = (b, x, y, z, k) => {
      const o = B[BI[b]];
      E.set(x, y, z, 'XYZ');
      Q.setFromEuler(E);
      o.quaternion.slerp(Q, k);
    },
    beug = (b, w, sg, k, dreh = 0) => {
      const o = B[BI[b]];
      AX.set(Math.cos(fall), sg * Math.sin(fall) * 1, 0);
      Q.setFromAxisAngle(AX, -w);
      if (dreh) {
        const q2 = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), dreh);
        Q.multiply(q2);
      }
      o.quaternion.slerp(Q, k);
    };
  /* erst Achse gerade stellen, dann beugen: so schwingt das Bein genau nach vorne und hinten */
  const Zx = V3(1, 0, 0),
    Zz = V3(0, 0, 1),
    Qa = new THREE.Quaternion(),
    zxz = (b, a, x, c, k) => {
      Q.setFromAxisAngle(Zz, a).multiply(Qa.setFromAxisAngle(Zx, x)).multiply(Qa.setFromAxisAngle(Zz, c));
      B[BI[b]].quaternion.slerp(Q, k);
    };
  /* Unterarm und Hand um die eigene Achse drehen */ const dreh_ = (q, w) => {
    const a = M.A[q === 'L' ? 0 : 1];
    return new THREE.Quaternion().setFromAxisAngle(V3().subVectors(a[2], a[1]).normalize(), w);
  };
  /* Bein für den Frog Kick: Richtung von Oberschenkel, Unterschenkel und Fussspitze vorgeben, daraus die Gelenke drehen.
     Körperachsen: -y = zu den Füssen, -z = Rücken, g·x = nach aussen */
  const achsen = (laengs, vorne, M4) => {
      const y = laengs.clone().normalize().negate(),
        x = V3().crossVectors(y, vorne).normalize();
      return new THREE.Quaternion().setFromRotationMatrix(M4.makeBasis(x, y, V3().crossVectors(x, y)));
    },
    M4 = new THREE.Matrix4(),
    froschbein = (q, g, [hf, ab, kb, so, to, tb], k) => {
      const J = ['upperleg.', 'lowerleg.', 'foot.'].map((n) => M.J(n + q)),
        vz = V3(0, 0, 1),
        ob = V3(g * Math.sin(ab), -Math.cos(ab) * Math.cos(hf), Math.cos(ab) * Math.sin(hf)),
        un = V3(g * Math.sin(so), -Math.cos(so) * Math.cos(kb), -Math.cos(so) * Math.sin(kb)),
        sp_ = V3(g * Math.sin(to), -Math.cos(to) * Math.sin(tb), Math.cos(to) * Math.cos(tb)),
        /* Kniescheibe zeigt vom Unterschenkel weg */
        knie = V3().subVectors(ob, un).normalize(),
        drehe = (ziel, vorne, ruhe) => achsen(ziel, vorne, M4).multiply(achsen(ruhe, vz, M4).invert()),
        g1 = drehe(ob, knie, V3().subVectors(J[1], J[0])),
        g2 = drehe(un, knie, V3().subVectors(J[2], J[1])),
        /* Fuss: Spitze in Zielrichtung, Sohle vom Schienbein weg */
        fz = sp_.normalize(),
        fx = V3().crossVectors(un.clone().negate(), fz).normalize(),
        g3 = new THREE.Quaternion().setFromRotationMatrix(M4.makeBasis(fx, V3().crossVectors(fz, fx), fz));
      B[BI['upperleg.' + q]].quaternion.slerp(g1, k);
      B[BI['lowerleg.' + q]].quaternion.slerp(g1.clone().invert().multiply(g2), k);
      B[BI['foot.' + q]].quaternion.slerp(g2.clone().invert().multiply(g3), k);
    };
  let fk = Math.random(); // nicht alle im Gleichtakt
  let py = 0,
    pz = 0,
    px = 0;
  function animate(dt, t, sp, swim) {
    if (!B.length) return;
    if (gb) {
      for (const [b, q] of gb) b.quaternion.copy(q);
      gb = null;
    }
    const k = 1 - Math.exp(-dt * 11);
    /* Schultern hängen entspannt, sonst wirken sie gepolstert */
    set('clavicle.L', 0, 0, -SENK, 1);
    set('clavicle.R', 0, 0, SENK, 1);
    const nass = !!swim || !!cfg.nass;
    gear.forEach((m) => (m.visible = cfg.zeig ? cfg.zeig.includes(m.userData.tg) : nass && m.userData.tg !== 'haengt'));
    land.forEach((m) => (m.visible = cfg.zeig ? !cfg.zeig.includes('kopf') : !nass));
    fin.forEach((m) => (m.visible = !!swim));
    {
      const RY = MENSCH.joints[cfg.sex][0][1];
      if (!!swim !== war) {
        py += swim ? -RY : RY;
        war = !!swim;
      }
    }
    if (swim) {
      /* o = 1 an der Oberfläche: aufrecht im Wasser, Kopf draussen. o = 0 getaucht: waagrecht */
      const o = cfg.ob || 0,
        RY = MENSCH.joints[cfg.sex][0][1],
        nei = 1.36 * (1 - o) + (0.4 + 0.26 * sp) * o,
        ks = 1 - Math.exp(-dt * 5);
      /* Frog Kick: ein Zug dauert ruhig 3,3 s, schnell 2,1 s. Ohne Fahrt schwebt man mit angewinkelten Beinen */
      fk = (fk + dt * (0.3 + 0.17 * Math.min(1, sp))) % 1;
      const zug = ss(0.02, 0.16, sp),
        bein = froschzug(fk, zug, o, t);
      set('root', nei, 0, 0, ks);
      px -= px * k;
      set('toe.L', 0, 0, 0, k);
      set('toe.R', 0, 0, 0, k);
      py += (-RY + (o * 0.022 + 0.008) * Math.sin(t * 1.6) - py) * ks;
      pz += (0.045 * zug * Math.sin((fk - 0.72) * 6.283) - pz) * ks;
      for (const [q, g] of [
        ['L', 1],
        ['R', -1],
      ]) {
        froschbein(q, g, bein, 1 - Math.exp(-dt * 24));
        set(
          'upperarm.' + q,
          -0.55 - 0.12 * o + 0.07 * o * Math.sin(t * 1.9 + g),
          0,
          -g * (fall - SENK - 0.32 - 0.14 * o - 0.08 * o * Math.sin(t * 1.9)),
          k,
        );
        beug('lowerarm.' + q, 1.25 - 0.25 * o, g, k);
      }
      set('spine03', -0.06, 0, 0, k);
      set('spine01', -0.08, 0, 0, k);
      set('neck', -nei * 0.34, 0, 0, k);
      set('head', -nei * 0.36, Math.sin(t * 0.4) * 0.12 * o, 0, k);
    } else {
      /* Gehen nach gemessenen Gangkurven. sp ist das Tempo in m/s, p die Phase: 0 = linke Ferse setzt auf */
      const f = M.f,
        v = sp,
        g = ss(0.05, 0.75, v),
        L = (0.42 + 0.17 * v) * Math.min(1, f * 1.02),
        kb = 1 - Math.exp(-dt * 38);
      if (v > 0.05) ph += ((cfg.rueck ? -dt : dt) * Math.PI * v) / L;
      /* bei jeder halben Phase setzt eine Ferse auf: Schrittgeräusch, ausser im Wasser */
      if (Math.floor(ph / Math.PI) !== tritte) {
        tritte = Math.floor(ph / Math.PI);
        if (cfg.schritt && v > 0.35 && root.position.y > -0.06) cfg.schritt(v);
      }
      const p0 = ph / (Math.PI * 2),
        A = Math.min(0.5, Math.asin(Math.min(0.7, L / 2 / (M.hip * 0.96)))) * g,
        be = 0.02 * Math.sin(t * 1.7),
        c0 = Math.cos(ph),
        s0 = Math.sin(ph),
        stl = 0.72 + 0.2 * Math.min(2.6, v) * 0.6;
      let tief = 9;
      for (const [q, e] of [
        ['L', 1],
        ['R', -1],
      ]) {
        const p = (((p0 + (e > 0 ? 0 : 0.5)) % 1) + 1) % 1,
          h = -(0.085 * g + A * kurve(HUEFTE, p)),
          kn = kurve(KNIE, p) * 0.01745 * g * stl,
          fu = -kurve(KNOECHEL, p) * 0.01745 * g * stl;
        /* Knie nach innen, Unterschenkel fast senkrecht, Fuss flach: keine O-Beine */ const zo = -(ax1 + 0.05 + 0.045 * g),
          zu = -(ax2 + 0.008 * g) - zo;
        set('upperleg.' + q, h, e * ((cfg.sex === 'm' ? 0.095 : 0.065) + 0.02 * g) + c0 * 0.075 * g, e * zo + s0 * 0.022 * g, kb);
        zxz('lowerleg.' + q, -e * zo, kn + 0.03 * (1 - g), e * (zo + zu), kb);
        const welt = h + kn + fu,
          ze = Math.max(0, Math.min(0.55, welt - 0.04)) * g;
        zxz('foot.' + q, -e * (zo + zu), fu - 0.02 * (1 - g), 0, kb);
        set('toe.' + q, -ze, 0, 0, kb);
        /* tiefster Punkt des Fusses, damit immer genau ein Fuss am Boden steht */
        const a = M.J('upperleg.' + q),
          b = M.J('lowerleg.' + q),
          d = M.J('foot.' + q),
          R = (y, z, w) => [y * Math.cos(w) - z * Math.sin(w), y * Math.sin(w) + z * Math.cos(w)],
          u = R(b.y - a.y, b.z - a.z, h),
          w = R(d.y - b.y, d.z - b.z, h + kn),
          an = a.y + u[0] + w[0];
        for (const z of [-0.055 * f, 0.125 * f]) tief = Math.min(tief, an + R(-d.y, z, welt)[0]);
        /* Arme hängen locker und schwingen nur wenig mit */
        const arm = e * Math.cos(ph - 0.25) * (0.035 + 0.022 * Math.min(2.6, v)) * g;
        set('upperarm.' + q, arm + 0.03, e * 0.05 * g, -e * (fall - SENK - 0.1 + be * 0.3), k);
        beug('lowerarm.' + q, -0.32 + 0.1 * g - arm * 0.5 + (cfg.fit.hand && e > 0 ? 1.2 : 0), e, k);
      }
      py += (-tief * g - 0.004 * (1 - g) - py) * kb;
      pz += -pz * k;
      px += (s0 * 0.017 * f * g - px) * kb;
      set('root', 0.015 * g, -c0 * 0.075 * g, -s0 * 0.022 * g, kb);
      set('spine03', 0.02 * g, c0 * 0.055 * g, s0 * 0.016 * g + Math.sin(t * 0.6) * 0.008 * (1 - g), kb);
      set('spine01', 0.02 + be * 0.6, c0 * 0.055 * g, s0 * 0.006 * g, kb);
      set('neck', -0.03 * g, -c0 * 0.02 * g, 0, k);
      set(
        'head',
        -0.02 * g + Math.sin(t * 0.5) * 0.02,
        Math.sin(t * 0.37) * 0.16 * (1 - g) - c0 * 0.012 * g,
        Math.sin(t * 0.8) * 0.018 * (1 - g),
        k,
      );
    }
    if (cfg.sitz && !swim) {
      for (const [q, e] of [
        ['L', 1],
        ['R', -1],
      ]) {
        set('upperleg.' + q, -1.47, 0, -e * (ax1 - 0.02), 1);
        set('lowerleg.' + q, 1.42, 0, -e * (ax2 - ax1 + 0.02), 1);
        set('foot.' + q, 0.05, 0, 0, 1);
      }
      set('root', 0, 0, 0, 1);
      px = py = pz = 0;
    }
    /* Gesten: Zielhaltung über das Gehen legen. arm: [vor, seitlich, Ellbogen, Drehung], sonst Winkel [x,y,z] */
    const G_ = cfg.geste;
    if (G_ && !swim && G_.w > 0) {
      gb = [];
      const w = G_.w,
        H = (n, f) => {
          const b = B[BI[n]];
          gb.push([b, b.quaternion.clone()]);
          f();
        };
      for (const n of ['spine05', 'spine03', 'spine01', 'neck', 'head', 'wrist.L', 'wrist.R'])
        if (G_[n]) H(n, () => set(n, ...G_[n], w));
      for (const [q, e] of [
        ['L', 1],
        ['R', -1],
      ])
        if (G_[q]) {
          const [v, a, l, d, h] = G_[q];
          H('upperarm.' + q, () => set('upperarm.' + q, -v, 0, -e * (fall - SENK - a), w));
          H('lowerarm.' + q, () => {
            beug('lowerarm.' + q, l, e, w, e * (d || 0));
            if (h) B[BI['lowerarm.' + q]].quaternion.multiply(dreh_(q, e * h * w * 0.5));
          });
          if (h) H('wrist.' + q, () => B[BI['wrist.' + q]].quaternion.multiply(dreh_(q, e * h * w * 0.5)));
        }
    }
    /* Flasche: Unterarm angewinkelt, Flasche bleibt beim Gehen aufrecht */
    if (cfg.fit.hand && !swim) {
      const w = G_ && G_.L ? 1 - G_.w : 1,
        f = M.f,
        b = Math.sin(ph * 2) * 0.006 * ss(0.05, 0.75, sp);
      if (w > 0) {
        root.updateMatrixWorld(true);
        const rq = root.getWorldQuaternion(new THREE.Quaternion());
        greifArm('L', {
          ziel: root.localToWorld(
            V3(M.A[0][0].x + 0.02 * f, M.brust - 0.2 * f + b, 0.235 * f + Math.cos(ph) * 0.012 * ss(0.05, 0.75, sp)),
          ),
          hd: V3(-0.1, 0.06, 1).applyQuaternion(rq),
          hp: V3(-1, 0, -0.1).applyQuaternion(rq),
          w,
          pol: V3(0.3, -1, -0.55),
        });
      }
    }
    if (haut3 && haut3.morphTargetInfluences) {
      const h = G_ && !swim ? G_.hand || {} : {};
      haut3.morphTargetInfluences[0] = h.griff || 0;
      haut3.morphTargetInfluences[1] = h.flachR || 0;
      haut3.morphTargetInfluences[2] = h.flachL || 0;
      haut3.morphTargetInfluences[3] = cfg.fit.hand ? 1 : 0;
    }
    if (kord) {
      const g = swim ? 0 : ss(0.05, 1.2, sp);
      kord.rotation.z = Math.sin(ph - 0.5) * 0.055 * g;
      kord.rotation.x = -(0.02 + 0.02 * Math.cos(ph * 2)) * g;
    }
    if (saumU) saumU.value = swim ? 9 : saumY + py;
    B[0].position.x = MENSCH.joints[cfg.sex][0][0] + px;
    B[0].position.y =
      MENSCH.joints[cfg.sex][0][1] + py + (!swim && !cfg.fit.anzug && byId[cfg.fit.fuss]?.s.k === 'flip' ? FD * M.f : 0);
    B[0].position.z = MENSCH.joints[cfg.sex][0][2] + pz;
    if (rohre.length && gear.some((m) => m.visible)) {
      B[0].updateWorldMatrix(true, true);
      for (const h of rohre) {
        if (!h.q.visible) continue;
        h.an.forEach((o, i) => body.worldToLocal(o.getWorldPosition(h.P[i])));
        const c = new THREE.CatmullRomCurve3(h.P, false, 'centripetal'),
          p = h.g.attributes.position,
          n = h.g.attributes.normal;
        let up = V3(0, 1, 0);
        for (let i = 0; i <= h.N; i++) {
          const u = i / h.N,
            q = c.getPoint(u),
            T_ = c.getTangent(u),
            a = V3().crossVectors(T_, up);
          if (a.lengthSq() < 1e-4) a.set(1, 0, 0);
          a.normalize();
          const b = V3().crossVectors(a, T_).normalize();
          up.copy(b);
          for (let v = 0; v < h.K; v++) {
            const w = (v / h.K) * Math.PI * 2,
              cx = Math.cos(w),
              sx = Math.sin(w),
              x = a.x * cx + b.x * sx,
              y = a.y * cx + b.y * sx,
              z = a.z * cx + b.z * sx,
              k_ = i * h.K + v;
            p.setXYZ(k_, q.x + x * h.ra, q.y + y * h.ra, q.z + z * h.ra);
            n.setXYZ(k_, x, y, z);
          }
        }
        p.needsUpdate = n.needsUpdate = true;
      }
    }
  }
  /* Arm so beugen, dass das Handgelenk am Ziel liegt: ziel, hd = Richtung der Finger, hp = Richtung der Handfläche (Welt), w = Anteil */
  const basis = (d, n) => {
      const x = d.clone().normalize(),
        z = n.clone().addScaledVector(x, -n.dot(x)).normalize(),
        y = V3().crossVectors(z, x);
      return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    },
    abb = (d0, n0, d1, n1) => basis(d1, n1).multiply(basis(d0, n0).invert());
  function greifArm(q, { ziel, hd, hp, w, pol }) {
    if (w <= 0) return;
    const e = q === 'L' ? 1 : -1,
      a = M.A[e > 0 ? 0 : 1],
      bU = B[BI['upperarm.' + q]],
      bL = B[BI['lowerarm.' + q]],
      bH = B[BI['wrist.' + q]],
      alt = [bU, bL, bH].map((b) => b.quaternion.clone());
    root.updateMatrixWorld(true);
    const iq = root.getWorldQuaternion(new THREE.Quaternion()).invert(),
      S = root.worldToLocal(bU.getWorldPosition(V3())),
      Z = root.worldToLocal(ziel.clone()),
      HD = hd.clone().applyQuaternion(iq).normalize(),
      HP = hp.clone().applyQuaternion(iq).normalize(),
      d1 = V3().subVectors(a[1], a[0]),
      d2 = V3().subVectors(a[2], a[1]),
      l1 = d1.length(),
      l2 = d2.length(),
      D = V3().subVectors(Z, S),
      l = Math.min(D.length(), (l1 + l2) * 0.995);
    D.normalize();
    const c = (l1 * l1 + l * l - l2 * l2) / (2 * l1 * l),
      h = l1 * Math.sqrt(Math.max(0, 1 - c * c)),
      P = pol ? pol.clone() : V3(e * 0.35, -1, -0.35);
    P.addScaledVector(D, -P.dot(D)).normalize();
    const u = D.clone()
        .multiplyScalar(l1 * c)
        .addScaledVector(P, h),
      v = D.clone().multiplyScalar(l).sub(u),
      n0 = V3().crossVectors(d1, V3(0, 0, 1)),
      n1 = V3().crossVectors(u, v);
    const QU = abb(d1, n0, u, n1);
    let QL = abb(d2, n0, v, n1);
    const [hr, pr] = HAND[cfg.sex]['v' + q].map((x) => V3(...x)),
      QH = abb(hr, pr, HD, HP);
    /* Unterarm dreht zur Hälfte mit der Hand mit */ const vn = v.clone().normalize(),
      p1 = pr.clone().applyQuaternion(QL),
      p2 = HP.clone();
    p1.addScaledVector(vn, -p1.dot(vn)).normalize();
    p2.addScaledVector(vn, -p2.dot(vn)).normalize();
    const tw = Math.atan2(V3().crossVectors(p1, p2).dot(vn), p1.dot(p2));
    QL.premultiply(new THREE.Quaternion().setFromAxisAngle(vn, tw * 0.55));
    const el = bU.parent.getWorldQuaternion(new THREE.Quaternion()).premultiply(iq);
    [bU, bL, bH].forEach((b, i) => gb?.find((x) => x[0] === b) || (gb = gb || []).push([b, alt[i]]));
    const q1 = el.invert().multiply(QU),
      q2 = QU.clone().invert().multiply(QL),
      q3 = QL.clone().invert().multiply(QH);
    bU.quaternion.slerp(q1, w);
    bL.quaternion.slerp(q2, w);
    bH.quaternion.slerp(q3, w);
    root.updateMatrixWorld(true);
  }
  /* Punkte am Körper in Weltkoordinaten: Mund, Wangen, Handflächen */
  const haut_ = (x, y) => {
      const b = teil('koerper', cfg.sex);
      let z = -9;
      for (let i = 0; i < b.n; i++)
        if (Math.abs(b.pos[i * 3] - x) < 0.009 && Math.abs(b.pos[i * 3 + 1] - y) < 0.009) z = Math.max(z, b.pos[i * 3 + 2]);
      return z;
    },
    PK = {},
    ort = (n) => {
      const f = M.f,
        key = cfg.sex + n;
      let q = PK[key];
      if (!q) {
        if (n === 'mund') {
          const y = M.top - 0.187 * f;
          q = ['head', 0, y, haut_(0, y)];
        } else if (n.startsWith('wange')) {
          const x = (n.endsWith('L') ? 1 : -1) * 0.044 * f,
            y = M.top - 0.168 * f;
          q = ['head', x, y, haut_(x, y)];
        } else {
          const S = n.slice(-1),
            a = M.A[S === 'L' ? 0 : 1],
            d = V3().subVectors(a[2], a[1]).normalize(),
            p = a[2].clone().addScaledVector(d, 0.075 * f);
          q = ['wrist.' + S, p.x, p.y, p.z];
        }
        PK[key] = q;
      }
      const j = MENSCH.joints[cfg.sex][BI[q[0]]],
        b = B[BI[q[0]]];
      b.updateWorldMatrix(true, false);
      return b.localToWorld(V3(q[1] - j[0], q[2] - j[1], q[3] - j[2]));
    };
  return {
    root,
    cfg,
    build,
    animate,
    ort,
    greifArm,
    /* Doppelgerät auf dem Rücken und Ort des Atemreglers (für den Tauchguide-Film) */
    zeug: (n) => gear.find((m) => m.userData.tg === n),
    ortMund: (v) => v.copy(ort('mund')),
    get hoehe() {
      return M.top;
    },
    get ry() {
      return MENSCH.joints[cfg.sex][0][1];
    },
  };
}
/* Ablauf des Frog Kicks: [Zeit, Hüfte beugen, Bein öffnen, Knie beugen, Unterschenkel nach aussen, Fuss ausdrehen, Fussspitze nach hinten] */
const FROSCH = [
    [0.0, 0.1, 0.05, 0.5, 0.02, 0.04, 1.68], // gleiten, Flossen zusammen
    [0.28, 0.12, 0.05, 0.56, 0.02, 0.04, 1.7],
    [0.52, 0.36, 0.16, 1.6, 0.06, 0.2, 1.68], // Fersen anziehen
    [0.62, 0.4, 0.34, 1.52, 0.24, 0.95, 1.7], // Flossen ausdrehen
    [0.72, 0.26, 0.42, 1.02, 0.56, 1.0, 1.52], // nach aussen und hinten drücken
    [0.8, 0.14, 0.28, 0.62, 0.36, 0.55, 1.6],
    [0.89, 0.09, 0.07, 0.47, 0.03, 0.06, 1.66], // Sohlen schliessen
  ],
  SCHWEBEN = [0.3, 0.13, 1.42, 0.08, 0.2, 1.7];
function froschzug(u, zug, o, t) {
  const n = FROSCH.length,
    P = (i) => {
      const j = ((i % n) + n) % n;
      return [FROSCH[j][0] + Math.floor(i / n), FROSCH[j]];
    };
  let i = 0;
  while (i < n - 1 && FROSCH[i + 1][0] <= u) i++;
  const [ta] = P(i - 1),
    [t0] = P(i),
    [t1] = P(i + 1),
    [tb] = P(i + 2),
    h = t1 - t0,
    s = (u - t0) / h;
  return SCHWEBEN.map((ruhe, c) => {
    const w = (j) => P(j)[1][c + 1],
      a = w(i),
      b = w(i + 1),
      da = ((b - w(i - 1)) / (t1 - ta)) * h,
      db = ((w(i + 2) - a) / (tb - t0)) * h,
      x = (2 * s ** 3 - 3 * s * s + 1) * a + (s ** 3 - 2 * s * s + s) * da + (3 * s * s - 2 * s ** 3) * b + (s ** 3 - s * s) * db,
      still = ruhe + (c === 2 ? 0.07 : 0.03) * Math.sin(t * 1.1 + c);
    /* an der Oberfläche steht man im Wasser: Knie weniger stark angezogen */
    return (still + (x - still) * zug) * (c === 2 ? 1 - 0.25 * o : 1);
  });
}
