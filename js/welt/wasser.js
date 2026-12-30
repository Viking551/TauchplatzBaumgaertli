/* Wasseroberfläche */
/* Wasser: zwei Wellenschichten, spiegelt den Himmel */
const water = W(
  new THREE.Mesh(
    new THREE.PlaneGeometry(900, 430),
    std('#173f44', {
      roughness: 0.07,
      metalness: 0.02,
      transparent: true,
      opacity: 0.86,
      side: THREE.DoubleSide,
      envMapIntensity: 1.15,
    }),
  ),
  0,
  0,
  -211,
);
water.rotation.x = -Math.PI / 2;
water.material.onBeforeCompile = (s) => {
  Object.assign(s.uniforms, { tW: { value: WELLE }, uT });
  s.vertexShader = s.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vP;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader = s.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform sampler2D tW;uniform float uT;varying vec3 vP;')
    .replace(
      '#include <normal_fragment_maps>',
      `{vec2 q=vP.xz;float weit=1./(1.+length(vViewPosition)*.022);vec3 a=texture2D(tW,q*.11+vec2(uT*.016,uT*.01)).xyz*2.-1.,b=texture2D(tW,q.yx*.047-vec2(uT*.008,uT*.012)).xyz*2.-1.,c=texture2D(tW,q*.33+vec2(-uT*.03,uT*.022)).xyz*2.-1.;vec2 n=(a.xy*.55+b.xy*.8+c.xy*.28)*weit*.42;normal=normalize((viewMatrix*vec4(n.x,1.,n.y,0.)).xyz);if(!gl_FrontFacing)normal=-normal;/* am Ufer klarer, damit man Beine und Stufen im Wasser sieht */else diffuseColor.a*=mix(.5,1.,smoothstep(1.5,13.,-q.y));}`,
    );
};
