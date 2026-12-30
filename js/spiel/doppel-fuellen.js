/* Doppelgerät füllen: Schlauch an der Füllstation nehmen, erste Stufe abschrauben, anschliessen, auf 230 bar füllen, zurückbauen */
const DOPPEL = { an: false };
{
  const { Y, ZR, FX } = FST,
    P = BANK.plaetze[1],
    satz = REGLER[1][1], // Schläuche und zweite Stufe an der ersten Stufe
    tank = P.tank,
    cr = std('#c4c9cb', { metalness: 0.85, roughness: 0.25 }),
    gu = std('#17191b', { roughness: 0.6 }),
    /* Kupplung am Schlauchende, Drehknopf schaut zum Taucher */
    kup = new THREE.Group();
  kup.add(mesh(box(0.035, 0.055, 0.04), cr, 0, 0, 0));
  const kn = mesh(cylG(0.02, 0.02, 0.045, 18), gu, 0, 0, -0.04);
  kn.rotation.x = Math.PI / 2;
  kup.add(kn, mesh(cylG(0.011, 0.011, 0.05, 14), cr, 0, -0.045, 0));
  world.add(kup);
  /* die abnehmbare erste Stufe als eigene Gruppe */
  tank.updateMatrixWorld(true);
  const teile = tank.children.filter((q) => q.userData.stufe === 1),
    stufe = new THREE.Group(),
    ventil = teile[0].getWorldPosition(V3());
  for (const q of teile) {
    const c = q.clone();
    c.position.copy(q.position).sub(teile[0].position);
    stufe.add(c);
  }
  stufe.position.copy(ventil);
  stufe.rotation.y = -Math.PI / 2;
  stufe.visible = false;
  world.add(stufe);
  const ablage = V3(BANK.x - 0.12, BANK.top + 0.024, 21.55),
    ANFANG = V3(FX - 0.38, Y + 1.0, ZR - 0.2),
    LANG = 2.75,
    A = [1.12, 22.8],
    B = [2.6, 22.08];
  /* Schlauch mit fester Länge: hängt durch und liegt am Boden auf */
  const schlauch = mesh(new THREE.BufferGeometry(), std('#121415', { roughness: 0.55 }));
  schlauch.frustumCulled = false;
  world.add(schlauch);
  const bau = () => {
    const E = kup.position,
      N = 26,
      pts = (d) => {
        const L = [];
        for (let i = 0; i <= N; i++) {
          const u = i / N,
            p = V3().lerpVectors(ANFANG, E, u),
            h = 4 * u * (1 - u);
          p.y = Math.max(Y + 0.012, p.y - d * h - 0.05 * Math.min(1, u * 8) * (1 - u));
          p.z -= 0.22 * h * Math.min(1, d);
          if (i === N) p.y -= 0.065;
          L.push(p);
        }
        return L;
      };
    let a = 0.02,
      b = 2.6,
      L;
    for (let k = 0; k < 12; k++) {
      const m = (a + b) / 2;
      L = pts(m);
      let l = 0;
      for (let i = 1; i <= N; i++) l += L[i].distanceTo(L[i - 1]);
      if (l < LANG) a = m;
      else b = m;
    }
    schlauch.geometry.dispose();
    schlauch.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L), 60, 0.0095, 8);
  };
  /* Zischen beim Füllen */
  let ton = null;
  const zisch = (g) => {
    const c = TON.ctx;
    if (!c || c.state !== 'running') return;
    if (!ton && g) {
      const b = c.createBuffer(1, c.sampleRate, c.sampleRate),
        d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const q = c.createBufferSource(),
        f = c.createBiquadFilter();
      ton = c.createGain();
      ton.gain.value = 0;
      q.buffer = b;
      q.loop = true;
      f.type = 'bandpass';
      f.frequency.value = 5200;
      f.Q.value = 0.8;
      q.connect(f).connect(ton).connect(c.destination);
      q.start();
    }
    if (ton) ton.gain.setTargetAtTime(g, c.currentTime, 0.12);
  };
  const ruhe = () => {
    kup.position.copy(FUELL.ruhe);
    kup.rotation.set(0, 0, 0);
    stufe.visible = false;
    stufe.position.copy(ventil);
    stufe.rotation.set(0, -Math.PI / 2, 0);
    teile.forEach((q) => (q.visible = true));
    satz.ruhe();
    FUELL.bar(0);
    zisch(0);
    bau();
  };
  ruhe();
  /* Ablauf: [Dauer, Name] */
  const PLAN = [
      [1.5, 'hin'],
      [1.1, 'greifen'],
      [0.7, 'loesen'],
      [1.9, 'tragen'],
      [2.0, 'schrauben'],
      [1.2, 'ablegen'],
      [1.3, 'anschliessen'],
      [9.5, 'fuellen'],
      [1.0, 'abnehmen'],
      [1.2, 'holen'],
      [1.8, 'montieren'],
      [1.9, 'zurueck'],
      [1.2, 'einhaengen'],
      [0.6, 'ende'],
    ],
    TEXT = {
      greifen: 'Schlauch von der Füllstation nehmen',
      schrauben: 'Erste Stufe abschrauben',
      anschliessen: 'Füllschlauch anschliessen',
      abnehmen: '230 bar. Zudrehen und entlüften',
      montieren: 'Erste Stufe wieder montieren',
      einhaengen: 'Schlauch zurück an die Füllstation',
    };
  let i = 0,
    s = 0,
    von = [0, 0, 0],
    kam = null,
    blick = null;
  const s0 = V3(),
    ruheR = V3(),
    /* rechte Hand trägt die Kupplung vor der Hüfte */
    trage = () => {
      const c = Math.cos(heading),
        e = Math.sin(heading);
      return V3(pos.x + e * 0.3 - c * 0.24, pos.y + me.hoehe * 0.6, pos.z + c * 0.3 + e * 0.24);
    },
    hand = (q, p, w, hd) =>
      me.greifArm(q, {
        ziel: p.clone().addScaledVector(hd, -0.1),
        hd,
        hp: q === 'L' ? V3(-Math.cos(heading), -0.25, Math.sin(heading)) : V3(Math.cos(heading), -0.25, -Math.sin(heading)),
        w: ss(0, 1, w),
        pol: V3(q === 'L' ? 0.4 : -0.4, -1, -0.3).applyAxisAngle(V3(0, 1, 0), heading),
      }),
    geh = ([x, z], u, h) => {
      const k = ss(0, 1, u),
        nx = von[0] + (x - von[0]) * k,
        nz = von[1] + (z - von[1]) * k,
        l = Math.hypot(nx - pos.x, nz - pos.z);
      const w = Math.hypot(x - von[0], z - von[1]);
      if (w > 0.25 && u < 0.78) heading += wrap(Math.atan2(x - von[0], z - von[1]) - heading) * 0.16;
      else heading += wrap(h - heading) * 0.14;
      pos.x = nx;
      pos.z = nz;
      return l;
    },
    HA = Math.atan2(FUELL.ruhe.x - A[0], FUELL.ruhe.z - A[1]),
    HB = Math.PI / 2;
  const beginn = (n) => {
    i = n;
    s = 0;
    von = [pos.x, pos.z, heading];
    s0.copy(stufe.position);
    ruheR.copy(kup.position);
    const name = PLAN[n][1];
    if (TEXT[name]) say(TEXT[name], PLAN[n][0] * 1000 + 900);
    if (name === 'schrauben') {
      teile.forEach((q) => (q.visible = false));
      stufe.visible = true;
      satz.los();
    }
  };
  DOPPEL.start = () => {
    if (DOPPEL.an || mode !== 'walk') return;
    if (BUDDY.an || !tank.visible)
      return say('Leg zuerst deine Ausrüstung an der Bank ab, dann füllen wir das Doppelgerät.', 4200);
    mode = 'fuell';
    DOPPEL.an = true;
    kam = null;
    stop();
    nik.tt = kumpel.tt = ICH.tt = 0;
    $('talk').className = 'off';
    ruhe();
    karte = 'fuellt';
    $('card').innerHTML = '<div><button data-dfuell="1">Überspringen</button></div>';
    $('card').hidden = false;
    beginn(0);
  };
  DOPPEL.ende = () => {
    if (!DOPPEL.an) return;
    DOPPEL.an = false;
    ruhe();
    me.cfg.geste = null;
    vel = 0;
    camY = null;
    karte = null;
    if (mode === 'fuell') mode = 'walk';
    yaw = heading;
  };
  $('card').addEventListener('click', (e) => {
    if (e.target.dataset.dfuell) {
      DOPPEL.ende();
      say('Das Doppelgerät hat 230 bar.', 2600);
    }
  });
  /* nach me.animate, vor dem Zeichnen */
  DOPPEL.tick = (dt) => {
    if (!DOPPEL.an) return;
    if (mode !== 'fuell') return DOPPEL.ende();
    s += dt;
    if (s >= PLAN[i][0]) {
      if (i === PLAN.length - 1) {
        DOPPEL.ende();
        say('Fertig! 230 bar im Doppelgerät, bereit zum Abtauchen.', 4200);
        return;
      }
      beginn(i + 1);
    }
    const [d, n] = PLAN[i],
      u = s / d,
      vor = V3(Math.sin(heading), 0, Math.cos(heading)),
      zurHB = V3(1, 0.05, 0).normalize(),
      runter = V3(vor.x, -0.8, vor.z).normalize();
    let l = 0,
      buck = 0,
      R = 0,
      L = 0;
    /* Gehen */
    if (n === 'hin') l = geh(A, u, HA);
    if (n === 'tragen') l = geh(B, u, HB);
    if (n === 'zurueck') l = geh(A, u, HA);
    vel += (Math.min(1.8, l / Math.max(dt, 0.001)) - vel) * (1 - Math.exp(-dt * 9));
    if (!['hin', 'tragen', 'zurueck'].includes(n))
      heading += wrap((n === 'greifen' || n === 'loesen' || n === 'einhaengen' || n === 'ende' ? HA : HB) - heading) * 0.2;
    pos.y += (tritt(pos.x, pos.z) - pos.y) * 0.3;
    /* Kupplung: am Haken, in der Hand oder am Ventil */
    const t_ = trage(),
      am = ventil.clone().add(V3(-0.005, 0, 0));
    let greif = null;
    if (n === 'greifen') {
      buck = ss(0, 0.7, u);
      R = ss(0.2, 0.8, u);
      greif = runter;
    } else if (n === 'loesen') {
      buck = 1 - ss(0, 0.9, u);
      R = 1;
      kup.position.lerpVectors(ruheR, t_, ss(0, 1, u));
      greif = V3().lerpVectors(runter, vor, u).normalize();
    } else if (['tragen', 'schrauben', 'ablegen', 'holen', 'montieren', 'zurueck'].includes(n)) {
      R = 1;
      kup.position.lerp(t_, 1 - Math.exp(-dt * 14));
      kup.rotation.y += (0.7 - kup.rotation.y) * 0.1;
      greif = vor;
    } else if (n === 'anschliessen') {
      R = 1;
      kup.position.lerpVectors(ruheR, am, ss(0, 0.55, u));
      kup.rotation.y += (Math.PI / 2 - kup.rotation.y) * 0.15;
      kn.rotation.y = u > 0.6 ? u * 14 : 0;
      greif = zurHB;
    } else if (n === 'fuellen') {
      kup.position.copy(am);
      kup.rotation.y = Math.PI / 2;
      R = 1 - ss(0.02, 0.1, u);
      greif = zurHB;
      const b = Math.min(230, Math.round((50 + 180 * ss(0.03, 0.97, u) ** 0.9) / 5) * 5);
      FUELL.bar(b);
      say('Füllt langsam … ' + b + ' bar', 700);
      zisch(0.028 * ss(0, 0.05, u) * (1 - ss(0.93, 1, u)));
    } else if (n === 'abnehmen') {
      zisch(u < 0.45 ? 0.06 * (1 - u / 0.45) : 0);
      R = ss(0, 0.35, u);
      kn.rotation.y = -u * 14;
      kup.position.lerpVectors(am, t_, ss(0.5, 1, u));
      if (u > 0.5) FUELL.bar(0);
      greif = zurHB;
    } else if (n === 'einhaengen') {
      buck = Math.sin(Math.min(1, u) * Math.PI);
      R = 1 - ss(0.75, 1, u);
      kup.position.lerpVectors(ruheR, FUELL.ruhe, ss(0, 0.5, u));
      kup.rotation.y *= 0.85;
      greif = runter;
    }
    /* erste Stufe mit der linken Hand */
    if (n === 'schrauben') {
      L = ss(0, 0.25, u);
      const w = ss(0.25, 1, u);
      stufe.rotation.x = Math.sin(w * 22) * 0.35;
      stufe.position.copy(ventil).add(V3(-0.035 * w, 0, 0));
    } else if (n === 'ablegen') {
      L = 1 - ss(0.75, 1, u);
      stufe.rotation.x *= 0.8;
      stufe.position.lerpVectors(s0, ablage, ss(0, 0.7, u));
      stufe.position.x -= 0.14 * Math.sin(Math.min(1, u / 0.7) * Math.PI);
    } else if (n === 'holen') {
      L = ss(0, 0.35, u);
      stufe.position.lerpVectors(s0, ventil, ss(0.4, 1, u));
      stufe.position.x -= 0.12 * Math.sin(ss(0.4, 1, u) * Math.PI);
    } else if (n === 'montieren') {
      L = 1 - ss(0.85, 1, u);
      stufe.position.copy(ventil);
      stufe.rotation.x = Math.sin(u * 18) * 0.35 * (1 - u);
    }
    if (stufe.visible) satz.folge(stufe.position, dt);
    me.cfg.geste = {
      w: 1,
      hand: { griff: Math.max(R, L) },
      spine05: [0.42 * buck, 0, 0],
      spine03: [0.38 * buck, 0, 0],
      spine01: [0.25 * buck, 0, 0],
      head: [n === 'fuellen' ? 0.05 : 0.18, 0, 0],
    };
    /* Knie beugen beim Schlauch unten */
    if (L > 0) hand('L', stufe.position, L, zurHB);
    if (R > 0 && greif) hand('R', kup.position, R, greif);
    bau();
  };
  DOPPEL.kamera = (dt) => {
    if (!DOPPEL.an) return;
    const unten = ['hin', 'greifen', 'loesen', 'zurueck', 'einhaengen', 'ende'].includes(PLAN[i][1]),
      w = wide() ? 0 : 1,
      z = unten ? V3(0.72, Y + 1.85, 21.35 - 0.4 * w) : V3(2.62 - 0.1 * w, Y + 1.82, 20.75 - 0.25 * w),
      b = unten ? V3(1.0, Y + 0.85, 23.1) : V3(2.92, Y + 1.4 - 0.1 * w, 22.1),
      k = kam ? 1 - Math.exp(-dt * 2.2) : 1;
    kam = kam ? kam.lerp(z, k) : z;
    blick = blick && k < 1 ? blick.lerp(b, k) : b;
    cam.position.copy(kam);
    cam.lookAt(blick);
  };
}
