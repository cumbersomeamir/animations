// Media Diet · 30 s English episode 37 — "Bendy beats stiff." University of Michigan engineers (L. Silwal, N. Karani, A. Sareen) tested a small
// wave-assisted flapping foil (NACA0030 head + 44 mm tail, 77 mm chord) heaving in a still-water channel with a rigid tail, a fully flexible
// neoprene tail and a mid-flexible tail (Journal of Fluids Engineering, e70004, published online 27 Nov 2026, DOI 10.1002/jofe.70004, CC BY 4.0;
// preprint arXiv:2608.06561, 6 Aug 2026; reported by New Atlas, 12 Dec 2026). Abstract: the fully flexible tail "consistently achieves higher
// thrust to power ratios" (up to ~164 %) across all conditions, attributed to "enhanced jet persistence and increased streamwise vortex spacing";
// the mid-flexible tail gives up to ~66 % more thrust at the largest heave frequency and amplitude. Preprint: rigid-tail wake = closely spaced
// vortices that interact and decay within about one chord; fully flexible = wider vortex spacing, jet sustained longer. Funding: US ONR.
// Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core as english-29…36. Robot boat, sea slice, lab channels, wake swirls and bar card
// are generic illustrations, not to scale (no university, journal or vendor artwork). Frame-zero candidates: A = robot boat on a wave with bent
// soft fins / ?hook=B = macro on one soft fin and its swirl wake. Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'A';   // frame-zero candidates: A (robot boat on a wave, soft fins bent) / B (macro on one soft lab fin + swirl wake)
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const front = new THREE.DirectionalLight('#fff1e0', 0.55); front.position.set(-3, 4, 10); scene.add(front);
const G = DESK + 0.03;
const CY = '#2addfa', GOLD = '#ffd23f', ORANGE = '#ff7a3d', RED = '#ff3b5c', MAG = '#fe4092', GREEN = '#3ddc84', STEEL = '#7d84c4';
const win = (t, a, b) => prog(t, a, a + 0.25) * (1 - prog(t, b - 0.2, b));
const dotTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function spr(w, col, parent, top = false) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: col, transparent: true, depthWrite: false, depthTest: !top })); s.scale.set(w, w, 1); s.userData.w = w; s.renderOrder = top ? 8 : 6; s.visible = false; parent.add(s); return s; }
function putS(s, x, y, z, a = 1, k = 1) { s.visible = a > 0.01 && k > 0.01; if (!s.visible) return; s.position.set(x, y, z); s.material.opacity = clamp(a); s.scale.set(s.userData.w * k, s.userData.w * k, 1); }
// wake swirl (two-arm spiral) — rotation sign shows the spin direction
const swirlTex = canvasTex(256, 256, (g) => { g.translate(128, 128); g.lineCap = 'round'; g.strokeStyle = '#ffffff';
  for (let arm = 0; arm < 2; arm++) { g.save(); g.rotate(arm * Math.PI); g.lineWidth = 15; g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 1.55, r = 16 + i * 2.15; const x = r * Math.cos(a), y = r * Math.sin(a); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); g.restore(); }
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 13, 0, Math.PI * 2); g.fill(); });
function swirl(w, col, parent) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: swirlTex, color: col, transparent: true, depthWrite: false })); s.scale.set(w, w, 1); s.userData.w = w; s.renderOrder = 6; s.visible = false; parent.add(s); return s; }
function edgeFrame(parent, X, Y, Z, th, mat) { const segs = [];
  for (const sy of [-1, 1]) for (const sz of [-1, 1]) segs.push([[0, sy * Y / 2, sz * Z / 2], [X + th, th, th]]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) segs.push([[sx * X / 2, 0, sz * Z / 2], [th, Y + th, th]]);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) segs.push([[sx * X / 2, sy * Y / 2, 0], [th, th, Z + th]]);
  segs.forEach(([p, s]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...s), mat); m.position.set(...p); m.renderOrder = 3; parent.add(m); }); }
