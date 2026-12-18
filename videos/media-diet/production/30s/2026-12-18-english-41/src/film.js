// Media Diet · 30 s English episode 41 — "Nuclear clock." Physics World named the first nuclear clocks its 2026 Breakthrough of the Year
// (physicsworld.com, 17 December 2026: PTB / TU Wien and Tsinghua University teams). PTB release (7 Oct 2026, two Nature papers): the
// Vienna clock — a laser locked to thorium-229 nuclei in thorium-doped calcium fluoride crystals — "could operate stably for over 24 hours
// without user intervention", compared with an optical atomic clock (BEV-PTP); the laser must match the nuclear transition "to within one
// millionth of an electron volt". Physics: optical atomic clocks lock light to an electron transition, which stray electric and magnetic
// fields shift; a nucleus is about 100,000 times smaller than an atom (Physics World) and far less affected by electromagnetic noise;
// thorium-229 has two very close nuclear states, so a vacuum-ultraviolet laser (~148 nm, PTB 2024) can flip it. The atom, nucleus,
// orbit rings, field ribbons, gauge, tuning scale, laser, crystal and 24-hour dial are generic illustrations, not to scale, not the labs'
// apparatus. Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core as english-29…40. Frame-zero candidates: ?hook=A = the atom
// cut away, a violet laser beam lighting its nucleus / ?hook=B = the bench: violet beam through a glowing crystal before a 24-hour dial.
// Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'B';   // frame-zero candidates: A (atom cut away, violet beam lights the nucleus) / B (bench: beam through a glowing crystal before a 24-hour dial) — B won at 160 px (focal contrast 8.9 vs 6.5)
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const front = new THREE.DirectionalLight('#fff1e0', 0.55); front.position.set(-3, 4, 10); scene.add(front);
const G = DESK + 0.03;
const UV = '#b45cff', UVL = '#e2b8ff', ORG = '#ff8a3d', AMB = '#ffb547', GOLD = '#ffd23f', MINT = '#5dff9b', ELC = '#5fe8ff';
const win = (t, a, b) => prog(t, a, a + 0.25) * (1 - prog(t, b - 0.2, b));
const haloTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function halo(w, col, parent, op = 0.3) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op })); s.scale.set(w, w, 1); s.userData.w = w; s.renderOrder = 4; s.visible = false; parent.add(s); return s; }
function putS(s, x, y, z, a = 1, k = 1) { s.visible = a > 0.01 && k > 0.01; if (!s.visible) return; s.position.set(x, y, z); s.material.opacity = clamp(a); s.scale.set(s.userData.w * k, s.userData.w * k, 1); }
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const jit = (t, seed) => { const f = Math.floor(t * 9), u = t * 9 - f; const a = hash(f + seed * 97) * 2 - 1, b = hash(f + 1 + seed * 97) * 2 - 1; return lerp(a, b, u * u * (3 - 2 * u)); };   // smooth deterministic wobble

// beams (laser light): an open cylinder core + additive glow, set between two points
const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 18, 1, true);
function makeBeam(col, r) { const core = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false }));
  const glow = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending }));
  const g = new THREE.Group(); g.add(core, glow); g.userData = { core, glow, r }; g.visible = false; g.renderOrder = 3; scene.add(g); return g; }
const _up = V3(0, 1, 0), _d = new THREE.Vector3();
function setBeam(b, a, c, u = 1, op = 1) { if (u <= 0.002 || op <= 0.01) { b.visible = false; return; } b.visible = true; const e = a.clone().lerp(c, clamp(u)); _d.subVectors(e, a); const L = _d.length();
  b.position.copy(a).addScaledVector(_d, 0.5); b.quaternion.setFromUnitVectors(_up, _d.clone().normalize()); const r = b.userData.r;
  b.userData.core.scale.set(r, L, r); b.userData.glow.scale.set(r * 3.4, L, r * 3.4); b.userData.core.material.opacity = 0.95 * op; b.userData.glow.material.opacity = 0.3 * op; return e; }
// a desk laser: paper box, dark muzzle, coloured stripe; +z points at its target
function makeLaser(stripe) { const g = new THREE.Group(); const body = card(0.34, 0.3, 0.86, '#2b2f7a', P.lav, 'x'); g.add(body);
  const top = card(0.345, 0.02, 0.6, stripe, P.edge); top.position.set(0, 0.16, -0.05); g.add(top);
  const mz = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.14, 24), new THREE.MeshStandardMaterial({ color: '#1a1d40', roughness: 0.5, metalness: 0.3 })); mz.rotation.x = Math.PI / 2; mz.position.z = 0.49; g.add(mz);
  const lip = new THREE.Mesh(new THREE.CircleGeometry(0.05, 24), new THREE.MeshBasicMaterial({ color: stripe, toneMapped: false })); lip.position.z = 0.565; g.add(lip);
  const foot = card(0.4, 0.05, 0.5, '#3b4170', P.lav); foot.position.set(0, -0.17, 0); g.add(foot); g.userData.muzzle = V3(0, 0, 0.57); scene.add(g); return g; }
