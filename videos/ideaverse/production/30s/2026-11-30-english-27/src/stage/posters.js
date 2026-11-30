// posters.js — Ideaverse production 30s english-27 #01 (English): why two people see different posters for the same film —
// Netflix picks artwork from viewing habits (comedy fan vs romance fan) and keeps learning from plays; read the description.
// Engine header copied unchanged from english-09 photosearch.js (= accepted feedback-round renderer = education pilot-01 engine);
// overlay tail from english-12. New: two big phones on stands with fan histories, four procedural posters of an invented film, plays + research cards, a generic title page.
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

// ------------------------------------------------------------------ two big phones on stands + four candidate posters (original art; invented film "Harbor Lights")
const CORAL = '#FF7A45', GREY = '#9AA6BF', RED2 = '#FF5A5A', PINK = '#FF7FB0';
function mulberry(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// poster art: 0 = couple under string lights (romance) · 1 = slapstick slip on the pier (comedy) · 2 = harbor at dusk · 3 = the whole cast
function person(g, x, y, s, col, lean = 0) { g.save(); g.translate(x, y); g.rotate(lean); g.fillStyle = col; g.beginPath(); g.arc(0, -s * 1.55, s * 0.32, 0, 7); g.fill(); rr(g, -s * 0.34, -s * 1.2, s * 0.68, s * 1.2, s * 0.25); g.fill(); g.restore(); }
function drawPoster(g, w, h, v) {
  const r = mulberry(11 + v);
  const skies = [['#2B1B4A', '#C04D86'], ['#2FB8C9', '#FFE07A'], ['#1B2A55', '#F2A86B'], ['#22305A', '#6C7FD9']][v];
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, skies[0]); gr.addColorStop(1, skies[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (v === 0) {                                                       // string lights + a couple, close together
    for (let k = 0; k < 2; k++) { g.strokeStyle = 'rgba(255,230,180,0.6)'; g.lineWidth = w * 0.006; g.beginPath(); g.moveTo(0, h * (0.12 + k * 0.1)); g.quadraticCurveTo(w / 2, h * (0.26 + k * 0.1), w, h * (0.12 + k * 0.1)); g.stroke();
      for (let i = 1; i < 9; i++) { const u = i / 9, x = u * w, y = h * (0.12 + k * 0.1) + 4 * u * (1 - u) * h * 0.14; g.save(); g.shadowColor = '#FFE2A0'; g.shadowBlur = w * 0.04; g.fillStyle = '#FFE9B8'; g.beginPath(); g.arc(x, y + w * 0.012, w * 0.016, 0, 7); g.fill(); g.restore(); } }
    person(g, w * 0.42, h * 0.86, w * 0.2, '#2A1838', 0.08); person(g, w * 0.58, h * 0.86, w * 0.19, '#3A1F48', -0.08);
    g.fillStyle = '#FF7FB0'; g.beginPath(); const hx = w * 0.5, hy = h * 0.42, s = w * 0.05; g.moveTo(hx, hy + s); g.bezierCurveTo(hx - s * 2, hy - s * 0.4, hx - s * 0.6, hy - s * 1.6, hx, hy - s * 0.5); g.bezierCurveTo(hx + s * 0.6, hy - s * 1.6, hx + s * 2, hy - s * 0.4, hx, hy + s); g.fill();
  } else if (v === 1) {                                                // a slip on the pier, a flying pie, comic stars
    g.fillStyle = '#8A5A3A'; g.fillRect(0, h * 0.78, w, h * 0.06); g.fillStyle = '#1F7F9A'; g.fillRect(0, h * 0.84, w, h * 0.16);
    person(g, w * 0.48, h * 0.74, w * 0.2, '#1B2333', -0.9);
    g.fillStyle = '#F4F7FB'; g.beginPath(); g.ellipse(w * 0.72, h * 0.36, w * 0.11, w * 0.05, -0.4, 0, 7); g.fill(); g.fillStyle = '#FF7FB0'; g.beginPath(); g.ellipse(w * 0.72, h * 0.34, w * 0.09, w * 0.035, -0.4, 0, 7); g.fill();
    for (const [x, y, s] of [[0.22, 0.3, 0.07], [0.82, 0.62, 0.05], [0.3, 0.55, 0.04]]) { g.save(); g.translate(w * x, h * y); g.fillStyle = '#FFF4B0'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, rr2 = (i % 2 ? 0.45 : 1) * w * s; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } g.closePath(); g.fill(); g.restore(); }
  } else if (v === 2) {                                                // harbor at dusk: lighthouse + boats
    g.fillStyle = '#F4F1E0'; g.beginPath(); g.arc(w * 0.3, h * 0.5, w * 0.08, 0, 7); g.fill();
    g.fillStyle = '#131B36'; g.fillRect(0, h * 0.62, w, h * 0.38); g.fillStyle = '#0B1022'; g.fillRect(w * 0.68, h * 0.3, w * 0.07, h * 0.33); g.fillStyle = '#FFE2A0'; g.fillRect(w * 0.68, h * 0.3, w * 0.07, h * 0.04);
    for (let i = 0; i < 3; i++) { const x = w * (0.15 + i * 0.25); g.fillStyle = '#0B1022'; g.beginPath(); g.moveTo(x - w * 0.07, h * 0.7); g.lineTo(x + w * 0.07, h * 0.7); g.lineTo(x + w * 0.05, h * 0.74); g.lineTo(x - w * 0.05, h * 0.74); g.closePath(); g.fill(); }
  } else {                                                             // the whole cast, small
    for (let i = 0; i < 5; i++) person(g, w * (0.14 + i * 0.18), h * (0.86 - (i % 2) * 0.03), w * 0.11, ['#1B2333', '#3A1F48', '#22405A', '#4A2A2A', '#1B3A2A'][i], (r() - 0.5) * 0.2);
  }
  g.fillStyle = 'rgba(8,11,22,0.55)'; g.fillRect(0, h * 0.02, w, h * 0.13);
  g.fillStyle = '#F4F7FB'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${Math.round(w * 0.12)}px ${HI}`; g.fillText('HARBOR LIGHTS', w / 2, h * 0.09);
}
const ART = [];                                                        // pre-rendered posters (canvas)

// ------------------------------------------------------------------ scene objects
let docket, board, cardCanvas, cardMesh, phone, screenCanvas, screenMesh, labelL, labelH, rig, fans = [], cands = [], links = [];
const BOARD_POS = V(-0.64, 0, -0.32), BOARD_YAW = 0.34;
const PH_W = 0.3, PH_H = 0.56, SC_W = 0.274, SC_H = 0.515, SW = 548, SH = 1030;
const NW = 600, NH = 800, CS = 2;
const FAN = [{ x: -0.175, kind: 'romance', art: 0 }, { x: 0.175, kind: 'comedy', art: 1 }], FAN_Y = 0.62, FAN_Z = 0.3;
function buildFanPhone(f) {
  const g = new THREE.Group(); g.position.set(f.x, FAN_Y, FAN_Z); rig.add(g);
  const body = rbox(PH_W, PH_H, 0.03, 0.04, mats.navy); g.add(body);
  const bez = rbox(PH_W - 0.012, PH_H - 0.012, 0.004, 0.034, M('#070A12', { roughness: 0.3 })); bez.position.z = 0.0145; g.add(bez);
  const c = canvas(SW, SH), m = new THREE.Mesh(new THREE.PlaneGeometry(SC_W, SC_H), new THREE.MeshBasicMaterial({ map: cvTex(c), toneMapped: false })); m.position.z = 0.0172; g.add(m);
  const stand = rbox(0.12, 0.34, 0.08, 0.02, mats.steel); stand.position.set(0, -0.45, -0.03); g.add(stand);
  const foot = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.02, 32), mats.navy)); foot.position.set(0, -FAN_Y + 0.01, -0.03); g.add(foot);
  return { ...f, g, c, m, key: '' };
}
function buildRig() {
  rig = new THREE.Group(); scene.add(rig);
  for (let v = 0; v < 4; v++) { const a = canvas(300, 420); drawPoster(a.getContext('2d'), 300, 420, v); ART[v] = a; }
  fans = FAN.map(buildFanPhone);
  // four candidate posters that fan out above the phones (B)
  for (let v = 0; v < 4; v++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.182), new THREE.MeshBasicMaterial({ map: cvTex(ART[v]), toneMapped: false, transparent: true, opacity: 0 })); scene.add(m); cands.push(m); }
  for (let k = 0; k < 2; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.008), new THREE.MeshBasicMaterial({ color: k ? AMBER : PINK, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); scene.add(l); links.push(l); }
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
  buildRig();
  // easel + card
  board = new THREE.Group(); board.position.copy(BOARD_POS); board.rotation.y = BOARD_YAW; scene.add(board);
  for (const s of [-1, 1]) { const leg = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 1.5, 12), mats.steel)); leg.position.set(0.26 * s, 0.72, -0.06); leg.rotation.z = -0.06 * s; board.add(leg); }
  const back = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 1.4, 12), mats.steel)); back.position.set(0, 0.68, -0.32); back.rotation.x = 0.26; board.add(back);
  const ledge = rbox(0.7, 0.04, 0.1, 0.01, mats.navy); ledge.position.set(0, 0.58, 0.0); board.add(ledge);
  const frame = rbox(0.66, 0.86, 0.04, 0.02, mats.shell); frame.position.set(0, 1.0, -0.025); board.add(frame);
  cardCanvas = canvas(NW * CS, NH * CS);
  cardMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), new THREE.MeshBasicMaterial({ map: cvTex(cardCanvas), toneMapped: false, side: THREE.DoubleSide })); cardMesh.position.set(0, 1.0, 0.004); board.add(cardMesh);
  // DOCKET's phone (generic title page; not Netflix's UI)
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
function heartIcon(g, x, y, s, col) { g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(x, y + s); g.bezierCurveTo(x - s * 2, y - s * 0.4, x - s * 0.6, y - s * 1.6, x, y - s * 0.5); g.bezierCurveTo(x + s * 0.6, y - s * 1.6, x + s * 2, y - s * 0.4, x, y + s); g.fill(); g.restore(); }
function laughIcon(g, x, y, s, col) { g.save(); g.fillStyle = col; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.fillStyle = NAVY; g.beginPath(); g.arc(x, y + s * 0.15, s * 0.55, 0, Math.PI); g.fill(); g.fillRect(x - s * 0.5, y - s * 0.35, s * 0.25, s * 0.12); g.fillRect(x + s * 0.25, y - s * 0.35, s * 0.25, s * 0.12); g.restore(); }

// ---- each fan's phone: "watched" history + the chosen poster for Harbor Lights (generic, EXAMPLE)
function fanState(f, t) {
  // the poster: shown in the hook, blank while picking (B), lands on its word (C), stays after
  let show;
  if (t < Hh.cut1) show = 1; else if (t < Hh.cut2) show = 0; else show = q20(inv(f.kind === 'comedy' ? Hh.funny : Hh.couple, (f.kind === 'comedy' ? Hh.funny : Hh.couple) + 0.3, t));
  const pulse = t < Hh.cut1 ? q20(Math.max(0, 1 - Math.abs(t - (f.kind === 'romance' ? Hh.p1 : Hh.p2)) * 3)) : 0;
  return { s: show, h: t >= Hh.cut1 && t < Hh.cut2 ? q20(inv(Hh.hist, Hh.hist + 0.3, t)) : t >= Hh.cut2 ? 1 : 0.35, p: pulse };
}
function drawFan(f, t) {
  const s = fanState(f, t), key = JSON.stringify(s); if (key === f.key) return; f.key = key;
  const g = f.c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; bg(g, SW, SH, '#0E1424');
  g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = 'rgba(244,247,251,0.8)'; g.font = `800 30px ${HI}`; g.fillText('You watched', 34, 96);
  for (let i = 0; i < 3; i++) { const x = 34 + i * 165; g.save(); g.globalAlpha = 0.35 + 0.65 * s.h; g.fillStyle = '#1C2640'; rr(g, x, 126, 150, 110, 18); g.fill();
    if (f.kind === 'romance') heartIcon(g, x + 75, 180, 22, PINK); else laughIcon(g, x + 75, 180, 30, AMBER); g.restore(); }
  // the poster tile
  const px = 64, py = 290, pw = SW - 128, ph = pw * 1.4;
  g.fillStyle = '#16203A'; rr(g, px, py, pw, ph, 22); g.fill();
  if (s.s > 0) { g.save(); g.globalAlpha = s.s; rr(g, px, py, pw, ph, 22); g.clip(); const k = 1 + 0.06 * s.p; g.translate(px + pw / 2, py + ph / 2); g.scale(k, k); g.drawImage(ART[f.art], -pw / 2, -ph / 2, pw, ph); g.restore(); }
  else { g.fillStyle = 'rgba(244,247,251,0.35)'; g.font = `800 120px ${HI}`; g.textAlign = 'center'; g.fillText('?', SW / 2, py + ph / 2); }
  g.textAlign = 'left'; tag(g, SW - 30, 30, 'EXAMPLE', NAVY, AMBER, 22);
  f.m.material.map.needsUpdate = true;
}
// ---- the cards: D = learning from plays (illustrative bars) · E = Netflix's own research (label lane y 500–600)
let cardKey = '';
function cardState(t) {
  if (t < Hh.cut4) return { m: 'd', b: q20(inv(Hh.bars[0], Hh.bars[1], t)), ok: q20(inv(Hh.best, Hh.best + 0.3, t)) };
  return { m: 'e', a: q20(inv(Hh.art, Hh.art + 0.3, t)), tp: q20(inv(Hh.top, Hh.top + 0.3, t)), n: Math.round(82 * E.outCubic(inv(Hh.pct[0], Hh.pct[1], t))), s: q20(inv(Hh.src, Hh.src + 0.3, t)) };
}
function drawCard(g, s) {
  bg(g, NW, NH, '#0E1424'); g.textBaseline = 'middle';
  if (s.m === 'd') {
    g.fillStyle = 'rgba(244,247,251,0.8)'; g.font = `800 26px ${HI}`; g.textAlign = 'left'; g.fillText('PLAYS FROM EACH PICTURE', 40, 52);
    const vals = [0.35, 0.95, 0.55];
    [2, 0, 3].forEach((v, i) => { const y = 100 + i * 128; g.drawImage(ART[v], 40, y, 74, 104);
      g.fillStyle = '#26304A'; rr(g, 140, y + 36, 400, 34, 12); g.fill();
      g.fillStyle = i === 1 ? P.mint : '#4E7BD8'; rr(g, 140, y + 36, Math.max(16, 400 * vals[i] * s.b), 34, 12); g.fill();
      if (i === 1 && s.ok > 0) { g.save(); g.globalAlpha = s.ok; g.fillStyle = P.mint; g.beginPath(); g.arc(540, y + 22, 24, 0, 7); g.fill(); check(g, 527, y + 10, 26, NAVY, 6); g.restore(); } });
    g.strokeStyle = 'rgba(108,218,126,0.6)'; g.lineWidth = 5; g.beginPath(); g.arc(560, 470, 22, 0.3, 5.6); g.stroke(); g.fillStyle = 'rgba(108,218,126,0.6)'; g.beginPath(); g.moveTo(578, 452); g.lineTo(590, 470); g.lineTo(570, 470); g.fill();
    g.fillStyle = 'rgba(244,247,251,0.55)'; g.font = `700 20px ${HI}`; g.fillText('illustrative', 40, 470);
    return;
  }
  if (s.a > 0) { g.save(); g.globalAlpha = s.a; g.drawImage(ART[0], 40, 60, 160, 224); g.strokeStyle = AMBER; g.lineWidth = 6; rr(g, 40, 60, 160, 224, 12); g.stroke(); g.restore(); }
  if (s.tp > 0) chip(g, 240, 110, '#1 INFLUENCE', s.tp, AMBER, 32);
  if (s.tp > 0) { g.save(); g.globalAlpha = s.tp; g.fillStyle = 'rgba(244,247,251,0.85)'; g.font = `700 24px ${HI}`; g.textAlign = 'left'; g.fillText('on what members', 244, 178); g.fillText('chose to watch', 244, 210); g.restore(); }
  g.fillStyle = s.n > 0 ? P.mint : 'rgba(244,247,251,0.3)'; g.font = `800 120px ${HI}`; g.textAlign = 'left'; g.fillText(s.n > 0 ? `${s.n}%` : '', 40, 370);
  if (s.n > 0) { g.fillStyle = '#F4F7FB'; g.font = `800 28px ${HI}`; g.fillText('of browsing focus', 330, 350); g.fillText('was on the artwork', 330, 386); }
  if (s.s > 0) { g.save(); g.globalAlpha = s.s; g.fillStyle = 'rgba(244,247,251,0.65)'; g.font = `700 20px ${HI}`; g.fillText('Netflix consumer research, 2014 (published 2016)', 40, 470); g.restore(); }
}
function updateCard(t) {
  const s = cardState(t), k = JSON.stringify(s); if (k === cardKey) return; cardKey = k;
  const g = cardCanvas.getContext('2d'); g.setTransform(CS, 0, 0, CS, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px';
  drawCard(g, s); cardMesh.material.map.needsUpdate = true;
}
// ---- DOCKET's phone: the poster is a pitch → tap → the description and genre (generic, EXAMPLE)
let screenKey = '';
function screenState(t) { return { tap: t >= Hh.tap - 0.1 && t < Hh.tap + 0.2 ? 1 : 0, o: q20(inv(Hh.open, Hh.open + 0.3, t)), l: q20(inv(Hh.lines[0], Hh.lines[1], t)) }; }
function drawScreen(t) {
  const s = screenState(t), key = JSON.stringify(s); if (key === screenKey) return; screenKey = key;
  const g = screenCanvas.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; bg(g, SW, SH, '#0E1424');
  const ph = lerp(560, 300, E.inOutCubic(s.o)), pw = ph / 1.4, px = (SW - pw) / 2, py = 70;
  g.save(); rr(g, px, py, pw, ph, 18); g.clip(); g.drawImage(ART[0], px, py, pw, ph); g.restore();
  if (s.tap) { g.fillStyle = 'rgba(244,247,251,0.45)'; g.beginPath(); g.arc(SW / 2, py + ph * 0.6, 40, 0, 7); g.fill(); }
  if (s.o > 0) {
    g.save(); g.globalAlpha = s.o; g.textAlign = 'left'; g.textBaseline = 'middle';
    const y0 = py + ph + 40; g.fillStyle = '#F4F7FB'; g.font = `800 40px ${HI}`; g.fillText('Harbor Lights', 40, y0);
    chip(g, 40, y0 + 62, 'Romantic comedy', 1, PINK, 26);
    const L = ['A ferry captain and a baker', 'swap jobs for one summer —', 'and keep falling in the harbor.'];
    L.forEach((ln, i) => { const a = clamp(s.l * 3 - i); if (!(a > 0)) return; g.globalAlpha = s.o * a; g.fillStyle = 'rgba(244,247,251,0.85)'; g.font = `700 30px ${HI}`; g.fillText(ln, 40, y0 + 140 + i * 46); });
    g.restore();
  }
  g.textAlign = 'left'; tag(g, SW - 30, 30, 'EXAMPLE', NAVY, AMBER, 22);
  screenMesh.material.map.needsUpdate = true;
}

// ------------------------------------------------------------------ choreography
const HOME2 = { x: -0.02, z: 0.42, rotY: 0 };
const HOME = { x: -0.06, z: 0.55, rotY: 6 };
const OFF = { x: 1.8, z: 0.4, rotY: 0 };
const REST_ARMS = { aFwd: 6, aOut: 10, aBend: 12, bFwd: 6, bOut: 10, bBend: 12 };
const DK = poseKeys([
  { t: -1, p: { ...OFF, ...REST_ARMS } },                                                          // off: the two phones fill the hook and build
  { t: Hh.cut5 - 0.01, p: {} },
  { t: Hh.cut5, p: { ...HOME2, headPitch: 14 } },                                                  // (cut) the payoff on DOCKET's phone
  { t: Hh.open - 0.05, p: {} },
  { t: Hh.open + 0.3, e: 'outBack', p: { headPitch: 9, headRoll: 5 } },
  { t: Hh.cta - 0.01, p: {} },
  { t: Hh.cta, p: { ...HOME, ...REST_ARMS, headPitch: -2, headRoll: 0 } },                         // (cut) CTA
  { t: 27.9, e: 'outBack', p: { bFwd: 128, bOut: 16, bBend: 6 } },
  { t: 29.0, p: { bFwd: 120 } },
  { t: 29.6, e: 'inOutCubic', p: { bFwd: 40, bOut: 14, bBend: 40 } },
  { t: 30.5, p: {} },
]);
const phoneOn = (t) => t >= Hh.cut5 && t < Hh.cta;
const EXPR = [[-9, 'skeptic'], [Hh.open, 'focus'], [Hh.lines[1], 'happy'], [Hh.cta, 'happy'], [29.2, 'proud']];
const BLINKS = [22.2, 25.8, 28.3, 29.6];
let VOICE = null;
function docketAt(t) {
  const p = poseAt(DK, t);
  p.lean += 1.2 * Math.sin(t * 2.2);
  p.headRoll += 1.5 * Math.sin(t * 1.3);
  p.antenna = kick(t, Hh.open, 12) + 6 * Math.sin(t * 3.1);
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
  if (t >= Hh.cands[1] && t < Hh.cut2) return ['PICKED FOR YOU', P.mint, NAVY];
  if (t >= Hh.funny && t < Hh.pan[1]) return ['COMEDY FAN', AMBER, NAVY];
  if (t >= Hh.couple && t < Hh.cut3) return ['ROMANCE FAN', PINK, NAVY];
  if (t >= Hh.best && t < Hh.cut4) return ['LEARNS FROM PLAYS', P.mint, NAVY];
  if (t >= Hh.top && t < Hh.cut5) return ['ARTWORK SELLS IT', AMBER, NAVY];
  if (t >= 21.4 && t < Hh.open) return ['THE POSTER IS A PITCH', AMBER, NAVY];
  if (t >= Hh.open && t < Hh.cta) return ['READ THE DESCRIPTION', P.mint, NAVY];
  return null;
}
const shotAt = (t) => (t < Hh.cut3 ? 'rig' : t < Hh.cut5 ? 'card' : t < Hh.cta ? 'phone' : 'cta');
const CAND_X = [-0.25, -0.083, 0.083, 0.25], CAND_Y = 1.03;

function stageAt(t) {
  const p = docketAt(t);
  docket.pose(p);
  scene.updateMatrixWorld(true);
  const on = phoneOn(t); phone.visible = on;
  if (on) { const s = spot(p, V(0.0, 0.88, 0.36), -0.04); phone.position.copy(s.p); phone.quaternion.copy(s.q); scene.updateMatrixWorld(true); }
  solveArm(0, p, on ? onPhone(-0.19, -0.06, 0) : null, on ? 1 : 0); solveArm(1, p, on ? onPhone(0.19, -0.06, 0) : null, on ? 1 : 0);
  scene.updateMatrixWorld(true);
  const shot = shotAt(t);
  rig.visible = shot === 'rig'; board.visible = shot === 'card' || shot === 'cta';
  if (rig.visible) fans.forEach((f) => drawFan(f, t));
  // B: four candidates fan out above the phones; the history picks one for each phone (links)
  const cOn = t >= Hh.cut1 && t < Hh.cut2;
  cands.forEach((m, v) => { const k = cOn ? E.outBack(clamp(inv(Hh.cands[0] + v * 0.15, Hh.cands[0] + v * 0.15 + 0.4, t))) : 0; m.visible = k > 0.01; m.material.opacity = Math.min(1, k);
    m.position.set(lerp(0, CAND_X[v], k), lerp(0.8, CAND_Y, k), FAN_Z + 0.05); m.scale.setScalar(Math.max(0.01, k)); const picked = (v === 0 || v === 1) && t >= Hh.hist; m.scale.multiplyScalar(picked ? 1.12 : (t >= Hh.hist ? 0.85 : 1)); m.material.opacity *= t >= Hh.hist && !picked ? 0.45 : 1; });
  links.forEach((l, k) => { const a = cOn ? q20(inv(Hh.hist, Hh.hist + 0.4, t)) : 0; l.visible = a > 0; if (!l.visible) return; const from = V(CAND_X[k], CAND_Y - 0.1, FAN_Z + 0.05), to = V(FAN[k].x, FAN_Y + 0.2, FAN_Z + 0.03), d = to.clone().sub(from);
    l.position.copy(from.clone().addScaledVector(d, 0.5 * a)); l.scale.set(d.length() * a, 1, 1); l.rotation.set(0, 0, Math.atan2(d.y, d.x)); l.material.opacity = 0.9; });
  if (shot === 'card') updateCard(t); if (on) drawScreen(t);
  labelH.visible = false;
  if (t < Hh.cut1) { paintLabel(labelH, 'hook', (g, W2, H2) => { g.fillStyle = AMBER; g.beginPath(); g.roundRect(8, 8, W2 - 16, H2 - 16, 60); g.fill(); g.fillStyle = NAVY; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 116px ${HI}`; g.fillText('SAME FILM,', W2 / 2, H2 * 0.32); g.fillText('TWO POSTERS?', W2 / 2, H2 * 0.71); });
    const fwd = V(0, 0, -1).applyQuaternion(cam.quaternion), upv = V(0, 1, 0).applyQuaternion(cam.quaternion); billboard(labelH, cam.position.clone().addScaledVector(fwd, 0.5).addScaledVector(upv, -0.1), 0.26); }
  const lb = labelAt(t);
  if (lb) { const [txt, bgc, fg] = lb; paintLabel(labelL, txt + bgc, (g, W2, H2) => pill(g, W2, H2, txt, bgc, fg)); const fwd = V(0, 0, -1).applyQuaternion(cam.quaternion), upv = V(0, 1, 0).applyQuaternion(cam.quaternion);
    billboard(labelL, cam.position.clone().addScaledVector(fwd, 0.5).addScaledVector(upv, -0.095), 0.24); } else labelL.visible = false;
  const ex = exprAt(t);
  docket.face(ex, { talk: talkAt(t), blink: BLINKS.reduce((a, b) => a + (t >= b && t < b + 0.14 ? Math.sin(((t - b) / 0.14) * Math.PI) : 0), 0), t, look: 0 });
}

