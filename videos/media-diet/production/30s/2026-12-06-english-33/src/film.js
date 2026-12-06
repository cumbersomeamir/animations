// Media Diet · 30 s English episode 33 — "Sails that spin?" The world's first roll-on/roll-off ship with six rotor sails, built by China State
// Shipbuilding Corporation to carry Airbus aircraft parts, delivered in Shanghai on 4 Dec 2026 (Global Times relaying CCTV News, citing CSSC):
// under ideal sea conditions the sails can reduce main engine power consumption by 15 to 20 percent. Mechanism (NASA Glenn, "Lift of a Rotating
// Cylinder"): the spinning surface entrains the flow — assisted on one side, opposed on the other — the streamlines turn, and the net force is
// perpendicular to the flow; on a ship that sideways push is pointed forward. Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core as
// english-29…32. The ship, rotors, flow and power chart are generic illustrations (no CSSC, Airbus or rotor-maker artwork; layout illustrative).
// Frame-zero candidates: B = one rotor from above with bent flow and a sideways force (exported, default) / ?hook=A = the ship's spinning rotors (rejected). Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'B';   // frame-zero candidates: B (one rotor from above: bent flow + sideways force) = exported winner; A (ship's spinning rotors) rejected at 160 px
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const KEY0 = key.intensity;
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const G = DESK + 0.03;
let rs = 33; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const CY = '#2addfa', MAG = '#ff4d8f', GOLD = '#ffd23f', GREEN = '#3ddc84', ORANGE = '#ff7a3d', PALE = '#7f9fe0';
const cA = new THREE.Color(), cB = new THREE.Color();
// One convention everywhere: the wind blows toward world −z (up the screen in the top views); each rotor spins so its +x side moves
// with the wind, so the flow is faster on that side and the force points +x (forward, along the ship). Positive rotation.y = that spin.

// spin indicator: a glowing arc with an arrow head that turns the same way as the rotor
function spinRing(r, tube, col) { const g = new THREE.Group(); const arc = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 64, Math.PI * 1.4), glowMat(col, 0.95)); arc.rotation.x = -Math.PI / 2; g.add(arc);
  const head = new THREE.Mesh(new THREE.ConeGeometry(tube * 2.8, tube * 7, 16), glowMat(col, 0.95)); g.add(head); g.userData = { arc, head, r }; scene.add(g); g.visible = false; return g; }
function setRing(g, phi, op = 1) { const { arc, head, r } = g.userData; arc.rotation.z = phi; const a = phi + Math.PI * 1.4; head.position.set(r * Math.cos(a), 0, -r * Math.sin(a));
  head.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(-Math.sin(a), 0, -Math.cos(a))); arc.material.opacity = head.material.opacity = 0.95 * op; g.visible = op > 0.01; }

// ------------------------------------------------------------------ paper sea
const seaTex = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#12306e'; g.fillRect(0, 0, w, h); for (let k = 0; k < 240; k++) { g.strokeStyle = `rgba(150,190,255,${0.06 + 0.1 * rnd()})`; g.lineWidth = 3 + rnd() * 4; const x = rnd() * w, y = rnd() * h, l = 30 + rnd() * 90; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 8, x + l, y); g.stroke(); } });
seaTex.wrapS = seaTex.wrapT = THREE.RepeatWrapping; seaTex.repeat.set(6, 6);
const SEA = new THREE.Mesh(new THREE.PlaneGeometry(48, 48), new THREE.MeshStandardMaterial({ map: seaTex, color: '#8a9ee0', roughness: 0.95, metalness: 0 })); SEA.rotation.x = -Math.PI / 2; SEA.position.set(0, G + 0.005, -4); SEA.receiveShadow = true; scene.add(SEA);

