// Media Diet · 30 s English episode 31 — "Cement in twenty seconds?" UC Berkeley microwave carbon-plasma cement (Nature, online 25 Nov 2026,
// issue 3 Dec 2026; UC Berkeley release 30 Nov 2026): microwaves drive charge to the tips of hair-thin carbon fibres mixed into the raw meal;
// sparks at thousands of tips merge into a plasma that reaches ~2,400 °C, melts the powder and gives clinker within ~20 s (a kiln: ~1 h at
// ~1,450 °C); with recycled cement paste and renewable power, CO2 falls ~90 %. Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core
// as english-29/30 (thumbnail-grade hook). Grains, fibres, oven, kiln and bars are generic illustrations (lab scale: a few grams per batch).
// Frame-zero candidates: ?hook=A (fibre-tip plasma macro) / ?hook=B (lab microwave). Deterministic: window.render(f).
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'A';   // frame-zero candidates: A (fibre-tip plasma macro) / B (lab microwave)
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const KEY0 = key.intensity, RIM0 = rim.intensity, FILL0 = fill.intensity;
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
const G = DESK + 0.03;
const smooth = (u) => u * u * (3 - 2 * u);
const UPY = V3(0, 1, 0);
let rs = 31; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const PLASMA = '#d9b8ff', HOT = '#ffb347';

// ------------------------------------------------------------------ macro powder bed (raw meal grains + carbon fibres) — illustrative scale
const MAC = new THREE.Group(); scene.add(MAC); MAC.position.set(0, G, 2.6); MAC.updateMatrixWorld(true);
{ const dish = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.4, 0.12, 64), paper('#3a3d52')); dish.position.y = 0.06; dish.receiveShadow = true; dish.castShadow = true; MAC.add(dish); }
const NG = 900, grainGeo = new THREE.IcosahedronGeometry(1, 1), grainMat = new THREE.MeshStandardMaterial({ roughness: 0.9, emissive: '#ff7a1a', emissiveIntensity: 0 });
const grains = new THREE.InstancedMesh(grainGeo, grainMat, NG); grains.castShadow = true; grains.receiveShadow = true; MAC.add(grains);
const GR = [];   // grain records: position, radius, base colour
{ const m4 = new THREE.Matrix4(), c = new THREE.Color(); const pal = ['#a49c88', '#958d79', '#8a8270', '#7d7564', '#b0a892'];
  for (let i = 0; i < NG; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 1.25, s = 0.035 + rnd() * 0.04; const p = V3(Math.cos(a) * r, 0.12 + s + rnd() * 0.06, Math.sin(a) * r);
    GR.push({ p, s, col: new THREE.Color(pal[i % pal.length]) }); m4.compose(p, new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, 0)), V3(s, s, s)); grains.setMatrixAt(i, m4); grains.setColorAt(i, c.set(pal[i % pal.length])); } }
const FIB = [];   // carbon fibres: thin black rods lying in the bed with one tip raised
{ const fm = new THREE.MeshStandardMaterial({ color: '#15161c', roughness: 0.35, metalness: 0.4 });
  for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI * 2, r = 0.2 + Math.sqrt(rnd()) * 1.0, len = 0.5 + rnd() * 0.35; const base = V3(Math.cos(a) * r, 0.17, Math.sin(a) * r);
    const dir = V3(Math.cos(a + 1.2 + rnd()), 0.35 + rnd() * 0.25, Math.sin(a + 1.2 + rnd())).normalize(); const tip = base.clone().addScaledVector(dir, len);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, len, 8), fm); m.position.copy(base).addScaledVector(dir, len / 2); m.quaternion.setFromUnitVectors(UPY, dir); m.castShadow = true; MAC.add(m);
    FIB.push({ m, base, tip, dir, len, k: rnd() }); } }
