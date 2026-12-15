// Media Diet · 30 s English episode 39 — "Built with no anode." KAIST (Daejeon, South Korea) announced on 14 December 2026 that a team led by
// Profs. Choi Nam-soon and Hong Seung-bum found why initially anode-free lithium-metal cells lose lithium, and a fix that acts before the first
// charge (Nature Communications, online 15 Nov 2026, doi 10.1038/s41467-026-79429-1). In an anode-free cell, lithium from the cathode plates
// onto a thin copper current collector on the first charge; uneven deposits react with the electrolyte and usable lithium is lost. In the
// baseline electrolyte a solvent adsorbs on the copper first and its layer reconstructs on charging, giving an uneven SEI. DFT predicted that the
// BF4- anion of added LiBF4 binds copper more strongly; it forms a thin layer before the first charge (KAIST: like priming a wall before paint),
// KPFM showed it hinders electron transfer to the electrolyte, and lithium deposited evenly and densely. Results: coin cell (90 % Ni cathode,
// lean electrolyte) kept 80 % of its capacity after 200 cycles; a multilayer 1.29 Ah pouch cell at 1.5 g electrolyte per Ah delivered 160 %
// more discharge capacity (2.6x) than the baseline-electrolyte cell after 100 cycles; 496.1 Wh/kg cell-level. Style recipe: LAYERED TECH
// CUTAWAY (context/11), renderer core as english-29…38. Cells, deposits, molecules and cards are generic illustrations, not to scale (no KAIST
// artwork). Frame-zero candidates: ?hook=A (default, frame 0) = whole cell cross-section with the glowing empty anode slot / B = three-quarter close on the slot. Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'A';   // frame-zero candidates: A (whole cell cross-section, glowing empty anode slot) / B (three-quarter close on the slot) — A won at 160 px
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const front = new THREE.DirectionalLight('#fff1e0', 0.55); front.position.set(-3, 4, 10); scene.add(front);
const G = DESK + 0.03;
const CY = '#2addfa', GOLD = '#ffd23f', ORANGE = '#ff7a3d', RED = '#ff3b5c', MAG = '#fe4092', GREEN = '#3ddc84', STEEL = '#7d84c4', LI = '#c9f3ff', MINT = '#7dffb2';
const win = (t, a, b) => prog(t, a, a + 0.25) * (1 - prog(t, b - 0.2, b));
const dotTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
const haloTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function spr(w, col, parent, top = false) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: col, transparent: true, depthWrite: false, depthTest: !top })); s.scale.set(w, w, 1); s.userData.w = w; s.renderOrder = top ? 8 : 6; s.visible = false; parent.add(s); return s; }
function halo(w, col, parent, op = 0.3) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op })); s.scale.set(w, w, 1); s.userData.w = w; s.userData.op = op; s.renderOrder = 4; s.visible = false; parent.add(s); return s; }
function putS(s, x, y, z, a = 1, k = 1) { s.visible = a > 0.01 && k > 0.01; if (!s.visible) return; s.position.set(x, y, z); s.material.opacity = clamp(a); s.scale.set(s.userData.w * k, s.userData.w * k, 1); }
let s7 = 39; const rnd = () => ((s7 = (s7 * 16807) % 2147483647) / 2147483647);