// ------------------------------------------------------------------ generic Ro-Ro ship with six rotor sails (illustrative layout and proportions; no logos or livery)
const SHIP = new THREE.Group(); scene.add(SHIP);
const ROTORS = [];
const rotorTex = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#f3f1ff'; g.fillRect(0, 0, w, h); for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? '#552dbc' : '#2a9fbf'; g.fillRect(k * w / 4 + 20, 0, 34, h); } g.fillStyle = '#c4284a'; g.fillRect(0, h - 22, w, 22); });
{ const hs = new THREE.Shape(); hs.moveTo(-3.0, -0.42); hs.lineTo(2.55, -0.42); hs.quadraticCurveTo(3.25, -0.3, 3.35, 0); hs.quadraticCurveTo(3.25, 0.3, 2.55, 0.42); hs.lineTo(-3.0, 0.42); hs.closePath();
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: 0.62, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), [paper('#e9e4ff'), paper('#24287e')]); hull.rotation.x = -Math.PI / 2; hull.castShadow = true; SHIP.add(hull);
  const band = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: 0.14, bevelEnabled: false }), paper('#c4284a')); band.rotation.x = -Math.PI / 2; band.scale.set(1.006, 1.03, 1); band.position.y = -0.01; SHIP.add(band);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.03, 0.8), paper('#3a3d52')); deck.position.set(0.1, 0.66, 0); SHIP.add(deck);
  const bridge = new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.5, 0.82, 2, 0.03), paper('#f3f1ff')); bridge.position.set(-2.7, 0.92, 0); bridge.castShadow = true; SHIP.add(bridge);
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.7), paper('#14163a')); win.position.set(-2.42, 1.08, 0); SHIP.add(win);
  const funnel = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.32, 0.3, 2, 0.03), paper('#2b2f5e')); funnel.position.set(-2.85, 1.32, 0); SHIP.add(funnel);
  [[-1.55, -0.22], [-1.55, 0.22], [-0.25, -0.22], [-0.25, 0.22], [1.05, -0.22], [1.05, 0.22]].forEach(([x, z]) => { const r = new THREE.Group(); r.position.set(x, 0.67, z); SHIP.add(r);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.3, 40), new THREE.MeshStandardMaterial({ map: rotorTex, roughness: 0.6 })); cyl.position.y = 0.65; cyl.castShadow = true; r.add(cyl);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.025, 40), paper('#f3f1ff')); cap.position.y = 1.31; r.add(cap); const base = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.08, 24), paper('#2b2f5e')); base.position.y = 0.04; r.add(base);
    ROTORS.push({ g: r, cyl, cap }); }); }
