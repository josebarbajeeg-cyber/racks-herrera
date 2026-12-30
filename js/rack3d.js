import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const { estado, MODELOS, COLORES, quieto } = window.RH;
const lienzo = document.getElementById('rack3d');
const escenaEl = document.querySelector('.escena');
const armarEl = document.getElementById('armar');
const cotas = Object.fromEntries([...document.querySelectorAll('[data-cota]')].map(e => [e.dataset.cota, e]));

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true });
} catch (e) {
  document.documentElement.classList.add('sin-3d');
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;

const escena = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
escena.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
escena.environmentIntensity = .62;
const camara = new THREE.PerspectiveCamera(26, 1, .1, 60);

const sol = new THREE.DirectionalLight('#fff', 2.3);
sol.position.set(2.6, 5.5, 4.2);
sol.castShadow = true;
sol.shadow.mapSize.setScalar(innerWidth <= 760 ? 1024 : 2048);
Object.assign(sol.shadow.camera, { left: -3, right: 3, top: 3.4, bottom: -2, near: .5, far: 14 });
sol.shadow.bias = -.0004; sol.shadow.normalBias = .012; sol.shadow.radius = 5;
escena.add(sol);

const piso = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ color: '#14284B', opacity: .24 }));
piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true;
escena.add(piso);