// the hero fibre (frame zero / single-fibre shots): placed near the centre, tip raised toward the camera
const HERO = { base: V3(-0.25, 0.16, 0.25), dir: V3(0.55, 0.55, 0.35).normalize(), len: 0.75 }; HERO.tip = HERO.base.clone().addScaledVector(HERO.dir, HERO.len);
{ const m = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, HERO.len, 10), new THREE.MeshStandardMaterial({ color: '#15161c', roughness: 0.3, metalness: 0.5 })); m.position.copy(HERO.base).addScaledVector(HERO.dir, HERO.len / 2); m.quaternion.setFromUnitVectors(UPY, HERO.dir); m.castShadow = true; MAC.add(m); HERO.m = m; }
// plasma + sparks + charges + melt droplets
const plasmaCore = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), glowMat('#ffffff', 0)); MAC.add(plasmaCore);
const glowTex = canvasTex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(236,214,255,0.95)'); gr.addColorStop(0.45, 'rgba(170,110,255,0.45)'); gr.addColorStop(1, 'rgba(120,60,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const plasmaHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); MAC.add(plasmaHalo);
const plasmaLight = new THREE.PointLight('#ffb98a', 0, 2.5, 2); MAC.add(plasmaLight);
const tipGlow = FIB.map(() => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); MAC.add(m); return m; });
const SPK = Array.from({ length: 70 }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 1, 5, 1, true), glowMat('#efe2ff', 0.9)); m.visible = false; MAC.add(m); return m; });
let spkN = 0; const resetSparks = () => { SPK.forEach((m) => (m.visible = false)); spkN = 0; };
function spark(a, b, op = 0.9) { if (spkN >= SPK.length) return; const m = SPK[spkN++]; const d = b.clone().sub(a); const L = d.length(); m.visible = true; m.material.opacity = op; m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UPY, d.normalize()); m.scale.set(1, L, 1); }
function zigzag(tip, t, seed, len = 0.25, n = 4, op = 0.9) { let p = tip.clone(); const ax = Math.sin(seed * 2.3) * 0.8, az = Math.cos(seed * 1.7) * 0.8; for (let k = 0; k < n; k++) { const j = len / n; const q = p.clone().add(V3((ax + Math.sin(t * 37 + seed * 3 + k * 5) * 0.9) * j, (0.5 + 0.5 * Math.abs(Math.sin(t * 23 + seed + k * 2))) * j, (az + Math.cos(t * 29 + seed * 5 + k * 3) * 0.9) * j)); spark(p, q, op); p = q; } }
const CHG = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), glowMat(i % 2 ? '#7fe0ff' : '#ffffff', 0)); MAC.add(m); return m; });
const WAVES = Array.from({ length: 44 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), glowMat('#7fe0ff', 0)); MAC.add(m); return m; });   // a travelling microwave drawn as a bead sine
const DROPS = Array.from({ length: 34 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: '#ffb347', emissive: '#ff7a1a', emissiveIntensity: 1.2, roughness: 0.25 })); m.castShadow = true; MAC.add(m); const a = i / 34 * Math.PI * 2 + rnd(), r = 0.15 + Math.sqrt(rnd()) * 0.9; m.userData.p = V3(Math.cos(a) * r, 0.2 + rnd() * 0.05, Math.sin(a) * r); m.userData.s = 0.06 + rnd() * 0.06; return m; });

