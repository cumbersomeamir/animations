// Media Diet · 30 s English episode 34 — "912 miles, no refill?" Hyundai's NEXO hydrogen fuel-cell SUV set the Guinness World Record for the
// longest distance by a hydrogen fuel cell electric vehicle without refueling: 1,468.95 km (912 miles) on public roads in Japan, 4–6 Nov 2026,
// more than twice its 720 km certified range in Korea and past the previous record of 1,360.4 km (Toyota Motor North America, Aug 2021)
// (Hyundai Motor Company newsroom, 9 Dec 2026). Mechanism (US DOE "Fuel Cells" + "Parts of a Fuel Cell"; AFDC FCEV pages): the anode catalyst
// splits H2 into protons and electrons; the membrane conducts only positive ions and blocks electrons, so electrons take the external circuit
// (the motor); at the cathode they unite with oxygen and the protons to make water and heat; a battery adds bursts of power and stores braking energy.
// Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core as english-29…33. The SUV, cell, layout and chart are generic illustrations (no Hyundai,
// Toyota or Guinness artwork). Frame-zero candidates: A = glowing cutaway SUV (exported, default) / ?hook=B = inside one cell (rejected at 160 px). Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'A';   // frame-zero candidates: A (glowing cutaway SUV) = exported winner; B (inside one cell) rejected at 160 px
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const KEY0 = key.intensity;
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const G = DESK + 0.03;
let rs = 34; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const CY = '#2addfa', MAG = '#ff4d8f', GOLD = '#ffd23f', GREEN = '#3ddc84', ORANGE = '#ff7a3d';
const cA = new THREE.Color(), cB = new THREE.Color();
const spinI = (t, a, b) => { if (t <= a) return 0; const te = Math.min(t, b); let s = 0; const n = 24; for (let i = 0; i < n; i++) { const x0 = a + (te - a) * i / n, x1 = a + (te - a) * (i + 1) / n; s += (prog(x0, a, b) + prog(x1, a, b)) / 2 * (x1 - x0); } return s + Math.max(0, t - b); };
const hump = (t, a, b, c) => prog(t, a, b, outC) - prog(t, b, c);
function polyLen(pts) { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; }
function polyAt(pts, s) { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= L || i === pts.length - 2) { const u = clamp(s / Math.max(L, 1e-6)); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; } s -= L; } return pts[pts.length - 1]; }

// ------------------------------------------------------------------ sprite textures: proton (+), electron (−), H, O atoms, molecules, water droplet, vapour
function dotTex(fillC, sign, ring, signCol = '#ffffff') { return canvasTex(128, 128, (g) => { g.fillStyle = fillC; g.beginPath(); g.arc(64, 64, 54, 0, Math.PI * 2); g.fill(); g.lineWidth = 9; g.strokeStyle = ring; g.stroke();
  if (sign) { g.strokeStyle = signCol; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(38, 64); g.lineTo(90, 64); if (sign === '+') { g.moveTo(64, 38); g.lineTo(64, 90); } g.stroke(); } }); }
function pairTex(fillC, ring, letter, ink) { return canvasTex(256, 128, (g) => { for (const x of [80, 176]) { g.fillStyle = fillC; g.beginPath(); g.arc(x, 64, 52, 0, Math.PI * 2); g.fill(); g.lineWidth = 8; g.strokeStyle = ring; g.stroke(); }
  g.fillStyle = ink; g.font = '700 60px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letter, 80, 68); g.fillText(letter, 176, 68); }); }
const TEX = { p: dotTex(ORANGE, '+', '#ffe1cf'), e: dotTex(GOLD, '-', '#fff6c8', '#14163a'), O: canvasTex(128, 128, (g) => { g.fillStyle = '#ff4d6d'; g.beginPath(); g.arc(64, 64, 54, 0, Math.PI * 2); g.fill(); g.lineWidth = 9; g.strokeStyle = '#ffd0da'; g.stroke(); g.fillStyle = '#ffffff'; g.font = '700 64px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('O', 64, 68); }),
  H2: pairTex('#e9f2ff', '#8fa8ff', 'H', '#24287e'), O2: pairTex('#ff4d6d', '#ffd0da', 'O', '#ffffff'),
  W: canvasTex(128, 160, (g) => { g.fillStyle = CY; g.beginPath(); g.moveTo(64, 8); g.bezierCurveTo(74, 44, 118, 70, 118, 104); g.arc(64, 104, 54, 0, Math.PI, false); g.bezierCurveTo(10, 70, 54, 44, 64, 8); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = '#e6fbff'; g.stroke();
    g.fillStyle = '#0d1240'; g.font = '700 40px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H₂O', 64, 110); }),
  V: canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.55, 'rgba(235,245,255,0.5)'); gr.addColorStop(1, 'rgba(235,245,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }) };
function spr(tex, w, h = w, top = false) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: !top })); s.scale.set(w, h, 1); s.userData.w = w; s.userData.h = h; s.renderOrder = top ? 8 : 4; s.visible = false; return s; }
function putS(s, x, y, z, a = 1, k = 1) { s.visible = a > 0.01 && k > 0.01; if (!s.visible) return; s.position.set(x, y, z); s.material.opacity = clamp(a); s.scale.set(s.userData.w * k, s.userData.h * k, 1); }

// ------------------------------------------------------------------ one PEM fuel cell seen from above (illustrative proportions), with two neighbours = a stack
// cell-local frame: x across the cell (anode −x | membrane | cathode +x), z down the screen in the top views, y up toward the camera
const CX = 0, CZ = 9; const CELL = new THREE.Group(); scene.add(CELL); CELL.position.set(CX, G, CZ);
{ const pad = new THREE.Mesh(new THREE.PlaneGeometry(20, 10), paper('#0f1648')); pad.rotation.x = -Math.PI / 2; pad.position.y = 0.002; pad.receiveShadow = true; CELL.add(pad); }
const ZT = -0.86, ZB = 0.68, ZM = (ZT + ZB) / 2, ZL = ZB - ZT;
function topTex(base, draw, wu, hu) { return canvasTex(Math.round(wu * 400), Math.round(hu * 400), (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); draw(g, w, h); }); }
function fibers(col, n) { return (g, w, h) => { g.strokeStyle = col; g.lineWidth = 2; for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, a = rnd() * Math.PI; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26); g.stroke(); } }; }
function slab(x0, x1, hgt, top, side) { const sm = paper(side); const tm = new THREE.MeshStandardMaterial({ map: top, roughness: 0.9 }); const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, hgt, ZL), [sm, sm, tm, sm, sm, sm]); m.position.set((x0 + x1) / 2, hgt / 2, ZM); m.castShadow = true; m.receiveShadow = true; return m; }
const regionTex = (base, fib, title, sub) => topTex(base, (g, w, h) => { fibers(fib, 160)(g, w, h); g.textAlign = 'center'; g.fillStyle = '#f3f1ff'; g.font = '700 50px "Space Grotesk"'; g.fillText(title, w / 2, 70); g.font = '700 36px "Space Grotesk"'; g.fillStyle = 'rgba(243,241,255,0.8)'; g.fillText(sub, w / 2, 116); }, 1.04, ZL);
const T_AN = regionTex('#173a7a', 'rgba(140,190,255,0.22)', 'ANODE', 'hydrogen side'), T_CA = regionTex('#4e1d5a', 'rgba(255,150,210,0.2)', 'CATHODE', 'oxygen side');
const T_PL = topTex('#2b2f5e', (g, w, h) => { g.strokeStyle = '#4a5196'; g.lineWidth = 6; for (let x = 8; x < w; x += 18) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, 0.15, ZL);
const T_CAT = topTex('#33333f', (g, w, h) => { g.fillStyle = '#d8d8ea'; for (let i = 0; i < 260; i++) { g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 2, 0, Math.PI * 2); g.fill(); } }, 0.13, ZL);
const T_MEM = topTex('#e8a33a', (g, w, h) => { g.strokeStyle = 'rgba(120,70,0,0.35)'; g.lineWidth = 3; for (let y = 6; y < h; y += 14) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 6); g.stroke(); } }, 0.26, ZL);
const STACK = [-2.9, 0, 2.9].map((ox) => { const grp = new THREE.Group(); grp.position.x = ox; CELL.add(grp);
  grp.add(slab(-1.45, -1.3, 0.14, T_PL, '#2b2f5e'), slab(-1.3, -0.26, 0.1, T_AN, '#173a7a'), slab(-0.26, -0.13, 0.115, T_CAT, '#33333f'), slab(-0.13, 0.13, 0.17, T_MEM, '#c98a2a'),
    slab(0.13, 0.26, 0.115, T_CAT, '#33333f'), slab(0.26, 1.3, 0.1, T_CA, '#4e1d5a'), slab(1.3, 1.45, 0.14, T_PL, '#2b2f5e')); return grp; });
