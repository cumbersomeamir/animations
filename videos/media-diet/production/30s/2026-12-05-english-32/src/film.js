// Media Diet · 30 s English episode 32 — "Faster than sound?" Bombardier Global 8000 (Bombardier news, 3 Dec 2026): two Guinness World Records
// titles — fastest civilian aircraft (top speed Mach 0.95, fastest civilian aircraft since Concorde) and fastest civilian aircraft test flight
// (Mach 1.031 in certification testing, NASA F/A-18 chase plane). Mechanism (NASA Glenn, Beginner's Guide to Aeronautics): near Mach 1 the
// local flow over the aircraft exceeds the speed of sound, shock waves form, drag rises sharply — the "sound barrier" — so aircraft do not
// cruise near Mach 1. Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core as english-29…31. The jet, chase plane, airfoil, gauge,
// ruler and medals are generic illustrations (no Bombardier or Guinness artwork). Frame-zero candidates: B = Mach gauge (exported, default) / ?hook=A = jet in a vapour cone (rejected). Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'B';   // frame-zero candidates: B (Mach gauge past 1.0) = exported winner; A (jet in a vapour cone) rejected
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const KEY0 = key.intensity, RIM0 = rim.intensity, FILL0 = fill.intensity;
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
const G = DESK + 0.03;
const smooth = (u) => u * u * (3 - 2 * u);
let rs = 32; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const RED = '#ff4d6d', CY = '#2addfa', GOLD = '#ffd23f';

// ------------------------------------------------------------------ generic business jet (swept wing, T-tail, rear engines; no livery or logos)
function makeJet(body = '#efecff', accent = P.violet) {
  const g = new THREE.Group(); const skin = paper(body), dark = paper('#2b2f5e'), acc = paper(accent);
  const fus = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 2.5, 8, 24), skin); fus.rotation.z = Math.PI / 2; fus.castShadow = true; g.add(fus);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.55, 24), skin); nose.rotation.z = Math.PI / 2; nose.position.x = 1.6; g.add(nose);
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.203, 0.203, 2.2, 24, 1, true, Math.PI * 0.42, Math.PI * 0.16), acc); stripe.rotation.z = Math.PI / 2; stripe.position.x = 0.05; g.add(stripe);
  for (let k = 0; k < 9; k++) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.02), dark); w.position.set(0.9 - k * 0.2, 0.07, 0.195); g.add(w); const w2 = w.clone(); w2.position.z = -0.195; g.add(w2); }
  const cock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.3), dark); cock.position.set(1.42, 0.1, 0); cock.rotation.z = -0.35; g.add(cock);
  const wingShape = new THREE.Shape(); wingShape.moveTo(0, 0); wingShape.lineTo(-0.85, 1.35); wingShape.lineTo(-1.2, 1.35); wingShape.lineTo(-0.75, 0); wingShape.closePath();   // swept planform (x back, y out)
  const wgeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.04, bevelEnabled: false });
  [-1, 1].forEach((s) => { const w = new THREE.Mesh(wgeo, skin); w.rotation.x = -Math.PI / 2; w.scale.y = s; w.position.set(0.35, -0.1, 0); w.rotation.z = 0; if (s < 0) w.rotation.x = Math.PI / 2; w.castShadow = true; g.add(w);
    const wl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, 0.03), acc); wl.position.set(-0.68, 0.0, s * 1.36); g.add(wl); });
  const finShape = new THREE.Shape(); finShape.moveTo(0, 0); finShape.lineTo(-0.45, 0.72); finShape.lineTo(-0.75, 0.72); finShape.lineTo(-0.55, 0); finShape.closePath();
  const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.04, bevelEnabled: false }), skin); fin.position.set(-1.05, 0.12, -0.02); fin.castShadow = true; g.add(fin);
  const hs = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 1.15), skin); hs.position.set(-1.68, 0.84, 0); g.add(hs);
  [-1, 1].forEach((s) => { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.55, 20), paper('#c9ccd6')); n.rotation.z = Math.PI / 2; n.position.set(-0.95, 0.16, s * 0.32); n.castShadow = true; g.add(n);
    const pyl = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.04, 0.14), skin); pyl.position.set(-0.95, 0.16, s * 0.2); g.add(pyl); });
  return g;
}
const JET = makeJet(); scene.add(JET); const JP = V3(0, G + 2.3, 0); JET.position.copy(JP); JET.rotation.y = 0;
const CHASE = new THREE.Group(); scene.add(CHASE);   // generic twin-tail chase fighter, grey
{ const sk = paper('#8a8fa6'); const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 1.5, 6, 16), sk); f.rotation.z = Math.PI / 2; CHASE.add(f); const n = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.4, 16), sk); n.rotation.z = Math.PI / 2; n.position.x = 0.95; CHASE.add(n);
  const ws = new THREE.Shape(); ws.moveTo(0.2, 0); ws.lineTo(-0.35, 0.75); ws.lineTo(-0.55, 0.75); ws.lineTo(-0.45, 0); ws.closePath(); const wg = new THREE.ExtrudeGeometry(ws, { depth: 0.025, bevelEnabled: false });
  [-1, 1].forEach((s) => { const w = new THREE.Mesh(wg, sk); w.rotation.x = s > 0 ? -Math.PI / 2 : Math.PI / 2; w.position.set(0, -0.02, 0); CHASE.add(w); const t = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.02), sk); t.position.set(-0.62, 0.17, s * 0.12); t.rotation.x = s * 0.35; CHASE.add(t); }); }
