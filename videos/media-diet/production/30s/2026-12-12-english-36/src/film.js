// Media Diet · 30 s English episode 36 — "One wheel short." NASA's 2001 Mars Odyssey orbiter has ended its mission: engineers sent an
// end-of-mission command sequence on 7 Dec 2026 (NASA Science Mars blog, 8 Dec 2026; NASA Perseverance update, 11 Dec 2026: "more than 25 years
// of Mars exploration ... ceased operations"). NASA, 8 Dec 2026: Odyssey launched with four reaction wheels, one failed in 2013, a second
// malfunctioned in early November 2026 and was judged no longer viable, leaving two; at least three are needed to orient the spacecraft; the
// team hoped to use hydrazine thrusters instead, but a propellant-tank pressure drop on 6 Dec showed fuel almost gone. Mechanism (NASA/JPL,
// 15 Mar 2023): reaction wheels spin inside the spacecraft body and their torque turns Odyssey the opposite way; thrusters unload momentum.
// Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core as english-29…35. Spacecraft, Mars globe, wheel layout, tally card and pressure
// dial are generic illustrations, not to scale (no NASA/JPL artwork or imagery).
// Frame-zero candidates: A = Odyssey cutaway in front of Mars / ?hook=B = close on the four wheels inside the body. Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'B';   // frame-zero candidates: B (close on the four wheels) = exported winner at 160 px; A (Odyssey cutaway in front of Mars) rejected
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const front = new THREE.DirectionalLight('#fff1e0', 0.55); front.position.set(-3, 4, 10); scene.add(front);
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const G = DESK + 0.03;
const CY = '#2addfa', GOLD = '#ffd23f', ORANGE = '#ff7a3d', RED = '#ff3b5c', MAG = '#fe4092';
const spinI = (t, a, b) => { if (t <= a) return 0; const te = Math.min(t, b); let s = 0; const n = 24; for (let i = 0; i < n; i++) { const x0 = a + (te - a) * i / n, x1 = a + (te - a) * (i + 1) / n; s += (prog(x0, a, b) + prog(x1, a, b)) / 2 * (x1 - x0); } return s + Math.max(0, t - b); };
const spinD = (t, a, b) => (t <= a ? t : a + (Math.min(t, b) - a) - spinI(Math.min(t, b), a, b));   // spins at rate 1 until a, then coasts to a stop by b
const dotTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function spr(w, col, parent, top = false) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: col, transparent: true, depthWrite: false, depthTest: !top })); s.scale.set(w, w, 1); s.userData.w = w; s.renderOrder = top ? 8 : 4; s.visible = false; parent.add(s); return s; }
function putS(s, x, y, z, a = 1, k = 1) { s.visible = a > 0.01 && k > 0.01; if (!s.visible) return; s.position.set(x, y, z); s.material.opacity = clamp(a); s.scale.set(s.userData.w * k, s.userData.w * k, 1); }