// ------------------------------------------------------------------ two generic anode-free pouch-cell cross-sections (illustrative, not to scale):
// copper current collector at the bottom, electrolyte, separator, cathode on aluminium foil. Cell A = standard electrolyte, cell B = LiBF4 added.
const CW = 1.5, CD = 0.9, YB = 0.08, YC1 = YB + 0.1, YS0 = 1.25, YS1 = 1.3, YK1 = 1.85, ZF = CD / 2;   // heights above G; ZF = front (cut) face
const XA = -0.95, XB = 0.95;
const catTex = canvasTex(600, 220, (g, w, h) => { g.fillStyle = '#2f3466'; g.fillRect(0, 0, w, h); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, rad = 10 + r() * 16; g.fillStyle = ['#3d437d', '#464d8c', '#363b72'][i % 3]; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(20,22,58,0.5)'; g.lineWidth = 2; g.stroke(); } });
const cuM = new THREE.MeshStandardMaterial({ color: '#e8894c', roughness: 0.38, metalness: 0.3, emissive: '#7a3410', emissiveIntensity: 0.45 });
function makeCell(x) {
  const g = new THREE.Group(); g.position.set(x, G, 0); scene.add(g);
  const plinth = card(CW + 0.18, YB, CD + 0.18, '#2b2f7a', P.lav); plinth.position.y = YB / 2; g.add(plinth);
  const cu = new THREE.Mesh(new THREE.BoxGeometry(CW, YC1 - YB, CD), cuM); cu.position.y = (YB + YC1) / 2; cu.castShadow = cu.receiveShadow = true; g.add(cu);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(CW, YS0 - YC1), paper('#151a55')); back.position.set(0, (YC1 + YS0) / 2, -ZF + 0.002); g.add(back);
  for (const sx of [-1, 1]) { const end = new THREE.Mesh(new THREE.BoxGeometry(0.04, YK1 + 0.05 - YB, CD), paper('#8d92c6')); end.position.set(sx * (CW / 2 + 0.02), (YB + YK1 + 0.05) / 2, 0); end.castShadow = true; g.add(end); }
  const ely = new THREE.Mesh(new THREE.BoxGeometry(CW, YS0 - YC1, CD), new THREE.MeshStandardMaterial({ color: '#7fd3ff', transparent: true, opacity: 0.16, roughness: 0.2, depthWrite: false })); ely.position.y = (YC1 + YS0) / 2; ely.renderOrder = 1; g.add(ely);
  const sep = card(CW, YS1 - YS0, CD, '#eeeaff', '#ffffff'); sep.position.y = (YS0 + YS1) / 2; g.add(sep);
  const cat = new THREE.Mesh(new THREE.BoxGeometry(CW, YK1 - YS1, CD), [paper('#3b4170'), paper('#3b4170'), paper('#4a5088'), paper('#3b4170'), new THREE.MeshStandardMaterial({ map: catTex, roughness: 0.85 }), paper('#3b4170')]); cat.position.y = (YS1 + YK1) / 2; cat.castShadow = true; g.add(cat);
  const al = new THREE.Mesh(new THREE.BoxGeometry(CW, 0.05, CD), new THREE.MeshStandardMaterial({ color: '#c3c8dc', roughness: 0.35, metalness: 0.3 })); al.position.y = YK1 + 0.025; al.castShadow = true; g.add(al);
  // lithium stored in the cathode (leaves on charging)
  const dots = Array.from({ length: 30 }, (_, i) => { const c = i % 10, r = Math.floor(i / 10); return { x: -0.6 + c * 0.1333 + (r % 2 ? 0.04 : -0.02), y: YS1 + 0.12 + r * 0.15, s: spr(0.085, LI, g), h: halo(0.2, '#8fe9ff', g, 0) }; });
  return { g, dots };
}
const A = makeCell(XA), B = makeCell(XB);
const cellW = (c, x, y, z) => c.g.localToWorld(V3(x, y, z));

// gold dashed outline: the empty place where an anode would sit (S1)
const SLOT = new THREE.Group(); A.g.add(SLOT);
{ const dm = new THREE.MeshBasicMaterial({ color: GOLD }); const x0 = -CW / 2 + 0.08, x1 = CW / 2 - 0.08, y0 = YC1 + 0.05, y1 = YC1 + 0.36, z = ZF + 0.012;
  const seg = (ax, ay, bx, by) => { const L = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(L / 0.11)); for (let k = 0; k < n; k++) { const u0 = k / n, u1 = (k + 0.55) / n; const m = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(bx - ax) > 0 ? L * (u1 - u0) : 0.022, Math.abs(by - ay) > 0 ? L * (u1 - u0) : 0.022, 0.01), dm); m.position.set(lerp(ax, bx, (u0 + u1) / 2), lerp(ay, by, (u0 + u1) / 2), z); m.renderOrder = 7; SLOT.add(m); } };
  seg(x0, y0, x1, y0); seg(x1, y0, x1, y1); seg(x1, y1, x0, y1); seg(x0, y1, x0, y0);
  const gh = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.17, depthWrite: false })); gh.position.set(0, (y0 + y1) / 2, z - 0.002); gh.renderOrder = 6; SLOT.add(gh);
  const vol = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, CD - 0.1), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.1, depthWrite: false })); vol.position.set(0, (y0 + y1) / 2, 0); vol.renderOrder = 5; SLOT.add(vol); }