/* ---- Materiales con "brocha": el color nuevo sube desde el piso ---- */
const brocha = { value: 9 };
function pintura(rough = .38) {
  const m = new THREE.MeshStandardMaterial({ roughness: rough, metalness: .08, side: THREE.DoubleSide });
  m.userData.viejo = { value: new THREE.Color() };
  m.onBeforeCompile = s => {
    s.uniforms.uBrocha = brocha; s.uniforms.uViejo = m.userData.viejo;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMundo;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvMundo=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vMundo;uniform float uBrocha;uniform vec3 uViejo;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float borde=uBrocha+.05*sin(vMundo.x*9.+vMundo.z*7.)+.03*sin(vMundo.x*23.);
        diffuseColor.rgb=mix(uViejo,diffuseColor.rgb,1.-smoothstep(borde-.04,borde+.04,vMundo.y));`);
  };
  return m;
}
const mPoste = pintura(), mViga = pintura(), mCharola = pintura(.3);
const mCarton = new THREE.MeshStandardMaterial({ color: '#C39A66', roughness: .9 });
const mCinta = new THREE.MeshStandardMaterial({ color: '#E3CFA4', roughness: .5 });
const mCota = new THREE.MeshBasicMaterial({ color: '#14284B', transparent: true, opacity: 0 });

function ponerColor(k, directo) {
  const c = COLORES[k];
  [[mPoste, c.p], [mViga, c.v], [mCharola, c.c]].forEach(([m, x]) => {
    m.userData.viejo.value.copy(m.color); m.color.set(x);
    if (directo) m.userData.viejo.value.copy(m.color);
  });
  brocha.value = directo || quieto ? 9 : -.15;
}

/* ---- Geometría del rack (metros reales) ---- */
const AP = .07, FP = .055, G = .003;  // ancho, fondo y calibre del poste
function placa(ancho, alto) {
  const s = new THREE.Shape([[0, 0], [ancho, 0], [ancho, alto], [0, alto]].map(p => new THREE.Vector2(...p)));
  for (let y = .06; y < alto - .04; y += .05) {   // troquel tipo gota
    const o = new THREE.Path(), x = ancho / 2;
    o.moveTo(x - .011, y + .012); o.lineTo(x - .006, y - .012); o.lineTo(x + .006, y - .012); o.lineTo(x + .011, y + .012); o.lineTo(x - .011, y + .012);
    s.holes.push(o);
  }
  return new THREE.ExtrudeGeometry(s, { depth: G, bevelEnabled: false });
}
const caja = (w, h, d) => new THREE.BoxGeometry(w, h, d);

let rack = new THREE.Group(), carga = new THREE.Group(), lineas = new THREE.Group(), partes = [], bultos = [];
let dim = { w: 1.65, h: 2.2, d: .6 }, tArmado = 0, tCarga = 0;
escena.add(rack);

function armar() {
  rack.traverse(o => o.geometry?.dispose());
  rack.clear(); partes = []; bultos = [];
  const m = MODELOS[estado.modelo], { w, h, d, bahias } = m;
  dim = { w, h, d };
  const pieza = (obj, x, y, z, retraso, desde) => {
    obj.position.set(x, y, z);
    obj.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
    partes.push({ obj, fin: obj.position.clone(), desde: new THREE.Vector3(...desde), retraso });
    rack.add(obj); return obj;
  };

  const gFrente = placa(AP, h), gLado = placa(FP, h), gPie = caja(.11, .008, .1);
  const centros = Array.from({ length: bahias + 1 }, (_, i) => -w / 2 + AP / 2 + i * (w - AP) / bahias);

  centros.forEach((x, i) => {
    [1, -1].forEach(s => {               // s: 1 frente, -1 atrás
      const p = new THREE.Group();
      const f = new THREE.Mesh(gFrente, mPoste); f.position.set(-AP / 2, 0, s > 0 ? -G : 0); p.add(f);
      [-1, 1].forEach(l => { const g = new THREE.Mesh(gLado, mPoste); g.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; g.position.set(l * AP / 2 - (l > 0 ? G : 0) * s, 0, 0); if (s < 0) g.position.x = l * AP / 2; p.add(g); });
      const b = new THREE.Mesh(gPie, mPoste); b.position.set(0, .004, -s * .02); p.add(b);
      pieza(p, x, 0, s * d / 2, i * .12 + (s > 0 ? .08 : 0), [0, 3.4, 0]);
    });
    // celosía entre poste frontal y trasero
    const fondo = d - FP * 2, n = Math.max(2, Math.round(h / .62)), paso = (h - .3) / n;
    const marco = new THREE.Group();
    for (let k = 0; k <= n; k++) {
      if (k === 0 || k === n || k % 2 === 0) { const t = new THREE.Mesh(caja(.03, .03, fondo + .04), mPoste); t.position.y = .15 + k * paso; marco.add(t); }
      if (k < n) {
        const L = Math.hypot(fondo, paso), t = new THREE.Mesh(caja(.025, .035, L), mPoste);
        t.position.y = .15 + (k + .5) * paso; t.rotation.x = Math.atan2(paso, fondo) * (k % 2 ? 1 : -1); marco.add(t);
      }
    }
    pieza(marco, x, 0, 0, .45 + i * .1, [0, 0, -2.6]);
  });

  const N = estado.niveles, base = .17, tope = h - .16, claro = (w - AP) / bahias - AP;
  const alto = .095, gViga = caja(claro + .004, alto, .045), gMensula = caja(.012, .16, .06);
  for (let k = 0; k < N; k++) {
    const y = base + k * (tope - base) / (N - 1);
    for (let b = 0; b < bahias; b++) {
      const cx = (centros[b] + centros[b + 1]) / 2, t = .75 + k * .2 + b * .1;
      [1, -1].forEach(s => {
        const v = new THREE.Group();
        v.add(new THREE.Mesh(gViga, mViga));
        const ceja = new THREE.Mesh(caja(claro, .012, .06), mViga); ceja.position.set(0, alto / 2 - .004, -s * .006); v.add(ceja);
        [-1, 1].forEach(l => { const q = new THREE.Mesh(gMensula, mViga); q.position.set(l * (claro / 2 - .006), -.02, 0); v.add(q); });
        pieza(v, cx, y, s * (d / 2 - .024), t, [0, 0, s * 2.8]);
      });
      [-1, 1].forEach(l => {               // dos charolas por nivel
        const ch = new THREE.Mesh(caja(claro / 2 - .004, .022, d - .075), mCharola);
        pieza(ch, cx + l * claro / 4, y + alto / 2 - .006, 0, t + .28 + (l > 0 ? .06 : 0), [0, 1.6, 0]);
      });
      // cajas para la vista con carga
      const libre = (tope - base) / (N - 1) - .2;
      let x = -claro / 2 + .05, j = 0;
      while (true) {
        const r = Math.abs(Math.sin((k * 7 + b * 13 + j * 5 + 1) * 12.9898) * 43758.5453) % 1;
        const cw = Math.min(.26 + r * .16, claro / 2), cd = d - .16, ch = Math.min(libre, .5) * (.55 + r * .4);
        if (x + cw > claro / 2 - .03) break;
        const g = new THREE.Group(), c = new THREE.Mesh(caja(cw, ch, cd), mCarton), ci = new THREE.Mesh(caja(.05, ch + .003, cd + .003), mCinta);
        g.add(c, ci); g.position.set(cx + x + cw / 2, y + alto / 2 + .006 + ch / 2, .01);
        g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
        bultos.push({ obj: g, y: g.position.y, retraso: k * .18 + b * .1 + j * .07 }); rack.add(g); x += cw + .035; j++;
      }
    }
  }
  medidas();
  tArmado = quieto ? 99 : 0; tCarga = 0;
}

/* ---- Cotas ---- */
function medidas() {
  lineas = new THREE.Group();
  const { w, h, d } = dim, a = .16, g = .005;
  const barra = (L, x, y, z, eje) => {
    const s = { x: [L, g, g], y: [g, L, g], z: [g, g, L] }[eje];
    lineas.add(Object.assign(new THREE.Mesh(caja(...s), mCota))); lineas.children.at(-1).position.set(x, y, z);
    [-1, 1].forEach(l => { const t = new THREE.Mesh(caja(...(eje === 'y' ? [.07, g, g] : [g, .07, g])), mCota); t.position.set(x + (eje === 'x' ? l * L / 2 : 0), y + (eje === 'y' ? l * L / 2 : 0), z + (eje === 'z' ? l * L / 2 : 0)); lineas.add(t); });
  };
  barra(w, 0, h + a, d / 2, 'x'); barra(h, -w / 2 - a, h / 2, d / 2, 'y'); barra(d, w / 2 + a, .02, 0, 'z');
  rack.add(lineas);
  cotas.ancho.textContent = w.toFixed(2) + ' m'; cotas.alto.textContent = h.toFixed(2) + ' m'; cotas.fondo.textContent = d.toFixed(2) + ' m';
  cotas.ancho.p = new THREE.Vector3(0, h + a, d / 2); cotas.alto.p = new THREE.Vector3(-w / 2 - a, h / 2, d / 2); cotas.fondo.p = new THREE.Vector3(w / 2 + a, .02, 0);
}

/* ---- Encuadre: portada -> configurador ---- */
let W = 1, H = 1, p = 0, anc = 0;
function medirPantalla() {
  W = lienzo.clientWidth; H = lienzo.clientHeight;
  renderer.setSize(W, H, false); camara.aspect = W / H;
}
const mezcla = (a, b, t) => a + (b - a) * t;
const suave = t => t * t * (3 - 2 * t);
const vista = { cx: .7, cy: .54, fw: .4, fh: .7, w: 1.65, h: 2.2 };
function encuadrar(dt) {
  const movil = W <= 760;
  const destino = Math.min(1, Math.max(0, -escenaEl.getBoundingClientRect().top / Math.max(1, armarEl.offsetTop - (movil ? 60 : 0))));
  p += (destino - p) * (quieto ? 1 : Math.min(1, dt * 7));
  const t = suave(p);
  const A = movil ? [.5, .775, .8, .36] : [.745, .55, .43, .72];
  const libre = Math.max(.5, 1 - 520 / W);
  const B = movil ? [.5, .275, .66, .235] : [libre / 2 + .02, .55, libre * .68, .66];
  const k = quieto ? 1 : Math.min(1, dt * 4);
  vista.w += (dim.w - vista.w) * k; vista.h += (dim.h - vista.h) * k;
  const [cx, cy, fw, fh] = A.map((a, i) => mezcla(a, B[i], t));
  const tan = Math.tan(camara.fov * Math.PI / 360);
  const dist = Math.max(vista.h / (2 * tan * fh), (vista.w * .93 + .4) / (2 * tan * fw * camara.aspect)) + .5;
  const elev = mezcla(.13, .2, t);
  camara.position.set(0, vista.h / 2 + Math.sin(elev) * dist, Math.cos(elev) * dist);
  camara.lookAt(0, vista.h / 2, 0);
  camara.setViewOffset(W, H, (.5 - cx) * W, (.5 - cy) * H, W, H);
  return t;
}

/* ---- Arrastrar para girar ---- */
let giro = -.5, meta = -.5, arrastre = null;
lienzo.addEventListener('pointerdown', e => { arrastre = { x: e.clientX, g: meta }; lienzo.setPointerCapture(e.pointerId); });
lienzo.addEventListener('pointermove', e => { if (arrastre) meta = arrastre.g + (e.clientX - arrastre.x) * .008; });
['pointerup', 'pointercancel'].forEach(n => lienzo.addEventListener(n, () => arrastre = null));

const cae = t => { t = Math.min(1, Math.max(0, t)); return 1 - Math.pow(1 - t, 4); };
const reloj = new THREE.Clock(); let visible = true, total = 0, lento = .016; const v3 = new THREE.Vector3();
function cuadro() {
  const crudo = reloj.getDelta(), dt = Math.min(.12, crudo); total += dt; tArmado += dt;
  // en equipos lentos baja la resolución antes que la fluidez
  if (crudo < .25 && !document.hidden) { lento = lento * .95 + crudo * .05; if (total > 1.5 && lento > .034 && renderer.getPixelRatio() > .8) { renderer.setPixelRatio(Math.max(.8, renderer.getPixelRatio() * .8)); medirPantalla(); lento = .016; } }
  const t = encuadrar(dt);
  for (const q of partes) {
    const e = cae((tArmado - .15 - q.retraso) / .75);
    q.obj.position.copy(q.fin).addScaledVector(q.desde, 1 - e); q.obj.visible = e > .001;
  }
  const listo = tArmado > 2.3;
  if (estado.carga && listo) tCarga += dt; else tCarga = 0;
  for (const b of bultos) {
    const e = quieto ? (estado.carga ? 1 : 0) : Math.min(1, Math.max(0, (tCarga - b.retraso) / .4));
    b.obj.visible = estado.carga && e > 0;
    b.obj.position.z = mezcla(1.6, .01, cae(e)); b.obj.position.y = b.y + (1 - cae(e)) * .12;
  }
  if (brocha.value < 9) { brocha.value += dt * 1.9; if (brocha.value > dim.h + .4) brocha.value = 9; }
  if (!arrastre && !quieto) meta += (-.5 + Math.sin(total * .35) * .16 - meta) * Math.min(1, dt * .5);
  giro += (meta - giro) * (quieto ? 1 : Math.min(1, dt * 8));
  rack.rotation.y = giro;

  const op = listo ? Math.max(0, (t - .75) * 4) : 0;
  anc += (op - anc) * (quieto ? 1 : Math.min(1, dt * 8));
  mCota.opacity = anc; lineas.visible = anc > .01;
  rack.updateMatrixWorld(); camara.updateMatrixWorld();
  for (const c of Object.values(cotas)) {
    c.style.opacity = anc;
    if (anc > .01) { v3.copy(c.p).applyMatrix4(rack.matrixWorld).project(camara); c.style.transform = `translate(${((v3.x + 1) / 2 * W).toFixed(1)}px,${((1 - v3.y) / 2 * H).toFixed(1)}px) translate(-50%,-50%)`; }
  }
  renderer.render(escena, camara);
}
new IntersectionObserver(([e]) => { visible = e.isIntersecting; reloj.getDelta(); renderer.setAnimationLoop(visible ? cuadro : null); }).observe(escenaEl);
new ResizeObserver(medirPantalla).observe(lienzo);

let actual = '';
let color = estado.color;
function actualizar() {
  const k = estado.modelo + estado.niveles;
  if (color !== estado.color) { color = estado.color; ponerColor(color); }
  if (k !== actual) { actual = k; armar(); }
}
window.RH.listo = true; document.documentElement.classList.remove('sin-3d');
ponerColor(color, true); medirPantalla(); actualizar();
addEventListener('rack', actualizar);

