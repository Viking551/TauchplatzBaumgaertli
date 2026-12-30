/* Gesicht der Figur: Augen, Brauen, Wimpern ansetzen */
function schmueckeGesicht(teile) {
  const { cfg, an, s, doll, skin } = teile;

  if (!doll && s !== 'k') {
    const F = s === 'f',
      w = wimpern(s),
      bas = (c, o = {}) => std(c, { roughness: 0.7, side: THREE.DoubleSide, envMapIntensity: 0.3, ...o }),
      kopf = (g, m) => an('head', new THREE.Mesh(g, m), 0, 0, 0);
    skin(geoOf(teil('augen', s)), std('#fff', { map: augeT(s), color: '#cfcac8', roughness: 0.1, envMapIntensity: 0.8 }));
    kopf(
      braue(s),
      bas(
        new THREE.Color(HAIR[cfg.hair])
          .lerp(new THREE.Color(F ? '#4a2f22' : '#2a1c14'), F ? 0.62 : 0.72)
          .multiplyScalar(F ? 1.15 : 1.0),
        { map: braueT(s), transparent: true, depthWrite: false, roughness: 0.9 },
      ),
    );
    kopf(w.haare, bas('#0a0706'));
    kopf(w.oben, bas(F ? '#0b0808' : '#33221a'));
    kopf(w.unten, bas(F ? '#4a2c24' : '#7a5344'));
  } else if (!doll) {
    skin(geoOf(teil('augen', s)), std('#fff', { map: haut('auge_' + s), roughness: 0.12, envMapIntensity: 1.1 }));
    skin(
      geoOf(teil('braue_f', s)),
      std(new THREE.Color(HAIR[cfg.hair]).lerp(new THREE.Color('#1c130e'), 0.45), {
        map: haut('braue_f'),
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    skin(
      geoOf(teil('wimpern', s)),
      std('#120c0a', { map: haut('wimpern'), transparent: true, alphaTest: 0.15, side: THREE.DoubleSide, depthWrite: false }),
    );
  }
}