const SLOTH = halo(1.9, '#ffb52e', A.g, 0.22);

// ------------------------------------------------------------------ cell A deposits: uneven, mossy lithium lumps (instanced spheres)
const liM = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.35, metalness: 0.15, emissive: '#3a4466', emissiveIntensity: 0.35 });
const MOUNDS = [[-0.6, 0.2, 0.09], [-0.4, 0.46, 0.085], [-0.19, 0.13, 0.08], [0.02, 0.36, 0.09], [0.23, 0.55, 0.085], [0.44, 0.15, 0.08], [0.6, 0.31, 0.08]];
const LUMPS = [];
for (let k = 0; k < 70; k++) LUMPS.push({ x: (rnd() * 2 - 1) * 0.7, y: YC1 + 0.018 + 0.012 * rnd(), z: (rnd() * 2 - 1) * 0.4, r: 0.03 + 0.018 * rnd(), u: 0.05 * rnd(), tip: false });
MOUNDS.forEach(([cx, hgt, wd], mi) => { const ph = rnd() * 6; for (let k = 0; k < 46; k++) { const u = Math.pow(rnd(), 0.8); const spread = wd * (1.3 - 0.75 * u);
  LUMPS.push({ x: cx + Math.sin(u * 7 + ph) * 0.035 + (rnd() * 2 - 1) * spread, y: YC1 + 0.03 + u * hgt, z: (rnd() * 2 - 1) * 0.36 * (1.1 - 0.5 * u), r: 0.034 + 0.026 * rnd() * (1 - 0.4 * u), u: 0.08 + 0.92 * u * Math.min(1, hgt / 0.35), tip: u > 0.55 && hgt > 0.25 && rnd() < 0.6, mi }); } });
const LUMP = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), liM, LUMPS.length); LUMP.castShadow = true; LUMP.instanceMatrix.setUsage(THREE.DynamicDrawUsage); A.g.add(LUMP);
const LIVE = new THREE.Color('#d8deee'), DEAD = new THREE.Color('#4d5068'), HOT = new THREE.Color('#ff8a3d');
LUMPS.forEach((l, i) => LUMP.setColorAt(i, LIVE));
const TIPH = LUMPS.filter((l) => l.tip).filter((_, i) => i % 4 === 0).map((l) => ({ l, h: halo(0.26, '#ff8a3d', A.g, 0) }));
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = V3(1, 1, 1), _p = V3(0, 0, 0), _c = new THREE.Color();
function setLumps(t) {   // growth: thin first layer on 'plates' (S2), the lumps pile up on 'piles … unevenly' (S3); tips react and grey on 'waste'
  const dead = prog(t, E.waste - 0.1, E.waste + 0.55), hot = win(t, E.waste - 0.15, E.waste + 0.75);
  LUMPS.forEach((l, i) => { const ta = l.u < 0.1 ? E.plates + 0.1 + l.u * 18 : E.piles - 0.15 + (l.u - 0.08) * 1.35; const k = prog(t, ta, ta + 0.3, outC);
    _p.set(l.x, l.y, l.z); _s.setScalar(Math.max(1e-4, l.r * k * (l.tip ? 1 - 0.12 * dead : 1))); _m4.compose(_p, _q, _s); LUMP.setMatrixAt(i, _m4);
    _c.copy(LIVE); if (l.tip) { _c.lerp(HOT, hot * 0.7); _c.lerp(DEAD, dead); } LUMP.setColorAt(i, _c); });
  LUMP.instanceMatrix.needsUpdate = true; LUMP.instanceColor.needsUpdate = true;
  TIPH.forEach(({ l, h }, i) => putS(h, l.x, l.y, l.z + 0.06, 0.55 * win(t, E.waste - 0.1 + 0.03 * i, E.waste + 0.7), 1));
}
// ions for cell A: 18 cross on 'Charging' and spread over the copper; 12 more land on the tallest lumps on 'piles'
const TALL = LUMPS.filter((l) => l.u > 0.85);
const ionA = A.dots.map((d, i) => { const first = i < 18; const tg = first ? { x: -0.66 + (i * 0.523) % 1.32, y: YC1 + 0.03 } : (() => { const l = TALL[(i * 7) % TALL.length]; return { x: l.x, y: l.y + 0.03 }; })();
  return { d, t0: first ? E.charging + 0.05 + i * 0.08 : E.piles - 0.3 + (i - 18) * 0.1, dur: first ? 0.75 : 0.6, tg }; });