const memTag = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.15), new THREE.MeshStandardMaterial({ map: canvasTex(496, 120, (g, w, h) => { g.fillStyle = '#e8a33a'; rr(g, 0, 0, w, h, 26); g.fill(); g.fillStyle = '#14163a'; g.font = '700 64px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MEMBRANE', w / 2, h / 2 + 4); }), transparent: true, roughness: 0.9 }));
memTag.rotation.x = -Math.PI / 2; memTag.position.set(0, 0.012, ZT - 0.13); CELL.add(memTag);
const memFlash = new THREE.Mesh(new THREE.PlaneGeometry(0.3, ZL), glowMat('#ff3355', 0)); memFlash.rotation.x = -Math.PI / 2; memFlash.position.set(0, 0.18, ZM); CELL.add(memFlash);
const memGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.34, ZL), glowMat(ORANGE, 0)); memGlow.rotation.x = -Math.PI / 2; memGlow.position.set(0, 0.181, ZM); CELL.add(memGlow);
// external circuit: wire + motor (centre cell only)
const ZW = ZB + 0.36, XW = 0.85;
const WIRE = new THREE.Group(); CELL.add(WIRE);
const WPTS = [[-XW, ZB - 0.05], [-XW, ZW], [XW, ZW], [XW, ZB - 0.05]];
{ const cp = new THREE.CurvePath(); for (let i = 0; i < 3; i++) cp.add(new THREE.LineCurve3(V3(WPTS[i][0], 0.07, WPTS[i][1]), V3(WPTS[i + 1][0], 0.07, WPTS[i + 1][1])));
  const wire = new THREE.Mesh(new THREE.TubeGeometry(cp, 120, 0.028, 10, false), paper('#c98a3a', { roughness: 0.5 })); wire.castShadow = true; WIRE.add(wire);
  const wg = new THREE.Mesh(new THREE.TubeGeometry(cp, 120, 0.05, 10, false), glowMat(GOLD, 0)); WIRE.add(wg); WIRE.userData.glow = wg; }
const MOTOR = new THREE.Group(); MOTOR.position.set(0, 0.0, ZW); WIRE.add(MOTOR);
const WIREM = [];   // wire + motor materials (own copies) so the circuit can fade once every electron has crossed
{ const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.1, 48), paper('#e9e4ff')); base.position.y = 0.05; base.castShadow = true; MOTOR.add(base);
  const rot = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.03, 48), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#552dbc'; g.beginPath(); g.arc(128, 128, 126, 0, Math.PI * 2); g.fill(); g.fillStyle = '#f3f1ff'; for (let k = 0; k < 3; k++) { g.save(); g.translate(128, 128); g.rotate(k * 2 * Math.PI / 3); g.beginPath(); g.ellipse(0, -62, 26, 56, 0, 0, Math.PI * 2); g.fill(); g.restore(); } g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(128, 128, 22, 0, Math.PI * 2); g.fill(); }), roughness: 0.7 }));
  rot.position.y = 0.115; MOTOR.add(rot); MOTOR.userData.rot = rot;
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.13), new THREE.MeshStandardMaterial({ map: canvasTex(368, 104, (g, w, h) => { g.fillStyle = '#f3f1ff'; rr(g, 0, 0, w, h, 22); g.fill(); g.fillStyle = '#14163a'; g.font = '700 62px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MOTOR', w / 2, h / 2 + 4); }), transparent: true, roughness: 0.9 }));
  tag.rotation.x = -Math.PI / 2; tag.position.set(0.56, 0.012, 0.0); MOTOR.add(tag); }
