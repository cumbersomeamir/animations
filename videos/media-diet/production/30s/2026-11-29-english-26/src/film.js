// Media Diet · 30 s English episode 26 — "Fourteen hundred tonnes. Five centimeters to spare." ITER's seventh tokamak sector module
// (landed 26 Nov 2026; ITER Newsline "A tight squeeze"): a 40° wedge lowered between two installed wedges with a 140 mm radial offset
// (gap gained per side = 140 mm × sin 20° ≈ 48 mm), stops to damp a 10–15 mm swing, then in-pit tables to ±0.5 mm. Style recipe:
// LAYERED TECH CUTAWAY (context/11), renderer core unchanged from the accepted english-12…25 builds. New setting: a paper tokamak pit.
// Proportions, crane rig and the ×10 offset are illustrative. Deterministic: window.render(f).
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
  if (c.hook) { og.save(); og.font = '700 100px "Space Grotesk"'; const hw = Math.max(...c.lines.map((l) => og.measureText(l).width)); og.restore(); const hf = hw > 690 ? Math.floor(100 * 690 / hw) : 100;   // the hook question, full size from frame 0
    const gr0 = og.createLinearGradient(0, 270, 0, 590); gr0.addColorStop(0, 'rgba(4,6,30,0)'); gr0.addColorStop(0.3, 'rgba(4,6,30,0.55)'); gr0.addColorStop(0.75, 'rgba(4,6,30,0.55)'); gr0.addColorStop(1, 'rgba(4,6,30,0)'); og.fillStyle = gr0; og.fillRect(0, 270, W, 320);
    c.lines.forEach((l, i) => otext(l, 540, 412 + i * Math.round(hf * 1.02), { kind: 'caption', font: `700 ${hf}px "Space Grotesk"`, color: i ? '#f6f4ff' : '#ffd23f', shadow: 18 })); return; }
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
const fill = new THREE.DirectionalLight('#ffe6cc', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const CYAN = '#2addfa', GREEN = '#3ddc84', AMBER = '#ffb21f', GOLD = '#ffd23f', RED = '#ff4d6d';
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const smooth = (u) => u * u * (3 - 2 * u);
const HALF = Math.PI / 9;                // 20° half-angle of a 40° sector
const R1 = 0.36, R2 = 1.02, MH = 1.45;   // module plan radii and height (illustrative proportions)
const PITY = DESK + 0.02;                // pit floor
const OFFX = 10;                         // offset exaggeration factor (14 cm shown ×10)
const SC = 0.1;                          // scene units per metre for the offset (illustrative: 1 unit ≈ 10 m)

// ------------------------------------------------------------------ the pit: cryostat wall with piping, central solenoid, floor ring
const pit = new THREE.Group(); scene.add(pit);
{ const wall = new THREE.Mesh(new THREE.CylinderGeometry(1.34, 1.34, 0.95, 72, 1, true, Math.PI * 0.306, Math.PI * 1.389), paper('#c9c2e6', { side: THREE.DoubleSide })); wall.position.y = PITY + 0.475; wall.receiveShadow = true; pit.add(wall);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.34, 72), paper('#1b2170')); floor.rotation.x = -Math.PI / 2; floor.position.y = PITY + 0.002; floor.receiveShadow = true; pit.add(floor);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.34, 1.62, 72), paper('#2a3088')); ring.rotation.x = -Math.PI / 2; ring.position.y = PITY + 0.95; pit.add(ring); ring.visible = false;
  const cs = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.7, 40), paper('#3aa0c8')); cs.position.y = PITY + 0.85; cs.castShadow = true; pit.add(cs);
  for (let k = 0; k < 6; k++) { const band = new THREE.Mesh(new THREE.CylinderGeometry(0.226, 0.226, 0.04, 40), paper('#1f5f86')); band.position.y = PITY + 0.15 + k * 0.28; pit.add(band); } }

// ------------------------------------------------------------------ a sector module: 40° annular-sector vacuum-vessel block + thermal shield cap + two D-shaped toroidal-field coils
function dCurve(rIn, rOut, h) { const pts = []; const cx = rIn, half = h / 2, a = rOut - rIn;
  for (let i = 0; i <= 12; i++) pts.push(V3(rIn, -half + (h * i) / 12, 0));
  for (let i = 1; i < 36; i++) { const th = Math.PI / 2 - (Math.PI * i) / 36; pts.push(V3(cx + a * Math.cos(th), half * Math.sin(th), 0)); }
  return new THREE.CatmullRomCurve3(pts, true); }
