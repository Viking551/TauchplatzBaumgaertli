/* Hecht */
/* Hecht als Körper: Profil Schnauze bis Schwanz, gemalte Haut, Flossen, Augen. Kopf zeigt nach +x, Länge 1 */
const HECHT = (() => {
  // Anteil der Länge, Oberkante, Unterkante, halbe Breite
  const PR = [
      [0, 0.002, -0.008, 0.012],
      [0.01, 0.011, -0.017, 0.026],
      [0.04, 0.017, -0.025, 0.031],
      [0.08, 0.022, -0.03, 0.031],
      [0.12, 0.029, -0.034, 0.031],
      [0.155, 0.04, -0.041, 0.037],
      [0.2, 0.05, -0.049, 0.045],
      [0.26, 0.059, -0.058, 0.051],
      [0.32, 0.067, -0.066, 0.054],
      [0.42, 0.075, -0.075, 0.058],
      [0.54, 0.077, -0.078, 0.059],
      [0.65, 0.071, -0.071, 0.053],
      [0.73, 0.06, -0.058, 0.043],
      [0.8, 0.044, -0.043, 0.031],
      [0.86, 0.032, -0.032, 0.021],
      [0.905, 0.031, -0.031, 0.013],
      [0.93, 0.036, -0.036, 0.006],
    ],
    pr = (u, k) => {
      let i = 0;
      while (i < PR.length - 2 && PR[i + 1][0] < u) i++;
      const P = (j) => PR[Math.max(0, Math.min(PR.length - 1, j))],
        a = P(i - 1),
        b = P(i),
        c = P(i + 1),
        d = P(i + 2),
        h = c[0] - b[0],
        t = clamp((u - b[0]) / h),
        m0 = i ? ((c[k] - a[k]) / (c[0] - a[0])) * h : c[k] - b[k],
        m1 = i < PR.length - 2 ? ((d[k] - b[k]) / (d[0] - b[0])) * h : c[k] - b[k],
        t2 = t * t,
        t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * c[k] + (t3 - t2) * m1;
    };
  const W = 2048,
    H = 1024,
    KH = 640; // Körper oben im Bild, Flossen unten
  const X = (u) => (u / 0.93) * W,
    maul = (u) => 0.5 + 0.06 * ss(0.0, 0.13, u); // Höhe der Maulspalte
  const bild = canvasTex(W, H, (g) => {
    const R = (i, j) => hash(i, j);
    g.clearRect(0, 0, W, H);
    const q = g.createLinearGradient(0, 0, 0, KH);
    for (const [a, c] of [
      [0, '#1b1f15'],
      [0.16, '#272d1c'],
      [0.4, '#3b4127'],
      [0.6, '#565735'],
      [0.76, '#8f875d'],
      [0.88, '#cfc6a6'],
      [1, '#e2dcca'],
    ])
      q.addColorStop(a, c);
    g.fillStyle = q;
    g.fillRect(0, 0, W, KH);
    // feines Rauschen
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = R(i, 1) > 0.5 ? 'rgba(20,26,10,.10)' : 'rgba(210,214,150,.08)';
      g.fillRect(R(i, 2) * W, R(i, 3) * KH, 3 + R(i, 4) * 8, 2 + R(i, 5) * 5);
    }
    // Schuppen
    g.lineWidth = 1;
    for (let y = 0, r = 0; y < KH; y += 11, r++)
      for (let x = X(0.24) + (r % 2) * 7; x < W; x += 14) {
        g.strokeStyle = 'rgba(18,24,10,.17)';
        g.beginPath();
        g.arc(x, y, 7, -1.2, 1.2);
        g.stroke();
      }
    // helle, bohnenförmige Flecken in Reihen, hinten zu Querbändern verschmolzen
    for (let r = 0; r < 13; r++) {
      const v = 0.12 + r * 0.052;
      let x = X(0.275) + R(r, 60) * 40;
      while (x < W - 20) {
        const u = (x / W) * 0.93,
          hi = ss(0.68, 0.86, u),
          l = (14 + R(x | 0, r) * 13) * (1 - hi * 0.4),
          b = (6.5 + R(x | 0, r + 20) * 4) * (1 + hi * 0.8),
          y = v * KH + Math.sin(x * 0.011 + r) * 9 + (R(x | 0, r + 40) - 0.5) * 12;
        g.save();
        g.translate(x, y);
        g.rotate((R(x | 0, r + 50) - 0.5) * 0.5 + hi * 0.5);
        g.fillStyle = 'rgba(26,32,12,.28)';
        g.beginPath();
        g.ellipse(1, 3, l + 3, b + 3, 0, 0, 7);
        g.fill();
        g.fillStyle = `rgba(${(188 + R(x | 0, 3) * 26) | 0},${(188 + R(x | 0, 3) * 22) | 0},${(134 + R(x | 0, 5) * 30) | 0},${0.8 - ss(0.6, 0.78, v) * 0.45})`;
        g.beginPath();
        g.ellipse(0, 0, l, b, 0, 0, 7);
        g.fill();
        g.restore();
        x += l * 2 + 16 + R(x | 0, r + 70) * 22;
      }
    }
    {
      const k = g.createLinearGradient(X(0.84), 0, W, 0);
      k.addColorStop(0, 'rgba(60,63,38,0)');
      k.addColorStop(1, 'rgba(60,63,38,1)');
      g.fillStyle = k;
      g.fillRect(X(0.84), 0, W, KH);
    }
    // Kopf: dunkler Schnabel, gewundene helle Zeichnung, Kiemendeckel
    {
      const k = g.createLinearGradient(0, 0, X(0.3), 0);
      k.addColorStop(0, 'rgba(38,46,20,.75)');
      k.addColorStop(0.7, 'rgba(50,58,26,.45)');
      k.addColorStop(1, 'rgba(50,58,26,0)');
      g.fillStyle = k;
      g.fillRect(0, 0, X(0.3), KH * 0.5);
      g.lineCap = 'round';
      for (let i = 0; i < 70; i++) {
        let x = X(0.1 + R(i, 1) * 0.165),
          y = KH * (0.26 + R(i, 2) * 0.42),
          a = R(i, 3) * 6;
        g.strokeStyle = `rgba(186,190,140,${0.25 + R(i, 4) * 0.35})`;
        g.lineWidth = 3 + R(i, 5) * 4;
        g.beginPath();
        g.moveTo(x, y);
        for (let s = 0; s < 4; s++) {
          a += (R(i, s + 9) - 0.5) * 1.6;
          x += Math.cos(a) * 15;
          y += Math.sin(a) * 11;
          g.lineTo(x, y);
        }
        g.stroke();
      }
      g.strokeStyle = 'rgba(18,22,9,.75)';
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(X(0.225), KH * 0.2);
      g.quadraticCurveTo(X(0.285), KH * 0.52, X(0.215), KH * 0.9);
      g.stroke();
      g.strokeStyle = 'rgba(222,220,170,.5)';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(X(0.232), KH * 0.22);
      g.quadraticCurveTo(X(0.293), KH * 0.52, X(0.224), KH * 0.9);
      g.stroke();
      g.strokeStyle = 'rgba(18,22,9,.4)';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(X(0.185), KH * 0.36);
      g.quadraticCurveTo(X(0.21), KH * 0.6, X(0.17), KH * 0.82);
      g.stroke();
      // Maulspalte
      g.strokeStyle = '#14180a';
      g.lineWidth = 10;
      g.beginPath();
      for (let i = 0; i <= 20; i++) {
        const u = (i / 20) * 0.125,
          y = maul(u) * KH;
        i ? g.lineTo(X(u), y) : g.moveTo(X(u), y);
      }
      g.stroke();
      g.strokeStyle = 'rgba(232,226,190,.75)';
      g.lineWidth = 6;
      g.beginPath();
      for (let i = 0; i <= 20; i++) {
        const u = (i / 20) * 0.12,
          y = (maul(u) + 0.027) * KH;
        i ? g.lineTo(X(u), y) : g.moveTo(X(u), y);
      }
      g.stroke();
      g.fillStyle = '#12160a';
      g.beginPath();
      g.ellipse(X(0.085), KH * 0.2, 9, 6, 0, 0, 7);
      g.fill();
    }
    // Flossen: 4 Felder je 512 px, x = entlang Ansatz, y = zur Spitze
    for (let f = 0; f < 4; f++) {
      const x0 = f * 512,
        y0 = KH + 8,
        w = 512,
        h = H - KH - 12;
      g.save();
      g.beginPath();
      g.rect(x0 + 3, y0, w - 6, h);
      g.clip();
      const c = g.createLinearGradient(0, y0, 0, y0 + h);
      c.addColorStop(0, '#3c3f26');
      c.addColorStop(0.45, '#66593a');
      c.addColorStop(1, '#7c5a3c');
      g.fillStyle = c;
      g.fillRect(x0, y0, w, h);
      for (let i = 0; i <= 26; i++) {
        const a = i / 26;
        g.strokeStyle = i % 2 ? 'rgba(40,34,14,.55)' : 'rgba(178,160,112,.4)';
        g.lineWidth = 5;
        g.beginPath();
        g.moveTo(x0 + a * w, y0);
        g.lineTo(x0 + a * w, y0 + h);
        g.stroke();
      }
      for (let i = 0; i < 46; i++) {
        g.fillStyle = `rgba(28,26,12,${0.45 + R(i, f) * 0.35})`;
        g.beginPath();
        g.ellipse(
          x0 + R(i, f + 4) * w,
          y0 + (0.12 + R(i, f + 8) * 0.85) * h,
          14 + R(i, f + 12) * 24,
          9 + R(i, f + 16) * 13,
          (R(i, f + 20) - 0.5) * 1.4,
          0,
          7,
        );
        g.fill();
      }
      g.restore();
    }
  });
  bild.anisotropy = 8;
  const P = [],
    N = [],
    U = [],
    I = [];
  {
    const A = 84,
      B = 40;
    for (let i = 0; i <= A; i++) {
      const u = 0.93 * Math.pow(i / A, 1.12),
        o = pr(u, 1),
        un = pr(u, 2),
        b = Math.max(0.0015, pr(u, 3)),
        m = (o + un) / 2,
        h = (o - un) / 2,
        flach = 1 - ss(0.05, 0.24, u);
      for (let j = 0; j <= B; j++) {
        const w = (j / B) * Math.PI * 2,
          s = Math.sin(w),
          c = Math.cos(w),
          e = 0.92 - 0.22 * flach,
          z = Math.sign(s) * Math.pow(Math.abs(s), e) * b,
          v = j <= B / 2 ? j / (B / 2) : 2 - j / (B / 2);
        let y = m + Math.sign(c) * Math.pow(Math.abs(c), 0.95) * h,
          Z = z;
        /* Maulspalte eindrücken, Unterkiefer etwas vor */ if (u < 0.13) {
          const d = Math.abs(v - maul(u) - 0.0);
          Z *= 1 - 0.13 * Math.exp(-((d / 0.035) ** 2));
        }
        const vor = u < 0.06 && v > maul(u) ? 0.01 * (1 - u / 0.06) : 0;
        P.push(0.5 - u + vor, y, Z);
        U.push(u / 0.93, 1 - (v * KH) / H);
      }
    }
    for (let i = 0; i < A; i++)
      for (let j = 0; j < B; j++) {
        const a = i * (B + 1) + j,
          b = a + B + 1;
        I.push(a, a + 1, b, b, a + 1, b + 1);
      }
  }
  /* Flosse: Ansatz a→b, Randkurve als Liste [t, Länge, Versatz nach hinten], Richtung d */
  const flosse = (feld, an, rand, ri, wo = 0.004) => {
    const n = rand.length - 1,
      V = 7,
      o = P.length / 3,
      uM = 8;
    const rk = (t) => {
        const q = t * n,
          i = Math.min(n - 1, Math.floor(q)),
          e = q - i,
          s = e * e * (3 - 2 * e);
        return [rand[i][0] + (rand[i + 1][0] - rand[i][0]) * s, rand[i][1] + (rand[i + 1][1] - rand[i][1]) * s];
      },
      US = n * 5;
    for (let i = 0; i <= US; i++) {
      const t = i / US,
        [l, h] = rk(t),
        p = an(t),
        d = ri(t);
      for (let j = 0; j <= V; j++) {
        const q = j / V;
        P.push(p[0] - h * q + d[0] * l * q, p[1] + d[1] * l * q, p[2] + d[2] * l * q + Math.sin(t * 9 + q * 2) * wo * q);
        U.push((feld + 0.03 + t * 0.94) / 4, 1 - (KH + 14 + q * (H - KH - 26)) / H);
      }
    }
    for (let i = 0; i < US; i++)
      for (let j = 0; j < V; j++) {
        const a = o + i * (V + 1) + j,
          b = a + V + 1;
        I.push(a, b, a + 1, b, b + 1, a + 1);
      }
  };
  const L = (a, b) => (t) => a.map((v, k) => v + (b[k] - v) * t),
    fest = (d) => () => d;
  flosse(
    0,
    L([0.5 - 0.735, 0.055, 0], [0.5 - 0.835, 0.036, 0]),
    [
      [0.02, 0.0],
      [0.075, 0.045],
      [0.088, 0.066],
      [0.078, 0.066],
      [0.05, 0.05],
      [0.022, 0.034],
    ],
    fest([0, 1, 0]),
  );
  flosse(
    1,
    L([0.5 - 0.745, -0.052, 0], [0.5 - 0.835, -0.036, 0]),
    [
      [0.02, 0.0],
      [0.066, 0.045],
      [0.08, 0.066],
      [0.07, 0.064],
      [0.045, 0.048],
      [0.02, 0.034],
    ],
    fest([0, -1, 0]),
  );
  flosse(
    2,
    (t) => [0.5 - 0.895 - 0.018 * Math.sin(t * Math.PI), 0.031 - 0.062 * t, 0],
    [
      [0.044, 0.105],
      [0.04, 0.128],
      [0.028, 0.122],
      [0.014, 0.098],
      [0.004, 0.074],
      [0, 0.062],
      [0.004, 0.074],
      [0.014, 0.098],
      [0.028, 0.122],
      [0.04, 0.128],
      [0.044, 0.105],
    ],
    (t) => [0, t < 0.5 ? 1 : -1, 0],
    0.002,
  );
  for (const s of [-1, 1]) {
    flosse(
      3,
      L([0.5 - 0.545, -0.066, s * 0.03], [0.5 - 0.585, -0.066, s * 0.026]),
      [
        [0.012, 0.012],
        [0.046, 0.036],
        [0.058, 0.052],
        [0.05, 0.054],
        [0.022, 0.04],
      ],
      fest([0, -0.86, s * 0.5]),
    );
    flosse(
      3,
      L([0.5 - 0.275, -0.046, s * 0.044], [0.5 - 0.297, -0.052, s * 0.043]),
      [
        [0.014, 0.018],
        [0.044, 0.05],
        [0.054, 0.07],
        [0.044, 0.068],
        [0.018, 0.044],
      ],
      fest([0, -0.7, s * 0.72]),
    );
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  {
    /* Naht am Rücken glätten */ const n = g.attributes.normal,
      B = 41;
    for (let i = 0; i <= 84; i++) {
      const a = i * B,
        b = a + B - 1,
        x = n.getX(a) + n.getX(b),
        y = n.getY(a) + n.getY(b),
        z = n.getZ(a) + n.getZ(b),
        l = Math.hypot(x, y, z) || 1;
      n.setXYZ(a, x / l, y / l, z / l);
      n.setXYZ(b, x / l, y / l, z / l);
    }
  }
  const auge = canvasTex(128, 128, (c, w) => {
    c.fillStyle = '#20260f';
    c.fillRect(0, 0, w, w);
    const r = c.createRadialGradient(64, 64, 8, 64, 64, 40);
    r.addColorStop(0, '#c99a2e');
    r.addColorStop(0.75, '#e8cf7a');
    r.addColorStop(1, '#6b5a22');
    c.fillStyle = r;
    c.beginPath();
    c.arc(64, 64, 40, 0, 7);
    c.fill();
    c.fillStyle = '#07080a';
    c.beginPath();
    c.ellipse(66, 64, 19, 17, 0, 0, 7);
    c.fill();
  });
  const eg = new THREE.CircleGeometry(0.0125, 24);
  {
    const p = eg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const r = Math.hypot(p.getX(i), p.getY(i)) / 0.0125;
      p.setZ(i, 0.0062 * (1 - r * r));
    }
    eg.computeVertexNormals();
  }
  return (s) => {
    const z = { value: 0 },
      mat = std('#ffffff', {
        map: bild,
        alphaTest: 0.3,
        side: THREE.DoubleSide,
        roughness: 0.36,
        metalness: 0.05,
        envMapIntensity: 0.75,
        emissive: '#ffffff',
        emissiveMap: bild,
        emissiveIntensity: 0.05,
      }),
      biege = (m) => {
        m.onBeforeCompile = (q) => {
          q.uniforms.hT = z;
          q.vertexShader = q.vertexShader
            .replace('#include <common>', '#include <common>\nuniform float hT;')
            .replace(
              '#include <begin_vertex>',
              `#include <begin_vertex>
{float u=.5-position.x;float k=u*u;transformed.z+=sin(hT-u*4.6)*k*.115+sin(hT-u*4.6)*.006;}`,
            )
            .replace(
              '#include <beginnormal_vertex>',
              `#include <beginnormal_vertex>
{float u=.5-position.x;float st=cos(hT-u*4.6)*u*u*.115*4.6-sin(hT-u*4.6)*2.*u*.115;objectNormal=normalize(vec3(objectNormal.x-objectNormal.z*st,objectNormal.y,objectNormal.z+objectNormal.x*st));}`,
            );
        };
        return m;
      };
    biege(mat);
    const G = new THREE.Group(),
      k = new THREE.Mesh(g, mat);
    k.frustumCulled = false;
    G.add(k);
    const am = biege(std('#ffffff', { map: auge, roughness: 0.08, envMapIntensity: 1.4 }));
    const ag = [-1, 1].map((q) => {
      const e = eg.clone();
      e.rotateY(q > 0 ? 0.28 : Math.PI - 0.28);
      e.translate(0.5 - 0.158, 0.0225, q * 0.0355);
      return e;
    });
    for (const e of ag) G.add(new THREE.Mesh(e, am));
    G.scale.setScalar(s);
    return { g: G, z };
  };
})();