WIRE.traverse((o) => { if (o.isMesh && o !== WIRE.userData.glow) { o.material = o.material.clone(); o.material.transparent = true; o.material.needsUpdate = true; WIREM.push(o.material); o.castShadow = false; } });   // no shadow: a shadow cannot fade with the wire and would pop
// particles: 6 H2 → 12 protons + 12 electrons; 3 O2 → 6 O; 6 water. One set per cell of the stack (neighbours only seen during the S3 push-in)
const LZ = [0, 1, 2, 3, 4, 5].map((k) => -0.6 + 0.22 * k);
const SY = 0.26;
const PART = STACK.map((grp, ci) => { const P_ = { H2: [], p: [], e: [], O2: [], O: [], W: [] };
  for (let k = 0; k < 6; k++) P_.H2.push(spr(TEX.H2, 0.2, 0.1)); for (let j = 0; j < 12; j++) { P_.p.push(spr(TEX.p, 0.105)); P_.e.push(spr(TEX.e, 0.09)); }
  for (let n = 0; n < 3; n++) P_.O2.push(spr(TEX.O2, 0.21, 0.105)); for (let m = 0; m < 6; m++) { P_.O.push(spr(TEX.O, 0.1)); P_.W.push(spr(TEX.W, 0.2, 0.25)); }
  Object.values(P_).flat().forEach((s) => grp.add(s)); return P_; });
const TS = (k) => E.splits + 0.2 * k;                    // H2 k splits
const TC = (j) => 10.55 + 0.09 * j;                      // proton j crosses the membrane
const TL_ = (i) => E.detour - 0.1 + 0.1 * i;             // electron i leaves through the wire
const TO = (n) => E.oxygen + 0.12 * n;                   // O2 n splits
const TW = (m) => E.water - 0.35 + 0.07 * m;             // water m forms
const EV = 2.8;                                          // electron speed along the circuit (units / s)
const ePath = (i) => { const k = i >> 1, s = i & 1 ? 1 : -1; return [[-0.55, LZ[k] + s * 0.075], [-XW, ZB - 0.05], [-XW, ZW], [XW, ZW], [XW, ZB - 0.05], [0.47, LZ[k] + s * 0.1]]; };
const EPL = Array.from({ length: 12 }, (_, i) => polyLen(ePath(i)));
function cellParticles(t, ci) { const P_ = PART[ci]; const jig = (a, b) => 0.012 * Math.sin(t * 7.3 + a * 1.7 + b);
  for (let k = 0; k < 6; k++) { const ts = TS(k); const u = prog(t, 5.3 + 0.1 * k, 6.5 + 0.12 * k, outC); const a = prog(t, 5.3 + 0.1 * k, 5.6 + 0.1 * k) * (1 - prog(t, ts, ts + 0.15));
    putS(P_.H2[k], lerp(-1.36, -0.42, u) + jig(k, 0), SY, LZ[k] + jig(k, 1), a, 1 - 0.4 * prog(t, ts, ts + 0.15)); }
  for (let j = 0; j < 12; j++) { const k = j >> 1, sg = j & 1 ? 1 : -1, ts = TS(k), b = prog(t, ts, ts + 0.3, outBack); const z0 = LZ[k] + sg * 0.065;
    const tc = TC(j), c = prog(t, tc, tc + 0.45); const m = k, tw = TW(m), w = prog(t, tw, tw + 0.28);
    let x = lerp(-0.42, -0.3, b), z = lerp(LZ[k], z0, b); x = lerp(x, 0.33, c); x = lerp(x, 0.48, w); z = lerp(z, LZ[m], w);
    putS(P_.p[j], x + jig(j, 2) * (1 - c * (1 - c) * 4), SY + 0.01, z + jig(j, 3), (t >= ts ? 1 : 0) * (1 - prog(t, tw + 0.2, tw + 0.3)), 0.6 + 0.4 * b);
    // electrons
    const ti = TL_(j), eb = TS(k); const bb = prog(t, eb, eb + 0.3, outBack); const ez0 = LZ[k] + sg * 0.075;
    const bump = hump(t, E.membrane - 0.05 + 0.02 * j, E.membrane + 0.15 + 0.02 * j, E.membrane + 0.55 + 0.02 * j);
    let ex = lerp(-0.42, -0.55, bb) + 0.33 * bump, ez = lerp(LZ[k], ez0, bb);
    if (t > ti) { const p = polyAt(ePath(j), Math.min(EPL[j], (t - ti) * EV)); ex = p[0]; ez = p[1]; }
    const ew = prog(t, tw, tw + 0.28); if (ew > 0) { ex = lerp(ex, 0.48, ew); ez = lerp(ez, LZ[m], ew); }
    const onWire = t > ti && (t - ti) * EV < EPL[j];
    putS(P_.e[j], ex + (onWire ? 0 : jig(j, 4)), onWire ? 0.16 : SY + 0.02, ez + (onWire ? 0 : jig(j, 5)), (t >= eb ? 1 : 0) * (1 - prog(t, tw + 0.2, tw + 0.3)), 0.6 + 0.4 * bb); }
  for (let n = 0; n < 3; n++) { const zo = (LZ[2 * n] + LZ[2 * n + 1]) / 2, to = TO(n); const u = prog(t, 14.25 + 0.12 * n, 15.15 + 0.12 * n, outC);
    putS(P_.O2[n], lerp(1.38, 0.72, u) + jig(n, 6), SY, zo + jig(n, 7), prog(t, 14.25 + 0.12 * n, 14.5 + 0.12 * n) * (1 - prog(t, to, to + 0.12)));
    for (const q of [0, 1]) { const m = 2 * n + q, tw = TW(m); const b = prog(t, to, to + 0.3, outBack), w = prog(t, tw, tw + 0.28);
      putS(P_.O[m], lerp(lerp(0.72, 0.64, b), 0.48, w) + jig(m, 8), SY + 0.01, lerp(lerp(zo, LZ[m], b), LZ[m], w), (t >= to ? 1 : 0) * (1 - prog(t, tw + 0.2, tw + 0.3)), 0.7 + 0.3 * b); } }
  for (let m = 0; m < 6; m++) { const tw = TW(m); const g = prog(t, tw + 0.2, tw + 0.45, outBack); const dx = prog(t, tw + 0.5, tw + 1.6 + 0.08 * m, (x) => x * x); const x = lerp(0.48, 1.75, dx);
    putS(P_.W[m], x, SY + 0.04, LZ[m] + 0.01 * Math.sin(t * 3 + m), clamp(g) * (1 - clamp((x - 1.25) / 0.35)), Math.max(0.01, g)); } }