// ------------------------------------------------------------------ camera (fov 44, eased keyframes, pilot system; near-duplicate keys = cuts)
const LAB = [[-0.107, 1.13, 1.189], [-0.64, 1.13, -0.32]];
const HOOKCAM = [[0.0, 0.66, 1.78], [0.0, 0.58, 0.3]];
const BCAM = [[0.0, 0.88, 2.15], [0.0, 0.8, 0.3]];
const RIGHTC = [[0.2, 0.66, 1.85], [0.175, 0.64, 0.3]], LEFTC = [[-0.2, 0.66, 1.85], [-0.175, 0.64, 0.3]];
const CLOSE = [[0.01, 0.9, 2.3], [0.01, 0.875, 0.78]];
const CAM = [
  [0.0, ...HOOKCAM], [Hh.cut1 - 0.01, [0.0, 0.66, 1.68], [0.0, 0.58, 0.3]],
  [Hh.cut1, ...BCAM], [Hh.cut2 - 0.01, [0.0, 0.87, 2.02], [0.0, 0.8, 0.3]],
  [Hh.cut2, ...RIGHTC], [Hh.pan[0], [0.19, 0.66, 1.76], [0.175, 0.64, 0.3]], [Hh.pan[1], ...LEFTC], [Hh.cut3 - 0.01, [-0.19, 0.66, 1.72], [-0.175, 0.64, 0.3]],
  [Hh.cut3, ...LAB], [Hh.cut4 - 0.01, [-0.125, 1.13, 1.12], [-0.64, 1.13, -0.32]],
  [Hh.cut4, [-0.085, 1.13, 1.27], [-0.64, 1.13, -0.32]], [Hh.cut5 - 0.01, [-0.11, 1.13, 1.16], [-0.64, 1.13, -0.32]],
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
// separate vertical thumbnail tied to the hook: the two posters + "WHY THIS / POSTER?"
window.renderThumb = () => {
  const t = 0.0; cameraAt(t); stageAt(t); labelL.visible = false; labelH.visible = false; renderer.render(scene, cam);
  const c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(glCanvas, 0, 0);
  const gr = c.createLinearGradient(0, 0, 0, 760); gr.addColorStop(0, 'rgba(8,11,22,0.9)'); gr.addColorStop(1, 'rgba(8,11,22,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, 760);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  [['WHY THIS', '#F4F7FB', 300], ['POSTER?', AMBER, 460]].forEach(([w, col, y]) => { let S = 170; c.font = `800 ${S}px ${HI}`; while (c.measureText(w).width > 780) { S -= 4; c.font = `800 ${S}px ${HI}`; } c.lineWidth = 22; c.strokeStyle = '#080B16'; c.strokeText(w, 500, y); c.fillStyle = col; c.fillText(w, 500, y); });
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
