/* Blätter, Kronen und Standorte der Bäume */
/* Wald: Äste mit Blattbüscheln, Tannen, Büsche und Gras, alles instanziert */
const wind = (m, k = 0.05) => {
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = uT;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uT;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip=instanceMatrix[3].xyz;transformed.xz+=sin(uT*1.6+ip.x*2.+position.y*3.+position.x*2.)*${k.toFixed(3)}*max(0.,position.y+.6);\n#endif`,
      );
  };
  return m;
};
const blattT = (farben, n, form) =>
  canvasTex(256, 256, (g, w) => {
    g.clearRect(0, 0, w, w);
    for (let i = 0; i < n; i++) {
      const a = hash(i, 1) * 7,
        r = Math.sqrt(hash(i, 2)) * 0.41 * w,
        x = w / 2 + Math.cos(a) * r,
        y = w / 2 + Math.sin(a) * r,
        l = form === 'n' ? 10 : 9 + hash(i, 3) * 8;
      g.save();
      g.translate(x, y);
      g.rotate(hash(i, 4) * 7);
      g.fillStyle = farben[(hash(i, 5) * farben.length) | 0];
      g.beginPath();
      g.moveTo(-l, 0);
      g.quadraticCurveTo(0, -l * 0.62, l, 0);
      g.quadraticCurveTo(0, l * 0.62, -l, 0);
      g.fill();
      g.strokeStyle = 'rgba(230,240,180,.25)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(-l, 0);
      g.lineTo(l, 0);
      g.stroke();
      g.restore();
    }
  });
const LB = blattT(['#4d6b28', '#62822f', '#7b9a3d', '#3f5a24', '#8fa84a'], 210),
  TB = canvasTex(512, 512, (g, w) => {
    g.clearRect(0, 0, w, w);
    g.lineCap = 'round';
    for (let b = 0; b < 26; b++) {
      const y = 16 + b * 18.4,
        L = (b / 26) * 0.46 * w + 14;
      for (const s of [-1, 1]) {
        g.strokeStyle = '#3a2c1e';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(w / 2, y);
        g.lineTo(w / 2 + s * L, y + L * 0.32);
        g.stroke();
        for (let i = 0; i < L / 2; i++) {
          const t = i / (L / 2),
            x = w / 2 + s * L * t + (hash(i, b + 3) - 0.5) * 5,
            Y = y + L * 0.32 * t + (hash(i, b + 5) - 0.5) * 8,
            q = 8 + hash(i, b) * 11;
          g.strokeStyle = ['#24402a', '#2f5233', '#3c6239', '#1c3522'][(hash(i, b + 9) * 4) | 0];
          g.lineWidth = 2.2;
          g.beginPath();
          g.moveTo(x, Y);
          g.lineTo(x + s * q * 0.35, Y + q);
          g.moveTo(x, Y);
          g.lineTo(x + s * q * 0.7, Y - q * 0.35);
          g.stroke();
        }
      }
    }
  }),
  GB = canvasTex(128, 128, (g, w) => {
    g.clearRect(0, 0, w, w);
    for (let i = 0; i < 46; i++) {
      const x = 10 + hash(i, 1) * (w - 20),
        h = 40 + hash(i, 2) * 80,
        d = (hash(i, 3) - 0.5) * 46;
      g.fillStyle = ['#5e7031', '#7f8f45', '#95a058', '#4b5e2a', '#a8a368'][(hash(i, 4) * 5) | 0];
      g.beginPath();
      g.moveTo(x - 2.2, w);
      g.quadraticCurveTo(x + d * 0.3, w - h * 0.6, x + d, w - h);
      g.quadraticCurveTo(x + d * 0.3 + 3, w - h * 0.6, x + 2.6, w);
      g.fill();
    }
  });
const karten = (L) => {
  const P = [],
    N = [],
    U = [],
    I = [],
    e = new THREE.Euler(),
    q = new THREE.Quaternion(),
    v = V3(0, 0, 0),
    n = V3(0, 0, 0);
  for (const [x, y, z, s, a, b, c] of L) {
    q.setFromEuler(e.set(a, b, c));
    const o = P.length / 3;
    for (const [u, w] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ]) {
      v.set((u - 0.5) * s, (w - 0.5) * s, 0).applyQuaternion(q);
      v.x += x;
      v.y += y;
      v.z += z;
      P.push(v.x, v.y, v.z);
      n.copy(v)
        .add(V3(0, 0.45, 0))
        .normalize();
      N.push(n.x, n.y, n.z);
      U.push(u, w);
    }
    I.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  return g;
};
const krone = (n, s, sd) =>
  karten(
    Array.from({ length: n }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n,
        a = i * 2.4 + sd,
        r = Math.sqrt(1 - y * y),
        k = 0.62 + hash(i, sd) * 0.42;
      return [
        Math.cos(a) * r * k,
        y * k * 0.86,
        Math.sin(a) * r * k,
        s * (0.8 + hash(i, sd + 2) * 0.5),
        (hash(i, 3) - 0.5) * 1.6,
        hash(i, 4) * 6.3,
        (hash(i, 5) - 0.5) * 1.2,
      ];
    }),
  );
const trees = [];
for (const [x, z] of [
  [-24, 6.8],
  [-20.5, 5],
  [-17, 7.4],
  [-13.4, 5.8],
  [-10.6, 8.2],
  [-6.6, 8.6],
  [0.6, 8.3],
  [4.4, 7.3],
  [8, 6],
  [11.4, 7.6],
  [15, 5.4],
  [18.4, 7.8],
  [22, 5.6],
  [26, 7.4],
  [30, 4],
  [34.5, 1.6],
  [40, 3],
]) {
  trees.push([x, z, 1]);
  block.push([x, z, 0.4]);
}
for (let i = 0; i < 300; i++) {
  const x = -70 + hash(i, 11) * 140,
    z = 22 + hash(i, 12) * 44,
    h = hillZ(x);
  if (z < h + 1.5 || (x > -1 && x < 19 && z < 35.5) || (x < -27 && z < 40)) continue;
  trees.push([x, z, i % 5 < 3 ? 0 : 2]);
}
for (let i = 0; i < 330; i++) {
  const x = 70 + hash(i, 31) * 166,
    z = -14 + hash(i, 32) * 62,
    h = hillZ(x),
    rz = strasseZ(x);
  if (Math.abs(z - rz) < 4.4 || z + shore(x, z) < 3.5 || (x > 52 && x < 112 && z < rz) || (x > 174 && z < 8 && z > -14)) continue;
  if (z < h + 1) {
    if (hash(i, 33) > 0.3) continue;
    trees.push([x, z, 0]);
  } else trees.push([x, z, i % 5 < 3 ? 0 : 2]);
}