const glassM = new THREE.MeshBasicMaterial({ color: '#bfe9ff', transparent: true, opacity: 0.6, depthWrite: false });

// ------------------------------------------------------------------ water blocks (top vertices follow a wave function)
function waterBox(w, h, d, segs = 72) {
  const geo = new THREE.BoxGeometry(w, h, d, segs, 1, 1); geo.translate(0, h / 2, 0);
  const side = new THREE.MeshStandardMaterial({ color: '#1b62b8', transparent: true, opacity: 0.38, roughness: 0.2, depthWrite: false, side: THREE.DoubleSide });
  const top = new THREE.MeshStandardMaterial({ color: '#7fd6f7', emissive: '#2a8fc8', emissiveIntensity: 0.25, transparent: true, opacity: 0.5, roughness: 0.15, depthWrite: false, side: THREE.DoubleSide });
  const m = new THREE.Mesh(geo, [side, side, top, side, side, side]); m.renderOrder = 1;
  return { m, geo, base: Float32Array.from(geo.attributes.position.array), h };
}
function setWater(wb, fn) { const p = wb.geo.attributes.position; for (let i = 0; i < p.count; i++) { if (wb.base[3 * i + 1] > wb.h - 1e-4) p.array[3 * i + 1] = wb.h + fn(wb.base[3 * i]); } p.needsUpdate = true; wb.geo.computeVertexNormals(); }

// ------------------------------------------------------------------ flapping fin: NACA-style head + tail plate (tail bends: y += amp·s²); leading edge at x = 0, tail toward −x
function naca(t = 0.3) { const pts = []; const N = 18; for (let i = 0; i <= N; i++) { const xc = (1 - Math.cos(Math.PI * i / N)) / 2; pts.push([xc, 5 * t * (0.2969 * Math.sqrt(xc) - 0.126 * xc - 0.3516 * xc * xc + 0.2843 * xc ** 3 - 0.1036 * xc ** 4)]); } return pts; }
function makeFin(c, span, tailCol, parent) {
  const ch = 0.43 * c, tl = 0.57 * c; const g = new THREE.Group(); parent.add(g);
  const P2 = naca(); const shp = new THREE.Shape(); shp.moveTo(0, 0); P2.forEach(([x, y]) => shp.lineTo(-x * ch, y * ch)); for (let i = P2.length - 1; i >= 0; i--) shp.lineTo(-P2[i][0] * ch, -P2[i][1] * ch);
  const hg = new THREE.ExtrudeGeometry(shp, { depth: span, bevelEnabled: false, curveSegments: 6 }); hg.translate(0, 0, -span / 2);
  const head = new THREE.Mesh(hg, paper('#eceaff')); head.castShadow = true; g.add(head);
  const x0 = -0.9 * ch; const tg = new THREE.BoxGeometry(tl, 0.03 * c, span * 0.96, 24, 1, 1); tg.translate(x0 - tl / 2, 0, 0);
  const tm = new THREE.MeshStandardMaterial({ color: tailCol, roughness: 0.55, side: THREE.DoubleSide, emissive: tailCol, emissiveIntensity: 0.3 });
  const tail = new THREE.Mesh(tg, tm); tail.castShadow = true; g.add(tail);
  return { g, tail, tm, tg, tb: Float32Array.from(tg.attributes.position.array), x0, tl, c, ch, amp: 0 };
}
function bendFin(f, amp) { if (Math.abs(amp - f.amp) < 1e-6) return; f.amp = amp; const p = f.tg.attributes.position;
  for (let i = 0; i < p.count; i++) { const s = clamp((f.x0 - f.tb[3 * i]) / f.tl); p.array[3 * i + 1] = f.tb[3 * i + 1] + amp * s * s; } p.needsUpdate = true; f.tg.computeVertexNormals(); }
const setTail = (f, col) => { f.tm.color.set(col); f.tm.emissive.set(col); };