// ------------------------------------------------------------------ generic hydrogen fuel-cell SUV (illustrative shape and layout; no logos, badges or livery)
const CAR = new THREE.Group(); scene.add(CAR);
const prof = new THREE.Shape(); prof.moveTo(-1.06, 0.18); prof.lineTo(-0.94, 0.18); prof.absarc(-0.68, 0.2, 0.26, Math.PI, 0, true); prof.lineTo(0.42, 0.18); prof.absarc(0.68, 0.2, 0.26, Math.PI, 0, true);
prof.lineTo(1.0, 0.18); prof.quadraticCurveTo(1.08, 0.2, 1.08, 0.3); prof.lineTo(1.07, 0.47); prof.quadraticCurveTo(1.05, 0.58, 0.95, 0.6); prof.lineTo(0.56, 0.66); prof.lineTo(0.24, 0.95); prof.quadraticCurveTo(0.2, 0.98, 0.1, 0.98);
prof.lineTo(-0.74, 0.98); prof.quadraticCurveTo(-0.86, 0.97, -0.92, 0.88); prof.lineTo(-1.04, 0.66); prof.quadraticCurveTo(-1.08, 0.6, -1.08, 0.5); prof.lineTo(-1.08, 0.26); prof.quadraticCurveTo(-1.08, 0.18, -1.06, 0.18);
const bodyGeo = new THREE.ExtrudeGeometry(prof, { depth: 0.84, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 3, curveSegments: 18 }); bodyGeo.translate(0, 0, -0.42);
const BODY_OP = paper('#e4e2f2', { roughness: 0.55 });
const BODY_X = new THREE.MeshStandardMaterial({ color: '#b9c6ff', transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide, roughness: 0.3 });
const body = new THREE.Mesh(bodyGeo, BODY_OP); body.castShadow = true; body.receiveShadow = true; CAR.add(body);
const OUT = new THREE.Group(); CAR.add(OUT);   // glowing outline for the cutaway
{ const pts = prof.getPoints(10); if (pts[0].distanceTo(pts[pts.length - 1]) < 1e-6) pts.pop(); for (const z of [-0.455, 0.455]) { const c = new THREE.CatmullRomCurve3(pts.map((p) => V3(p.x, p.y, z)), true, 'catmullrom', 0.05); OUT.add(new THREE.Mesh(new THREE.TubeGeometry(c, 420, 0.011, 6, true), new THREE.MeshBasicMaterial({ color: '#dfe6ff' }))); }
  for (const [x, y] of [[0.1, 0.98], [-0.74, 0.98], [1.07, 0.47], [-1.08, 0.5]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.91, 6), new THREE.MeshBasicMaterial({ color: '#dfe6ff' })); m.rotation.x = Math.PI / 2; m.position.set(x, y, 0); OUT.add(m); } }
const GLASS = new THREE.Group(); CAR.add(GLASS);   // windows + lamps for the solid car
{ const glassM = new THREE.MeshStandardMaterial({ color: '#1d2350', roughness: 0.18, metalness: 0.35, side: THREE.DoubleSide });
  const ws = new THREE.Shape(); ws.moveTo(0.5, 0.68); ws.lineTo(0.235, 0.925); ws.quadraticCurveTo(0.2, 0.95, 0.1, 0.95); ws.lineTo(-0.72, 0.95); ws.quadraticCurveTo(-0.83, 0.94, -0.88, 0.86); ws.lineTo(-0.99, 0.68); ws.closePath();
  for (const z of [-0.457, 0.457]) { const m = new THREE.Mesh(new THREE.ShapeGeometry(ws), glassM); m.position.z = z; if (z < 0) m.rotation.y = Math.PI, m.scale.x = -1; GLASS.add(m);
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.004), paper('#e4e2f2')); pil.position.set(-0.2, 0.81, z * 1.004); GLASS.add(pil); }
  const pane = (x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); const m = new THREE.Mesh(new THREE.BoxGeometry(L, 0.012, 0.74), glassM); m.rotation.z = Math.atan2(dy, dx); const nx = -dy / L, ny = dx / L, sgn = ny < 0 ? -1 : 1; m.position.set((x0 + x1) / 2 + nx * 0.016 * sgn, (y0 + y1) / 2 + ny * 0.016 * sgn, 0); GLASS.add(m); };
  pane(0.55, 0.68, 0.25, 0.94); pane(-0.93, 0.87, -1.04, 0.68);
  for (const z of [-0.26, 0.26]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 0.24), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 1.2 })); h.position.set(1.105, 0.5, z); GLASS.add(h);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, 0.2), new THREE.MeshStandardMaterial({ color: '#ff3048', emissive: '#ff3048', emissiveIntensity: 0.9 })); tl.position.set(-1.1, 0.62, z); GLASS.add(tl); }
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 0.5), paper('#2b2f5e')); grille.position.set(1.115, 0.33, 0); GLASS.add(grille); }
const hubTex = canvasTex(256, 256, (g) => { g.fillStyle = '#c9c6dc'; g.beginPath(); g.arc(128, 128, 127, 0, Math.PI * 2); g.fill(); g.fillStyle = '#2b2f5e'; for (let k = 0; k < 5; k++) { g.save(); g.translate(128, 128); g.rotate(k * 2 * Math.PI / 5); g.beginPath(); g.moveTo(-14, -30); g.lineTo(14, -30); g.lineTo(26, -112); g.lineTo(-26, -112); g.closePath(); g.fill(); g.restore(); } g.beginPath(); g.arc(128, 128, 24, 0, Math.PI * 2); g.fill(); });
const WHEELS = []; for (const x of [-0.68, 0.68]) for (const z of [-0.39, 0.39]) { const w = new THREE.Group(); w.position.set(x, 0.2, z); CAR.add(w);
  const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.17, 36), paper('#1b1d2e', { roughness: 0.95 })); tyre.rotation.x = Math.PI / 2; tyre.castShadow = true; w.add(tyre);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.18, 32), new THREE.MeshStandardMaterial({ map: hubTex, roughness: 0.5 })); hub.rotation.x = Math.PI / 2; w.add(hub);
  const brk = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), glowMat('#ff3048', 0)); brk.position.z = z > 0 ? 0.095 : -0.095; w.add(brk); w.userData.brk = brk; WHEELS.push(w); }
