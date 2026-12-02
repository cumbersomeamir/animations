// Media Diet · 30 s English episode 29 — "Same AI. Five times faster?" Amazon's Trainium3SR (aboutamazon.com, 1 Dec 2026): during
// decode, every new token means reading all of the model's weights from memory, so even fast HBM beside the chip limits speed; a new
// SRAM-based chip (memory inside the chip) takes over decode while Trainium3 handles prefill. Amazon's figures for its Ergo model: more than
// 400 output tokens/s on Trainium3 alone, up to 2,200 with Trainium3SR. Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core
// unchanged from the accepted english-12…28 builds except the thumbnail-grade hook size. Chips, HBM stacks, beads and tokens are generic
// illustrations (no Amazon artwork, die shots or logos). Frame-zero candidates: ?hook=A (exported) / ?hook=B. Deterministic: window.render(f).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TL = await (await fetch('./timeline.json')).json();
const CUES = await (await fetch('./data/cues.json')).json();
const E = TL.events; const W = TL.width, H = TL.height, FPS = TL.fps;
await Promise.all(['700 50px "Space Grotesk"', '600 28px Inter', '600 26px "Plex Mono"'].map((f) => document.fonts.load(f)));
const iconImg = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = '../../../../assets/icon.png'; });

// ------------------------------------------------------------------ helpers
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const outC = (u) => 1 - Math.pow(1 - u, 3);
const outBack = (u) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
const prog = (t, a, b, e = ease) => e(clamp((t - a) / (b - a)));
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// brand palette (assets/icon.png) mapped to paper stock
const P = { navy: '#0d1240', navy2: '#141a52', deep: '#24287e', violet: '#552dbc', violet2: '#7c3fda', violetL: '#a359fa', lav: '#c9bfff',
  cyan: '#2addfa', magenta: '#fe4092', edge: '#ece8ff', white: '#f3f1ff', ink: '#14163a' };

// ------------------------------------------------------------------ renderer + composer (MSAA target, restrained bokeh)
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('gl').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 200);
const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 10, aperture: 0.0008, maxblur: 0.005 });
composer.addPass(bokeh); composer.addPass(new OutputPass());

// ------------------------------------------------------------------ paper stock: grain texture + card builder
const grain = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 30000; i++) { const v = 150 + rnd() * 105; g.fillStyle = `rgba(${v},${v},${v},0.5)`; g.fillRect(rnd() * 512, rnd() * 512, 1 + rnd() * 2, 1 + rnd() * 2); }
  g.strokeStyle = 'rgba(170,170,185,0.18)'; g.lineWidth = 1;
  for (let i = 0; i < 260; i++) { const x = rnd() * 512, y = rnd() * 512, a = rnd() * Math.PI; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (8 + rnd() * 26), y + Math.sin(a) * (8 + rnd() * 26)); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const matCache = new Map();
function paper(color, o = {}) {
  const key = color + JSON.stringify(o); if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ color, map: grain, bumpMap: grain, bumpScale: 3.0, roughness: 0.92, metalness: 0, ...o });
  matCache.set(key, m); return m;
}
// a card: box with printed faces on its two large sides and lighter paper-core edges on the thin sides
let tintSeed = 3; const tint = (hex) => { tintSeed = (tintSeed * 16807) % 2147483647; const k = 0.94 + 0.08 * (tintSeed / 2147483647); const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString(); };
function card(w, h, d, face, edge = P.edge, thin = 'y', back = null) {
  const F = paper(tint(face)), Bk = paper(back ? tint(back) : tint(face)), Ed = paper(edge);
  const axes = ['x', 'x', 'y', 'y', 'z', 'z'];
  const mats = axes.map((ax, i) => (ax === thin ? (i % 2 === 0 ? F : Bk) : Ed));
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats); m.castShadow = true; m.receiveShadow = true; return m;
}
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

// ------------------------------------------------------------------ lights + backdrop
scene.background = canvasTex(8, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#060824'); gr.addColorStop(0.5, '#141250'); gr.addColorStop(1, '#090b2e'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
scene.add(new THREE.HemisphereLight('#c7bbff', '#1a1640', 0.75));
const key = new THREE.DirectionalLight('#ffe9d2', 3.6); key.position.set(-11, 10, -4); key.castShadow = true;
key.shadow.mapSize.set(1536, 1536); Object.assign(key.shadow.camera, { left: -13, right: 13, top: 14, bottom: -14, near: 1, far: 60 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
scene.add(key); scene.add(key.target);
const rim = new THREE.DirectionalLight('#9fd8ff', 0.55); rim.position.set(9, 7, 12); scene.add(rim);

// table (stacked paper layers) + layered paper hills backdrop
const table = new THREE.Group(); scene.add(table);
[[18, 0.1, 30, P.navy2, -0.05], [18.3, 0.08, 30.3, P.deep, -0.14], [18.6, 0.08, 30.6, P.navy, -0.22]].forEach(([w, h, d, c, y]) => { const m = card(w, h, d, c, P.lav); m.position.set(0, y, 3); table.add(m); });
const hillShape = (pts) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], 0); pts.forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(pts[pts.length - 1][0], 0); return s; };
[[-15, P.violet, 0.0, [[-14, 3.2], [-9, 5.6], [-4, 4.0], [1, 6.4], [6, 4.4], [11, 5.8], [14, 3.4]]], [-14, P.deep, 0.0, [[-14, 2.2], [-8, 3.6], [-2, 2.6], [4, 4.0], [10, 2.8], [14, 3.0]]]].forEach(([z, c, y0, pts]) => {
  const geo = new THREE.ExtrudeGeometry(hillShape(pts), { depth: 0.06, bevelEnabled: false });
  const m = new THREE.Mesh(geo, [paper(c), paper(P.lav)]); m.position.set(0, y0, z); m.castShadow = true; m.receiveShadow = true; scene.add(m);
});


