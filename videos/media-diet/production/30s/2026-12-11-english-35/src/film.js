// Media Diet · 30 s English episode 35 — "A battery of air?" China Energy Engineering's (CEEC) "Nengchu-1" Tai'an, Shandong project, billed by CEEC as
// the world's first 350 MW compressed-air energy storage plant, made its first grid connection on 10 Dec 2026 (Science and Technology Daily and CCTV News,
// both citing CEEC, 10 Dec 2026): one 350 MW non-supplementary-fired salt-cavern unit, 8 h to store and 4 h to release, 1.4 million kWh per full charge,
// system efficiency over 70%, old salt cavern about 1,000 m deep. Mechanism (CEEC/CCTV; PNNL "Compressed Air Energy Storage"): spare power drives compressors
// that push air into the cavern; the compression heat is kept in hot-water heat storage; at peak demand the air is released, reheated by that heat and
// expanded through a turbine-generator (adiabatic CAES reuses the compression heat; no fuel is burned). Style recipe: LAYERED TECH CUTAWAY (context/11),
// renderer core as english-29…34. Plant, strata, cavern shape and chart are generic illustrations, not to scale (no CEEC or CCTV artwork).
// Frame-zero candidates: A = full cutaway (plant + shaft + glowing cavern) / ?hook=B = close on the glowing cavern. Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'A';   // frame-zero candidates: A (full cutaway) = exported winner at 160 px; B (close on the cavern) rejected
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const front = new THREE.DirectionalLight('#fff1e0', 0.55); front.position.set(-3, 4, 10); scene.add(front);
const KEY0 = key.intensity;
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const G = DESK + 0.03;
let rs = 35; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const CY = '#2addfa', GOLD = '#ffd23f', GREEN = '#3ddc84', ORANGE = '#ff7a3d', HOT = '#ff8a3d';
const cHot = new THREE.Color(HOT), cCool = new THREE.Color(CY), cTmp = new THREE.Color();
const spinI = (t, a, b) => { if (t <= a) return 0; const te = Math.min(t, b); let s = 0; const n = 24; for (let i = 0; i < n; i++) { const x0 = a + (te - a) * i / n, x1 = a + (te - a) * (i + 1) / n; s += (prog(x0, a, b) + prog(x1, a, b)) / 2 * (x1 - x0); } return s + Math.max(0, t - b); };
const hump = (t, a, b, c) => prog(t, a, b, outC) - prog(t, b, c);
function pl3(pts) { const segs = []; let L = 0; for (let i = 1; i < pts.length; i++) { const a = V3(...pts[i - 1]), b = V3(...pts[i]); const l = a.distanceTo(b); segs.push([a, b, l, L]); L += l; } return { segs, L, pts }; }
function at3(P, s) { s = clamp(s, 0, P.L); for (const [a, b, l, L0] of P.segs) if (s <= L0 + l + 1e-9) return a.clone().lerp(b, (s - L0) / Math.max(l, 1e-6)); return P.segs[P.segs.length - 1][1].clone(); }
const dotTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function spr(w, col, parent, top = false) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: col, transparent: true, depthWrite: false, depthTest: !top })); s.scale.set(w, w, 1); s.userData.w = w; s.renderOrder = top ? 8 : 4; s.visible = false; parent.add(s); return s; }
function putS(s, x, y, z, a = 1, k = 1) { s.visible = a > 0.01 && k > 0.01; if (!s.visible) return; s.position.set(x, y, z); s.material.opacity = clamp(a); s.scale.set(s.userData.w * k, s.userData.w * k, 1); }
function flow(arr, P, t, speed, rate, col, dy = 0) { const n = arr.length; arr.forEach((s, i) => { const u = ((((t * speed) / P.L + i / n) % 1) + 1) % 1; const p = at3(P, u * P.L); const edge = clamp(Math.min(u / 0.06, (1 - u) / 0.06));
  putS(s, p.x, p.y + dy, p.z, rate * edge); if (s.visible) s.material.color.copy(col(u)); }); }
