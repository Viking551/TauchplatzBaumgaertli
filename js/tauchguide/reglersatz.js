/* Reglersätze an den Doppelgeräten auf der Rüstbank: erste Stufe, Schläuche, zweite Stufe, Inflator und Finimeter.
   Die Schläuche sind kleine Seile mit Schwerkraft, darum baumeln sie mit, wenn man die erste Stufe abschraubt */
const REGLER = [];
{
  const gu = std('#121317', { roughness: 0.5 }),
    cr = std('#c3c8cb', { metalness: 0.95, roughness: 0.2 }),
    N = 13,
    d = V3();
  /* was am Schlauchende hängt. Der Schlauch kommt von -x */
  const enden = {
    regler: () => {
      const q = atemregler();
      q.scale.setScalar(0.95);
      return q;
    },
    inflator: () => {
      const g = new THREE.Group(),
        a = mesh(cylG(0.0085, 0.0085, 0.03, 14), cr, 0.02, 0, 0),
        b = mesh(cylG(0.011, 0.011, 0.016, 14), gu, 0.006, 0, 0);
      a.rotation.z = b.rotation.z = Math.PI / 2;
      g.add(a, b);
      return g;
    },
    finimeter: () => {
      const g = new THREE.Group(),
        k = mesh(cylG(0.027, 0.027, 0.022, 26), gu, 0.035, 0, 0),
        z = new THREE.Mesh(new THREE.CircleGeometry(0.0215, 24), std('#eef1ee', { roughness: 0.4 })),
        n = mesh(box(0.003, 0.016, 0.002), '#c8322b', 0.039, 0.004, 0.0125);
      k.rotation.x = Math.PI / 2;
      z.position.set(0.035, 0, 0.0115);
      n.rotation.z = -0.6;
      g.add(k, z, n);
      return g;
    },
  };
  /* ein Schlauch: dz = Anschluss an der ersten Stufe, lang in m, r = Dicke */
  const seil = (gruppe, art, dz, lang, r, farbe) => {
    const m = mesh(new THREE.BufferGeometry(), std(farbe, { roughness: 0.4 })),
      e = enden[art](),
      P = Array.from({ length: N }, () => V3()),
      A = Array.from({ length: N }, () => V3()),
      l = lang / (N - 1);
    m.frustumCulled = false;
    gruppe.add(m, e);
    const S = {
      /* Anfang: Schlauch steht etwas nach unten vom Anschluss ab */
      lege(o) {
        P.forEach((p, i) =>
          p.set(o.x - 0.03 - 0.09 * Math.sin(Math.min(1, i / 5) * 1.6), o.y - 0.02 - i * l * 0.9, o.z + dz * (1 + i * 0.22)),
        );
        P.forEach((p, i) => A[i].copy(p));
      },
      schritt(o) {
        P[0].set(o.x - 0.028, o.y - 0.014, o.z + dz);
        P[1].set(o.x - 0.05, o.y - 0.014 - l * 0.9, o.z + dz * 1.25);
        for (let i = 2; i < N; i++) {
          const p = P[i];
          d.subVectors(p, A[i]).multiplyScalar(0.93).clampLength(0, 0.022);
          A[i].copy(p);
          p.add(d);
          p.y -= 0.0016;
        }
        for (let k = 0; k < 14; k++) {
          for (let i = 1; i < N; i++) {
            d.subVectors(P[i], P[i - 1]);
            const q = (d.length() - l) / d.length();
            if (i < 3) P[i].addScaledVector(d, i < 2 ? 0 : -q);
            else {
              P[i].addScaledVector(d, -q * 0.5);
              P[i - 1].addScaledVector(d, q * 0.5);
            }
          }
          for (let i = 2; i < N; i++) {
            const p = P[i];
            /* Flaschen und Blase */
            for (const z of BANK.z)
              if (Math.abs(p.z - z) < 0.2 && p.y > BANK.top - 0.05 && p.y < BANK.top + 0.52 && p.x > BANK.x - 0.185)
                p.x = BANK.x - 0.185;
            /* Bank: von oben aufliegen, seitlich davor hängen */
            if (p.x > BANK.x - 0.185 && p.y < BANK.top + 0.012 && p.y > BANK.top - 0.09) {
              if (p.x < BANK.x - 0.14 && p.y < BANK.top - 0.012) p.x = BANK.x - 0.185;
              else p.y = BANK.top + 0.012;
            }
          }
        }
      },
      zeichne() {
        m.geometry.dispose();
        m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 34, r, 8);
        const a = P[N - 1];
        d.subVectors(P[N - 2], a).normalize();
        e.position.copy(a);
        e.quaternion
          .setFromUnitVectors(V3(-1, 0, 0), d)
          .multiply(new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), -Math.PI / 2));
      },
    };
    return S;
  };
  for (const { tank } of BANK.plaetze) {
    tank.updateMatrixWorld(true);
    const paar = {};
    for (const e of [-1, 1]) {
      const g = new THREE.Group(),
        o = tank.children.find((q) => q.userData.stufe === e).getWorldPosition(V3()),
        L =
          e > 0
            ? [seil(g, 'regler', 0.028, 0.8, 0.0085, '#1c1f23'), seil(g, 'inflator', -0.026, 0.62, 0.0075, '#7d878d')]
            : [seil(g, 'regler', -0.028, 0.7, 0.0085, '#1c1f23'), seil(g, 'finimeter', 0.024, 0.58, 0.0062, '#1c1f23')],
        S = {
          gruppe: g,
          ort: o,
          /* erste Stufe ist bei p: Schläuche nachführen */
          folge(p, dt) {
            for (let k = Math.max(1, Math.min(4, Math.round(dt / 0.012))); k--;) L.forEach((s) => s.schritt(p));
            L.forEach((s) => s.zeichne());
          },
          /* hängt wieder ruhig am Doppelgerät */
          ruhe() {
            world.add(g);
            g.position.set(0, 0, 0);
            g.quaternion.identity();
            g.scale.set(1, 1, 1);
            L.forEach((s) => {
              s.lege(o);
              for (let k = 0; k < 220; k++) s.schritt(o);
              s.zeichne();
            });
            g.updateMatrixWorld(true);
            tank.attach(g);
          },
          /* frei beweglich in der Welt */
          los() {
            world.add(g);
            g.position.set(0, 0, 0);
            g.quaternion.identity();
            g.scale.set(1, 1, 1);
          },
        };
      S.ruhe();
      paar[e] = S;
    }
    REGLER.push(paar);
  }
}