// ------------------------------------------------------------------ desk mat (layered paper) the story plays out on
const DESK = 0.05;
{ const m1 = card(13.2, 0.03, 12.4, '#1b2170', P.lav); m1.position.set(0, 0.015, 1.4); scene.add(m1);
  const m2 = card(12.8, 0.02, 12.0, '#232a86', P.edge); m2.position.set(0, 0.04, 1.4); scene.add(m2); }
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function starShape(ro = 0.24, ri = 0.07) { const s = new THREE.Shape(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? ri : ro; const p = [Math.cos(a) * r, Math.sin(a) * r]; if (i) s.lineTo(...p); else s.moveTo(...p); } return s; }
const starGeo = new THREE.ExtrudeGeometry(starShape(), { depth: 0.025, bevelEnabled: false });
const ov = document.getElementById('ov'); const og = ov.getContext('2d'); let TEXTLOG = [];
function otext(str, x, y, o = {}) {
  og.save(); og.font = o.font || '700 50px "Space Grotesk"'; og.textAlign = o.align || 'center'; og.fillStyle = o.color || '#f6f4ff';
  og.globalAlpha = o.alpha ?? 1; og.shadowColor = 'rgba(2,3,20,0.95)'; og.shadowBlur = o.shadow ?? 14; og.fillText(str, x, y);
  const m = og.measureText(str); const x0 = x - m.actualBoundingBoxLeft, x1 = x + m.actualBoundingBoxRight;
  if ((o.alpha ?? 1) > 0.05) TEXTLOG.push({ kind: o.kind || 'label', text: str, x0: Math.round(x0), y0: Math.round(y - m.actualBoundingBoxAscent), x1: Math.round(x1), y1: Math.round(y + m.actualBoundingBoxDescent) });
  og.restore();
}
const CAPF = '700 50px "Space Grotesk"';   // accepted English caption treatment
function captions(t) {
  const c = CUES.find((q) => t >= q.in && t < q.out); if (!c) return; const a = c.hook ? 1 : clamp((t - c.in) / 0.1);
  if (c.hook) { og.save(); og.font = '700 150px "Space Grotesk"'; const hw = Math.max(...c.lines.map((l) => og.measureText(l).width)); og.restore(); const hf = hw > 720 ? Math.floor(150 * 720 / hw) : 150;   // english-29: thumbnail-grade hook (≤ 150 px, ≤ 720 px wide so ink stays inside x 180–900, 2 lines), full size from frame 0
    const gr0 = og.createLinearGradient(0, 250, 0, 690); gr0.addColorStop(0, 'rgba(4,6,30,0)'); gr0.addColorStop(0.25, 'rgba(4,6,30,0.6)'); gr0.addColorStop(0.75, 'rgba(4,6,30,0.6)'); gr0.addColorStop(1, 'rgba(4,6,30,0)'); og.fillStyle = gr0; og.fillRect(0, 250, W, 440);
    c.lines.forEach((l, i) => otext(l, 540, 450 + i * Math.round(hf * 1.06), { kind: 'caption', font: `700 ${hf}px "Space Grotesk"`, color: i ? '#f6f4ff' : '#ffd23f', shadow: 22 })); return; }
  const gr = og.createLinearGradient(0, 300, 0, 560); gr.addColorStop(0, 'rgba(4,6,30,0)'); gr.addColorStop(0.3, 'rgba(4,6,30,0.5)'); gr.addColorStop(0.75, 'rgba(4,6,30,0.5)'); gr.addColorStop(1, 'rgba(4,6,30,0)');
  og.save(); og.globalAlpha = a; og.fillStyle = gr; og.fillRect(0, 300, W, 260); og.font = CAPF; const mw = Math.max(...c.lines.map((l) => og.measureText(l).width)); og.restore();
  const font = mw > 700 ? `700 ${Math.floor(50 * 700 / mw)}px "Space Grotesk"` : CAPF;   // centred at x 540, so ≤ 700 px keeps every caption inside x 100–900
  if (c.lines.length === 1) otext(c.lines[0], 540, 448, { alpha: a, kind: 'caption', font });
  else { otext(c.lines[0], 540, 414, { alpha: a, kind: 'caption', font }); otext(c.lines[1], 540, 478, { alpha: a, kind: 'caption', font }); }
}