const muzzleW = (l) => l.localToWorld(l.userData.muzzle.clone());

// ------------------------------------------------------------------ the atom (illustration, not to scale): cut-away shells, orbit rings, electrons, nucleus
const C = V3(0, 1.42, 0);
const ATOM = new THREE.Group(); ATOM.position.copy(C); scene.add(ATOM);
const shellM = (col, op, em) => new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false, roughness: 0.85, emissive: em, emissiveIntensity: 0.35 });
const SHO = new THREE.Mesh(new THREE.SphereGeometry(1.05, 72, 44, Math.PI * 0.8, Math.PI * 1.55), shellM('#9d8bff', 0.2, '#3b2a9e')); ATOM.add(SHO);   // front wedge cut away
const SHI = new THREE.Mesh(new THREE.SphereGeometry(0.6, 60, 36, Math.PI * 0.8, Math.PI * 1.55), shellM('#7c5cff', 0.16, '#2c1f86')); ATOM.add(SHI);
{ const rimM = new THREE.MeshStandardMaterial({ color: '#b9adff', roughness: 0.6, emissive: '#8f7cff', emissiveIntensity: 0.3, transparent: true, opacity: 0.32, depthWrite: false });
  for (const [r, ph] of [[1.05, Math.PI * 0.8], [1.05, Math.PI * 2.35], [0.6, Math.PI * 0.8], [0.6, Math.PI * 2.35]]) {   // paper edges along both cut faces (meridians)
    const pts = []; for (let i = 0; i <= 48; i++) { const th = Math.PI * i / 48; pts.push(V3(-r * Math.cos(ph) * Math.sin(th), r * Math.cos(th), r * Math.sin(ph) * Math.sin(th))); }
    ATOM.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 96, 0.006, 6), rimM)); } }
const ORB = new THREE.Group(); ORB.rotation.set(0.42, 0, -0.12); ATOM.add(ORB);
const RIN = [0.38, 0.82];
const ringM = new THREE.MeshStandardMaterial({ color: '#f3f1ff', emissive: '#d9d2ff', emissiveIntensity: 0.6, roughness: 0.5, transparent: true, opacity: 0.8 });
const RINGS = RIN.map((r) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.011, 8, 160), ringM); m.rotation.x = Math.PI / 2; ORB.add(m); return m; });
const eM = new THREE.MeshStandardMaterial({ color: ELC, emissive: ELC, emissiveIntensity: 1.0, roughness: 0.3 });
const ELS = [{ r: 0, a0: 2.2, w: 0.55 }, { r: 1, a0: 4.3, w: 0.38 }, { r: 1, a0: 0.9, w: 0.38 }].map((e) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.052, 24, 16), eM); ORB.add(m); e.m = m; e.h = halo(0.3, ELC, ORB, 0.5); return e; });
const EJ = { m: new THREE.Mesh(new THREE.SphereGeometry(0.058, 24, 16), eM), h: null }; ORB.add(EJ.m); EJ.h = halo(0.36, ELC, ORB, 0.55); EJ.f = halo(0.9, '#ffffff', ORB, 0.6);
const NUC = new THREE.Group(); ATOM.add(NUC);
{ const ico = new THREE.IcosahedronGeometry(1, 0).getAttribute('position'); const pts = [V3(0, 0, 0)]; const seen = new Set();
  for (let i = 0; i < ico.count; i++) { const v = V3(ico.getX(i), ico.getY(i), ico.getZ(i)).normalize(); const k = v.toArray().map((x) => x.toFixed(3)).join(); if (!seen.has(k)) { seen.add(k); pts.push(v.multiplyScalar(0.072)); } }
  const pM = new THREE.MeshStandardMaterial({ color: '#ff6f9e', roughness: 0.45, emissive: '#ff3d7f', emissiveIntensity: 0.25 }), nM = new THREE.MeshStandardMaterial({ color: '#d8d2ff', roughness: 0.45, emissive: '#a99cff', emissiveIntensity: 0.2 });
  pts.forEach((p, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.047, 24, 16), i % 2 ? pM : nM); b.position.copy(p); b.castShadow = true; NUC.add(b); }); }
const NH = halo(0.55, UV, ATOM, 0.5), NH2 = halo(1.3, UV, ATOM, 0.3);
const stand = new THREE.Group(); scene.add(stand);
{ const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, C.y - 1.05 - G, 12), paper('#3b4170')); post.position.set(0, G + (C.y - 1.05 - G) / 2, 0); stand.add(post);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.06, 48), paper('#2b2f7a')); base.position.set(0, G + 0.03, 0); base.castShadow = base.receiveShadow = true; stand.add(base);
  const cup = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 8, 40), paper(P.lav)); cup.rotation.x = Math.PI / 2; cup.position.set(0, C.y - 1.05, 0); stand.add(cup); }

