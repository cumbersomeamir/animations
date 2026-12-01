// bluedot.js — Ideaverse production 30s english-28 #01 (English): why the blue dot points the wrong way between tall buildings —
// GPS bounces off walls, metal skews the compass; the camera + ML match building outlines to Street View; Calibrate.
// Engine header copied unchanged from english-09 photosearch.js (= accepted feedback-round renderer = education pilot-01 engine);
// overlay tail from english-12. New: a street canyon of tall blocks with a map-style ground, the blue dot + beam, satellites and bounced rays, a car and compass, a matching card, generic map/camera screens.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import C from './cues.js';
import { createDocket, labelPlane, DOCKET_PALETTE as P, BASE_POSE } from '../character/docket.js';

const W = 1080, H = 1920, FPS = 30, Hh = C.hits;
const AMBER = '#FFC24B', NAVY = '#1B2333', PAPER = '#FBF8F1', LINK = '#2F64D6';
const D2R = Math.PI / 180;
// ------------------------------------------------------------------ math (pilot)
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const inv = (a, b, x) => clamp((x - a) / (b - a));
const E = {
  linear: (k) => k, inQuad: (k) => k * k, outQuad: (k) => 1 - (1 - k) * (1 - k), inOutCubic: (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  outCubic: (k) => 1 - Math.pow(1 - k, 3), outQuart: (k) => 1 - Math.pow(1 - k, 4), inQuart: (k) => k * k * k * k,
  outBack: (k) => { const s = 1.9; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); },
  inOutSine: (k) => -(Math.cos(Math.PI * k) - 1) / 2,
};
const kick = (t, t0, amp, dec = 0.12, freq = 28) => (t < t0 ? 0 : amp * Math.exp(-(t - t0) / dec) * Math.cos((t - t0) * freq));
function track(keys, t) { // [[t, v, ease], ...]
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1, e] = keys[i]; return lerp(v0, v1, E[e || 'inOutCubic'](inv(t0, t1, t))); }
  return keys[keys.length - 1][1];
}
function poseKeys(list) { let acc = { ...BASE_POSE }; return list.map((k) => { acc = { ...acc, ...k.p }; return { t: k.t, e: k.e, p: { ...acc } }; }); }
function poseAt(keys, t) {
  if (t <= keys[0].t) return { ...keys[0].p };
  for (let i = 1; i < keys.length; i++) if (t <= keys[i].t) { const a = keys[i - 1], b = keys[i], k = E[b.e || 'inOutCubic'](inv(a.t, b.t, t)); const o = {}; for (const key in b.p) o[key] = lerp(a.p[key], b.p[key], k); return o; }
  return { ...keys[keys.length - 1].p };
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const Q = (rx, ry, rz = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'));

// ------------------------------------------------------------------ renderer + stage (pilot recipe, unchanged)
const out = document.getElementById('out'); const octx = out.getContext('2d');
const glCanvas = document.createElement('canvas'); glCanvas.width = W; glCanvas.height = H;
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#0E1424'); scene.fog = new THREE.Fog('#0E1424', 4.5, 9);
const cam = new THREE.PerspectiveCamera(44, W / H, 0.05, 40);
{
  const pm = new THREE.PMREMGenerator(renderer), env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color('#2A3550'), side: THREE.BackSide })));
  const pnl = (w, h, col, k, pos) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...pos); m.lookAt(0, 0, 0); env.add(m); };
  pnl(10, 4, '#ffffff', 4, [2, 8, 4]); pnl(4, 8, P.mint, 2.5, [-8, 2, -2]); pnl(6, 3, '#ffffff', 1.5, [0, 2, 9]);
  scene.environment = pm.fromScene(env, 0.04).texture; scene.environmentIntensity = 0.55;
}
scene.add(new THREE.HemisphereLight('#9FB4D9', '#0E1424', 0.55));
const key = new THREE.SpotLight('#FFF4E6', 38, 12, 0.6, 0.55, 1.6); key.position.set(1.8, 3.6, 2.6); key.target.position.set(0.1, 0.6, 0.1);
key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.camera.near = 1; key.shadow.camera.far = 9;
scene.add(key, key.target);
const rim = new THREE.DirectionalLight(P.mint, 1.4); rim.position.set(-2.5, 2.5, -2.5); scene.add(rim);
const fill = new THREE.PointLight('#6C8FD9', 3, 6, 1.5); fill.position.set(-1.6, 1.4, 2); scene.add(fill);

const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.1, ...o });
const mats = { navy: M(P.navy, { roughness: 0.45, metalness: 0.3 }), deep: M('#121826', { roughness: 0.7 }), shell: M(P.shell, { roughness: 0.38 }), mint: M(P.mint, { emissive: new THREE.Color(P.mint), emissiveIntensity: 0.3, roughness: 0.3 }), steel: M(P.steel, { roughness: 0.3, metalness: 0.6 }), white: M('#FFFFFF', { roughness: 0.6 }), amber: M(AMBER, { emissive: new THREE.Color(AMBER), emissiveIntensity: 0.25 }), recess: M('#070A12', { roughness: 0.9 }), paper: M(PAPER, { roughness: 0.75 }) };
const sh = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
const rbox = (w, h, d, r, m) => sh(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m));
const cvTex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const glowMat = (col) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
// lit paper with a touch of self-light so printed text stays legible in the dark newsroom
const paperFace = (c) => { const t = cvTex(c); return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.42, roughness: 0.72 }); };