const project = (v) => { const p = v.clone().project(camera); return [(p.x * 0.5 + 0.5) * W, (-p.y * 0.5 + 0.5) * H]; };
function sCheck(g, cx, cy, r, a) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(cx, cy); const s = outBack(Math.min(1, a)); g.scale(s, s); g.fillStyle = P.cyan; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#0d1240'; g.lineWidth = r * 0.24; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-r * 0.45, 0); g.lineTo(-r * 0.12, r * 0.33); g.lineTo(r * 0.5, -r * 0.35); g.stroke(); g.restore(); }
// generic glyphs (no brand logos): shield, bell, bag, person, gear, bug
function gShield(g, x, y, s, on) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, -46); g.lineTo(38, -32); g.lineTo(34, 10); g.quadraticCurveTo(26, 36, 0, 50); g.quadraticCurveTo(-26, 36, -34, 10); g.lineTo(-38, -32); g.closePath();
  g.fillStyle = on ? P.cyan : '#6b6f9e'; g.fill(); g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round';
  if (on) { g.strokeStyle = '#0d1240'; g.beginPath(); g.moveTo(-14, 2); g.lineTo(-3, 14); g.lineTo(16, -10); g.stroke(); } else { g.strokeStyle = P.magenta; g.beginPath(); g.moveTo(-30, 34); g.lineTo(30, -30); g.stroke(); } g.restore(); }
function gBell(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(-30, 22); g.quadraticCurveTo(-26, -30, 0, -32); g.quadraticCurveTo(26, -30, 30, 22); g.closePath(); g.fill(); g.fillRect(-36, 20, 72, 9); g.beginPath(); g.arc(0, 36, 9, 0, Math.PI * 2); g.fill(); g.restore(); }
function gBag(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; rr(g, -30, -16, 60, 50, 8); g.fill(); g.strokeStyle = col; g.lineWidth = 7; g.beginPath(); g.arc(0, -16, 15, Math.PI, 0); g.stroke(); g.restore(); }
function gPerson(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.arc(0, -14, 15, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(0, 30, 30, Math.PI, 0); g.fill(); g.restore(); }
function gGear(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * Math.PI / 4); g.fillRect(-7, -36, 14, 16); g.restore(); } g.beginPath(); g.arc(0, 0, 26, 0, Math.PI * 2); g.fill(); g.fillStyle = '#141a52'; g.beginPath(); g.arc(0, 0, 10, 0, Math.PI * 2); g.fill(); g.restore(); }
function gBug(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.lineCap = 'round'; for (const k of [-1, 1]) for (const dy of [-12, 4, 20]) { g.beginPath(); g.moveTo(k * 16, dy); g.lineTo(k * 34, dy - 8); g.stroke(); } g.beginPath(); g.moveTo(-8, -30); g.lineTo(-16, -42); g.moveTo(8, -30); g.lineTo(16, -42); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(0, 4, 20, 28, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = P.magenta; g.fillRect(-2, -18, 4, 46); g.restore(); }




// ------------------------------------------------------------------ helpers for this special: arrows, labels, tokens
const ARROW = { mg: '#ffd23f', N: '#2addfa', fr: '#ff4d6d', push: '#3ddc84', react: '#4d8bff', white: '#f3f1ff' };
function makeArrow(color, r = 0.035, onTop = true) { const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: color, emissiveIntensity: 0.45, depthTest: !onTop, transparent: onTop });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 18), mat); const head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.7, r * 6.5, 24), mat);
  if (onTop) { shaft.renderOrder = head.renderOrder = 5; } g.add(shaft, head); scene.add(g); g.userData = { shaft, head, r, mat }; g.visible = false; return g; }
function setArrow(a, from, dir, len, op = 1) { if (len < 0.02 || op <= 0.01) { a.visible = false; return; } a.visible = true; const hl = Math.min(a.userData.r * 6.5, len * 0.55), sl = Math.max(0.001, len - hl);
  a.position.copy(from); a.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); a.userData.shaft.scale.set(1, sl, 1); a.userData.shaft.position.set(0, sl / 2, 0); a.userData.head.position.set(0, sl + hl / 2, 0); a.userData.mat.opacity = op; }
function labelTex(lines, bg, fg = '#ffffff', w = 640) { const h = 74 + (lines.length - 1) * 58; return canvasTex(w, h, (g) => { g.fillStyle = bg; rr(g, 0, 0, w, h, 26); g.fill(); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => { g.font = i === 0 ? '700 44px "Space Grotesk"' : '600 36px "Space Grotesk"'; g.fillText(l, w / 2, 38 + i * 58); }); }); }
function label(lines, bg, sc = 0.55, fg = '#ffffff', w = 640) { const tex = labelTex(lines, bg, fg, w); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true })); const h = 74 + (lines.length - 1) * 58; sp.scale.set(sc, sc * h / w, 1); sp.renderOrder = 10; sp.visible = false; scene.add(sp); return sp; }
function showLabel(sp, pos, a) { sp.visible = a > 0.01; if (!sp.visible) return; sp.position.copy(pos); sp.material.opacity = clamp(a); const s0 = sp.userData.s0 || (sp.userData.s0 = sp.scale.clone()); const k = 0.85 + 0.15 * outBack(clamp(a)); sp.scale.set(s0.x * k, s0.y * k, 1); }
function token(col, s = 1) { const grp = new THREE.Group(); grp.scale.setScalar(s); scene.add(grp);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.03, 20), paper(P.violet)); foot.position.y = 0.015; foot.castShadow = true; grp.add(foot);
  const stick = card(0.03, 0.26, 0.02, P.edge, P.white, 'z'); stick.position.y = 0.15; grp.add(stick); const head = new THREE.Group(); head.position.y = 0.4; grp.add(head);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 28), paper(P.edge)); disc.rotation.x = Math.PI / 2; disc.castShadow = true; head.add(disc);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.14, 28), new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (g) => { g.fillStyle = col; g.beginPath(); g.arc(64, 64, 63, 0, Math.PI * 2); g.fill(); gPerson(g, 64, 66, 1.3, '#f3f1ff'); }), roughness: 0.9 })); face.position.z = 0.012; head.add(face); return grp; }
