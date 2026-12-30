/* Baukasten für Fische. Kopf zeigt nach +x, Länge rund 1. Ergibt { g, m } für Mesh und InstancedMesh.
   profil: [Anteil der Länge, Oberkante, Unterkante, halbe Breite], haut(g, W, H): malt eine Körperseite (links Kopf, oben Rücken),
   flossen: { art, L: [[u, y, z, U, Y, Z] …] } mit Ansatz und Spitze, arten: Farben je Flossenart */
function baueFisch({ profil, haut, flossen, arten, bogen = 0, welle = 0.13, takt = 6, glanz = 0.4, gross = 1024, haeute }) {
  const PR = profil,
    ende = PR[PR.length - 1][0],
    at = (u, k) => {
      let i = 0;
      while (i < PR.length - 2 && PR[i + 1][0] < u) i++;
      const P = (j) => PR[Math.max(0, Math.min(PR.length - 1, j))],
        [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)],
        h = c[0] - b[0],
        t = clamp((u - b[0]) / h),
        m0 = i ? ((c[k] - a[k]) / (c[0] - a[0])) * h : c[k] - b[k],
        m1 = i < PR.length - 2 ? ((d[k] - b[k]) / (d[0] - b[0])) * h : c[k] - b[k],
        t2 = t * t,
        t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * c[k] + (t3 - t2) * m1;
    },
    W = gross,
    H = gross / 2,
    FH = 128,
    bildK = haeute ? null : canvasTex(W, H, (g) => haut(g, W, H)),
    namen = Object.keys(arten),
    /* Flossen: Haut zwischen hellen und dunklen Strahlen, zum Rand hin durchsichtiger */
    bildF = haeute
      ? null
      : canvasTex(512, FH * namen.length, (g) => {
          namen.forEach((n, q) => {
            const { innen, aussen, strahl = 'rgba(255,250,225,.55)', fleck, dicht = 24 } = arten[n],
              l = g.createLinearGradient(0, q * FH, 0, (q + 1) * FH);
            l.addColorStop(0, innen);
            l.addColorStop(1, aussen);
            g.fillStyle = l;
            g.fillRect(0, q * FH, 512, FH);
            for (let i = 0; i <= dicht; i++) {
              const x = (i / dicht) * 512;
              g.lineWidth = 512 / dicht / 5;
              g.strokeStyle = strahl;
              g.beginPath();
              g.moveTo(x, q * FH);
              g.lineTo(x, (q + 1) * FH);
              g.stroke();
              g.strokeStyle = 'rgba(20,20,14,.28)';
              g.beginPath();
              g.moveTo(x + g.lineWidth * 1.3, q * FH);
              g.lineTo(x + g.lineWidth * 1.3, (q + 1) * FH);
              g.stroke();
            }
            if (fleck) fleck(g, q * FH, 512, FH);
          });
        });
  const P = [],
    U = [],
    I = [],
    I2 = [],
    A = 30,
    B = 18;
  for (let i = 0; i <= A; i++) {
    const u = ende * Math.pow(i / A, 1.15),
      o = at(u, 1),
      n = at(u, 2),
      b = Math.max(0.002, at(u, 3)),
      m = (o + n) / 2,
      h = (o - n) / 2;
    for (let j = 0; j <= B; j++) {
      const w = (j / B) * Math.PI * 2;
      P.push(0.5 - u, m + Math.cos(w) * h, Math.sin(w) * b);
      U.push(u / ende, 1 - (j <= B / 2 ? j / (B / 2) : 2 - j / (B / 2)));
    }
  }
  for (let i = 0; i < A; i++)
    for (let j = 0; j < B; j++) {
      const a = i * (B + 1) + j,
        b = a + B + 1;
      I.push(a, a + 1, b, b, a + 1, b + 1);
    }
  for (const { art, L } of flossen) {
    const q = namen.indexOf(art),
      n = Math.max(8, L.length * 4),
      cu = [0, 3].map((k) => new THREE.CatmullRomCurve3(L.map((p) => V3(0.5 - p[k], p[k + 1], p[k + 2])))),
      o = P.length / 3,
      T = 3;
    for (let i = 0; i <= n; i++) {
      const a = cu[0].getPoint(i / n),
        b = cu[1].getPoint(i / n);
      for (let k = 0; k <= T; k++) {
        const v = k / T;
        P.push(a.x + (b.x - a.x) * v, a.y + (b.y - a.y) * v, a.z + (b.z - a.z) * v);
        U.push(i / n, 1 - (q + 0.02 + 0.96 * v) / namen.length);
      }
    }
    for (let i = 0; i < n; i++)
      for (let k = 0; k < T; k++) {
        const a = o + i * (T + 1) + k,
          b = a + T + 1;
        I2.push(a, b, a + 1, a + 1, b, b + 1);
      }
  }
  if (bogen)
    for (let i = 0; i < P.length; i += 3) {
      const u = 0.5 - P[i];
      P[i + 2] += bogen * u * u * (1.15 - 0.55 * u * u);
      P[i] += Math.abs(bogen) * 0.25 * u * u * u;
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex([...I, ...I2]);
  g.addGroup(0, I.length, 0);
  g.addGroup(I.length, I2.length, 1);
  g.computeVertexNormals();
  /* gleiche Haut für mehrere Formen derselben Art */
  const n = (A + 1) * (B + 1); // so viele Punkte gehören zum Körper, der Rest zu den Flossen
  if (haeute) return { g, m: haeute, n };
  const o = { roughness: glanz, metalness: 0.06, envMapIntensity: 0.9 },
    m = [
      std('#ffffff', { ...o, map: bildK, emissive: '#ffffff', emissiveMap: bildK, emissiveIntensity: 0.07 }),
      std('#ffffff', {
        ...o,
        map: bildF,
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
        emissive: '#ffffff',
        emissiveMap: bildF,
        emissiveIntensity: 0.05,
      }),
    ];
  /* Schwimmbewegung: eine Welle läuft zum Schwanz */
  for (const q of m)
    q.onBeforeCompile = (s) => {
      s.uniforms.uT = uT;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        {float u=.5-position.x;
        #ifdef USE_INSTANCING
        vec3 q=instanceMatrix[3].xyz;
        #else
        vec3 q=modelMatrix[3].xyz;
        #endif
        transformed.z+=sin(uT*${takt.toFixed(2)}+q.x*1.7+q.z-u*5.)*u*u*${welle.toFixed(3)};}`,
      );
    };
  return { g, m, n };
}
/* Gemaltes Auge auf der Haut */
function malAuge(g, x, y, r, iris, rand = '#1a1a14') {
  for (const [q, c] of [
    [1.12, rand],
    [1, iris],
    [0.56, '#07080a'],
  ]) {
    g.fillStyle = c;
    g.beginPath();
    g.ellipse(x, y, r * q * 0.92, r * q, 0, 0, 7);
    g.fill();
  }
  g.fillStyle = 'rgba(255,255,255,.85)';
  g.beginPath();
  g.arc(x - r * 0.2, y - r * 0.25, r * 0.14, 0, 7);
  g.fill();
}
/* Verlauf vom Rücken zum Bauch */
function malVerlauf(g, W, H, F) {
  const q = g.createLinearGradient(0, 0, 0, H);
  for (const [a, c] of F) q.addColorStop(a, c);
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
}
/* feine Schuppen */
function malSchuppen(g, W, H, hell, dunkel, von = 0.2) {
  g.lineWidth = 1.2;
  for (let j = 0; j < 46; j++)
    for (let i = 0; i < 92; i++) {
      const x = ((i + (j % 2) / 2) / 92) * W,
        y = (j / 46) * H;
      if (x < von * W) continue;
      g.strokeStyle = (i + j) % 3 ? hell : dunkel;
      g.beginPath();
      g.arc(x, y, 7, -1.2, 1.2);
      g.stroke();
    }
}
