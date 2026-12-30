/* Startfiguren und Taucher am See */
const pair = [
  makeFigure({ sex: 'f', skin: 0, hair: 0, style: 'zoepfli', fit: {} }),
  makeFigure({ sex: 'k', skin: 0, hair: 3, style: 'fransen', fit: {} }),
  makeFigure({ sex: 'm', skin: 0, hair: 1, fit: {} }),
];
pair.forEach((f, i) => {
  f.root.position.set(9.95 - i * 0.95, Y0 + 0.17, 20.9);
  f.root.rotation.y = Math.PI;
  world.add(f.root);
});
const npc = makeFigure({ sex: 'm', skin: 1, hair: 2, bart: true, fit: { oben: 'hhm', beine: 'hose', kopf: 'mutze' } });
npc.root.position.set(-5.6, ground(-5.6, 9.8) + 0.02, 9.8);
npc.root.rotation.y = 0.5;
block.push([-5.6, 9.8, 0.55]);