const PCOL = ['#7c3fda', '#2a9fbf', '#d23d7c', '#552dbc', '#e8a33a', '#3fae6a'];
// ------------------------------------------------------------------ small helpers for this episode
const sh = (id) => TL.shots.find((s) => s.id === id);
const HOOKV = new URLSearchParams(location.search).get('hook') || 'A';   // frame-zero candidates (A = exported winner)
if (HOOKV === 'B') CUES[0].lines = ['THE CHIP', 'IS WAITING.'];
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const CY = '#2addfa', AMB = '#ffb21f', GOLD = '#ffd23f';
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
let rs = 29; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const G = DESK + 0.03;
const smooth = (u) => u * u * (3 - 2 * u);
const tmpV = new THREE.Vector3();

// ------------------------------------------------------------------ chip dies (generic illustration: SRAM banks = cyan cell grids, compute = violet)
const NT = 8, MG = 18, TS = (1024 - 2 * MG) / NT;
const isCore = (kind, r, c) => (kind === 'sr' ? r >= 3 && r <= 4 && c >= 2 && c <= 5 : !(r === 0 || r === NT - 1 || c === 0 || c === NT - 1));
function dieCanvas(kind, glow) { return canvasTex(1024, 1024, (g, w, h) => {
  g.fillStyle = glow ? '#000000' : '#151738'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < NT; r++) for (let c = 0; c < NT; c++) {
    const x = MG + c * TS + 6, y = MG + r * TS + 6, a = TS - 12;
    if (isCore(kind, r, c)) { g.fillStyle = glow ? '#4a1f9a' : '#3b1f80'; g.fillRect(x, y, a, a); g.strokeStyle = glow ? '#c38bff' : '#8a5ae0'; g.lineWidth = 4; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x + k * a / 4, y + 8); g.lineTo(x + k * a / 4, y + a - 8); g.stroke(); } }
    else { g.fillStyle = glow ? '#06303e' : '#0f2f4a'; g.fillRect(x, y, a, a); g.fillStyle = glow ? '#2addfa' : '#4f9fc0'; const q = a / 8; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) g.fillRect(x + i * q + 2, y + j * q + 2, q - 4, q - 4); }
  } }); }
const subTex = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#17264a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,170,255,0.22)'; g.lineWidth = 3;
  for (let k = 0; k < 60; k++) { const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 300, y); g.lineTo(x + (rnd() - 0.5) * 300, y + (rnd() - 0.5) * 300); g.stroke(); }
  g.fillStyle = '#d9a93a'; for (let k = 0; k < 24; k++) { g.fillRect(40 + k * 39, 16, 18, 30); g.fillRect(40 + k * 39, h - 46, 18, 30); g.fillRect(16, 40 + k * 39, 30, 18); g.fillRect(w - 46, 40 + k * 39, 30, 18); } });
const subSide = paper('#22325c');
function makeChip(kind) {
  const g = new THREE.Group(); scene.add(g);
  const W0 = kind === 'sr' ? 2.0 : 2.8, D0 = 2.0;
  const sub = new THREE.Mesh(new RoundedBoxGeometry(W0, 0.08, D0, 2, 0.03), [subSide, subSide, new THREE.MeshStandardMaterial({ map: subTex, roughness: 0.7 }), subSide, subSide, subSide]);
  sub.position.y = 0.04; sub.castShadow = sub.receiveShadow = true; g.add(sub);
  const dieW = kind === 'sr' ? 1.5 : 1.1;
  const dieMat = new THREE.MeshStandardMaterial({ map: dieCanvas(kind, false), emissive: '#ffffff', emissiveMap: dieCanvas(kind, true), emissiveIntensity: 0.4, roughness: 0.35, metalness: 0.25 });
  const dSide = paper('#2b2f5e');
  const die = new THREE.Mesh(new THREE.BoxGeometry(dieW, 0.05, dieW), [dSide, dSide, dieMat, dSide, dSide, dSide]); die.position.y = 0.105; die.castShadow = true; g.add(die);
  const parts = { g, die, dieMat, dieW, stacks: [] };
  if (kind === 'trn') {
    [[-1.0, -0.45], [-1.0, 0.45], [1.0, -0.45], [1.0, 0.45]].forEach(([x, z]) => {
      const st = new THREE.Group(); st.position.set(x, 0.08, z); g.add(st); st.userData.layers = [];
      for (let k = 0; k < 8; k++) { const L = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.028, 0.5), new THREE.MeshStandardMaterial({ color: k % 2 ? '#3a3f5e' : '#4a4f72', emissive: AMB, emissiveIntensity: 0, roughness: 0.6 })); L.position.y = 0.016 + k * 0.031; L.castShadow = true; st.add(L); st.userData.layers.push(L); }
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.012, 0.18), new THREE.MeshStandardMaterial({ color: '#b88a2a', metalness: 0.6, roughness: 0.4 })); br.position.set(Math.sign(x) * 0.67, 0.086, z); g.add(br);
      parts.stacks.push(st); });
  }
  return parts;
}
const sr = makeChip('sr'), trn = makeChip('trn');
sr.g.position.set(0, G, 1.25); trn.g.position.set(0, G, -1.6); trn.g.rotation.y = Math.PI / 2;
const srRing = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.45, 64), glowMat(CY, 0)); srRing.rotation.x = -Math.PI / 2; srRing.position.set(0, G + 0.02, 1.25); scene.add(srRing);
const srLight = new THREE.PointLight(CY, 0, 3, 2); srLight.position.set(0, G + 0.5, 1.25); scene.add(srLight);