function makeModule(colMain = '#a99ff0', coil = '#2a6fd0') {
  const g = new THREE.Group(); scene.add(g); const body = new THREE.Group(); g.add(body);
  const s = new THREE.Shape(); s.absarc(0, 0, R2, -HALF, HALF, false); s.absarc(0, 0, R1, HALF, -HALF, true); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: MH, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 24 });
  geo.rotateX(-Math.PI / 2); geo.rotateY(-Math.PI / 2);   // plan in x–z, height up; sector centred on +z
  const vv = new THREE.Mesh(geo, [paper(colMain), paper('#8b81d8')]); vv.castShadow = vv.receiveShadow = true; body.add(vv);
  const capS = new THREE.Shape(); capS.absarc(0, 0, R2 - 0.04, -HALF + 0.03, HALF - 0.03, false); capS.absarc(0, 0, R1 + 0.06, HALF - 0.03, -HALF + 0.03, true); capS.closePath();
  const cap = new THREE.Mesh(new THREE.ExtrudeGeometry(capS, { depth: 0.03, bevelEnabled: false, curveSegments: 24 }), paper('#d8d4ea')); cap.geometry.rotateX(-Math.PI / 2); cap.geometry.rotateY(-Math.PI / 2); cap.position.y = MH + 0.012; cap.castShadow = true; body.add(cap);
  [-0.55, 0.55].forEach((f) => { const tube = new THREE.Mesh(new THREE.TubeGeometry(dCurve(R1 + 0.02, R2 - 0.02, MH * 0.92), 120, 0.022, 8, true), paper(coil)); tube.rotation.y = -Math.PI / 2 + f * HALF; tube.position.y = MH / 2; tube.castShadow = true; body.add(tube); });
  return { g, body }; }
const SLOTS = Array.from({ length: 9 }, (_, k) => k * 2 * HALF);   // slot 0 = the gap being filled (centred on +z)
const installed = [1, 2, 3, 6, 7, 8].map((k) => { const M = makeModule(); M.g.position.set(0, PITY, 0); M.g.rotation.y = SLOTS[k]; return M; });
const mod = makeModule('#c4b8ff', '#2addfa');   // the seventh module (sector module #9)
const gapGlow = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(R2 - R1 + 0.06, 0.3), glowMat(CYAN, 0)); scene.add(m); m.userData.s = s; return m; });

// ------------------------------------------------------------------ crane: hall girder, trolley, lifting beam and four cables
const crane = new THREE.Group(); scene.add(crane);
const girder = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 0.22), paper('#e0b43a')); girder.position.y = 3.6; girder.castShadow = true; crane.add(girder);
const girder2 = girder.clone(); girder2.position.z = 0.5; crane.add(girder2);
const trolley = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.2, 0.8, 2, 0.03), paper('#f0c64a')); trolley.position.y = 3.45; trolley.castShadow = true; crane.add(trolley);
const beam = new THREE.Mesh(new RoundedBoxGeometry(0.85, 0.07, 0.3, 2, 0.02), paper('#e0b43a')); beam.castShadow = true; scene.add(beam);
const cables = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1, 6), paper('#2b2f5e')); scene.add(m); return m; });
const hook = Array.from({ length: 2 }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), paper('#2b2f5e')); scene.add(m); return m; });
function seg(m, a, b) { const d = b.clone().sub(a); const L = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); m.scale.set(1, L, 1); }

// ------------------------------------------------------------------ geometry overlay (plan): radial lines converging on the centre, offset arrow, TIPI tables
const rayMat = glowMat(GOLD, 0.0); rayMat.depthTest = false; const rays = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 1.5), rayMat); m.renderOrder = 8; scene.add(m); m.userData.s = s; return m; });
const centreDot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), glowMat(GOLD, 0)); scene.add(centreDot);
const aOff = makeArrow(GOLD, 0.022), aSwing = makeArrow(AMBER, 0.02), aSwing2 = makeArrow(AMBER, 0.02), aNudge = makeArrow(GREEN, 0.024);
const tipi = [-1, 1].map((s) => { const t = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.05, 0.12, 2, 0.015), paper('#3ddc84')); t.castShadow = true; scene.add(t); t.userData.s = s; return t; });

// ------------------------------------------------------------------ CTA sign (Media Diet identity only)
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const face = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  face.position.y = 0.38; face.castShadow = true; const hinge = new THREE.Group(); hinge.add(face); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 2.2);

