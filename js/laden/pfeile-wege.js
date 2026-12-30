/* Laden: Pfeile, Markierung, wo man gehen kann */
const raus = mesh(new THREE.ConeGeometry(0.16, 0.34, 4), new THREE.MeshBasicMaterial({ color: '#f2c230' }), 0, 2.2, 7);
raus.rotation.x = Math.PI;
inn.add(raus);
const zumStudio = raus.clone();
zumStudio.position.set(7.1, 2.2, 5.85);
inn.add(zumStudio);
const glow = [0, 1].map(() => {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(0.8, 1),
    new THREE.MeshBasicMaterial({ color: '#f2c230', transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }),
  );
  m.visible = false;
  inn.add(m);
  return m;
});
const inFree = (x, z) => {
  if (Math.abs(x) > RX - 0.5 || z < Z0 + 0.95 || z > Z1 - 0.35) return false;
  for (const b of wBlock) if (x > b[0] - 0.32 && x < b[1] + 0.32 && z > b[2] - 0.32 && z < b[3] + 0.32) return false;
  return true;
};
