// 3D petri dish scene. Scrolling moves the camera: hero, zoom in, zoom out, dive into the agar.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const story = document.getElementById('story');
const canvas = document.getElementById('scene');
const caps = [...document.querySelectorAll('.cap')];
const hint = document.querySelector('.hint');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const TEAL = 0x07272d, AGAR = 0xf0d9a0, PINK = 0xff5470, MINT = 0xa9e3d5;
const PX = 364;                    // photo pixels per scene unit
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const rand = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);

// Phones have little memory: smaller photo, fewer pixels, simpler materials
const phone = Math.min(screen.width, screen.height) < 820 && matchMedia('(pointer: coarse)').matches;

// Safety net: if the last visit crashed while 3D was starting, use the light version for a day
const KEY = 'scene-start';
const mark = v => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} };
let crashed = false;
try { crashed = Date.now() - (+localStorage.getItem(KEY) || 0) < 864e5; } catch (e) {}

let renderer = null;
if (!crashed) {
  mark(Date.now());
  addEventListener('pagehide', () => mark(0));
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: phone ? 'low-power' : 'default' }); }
  catch (e) { mark(0); }           // no WebGL: the still photo stays
}

if (renderer) start();

function start() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(TEAL, 14, 36);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.05, 80);

  // soft studio reflections make glass, DNA and microbes look glossy
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .75;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1c5a62, .9));
  const sun = new THREE.DirectionalLight(0xfff2d8, 2.6);
  sun.position.set(-5, 8, 9);
  scene.add(sun);

  const mat = (color, o = {}) => phone ? new THREE.MeshStandardMaterial({ color, roughness: .3, ...o }) : new THREE.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: .7, clearcoatRoughness: .25, ...o });

  // ---------- Dish ----------
  const dish = new THREE.Group();
  scene.add(dish);
  const agar = new THREE.Mesh(new THREE.CircleGeometry(2.4, 96),
    new THREE.ShaderMaterial({
      uniforms: { t: { value: 0 } },
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 v; uniform float t;
        void main(){ vec2 p = v - .5;
          float a = .5 + .5 * sin(p.x * 5. + t * .5 + sin(p.y * 4. - t * .35) * 1.3);
          float b = .5 + .5 * sin(p.y * 6. - t * .45 + sin(p.x * 5. + t * .3) * 1.2);
          vec3 c = mix(vec3(1., .86, .55), vec3(1., .66, .62), a * .75);
          c = mix(c, vec3(.62, .93, .85), b * b * .7);
          c = mix(vec3(1., .97, .88), c, smoothstep(.0, .46, length(p - vec2(-.02, .16))));
          gl_FragColor = vec4(c, 1.); }`
    }));
  agar.position.z = -.3;
  dish.add(agar);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(2.47, 2.47, .42, 96, 1, true),
    mat(0xdff5ef, { transparent: true, opacity: .32, side: THREE.DoubleSide, roughness: .1 }));
  wall.rotation.x = Math.PI / 2; wall.position.z = -.16;
  dish.add(wall);
  for (const [z, r, t] of [[.05, 2.47, .035], [-.36, 2.47, .05]]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, t, 12, 128), mat(0xeafaf6, { roughness: .15 }));
    rim.position.z = z; dish.add(rim);
  }

  // Colonies along streak lines, as on a real streak plate, kept clear of the portrait
  const spots = [];
  for (let line = 0; line < 9; line++) for (let i = 0; i < 26; i++) {
    const x = -2.2 + i * .176 + (rand() - .5) * .07;
    const y = 2.05 - line * .3 + Math.sin(i * .55 + line) * .05 - i * .012;
    const inPerson = Math.abs(x - .02) < (y > .5 ? .72 : 1.5) && y < 2.35;
    const inDive = Math.hypot(x - 1.72, y - .95) < .34;
    if (Math.hypot(x, y) < 2.2 && !inPerson && !inDive && rand() > line * .07) spots.push([x, y, .02 + rand() * .035 * (1 + line * .12)]);
  }
  const colonies = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), mat(0xffffff, { roughness: .25 }), spots.length);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), C = new THREE.Color();
  spots.forEach(([x, y, r], i) => {
    colonies.setMatrixAt(i, M.compose(new THREE.Vector3(x, y, -.295), Q.identity(), new THREE.Vector3(r, r, r * .6)));
    colonies.setColorAt(i, C.set(i % 4 ? 0xd93a58 : 0xfff6df));
  });
  dish.add(colonies);

  // ---------- Portrait with relief ----------
  const GW = 45, GH = 69;
  const relief = Uint8Array.from(atob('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'), c => c.charCodeAt(0));
  const geo = new THREE.PlaneGeometry(1100 / PX, 1676 / PX, GW - 1, GH - 1);
  for (let i = 0; i < GW * GH; i++) geo.attributes.position.setZ(i, relief[i] / 255 * .42);
  const person = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, fog: false, alphaTest: .02 }));
  person.position.set(0, -22 / PX, -.2);
  person.renderOrder = 5;
  dish.add(person);

  // ---------- Orbiting rings and floating dust ----------
  const orbits = [[3.05, MINT, .5, .25], [3.45, PINK, -.42, -.5]].map(([rad, color, tilt, speed]) => {
    const g = new THREE.Group(), turn = new THREE.Group();
    g.rotation.set(.42 * Math.sign(tilt), tilt * .7, 0); g.position.z = -.35; g.add(turn);   // stays around the dish, never across the face
    turn.add(new THREE.Mesh(new THREE.TorusGeometry(rad, .014, 8, 160), mat(color)));
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(i ? .07 : .13, 24, 18), mat(color)), a = i * 2.1;
      b.position.set(Math.cos(a) * rad, Math.sin(a) * rad, 0); turn.add(b);
    }
    dish.add(g); return { turn, speed };
  });
  const dots = new Float32Array(420 * 3);
  for (let i = 0; i < dots.length; i += 3) { dots[i] = (rand() - .5) * 26; dots[i + 1] = (rand() - .5) * 20; dots[i + 2] = rand() * 16 - 9; }
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dots, 3)),
    new THREE.PointsMaterial({ color: 0xffe9c0, size: .045, transparent: true, opacity: .7, depthWrite: false }));
  scene.add(dust);

  // ---------- DNA ----------
  const dna = new THREE.Group(), spin = new THREE.Group();
  dna.add(spin); scene.add(dna);
  const N = 64, R = 1.5, STEP = .5, TURN = .42;
  const point = (i, side) => {
    const a = i * TURN + side * Math.PI * .78;
    return new THREE.Vector3(Math.cos(a) * R, (i - N / 2) * STEP, Math.sin(a) * R);
  };
  [MINT, PINK].forEach((color, side) => {
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: N }, (_, i) => point(i, side)));
    spin.add(new THREE.Mesh(new THREE.TubeGeometry(curve, N * (phone ? 3 : 5), .17, phone ? 8 : 10), mat(color)));
  });
  const rung = new THREE.InstancedMesh(new THREE.CylinderGeometry(.085, .085, 1, 8), mat(0xffffff), N * 2);
  const up = new THREE.Vector3(0, 1, 0), pairs = [[0xf0d9a0, 0x58b3c4], [0xff8ea0, 0xe9fff8]];
  for (let i = 0; i < N; i++) {
    const a = point(i, 0), b = point(i, 1), mid = a.clone().lerp(b, .5), pair = pairs[(i * 7 + (i >> 2)) % 2];
    [[a, mid], [mid, b]].forEach(([p, q], k) => {
      const dir = q.clone().sub(p), len = dir.length();
      rung.setMatrixAt(i * 2 + k, M.compose(p.clone().lerp(q, .5), Q.setFromUnitVectors(up, dir.normalize()), new THREE.Vector3(1, len, 1)));
      rung.setColorAt(i * 2 + k, C.set(pair[k]));
    });
  }
  spin.add(rung);
  dna.position.set(-1.2, 0, -5.5);
  dna.rotation.z = -.62;

  // ---------- Microbes ----------
  const life = [];
  const rodGeo = new THREE.CapsuleGeometry(.16, .52, 8, 18), ballGeo = new THREE.SphereGeometry(.17, 20, 16);
  function add(obj, x, y, z, s) {
    obj.position.set(x, y, z); obj.scale.setScalar(s);
    obj.rotation.set(rand() * 6, rand() * 6, rand() * 6);
    scene.add(obj); life.push({ obj, y, k: .3 + rand() * .5, o: rand() * 6 });
  }
  const rods = c => { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(rodGeo, mat(c)); r.position.y = i * .8; g.add(r); } return g; };
  const cocci = c => { const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(ballGeo, mat(c)); b.position.set((rand() - .5) * .6, (rand() - .5) * .6, (rand() - .5) * .5); g.add(b); } return g; };
  function phage(c) {
    const g = new THREE.Group(), m = mat(c, { flatShading: true }), leg = new THREE.CylinderGeometry(.018, .018, .42, 6);
    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(.3), m); head.scale.y = 1.25; head.position.y = .62; g.add(head);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .55, 12), m); g.add(tail);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .05, 6), m); plate.position.y = -.29; g.add(plate);
    for (let i = 0; i < 6; i++) {
      const h = new THREE.Group(); h.rotation.y = i * Math.PI / 3;
      const u = new THREE.Mesh(leg, m), d = new THREE.Mesh(leg, m);
      u.position.set(.26, -.17, 0); u.rotation.z = -.95; d.position.set(.5, -.25, 0); d.rotation.z = .42;
      h.add(u, d); g.add(h);
    }
    return g;
  }
  add(rods(MINT), -4.6, 2.2, -2, 1); add(cocci(PINK), 4.4, 2.6, -2.5, 1.2); add(phage(AGAR), 4.3, -1.7, .4, 1);
  add(phage(PINK), -3.4, -2.6, 1, .9); add(rods(AGAR), 5.4, .4, -4, 1.1); add(cocci(MINT), -6.6, -6, -4, 1.4);
  add(rods(PINK), 1.6, 4.4, -3, .9); add(phage(MINT), -1.4, 5, -2, 1); add(cocci(AGAR), 2.4, -4.4, -1, 1);
  add(rods(MINT), -1.8, -4.6, -3, 1.1); add(phage(AGAR), 7, 4, -5, 1.4); add(rods(PINK), 8, -3.4, -5, 1.3);
  add(cocci(AGAR), -8, 3.8, -6, 1.6); add(phage(MINT), 6.4, -5, 1, 1.1);

  // ---------- Camera path: x, y, z, turn ----------
  const landscape = [[-1.95, 0, 9.4, 0], [-.85, 1.2, 4.7, -.1], [2.9, .5, 17, .13], [1.72, .95, .12, 0]];
  const portrait = [[0, 1.55, 14.2, 0], [.0, .8, 6.6, -.04], [1.4, -.9, 23, .06], [1.72, .95, .12, 0]];
  let path = landscape;
  const at = new THREE.Vector4(), goal = new THREE.Vector4();
  function along(p) {
    const s = clamp(p) * 3, i = Math.min(2, Math.floor(s)), t = ease(clamp((s - i - .16) / .84));
    const a = path[i], b = path[i + 1];
    const m = i === 2 ? ease(clamp(t * 2)) : t;      // aim first, then dive
    // distance is blended on a log scale, so the zoom feels even
    goal.set(a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m, Math.exp(Math.log(a[2]) + (Math.log(b[2]) - Math.log(a[2])) * t), a[3] + (b[3] - a[3]) * m);
    return s;
  }

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (!calm) addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { mouse.tx = e.clientX / innerWidth - .5; mouse.ty = e.clientY / innerHeight - .5; }
  });

  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.6 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const tall = w < 821 || w / h <= 1;
    path = (tall ? portrait : landscape).map(k => [...k]);
    // keep the dish inside narrow or squarish windows
    if (tall) { path[0][2] = clamp(7.2 / camera.aspect, 11, 15.5); path[1][2] = clamp(3.4 / camera.aspect, 4.6, 7.4); path[0][1] = path[0][2] * .11; }
    else { const f = clamp(1.6 / camera.aspect, 1, 1.4); path[0][2] *= f; path[1][2] *= f; }
    if (calm) draw(0);
  }

  let progress = 0, born = 0, visible = true, running = false;
  const readScroll = () => { const r = story.getBoundingClientRect(); progress = clamp(-r.top / (r.height - innerHeight)); };

  function captions(s) {
    caps.forEach((c, i) => {
      const o = clamp(1.9 - Math.abs(s - (i === 0 ? 0 : i + .06)) * 4.2);
      c.style.opacity = o; c.inert = o < .05;
    });
    hint.style.opacity = clamp(1 - s * 5);
  }

  function draw(ms) {
    const t = ms / 1000;
    const s = along(calm ? 0 : progress);
    if (!calm) captions(s);
    // arrival: he starts far away and comes forward
    const arrive = calm ? 1 : 1 - Math.pow(1 - clamp((ms - born) / 2400), 4);
    at.lerp(goal, calm || !born ? 1 : .14);
    mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06;
    const free = clamp(at.z / 6);                    // no mouse sway during the dive
    camera.position.set(at.x + mouse.x * 1.1 * free, at.y - mouse.y * .7 * free, at.z + (1 - arrive) * 24);
    camera.rotation.set(-mouse.y * .05 * free, mouse.x * .07 * free + at.w, 0);
    spin.rotation.y = t * .3 + s * 1.6;
    agar.material.uniforms.t.value = t;
    orbits.forEach(o => { o.turn.rotation.z = t * o.speed; o.turn.parent.visible = s < 2.5; });
    dust.rotation.y = t * .02; dust.visible = s < 2.6;
    canvas.style.opacity = s > 2.78 ? 1 - clamp((s - 2.78) / .2) : '';
    dish.rotation.y = mouse.x * .22 * free + (calm ? 0 : Math.sin(t * .5) * .035 * free);
    life.forEach(({ obj, y, k, o }) => {
      obj.position.y = y + Math.sin(t * k + o) * .22; obj.rotation.x += .002 * k; obj.rotation.y += .004 * k;
      obj.visible = s < 2.75;
    });
    person.material.opacity = 1 - clamp((s - 2.86) * 12);
    renderer.render(scene, camera);
  }

  function loop(ms) {
    if (!visible || document.hidden) { running = false; return; }
    if (!born) { draw(ms); born = ms; } else draw(ms);
    requestAnimationFrame(loop);
  }
  const wake = () => { if (!calm && !running && visible) { running = true; requestAnimationFrame(loop); } };

  // Load the photo, then swap the still picture for the live scene
  fetch(phone ? 'img/hero-phone.webp' : 'img/hero.webp').then(r => r.blob()).then(b => {
    const url = URL.createObjectURL(b);
    new THREE.TextureLoader().load(url, tex => {
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = phone ? 4 : 16;
      person.material.map = tex; person.material.needsUpdate = true;
      URL.revokeObjectURL(url);
      size(); readScroll(); along(progress); at.copy(goal);
      document.documentElement.classList.add('gl');
      setTimeout(() => mark(0), 12000);            // still running after 12 s: all is well
      canvas.addEventListener('webglcontextlost', () => { document.documentElement.classList.remove('gl'); visible = false; });
      new ResizeObserver(size).observe(canvas);
      addEventListener('scroll', readScroll, { passive: true });
      new IntersectionObserver(es => { visible = es[0].isIntersecting; wake(); }).observe(story);
      document.addEventListener('visibilitychange', wake);
      wake();
    });
  }).catch(() => {});
}