// ------------------------------------------------------------------ lab microwave (generic, no branding) with a glowing crucible
const OVEN = new THREE.Group(); scene.add(OVEN); OVEN.position.set(-4.4, G, 0);
const ovenGlow = new THREE.PointLight('#ff9a4a', 0, 3, 2);
{ const body = new THREE.Mesh(new RoundedBoxGeometry(2.2, 1.25, 1.4, 3, 0.06), paper('#d9dce6')); body.position.y = 0.66; body.castShadow = true; OVEN.add(body);
  const cavTex = canvasTex(512, 340, (g, w, h) => { g.fillStyle = '#14101e'; g.fillRect(0, 0, w, h); const gr = g.createRadialGradient(w * 0.5, h * 0.62, 10, w * 0.5, h * 0.62, 240); gr.addColorStop(0, '#fff1c9'); gr.addColorStop(0.12, '#ffb347'); gr.addColorStop(0.35, 'rgba(190,120,255,0.55)'); gr.addColorStop(1, 'rgba(20,16,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e9d9c4'; g.beginPath(); g.moveTo(w * 0.4, h * 0.62); g.lineTo(w * 0.6, h * 0.62); g.lineTo(w * 0.57, h * 0.86); g.lineTo(w * 0.43, h * 0.86); g.closePath(); g.fill(); g.fillStyle = '#ffd18a'; g.fillRect(w * 0.41, h * 0.6, w * 0.18, h * 0.04); });
  const cav = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.95), new THREE.MeshBasicMaterial({ map: cavTex, color: '#333333' })); cav.position.set(-0.28, 0.66, 0.706); OVEN.add(cav); OVEN.userData.cav = cav;
  const grid = canvasTex(512, 340, (g, w, h) => { g.fillStyle = 'rgba(20,22,40,0.55)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(10,10,20,0.6)'; for (let y = 6; y < h; y += 14) for (let x = 6; x < w; x += 14) { g.beginPath(); g.arc(x, y, 3.5, 0, Math.PI * 2); g.fill(); } });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.85), new THREE.MeshBasicMaterial({ map: grid, transparent: true })); win.position.set(-0.28, 0.66, 0.72); OVEN.add(win);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.05, 0.02), paper('#2a2d3a')); panel.position.set(0.78, 0.66, 0.705); OVEN.add(panel);
  [0.95, 0.66, 0.4].forEach((y, k) => { const kn = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 20), paper(k ? '#c9ccd6' : '#3ddc84')); kn.rotation.x = Math.PI / 2; kn.position.set(0.78, y, 0.73); OVEN.add(kn); });
  const handle = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.8, 0.08, 2, 0.02), paper('#9aa0b4')); handle.position.set(0.48, 0.66, 0.76); OVEN.add(handle);
  const cru = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.26, 24), new THREE.MeshStandardMaterial({ color: '#e9e4ff', emissive: '#ff8a2a', emissiveIntensity: 0.0, roughness: 0.6 })); cru.position.set(-0.28, 0.36, 0.2); OVEN.add(cru); OVEN.userData.cru = cru;
  const melt = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), glowMat('#ffd18a', 0)); melt.rotation.x = -Math.PI / 2; melt.position.set(-0.28, 0.495, 0.2); OVEN.add(melt); OVEN.userData.melt = melt;
  const inner = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), glowMat(PLASMA, 0)); inner.position.set(-0.28, 0.6, 0.2); OVEN.add(inner); OVEN.userData.inner = inner;
  ovenGlow.position.set(-0.28, 0.66, 0.5); OVEN.add(ovenGlow); }

// ------------------------------------------------------------------ rotary kiln (generic): long tilted tube, slow rotation, flame at the low end
const KILN = new THREE.Group(); scene.add(KILN); KILN.position.set(4.6, G, -1.2);
const tube = new THREE.Group(); KILN.add(tube); tube.position.set(0, 0.75, 0); tube.rotation.z = 0.07;
{ const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 4.4, 40, 1, true), new THREE.MeshStandardMaterial({ color: '#b5574a', roughness: 0.8, side: THREE.DoubleSide })); shell.rotation.z = Math.PI / 2; shell.castShadow = true; tube.add(shell); tube.userData.shell = shell;
  [-1.4, 0, 1.4].forEach((x) => { const tire = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 10, 40), paper('#5a5e72')); tire.rotation.y = Math.PI / 2; tire.position.x = x; tube.add(tire); const sup = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.36, 0.7), paper('#3a3d52')); sup.position.set(x, -0.6, 0); tube.add(sup); });
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.03, 0.1), paper('#ffd23f')); stripe.position.set(0, 0.41, 0); tube.userData.stripe = stripe; tube.add(stripe); }
const flame = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.1, 24, 1, true), glowMat('#ff9a3d', 0.85)); flame.rotation.z = -Math.PI / 2; KILN.add(flame); flame.position.set(-2.55, 0.6, 0);
const flameLight = new THREE.PointLight('#ff9a4a', 0, 4, 2); flameLight.position.set(-2.4, 0.9, 0.4); KILN.add(flameLight);