// tile centres (die-local) for the bead paths
function tiles(kind, dieW, core) { const out = []; for (let r = 0; r < NT; r++) for (let c = 0; c < NT; c++) if (isCore(kind, r, c) === core) out.push([-dieW / 2 + (MG + (c + 0.5) * TS) / 1024 * dieW, -dieW / 2 + (MG + (r + 0.5) * TS) / 1024 * dieW]); return out; }
const SR_BANKS = tiles('sr', 1.5, false), SR_CORE = tiles('sr', 1.5, true);

// ------------------------------------------------------------------ data beads (weights moving)
function beads(n, col, r) { return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), glowMat(col, 0.95)); scene.add(m); m.userData.s = rnd(); m.userData.k = Math.floor(rnd() * 100000); return m; }); }
const srB = beads(80, CY, 0.022), hbB = beads(48, AMB, 0.028), hoB = beads(14, CY, 0.03);
function srBeads(t, on, rate = 2.6) {   // SRAM bank -> nearest compute tile, short and fast
  srB.forEach((b, i) => { b.visible = on > 0.01; if (!b.visible) return; const u = (t * rate + b.userData.s) % 1; const a = SR_BANKS[b.userData.k % SR_BANKS.length];
    const c = SR_CORE.reduce((best, q) => (Math.hypot(q[0] - a[0], q[1] - a[1]) < Math.hypot(best[0] - a[0], best[1] - a[1]) ? q : best), SR_CORE[0]);
    const x = lerp(a[0], c[0], u), z = lerp(a[1], c[1], u); b.position.set(sr.g.position.x + x, sr.g.position.y + 0.14 + 0.05 * Math.sin(Math.PI * u), sr.g.position.z + z); b.material.opacity = on * Math.sin(Math.PI * u); }); }
function hbBeads(t, on, rate = 0.42, sweep = -1) {   // HBM stack -> down -> bridge -> die edge, slow and queued (trn local frame)
  trn.g.updateMatrixWorld(true);
  hbB.forEach((b, i) => { b.visible = on > 0.01; if (!b.visible) return; const st = trn.stacks[i % 4]; const sx = st.position.x, sz = st.position.z, sg = Math.sign(sx);
    const u = (t * rate + Math.floor(i / 4) / 12) % 1; let p;
    if (u < 0.35) { const k = u / 0.35; p = [sx, 0.36 - 0.25 * k, sz]; } else { const k = (u - 0.35) / 0.65; p = [lerp(sx - sg * 0.21, sg * 0.55, k), 0.11, sz + 0.05 * Math.sin(i)]; }
    tmpV.set(p[0], p[1], p[2]); trn.g.localToWorld(tmpV); b.position.copy(tmpV); b.material.opacity = on * clamp(Math.min(u, 1 - u) * 12); }); }