// ------------------------------------------------------------------ the lift (module state over time): height above the floor, radial offset, sway
function liftState(t) {
  let y = 2.0, off = 0.14 * OFFX * SC, sway = 0, rot = 0;
  if (t < E.align) { rot = -0.22 * (1 - smooth(clamp((t - 6.9) / (E.align - 6.9)))); y = 2.0; }
  if (t >= E.align) { y = lerp(2.0, 0.0, smooth(clamp((t - E.descend) / (E.land - E.descend)))); }
  if (t < E.offset) off = 0.14 * OFFX * SC * smooth(clamp((t - (E.offset - 1.2)) / 1.2));
  if (t > E.swing0 && t < E.land) { const k = (t - E.swing0); const damp = t > E.pause ? Math.exp(-(t - E.pause) * 2.2) : 1; sway = 0.018 * Math.sin(k * 2 * Math.PI / 1.6) * damp; }
  if (t >= E.nudge) off = 0.14 * OFFX * SC * (1 - smooth(clamp((t - E.nudge) / 1.6)));
  return { y, off, sway, rot }; }

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const SHOTS = {
  S1: (t) => { const u = U('S1', t); return SH(L3([1.25, PITY + 2.45, 5.2], [1.18, PITY + 2.43, 5.05], u), V3(0.05, PITY + 1.95, 0.5), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3([3.1, PITY + 3.7, 4.0], [2.95, PITY + 3.6, 3.85], u), V3(0.0, PITY + 1.45, 0.1), 40); },
  S3: (t) => { const u = U('S3', t); return SH(L3([0.0, PITY + 6.6, 2.4], [0.0, PITY + 6.4, 2.3], u), V3(0.0, PITY + 0.6, 0.12), 40); },
  S4: (t) => { const u = U('S4', t); return SH(L3([0.0, PITY + 6.9, 1.5], [0.0, PITY + 6.8, 1.45], u), V3(0.0, PITY, 0.12), 40); },
  S5: (t) => { const u = U('S5', t); return SH(L3([0.0, PITY + 4.3, 2.0], [0.0, PITY + 4.1, 1.95], u), V3(0.0, PITY + 0.7, 0.62), 40); },
  S6: (t) => { const u = U('S6', t); return SH(L3([1.55, PITY + 1.95, 3.7], [1.5, PITY + 1.93, 3.6], u), V3(0.05, PITY + 1.75, 0.55), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([1.3, PITY + 2.7, 3.6], [1.25, PITY + 2.6, 3.5], u), V3(0.0, PITY + 0.75, 0.45), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([-2.0, PITY + 5.6, 3.6], [-2.1, PITY + 5.7, 3.7], u), V3(0.0, PITY + 0.35, 0.0), 40); },
  S9: (t) => { const u = U('S9', t); return SH(L3([0.0, PITY + 4.0, 2.3], [0.0, PITY + 3.95, 2.25], u), V3(0.0, PITY + 0.7, 0.62), 40); },
  S10: (t) => { const u = U('S10', t); return SH(L3([0.3, 1.75, 7.4], [0.25, 1.95, 7.8], u), L3([0, 0.85, 1.4], [0, 0.9, 1.35], u), 42); },
};