// ------------------------------------------------------------------ proof props: thermometer (1,450 vs 2,400 °C) and a 20-second timer
const THERMO = new THREE.Group(); MAC.add(THERMO); THERMO.position.set(1.5, 0.0, 0.2);
const TH_H = 1.15, thScale = (c) => clamp(c / 2600) * TH_H;
{ const tubeG = new THREE.Mesh(new RoundedBoxGeometry(0.22, TH_H + 0.15, 0.08, 3, 0.06), paper('#efecff')); tubeG.position.y = (TH_H + 0.15) / 2 + 0.12; tubeG.castShadow = true; THERMO.add(tubeG);
  const bulbT = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), new THREE.MeshStandardMaterial({ color: '#ff4d6d', emissive: '#ff4d6d', emissiveIntensity: 0.4 })); bulbT.position.y = 0.12; THERMO.add(bulbT);
  [[1450, '#b5574a'], [2400, '#ffd23f']].forEach(([c, col]) => { const tick = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.025, 0.1), paper(col)); tick.position.set(0, 0.2 + thScale(c), 0.01); THERMO.add(tick); }); }
const merc = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1, 0.09), new THREE.MeshStandardMaterial({ color: '#ff4d6d', emissive: '#ff4d6d', emissiveIntensity: 0.5 })); THERMO.add(merc);
const lab1450 = label(['kiln 1,450 °C'], 'rgba(150,60,50,0.95)', 0.62, '#ffffff', 440), lab2400 = label(['plasma 2,400 °C'], 'rgba(176,112,0,0.95)', 0.7, '#ffffff', 480);
const timerCanvas = document.createElement('canvas'); timerCanvas.width = 360; timerCanvas.height = 150; const timerTex = new THREE.CanvasTexture(timerCanvas); timerTex.colorSpace = THREE.SRGBColorSpace;
const timerSp = new THREE.Sprite(new THREE.SpriteMaterial({ map: timerTex, depthTest: false, transparent: true })); timerSp.scale.set(0.72, 0.3, 1); timerSp.renderOrder = 10; scene.add(timerSp); let timerLast = -1;
function drawTimer(sec) { const v = Math.floor(sec); if (v === timerLast) return; timerLast = v; const g = timerCanvas.getContext('2d'); g.clearRect(0, 0, 360, 150); g.fillStyle = 'rgba(13,18,64,0.92)'; rr(g, 4, 4, 352, 142, 40); g.fill();
  g.fillStyle = v >= 20 ? '#3ddc84' : '#ffffff'; g.font = '700 92px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${v} s`, 180, 80); timerTex.needsUpdate = true; }

// ------------------------------------------------------------------ CO2 comparison (Berkeley: roughly 90% lower with recycled cement paste + renewable power)
const BARS = new THREE.Group(); scene.add(BARS); BARS.position.set(0, G, -4.2);
{ const base = card(2.6, 0.05, 1.0, '#cfc8ff', P.white); base.position.y = 0.025; BARS.add(base); }
const barK = new THREE.Mesh(new RoundedBoxGeometry(0.8, 1, 0.6, 2, 0.04), paper('#7a7e92')); barK.castShadow = true; barK.position.x = -0.6; BARS.add(barK);
const barP = new THREE.Mesh(new RoundedBoxGeometry(0.8, 1, 0.6, 2, 0.04), new THREE.MeshStandardMaterial({ color: '#3ddc84', emissive: '#3ddc84', emissiveIntensity: 0.3 })); barP.castShadow = true; barP.position.x = 0.6; BARS.add(barP);
const capK = label(['kiln cement'], 'rgba(13,18,64,0.88)', 0.7, '#ffffff', 440), capP = label(['plasma route'], 'rgba(13,18,64,0.88)', 0.72, '#ffffff', 460);
const co2K = label(['CO₂ 100'], 'rgba(90,94,114,0.95)', 0.55, '#ffffff', 340), co2P = label(['≈ 10'], 'rgba(26,127,75,0.95)', 0.42, '#ffffff', 260);
const recyc = new THREE.Group(); BARS.add(recyc); recyc.position.set(0.6, 0, 0.75);
{ const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), paper('#a8a8b8')); chunk.position.set(-0.22, 0.13, 0); chunk.castShadow = true; recyc.add(chunk);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.6, 8), paper('#efecff')); pole.position.set(0.22, 0.3, 0); recyc.add(pole);
  const hub = new THREE.Group(); hub.position.set(0.22, 0.6, 0.02); recyc.add(hub); recyc.userData.hub = hub;
  [0, 1, 2].forEach((k) => { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.01), paper('#efecff')); bl.position.y = 0.15; const arm = new THREE.Group(); arm.rotation.z = k * Math.PI * 2 / 3; arm.add(bl); hub.add(arm); }); }