// ------------------------------------------------------------------ sea slice + generic wave-powered robot boat (illustrative; not any vendor's design)
const SX = 1.6, SW = 3.4, SD = 1.3, SWH = 1.55;
const SEA = new THREE.Group(); SEA.position.set(SX, G, 0); scene.add(SEA);
{ const pl = card(SW + 0.12, 0.06, SD + 0.12, '#2b2f7a', P.lav); pl.position.y = 0.03; SEA.add(pl);
  const bed = new THREE.Mesh(new THREE.BoxGeometry(SW, 0.1, SD), paper('#163a78')); bed.position.y = 0.11; bed.receiveShadow = true; SEA.add(bed); }
const SWB = waterBox(SW, SWH, SD, 96); SWB.m.position.y = 0.06; SEA.add(SWB.m);
const SEA_Y = G + 0.06 + SWH, BOFF = 0.02;   // BOFF: hull waterline offset
const WAMP = 0.12, WK = 2 * Math.PI / 3.0, WW = 2 * Math.PI * 0.62, WPH = 0.0;
const waveY = (x, t) => WAMP * Math.sin(WK * x - WW * t + WPH);
const KELP = [   // static seabed plants (scale cue; no ambient sway)
[-1.45, -0.3, 0.5], [-1.05, 0.3, 0.42], [1.1, -0.28, 0.46], [1.45, 0.32, 0.55]].map(([x, z, h], i) => { const g = new THREE.Group(); g.position.set(x, 0.16, z); SEA.add(g);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.03, h, 8), paper('#2fae74')); m.position.y = h / 2; g.add(m);
  for (let k = 0; k < 3; k++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 6), paper('#39c486')); lf.scale.set(0.6, 1.4, 0.25); lf.position.set((k % 2 ? 0.04 : -0.04), h * (0.35 + 0.25 * k), 0); lf.rotation.z = k % 2 ? -0.6 : 0.6; g.add(lf); } return g; });