function tagTex(text, bg = '#f3f1ff', fg = '#14163a', w = 512, h = 96, fs = 60) { return canvasTex(w, h, (g) => { g.fillStyle = bg; rr(g, 0, 0, w, h, h / 2.6); g.fill(); g.fillStyle = fg; g.font = `700 ${fs}px "Space Grotesk"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4); }); }
function tagPlane(text, w, h, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tagTex(text, o.bg, o.fg, o.pw || 512, o.ph || Math.round(512 * h / w), o.fs || 60), transparent: true, opacity: 1, depthWrite: false })); m.renderOrder = 6; return m; }

// ------------------------------------------------------------------ the cutaway diorama: strata block with a well shaft and a salt cavern (illustrative, not to scale)
const DIO = new THREE.Group(); scene.add(DIO); DIO.position.set(0, G, 0);
const WD = 3.6, YS = 2.5, DEP = 0.5, SHW = 0.075, YT = YS + 0.06;
const CAVC = [0, 0.7], CAVR = [0.88, 0.45];
const cavPt = (a) => { const r = 1 + 0.07 * Math.sin(3 * a + 0.5) + 0.04 * Math.cos(5 * a); return [CAVC[0] + CAVR[0] * r * Math.cos(a), CAVC[1] + CAVR[1] * r * Math.sin(a)]; };
const CAV = []; for (let k = 0; k <= 72; k++) { const a = (80 - 340 * k / 72) * Math.PI / 180; CAV.push(cavPt(a)); }
const CAVTOP = Math.min(CAV[0][1], CAV[CAV.length - 1][1]);
{ const s = new THREE.Shape(); s.moveTo(-WD / 2, 0); s.lineTo(WD / 2, 0); s.lineTo(WD / 2, YS); s.lineTo(SHW, YS); s.lineTo(SHW, CAV[0][1]);
  CAV.forEach(([x, y]) => s.lineTo(x, y)); s.lineTo(-SHW, CAV[CAV.length - 1][1]); s.lineTo(-SHW, YS); s.lineTo(-WD / 2, YS); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: DEP, bevelEnabled: false, curveSegments: 4 }); geo.translate(0, 0, -DEP);
  const strata = canvasTex(1152, 800, (g, w, h) => { const Y = (y) => (1 - y / YS) * h; const band = (y0, y1, col, amp, ph) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, Y(y0)); for (let x = 0; x <= w; x += 16) g.lineTo(x, Y(y1) + amp * Math.sin(x / 70 + ph) + amp * 0.5 * Math.sin(x / 23 + ph * 2)); g.lineTo(w, Y(y0)); g.closePath(); g.fill(); };
    band(0, YS, '#5e4636', 0, 0); band(0, 2.31, '#8b6b4c', 5, 1); band(0, 1.93, '#5b4f7a', 6, 2.2); band(0, 1.56, '#a999c6', 7, 0.7); band(0, 0.1, '#4a3f66', 3, 1.4);
    let s2 = 11; const r2 = () => ((s2 = (s2 * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 700; i++) { const x = r2() * w, y = Y(2.31) + r2() * (Y(1.93) - Y(2.31)); g.fillStyle = 'rgba(255,230,190,0.25)'; g.fillRect(x, y, 3, 3); }
    g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 3; for (let k = 0; k < 7; k++) { const y = Y(1.9 - 0.05 * k); g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 30) g.lineTo(x, y + 4 * Math.sin(x / 50 + k)); g.stroke(); }
    for (let i = 0; i < 900; i++) { const x = r2() * w, y = Y(1.5) + r2() * (Y(0.14) - Y(1.5)); g.fillStyle = r2() < 0.5 ? 'rgba(90,70,140,0.35)' : 'rgba(255,255,255,0.45)'; g.save(); g.translate(x, y); g.rotate(r2() * 3); g.fillRect(-3, -3, 6, 6); g.restore(); }
    g.strokeStyle = 'rgba(70,55,120,0.3)'; g.lineWidth = 2; for (let k = 0; k < 9; k++) { const y = Y(1.45 - 0.15 * k); g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 30) g.lineTo(x, y + 3 * Math.sin(x / 90 + k * 1.3)); g.stroke(); }
    g.fillStyle = '#ece6ff'; g.font = '700 46px "Space Grotesk"'; g.textAlign = 'left'; g.fillText('SALT LAYER', 36, Y(1.36)); g.fillStyle = 'rgba(255,240,220,0.7)'; g.font = '700 34px "Space Grotesk"'; g.fillText('ROCK', 36, Y(2.0)); });
  strata.repeat.set(1 / WD, 1 / YS); strata.offset.set(0.5, 0);
  const capM = new THREE.MeshStandardMaterial({ map: strata, roughness: 0.92, bumpMap: grain, bumpScale: 1.5 });
  const blk = new THREE.Mesh(geo, [capM, paper('#d6cbe6')]); blk.castShadow = true; blk.receiveShadow = true; DIO.add(blk);
  const inner = canvasTex(1152, 800, (g, w, h) => { g.fillStyle = '#231f4a'; g.fillRect(0, 0, w, h); let s3 = 5; const r3 = () => ((s3 = (s3 * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${150 + r3() * 80},${140 + r3() * 70},${220},${0.08 + r3() * 0.14})`; g.beginPath(); const x = r3() * w, y = r3() * h, s = 10 + r3() * 26; g.moveTo(x, y - s); g.lineTo(x + s * 0.8, y); g.lineTo(x, y + s); g.lineTo(x - s * 0.8, y); g.closePath(); g.fill(); } });
  const back = new THREE.Mesh(new THREE.BoxGeometry(WD, YS, 0.6), [paper('#8a7aa8'), paper('#8a7aa8'), paper('#8a7aa8'), paper('#8a7aa8'), new THREE.MeshStandardMaterial({ map: inner, roughness: 0.95 }), paper('#8a7aa8')]);
  back.position.set(0, YS / 2, -DEP - 0.3); back.castShadow = true; back.receiveShadow = true; DIO.add(back); }
