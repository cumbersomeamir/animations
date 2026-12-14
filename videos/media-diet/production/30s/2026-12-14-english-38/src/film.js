// Media Diet · 30 s English episode 38 — "5.5 hours, nonstop." Energy Singularity (Shanghai) reports that HH70, its all-high-temperature-
// superconducting tokamak, held a steady long-pulse plasma for 19,835 s (about 5 h 30 min) on 11 December 2026 at 5:23 p.m. Beijing time
// (experiment no. 10,699), beating the 18,974 s tokamak record that Japan's TRIAM-1M (Kyushu University) had held since 2003 — a margin of
// 861 s (about 14 min). Plasma current rose from 14.6 kA to 18.7 kA and energy turnover from 0.844 GJ to 1.422 GJ versus the company's
// 11,339 s run days earlier. The release names the difficulty: impurities released from the wall build up over long discharges, radiation
// losses grow and the plasma is diluted, and in severe cases it can undergo radiative collapse; an AI-based real-time diagnostic and control
// system identifies the plasma state, gives early warning and adjusts in real time. Interesting Engineering (13 Dec 2026): no electricity
// generation or net energy gain was demonstrated. Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core as english-29…37. The
// tokamak, cross-section, monitor, record card, bulb and clock are generic illustrations, not to scale (no company artwork). Frame-zero
// candidates: ?hook=A = whole cutaway machine with its glowing plasma ring / B (default, frame 0) = close on the glowing plasma cross-section. Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'B';   // frame-zero candidates: A (whole cutaway tokamak, glowing plasma ring) / B (close on the glowing plasma cross-section) — B won at 160 px
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const front = new THREE.DirectionalLight('#fff1e0', 0.55); front.position.set(-3, 4, 10); scene.add(front);
const G = DESK + 0.03;
const CY = '#2addfa', GOLD = '#ffd23f', ORANGE = '#ff7a3d', RED = '#ff3b5c', MAG = '#fe4092', GREEN = '#3ddc84', STEEL = '#7d84c4';
const win = (t, a, b) => prog(t, a, a + 0.25) * (1 - prog(t, b - 0.2, b));
const dotTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
const haloTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function spr(w, col, parent, top = false) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: col, transparent: true, depthWrite: false, depthTest: !top })); s.scale.set(w, w, 1); s.userData.w = w; s.renderOrder = top ? 8 : 6; s.visible = false; parent.add(s); return s; }
function halo(w, col, parent, op = 0.3) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op })); s.scale.set(w, w, 1); s.userData.w = w; s.userData.op = op; s.renderOrder = 4; parent.add(s); return s; }
function putS(s, x, y, z, a = 1, k = 1) { s.visible = a > 0.01 && k > 0.01; if (!s.visible) return; s.position.set(x, y, z); s.material.opacity = clamp(a); s.scale.set(s.userData.w * k, s.userData.w * k, 1); }
const putV = (s, v, a = 1, k = 1) => putS(s, v.x, v.y, v.z, a, k);