// ------------------------------------------------------------------ CTA sign (Media Diet identity only)
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const face = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  face.position.y = 0.38; face.castShadow = true; const hinge = new THREE.Group(); hinge.add(face); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 5.6);

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const MW = (v) => MAC.localToWorld(v.clone());
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') return SH(L3([-3.5, G + 1.7, 4.9], [-3.55, G + 1.65, 4.7], u), V3(-4.5, G + 0.62, 0), 40);
    const tp = MW(HERO.tip); return SH(L3([tp.x + 0.22, tp.y + 0.36, tp.z + 1.45], [tp.x + 0.2, tp.y + 0.34, tp.z + 1.37], u), tp.clone().add(V3(0, 0.16, 0)), 40); },
  S2: (t) => { const u = smooth(U('S2', t)); return SH(L3([-3.3, G + 1.6, 4.4], [-3.95, G + 0.95, 2.4], u), L3([-4.5, G + 0.6, 0], [-4.65, G + 0.55, 0.2], u), 40); },
  S3: (t) => { const u = U('S3', t); return SH(L3([0.6, G + 2.3, 4.4], [0.75, G + 2.2, 4.1], u), V3(3.2, G + 0.7, -1.2), 40); },
  S4: (t) => { const u = U('S4', t); const c = MW(V3(0, 0.2, 0.1)); return SH(L3([c.x + 0.6, c.y + 2.1, c.z + 2.2], [c.x + 0.5, c.y + 1.7, c.z + 1.8], u), c, 40); },
  S5: (t) => { const u = U('S5', t); const mid = MW(HERO.base.clone().addScaledVector(HERO.dir, HERO.len * 0.55)); return SH(L3([mid.x + 0.2, mid.y + 0.45, mid.z + 1.6], [mid.x + 0.15, mid.y + 0.42, mid.z + 1.45], u), mid, 40); },
  S6: (t) => { const u = U('S6', t); const c = MW(V3(0.1, 0.35, 0.1)); return SH(L3([c.x + 0.4, c.y + 1.2, c.z + 2.3], [c.x + 0.35, c.y + 1.05, c.z + 2.05], u), c, 40); },
  S7: (t) => { const u = U('S7', t); const c = MW(V3(0.78, 0.5, 0.1)); return SH(L3([c.x + 0.1, c.y + 1.35, c.z + 4.7], [c.x + 0.08, c.y + 1.3, c.z + 4.45], u), c, 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.25, G + 1.75, 1.7], [0.22, G + 1.8, 1.4], u), V3(0, G + 0.5, -4.2), 40); },
  S9: (t) => { const u = U('S9', t); return SH(L3([0.3, 1.75, 11.2], [0.25, 1.95, 11.6], u), L3([0, 0.85, 4.9], [0, 0.9, 4.85], u), 42); },
};

// ------------------------------------------------------------------ per-frame state helpers
const m4 = new THREE.Matrix4(), qI = new THREE.Quaternion(), cTmp = new THREE.Color(), HOTC = new THREE.Color('#ff9a3d'), WHITEC = new THREE.Color('#fff1c9');
function grainHeat(center, radius, heat, melt) {   // heat colours grains near `center`; melt shrinks them (they become droplets)
  for (let i = 0; i < NG; i++) { const g = GR[i]; const d = g.p.distanceTo(center); const k = clamp(1 - d / radius) * heat; cTmp.copy(g.col).lerp(HOTC, clamp(k * 1.4)).lerp(WHITEC, clamp(k * 1.4 - 0.7));
    const s = g.s * (1 - 0.85 * clamp(k * 1.2) * melt); m4.compose(g.p, qI, V3(s, s, s)); grains.setMatrixAt(i, m4); grains.setColorAt(i, cTmp); }
  grains.instanceMatrix.needsUpdate = true; grains.instanceColor.needsUpdate = true; }