// ------------------------------------------------------------------ Mars desk globe + polar orbit ring (illustrative, not to scale)
const MC = V3(0, 2.45, -3.4), RM = 1.6;
const marsTex = canvasTex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d9774a'); gr.addColorStop(0.5, '#c4532a'); gr.addColorStop(1, '#b84a26'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  let s = 21; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 60; i++) { const x = r() * w, y = h * (0.2 + 0.6 * r()); g.fillStyle = `rgba(${90 + r() * 40 | 0},${35 + r() * 20 | 0},20,${(0.25 + r() * 0.3).toFixed(2)})`; g.beginPath(); g.ellipse(x, y, 30 + r() * 110, 12 + r() * 40, r() * 0.6 - 0.3, 0, Math.PI * 2); g.fill(); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,200,150,0.12)' : 'rgba(80,30,15,0.12)'; g.fillRect(r() * w, r() * h, 3, 3); }
  g.strokeStyle = 'rgba(70,25,12,0.6)'; g.lineWidth = 7; g.beginPath(); g.moveTo(w * 0.35, h * 0.55); for (let x = 0; x <= 260; x += 20) g.lineTo(w * 0.35 + x, h * 0.55 + 10 * Math.sin(x / 40)); g.stroke();
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(90,35,18,0.45)'; g.lineWidth = 2.5; g.beginPath(); g.arc(r() * w, h * (0.15 + 0.7 * r()), 4 + r() * 14, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = '#f4ecef'; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= w; x += 16) g.lineTo(x, 34 + 10 * Math.sin(x / 50)); g.lineTo(w, 0); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, h - 26 - 8 * Math.sin(x / 40 + 1)); g.lineTo(w, h); g.closePath(); g.fill(); });
const marsBall = new THREE.Mesh(new THREE.SphereGeometry(RM, 96, 64), new THREE.MeshStandardMaterial({ map: marsTex, bumpMap: grain, bumpScale: 1.2, roughness: 0.95 }));
marsBall.position.copy(MC); marsBall.castShadow = true; marsBall.receiveShadow = true; scene.add(marsBall);
{ const hgt = MC.y - RM - G + 0.05; const col = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, hgt, 20), paper('#c9c6dc')); col.position.set(MC.x, G + hgt / 2, MC.z); col.castShadow = true; scene.add(col);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.06, 48), paper('#7c3fda')); base.position.set(MC.x, G + 0.03, MC.z); base.castShadow = true; base.receiveShadow = true; scene.add(base); }
const ORB_PHI = 0.6, RO = 2.05;
const oU = V3(Math.cos(ORB_PHI), 0, Math.sin(ORB_PHI));
const orbAt = (s) => MC.clone().addScaledVector(oU, RO * Math.cos(s)).add(V3(0, RO * Math.sin(s), 0));
const ring = new THREE.Mesh(new THREE.TorusGeometry(RO, 0.01, 8, 200), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.5, depthWrite: false }));
ring.position.copy(MC); ring.rotation.y = -ORB_PHI; scene.add(ring);
const TRAIL = Array.from({ length: 28 }, () => spr(0.1, GOLD, scene));

// ------------------------------------------------------------------ the orbiter (generic box-and-wing model after NASA's public descriptions; not NASA artwork)
const goldTex = canvasTex(512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#f0c25a'); gr.addColorStop(0.5, '#d49a32'); gr.addColorStop(1, '#e8b448'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 40; i++) { g.strokeStyle = r() < 0.5 ? 'rgba(255,240,190,0.22)' : 'rgba(130,80,15,0.16)'; g.lineWidth = 2 + r() * 3; g.beginPath(); const x = r() * w, y = r() * h; g.moveTo(x, y); g.quadraticCurveTo(x + (r() - 0.5) * 140, y + (r() - 0.5) * 60, x + (r() - 0.5) * 220, y + (r() - 0.5) * 90); g.stroke(); }
  g.strokeStyle = 'rgba(110,64,10,0.45)'; g.lineWidth = 5; for (const k of [1, 2]) { g.beginPath(); g.moveTo(k * w / 3, 0); g.lineTo(k * w / 3, h); g.stroke(); } g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); });