CHASE.scale.setScalar(0.8);
// paper cloud deck + speed streaks
const CLOUDS = new THREE.Group(); scene.add(CLOUDS);
for (let i = 0; i < 46; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35 + rnd() * 0.5, 1), paper(i % 3 ? '#e9e4ff' : '#cfc8ff')); c.scale.y = 0.45; c.position.set(-9 + rnd() * 18, G + 0.6 + rnd() * 0.35, -4 + rnd() * 7); c.castShadow = true; c.receiveShadow = true; c.userData.x0 = c.position.x; CLOUDS.add(c); }
const STREAK = Array.from({ length: 26 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.012, 0.012), glowMat('#ffffff', 0.5)); m.userData = { y: (rnd() - 0.5) * 1.6, z: (rnd() - 0.5) * 2.4, s: rnd() }; scene.add(m); return m; });
// vapour cone (condensation collar) + shock rings
const vapTex = canvasTex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.05)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.7, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 140; k++) { g.fillStyle = `rgba(0,0,0,${0.08 + 0.12 * rnd()})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 18, 2 + rnd() * 5, 0, 0, Math.PI * 2); g.fill(); } g.globalCompositeOperation = 'source-over'; });
const vapPts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; vapPts.push(new THREE.Vector2(0.23 + 0.55 * Math.pow(u, 0.7), -u * 0.95)); }
const VAPOR = new THREE.Mesh(new THREE.LatheGeometry(vapPts, 48), new THREE.MeshStandardMaterial({ color: '#ffffff', map: vapTex, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, emissive: '#e6f3ff', emissiveIntensity: 0.9, roughness: 1 }));
VAPOR.rotation.z = -Math.PI / 2; JET.add(VAPOR); VAPOR.position.set(0.35, 0, 0);   // collar at the wing, flaring aft
const RINGS = [1.75, 0.5, -1.0].map((x) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.012, 8, 48), glowMat('#cfe8ff', 0)); r.rotation.y = Math.PI / 2; r.position.x = x; JET.add(r); return r; });

// ------------------------------------------------------------------ Mach gauge (illustrative instrument; 1.0 marked in red)
const GAUGE = new THREE.Group(); scene.add(GAUGE); GAUGE.position.set(-4.4, G + 1.5, 0);
const GA0 = Math.PI * 1.25, GA1 = -Math.PI * 0.25, GM0 = 0.5, GM1 = 1.1;   // dial sweeps 0.5 → 1.1
const gAng = (m) => lerp(GA0, GA1, (clamp(m, GM0, GM1) - GM0) / (GM1 - GM0));
{ const face = canvasTex(1024, 1024, (g, w, h) => { const c = w / 2; g.fillStyle = '#0d1240'; g.beginPath(); g.arc(c, c, c - 4, 0, Math.PI * 2); g.fill(); g.lineWidth = 14; g.strokeStyle = '#c9ccd6'; g.stroke();
    const A = (m) => -gAng(m); g.lineWidth = 46; g.strokeStyle = 'rgba(255,77,109,0.9)'; g.beginPath(); g.arc(c, c, c * 0.8, A(1.0), A(1.1), false); g.stroke();
    for (let m = 0.5; m <= 1.1001; m += 0.05) { const a = A(m), big = Math.abs(m * 10 - Math.round(m * 10)) < 0.01; g.lineWidth = big ? 10 : 5; g.strokeStyle = '#efecff'; g.beginPath(); g.moveTo(c + Math.cos(a) * c * 0.88, c + Math.sin(a) * c * 0.88); g.lineTo(c + Math.cos(a) * c * (big ? 0.72 : 0.78), c + Math.sin(a) * c * (big ? 0.72 : 0.78)); g.stroke();
      if (big) { g.fillStyle = m >= 0.999 ? '#ff4d6d' : '#efecff'; g.font = '700 70px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(m.toFixed(1), c + Math.cos(a) * c * 0.58, c + Math.sin(a) * c * 0.58); } }
    g.fillStyle = '#ffd23f'; g.font = '700 86px "Space Grotesk"'; g.textAlign = 'center'; g.fillText('MACH', c, c + c * 0.42); });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.08, 64), paper('#2b2f5e')); body.rotation.x = Math.PI / 2; body.castShadow = true; GAUGE.add(body);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.88, 64), new THREE.MeshStandardMaterial({ map: face, roughness: 0.5, emissive: '#ffffff', emissiveMap: face, emissiveIntensity: 0.3 })); dial.position.z = 0.041; GAUGE.add(dial);
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.05, 12, 64), new THREE.MeshStandardMaterial({ color: '#c9ccd6', metalness: 0.8, roughness: 0.3 })); GAUGE.add(bezel);
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.0, 0.2), paper('#2b2f5e')); stand.position.set(0, -1.3, -0.1); GAUGE.add(stand); }
const NEEDLE = new THREE.Group(); GAUGE.add(NEEDLE); NEEDLE.position.z = 0.06;
{ const nd = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.045, 0.02), new THREE.MeshStandardMaterial({ color: '#ffd23f', emissive: '#ffd23f', emissiveIntensity: 0.5 })); nd.position.x = 0.33; NEEDLE.add(nd); const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 20), paper('#c9ccd6')); hub.rotation.x = Math.PI / 2; NEEDLE.add(hub); }
const readCanvas = document.createElement('canvas'); readCanvas.width = 420; readCanvas.height = 150; const readTex = new THREE.CanvasTexture(readCanvas); readTex.colorSpace = THREE.SRGBColorSpace;
const READ = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.3), new THREE.MeshBasicMaterial({ map: readTex, transparent: true })); READ.position.set(0, -0.42, 0.07); GAUGE.add(READ); let readLast = '';
function setMach(m) { NEEDLE.rotation.z = gAng(m); const s = m.toFixed(m >= 1 ? 3 : 2); if (s === readLast) return; readLast = s; const g = readCanvas.getContext('2d'); g.clearRect(0, 0, 420, 150); g.fillStyle = m >= 1 ? '#ff4d6d' : '#141a52'; rr(g, 6, 6, 408, 138, 30); g.fill(); g.fillStyle = '#ffffff'; g.font = '700 96px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 210, 80); readTex.needsUpdate = true; }

// ------------------------------------------------------------------ airfoil cutaway: flow speeds up over the top, goes supersonic, a shock wave stands on the wing
const WINGX = new THREE.Group(); scene.add(WINGX); WINGX.position.set(4.6, G + 1.3, 0);
const AF = (x) => 0.13 * (2.969 * Math.sqrt(x) - 1.26 * x - 3.516 * x * x + 2.843 * x * x * x - 1.015 * x * x * x * x);   // NACA-00xx thickness form (illustrative)
const CH = 2.4, AX = (u) => -CH / 2 + u * CH;
{ const s = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const u = i / 40; s[i ? 'lineTo' : 'moveTo'](AX(u), AF(u) * CH * 1.25); } for (let i = 40; i >= 0; i--) { const u = i / 40; s.lineTo(AX(u), -AF(u) * CH * 0.55); }
  const foil = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: false }), [paper('#efecff'), paper('#c9bfff')]); foil.position.z = -0.25; foil.castShadow = true; WINGX.add(foil); }
const NFL = 7, NP = 16;   // streamlines × particles
const FLOW = []; for (let l = 0; l < NFL; l++) for (let k = 0; k < NP; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), glowMat(CY, 0.9)); m.scale.set(2.4, 0.7, 0.7); WINGX.add(m); FLOW.push({ m, l, k }); }
const pocket = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(RED, 0)); WINGX.add(pocket);   // supersonic region over the upper surface
const SHOCK = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 1), glowMat('#ffffff', 0)); WINGX.add(SHOCK);
const dragArrow = makeArrow(RED, 0.045, false); WINGX.add(dragArrow);
const machLbl = label(['M 0.70'], 'rgba(13,18,64,0.9)', 0.9, '#ffffff', 420); let machLblTxt = '';
function flowUpdate(t, Minf, sup, shockK) {   // sup: 0..1 supersonic pocket strength; shockK: shock opacity
  FLOW.forEach(({ m, l, k }) => { const lane = (l - (NFL - 1) / 2) * 0.17, top = lane >= 0; const sp = 0.55 + 0.35 * Minf; const u = ((t * sp * 0.55 + k / NP + l * 0.07) % 1); const x = -1.9 + 3.8 * u; const xu = clamp((x + CH / 2) / CH);
    const surf = (x > -CH / 2 && x < CH / 2) ? (top ? AF(xu) * CH * 1.25 : -AF(xu) * CH * 0.55) : 0; const y = surf * (1 - Math.min(1, Math.abs(lane) * 2.2)) + lane + (top ? 0.06 : -0.06);
    m.position.set(x, y, 0.3); const local = top && xu > 0.08 && xu < 0.62 && Math.abs(lane) < 0.36 ? sup : 0; m.material.color.set(local > 0.5 ? RED : CY); m.scale.set(2.4 + 2.5 * local, 0.7, 0.7); });
  const xs0 = AX(0.08), xs1 = AX(0.62); pocket.position.set((xs0 + xs1) / 2, AF(0.3) * CH * 1.25 + 0.12, 0.27); pocket.scale.set(xs1 - xs0, 0.32, 1); pocket.material.opacity = 0.35 * sup;
  SHOCK.position.set(xs1, AF(0.62) * CH * 1.25 + 0.22, 0.31); SHOCK.scale.y = 0.45; SHOCK.material.opacity = shockK * (0.75 + 0.25 * Math.sin(t * 20));
  const txt = `M ${Minf.toFixed(2)}`; if (txt !== machLblTxt) { machLblTxt = txt; machLbl.material.map = labelTex([txt], 'rgba(13,18,64,0.9)', '#ffffff', 420); machLbl.material.needsUpdate = true; } }

// ------------------------------------------------------------------ Mach ruler: the "drag wall" near Mach 1 (NASA: aircraft do not cruise near Mach 1)
const RULER = new THREE.Group(); scene.add(RULER); RULER.position.set(0, G, -4.6);
const RW = 4.2, rX = (m) => -RW / 2 + (m / 1.2) * RW;
{ const tex = canvasTex(2048, 360, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h); const X = (m) => (m / 1.2) * w; const gr = g.createLinearGradient(X(0.85), 0, X(1.0), 0); gr.addColorStop(0, 'rgba(255,77,109,0)'); gr.addColorStop(1, 'rgba(255,77,109,0.85)'); g.fillStyle = gr; g.fillRect(X(0.85), 0, X(1.0) - X(0.85), h); g.fillStyle = 'rgba(255,77,109,0.85)'; g.fillRect(X(1.0), 0, X(1.1) - X(1.0), h);
    g.fillStyle = '#14163a'; g.font = '700 64px "Space Grotesk"'; g.textAlign = 'center'; for (let m = 0; m <= 1.2001; m += 0.1) { const x = X(m); g.fillRect(x - 3, 0, 6, Math.abs(m * 5 - Math.round(m * 5)) < 0.01 ? 120 : 70); if (Math.abs(m * 5 - Math.round(m * 5)) < 0.01) g.fillText(m.toFixed(1), Math.min(w - 60, Math.max(60, x)), 210); }
    g.fillStyle = '#c4284a'; g.font = '700 58px "Space Grotesk"'; g.fillText('drag wall', X(1.0), 320); });
  const strip = new THREE.Mesh(new THREE.BoxGeometry(RW, 0.04, 0.72), [paper('#cfc8ff'), paper('#cfc8ff'), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), paper('#cfc8ff'), paper('#cfc8ff'), paper('#cfc8ff')]); strip.position.y = 0.02; strip.receiveShadow = true; RULER.add(strip);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.72), new THREE.MeshStandardMaterial({ color: RED, transparent: true, opacity: 0.55 })); wall.position.set(rX(1.0), 0.47, 0); RULER.add(wall); }
const MINI = makeJet('#ffffff', P.violet); MINI.scale.setScalar(0.22); RULER.add(MINI);
const lab095 = label(['Mach 0.95'], 'rgba(85,45,188,0.95)', 0.7, '#ffffff', 420);

// ------------------------------------------------------------------ record medals (generic; no Guinness branding)
const MEDALS = [['FASTEST', 'CIVILIAN', 'AIRCRAFT'], ['FASTEST', 'CIVILIAN TEST', 'FLIGHT']].map((lines, i) => { const g = new THREE.Group(); scene.add(g);
  const tex = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#e8b830'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 6, 0, Math.PI * 2); c.fill(); c.lineWidth = 14; c.strokeStyle = '#fff1b8'; c.stroke(); c.fillStyle = '#3a2a00'; c.font = '700 62px "Space Grotesk"'; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((l, k) => c.fillText(l, w / 2, h / 2 + (k - 1) * 72)); });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 48), [paper('#c9971f'), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4, metalness: 0.3, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.2 }), paper('#c9971f')]); disc.rotation.x = Math.PI / 2; disc.castShadow = true; g.add(disc);
  [-1, 1].forEach((s) => { const rib = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.6, 0.01), paper(i ? '#2a9fbf' : '#c4284a')); rib.position.set(s * 0.1, 0.7, -0.03); rib.rotation.z = -s * 0.25; g.add(rib); }); return g; });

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
const off = (p, x, y, z) => V3(p.x + x, p.y + y, p.z + z);
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') { const c = GAUGE.position; return SH(L3([c.x + 0.3, c.y + 0.35, 5.0], [c.x + 0.27, c.y + 0.33, 4.75], u), off(c, 0, -0.25, 0), 40); }
    return SH(L3([JP.x + 4.3, JP.y + 0.15, JP.z + 3.5], [JP.x + 4.15, JP.y + 0.15, JP.z + 3.35], u), off(JP, 0.0, 0.45, 0), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3([JP.x + 1.6, JP.y + 1.0, JP.z + 9.2], [JP.x + 1.2, JP.y + 0.9, JP.z + 8.6], u), off(JP, 0.1, -0.35, 0.3), 40); },
  S3: (t) => { const u = U('S3', t); const c = WINGX.position; return SH(L3([c.x + 0.3, c.y + 0.5, 7.6], [c.x + 0.25, c.y + 0.45, 7.2], u), off(c, 0, 0.15, 0), 40); },
  S4: (t) => { const u = U('S4', t); const c = WINGX.position; return SH(L3([c.x + 0.55, c.y + 0.45, 7.0], [c.x + 0.6, c.y + 0.42, 6.6], u), off(c, 0.35, 0.15, 0), 40); },
  S5: (t) => { const u = U('S5', t); const c = RULER.position; return SH(L3([c.x + 0.5, c.y + 3.0, c.z + 3.6], [c.x + 0.6, c.y + 2.85, c.z + 3.4], u), off(c, 0.5, 0.3, 0), 40); },
  S6: (t) => { const u = U('S6', t); const c = RULER.position; return SH(L3([c.x + 0.9, c.y + 2.7, c.z + 3.3], [c.x + 1.1, c.y + 2.5, c.z + 3.0], u), off(c, 1.1, 0.35, 0), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([JP.x + 2.4, JP.y + 0.5, JP.z + 8.2], [JP.x + 2.1, JP.y + 0.45, JP.z + 7.7], u), off(JP, 0.1, 0.25, 0.6), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.3, 1.75, 11.8], [0.25, 1.95, 12.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame update
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const isB = id === 'S1' && HOOKV === 'B';
  VIS([JET, CLOUDS], ['S1', 'S2', 'S7'].includes(id) && !isB); VIS(STREAK, ['S1', 'S2', 'S7'].includes(id) && !isB); VIS([CHASE], id === 'S7'); VIS([GAUGE], isB || id === 'S7'); VIS([WINGX], ['S3', 'S4'].includes(id)); VIS([machLbl], id === 'S3');
  VIS([RULER, lab095], ['S5', 'S6'].includes(id)); VIS(MEDALS, id === 'S2'); VIS([sign], id === 'S8');
  VAPOR.material.opacity = 0; RINGS.forEach((r) => (r.material.opacity = 0)); key.intensity = KEY0; rim.intensity = RIM0; fill.intensity = FILL0;
  // the jet "flies": clouds and streaks stream backwards, a gentle bob
  JET.position.copy(JP).add(V3(0, 0.04 * Math.sin(t * 1.7), 0)); JET.rotation.set(0.02 * Math.sin(t * 1.3), 0, 0.015 * Math.sin(t * 1.1));
  const spd = id === 'S7' || id === 'S1' ? 7.5 : 4.5; CLOUDS.children.forEach((c) => { c.position.x = ((c.userData.x0 - t * spd * 0.6 + 9) % 18 + 18) % 18 - 9; });
  STREAK.forEach((m) => { const u = ((t * spd * 0.35 + m.userData.s) % 1); m.position.set(JP.x + 3.5 - 7 * u, JP.y + m.userData.y, JP.z + m.userData.z); m.material.opacity = 0.35 * Math.sin(Math.PI * u); });
  if (id === 'S1' && !isB) { key.intensity = KEY0 * 0.85; const k = 0.85 + 0.15 * Math.sin(t * 7); VAPOR.material.opacity = 0.75 * k; VAPOR.scale.set(1, 1 + 0.04 * Math.sin(t * 9), 1 + 0.04 * Math.sin(t * 9)); RINGS.forEach((r, i) => (r.material.opacity = 0.6 + 0.2 * Math.sin(t * 11 + i))); }
  if (isB) { setMach(1.031); NEEDLE.rotation.z += 0.012 * Math.sin(t * 9); key.intensity = KEY0 * 0.8; }   // readout fixed at the record; only the needle trembles
  if (id === 'S2') { MEDALS.forEach((g, i) => { const k = prog(t, E.two - 0.25 + i * 0.28, E.two + 0.15 + i * 0.28, outBack); g.position.set(JP.x - 0.75 + i * 1.5, JP.y - 1.25, JP.z + 0.9); g.scale.setScalar(Math.max(0.001, clamp(k, 0, 1.2) * 0.85)); g.rotation.y = 0.4 * Math.sin(t * 1.5 + i); }); }
  if (id === 'S3' || id === 'S4') { const Minf = id === 'S3' ? lerp(0.7, 0.95, prog(t, sh('S3').in + 0.3, E.supersonic)) : 0.95;
    const sup = id === 'S3' ? prog(t, E.supersonic - 0.35, E.supersonic + 0.3) : 1; const shk = id === 'S4' ? prog(t, E.appears - 0.15, E.appears + 0.2) : 0; flowUpdate(t, Minf, sup, shk);
    WINGX.updateMatrixWorld(true); if (id === 'S3') showLabel(machLbl, WINGX.localToWorld(V3(-1.0, 0.78, 0.3)), 1);
    const dk = id === 'S4' ? prog(t, E.drag - 0.25, E.drag + 0.6, outC) : 0; setArrow(dragArrow, V3(CH / 2 + 0.05, 0.02, 0.3), V3(1, 0, 0), 0.2 + 0.7 * dk, id === 'S4' ? 1 : 0); }
  if (id === 'S5' || id === 'S6') { const m = id === 'S5' ? 0.55 : lerp(0.55, 0.95, prog(t, sh('S6').in + 0.2, E.n095, smooth)); MINI.position.set(rX(m), 0.35 + 0.02 * Math.sin(t * 3), 0.05); MINI.rotation.y = 0;
    RULER.updateMatrixWorld(true); showLabel(lab095, RULER.localToWorld(V3(rX(0.95), 0.85, 0.1)), id === 'S6' ? prog(t, E.n095 - 0.1, E.n095 + 0.2) : 0); }
  if (id === 'S7') { const k = prog(t, E.hit - 0.2, E.m1031 + 0.2); const m = lerp(0.95, 1.031, k); setMach(m);
    GAUGE.position.set(JP.x + 1.3, JP.y + 0.85, JP.z + 1.5); GAUGE.scale.setScalar(0.42); GAUGE.rotation.y = 0.28;
    CHASE.position.set(JP.x - 0.9 + 0.5 * prog(t, sh('S7').in, E.nasa + 0.3, smooth), JP.y - 0.5, JP.z + 1.25 + 0.05 * Math.sin(t * 2)); CHASE.rotation.set(0, 0, 0.02 * Math.sin(t * 1.9));
    const v = prog(t, E.m1031 - 0.35, E.m1031 + 0.2); VAPOR.material.opacity = 0.75 * v * (0.85 + 0.15 * Math.sin(t * 7)); RINGS.forEach((r, i) => (r.material.opacity = (0.6 + 0.2 * Math.sin(t * 11 + i)) * v)); }
  else { GAUGE.position.set(-4.4, G + 1.5, 0); GAUGE.scale.setScalar(1); GAUGE.rotation.y = 0; }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' ? 0.0014 : 0.0009; bokeh.uniforms.maxblur.value = 0.007;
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
const C = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', red: 'rgba(196,40,74,0.94)', amber: 'rgba(176,112,0,0.95)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.55)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · Global 8000 test flight, Mach 1.031', 1);
  if (id === 'S2') { big('2 Guinness speed records', 1370, prog(t, E.two, E.two + 0.25), C.amber, { size: 66 }); small('Bombardier, 3 Dec 2026 · generic jet model', prog(t, 1.7, 2.0)); }
  if (id === 'S3') big('over the wing: Mach > 1', 1370, prog(t, E.supersonic, E.supersonic + 0.25), C.red, { size: 66 });
  if (id === 'S4') { big('shock wave → drag jumps', 1370, prog(t, E.appears, E.appears + 0.25), C.red, { size: 66 }); small('NASA Glenn: the sound barrier = drag rise near Mach 1', prog(t, 11.6, 11.9)); }
  if (id === 'S5') { big('drag wall near Mach 1', 1370, prog(t, sh('S5').in + 0.1, sh('S5').in + 0.35), C.red, { size: 70 }); small('NASA Glenn: aircraft do not cruise near Mach 1', prog(t, 13.4, 13.7)); }
  if (id === 'S6') { big('Mach 0.95 top speed', 1370, prog(t, E.n095, E.n095 + 0.25), C.violet, { size: 72 }); small('fastest civilian aircraft since Concorde (Bombardier)', prog(t, 18.4, 18.7)); }
  if (id === 'S7') { big('test record: Mach 1.031', 1370, prog(t, E.m1031, E.m1031 + 0.25), C.amber, { size: 70 }); small('certification testing · NASA F/A-18 chase plane', prog(t, 21.2, 21.5)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