// ------------------------------------------------------------------ generic cutaway tokamak (illustrative; not HH70's real geometry): steel vessel with a quarter removed,
// D-shaped coils, central column, plasma ring. Local frame TOKS: torus around +Y, poloidal section stretched ×KY; the open quarter faces the camera (+Z).
const R = 1.1, AV = 0.46, AP = 0.27, KY = 1.35, TY = G + 1.02, ARC = Math.PI * 1.5;
const TOK = new THREE.Group(); TOK.position.set(0, TY, 0); TOK.rotation.y = -Math.PI / 4; scene.add(TOK);
const TOKS = new THREE.Group(); TOKS.scale.set(1, KY, 1); TOK.add(TOKS);
const flatTorus = (r, a, rs, ts, arc, mat) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, a, rs, ts, arc), mat); m.rotation.x = -Math.PI / 2; m.castShadow = true; m.receiveShadow = true; TOKS.add(m); return m; };
const vessel = flatTorus(R, AV, 48, 132, ARC, paper('#b4b8e2'));
// cut faces of the vessel (steel ring + tile lining + vacuum) — printed paper discs
const WALL_IN = 0.86;   // inner edge of the tile lining, as a fraction of AV
const capTex = canvasTex(512, 512, (g) => { g.translate(256, 256);
  g.fillStyle = '#8f94c8'; g.beginPath(); g.arc(0, 0, 255, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#6a6fa6'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 250, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#5b6093'; g.beginPath(); g.arc(0, 0, 238, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 40; i++) { const a0 = (i / 40) * Math.PI * 2 + 0.012, a1 = ((i + 1) / 40) * Math.PI * 2 - 0.012; g.fillStyle = i % 2 ? '#3d4170' : '#474b7e'; g.beginPath(); g.arc(0, 0, 236, a0, a1); g.arc(0, 0, 255 * WALL_IN, a1, a0, true); g.closePath(); g.fill(); }
  const gr = g.createRadialGradient(0, 0, 40, 0, 0, 255 * WALL_IN); gr.addColorStop(0, '#120d3a'); gr.addColorStop(1, '#070826'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 255 * WALL_IN - 1, 0, Math.PI * 2); g.fill(); });
const capM = new THREE.MeshStandardMaterial({ map: capTex, roughness: 0.85 });
const CAPS = [[V3(R, 0, 0), 0], [V3(0, 0, R), Math.PI / 2]].map(([p, ry]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(AV, 72), capM); m.position.copy(p); m.rotation.y = ry; TOKS.add(m); return m; });
// wall highlight ring on the right cut face (lights up on "wall")
const wallHi = new THREE.Mesh(new THREE.RingGeometry(AV * WALL_IN, AV * 0.93, 72), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0, depthWrite: false }));
wallHi.position.set(R, 0, 0.004); wallHi.renderOrder = 3; TOKS.add(wallHi);
// coils (high-temperature-superconducting tape, amber) every 30°, only around the solid three quarters
const coilM = new THREE.MeshStandardMaterial({ color: '#e8a33a', roughness: 0.4, metalness: 0.35, emissive: '#6a3a00', emissiveIntensity: 0.25 });
for (let k = 0; k < 9; k++) { const ph = (k + 0.5) * Math.PI / 6; const c = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.055, 10, 72), coilM); c.rotation.y = ph; c.position.set(R * Math.cos(ph), 0, -R * Math.sin(ph)); c.castShadow = true; TOKS.add(c); }
{ const cs = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.9, 40), paper('#5a5f8e')); cs.castShadow = true; TOK.add(cs);
  for (const y of [-0.6, 0, 0.6]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.312, 0.312, 0.16, 40), coilM); b.position.y = y; TOK.add(b); }
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.9, 0.1, 72), paper('#3a2f8f')); base.position.y = G + 0.05 - TY; base.receiveShadow = true; base.castShadow = true; TOK.add(base);
  for (let k = 0; k < 4; k++) { const ph = Math.PI / 4 + k * Math.PI / 2; if (k === 3) continue; const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.55, 16), paper('#7d84c4')); leg.position.set(R * Math.cos(ph), G + 0.1 + 0.275 - TY, -R * Math.sin(ph)); leg.castShadow = true; TOK.add(leg); } }