const panelTex = canvasTex(512, 640, (g, w, h) => { g.fillStyle = '#1c2a78'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(42,221,250,0.5)'; g.lineWidth = 3;
  for (let x = 0; x <= w; x += 51.2) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 53.3) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#c9c6dc'; g.lineWidth = 14; g.strokeRect(0, 0, w, h); });
const wTex = (rim, dead) => canvasTex(256, 256, (g) => { g.fillStyle = dead ? '#3a1630' : '#1b1f4a'; g.beginPath(); g.arc(128, 128, 127, 0, Math.PI * 2); g.fill(); g.strokeStyle = rim; g.lineWidth = 16; g.beginPath(); g.arc(128, 128, 110, 0, Math.PI * 2); g.stroke();
  g.fillStyle = dead ? '#8a6a80' : '#c9cff5'; for (let k = 0; k < 5; k++) { g.save(); g.translate(128, 128); g.rotate(k * 2 * Math.PI / 5); g.fillRect(-7, 14, 14, 92); g.restore(); }
  g.fillStyle = rim; g.beginPath(); g.arc(128, 30, 13, 0, Math.PI * 2); g.fill(); g.fillStyle = '#f3f1ff'; g.beginPath(); g.arc(128, 128, 24, 0, Math.PI * 2); g.fill(); });
const TEX_OK = wTex(CY, false), TEX_DEAD = wTex(RED, true);
const XTEX = canvasTex(128, 128, (g) => { g.lineCap = 'round'; for (const [c, w] of [['#ffffff', 30], [RED, 17]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(28, 28); g.lineTo(100, 100); g.moveTo(100, 28); g.lineTo(28, 100); g.stroke(); } });
function makeWheel(parent, p, a, r, h = 0.05, add = true) {
  const g = new THREE.Group(); g.position.set(...p); g.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(...a).normalize()); parent.add(g);
  const capM = new THREE.MeshStandardMaterial({ map: TEX_OK, roughness: 0.6, emissive: '#ffffff', emissiveMap: TEX_OK, emissiveIntensity: 0.3 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48), [paper('#9aa0d0'), capM, capM]); g.add(disc);
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, h + 0.12, 10), paper('#c9c6dc')); g.add(axle);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(r * 1.07, 0.016, 8, 64), add ? glowMat(CY, 0) : new THREE.MeshBasicMaterial({ color: CY, transparent: true, opacity: 0, depthWrite: false })); halo.rotation.x = Math.PI / 2; g.add(halo);
  const x = new THREE.Sprite(new THREE.SpriteMaterial({ map: XTEX, transparent: true, depthTest: false, depthWrite: false })); x.scale.set(r * 1.7, r * 1.7, 1); x.renderOrder = 9; x.visible = false; g.add(x);
  return { g, disc, capM, halo, x, dead: false };
}
function setWheel(w, ang, glow, dead, xa = dead ? 1 : 0) { w.disc.rotation.y = ang; if (w.dead !== dead) { w.dead = dead; const tx = dead ? TEX_DEAD : TEX_OK; w.capM.map = tx; w.capM.emissiveMap = tx; }
  w.halo.material.color.set(dead ? RED : CY); w.halo.material.opacity = glow; w.halo.visible = glow > 0.01; w.x.visible = xa > 0.01; w.x.material.opacity = clamp(xa); }
function edgeFrame(parent, X, Y, Z, th, mat) { const segs = [];
  for (const sy of [-1, 1]) for (const sz of [-1, 1]) segs.push([[0, sy * Y / 2, sz * Z / 2], [X + th, th, th]]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) segs.push([[sx * X / 2, 0, sz * Z / 2], [th, Y + th, th]]);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) segs.push([[sx * X / 2, sy * Y / 2, 0], [th, th, Z + th]]);
  segs.forEach(([p, s]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...s), mat); m.position.set(...p); m.renderOrder = 3; parent.add(m); }); }