const panelTex = canvasTex(512, 160, (g, w, h) => { g.fillStyle = '#1c2a78'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(42,221,250,0.55)'; g.lineWidth = 3;
  for (let x = 0; x <= w; x += 42.7) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 53.3) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#c9c6dc'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); });
function makeBoat() {
  const root = new THREE.Group(); scene.add(root);
  const hs = new THREE.Shape(); hs.moveTo(-0.74, 0.13); hs.lineTo(0.6, 0.13); hs.quadraticCurveTo(0.86, 0.14, 0.92, 0.22); hs.quadraticCurveTo(0.8, -0.06, 0.5, -0.12); hs.lineTo(-0.6, -0.12); hs.quadraticCurveTo(-0.74, -0.1, -0.76, 0.02); hs.closePath();
  const hg = new THREE.ExtrudeGeometry(hs, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2, curveSegments: 10 }); hg.translate(0, 0, -0.17);
  const hull = new THREE.Mesh(hg, [paper('#f3f1ff'), paper('#cfc9f2')]); hull.castShadow = true; root.add(hull);
  const band = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.035, 0.405), paper(GOLD)); band.position.set(-0.08, 0.05, 0); root.add(band);
  const pm = new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.4, metalness: 0.2 }); const ed = paper('#c9c6dc');
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.03, 0.3), [ed, ed, pm, ed, ed, ed]); deck.position.set(-0.1, 0.165, 0); deck.castShadow = true; root.add(deck);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.32, 10), paper('#c9c6dc')); mast.position.set(-0.32, 0.32, 0); root.add(mast);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), new THREE.MeshStandardMaterial({ color: GOLD, emissive: GOLD, emissiveIntensity: 0.9 })); lamp.position.set(-0.32, 0.5, 0); root.add(lamp);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 8), paper('#c9c6dc')); ant.position.set(0.24, 0.28, 0.08); root.add(ant);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.065, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#1d2260', roughness: 0.2, metalness: 0.3 })); dome.position.set(0.56, 0.15, 0); root.add(dome);
  const le = [0.54, -0.36], fins = [];
  le.forEach((x) => { const st = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.6, 0.05), paper('#c9c6dc')); st.position.set(x - 0.1, -0.38, 0); st.castShadow = true; root.add(st);
    const f = makeFin(0.5, 0.6, STEEL, root); f.g.position.set(x, -0.68, 0); fins.push(f); });
  return { root, fins, le };
}
const BOAT = makeBoat();
const boatPose = (t) => ({ y: 0.5 * (waveY(-0.4, t) + waveY(0.4, t)), p: 0.85 * Math.atan2(waveY(0.6, t) - waveY(-0.6, t), 1.2) });
const finY = (t, xl) => { const b = boatPose(t); return b.y + xl * Math.sin(b.p); };
const boatTip = (t, xl) => clamp(-0.32 * (finY(t + 0.02, xl) - finY(t - 0.02, xl)) / 0.04, -0.12, 0.12);
const FA = [0, 1].map(() => makeArrow(GREEN, 0.027)), BAU = makeArrow(GOLD, 0.026), BAD = makeArrow(GOLD, 0.026);
const BV = [0, 1].map(() => Array.from({ length: 4 }, (_, i) => swirl(0.11, i % 2 ? MAG : CY, scene)));
function boatWake(i, t, on) { const f = BOAT.fins[i], xl = BOAT.le[i], half = Math.PI / WW, ym = SEA_Y + BOFF - 0.68;
  const nNow = Math.floor(t / half - 0.5);
  BV[i].forEach((s, k) => { const n = nNow - k, tn = (n + 0.5) * half, age = t - tn; if (!on || age < 0) { s.visible = false; return; }
    const b = boatPose(tn), lx = xl + f.x0 - f.tl, ly = -0.68 + boatTip(tn, xl); const x0 = SX + lx * Math.cos(b.p) - ly * Math.sin(b.p), y0 = SEA_Y + BOFF + b.y + lx * Math.sin(b.p) + ly * Math.cos(b.p);
    const sg = ((n % 2) + 2) % 2 ? -1 : 1; putS(s, x0 - 0.04 - 0.42 * age, ym + (y0 - ym) * Math.exp(-age / 1.4) + sg * 0.025, 0.05, prog(age, 0, 0.15) * (1 - prog(age, 1.6, 2.2)), 0.75 + 0.25 * prog(age, 0, 0.3)); s.material.rotation = sg * 5 * age; }); }