// inside (cutaway only): three hydrogen tanks, fuel-cell stack, battery, motor, power lines
const INS = new THREE.Group(); CAR.add(INS);
const capTex = canvasTex(256, 256, (g) => { g.fillStyle = '#bff4ff'; g.beginPath(); g.arc(128, 128, 127, 0, Math.PI * 2); g.fill(); g.fillStyle = '#0d1240'; g.font = '700 120px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H₂', 128, 136); });
const TANKS = [[-0.24, 0.33, 0.115], [-0.5, 0.33, 0.115], [-0.86, 0.58, 0.1]].map(([x, y, r]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.7, 40), [new THREE.MeshStandardMaterial({ color: CY, emissive: '#1490b8', emissiveIntensity: 0.7, roughness: 0.35 }), new THREE.MeshStandardMaterial({ map: capTex, emissive: '#ffffff', emissiveMap: capTex, emissiveIntensity: 0.35 }), new THREE.MeshStandardMaterial({ map: capTex })]);
  m.rotation.x = Math.PI / 2; m.position.set(x, y, 0); INS.add(m); return m; });
const fcTex = canvasTex(256, 128, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#ffd23f' : '#127a8f'; g.fillRect(i * 16, 0, 16, h); } g.fillStyle = 'rgba(13,18,64,0.75)'; rr(g, 40, 34, 176, 60, 14); g.fill(); g.fillStyle = '#ffffff'; g.font = '700 40px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FUEL CELL', 128, 66); });
const FC = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 0.52), new THREE.MeshStandardMaterial({ map: fcTex, emissive: '#ffffff', emissiveMap: fcTex, emissiveIntensity: 0.35, roughness: 0.6 })); FC.position.set(0.64, 0.52, 0); INS.add(FC);
const MOTD = new THREE.Mesh(new THREE.CircleGeometry(0.12, 48), new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, map: canvasTex(256, 256, (g) => { g.fillStyle = '#7c3fda'; g.beginPath(); g.arc(128, 128, 124, 0, Math.PI * 2); g.fill(); g.lineWidth = 14; g.strokeStyle = '#f3f1ff'; g.beginPath(); g.arc(128, 128, 104, 0, Math.PI * 2); g.stroke(); g.fillStyle = '#ffffff'; g.font = '700 132px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('M', 128, 138); }) }));
MOTD.position.set(0.68, 0.2, 0.52); MOTD.renderOrder = 8; INS.add(MOTD);
const motM = new THREE.MeshStandardMaterial({ color: '#7c3fda', emissive: '#a359fa', emissiveIntensity: 0.3, roughness: 0.5 });
const MOT = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.42, 32), motM); MOT.rotation.x = Math.PI / 2; MOT.position.set(0.68, 0.2, 0); INS.add(MOT);
const batTex = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#1a7f4b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7ff0b4'; g.lineWidth = 4; for (let x = 16; x < w; x += 30) { g.beginPath(); g.moveTo(x, 6); g.lineTo(x, h - 6); g.stroke(); } });
const batFace = canvasTex(512, 112, (g, w, h) => { g.fillStyle = '#1a7f4b'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(127,240,180,0.45)'; g.lineWidth = 4; for (let x = 20; x < w; x += 40) { g.beginPath(); g.moveTo(x, 8); g.lineTo(x, h - 8); g.stroke(); } g.fillStyle = '#ffffff'; g.font = '700 76px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BATTERY', w / 2, h / 2 + 4); });
const batM = new THREE.MeshStandardMaterial({ map: batTex, emissive: '#ffffff', emissiveMap: batTex, emissiveIntensity: 0.25, roughness: 0.6 }), batFM = new THREE.MeshStandardMaterial({ map: batFace, emissive: '#ffffff', emissiveMap: batFace, emissiveIntensity: 0.35, roughness: 0.6 });
const BAT = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.11, 0.56), [batM, batM, batM, batM, batFM, batM]); BAT.position.set(0.0, 0.26, 0); INS.add(BAT);
const batLvl = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.03), new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, depthTest: false })); batLvl.renderOrder = 7; INS.add(batLvl);
const batBox = new THREE.Mesh(new THREE.PlaneGeometry(0.47, 0.045), new THREE.MeshBasicMaterial({ color: '#0d1240', transparent: true, opacity: 0.85, depthTest: false })); batBox.position.set(0.0, 0.355, 0.3); batBox.renderOrder = 6; INS.add(batBox);
const h2line = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-0.5, 0.45, 0.05), V3(-0.24, 0.45, 0.05), V3(0.15, 0.43, 0.05), V3(0.38, 0.5, 0.05), V3(0.44, 0.52, 0.05)]), 60, 0.014, 8, false), glowMat(CY, 0.85)); INS.add(h2line);
// power-flow ribbons (side view): chevrons scroll along each path
const chevTex = canvasTex(64, 32, (g) => { g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(8, 3); g.lineTo(26, 3); g.lineTo(48, 16); g.lineTo(26, 29); g.lineTo(8, 29); g.lineTo(30, 16); g.closePath(); g.fill(); });
function ribbon(pts, w, col) { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V3(x, y, 0)), false, 'catmullrom', 0.2); const P2 = c.getSpacedPoints(40); const pos = [], uv = [], idx = []; let s = 0;
  P2.forEach((p, i) => { if (i) s += p.distanceTo(P2[i - 1]); const q = P2[Math.min(i + 1, P2.length - 1)], r = P2[Math.max(i - 1, 0)]; const d = q.clone().sub(r).normalize(); const n = V3(-d.y, d.x, 0).multiplyScalar(w / 2);
    pos.push(p.x + n.x, p.y + n.y, 0.47, p.x - n.x, p.y - n.y, 0.47); uv.push(s / 0.06, 1, s / 0.06, 0); if (i) { const a = 2 * i - 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
  const tex = chevTex.clone(); tex.wrapS = THREE.RepeatWrapping; tex.needsUpdate = true; const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide }));
  m.renderOrder = 9; INS.add(m); m.userData.tex = tex; return m; }
