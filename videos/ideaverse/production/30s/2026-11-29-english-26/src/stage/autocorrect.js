// autocorrect.js — Ideaverse production 30s english-26 #01 (English): why autocorrect changes a word you typed right — a touch
// (spatial) model weighs the keys around a fuzzy tap, a language model asks which word is likely; a name outside the dictionary loses.
// Engine header copied unchanged from english-09 photosearch.js (= accepted feedback-round renderer = education pilot-01 engine);
// overlay tail from english-12. New: a giant 3D keyboard with a fingertip, touch cloud and probability columns, a text field, a language-model card, a generic message screen.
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

// ------------------------------------------------------------------ the giant keyboard (original set: a QWERTY slab on the newsroom floor, a text field, a fingertip)
const CORAL = '#FF7A45', GREY = '#9AA6BF', RED2 = '#FF5A5A';
const KP = 0.066, KW = 0.058, KD = 0.062, KH = 0.022, KTOP = 0.042;            // key pitch / width / depth / height / top
const ROWS = [['qwertyuiop', -0.13, 0], ['asdfghjkl', -0.055, 0.5], ['zxcvbnm', 0.02, 1.5]];
const keyPos = (ch) => { for (const [s, z, off] of ROWS) { const i = s.indexOf(ch); if (i >= 0) return V(-0.297 + (i + off) * KP, KTOP, z); } return V(0, KTOP, 0.095); };
const TAPX = (keyPos('o').x + keyPos('p').x) / 2, TAPZ = keyPos('o').z;          // the fuzzy tap: between O and P
const PANEL = { c: V(0, 0.27, -0.3), w: 0.62, h: 0.3 }, PW = 1240, PH2 = 600;