// plasma: a full ring for the wide shots, a three-quarter ring with glowing cut faces for the cross-section shots
const plasM = new THREE.MeshStandardMaterial({ color: '#ff5fae', emissive: '#ff2f8e', emissiveIntensity: 0.95, roughness: 0.3, transparent: true, opacity: 0.62, depthWrite: false });
const plasmaFull = flatTorus(R, AP, 40, 180, Math.PI * 2, plasM), plasmaCut = flatTorus(R, AP, 40, 132, ARC, paper('#b02a8f'));
const plasmaCore = flatTorus(R, AP * 0.42, 24, 180, Math.PI * 2, new THREE.MeshBasicMaterial({ color: '#fff0f8' }));
[plasmaFull, plasmaCut, plasmaCore].forEach((m) => (m.castShadow = false)); plasmaFull.renderOrder = 3;
const pcapTex = canvasTex(512, 512, (g) => { const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256); gr.addColorStop(0, '#fff6fb'); gr.addColorStop(0.3, '#ffc0e2'); gr.addColorStop(0.68, '#ff3d9a'); gr.addColorStop(0.92, '#c42a90'); gr.addColorStop(1, '#8a2486'); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 255, 0, Math.PI * 2); g.fill(); });
const PCAP = [[V3(R, 0, 0.006), 0], [V3(0.006, 0, R), Math.PI / 2]].map(([p, ry]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(AP, 72), new THREE.MeshBasicMaterial({ map: pcapTex })); m.position.copy(p); m.rotation.y = ry; m.renderOrder = 2; TOKS.add(m); return m; });
const plasLight = new THREE.PointLight('#ff4fa8', 5, 4.5, 1.6); plasLight.position.set(R * 0.68, 0, R * 0.68); TOK.add(plasLight);
// static glow along the exposed plasma arc (wide shots) and around the cut face (cross-section shots)
TOK.updateMatrixWorld(true);
const tokW = (x, y, z) => TOKS.localToWorld(V3(x, y, z));
const ARCH = Array.from({ length: 9 }, (_, i) => { const ph = ARC + (i + 0.5) / 9 * (Math.PI / 2); const s = halo(0.95, '#ff3d9a', scene, 0.2); s.position.copy(tokW(R * Math.cos(ph), 0, -R * Math.sin(ph))); return s; });
const FACEH = halo(1.25, '#ff3d9a', scene, 0.32); FACEH.position.copy(tokW(R, 0, 0.03));
const face = (u, v, dz = 0.02) => tokW(R + u, v, dz);   // point on the right cut face (u radial, v vertical before the ×KY stretch)
const C0 = tokW(R, 0, 0), N0 = tokW(R, 0, 1).sub(C0).normalize(), L0 = V3(0, 1, 0).cross(N0).normalize();   // face centre, face normal, face right
const pane = (c, n, l, up = 0) => c.clone().addScaledVector(N0, n).addScaledVector(L0, l).add(V3(0, up, 0));

// wall atoms: break off the tile lining, drift into the plasma and stay there
let s7 = 11; const rnd = () => ((s7 = (s7 * 16807) % 2147483647) / 2147483647);
const ATOMS = Array.from({ length: 16 }, (_, i) => { const a0 = (i / 16) * Math.PI * 2 + 0.25 + 0.3 * rnd(), a1 = a0 + (rnd() - 0.5) * 0.9, r1 = AP * (0.25 + 0.6 * rnd());
  return { a0, a1, r1, t0: E.atoms - 0.1 + i * 0.095 + 0.04 * rnd(), s: spr(0.055, GOLD, scene), h: halo(0.13, '#ffb52e', scene, 0), ray: i % 2 === 0 ? makeArrow(ORANGE, 0.012) : null }; });
const atomPos = (A, t) => { const u = outC(clamp((t - A.t0) / 1.0)); const a = lerp(A.a0, A.a1, u), r = lerp(AV * WALL_IN - 0.012, A.r1, u); return [r * Math.cos(a), r * Math.sin(a)]; };

// ------------------------------------------------------------------ control monitor (S6): trace of the plasma state drawn live on a paper screen
const MON = new THREE.Group(); scene.add(MON);
const monC = document.createElement('canvas'); monC.width = 640; monC.height = 400; const mg = monC.getContext('2d'); const monTex = new THREE.CanvasTexture(monC); monTex.colorSpace = THREE.SRGBColorSpace; monTex.anisotropy = 8;
{ const body = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.7, 0.07, 3, 0.03), paper('#2b2f7a')); body.castShadow = true; MON.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.6), new THREE.MeshBasicMaterial({ map: monTex })); scr.position.z = 0.037; MON.add(scr);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 0.05), paper('#5a5f8e')); neck.position.set(0, -0.48, -0.02); MON.add(neck);
  const foot = card(0.5, 0.03, 0.3, '#5a5f8e', P.lav); foot.position.set(0, -0.645, 0.02); MON.add(foot); }