const top = card(WD + 0.04, 0.06, 1.14, '#3fae6a', '#2f8f55'); top.position.set(0, YS + 0.03, -0.55); DIO.add(top);
const cavShape = new THREE.Shape(); CAV.forEach(([x, y], i) => (i ? cavShape.lineTo(x, y) : cavShape.moveTo(x, y))); cavShape.closePath();
const cavGlow = new THREE.Mesh(new THREE.ShapeGeometry(cavShape), glowMat('#6fc4ff', 0)); cavGlow.position.z = -DEP + 0.012; DIO.add(cavGlow);
const cavGlow2 = new THREE.Mesh(new THREE.ShapeGeometry(cavShape), glowMat('#7fb8ff', 0)); cavGlow2.scale.set(0.7, 0.62, 1); cavGlow2.position.set(CAVC[0] * 0.3, CAVC[1] * 0.38, -DEP + 0.02); DIO.add(cavGlow2);
const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, YS - CAVTOP + 0.06, 16), paper('#b9b4d6')); casing.position.set(0, (YS + CAVTOP) / 2 - 0.03, -0.3); DIO.add(casing);
// depth ruler on the cut face (CCTV: the old salt cavern lies about 1,000 m down)
const RUL = new THREE.Group(); DIO.add(RUL);
const rulM = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0, depthWrite: false });
{ const x = 0.3, y0 = CAVTOP + 0.02, y1 = YS - 0.02; const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.018, y1 - y0), rulM); bar.position.set(x, (y0 + y1) / 2, 0.006); RUL.add(bar);
  for (const y of [y0, y1]) { const tk = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.018), rulM); tk.position.set(x, y, 0.006); RUL.add(tk); }
  const tg = tagPlane('≈ 1,000 m', 0.62, 0.15, { bg: '#ffd23f', fg: '#14163a', fs: 62 }); tg.position.set(x + 0.4, (y0 + y1) / 2, 0.01); RUL.add(tg); RUL.userData.tag = tg; }

// ------------------------------------------------------------------ surface plant on top (generic: compressor hall, hot-water tanks, wellhead, turbine hall, grid line)
function bladeTex(col, n) { return canvasTex(256, 256, (g) => { g.fillStyle = '#1b1f4a'; g.beginPath(); g.arc(128, 128, 127, 0, Math.PI * 2); g.fill(); g.fillStyle = col;
  for (let k = 0; k < n; k++) { g.save(); g.translate(128, 128); g.rotate(k * 2 * Math.PI / n); g.beginPath(); g.moveTo(-10, -20); g.quadraticCurveTo(-34, -70, -10, -118); g.lineTo(18, -116); g.quadraticCurveTo(0, -70, 12, -20); g.closePath(); g.fill(); g.restore(); }
  g.fillStyle = '#f3f1ff'; g.beginPath(); g.arc(128, 128, 22, 0, Math.PI * 2); g.fill(); }); }
function hall(x, label, col, n) { const g = new THREE.Group(); g.position.set(x, YT, -0.5); DIO.add(g);
  const box = card(0.62, 0.34, 0.46, '#e9e4ff', '#cfc8ff', 'z'); box.position.y = 0.17; g.add(box);
  const roof = card(0.66, 0.035, 0.5, '#7c3fda', '#a359fa'); roof.position.y = 0.357; g.add(roof);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 48), paper('#2b2f5e')); ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.15, 0.24); g.add(ring);
  const rot = new THREE.Mesh(new THREE.CircleGeometry(0.115, 48), new THREE.MeshBasicMaterial({ map: bladeTex(col, n) })); rot.position.set(0, 0.15, 0.257); g.add(rot); g.userData.rot = rot;
  const tag = tagPlane(label, 0.5, 0.075, { fs: 58 }); tag.position.set(0, 0.3, 0.233); g.add(tag); return g; }