const R_FC = ribbon([[0.6, 0.43], [0.6, 0.37], [0.655, 0.315]], 0.07, GOLD);
const R_BAT = ribbon([[0.27, 0.26], [0.42, 0.23], [0.56, 0.2]], 0.07, CY);
const R_REG = ribbon([[0.56, 0.2], [0.42, 0.23], [0.27, 0.26]], 0.07, GREEN);
const R_H2 = ribbon([[-0.5, 0.47], [-0.1, 0.46], [0.3, 0.48], [0.44, 0.52]], 0.045, CY);
// water vapour from the tailpipe
const VAP = Array.from({ length: 10 }, () => { const s = spr(TEX.V, 0.2); CAR.add(s); return s; });
// road with scrolling dashes and far-side paper trees
const ROAD = new THREE.Group(); scene.add(ROAD); ROAD.position.set(0, G, 0);
{ const r = new THREE.Mesh(new THREE.BoxGeometry(40, 0.02, 1.7), paper('#2a2d48', { roughness: 0.95 })); r.position.y = 0.01; r.receiveShadow = true; ROAD.add(r);
  for (const z of [-0.8, 0.8]) { const e = new THREE.Mesh(new THREE.BoxGeometry(40, 0.004, 0.04), paper('#e9e4ff')); e.position.set(0, 0.021, z); ROAD.add(e); } }
const DASH = Array.from({ length: 34 }, () => { const d = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.004, 0.05), paper('#ffd23f')); d.position.y = 0.022; ROAD.add(d); return d; });
const TREES = Array.from({ length: 16 }, (_, i) => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.22 + 0.06 * (i % 3), 0.6 + 0.2 * (i % 2), 7), paper(['#3fae6a', '#2a9f6f', '#5abf7a'][i % 3])); c.position.y = 0.45; c.castShadow = true; g.add(c);
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.18, 8), paper('#6b4a2a')); tr.position.y = 0.09; g.add(tr); g.userData.z = -1.35 - 0.35 * (i % 2); ROAD.add(g); return g; });

// ------------------------------------------------------------------ range chart (Hyundai, 9 Dec 2026): certified 720 km (Korea) · Toyota 2021 record 1,360.4 km · NEXO 1,468.95 km
const CHT = new THREE.Group(); scene.add(CHT); CHT.position.set(-9, G, 0);
const PX = (px) => px / 400 - 0.95, PY = (py) => 1.45 + (440 - py) / 400;
const KM = (km) => 560 * km / 1500;
{ const back = new THREE.Mesh(new RoundedBoxGeometry(2.0, 2.3, 0.08, 2, 0.05), paper('#efecff')); back.position.y = 1.45; back.castShadow = true; CHT.add(back);
  const tex = canvasTex(760, 880, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = '#14163a'; g.font = '700 72px "Space Grotesk"'; g.fillText('DRIVING RANGE, KM', w / 2, 92);
    g.fillStyle = '#14163a'; g.fillRect(60, 768, 640, 6);
    [[170, 'certified', 'Korea'], [380, 'old record', 'Toyota, 2021'], [590, 'NEXO', 'Japan, 2026']].forEach(([x, a, b]) => { g.fillStyle = '#14163a'; g.font = '700 44px "Space Grotesk"'; g.fillText(a, x, 822); g.font = '700 32px "Space Grotesk"'; g.fillStyle = '#4a4f7a'; g.fillText(b, x, 862); }); });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })); face.position.set(0, 1.45, 0.045); CHT.add(face); }