// ------------------------------------------------------------------ per-frame update
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  sign.visible = id === 'S10'; [aOff, aSwing, aSwing2, aNudge].forEach((a) => (a.visible = false)); rays.forEach((r) => (r.visible = false)); centreDot.visible = false;
  const L = liftState(t); const dir = V3(Math.sin(0), 0, Math.cos(0));   // slot 0 points along +z
  mod.g.position.set(dir.x * L.off + L.sway, PITY + L.y, dir.z * L.off); mod.g.rotation.set(0, L.rot, 0);
  const topY = PITY + L.y + MH + 0.05; const bx = mod.g.position.x, bz = mod.g.position.z + 0.68;
  beam.position.set(bx, topY + 0.35, bz); const trolleyP = V3(bx * 0.5, 3.35, bz); trolley.position.set(bx * 0.5, 3.45, bz); girder.position.z = bz - 0.25; girder2.position.z = bz + 0.25;
  const corners = [[-0.3, -0.1], [0.3, -0.1], [-0.3, 0.1], [0.3, 0.1]]; cables.forEach((c, i) => seg(c, V3(bx + corners[i][0], topY, bz + corners[i][1] * 3), V3(bx + corners[i][0] * 0.9, topY + 0.35, bz + corners[i][1])));
  hook.forEach((h, i) => seg(h, V3(bx + (i ? 0.08 : -0.08), topY + 0.38, bz), V3(trolleyP.x + (i ? 0.08 : -0.08), 3.35, bz)));
  const showCrane = !['S8', 'S9', 'S10'].includes(id) && L.y > 0.001; [beam, ...cables].forEach((o) => (o.visible = showCrane && id !== 'S4' && id !== 'S5')); [crane, ...hook].forEach((o) => (o.visible = showCrane && !['S3', 'S4', 'S5'].includes(id)));
  // gap glow on both sides while the module is in or near the slot
  const inSlot = true; const gOn = ['S5', 'S6', 'S7'].includes(id) ? 1 : 0;
  gapGlow.forEach((m) => { const s = m.userData.s; const a = s * HALF; const gap = L.off * Math.sin(HALF);
    m.visible = gOn > 0 && inSlot; m.material.opacity = 0.75 * gOn * (0.8 + 0.2 * Math.sin(t * 6));
    const rm = (R1 + R2) / 2 + L.off / 2; m.position.set(Math.sin(a) * rm - Math.cos(a) * s * (gap / 2 + 0.003), PITY + MH - 0.15, Math.cos(a) * rm + Math.sin(a) * s * (gap / 2 + 0.003));
    m.rotation.set(0, a - Math.PI / 2, 0); m.scale.set(1, 1, 1); m.material.opacity *= clamp(L.off / (0.14 * OFFX * SC)); });
  if (id === 'S4' || id === 'S5') { const on = id === 'S4' ? prog(t, E.rays, E.rays + 0.5) : 1; rays.forEach((r) => { const a = r.userData.s * HALF; r.visible = true; r.position.set(Math.sin(a) * 0.75, PITY + MH + 0.06, Math.cos(a) * 0.75); r.rotation.set(0, a, 0); }); rayMat.opacity = 0.95 * on;
    centreDot.visible = true; centreDot.material.depthTest = false; centreDot.renderOrder = 8; centreDot.position.set(0, PITY + MH + 0.06, 0); centreDot.material.opacity = 0.9 * on; }
  if (id === 'S5') { const k = prog(t, E.offset - 1.2, E.offset); setArrow(aOff, V3(0, PITY + MH + 0.12, R2 - 0.02), V3(0, 0, 1), 0.06 + 0.22 * k, 1); }
  if (id === 'S6') { const amp = Math.abs(L.sway) > 0.002 ? 1 : 0.4; setArrow(aSwing, V3(mod.g.position.x + 0.05, PITY + L.y + MH * 0.3, R2 + 0.2), V3(1, 0, 0), 0.18 * amp, 1); setArrow(aSwing2, V3(mod.g.position.x - 0.05, PITY + L.y + MH * 0.3, R2 + 0.2), V3(-1, 0, 0), 0.18 * amp, 1); }
  tipi.forEach((tp) => { tp.visible = id === 'S9'; tp.position.set(tp.userData.s * 0.25 + mod.g.position.x, PITY + 0.03, mod.g.position.z + 0.75); });
  if (id === 'S9') setArrow(aNudge, V3(0, PITY + MH + 0.15, mod.g.position.z + R2 + 0.25), V3(0, 0, -1), 0.3 * (1 - prog(t, E.nudge + 1.6, E.nudge + 2.2)), 1);
  const cam = SHOTS[id](t);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look);
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' ? 0.0014 : 0.0006; bokeh.uniforms.maxblur.value = id === 'S1' ? 0.008 : 0.005;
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
const small = (text, a) => chip(text, 540, 1462, 'rgba(13,18,64,0.78)', { font: '700 25px "Space Grotesk"', h: 46, alpha: a, dy: 9 });
const C = { teal: 'rgba(18,122,143,0.94)', red: 'rgba(196,40,74,0.94)', gold: 'rgba(176,112,0,0.95)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 520, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.45)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · ITER tokamak pit, 26 Nov 2026', 1);
  if (id === 'S2') { big('7th of 9 sector modules', 1370, prog(t, E.labMod, E.labMod + 0.25), C.violet, { size: 66 }); small('ITER · module #9 · 16 m tall · landed 26 Nov 2026', prog(t, 3.5, 3.8)); }
  if (id === 'S3') big('a wedge into a wedge', 1370, prog(t, E.labWedge, E.labWedge + 0.25), C.gold, { size: 70 });
  if (id === 'S4') big('slices narrow inward', 1370, prog(t, E.rays, E.rays + 0.25), C.gold, { size: 70 });
  if (id === 'S5') { big('14 cm out → ≈ 5 cm each side', 1370, prog(t, E.labOff, E.labOff + 0.25), C.teal, { size: 62 }); small('geometry: 14 cm × sin 20° ≈ 4.8 cm · offset shown ×10', prog(t, E.offset - 0.6, E.offset - 0.3)); }
  if (id === 'S6') { big('swing: 10–15 mm', 1370, prog(t, E.labSwing, E.labSwing + 0.25), C.gold, { size: 74 }); small('4-hour descent with stops to damp the sway', prog(t, 16.7, 17.0)); }
  if (id === 'S7') big('never below 3 cm', 1370, prog(t, E.lab3, E.lab3 + 0.25), C.green, { size: 76 });
  if (id === 'S8') big('7 of 9 in place · 280°', 1370, prog(t, 21.5, 21.75), C.violet, { size: 70 });
  if (id === 'S9') { big('within 0.5 mm', 1370, prog(t, E.labHalf, E.labHalf + 0.25), C.green, { size: 78 }); small('in-pit tables slide it the last 14 cm inward', prog(t, 23.1, 23.4)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