// ------------------------------------------------------------------ token tiles (word pieces)
const WORDS = ['Here', "'s", 'the', 'quick', 'ans', 'wer', 'mem', 'ory', 'is', 'the', 'wall', '.'];
function tokTex(w) { return canvasTex(256, 112, (g, W, H) => { g.fillStyle = '#f3f1ff'; rr(g, 4, 4, W - 8, H - 8, 18); g.fill(); g.strokeStyle = CY; g.lineWidth = 7; rr(g, 4, 4, W - 8, H - 8, 18); g.stroke(); g.fillStyle = '#14163a'; g.font = '700 60px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(w, W / 2, H / 2 + 4); }); }
const tokEdge = paper('#cfc8ff');
const TOK = Array.from({ length: 24 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.2, 0.025), [tokEdge, tokEdge, tokEdge, tokEdge, new THREE.MeshStandardMaterial({ map: tokTex(WORDS[i % WORDS.length]), roughness: 0.8, emissive: '#ffffff', emissiveIntensity: 0.18 }), tokEdge]); m.castShadow = true; scene.add(m); return m; });
const hideToks = () => TOK.forEach((m) => (m.visible = false));
function tokStream(t, origin, dir, n, speed, spread, len, sc = 1) {   // a stream of tiles leaving `origin` along `dir`, facing the camera
  for (let i = 0; i < n; i++) { const m = TOK[i]; const u = (t * speed + i / n) % 1; m.visible = true;
    const sx = Math.sin(i * 2.3) * spread, sz = Math.cos(i * 1.7) * spread * 0.6;
    m.position.set(origin.x + dir.x * len * u + sx * u, origin.y + dir.y * len * u + 0.02, origin.z + dir.z * len * u + sz * u);
    m.lookAt(camera.position); m.rotateZ(Math.sin(i * 3.1 + t) * 0.15); const s = clamp(u * 6) * (u > 0.9 ? 1 - (u - 0.9) * 10 : 1); m.scale.setScalar(Math.max(0.001, s * sc)); } }

// ------------------------------------------------------------------ proof chart (Amazon's figures for its Ergo model)
const chart = new THREE.Group(); scene.add(chart); chart.position.set(3.8, G, 0);
{ const base = card(2.2, 0.05, 1.0, '#cfc8ff', P.white); base.position.y = 0.025; chart.add(base); }
const colA = new THREE.Mesh(new RoundedBoxGeometry(0.62, 1, 0.62, 2, 0.04), paper(AMB)); colA.castShadow = true; chart.add(colA); colA.position.x = -0.5;
const colB = new THREE.Mesh(new RoundedBoxGeometry(0.62, 1, 0.62, 2, 0.04), new THREE.MeshStandardMaterial({ color: CY, emissive: CY, emissiveIntensity: 0.35, roughness: 0.5 })); colB.castShadow = true; chart.add(colB); colB.position.x = 0.5;
const numA = label(['400+'], 'rgba(176,112,0,0.95)', 0.5, '#ffffff', 300), numB = label(['2,200'], 'rgba(18,122,143,0.95)', 0.62, '#ffffff', 320);
const capA = label(['Trainium3'], 'rgba(13,18,64,0.85)', 0.62, '#ffffff', 420), capB = label(['+ SRAM chip'], 'rgba(13,18,64,0.85)', 0.66, '#ffffff', 460);

// ------------------------------------------------------------------ prompt card (payoff)
const promptCard = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.03, 0.6, 2, 0.02), [paper('#e9e4ff'), paper('#e9e4ff'), new THREE.MeshStandardMaterial({ map: canvasTex(480, 320, (g, w, h) => { g.fillStyle = '#f3f1ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#552dbc'; g.font = '700 54px "Space Grotesk"'; g.fillText('your prompt', 34, 86); g.fillStyle = '#9a92c8'; [140, 190, 240].forEach((y, k) => g.fillRect(34, y, 380 - k * 70, 22)); }), roughness: 0.9 }), paper('#e9e4ff'), paper('#e9e4ff'), paper('#e9e4ff')]);
promptCard.castShadow = true; scene.add(promptCard);

// ------------------------------------------------------------------ CTA sign (Media Diet identity only)
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const face = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  face.position.y = 0.38; face.castShadow = true; const hinge = new THREE.Group(); hinge.add(face); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 4.4);

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const SRZ = 1.25, TRZ = -1.6;
const SHOTS = {
  S1: (t) => { const u = U('S1', t); return HOOKV === 'B' ? SH(L3([0.45, G + 3.6, TRZ + 4.5], [0.42, G + 3.45, TRZ + 4.3], u), V3(0, G + 0.25, TRZ + 0.1), 40) : SH(L3([0.3, G + 3.5, SRZ + 4.2], [0.28, G + 3.35, SRZ + 4.0], u), V3(0, G + 0.45, SRZ - 0.05), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3([0.5, G + 3.2, SRZ + 3.9], [0.42, G + 2.95, SRZ + 3.55], u), V3(0, G + 0.3, SRZ), 40); },
  S3: (t) => { const u = U('S3', t); return SH(L3([0.0, G + 1.65, SRZ + 3.7], [0.0, G + 1.6, SRZ + 3.5], u), V3(0, G + 0.58, SRZ), 40); },
  S4: (t) => { const u = U('S4', t); return SH(L3([0.7, G + 3.3, TRZ + 2.55], [0.6, G + 3.1, TRZ + 2.4], u), V3(0, G + 0.1, TRZ + 0.05), 40); },
  S5: (t) => { const u = U('S5', t); return SH(L3([1.75, G + 1.0, 0.75], [1.65, G + 0.95, 0.62], u), V3(0.35, G + 0.15, -0.85), 40); },
  S6: (t) => { const u = U('S6', t); return SH(L3([0.5, G + 1.25, SRZ + 1.45], [0.45, G + 1.15, SRZ + 1.35], u), V3(0, G + 0.1, SRZ - 0.05), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([3.9, G + 1.75, 6.4], [3.86, G + 1.8, 6.0], u), V3(3.8, G + 0.65, 0), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.6, G + 5.4, SRZ + 3.4], [0.55, G + 5.2, SRZ + 3.2], u), V3(0, G + 0.2, -0.3), 40); },
  S9: (t) => { const u = U('S9', t); return SH(L3([0.3, 1.75, 10.0], [0.25, 1.95, 10.4], u), L3([0, 0.85, 3.7], [0, 0.9, 3.65], u), 42); },
};