function makeOdy(full) {
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body);
  const BX = 1.1, BY = 0.85, BZ = 0.85;
  const shellM = new THREE.MeshStandardMaterial({ color: '#ffffff', map: goldTex, bumpMap: grain, bumpScale: 0.6, roughness: 0.45, metalness: 0.1, transparent: true, opacity: 1 });
  const shell = new THREE.Mesh(new RoundedBoxGeometry(BX, BY, BZ, 2, 0.04), shellM); shell.castShadow = !full; shell.renderOrder = 2; body.add(shell);
  const edgeM = new THREE.MeshBasicMaterial({ color: '#ffe3a0', transparent: true, opacity: 0, depthWrite: false }); if (full) edgeFrame(body, BX, BY, BZ, 0.016, edgeM);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.32, 12), paper('#c9c6dc')); arm.rotation.z = Math.PI / 2; arm.position.set(-BX / 2 - 0.16, 0.05, 0); arm.castShadow = true; body.add(arm);
  const wing = new THREE.Group(); wing.position.set(-BX / 2 - 0.32, 0.05, 0); wing.rotation.x = -0.2; body.add(wing);
  const pm = new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.45, metalness: 0.25 });
  for (let k = 0; k < 2; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.025), [paper('#c9c6dc'), paper('#c9c6dc'), paper('#c9c6dc'), paper('#c9c6dc'), pm, paper('#8a86b8')]); p.position.set(-0.24 - k * 0.48, 0, 0); p.castShadow = true; wing.add(p); }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 12), paper('#c9c6dc')); mast.position.set(0.22, BY / 2 + 0.15, -0.12); body.add(mast);
  const dishG = new THREE.Group(); dishG.position.set(0.22, BY / 2 + 0.3, -0.12); dishG.rotation.x = -0.45; body.add(dishG);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.5, 40, 12, 0, Math.PI * 2, 0, 0.62), new THREE.MeshStandardMaterial({ color: '#ecebff', emissive: '#9c98c8', emissiveIntensity: 0.5, roughness: 0.8, side: THREE.DoubleSide })); dish.rotation.x = Math.PI; dish.position.y = 0.5; dish.castShadow = true; dishG.add(dish);
  const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10), paper('#c9c6dc')); feed.position.y = 0.11; dishG.add(feed);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.72, 10), paper('#c9c6dc')); boom.position.set(BX / 2 + 0.27, 0.43, -0.05); boom.rotation.z = -0.9; boom.castShadow = true; body.add(boom);
  const grs = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.14, 0.14, 2, 0.02), paper('#f3f1ff')); grs.position.set(BX / 2 + 0.56, 0.64, -0.05); grs.castShadow = true; body.add(grs);
  const NOZ = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.11, 16, 1, true), paper('#5a5f8e', { side: THREE.DoubleSide })); c.position.set(sx * (BX / 2 - 0.1), -BY / 2 - 0.05, sz * (BZ / 2 - 0.1)); body.add(c);
    return { p: V3(sx * (BX / 2 - 0.1), -BY / 2 - 0.11, sz * (BZ / 2 - 0.1)), d: V3(sx * 0.45, -1, sz * 0.45).normalize() }; });
  const o = { root, body, shellM, edgeM, NOZ, wheels: [] };
  if (full) {
    const inner = new THREE.Mesh(new THREE.BoxGeometry(BX - 0.03, BY - 0.03, BZ - 0.03), paper('#1d1f52', { side: THREE.BackSide })); body.add(inner); o.inner = inner;
    [[[-0.27, 0.13, 0.12], [0, 0, 1]], [[0.28, 0.13, -0.05], [1, 0, 0]], [[0.24, -0.2, 0.1], [0, 1, 0]], [[-0.3, -0.2, -0.05], [1, 1, 1]]].forEach(([p, a]) => o.wheels.push(makeWheel(body, p, a, 0.15)));
    o.tankM = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: '#ff5a1d', emissiveIntensity: 0.6, roughness: 0.4, transparent: true, opacity: 1 });
    o.tank = new THREE.Mesh(new THREE.SphereGeometry(0.16, 32, 20), o.tankM); o.tank.position.set(0, -0.02, -0.2); body.add(o.tank);
  }
  return o;
}
const OP = V3(0, 2.2, 0.5), OS = 0.8, YAW0 = -0.35;
const ODY = makeOdy(true); ODY.root.position.copy(OP); ODY.root.scale.setScalar(OS); scene.add(ODY.root);
const MINI = makeOdy(false); MINI.root.scale.setScalar(0.3); scene.add(MINI.root);
const PUFF = ODY.NOZ.map(() => Array.from({ length: 5 }, () => spr(0.2, '#fff6e6', scene)));
// flat arc arrows (S4): cyan around the wheel (clockwise from above), gold around the craft (counter-clockwise)
function arcTex(col, cw) { return canvasTex(512, 512, (g) => { const c = 256, R = 196, a0 = 0.25 * Math.PI, a1 = 1.6 * Math.PI; g.strokeStyle = col; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.arc(c, c, R, a0, a1); g.stroke();
  const a = cw ? a1 : a0, s = cw ? 1 : -1; const px = c + R * Math.cos(a), py = c + R * Math.sin(a); const tx = -Math.sin(a) * s, ty = Math.cos(a) * s, nx = Math.cos(a), ny = Math.sin(a);
  g.fillStyle = col; g.beginPath(); g.moveTo(px + tx * 64, py + ty * 64); g.lineTo(px + nx * 48 - tx * 8, py + ny * 48 - ty * 8); g.lineTo(px - nx * 48 - tx * 8, py - ny * 48 - ty * 8); g.closePath(); g.fill(); }); }