// ------------------------------------------------------------------ canvas helpers
const HI = '"Space Grotesk", "Noto Sans Devanagari"';
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function check(g, x, y, s, col, lw) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y + s * 0.5); g.lineTo(x + s * 0.38, y + s * 0.88); g.lineTo(x + s, y); g.stroke(); g.restore(); }
function tag(g, x, y, txt, fg, bg, size = 26) { g.save(); g.textAlign = 'left'; g.font = `700 ${size}px ${HI}`; g.letterSpacing = '2px'; const w = g.measureText(txt).width + 30; g.fillStyle = bg; rr(g, x - w, y, w, size + 20, (size + 20) / 2); g.fill(); g.fillStyle = fg; g.textBaseline = 'middle'; g.fillText(txt, x - w + 15, y + (size + 20) / 2 + 2); g.restore(); }
function badge(g, x, y, r, txt, bg, fg) { g.save(); g.fillStyle = bg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = fg; g.font = `800 ${Math.round(r * 1.2)}px ${HI}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x, y + 2); g.restore(); }

// ---- helpers
function chip(g, x, y, txt, a, col, size = 26, fg = NAVY) { if (!(a > 0)) return 0; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); const k = 0.8 + 0.2 * Math.min(1, a); g.scale(k, k); g.font = `800 ${size}px ${HI}`; g.textAlign = 'left'; const w = g.measureText(txt).width + size * 1.1; g.fillStyle = col; rr(g, 0, -size * 0.82, w, size * 1.64, size * 0.82); g.fill(); g.fillStyle = fg; g.textBaseline = 'middle'; g.fillText(txt, size * 0.55, 2); g.restore(); return w; }
const RED = '#FF4D4D';
function makeLabel(w, h, px = 1024) { const c = canvas(px, Math.round(px * h / w)); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: cvTex(c), transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); m.userData.c = c; m.userData.key = ''; m.visible = false; m.renderOrder = 10; scene.add(m); return m; }
function paintLabel(m, key, draw) { if (m.userData.key === key) return; m.userData.key = key; const c = m.userData.c, g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); m.material.map.needsUpdate = true; }
function pill(g, W2, H2, txt, bg, fg) { g.fillStyle = bg; g.beginPath(); g.roundRect(8, 8, W2 - 16, H2 - 16, (H2 - 16) / 2); g.fill(); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let S = Math.round(H2 * 0.56); g.font = `800 ${S}px ${HI}`; while (g.measureText(txt).width > W2 * 0.86 && S > 10) { S -= 2; g.font = `800 ${S}px ${HI}`; } g.fillText(txt, W2 / 2, H2 * 0.53); }
function billboard(m, pos, s) { m.position.copy(pos); m.quaternion.copy(cam.quaternion); m.scale.setScalar(Math.max(0.01, s)); m.visible = s > 0.02; }

// ------------------------------------------------------------------ the street canyon (original set: tall blocks, a map-style street, the blue dot)
const CORAL = '#FF7A45', GREY = '#9AA6BF', RED2 = '#FF5A5A', BLUE = '#4E8BFF';
function mulberry(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const TRUE_P = V(0.68, 0, 0.35), WRONG_P = V(-0.3, 0, -0.85), FIX_P = V(0.34, 0, 0.12);   // FIX_P: beside DOCKET on the street side, so the dot stays visible          // where DOCKET stands · where the blue dot thinks it is
const TRUE_YAW = Math.PI, WRONG_YAW = -Math.PI / 2;                       // beam: down the street (−z) · into the wall (+x)

// ------------------------------------------------------------------ scene objects
let docket, board, cardCanvas, cardMesh, phone, screenCanvas, screenMesh, labelL, labelH, canyon, dotG, dotAcc, dotBeam, rays = [], car, compass, compassNeedle, sats = [];
const BOARD_POS = V(-0.64, 0, -0.32), BOARD_YAW = 0.34;
const PH_W = 0.3, PH_H = 0.56, SC_W = 0.274, SC_H = 0.515, SW = 548, SH = 1030;
const NW = 600, NH = 800, CS = 2;
function windowsTexture(seed) {
  const c = canvas(64, 128), g = c.getContext('2d'), e = canvas(64, 128), ge = e.getContext('2d'), r = mulberry(seed);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 128); ge.fillStyle = '#000000'; ge.fillRect(0, 0, 64, 128);
  for (let y = 8; y < 124; y += 14) for (let x = 6; x < 60; x += 14) { const lit = r() < 0.35; g.fillStyle = lit ? '#FFD98A' : '#1B2333'; g.fillRect(x, y, 8, 8); if (lit) { ge.fillStyle = '#FFD98A'; ge.fillRect(x, y, 8, 8); } }
  const t = cvTex(c), te = cvTex(e); for (const x of [t, te]) x.wrapS = x.wrapT = THREE.RepeatWrapping; return [t, te];
}
function segment(col, w = 0.025) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, w, w), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95, toneMapped: false })); m.visible = false; scene.add(m); return m; }
function placeSeg(m, a, b, k) { if (!(k > 0.001)) { m.visible = false; return; } const e = a.clone().lerp(b, k), d = e.clone().sub(a); m.visible = true; m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(d.length(), 1, 1); m.quaternion.setFromUnitVectors(V(1, 0, 0), d.clone().normalize()); }
function buildCanyon() {
  canyon = new THREE.Group(); scene.add(canyon);
  // map-style ground: road, sidewalks, crossings
  const gc = canvas(512, 1536), g = gc.getContext('2d'), GW = 2.0, GD = 6.0;
  g.fillStyle = '#2E3B5E'; g.fillRect(0, 0, 512, 1536); g.fillStyle = '#1A2238'; g.fillRect(128, 0, 256, 1536);
  g.fillStyle = 'rgba(244,247,251,0.55)'; for (let y = 0; y < 1536; y += 70) g.fillRect(253, y, 6, 36);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(GW, GD), new THREE.MeshStandardMaterial({ map: cvTex(gc), roughness: 0.85 })); ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0.004, -2.0); ground.receiveShadow = true; canyon.add(ground);
  // tall blocks on both sides
  const r = mulberry(28), cols = ['#2E3B5E', '#34466E', '#3A4A72', '#4A5B86', '#2B3A60'];
  for (const s of [-1, 1]) { let z = 1.4; while (z > -5.0) { const d = 0.6 + 0.5 * r(), w = 0.7 + 0.3 * r(), h = 2.4 + 1.8 * r(), x = s * (0.98 + w / 2);
    const [tex, tee] = windowsTexture(Math.floor(r() * 1000)); for (const t of [tex, tee]) t.repeat.set(Math.round(w / 0.12), Math.round(h / 0.16));
    const b = rbox(w, h, d, 0.02, new THREE.MeshStandardMaterial({ color: cols[Math.floor(r() * cols.length)], map: tex, emissiveMap: tee, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.8, roughness: 0.7 }));
    b.position.set(x, h / 2, z - d / 2); canyon.add(b); z -= d + 0.06; } }
  // the blue dot: accuracy circle + beam + dot (on the map layer)
  dotG = new THREE.Group(); canyon.add(dotG);
  dotAcc = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.18, depthWrite: false, toneMapped: false })); dotAcc.rotation.x = -Math.PI / 2; dotAcc.position.y = 0.012; dotG.add(dotAcc);
  const bc = canvas(256, 256), bg2 = bc.getContext('2d'), gr = bg2.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(78,139,255,0.75)'); gr.addColorStop(1, 'rgba(78,139,255,0)'); bg2.fillStyle = gr; bg2.fillRect(0, 0, 256, 256);
  dotBeam = new THREE.Mesh(new THREE.CircleGeometry(1.1, 40, 0, 1), new THREE.MeshBasicMaterial({ map: cvTex(bc), transparent: true, depthWrite: false, toneMapped: false })); dotBeam.rotation.x = -Math.PI / 2; dotBeam.position.y = 0.014; dotG.add(dotBeam);
  const ring = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), new THREE.MeshBasicMaterial({ color: '#FFFFFF', toneMapped: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.016; dotG.add(ring);
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.115, 32), new THREE.MeshBasicMaterial({ color: BLUE, toneMapped: false })); dot.rotation.x = -Math.PI / 2; dot.position.y = 0.018; dotG.add(dot);
  // GPS: two satellites up the canyon, rays that bounce off a facade
  for (const [x, z] of [[-1.2, -3.0], [1.4, -2.2]]) { const sgrp = new THREE.Group(); sgrp.position.set(x, 3.9, z); sgrp.scale.setScalar(1.8); canyon.add(sgrp); const body = rbox(0.16, 0.12, 0.12, 0.02, mats.steel); sgrp.add(body); for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.01, 0.12), M('#2F64D6', { emissive: new THREE.Color('#2F64D6'), emissiveIntensity: 0.6 })); p.position.x = s * 0.22; sgrp.add(p); } sats.push(sgrp); }
  for (let k = 0; k < 4; k++) rays.push(segment(AMBER, 0.06));
  // a parked car + a compass above DOCKET's head
  car = new THREE.Group(); car.position.set(0.3, 0, -0.45); canyon.add(car);
  const cb = rbox(0.24, 0.12, 0.5, 0.04, M(CORAL, { roughness: 0.35, metalness: 0.3 })); cb.position.y = 0.1; car.add(cb);
  const ct = rbox(0.2, 0.09, 0.26, 0.04, M('#10162A', { roughness: 0.2, metalness: 0.4 })); ct.position.set(0, 0.2, 0.02); car.add(ct);
  compass = new THREE.Group(); canyon.add(compass);
  const cdisc = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 40), M('#F4F7FB', { roughness: 0.4 })); cdisc.rotation.x = Math.PI / 2; compass.add(cdisc);
  const crim = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.012, 10, 40), mats.steel); compass.add(crim);
  compassNeedle = new THREE.Group(); compass.add(compassNeedle);
  const nN = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.11, 12), new THREE.MeshBasicMaterial({ color: RED2, toneMapped: false })); nN.position.y = 0.055; nN.position.z = 0.016; compassNeedle.add(nN);
  const nS = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.11, 12), new THREE.MeshBasicMaterial({ color: NAVY, toneMapped: false })); nS.rotation.z = Math.PI; nS.position.y = -0.055; nS.position.z = 0.016; compassNeedle.add(nS);
}
function buildStage() {
  // floor + back wall + panels + NEWSROOM sign (pilot recipe, unchanged)
  const fc = canvas(1024, 1024), fg = fc.getContext('2d');
  fg.fillStyle = '#141B2B'; fg.fillRect(0, 0, 1024, 1024); fg.strokeStyle = 'rgba(108,218,126,0.10)'; fg.lineWidth = 3;
  for (let i = 0; i <= 1024; i += 64) { fg.beginPath(); fg.moveTo(i, 0); fg.lineTo(i, 1024); fg.stroke(); fg.beginPath(); fg.moveTo(0, i); fg.lineTo(1024, i); fg.stroke(); }
  const ft = cvTex(fc); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.55, metalness: 0.2 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), M('#1B2333', { roughness: 0.9 })); wall.position.set(0, 3, -2.4); wall.receiveShadow = true; scene.add(wall);
  for (const [x, y, w, h] of [[-1.3, 2.1, 0.9, 1.4], [1.35, 2.25, 0.8, 1.1], [0.05, 3.0, 1.6, 0.5]]) { const p = rbox(w, h, 0.05, 0.03, mats.deep); p.position.set(x, y, -2.35); scene.add(p); }
  const signCanvas = canvas(1024, 256); const sgc = signCanvas.getContext('2d');
  sgc.font = '700 120px "Space Grotesk"'; sgc.textAlign = 'center'; sgc.textBaseline = 'middle'; sgc.letterSpacing = '18px';
  sgc.shadowColor = P.mint; sgc.shadowBlur = 30; sgc.fillStyle = P.mint; sgc.fillText('NEWSROOM', 512, 132);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.375), new THREE.MeshBasicMaterial({ map: cvTex(signCanvas), transparent: true, toneMapped: false }));
  sign.position.set(-0.8, 0.98, -2.32); sign.scale.setScalar(0.62); scene.add(sign);
  docket = createDocket(THREE); scene.add(docket.root);
  buildCanyon();
  // easel + card
  board = new THREE.Group(); board.position.copy(BOARD_POS); board.rotation.y = BOARD_YAW; scene.add(board);
  for (const s of [-1, 1]) { const leg = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 1.5, 12), mats.steel)); leg.position.set(0.26 * s, 0.72, -0.06); leg.rotation.z = -0.06 * s; board.add(leg); }
  const back = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 1.4, 12), mats.steel)); back.position.set(0, 0.68, -0.32); back.rotation.x = 0.26; board.add(back);
  const ledge = rbox(0.7, 0.04, 0.1, 0.01, mats.navy); ledge.position.set(0, 0.58, 0.0); board.add(ledge);
  const frame = rbox(0.66, 0.86, 0.04, 0.02, mats.shell); frame.position.set(0, 1.0, -0.025); board.add(frame);
  cardCanvas = canvas(NW * CS, NH * CS);
  cardMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), new THREE.MeshBasicMaterial({ map: cvTex(cardCanvas), toneMapped: false, side: THREE.DoubleSide })); cardMesh.position.set(0, 1.0, 0.004); board.add(cardMesh);
  // DOCKET's phone (generic map / camera screens; not Google Maps' UI)
  phone = new THREE.Group(); scene.add(phone);
  const pb = rbox(PH_W, PH_H, 0.03, 0.04, mats.navy); phone.add(pb);
  const bezel = rbox(PH_W - 0.012, PH_H - 0.012, 0.004, 0.034, M('#070A12', { roughness: 0.3 })); bezel.position.z = 0.0145; phone.add(bezel);
  screenCanvas = canvas(SW, SH);
  screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(SC_W, SC_H), new THREE.MeshBasicMaterial({ map: cvTex(screenCanvas), toneMapped: false })); screenMesh.position.z = 0.0172; phone.add(screenMesh);
  labelL = makeLabel(0.5, 0.13); labelH = makeLabel(0.56, 0.21);
}

// ------------------------------------------------------------------ 2D helpers (pure functions of a quantised state)
const q20 = (v) => Math.round(clamp(v) * 20) / 20;
const bg = (g, w, h, col) => { g.fillStyle = col; g.fillRect(0, 0, w, h - 1); g.fillRect(0, h - 1, w, 1); };   // two partial fills (a lone full-canvas fill can be dropped by Chromium)
function centreChip(g, cx, y, txt, a, col, size, fg = NAVY) { if (!(a > 0)) return; g.save(); g.font = `800 ${size}px ${HI}`; const w = g.measureText(txt).width + size * 1.1; g.restore(); chip(g, cx - w / 2, y, txt, a, col, size, fg); }
// a facade sketch (the same building in both panels): blocks, windows, a sign; corners returned for matching
function facade(g, x, y, w, h, tone, edges, extras) {
  g.save(); rr(g, x, y, w, h, 14); g.clip();
  const sky = g.createLinearGradient(0, y, 0, y + h); sky.addColorStop(0, tone ? '#3B5BA8' : '#22305A'); sky.addColorStop(1, tone ? '#8FA8D8' : '#3A4A72'); g.fillStyle = sky; g.fillRect(x, y, w, h);
  const B = [[0.06, 0.32, 0.3, 0.68], [0.38, 0.12, 0.26, 0.88], [0.68, 0.42, 0.28, 0.58]];
  B.forEach(([bx, by, bw, bh], i) => { g.fillStyle = ['#2B3A60', '#34466E', '#2E3B5E'][i]; g.fillRect(x + bx * w, y + by * h, bw * w, bh * h); g.fillStyle = tone ? 'rgba(255,217,138,0.35)' : 'rgba(255,217,138,0.7)';
    for (let yy = by * h + 14; yy < h - 14; yy += 24) for (let xx = bx * w + 10; xx < (bx + bw) * w - 14; xx += 22) g.fillRect(x + xx, y + yy, 10, 12); });
  g.fillStyle = AMBER; g.fillRect(x + 0.42 * w, y + 0.2 * h, 0.18 * w, 0.06 * h);
  if (extras) { const a = extras.a; g.save(); g.globalAlpha = 1 - 0.65 * a; g.fillStyle = '#3E8A5A'; g.beginPath(); g.arc(x + 0.2 * w, y + 0.74 * h, 0.1 * w, 0, 7); g.fill(); g.fillStyle = '#5A3E2E'; g.fillRect(x + 0.19 * w, y + 0.8 * h, 0.025 * w, 0.2 * h);
    g.fillStyle = CORAL; g.beginPath(); g.arc(x + 0.82 * w, y + 0.76 * h, 0.03 * w, 0, 7); g.fill(); rr(g, x + 0.795 * w, y + 0.8 * h, 0.05 * w, 0.18 * h, 6); g.fill(); g.restore();
    if (a > 0) { g.save(); g.globalAlpha = a; g.strokeStyle = GREY; g.lineWidth = 5; for (const [cx, cy, rr2] of [[0.2, 0.8, 0.13], [0.82, 0.86, 0.08]]) { g.beginPath(); g.moveTo(x + (cx - rr2) * w, y + (cy - rr2) * h * 0.7); g.lineTo(x + (cx + rr2) * w, y + (cy + rr2) * h * 0.7); g.stroke(); } g.restore(); } }
  g.restore();
  const C = [[0.06, 0.32], [0.36, 0.32], [0.38, 0.12], [0.64, 0.12], [0.68, 0.42], [0.96, 0.42]].map(([u, v]) => [x + u * w, y + v * h]);
  if (edges > 0) { g.save(); g.globalAlpha = edges; g.strokeStyle = P.mint; g.lineWidth = 5; B.forEach(([bx, by, bw, bh]) => g.strokeRect(x + bx * w, y + by * h, bw * w, bh * h)); C.forEach(([cx, cy]) => { g.fillStyle = P.mint; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill(); }); g.restore(); }
  return C;
}
// ---- the card: your camera ⇄ Street View (matching outlines; trees and people ignored)
let cardKey = '';
function cardState(t) { return { l: q20(inv(Hh.links[0], Hh.links[1], t)), sv: q20(inv(Hh.sv, Hh.sv + 0.3, t)), ig: q20(inv(Hh.ignore[0], Hh.ignore[1], t)) }; }
function drawCard(g, s) {
  bg(g, NW, NH, '#0E1424'); g.textBaseline = 'middle';
  chip(g, 40, 40, 'YOUR CAMERA', 1, P.mint, 22);
  const A = facade(g, 40, 64, 520, 180, 0, 1, { a: s.ig });
  chip(g, 40, 288, 'STREET VIEW', Math.max(0.35, s.sv), '#F4F7FB', 22);
  const Bc = facade(g, 40, 312, 520, 180, 1, s.sv, null);
  if (s.l > 0) { g.save(); g.strokeStyle = P.mint; g.lineWidth = 3; g.setLineDash([8, 8]); A.forEach(([ax, ay], i) => { const k = clamp(s.l * 1.6 - i * 0.12); if (!(k > 0)) return; const [bx, by] = Bc[i]; g.beginPath(); g.moveTo(ax, ay); g.lineTo(lerp(ax, bx, k), lerp(ay, by, k)); g.stroke(); }); g.restore(); }
  if (s.ig > 0) { chip(g, 60, 220, 'IGNORED', s.ig, GREY, 20, NAVY); }
}
function updateCard(t) {
  const s = cardState(t), k = JSON.stringify(s); if (k === cardKey) return; cardKey = k;
  const g = cardCanvas.getContext('2d'); g.setTransform(CS, 0, 0, CS, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px';
  drawCard(g, s); cardMesh.material.map.needsUpdate = true;
}
// ---- DOCKET's phone: C = the camera view (outlines light up) · F = map → tap the blue dot → Calibrate → camera → fixed (EXAMPLE)
let screenKey = '';
function screenState(t) {
  if (t < Hh.cut3) return { m: 'cam', e: q20(inv(Hh.edges[0], Hh.edges[1], t)) };
  if (t < Hh.sheet) return { m: 'map', fixed: 0, tap: t >= Hh.tapDot - 0.1 && t < Hh.tapDot + 0.2 ? 1 : 0, wob: q20(0.5 + 0.5 * Math.sin(t * 3)) };
  if (t < Hh.camView) return { m: 'sheet', tap: t >= Hh.tapCal - 0.1 && t < Hh.tapCal + 0.2 ? 1 : 0 };
  if (t < Hh.done) return { m: 'cal', e: q20(inv(Hh.camView + 0.5, Hh.done - 0.2, t)) };
  return { m: 'map', fixed: q20(inv(Hh.done, Hh.done + 0.35, t)), tap: 0, wob: 0 };
}
function drawScreen(t) {
  const s = screenState(t), key = JSON.stringify(s); if (key === screenKey) return; screenKey = key;
  const g = screenCanvas.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; bg(g, SW, SH, '#0E1424');
  g.textBaseline = 'middle'; g.textAlign = 'center';
  if (s.m === 'cam' || s.m === 'cal') {
    facade(g, 0, 120, SW, 640, 0, s.e, null);
    g.strokeStyle = '#F4F7FB'; g.lineWidth = 6; const m = 40; for (const [cx, cy, dx, dy] of [[m, 160, 1, 1], [SW - m, 160, -1, 1], [m, 720, 1, -1], [SW - m, 720, -1, -1]]) { g.beginPath(); g.moveTo(cx, cy + dy * 50); g.lineTo(cx, cy); g.lineTo(cx + dx * 50, cy); g.stroke(); }
    if (s.m === 'cal') { g.fillStyle = 'rgba(14,20,36,0.85)'; rr(g, 30, 800, SW - 60, 150, 26); g.fill(); g.fillStyle = '#F4F7FB'; g.font = `800 32px ${HI}`; g.fillText('Point at buildings', SW / 2, 850); g.fillText('across the street', SW / 2, 896); }
  } else {
    // a generic street map with the blue dot
    g.fillStyle = '#1C2640'; g.fillRect(0, 100, SW, 860); g.fillStyle = '#2E3B5E'; g.fillRect(SW / 2 - 50, 100, 100, 860); g.fillRect(0, 480, SW, 80);
    const k = E.inOutCubic(s.fixed || 0), cx = lerp(SW / 2 - 110, SW / 2 + 20, k), cy = lerp(330, 640, k), spread = lerp(1.6, 0.45, k), dir = lerp(0.0, -Math.PI / 2, k) + (s.wob ? (s.wob - 0.5) * 0.6 : 0);
    g.save(); g.fillStyle = 'rgba(78,139,255,0.18)'; g.beginPath(); g.arc(cx, cy, lerp(150, 50, k), 0, 7); g.fill();
    const gr = g.createRadialGradient(cx, cy, 10, cx, cy, 190); gr.addColorStop(0, 'rgba(78,139,255,0.7)'); gr.addColorStop(1, 'rgba(78,139,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 190, dir - spread / 2, dir + spread / 2); g.closePath(); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(cx, cy, 26, 0, 7); g.fill(); g.fillStyle = BLUE; g.beginPath(); g.arc(cx, cy, 19, 0, 7); g.fill(); g.restore();
    if (s.tap) { g.fillStyle = 'rgba(244,247,251,0.5)'; g.beginPath(); g.arc(cx, cy, 44, 0, 7); g.fill(); }
    if (s.fixed > 0) centreChip(g, SW / 2, 860, '✓ LOCATION UPDATED', s.fixed, P.mint, 30);
  }
  if (s.m === 'sheet') {
    g.fillStyle = '#1C2640'; g.fillRect(0, 100, SW, 860); g.fillStyle = '#F4F7FB'; rr(g, 30, 560, SW - 60, 360, 30); g.fill();
    g.fillStyle = NAVY; g.font = `800 36px ${HI}`; g.fillText('Your location', SW / 2, 630); g.fillStyle = 'rgba(27,35,51,0.7)'; g.font = `700 26px ${HI}`; g.fillText('Accuracy is low', SW / 2, 680);
    g.fillStyle = BLUE; rr(g, 120, 740, SW - 240, 84, 42); g.fill(); g.fillStyle = '#FFFFFF'; g.font = `800 34px ${HI}`; g.fillText('Calibrate', SW / 2, 783);
    if (s.tap) { g.fillStyle = 'rgba(14,20,36,0.3)'; g.beginPath(); g.arc(SW / 2, 782, 40, 0, 7); g.fill(); }
  }
  g.textAlign = 'left'; tag(g, SW - 30, 30, 'EXAMPLE', NAVY, AMBER, 22);
  screenMesh.material.map.needsUpdate = true;
}

// ------------------------------------------------------------------ choreography
const STREET = { x: TRUE_P.x, z: TRUE_P.z, rotY: 180 };               // DOCKET on the sidewalk, facing down the street (−z)
const HOME2 = { x: -0.02, z: 0.42, rotY: 0 };
const HOME = { x: -0.06, z: 0.55, rotY: 6 };
const OFF = { x: 3.2, z: 0.4, rotY: 0 };
const REST_ARMS = { aFwd: 6, aOut: 10, aBend: 12, bFwd: 6, bOut: 10, bBend: 12 };
const DK = poseKeys([
  { t: -1, p: { ...STREET, ...REST_ARMS, headPitch: 8 } },                                         // in the canyon
  { t: Hh.swing[0], p: {} },
  { t: Hh.swing[1], e: 'outBack', p: { headYaw: -25, headRoll: 6 } },                              // looks at where the beam points
  { t: Hh.cut2 - 0.01, p: {} },
  { t: Hh.cut2, p: { rotY: 0, headYaw: 0, headRoll: 0, headPitch: 12 } },                          // (cut) turns, raises the phone
  { t: Hh.cut3 - 0.01, p: {} },
  { t: Hh.cut3, p: { ...OFF, headPitch: 0 } },                                                     // (cut) off for the card
  { t: Hh.cut4 - 0.01, p: {} },
  { t: Hh.cut4, p: { ...STREET, ...REST_ARMS, headPitch: 8 } },                                    // (cut) back in the canyon
  { t: Hh.fixDir[1] - 0.05, p: {} },
  { t: Hh.fixDir[1] + 0.3, e: 'outBack', p: { headPitch: 2, headRoll: 5 } },
  { t: Hh.cut5 - 0.01, p: {} },
  { t: Hh.cut5, p: { ...HOME2, headPitch: 14, headRoll: 0 } },                                     // (cut) the payoff on DOCKET's phone
  { t: Hh.cta - 0.01, p: {} },
  { t: Hh.cta, p: { ...HOME, ...REST_ARMS, headPitch: -2, headRoll: 0 } },                         // (cut) CTA
  { t: 27.9, e: 'outBack', p: { bFwd: 128, bOut: 16, bBend: 6 } },
  { t: 29.0, p: { bFwd: 120 } },
  { t: 29.6, e: 'inOutCubic', p: { bFwd: 40, bOut: 14, bBend: 40 } },
  { t: 30.5, p: {} },
]);
const phoneOn = (t) => (t >= Hh.cut2 && t < Hh.cut3) || (t >= Hh.cut5 && t < Hh.cta);
const EXPR = [[-9, 'puzzled'], [Hh.cut2, 'focus'], [Hh.cut4, 'focus'], [Hh.fixDir[1], 'happy'], [Hh.cut5, 'determined'], [Hh.done, 'happy'], [Hh.cta, 'happy'], [29.2, 'proud']];
const BLINKS = [2.6, 6.8, 19.6, 22.0, 25.2, 28.3, 29.6];
let VOICE = null;
function docketAt(t) {
  const p = poseAt(DK, t);
  p.lean += 1.2 * Math.sin(t * 2.2);
  p.headRoll += 1.5 * Math.sin(t * 1.3);
  p.antenna = kick(t, Hh.fixDir[1], 12) + kick(t, Hh.done, 10) + 6 * Math.sin(t * 3.1);
  if (t > 27.9) { p.headPitch += 3 * Math.sin((t - 27.9) * 5) * Math.exp(-(t - 27.9) * 1.2); p.bFwd += 7 * Math.sin((t - 27.9) * 6.2) * Math.exp(-(t - 27.9) * 0.8); }
  return p;
}
function exprAt(t) { let e = 'neutral'; for (const [t0, x] of EXPR) if (t >= t0) e = x; return e; }
function talkAt(t) { if (!VOICE) return 0; return VOICE[Math.round(t * FPS)] || 0; }
const local = (p, v) => v.clone().applyAxisAngle(V(0, 1, 0), p.rotY * D2R).add(V(p.x, p.hop, p.z));
function solveArm(side, p, target, w) {
  if (w <= 0 || !target) return;
  const tmp = new THREE.Vector3(); const keys = side ? ['bFwd', 'bOut', 'bBend'] : ['aFwd', 'aOut', 'aBend'];
  let x = keys.map((k) => p[k]);
  const lim = [[-60, 200], [-40, 95], [0, 150]];
  const cost = (v) => { docket.setArm(side, v[0], v[1], v[2]); docket.handWorld(side, tmp); return tmp.distanceToSquared(target); };
  let best = cost(x), step = 24;
  for (let it = 0; it < 48 && step > 0.3; it++) {
    let improved = false;
    for (let j = 0; j < 3; j++) for (const s of [1, -1]) {
      const y = x.slice(); y[j] = clamp(y[j] + s * step, lim[j][0], lim[j][1]); const c = cost(y);
      if (c < best) { best = c; x = y; improved = true; }
    }
    if (!improved) step *= 0.5;
  }
  keys.forEach((k, j) => { p[k] = lerp(p[k], x[j], w); });
  docket.setArm(side, p[keys[0]], p[keys[1]], p[keys[2]]);
}
function spot(p, lp, pitch, yawOff = 0) { return { p: local(p, lp), q: Q(pitch, p.rotY * D2R + yawOff) }; }
const onPhone = (x, y, z = 0.02) => phone.localToWorld(V(x, y, z));
function labelAt(t) {
  if (t >= Hh.rays[0] + 0.3 && t < 6.0) return ['SIGNALS BOUNCE', AMBER, NAVY];
  if (t >= Hh.needle[0] && t < Hh.cut2) return ['COMPASS THROWN OFF', RED2, '#FFFFFF'];
  if (t >= Hh.edges[0] && t < Hh.cut3) return ['CAMERA VIEW', P.mint, NAVY];
  if (t >= Hh.links[0] && t < Hh.ignore[0]) return ['OUTLINES MATCHED', P.mint, NAVY];
  if (t >= Hh.ignore[0] && t < Hh.cut4) return ['TREES + PEOPLE IGNORED', GREY, NAVY];
  if (t >= Hh.fixDir[0] && t < Hh.cut5) return ['POSITION + DIRECTION', P.mint, NAVY];
  if (t >= 21.1 && t < Hh.camView) return ['WIDE BEAM? CALIBRATE', AMBER, NAVY];
  if (t >= Hh.camView && t < Hh.cta) return ['AIM AT BUILDINGS', P.mint, NAVY];
  return null;
}
const shotAt = (t) => (t < Hh.cut2 ? 'canyon' : t < Hh.cut3 ? 'raise' : t < Hh.cut4 ? 'card' : t < Hh.cut5 ? 'canyon' : t < Hh.cta ? 'phone' : 'cta');
// the dot's state over time: wrong (hook/B, jittering under bounced signals; beam swings on the compass), home after the fix (E)
function dotAt(t) {
  if (t >= Hh.cut4) { const kp = E.inOutCubic(inv(Hh.fixPos[0], Hh.fixPos[1], t)), kd = E.inOutCubic(inv(Hh.fixDir[0], Hh.fixDir[1], t));
    return { p: WRONG_P.clone().lerp(FIX_P, kp), yaw: lerp(WRONG_YAW, TRUE_YAW, kd) + (1 - kd) * 0.2 * Math.sin(t * 5), spread: lerp(2.4, 0.7, kd), acc: lerp(1.0, 0.3, kp) }; }
  const j = t >= Hh.jitter && t < Hh.cut2 ? 0.06 : 0, sw = E.inOutCubic(inv(Hh.swing[0], Hh.swing[1], t)), nd = t >= Hh.needle[0] ? 0.6 * Math.sin((t - Hh.needle[0]) * 7) : 0;
  return { p: WRONG_P.clone().add(V(j * Math.sin(t * 13), 0, j * Math.cos(t * 11))), yaw: lerp(-0.6, WRONG_YAW, sw) + nd, spread: 2.4, acc: 1.0 };
}

function stageAt(t) {
  const p = docketAt(t);
  docket.pose(p);
  scene.updateMatrixWorld(true);
  const on = phoneOn(t); phone.visible = on;
  if (on) { const s = spot(p, V(0.0, 0.88, 0.36), -0.04);
    if (t < Hh.cut3) { const k = E.outCubic(inv(Hh.raise[0], Hh.raise[1], t)); s.p.y -= 0.18 * (1 - k); }
    phone.position.copy(s.p); phone.quaternion.copy(s.q); scene.updateMatrixWorld(true); }
  solveArm(0, p, on ? onPhone(-0.19, -0.06, 0) : null, on ? 1 : 0); solveArm(1, p, on ? onPhone(0.19, -0.06, 0) : null, on ? 1 : 0);
  scene.updateMatrixWorld(true);
  const shot = shotAt(t), inCanyon = shot === 'canyon' || shot === 'raise';
  canyon.visible = inCanyon; board.visible = shot === 'card' || shot === 'cta';
  if (inCanyon) {
    const d = dotAt(t); dotG.position.set(d.p.x, 0, d.p.z); dotAcc.scale.setScalar(d.acc); dotG.visible = shot === 'canyon';
    dotBeam.geometry.dispose(); dotBeam.geometry = new THREE.CircleGeometry(1.1, 40, Math.PI / 2 - d.spread / 2, d.spread); dotBeam.rotation.z = d.yaw - Math.PI;   // beam centred on yaw (0 = −z)
    dotG.children[2].scale.setScalar(1 + 0.25 * kick(t, Hh.dot, 1, 0.2, 14));
    // GPS rays: satellite → facade → (bounced) to DOCKET's phone
    const phonePt = V(TRUE_P.x, 0.95, TRUE_P.z - 0.1), hitA = V(-0.98, 2.4, -1.2), hitB = V(0.98, 2.0, -2.2);
    const k1 = shot === 'canyon' && t >= Hh.cut1 && t < Hh.cut2 ? inv(Hh.rays[0], Hh.rays[0] + 0.6, t) : 0, k2 = shot === 'canyon' && t >= Hh.cut1 && t < Hh.cut2 ? inv(Hh.rays[0] + 0.6, Hh.rays[0] + 1.1, t) : 0;
    const k3 = shot === 'canyon' && t >= Hh.cut1 && t < Hh.cut2 ? inv(Hh.rays[0] + 0.3, Hh.rays[0] + 0.9, t) : 0, k4 = shot === 'canyon' && t >= Hh.cut1 && t < Hh.cut2 ? inv(Hh.rays[0] + 0.9, Hh.rays[1], t) : 0;
    placeSeg(rays[0], sats[1].position, hitA, k1); placeSeg(rays[1], hitA, phonePt, k2); placeSeg(rays[2], sats[0].position, hitB, k3); placeSeg(rays[3], hitB, phonePt, k4);
    sats.forEach((s) => { s.visible = shot === 'canyon' && t >= Hh.cut1 && t < Hh.cut2; });
    car.visible = t >= Hh.cut1 && t < Hh.cut2 && t >= Hh.car - 0.2; car.position.y = 0.5 * (1 - E.outBack(clamp(inv(Hh.car - 0.2, Hh.car + 0.2, t)))) * (car.visible ? 1 : 0);
    compass.visible = t >= Hh.needle[0] - 0.2 && t < Hh.cut2; compass.position.set(TRUE_P.x - 0.05, 1.72, TRUE_P.z - 0.1); compass.quaternion.copy(cam.quaternion); compass.scale.setScalar(1.7);
    compassNeedle.rotation.z = 2.2 * Math.sin((t - Hh.needle[0]) * 9) * Math.exp(-0.2 * Math.max(0, t - Hh.needle[0])) + 0.8 * Math.sin((t - Hh.needle[0]) * 3.3);
  } else { rays.forEach((r) => { r.visible = false; }); }
  if (shot === 'card') updateCard(t); if (on) drawScreen(t);
  labelH.visible = false;
  if (t < Hh.cut1) { paintLabel(labelH, 'hook', (g, W2, H2) => { g.fillStyle = AMBER; g.beginPath(); g.roundRect(8, 8, W2 - 16, H2 - 16, 60); g.fill(); g.fillStyle = NAVY; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 116px ${HI}`; g.fillText('YOUR MAP SAYS', W2 / 2, H2 * 0.32); g.fillText('WRONG WAY', W2 / 2, H2 * 0.71); });
    const fwd = V(0, 0, -1).applyQuaternion(cam.quaternion), upv = V(0, 1, 0).applyQuaternion(cam.quaternion); billboard(labelH, cam.position.clone().addScaledVector(fwd, 0.5).addScaledVector(upv, -0.1), 0.26); }
  const lb = labelAt(t);
  if (lb) { const [txt, bgc, fg] = lb; paintLabel(labelL, txt + bgc, (g, W2, H2) => pill(g, W2, H2, txt, bgc, fg)); const fwd = V(0, 0, -1).applyQuaternion(cam.quaternion), upv = V(0, 1, 0).applyQuaternion(cam.quaternion);
    billboard(labelL, cam.position.clone().addScaledVector(fwd, 0.5).addScaledVector(upv, -0.095), 0.24); } else labelL.visible = false;
  const ex = exprAt(t);
  docket.face(ex, { talk: talkAt(t), blink: BLINKS.reduce((a, b) => a + (t >= b && t < b + 0.14 ? Math.sin(((t - b) / 0.14) * Math.PI) : 0), 0), t, look: 0 });
}

