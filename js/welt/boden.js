/* Boden und Seegrund */
// Hindernisse: Kreise [x,z,r] oder Rechtecke [x0,x1,z0,z1]; Y0 = Höhe von Strasse und Platz
/* Rasen rund um die zwei Häuser auf der Landzunge */
const wiese = (x) => ss(54, 62, x) * (1 - ss(100, 108, x));
/* Gelände */
for (const [B, T, nx, nz, cx, cz] of [
  [222, 200, 288, 320, 31, -34],
  [112, 150, 70, 110, 197, -5],
]) {
  const g = new THREE.PlaneGeometry(B, T, nx, nz);
  g.rotateX(-Math.PI / 2);
  g.translate(cx, 0, cz);
  const p = g.attributes.position;
  /* Reihen an der Wand viel dichter legen, damit sie senkrecht wirkt */
  if (nz === 320)
    for (let i = 0; i < p.count; i++) {
      const j = nz - Math.floor(i / (nx + 1));
      p.setZ(i, j < 72 ? 66 - (j / 72) * 65 : j < 188 ? 1 - ((j - 72) / 116) * 33 : -32 - ((j - 188) / 132) * 122);
    }
  const c = [],
    C = new THREE.Color(),
    D = new THREE.Color(),
    mix = (a, b, t) => C.set(a).lerp(D.set(b), Math.max(0, Math.min(1, t)));
  /* Farbe je Punkt: rot Gras, grün Laubboden, blau Fels */
  const bl = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      y = ground(x, z),
      e = z + shore(x, z);
    /* an der Steilwand liegt der Absprung hinter der gebauten Felswand, damit nichts durch sie hindurchsticht */
    let h = y;
    if (x > 60 && x < 142 && z < 4 && z > -90) {
      const [q, u] = anDerKante(x, z);
      if (q > -2.4 && q < 2.2 && u > 2) h = Math.min(y, ground(...wandOrt(u, 2.2)) - 0.05);
    }
    p.setY(i, h);
    const st = Math.abs(ground(x, z - 0.6) - ground(x, z + 0.6)) / 1.2,
      n = fbm(x * 0.35 + 40, z * 0.35 + 40, 3);
    let a = 0,
      b = 0,
      f = 0,
      k = 1;
    if (e > 9.2) {
      if (z > hillZ(x)) {
        b = 1;
        f = ss(0.95, 1.35, st) * 1.6;
        a = ss(0.5, 0.66, n) * 0.7;
      } else {
        a = Math.max(ss(0.36, 0.55, n), wiese(x) * 0.95);
        b = 1 - a;
      }
    } else if (e > -1.2) {
      if (x < -26) f = 1;
      else if (x > -12 && x < -0.6 && e < 7.5) {
        f = 0.35 + 0.4 * n;
        b = 0.6;
      } else if (e < 1.2) {
        f = 1;
      } else {
        b = 1;
        a = Math.max(ss(0.5, 0.68, n), wiese(x) * ss(2, 4, e) * 2);
        f = ss(0.9, 1.4, st) * 0.7;
      }
      k = e < 0.25 ? 0.55 : 1;
    } else {
      f = 0.55 + ss(0.6, 1.4, st) * 0.5;
      b = 0.25 * (1 - f);
      k = 0.9;
      /* Schneise beim Einstieg: helles, abgescheuertes Geröll */
      const sn = schneise(x, z);
      f += sn * 0.5;
      b *= 1 - sn;
      k += sn * 0.32;
    }
    const s = a + b + f;
    c.push(a / s, b / s, f / s);
    bl.push(k);
  }
  g.setAttribute('misch', new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute('nass', new THREE.Float32BufferAttribute(bl, 1));
  g.computeVertexNormals();
  const M = std('#ffffff', { roughness: 0.95 });
  M.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tG: { value: GRAS }, tL: { value: LAUB }, tF: { value: FELS }, tN: { value: FELSN }, uT, uC });
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec3 misch;attribute float nass;varying vec3 vM,vP;varying float vN;',
      )
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=misch;vN=nass;vP=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform sampler2D tG,tL,tF,tN;uniform float uT,uC;varying vec3 vM,vP;varying float vN;',
      )
      .replace(
        '#include <map_fragment>',
        `vec2 q=vP.xz;vec3 m=vM;float gr=texture2D(tF,q*.021).r;float fein=texture2D(tF,q*.31).g;m.r*=smoothstep(.1,.6,m.r+(fein-.45)*.9);m.b*=smoothstep(.05,.5,m.b+(fein-.45)*.8);m/=max(.001,m.r+m.g+m.b);
   float ny=smoothstep(.35,.75,abs(normalize(cross(dFdx(vP),dFdy(vP))).y));vec3 cF=mix(texture2D(tF,vec2(vP.x*.16+vP.z*.13,vP.y*.16)).rgb,texture2D(tF,q*.13).rgb,smoothstep(.35,.75,abs(normalize(cross(dFdx(vP),dFdy(vP))).y)));
   vec3 c=mix(texture2D(tG,vP.xy*.37).rgb,texture2D(tG,q*.37).rgb,ny)*m.r+mix(texture2D(tL,vP.xy*.33).rgb,texture2D(tL,q*.33).rgb,ny)*m.g+cF*m.b;c*=(.62+gr*.8)*vN;
   if(vP.y<-.3){c=mix(c,vec3(.33,.36,.27)*(.5+fein),.42);if(uC>0.){float a=texture2D(tF,q*.12+uT*.013).r,b=texture2D(tF,q.yx*.15-uT*.011).r;c*=1.+uC*2.6*pow(1.-abs(a-b)*2.,14.)*exp(vP.y*.09);}}
   diffuseColor.rgb*=c;`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `vec3 nd=texture2D(tN,vP.xz*.24).xyz*2.-1.;normal=normalize(normal+(viewMatrix*vec4(nd.x,0.,-nd.y,0.)).xyz*(.25+.65*vM.b));`,
      );
  };
  const m = new THREE.Mesh(g, M);
  m.receiveShadow = true;
  world.add(m);
}
