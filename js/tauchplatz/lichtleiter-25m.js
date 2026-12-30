/* 3D-gedruckte Dose mit einem Lichtleiter auf dem grossen Block rechts vom Baum, 25 m.
   Hält man die Lampe an das Kabelende, läuft das Licht durch das Kabel und es leuchtet auf der ganzen Länge */
const LWL = { an: false, licht: 0, nacht: false, dunkel: 0, w: 0, front: 0 };
{
  const [x, y0, z] = GEROELL.dose,
    druck = normalTex(64, 2.2, (u, v) => Math.abs(Math.sin(v * Math.PI * 16)));
  druck.wrapS = druck.wrapT = THREE.RepeatWrapping;
  druck.repeat.set(1, 3);
  const pl = std('#e6e8e6', {
      roughness: 0.55,
      normalMap: druck,
      normalScale: new THREE.Vector2(0.8, 0.8),
      side: THREE.DoubleSide,
    }),
    st = new THREE.Raycaster(V3(x, 0, z), V3(0, -1, 0)),
    y = (st.intersectObject(GEROELL.block)[0] || { point: { y: y0 } }).point.y - 0.02,
    g = new THREE.Group();
  /* Dose: aussen, innen, Boden, Rand und Rippen */
  g.add(
    mesh(new THREE.CylinderGeometry(0.15, 0.145, 0.24, 48, 1, true), pl, 0, 0.12, 0),
    mesh(new THREE.CylinderGeometry(0.132, 0.132, 0.23, 48, 1, true), pl, 0, 0.125, 0),
    mesh(cyl(0.145, 0.145, 0.02, 48), pl, 0, 0.012, 0),
  );
  const rand = mesh(new THREE.TorusGeometry(0.142, 0.012, 12, 48), pl, 0, 0.24, 0);
  rand.rotation.x = Math.PI / 2;
  g.add(rand);
  for (let i = 0; i < 16; i++) {
    const w = (i / 16) * Math.PI * 2;
    g.add(mesh(new THREE.CapsuleGeometry(0.009, 0.17, 4, 8), pl, Math.cos(w) * 0.15, 0.12, Math.sin(w) * 0.15));
  }
  W(g, x, y, z);
  /* Kabel: Ende ragt aus der Dose, eine Schlaufe darin, dann in Windungen um die Äste und den Stamm */
  const P = [V3(-0.05, 0.47, -0.1), V3(-0.045, 0.36, -0.075), V3(-0.04, 0.2, -0.04)];
  for (let i = 0; i < 9; i++) P.push(V3(Math.cos(3.6 + i * 1.05) * 0.1, 0.07 + i * 0.012, Math.sin(3.6 + i * 1.05) * 0.1));
  P.push(V3(0.1, 0.29, -0.02), V3(0.3, 0.42, -0.04));
  P.forEach((p) => p.add(V3(x, y, z)));
  /* in Windungen um einen Ast oder den Stamm. von, bis: Anteil der Länge; n = Windungen, w0 = Startwinkel */
  const B0 = V3(BAUM.x, BAUM.y, BAUM.z),
    wickle = (k, dick, von, bis, n, w0) => {
      const N = Math.round(Math.abs(n) * 9);
      for (let i = 0; i <= N; i++) {
        const v = von + ((bis - von) * i) / N,
          t_ = k.getTangentAt(v),
          a = V3(0, 0, 1).addScaledVector(t_, -t_.z).normalize(),
          b = V3().crossVectors(t_, a),
          w = w0 + (i / N) * n * Math.PI * 2,
          r = dick * (1 - v * 0.72) + 0.035;
        P.push(
          k
            .getPointAt(v)
            .add(B0)
            .addScaledVector(a, Math.cos(w) * r)
            .addScaledVector(b, Math.sin(w) * r),
        );
      }
    },
    /* Durchhang zwischen dem letzten Punkt und dem nächsten Ast */
    bogen = (k, v, tief) => {
      const a = P[P.length - 1],
        b = k.getPointAt(v).add(B0);
      for (const f of [0.25, 0.5, 0.75])
        P.push(
          V3()
            .lerpVectors(a, b, f)
            .add(V3(0, -tief * 4 * f * (1 - f), 0)),
        );
    },
    [A1, A2, A3] = [0, 3, 1].map((i) => BAUM.aeste[i]);
  bogen(A1.kurve, 0.82, 0.3);
  wickle(A1.kurve, A1.r, 0.82, 0.12, 6, 0);
  wickle(BAUM.stamm, 0.33, 0.36, 0.54, 3, 1);
  wickle(A2.kurve, A2.r, 0.1, 0.8, 6, 0);
  bogen(A3.kurve, 0.8, 0.45);
  wickle(A3.kurve, A3.r, 0.8, 0.2, 5, 0);
  const e_ = P[P.length - 1];
  for (const [dx, dy, dz] of [
    [0.12, -0.35, -0.12],
    [0.2, -0.9, -0.2],
    [0.18, -1.4, -0.22],
  ])
    P.push(V3(e_.x + dx, e_.y + dy, e_.z + dz));
  const kurve = new THREE.CatmullRomCurve3(P, false, 'centripetal'),
    uL = { value: 0 },
    uF = { value: 0 },
    uD = { value: 0 },
    uN = { value: new THREE.Color() },
    stoff = (halo) =>
      new THREE.ShaderMaterial({
        uniforms: {
          uL,
          uF,
          uD,
          uN,
          uT,
          fogColor: { value: new THREE.Color() },
          fogNear: { value: 1 },
          fogFar: { value: 100 },
        },
        fog: true,
        transparent: true,
        depthWrite: false,
        blending: halo ? THREE.AdditiveBlending : THREE.NormalBlending,
        vertexShader: `varying float vU,vT,vK;
          void main(){vU=uv.x;vec4 p=modelViewMatrix*vec4(position,1.);vT=-p.z;
          vK=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}`,
        fragmentShader: `uniform float uL,uF,uD,uT,fogNear,fogFar;uniform vec3 fogColor;varying float vU,vT,vK;
          void main(){
          float an=uL*(1.-smoothstep(uF-.06,uF+.005,vU)),
            hell=an*mix(1.15,.62,vU)*(.94+.06*sin(vU*90.-uT*5.)),
            f=smoothstep(fogNear,fogFar,vT);
          ${
            halo
              ? `float a=pow(vK,2.6)*hell*mix(.22,.62,uD)*(1.-f*.8);
          gl_FragColor=vec4(vec3(1.,.86,.62)*a,a);`
              : `vec3 aus=mix(vec3(.5,.58,.55)*mix(1.,.12,uD),fogColor,f),c=mix(aus,vec3(1.,.96,.86)*1.25,min(1.,hell)*(1.-f*.55));
          gl_FragColor=vec4(c,mix(.55,1.,min(1.,hell)));`
          }
          #include <encodings_fragment>
          }`,
      });
  kurve.arcLengthDivisions = 4000;
  for (const [r, halo] of [
    [0.013, false],
    [0.13, true],
  ]) {
    const m = new THREE.Mesh(new THREE.TubeGeometry(kurve, 1300, r, halo ? 8 : 6), stoff(halo));
    m.frustumCulled = false;
    m.renderOrder = halo ? 4 : 3;
    world.add(m);
  }
  /* heller Punkt, wo die Lampe das Kabelende trifft */
  const punkt = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: canvasTex(64, 64, (c) => {
        const l = c.createRadialGradient(32, 32, 0, 32, 32, 32);
        l.addColorStop(0, 'rgba(255,250,230,1)');
        l.addColorStop(0.25, 'rgba(255,236,190,.55)');
        l.addColorStop(1, 'rgba(255,220,150,0)');
        c.fillStyle = l;
        c.fillRect(0, 0, 64, 64);
      }),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  punkt.position.copy(P[0]);
  world.add(punkt);
  Object.assign(LWL, {
    ende: P[0].clone(),
    dose: V3(x, y, z),
    kabel: kurve.getPointAt(0.5),
    block: GEROELL.kugel,
    /* hier schwebt man, um die Lampe an das Kabelende zu halten */
    platz: V3(x - 0.42, y + 0.6, z - 0.95),
  });
  LWL.richtung = Math.atan2(LWL.ende.x - LWL.platz.x, LWL.ende.z - LWL.platz.z);
  /* pro Bild, kurz vor dem Zeichnen */
  LWL.tick = (dt) => {
    const auf = LWL.licht > 0.6;
    LWL.w += ((auf ? 1 : 0) - LWL.w) * (1 - Math.exp(-dt * (auf ? 7 : 3.5)));
    LWL.front = auf ? Math.min(1.08, LWL.front + dt * 0.42) : LWL.w < 0.02 ? 0 : LWL.front;
    LWL.dunkel += ((LWL.nacht ? 1 : 0) - LWL.dunkel) * (1 - Math.exp(-dt * 2.6));
    if (LWL.dunkel < 0.002) LWL.dunkel = 0;
    uL.value = LWL.w;
    uF.value = LWL.front;
    uD.value = LWL.dunkel;
    punkt.visible = LWL.w > 0.01;
    punkt.scale.setScalar(LWL.w * (0.42 + 0.03 * Math.sin(t * 9)));
    if (LWL.w > 0.01) {
      /* das Kabel erhellt Baum und Block */
      lamp.position.lerp(LWL.kabel, LWL.w * Math.min(1, LWL.front) * 0.75);
      lamp.intensity *= 1 + 0.25 * LWL.w;
    }
  };
  spot('licht', 'Der Lichtleiter in der 3D-gedruckten Dose, rund 25 m', x, y + 0.3, z, 3.2);
}