// the clock light (atomic clock, orange) and the ultraviolet laser (nuclear clock, violet), both aimed through the cut-away
const LA = makeLaser(ORG); LA.position.set(-1.55, 0.95, 1.65); LA.lookAt(C.clone().add(V3(-0.1, 0.05, 0.1)));
const LU = makeLaser(UV); LU.position.set(-1.7, 1.18, 1.35); LU.lookAt(C);
const BA = makeBeam(ORG, 0.022), BU = makeBeam(UV, 0.026);
const BAH = halo(0.5, ORG, scene, 0.6), BUH = halo(0.6, UVL, scene, 0.6);

// tick-rate gauge (illustration): needle steady, then wobbling when stray fields nudge the electrons
const GAU = new THREE.Group(); GAU.position.set(1.3, G, 1.25); GAU.rotation.y = -0.32; scene.add(GAU);
{ const tex = canvasTex(560, 420, (g, w, h) => { g.fillStyle = '#141850'; g.fillRect(0, 0, w, h); const cx0 = w / 2, cy0 = 330;
    g.lineWidth = 26; g.strokeStyle = '#2a3176'; g.beginPath(); g.arc(cx0, cy0, 210, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
    g.strokeStyle = '#2fd17a'; g.beginPath(); g.arc(cx0, cy0, 210, Math.PI * 1.47, Math.PI * 1.53); g.stroke();
    g.strokeStyle = '#c9c4f2'; g.lineWidth = 5; for (let k = -6; k <= 6; k++) { const a = Math.PI * 1.5 + k * Math.PI * 0.05; g.beginPath(); g.moveTo(cx0 + Math.cos(a) * 172, cy0 + Math.sin(a) * 172); g.lineTo(cx0 + Math.cos(a) * (k % 3 ? 188 : 196), cy0 + Math.sin(a) * (k % 3 ? 188 : 196)); g.stroke(); }
    g.fillStyle = '#e9e6ff'; g.font = '700 52px "Space Grotesk"'; g.textAlign = 'center'; g.fillText('tick rate', cx0, 396); });
  const face = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.75, 0.04), [paper('#8d92c6'), paper('#8d92c6'), paper('#8d92c6'), paper('#8d92c6'), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.45 }), paper('#2b2f7a')]);
  face.position.set(0, 0.98, 0); face.rotation.x = -0.12; face.castShadow = true; GAU.add(face); GAU.userData.face = face;
  const leg = card(0.12, 0.62, 0.08, '#3b4170', P.lav); leg.position.set(0, 0.31, -0.06); GAU.add(leg); const ft = card(0.5, 0.04, 0.34, '#3b4170', P.lav); ft.position.set(0, 0.02, -0.02); GAU.add(ft);
  const piv = new THREE.Group(); piv.position.set(0, -0.375 + 0.75 * (90 / 420), 0.03); face.add(piv);
  const nd = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.4, 0.012), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.5 })); nd.position.y = 0.2; piv.add(nd);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 20), paper(GOLD)); hub.rotation.x = Math.PI / 2; piv.add(hub); GAU.userData.piv = piv; }

// stray-field ribbons (illustration of electric / magnetic noise)
const FR = new THREE.Group(); ATOM.add(FR);
const frM = new THREE.MeshStandardMaterial({ color: AMB, emissive: AMB, emissiveIntensity: 0.9, transparent: true, opacity: 0.0, roughness: 0.4, depthWrite: false });
const RIB = [[0.55, 0.25, 0.0], [-0.05, -0.15, 1.7], [-0.5, 0.35, 3.1], [0.2, 0.55, 4.4]].map(([y, z, ph]) => { const pts = []; for (let i = 0; i <= 80; i++) { const x = -1.9 + 3.8 * i / 80; pts.push(V3(x, 0.075 * Math.sin(x * 7.5 + ph), 0.05 * Math.cos(x * 5 + ph))); }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.013, 6), frM); m.position.set(0, y, z); m.userData = { y, z, ph }; FR.add(m); return m; });

