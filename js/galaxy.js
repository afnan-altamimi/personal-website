/*
 * Galaxy engine: the 3D scene only (no content, no text).
 * The UI (app.js) starts it with start(canvas, hooks) and drives it through the returned API.
 *
 * Performance notes (V3.1):
 * - Planet, Andromeda, sky and nebula textures are pre-baked images (assets/tex, made by tools/bake-textures.mjs),
 *   decoded off the main thread and uploaded one per frame.
 * - Quality tiers (ultra / high / balanced / low) change only resolution, bloom resolution, MSAA and particle count,
 *   picked from the device and then from the measured frame rate.
 * - The loop stops completely when the galaxy is hidden (portfolio view, background tab) and slows to ~30 fps
 *   while a panel or dialog is being read.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { NOISE, PLANET_VS, PLANET_RFS, ATM_FS, ATM_VS, RING_VS, RING_FS } from './shaders.js';

const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));
const TEX = new URL('../assets/tex/', import.meta.url).href;
const TEXV = '?v=3.1';

/* Planet looks, in section order (see sections[].planet in content.js):
   0 Experience: ocean world · 1 Projects: ringed giant · 2 Expertise: obsidian network world
   3 Education: fractured ice · 4 Leadership: rose desert with moon · 5 Contact: cratered rock */
const DEF = [
  { type: 4, r: 1.75, orbit: 25, inc: .07, ph: 3.5, sp: .015, tilt: .4, tint: [1, 1, 1], bump: 1.0, spec: 1.0, atm: [.42, .55, 1], atmK: 1.0, clouds: true },
  { type: 1, r: 2.1, orbit: 20, inc: -.05, ph: 1.4, sp: .02, tilt: .42, tint: [1, 1, 1], bump: .4, spec: .05, atm: [.75, .7, .82], atmK: .35, ring: true },
  { type: 3, r: 1.35, orbit: 15.5, inc: -.14, ph: 4.3, sp: .027, tilt: -.25, tint: [1, 1, 1], bump: 1.2, spec: .25, atm: [.62, .48, .95], atmK: .7, em: 2.2 },
  { type: 2, r: 1.2, orbit: 11.8, inc: .22, ph: 2.5, sp: .034, tilt: .35, tint: [1, 1, 1], bump: 1.6, spec: .5, atm: [.55, .66, 1], atmK: .55 },
  { type: 5, r: 1.25, orbit: 29.5, inc: -.09, ph: 5.5, sp: .012, tilt: -.3, tint: [1, 1, 1], bump: 1.4, spec: .04, atm: [.9, .62, .72], atmK: .4, moon: true },
  { type: 0, r: .95, orbit: 8, inc: .10, ph: .6, sp: .045, tilt: .2, tint: [1, .98, 1.04], bump: 1.5, spec: .15, atm: null }
];

/* Quality tiers: same scene and look, different cost. pr = max pixel ratio, bloom = bloom buffer scale,
   samples = MSAA, parts = share of particles drawn, pmax = largest particle in device pixels. */
const TIERS = ['low', 'balanced', 'high', 'ultra'];
const Q = {
  ultra: { pr: 2, bloom: 1, samples: 4, parts: 1, pmax: 48 },
  high: { pr: 1.75, bloom: .75, samples: 4, parts: .85, pmax: 40 },
  balanced: { pr: 1.4, bloom: .5, samples: 2, parts: .65, pmax: 32 },
  low: { pr: 1, bloom: .35, samples: 0, parts: .45, pmax: 24 }
};