const RINGS = ROTORS.map(() => spinRing(0.22, 0.014, GOLD));
const wake = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.9), new THREE.MeshBasicMaterial({ map: canvasTex(512, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,0.45)'); g.fillStyle = gr; for (let k = 0; k < 9; k++) g.fillRect(0, 10 + k * 13, w, 5); }), transparent: true, depthWrite: false })); wake.rotation.x = -Math.PI / 2; wake.position.set(-5.0, G + 0.02, 0); scene.add(wake);
// wind streaks (comet-shaped, in vertical planes) blowing across the ship toward −z
const streakTex = canvasTex(256, 16, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(230,243,255,0)'); gr.addColorStop(0.8, 'rgba(230,243,255,0.75)'); gr.addColorStop(0.97, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 4, w, h - 8); });
const WIND = Array.from({ length: 54 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.03), new THREE.MeshBasicMaterial({ map: streakTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.rotation.y = Math.PI / 2; m.userData = { x: -3.2 + rnd() * 7.4, y: 0.7 + rnd() * 1.7, s: rnd() }; scene.add(m); return m; });
const FARR = ROTORS.map(() => makeArrow(GREEN, 0.05, false));
const shipArrow = makeArrow(GOLD, 0.09, false); const windArrow = makeArrow('#e6f3ff', 0.075, false); const windArrow2 = makeArrow('#e6f3ff', 0.075, false);

// ------------------------------------------------------------------ one rotor seen from above (group rotated so local +x wind → world −z, local +z force → world +x)
const XS = new THREE.Group(); scene.add(XS); XS.position.set(9, G + 0.02, 0); XS.rotation.y = Math.PI / 2;
{ const pad = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 6.5), paper('#10224e')); pad.rotation.x = -Math.PI / 2; pad.receiveShadow = true; XS.add(pad); }
const xsTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#f3f1ff'; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 4, 0, Math.PI * 2); g.fill(); for (let k = 0; k < 6; k++) { g.save(); g.translate(w / 2, h / 2); g.rotate(k * Math.PI / 3); g.fillStyle = k % 2 ? '#552dbc' : '#2a9fbf'; g.fillRect(-16, -w / 2 + 8, 32, w / 2 - 70); g.restore(); } g.fillStyle = '#2b2f5e'; g.beginPath(); g.arc(w / 2, h / 2, 46, 0, Math.PI * 2); g.fill(); });
const XR = 0.5;
const XROT = new THREE.Mesh(new THREE.CylinderGeometry(XR, XR, 0.35, 64), [paper('#c9bfff'), new THREE.MeshStandardMaterial({ map: xsTex, roughness: 0.6 }), paper('#c9bfff')]); XROT.position.y = 0.175; XROT.castShadow = true; XS.add(XROT);
const XRING = spinRing(0.7, 0.028, GOLD); XS.add(XRING); XRING.position.y = 0.42;
// streamlines: potential flow past a cylinder (free stream along local +x) plus a localized circulation term that grows with spin
// (faster on +z, slower on −z) and, in S5, a downstream turn toward −z. Lanes are fixed stream-function values.
const PSI = Array.from({ length: 12 }, (_, l) => (l - 5.5) * 0.21);
const psiF = (x, y, k) => { const r2 = x * x + y * y, r = Math.sqrt(r2); return y * (1 - XR * XR / r2) + k * Math.log(r / XR) / (1 + Math.pow((r - XR) / 0.9, 2)); };
function laneY(x, p, k) { let lo, hi; const c = Math.abs(x) < XR ? Math.sqrt(XR * XR - x * x) + 1e-3 : null;
  if (c === null) { lo = -3.2; hi = 3.2; } else if (p > 0) { lo = c; hi = 3.2; } else { lo = -3.2; hi = -c; }
  for (let i = 0; i < 34; i++) { const m = (lo + hi) / 2; if (psiF(x, m, k) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
const sgm = (x) => 1 / (1 + Math.exp(-(x - 0.35) * 2.6));
const laneZ = (x, p, k, turn) => laneY(x, p, k) - turn * 0.95 * sgm(x) * Math.exp(-Math.abs(p) * 0.7);
const NR = 90; const RIBS = PSI.map(() => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NR + 1) * 2 * 3), 3)); const idx = [];
  for (let i = 0; i < NR; i++) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } geo.setIndex(idx); const m = new THREE.Mesh(geo, glowMat(PALE, 0.35)); m.frustumCulled = false; XS.add(m); return m; });