// ------------------------------------------------------------------ camera (fov 44, eased keyframes, pilot system; near-duplicate keys = cuts)
const LAB = [[-0.107, 1.13, 1.189], [-0.64, 1.13, -0.32]];
const HOOKCAM = [[0.22, 3.5, 2.7], [0.18, 0.0, -0.45]];
const BCAM = [[0.3, 1.5, 3.6], [0.05, 2.1, -1.6]];
const RAISECAM = [[0.69, 0.9, 2.23], [0.69, 0.875, 0.71]];
const FIXCAM = [[-0.3, 3.5, 1.85], [0.5, -0.3, -0.25]];
const CLOSE = [[0.01, 0.9, 2.3], [0.01, 0.875, 0.78]];
const CAM = [
  [0.0, ...HOOKCAM], [Hh.cut1 - 0.01, [0.22, 3.3, 2.5], [0.18, 0.0, -0.45]],
  [Hh.cut1, ...BCAM], [Hh.car - 0.3, [0.3, 1.55, 3.4], [0.05, 2.0, -1.6]], [Hh.car + 0.3, [0.45, 1.45, 2.3], [0.55, 1.15, -0.1]], [Hh.cut2 - 0.01, [0.45, 1.42, 2.15], [0.55, 1.15, -0.1]],
  [Hh.cut2, ...RAISECAM], [Hh.cut3 - 0.01, [0.69, 0.9, 2.15], [0.69, 0.875, 0.71]],
  [Hh.cut3, ...LAB], [Hh.cut4 - 0.01, [-0.125, 1.13, 1.12], [-0.64, 1.13, -0.32]],
  [Hh.cut4, ...FIXCAM], [Hh.cut5 - 0.01, [-0.26, 3.35, 1.72], [0.5, -0.3, -0.25]],
  [Hh.cut5, ...CLOSE], [Hh.cta - 0.01, [0.01, 0.9, 2.2], [0.01, 0.875, 0.78]],
  [Hh.cta, [0.02, 1.26, 2.6], [-0.02, 1.08, 0.5]], [30.0, [0.02, 1.25, 2.4], [-0.03, 1.09, 0.5]],
];
function cameraAt(t) {
  let i = 1; while (i < CAM.length - 1 && t > CAM[i][0]) i++;
  const [t0, p0, q0] = CAM[i - 1], [t1, p1, q1] = CAM[i], k = E.inOutCubic(inv(t0, t1, t));
  const pos = p0.map((v, j) => lerp(v, p1[j], k)), tgt = q0.map((v, j) => lerp(v, q1[j], k));
  cam.position.set(pos[0] + 0.002 * Math.sin(t * 0.9), pos[1] + 0.002 * Math.sin(t * 1.3), pos[2]);
  cam.lookAt(tgt[0], tgt[1], tgt[2]);
}
// separate vertical thumbnail tied to the hook: the blue dot across the street + "WRONG / WAY?"
window.renderThumb = () => {
  const t = 2.4; cameraAt(t); stageAt(t); labelL.visible = false; labelH.visible = false; renderer.render(scene, cam);
  const c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(glCanvas, 0, 0);
  const gr = c.createLinearGradient(0, 0, 0, 760); gr.addColorStop(0, 'rgba(8,11,22,0.9)'); gr.addColorStop(1, 'rgba(8,11,22,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, 760);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  [['WRONG', '#F4F7FB', 300], ['WAY?', AMBER, 460]].forEach(([w, col, y]) => { let S = 170; c.font = `800 ${S}px ${HI}`; while (c.measureText(w).width > 780) { S -= 4; c.font = `800 ${S}px ${HI}`; } c.lineWidth = 22; c.strokeStyle = '#080B16'; c.strokeText(w, 500, y); c.fillStyle = col; c.fillText(w, 500, y); });
  const v = c.createRadialGradient(W / 2, H * 0.48, H * 0.3, W / 2, H * 0.48, H * 0.78); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.35)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  return true;
};

