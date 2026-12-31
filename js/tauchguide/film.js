/* Der Film: anziehen, Doppelgerät anlegen, abtauchen, zurückkommen */
const FILM = { an: false };
{
  /* pa = wer mitkommt (Nik oder dein Buddy), dn = derselbe im Trocki, art = 'guide' oder 'ruesten' */
  let R_, ich, dn, pa, art, key, sz, i, s, bild, alles, kam, blick, atem;
  const C = V3(0, 0, 0),
    T_ = V3(0, 0, -1),
    A = V3(0, 0, 0),
    B_ = V3(0, 0, 0),
    Q_ = new THREE.Quaternion(),
    Q = V3(0, 0, 0),
    N = V3(0, 0, -1),
    HOCH = V3(0, 1, 0),
    boden = tritt,
    GURT = GERAET.gurt,
    LAND = GERAET.land,
    VOLL = GERAET.voll,
    text = (x) => {
      x = x.replace(/(\d) m\b/g, '$1\u00a0m');
      if ($('ftext').textContent !== x) $('ftext').textContent = x;
    },
    hin = (f, x, z, h, y) => {
      f.root.position.set(x, y ?? boden(x, z), z);
      f.root.rotation.set(0, h, 0);
    },
    ruhe = (...F) =>
      F.forEach((f) => {
        for (let k = 0; k < 16; k++) f.animate(0.05, t, 0, f.taucht);
      }),
    zeige = (...F) => [me, nik, kumpel, ich, dn].forEach((f) => (f.root.visible = F.includes(f) || (f === nik && f !== pa))),
    zeug = (z) => {
      for (const f of [ich, dn]) {
        f.cfg.zeig = z;
        f.cfg.nass = z === VOLL;
      }
    },
    nass = (an) => {
      for (const f of [ich, dn]) {
        f.taucht = an;
        f.cfg.ob = an ? 1 : 0;
      }
    },
    schau = (x, y, z, a, b, c) => {
      kam.set(x, y, z);
      blick.set(a, b, c);
    },
    breit = () => (wide() ? 1 : 1.35);
  /* Plätze: vor der Station (V) und an der Rüstbank (B: Rücken an der Bank, D: vor der Bank) */
  const V1 = 2.3,
    V2 = 1.3,
    ZV = 21.2,
    XT = (V1 + V2) / 2,
    BX = BANK.x - 0.27,
    DX = BX - 0.55,
    [Z1, Z2] = BANK.z,
    platz = () => [
      [ich, Z1, BANK.plaetze[0]],
      [dn, Z2, BANK.plaetze[1]],
    ];
  /* Szenen: d = Dauer, an = beim Schnitt, los(u, dt) = pro Bild, u von 0 bis 1 */
  /* Zusatzausrüstung: [Name, Lage auf der Bank x, z, Hand, Untertitel]. Blick zur Bank: links ist -z */
  const PACK = 9.6,
    ZUSATZ = [
      ['reserve', -0.09, -0.12, 'L', 'Ersatzlampe oben rechts an den Gurt.'],
      ['emaske', 0.0, -0.02, 'L', 'Ersatzmaske in die linke Beintasche.'],
      ['tafel', -0.08, 0.08, 'R', 'Schreibtafel in die rechte Beintasche.'],
      ['boje', -0.07, 0.2, 'R', 'Und die Boje dazu.'],
    ];
  const szenen = () => [
    {
      d: 3.4,
      an() {
        zeige(me, pa);
        nass(false);
        me.cfg.nass = false;
        BANK.voll();
        text(pa.name + ': Zuerst ziehen wir den Trocki an.');
        hin(me, V1, ZV, Math.PI + 0.55);
        hin(pa, V2, ZV, Math.PI - 0.55);
        ruhe(me, pa);
      },
      los(u, dt) {
        const w = ss(0.05, 0.25, u) * (1 - ss(0.75, 0.95, u));
        pa.cfg.geste = { w, R: [0.5 + 0.06 * Math.sin(t * 6), 0.1, 1.3, 0.4, 0.8], head: [0.03, 0.25, 0] };
        me.animate(dt, t, 0, false);
        pa.animate(dt, t, 0, false);
        schau(XT + 0.5 - 0.35 * u, Y0 + 1.55, ZV - 3.4 * breit(), XT, Y0 + 1.12, ZV);
      },
    },
    {
      /* Drehung, in der Mitte sitzt der Trocki */
      d: 2.2,
      an() {
        pa.cfg.geste = null;
        zeug([]);
        hin(ich, V1, ZV, Math.PI);
        hin(dn, V2, ZV, Math.PI);
        ruhe(ich, dn);
      },
      los(u, dt) {
        const F = [
          [me, ich, V1, 0, 0.55],
          [pa, dn, V2, 0.1, -0.55],
        ];
        for (const [a, b, x, o, h] of F) {
          const v = ss(o, o + 0.85, u),
            um = v > 0.5,
            f = um ? b : a;
          a.root.visible = !um;
          b.root.visible = um;
          hin(f, x, ZV, Math.PI + h * (1 - v) + v * Math.PI * 2);
          f.animate(dt, t, 0, false);
        }
        schau(XT + 0.15, Y0 + 1.5, ZV - 3.4 * breit(), XT, Y0 + 1.1, ZV);
      },
    },
    {
      /* Doppelgerät: rückwärts an die Bank, in die Gurten, aufstehen */
      d: 5.4,
      an() {
        zeige(ich, dn);
        zeug([]);
        BANK.voll();
        text('Jetzt anrödeln: rückwärts an die Bank und ins Doppel 12.');
      },
      los(u, dt) {
        const rueck = ss(0.02, 0.28, u),
          vor = ss(0.72, 0.96, u),
          arm = ss(0.2, 0.36, u) * (1 - ss(0.46, 0.58, u)),
          zu = ss(0.5, 0.6, u) * (1 - ss(0.8, 0.9, u)),
          dran = u > 0.62;
        /* die Schläuche hängen vor dem Gerät: weg, sobald der Taucher davorsteht */
        REGLER.forEach((q) => [-1, 1].forEach((e) => (q[e].gruppe.visible = u < 0.17)));
        for (const [f, z, P] of platz()) {
          hin(f, DX + (BX - DX) * (rueck - vor), z, -Math.PI / 2);
          P.tank.visible = !dran;
          f.cfg.zeig = dran ? GURT : u > 0.47 ? ['gurt'] : [];
          f.cfg.geste =
            arm >= zu
              ? { w: arm, L: [-0.45, 0.34, 0.95, 0.2], R: [-0.45, 0.34, 0.95, 0.2], spine03: [0.08, 0, 0], head: [0.05, 0, 0] }
              : { w: zu, L: [0.3, 0.02, 1.45, 0.75], R: [0.3, 0.02, 1.45, 0.75], head: [0.3, 0, 0], neck: [0.12, 0, 0] };
          f.cfg.rueck = u < 0.4;
          f.animate(dt, t, u > 0.04 && u < 0.26 ? 0.45 : u > 0.74 && u < 0.94 ? 0.5 : 0, false);
          /* beim Aufstehen hebt sich das Gerät von der Bank auf den Rücken */
          const h = ss(0.5, 0.62, u);
          if (h > 0 && !dran) {
            const q = f.zeug('tank');
            q.updateWorldMatrix(true, false);
            P.tank.position.lerpVectors(P.tank.userData.p, q.getWorldPosition(A), h);
          }
        }
        const D = 2.75 * breit();
        schau(2.6 - D * 0.62, Y0 + 1.6, 21.6 - D * 0.78, 2.75, Y0 + 1.08, 21.6);
      },
    },
    {
      /* Lampe, Computer und Maske liegen auf der Bank bereit */
      d: 8 + PACK,
      an() {
        zeug([...GURT, 'kopf']);
        for (const [f, z, P] of platz()) {
          /* die Zusatzausrüstung liegt jetzt griffbereit oben, wo vorher das Doppelgerät stand */
          for (const [k, dx, dz] of ZUSATZ) {
            P[k].position.set(BANK.x + dx, BANK.top + P[k].userData.p.y - BANK.fach, z + dz);
            P[k].userData.o = P[k].position.clone();
          }
          P.tank.visible = false;
          f.cfg.geste = null;
          f.cfg.rueck = false;
          hin(f, DX + 0.12, z, Math.PI / 2);
        }
        ruhe(ich, dn);
      },
      los(u0, dt) {
        /* zuerst Lampe und Computer, dann die Zusatzausrüstung (PACK Sekunden), zum Schluss die Maske */
        const T = u0 * (8 + PACK),
          T1 = 3.75,
          u = Math.min(1, (T < T1 ? T : Math.max(T1, T - PACK)) / 6.4),
          pk = clamp((T - T1) / PACK) * ZUSATZ.length,
          pi = Math.min(ZUSATZ.length - 1, Math.floor(pk));
        text(
          u < 0.36
            ? 'Lampe auf die Hand.'
            : T < T1
              ? 'Tauchcomputer ans Handgelenk.'
              : T < T1 + PACK
                ? ZUSATZ[pi][4]
                : 'Und die Maske.',
        );
        for (const [f, z, P] of platz()) {
          const v = clamp(u + (f === dn ? 0.03 : 0)),
            la = v > 0.25,
            co = v > 0.5,
            ms = ss(0.72, 0.88, v),
            fertig = ms >= 1;
          f.cfg.zeig = [...GURT, 'kopf', ...(la ? ['lampe'] : []), ...(co ? ['rechner'] : []), ...(fertig ? ['maske'] : [])];
          ZUSATZ.forEach(([k], j) => {
            const drin = pk > j + 0.8;
            if (drin) f.cfg.zeig.push(k);
            P[k].visible = !drin;
          });
          P.lampe.visible = !la;
          P.rechner.visible = !co;
          P.maske.visible = !fertig;
          const bueck = Math.max(
            ss(0.06, 0.2, v) * (1 - ss(0.28, 0.34, v)),
            ss(0.36, 0.46, v) * (1 - ss(0.52, 0.58, v)),
            ss(0.6, 0.68, v) * (1 - ss(0.74, 0.84, v)),
          );
          const w_ = T > T1 && T < T1 + PACK ? clamp(pk - pi) : 0,
            [zk, , , seite] = ZUSATZ[pi],
            unten = zk !== 'reserve' ? ss(0.42, 0.7, w_) * (1 - ss(0.86, 1, w_)) : 0,
            tisch = ss(0.02, 0.2, w_) * (1 - ss(0.3, 0.45, w_)),
            bk = Math.max(bueck, tisch, unten * 0.9);
          f.cfg.geste = {
            w: 1,
            spine05: [0.08 * bk + 0.12 * unten, 0, 0],
            spine03: [0.14 * bk + 0.1 * unten, 0, 0],
            head: [0.3 * Math.max(bk, w_ > 0 ? 0.6 : 0), unten * (seite === 'L' ? 0.35 : -0.35), 0],
          };
          hin(f, DX + 0.12, z, Math.PI / 2);
          f.animate(dt, t, 0, false);
          /* Maske wandert mit den Händen vom Tisch zum Gesicht */
          if (v > 0.6 && !fertig) {
            const q = f.zeug('maske');
            q.updateWorldMatrix(true, false);
            q.matrixWorld.decompose(A, Q_, B_);
            P.maske.position.lerpVectors(P.maske.userData.p, A, ms);
            P.maske.position.x += Math.sin(ms * Math.PI) * 0.1;
            P.maske.quaternion.copy(P.maske.userData.q).slerp(Q_, ms);
          }
          const greif = (s_, ziel, w, dz = 0) =>
            w > 0 &&
            f.greifArm(s_, {
              ziel: ziel.clone().add(V3(-0.09, 0.05, dz)),
              hd: V3(1, -0.45, -Math.sign(dz) * 0.35),
              hp: V3(-0.4, -1, -Math.sign(dz) * 0.8),
              w,
            });
          /* Zusatzausrüstung vom Tisch an den Gurt oder in die Beintasche */
          if (w_ > 0) {
            const q = f.zeug(zk),
              c = ss(0.3, 0.78, w_);
            q.updateWorldMatrix(true, false);
            q.matrixWorld.decompose(A, Q_, B_);
            const auf = zk === 'reserve' ? 0 : 0.13 * (1 - ss(0.7, 0.8, w_));
            P[zk].position.lerpVectors(P[zk].userData.o, A.add(V3(0, auf, 0)), c);
            P[zk].position.y += 0.1 * Math.sin(c * Math.PI);
            P[zk].quaternion.copy(P[zk].userData.q).slerp(Q_, c);
            const o = P[zk].position,
              e = seite === 'L' ? -1 : 1,
              am = zk === 'reserve' ? V3(-0.35, 0.1, 1) : V3(0.15, -1, 0),
              hd = V3(1, -0.45, 0).lerp(am, c).normalize();
            f.greifArm(seite, {
              ziel: o.clone().addScaledVector(hd, -0.1),
              hd,
              hp:
                zk === 'reserve'
                  ? V3(-1, 0, -0.2)
                  : V3(-0.4, -1, 0)
                      .lerp(V3(0, 0, -e), c)
                      .normalize(),
              w: ss(0.03, 0.22, w_) * (1 - ss(0.84, 0.99, w_)),
            });
          }
          /* Blick zur Bank (+x): links ist -z */
          const m_ = ss(0.6, 0.7, v) * (1 - ss(0.88, 0.97, v));
          greif('L', P.lampe.userData.p, ss(0.08, 0.22, v) * (1 - ss(0.27, 0.36, v)));
          greif('L', P.maske.position, m_, -0.085);
          greif('R', P.rechner.userData.p, ss(0.37, 0.48, v) * (1 - ss(0.52, 0.6, v)));
          greif('R', P.maske.position, m_, 0.085);
        }
        const D = 2.45 * breit();
        /* vom Kopfende der Bank her, sonst steht die Holzwand im Bild */
        schau(3.3, Y0 + 1.85, 21.5 - D * (0.74 - 0.08 * u), 2.72, Y0 + 1.12, 21.7);
        /* Zusatzausrüstung aus der Nähe: Gurt von vorne, linke Tasche bei dir, rechte Tasche beim Buddy */
        if (T > T1 && T < T1 + PACK) {
          const w = wide() ? 0 : 1;
          if (pi === 0) schau(3.24, Y0 + 1.75, Z1 - 0.62 - 0.35 * w, DX + 0.12, Y0 + 1.42 - 0.05 * w, Z1);
          else if (pi === 1) schau(DX + 0.05, Y0 + 1.5, Z1 - 1.45 - 0.6 * w, DX + 0.3, Y0 + 1.12, Z1);
          else schau(DX + 0.5, Y0 + 1.6, Z2 + 0.92, DX + 0.12, Y0 + 1.0, Z2);
        }
        /* zum Schluss die 5bar-Maske aus der Nähe */
        if (T - PACK > 6.48) {
          const y = boden(DX, Z1) + ich.hoehe - 0.13;
          schau(DX + 0.12 + 0.52 * breit(), y + 0.05, Z1 - 0.24 + ((T - PACK - 6.48) / 8) * 0.6, DX + 0.14, y - 0.03, Z1);
        }
      },
    },
    {
      /* Buddycheck gleich bei der Füllstation, immer nach dem Anrödeln */
      d: 9.6,
      an() {
        zeige(ich, dn);
        zeug(VOLL);
        for (const f of [ich, dn]) f.cfg.geste = null;
        hin(ich, XT + 0.4, ZV, -Math.PI / 2);
        hin(dn, XT - 0.4, ZV, Math.PI / 2);
        ruhe(ich, dn);
      },
      los(u, dt) {
        text(
          u < 0.34
            ? 'Buddycheck: Trocki zu, Inflator angeschlossen, Gurten sitzen.'
            : u < 0.67
              ? 'Ventile offen, 200 bar, beide Regler atmen gut.'
              : 'Lampen, Computer, Ersatzmaske, Tafel, Boje. Alles ok!',
        );
        const a = ss(0.03, 0.11, u) * (1 - ss(0.27, 0.34, u)),
          b = ss(0.37, 0.45, u) * (1 - ss(0.6, 0.67, u)),
          c = ss(0.7, 0.77, u) * (1 - ss(0.94, 1, u)),
          nick = 0.08 * Math.sin(u * 60) * c,
          y = boden(XT, ZV);
        for (const [f, h] of [
          [ich, -Math.PI / 2],
          [dn, Math.PI / 2],
        ]) {
          f.cfg.geste =
            c > 0
              ? { w: c, R: [0.72, 0.06, 1.7, 0.2, 0.7], head: [0.04 + nick, 0, 0] }
              : { w: Math.max(a, b), head: [0.24, 0, 0], neck: [0.08, 0, 0] };
          hin(f, f === ich ? XT + 0.4 : XT - 0.4, ZV, h);
          f.animate(dt, t + (f === dn ? 2 : 0), 0, false);
        }
        /* zuerst prüft der Buddy den Inflator auf der Brust, dann schaust du nach seinen Ventilen */
        const kl = Math.sin(u * 45) * 0.012;
        dn.greifArm('R', {
          ziel: V3(XT + 0.4 - 0.2, y + ich.hoehe * 0.735 + kl, ZV - 0.02),
          hd: V3(1, 0.1, 0.1),
          hp: V3(0.1, -0.5, 1),
          w: a,
        });
        dn.greifArm('L', {
          ziel: V3(XT + 0.4 - 0.14, y + ich.hoehe * 0.6, ZV - 0.17),
          hd: V3(1, 0.05, 0),
          hp: V3(0, 0, 1),
          w: a * ss(0.13, 0.2, u),
        });
        ich.greifArm('R', {
          ziel: V3(XT - 0.4 - 0.08, y + dn.hoehe * 0.845 + kl, ZV + 0.19),
          hd: V3(-1, 0.1, 0),
          hp: V3(0, -1, -0.2),
          w: b,
        });
        ich.greifArm('L', {
          ziel: V3(XT - 0.4 + 0.19, y + dn.hoehe * 0.73, ZV - 0.03),
          hd: V3(-1, 0.1, 0),
          hp: V3(0, 0, 1),
          w: b * ss(0.5, 0.56, u),
        });
        const D = 2.35 * breit();
        schau(XT + 0.55 - 0.9 * u, y + 1.5, ZV - D, XT, y + 1.18, ZV);
      },
    },
    {
      d: 4.6,
      an() {
        for (const f of [ich, dn]) {
          f.cfg.geste = null;
          f.cfg.rueck = false;
        }
        zeug(LAND);
        text('Zum Einstieg, gleich gegenüber.');
      },
      los(u, dt) {
        const ax = 2.1 - 2.7 * u,
          az = 18.9 - 6.3 * u,
          h = Math.atan2(-2.7, -6.3),
          sx = Math.cos(h) * 0.48,
          sz_ = -Math.sin(h) * 0.48;
        hin(ich, ax + sx, az + sz_, h);
        hin(dn, ax - sx, az - sz_, h);
        ich.animate(dt, t, 1.49, false);
        dn.animate(dt, t, 1.49, false);
        const y = ground(ax, az),
          D = 3.9 * breit();
        schau(ax + Math.sin(h) * D - 0.9, y + 1.5, az + Math.cos(h) * D, ax, y + 1.12, az);
      },
    },
    {
      d: 4.8,
      an() {
        ich.cfg.geste = dn.cfg.geste = null;
        zeug(VOLL);
        text('Über die Stufen ins Wasser, 6 Grad.');
        hin(ich, -1.45, 1.4, Math.PI);
        hin(dn, -2.5, 1.1, Math.PI);
        ruhe(ich, dn);
      },
      los(u, dt) {
        const z = 1.4 - 5 * u;
        hin(ich, -1.45, z, Math.PI);
        hin(dn, -2.5, z - 0.35, Math.PI);
        ich.animate(dt, t, 1.0, false);
        dn.animate(dt, t, 1.0, false);
        C.set(-2, ground(-2, z), z);
        schau(-1.2, 2.5 - 0.3 * u, 6.0 - 1.9 * u, -2, C.y + 1.05, z);
      },
    },
    {
      d: 3.2,
      an() {
        zeug(VOLL);
        nass(true);
        text('Zeichen geben, Luft aus dem Trocki, abtauchen.');
        T_.set(0, 0, -1);
        paar(0, 0.01, true);
        ruhe(ich, dn);
      },
      los(u, dt) {
        paar(-1.2 * (1 - u), dt, true);
        schau(C.x + 2.6, 0.62, C.z - 3.1 * breit(), C.x, 0.02, C.z);
      },
    },
    {
      d: R_.dauer / R_.tempo,
      an() {
        zeug(VOLL);
        bild = null;
      },
      los(u, dt) {
        const z = u * R_.dauer,
          T0 = R_.texte.filter((q) => q[0] <= z).pop();
        text(T0[1]);
        paar(z, dt);
        for (const [a, b, w] of R_.zeigt) {
          const g = ss(a, a + 0.9, z) * (1 - ss(b - 0.7, b, z));
          if (g > 0) {
            const p = spots.find((q) => q.id === w).p.clone();
            if (w === 'hecht') p.copy(pikes[1].m.position);
            zeigHin(p, g);
          }
        }
        /* Nik hält die Lampe an den Lichtleiter: vom ersten bis zum letzten Eintrag */
        if (R_.licht.length) {
          const a = R_.licht[0][0],
            b = R_.licht[R_.licht.length - 1][1],
            g = ss(a, a + 1.4, z) * (1 - ss(b - 0.1, b + 1, z));
          if (g > 0) {
            dn.root.position.lerp(LWL.platz, g);
            dn.root.rotation.y += wrap(LWL.richtung - dn.root.rotation.y) * g;
            dn.root.rotation.x *= 1 - g;
            lampeAnsKabel(dn, g);
          }
          LWL.licht = g > 0.93 ? 1 : 0;
          LWL.nacht = R_.licht.some((q) => q[2] === 'nacht' && z > q[0] && z < q[1]);
        }
        kameraWasser(R_.bilder.filter((q) => q[0] <= z).pop(), dt);
      },
    },
    {
      d: 2.4,
      an() {
        text('Wieder oben. Alles ok!');
      },
      los(u, dt) {
        paar(R_.dauer + 1.6 * u, dt, true);
        schau(C.x + 1.6, 0.75, C.z + 3 * breit(), C.x, 0.05, C.z);
      },
    },
    {
      d: 4.8,
      an() {
        nass(false);
        zeug(VOLL);
        text(R_.name + ': ' + R_.tief + ' m maximale Tiefe.');
        hin(ich, -1.45, -2.8, 0);
        hin(dn, -2.5, -2.5, 0);
        ruhe(ich, dn);
      },
      los(u, dt) {
        const z = -2.8 + 5 * u;
        hin(ich, -1.45, z, 0);
        hin(dn, -2.5, z + 0.35, 0);
        ich.animate(dt, t, 1.0, false);
        dn.animate(dt, t, 1.0, false);
        C.set(-2, ground(-2, z), z);
        schau(-0.9, 2.75 + 0.7 * u, 3.9 + 2.6 * u, -2, C.y + 1.1, z);
      },
    },
  ];
  /* Beide Taucher auf dem Weg: Nik vorne, du schräg dahinter */
  const paar = (z, dt, oben) => {
    const r = R_;
    routenOrt(r, z, C);
    if (oben) {
      C.z += (z < 0 ? -z * 0.9 : 0) + (z > r.dauer ? (z - r.dauer) * 0.6 : 0);
      C.y = -0.26 * ich.hoehe;
    }
    routenOrt(r, z + 0.5, A);
    routenOrt(r, z - 0.5, B_);
    A.sub(B_);
    const vy = A.y;
    A.y = 0;
    const v = oben ? 0.5 : A.length();
    if (oben) A.set(0, 0, z > r.dauer ? 1 : -1);
    /* Richtung über den Winkel nachführen, damit auch eine Kehrtwende weich ist */
    let h = Math.atan2(T_.x, T_.z);
    if (v > 0.12) h += clamp(wrap(Math.atan2(A.x, A.z) - h) * 2.2 * Math.min(1, v * 1.6), -1.3, 1.3) * dt;
    T_.set(Math.sin(h), 0, Math.cos(h));
    const nk = oben ? 0 : clamp(Math.atan2(-vy, Math.max(0.5, v)), -0.6, 0.75);
    dn.nk = (dn.nk || 0) + (nk - (dn.nk || 0)) * (1 - Math.exp(-dt * 2));
    for (const [f, a, b, p] of [
      [dn, 0.55, -0.62, 0],
      [ich, -0.6, 0.62, 2],
    ]) {
      const x = C.x + T_.x * a + T_.z * b,
        z_ = C.z + T_.z * a - T_.x * b,
        o = -0.26 * f.hoehe;
      let y = (oben ? o : C.y) + Math.sin(t * 0.9 + p) * 0.05 - dn.nk * a * 0.8 * (oben ? 0 : 1);
      y = Math.min(o, Math.max(-r.tief, ground(x, z_) + 0.75, y));
      f.root.position.set(x, y, z_);
      f.cfg.ob = ss(o - 0.85, o - 0.1, y);
      f.root.rotation.set(dn.nk * (1 - f.cfg.ob), h, 0, 'YXZ');
      f.animate(dt, t + p, Math.min(1, v / 1.8), true);
    }
    atme(dt);
  };
  const zeigHin = (p, w) => {
    const o = dn.root.position,
      d = p.sub(o).normalize(),
      z = V3(o.x, o.y + 0.05, o.z)
        .addScaledVector(T_, 0.45)
        .addScaledVector(d, 0.6);
    /* zeigt mit dem Arm, der näher liegt */
    dn.root.updateMatrixWorld(true);
    const li = d.x * T_.z - d.z * T_.x > 0;
    dn.greifArm(li ? 'L' : 'R', { ziel: z, hd: d, hp: V3(0, -1, 0), w, pol: V3(li ? 0.4 : -0.4, 0.2, -1) });
  };
  const atme = (dt) => {
    atem -= dt;
    if (atem > 0) return;
    atem = Math.random() < 0.72 ? 0.07 : 0.7;
    for (const f of [ich, dn])
      if (f.cfg.ob < 0.3) {
        const b = bubs.find((q) => !q.visible);
        if (!b) return;
        b.visible = true;
        f.ortMund(b.position);
        b.position.x += (Math.random() - 0.5) * 0.12;
        b.position.z += (Math.random() - 0.5) * 0.12;
        b.scale.setScalar(0.4 + Math.random() * 0.9);
      }
  };
  /* Kamera unter Wasser: Einstellung bleibt weich am Paar, Wechsel ist ein Schnitt */
  const kameraWasser = (q, dt) => {
    if (q[1] === 'licht') {
      /* Taucher, Dose, Kabel und Baum zusammen im Bild */
      bild = q[0];
      Q.copy(LWL.dose);
      kam.set(Q.x + 1.2, Q.y + 2.3 + Math.sin(t * 0.3) * 0.1, Q.z - (wide() ? 7.4 : 11));
      blick.set(Q.x + 1.7, Q.y + 1.5, Q.z);
      return;
    }
    const D = 4 * (wide() ? 1 : 1.32),
      neu = bild !== q[0];
    bild = q[0];
    /* an der Steilwand schaut die Kamera von der offenen Seite auf den Fels */
    if (q[2] === 'wand') N.set(-0.72, 0, -0.69);
    else N.set(0, 0, -1);
    const z = {
      hinten: () =>
        A.copy(C)
          .addScaledVector(T_, -D * 0.95)
          .addScaledVector(N, 1.3)
          .addScaledVector(HOCH, 1.2),
      vorne: () =>
        A.copy(C)
          .addScaledVector(T_, D * 0.9)
          .addScaledVector(N, 1.5)
          .addScaledVector(HOCH, 0.35),
      seite: () =>
        A.copy(C)
          .addScaledVector(N, D * 1.05)
          .addScaledVector(T_, 0.5)
          .addScaledVector(HOCH, 0.45),
      unten: () =>
        A.copy(C)
          .addScaledVector(N, D * 0.75)
          .addScaledVector(T_, 1.4)
          .addScaledVector(HOCH, -2),
      oben: () =>
        A.copy(C)
          .addScaledVector(HOCH, D * 0.8)
          .addScaledVector(N, D * 0.65)
          .addScaledVector(T_, -1),
      /* zu einem Ort hin: das Paar vorne, das Ziel dahinter */
      zu: () => {
        Q.copy(spots.find((x) => x.id === q[2]).p);
        return A.copy(C)
          .addScaledVector(B_.copy(C).sub(Q).setY(0).normalize(), D * 0.8)
          .addScaledVector(N, D * 0.35)
          .addScaledVector(HOCH, 0.9);
      },
      /* grosse Übersicht von der offenen Seite: die Taucher klein vor dem Abgrund */
      weit: () =>
        A.copy(C)
          .addScaledVector(N, wide() ? 8.5 : 10.5)
          .addScaledVector(HOCH, -1.8),
      /* Nahaufnahme eines Tiers: [.., Name, x, y, z Abstand] */
      nah: () => {
        Q.copy(q[2] === 'jung' ? JUNG : spots.find((x) => x.id === q[2]).p);
        if (q[2] === 'trusch') {
          const w = spots.find((x) => x.id === 'trusch').vor;
          return A.copy(Q)
            .addScaledVector(w, wide() ? 1.9 : 2.3)
            .add(V3(w.z * Math.sin(t * 0.3) * 0.25, 0.62, -w.x * Math.sin(t * 0.3) * 0.25));
        }
        return A.set(q[3] + Math.sin(t * 0.4) * 0.12, q[4], q[5]).add(Q);
      },
    }[q[1]]();
    B_.copy(C);
    if (q[1] === 'zu') B_.lerp(Q, 0.45);
    if (q[1] === 'nah') {
      kam.copy(z);
      kam.y = Math.min(-0.35, Math.max(kam.y, ground(kam.x, kam.z) + 0.35));
      blick.copy(Q);
      blick.x += q[6] || 0; // Blick seitlich versetzt
      return;
    }
    if (q[1] === 'weit') B_.y -= 1.2;
    /* nicht im Grund und nicht über der Oberfläche */
    for (let k = 1; k <= 6; k++) {
      const f = k / 6,
        g = ground(C.x + (z.x - C.x) * f, C.z + (z.z - C.z) * f) + 0.55;
      z.y = Math.max(z.y, C.y + (g - C.y) / f);
    }
    if (C.y < -1.1) z.y = Math.min(z.y, -0.35);
    else z.y = kam.y > 0 && !neu ? Math.max(z.y, 0.35) : Math.min(z.y, -0.35);
    const g = neu ? 1 : 1 - Math.exp(-dt * 2.6);
    kam.lerp(z, g);
    blick.lerp(B_, neu ? 1 : 1 - Math.exp(-dt * 5));
  };
  const schnitt = (n) => {
    i = n;
    s = 0;
    sz[i].an();
  };
  /* Taucher im Trocki: deine Figur und wer mitkommt */
  const taucher = (p) => {
    pa = p;
    const deiner = fitNow().anzug || 'tro1',
      k = JSON.stringify([save.sex, save.skin, save.bart, lookNow(), deiner, p.name, p.cfg.sex]);
    if (k !== key) {
      key = k;
      for (const f of [ich, dn]) if (f) world.remove(f.root);
      ich = makeFigure({ sex: save.sex, skin: save.skin, bart: save.bart, ...lookNow(), fit: { anzug: deiner } });
      dn = makeFigure({
        sex: p.cfg.sex,
        skin: p.cfg.skin,
        hair: p.cfg.hair,
        style: p.cfg.style,
        bart: p.cfg.bart,
        fit: { anzug: deiner === 'tro2' ? 'tro1' : 'tro2' },
      });
      ich.cfg.schritt = (v) => TON.schritt(v);
      dn.cfg.schritt = (v) => TON.schritt(v, 0.5);
      world.add(ich.root, dn.root);
    }
    dn.nk = 0;
    nass(false);
    zeug([]);
    ich.root.visible = dn.root.visible = false;
    return dn;
  };
  /* sofort ausgerüstet, ohne Film (für den Direktstart) */
  FILM.sofort = () => BUDDY.los(taucher(kumpel));
  const beginne = (a, p, level) => {
    if (FILM.an || mode !== 'walk') return;
    mode = 'wait';
    stop();
    $('card').hidden = true;
    karte = null;
    $('talk').className = 'off';
    nik.tt = kumpel.tt = ICH.tt = 0;
    ICH.wz = -99;
    ICH.dreh = 0;
    me.cfg.geste = null;
    raumwechsel(a === 'ruesten' ? 'Rüstbank' : 'Tauchgang', world, () => {
      BUDDY.ablegen();
      art = a;
      R_ = ROUTEN[level];
      kam = V3(0, 0, 0);
      blick = V3(0, 0, 0);
      atem = 0;
      taucher(p);
      me.cfg.zeig = [];
      BANK.voll();
      document.body.classList.add('film');
      $('film').hidden = false;
      FILM.an = true;
      mode = 'film';
      /* eigener Hecht für die Begegnung */
      alles = { hecht: pikes[1].m };
      sz = szenen();
      if (a === 'ruesten') sz.length = 5; // bis und mit Buddycheck
      schnitt(0);
    });
  };
  FILM.start = (level) => beginne('guide', nik, level);
  FILM.ruesten = () => beginne('ruesten', kumpel, 'owd');
  FILM.springe = (n, z = 0) => {
    schnitt(n);
    s = z;
  };
  FILM.tick = (dt) => {
    if (i !== 8) LWL.licht = LWL.nacht = 0;
    s += dt;
    if (s >= sz[i].d) {
      if (i === sz.length - 1) return FILM.ende();
      schnitt(i + 1);
    }
    tickWorld(t);
    {
      /* Der Hecht zieht zwischen Kamera und Tauchern vorbei */
      const q = i === 8 ? s * R_.tempo - R_.hecht : 99;
      if (Math.abs(q) < 7) {
        routenOrt(R_, R_.hecht, A);
        const h = alles.hecht;
        h.position.set(A.x + 0.75 * q, Math.max(A.y + 0.7, ground(A.x + 0.75 * q, A.z - 1.7) + 0.7), A.z - 1.75);
        h.rotation.y = 0;
      }
    }
    sz[i].los(Math.min(1, s / sz[i].d), dt);
    /* Licht, Nebel und Lampe richten sich nach pos */
    if (i >= 7 && i <= 9) pos.copy(C);
    else pos.copy(ich.root.visible ? ich.root.position : me.root.position);
    cam.position.copy(kam);
    if (i !== 8 && cam.position.y < ground(kam.x, kam.z) + 0.3) cam.position.y = ground(kam.x, kam.z) + 0.3;
    cam.lookAt(blick);
    licht();
    if (i === 8) {
      if (kam.distanceTo(C) > 9 || R_.bilder.some((b) => b[0] === bild && b[1] === 'nah'))
        lamp.position.copy(kam).add(V3(0.4, 0.6, 0));
      else
        lamp.position
          .copy(C)
          .lerp(kam, 0.45)
          .add(V3(0, 0.8, 0));
    }
    steigen(dt);
    const d = i === 8 ? Math.min(R_.tief, Math.round(-dn.root.position.y)) : 0;
    PROFIL.zeig(R_, i === 8 ? s * R_.tempo : i === 9 ? R_.dauer : null);
    $('ftief').hidden = i < 7 || i > 9;
    $('ftief').innerHTML = d + ' m' + (i === 8 ? `<small>${routenMinute(R_, s)} min</small>` : '');
  };
  FILM.ende = () => {
    if (!FILM.an || mode === 'wait') return;
    mode = 'wait';
    raumwechsel('Baumgärtli', world, () => {
      FILM.an = false;
      LWL.licht = LWL.nacht = LWL.dunkel = 0;
      document.body.classList.remove('film');
      $('film').hidden = true;
      ich.root.visible = dn.root.visible = false;
      BANK.voll();
      me.cfg.nass = false;
      me.root.visible = nik.root.visible = kumpel.root.visible = true;
      nik.cfg.geste = kumpel.cfg.geste = me.cfg.geste = ich.cfg.geste = dn.cfg.geste = null;
      ich.cfg.rueck = dn.cfg.rueck = false;
      kumpel.root.position.set(kumpel.x, kumpel.y, kumpel.z);
      kumpel.h = Math.PI;
      swim = false;
      camY = null;
      if (art === 'ruesten') {
        /* ausgerüstet und zu zweit bereit zum Tauchen */
        pos.set(1.9, tritt(1.9, 19), 19);
        heading = yaw = Math.PI;
        pitch = 0.2;
        used = 1;
        BANK.plaetze.forEach((P) => Object.values(P).forEach((q) => (q.visible = false)));
        nass(false);
        BUDDY.los(dn);
        ruhe(me, dn);
        mode = 'walk';
        kumpel.say('Buddycheck ok! Ich bleibe neben dir. Die Stufen sind gleich gegenüber.', 6);
        return;
      }
      nik.root.position.set(nik.x, nik.y, nik.z);
      nik.h = Math.PI;
      pos.set(6.2, ground(6.2, 19.2), 19.2);
      heading = Math.atan2(nik.x - pos.x, nik.z - pos.z);
      yaw = heading + 0.35;
      pitch = 0.2;
      camY = null;
      used = 1;
      swim = false;
      ruhe(me, nik);
      for (const f of R_.funde) if (!save.disc.includes(f)) save.disc.push(f);
      keep();
      disc();
      nik.war = true;
      nik.stufe = null;
      mode = 'walk';
      nik.say(R_.schluss, 7);
    });
  };
  $('fweg').onclick = FILM.ende;
  addEventListener('keydown', (e) => e.key === 'Escape' && FILM.an && FILM.ende());
}
