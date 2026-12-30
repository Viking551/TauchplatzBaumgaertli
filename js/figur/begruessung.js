/* Begrüssung: drei Küsse, Hand geben, High-Five */
const KUSS = [1.15, 2.2, 3.3],
  GR = { l: 0.08, d: 0.021 };
/* Begrüssung zweier Figuren. a kommt auf b zu; art: 'kuss' (auf die Wange), 'hand' (b wehrt ab, dann Händedruck), 'fuenf' (Kind klatscht ab).
   Kontaktpunkte werden in jedem Bild nachgeführt, darum passt es für jede Körpergrösse. */
function begruessung(a, b, art, A, mb, hb, sag) {
  const T = { kuss: 6.0, hand: 6.4, fuenf: 3.6 }[art],
    P0 = V3(A.x, 0, A.z),
    ri = V3(A.x - mb.x, 0, A.z - mb.z);
  if (ri.lengthSq() < 1e-4) ri.set(0, 0, 1);
  ri.normalize();
  const kl = a.cfg.sex === 'k',
    dist = art === 'kuss' ? 0.74 : kl ? 0.72 : 0.74,
    ZP = V3(mb.x + ri.x * dist, 0, mb.z + ri.z * dist),
    h1 = Math.atan2(ri.x, ri.z),
    h0 = A.h;
  let t = 0,
    neig = 0.8,
    ha = 0,
    hb_ = 0,
    gesagt = 0,
    v = 0;
  const off = V3(0, 0, 0),
    z = (x, y, q) => ss(x, y, q),
    dw = (x, y) => ((((y - x + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI,
    st = { x: A.x, z: A.z, h: A.h, mx: mb.x, mz: mb.z, mh: hb, fertig: false, richtung: h1, p: 0 };
  const weg = P0.distanceTo(ZP),
    t1 = Math.max(0.45, weg / 1.15);
  const R = (y, l = 0.5, d = 0.3, h = 0) => [y, 0, l, d, h];
  st.tick = (dt, zeit) => {
    t += dt;
    const u = Math.min(1, t / t1),
      e = u * u * (3 - 2 * u),
      x = P0.x + (ZP.x - P0.x) * e,
      zz = P0.z + (ZP.z - P0.z) * e;
    v = dt > 0 ? (weg * 6 * u * (1 - u)) / t1 : 0;
    const q = t - t1;
    st.p = q / T;
    st.h = h0 + dw(h0, h1 + Math.PI) * z(0, 0.5, t / t1 + 0.0);
    st.mh = hb + dw(hb, h1) * z(0, 0.6, t);
    let wa = 0,
      wb = 0,
      ga = {},
      gb = {},
      zurueck = 0;
    if (art === 'kuss') {
      /* links, rechts, links: c = +1 linke Wange, -1 rechte Wange */
      const c = 1 - 2 * z(1.35, 1.95, q) + 2 * z(2.45, 3.05, q),
        n = neig;
      st.c = c;
      st.nah = Math.max(...KUSS.map((k) => z(k - 0.28, k - 0.04, q) * (1 - z(k + 0.14, k + 0.34, q))));
      wa = z(0.0, 0.75, q) * (1 - z(3.6, 4.4, q));
      wb = z(0.1, 0.8, q) * (1 - z(3.7, 4.5, q));
      ga = {
        spine05: [0.16 * n, 0, 0],
        spine03: [0.2 * n, -0.06 * c, -0.03 * c],
        spine01: [0.18 * n, -0.06 * c, -0.04 * c],
        neck: [0.1 * n, -0.14 * c, -0.05 * c],
        head: [-0.12 * n, -0.34 * c, -0.1 * c],
        L: [0.62, 0.12, 0.95, 0.5, 0.2],
        R: [0.62, 0.12, 0.95, 0.5, 0.2],
      };
      gb = {
        spine05: [0.07, 0, 0],
        spine03: [0.06, 0.04 * c, 0],
        spine01: [0.03, 0.05 * c, 0],
        neck: [0.02, -0.16 * c, -0.03 * c],
        head: [0.02, -0.38 * c, -0.1 * c],
        L: [0.42, 0.1, 0.95, 0.4, 0.2],
        R: [0.42, 0.1, 0.95, 0.4, 0.2],
      };
      KUSS.forEach((k, i) => {
        if (q > k && gesagt === i) {
          gesagt++;
          sag(i ? 'herz' : 'kuss');
        }
      });
    } else if (art === 'hand') {
      const ab = z(0.0, 0.3, q) * (1 - z(1.55, 2.05, q)),
        g = z(1.75, 2.25, q) * (1 - z(4.6, 5.3, q)),
        wed = Math.sin(q * 9) * 0.1 * z(0.3, 0.5, q) * (1 - z(1.2, 1.5, q)),
        sch = Math.sin((q - 2.9) * 8.5) * 0.09 * z(2.9, 3.1, q) * (1 - z(4.1, 4.4, q));
      if (q > 0.05 && !gesagt) {
        gesagt = 1;
        sag('hand');
      }
      zurueck = 0.16 * ab;
      const vorw = 0.42 * z(-0.35, 0.15, q) * (1 - z(0.25, 0.7, q));
      if (ab > g) {
        wb = ab;
        gb = {
          hand: { flachR: ab, flachL: ab },
          R: [1.02, 0.16 + wed, 1.5, 0.3, 1.5],
          L: [1.02, 0.16 - wed, 1.5, 0.3, 1.5],
          spine05: [-0.05, 0, 0],
          spine03: [-0.1, 0, 0],
          spine01: [-0.06, 0, 0],
          neck: [-0.02, 0, 0],
          head: [0.05, wed * 1.6, 0],
        };
      } else {
        wb = g;
        gb = {
          hand: { griff: z(2.45, 2.85, q) * (1 - z(4.3, 4.7, q)) },
          spine03: [0.05, 0.1, 0],
          spine01: [0.02, 0.05, 0],
          neck: [0, -0.05, 0],
          head: [0.05, -0.08, 0],
        };
      }
      const ga_ = z(2.05, 2.6, q) * (1 - z(4.6, 5.3, q));
      if (ga_ > 0) {
        wa = ga_;
        ga = {
          hand: { griff: z(2.55, 2.95, q) * (1 - z(4.3, 4.7, q)) },
          spine03: [0.07, 0.1, 0],
          spine01: [0.03, 0.05, 0],
          neck: [0.03, -0.05, 0],
          head: [0.07, -0.08, 0],
        };
      } else {
        wa = vorw > 0 ? 1 : 0;
        ga = { spine05: [0.3 * vorw, 0, 0], spine03: [0.3 * vorw, 0, 0], neck: [0.1 * vorw, 0, 0], head: [-0.1 * vorw, 0, 0] };
      }
      st.hg = [ga_, g, sch];
    } else {
      wb = z(0.0, 0.5, q) * (1 - z(1.7, 2.3, q));
      wa = z(0.15, 0.7, q) * (1 - z(1.5, 2.1, q));
      const hol = 0.28 * z(0.7, 0.9, q) * (1 - z(0.95, 1.08, q));
      gb = {
        hand: { flachR: wb },
        R: [0.62 + hb_, 0, 1.35, 0.3, 1.5],
        spine05: [0.12, 0, 0],
        spine03: [0.14, 0, 0],
        head: [0.1, 0, 0],
      };
      ga = { hand: { flachR: wa }, R: [1.75 + ha - hol, 0, 0.7, 0.3, 1.5], head: [-0.16, 0, 0] };
      if (t > 0.1 && !gesagt) {
        gesagt = 1;
        sag('fuenf');
      }
    }
    a.cfg.geste = { w: wa, ...ga };
    b.cfg.geste = { w: wb, ...gb };
    a.root.position.set(x + off.x, A.y || 0, zz + off.z);
    a.root.rotation.y = st.h;
    b.root.position.set(mb.x - ri.x * zurueck, mb.y || 0, mb.z - ri.z * zurueck);
    b.root.rotation.y = st.mh;
    st.mx = mb.x - ri.x * zurueck;
    st.mz = mb.z - ri.z * zurueck;
    a.animate(dt, zeit, u < 1 ? v : 0, false);
    b.animate(dt, zeit, 0, false);
    /* Händedruck: beide Hände treffen sich vor der Körpermitte, Handfläche an Handfläche, Daumen oben */
    if (art === 'hand') {
      if (st.hg) {
        const [wA, wB, sch] = st.hg,
          F = ri.clone().negate(),
          Li = V3(F.z, 0, -F.x),
          ho = ((a.hoehe + b.hoehe) / 2) * 0.635 + (A.y || 0),
          C = V3((x + st.mx) / 2, ho + sch * 0.42, (zz + st.mz) / 2),
          k = 0.42,
          dA = F.clone().multiplyScalar(Math.cos(k)).addScaledVector(Li, Math.sin(k)),
          nA = Li.clone().multiplyScalar(Math.cos(k)).addScaledVector(F, -Math.sin(k)),
          f_ = (fg, d, n, w, o) => {
            const hd = d
                .clone()
                .addScaledVector(V3(0, 1, 0), 0.02)
                .normalize(),
              of = (1 - w) * 0.05,
              m = fg.cfg.sex === 'm' ? 1.12 : 1;
            fg.greifArm('R', {
              ziel: C.clone()
                .addScaledVector(d, -GR.l * m - of * 2 + o)
                .addScaledVector(n, -GR.d * m - of)
                .add(V3(0, -0.012 - of, 0)),
              hd,
              hp: n,
              w,
            });
          };
        f_(a, dA, nA, wA, 0);
        f_(b, dA.clone().negate(), nA.clone().negate(), wB, 0);
      }
      if (q >= T) {
        st.fertig = true;
        a.cfg.geste = b.cfg.geste = null;
      }
      st.x = x;
      st.z = zz;
      return st;
    }
    /* Kontakt: a so verschieben, dass sich Mund und Wange oder die Hände genau treffen */
    let ko = 0,
      p1,
      p2;
    if (art === 'kuss') {
      ko = z(0.2, 0.95, q) * (1 - z(3.45, 4.3, q));
      p1 = a.ort('mund');
      p2 = b
        .ort('wangeR')
        .lerp(b.ort('wangeL'), (st.c + 1) / 2)
        .addScaledVector(ri, 0.01 + 0.04 * (1 - st.nah) + 0.11 * (1 - st.c * st.c));
    } else {
      ko = art === 'hand' ? z(2.2, 2.85, q) * (1 - z(4.5, 5.1, q)) : z(0.4, 1, q) * (1 - z(1.2, 1.8, q));
      p1 = a.ort('handR');
      p2 = b.ort('handR').addScaledVector(ri, art === 'hand' ? -0.02 : 0.03);
    }
    const f = 1 - Math.exp(-dt * (art === 'kuss' ? 16 : 10)),
      dx = (p2.x - p1.x + off.x) * ko - off.x,
      dz = (p2.z - p1.z + off.z) * ko - off.z,
      dy = p2.y - p1.y;
    off.x += dx * f;
    off.z += dz * f;
    const l = Math.hypot(off.x, off.z);
    if (l > 0.5) {
      off.x *= 0.5 / l;
      off.z *= 0.5 / l;
    }
    if (ko > 0.02) {
      if (art === 'kuss') neig = clamp(neig - dy * dt * 22, 0.35, 2.1);
      else {
        ha = clamp(ha + dy * dt * 7, -0.6, 0.8);
        hb_ = clamp(hb_ - dy * dt * 7, -0.5, 0.6);
      }
    }
    st.x = x + off.x;
    st.z = zz + off.z;
    st.ab = p1.distanceTo(p2);
    if (q >= T) {
      st.fertig = true;
      a.cfg.geste = b.cfg.geste = null;
    }
    return st;
  };
  return st;
}