export async function start(canvas, hooks) {
  const RM = hooks.reducedMotion;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const mobile = coarse || Math.min(innerWidth, innerHeight) < 760;
  const mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;

  /* ---- tier choice: start from the device, then follow the measured frame rate ---- */
  let tier = mobile ? (mem <= 3 || cores <= 4 ? 'low' : 'balanced') : (cores < 8 || mem < 8 ? 'balanced' : 'high');
  const forced = new URLSearchParams(location.search).get('q');   // ?q=high etc. pins a tier (testing)
  if (Q[forced]) tier = forced;
  const ceiling = TIERS.indexOf(mobile ? 'high' : 'ultra');
  let floorUp = TIERS.length;                       // never climb back to a tier we had to leave
  const prFor = t => Math.min(devicePixelRatio || 1, Q[t].pr, mobile ? 1.6 : 2);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, stencil: false, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = false;         // avoids a blocking driver round-trip per shader
  let PR = prFor(tier);
  renderer.setPixelRatio(PR);
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020103);
  const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.05, 5000);
  const fovFor = () => { const a = innerWidth / innerHeight; return a < .8 ? 56 : a < 1.2 ? 48 : 40; };
  camera.fov = fovFor(); camera.updateProjectionMatrix();

  /* ---- textures: pre-baked images, decoded asynchronously ---- */
  const loader = new THREE.TextureLoader();
  const load = async (name, wrap) => {
    const t = await loader.loadAsync(TEX + (mobile ? 'm/' : '') + name + TEXV);
    try { await t.image.decode(); } catch (e) { /* already decoded or not supported */ }
    t.wrapS = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
    t.anisotropy = 4;
    return t;
  };
  const [andTex, skyTex, nebTex, ...pt] = await Promise.all([
    load('andromeda.webp'), load('sky.webp', true), load('nebula.webp'),
    ...DEF.flatMap((d, i) => [load(`planet${i}.webp`, true), load(`planet${i}-aux.webp`, true)])
  ]);
  for (const t of [andTex, skyTex, nebTex, ...pt]) { renderer.initTexture(t); await nextFrame(); }
  const ptex = DEF.map((d, i) => ({ map: pt[i * 2], aux: pt[i * 2 + 1] }));

  /* ---- environment for the chrome A ---- */
  const envScene = new THREE.Scene();
  {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 vP; void main(){vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 vP; void main(){ float y=vP.y; vec3 c=mix(vec3(.012,.008,.02),vec3(.0,.0,.002),smoothstep(-.2,.9,y)); c+=vec3(.10,.07,.14)*exp(-y*y*18.)*.6; gl_FragColor=vec4(c,1.);}' });
    envScene.add(new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), m));
    const panel = (w, h, c, pos) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); p.position.copy(pos); p.lookAt(0, 0, 0); envScene.add(p); };
    panel(60, 6, new THREE.Color(3, 3, 3.3), new THREE.Vector3(0, 40, 10));
    panel(6, 40, new THREE.Color(2.6, 2.0, 3.4), new THREE.Vector3(-38, 4, 10));
    panel(4, 34, new THREE.Color(1.8, 1.1, 2.0), new THREE.Vector3(36, -2, -14));
    panel(40, 3, new THREE.Color(1.6, 1.6, 1.9), new THREE.Vector3(10, -6, 40));
    panel(3, 24, new THREE.Color(3.5, 3.5, 3.8), new THREE.Vector3(26, 10, 34));
    panel(14, 14, new THREE.Color(.5, .35, .6), new THREE.Vector3(-10, -30, -20));
    const cv = document.createElement('canvas'); cv.width = 8; cv.height = 256; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256);
    [[0, '#000'], [.18, '#2a2233'], [.34, '#fff'], [.42, '#d8d0e6'], [.5, '#140f1a'], [.6, '#3b3346'], [.72, '#bfb4d0'], [.8, '#fff'], [.9, '#2a2233'], [1, '#000']].forEach(([o, c]) => g.addColorStop(o, c));
    x.fillStyle = g; x.fillRect(0, 0, 8, 256);
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(110, 70), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color: new THREE.Color(.9, .86, 1.), side: THREE.DoubleSide }));
    sp.position.set(0, 18, 52); sp.lookAt(0, 0, 0); envScene.add(sp);
    const ap = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), new THREE.MeshBasicMaterial({ map: andTex, color: new THREE.Color(1.6, 1.5, 1.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    ap.position.set(-20, 4, -50); ap.lookAt(0, 0, 0); envScene.add(ap);
  }
  await nextFrame();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(envScene, 0.015), envTex = envRT.texture;
  pmrem.dispose();
  envScene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map && o.material.map !== andTex) o.material.map.dispose(); o.material.dispose(); } });
  await nextFrame();

  /* ---- sky at infinity ---- */
  const inc = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
  const sky = new THREE.Group(); scene.add(sky);
  let starMat, starGeo, starN;
  {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { map: { value: skyTex } },
      vertexShader: 'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main(){ vec3 c=pow(texture2D(map,vUv).rgb,vec3(2.2))*1.3; gl_FragColor=vec4(c,1.);' + inc + '}' });
    const s = new THREE.Mesh(new THREE.SphereGeometry(2000, 40, 20), m); s.renderOrder = -10; s.frustumCulled = false; sky.add(s);
    const am = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { map: { value: andTex } },
      vertexShader: 'varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main(){ vec3 c=texture2D(map,vUv).rgb; c=c*c*.62; gl_FragColor=vec4(c,1.);' + inc + '}' });
    const a = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), am);
    a.scale.setScalar(900); a.position.set(-820, -60, -1380); a.lookAt(0, 0, 0); a.rotateZ(.18); a.renderOrder = -9; sky.add(a);
    const N = starN = mobile ? 5000 : 9000;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), sz = new Float32Array(N);
    const tints = [[1, 1, 1], [.85, .88, 1], [.95, .85, 1], [1, .92, .86], [.86, .78, 1]];
    for (let i = 0; i < N; i++) {
      const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u), R = 1700;
      pos[i * 3] = R * r * Math.cos(t); pos[i * 3 + 1] = R * u; pos[i * 3 + 2] = R * r * Math.sin(t);
      const c = tints[(Math.random() * tints.length) | 0], b = .35 + Math.pow(Math.random(), 6) * 1.6;
      col[i * 3] = c[0] * b; col[i * 3 + 1] = c[1] * b; col[i * 3 + 2] = c[2] * b;
      sz[i] = 1.2 + Math.pow(Math.random(), 8) * 5.;
    }
    const g = starGeo = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('size', new THREE.BufferAttribute(sz, 1));
    starMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, vertexColors: true, uniforms: { pr: { value: PR }, time: { value: 0 } },
      vertexShader: 'attribute float size; uniform float pr; uniform float time; varying vec3 vC; void main(){ vC=color*(.75+.25*sin(time*1.3+position.x*.13+position.y*.07)); gl_PointSize=size*pr; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 vC; void main(){ vec2 q=gl_PointCoord-.5; float d=dot(q,q); if(d>.25) discard; float a=exp(-d*22.); gl_FragColor=vec4(vC*a,1.);' + inc + '}' });
    const stars = new THREE.Points(g, starMat); stars.renderOrder = -8; stars.frustumCulled = false; sky.add(stars);
  }
  await nextFrame();

  /* ---- local galaxy disk ---- */
  const galaxy = new THREE.Group(); galaxy.rotation.set(.1, 0, -.05); scene.add(galaxy);
  let diskMat, diskGeo;
  const DISK_N = 46000;
  {
    const N = DISK_N;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), sz = new Float32Array(N), ph = new Float32Array(N);
    const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const cA = new THREE.Color('#f3ecff'), cB = new THREE.Color('#c5a5e1'), cC = new THREE.Color('#b37fc3'), cD = new THREE.Color('#9fa6d6'), tmp = new THREE.Color();
    for (let i = 0; i < N; i++) {
      let r, th, y;
      if (i % 4 === 0) { r = 5 + Math.random() * 85; th = Math.random() * Math.PI * 2; y = gauss() * (.6 + r * .03); }
      else { const arm = i % 3; r = 5 + Math.pow(Math.random(), 1.4) * 85; th = arm * 2.094 + Math.log(r / 5) * 1.9 + gauss() * (.22 + .12 * (r / 90)); y = gauss() * (.35 + r * .02); }
      pos[i * 3] = r * Math.cos(th); pos[i * 3 + 1] = y; pos[i * 3 + 2] = r * Math.sin(th);
      const k = r / 90;
      tmp.copy(cA).lerp(cB, Math.min(1, k * 2.2)); if (k > .45) tmp.lerp(cD, (k - .45) * 1.5); if (Math.random() < .06) tmp.copy(cC);
      const b = .25 + Math.random() * .55;
      col[i * 3] = tmp.r * b; col[i * 3 + 1] = tmp.g * b; col[i * 3 + 2] = tmp.b * b;
      sz[i] = .05 + Math.pow(Math.random(), 5) * .32; ph[i] = Math.random() * 6.28;
    }
    const g = diskGeo = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('size', new THREE.BufferAttribute(sz, 1)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
    diskMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
      uniforms: { time: { value: 0 }, pr: { value: PR }, vh: { value: innerHeight }, fade: { value: 1 }, pmax: { value: 48 } },
      vertexShader: `attribute float size; attribute float ph; uniform float time, pr, vh, fade, pmax; varying vec3 vC; varying float vA;
        void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); float s=size*vh*pr*.55/(-mv.z);
          vA=(.65+.35*sin(time*(.6+ph*.3)+ph))*fade*smoothstep(.2,2.5,-mv.z);
          vC=color; if(s<1.){ vA*=s*s; s=1.; } gl_PointSize=min(s,pmax); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: 'varying vec3 vC; varying float vA; void main(){ vec2 q=gl_PointCoord-.5; float d=dot(q,q); if(d>.25) discard; float a=exp(-d*16.)*vA; gl_FragColor=vec4(vC*a,1.);' + inc + '}' });
    const pts = new THREE.Points(g, diskMat); pts.frustumCulled = false; galaxy.add(pts);
    [[-70, 8, -60, 95, '#7a4f9a', .28], [80, -14, -40, 80, '#5d4a8f', .22], [20, 26, 90, 110, '#8a5a8c', .16], [-40, -20, 70, 70, '#4f5390', .18]].forEach(([x, y, z, s, c, o]) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nebTex, color: new THREE.Color(c), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false }));
      sp.position.set(x, y, z); sp.scale.set(s, s * .7, 1); sp.material.rotation = Math.random() * 6; galaxy.add(sp);
    });
  }
  await nextFrame();

  /* ---- liquid chrome A ---- */
  const L = new THREE.Vector3(.62, .38, .68).normalize();
  const key = new THREE.DirectionalLight(0xf4eeff, 1.6); key.position.copy(L).multiplyScalar(50); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc5a5e1, 1.1); rim.position.set(-30, 10, -40); scene.add(rim);
  const aT = { value: 0 };
  let A, halo;
  {
    const s = new THREE.Shape();
    const lx = y => -0.78 + 0.404 * (y + 1.25);
    s.moveTo(-1.15, -1.25); s.lineTo(-0.14, 1.25); s.lineTo(0.14, 1.25); s.lineTo(1.15, -1.25); s.lineTo(0.78, -1.25);
    s.lineTo(-lx(-0.55), -0.55); s.lineTo(lx(-0.55), -0.55); s.lineTo(-0.78, -1.25); s.closePath();
    const hole = new THREE.Path(); hole.moveTo(lx(-0.2), -0.2); hole.lineTo(-lx(-0.2), -0.2); hole.lineTo(0, 0.66); hole.closePath(); s.holes.push(hole);
    let g = new THREE.ExtrudeGeometry(s, { depth: .46, bevelEnabled: true, bevelThickness: .16, bevelSize: .075, bevelSegments: mobile ? 7 : 12, curveSegments: 1 });
    g.center();
    const g2 = toCreasedNormals(g, THREE.MathUtils.degToRad(mobile ? 16 : 12)); g.dispose(); g = g2;
    const m = new THREE.MeshPhysicalMaterial({ color: 0xf1ecf8, metalness: 1, roughness: .07, envMap: envTex, envMapIntensity: 1.15,
      clearcoat: 1, clearcoatRoughness: .04, iridescence: .32, iridescenceIOR: 1.5, iridescenceThicknessRange: [180, 520] });
    m.onBeforeCompile = sh => {
      sh.uniforms.uT = aT;
      sh.vertexShader = 'varying vec3 vOP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vOP = position;');
      sh.fragmentShader = 'uniform float uT; varying vec3 vOP;\n' + sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 rp=vOP*2.4; vec3 dn=vec3(sin(rp.y*3.1+uT*.9+sin(rp.x*2.+uT*.6)), sin(rp.x*2.7-uT*.7+sin(rp.z*3.+uT*.5)), sin(rp.z*2.3+uT*.8+rp.y))*.05; normal=normalize(normal+dn); }`);
    };
    A = new THREE.Mesh(g, m); A.scale.setScalar(2.55); scene.add(A);
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const cx = cv.getContext('2d');
    const gr = cx.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(220,200,245,.9)'); gr.addColorStop(.25, 'rgba(170,130,210,.35)'); gr.addColorStop(.6, 'rgba(110,70,150,.08)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    cx.fillStyle = gr; cx.fillRect(0, 0, 256, 256);
    halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.scale.setScalar(16); halo.position.set(0, 0, -2.5); halo.renderOrder = 1; scene.add(halo);
  }

  /* ---- planets (one shader program shared by all of them) ---- */
  const sphereG = new THREE.SphereGeometry(1, 64, 48);
  const shellG = new THREE.SphereGeometry(1, 48, 32);
  const planets = [];
  const tU = { value: 0 };
  const TW = pt[0].image.width || 1024;   // 1024 on desktop, 768 on phones and tablets
  const texel = { value: new THREE.Vector2(1 / TW, 2 / TW) };
  const Lu = { value: L };
  DEF.forEach((d, i) => {
    const { map, aux } = ptex[i];
    const u = { map: { value: map }, aux: { value: aux }, L: Lu, atm: { value: new THREE.Vector3(...(d.atm || [0, 0, 0])) }, tint: { value: new THREE.Vector3(...d.tint) },
      atmK: { value: d.atm ? d.atmK : 0 }, specK: { value: d.spec }, emK: { value: d.em || 0 }, bumpK: { value: d.bump }, cloudK: { value: d.clouds ? 1 : 0 }, time: tU, texel };
    const mesh = new THREE.Mesh(sphereG, new THREE.ShaderMaterial({ uniforms: u, vertexShader: PLANET_VS, fragmentShader: PLANET_RFS }));
    mesh.scale.setScalar(d.r);
    const pivot = new THREE.Group(); pivot.add(mesh); scene.add(pivot);
    mesh.rotation.z = d.tilt;
    if (d.atm) {
      const am = new THREE.Mesh(shellG, new THREE.ShaderMaterial({ uniforms: { atm: u.atm, L: Lu, k: { value: d.atmK } }, vertexShader: ATM_VS, fragmentShader: ATM_FS, side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      am.scale.setScalar(d.r * 1.09); pivot.add(am);
    }
    let ringU = null;
    if (d.ring) {
      const r0 = d.r * 1.38, r1 = d.r * 2.35;
      ringU = { r0: { value: r0 }, r1: { value: r1 }, R: { value: d.r }, pc: { value: new THREE.Vector3() }, L: Lu };
      const rg = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 128, 1), new THREE.ShaderMaterial({ uniforms: ringU,
        vertexShader: RING_VS, fragmentShader: NOISE + RING_FS, side: THREE.DoubleSide, transparent: true, depthWrite: false, premultipliedAlpha: true, blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }));
      rg.rotation.x = -Math.PI / 2 + .38; rg.rotation.y = .12; pivot.add(rg);
    }
    let moon = null;
    if (d.moon) {
      const rock = ptex[5];
      moon = new THREE.Mesh(sphereG, new THREE.ShaderMaterial({ uniforms: { ...u, map: { value: rock.map }, aux: { value: rock.aux }, atmK: { value: 0 }, emK: { value: 0 }, cloudK: { value: 0 }, specK: { value: .05 }, bumpK: { value: 2.2 }, tint: { value: new THREE.Vector3(.85, .82, .88) } },
        vertexShader: PLANET_VS, fragmentShader: PLANET_RFS }));
      moon.scale.setScalar(.3); pivot.add(moon);
    }
    planets.push({ d, mesh, pivot, moon, ringU, world: new THREE.Vector3() });
  });
  /* all six orbit lines in one draw call */
  const orbitMat = new THREE.LineBasicMaterial({ color: 0xc5a5e1, transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false });
  {
    const S = 192, v = [], X = new THREE.Vector3(1, 0, 0), p = new THREE.Vector3(), q = new THREE.Vector3();
    DEF.forEach(d => { for (let k = 0; k < S; k++) {
      const a0 = k / S * Math.PI * 2, a1 = (k + 1) / S * Math.PI * 2;
      p.set(Math.cos(a0) * d.orbit, 0, Math.sin(a0) * d.orbit).applyAxisAngle(X, d.inc); q.set(Math.cos(a1) * d.orbit, 0, Math.sin(a1) * d.orbit).applyAxisAngle(X, d.inc);
      v.push(p.x, p.y, p.z, q.x, q.y, q.z); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    scene.add(new THREE.LineSegments(g, orbitMat));
  }

  /* ---- post processing ---- */
  let composer = null, bloom = null, bloomK = Q[tier].bloom;
  try {
    const rt = new THREE.WebGLRenderTarget(innerWidth * PR, innerHeight * PR, { type: THREE.HalfFloatType, samples: Q[tier].samples });
    composer = new EffectComposer(renderer, rt);
    composer.setPixelRatio(PR); composer.setSize(innerWidth, innerHeight);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), mobile ? .5 : .6, .5, .86);
    const setBloomSize = bloom.setSize.bind(bloom);
    bloom.setSize = (w, h) => setBloomSize(Math.max(2, Math.round(w * bloomK)), Math.max(2, Math.round(h * bloomK)));
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
    composer.setSize(innerWidth, innerHeight);
  } catch (e) { composer = null; }

  function applyTier(t) {
    tier = t; const q = Q[t];
    PR = prFor(t); bloomK = q.bloom;
    renderer.setPixelRatio(PR);
    starMat.uniforms.pr.value = PR; diskMat.uniforms.pr.value = PR; diskMat.uniforms.pmax.value = q.pmax;
    diskGeo.setDrawRange(0, Math.round(DISK_N * q.parts));
    starGeo.setDrawRange(0, Math.round(starN * Math.max(.6, q.parts)));
    if (composer) {
      for (const rt of [composer.renderTarget1, composer.renderTarget2]) if (rt.samples !== q.samples) { rt.samples = q.samples; rt.dispose(); }
      composer.setPixelRatio(PR);
    }
    resizeNow();
    window.__gxStats = { tier, fps: perf.fps };
    hooks.tier && hooks.tier(tier);
  }

  /* ---- controls ---- */
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .06; controls.rotateSpeed = mobile ? .55 : .5; controls.zoomSpeed = .7;
  controls.enablePan = false; controls.minPolarAngle = .08; controls.maxPolarAngle = Math.PI - .08;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
  controls.autoRotateSpeed = .22;
  controls.keys = null;
  const portrait = () => innerWidth / innerHeight < .8;
  const homeDist = () => portrait() ? 70 : innerWidth / innerHeight < 1.2 ? 60 : 50;
  const HOME_EL = .36;
  const homeLimits = () => { controls.minDistance = 7; controls.maxDistance = 150; };
  homeLimits();

  /* ---- state and flights (a new flight always replaces the current one) ---- */
  let state = 'intro', focus = -1, orbitScale = 1, lastInteract = performance.now(), lastWake = lastInteract;
  const fly = { on: false };
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const UP = new THREE.Vector3(0, 1, 0);
  function flyTo(pos, tgt, dur, done, lift) {
    const p0 = camera.position.clone(), t0 = controls.target.clone();
    const mid = p0.clone().add(pos).multiplyScalar(.5), span = p0.distanceTo(pos);
    const out = mid.clone().setY(0); if (out.lengthSq() < .01) out.set(0, 0, 1);
    const c = mid.add(out.normalize().multiplyScalar(span * (lift ?? .22))).addScaledVector(UP, span * .18);
    Object.assign(fly, { on: true, p0, c, p1: pos.clone(), t0, t1: tgt.clone(), start: performance.now(), dur: RM ? 450 : dur, done });
    controls.enabled = false; controls.autoRotate = false;
    wake();
  }
  function stepFly(now) {
    const t = Math.min(1, (now - fly.start) / fly.dur), e = ease(t), e2 = ease(Math.min(1, t * 1.25));
    const a = fly.p0, b = fly.c, c = fly.p1, k = 1 - e;
    camera.position.set(k * k * a.x + 2 * k * e * b.x + e * e * c.x, k * k * a.y + 2 * k * e * b.y + e * e * c.y, k * k * a.z + 2 * k * e * b.z + e * e * c.z);
    controls.target.lerpVectors(fly.t0, fly.t1, e2);
    camera.lookAt(controls.target);
    if (t >= 1) { fly.on = false; controls.enabled = true; controls.update(); const d = fly.done; fly.done = null; d && d(); }
  }
  const homePose = (az) => { const D = homeDist(); az = az ?? Math.atan2(camera.position.x, camera.position.z); return new THREE.Vector3(Math.sin(az) * Math.cos(HOME_EL) * D, Math.sin(HOME_EL) * D, Math.cos(az) * Math.cos(HOME_EL) * D); };
  const planetWorld = (i, out) => planets[i].mesh.getWorldPosition(out || planets[i].world);
  function focusPose(i) {
    const p = planetWorld(i).clone(), d = planets[i].d, half = THREE.MathUtils.degToRad(camera.fov) * .5;
    let dist = d.r / Math.sin(half * (portrait() ? .5 : .42)); if (d.ring) dist *= 1.55;
    const outward = p.clone().setY(0).normalize();
    const dir = L.clone().multiplyScalar(.9).add(outward.multiplyScalar(.42)).add(new THREE.Vector3(0, .16, 0)).normalize();
    return { pos: p.clone().add(dir.multiplyScalar(dist)), tgt: p, dist };
  }
  let introEnded = false;
  function endIntro() { if (introEnded) return; introEnded = true; lastInteract = performance.now(); hooks.introDone(); }

  /* analytic picking: ray against bounding spheres (no per-triangle raycast) */
  const ray = new THREE.Ray(), ndc = new THREE.Vector3(), pv = new THREE.Vector3(), sph = new THREE.Sphere();
  function hitDist(center, r) { sph.set(center, r); return ray.intersectSphere(sph, pv) ? pv.distanceTo(ray.origin) : Infinity; }

  const api = {
    focusPlanet(i) {
      i = (i + 6) % 6; orbitScale = 0; endIntro();
      const from = focus; focus = i; state = 'flying';
      const { pos, tgt, dist } = focusPose(i);
      const dur = from >= 0 ? 1700 : 1900;
      flyTo(pos, tgt, dur, () => { state = 'focus'; controls.minDistance = planets[i].d.r * 1.35; controls.maxDistance = dist * 3; }, from >= 0 ? .35 : .18);
      return RM ? 100 : dur * .45;
    },
    focusA() {
      orbitScale = 0; focus = -2; state = 'flying'; endIntro();
      const az = Math.atan2(camera.position.x, camera.position.z) * .3, D = portrait() ? 19 : 14;
      flyTo(new THREE.Vector3(Math.sin(az) * D, 1.2, Math.cos(az) * D), new THREE.Vector3(), 1800, () => { state = 'focus'; controls.minDistance = 6; controls.maxDistance = 40; }, .12);
      return RM ? 100 : 1800 * .45;
    },
    home() {
      if (state === 'home') return;
      if (state === 'intro') { api.skipIntro(); return; }
      focus = -1; state = 'flying';
      flyTo(homePose(), new THREE.Vector3(), 1800, () => { state = 'home'; homeLimits(); orbitScale = 1; lastInteract = performance.now(); }, .15);
    },
    skipIntro() {
      if (state !== 'intro' || !fly.on) return;
      const left = fly.dur - (performance.now() - fly.start);
      if (left > 900) flyTo(fly.p1, fly.t1, 900, fly.done, .1);
    },
    pick(x, y) {
      camera.updateMatrixWorld();
      ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1, .5);
      ray.origin.setFromMatrixPosition(camera.matrixWorld);
      ray.direction.copy(ndc).unproject(camera).sub(ray.origin).normalize();
      let best = Infinity, hit = -1;
      planets.forEach((p, i) => {
        let d = hitDist(planetWorld(i), p.d.r); if (d < best) { best = d; hit = i; }
        if (p.moon) { d = hitDist(p.moon.getWorldPosition(pv.clone()), .3); if (d < best) { best = d; hit = i; } }
      });
      const da = hitDist(A.position, 2.9); if (da < best) hit = -2;
      return hit;
    },
    interact() { lastInteract = performance.now(); controls.autoRotate = false; wake(); },
    get state() { return state; }, get focus() { return focus; }, get flying() { return fly.on; }, get tier() { return tier; },
    pause() { paused = true; loop(false); },
    resume() { paused = false; if (!document.hidden) loop(true); },
    resize, dispose
  };

  /* ---- loop control ---- */
  let paused = false, looping = false, live = false, lastRender = 0;
  const clock = new THREE.Clock();
  function loop(on) {
    if (on === looping || lost) return;
    looping = on;
    if (on) { live = true; clock.getDelta(); perf.reset(); renderer.setAnimationLoop(frame); }
    else renderer.setAnimationLoop(null);
  }
  function wake() { lastWake = performance.now(); if (!paused && !document.hidden) loop(true); }
  controls.addEventListener('start', () => wake());
  const onVis = () => { if (document.hidden) loop(false); else if (!paused) loop(true); };
  document.addEventListener('visibilitychange', onVis);
  let lost = false;
  const onLost = e => { e.preventDefault(); loop(false); lost = true; hooks.lost && hooks.lost(); };
  canvas.addEventListener('webglcontextlost', onLost);

  let rzT = 0;
  function resizeNow() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = fovFor(); camera.updateProjectionMatrix();
    if (composer) { composer.setPixelRatio(PR); composer.setSize(w, h); }
    diskMat.uniforms.vh.value = h;
    shiftApplied = null;
    if (!looping && !lost && live) render();  // keep a paused frame correctly sized
  }
  function resize() { clearTimeout(rzT); rzT = setTimeout(resizeNow, 120); }
  addEventListener('resize', resize);

  function dispose() {
    loop(false); paused = true;
    removeEventListener('resize', resize); document.removeEventListener('visibilitychange', onVis); canvas.removeEventListener('webglcontextlost', onLost);
    controls.dispose();
    const seen = new Set();
    scene.traverse(o => {
      if (o.geometry && !seen.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); }
      const m = o.material; if (m && !seen.has(m)) { seen.add(m); if (m.map) m.map.dispose(); m.dispose(); }
    });
    [andTex, skyTex, nebTex, ...pt].forEach(t => t.dispose()); envRT.dispose();
    if (composer) { composer.renderTarget1.dispose(); composer.renderTarget2.dispose(); composer.passes.forEach(p => p.dispose && p.dispose()); }
    renderer.dispose();
  }

  /* ---- adaptive quality: 2 s windows of real frames ---- */
  const perf = {
    n: 0, t0: 0, good: 0, fps: 0,
    reset() { this.n = 0; this.t0 = 0; },
    sample(now, dt, full) {
      if (!full || dt > .25 || Q[forced]) { this.reset(); return; }
      if (!this.t0) { this.t0 = now; this.n = 0; return; }
      this.n++;
      const span = now - this.t0; if (span < 2000) return;
      const fps = this.fps = this.n * 1000 / span; this.reset();
      const k = TIERS.indexOf(tier);
      if (fps < 48 && k > 0) { floorUp = k; this.good = 0; applyTier(TIERS[k - 1]); }
      else if (fps >= 58) { if (++this.good >= 3 && k < ceiling && k + 1 < floorUp) { this.good = 0; applyTier(TIERS[k + 1]); } }
      else this.good = 0;
      window.__gxStats = { tier, fps: Math.round(fps * 10) / 10 };
    }
  };

  /* ---- frame ---- */
  let aYaw = 0, elapsed = 0, orbitTime = 0, lastWl = true, shiftApplied = null;
  const shift = { x: 0, y: 0 }, tmpV = new THREE.Vector3(), camRight = new THREE.Vector3(), Xax = new THREE.Vector3(1, 0, 0);
  const info = planets.map(() => ({ x: 0, y: 0, r: 0, vis: false })), aInfo = { x: 0, y: 0, vis: false };
  camera.position.set(-120, 120, 190); camera.lookAt(0, 0, 0);

  function updatePlanets(dt) {
    orbitTime += dt * orbitScale;
    tU.value = elapsed;
    for (const p of planets) {
      const d = p.d, a = d.ph + orbitTime * d.sp;
      tmpV.set(Math.cos(a) * d.orbit, 0, Math.sin(a) * d.orbit).applyAxisAngle(Xax, d.inc);
      p.pivot.position.copy(tmpV);
      p.mesh.rotation.y += dt * .05;
      if (p.ringU) p.ringU.pc.value.copy(tmpV);
      if (p.moon) { const m = elapsed * .22; p.moon.position.set(Math.cos(m) * 2.6, Math.sin(m) * .5, Math.sin(m) * 2.6); p.moon.rotation.y = -m; }
    }
  }
  function projectLabels() {
    camRight.setFromMatrixColumn(camera.matrixWorld, 0);
    const W = innerWidth, H = innerHeight;
    planets.forEach((p, i) => {
      const pw = p.pivot.position, o = info[i];
      tmpV.copy(pw).project(camera);
      o.vis = tmpV.z < 1; o.x = (tmpV.x * .5 + .5) * W; o.y = (-tmpV.y * .5 + .5) * H;
      tmpV.copy(pw).addScaledVector(camRight, p.d.r * (p.d.ring ? 1.6 : 1.05)).project(camera);
      o.r = Math.abs((tmpV.x * .5 + .5) * W - o.x);
    });
    tmpV.copy(A.position).setY(A.position.y - 3.6).project(camera); aInfo.vis = tmpV.z < 1; aInfo.x = (tmpV.x * .5 + .5) * W; aInfo.y = (-tmpV.y * .5 + .5) * H;
  }
  function updateShift() {
    const t = hooks.shift();
    shift.x += (t.x - shift.x) * .05; shift.y += (t.y - shift.y) * .05;
    if (Math.abs(t.x - shift.x) < .3) shift.x = t.x;
    if (Math.abs(t.y - shift.y) < .3) shift.y = t.y;
    const key = shift.x === 0 && shift.y === 0 ? 'off' : shift.x.toFixed(1) + ',' + shift.y.toFixed(1);
    if (key === shiftApplied) return;
    shiftApplied = key;
    if (key === 'off') camera.clearViewOffset();
    else camera.setViewOffset(innerWidth, innerHeight, shift.x, shift.y, innerWidth, innerHeight);
  }
  function render() { if (composer) composer.render(); else renderer.render(scene, camera); }
  function frame() {
    const now = performance.now();
    const mode = hooks.mode ? hooks.mode() : 'full';
    if (mode === 'off') { loop(false); return; }
    // reading a panel or dialog with nothing moving: ~30 fps is plenty behind text
    const calm = mode === 'reading' && !fly.on && now - lastWake > 2500;
    if (calm && now - lastRender < 31) return;
    lastRender = now;
    const dt = Math.min(clock.getDelta(), .05); elapsed += dt;
    aT.value = elapsed;
    { const az = Math.atan2(camera.position.x - A.position.x, camera.position.z - A.position.z); let dz = az - aYaw; dz = Math.atan2(Math.sin(dz), Math.cos(dz)); aYaw += dz * Math.min(1, dt * 1.4); }
    A.rotation.y = aYaw + Math.sin(elapsed * .23) * (RM ? .12 : .38) - .1; A.rotation.x = Math.sin(elapsed * .17) * .06; A.position.y = Math.sin(elapsed * .5) * .12;
    galaxy.rotation.y += dt * .006;
    diskMat.uniforms.time.value = elapsed; starMat.uniforms.time.value = elapsed;
    updatePlanets(dt);
    if (fly.on) stepFly(now);
    else {
      if (state === 'home' && !RM && now - lastInteract > 9000) controls.autoRotate = true;
      if (state === 'focus' && focus >= 0) controls.target.lerp(planetWorld(focus), .2);
      controls.update();
    }
    const oT = state === 'home' || state === 'intro' ? .07 : .015;
    if (Math.abs(orbitMat.opacity - oT) > .001) orbitMat.opacity += (oT - orbitMat.opacity) * .05;
    sky.position.copy(camera.position);
    updateShift();
    camera.updateMatrixWorld();
    const wl = hooks.wantLabels ? hooks.wantLabels() : true;
    if (wl) projectLabels();
    if (wl || lastWl) hooks.frame(info, state, aInfo, wl);
    lastWl = wl;
    render();
    perf.sample(now, dt, mode === 'full' && !calm && introEnded);
  }

  /* ---- compile shaders without blocking: in parallel where supported, otherwise one group per frame ---- */
  applyTier(tier);
  try {
    if (renderer.extensions.has('KHR_parallel_shader_compile')) await renderer.compileAsync(scene, camera);
    else for (const g of [sky, galaxy, A, halo, ...planets.map(p => p.pivot)]) { renderer.compile(g, camera, scene); await nextFrame(); }
  } catch (e) { /* the first render compiles instead */ }
  loop(true);
  await nextFrame();
  hooks.ready();
  const target = homePose(.38);
  const done = () => { state = 'home'; endIntro(); };
  if (RM) { camera.position.copy(target); camera.lookAt(0, 0, 0); controls.update(); done(); }
  else flyTo(target, new THREE.Vector3(), 3400, done, .4);
  return api;
}