// two very close nuclear states (energy-level card, illustration)
const ELV = new THREE.Group(); scene.add(ELV);
{ const tex = canvasTex(420, 360, (g, w, h) => { g.fillStyle = '#141850'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9e6ff'; g.lineWidth = 8; g.beginPath(); g.moveTo(60, 230); g.lineTo(250, 230); g.stroke(); g.strokeStyle = UVL; g.beginPath(); g.moveTo(60, 150); g.lineTo(250, 150); g.stroke();
    g.fillStyle = '#c9c4f2'; g.font = '700 34px "Space Grotesk"'; g.fillText('ground', 268, 242); g.fillStyle = UVL; g.fillText('excited', 268, 162); g.fillStyle = '#e9e6ff'; g.font = '700 38px "Space Grotesk"'; g.fillText('two close states', 34, 66); });
  const c_ = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.015), [paper('#8d92c6'), paper('#8d92c6'), paper('#8d92c6'), paper('#8d92c6'), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.5 }), paper('#2b2f7a')]);
  ELV.add(c_); const dot = new THREE.Mesh(new THREE.SphereGeometry(0.017, 16, 12), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: UVL, emissiveIntensity: 1.2 })); ELV.add(dot); ELV.userData.dot = dot; }
ELV.position.copy(C).add(V3(0.36, 0.36, 0.3)); ELV.scale.setScalar(0.72); ELV.lookAt(C.clone().add(V3(0.95, 0.75, 2.2)));

// ------------------------------------------------------------------ the laser tuning scale (illustration): a pointer sweeps; only a hair-thin notch excites the nucleus
const TUNE = new THREE.Group(); TUNE.position.set(-5.6, G, 0.8); scene.add(TUNE);
const TH_ = 2.5, NY = 1.62, Y0 = 0.22;   // the scale stands upright: laser colour runs up the card; the thorium line is a hair-thin notch at NY
{ const tex = canvasTex(600, 2500, (g, w, h) => { const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#2a0f63'); gr.addColorStop(0.5, '#5a22b8'); gr.addColorStop(1, '#b07cff'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 5; for (let k = 0; k <= 30; k++) { const y = 330 + k * (h - 380) / 30; g.beginPath(); g.moveTo(w, y); g.lineTo(w - (k % 5 ? 60 : 110), y); g.stroke(); }
    g.save(); g.translate(150, h - 120); g.rotate(-Math.PI / 2); g.fillStyle = '#ffffff'; g.font = '700 86px "Space Grotesk"'; g.fillText('laser color  ·  vacuum UV  →', 0, 0); g.restore(); });
  const sc = new THREE.Mesh(new THREE.BoxGeometry(0.6, TH_, 0.05), [paper('#8d92c6'), paper('#8d92c6'), paper('#8d92c6'), paper('#8d92c6'), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.42 }), paper('#2b2f7a')]);
  sc.position.set(0, Y0 + TH_ / 2, 0); sc.castShadow = sc.receiveShadow = true; TUNE.add(sc);
  const base2 = card(1.6, 0.06, 0.7, '#2b2f7a', P.lav); base2.position.set(0.1, 0.03, 0.05); TUNE.add(base2);
  const feet = card(0.7, 0.2, 0.12, '#3b4170', P.lav); feet.position.set(0, 0.13, -0.05); TUNE.add(feet);
  const rail = card(0.06, TH_, 0.06, '#3b4170', P.lav); rail.position.set(0.47, Y0 + TH_ / 2, 0.02); TUNE.add(rail); }
const NOTCH = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.01, 0.012), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); NOTCH.position.set(0, NY, 0.031); TUNE.add(NOTCH);
const NOTH = halo(0.3, UVL, TUNE, 0.4);
const SLD = new THREE.Group(); TUNE.add(SLD);
{ const blk = card(0.18, 0.2, 0.16, '#f3f1ff', P.lav); blk.position.set(0.5, 0, 0.1); SLD.add(blk);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 4), paper(GOLD)); tip.rotation.z = Math.PI / 2; tip.position.set(0.34, 0, 0.1); SLD.add(tip);
  const lampM = new THREE.MeshStandardMaterial({ color: '#cfc8ff', emissive: UVL, emissiveIntensity: 0.0, roughness: 0.4 }); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.07, 24, 16), lampM); lamp.position.set(0.66, 0, 0.12); SLD.add(lamp); SLD.userData.lamp = lampM; }
const SLH = halo(0.7, UVL, SLD, 0.6);
const notchTag = (() => { const tex = canvasTex(520, 110, (g) => { g.fillStyle = '#f3f1ff'; rr(g, 0, 0, 520, 110, 22); g.fill(); g.fillStyle = P.ink; g.font = '700 54px "Space Grotesk"'; g.textAlign = 'center'; g.fillText('thorium-229', 260, 74); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.13), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.9, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.4 })); m.scale.setScalar(0.62); m.position.set(-0.04, NY + 0.075, 0.032); TUNE.add(m); return m; })();