// ------------------------------------------------------------------ per-frame update
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  VIS([sr.g, srRing], ['S1', 'S2', 'S3', 'S6', 'S8'].includes(id) && !(id === 'S1' && HOOKV === 'B')); VIS([trn.g], ['S4', 'S5', 'S8'].includes(id) || (id === 'S1' && HOOKV === 'B'));
  VIS([chart, numA, numB, capA, capB, promptCard, sign], false); hideToks(); srBeads(t, 0); hbBeads(t, 0); hoB.forEach((b) => (b.visible = false));
  sr.g.position.set(0, G, SRZ); sr.dieMat.emissiveIntensity = 0.35; trn.dieMat.emissiveIntensity = 0.25; srRing.material.opacity = 0; srLight.intensity = 0;
  trn.stacks.forEach((st) => st.userData.layers.forEach((L) => (L.material.emissiveIntensity = 0)));
  const srTop = V3(0, G + 0.16, SRZ);
  if (id === 'S1') {
    if (HOOKV === 'B') { trn.dieMat.emissiveIntensity = 0.12; hbBeads(t, 1, 0.22); trn.stacks.forEach((st) => st.userData.layers.forEach((L, k) => (L.material.emissiveIntensity = 0.1))); }
    else { sr.dieMat.emissiveIntensity = 0.95 + 0.1 * Math.sin(t * 9); srLight.intensity = 2.2; srBeads(t, 1, 3.2); srRing.material.opacity = 0.35; tokStream(t, srTop, V3(0.04, 1, -0.38).normalize(), 6, 0.75, 0.1, 1.05, 0.72); } }
  if (id === 'S2') { const d = prog(t, sh('S2').in, E.unveil, (x) => x * x); sr.g.position.y = G + 0.45 * (1 - d); const k = prog(t, E.unveil, E.unveil + 0.6);
    srRing.material.opacity = 0.8 * k * (1 - 0.5 * prog(t, E.unveil + 0.6, E.unveil + 1.6)); srRing.scale.setScalar(1 + 0.25 * k); sr.dieMat.emissiveIntensity = 0.3 + 0.6 * k; srLight.intensity = 1.6 * k; srBeads(t, k, 2.2);
    if (t > E.unveil + 0.3) tokStream(t, srTop, V3(0.04, 1, -0.38).normalize(), 6, 0.7, 0.1, 1.05, 0.72 * prog(t, E.unveil + 0.3, E.unveil + 0.75)); }
  if (id === 'S3') { sr.dieMat.emissiveIntensity = 0.55; srLight.intensity = 1.0; srBeads(t, 0.6, 2.2);
    for (let i = 0; i < 6; i++) { const m = TOK[i]; const t0 = E.tokStart + i * 0.24; const k = prog(t, t0 - 0.12, t0 + 0.12, outBack); m.visible = t > t0 - 0.12; const row = Math.floor(i / 3), col = i % 3;
      const target = V3((col - 1) * 0.42, G + 0.98 - row * 0.22, SRZ); m.position.lerpVectors(srTop, target, clamp(k, 0, 1.1)); m.lookAt(camera.position); m.scale.setScalar(Math.max(0.001, clamp(k * 1.2) * 0.78)); } }
  if (id === 'S4') { const per = 1.15, t0 = sh('S4').in + 0.2; const ph = ((t - t0) % per + per) % per / per;   // one token per sweep
    trn.stacks.forEach((st) => st.userData.layers.forEach((L, k) => { const lk = 1 - k / 7; L.material.emissiveIntensity = 1.4 * clamp(1 - Math.abs(ph * 1.25 - lk * 0.9) * 3.5) * clamp(ph * 8); }));
    hbBeads(t, 1, 0.9); const glow = ph > 0.75 ? clamp((ph - 0.75) * 4) : clamp(1 - ph / 0.15); trn.dieMat.emissiveIntensity = 0.25 + 0.5 * glow;   // smooth pulse as each token leaves
    const nTok = Math.max(0, Math.floor((t - t0) / per)); for (let i = 0; i < Math.min(nTok, 3); i++) { const m = TOK[i]; m.visible = true; const age = t - t0 - (i + 1) * per; m.position.set(0.0, G + 0.35 + Math.min(0.75, age * 1.4) + 0, TRZ + 0.05 + 0.12 * i); m.lookAt(camera.position); m.scale.setScalar(Math.max(0.001, clamp(age * 5))); } }
  if (id === 'S5') { hbBeads(t, 1, 0.3); trn.stacks.forEach((st) => st.userData.layers.forEach((L, k) => (L.material.emissiveIntensity = 0.25 + 0.2 * Math.sin(t * 3 + k)))); trn.dieMat.emissiveIntensity = 0.1; }
  if (id === 'S6') { const k = prog(t, E.inside - 0.3, E.inside + 0.3); sr.dieMat.emissiveIntensity = 0.5 + 0.6 * k; srLight.intensity = 1.8 * k; srBeads(t, 0.5 + 0.5 * k, 3.4); }
  if (id === 'S7') { VIS([chart, numA, numB, capA, capB], true); const a = prog(t, E.n400 - 0.35, E.n400 + 0.25, outC), b = prog(t, E.n2200 - 0.3, E.n2200 + 0.9, outC);
    const hA = 0.02 + 0.227 * a, hB = 0.02 + 1.25 * b; /* 1.25 units = 2,200 tokens/s (400 → 0.227) */ colA.scale.y = hA; colA.position.y = 0.05 + hA / 2; colB.scale.y = hB; colB.position.y = 0.05 + hB / 2;
    showLabel(numA, V3(3.3, G + 0.05 + hA + 0.22, 0.32), a); showLabel(numB, V3(4.3, G + 0.05 + hB + 0.25, 0.32), b); showLabel(capA, V3(3.3, G + 0.12, 0.6), 1); showLabel(capB, V3(4.3, G + 0.12, 0.6), 1); }
  if (id === 'S8') { const p = prog(t, E.prompt - 0.5, E.prompt + 0.45); promptCard.visible = p < 0.98; promptCard.position.set(lerp(-1.4, 0, smooth(p)), G + 0.55 - 0.32 * p, TRZ + 0.2); promptCard.rotation.set(0, 0.15 * (1 - p), 0); promptCard.scale.setScalar(1 - 0.4 * p);
    trn.dieMat.emissiveIntensity = 0.25 + 0.7 * prog(t, E.prompt, E.prompt + 0.3) * (1 - 0.6 * prog(t, E.handoff, E.handoff + 0.4)); hbBeads(t, prog(t, E.prompt, E.prompt + 0.3) * (1 - prog(t, E.handoff, E.handoff + 0.3)), 0.9);
    const h = prog(t, E.handoff - 0.15, E.handoff + 0.55); hoB.forEach((b, i) => { const u = clamp(h * 1.6 - i / hoB.length * 0.6); b.visible = u > 0 && u < 1; b.position.set(0.15 * Math.sin(i), G + 0.2 + 0.6 * Math.sin(Math.PI * u), lerp(TRZ + 0.3, SRZ - 0.2, u)); });
    const w = prog(t, E.writes - 0.2, E.writes + 0.2); sr.dieMat.emissiveIntensity = 0.35 + 0.65 * w; srLight.intensity = 2 * w; srBeads(t, w, 3.0); if (w > 0.01) tokStream(t, srTop, V3(0.15, 1, -0.1).normalize(), 10, 1.3, 0.3, 1.6, 0.85 * w); }
  if (id === 'S9') sign.visible = true;
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' ? 0.0016 : 0.0009; bokeh.uniforms.maxblur.value = 0.007;
  const sgu = prog(t, E.sign, E.sign + 0.45, outBack); sign.userData.hinge.rotation.x = -Math.PI / 2 * (1 - clamp(sgu, 0, 1.2));
  key.target.position.set(0, 0, 1);
  return shot;
}