const NPL = 9; const XFLOW = [];
PSI.forEach((p, l) => { for (let k = 0; k < NPL; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, 0.045), glowMat(CY, 0.9)); XS.add(m); XFLOW.push({ m, l, k }); } });
const xForce = makeArrow(GREEN, 0.075, false); XS.add(xForce); const xWind = makeArrow('#e6f3ff', 0.065, false); XS.add(xWind);
[...FARR, shipArrow, windArrow, windArrow2, xForce, xWind].forEach((a) => (a.userData.mat.transparent = true));   /* arrows fade in instead of popping */
const spinI = (t, a, b) => { if (t <= a) return 0; const te = Math.min(t, b); let s = 0; const n = 24; for (let i = 0; i < n; i++) { const x0 = a + (te - a) * i / n, x1 = a + (te - a) * (i + 1) / n; s += (prog(x0, a, b) + prog(x1, a, b)) / 2 * (x1 - x0); } return s + Math.max(0, t - b); };
function xsFlow(t, turn, spin, I) {
  const kc0 = 0.36 * spin;   // circulation strength
  RIBS.forEach((m, l) => { const p = PSI[l]; const pos = m.geometry.attributes.position.array; for (let i = 0; i <= NR; i++) { const x = -3.2 + 6.4 * i / NR; const z = laneZ(x, p, kc0, turn);
      pos.set([x, 0.3, z - 0.013, x, 0.3, z + 0.013], i * 6); } m.geometry.attributes.position.needsUpdate = true;
    const kc = spin * clamp(1.2 - Math.abs(p) * 1.1); cA.set(PALE); cB.set(p > 0 ? CY : MAG); m.material.color.copy(cA).lerp(cB, kc); m.material.opacity = 0.3 + 0.15 * kc; });
  XFLOW.forEach(({ m, l, k }) => { const p = PSI[l]; const near = clamp(1.2 - Math.abs(p) * 1.1); const sf = p > 0 ? 1 : -0.55;
    const ph = 0.3 * (t + 0.8 * near * sf * I); const u = (ph + k / NPL + l * 0.137) % 1; const x = -3.2 + 6.4 * u;
    const z = laneZ(x, p, kc0, turn), z2 = laneZ(x + 0.02, p, kc0, turn); m.position.set(x, 0.32, z); m.rotation.y = -Math.atan2(z2 - z, 0.02);
    m.scale.set(0.2 * (1 + spin * 0.8 * near * sf), 1, 1); const kc = spin * near; cA.set('#b8d2ff'); cB.set(p > 0 ? CY : MAG); m.material.color.copy(cA).lerp(cB, kc);
    m.material.opacity = 0.55 + 0.45 * Math.sin(Math.PI * u); }); }

// ------------------------------------------------------------------ main-engine power chart (builder's figure: 15–20 % less in ideal seas)
const PWR = new THREE.Group(); scene.add(PWR); PWR.position.set(-9, G, 0);
const PX = (px) => px / 400 - 0.95, PY = (py) => 1.45 + (440 - py) / 400;   // panel canvas (760 × 880 px) → panel units
{ const back = new THREE.Mesh(new RoundedBoxGeometry(2.0, 2.3, 0.08, 2, 0.05), paper('#efecff')); back.position.y = 1.45; back.castShadow = true; PWR.add(back);
  const tex = canvasTex(760, 880, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = '#14163a'; g.font = '700 84px "Space Grotesk"'; g.fillText('ENGINE POWER', w / 2, 100);
    const y = (p) => 770 - 560 * p / 100; g.fillStyle = 'rgba(61,220,132,0.32)'; g.fillRect(410, y(85), 250, y(80) - y(85)); g.strokeStyle = 'rgba(26,127,75,0.9)'; g.lineWidth = 4; g.setLineDash([12, 8]); [80, 85].forEach((p) => { g.beginPath(); g.moveTo(410, y(p)); g.lineTo(660, y(p)); g.stroke(); }); g.setLineDash([]);
    g.fillStyle = '#14163a'; g.fillRect(90, 768, 580, 6);
    g.font = '700 50px "Space Grotesk"'; g.fillText('sails off', 225, 838); g.fillText('sails on', 535, 838);
    g.font = '700 58px "Space Grotesk"'; g.fillStyle = '#b04a1a'; g.fillText('100%', 225, 192); g.fillStyle = '#1a7f4b'; g.fillText('80–85%', 535, y(85) - 18); });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })); face.position.set(0, 1.45, 0.045); PWR.add(face); }