const arcMesh = (col, cw, size) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: arcTex(col, cw), transparent: true, opacity: 0, depthTest: false, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 9; m.visible = false; return m; };
const ARCW = arcMesh(CY, true, 0.62); ARCW.position.set(0.24, -0.13, 0.1); ODY.body.add(ARCW);
const ARCC = arcMesh(GOLD, false, 1.85); ARCC.position.set(OP.x, OP.y - 0.36, OP.z); scene.add(ARCC);
// S5 axis arrows (one wheel per axis)
const AX = [MAG, GOLD, CY].map((c) => makeArrow(c, 0.022));
// S7 tank-pressure dial (illustrative)
const DIAL = new THREE.Group(); scene.add(DIAL); DIAL.position.set(OP.x - 0.74, OP.y + 0.56, OP.z + 0.4); DIAL.scale.setScalar(0.85);
const DA0 = 0.75 * Math.PI, DA1 = 2.25 * Math.PI;
{ const face = new THREE.Mesh(new THREE.CircleGeometry(0.33, 64), new THREE.MeshBasicMaterial({ map: canvasTex(512, 512, (g) => { g.fillStyle = '#efecff'; g.beginPath(); g.arc(256, 256, 252, 0, Math.PI * 2); g.fill(); g.lineWidth = 36;
    const seg = (u0, u1, c) => { g.strokeStyle = c; g.beginPath(); g.arc(256, 256, 188, DA0 + (DA1 - DA0) * u0, DA0 + (DA1 - DA0) * u1); g.stroke(); }; seg(0, 0.25, RED); seg(0.25, 0.5, '#ffb020'); seg(0.5, 1, '#3ddc84');
    g.fillStyle = '#14163a'; g.textAlign = 'center'; g.font = '700 52px "Space Grotesk"'; g.fillText('TANK', 256, 372); g.fillText('PRESSURE', 256, 428); }) }));
  DIAL.add(face); const rimD = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.02, 10, 64), paper('#7c3fda')); DIAL.add(rimD);
  const nd = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 0.01), new THREE.MeshBasicMaterial({ color: '#14163a' })); nd.geometry.translate(0.1, 0, 0.01); DIAL.add(nd); DIAL.userData.nd = nd;
  const hub = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), new THREE.MeshBasicMaterial({ color: '#14163a' })); hub.position.z = 0.02; DIAL.add(hub); }
const setDial = (u) => { DIAL.userData.nd.rotation.z = -(DA0 + (DA1 - DA0) * u); };

// ------------------------------------------------------------------ tally card (NASA, 8 Dec 2026: launched with four wheels; one failed 2013, one early Nov 2026; at least three needed)
const CHT = new THREE.Group(); scene.add(CHT); CHT.position.set(-9, G, 0);
const PX = (px) => px / 400 - 1.1, PY = (py) => 1.3 + (380 - py) / 400;
{ const back = new THREE.Mesh(new RoundedBoxGeometry(2.3, 2.0, 0.08, 2, 0.05), paper('#efecff')); back.position.y = 1.3; back.castShadow = true; CHT.add(back);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.9), new THREE.MeshStandardMaterial({ roughness: 0.9, map: canvasTex(880, 760, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h); g.textAlign = 'center';
    g.fillStyle = '#14163a'; g.font = '700 62px "Space Grotesk"'; g.fillText('REACTION WHEELS', w / 2, 84);
    g.fillStyle = '#4a4f7a'; g.font = '700 38px "Space Grotesk"'; g.fillText('LAUNCHED WITH 4', w / 2, 146); g.fillText('NEEDED TO AIM: 3', w / 2, 476);
    g.fillStyle = 'rgba(20,22,58,0.08)'; rr(g, 80, 168, 720, 166, 40); g.fill(); rr(g, 160, 500, 560, 160, 40); g.fill();
    g.setLineDash([14, 12]); g.strokeStyle = 'rgba(20,22,58,0.45)'; g.lineWidth = 6; for (const x of [280, 440, 600]) { g.beginPath(); g.arc(x, 580, 68, 0, Math.PI * 2); g.stroke(); } }) }));
  face.position.set(0, 1.3, 0.045); CHT.add(face); }
