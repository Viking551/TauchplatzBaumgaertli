/* Frisur und Kopfbedeckung aufsetzen */
function setzeFrisurAuf(teile) {
  const { cfg, land, an, s, m, doll, skin, az, top, ht } = teile;

  /* Haare */
  const hj = m.J('head'),
    kf = KOPF[s],
    hy = m.top - kf.h * 0.98;
  let hz = hj.z + 0.018 * m.f;
  {
    const b = teil('koerper', s);
    let a = -9,
      z = 9;
    for (let i = 0; i < b.n; i++)
      if (Math.abs(b.pos[i * 3 + 1] - hy - 0.02) < 0.02 && Math.abs(b.pos[i * 3]) < 0.03) {
        a = Math.max(a, b.pos[i * 3 + 2]);
        z = Math.min(z, b.pos[i * 3 + 2]);
      }
    hz = (a + z) / 2;
  }
  if (!doll) {
    const st = az && cfg.style === 'offen' ? 'zoepfli' : cfg.style,
      schnitt = !!SCHNITTE[st],
      los = st === 'offen' || schnitt, // aus einzelnen Strähnen
      d = schnitt ? haarschnitt(s, st) : los ? wellen(s, top.k, hz) : teil('haar_' + st, s);
    let hd = d;
    if (!los && (top.k === 'hoodie' || az) && /offen|zopf|zoepfli/.test(st)) {
      const p = new Float32Array(d.pos);
      for (let i = 0; i < d.n; i++) {
        const z = p[i * 3 + 2] - m.hz,
          y = p[i * 3 + 1];
        if (z < 0.02) p[i * 3 + 2] -= 0.082 * m.f * ss(m.hals + 0.13 * m.f, m.hals + 0.045 * m.f, y) * ss(0.02, -0.03, z);
      }
      hd = { ...d, pos: p, nor: null };
    }
    if (ht) {
      const p = new Float32Array(hd.pos);
      for (let i = 0; i < d.n; i++) {
        const x = p[i * 3],
          y = p[i * 3 + 1] - hy,
          z = p[i * 3 + 2] - hz;
        if (y > -0.1) {
          const k0 = 0.97 / Math.max(0.97, Math.sqrt((x / kf.x) ** 2 + (Math.max(0, y) / kf.h) ** 2 + (z / kf.z) ** 2)),
            k =
              1 +
              (k0 - 1) *
                (ht.k === 'cap'
                  ? ss(-0.075, -0.045, y)
                  : Math.abs(Math.atan2(x, z)) > 1
                    ? ss(-0.1, -0.075, y)
                    : y > -0.012
                      ? 1
                      : 0);
          p[i * 3] = x * k;
          p[i * 3 + 1] = hy + Math.min(y > 0 ? y * k : y, kf.h * 0.95);
          p[i * 3 + 2] = hz + z * k;
        }
      }
      hd = { ...d, pos: p, nor: null };
    }
    let hi = hd.idx;
    if (ht) {
      const k = [],
        q = (i) =>
          (hd.pos[i * 3 + 1] > hy + 0.036 * m.f ||
            (ht.k === 'beanie' && hd.pos[i * 3 + 1] > hy - 0.045 * m.f && hd.pos[i * 3 + 2] < hz)) &&
          Math.abs(hd.pos[i * 3 + 2] - hz) < kf.z * 1.1;
      for (let i = 0; i < hi.length; i += 3) if (!(q(hi[i]) && q(hi[i + 1]) && q(hi[i + 2]))) k.push(hi[i], hi[i + 1], hi[i + 2]);
      hi = new Uint16Array(k);
    }
    /* Pony verschwindet unter Mütze und Cap */
    if (ht && schnitt) {
      const k = [],
        q = (i) => hd.pos[i * 3 + 1] < hy + 0.05 && hd.pos[i * 3 + 2] > hz + 0.045;
      for (let i = 0; i < hi.length; i += 3) if (!(q(hi[i]) || q(hi[i + 1]) || q(hi[i + 2]))) k.push(hi[i], hi[i + 1], hi[i + 2]);
      hi = new Uint16Array(k);
    }
    const hg = geoOf(hd, hi);
    if (los) hg.setAttribute('color', new THREE.BufferAttribute(d.c, 3));
    const haar = skin(
      hg,
      std(los ? new THREE.Color(HAIR[cfg.hair]).multiplyScalar(1.35) : HAIR[cfg.hair], {
        map: los ? STRAEHNE() : haut('haar_' + st),
        vertexColors: los,
        alphaTest: los ? 0.3 : 0.32,
        roughness: los ? 0.66 : 0.62,
        side: THREE.DoubleSide,
        alphaToCoverage: schnitt,
        envMapIntensity: 0.6,
      }),
    );
    if (az) land.push(haar);
    if (cfg.bart && s === 'm') {
      const b = teil('koerper', s),
        k = [],
        p = new Float32Array(b.pos),
        U = new Float32Array(b.n * 2);
      const yk = hj.y,
        ok = (i) => {
          const x = b.pos[i * 3],
            y = b.pos[i * 3 + 1],
            z = b.pos[i * 3 + 2],
            r = y - (m.top - 0.232);
          return (
            z > hj.z + 0.012 &&
            r < 0.075 &&
            r > -0.004 + Math.max(0, 0.03 - (z - hj.z)) * 0.6 &&
            !(r > 0.032 && r < 0.049 && Math.abs(x) < 0.026) &&
            !(r > 0.058 && Math.abs(x) < 0.03 && z > hj.z + 0.1)
          );
        };
      for (let i = 0; i < b.n; i++) {
        for (let q = 0; q < 3; q++) p[i * 3 + q] += b.nor[i * 3 + q] * 0.0035;
        U[i * 2] = b.uv[i * 2] * 26;
        U[i * 2 + 1] = b.uv[i * 2 + 1] * 26;
      }
      for (let i = 0; i < b.idx.length; i += 3)
        if (ok(b.idx[i]) && ok(b.idx[i + 1]) && ok(b.idx[i + 2])) k.push(b.idx[i], b.idx[i + 1], b.idx[i + 2]);
      skin(
        geoOf({ ...b, pos: p, uv: U }, new Uint16Array(k)),
        std(HAIR[cfg.hair], { map: BART(), transparent: true, roughness: 0.9, depthWrite: false }),
      ).userData.eigen = 1;
    }
  }
  if (ht) {
    const h = HUT[ht.k](ht, kf);
    h.rotation.x = ht.k === 'cap' ? -0.1 : -0.12;
    if (az) land.push(h);
    an('head', h, 0, hy + (ht.k === 'cap' ? 0.026 : 0.022) * m.f, hz - (ht.k === 'cap' ? 0.004 : 0));
  }
  return { kf, hz };
}