MON.scale.setScalar(0.78); MON.position.copy(pane(C0, 1.25, -0.18)); MON.position.y = G + 0.66 * 0.78; MON.lookAt(MON.position.clone().add(N0.clone().multiplyScalar(1)).add(L0.clone().multiplyScalar(0.35)));
const stateAt = (tt) => 1 - 0.22 * prog(tt, E.warning - 0.35, E.warning + 0.5) * (1 - prog(tt, E.adjusts, E.adjusts + 0.7));   // plasma health 1 → 0.78 → 1
function drawMonitor(t) {
  const w = 640, h = 400; mg.fillStyle = '#0c1036'; mg.fillRect(0, 0, w, h);
  mg.fillStyle = '#8f95d6'; mg.font = '600 30px "Plex Mono"'; mg.textAlign = 'left'; mg.fillText('PLASMA STATE', 30, 50);
  mg.strokeStyle = 'rgba(143,149,214,0.35)'; mg.lineWidth = 2; for (const y of [120, 200, 280, 360]) { mg.beginPath(); mg.moveTo(30, y); mg.lineTo(610, y); mg.stroke(); }
  const t0 = sh('S6').in + 0.1, t1 = 21.7, tn = clamp(t, t0, t1), X = (tt) => 30 + 580 * (tt - t0) / (t1 - t0), Y = (s) => 150 + (1 - s) * 760;
  const bad = prog(t, E.warning - 0.35, E.warning + 0.1), good = prog(t, E.adjusts + 0.2, E.adjusts + 0.6);
  mg.lineWidth = 7; mg.lineJoin = 'round'; mg.strokeStyle = good > 0.5 ? GREEN : bad > 0.5 ? GOLD : CY; mg.beginPath();
  for (let k = 0; k <= 120; k++) { const tt = t0 + (tn - t0) * k / 120; const y = Y(stateAt(tt)); if (k) mg.lineTo(X(tt), y); else mg.moveTo(X(tt), y); } mg.stroke();
  mg.fillStyle = mg.strokeStyle; mg.beginPath(); mg.arc(X(tn), Y(stateAt(tn)), 11, 0, Math.PI * 2); mg.fill();
  if (bad > 0.01 && good < 0.99) { mg.save(); mg.globalAlpha = bad * (1 - good); mg.translate(560, 62); mg.fillStyle = GOLD; mg.beginPath(); mg.moveTo(0, -34); mg.lineTo(36, 28); mg.lineTo(-36, 28); mg.closePath(); mg.fill(); mg.fillStyle = '#0c1036'; mg.fillRect(-4, -14, 8, 26); mg.fillRect(-4, 16, 8, 7); mg.restore(); }
  if (good > 0.01) { mg.save(); mg.globalAlpha = good; mg.translate(560, 62); mg.fillStyle = GREEN; mg.beginPath(); mg.arc(0, 0, 34, 0, Math.PI * 2); mg.fill(); mg.strokeStyle = '#0c1036'; mg.lineWidth = 9; mg.lineCap = 'round'; mg.beginPath(); mg.moveTo(-15, 1); mg.lineTo(-4, 13); mg.lineTo(16, -11); mg.stroke(); mg.restore(); }
  monTex.needsUpdate = true;
}