// ------------------------------------------------------------------ lab: two still-water channels on a shelf, a heaving foil in each (stiff grey tail / soft orange tail)
const LX = -4.6, LW = 2.5, LD = 0.62, LWH = 0.8, FX = 0.85, FY = 0.47, LC = 0.62;
const tagTex = (txt, bg) => canvasTex(512, 120, (g) => { g.fillStyle = bg; rr(g, 4, 4, 504, 112, 56); g.fill(); g.fillStyle = '#ffffff'; g.font = '700 64px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 256, 66); });
function makeLane(y0, tailCol, tag, tagBg) {
  const g = new THREE.Group(); g.position.set(LX, y0, 0); scene.add(g);
  const pl = card(LW + 0.12, 0.05, LD + 0.12, '#2b2f7a', P.lav); pl.position.y = 0.025; g.add(pl);
  const wb = waterBox(LW, LWH, LD, 8); wb.m.position.y = 0.05; g.add(wb.m);
  const gl = new THREE.Group(); gl.position.y = 0.55; g.add(gl); edgeFrame(gl, LW, 1.0, LD, 0.014, glassM);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(LW, 0.04, 0.07), paper('#9aa0d0')); rail.position.set(0, 1.1, 0); g.add(rail);
  const car = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.12, 0.16, 2, 0.02), paper('#5a5f8e')); car.position.set(FX - 0.13, 1.18, 0); g.add(car);
  const mot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 20), paper('#c9c6dc')); mot.rotation.x = Math.PI / 2; mot.position.set(FX - 0.13, 1.27, 0); g.add(mot);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.95, 10), paper('#d9d5f5')); g.add(rod);
  const fin = makeFin(LC, 0.5, tailCol, g); fin.g.position.set(FX, FY, 0);
  const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.17), new THREE.MeshBasicMaterial({ map: tagTex(tag, tagBg), transparent: true, depthWrite: false })); tg.position.set(-0.4, 0.17, LD / 2 + 0.02); tg.renderOrder = 7; g.add(tg);
  return { g, fin, rod, tg, V: Array.from({ length: 8 }, (_, i) => swirl(0.17, i % 2 ? MAG : CY, g)), D: Array.from({ length: 14 }, () => spr(0.05, '#e9fbff', g)), flash: spr(0.22, RED, g) };
}
const LANE_A = makeLane(G + 1.45, STEEL, 'STIFF TAIL', 'rgba(70,76,150,0.95)'), LANE_B = makeLane(G, ORANGE, 'SOFT TAIL', 'rgba(214,92,30,0.95)');
{ const shelf = card(LW + 0.3, 0.06, LD + 0.3, '#3a2f8f', P.lav); shelf.position.set(LX, G + 1.42, 0); scene.add(shelf);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.39, 0.06), paper('#5a4fb0')); leg.position.set(LX + sx * (LW / 2 + 0.1), G + 0.695, sz * (LD / 2 + 0.1)); leg.castShadow = true; scene.add(leg); } }
const HA = 0.12, OM = 2 * Math.PI * 1.0;
const heave = (t, t0) => (t <= t0 ? 0 : HA * prog(t, t0, t0 + 0.5) * Math.sin(OM * (t - t0)));
const tipL = (t, t0, soft) => (soft ? clamp(-0.14 * (heave(t + 0.01, t0) - heave(t - 0.01, t0)) / 0.02, -0.12, 0.12) : 0);
function laneWake(L, t, t0, soft, on, dim = 1) {
  const f = L.fin, tex = FX + f.x0 - f.tl; const teY = (tt) => FY + heave(tt, t0) + tipL(tt, t0, soft);
  const nNow = Math.floor((t - t0 - 0.25) / 0.5);
  L.V.forEach((s, k) => { const n = nNow - k, tn = t0 + 0.25 + n * 0.5, age = t - tn; if (!on || n < 0 || age < 0) { s.visible = false; return; }
    const sg = n % 2 ? -1 : 1, y0 = teY(tn); let x, y, a, kk;
    if (soft) { x = tex - 0.06 - 0.6 * age; y = FY + (y0 - FY) * 0.75 * Math.exp(-age / 1.6) + sg * 0.035; a = prog(age, 0, 0.15) * (1 - prog(age, 1.9, 2.4)); kk = 0.7 + 0.3 * prog(age, 0, 0.3); }
    else { x = tex - 0.04 - 0.36 * (1 - Math.exp(-age / 0.42)); y = FY + (y0 - FY) * Math.exp(-age / 0.45) + sg * 0.03 * (1 - prog(age, 0.3, 0.8)); a = prog(age, 0, 0.12) * (1 - prog(age, 0.7, 1.25)); kk = (0.7 + 0.3 * prog(age, 0, 0.25)) * (1 - 0.45 * prog(age, 0.5, 1.25)); }
    putS(s, x, y, 0.02, a * dim, kk); s.material.rotation = sg * 5 * age; });
  const Lj = soft ? 1.4 : 0.42;
  L.D.forEach((s, j) => { const u = (t * 0.85 + j / L.D.length) % 1; putS(s, tex - 0.05 - Lj * u, FY + 0.045 * Math.sin(j * 2.39) * (1 - 0.4 * u), -0.05 + 0.1 * ((j * 0.37) % 1), on ? 0.75 * dim * (1 - u) * prog(t, t0 + 0.6, t0 + 1.2) : 0, 1); });
}