// ------------------------------------------------------------------ overlay: captions in the upper band (pill y 282–458)
let ICON = null;
const CAP_TOP = 282, CAP_MAXW = 800, CX = 500;   // 2026-11-19 brief: caption band y ≈ 280..460, x 100..900
function overlay(t) {
  const c = octx;
  for (const cap of C.captions) {
    if (t < cap.t0 || t >= cap.t1) continue;
    const kin = E.outCubic(inv(cap.t0, cap.t0 + 0.22, t)), kout = 1 - E.inQuad(inv(cap.t1 - 0.16, cap.t1, t));
    let size = 60; c.save(); c.letterSpacing = '0px'; c.textBaseline = 'middle';
    const ICONW = 58;
    const lineW = (ln) => ln.reduce((a, [s]) => a + (s === '@icon' ? ICONW + 14 : c.measureText(s).width), 0);
    for (;;) { c.font = `700 ${size}px ${HI}`; if (Math.max(...cap.lines.map(lineW)) <= CAP_MAXW - 72 || size <= 44) break; size -= 2; }
    const lh = Math.round(size * 1.14), padY = 20, bh = cap.lines.length * lh + padY * 2;
    const lw = Math.min(CAP_MAXW, Math.max(...cap.lines.map(lineW)) + 72);
    const cy = CAP_TOP + bh / 2;
    c.globalAlpha = kout * kin; c.translate(CX, cy); c.scale(0.94 + 0.06 * kin, 0.94 + 0.06 * kin); c.translate(-CX, -cy);
    c.fillStyle = 'rgba(11,16,32,0.74)'; c.beginPath(); c.roundRect(CX - lw / 2, CAP_TOP, lw, bh, 28); c.fill();
    c.strokeStyle = 'rgba(108,218,126,0.35)'; c.lineWidth = 2; c.stroke();
    cap.lines.forEach((ln, li) => {
      let x = CX - lineW(ln) / 2; const yy = CAP_TOP + padY + lh * li + lh / 2 + 2;
      for (const [s, col] of ln) {
        if (s === '@icon') { if (ICON) { c.save(); c.beginPath(); c.roundRect(x, yy - ICONW / 2, ICONW, ICONW, 14); c.clip(); c.drawImage(ICON, x, yy - ICONW / 2, ICONW, ICONW); c.restore(); } x += ICONW + 14; continue; }
        c.fillStyle = col === 1 ? P.mint : col === 2 ? AMBER : '#F4F7FB'; c.fillText(s, x, yy); x += c.measureText(s).width;
      }
    });
    c.restore();
  }
  // vignette (pilot)
  const v = c.createRadialGradient(W / 2, H * 0.48, H * 0.3, W / 2, H * 0.48, H * 0.78); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.35)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// QA: exact caption geometry for frame t (same layout maths as overlay(); measures only, draws nothing)