let grainsDirty = true;
function grainReset() { if (!grainsDirty) return; grainHeat(V3(99, 0, 0), 0.1, 0, 0); grainsDirty = false; }
function plasmaAt(p, size, op) { plasmaCore.position.copy(p); plasmaHalo.position.copy(p); plasmaCore.scale.setScalar(size * 0.28); plasmaHalo.scale.setScalar(size * 3.2); plasmaCore.material.opacity = op; plasmaHalo.material.opacity = op * 0.95; plasmaLight.position.copy(p); plasmaLight.intensity = 1.6 * op; }

// ------------------------------------------------------------------ per-frame update
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const isB = id === 'S1' && HOOKV === 'B';
  VIS([MAC], ['S1', 'S4', 'S5', 'S6', 'S7'].includes(id) && !isB); VIS([OVEN], id === 'S2' || isB); VIS([KILN], id === 'S3'); VIS([BARS, capK, capP, co2K, co2P], id === 'S8'); VIS([sign], id === 'S9');
  VIS([THERMO, timerSp, lab1450, lab2400], id === 'S7'); VIS(DROPS, false); CHG.forEach((m) => (m.material.opacity = 0)); WAVES.forEach((m) => (m.material.opacity = 0));
  resetSparks(); plasmaAt(V3(0, -5, 0), 0.01, 0); tipGlow.forEach((m) => (m.material.opacity = 0)); key.intensity = KEY0; rim.intensity = RIM0; fill.intensity = FILL0;
  ovenGlow.intensity = 0; OVEN.userData.cru.material.emissiveIntensity = 0; OVEN.userData.melt.material.opacity = 0; OVEN.userData.inner.material.opacity = 0; flameLight.intensity = 0;
  if (!['S7'].includes(id)) grainReset();
  if (id === 'S1' && !isB) {   // hook: the hero fibre tip erupts into plasma
    key.intensity = KEY0 * 0.4; fill.intensity = FILL0 * 0.35; rim.intensity = RIM0 * 0.6; const tp = HERO.tip; const fl = 1 + 0.12 * Math.sin(t * 13) + 0.08 * Math.sin(t * 31);
    plasmaAt(tp, 0.16 * fl, 1); for (let k = 0; k < 16; k++) zigzag(tp, t + k * 0.37, k, 0.2, 5, 0.9); grainHeat(tp, 0.38, 0.55, 0); grainsDirty = true;
    FIB.slice(0, 6).forEach((f, i) => { tipGlow[i].position.copy(f.tip); tipGlow[i].scale.setScalar(0.16 + 0.05 * Math.sin(t * 17 + i)); tipGlow[i].material.opacity = 0.8; zigzag(f.tip, t + i, i + 20, 0.12, 3, 0.7); }); }
  if (isB) { const k = 0.85 + 0.15 * Math.sin(t * 11); OVEN.userData.cav.material.color.setScalar(k); ovenGlow.intensity = 2.6 * k; OVEN.userData.cru.material.emissiveIntensity = 0.9 * k; OVEN.userData.melt.material.opacity = 0.9; OVEN.userData.inner.material.opacity = 0.45 * k; key.intensity = KEY0 * 0.6; }
  if (id === 'S2') { const k = prog(t, E.microwave - 0.3, E.microwave + 0.3) * (0.85 + 0.15 * Math.sin(t * 11)); OVEN.userData.cav.material.color.setScalar(0.2 + 0.8 * k); ovenGlow.intensity = 2.6 * k; OVEN.userData.cru.material.emissiveIntensity = 0.9 * k; OVEN.userData.melt.material.opacity = 0.9 * k; OVEN.userData.inner.material.opacity = 0.45 * k; }
  if (id === 'S3') { tube.rotation.x = t * 0.9; flame.scale.set(1, 1 + 0.08 * Math.sin(t * 9), 1); flame.material.opacity = 0.75 + 0.1 * Math.sin(t * 13); flameLight.intensity = 2.5; }
  if (id === 'S4') { FIB.forEach((f, i) => { const k = prog(t, E.fibers - 0.4 + (i % 6) * 0.05, E.fibers + 0.1); tipGlow[i].position.copy(f.tip); tipGlow[i].scale.setScalar(0.11); tipGlow[i].material.opacity = 0.55 * k * (0.6 + 0.4 * Math.sin(t * 6 + i)); }); }
  if (id === 'S5') {   // microwave wavefronts sweep past; charges slide along the hero fibre and pile up at its tip, which starts to glow
    const midW = HERO.base.clone().addScaledVector(HERO.dir, HERO.len * 0.5); WAVES.forEach((w, i) => { const x = -0.95 + 1.9 * i / (WAVES.length - 1); w.position.set(midW.x + x, midW.y + 0.32 + 0.07 * Math.sin(x * 11 - t * 9), midW.z + 0.12); w.material.opacity = 0.85 * prog(t, sh('S5').in, sh('S5').in + 0.3) * clamp(1 - Math.abs(x) / 0.95); });
    const pile = prog(t, E.charge - 0.3, E.tips + 0.2);
    CHG.forEach((m, i) => { const u = ((t * 0.9 + i / CHG.length) % 1); const s = lerp(0.05, 0.97, Math.pow(u, 0.6 - 0.35 * pile)); m.position.copy(HERO.base).addScaledVector(HERO.dir, HERO.len * s).add(V3(0, 0.03, 0)); m.material.opacity = 0.9 * clamp(u * 5); });
    const tg = prog(t, E.tips - 0.2, E.tips + 0.4); plasmaAt(HERO.tip, 0.08 + 0.06 * tg, 0.85 * tg); if (tg > 0.6) zigzag(HERO.tip, t, 3, 0.15, 3, 0.8); }
  if (id === 'S6') {   // thousands of tips spark; the sparks merge into one plasma
    const m = prog(t, E.plasma - 0.6, E.plasma + 0.3); const c = V3(0.1, 0.42, 0.1);
    FIB.forEach((f, i) => { const on = prog(t, sh('S6').in + (i % 8) * 0.08, sh('S6').in + 0.3 + (i % 8) * 0.08); tipGlow[i].position.copy(f.tip).lerp(c, 0.6 * m); tipGlow[i].scale.setScalar(0.16 + 0.08 * Math.sin(t * 19 + i)); tipGlow[i].material.opacity = 0.8 * on; if (on > 0.5 && i < 14) zigzag(f.tip, t + i * 0.3, i, 0.14, 3, 0.75 * (1 - m)); });
    plasmaAt(c, 0.25 + 0.55 * m, m); key.intensity = KEY0 * (1 - 0.4 * m); grainHeat(c, 1.1, 0.5 * m, 0); grainsDirty = true; }
  if (id === 'S7') {   // proof: 2,400 °C, melt, then clinker within ~20 s (timer illustrates the reported duration)
    const c = V3(0.1, 0.42, 0.1); const t0 = sh('S7').in; const heat = 1 - 0.85 * prog(t, E.clinker - 0.2, E.s20 + 0.4); const meltK = prog(t, E.melts - 0.5, E.melts + 0.4);
    plasmaAt(c, 0.8 * (1 - 0.7 * prog(t, E.clinker - 0.3, E.s20)), 0.9 * heat); key.intensity = KEY0 * 0.7; grainHeat(c, 1.25, heat, meltK); grainsDirty = true;
    DROPS.forEach((d, i) => { d.visible = meltK > 0.02; const s = d.userData.s * clamp(meltK * 1.3 - i / DROPS.length * 0.3); d.position.copy(d.userData.p); d.scale.setScalar(Math.max(0.001, s));
      const cool = prog(t, E.clinker - 0.2, E.s20 + 0.5); d.material.emissiveIntensity = 1.3 * (1 - cool); d.material.color.set(cool > 0.5 ? '#8a8578' : '#ffb347').lerp(new THREE.Color('#8a8578'), cool); d.material.roughness = 0.25 + 0.6 * cool; });
    const temp = lerp(300, 2400, prog(t, t0, E.t2400 + 0.3)); merc.scale.y = thScale(temp); merc.position.set(0, 0.2 + thScale(temp) / 2, 0.012);
    MAC.updateMatrixWorld(true); showLabel(lab1450, MAC.localToWorld(V3(1.5 - 0.6, 0.2 + thScale(1450), 0.4)), prog(t, t0 + 0.2, t0 + 0.5)); showLabel(lab2400, MAC.localToWorld(V3(1.5 - 0.64, 0.2 + thScale(2400), 0.4)), prog(t, E.t2400, E.t2400 + 0.3));
    const sec = 20 * prog(t, E.melts - 0.3, E.s20, (x) => x); drawTimer(sec); timerSp.position.copy(MAC.localToWorld(V3(0.42, 0.62, 1.15))); timerSp.material.opacity = prog(t, E.melts - 0.5, E.melts - 0.2); }
  if (id === 'S8') { const k = prog(t, E.recycled - 0.2, E.recycled + 0.5), p = prog(t, E.ninety - 0.6, E.ninety + 0.3, outC);
    const hK = 0.02 + 1.0 * k, hP = 0.02 + lerp(1.0, 0.1, p) * k; barK.scale.y = hK; barK.position.y = 0.05 + hK / 2; barP.scale.y = hP; barP.position.y = 0.05 + hP / 2;
    BARS.updateMatrixWorld(true); showLabel(capK, BARS.localToWorld(V3(-0.6, 0.15, 0.62)), 1); showLabel(capP, BARS.localToWorld(V3(0.6, 0.15, 0.62)), 1);
    showLabel(co2K, BARS.localToWorld(V3(-0.6, 0.05 + hK + 0.2, 0.32)), k); showLabel(co2P, BARS.localToWorld(V3(0.6, 0.05 + hP + 0.2, 0.32)), p);
    recyc.visible = true; recyc.scale.setScalar(Math.max(0.001, prog(t, E.clean - 0.2, E.clean + 0.3, outBack))); recyc.userData.hub.rotation.z = -t * 3; }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' ? 0.0018 : 0.0009; bokeh.uniforms.maxblur.value = 0.008;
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
const C = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', red: 'rgba(196,40,74,0.94)', amber: 'rgba(176,112,0,0.95)', brick: 'rgba(150,60,50,0.95)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.55)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · UC Berkeley plasma cement, Nature', 1);
  if (id === 'S2') { big('clinker in a lab microwave', 1370, prog(t, E.lab, E.lab + 0.25), C.violet, { size: 64 }); small('UC Berkeley · Nature issue of 3 Dec 2026', prog(t, 1.95, 2.25)); }
  if (id === 'S3') { big('kiln: ~1 hour at 1,450 °C', 1370, prog(t, E.hour, E.hour + 0.25), C.brick, { size: 64 }); small('in a kiln, under 30% of the mix melts', prog(t, 6.9, 7.2)); }
  if (id === 'S4') { big('carbon fibers ≈ 1/10 of a hair', 1370, prog(t, E.fibers, E.fibers + 0.25), C.violet, { size: 62 }); small('fibre diameter ≈ 7.5 µm (Nature)', prog(t, 9.0, 9.3)); }
  if (id === 'S5') big('charge piles up at the tips', 1370, prog(t, E.tips - 0.2, E.tips + 0.05), C.teal, { size: 64 });
  if (id === 'S6') big('sparks → plasma', 1370, prog(t, E.sparks, E.sparks + 0.25), C.violet, { size: 76 });
  if (id === 'S7') { big('≈ 2,400 °C · clinker within 20 s', 1370, prog(t, E.t2400, E.t2400 + 0.25), C.amber, { size: 60 }); small('lab batches of a few grams (UC Berkeley)', prog(t, 16.6, 16.9)); }
  if (id === 'S8') { big('≈ 90% less CO₂', 1370, prog(t, E.ninety - 0.1, E.ninety + 0.15), C.green, { size: 76 }); small('with recycled cement + clean power (UC Berkeley)', prog(t, 21.5, 21.8)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