// ------------------------------------------------------------------ bar card: thrust per watt (J. Fluids Eng., 27 Nov 2026: fully flexible tail, thrust-to-power up to ~164 % higher than rigid)
const CHT = new THREE.Group(); scene.add(CHT); CHT.position.set(-9, G, 2);
const PX = (px) => px / 400 - 1.1, PY = (py) => 1.3 + (380 - py) / 400;
{ const back = new THREE.Mesh(new RoundedBoxGeometry(2.3, 2.0, 0.08, 2, 0.05), paper('#efecff')); back.position.y = 1.3; back.castShadow = true; CHT.add(back);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.9), new THREE.MeshStandardMaterial({ roughness: 0.9, map: canvasTex(880, 760, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h); g.textAlign = 'center';
    g.fillStyle = '#14163a'; g.font = '700 62px "Space Grotesk"'; g.fillText('THRUST PER WATT', w / 2, 84);
    g.fillStyle = '#4a4f7a'; g.font = '700 32px "Space Grotesk"'; g.fillText('same fin · same stroke · still water', w / 2, 136);
    g.setLineDash([14, 12]); g.strokeStyle = 'rgba(20,22,58,0.35)'; g.lineWidth = 4; g.beginPath(); g.moveTo(170, 500); g.lineTo(720, 500); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#14163a'; g.lineWidth = 6; g.beginPath(); g.moveTo(130, 652); g.lineTo(750, 652); g.stroke();
    g.fillStyle = '#14163a'; g.font = '700 46px "Space Grotesk"'; g.fillText('STIFF', 300, 712); g.fillText('SOFT', 580, 712); }) }));
  face.position.set(0, 1.3, 0.045); CHT.add(face); }