// ------------------------------------------------------------------ 2-D overlay: one large, brief label at a time (never in the caption band)
function chip(text, x, y, bg, o = {}) { og.save(); og.font = o.font || '700 30px "Space Grotesk"'; const w = og.measureText(text).width + 40, h = o.h || 52; const x0 = o.align === 'left' ? x : x - w / 2; og.globalAlpha = o.alpha ?? 1; og.fillStyle = bg; rr(og, x0, y - h / 2, w, h, h / 2); og.fill(); og.restore();
  otext(text, x0 + w / 2, y + (o.dy ?? 11), { font: o.font || '700 30px "Space Grotesk"', alpha: o.alpha ?? 1, shadow: 0, kind: o.kind || 'label', color: o.color }); }
function big(text, y, a, bg, o = {}) { if (a <= 0.01) return; let fs = o.size || 78; og.save(); og.font = `700 ${fs}px "Space Grotesk"`; const w = og.measureText(text).width; og.restore();
  if (w > 680) fs = Math.floor(fs * 680 / w); const yy = y + (1 - outC(clamp(a))) * 18;
  chip(text, o.x ?? 540, yy, bg, { font: `700 ${fs}px "Space Grotesk"`, h: Math.round(fs * 1.42), alpha: clamp(a), dy: Math.round(fs * 0.36), color: o.color }); }
const small = (text, a) => { if (a > 0.01) chip(text, 540, 1462, 'rgba(13,18,64,0.8)', { font: '700 25px "Space Grotesk"', h: 46, alpha: a, dy: 9 }); };
const C = { teal: 'rgba(18,122,143,0.94)', amber: 'rgba(176,112,0,0.95)', violet: 'rgba(85,45,188,0.94)', red: 'rgba(196,40,74,0.94)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.55)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · Amazon Trainium3SR, unveiled 1 Dec 2026', 1);
  if (id === 'S2') { big('Trainium3SR', 1370, prog(t, E.unveil, E.unveil + 0.25), C.violet, { size: 80 }); small('Amazon · 1 Dec 2026 · illustration', prog(t, 2.8, 3.1)); }
  if (id === 'S3') big('token ≈ a word piece', 1370, prog(t, E.wordpiece, E.wordpiece + 0.25), C.violet, { size: 70 });
  if (id === 'S4') big('every token: read ALL weights', 1370, prog(t, E.read, E.read + 0.25), C.amber, { size: 62 });
  if (id === 'S5') big('HBM · beside the chip', 1370, prog(t, E.beside, E.beside + 0.25), C.red, { size: 70 });
  if (id === 'S6') big('SRAM · inside the chip', 1370, prog(t, E.inside, E.inside + 0.25), C.teal, { size: 70 });
  if (id === 'S7') { big('400+ → 2,200 tokens/s', 1370, prog(t, E.n2200, E.n2200 + 0.25), C.teal, { size: 72 }); small("Amazon's figures · its Ergo model, output tokens/s", prog(t, 17.0, 17.3)); }
  if (id === 'S8') { big('Trainium3 reads the prompt', 1370, prog(t, E.prompt, E.prompt + 0.25) * (1 - prog(t, E.handoff - 0.15, E.handoff)), C.amber, { size: 62 });
    big('SRAM chip writes the reply', 1370, prog(t, E.handoff, E.handoff + 0.25), C.teal, { size: 62 }); small('Trainium3SR · limited preview (Amazon)', prog(t, 22.6, 22.9)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
