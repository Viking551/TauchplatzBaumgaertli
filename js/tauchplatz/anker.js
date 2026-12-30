/* Alte Anker zwischen den Blöcken, 24 m */
{
  const rost = std('#6d4a35', { roughness: 0.95, metalness: 0.25, normalMap: KORN }),
    anker = (x, d, s, ry, rz) => {
      const g = new THREE.Group(),
        z = zAt(x, d);
      g.add(mesh(cylG(0.045, 0.06, 1.5, 12), rost, 0, 0.75, 0));
      const st = mesh(cylG(0.03, 0.03, 0.9, 10), rost, 0, 1.28, 0),
        ri = mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 24), rost, 0, 1.62, 0),
        bo = mesh(new THREE.TorusGeometry(0.55, 0.05, 10, 30, Math.PI * 0.8), rost, 0, 0.55, 0);
      st.rotation.x = Math.PI / 2;
      bo.rotation.z = Math.PI * 1.1;
      g.add(st, ri, bo);
      for (const e of [-1, 1]) {
        const p = mesh(new THREE.ConeGeometry(0.13, 0.3, 4), rost, e * 0.52, 0.42, 0);
        p.rotation.z = -e * 0.35;
        p.scale.z = 0.35;
        g.add(p);
      }
      g.scale.setScalar(s);
      g.rotation.set(-0.35, ry, rz, 'YXZ');
      W(g, x, ground(x, z) - 0.12, z);
    };
  anker(46, 24.2, 0.95, 0.5, 0.35);
  anker(47.1, 24.9, 0.75, -0.7, -0.5);
}
/* Die Pfeiler vom Steg beim Restaurant, zum Entdecken beim Tauchen (gebaut in js/welt/steg.js) */
spot('steg', 'Unter dem Steg vom Restaurant: die bewachsenen Pfeiler', STEG.x, ground(STEG.x, -20) / 2, -20, 5);