const barGeo = new THREE.BoxGeometry(0.36, 1, 0.1); barGeo.translate(0, 0.5, 0);
const BAR_S = new THREE.Mesh(barGeo, paper(STEEL)); BAR_S.position.set(PX(300), PY(652), 0.1); BAR_S.scale.y = 0.38; BAR_S.castShadow = true; CHT.add(BAR_S);
const BAR_F = new THREE.Mesh(barGeo, new THREE.MeshStandardMaterial({ color: ORANGE, emissive: '#ff5a1d', emissiveIntensity: 0.35, roughness: 0.5 })); BAR_F.position.set(PX(580), PY(652), 0.1); BAR_F.castShadow = true; CHT.add(BAR_F);
function valPlane(text, col, wpx = 320, fs = 50) { const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx / 400, 0.17), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, map: canvasTex(wpx, 68, (g, w, h) => { g.fillStyle = col; g.font = `700 ${fs}px "Space Grotesk"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 3); }) })); m.renderOrder = 6; CHT.add(m); return m; }
const V1X = valPlane('1×', '#3d4380', 160, 52), V264 = valPlane('2.64×', '#c4400e', 240, 58);
V1X.position.set(PX(300), PY(468), 0.12); V264.position.set(PX(580), PY(205), 0.12);

// ------------------------------------------------------------------ CTA sign (Media Diet identity only)
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const face = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  face.position.y = 0.38; face.castShadow = true; const hinge = new THREE.Group(); hinge.add(face); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 6.2);

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const sea = (x, y, z) => [SX + x, SEA_Y + y, z], lab = (x, y, z) => [LX + x, G + y, z];
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') return SH(L3(lab(0.32, 0.56, 2.1), lab(0.31, 0.555, 2.0), u), V3(...lab(0.3, 0.5, 0)), 40);
    return SH(L3(sea(0.26, 0.36, 5.1), sea(0.24, 0.35, 4.9), u), V3(...sea(0.13, -0.16, 0)), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3(sea(-0.25, 0.75, 7.1), sea(-0.12, 0.7, 6.7), u), V3(...sea(0, -0.3, 0)), 40); },
  S3: (t) => { const u = U('S3', t); return SH(L3(lab(0.35, 1.75, 10.3), lab(0.25, 1.7, 9.9), u), V3(...lab(0, 1.32, 0)), 40); },
  S4: (t) => { const u = U('S4', t); return SH(L3([-9, G + 1.2, 9.4], [-9, G + 1.2, 9.15], u), V3(-9, G + 1.14, 2), 40); },
  S5: (t) => { const u = U('S5', t); return SH(L3(lab(0.1, 0.8, 4.7), lab(0.05, 0.78, 4.45), u), V3(...lab(0.05, 0.55, 0)), 40); },
  S6: (t) => { const a = prog(t, 18.0, 18.85, ease); return SH(L3(lab(-0.15, 2.25, 5.9), lab(0.2, 1.72, 10.1), a), L3(lab(-0.2, 1.9, 0), lab(0, 1.32, 0), a), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3(sea(0.5, 0.45, 5.9), sea(0.45, 0.42, 5.55), u), V3(...sea(0.1, -0.3, 0)), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.08, 1.8, 12.8], [0.05, 2.0, 13.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame state
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  VIS([CHT], id === 'S4'); VIS([sign], id === 'S8');
  // sea + boat
  const seaShot = id === 'S1' && HOOKV !== 'B' || id === 'S2' || id === 'S7';
  const ts = id === 'S8' ? E.sign : t;   // the sea holds still behind the CTA (no decorative motion)
  setWater(SWB, (x) => waveY(x, ts));
  const b = boatPose(ts); BOAT.root.position.set(SX, SEA_Y + BOFF + b.y, 0); BOAT.root.rotation.set(0, 0, b.p); BOAT.root.updateMatrixWorld(true);
  const softBoat = id !== 'S2';
  BOAT.fins.forEach((f, i) => { setTail(f, softBoat ? ORANGE : STEEL); bendFin(f, softBoat ? boatTip(ts, BOAT.le[i]) : 0); boatWake(i, ts, seaShot && softBoat); });
  const thrA = id === 'S1' ? 0.58 : id === 'S2' ? 0.32 * prog(t, E.thrust - 0.25, E.thrust + 0.2) : id === 'S7' ? lerp(0.32, 0.6, prog(t, E.push - 0.2, E.push + 0.5, ease)) * prog(t, 22.1, 22.4) : 0;
  FA.forEach((a, i) => { if (!seaShot) { a.visible = false; return; } setArrow(a, BOAT.fins[i].g.localToWorld(V3(0.03, -0.1, 0)), V3(Math.cos(b.p), Math.sin(b.p), 0), thrA, 1); });
  const bv = (boatPose(t + 0.02).y - boatPose(t - 0.02).y) / 0.04, ba = id === 'S2' ? win(t, E.bob - 0.2, E.thrust) : 0, kk = clamp(bv / 0.4, -1, 1); const bc = V3(SX - 1.02, SEA_Y + b.y + 0.15, 0.3);
  setArrow(BAU, bc, V3(0, 1, 0), 0.24, ba * (0.3 + 0.7 * clamp(kk))); setArrow(BAD, bc, V3(0, -1, 0), 0.24, ba * (0.3 + 0.7 * clamp(-kk)));
  // lab lanes (in S1-B the soft foil is already running)
  const labOn = ['S3', 'S5', 'S6'].includes(id) || (id === 'S1' && HOOKV === 'B');
  const t0A = E.stiff - 0.1, t0B = id === 'S1' ? -3 : E.soft - 0.1;
  [[LANE_A, t0A, false], [LANE_B, t0B, true]].forEach(([L, t0, soft]) => { const h = heave(t, t0); L.fin.g.position.y = FY + h; L.rod.position.set(FX - 0.13, FY + h + 0.5, 0); bendFin(L.fin, tipL(t, t0, soft)); laneWake(L, t, t0, soft, labOn && !(id === 'S5' && !soft), soft && id === 'S6' ? 0.3 + 0.7 * prog(t, E.softT - 0.4, E.softT) : 1); });
  LANE_A.tg.visible = id !== 'S5'; putS(LANE_A.flash, FX + LANE_A.fin.x0 - LANE_A.fin.tl - 0.38, FY, 0.03, id === 'S6' ? prog(t, E.collide - 0.3, E.collide) * (0.3 + 0.2 * Math.sin(t * 9)) : 0); LANE_B.flash.visible = false;
  // bar card
  if (id === 'S4') { BAR_F.scale.y = Math.max(0.005, 0.38 * prog(t, E.soft1 - 0.1, E.soft1 + 0.6, ease) + 0.623 * prog(t, E.n164 - 0.05, E.n164 + 1.0, ease));
    V1X.material.opacity = prog(t, 8.85, 9.15); V264.material.opacity = prog(t, E.n164 + 0.8, E.n164 + 1.1); }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' || id === 'S2' || id === 'S7' ? 0.0008 : 0.0005; bokeh.uniforms.maxblur.value = 0.006;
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
const C = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', amber: 'rgba(176,112,0,0.95)', rose: 'rgba(176,40,90,0.95)', hot: 'rgba(196,78,20,0.95)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small(HOOKV === 'B' ? 'illustration · lab fin and its wake, not to scale' : 'illustration · wave-powered robot boat, not to scale', 1);
  if (id === 'S2') { big('waves lift and drop the hull', 1370, win(t, E.bob - 0.15, E.fins - 0.15), C.teal, { size: 66 }); big('fins turn bobbing into thrust', 1370, prog(t, E.fins - 0.15, E.fins + 0.1), C.green, { size: 64 });
    small('illustration · wave-powered robot boat, not to scale', prog(t, 1.45, 1.75)); }
  if (id === 'S3') { big('same fin · still-water tank', 1370, win(t, 5.85, E.stiff - 0.15), C.violet, { size: 64 }); big('stiff tail vs soft tail', 1370, prog(t, E.stiff - 0.15, E.stiff + 0.1), C.hot, { size: 70 });
    small('U. Michigan · J. Fluids Eng., online 27 Nov 2026', prog(t, 5.9, 6.2)); }
  if (id === 'S4') { const pct = Math.round(164 * prog(t, E.n164 - 0.05, E.n164 + 1.0, ease)); big('thrust per watt', 1370, win(t, 8.8, E.n164 - 0.1), C.violet, { size: 76 }); big(`up to +${pct}%`, 1370, prog(t, E.n164 - 0.1, E.n164 + 0.1), C.green, { size: 80 });
    small('J. Fluids Eng.: thrust-to-power up to ~164% higher', prog(t, 8.85, 9.15)); }
  if (id === 'S5') { big('each stroke sheds a swirl', 1370, win(t, E.flap - 0.15, E.jet - 0.15), C.teal, { size: 66 }); big('swirls push a jet back', 1370, prog(t, E.jet - 0.15, E.jet + 0.1), C.amber, { size: 66 });
    small('illustration · wake vortices, simplified', prog(t, 13.3, 13.6)); }
  if (id === 'S6') { big('stiff: swirls bunch and collide', 1370, win(t, E.stiffT - 0.05, E.softT - 0.15), C.rose, { size: 62 }); big('soft: tail lags, swirls spread out', 1370, win(t, E.softT - 0.15, E.jet2 - 0.1), C.teal, { size: 60 });
    big('the jet lasts longer', 1370, prog(t, E.jet2 - 0.1, E.jet2 + 0.15), C.green, { size: 70 }); small('J. Fluids Eng.: wider vortex spacing, longer jet', prog(t, 16.0, 16.3)); }
  if (id === 'S7') { big('tested in still water so far', 1370, win(t, E.still - 0.1, E.but - 0.1), C.rose, { size: 62 }); big('more push from the same waves', 1370, prog(t, E.but - 0.1, E.but + 0.15), C.green, { size: 62 });
    small('J. Fluids Eng., 27 Nov 2026: still-water tank tests', prog(t, 22.15, 22.45)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