// ------------------------------------------------------------------ record card: longest tokamak plasma (TRIAM-1M 18,974 s in 2003 · HH70 19,835 s on 11 Dec 2026)
const CHT = new THREE.Group(); scene.add(CHT); CHT.position.set(-9, G, 2);
const PX = (px) => px / 400 - 1.1, PY = (py) => 1.3 + (380 - py) / 400, HU = 110 / 400;   // HU: card units per hour (axis 0–6 h over 660 px)
{ const back = new THREE.Mesh(new RoundedBoxGeometry(2.3, 2.0, 0.08, 2, 0.05), paper('#efecff')); back.position.y = 1.3; back.castShadow = true; CHT.add(back);
  const fc = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.9), new THREE.MeshStandardMaterial({ roughness: 0.9, map: canvasTex(880, 760, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.fillStyle = '#14163a'; g.font = '700 58px "Space Grotesk"'; g.fillText('LONGEST TOKAMAK RUN', w / 2, 84);
    g.fillStyle = '#4a4f7a'; g.font = '700 32px "Space Grotesk"'; g.fillText('one steady plasma pulse', w / 2, 134);
    g.textAlign = 'left'; g.fillStyle = '#14163a'; g.font = '700 38px "Space Grotesk"'; g.fillText('TRIAM-1M · Japan · 2003', 150, 236); g.fillText('HH70 · Shanghai · 2026', 150, 416);
    g.strokeStyle = '#14163a'; g.lineWidth = 5; g.beginPath(); g.moveTo(150, 612); g.lineTo(810, 612); g.stroke(); g.lineWidth = 4;
    g.textAlign = 'center'; g.font = '700 30px "Space Grotesk"'; g.fillStyle = '#4a4f7a';
    for (let k = 0; k <= 6; k++) { const x = 150 + 110 * k; g.beginPath(); g.moveTo(x, 604); g.lineTo(x, 626); g.stroke(); g.fillText(`${k} h`, x, 664); }
    g.strokeStyle = 'rgba(20,22,58,0.25)'; g.setLineDash([10, 10]); g.lineWidth = 3; for (let k = 1; k <= 6; k++) { const x = 150 + 110 * k; g.beginPath(); g.moveTo(x, 262); g.lineTo(x, 600); g.stroke(); } }) }));
  fc.position.set(0, 1.3, 0.045); CHT.add(fc); }
const hbar = (col, emi) => { const geo = new THREE.BoxGeometry(1, 0.15, 0.08); geo.translate(0.5, 0, 0); const m = new THREE.Mesh(geo, emi ? new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: emi, roughness: 0.5 }) : paper(col)); m.castShadow = true; m.scale.x = 0.001; CHT.add(m); return m; };
const BAR_T = hbar(STEEL), BAR_H = hbar('#ff3d9a', 0.35), BAR_D = hbar(GOLD, 0.6);
BAR_T.position.set(PX(150), PY(300), 0.09); BAR_H.position.set(PX(150), PY(480), 0.09);
const H_T = 18974 / 3600, H_H = 19835 / 3600;
BAR_D.position.set(PX(150) + H_T * HU, PY(480), 0.1); BAR_D.scale.y = 1.25;
function valPlane(text, col, wpx = 320, fs = 50, align = 'center') { const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx / 400, 0.17), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, map: canvasTex(wpx, 68, (g, w, h) => { g.fillStyle = col; g.font = `700 ${fs}px "Space Grotesk"`; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(text, align === 'right' ? w - 4 : w / 2, h / 2 + 3); }) })); m.renderOrder = 6; CHT.add(m); return m; }
const VT = valPlane('18,974 s', '#3d4380', 240, 42, 'right'), VH = valPlane('19,835 s', '#c42a7c', 240, 42, 'right'), VD = valPlane('+14 min', '#a86e00', 220, 40);
VT.position.set(PX(810) - 0.3, PY(226), 0.12); VH.position.set(PX(810) - 0.3, PY(406), 0.12); VD.position.set(PX(150) + H_H * HU - 0.1, PY(552), 0.12);

// ------------------------------------------------------------------ payoff props (S7): a dark bulb (no electricity yet) and a clock dial filling to 5.5 hours
const BULB = new THREE.Group(); scene.add(BULB);
{ const glass = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 24), new THREE.MeshStandardMaterial({ color: '#7c82b8', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.72 })); glass.position.y = 0.56; BULB.add(glass);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 0.14, 24), new THREE.MeshStandardMaterial({ color: '#9aa0c8', roughness: 0.15, transparent: true, opacity: 0.55 })); neck.position.y = 0.33; BULB.add(neck);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 24), paper('#8d92c6')); cap.position.y = 0.17; BULB.add(cap);
  const fil = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.012, 6, 24, Math.PI), paper('#20234f')); fil.position.y = 0.53; BULB.add(fil); for (const sx of [-1, 1]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 6), paper('#20234f')); st.position.set(sx * 0.08, 0.43, 0); BULB.add(st); }
  const ped = card(0.42, 0.06, 0.42, '#3a2f8f', P.lav); ped.position.y = 0.03; BULB.add(ped); }