// ions for cell B: cross on 'lithium lands' and land evenly on the growing flat layer
const SLABH = 0.24;
const ionB = B.dots.map((d, i) => ({ d, t0: E.lands - 0.3 + i * 0.03, dur: 0.6, tg: { x: -0.66 + (i % 10) * 0.1467, y: null } }));
function setIons(cell, ions, t, on) { ions.forEach((I) => { const u = clamp((t - I.t0) / I.dur); const moving = on && u > 0 && u < 1; const home = !on || u <= 0;
  const ty = I.tg.y ?? YC1 + 0.1 + SLABH * prog(t, E.lands - 0.05, E.dense + 0.1) + 0.02;
  if (home) { putS(I.d.s, I.d.x, I.d.y, ZF + 0.025, 1, 1); I.d.h.visible = false; return; }
  if (!moving) { I.d.s.visible = false; I.d.h.visible = false; return; }
  const e = ease(u); const x = lerp(I.d.x, I.tg.x, e), y = lerp(I.d.y, ty, e); putS(I.d.s, x, y, ZF + 0.04, 1, 1.05); putS(I.d.h, x, y, ZF + 0.03, 0.5, 1); }); }

// ------------------------------------------------------------------ cell B: BF4- anions (boron + 4 fluorines) settle on the copper first, then an even primer layer, then flat lithium
const bM = new THREE.MeshStandardMaterial({ color: '#ff9fcf', roughness: 0.4, emissive: '#7a1e4f', emissiveIntensity: 0.4 }), fM = new THREE.MeshStandardMaterial({ color: MINT, roughness: 0.4, emissive: '#0f6a3c', emissiveIntensity: 0.45 });
const TET = [V3(1, 1, 1), V3(1, -1, -1), V3(-1, 1, -1), V3(-1, -1, 1)].map((v) => v.normalize().multiplyScalar(0.04));
const MOLS = Array.from({ length: 36 }, (_, i) => { const c = i % 12, r = Math.floor(i / 12); const m = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.019, 14, 10), bM); m.add(b);
  TET.forEach((v) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.023, 14, 10), fM); f.position.copy(v); m.add(f); }); m.visible = false; B.g.add(m);
  const tx = -0.66 + c * 0.12 + (r % 2 ? 0.04 : 0), tz = 0.3 - r * 0.3;
  return { m, sx: tx + (rnd() * 2 - 1) * 0.12, sy: YC1 + 0.3 + rnd() * 0.55, tx, ty: YC1 + 0.048, tz, rx: rnd() * 6, ry: rnd() * 6, t0: E.grip - 0.1 + c * 0.045 + r * 0.06 }; });
const FILM = new THREE.Mesh((() => { const gg = new THREE.BoxGeometry(1, 0.1, CD - 0.04); gg.translate(0.5, 0, 0); return gg; })(), new THREE.MeshStandardMaterial({ color: MINT, emissive: '#1f9a5c', emissiveIntensity: 0.7, roughness: 0.3, transparent: true, opacity: 0.42, depthWrite: false }));
FILM.position.set(-CW / 2 + 0.01, YC1 + 0.052, 0); FILM.renderOrder = 7; B.g.add(FILM);
const ROLLER = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, CD - 0.02), new THREE.MeshBasicMaterial({ color: '#eafff2', transparent: true, opacity: 0.9 })); ROLLER.renderOrder = 7; B.g.add(ROLLER);
const ROLLH = halo(0.5, MINT, B.g, 0);
const SLAB = new THREE.Mesh((() => { const gg = new THREE.BoxGeometry(CW - 0.03, 1, CD - 0.03); gg.translate(0, 0.5, 0); return gg; })(), new THREE.MeshStandardMaterial({ color: '#e6ecff', roughness: 0.3, metalness: 0.15, emissive: '#56608a', emissiveIntensity: 0.45 }));
SLAB.position.set(0, YC1 + 0.1, 0); SLAB.castShadow = true; B.g.add(SLAB);
const CUB = halo(1.7, '#ffb52e', B.g, 0);