// ------------------------------------------------------------------ the Vienna-style bench (illustration): UV laser → thorium-doped crystal → 24-hour dial, lock lamp
const BEN = new THREE.Group(); BEN.position.set(5.7, G, -0.2); scene.add(BEN);
{ const plate = card(3.3, 0.06, 1.7, '#2b2f7a', P.lav); plate.position.set(0, 0.03, 0); BEN.add(plate);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.42, 16), new THREE.MeshStandardMaterial({ color: '#b8bcd6', metalness: 0.5, roughness: 0.35 })); post.position.set(0.05, 0.27, 0.15); BEN.add(post); }
const LB = makeLaser(UV); BEN.add(LB); LB.position.set(-1.15, 0.3, 0.15); LB.rotation.y = Math.PI / 2;
const XTAL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), new THREE.MeshPhysicalMaterial({ color: '#e7dcff', transparent: true, opacity: 0.55, roughness: 0.1, metalness: 0, emissive: UV, emissiveIntensity: 0.0, depthWrite: false }));
XTAL.position.set(0.05, 0.6, 0.15); XTAL.rotation.set(0.25, 0.6, 0.1); BEN.add(XTAL);
const XH = halo(0.9, UV, BEN, 0.5);
const BB = makeBeam(UV, 0.022);
const DIAL = new THREE.Group(); DIAL.position.set(1.05, 0.06, -0.25); BEN.add(DIAL);
{ const tex = canvasTex(640, 640, (g, w) => { const c0 = w / 2; g.fillStyle = '#f3f1ff'; g.beginPath(); g.arc(c0, c0, 312, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#2b2f7a'; g.lineWidth = 14; g.stroke();
    for (let k = 0; k < 24; k++) { const a = -Math.PI / 2 + k * Math.PI / 12; g.strokeStyle = P.ink; g.lineWidth = k % 6 ? 6 : 12; g.beginPath(); g.moveTo(c0 + Math.cos(a) * 280, c0 + Math.sin(a) * 280); g.lineTo(c0 + Math.cos(a) * (k % 6 ? 250 : 232), c0 + Math.sin(a) * (k % 6 ? 250 : 232)); g.stroke(); }
    g.fillStyle = P.ink; g.font = '700 64px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; [['24', 0], ['6', 6], ['12', 12], ['18', 18]].forEach(([s, k]) => { const a = -Math.PI / 2 + k * Math.PI / 12; g.fillText(s, c0 + Math.cos(a) * 185, c0 + Math.sin(a) * 185); });
    g.font = '700 50px "Space Grotesk"'; g.fillStyle = '#552dbc'; g.fillText('hours', c0, c0 + 92); });
  const face = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.04, 72), paper('#cfc8ff')); face.rotation.x = Math.PI / 2; face.position.y = 0.78; face.castShadow = true; DIAL.add(face);
  const print = new THREE.Mesh(new THREE.CircleGeometry(0.5, 72), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.35 })); print.position.set(0, 0.78, 0.021); DIAL.add(print);
  const leg = card(0.1, 0.3, 0.1, '#3b4170', P.lav); leg.position.y = 0.15; DIAL.add(leg);
  const sweepTex = canvasTex(256, 256, (g) => { g.fillStyle = 'rgba(93,255,155,0.55)'; g.beginPath(); g.moveTo(128, 128); g.arc(128, 128, 124, 0, Math.PI * 2); g.fill(); });
  const hand = new THREE.Group(); hand.position.set(0, 0.78, 0.035); DIAL.add(hand);
  const hm = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.4, 0.015), new THREE.MeshStandardMaterial({ color: '#552dbc', emissive: '#7c3fda', emissiveIntensity: 0.4 })); hm.position.y = 0.17; hand.add(hm);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.025, 20), paper(GOLD)); hub.rotation.x = Math.PI / 2; hand.add(hub); DIAL.userData.hand = hand;
  const arcM = new THREE.MeshBasicMaterial({ color: MINT, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }); const arc = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.46, 96, 1, 0, 0.001), arcM); arc.position.set(0, 0.78, 0.028); DIAL.add(arc); DIAL.userData.arc = arc; }
const LOCK = new THREE.Group(); LOCK.position.set(0.55, 0.06, 0.62); BEN.add(LOCK);
{ const box = card(0.62, 0.16, 0.3, '#3b4170', P.lav); box.position.y = 0.08; LOCK.add(box); const lm = new THREE.MeshStandardMaterial({ color: '#9fffc6', emissive: MINT, emissiveIntensity: 0.0, roughness: 0.35 }); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), lm); lamp.position.set(-0.17, 0.2, 0.02); LOCK.add(lamp); LOCK.userData.lm = lm;
  const tex = canvasTex(300, 110, (g) => { g.fillStyle = '#141850'; g.fillRect(0, 0, 300, 110); g.fillStyle = '#e9e6ff'; g.font = '700 62px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('locked', 22, 58); });
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.12), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.4 })); lab.position.set(0.1, 0.161, 0.04); lab.rotation.x = -Math.PI / 2; LOCK.add(lab); }
const LKH = halo(0.5, MINT, LOCK, 0.5);