const CLK = new THREE.Group(); scene.add(CLK);
{ const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 64), [paper('#efecff'), new THREE.MeshStandardMaterial({ roughness: 0.9, map: canvasTex(512, 512, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 512, 512); g.translate(256, 256); g.strokeStyle = '#14163a'; g.lineCap = 'round';
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; g.lineWidth = k % 3 ? 6 : 12; g.beginPath(); g.moveTo(Math.sin(a) * 232, -Math.cos(a) * 232); g.lineTo(Math.sin(a) * (k % 3 ? 206 : 192), -Math.cos(a) * (k % 3 ? 206 : 192)); g.stroke(); }
    g.fillStyle = '#14163a'; g.beginPath(); g.arc(0, 0, 14, 0, Math.PI * 2); g.fill(); }) }), paper('#efecff')]);
  disc.rotation.x = Math.PI / 2; disc.position.y = 0.62; disc.castShadow = true; CLK.add(disc);
  const ped = card(0.5, 0.06, 0.3, '#3a2f8f', P.lav); ped.position.y = 0.03; CLK.add(ped); const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.06), paper('#5a5f8e')); post.position.y = 0.1; CLK.add(post); }
const arcM = new THREE.MeshBasicMaterial({ color: '#ff3d9a', side: THREE.DoubleSide }); const ARCM = new THREE.Mesh(new THREE.BufferGeometry(), arcM); ARCM.position.set(0, 0.62, 0.03); ARCM.renderOrder = 3; CLK.add(ARCM);
const HAND = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.34, 0.012), paper('#14163a')); HAND.geometry.translate(0, 0.17, 0); HAND.position.set(0, 0.62, 0.035); CLK.add(HAND);
let arcU = -1; function setArc(u) { if (Math.abs(u - arcU) < 1e-4) return; arcU = u; ARCM.geometry.dispose(); const th = Math.max(0.001, u * 5.5 / 12 * Math.PI * 2); ARCM.geometry = new THREE.RingGeometry(0.28, 0.42, 72, 1, Math.PI / 2 - th, th); HAND.rotation.z = -th; }
BULB.position.set(-0.62, G, 3.5); CLK.position.set(0.64, G, 3.5); const CABLE_C = new THREE.CatmullRomCurve3([V3(-1.38, G + 0.03, 1.32), V3(-1.2, G + 0.03, 2.3), V3(-0.8, G + 0.03, 3.0), V3(-0.62, G + 0.05, 3.42)]);
const CABLE = new THREE.Mesh(new THREE.TubeGeometry(CABLE_C, 64, 0.022, 8), paper('#20234f')); CABLE.castShadow = true; scene.add(CABLE); const CABLE_N = CABLE.geometry.index.count; BULB.rotation.y = 0.18; CLK.rotation.y = -0.18;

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
const LV = (a, b, u) => a.clone().lerp(b, u);
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') return SH(LV(pane(C0, 2.95, 0.05, 0.1), pane(C0, 2.86, 0.05, 0.1), u), pane(C0, 0, 0, 0.36), 40);
    return SH(L3([0.25, TY + 3.3, 6.6], [0.22, TY + 3.22, 6.42], u), V3(0, TY + 0.05, 0.3), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3([0.7, TY + 4.3, 9.2], [0.45, TY + 4.0, 8.6], u), V3(0, TY - 0.45, 0.1), 40); },
  S3: (t) => { const u = U('S3', t); return SH(L3([-9, G + 1.2, 9.4], [-9, G + 1.2, 9.15], u), V3(-9, G + 1.14, 2), 40); },
  S4: (t) => { const u = U('S4', t); return SH(LV(pane(C0, 3.0, 0.05, 0.12), pane(C0, 2.75, 0.04, 0.1), u), pane(C0, 0, 0, -0.03), 40); },
  S5: (t) => { const u = U('S5', t); return SH(LV(pane(C0, 2.05, 0.06, 0.05), pane(C0, 1.9, 0.05, 0.04), u), pane(C0, 0, 0, -0.02), 40); },
  S6: (t) => { const u = U('S6', t); return SH(LV(pane(C0, 4.7, -0.08, 0.3), pane(C0, 4.5, -0.07, 0.28), u), pane(C0, 0.6, -0.12, -0.36), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([0.0, TY + 2.5, 9.8], [0.0, TY + 2.4, 9.4], u), V3(0, TY - 0.8, 1.6), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.08, 1.8, 12.8], [0.05, 2.0, 13.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame state
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const xs = ['S4', 'S5', 'S6'].includes(id) || (id === 'S1' && HOOKV === 'B');   // cross-section shots (and frame-zero candidate B)
  VIS([CHT], id === 'S3'); VIS([sign], id === 'S8'); VIS([MON], id === 'S6'); VIS([plasmaFull, plasmaCore, ...ARCH], !xs); VIS([plasmaCut, FACEH], xs);
  // plasma health on the right cut face: S5 dims then shrinks (radiative losses → collapse), S6 dips on the warning and recovers on the adjustment
  let k = 1, b = 1;
  if (id === 'S5') { b = 1 - 0.45 * prog(t, E.radiating, E.radiating + 1.3) - 0.2 * prog(t, E.collapse - 0.1, E.collapse + 0.6); k = 1 - 0.38 * prog(t, E.collapse - 0.1, E.collapse + 0.6, outC); }
  if (id === 'S6') { const s = stateAt(t); b = 1 - (1 - s) * 2.0; k = s; drawMonitor(t); }
  PCAP[0].scale.set(k, k, 1); PCAP[0].material.color.setScalar(lerp(0.35, 1, b)); FACEH.material.opacity = 0.32 * b * k; FACEH.scale.setScalar(1.25 * (0.6 + 0.4 * k));
  plasLight.intensity = 5 * b;
  wallHi.material.opacity = id === 'S4' ? 0.85 * win(t, E.wall - 0.15, E.atoms + 0.3) : 0;
  // wall atoms (only on the right cut face)
  ATOMS.forEach((A, i) => { const on = xs && t >= A.t0 && id !== 'S1'; const [u, v] = atomPos(A, xs ? t : 0); const p = face(u, v, 0.03);
    const gl = id === 'S5' ? prog(t, E.glow - 0.1, E.glow + 0.35) : id === 'S6' ? 0.5 * prog(t, E.warning - 0.3, E.warning + 0.2) * (1 - prog(t, E.adjusts, E.adjusts + 0.6)) : 0;
    putV(A.s, p, on ? 1 : 0, (1 + 0.6 * gl) * (id === 'S4' ? outBack(clamp((t - A.t0) / 0.3)) : 1)); A.s.material.color.set(gl > 0.5 ? '#fff3c4' : GOLD);
    putV(A.h, p, on ? 0.8 * gl : 0, 1 + 0.2 * gl);
    if (A.ray) { const rl = id === 'S5' ? prog(t, E.radiating - 0.05 + 0.04 * i, E.radiating + 0.45 + 0.04 * i, outC) * (1 - 0.6 * prog(t, E.collapse + 0.2, E.collapse + 0.6)) : 0;
      const ang = A.a1; const from = face(A.r1 * Math.cos(ang) + 0.035 * Math.cos(ang), A.r1 * Math.sin(ang) + 0.035 * Math.sin(ang), 0.035), to = face((AV * WALL_IN - 0.02) * Math.cos(ang), (AV * WALL_IN - 0.02) * Math.sin(ang), 0.035);
      const d = to.clone().sub(from); setArrow(A.ray, from, d, d.length() * rl, rl > 0.02 ? 1 : 0); } });
  // record card
  if (id === 'S3') { BAR_T.scale.x = Math.max(0.001, H_T * HU * prog(t, E.n23 - 0.15, E.n23 + 0.75, ease)); VT.material.opacity = prog(t, E.n23 + 0.5, E.n23 + 0.8);
    BAR_H.scale.x = Math.max(0.001, H_H * HU * prog(t, E.record - 0.1, E.n14 + 0.35, ease)); VH.material.opacity = prog(t, E.n14 + 0.2, E.n14 + 0.5);
    BAR_D.visible = t > E.n14 + 0.1; BAR_D.scale.x = Math.max(0.001, (H_H - H_T) * HU * prog(t, E.n14 + 0.1, E.n14 + 0.35)); VD.material.opacity = prog(t, E.n14 + 0.3, E.n14 + 0.55); }
  // payoff props
  VIS([BULB, CLK, CABLE], id === 'S7');
  if (id === 'S7') { const pb = prog(t, E.noelec - 0.2, E.noelec + 0.25, outBack), pc = prog(t, E.power - 0.2, E.power + 0.25, outBack); BULB.scale.setScalar(Math.max(0.001, 1.25 * pb)); CLK.scale.setScalar(Math.max(0.001, 1.05 * pc)); CABLE.geometry.setDrawRange(0, Math.floor(CABLE_N * prog(t, E.noelec - 0.3, E.noelec + 0.2) / 6) * 6); setArc(prog(t, E.run - 0.3, E.run + 0.9, ease)); }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = xs ? 0.0005 : 0.0007; bokeh.uniforms.maxblur.value = 0.006;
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
const C = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', amber: 'rgba(176,112,0,0.95)', rose: 'rgba(176,40,90,0.95)', hot: 'rgba(196,78,20,0.95)', pink: 'rgba(190,36,120,0.95)' };
const fmt = (n) => n.toLocaleString('en-US');
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small(HOOKV === 'B' ? 'illustration · tokamak cross-section, not to scale' : 'illustration · tokamak cutaway, not to scale', 1);
  if (id === 'S2') { big('11 Dec 2026', 1370, win(t, 2.2, E.shanghai - 0.1), C.violet, { size: 80 }); big('HH70 · Shanghai', 1370, win(t, E.shanghai - 0.1, E.held - 0.05), C.teal, { size: 80 });
    big(`${fmt(Math.round(19835 * prog(t, E.held, E.long + 0.2, outC)))} s nonstop`, 1370, prog(t, E.held - 0.05, E.held + 0.15), C.pink, { size: 80 });
    small('Energy Singularity, 11 Dec 2026 · illustration', prog(t, 2.2, 2.5)); }
  if (id === 'S3') { big('record held since 2003', 1370, win(t, E.n23 - 0.1, E.n14 - 0.1), C.violet, { size: 70 }); big('beaten by 14 minutes', 1370, prog(t, E.n14 - 0.1, E.n14 + 0.15), C.pink, { size: 74 });
    small('Energy Singularity: 19,835 s vs TRIAM-1M 18,974 s', prog(t, 6.7, 7.0)); }
  if (id === 'S4') { big('the wall', 1370, win(t, E.wall - 0.15, E.atoms - 0.05), C.violet, { size: 84 }); big('wall atoms build up inside', 1370, prog(t, E.atoms - 0.05, E.atoms + 0.2), C.amber, { size: 68 });
    small('illustration · cross-section, not to scale', prog(t, 10.15, 10.45)); }
  if (id === 'S5') { big('trapped atoms glow', 1370, win(t, E.glow - 0.15, E.radiating - 0.05), C.amber, { size: 74 }); big('heat radiates away', 1370, win(t, E.radiating - 0.05, E.collapse - 0.1), C.hot, { size: 74 });
    big('the plasma can collapse', 1370, prog(t, E.collapse - 0.1, E.collapse + 0.15), C.rose, { size: 70 }); small('Energy Singularity: radiative collapse risk', prog(t, 14.1, 14.4)); }
  if (id === 'S6') { big('AI spots warning signs', 1370, win(t, E.ai - 0.1, E.adjusts - 0.05), C.amber, { size: 70 }); big('adjusts in real time', 1370, prog(t, E.adjusts - 0.05, E.adjusts + 0.2), C.green, { size: 74 });
    small('AI real-time diagnosis and control · illustration', prog(t, 17.4, 17.7)); }
  if (id === 'S7') { big('no electricity yet', 1370, win(t, E.noelec - 0.25, E.power - 0.1), C.rose, { size: 76 }); big('plants must run for hours', 1370, prog(t, E.power - 0.1, E.power + 0.15), C.teal, { size: 70 });
    small('Interesting Engineering, 13 Dec: no net energy gain', prog(t, 22.0, 22.3)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