window.captionBoxes = (t) => {
  const c = octx, outBoxes = [];
  for (const cap of C.captions) {
    if (t < cap.t0 || t >= cap.t1) continue;
    const kin = E.outCubic(inv(cap.t0, cap.t0 + 0.22, t));
    let size = 60; c.save(); c.letterSpacing = '0px'; c.textBaseline = 'middle';
    const ICONW = 58, lineW = (ln) => ln.reduce((a, [s]) => a + (s === '@icon' ? ICONW + 14 : c.measureText(s).width), 0);
    for (;;) { c.font = `700 ${size}px ${HI}`; if (Math.max(...cap.lines.map(lineW)) <= CAP_MAXW - 72 || size <= 44) break; size -= 2; }
    const lh = Math.round(size * 1.14), padY = 20, bh = cap.lines.length * lh + padY * 2, lw = Math.min(CAP_MAXW, Math.max(...cap.lines.map(lineW)) + 72), cy = CAP_TOP + bh / 2, sc = 0.94 + 0.06 * kin;
    const S = (x, y) => [CX + (x - CX) * sc, cy + (y - cy) * sc];
    let ink = [1e9, 1e9, -1e9, -1e9];
    cap.lines.forEach((ln, li) => {
      let x = CX - lineW(ln) / 2; const yy = CAP_TOP + padY + lh * li + lh / 2 + 2;
      for (const [s2] of ln) {
        let x0 = x, x1, y0, y1;
        if (s2 === '@icon') { x1 = x + ICONW; y0 = yy - ICONW / 2; y1 = yy + ICONW / 2; x += ICONW + 14; }
        else { const m = c.measureText(s2); x0 = x - m.actualBoundingBoxLeft; x1 = x + m.actualBoundingBoxRight; y0 = yy - m.actualBoundingBoxAscent; y1 = yy + m.actualBoundingBoxDescent; x += m.width; if (!s2.trim()) continue; }
        ink = [Math.min(ink[0], x0), Math.min(ink[1], y0), Math.max(ink[2], x1), Math.max(ink[3], y1)];
      }
    });
    c.restore();
    const [ix0, iy0] = S(ink[0], ink[1]), [ix1, iy1] = S(ink[2], ink[3]), [px0, py0] = S(CX - lw / 2, CAP_TOP), [px1, py1] = S(CX + lw / 2, CAP_TOP + bh);
    outBoxes.push({ t0: cap.t0, lines: cap.lines.length, size, ink: [ix0, iy0, ix1, iy1].map((v) => +v.toFixed(1)), pill: [px0, py0, px1, py1].map((v) => +v.toFixed(1)) });
  }
  return outBoxes;
};
window.renderAt = (t) => {
  cameraAt(t); stageAt(t);             // camera first: the "?" label billboards to this frame's camera
  renderer.render(scene, cam);
  octx.setTransform(1, 0, 0, 1, 0, 0); octx.drawImage(glCanvas, 0, 0);
  overlay(t);
  return true;
};
window.renderSheet = () => true;

window.READY = (async () => {
  await Promise.all(['700 40px "Space Grotesk"', '500 40px "Space Grotesk"', '700 20px "JetBrains Mono"'].map((f) => document.fonts.load(f)));
  await Promise.all(['700 40px "Noto Sans Devanagari"', '500 40px "Noto Sans Devanagari"'].map((f) => document.fonts.load(f, 'हिन्दी फ़ोटो')));
  await Promise.all(['800 40px "Space Grotesk"'].map((f) => document.fonts.load(f)));
  const img = new Image(); img.src = '/assets/icon.png'; await img.decode(); ICON = img;
  try { const r = await fetch('/voice.json'); if (r.ok) VOICE = await r.json(); } catch (e) { /* no lip-sync data */ }
  buildStage();
  window.renderAt(0);
  return document.fonts.check('700 40px "Space Grotesk"') && document.fonts.check('700 40px "Noto Sans Devanagari"', 'हिन्दी');
})();