const COMP = hall(-1.0, 'COMPRESSOR', '#2addfa', 7), TURB = hall(1.0, 'TURBINE', '#ffb020', 9);
const TANKS = [-0.2, 0.2].map((x) => { const g = new THREE.Group(); g.position.set(x, YT, -0.82); DIO.add(g);
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.5, 40, 1, true), new THREE.MeshStandardMaterial({ color: '#dfe6ff', transparent: true, opacity: 0.3, roughness: 0.3, side: THREE.DoubleSide, depthWrite: false })); shell.position.y = 0.27; g.add(shell);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.146, 0.146, 0.03, 40), paper('#e9e4ff')); cap.position.y = 0.535; cap.castShadow = true; g.add(cap);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 40), paper('#c9c6dc')); base.position.y = 0.015; g.add(base);
  const lvl = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 1, 40), new THREE.MeshStandardMaterial({ color: ORANGE, emissive: '#ff5a1d', emissiveIntensity: 0.9, roughness: 0.5 })); g.add(lvl); g.userData.lvl = lvl; return g; });
const setTank = (g, h) => { const L = Math.max(0.005, 0.48 * h); g.userData.lvl.scale.y = L; g.userData.lvl.position.y = 0.03 + L / 2; };
const tankTag = tagPlane('HOT WATER', 0.46, 0.075, { bg: '#ff7a3d', fg: '#ffffff', fs: 58 }); tankTag.position.set(0, YT + 0.64, -0.82); DIO.add(tankTag);
const WELL = new THREE.Group(); WELL.position.set(0, YT, -0.3); DIO.add(WELL);
{ const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.2, 24), paper('#d23d7c')); p.position.y = 0.1; p.castShadow = true; WELL.add(p);
  const wh = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.013, 10, 32), paper('#ffd23f')); wh.rotation.x = Math.PI / 2; wh.position.y = 0.21; WELL.add(wh); }
const tube = (pts, r, mat) => { const cp = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) cp.add(new THREE.LineCurve3(V3(...pts[i]), V3(...pts[i + 1]))); const m = new THREE.Mesh(new THREE.TubeGeometry(cp, 40 * (pts.length - 1), r, 10, false), mat); DIO.add(m); return m; };
const PY0 = YT + 0.12;
const P_CH = pl3([[-0.69, PY0, -0.45], [-0.2, PY0, -0.66], [-0.05, PY0, -0.33]]);           // compressor → hot-water tank (heat out) → wellhead
const P_DIS = pl3([[0.05, PY0, -0.33], [0.2, PY0, -0.66], [0.69, PY0, -0.45]]);             // wellhead → hot-water tank (heat back) → turbine
tube(P_CH.pts, 0.026, paper('#c9c6dc')); tube(P_DIS.pts, 0.026, paper('#c9c6dc'));
const P_SH = pl3([[0, YS + 0.02, -0.13], [0, CAVTOP - 0.1, -0.13]]);                     // down the shaft
// grid line on the back edge: pylons + wire + drops to both halls
const YW = YT + 0.72;
function pylon(x, y0, h) { const g = new THREE.Group(); g.position.set(x, y0, -0.95); DIO.add(g); const m = paper('#c9c6dc');
  for (const s of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, h, 0.03), m); leg.position.set(s * 0.07, h / 2, 0); leg.rotation.z = s * 0.06; leg.castShadow = true; g.add(leg); }
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.03), m); arm.position.y = h - 0.02; g.add(arm);
  for (let k = 1; k < 4; k++) { const br = new THREE.Mesh(new THREE.BoxGeometry(0.16 - 0.02 * k, 0.018, 0.018), m); br.position.y = h * k / 4; g.add(br); } return g; }