// ------------------------------------------------------------------ CTA sign (Media Diet identity only)
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const fc = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  fc.position.y = 0.38; fc.castShadow = true; const hinge = new THREE.Group(); hinge.add(fc); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 5.2);

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const BW = (v) => BEN.localToWorld(v.clone());
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'A') { const tg = C.clone().add(V3(0.05, 0.46, 0)); return SH(tg.clone().add(L3([0.5, 0.5, 5.45], [0.46, 0.48, 5.3], u)), tg, 40, 5.35); }
    const tg = BW(V3(0.42, 0.92, 0)); return SH(tg.clone().add(L3([-0.45, 0.62, 4.95], [-0.43, 0.6, 4.8], u)), tg, 40); },
  S2: (t) => { const u = U('S2', t); const tg = C.clone().add(V3(0.15, 0.2, 0)); return SH(tg.clone().add(L3([0.3, 0.8, 6.3], [0.25, 0.75, 6.0], u)), tg, 40, 6.0); },
  S3: (t) => { const u = U('S3', t); const tg = C.clone().add(V3(0.4, -0.12, 0.45)); return SH(tg.clone().add(L3([0.7, 1.05, 6.2], [0.62, 1.0, 5.9], u)), tg, 40); },
  S4: (t) => { const u = prog(t, sh('S4').in, E.smaller + 0.4); const v = U('S4', t); const tg = C.clone().add(V3(0, lerp(0.3, -0.02, u), 0)); return SH(tg.clone().add(L3([0.35, 0.7, 5.4], [0.12, 0.2, 2.0], u)).add(V3(-0.04 * v, 0, -0.06 * v)), tg, 40, lerp(5.4, 1.95, u)); },
  S5: (t) => { const u = U('S5', t); const tg = C.clone().add(V3(0.16, 0.1, 0.12)); return SH(tg.clone().add(L3([0.55, 0.35, 2.35], [0.5, 0.33, 2.2], u)), tg, 40, 2.3); },
  S6: (t) => { const u = U('S6', t); const k = prog(t, E.millionth - 0.4, E.millionth + 0.7); const tg = TUNE.localToWorld(V3(lerp(0.05, 0.05, k), lerp(Y0 + TH_ / 2 - 0.05, NY - 0.12, k), 0)); return SH(tg.clone().add(V3(lerp(0.35, 0.3, u), lerp(0.35, 0.18, k), lerp(4.9, 2.2, k))), tg, 40); },
  S7: (t) => { const u = U('S7', t); const tg = BW(V3(0.3, 0.68, 0.1)); return SH(tg.clone().add(L3([-0.9, 1.0, 5.3], [-0.8, 0.95, 5.0], u)), tg, 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.08, 1.8, 11.8], [0.05, 2.0, 12.2], u), L3([0, 0.95, 4.5], [0, 1.0, 4.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame state
const _q = new THREE.Vector3();
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const hookA = id === 'S1' && HOOKV === 'A', hookB = id === 'S1' && HOOKV === 'B';
  const atomOn = hookA || ['S2', 'S3', 'S4', 'S5', 'S8'].includes(id);
  ATOM.visible = stand.visible = atomOn; GAU.visible = ['S2', 'S3', 'S8'].includes(id); TUNE.visible = id === 'S6'; BEN.visible = hookB || ['S7', 'S8'].includes(id); sign.visible = id === 'S8';
  LA.visible = ['S2', 'S3'].includes(id); LU.visible = hookA || ['S5', 'S8'].includes(id); ELV.visible = id === 'S5';
  // --- shells fade as the camera dives in (S4) and stay faint in the close-ups
  const dive = id === 'S4' ? prog(t, sh('S4').in + 0.2, E.smaller + 0.3) : 0;
  SHO.material.opacity = id === 'S5' ? 0.07 : lerp(0.2, 0.06, dive); SHI.material.opacity = id === 'S5' ? 0.06 : lerp(0.16, 0.05, dive);
  // --- electrons: slow orbits; the clock electron hops a ring on 'jump'; stray fields wobble the outer ring and electrons
  const nudge = id === 'S3' ? prog(t, E.nudged - 0.15, E.nudged + 0.35) : id === 'S4' ? prog(t, E.harder - 0.2, E.harder + 0.2) : 0;
  ORB.rotation.set(0.42 + 0.07 * nudge * jit(t, 1), 0.06 * nudge * jit(t, 2), -0.12 + 0.06 * nudge * jit(t, 3));
  RINGS[1].scale.setScalar(1 + 0.04 * nudge * jit(t, 4));
  ELS.forEach((e, i) => { const a = e.a0 + e.w * t + 0.35 * nudge * jit(t, 5 + i); const r = RIN[e.r] * (1 + 0.06 * nudge * jit(t, 9 + i)); e.m.position.set(Math.cos(a) * r, 0.04 * nudge * jit(t, 12 + i), Math.sin(a) * r); putS(e.h, e.m.position.x, e.m.position.y, e.m.position.z, 0.5, 1); });
  const jU = id === 'S2' ? prog(t, E.jump - 0.12, E.jump + 0.28) : ['S3', 'S4', 'S5', 'S8'].includes(id) || hookA ? 1 : 0;
  const aJ = 0.95 + 0.2 * t + 0.35 * nudge * jit(t, 20), rJ = lerp(RIN[0], RIN[1], jU) * (1 + 0.06 * nudge * jit(t, 21));
  EJ.m.position.set(Math.cos(aJ) * rJ, 0.16 * Math.sin(Math.PI * jU) + 0.04 * nudge * jit(t, 22), Math.sin(aJ) * rJ); putS(EJ.h, EJ.m.position.x, EJ.m.position.y, EJ.m.position.z, 0.55, 1);
  putS(EJ.f, EJ.m.position.x, EJ.m.position.y, EJ.m.position.z, id === 'S2' ? 0.8 * win(t, E.jump - 0.1, E.jump + 0.45) : 0, 1);
  // --- the clock light (orange) reaches the clock electron on 'light'
  ATOM.updateMatrixWorld(true); const ejW = EJ.m.getWorldPosition(_q).clone();
  const la = id === 'S2' ? prog(t, E.light - 0.15, E.light + 0.3) : id === 'S3' ? 1 : 0;
  const eA = setBeam(BA, muzzleW(LA), ejW, la, 1); putS(BAH, ejW.x, ejW.y, ejW.z, la > 0.98 ? 0.55 + 0.25 * Math.sin(t * 9) : 0, 1);
  // --- stray-field ribbons sweep through (S3, S4)
  const fr = id === 'S3' ? prog(t, E.nudged - 0.25, E.nudged + 0.2) * (0.7 + 0.3 * win(t, E.stray - 0.1, E.fields + 0.6)) : id === 'S4' ? prog(t, E.harder - 0.35, E.harder) : 0;
  frM.opacity = 0.85 * fr; FR.visible = fr > 0.01;
  RIB.forEach((m, i) => { const s = id === 'S3' ? (t - E.nudged) : (t - E.harder); m.position.x = ((s * 0.7 + i * 0.9) % 2.4) - 1.2; m.position.y = m.userData.y + 0.02 * Math.sin(t * 3 + i); });
  // --- nucleus: steady; glows violet when the UV laser flips it
  const flip = hookA ? 1 : id === 'S5' ? prog(t, E.flips - 0.05, E.flips + 0.35) : id === 'S8' ? 1 : 0;
  NUC.rotation.set(0.3, 0.4 + 0.15 * t + 0.6 * flip, 0); NUC.scale.setScalar(1 + 0.08 * flip * (0.5 + 0.5 * Math.sin(t * 7)));
  putS(NH, 0, 0, 0.02, 0.25 + 0.55 * flip, 1 + (hookA ? 0.45 : 0.25) * flip); putS(NH2, 0, 0, 0, 0.12 + (hookA ? 0.5 : 0.35) * flip, hookA ? 1.25 : 1);
  const uvU = hookA ? 1 : id === 'S5' ? prog(t, E.flips - 0.4, E.flips) : id === 'S8' ? 1 : 0;
  setBeam(BU, muzzleW(LU), C, uvU, id === 'S5' ? 0.85 + 0.15 * win(t, E.laser - 0.1, E.laser + 0.6) : 1); putS(BUH, C.x, C.y, C.z + 0.02, uvU > 0.98 ? 0.5 : 0, 1);
  if (id === 'S5') { const d = prog(t, E.flips - 0.05, E.flips + 0.3); ELV.userData.dot.position.set(-0.02, lerp(-0.075, 0.016, d), 0.01); }
  // --- gauge needle: steady, wobbles when nudged
  GAU.userData.piv.rotation.z = 0.03 * Math.sin(t * 2.1) + (id === 'S3' ? 0.42 * nudge * jit(t * 1.4, 30) : 0);
  // --- tuning scale: the pointer sweeps, hunts, then settles in the notch on 'millionth'
  if (id === 'S6') { const k1 = prog(t, E.tuned - 0.25, E.millionth - 0.15), k2 = prog(t, E.millionth - 0.15, E.millionth + 0.25);
    const y = k2 > 0 ? lerp(NY + 0.1 * Math.sin(5 * k1) * (1 - k2), NY, k2) : lerp(Y0 + 0.25, NY + 0.1 * Math.sin(5 * k1), k1); SLD.position.y = y;
    const on = clamp(1 - Math.abs(y - NY) / 0.012); SLD.userData.lamp.emissiveIntensity = 1.6 * on; putS(SLH, 0.66, 0, 0.12, 0.7 * on, 1); putS(NOTH, 0, NY, 0.05, 0.3 + 0.45 * on, 1); }
  // --- bench: beam on, crystal glows, dial sweeps past 24 hours, lock lamp stays green
  const bon = hookB || id === 'S8' ? 1 : id === 'S7' ? prog(t, E.vienna - 0.2, E.vienna + 0.2) : 0;
  BEN.updateMatrixWorld(true); const xw = XTAL.getWorldPosition(_q).clone();
  setBeam(BB, muzzleW(LB), xw, bon, 1);
  XTAL.material.emissiveIntensity = 0.9 * (id === 'S7' ? prog(t, E.thorium2 - 0.2, E.thorium2 + 0.3) : bon); putS(XH, 0.05, 0.6, 0.15, 0.6 * XTAL.material.emissiveIntensity / 0.9, 1);
  const hrs = hookB ? 24.6 : id === 'S8' ? 26 : id === 'S7' ? 25.4 * prog(t, E.ran - 0.05, E.hours + 0.4, (x) => x * x * (3 - 2 * x)) : 0;
  DIAL.userData.hand.rotation.z = -2 * Math.PI * hrs / 24; const arc = DIAL.userData.arc; arc.geometry.dispose(); arc.geometry = new THREE.RingGeometry(0.05, 0.46, 96, 1, Math.PI / 2 - 2 * Math.PI * Math.min(hrs, 24) / 24, Math.max(0.001, 2 * Math.PI * Math.min(hrs, 24) / 24)); arc.material.opacity = hrs > 0.01 ? 0.38 : 0;
  const lk = hookB || id === 'S8' ? 1 : id === 'S7' ? prog(t, E.clock2 - 0.1, E.clock2 + 0.2) : 0; LOCK.userData.lm.emissiveIntensity = 1.3 * lk; putS(LKH, -0.17, 0.2, 0.02, 0.55 * lk, 1);
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = ['S4', 'S5'].includes(id) ? 0.0005 : 0.0006; bokeh.uniforms.maxblur.value = 0.006;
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
const C_ = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', amber: 'rgba(176,112,0,0.95)', rose: 'rgba(176,40,90,0.95)', uv: 'rgba(118,46,196,0.95)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,6,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · Physics World · 17 Dec 2026', 1);
  if (id === 'S2') { big('atomic clock', 1370, prog(t, E.tick - 0.1, E.tick + 0.15), C_.amber, { size: 80 }); small('illustration · atom not to scale', prog(t, 3.3, 3.6)); }
  if (id === 'S3') { big('fields shift the tick', 1370, prog(t, E.nudged - 0.1, E.nudged + 0.15), C_.rose, { size: 78 }); small('stray electric and magnetic fields · illustration', prog(t, 6.45, 6.75)); }
  if (id === 'S4') { big('≈ 100,000× smaller', 1370, prog(t, E.n100k - 0.1, E.n100k + 0.15), C_.violet, { size: 80 }); small('Physics World: a nucleus is ~100,000× smaller than an atom', prog(t, 9.45, 9.75)); }
  if (id === 'S5') { big('thorium-229', 1370, prog(t, E.thorium + 0.1, E.thorium + 0.35), C_.uv, { size: 84 }); small('PTB: two very close nuclear states · vacuum-UV laser', prog(t, 14.2, 14.5)); }
  if (id === 'S6') { big('within 1 millionth eV', 1370, prog(t, E.millionth - 0.1, E.millionth + 0.15), C_.uv, { size: 78 }); small('PTB: the laser must match the nucleus that closely', prog(t, 17.62, 17.92)); }
  if (id === 'S7') { big('PTB + TU Wien', 1370, prog(t, E.vienna - 0.1, E.vienna + 0.15) * (1 - prog(t, E.n24 - 0.35, E.n24 - 0.15)), C_.violet, { size: 76 });
    big('24 h+ on its own', 1370, prog(t, E.n24 - 0.1, E.n24 + 0.15), C_.green, { size: 84 }); small('illustration · Nature, 7 Oct 2026 · vs an atomic clock', prog(t, 20.35, 20.65)); }
  captions(t);
}

// english-40 fix (kept): the two desk-mat cards are split into 24 × 24 tiles without bump maps (SwiftShader mis-clipped their huge triangles)
scene.children.filter((o) => o.isMesh && o.geometry.type === 'BoxGeometry' && [13.2, 12.8].includes(o.geometry.parameters.width)).forEach((m) => { const p = m.geometry.parameters;
  m.geometry.dispose(); m.geometry = new THREE.BoxGeometry(p.width, p.height, p.depth, 24, 1, 24); m.material = m.material.map((x) => { const c = x.clone(); c.bumpMap = null; c.needsUpdate = true; return c; }); });
scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