// ------------------------------------------------------------------ scene objects
let docket, board, cardCanvas, cardMesh, phone, screenCanvas, screenMesh, labelL, labelH, kb, keys = {}, finger, cloud, cols = {}, colTags = {}, panelCanvas, panelMesh;
const BOARD_POS = V(-0.64, 0, -0.32), BOARD_YAW = 0.34;
const PH_W = 0.3, PH_H = 0.56, SC_W = 0.274, SC_H = 0.515, SW = 548, SH = 1030;
const NW = 600, NH = 800, CS = 2;
function keyTop(ch) { const c = canvas(128, 128), g = c.getContext('2d'); g.fillStyle = '#F4F7FB'; g.fillRect(0, 0, 128, 128); g.fillStyle = NAVY; g.font = `800 ${ch === ' ' ? 0 : 76}px ${HI}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch.toUpperCase(), 64, 70); return cvTex(c); }
function buildKeyboard() {
  kb = new THREE.Group(); scene.add(kb);
  const slab = rbox(0.72, 0.02, 0.34, 0.012, mats.navy); slab.position.set(0, 0.01, -0.02); kb.add(slab);
  const all = [...ROWS.flatMap(([s]) => s.split('')), ' '];
  for (const ch of all) {
    const p = keyPos(ch), w = ch === ' ' ? 0.32 : KW;
    const g = new THREE.Group(); g.position.set(p.x, 0.02, p.z); kb.add(g);
    const body = rbox(w, KH, KD, 0.008, M('#E9EFF2', { roughness: 0.45 })); body.position.y = KH / 2; g.add(body);
    if (ch !== ' ') { const top = new THREE.Mesh(new THREE.PlaneGeometry(KW * 0.84, KD * 0.84), new THREE.MeshStandardMaterial({ map: keyTop(ch), roughness: 0.5 })); top.rotation.x = -Math.PI / 2; top.position.y = KH + 0.0006; g.add(top); }
    keys[ch] = g;
  }
  // the fingertip (DOCKET-white, mint cuff)
  finger = new THREE.Group(); scene.add(finger);
  const tip = sh(new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.12, 8, 20), M('#F4F7FB', { roughness: 0.4 }))); tip.position.y = 0.086; finger.add(tip);
  const cuff = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.03, 24), mats.mint)); cuff.position.y = 0.17; finger.add(cuff);
  // the fuzzy touch cloud (where the fingertip may have meant)
  const cc = canvas(256, 256), cg = cc.getContext('2d'), gr = cg.createRadialGradient(128, 128, 6, 128, 128, 128); gr.addColorStop(0, 'rgba(255,194,75,0.95)'); gr.addColorStop(0.5, 'rgba(255,194,75,0.45)'); gr.addColorStop(1, 'rgba(255,194,75,0)'); cg.fillStyle = gr; cg.fillRect(0, 0, 256, 256);
  cloud = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({ map: cvTex(cc), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })); cloud.rotation.x = -Math.PI / 2; cloud.position.set(TAPX, KTOP + 0.002, TAPZ + 0.01); scene.add(cloud);
  // touch-model columns on the keys around the tap (illustrative heights)
  for (const [ch, h, col] of [['o', 0.17, P.mint], ['p', 0.14, P.mint], ['l', 0.07, '#4E7BD8'], ['i', 0.035, '#4E7BD8'], ['k', 0.03, '#4E7BD8']]) {
    const m = new THREE.Mesh(new RoundedBoxGeometry(0.04, 1, 0.04, 2, 0.008), new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.35, roughness: 0.4, transparent: true, opacity: 0.92 }));
    const p = keyPos(ch); m.position.set(p.x, KTOP, p.z); m.userData.h = h; m.visible = false; scene.add(m); cols[ch] = m;
    if (ch === 'o' || ch === 'p') { const t = makeLabel(0.06, 0.06, 256); colTags[ch] = t; }
  }
  // the text field above the keyboard
  const fr = rbox(PANEL.w + 0.03, PANEL.h + 0.03, 0.02, 0.012, mats.shell); fr.position.copy(PANEL.c).add(V(0, 0, -0.012)); kb.add(fr);
  panelCanvas = canvas(PW, PH2);
  panelMesh = new THREE.Mesh(new THREE.PlaneGeometry(PANEL.w, PANEL.h), new THREE.MeshBasicMaterial({ map: cvTex(panelCanvas), toneMapped: false })); panelMesh.position.copy(PANEL.c); kb.add(panelMesh);
  const stand = rbox(0.03, PANEL.c.y - PANEL.h / 2, 0.03, 0.008, mats.steel); stand.position.set(0, (PANEL.c.y - PANEL.h / 2) / 2, PANEL.c.z - 0.02); kb.add(stand);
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
  buildKeyboard();
  // easel + card
  board = new THREE.Group(); board.position.copy(BOARD_POS); board.rotation.y = BOARD_YAW; scene.add(board);
  for (const s of [-1, 1]) { const leg = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 1.5, 12), mats.steel)); leg.position.set(0.26 * s, 0.72, -0.06); leg.rotation.z = -0.06 * s; board.add(leg); }
  const back = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 1.4, 12), mats.steel)); back.position.set(0, 0.68, -0.32); back.rotation.x = 0.26; board.add(back);
  const ledge = rbox(0.7, 0.04, 0.1, 0.01, mats.navy); ledge.position.set(0, 0.58, 0.0); board.add(ledge);
  const frame = rbox(0.66, 0.86, 0.04, 0.02, mats.shell); frame.position.set(0, 1.0, -0.025); board.add(frame);
  cardCanvas = canvas(NW * CS, NH * CS);
  cardMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), new THREE.MeshBasicMaterial({ map: cvTex(cardCanvas), toneMapped: false, side: THREE.DoubleSide })); cardMesh.position.set(0, 1.0, 0.004); board.add(cardMesh);
  // DOCKET's phone (generic messaging + keyboard screen; not any real app's UI)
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
function squiggle(g, x0, x1, y, col, lw) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (let x = x0; x <= x1; x += 4) { const yy = y + 5 * Math.sin((x - x0) / 7); x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } g.stroke(); g.restore(); }

// ---- the text field: hook (Lumo → Lump) · replay (Lum|) · E (candidates; Lump wins; a reply) — illustrative café name "Lumo"
let panelKey = '';
function panelState(t) {
  if (t < Hh.cut1) return { m: 'hook', sw: q20(inv(Hh.swap, Hh.swap + 0.2, t)), cur: Math.floor(t * 2.5) % 2 };
  if (t < Hh.cut4) return { m: 'replay', cur: Math.floor(t * 2.5) % 2, o: t >= Hh.tap + 0.05 ? 1 : 0 };
  return { m: 'pick', nd: q20(inv(Hh.notDict, Hh.notDict + 0.3, t)), cm: q20(inv(Hh.common, Hh.common + 0.3, t)), w: q20(E.inOutCubic(inv(Hh.wins, Hh.wins + 0.45, t))), rp: q20(inv(Hh.reply, Hh.reply + 0.3, t)) };
}
function drawPanel(t) {
  const s = panelState(t), k = JSON.stringify(s); if (k === panelKey) return; panelKey = k;
  const g = panelCanvas.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; bg(g, PW, PH2, '#16203A');
  g.textBaseline = 'middle'; g.textAlign = 'left';
  const F = `800 112px ${HI}`, base = 'Coffee at ', Y = s.m === 'pick' ? 150 : 300;
  g.font = F; const bw = g.measureText(base).width, X0 = (PW - (bw + (s.m === 'pick' ? 300 : g.measureText('Lump').width))) / 2;
  g.fillStyle = '#F4F7FB'; g.fillText(base, X0, Y);
  if (s.m === 'hook') {
    if (s.sw < 1) { g.save(); g.globalAlpha = 1 - s.sw; g.fillStyle = '#F4F7FB'; g.fillText('Lumo', X0 + bw, Y); g.restore(); }
    if (s.sw > 0) { g.save(); g.globalAlpha = s.sw; g.fillStyle = AMBER; g.fillText('Lump', X0 + bw, Y); const w = g.measureText('Lump').width; g.fillStyle = '#4E7BD8'; g.fillRect(X0 + bw, Y + 66, w, 10); g.restore();
      g.save(); g.globalAlpha = s.sw * 0.85; g.font = `700 56px ${HI}`; g.fillStyle = GREY; g.fillText('Lumo', X0 + bw + 6, Y - 120); const lw = g.measureText('Lumo').width; g.fillRect(X0 + bw, Y - 122, lw + 12, 6); g.restore(); }
  } else if (s.m === 'replay') {
    g.fillText(s.o ? 'Lum?' : 'Lum', X0 + bw, Y);
    if (s.cur) { g.font = F; const w = g.measureText(s.o ? 'Lum?' : 'Lum').width; g.fillStyle = P.mint; g.fillRect(X0 + bw + w + 8, Y - 60, 8, 120); }
  } else {
    // the slot, then the two candidates; Lump flies up into the slot on "wins"
    const sx = X0 + bw, w = 300;
    g.strokeStyle = 'rgba(244,247,251,0.35)'; g.lineWidth = 6; g.setLineDash([18, 12]); g.strokeRect(sx, Y - 70, w, 140); g.setLineDash([]);
    const cand = (txt, x, y, ok, a, lift) => { g.save(); g.globalAlpha = 1; g.font = `800 92px ${HI}`; g.fillStyle = ok === null ? '#F4F7FB' : ok ? P.mint : GREY; g.fillText(txt, x, y - lift);
      if (ok === false) { const tw = g.measureText(txt).width; g.fillStyle = RED2; g.fillRect(x - 6, y - lift - 4, tw * a + 12, 8); }
      g.restore(); };
    const lumpY = lerp(420, Y, s.w), lumpX = lerp(740, sx + 10, s.w);
    cand('Lumo', 250, 420, s.nd > 0 ? false : null, s.nd, 0);
    if (s.nd > 0) chip(g, 200, 520, 'NOT IN DICTIONARY', s.nd * (1 - s.w), RED2, 30, '#FFFFFF');
    cand('Lump', lumpX, lumpY, s.cm > 0 ? true : null, s.cm, 0);
    if (s.cm > 0 && s.w < 1) chip(g, 700, 520, 'COMMON WORD', s.cm * (1 - s.w), P.mint, 30);
    if (s.rp > 0) { g.save(); g.globalAlpha = s.rp; g.fillStyle = '#2A3A60'; rr(g, 640, 450, 330, 110, 44); g.fill(); g.fillStyle = '#F4F7FB'; g.font = `800 60px ${HI}`; g.fillText('Lump??', 690, 507); g.restore(); }
  }
  panelMesh.material.map.needsUpdate = true;
}
// ---- the card: the language model scores the two readings (illustrative bars; label lane y 500–600)
let cardKey = '';
function cardState(t) { return { lm: q20(inv(Hh.lm, Hh.lm + 0.3, t)), r: q20(inv(Hh.rows, Hh.rows + 0.4, t)), k: q20(E.outCubic(inv(Hh.likely[0], Hh.likely[1], t))) }; }
function drawCard(g, s) {
  bg(g, NW, NH, '#0E1424'); g.textBaseline = 'middle';
  chip(g, 40, 56, 'LANGUAGE MODEL', Math.max(0.0, s.lm), P.mint, 26);
  g.fillStyle = 'rgba(244,247,251,0.8)'; g.font = `700 26px ${HI}`; g.textAlign = 'left'; g.fillText('Which word is likely after “Coffee at …”?', 40, 116);
  [['Lumo', 0.06, 0], ['Lump', 0.8, 1]].forEach(([w, v, i]) => {
    const y = 200 + i * 150, a = clamp(s.r * 1.4 - i * 0.4); if (!(a > 0)) return;
    g.save(); g.globalAlpha = a; g.fillStyle = '#16203A'; rr(g, 40, y - 50, 520, 120, 18); g.fill();
    g.fillStyle = '#F4F7FB'; g.font = `800 52px ${HI}`; g.fillText(w, 70, y + 4);
    g.fillStyle = '#26304A'; rr(g, 260, y - 14, 270, 32, 12); g.fill();
    g.fillStyle = i ? P.mint : GREY; rr(g, 260, y - 14, Math.max(14, 270 * v * s.k), 32, 12); g.fill();
    g.fillStyle = 'rgba(244,247,251,0.65)'; g.font = `700 20px ${HI}`; g.fillText(i ? 'in the dictionary' : 'not in the dictionary', 260, y + 40);
    g.restore();
  });
  if (s.k >= 1) { g.save(); g.fillStyle = P.mint; g.beginPath(); g.arc(520, 350, 30, 0, 7); g.fill(); check(g, 503, 334, 34, NAVY, 7); g.restore(); }
}
function updateCard(t) {
  const s = cardState(t), k = JSON.stringify(s); if (k === cardKey) return; cardKey = k;
  const g = cardCanvas.getContext('2d'); g.setTransform(CS, 0, 0, CS, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px';
  drawCard(g, s); cardMesh.material.map.needsUpdate = true;
}
// ---- DOCKET's phone: "Coffee at Lump" → backspace → "Lumo" (red underline) → Add to dictionary → Added (generic, EXAMPLE)
let screenKey = '';
function screenState(t) { return { bs: t >= Hh.bsTap - 0.1 && t < Hh.bsTap + 0.2 ? 1 : 0, rv: t >= Hh.revert ? 1 : 0, mn: q20(inv(Hh.menu, Hh.menu + 0.25, t)), at: t >= Hh.addTap && t < Hh.addTap + 0.2 ? 1 : 0, ad: t >= Hh.added ? 1 : 0 }; }
function drawScreen(t) {
  const s = screenState(t), key = JSON.stringify(s); if (key === screenKey) return; screenKey = key;
  const g = screenCanvas.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.letterSpacing = '0px'; bg(g, SW, SH, '#0E1424');
  g.textBaseline = 'middle'; g.textAlign = 'left';
  // the message field
  g.fillStyle = '#1C2640'; rr(g, 24, 330, SW - 48, 120, 30); g.fill();
  g.font = `800 60px ${HI}`; g.fillStyle = '#F4F7FB'; const base = 'Coffee at '; g.fillText(base, 48, 392); const bw = g.measureText(base).width;
  const word = s.rv ? 'Lumo' : 'Lump'; g.fillStyle = s.rv ? '#F4F7FB' : AMBER; g.fillText(word, 48 + bw, 392); const ww = g.measureText(word).width;
  if (!s.rv) { g.fillStyle = '#4E7BD8'; g.fillRect(48 + bw, 428, ww, 7); } else if (!s.ad) squiggle(g, 48 + bw, 48 + bw + ww, 432, RED2, 5);
  // the add-to-dictionary menu
  if (s.mn > 0 && !s.ad) { g.save(); g.globalAlpha = s.mn; g.fillStyle = '#F4F7FB'; rr(g, 120, 210, 330, 90, 22); g.fill(); g.fillStyle = NAVY; g.font = `800 32px ${HI}`; g.textAlign = 'center'; g.fillText('Add to dictionary', 285, 256); g.restore(); if (s.at) { g.fillStyle = 'rgba(14,20,36,0.35)'; g.beginPath(); g.arc(285, 256, 34, 0, 7); g.fill(); } }
  if (s.ad) centreChip(g, SW / 2, 256, '✓ ADDED', 1, P.mint, 34);
  // a simple keyboard with a backspace key
  g.textAlign = 'center'; g.fillStyle = '#16203A'; g.fillRect(0, 560, SW, SH - 560);
  const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
  rows.forEach((r, j) => { const kw = 46, gap = 6, x0 = (SW - (r.length * (kw + gap) - gap)) / 2 - (j === 2 ? 30 : 0);
    r.split('').forEach((ch, i) => { g.fillStyle = '#2A3550'; rr(g, x0 + i * (kw + gap), 590 + j * 86, kw, 72, 10); g.fill(); g.fillStyle = '#F4F7FB'; g.font = `700 28px ${HI}`; g.fillText(ch, x0 + i * (kw + gap) + kw / 2, 628 + j * 86); }); });
  const bx = SW - 112, by = 762; g.fillStyle = s.bs ? P.mint : '#3A4560'; rr(g, bx, by, 92, 72, 12); g.fill(); g.fillStyle = s.bs ? NAVY : '#F4F7FB'; g.font = `800 40px ${HI}`; g.fillText('⌫', bx + 46, by + 38);
  if (s.bs) { g.fillStyle = 'rgba(244,247,251,0.45)'; g.beginPath(); g.arc(bx + 46, by + 36, 44, 0, 7); g.fill(); }
  g.fillStyle = '#2A3550'; rr(g, 120, 868, 300, 70, 12); g.fill();
  g.textAlign = 'left'; tag(g, SW - 30, 30, 'EXAMPLE', NAVY, AMBER, 22);
  screenMesh.material.map.needsUpdate = true;
}

// ------------------------------------------------------------------ choreography
const HOME2 = { x: -0.02, z: 0.42, rotY: 0 };
const HOME = { x: -0.06, z: 0.55, rotY: 6 };
const OFF = { x: 1.8, z: 0.4, rotY: 0 };
const REST_ARMS = { aFwd: 6, aOut: 10, aBend: 12, bFwd: 6, bOut: 10, bBend: 12 };
const DK = poseKeys([
  { t: -1, p: { ...OFF, ...REST_ARMS } },                                                          // off: the keyboard fills the hook and the build
  { t: Hh.cut5 - 0.01, p: {} },
  { t: Hh.cut5, p: { ...HOME2, headPitch: 14 } },                                                  // (cut) the fix on DOCKET's phone
  { t: Hh.added - 0.05, p: {} },
  { t: Hh.added + 0.3, e: 'outBack', p: { headPitch: 9, headRoll: 5 } },
  { t: Hh.cta - 0.01, p: {} },
  { t: Hh.cta, p: { ...HOME, ...REST_ARMS, headPitch: -2, headRoll: 0 } },                         // (cut) CTA
  { t: 27.9, e: 'outBack', p: { bFwd: 128, bOut: 16, bBend: 6 } },
  { t: 29.0, p: { bFwd: 120 } },
  { t: 29.6, e: 'inOutCubic', p: { bFwd: 40, bOut: 14, bBend: 40 } },
  { t: 30.5, p: {} },
]);
const phoneOn = (t) => t >= Hh.cut5 && t < Hh.cta;
const EXPR = [[-9, 'focus'], [Hh.revert, 'determined'], [Hh.added, 'happy'], [Hh.cta, 'happy'], [29.2, 'proud']];
const BLINKS = [22.2, 25.8, 28.3, 29.6];
let VOICE = null;
function docketAt(t) {
  const p = poseAt(DK, t);
  p.lean += 1.2 * Math.sin(t * 2.2);
  p.headRoll += 1.5 * Math.sin(t * 1.3);
  p.antenna = kick(t, Hh.added, 12) + 6 * Math.sin(t * 3.1);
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
// the fingertip: hook = presses space (frame 0) then lifts away; build = lands between O and P and hovers
function fingerAt(t) {
  if (t < Hh.cut1) { const sp = keyPos(' ').clone().add(V(0.06, 0, 0)), press = t < Hh.space + 0.12 ? E.inOutSine(inv(-0.05, Hh.space, t)) : 1 - E.inOutCubic(inv(Hh.space + 0.12, Hh.space + 0.6, t));
    const out = E.inOutCubic(inv(0.55, 1.5, t)); return { p: sp.add(V(0.42 * out, lerp(0.09, -0.004, press) + 0.04 * out, 0.06 * out)), /* exits right, clear of the text */ press: t < Hh.space + 0.3 && press > 0.6 ? ' ' : null }; }
  if (t < Hh.cut3) { const k = E.inOutSine(inv(Hh.tap - 0.6, Hh.tap, t)), up = E.inOutCubic(inv(Hh.tap + 0.35, Hh.tap + 0.9, t)), away = E.inOutCubic(inv(6.6, 7.4, t));
    const y = lerp(0.14, -0.004, k) + 0.11 * up + 0.5 * away; return { p: V(TAPX + 0.004 * Math.sin(t * 2) - 0.25 * away, y + KTOP, TAPZ + 0.006 + 0.06 * up), press: k > 0.95 && up < 0.2 ? 'op' : null }; }
  return null;
}
function labelAt(t) {
  if (t >= Hh.cloud[0] + 0.2 && t < 6.9) return ['FUZZY TAP', AMBER, NAVY];
  if (t >= Hh.cols[0] && t < Hh.cut3) return ['TOUCH MODEL', P.mint, NAVY];
  if (t >= Hh.likely[1] && t < Hh.cut4) return ['MOST LIKELY WORD', P.mint, NAVY];
  if (t >= Hh.wins && t < Hh.cut5) return ['COMMON WORD WINS', AMBER, NAVY];
  if (t >= 21.4 && t < 23.65) return ['BACKSPACE = UNDO', P.mint, NAVY];
  if (t >= 23.65 && t < Hh.cta) return ['ADD IT TO YOUR DICTIONARY', P.mint, NAVY];
  return null;
}
const shotAt = (t) => (t < Hh.cut1 ? 'hook' : t < Hh.cut3 ? 'keys' : t < Hh.cut4 ? 'card' : t < Hh.cut5 ? 'field' : t < Hh.cta ? 'phone' : 'cta');

function stageAt(t) {
  const p = docketAt(t);
  docket.pose(p);
  scene.updateMatrixWorld(true);
  const on = phoneOn(t); phone.visible = on;
  if (on) { const s = spot(p, V(0.0, 0.88, 0.36), -0.04); phone.position.copy(s.p); phone.quaternion.copy(s.q); scene.updateMatrixWorld(true); }
  solveArm(0, p, on ? onPhone(-0.19, -0.06, 0) : null, on ? 1 : 0); solveArm(1, p, on ? onPhone(0.19, -0.06, 0) : null, on ? 1 : 0);
  scene.updateMatrixWorld(true);
  const shot = shotAt(t), kbShot = shot === 'hook' || shot === 'keys' || shot === 'field';
  kb.visible = kbShot; board.visible = shot === 'card' || shot === 'cta';
  // keys: the pressed key(s) dip
  const f = kbShot ? fingerAt(t) : null;
  for (const ch in keys) keys[ch].position.y = 0.02 - ((f && f.press === ' ' && ch === ' ') || (f && f.press === 'op' && (ch === 'o' || ch === 'p')) ? 0.01 : 0);
  finger.visible = !!f; if (f) finger.position.copy(f.p);
  cloud.visible = shot === 'keys'; if (cloud.visible) { const k = E.outCubic(inv(Hh.cloud[0], Hh.cloud[1], t)) * (t > Hh.tap ? 1 : 0), pulse = 1 + 0.06 * Math.sin(t * 5); cloud.material.opacity = 0.9 * k; cloud.scale.setScalar(Math.max(0.01, (0.55 + 0.6 * k) * pulse)); }
  for (const ch in cols) { const m = cols[ch], near = ch === 'o' || ch === 'p' ? inv(Hh.cols[0], Hh.cols[1], t) : inv(Hh.near[0], Hh.near[1], t), h = m.userData.h * E.outBack(near); m.visible = shot === 'keys' && h > 0.002; if (m.visible) { m.scale.set(1, h, 1); m.position.y = KTOP + h / 2; } }
  for (const ch in colTags) { const tg = colTags[ch], m = cols[ch]; if (m.visible) { paintLabel(tg, 'tag' + ch, (g, W2, H2) => { g.fillStyle = '#F4F7FB'; g.beginPath(); g.arc(W2 / 2, H2 / 2, W2 * 0.46, 0, 7); g.fill(); g.fillStyle = NAVY; g.font = `800 ${Math.round(W2 * 0.55)}px ${HI}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch.toUpperCase(), W2 / 2, H2 * 0.54); }); billboard(tg, V(m.position.x, KTOP + m.scale.y + 0.035, m.position.z), 1); } else tg.visible = false; }
  if (kbShot) drawPanel(t);
  if (shot === 'card') updateCard(t); if (on) drawScreen(t);
  labelH.visible = false;
  if (shot === 'hook') { paintLabel(labelH, 'hook', (g, W2, H2) => { g.fillStyle = AMBER; g.beginPath(); g.roundRect(8, 8, W2 - 16, H2 - 16, 60); g.fill(); g.fillStyle = NAVY; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 112px ${HI}`; g.fillText('SPELLED RIGHT,', W2 / 2, H2 * 0.32); g.fillText('STILL CHANGED?', W2 / 2, H2 * 0.71); });
    const fwd = V(0, 0, -1).applyQuaternion(cam.quaternion), upv = V(0, 1, 0).applyQuaternion(cam.quaternion); billboard(labelH, cam.position.clone().addScaledVector(fwd, 0.5).addScaledVector(upv, -0.1), 0.26); }
  const lb = labelAt(t);
  if (lb) { const [txt, bgc, fg] = lb; paintLabel(labelL, txt + bgc, (g, W2, H2) => pill(g, W2, H2, txt, bgc, fg)); const fwd = V(0, 0, -1).applyQuaternion(cam.quaternion), upv = V(0, 1, 0).applyQuaternion(cam.quaternion);
    billboard(labelL, cam.position.clone().addScaledVector(fwd, 0.5).addScaledVector(upv, -0.095), 0.24); } else labelL.visible = false;
  const ex = exprAt(t);
  docket.face(ex, { talk: talkAt(t), blink: BLINKS.reduce((a, b) => a + (t >= b && t < b + 0.14 ? Math.sin(((t - b) / 0.14) * Math.PI) : 0), 0), t, look: 0 });
}

// ------------------------------------------------------------------ camera (fov 44, eased keyframes, pilot system; near-duplicate keys = cuts)
const LAB = [[-0.107, 1.13, 1.189], [-0.64, 1.13, -0.32]];
const HOOKCAM = [[0.0, 0.72, 0.95], [0.0, 0.17, -0.12]];
const KEYSCAM = [[0.36, 0.3, 0.32], [0.26, 0.06, -0.11]];
const COLSCAM = [[0.2, 0.44, 0.62], [0.25, 0.17, -0.12]];
const FIELDCAM = [[0.0, 0.34, 1.2], [0.0, 0.24, -0.3]];
const CLOSE = [[0.01, 0.9, 2.3], [0.01, 0.875, 0.78]];
const CAM = [
  [0.0, ...HOOKCAM], [Hh.cut1 - 0.01, [0.0, 0.68, 0.86], [0.0, 0.17, -0.12]],
  [Hh.cut1, ...KEYSCAM], [6.75, [0.34, 0.29, 0.3], [0.26, 0.06, -0.11]], [7.35, ...COLSCAM], [Hh.cut3 - 0.01, [0.19, 0.42, 0.57], [0.25, 0.17, -0.12]],
  [Hh.cut3, ...LAB], [Hh.cut4 - 0.01, [-0.125, 1.13, 1.12], [-0.64, 1.13, -0.32]],
  [Hh.cut4, ...FIELDCAM], [Hh.cut5 - 0.01, [0.0, 0.33, 1.1], [0.0, 0.24, -0.3]],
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
// separate vertical thumbnail tied to the hook: "Lumo" → "Lump" over the giant keyboard + "SPELLED / RIGHT?"
window.renderThumb = () => {
  const t = 1.2; cameraAt(t); stageAt(t); labelL.visible = false; labelH.visible = false; renderer.render(scene, cam);
  const c = octx; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(glCanvas, 0, 0);
  const gr = c.createLinearGradient(0, 0, 0, 760); gr.addColorStop(0, 'rgba(8,11,22,0.9)'); gr.addColorStop(1, 'rgba(8,11,22,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, 760);
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  [['SPELLED', '#F4F7FB', 300], ['RIGHT?', AMBER, 460]].forEach(([w, col, y]) => { let S = 170; c.font = `800 ${S}px ${HI}`; while (c.measureText(w).width > 780) { S -= 4; c.font = `800 ${S}px ${HI}`; } c.lineWidth = 22; c.strokeStyle = '#080B16'; c.strokeText(w, 500, y); c.fillStyle = col; c.fillText(w, 500, y); });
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
