/* Gezeichnete Oberflächen: Holz, Stein, Asphalt, Putz */
/* Oberflächen: alles gerechnet, keine fremden Bilder */
const rep = (t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  },
  pix = (n, f) =>
    rep(
      canvasTex(n, n, (g) => {
        const I = g.createImageData(n, n);
        for (let y = 0; y < n; y++)
          for (let x = 0; x < n; x++) {
            const c = f(x / n, y / n),
              i = (y * n + x) * 4;
            I.data[i] = c[0];
            I.data[i + 1] = c[1];
            I.data[i + 2] = c[2];
            I.data[i + 3] = 255;
          }
        g.putImageData(I, 0, 0);
      }),
    ),
  mx = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  mal = (t, f) => {
    const c = t.image,
      g = c.getContext('2d'),
      n = c.width;
    const rund = (x, y, q) => {
      for (const a of [-n, 0, n])
        for (const b of [-n, 0, n]) {
          if (x + a < -30 || x + a > n + 30 || y + b < -30 || y + b > n + 30) continue;
          g.save();
          g.translate(x + a, y + b);
          q(g);
          g.restore();
        }
    };
    f(g, n, rund);
    t.needsUpdate = true;
    return t;
  };
const GRAS = mal(
    pix(512, (u, v) => {
      const a = fbm(u * 6, v * 6, 4, 6);
      return mx([74, 84, 40], [104, 112, 58], a);
    }),
    (g, n, R_) => {
      for (let i = 0; i < 5200; i++) {
        const h = hash(i, 1);
        R_(hash(i, 2) * n, hash(i, 3) * n, (g) => {
          g.strokeStyle = ['#5b6c2f', '#7d8f45', '#96a35c', '#48592a', '#a9a870'][(h * 5) | 0];
          g.globalAlpha = 0.55;
          g.lineWidth = 1.3;
          g.beginPath();
          g.moveTo(0, 0);
          g.lineTo((hash(i, 4) - 0.5) * 8, -5 - hash(i, 5) * 9);
          g.stroke();
        });
      }
    },
  ),
  LAUB = mal(
    pix(512, (u, v) => {
      const a = fbm(u * 7, v * 7, 5, 7),
        b = noise(u * 170, v * 170, 170);
      return mx(mx([70, 52, 36], [122, 98, 72], a), [150, 132, 104], b * b * 0.35);
    }),
    (g, n, R_) => {
      for (let i = 0; i < 620; i++) {
        const l = 4 + hash(i, 6) * 5;
        R_(hash(i, 2) * n, hash(i, 3) * n, (g) => {
          g.rotate(hash(i, 4) * 7);
          g.fillStyle = 'rgba(20,12,6,.4)';
          g.beginPath();
          g.ellipse(1.5, 1.5, l, l * 0.5, 0, 0, 7);
          g.fill();
          g.fillStyle = ['#8d6236', '#a57a45', '#6d4c2c', '#b48e58', '#7a6a3c'][(hash(i, 7) * 5) | 0];
          g.beginPath();
          g.ellipse(0, 0, l, l * 0.45, 0, 0, 7);
          g.fill();
          g.strokeStyle = 'rgba(50,30,15,.6)';
          g.lineWidth = 0.8;
          g.beginPath();
          g.moveTo(-l, 0);
          g.lineTo(l, 0);
          g.stroke();
        });
      }
    },
  ),
  fels = (u, v) => {
    const w = fbm(u * 5, v * 5, 4, 5),
      q = Math.abs(fbm(u * 6 + w, v * 9 + w * 2, 4) * 2 - 1),
      f = noise(u * 90, v * 90, 90);
    return clamp(0.25 + w * 0.5 + q * 0.45 - (q < 0.05 ? 0.3 : 0) + (f - 0.5) * 0.18);
  },
  FELS = pix(512, (u, v) => mx([78, 76, 68], [178, 170, 150], fels(u, v))),
  STEIN = pix(256, (u, v) => {
    const a = fbm(u * 4, v * 4, 5, 4),
      b = noise(u * 80, v * 80, 80);
    return mx([150, 132, 104], [205, 189, 158], clamp(a * 0.9 + (b - 0.5) * 0.25));
  }),
  ASPH = mal(
    pix(512, (u, v) => {
      const a = fbm(u * 4, v * 4, 4, 4),
        b = hash(Math.floor(u * 512), Math.floor(v * 512)),
        k = 104 + a * 34 + (b - 0.5) * 50 + (b > 0.985 ? 50 : 0);
      return [k + 1, k, k * 1.0];
    }),
    (g, n, R_) => {
      g.strokeStyle = 'rgba(22,22,24,.75)';
      for (let i = 0; i < 7; i++) {
        let x = hash(i, 1) * n,
          y = hash(i, 2) * n,
          a = hash(i, 3) * 6;
        g.lineWidth = 1 + hash(i, 8) * 1.4;
        for (let k = 0; k < 26; k++) {
          const X = x + Math.cos(a) * 9,
            Y = y + Math.sin(a) * 9;
          R_(0, 0, (g) => {
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(X, Y);
            g.stroke();
          });
          x = X;
          y = Y;
          a += (hash(i, k + 20) - 0.5) * 1.1;
        }
      }
      g.fillStyle = 'rgba(50,50,53,.28)';
      for (const [x, y, w, h] of [
        [60, 70, 150, 64],
        [330, 300, 70, 170],
      ])
        g.fillRect(x, y, w, h);
    },
  ),
  PUTZ = pix(256, (u, v) => {
    const a = fbm(u * 5, v * 5, 4, 5),
      b = noise(u * 110, v * 110, 110),
      k = 206 + a * 34 + (b - 0.5) * 22;
    return [k, k, k];
  }),
  RINDE = pix(256, (u, v) => {
    const w = fbm(u * 6, v * 3, 3),
      a = Math.abs(noise(u * 13 + w * 3, v * 3.2) * 2 - 1),
      b = noise(u * 60, v * 60, 60);
    return mx([52, 45, 37], [134, 122, 103], clamp(a * 0.8 + b * 0.25));
  }),
  HOLZ = (c, c2, n = 6) =>
    pix(512, (u, v) => {
      const p = Math.floor(v * n),
        e = (v * n) % 1,
        o = hash(p, 7),
        q = (u + o) % 1,
        fug = e < 0.018 || e > 0.985 || q < 0.004 ? 1 : 0,
        m = fbm(u * 5 + p * 9, v * n * 9, 3) * 0.6 + noise(u * 18 + p * 31, v * 170) * 0.4,
        k = clamp(m + (o - 0.5) * 0.35);
      return fug ? [c[0] * 0.35, c[1] * 0.35, c[2] * 0.35] : mx(c, c2, k);
    }),
  ZIEGEL = pix(256, (u, v) => {
    const y = v * 8,
      p = Math.floor(y),
      e = y % 1,
      x = (u * 12 + (p % 2) * 0.5) % 12,
      f = x % 1,
      o = hash(p, Math.floor(x)),
      s = 0.55 + 0.45 * e - (f < 0.07 ? 0.3 : 0) - (e < 0.1 ? 0.35 : 0);
    const c = mx([112, 62, 46], [158, 96, 70], o);
    return [c[0] * s, c[1] * s, c[2] * s];
  }),
  FELSN = normalTex(256, 5, (u, v) => fels(u, v)),
  KORN = normalTex(256, 2.2, (u, v) => fbm(u * 9, v * 9, 4, 9) + hash(Math.floor(u * 256), Math.floor(v * 256)) * 0.3),
  WELLE = normalTex(256, 3.4, (u, v) => {
    const w = fbm(u * 4, v * 4, 3, 4);
    return (
      0.6 * fbm(u * 7 + w, v * 11, 3) * 0.0 + 0.7 * fbm(u * 8, v * 8, 4, 8) + 0.3 * Math.abs(noise(u * 12, v * 12, 12) * 2 - 1)
    );
  });