// ------------------------------------------------------------------ desk calendar (S4): page flips up to 14 DEC 2026
const CAL = new THREE.Group(); scene.add(CAL); CAL.position.set(-9, G, 2);
{ const base = card(1.9, 0.12, 1.0, '#2b2f7a', P.lav); base.position.y = 0.06; CAL.add(base);
  const hinge = new THREE.Group(); hinge.position.set(0, 0.12, 0.25); CAL.add(hinge); CAL.userData.hinge = hinge;
  const page = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.9, 0.03), [paper('#efecff'), paper('#efecff'), paper('#efecff'), paper('#efecff'), new THREE.MeshStandardMaterial({ roughness: 0.9, map: canvasTex(680, 760, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c4285a'; g.fillRect(0, 0, w, 190); g.fillStyle = '#ffffff'; g.font = '700 120px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DEC', w / 2, 100);
    g.fillStyle = '#14163a'; g.font = '700 380px "Space Grotesk"'; g.fillText('14', w / 2, 455); g.fillStyle = '#4a4f7a'; g.font = '700 70px "Space Grotesk"'; g.fillText('2026', w / 2, 690);
    g.fillStyle = '#20234f'; for (const x of [180, 500]) { g.beginPath(); g.arc(x, 30, 16, 0, Math.PI * 2); g.fill(); } }) }), paper('#d8d2ff')]);
  page.position.set(0, 0.95, 0); page.castShadow = true; hinge.add(page);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.9, 0.03), paper('#8d92c6')); back.position.set(0, 0.95, -0.35); back.rotation.x = -0.18; back.castShadow = true; CAL.add(back); }

// ------------------------------------------------------------------ capacity card (S8): two 1.29 Ah pouch cells after 100 cycles, standard = 1
const CHT = new THREE.Group(); scene.add(CHT); CHT.position.set(9, G, 2);
const PX = (px) => (px - 400) / 400, PY = (py) => 1.12 + (400 - py) / 400;
const UNIT = 0.32;   // card units per 1x of capacity
{ const back = new THREE.Mesh(new RoundedBoxGeometry(2.1, 2.1, 0.08, 2, 0.05), paper('#efecff')); back.position.y = 1.12; back.castShadow = true; CHT.add(back);
  const fc = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.0), new THREE.MeshStandardMaterial({ roughness: 0.9, map: canvasTex(800, 800, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.fillStyle = '#14163a'; g.font = '700 62px "Space Grotesk"'; g.fillText('CAPACITY LEFT', w / 2, 82);
    g.strokeStyle = '#14163a'; g.lineWidth = 6; g.beginPath(); g.moveTo(110, 652); g.lineTo(690, 652); g.stroke();
    g.fillStyle = '#14163a'; g.font = '700 40px "Space Grotesk"'; g.fillText('standard', 260, 702); g.fillText('LiBF4 added', 560, 702);
    g.fillStyle = '#4a4f7a'; g.font = '700 30px "Space Grotesk"'; g.fillText('1.29 Ah pouch cells · same test', w / 2, 760); }) }));
  fc.position.set(0, 1.12, 0.045); CHT.add(fc); }
