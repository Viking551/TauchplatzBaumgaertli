/* Wellenringe im Wasser */
let sink = 0,
  rt = 0;
/* Wellenringe um die Beine und den schwimmenden Körper */
const RINGT = canvasTex(128, 128, (g, w) => {
    const q = g.createRadialGradient(64, 64, 30, 64, 64, 63);
    q.addColorStop(0, 'rgba(255,255,255,0)');
    q.addColorStop(0.55, 'rgba(255,255,255,0)');
    q.addColorStop(0.72, 'rgba(255,255,255,.75)');
    q.addColorStop(0.84, 'rgba(210,230,235,.2)');
    q.addColorStop(0.93, 'rgba(255,255,255,.4)');
    q.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, w, w);
  }),
  RINGE = Array.from({ length: 12 }, () => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: RINGT, transparent: true, depthWrite: false, opacity: 0 }),
    );
    m.visible = false;
    m.renderOrder = 3;
    m.a = 9;
    world.add(m);
    return m;
  });
function ringe(dt) {
  const ob = me.cfg.ob || 0,
    nass = swim ? ob > 0.4 : pos.y < -0.06;
  rt -= dt * (vel > 0.25 ? 1 : 0.4);
  if (nass && rt <= 0) {
    rt = 0.34;
    const m = RINGE.find((m) => m.a >= 1);
    if (m) {
      m.a = 0;
      m.g = swim ? 1.5 : 0.5 + Math.min(1, -pos.y) * 0.8;
      m.position.set(
        pos.x + Math.sin(heading) * (swim ? 0.25 : 0.05) + (Math.random() - 0.5) * 0.2,
        0.014 + Math.random() * 0.006,
        pos.z + Math.cos(heading) * (swim ? 0.25 : 0.05) + (Math.random() - 0.5) * 0.2,
      );
      m.v = vel > 0.25 ? 0.6 : 0.3;
    }
  }
  for (const m of RINGE)
    if (m.a < 1) {
      m.a += dt / 1.7;
      m.visible = m.a < 1;
      const s = m.g * (0.35 + 1.5 * Math.sqrt(m.a));
      m.scale.set(s, 1, s);
      m.material.opacity = m.v * Math.pow(1 - m.a, 1.6) * Math.min(1, m.a * 8);
    }
}
