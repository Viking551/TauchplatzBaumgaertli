/* Luftblasen beim Tauchen */
let bt = 0;
function bubbles(dt) {
  bt -= dt;
  if (swim && (me.cfg.ob || 0) < 0.3 && bt <= 0) {
    bt = Math.random() < 0.65 ? 0.09 : 1.1;
    const b = bubs.find((b) => !b.visible);
    if (b) {
      b.visible = true;
      b.position.set(
        pos.x + Math.sin(heading) * 0.88 + (Math.random() - 0.5) * 0.12,
        pos.y + 0.16,
        pos.z + Math.cos(heading) * 0.88 + (Math.random() - 0.5) * 0.3,
      );
      b.scale.setScalar(0.5 + Math.random() * 1.3);
    }
  }
  steigen(dt);
}
function steigen(dt) {
  for (const b of bubs)
    if (b.visible) {
      b.position.y += dt * 2.4;
      b.position.x += Math.sin(t * 6 + b.scale.x * 9) * dt * 0.35;
      if (b.position.y > -0.05) b.visible = false;
    }
}