const barMat = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.3, roughness: 0.6 });
const BARS = { c: new THREE.Mesh(new THREE.BoxGeometry(0.375, 1, 0.06), barMat('#8a8fc0')), t: new THREE.Mesh(new THREE.BoxGeometry(0.375, 1, 0.06), barMat('#e8a33a')), n: new THREE.Mesh(new THREE.BoxGeometry(0.375, 1, 0.06), barMat(CY)), x: new THREE.Mesh(new THREE.BoxGeometry(0.39, 1, 0.07), barMat(GOLD)) };
Object.values(BARS).forEach((b) => CHT.add(b));
const setBar = (b, cx, km0, km1, z = 0.08) => { const h0 = KM(km0) / 400, h = Math.max(0.0005, KM(km1 - km0) / 400); b.scale.y = h; b.position.set(PX(cx), PY(770) + h0 + h / 2, z); b.visible = km1 - km0 > 0.5; };
function valPlane(text, col, wpx = 300, fs = 50) { const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx / 400, 0.17), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(wpx, 68, (g, w, h) => { g.fillStyle = col; g.font = `700 ${fs}px "Space Grotesk"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 3); }) })); m.renderOrder = 6; CHT.add(m); return m; }
const VAL = { c: valPlane('720', '#14163a'), t: valPlane('1,360.4', '#ffffff', 300, 44), n: valPlane('1,468.95', '#0b6a80', 300, 50) };
VAL.c.position.set(PX(170), PY(770 - KM(720) - 34), 0.1); VAL.t.position.set(PX(380), PY(770 - KM(1360.4) + 44), 0.12); VAL.n.position.set(PX(590), PY(770 - KM(1468.95) - 36), 0.1);
const LINE2 = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.16), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(680, 64, (g, w, h) => { g.strokeStyle = '#d23d7c'; g.lineWidth = 6; g.setLineDash([18, 12]); g.beginPath(); g.moveTo(0, 48); g.lineTo(w, 48); g.stroke(); g.setLineDash([]); g.fillStyle = '#d23d7c'; g.font = '700 40px "Space Grotesk"'; g.textAlign = 'left'; g.fillText('2 × 720 = 1,440', 8, 36); }) }));
LINE2.position.set(PX(380), PY(770 - KM(1440)) + 0.04, 0.11); LINE2.renderOrder = 7; CHT.add(LINE2);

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
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') return SH(L3([CX, G + 8.3, CZ + 1.6], [CX, G + 8.1, CZ + 1.56], u), V3(CX, G, CZ - 0.05), 40);
    return SH(L3([3.35, G + 1.55, 5.15], [3.22, G + 1.5, 5.0], u), V3(-0.05, G + 0.86, 0), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3([4.1, G + 1.0, 4.3], [3.45, G + 0.95, 4.85], u), V3(0.0, G + 0.72, 0), 40); },
  S3: (t) => { const a = prog(t, sh('S3').in, 7.0, ease); const u = U('S3', t); return SH(L3([CX, G + 18, CZ + 3.3], [CX, G + 8.4, CZ + 1.5], a).add(V3(0, -0.4 * u, 0)), V3(CX, G, CZ - 0.05), 40); },
  S4: (t) => { const u = U('S4', t); return SH(L3([CX, G + 9.0, CZ + 2.0], [CX, G + 8.6, CZ + 1.95], u), V3(CX, G, CZ + 0.2), 40); },
  S5: (t) => { const u = U('S5', t); return SH(L3([CX + 0.62, G + 6.6, CZ + 1.22], [CX + 0.62, G + 6.35, CZ + 1.17], u), V3(CX + 0.62, G, CZ - 0.2), 40); },
  S6: (t) => { const u = U('S6', t); return SH(L3([0.1, G + 1.05, 6.4], [0.02, G + 1.0, 6.1], u), V3(0.0, G + 0.52, 0), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([-9, G + 1.35, 9.0], [-9, G + 1.35, 8.6], u), V3(-9, G + 1.27, 0), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.3, 1.75, 11.8], [0.25, 1.95, 12.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame state
// car speed: cruise 1, a burst while accelerating (battery assist), then braking (energy back into the battery)
const vCar = (t) => 1 + 0.8 * prog(t, 18.3, 18.9) - 0.8 * prog(t, 19.7, 20.1) - 0.55 * prog(t, 19.85, 20.6);
const dist = (t) => 1.9 * (t + 0.8 * spinI(t, 18.3, 18.9) - 0.8 * spinI(t, 19.7, 20.1) - 0.55 * spinI(t, 19.85, 20.6));
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const isB = id === 'S1' && HOOKV === 'B', isA = id === 'S1' && !isB;
  const carOn = isA || ['S2', 'S6'].includes(id), cut = isA || id === 'S6', cellOn = isB || ['S3', 'S4', 'S5'].includes(id);
  VIS([CAR, ROAD], carOn); VIS([CELL], cellOn); VIS([CHT], id === 'S7'); VIS([sign], id === 'S8');
  key.intensity = KEY0;
  // ---- car
  if (carOn) { const d = dist(t); CAR.position.set(0, G + 0.02 + 0.006 * Math.sin(t * 9), 0);
    const pitch = id === 'S6' ? 0.018 * hump(t, 18.3, 18.7, 19.6) - 0.022 * hump(t, 19.8, 20.15, 21.2) : 0; CAR.rotation.set(0, 0, pitch);
    body.material = cut ? BODY_X : BODY_OP; body.castShadow = !cut; VIS([OUT, INS], cut); GLASS.visible = !cut; TREES.forEach((g) => (g.visible = !cut)); MOTD.visible = id === 'S6';
    WHEELS.forEach((w) => { w.rotation.z = -d / 0.2; w.userData.brk.material.opacity = id === 'S6' ? 0.75 * hump(t, 19.8, 20.05, 21.3) : 0; });
    DASH.forEach((m, i) => { m.position.x = (((i * 0.9 - d) % 30.6) + 30.6) % 30.6 - 15.3; }); TREES.forEach((g, i) => { g.position.set((((i * 1.9 - d) % 30.4) + 30.4) % 30.4 - 15.2, 0, g.userData.z); });
    VAP.forEach((s, i) => { const u = ((t * 0.55 + i / VAP.length) % 1); putS(s, -1.12 - 0.9 * u, 0.2 + 0.22 * u, 0.26, 0.55 * Math.sin(Math.PI * Math.min(1, u * 1.4)) * (1 - u), 0.5 + 2.2 * u); });
    // power flows (side cutaway): fuel cell → motor while driving; battery → motor during the burst; motor → battery while braking
    const burst = id === 'S6' ? hump(t, 18.3, 18.6, 19.75) : 0, brake = id === 'S6' ? prog(t, 19.8, 20.1) : 0;
    const fcOn = isA ? 0 : id === 'S2' ? 0 : 1 - 0.85 * brake;
    R_FC.material.opacity = fcOn; R_FC.visible = fcOn > 0.02; R_FC.userData.tex.offset.x = -t * 4.2;
    R_BAT.material.opacity = burst; R_BAT.visible = burst > 0.02; R_BAT.userData.tex.offset.x = -t * 4.2;
    R_REG.material.opacity = brake * (1 - prog(t, 21.3, 21.6)); R_REG.visible = R_REG.material.opacity > 0.02; R_REG.userData.tex.offset.x = -t * 3.2;
    R_H2.material.opacity = id === 'S6' ? 0.9 * (1 - 0.7 * brake) : isA ? 0.9 : 0; R_H2.visible = R_H2.material.opacity > 0.02; R_H2.userData.tex.offset.x = -t * 2.4;
    motM.emissiveIntensity = 0.3 + 0.9 * (id === 'S6' ? Math.max(fcOn, burst, brake) : 0.3); MOTD.material.color.setScalar(0.75 + 0.25 * Math.max(burst, brake));
    const lvl = 0.55 - 0.14 * prog(t, 18.4, 19.7) + 0.22 * prog(t, 19.9, 21.4); batLvl.scale.x = 0.45 * lvl; batLvl.position.set(-0.225 + 0.225 * lvl, 0.355, 0.31); cA.set(CY); cB.set(GREEN); batLvl.material.color.copy(cA).lerp(cB, brake);
    VIS([batLvl, batBox], id === 'S6'); }
  // ---- fuel cell (top view)
  if (cellOn) { const tv = isB ? 13.45 + 0.35 * t : t;   // frame-zero candidate B shows the same choreography at its electron-detour moment
    STACK.forEach((g, i) => { const show = i === 1 || id === 'S3'; g.visible = show; if (show) cellParticles(tv, i); });
    WIRE.visible = isB || ['S4', 'S5'].includes(id); WIRE.userData.glow.material.opacity = isB ? 0.55 : 0.55 * prog(tv, E.electrons2 - 0.1, E.electrons2 + 0.3);
    MOTOR.userData.rot.rotation.y = -9 * (spinI(tv, 13.0, 13.5) - spinI(tv, 15.3, 15.9));
    memFlash.material.opacity = 0.65 * hump(tv, E.membrane, E.membrane + 0.15, E.membrane + 0.6);
    memGlow.material.opacity = 0.45 * hump(tv, 10.5, 10.75, 12.3); memTag.visible = true;
    const wo = id === 'S5' ? 1 - prog(t, 15.35, 15.95) : 1; WIREM.forEach((m) => { m.opacity = wo; }); WIRE.userData.glow.material.opacity *= wo; if (wo < 0.01) WIRE.visible = false; }
  // ---- chart
  if (id === 'S7') { const kc = prog(t, 21.62, 21.95, outC), kn = prog(t, E.twice - 0.05, E.twice + 0.75), kt = prog(t, E.beating - 0.05, E.beating + 0.45), kx = prog(t, E.toyota + 0.05, E.toyota + 0.35);
    setBar(BARS.c, 170, 0, 720 * kc); setBar(BARS.n, 590, 0, 1468.95 * kn); setBar(BARS.t, 380, 0, 1360.4 * kt);
    setBar(BARS.x, 590, 1360.4, 1360.4 + 108.55 * kx, 0.09); BARS.x.material.emissiveIntensity = 0.3 + 0.4 * hump(t, E.toyota + 0.1, E.toyota + 0.4, E.toyota + 1.2);
    VAL.c.material.opacity = prog(t, 21.85, 22.05); VAL.n.material.opacity = prog(t, E.twice + 0.6, E.twice + 0.8); VAL.t.material.opacity = prog(t, E.beating + 0.35, E.beating + 0.55);
    LINE2.material.opacity = prog(t, E.certified - 0.15, E.certified + 0.15); }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = isA || id === 'S2' ? 0.001 : 0.0005; bokeh.uniforms.maxblur.value = 0.006;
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
const C = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', amber: 'rgba(176,112,0,0.95)', rose: 'rgba(176,40,90,0.95)' };
const win = (t, a, b) => prog(t, a, a + 0.25) * (1 - prog(t, b - 0.2, b));
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small(HOOKV === 'B' ? 'illustration · inside one hydrogen fuel cell' : 'illustration · fuel-cell SUV, layout illustrative', 1);
  if (id === 'S2') { big('Guinness World Record', 1370, prog(t, E.guinness, E.guinness + 0.25), C.amber, { size: 70 }); small('Hyundai, 9 Dec 2026: longest FCEV drive without refueling', prog(t, 2.65, 2.95)); }
  if (id === 'S3') { big('H₂ → protons + electrons', 1370, prog(t, E.protons, E.protons + 0.25), C.teal, { size: 64 });
    small('DOE: fuel cells stack many thin cells', win(t, 6.0, 7.35)); small('DOE: the anode catalyst splits hydrogen', prog(t, 7.4, 7.65)); }
  if (id === 'S4') { big('membrane: protons only', 1370, win(t, E.cross, E.detour - 0.05), C.violet, { size: 66 }); big('electrons power the motor', 1370, prog(t, E.detour, E.detour + 0.25), C.amber, { size: 64 });
    small('DOE: the membrane blocks electrons', prog(t, 10.1, 10.4)); }
  if (id === 'S5') { big('+ oxygen → water', 1370, prog(t, E.water, E.water + 0.25), C.teal, { size: 72 }); small('DOE: they unite with oxygen to make water and heat', prog(t, 16.0, 16.3)); }
  if (id === 'S6') { big('battery: bursts of power', 1370, win(t, E.bursts, E.recaptures - 0.05), C.teal, { size: 66 }); big('braking energy → battery', 1370, prog(t, E.recaptures, E.recaptures + 0.25), C.green, { size: 66 });
    small('AFDC: the battery boosts and recaptures braking energy', prog(t, 17.5, 17.8)); }
  if (id === 'S7') { big('over 2× its certified range', 1370, win(t, E.certified, E.toyota - 0.05), C.rose, { size: 64 }); big('+108.55 km on the old record', 1370, prog(t, E.toyota, E.toyota + 0.25), C.amber, { size: 64 });
    small('record drive in Japan · certified range: Korea', win(t, 21.75, E.beating)); small('old record: Toyota, Aug 2021 (Hyundai, 9 Dec 2026)', prog(t, E.beating + 0.05, E.beating + 0.3)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