const vbar = (col, emi) => { const geo = new THREE.BoxGeometry(0.4, 1, 0.08); geo.translate(0, 0.5, 0); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: emi, roughness: 0.5 })); m.castShadow = true; m.scale.y = 0.001; CHT.add(m); return m; };
const BAR_S = vbar(STEEL, 0.15), BAR_N = vbar(MINT, 0.35);
BAR_S.position.set(PX(260), PY(650), 0.09); BAR_N.position.set(PX(560), PY(650), 0.09);
function valPlane(text, col, wpx = 320, fs = 56) { const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx / 400, 0.19), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, map: canvasTex(wpx, 76, (g, w, h) => { g.fillStyle = col; g.font = `700 ${fs}px "Space Grotesk"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 3); }) })); m.renderOrder = 6; CHT.add(m); return m; }
const VS = valPlane('1×', '#3d4380'), VN = valPlane('2.6×', '#127a4a', 320, 66);
VS.position.set(PX(260), PY(650) + UNIT + 0.12, 0.12); VN.position.set(PX(560), PY(650) + 2.6 * UNIT + 0.13, 0.12);
// live cycle counter printed on the card
const cycC = document.createElement('canvas'); cycC.width = 520; cycC.height = 80; const cg = cycC.getContext('2d'); const cycTex = new THREE.CanvasTexture(cycC); cycTex.colorSpace = THREE.SRGBColorSpace;
const CYC = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.2), new THREE.MeshBasicMaterial({ map: cycTex, transparent: true })); CYC.position.set(0, PY(148), 0.05); CYC.renderOrder = 6; CHT.add(CYC);
let cycN = -1; function drawCyc(n) { if (n === cycN) return; cycN = n; cg.clearRect(0, 0, 520, 80); cg.fillStyle = n >= 100 ? '#c4285a' : '#4a4f7a'; cg.font = '700 50px "Space Grotesk"'; cg.textAlign = 'center'; cg.textBaseline = 'middle'; cg.fillText(`after ${n} cycles`, 260, 42); cycTex.needsUpdate = true; }

// ------------------------------------------------------------------ CTA sign (Media Diet identity only)
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const fc = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  fc.position.y = 0.38; fc.castShadow = true; const hinge = new THREE.Group(); hinge.add(fc); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 6.2);

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const FF = (pos, x, y) => pos.distanceTo(V3(x, y, ZF));   // focus on the cut face
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') { const p = L3([XA + 1.05, G + 1.5, 3.45], [XA + 0.98, G + 1.46, 3.3], u); return SH(p, V3(XA, G + 0.5, ZF * 0.4), 40, FF(p, XA, G + 0.3)); }
    const p = L3([XA, G + 1.6, 7.05], [XA, G + 1.58, 6.85], u); return SH(p, V3(XA, G + 1.25, ZF), 40, FF(p, XA, G + 0.4)); },
  S2: (t) => { const u = U('S2', t); const p = L3([XA + 2.3, G + 2.25, 5.7], [XA + 2.15, G + 2.2, 5.45], u); return SH(p, V3(XA, G + 1.18, 0.2), 40, FF(p, XA, G + 0.9)); },
  S3: (t) => { const u = U('S3', t); const p = L3([XA + 0.05, G + 0.78, 2.75], [XA + 0.05, G + 0.76, 2.55], u); return SH(p, V3(XA + 0.05, G + 0.53, ZF * 0.5), 40, FF(p, XA, G + 0.4)); },
  S4: (t) => { const u = U('S4', t); return SH(L3([-9, G + 1.2, 10.2], [-9, G + 1.18, 9.9], u), V3(-9, G + 0.86, 2), 40); },
  S5: (t) => { const u = U('S5', t); const p = L3([XB, G + 1.6, 6.6], [XB, G + 1.57, 6.3], u); return SH(p, V3(XB, G + 1.22, ZF), 40, FF(p, XB, G + 0.5)); },
  S6: (t) => { const u = U('S6', t); const p = L3([XB, G + 0.72, 2.95], [XB, G + 0.7, 2.75], u); return SH(p, V3(XB, G + 0.46, ZF * 0.5), 40, FF(p, XB, G + 0.3)); },
  S7: (t) => { const u = U('S7', t); const p = L3([0, G + 2.0, 9.9], [0, G + 1.96, 9.6], u); return SH(p, V3(0, G + 1.28, 0), 40, FF(p, 0, G + 0.6)); },
  S8: (t) => { const u = U('S8', t); return SH(L3([9, G + 1.25, 9.95], [9, G + 1.24, 9.7], u), V3(9, G + 1.08, 2), 40); },
  S9: (t) => { const u = U('S9', t); return SH(L3([0.08, 1.8, 12.8], [0.05, 2.0, 13.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame state
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const early = ['S1', 'S2', 'S3'].includes(id);
  VIS([B.g], !early); VIS([CAL], id === 'S4'); VIS([CHT], id === 'S8'); VIS([sign], id === 'S9');
  SLOT.visible = id === 'S1'; putS(SLOTH, 0, YC1 + 0.2, ZF + 0.05, id === 'S1' ? 0.22 : 0, 1);
  // cell A: ions and lumps
  setIons(A, ionA, t, !['S1'].includes(id)); setLumps(id === 'S1' ? 0 : t);
  // cell B: fresh copper lights on 'before'; anions appear on 'salt', settle on 'grip'; primer sweep on 'primer'; flat lithium on 'lands'
  putS(CUB, 0, YC1 + 0.05, ZF + 0.06, id === 'S5' ? 0.5 * prog(t, E.before - 0.15, E.before + 0.3) : 0, 1);
  const molOn = (id === 'S6' && t > E.salt - 0.15) || id === 'S7';
  MOLS.forEach((M, i) => { M.m.visible = molOn; if (!molOn) return; const a = prog(t, E.salt - 0.15 + 0.012 * i, E.salt + 0.25 + 0.012 * i, outBack); const d = prog(t, M.t0, M.t0 + 0.65, ease);
    M.m.position.set(lerp(M.sx, M.tx, d), lerp(M.sy, M.ty, d), lerp(M.tz * 0.6, M.tz, d)); M.m.rotation.set(M.rx * (1 - d), M.ry * (1 - d), 0); M.m.scale.setScalar(Math.max(0.001, a)); });
  const sw = id === 'S7' ? 1 : id === 'S6' ? prog(t, E.primer - 0.1, E.wall + 0.25, (x) => x) : 0;
  FILM.visible = sw > 0.005; FILM.scale.x = Math.max(0.001, (CW - 0.02) * sw);
  const rl = id === 'S6' && sw > 0.005 && sw < 0.999; ROLLER.visible = rl; ROLLER.position.set(-CW / 2 + 0.01 + (CW - 0.02) * sw, YC1 + 0.06, 0); putS(ROLLH, -CW / 2 + (CW - 0.02) * sw, YC1 + 0.06, ZF + 0.05, rl ? 0.6 : 0, 1);
  const sl = id === 'S7' ? prog(t, E.lands - 0.05, E.dense + 0.1) : 0; SLAB.visible = sl > 0.003; SLAB.scale.y = Math.max(0.001, SLABH * sl);
  setIons(B, ionB, t, id === 'S7');
  // calendar page flips up on 'December'
  CAL.userData.hinge.rotation.x = -Math.PI / 2 * (1 - clamp(prog(t, E.dec - 0.25, E.dec + 0.3, outBack), 0, 1.2));
  // capacity card: counter 0 → 100 on 'After 100 cycles', then the bars rise (standard on 'pouch cell', LiBF4 added on 'delivered … 2.6 times')
  if (id === 'S8') { drawCyc(Math.round(100 * prog(t, sh('S8').in + 0.05, E.cycles + 0.55, (x) => x)));
    BAR_S.scale.y = Math.max(0.001, UNIT * prog(t, E.pouch - 0.1, E.pouch + 0.5, ease)); VS.material.opacity = prog(t, E.pouch + 0.35, E.pouch + 0.6);
    BAR_N.scale.y = Math.max(0.001, 2.6 * UNIT * prog(t, E.delivered - 0.05, E.times + 0.6, ease)); VN.material.opacity = prog(t, E.times + 0.45, E.times + 0.75); }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = ['S3', 'S6'].includes(id) || (id === 'S1' && HOOKV === 'B') ? 0.0005 : 0.0007; bokeh.uniforms.maxblur.value = 0.006;
  const sgu = prog(t, E.sign, E.sign + 0.45, outBack); sign.userData.hinge.rotation.x = -Math.PI / 2 * (1 - clamp(sgu, 0, 1.2));
  return shot;
}

// ------------------------------------------------------------------ 2-D overlay: one large, brief label at a time (never in the caption band)
function chip(text, x, y, bg, o = {}) { og.save(); og.font = o.font || '700 30px "Space Grotesk"'; const w = og.measureText(text).width + 40, h = o.h || 52; const x0 = o.align === 'left' ? x : x - w / 2; og.globalAlpha = o.alpha ?? 1; og.fillStyle = bg; rr(og, x0, y - h / 2, w, h, h / 2); og.fill(); og.restore();
  otext(text, x0 + w / 2, y + (o.dy ?? 11), { font: o.font || '700 30px "Space Grotesk"', alpha: o.alpha ?? 1, shadow: 0, kind: o.kind || 'label', color: o.color }); }
function big(text, y, a, bg, o = {}) { if (a <= 0.01) return; let fs = o.size || 78; og.save(); og.font = `700 ${fs}px "Space Grotesk"`; const w = og.measureText(text).width; og.restore();
  if (w > 680) fs = Math.floor(fs * 680 / w); const yy = y + (1 - outC(clamp(a))) * 18;
  chip(text, o.x ?? 540, yy, bg, { font: `700 ${fs}px "Space Grotesk"`, h: Math.round(fs * 1.42), alpha: clamp(a), dy: Math.round(fs * 0.36), color: o.color }); }
const small = (text, a) => { if (a > 0.01) chip(text, 540, 1462, 'rgba(13,18,64,0.8)', { font: '700 25px "Space Grotesk"', h: 46, alpha: a, dy: 9 }); };
const C = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', amber: 'rgba(176,112,0,0.95)', rose: 'rgba(176,40,90,0.95)', hot: 'rgba(196,78,20,0.95)', pink: 'rgba(190,36,120,0.95)', copper: 'rgba(170,82,30,0.95)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,6,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · cell cross-section, not to scale', 1);
  if (id === 'S2') { big('first charge', 1370, win(t, E.charging - 0.1, E.plates + 0.35), C.violet, { size: 80 }); big('lithium plates onto copper', 1370, prog(t, E.plates + 0.35, E.plates + 0.55), C.copper, { size: 70 });
    small('copper foil = current collector · illustration', prog(t, 2.2, 2.5)); }
  if (id === 'S3') { big('uneven lumps', 1370, win(t, E.piles - 0.1, E.lumps - 0.05), C.violet, { size: 80 }); big('lumps react · lithium lost', 1370, prog(t, E.lumps - 0.05, E.lumps + 0.15), C.hot, { size: 70 });
    small('KAIST: uneven lithium reacts with the electrolyte', prog(t, 4.55, 4.85)); }
  if (id === 'S4') { big('14 Dec 2026', 1370, win(t, E.dec - 0.1, E.korean - 0.1), C.rose, { size: 80 }); big('KAIST · South Korea', 1370, prog(t, E.korean - 0.1, E.korean + 0.15), C.violet, { size: 76 });
    small('KAIST release, 14 Dec 2026 · Nature Communications', prog(t, 7.9, 8.2)); }
  if (id === 'S5') { big('before the first charge', 1370, prog(t, E.before - 0.15, E.before + 0.1), C.amber, { size: 72 });
    small('illustration · bare copper, cathode still full', prog(t, 11.0, 11.3)); }
  if (id === 'S6') { big('LiBF4 salt added', 1370, win(t, E.salt - 0.1, E.grip - 0.1), C.pink, { size: 78 }); big('its anions grip copper first', 1370, win(t, E.grip - 0.1, E.primer - 0.1), C.green, { size: 68 });
    big('an even primer layer', 1370, prog(t, E.primer - 0.1, E.primer + 0.15), C.teal, { size: 74 }); small('KAIST: BF4 anions coat Cu before the first charge', prog(t, 13.05, 13.35)); }
  if (id === 'S7') { big('flat and dense', 1370, prog(t, E.flat - 0.15, E.flat + 0.1), C.teal, { size: 82 }); small('left: standard · right: LiBF4 added · illustration', prog(t, 17.45, 17.75)); }
  if (id === 'S8') { big('100 cycles', 1370, win(t, E.cycles - 0.1, E.delivered - 0.1), C.violet, { size: 80 }); big('2.6× the capacity', 1370, prog(t, E.delivered - 0.1, E.delivered + 0.15), C.green, { size: 80 });
    small('KAIST: 160% more discharge capacity, 1.5 g/Ah', prog(t, 19.5, 19.8)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