const barMat = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.3, roughness: 0.6 });
const barL = new THREE.Mesh(new THREE.BoxGeometry(0.525, 1, 0.06), barMat(ORANGE)); PWR.add(barL);
const barR = new THREE.Mesh(new THREE.BoxGeometry(0.525, 1, 0.06), barMat(ORANGE)); PWR.add(barR);
const setBar = (b, cx, p) => { const h = 1.4 * p / 100; b.scale.y = Math.max(0.001, h); b.position.set(PX(cx), PY(770) + h / 2, 0.08); };
setBar(barL, 225, 100);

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
const RB = [1.05, G + 0.02 + 0.67, 0.22];   // bow-most starboard rotor base
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') return SH(L3([9.4, G + 6.9, 1.45], [9.4, G + 6.75, 1.42], u), V3(9.4, G + 0.1, -0.15), 40);
    return SH(L3([3.05, G + 1.44, 2.52], [3.0, G + 1.44, 2.47], u), V3(0.6, G + 1.64, -0.1), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3([7.7, G + 1.8, 5.75], [7.1, G + 1.7, 5.3], u), V3(-0.6, G + 1.15, -0.4), 40); },
  S3: (t) => { const u = U('S3', t); return SH(L3([RB[0] + 4.6, RB[1] + 0.35, RB[2] + 1.8], [RB[0] + 4.35, RB[1] + 0.35, RB[2] + 1.7], u), V3(RB[0], RB[1] + 0.76, RB[2]), 40); },
  S4: (t) => { const u = U('S4', t); return SH(L3([9.4, G + 8.0, 1.6], [9.4, G + 7.7, 1.55], u), V3(9.4, G + 0.1, -0.18), 40); },
  S5: (t) => { const u = U('S5', t); return SH(L3([9.4, G + 7.7, 1.55], [9.4, G + 7.4, 1.5], u), V3(9.4, G + 0.1, -0.18), 40); },
  S6: (t) => { const u = U('S6', t); return SH(L3([-0.3, G + 10.3, 1.2], [-0.3, G + 10.0, 1.15], u), V3(-0.3, G + 0.6, 0.0), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([-9, G + 1.55, 7.9], [-9, G + 1.55, 7.55], u), V3(-9, G + 1.5, 0), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.3, 1.75, 11.8], [0.25, 1.95, 12.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame update
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const isB = id === 'S1' && HOOKV === 'B'; const shipOn = ['S1', 'S2', 'S3', 'S6'].includes(id) && !isB;
  VIS([SHIP, wake], shipOn); VIS(WIND, shipOn && id !== 'S6'); VIS([XS], isB || ['S4', 'S5'].includes(id)); VIS([PWR], id === 'S7'); VIS([sign], id === 'S8'); VIS([SEA], id !== 'S8');
  FARR.forEach((a) => (a.visible = false)); RINGS.forEach((r) => (r.visible = false)); shipArrow.visible = false; windArrow.visible = false; windArrow2.visible = false; xForce.visible = false; xWind.visible = false;
  key.intensity = KEY0;
  // ship: gentle heave/pitch/roll, sea drifts astern, rotors spin
  SHIP.position.set(0, G + 0.02 + 0.025 * Math.sin(t * 1.3), 0); SHIP.rotation.set(0.01 * Math.sin(t * 1.1), 0, 0.008 * Math.sin(t * 0.9)); seaTex.offset.set(t * 0.04, 0);
  ROTORS.forEach((r) => (r.cyl.rotation.y = t * 6));
  WIND.forEach((m) => { const u = ((t * 0.5 + m.userData.s) % 1); m.position.set(m.userData.x, G + m.userData.y, 3.4 - 6.8 * u); m.material.opacity = 0.75 * Math.sin(Math.PI * u) * clamp((m.position.distanceTo(cam.pos) - 1.8) / 1.2); });
  if (shipOn) { SHIP.updateMatrixWorld(true); ROTORS.forEach((r, i) => { RINGS[i].position.copy(r.g.localToWorld(V3(0, 1.02, 0))); setRing(RINGS[i], t * 2.2 + i * 0.9, id === 'S2' ? prog(t, E.rotor - 0.1, E.rotor + 0.3) : 1); }); }
  if (isB || id === 'S4' || id === 'S5') {
    let spin = 1, turn = 1, I = t, fk = 1;
    if (id === 'S4') { const a = E.drags - 0.35, b = E.drags + 0.45; spin = prog(t, a, b); I = spinI(t, a, b); turn = 0; fk = 0; }
    if (id === 'S5') { turn = prog(t, E.bends - 0.15, E.bends + 0.7); fk = prog(t, E.pushes - 0.15, E.pushes + 0.45, outC); }
    const ang = id === 'S4' ? 0.15 * t + 0.85 * I : t; XROT.rotation.y = 4 * ang; setRing(XRING, 1.6 * ang, id === 'S4' ? 0.25 + 0.75 * spin : 1);
    xsFlow(t, turn, spin, I); setArrow(xWind, isB ? V3(-1.75, 0.45, -0.5) : V3(-2.05, 0.45, -0.72), V3(1, 0, 0), 0.75, 0.9);
    setArrow(xForce, V3(0, 0.45, 0.56), V3(0, 0, 1), 0.2 + 0.85 * fk, fk); }
  if (id === 'S6') { const k = prog(t, E.forward - 0.3, E.forward + 0.4, outC);
    setArrow(windArrow, V3(-1.6, G + 0.9, 2.8), V3(0, 0, -1), 0.95, 0.95); setArrow(windArrow2, V3(1.0, G + 0.9, 2.8), V3(0, 0, -1), 0.95, 0.95);
    ROTORS.forEach((r, i) => { setArrow(FARR[i], r.g.localToWorld(V3(0.17, 1.36, 0)), V3(1, 0, 0), 0.15 + 0.6 * k, k); });
    const d = prog(t, E.drive - 0.2, E.drive + 0.55, outC); setArrow(shipArrow, V3(-1.5, G + 0.9, 0.7), V3(1, 0, 0), 0.2 + 2.2 * d, d); }
  if (id === 'S7') { const p = lerp(100, 82.5, prog(t, E.cuts - 0.1, E.n20 + 0.3)); setBar(barR, 535, p); const kc = clamp((100 - p) / 17.5); cA.set(ORANGE); cB.set(GREEN); barR.material.color.copy(cA).lerp(cB, kc); barR.material.emissive.copy(barR.material.color); }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' && !isB ? 0.0011 : 0.0006; bokeh.uniforms.maxblur.value = 0.006;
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
const C = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', amber: 'rgba(176,112,0,0.95)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small(HOOKV === 'B' ? 'illustration · one rotor sail from above, wind blowing up' : 'illustration · rotor-sail Ro-Ro ship delivered 4 Dec 2026', 1);
  if (id === 'S2') { big('6 rotor sails', 1370, prog(t, E.rotor, E.rotor + 0.25), C.violet, { size: 80 }); small('CSSC via CCTV News · delivered 4 Dec 2026', prog(t, 1.65, 1.95)); }
  if (id === 'S3') big('spinning in a cross-wind', 1370, prog(t, E.spins, E.spins + 0.25), C.teal, { size: 66 });
  if (id === 'S4') { big('← slower · faster →', 1370, prog(t, E.faster, E.faster + 0.25), C.teal, { size: 72 }); small('NASA Glenn: the spinning surface pulls the flow along', prog(t, 8.3, 8.6)); }
  if (id === 'S5') { big('push at 90° to the wind', 1370, prog(t, E.pushes, E.pushes + 0.25), C.green, { size: 66 }); small('NASA Glenn: force is perpendicular to the flow', prog(t, 13.0, 13.3)); }
  if (id === 'S6') big('the push points forward', 1370, prog(t, E.forward, E.forward + 0.25), C.amber, { size: 66 });
  if (id === 'S7') { big('15–20% less engine power', 1370, prog(t, E.n20, E.n20 + 0.25), C.green, { size: 64 }); small("builder's figure, ideal seas (CSSC via CCTV News)", prog(t, 20.5, 20.8)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