const CW = [200, 360, 520, 680].map((x) => makeWheel(CHT, [PX(x), PY(251), 0.1], [0, 0, 1], 0.165, 0.06, false));
function valPlane(text, col, wpx = 320, fs = 50) { const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx / 400, 0.17), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, map: canvasTex(wpx, 68, (g, w, h) => { g.fillStyle = col; g.font = `700 ${fs}px "Space Grotesk"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 3); }) })); m.renderOrder = 6; CHT.add(m); return m; }
const T13 = valPlane('2013', '#b0284f', 150, 40), TNV = valPlane('Nov 2026', '#b0284f', 160, 32), QM = valPlane('?', '#d4224f', 120, 66);
T13.position.set(PX(200), PY(372), 0.12); TNV.position.set(PX(360), PY(372), 0.12); QM.position.set(PX(600), PY(582), 0.12);
const GHOST = new THREE.Mesh(new THREE.RingGeometry(0.15, 0.185, 64), new THREE.MeshBasicMaterial({ color: '#e8264f', transparent: true, opacity: 0, depthWrite: false })); GHOST.position.set(PX(600), PY(580), 0.1); GHOST.renderOrder = 6; CHT.add(GHOST);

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
const o3 = (x, y, z) => V3(OP.x + x, OP.y + y, OP.z + z);
const LO = (a, b, u) => L3(a, b, u).add(OP);
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') return SH(LO([0.82, 0.6, 2.1], [0.8, 0.58, 2.0], u), o3(0.02, -0.04, 0), 40);
    return SH(L3([-0.2, 2.75, 6.7], [-0.18, 2.73, 6.45], u), V3(-0.3, 2.12, -0.8), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3([0.5, 3.0, 8.6], [0.3, 2.9, 7.9], u), V3(0, 2.4, -3.4), 40); },
  S3: (t) => { const a = prog(t, 6.4, 9.8, ease); return SH(LO([1.3, 0.75, 3.9], [0.95, 0.55, 2.8], a), o3(-0.1, 0, 0), 40); },
  S4: (t) => { const u = U('S4', t); return SH(LO([0.15, 3.7, 4.0], [0.12, 3.55, 3.8], u), o3(-0.3, -0.42, 0), 40); },
  S5: (t) => { const u = U('S5', t); return SH(LO([1.2, 0.75, 2.9], [1.05, 0.7, 2.6], u), o3(-0.05, 0.05, 0), 40); },
  S6: (t) => { const u = U('S6', t); return SH(L3([-9, G + 1.3, 7.4], [-9, G + 1.3, 7.15], u), V3(-9, G + 1.26, 0), 40); },
  S7: (t) => { const u = U('S7', t); return SH(LO([0.2, 0.3, 5.6], [0.15, 0.28, 5.3], u), o3(-0.1, 0.12, -0.6), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.3, 1.75, 11.8], [0.25, 1.95, 12.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame state
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
const WA = (t, k) => 7 * t + 1.3 * k;
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const odyOn = ['S1', 'S3', 'S4', 'S5', 'S7'].includes(id);
  VIS([ODY.root], odyOn); VIS([MINI.root], id === 'S2'); VIS([CHT], id === 'S6'); VIS([sign], id === 'S8'); VIS([DIAL], id === 'S7');
  marsBall.rotation.y = 0.04 * t; ring.visible = id !== 'S6' && id !== 'S8'; ring.material.opacity = id === 'S2' ? 0.6 : 0.32;
  VIS([ARCW, ARCC], id === 'S4'); AX.forEach((a) => (a.visible = false));
  PUFF.forEach((arr) => arr.forEach((s) => (s.visible = false)));
  if (id === 'S2') { const s = 0.9 * t + 5.5 * prog(t, E.n25 - 0.25, E.years + 0.4); const p = orbAt(s); MINI.root.position.copy(p);
    MINI.root.quaternion.setFromUnitVectors(V3(0, -1, 0), MC.clone().sub(p).normalize());
    TRAIL.forEach((sp, k) => { const q = orbAt(s - 0.07 * (k + 1)); putS(sp, q.x, q.y, q.z, 0.8 * (1 - k / TRAIL.length) * prog(t, 1.55, 2.0)); }); }
  else TRAIL.forEach((sp) => (sp.visible = false));
  if (odyOn) {
    const endS = id === 'S1' || id === 'S7'; const W = ODY.wheels;
    let yaw = YAW0, shellA = 0.2, edgeA = 0.85, tankA = 0, tankE = 0.6;
    W[3].g.scale.setScalar(1); W.forEach((w) => (w.g.visible = true));
    if (endS) { shellA = id === 'S1' ? 0.2 : 0.3; tankA = 1; setWheel(W[0], 0.4, 0.9, true); setWheel(W[1], 1.1, 0.9, true); setWheel(W[2], WA(t, 2), 0.9, false); setWheel(W[3], WA(t, 3), 0.9, false); }
    if (id === 'S3') { yaw = YAW0 + 0.3 * prog(t, 6.45, 7.3); const k = prog(t, 6.9, 7.9); shellA = 1 - 0.8 * k; edgeA = 0.85 * k; W[3].g.visible = false;
      const sp = 7 * spinI(t, E.spins - 0.1, E.spins + 0.6), gl = 0.9 * prog(t, E.spins - 0.1, E.spins + 0.4); for (let i = 0; i < 3; i++) setWheel(W[i], sp + 1.3 * i, gl, false); }
    if (id === 'S4') { const wa = -16 * spinI(t, E.wheel - 0.05, E.wheel + 0.7); yaw = YAW0 + 0.3 - 0.022 * wa; W[3].g.visible = false;
      setWheel(W[0], WA(t, 0), 0.12, false); setWheel(W[1], WA(t, 1), 0.12, false); setWheel(W[2], wa, 1, false);
      ARCW.material.opacity = prog(t, E.wheel - 0.1, E.wheel + 0.2); ARCC.material.opacity = prog(t, E.craft - 0.25, E.craft + 0.05); }
    if (id === 'S5') { yaw = YAW0 + 0.3; const ax = [1, 2, 0];   // x → W1, y → W2, z → W0
      const dirs = [V3(1, 0, 0), V3(0, 1, 0), V3(0, 0, 1)]; ODY.root.rotation.set(0, yaw, 0); ODY.root.updateMatrixWorld(true); const c = ODY.body.localToWorld(V3(0, 0, 0));
      dirs.forEach((d, i) => { const a = prog(t, E.three - 0.25 + 0.15 * i, E.three + 0.05 + 0.15 * i); const wd = d.clone().applyQuaternion(ODY.root.quaternion);
        setArrow(AX[i], c.clone().addScaledVector(wd, -0.5 * a), wd, 1.0 * a, a); setWheel(W[ax[i]], WA(t, ax[i]), 0.25 + 0.75 * a, false); });
      const pop = prog(t, E.launched - 0.1, E.four + 0.1, outBack); W[3].g.visible = pop > 0.01; W[3].g.scale.setScalar(Math.max(0.01, pop)); setWheel(W[3], WA(t, 3), 0.9 * clamp(pop), false); }
    ODY.root.rotation.set(0, yaw, 0);
    ODY.shellM.opacity = shellA; ODY.shellM.depthWrite = shellA > 0.97; ODY.edgeM.opacity = edgeA; ODY.inner.visible = shellA < 0.98;
    if (id === 'S7') { const k = prog(t, E.tanks - 0.1, E.dry + 0.15); tankE = 0.9 * (1 - 0.85 * k); tankA = 1 - 0.55 * k; setDial(0.66 - 0.56 * k);
      ODY.root.updateMatrixWorld(true); const amp = prog(t, E.thrusters - 0.1, E.thrusters + 0.15) * (1 - prog(t, E.tanks + 0.2, E.dry));
      ODY.NOZ.forEach((nz, i) => { const p0 = ODY.body.localToWorld(nz.p.clone()), d = nz.d.clone().transformDirection(ODY.body.matrixWorld);
        PUFF[i].forEach((s, j) => { const u = ((t * 1.6 + i * 0.37 + j / PUFF[i].length) % 1); const burst = 0.5 + 0.5 * Math.sin(t * 7 + i * 1.9); const p = p0.clone().addScaledVector(d, 0.04 + 0.45 * u);
          putS(s, p.x, p.y, p.z, amp * burst * (1 - u) * 0.9, 0.5 + 1.6 * u); }); }); }
    ODY.tank.visible = tankA > 0.01; ODY.tankM.opacity = tankA; ODY.tankM.emissiveIntensity = tankE;
  }
  if (id === 'S6') { const a = 8 * t;
    setWheel(CW[0], 8 * spinD(t, E.y2013, E.y2013 + 0.5), 0.9, t > E.y2013 + 0.25, prog(t, E.y2013 + 0.2, E.y2013 + 0.45));
    setWheel(CW[1], 8 * spinD(t, E.november, E.november + 0.5) + 1, 0.9, t > E.november + 0.25, prog(t, E.november + 0.2, E.november + 0.45));
    const mv = prog(t, E.two - 0.05, E.two + 0.55);
    CW[2].g.position.set(lerp(PX(520), PX(280), mv), lerp(PY(251), PY(580), mv), 0.1 + 0.2 * Math.sin(Math.PI * mv)); CW[3].g.position.set(lerp(PX(680), PX(440), mv), lerp(PY(251), PY(580), mv), 0.1 + 0.2 * Math.sin(Math.PI * mv));
    setWheel(CW[2], a + 2, 0.9, false); setWheel(CW[3], a + 3, 0.9, false);
    T13.material.opacity = prog(t, E.y2013 + 0.1, E.y2013 + 0.35); TNV.material.opacity = prog(t, E.november + 0.1, E.november + 0.35);
    const g = prog(t, E.one - 0.15, E.one + 0.1); GHOST.material.opacity = g * (0.65 + 0.35 * Math.sin(t * 9)); QM.material.opacity = g; }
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
const win = (t, a, b) => prog(t, a, a + 0.25) * (1 - prog(t, b - 0.2, b));
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · NASA 2001 Mars Odyssey, not to scale', 1);
  if (id === 'S2') { big('end of mission · 7 Dec 2026', 1370, win(t, E.ended - 0.1, E.n25 - 0.3), C.rose, { size: 64 }); const yr = Math.round(lerp(2001, 2026, prog(t, E.n25 - 0.25, E.years + 0.2, (x) => x)));
    big(yr < 2026 ? `at Mars: 2001 → ${yr}` : 'over 25 years at Mars', 1370, prog(t, E.n25 - 0.3, E.n25 - 0.05), C.amber, { size: 66 }); small('NASA, 8 & 11 Dec 2026: operations ceased 7 Dec', prog(t, 1.55, 1.85)); }
  if (id === 'S3') { big('aiming = turning the craft', 1370, win(t, E.aim - 0.1, E.wheels - 0.2), C.violet, { size: 64 }); big('reaction wheels inside', 1370, prog(t, E.wheels - 0.2, E.wheels + 0.05), C.teal, { size: 70 });
    small('NASA/JPL, 2023: wheels spinning inside point the orbiter', prog(t, 6.45, 6.75)); }
  if (id === 'S4') { big('wheel spins one way', 1370, win(t, E.wheel - 0.1, E.craft - 0.15), C.teal, { size: 70 }); big('craft turns the other way', 1370, prog(t, E.craft - 0.15, E.craft + 0.1), C.amber, { size: 66 });
    small('NASA/JPL, 2023: wheel torque turns Odyssey the opposite way', prog(t, 9.95, 10.25)); }
  if (id === 'S5') { big('needs 3 to aim', 1370, win(t, E.three - 0.15, E.launched - 0.1), C.violet, { size: 74 }); big('launched with 4', 1370, prog(t, E.launched - 0.1, E.launched + 0.15), C.teal, { size: 74 });
    small('NASA, 8 Dec 2026: at least 3 wheels needed; launched with 4', prog(t, 13.15, 13.45)); }
  if (id === 'S6') { big('2013: one wheel fails', 1370, win(t, E.y2013 - 0.05, E.november - 0.1), C.rose, { size: 68 }); big('Nov 2026: another fails', 1370, win(t, E.november - 0.1, E.two - 0.1), C.rose, { size: 66 });
    big('2 left · needs 3', 1370, win(t, E.two - 0.1, E.one - 0.1), C.violet, { size: 72 }); big('one wheel short', 1370, prog(t, E.one - 0.1, E.one + 0.15), C.rose, { size: 80 });
    small('NASA, 8 Dec 2026: one failed 2013, another early Nov 2026', prog(t, 15.95, 16.25)); }
  if (id === 'S7') { big('thrusters burn hydrazine to aim', 1370, win(t, E.thrusters - 0.1, E.tanks - 0.2), C.hot, { size: 62 }); big('6 Dec: tank pressure drops', 1370, prog(t, E.tanks - 0.2, E.tanks + 0.05), C.rose, { size: 64 });
    small('NASA, 8 Dec 2026: end-of-mission command sent 7 Dec', prog(t, 20.8, 21.1)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