pylon(-1.55, YT, YW - YT + 0.03); pylon(1.55, YT, YW - YT + 0.03); pylon(-3.0, 0, YW + 0.03); pylon(3.0, 0, YW + 0.03);
const wireM = paper('#c9c6dc', { roughness: 0.6 });
tube([[-3.0, YW, -0.95], [3.0, YW, -0.95]], 0.011, wireM); tube([[-1.0, YW, -0.95], [-1.0, YT + 0.375, -0.72]], 0.011, wireM); tube([[1.0, YW, -0.95], [1.0, YT + 0.375, -0.72]], 0.011, wireM);
const dropGlow = tube([[1.0, YW, -0.95], [1.0, YT + 0.375, -0.72]], 0.03, glowMat(GOLD, 0));
const G_IN = [pl3([[-3.0, YW, -0.95], [-1.0, YW, -0.95], [-1.0, YT + 0.38, -0.72]]), pl3([[3.0, YW, -0.95], [-1.0, YW, -0.95], [-1.0, YT + 0.38, -0.72]])];
const G_OUT = [pl3([[1.0, YT + 0.38, -0.72], [1.0, YW, -0.95], [3.0, YW, -0.95]]), pl3([[1.0, YT + 0.38, -0.72], [1.0, YW, -0.95], [-3.0, YW, -0.95]])];
// particles
const AIR_CH = Array.from({ length: 12 }, () => spr(0.075, CY, DIO)), AIR_DIS = Array.from({ length: 12 }, () => spr(0.075, CY, DIO)), AIR_SH = Array.from({ length: 16 }, () => spr(0.07, CY, DIO));
const GP = [0, 1, 2, 3].map(() => Array.from({ length: 9 }, () => spr(0.08, GOLD, DIO)));
const NCAV = 110; const CAVP = Array.from({ length: NCAV }, (_, i) => { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.84; const s = spr(0.05 + 0.025 * rnd(), '#bff4ff', DIO);
  s.userData.b = [CAVC[0] + CAVR[0] * r * Math.cos(a), CAVC[1] + CAVR[1] * r * Math.sin(a), -0.07 - rnd() * 0.36]; s.userData.ph = [rnd() * 6.3, rnd() * 6.3, 0.8 + rnd()]; return s; });

// ------------------------------------------------------------------ chart card (CCTV, 10 Dec 2026: 8 h to store, 4 h to release, 1.4 million kWh per full charge; CEEC via S&T Daily: efficiency over 70%)
const CHT = new THREE.Group(); scene.add(CHT); CHT.position.set(-9, G, 0);
const PX = (px) => px / 400 - 0.95, PY = (py) => 1.45 + (440 - py) / 400;
{ const back = new THREE.Mesh(new RoundedBoxGeometry(2.0, 2.3, 0.08, 2, 0.05), paper('#efecff')); back.position.y = 1.45; back.castShadow = true; CHT.add(back); }
const faceTex = (title, rows, axis) => canvasTex(760, 880, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = '#14163a'; g.font = '700 66px "Space Grotesk"'; g.fillText(title, w / 2, 96);
  rows.forEach(([y, a]) => { g.textAlign = 'left'; g.fillStyle = '#14163a'; g.font = '700 46px "Space Grotesk"'; g.fillText(a, 60, y); g.fillStyle = 'rgba(20,22,58,0.1)'; rr(g, 60, y + 24, 640, 78, 16); g.fill(); });
  if (axis) { g.fillStyle = '#4a4f7a'; g.font = '700 32px "Space Grotesk"'; g.textAlign = 'center'; axis.forEach(([x, s]) => { g.fillRect(x - 2, 512, 4, 18); g.fillText(s, x, 566); }); } });