const wuv = (g, s = 1) => {
  /* Texturmass in Metern, je nach Richtung der Fläche */ const h = g.index ? g.toNonIndexed() : g;
  h.computeVertexNormals();
  const p = h.attributes.position,
    n = h.attributes.normal,
    u = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const a = Math.abs(n.getX(i)),
      b = Math.abs(n.getY(i)),
      c = Math.abs(n.getZ(i)),
      x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    u[i * 2] = (b >= a && b >= c ? x : a > c ? z : x) * s;
    u[i * 2 + 1] = (b >= a && b >= c ? z : y) * s;
  }
  h.setAttribute('uv', new THREE.BufferAttribute(u, 2));
  return h;
};
const brocken = (seed, k = 0.34, d = 3) => {
  const g = new THREE.IcosahedronGeometry(1, d),
    p = g.attributes.position,
    v = V3(0, 0, 0);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const e = fbm(v.x * 1.3 + seed * 7 + 9, v.y * 1.3 + v.z * 1.1 + seed * 3 + 9, 3),
      q = fbm(v.z * 2.6 + seed + 5, v.x * 2.6 - v.y * 1.7 + 12, 2);
    v.multiplyScalar(1 - k + k * 2 * e * 0.8 + (q - 0.5) * 0.22);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  const n = new THREE.BufferGeometry();
  n.setAttribute('position', p);
  const m = mergeV(n);
  return m;
};
const mergeV = (g) => {
  const p = g.attributes.position,
    M = new Map(),
    P = [],
    I = [];
  for (let i = 0; i < p.count; i++) {
    const k = [p.getX(i), p.getY(i), p.getZ(i)].map((x) => x.toFixed(4)).join();
    if (!M.has(k)) {
      M.set(k, P.length / 3);
      P.push(p.getX(i), p.getY(i), p.getZ(i));
    }
    I.push(M.get(k));
  }
  const q = new THREE.BufferGeometry();
  q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  q.setIndex(I);
  q.computeVertexNormals();
  const u = new Float32Array((P.length / 3) * 2);
  for (let i = 0; i < P.length / 3; i++) {
    u[i * 2] = P[i * 3] * 0.8 + P[i * 3 + 2] * 0.35;
    u[i * 2 + 1] = P[i * 3 + 1] * 0.8 + P[i * 3 + 2] * 0.5;
  }
  q.setAttribute('uv', new THREE.BufferAttribute(u, 2));
  return q;
};
const felsM = (o = {}) => std('#ffffff', { map: FELS, normalMap: FELSN, roughness: 0.95, ...o }),
  steinM = std('#e6dcc6', { map: STEIN, normalMap: FELSN, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.9 }),
  rindeM = std('#d8cfc2', { map: RINDE, normalMap: FELSN, roughness: 1 }),
  glas = std('#1a2226', { roughness: 0.05, metalness: 0.35, envMapIntensity: 1.6 }),
  putz = (c) => std(c, { map: PUTZ, normalMap: KORN, normalScale: new THREE.Vector2(0.25, 0.25), roughness: 0.95 });