const FACE6 = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.2), new THREE.MeshStandardMaterial({ map: faceTex('ONE FULL CYCLE', [[200, 'store'], [372, 'release at 350 MW']], [[60, '0'], [220, '2'], [380, '4'], [540, '6'], [700, '8 h']]), roughness: 0.9 }));
const FACE7 = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.2), new THREE.MeshStandardMaterial({ map: faceTex('ENERGY BACK', [[200, 'in'], [372, 'out']], [[60, '0'], [380, '50'], [508, '70'], [700, '100%']]), roughness: 0.9 }));
for (const f of [FACE6, FACE7]) { f.position.set(0, 1.45, 0.045); CHT.add(f); }
const barMat = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.6 });
const HB = { a: new THREE.Mesh(new THREE.BoxGeometry(1, 0.17, 0.06), barMat('#2a9fbf')), b: new THREE.Mesh(new THREE.BoxGeometry(1, 0.17, 0.06), barMat(ORANGE)) };
Object.values(HB).forEach((b) => CHT.add(b));
const setHB = (b, y, frac, col) => { const w = Math.max(0.0005, 1.6 * frac); b.scale.x = w; b.position.set(PX(60) + w / 2, PY(y + 63), 0.08); b.visible = frac > 0.003; if (col) b.material.color.set(col), b.material.emissive.set(col); };
function valPlane(text, col, wpx = 320, fs = 50) { const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx / 400, 0.17), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, map: canvasTex(wpx, 68, (g, w, h) => { g.fillStyle = col; g.font = `700 ${fs}px "Space Grotesk"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 3); }) })); m.renderOrder = 6; CHT.add(m); return m; }
const V8H = valPlane('8 h', '#ffffff'), V4H = valPlane('4 h', '#ffffff'), V100 = valPlane('100', '#ffffff'), V70 = valPlane('over 70', '#14163a', 360, 46);
V8H.position.set(PX(620), PY(263), 0.12); V4H.position.set(PX(300), PY(435), 0.12); V100.position.set(PX(620), PY(263), 0.12); V70.position.set(PX(610), PY(435), 0.12);
// running energy counter on the card (kWh), redrawn only when its value changes
const cntC = document.createElement('canvas'); cntC.width = 720; cntC.height = 150; const cntG = cntC.getContext('2d'); const cntT = new THREE.CanvasTexture(cntC); cntT.colorSpace = THREE.SRGBColorSpace;
const CNT = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.375), new THREE.MeshBasicMaterial({ map: cntT, transparent: true })); CNT.position.set(0, PY(700), 0.06); CNT.renderOrder = 6; CHT.add(CNT); let cntLast = '';
function setCount(v) { const s = Math.round(v).toLocaleString('en-US') + ' kWh'; if (s === cntLast) return; cntLast = s; cntG.clearRect(0, 0, 720, 150); cntG.fillStyle = '#14163a'; rr(cntG, 10, 10, 700, 130, 30); cntG.fill();
  cntG.fillStyle = '#ffd23f'; cntG.font = '700 84px "Space Grotesk"'; cntG.textAlign = 'center'; cntG.textBaseline = 'middle'; cntG.fillText(s, 360, 80); cntT.needsUpdate = true; }
setCount(0);
// "no fuel burned": flame with a strike, printed on its own plane
const NOFUEL = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.45), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, map: canvasTex(720, 180, (g) => { g.fillStyle = '#14163a'; rr(g, 10, 10, 700, 160, 34); g.fill();
  g.save(); g.translate(120, 92); g.fillStyle = '#ff7a3d'; g.beginPath(); g.moveTo(0, -62); g.bezierCurveTo(40, -20, 52, 10, 40, 40); g.quadraticCurveTo(0, 74, -40, 40); g.bezierCurveTo(-52, 10, -30, -10, -14, -30); g.bezierCurveTo(-10, -10, -4, -4, 0, -62); g.fill();
  g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(0, -8); g.bezierCurveTo(20, 14, 22, 30, 14, 44); g.quadraticCurveTo(0, 56, -14, 44); g.bezierCurveTo(-22, 30, -12, 14, 0, -8); g.fill();
  g.strokeStyle = '#ff4d8f'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(-56, 56); g.lineTo(56, -56); g.stroke(); g.restore();
  g.fillStyle = '#ffffff'; g.font = '700 64px "Space Grotesk"'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('no fuel burned', 210, 94); }) }));
NOFUEL.position.set(0, PY(700), 0.07); NOFUEL.renderOrder = 6; CHT.add(NOFUEL);
const MARK70 = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.62), new THREE.MeshBasicMaterial({ color: '#d23d7c', transparent: true, opacity: 0 })); MARK70.position.set(PX(508), PY(370), 0.1); MARK70.renderOrder = 7; CHT.add(MARK70);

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
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') return SH(L3([0.3, G + 1.3, 4.5], [0.28, G + 1.27, 4.3], u), V3(0, G + 0.95, -0.25), 40);
    return SH(L3([0.55, G + 2.6, 10.4], [0.5, G + 2.56, 10.0], u), V3(0, G + 1.95, -0.3), 40); },
  S2: (t) => { const a = prog(t, sh('S2').in, sh('S2').out, ease); return SH(L3([1.55, G + YT + 0.95, 2.4], [0.9, G + YT + 1.5, 4.6], a), L3([0.95, G + YT + 0.32, -0.6], [0.45, G + YT + 0.22, -0.55], a), 40); },
  S3: (t) => { const a = prog(t, 5.9, 8.7, ease); return SH(L3([-0.45, G + 3.25, 5.2], [0.25, G + 1.55, 6.3], a), L3([-0.35, G + 2.25, -0.4], [0.1, G + 1.155, -0.3], a), 40); },
  S4: (t) => { const u = U('S4', t); return SH(L3([-0.5, G + YT + 1.45, 3.85], [-0.45, G + YT + 1.35, 3.6], u), V3(-0.5, G + YT + 0.12, -0.55), 40); },
  S5: (t) => { const u = U('S5', t); return SH(L3([1.35, G + YT + 0.85, 3.3], [1.15, G + YT + 0.8, 3.0], u), V3(0.45, G + YT + 0.2, -0.45), 40); },
  S6: (t) => { const u = U('S6', t); return SH(L3([-9, G + 1.45, 8.3], [-9, G + 1.45, 8.05], u), V3(-9, G + 1.42, 0), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([-9, G + 1.45, 8.05], [-9, G + 1.45, 7.85], u), V3(-9, G + 1.42, 0), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.3, 1.75, 11.8], [0.25, 1.95, 12.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame state
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
const coolC = () => cCool, hotC = () => cHot;
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const isB = id === 'S1' && HOOKV === 'B';
  const dioOn = ['S1', 'S2', 'S3', 'S4', 'S5'].includes(id);
  VIS([DIO], dioOn); VIS([CHT], id === 'S6' || id === 'S7'); VIS([sign], id === 'S8');
  key.intensity = KEY0;
  if (dioOn) {
    // charging (spare power in → compressor → heat to tanks → air down the shaft) and discharging (air up → reheated → turbine → grid)
    const chg = id === 'S1' ? 0.85 : id === 'S3' ? prog(t, 5.8, 6.4) : id === 'S4' ? 1 : 0;
    const dis = id === 'S2' ? prog(t, 1.6, 2.2) : id === 'S5' ? prog(t, 13.8, 14.4) : 0;
    const fillL = id === 'S1' ? 0.92 : id === 'S3' ? 0.22 + 0.7 * prog(t, 6.6, 9.7) : id === 'S5' ? 0.92 - 0.38 * prog(t, 14.2, 16.6) : 0.92;
    const heat = id === 'S3' ? 0.25 + 0.12 * prog(t, 6.5, 9.8) : id === 'S4' ? 0.38 + 0.52 * prog(t, E.tanks - 0.6, 13.3) : id === 'S5' ? 0.9 - 0.45 * prog(t, 14.6, 16.6) : 0.7;
    TANKS.forEach((g) => setTank(g, heat));
    COMP.userData.rot.rotation.z = -11 * (id === 'S1' ? 0.85 * t : id === 'S3' ? spinI(t, 5.8, 6.4) : id === 'S4' ? t : 0);
    TURB.userData.rot.rotation.z = -9 * (id === 'S2' ? spinI(t, 1.6, 2.2) : id === 'S5' ? spinI(t, 13.8, 14.4) : 0);
    const uT = P_CH.segs[0][2] / P_CH.L, uT2 = P_DIS.segs[0][2] / P_DIS.L;
    const hotPulse = id === 'S4' ? 0.35 + 0.65 * prog(t, E.heats - 0.3, E.heats + 0.2) : 1;
    flow(AIR_CH, P_CH, t, 0.55, chg, (u) => cTmp.copy(cCool).lerp(cHot, (1 - prog(u, uT - 0.05, uT + 0.12, (x) => x)) * hotPulse), 0.04);
    flow(AIR_DIS, P_DIS, t, 0.55, dis, (u) => cTmp.copy(cCool).lerp(cHot, prog(u, uT2 - 0.05, uT2 + 0.12, (x) => x)), 0.04);
    const shR = Math.max(chg, dis); const shDir = dis > chg ? -1 : 1;
    AIR_SH.forEach((s, i) => { const u = ((((t * 0.55 * shDir) / P_SH.L + i / AIR_SH.length) % 1) + 1) % 1; const p = at3(P_SH, u * P_SH.L); putS(s, p.x + 0.018 * Math.sin(i * 2.1), p.y, p.z, shR * clamp(Math.min(u / 0.05, (1 - u) / 0.08))); });
    const gIn = id === 'S3' ? prog(t, 5.7, 6.1) : id === 'S1' ? 0.8 : id === 'S4' ? 1 : 0, gOut = id === 'S2' ? prog(t, E.connected, E.connected + 0.4) : id === 'S5' ? prog(t, E.spins, E.spins + 0.4) : 0;
    GP.forEach((arr, k) => { if (k < 2) flow(arr, G_IN[k], t, 1.3, gIn, () => cTmp.set(GOLD)); else flow(arr, G_OUT[k - 2], t, 1.3, gOut, () => cTmp.set(GOLD)); });
    dropGlow.material.opacity = id === 'S2' ? 0.9 * hump(t, E.connected - 0.05, E.connected + 0.12, E.connected + 0.9) + 0.25 * gOut : id === 'S5' ? 0.3 * gOut : 0;
    // cavern: glow + air dots appear as the pressure rises
    cavGlow.material.opacity = 0.08 + 0.34 * fillL; cavGlow2.material.opacity = 0.18 * fillL;
    CAVP.forEach((s, i) => { const b = s.userData.b, ph = s.userData.ph; const k = clamp(fillL * NCAV - i); const sp = 0.5 + 0.8 * Math.max(chg, dis);
      putS(s, b[0] + 0.035 * Math.sin(t * ph[2] * sp + ph[0]), b[1] + 0.025 * Math.cos(t * ph[2] * sp * 1.3 + ph[1]), b[2], 0.9 * k, 0.8 + 0.2 * fillL); });
    rulM.opacity = id === 'S3' ? prog(t, E.kilometer - 0.35, E.kilometer) : 0; RUL.userData.tag.material.opacity = rulM.opacity; RUL.visible = rulM.opacity > 0.01;
  }
  if (id === 'S6' || id === 'S7') { const six = id === 'S6'; FACE6.visible = six; FACE7.visible = !six;
    if (six) { const ka = prog(t, E.eight - 0.1, E.eight + 0.9), kb = prog(t, E.four - 0.05, E.million + 0.2, (x) => x);
      setHB(HB.a, 200, ka, '#2a9fbf'); setHB(HB.b, 372, 0.5 * kb, ORANGE); V8H.material.opacity = prog(t, E.eight + 0.7, E.eight + 0.9); V4H.material.opacity = prog(t, E.million, E.million + 0.2);
      V100.material.opacity = 0; V70.material.opacity = 0; setCount(1400000 * kb); CNT.visible = true; CNT.material.opacity = prog(t, E.four - 0.2, E.four + 0.1); NOFUEL.material.opacity = 0; MARK70.material.opacity = 0; }
    else { const ka = prog(t, 21.7, 22.15, outC), kb = prog(t, E.seventy - 0.35, E.seventy + 0.45);
      setHB(HB.a, 200, ka, '#2a9fbf'); setHB(HB.b, 372, 0.7 * kb, GOLD); V100.material.opacity = prog(t, 22.05, 22.25); V70.material.opacity = prog(t, E.seventy + 0.35, E.seventy + 0.55); V8H.material.opacity = 0; V4H.material.opacity = 0;
      CNT.visible = false; NOFUEL.material.opacity = prog(t, E.fuel - 0.15, E.fuel + 0.15); MARK70.material.opacity = 0.9 * prog(t, 22.0, 22.3); } }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' || id === 'S2' || id === 'S4' ? 0.0008 : 0.0005; bokeh.uniforms.maxblur.value = 0.006;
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
const win = (t, a, b) => prog(t, a, a + 0.25) * (1 - prog(t, b - 0.2, b));
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · salt-cavern air storage, not to scale', 1);
  if (id === 'S2') { big('350 MW · first grid connection', 1370, prog(t, E.mw, E.mw + 0.25), C.amber, { size: 66 }); small("CEEC via Sci. & Tech. Daily, 10 Dec 2026 · Tai'an", prog(t, 1.6, 1.9)); }
  if (id === 'S3') { big('spare power → compressed air', 1370, win(t, E.pumps, E.kilometer - 0.4), C.teal, { size: 64 }); big('salt cavern ≈ 1,000 m down', 1370, prog(t, E.kilometer - 0.4, E.kilometer - 0.15), C.violet, { size: 64 });
    small('CCTV, 10 Dec 2026: old salt cavern ≈1,000 m deep', prog(t, 5.75, 6.05)); }
  if (id === 'S4') { big('squeezing heats the air', 1370, win(t, E.heats, E.tanks - 0.15), C.hot, { size: 66 }); big('heat → hot-water tanks', 1370, prog(t, E.tanks - 0.15, E.tanks + 0.1), C.amber, { size: 66 });
    small('CEEC: pressurized hot-water heat storage', prog(t, 9.95, 10.25)); }
  if (id === 'S5') { big('stored heat reheats the air', 1370, win(t, E.reheated - 0.2, E.turbine - 0.15), C.hot, { size: 64 }); big('air → turbine → grid', 1370, prog(t, E.turbine - 0.15, E.turbine + 0.1), C.teal, { size: 70 });
    small('PNNL: adiabatic storage reuses compression heat', prog(t, 13.7, 14.0)); }
  if (id === 'S6') { big('8 h in · 4 h out', 1370, win(t, E.eight + 0.2, E.million - 0.1), C.teal, { size: 72 }); big('350 MW × 4 h = 1.4 million kWh', 1370, prog(t, E.million - 0.1, E.million + 0.15), C.amber, { size: 62 });
    small('CCTV, 10 Dec 2026: stores 8 h, releases 4 h', prog(t, 16.85, 17.15)); }
  if (id === 'S7') { big('no fuel burned', 1370, win(t, E.fuel - 0.1, E.seventy - 0.3), C.rose, { size: 74 }); big('over 70% comes back', 1370, prog(t, E.seventy - 0.3, E.seventy - 0.05), C.green, { size: 70 });
    small('CEEC via S&T Daily: system efficiency over 70%', prog(t, 21.75, 22.05)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
