// Media Diet · 30 s English episode 40 — "A fourth color." LG Electronics (Seoul) announced on 16 December 2026 its Quad Color Micro RGB AI
// TV (MRGB99, 116-inch, shown ahead of CES 2027): red, green, blue and cyan (RGBC) light sources paired with a matching four-color filter
// structure; LG claims up to 130 % BT.2020 color gamut coverage "based on color gamut area ratio" and RGB LED chips 33 % smaller than its
// 2026 models (internal measurement). Physics: additive mixing of three primaries reaches only chromaticities inside their triangle on the
// CIE 1931 xy chart; saturated blue-greens lie on the curved spectral locus outside the green-blue edge; a fourth (cyan) primary adds a corner
// and stretches the reachable area toward them. Chart: CIE 1931 2-degree spectral locus (tabulated colour-matching data), fill colours are an
// sRGB approximation. The three-light triangle uses the BT.2020 primaries (R .708/.292, G .170/.797, B .131/.046) as a generic example; the
// cyan corner sits on the locus near 502 nm (illustrative: that quad has about 127 % of the triangle's xy area). Not LG's measured primaries;
// TV, backlight, chart and cards are generic illustrations (no LG artwork or logo). Style recipe: LAYERED TECH CUTAWAY (context/11), renderer
// core as english-29…39. Frame-zero candidates: ?hook=A = macro on the backlight, a cyan chip glowing beside red, green and blue /
// ?hook=B = the color chart with the triangle stretched to a cyan fourth corner. Deterministic.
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'B';   // frame-zero candidates: A (macro on the backlight, cyan chip glowing beside red, green, blue) / B (color chart, triangle stretched to a cyan fourth corner) — B won at 160 px (focal contrast 12.4 vs 6.4)
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const front = new THREE.DirectionalLight('#fff1e0', 0.55); front.position.set(-3, 4, 10); scene.add(front);
const G = DESK + 0.03;
const CY = '#2addfa', GOLD = '#ffd23f', MINT = '#7dffb2';
const LEDC = { r: '#ff2a3c', g: '#25ff5a', b: '#3157ff', c: '#16f2ff' };
const win = (t, a, b) => prog(t, a, a + 0.25) * (1 - prog(t, b - 0.2, b));
const dotTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.62, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
const haloTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function halo(w, col, parent, op = 0.3) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op })); s.scale.set(w, w, 1); s.userData.w = w; s.userData.op = op; s.renderOrder = 4; s.visible = false; parent.add(s); return s; }
function putS(s, x, y, z, a = 1, k = 1) { s.visible = a > 0.01 && k > 0.01; if (!s.visible) return; s.position.set(x, y, z); s.material.opacity = clamp(a); s.scale.set(s.userData.w * k, s.userData.w * k, 1); }
const V2 = (x, y) => new THREE.Vector2(x, y);

// ------------------------------------------------------------------ CIE 1931 xy chart on an easel (illustration). Spectral locus 420–700 nm (2° observer, tabulated values).
const LOCUS = [[420, 0.1714, 0.0051], [430, 0.1689, 0.0069], [440, 0.1644, 0.0109], [450, 0.1566, 0.0177], [455, 0.1510, 0.0227], [460, 0.1440, 0.0297], [465, 0.1355, 0.0399], [470, 0.1241, 0.0578],
  [475, 0.1096, 0.0868], [480, 0.0913, 0.1327], [485, 0.0687, 0.2007], [490, 0.0454, 0.2950], [495, 0.0235, 0.4127], [500, 0.0082, 0.5384], [505, 0.0039, 0.6548], [510, 0.0139, 0.7502], [515, 0.0389, 0.8120],
  [520, 0.0743, 0.8338], [525, 0.1142, 0.8262], [530, 0.1547, 0.8059], [535, 0.1929, 0.7816], [540, 0.2296, 0.7543], [545, 0.2658, 0.7243], [550, 0.3016, 0.6923], [555, 0.3373, 0.6589], [560, 0.3731, 0.6245],
  [565, 0.4087, 0.5896], [570, 0.4441, 0.5547], [575, 0.4788, 0.5202], [580, 0.5125, 0.4866], [585, 0.5448, 0.4544], [590, 0.5752, 0.4242], [595, 0.6029, 0.3965], [600, 0.6270, 0.3725], [605, 0.6482, 0.3514],
  [610, 0.6658, 0.3340], [620, 0.6915, 0.3083], [630, 0.7079, 0.2920], [640, 0.7190, 0.2809], [650, 0.7260, 0.2740], [660, 0.7300, 0.2700], [680, 0.7334, 0.2666], [700, 0.7347, 0.2653]];
const LOC2 = new THREE.SplineCurve(LOCUS.map(([, x, y]) => V2(x, y))).getPoints(560);
const CHA = -0.18, CCY = 1.85, CS = 2.4, CHW = 2.1, CHH = 2.45, PXU = 500;
const cx = (x) => (x - 0.37) * CS, cy = (y) => CCY + (y - 0.42) * CS;
const tpx = (X) => (X + CHW / 2) * PXU, tpy = (Y) => (CCY + CHH / 2 - Y) * PXU;
const CH = new THREE.Group(); CH.position.set(0, G, 0); CH.rotation.x = CHA; scene.add(CH);
const chartTex = canvasTex(CHW * PXU, CHH * PXU, (g, w, h) => {
  g.fillStyle = '#141850'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(200,196,255,0.10)'; g.lineWidth = 2;
  for (let v = 0; v <= 0.8001; v += 0.1) { g.beginPath(); g.moveTo(tpx(cx(v)), tpy(cy(0))); g.lineTo(tpx(cx(v)), tpy(cy(0.88))); g.stroke(); if (v <= 0.88) { g.beginPath(); g.moveTo(tpx(cx(0)), tpy(cy(v))); g.lineTo(tpx(cx(0.8)), tpy(cy(v))); g.stroke(); } }
  const path = new Path2D(); LOC2.forEach((p, i) => { const X = tpx(cx(p.x)), Y = tpy(cy(p.y)); if (i) path.lineTo(X, Y); else path.moveTo(X, Y); }); path.closePath();
  const mc = document.createElement('canvas'); mc.width = w; mc.height = h; const mg = mc.getContext('2d'); mg.fillStyle = '#fff'; mg.fill(path); const mask = mg.getImageData(0, 0, w, h).data;
  const img = g.getImageData(0, 0, w, h); const d = img.data; const gam = (v) => 255 * Math.pow(clamp(v), 1 / 2.2);
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { const i = (py * w + px) * 4; const al = mask[i + 3] / 255; if (al <= 0) continue;
    const X = px / PXU - CHW / 2, Y = CCY + CHH / 2 - py / PXU; const x = X / CS + 0.37, y = Math.max(0.004, (Y - CCY) / CS + 0.42);
    const Xc = x / y, Zc = (1 - x - y) / y; const r = Math.max(0, 3.2406 * Xc - 1.5372 - 0.4986 * Zc), gg = Math.max(0, -0.9689 * Xc + 1.8758 + 0.0415 * Zc), b = Math.max(0, 0.0557 * Xc - 0.2040 + 1.0570 * Zc);
    const mx = Math.max(r, gg, b) || 1; d[i] = lerp(d[i], gam(r / mx) * 0.97, al); d[i + 1] = lerp(d[i + 1], gam(gg / mx) * 0.97, al); d[i + 2] = lerp(d[i + 2], gam(b / mx) * 0.97, al); }
  g.putImageData(img, 0, 0);
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; g.stroke(path);
  g.font = '700 30px "Space Grotesk"'; g.fillStyle = '#c9c4f2'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const nm of [470, 490, 500, 520, 560, 600]) { const k = LOCUS.findIndex((q) => q[0] === nm); const [, x, y] = LOCUS[k]; const dx = x - 0.3127, dy = y - 0.329, L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L; g.strokeStyle = '#c9c4f2'; g.lineWidth = 4; g.beginPath(); g.moveTo(tpx(cx(x)), tpy(cy(y))); g.lineTo(tpx(cx(x + ux * 0.018)), tpy(cy(y + uy * 0.018))); g.stroke();
    g.fillText(`${nm}`, tpx(cx(x + ux * 0.05)), tpy(cy(y + uy * 0.05))); }
  g.textAlign = 'left'; g.fillStyle = '#e9e6ff'; g.font = '700 40px "Space Grotesk"'; g.fillText('color chart', tpx(cx(0.46)), tpy(cy(0.71)));
  g.fillStyle = '#a9a4dc'; g.font = '600 28px Inter'; g.fillText('CIE 1931 · wavelengths in nm', tpx(cx(0.46)), tpy(cy(0.67)));
});
const chartMat = new THREE.MeshStandardMaterial({ map: chartTex, roughness: 0.9, emissive: '#ffffff', emissiveMap: chartTex, emissiveIntensity: 0.5 });
{ const board = new THREE.Mesh(new THREE.BoxGeometry(CHW, CHH, 0.05), [paper('#8d92c6'), paper('#8d92c6'), paper('#8d92c6'), paper('#8d92c6'), chartMat, paper('#2b2f7a')]);
  board.position.set(0, CCY, 0); board.castShadow = true; board.receiveShadow = true; CH.add(board);
  const ledge = card(2.3, 0.05, 0.2, '#2b2f7a', P.lav); ledge.position.set(0, CCY - CHH / 2 - 0.025, 0.06); CH.add(ledge);
  for (const sx of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, CCY - CHH / 2 + 0.05, 0.07), paper('#3b4170')); leg.position.set(sx * 0.95, (CCY - CHH / 2) / 2 - 0.03, 0.02); leg.castShadow = true; CH.add(leg); }
  const strut = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.36, 0.05), paper('#3b4170')); strut.position.set(0, 1.1, -0.5); strut.rotation.x = 0.369; strut.castShadow = true; CH.add(strut); }

// primaries (BT.2020 corners as a generic three-light example) and the illustrative cyan corner on the locus near 502 nm
const PR = { r: [0.708, 0.292], g: [0.170, 0.797], b: [0.131, 0.046], c: [0.0065, 0.585] }, MID = [0.159, 0.585];
const PV = (p, z = 0.05) => V3(cx(p[0]), cy(p[1]), z);
const pinMetal = new THREE.MeshStandardMaterial({ color: '#c8cce0', metalness: 0.6, roughness: 0.3 });
function makePin(col, r = 0.07) { const p = new THREE.Group(); const nd = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.17, 8), pinMetal); nd.rotation.x = Math.PI / 2; nd.position.z = 0.085; p.add(nd);
  const head = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, emissive: col, emissiveIntensity: 0.55 })); head.position.z = 0.17; head.castShadow = true; p.add(head);
  p.userData.head = head; p.visible = false; CH.add(p); return p; }
const PIN = { r: makePin(LEDC.r), g: makePin(LEDC.g), b: makePin(LEDC.b), c: makePin(LEDC.c, 0.085) };
const CPH = halo(0.9, LEDC.c, CH, 0);
function setPin(p, pt, u) { p.visible = u > 0.001; if (!p.visible) return; p.position.set(cx(pt[0]), cy(pt[1]), 0.025 + 1.4 * (1 - u)); p.scale.setScalar(lerp(1.6, 1, u)); }
// thread
const thM = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.65, roughness: 0.5 });
const _up = V3(0, 1, 0);
function segMesh(mat = thM, r = 0.012) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 10), mat); m.visible = false; m.castShadow = true; CH.add(m); return m; }
function setSeg(m, a, b, u = 1) { if (u <= 0.002) { m.visible = false; return; } const e = a.clone().lerp(b, u); const d = e.clone().sub(a); const L = d.length(); m.visible = true; m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(_up, d.normalize()); }
const TH = { rg: segMesh(), gb: segMesh(), br: segMesh(), gc: segMesh(), cb: segMesh() };
// veil: dims the chart outside the reachable shape (a hole cut in a dark sheet)
const veilMat = new THREE.MeshBasicMaterial({ color: '#04051a', transparent: true, opacity: 0, depthWrite: false });
const VEIL = new THREE.Mesh(new THREE.BufferGeometry(), veilMat); VEIL.position.z = 0.03; VEIL.renderOrder = 3; CH.add(VEIL);
let veilKey = '';
function shapeOf(pts) { return pts.map(([x, y]) => V2(cx(x), cy(y))); }
function setVeil(pts, op) { VEIL.visible = op > 0.005; if (!VEIL.visible) return; veilMat.opacity = op;
  const key = pts.map((p) => p[0].toFixed(4) + ',' + p[1].toFixed(4)).join(';'); if (key === veilKey) return; veilKey = key;
  const w = CHW / 2 - 0.01, h = CHH / 2 - 0.01; const s = new THREE.Shape([V2(-w, CCY - h), V2(w, CCY - h), V2(w, CCY + h), V2(-w, CCY + h)]); s.holes.push(new THREE.Path(shapeOf(pts)));
  VEIL.geometry.dispose(); VEIL.geometry = new THREE.ShapeGeometry(s); }
// the blue-green slice between the green-blue edge and the curved locus
const iG = LOC2.reduce((bi, p, i) => (p.distanceTo(V2(...PR.g)) < LOC2[bi].distanceTo(V2(...PR.g)) ? i : bi), 0), iB = LOC2.reduce((bi, p, i) => (p.distanceTo(V2(...PR.b)) < LOC2[bi].distanceTo(V2(...PR.b)) ? i : bi), 0);
const ARC = LOC2.slice(iB + 1, iG).reverse().map((p) => [p.x, p.y]);   // from G down to B along the locus
const ARCE = ARC.map(([x, y]) => { const s = (PR.g[1] - y) / (PR.g[1] - PR.b[1]); return [lerp(PR.g[0], PR.b[0], s), y]; });   // same heights on the straight edge
const sliceHole = (u) => [PR.r, PR.g, ...ARC.map((p, i) => [lerp(ARCE[i][0], p[0], u), lerp(ARCE[i][1], p[1], u)]), PR.b];
const SLICE = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(shapeOf([PR.g, ...ARC, PR.b]))), new THREE.MeshBasicMaterial({ color: '#bffcff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
SLICE.position.z = 0.035; SLICE.renderOrder = 4; CH.add(SLICE);
// the area a cyan corner adds (G, C, B) and the whole four-corner shape (for the area glow)
const GAIN = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#7ff6ff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); GAIN.position.z = 0.036; GAIN.renderOrder = 4; CH.add(GAIN);
let gainKey = ''; function setGain(c, op) { GAIN.visible = op > 0.005; if (!GAIN.visible) return; GAIN.material.opacity = op; const key = c.map((v) => v.toFixed(4)).join(','); if (key === gainKey) return; gainKey = key; GAIN.geometry.dispose(); GAIN.geometry = new THREE.ShapeGeometry(new THREE.Shape(shapeOf([PR.g, c, PR.b]))); }
// sea / sky tags (LG: the blue-green shades of clear skies and ocean waters)
function tagTex(text) { return canvasTex(240, 96, (g, w, h) => { g.fillStyle = '#f3f1ff'; rr(g, 4, 4, w - 8, h - 8, 26); g.fill(); g.fillStyle = '#14163a'; g.font = '700 60px "Space Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 3); }); }
function makeFlag(text, pt) { const f = makePin('#f3f1ff', 0.045); const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.104), new THREE.MeshBasicMaterial({ map: tagTex(text), transparent: true })); tag.position.set(-0.2, 0.0, 0.17); tag.renderOrder = 6; f.add(tag); f.userData.pt = pt; f.userData.h = halo(0.36, '#bffcff', CH, 0); return f; }
const FLAGS = [makeFlag('sea', [0.075, 0.44]), makeFlag('sky', [0.11, 0.27])];
// BT.2020 triangle as a dashed gold outline (S8)
const dashM = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0, depthWrite: false });
const DASH = [];
[[PR.r, PR.g], [PR.g, PR.b], [PR.b, PR.r]].forEach(([a, b]) => { const A_ = PV(a, 0.075), B_ = PV(b, 0.075); const n = Math.round(A_.distanceTo(B_) / 0.1);
  for (let k = 0; k < n; k++) { const m = segMesh(dashM, 0.016); m.castShadow = false; m.renderOrder = 7; setSeg(m, A_.clone().lerp(B_, k / n), A_.clone().lerp(B_, (k + 0.55) / n)); DASH.push(m); } });
// area ruler below the chart (S8): 0 … 100 % (BT.2020) … 130 % (LG claim)
const RUH = new THREE.Group(); RUH.position.set(0.3, 0.47, 0.15); CH.add(RUH);
const rx = (v) => -0.62 + 1.24 * v / 130;
{ const tex = canvasTex(750, 210, (g, w, h) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, w, h); const X = (v) => (rx(v) + 0.75) * 500;
    g.strokeStyle = '#14163a'; g.lineWidth = 4; g.beginPath(); g.moveTo(X(0), 82); g.lineTo(X(130), 82); g.stroke();
    for (const v of [0, 25, 50, 75, 100, 130]) { g.lineWidth = v === 100 || v === 130 ? 6 : 3; g.beginPath(); g.moveTo(X(v), 82); g.lineTo(X(v), v === 100 || v === 130 ? 118 : 104); g.stroke(); }
    g.fillStyle = '#14163a'; g.font = '700 44px "Space Grotesk"'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText('0', X(0), 160); g.fillText('130', X(130), 160);
    g.fillText('100', X(100), 160); g.fillStyle = '#552dbc'; g.font = '700 30px "Space Grotesk"'; g.fillText('BT.2020', X(100), 198); g.fillStyle = '#4a4f7a'; g.font = '700 30px "Space Grotesk"'; g.textAlign = 'left'; g.fillText('color area, %', X(0) - 12, 30); });
  const rc = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.42, 0.03), [paper('#cfc8ff'), paper('#cfc8ff'), paper('#cfc8ff'), paper('#cfc8ff'), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), paper('#8d92c6')]);
  rc.position.set(0, 0.21, 0); rc.castShadow = true; RUH.add(rc); }
const rbar = (col, emi) => { const geo = new THREE.BoxGeometry(1, 0.075, 0.03); geo.translate(0.5, 0, 0); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: emi, roughness: 0.5 })); m.position.set(0, 0.29, 0.025); m.scale.x = 0.001; RUH.add(m); return m; };
const BAR1 = rbar('#552dbc', 0.25), BAR2 = rbar('#16e8f5', 0.6);
BAR1.position.x = rx(0); BAR2.position.x = rx(100);

// ------------------------------------------------------------------ RGB mixing card (S2): three discs of light, additive
const MIX = new THREE.Group(); MIX.position.set(-6.2, G, 1.2); scene.add(MIX);
{ const c = card(2.7, 0.04, 2.7, '#0a0d2e', P.lav); c.position.y = 0.02; MIX.add(c); }
const discTex = canvasTex(256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 100, 128, 128, 127); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 127, 0, Math.PI * 2); g.fill(); });
function disc(col) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 1.12), new THREE.MeshBasicMaterial({ map: discTex, color: col, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.046; m.renderOrder = 5; MIX.add(m); return m; }
const DISC = { r: disc('#ff0000'), g: disc('#00ff00'), b: disc('#0000ff') };
const DPOS = { r: [-0.29, -0.17], g: [0.29, -0.17], b: [0, 0.33] };

// ------------------------------------------------------------------ the TV (S5) and its LED backlight (S6, frame-zero A): generic illustration, not to scale
const TV = new THREE.Group(); TV.position.set(6.3, G, -0.6); scene.add(TV);
const TVW = 3.4, TVH = 1.95, TVY = 1.38;
{ const base = card(1.1, 0.05, 0.5, '#2b2f7a', P.lav); base.position.set(0, 0.025, 0); TV.add(base);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.16, TVY - TVH / 2, 0.08), paper('#3b4170')); neck.position.set(0, (TVY - TVH / 2) / 2, -0.02); neck.castShadow = true; TV.add(neck); }
const PANEL = new THREE.Group(); TV.add(PANEL);
{ const box = new THREE.Mesh(new RoundedBoxGeometry(TVW, TVH, 0.09, 2, 0.02), new THREE.MeshStandardMaterial({ color: '#0c0e22', roughness: 0.4, metalness: 0.3 })); box.position.set(0, TVY, 0); box.castShadow = true; PANEL.add(box);
  const tex = canvasTex(1320, 740, (g, w, h) => { const sk = g.createLinearGradient(0, 0, 0, h * 0.56); sk.addColorStop(0, '#1d5fb8'); sk.addColorStop(1, '#8fd9f2'); g.fillStyle = sk; g.fillRect(0, 0, w, h * 0.56);
    const se = g.createLinearGradient(0, h * 0.56, 0, h); se.addColorStop(0, '#0fb2bf'); se.addColorStop(0.5, '#0a8fa6'); se.addColorStop(1, '#0b5e86'); g.fillStyle = se; g.fillRect(0, h * 0.56, w, h * 0.44);
    g.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 22; i++) { const y = h * 0.6 + i * 13, x = (i * 397) % w; g.fillRect(x, y, 120 + (i * 53) % 160, 3); }
    g.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y, r] of [[300, 150, 46], [360, 140, 58], [430, 152, 44], [940, 110, 40], [990, 100, 52]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); } });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(TVW - 0.1, TVH - 0.1), new THREE.MeshBasicMaterial({ map: tex })); scr.position.set(0, TVY, 0.047); PANEL.add(scr); }
const COVH = new THREE.Group(); COVH.position.set(0, TVY + TVH / 2 + 0.03, 0.1); TV.add(COVH);
{ const cv = new THREE.Mesh(new THREE.BoxGeometry(TVW + 0.2, TVH + 0.16, 0.02), paper('#e9e4ff')); cv.position.set(0, -(TVH + 0.16) / 2, 0); cv.castShadow = true; COVH.add(cv);
  const fold = new THREE.Mesh(new THREE.BoxGeometry(TVW + 0.2, 0.02, 0.02), paper('#cfc8ff')); fold.position.set(0, -(TVH + 0.16) * 0.48, 0.015); COVH.add(fold); }
// backlight board: 13 × 7 clusters, each red, green, blue + cyan
const BL = new THREE.Group(); BL.position.set(0, TVY, 0); TV.add(BL);
{ const bd = new THREE.Mesh(new THREE.BoxGeometry(TVW - 0.1, TVH - 0.1, 0.02), paper('#262a42')); bd.position.z = -0.01; bd.receiveShadow = true; BL.add(bd); }
const CL = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 13; c++) CL.push({ x: (c - 6) * 0.25, y: (r - 3) * 0.25, d: Math.hypot(c - 6, r - 3) });
const OFF = { r: [-0.042, 0.042], g: [0.042, 0.042], b: [-0.042, -0.042], c: [0.042, -0.042] };
const chipGeo = new RoundedBoxGeometry(0.06, 0.06, 0.024, 2, 0.01);
const CHIP = {}; const _m4 = new THREE.Matrix4(), _c = new THREE.Color();
for (const k of ['r', 'g', 'b', 'c']) { const im = new THREE.InstancedMesh(chipGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), CL.length); CL.forEach((q, i) => { _m4.makeTranslation(q.x + OFF[k][0], q.y + OFF[k][1], 0.012); im.setMatrixAt(i, _m4); im.setColorAt(i, new THREE.Color(LEDC[k])); }); BL.add(im); CHIP[k] = im; }
const DARKC = new THREE.Color('#353b4c'), LITC = new THREE.Color(LEDC.c);
const NEAR = CL.map((q, i) => ({ q, i })).filter(({ q }) => Math.abs(q.x) <= 0.51 && Math.abs(q.y) <= 0.76);
const CHH_ = NEAR.map(({ q, i }) => ({ q, i, h: Object.fromEntries(['r', 'g', 'b', 'c'].map((k) => [k, halo(0.15, LEDC[k], BL, 0)])) }));
const FOC = halo(0.34, LEDC.c, BL, 0);
let cyanKey = '';
function setBacklight(t, mode) {   // mode: 'A' (frame zero), 'S6', 'off'
  const lit = (q) => (mode === 'A' ? 1 : mode === 'S6' ? prog(t, E.cyan - 0.05 + q.d * 0.07, E.cyan + 0.2 + q.d * 0.07) : 0);
  const key = mode === 'S6' ? CL.map((q) => lit(q).toFixed(2)).join('') : mode; if (key !== cyanKey) { cyanKey = key; CL.forEach((q, i) => { _c.copy(DARKC).lerp(LITC, lit(q)); CHIP.c.setColorAt(i, _c); }); CHIP.c.instanceColor.needsUpdate = true; }
  const pul = { r: win(t, E.other - 0.12, E.other + 0.32), g: win(t, E.other + 0.04, E.other + 0.48), b: win(t, E.three2 + 0.04, E.three2 + 0.5) };
  CHH_.forEach(({ q, h }) => { for (const k of ['r', 'g', 'b', 'c']) { const a = mode === 'off' ? 0 : k === 'c' ? 0.6 * lit(q) : 0.22 + (mode === 'S6' ? 0.5 * pul[k] : 0);
    putS(h[k], q.x + OFF[k][0], q.y + OFF[k][1], 0.05, a, k === 'c' ? 1 : 1 + (mode === 'S6' ? 0.5 * pul[k] : 0)); } });
  const f = mode === 'A' ? 0.7 + 0.25 * win(t, E.fourth0 - 0.1, E.light + 0.3) : mode === 'S6' ? 0.6 * win(t, E.cyan - 0.05, sh('S6').out + 1) : 0;
  putS(FOC, OFF.c[0], OFF.c[1], 0.06, f, 1);
}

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
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
CH.updateMatrixWorld(true); TV.updateMatrixWorld(true);
const CN = V3(0, -Math.sin(CHA), Math.cos(CHA));   // chart normal (world)
const chW = (x, y, z = 0.03) => CH.localToWorld(V3(cx(x), cy(y), z));
const chartCam = (x, y, d, dx = 0, dy = 0) => { const tg = chW(x, y); return { pos: tg.clone().addScaledVector(CN, d).add(V3(dx, dy, 0)), tg }; };
const blW = (x, y, z = 0.012) => BL.localToWorld(V3(x, y, z));
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') { const a = chartCam(0.33, 0.47, lerp(6.6, 6.4, u)); return SH(a.pos, a.tg, 40); }
    const tg = blW(0.02, -0.03); const p = tg.clone().add(L3([0.12, 0.2, 1.3], [0.11, 0.19, 1.22], u)); return SH(p, tg, 40, p.distanceTo(blW(OFF.c[0], OFF.c[1]))); },
  S2: (t) => { const u = U('S2', t); const tg = MIX.localToWorld(V3(0, 0, 0.12)); return SH(tg.clone().add(L3([0, 4.5, 1.55], [0, 4.3, 1.48], u)), tg, 40); },
  S3: (t) => { const u = U('S3', t); const a = chartCam(0.37, 0.43, lerp(7.5, 7.2, u)); return SH(a.pos, a.tg, 40); },
  S4: (t) => { const u = U('S4', t); const a = chartCam(0.14, 0.235, lerp(4.45, 4.25, u), 0.1, 0); return SH(a.pos, a.tg, 40); },
  S5: (t) => { const u = U('S5', t); const tg = TV.localToWorld(V3(0, TVY + 0.15, 0)); return SH(tg.clone().add(L3([0, 0.35, 9.3], [0, 0.33, 8.9], u)), tg, 40); },
  S6: (t) => { const u = U('S6', t); const tg = blW(0.0, 0.0); const p = tg.clone().add(L3([0.3, 0.42, 1.7], [0.26, 0.38, 1.55], u)); return SH(p, tg, 40); },
  S7: (t) => { const u = U('S7', t); const a = chartCam(0.27, 0.44, lerp(6.6, 6.3, u)); return SH(a.pos, a.tg, 40); },
  S8: (t) => { const u = U('S8', t); const a = chartCam(0.36, 0.30, lerp(8.0, 7.7, u)); return SH(a.pos, a.tg, 40); },
  S9: (t) => { const u = U('S9', t); return SH(L3([0.08, 1.8, 12.8], [0.05, 2.0, 13.2], u), L3([0, 0.85, 5.5], [0, 0.9, 5.45], u), 42); },
};

// ------------------------------------------------------------------ per-frame state
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const chartB = id === 'S1' && HOOKV === 'B', boardA = id === 'S1' && HOOKV === 'A';
  CH.visible = chartB || ['S3', 'S4', 'S7', 'S8', 'S9'].includes(id); MIX.visible = id === 'S2'; TV.visible = boardA || ['S5', 'S6', 'S9'].includes(id); sign.visible = id === 'S9';
  // --- chart state
  const late = ['S8', 'S9'].includes(id) || chartB;
  const pinU = (k, t0) => (late || ['S4', 'S7'].includes(id) ? 1 : id === 'S3' ? prog(t, t0, t0 + 0.35, outBack) : 0);
  setPin(PIN.r, PR.r, pinU('r', E.three - 0.08)); setPin(PIN.g, PR.g, pinU('g', E.three + 0.1)); setPin(PIN.b, PR.b, pinU('b', E.lights + 0.08));
  const cU = late ? 1 : id === 'S7' ? prog(t, E.fourth - 0.1, E.fourth + 0.3, outBack) : 0; setPin(PIN.c, PR.c, cU);
  const st = late ? 1 : id === 'S7' ? prog(t, E.stretches - 0.1, E.triangle2 + 0.15) : 0;   // stretch of the green-blue thread to the cyan corner
  const C = [lerp(MID[0], PR.c[0], st), lerp(MID[1], PR.c[1], st)];
  const th = (k) => (id === 'S3' ? prog(t, E.reach - 0.1 + 0.32 * k, E.reach + 0.25 + 0.32 * k, (x) => x) : 1);
  setSeg(TH.rg, PV(PR.r), PV(PR.g), th(0)); setSeg(TH.br, PV(PR.b), PV(PR.r), th(2));
  const quadOn = id === 'S7' || late;
  if (quadOn) { TH.gb.visible = false; setSeg(TH.gc, PV(PR.g), PV(C)); setSeg(TH.cb, PV(C), PV(PR.b)); } else { setSeg(TH.gb, PV(PR.g), PV(PR.b), th(1)); TH.gc.visible = TH.cb.visible = false; }
  const sl = id === 'S4' ? prog(t, E.outside - 0.15, E.outside + 0.45) : 0;
  const vop = id === 'S3' ? 0.68 * prog(t, E.inside - 0.1, E.inside + 0.35) : id === 'S9' ? 0.45 : 0.68;
  setVeil(quadOn ? [PR.r, PR.g, C, PR.b] : sl > 0.002 ? sliceHole(sl) : [PR.r, PR.g, PR.b], vop);
  SLICE.material.opacity = id === 'S4' ? 0.22 * sl : 0; SLICE.visible = SLICE.material.opacity > 0.005;
  setGain(C, id === 'S7' ? 0.16 * prog(t, E.toward - 0.1, E.them + 0.3) : id === 'S8' ? 0.16 + 0.12 * win(t, E.area - 0.1, E.up + 0.2) : chartB ? 0.22 : id === 'S9' ? 0.12 : 0);
  putS(CPH, cx(PR.c[0]), cy(PR.c[1]), 0.2, chartB ? 0.55 + 0.25 * win(t, E.fourth0 - 0.1, E.light + 0.3) : id === 'S7' ? 0.45 * prog(t, E.fourth - 0.05, E.fourth + 0.3) : late ? 0.35 : 0, 1);
  FLAGS.forEach((f, i) => { const tf = i === 0 ? E.sea - 0.1 : E.sky - 0.1; const u = chartB ? 0 : ['S7', 'S8', 'S9'].includes(id) ? 1 : id === 'S4' ? prog(t, tf, tf + 0.35, outBack) : 0; setPin(f, f.userData.pt, u);
    putS(f.userData.h, cx(f.userData.pt[0]), cy(f.userData.pt[1]), 0.2, id === 'S7' ? 0.6 * win(t, E.toward - 0.05 + 0.1 * i, E.them + 0.5) : 0, 1); });
  const dsh = id === 'S8' ? 0.35 + 0.65 * win(t, E.bt - 0.1, E.bt + 1.0) : 0; dashM.opacity = dsh; DASH.forEach((m) => (m.visible = dsh > 0.01));
  // ruler: flips up on 'color area'; bar to 100 (BT.2020) then on '130' on to 130
  const ru = id === 'S9' ? 1 : id === 'S8' ? prog(t, E.area - 0.15, E.area + 0.3, outBack) : 0; RUH.visible = ru > 0.001; RUH.rotation.x = -Math.PI / 2 * (1 - clamp(ru, 0, 1.2));
  const b1 = id === 'S9' ? 1 : id === 'S8' ? prog(t, E.area + 0.25, E.up + 0.1) : 0, b2 = id === 'S9' ? 1 : id === 'S8' ? prog(t, E.n130 - 0.05, E.n130 + 0.6) : 0;
  BAR1.scale.x = Math.max(0.001, (rx(100) - rx(0)) * b1); BAR2.scale.x = Math.max(0.001, (rx(130) - rx(100)) * b2); BAR2.visible = b2 > 0.002;
  // --- mixing card: white disc on 'mix', the three lights slide apart on 'red', 'green', 'blue'
  if (id === 'S2') { const a = prog(t, E.mix - 0.1, E.mix + 0.3);
    for (const k of ['r', 'g', 'b']) { const tk = E[{ r: 'red', g: 'green', b: 'blue' }[k]]; const u = prog(t, tk - 0.08, tk + 0.42); DISC[k].material.opacity = a; DISC[k].position.x = DPOS[k][0] * u; DISC[k].position.z = DPOS[k][1] * u; } }
  // --- TV: cover lifts on 'unveiled'; backlight macro in S6 / frame-zero A
  const cvu = id === 'S5' ? prog(t, E.unveiled - 0.12, E.unveiled + 0.75) : 1; COVH.visible = cvu < 0.999; COVH.rotation.x = -1.9 * cvu; COVH.position.y = TVY + TVH / 2 + 0.03 + 2.2 * cvu * cvu; COVH.position.z = 0.1 + 0.6 * cvu;
  PANEL.visible = !(boardA || id === 'S6'); BL.visible = boardA || id === 'S6';
  setBacklight(t, boardA ? 'A' : id === 'S6' ? 'S6' : 'off');
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S6' || boardA ? 0.0004 : 0.0006; bokeh.uniforms.maxblur.value = 0.006;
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
const C_ = { teal: 'rgba(18,122,143,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)', amber: 'rgba(176,112,0,0.95)', rose: 'rgba(176,40,90,0.95)', cyan: 'rgba(8,128,150,0.95)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 480, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,6,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.5)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small(HOOKV === 'B' ? 'illustration · color chart, not LG’s measured data' : 'illustration · LED backlight: red, green, blue + cyan', 1);
  if (id === 'S2') { big('red + green + blue = white', 1370, win(t, E.mix - 0.05, E.red + 0.1), C_.violet, { size: 74 }); small('additive light mixing · illustration', prog(t, 2.4, 2.7)); }
  if (id === 'S3') { big('only inside the triangle', 1370, prog(t, E.inside - 0.1, E.inside + 0.15), C_.violet, { size: 76 }); small('CIE 1931 color chart · illustrative corners', prog(t, 5.95, 6.25)); }
  if (id === 'S4') { big('outside the triangle', 1370, prog(t, E.outside - 0.1, E.outside + 0.15), C_.teal, { size: 78 }); small('LG: blue-greens of clear skies and ocean water', prog(t, 9.05, 9.35)); }
  if (id === 'S5') { big('LG · 16 Dec 2026', 1370, prog(t, E.dec - 0.1, E.dec + 0.15), C_.rose, { size: 80 }); small('LG Quad Color Micro RGB AI TV · release, Seoul', prog(t, 12.0, 12.3)); }
  if (id === 'S6') { big('+ cyan', 1370, prog(t, E.cyan - 0.1, E.cyan + 0.15), C_.cyan, { size: 88 }); small('LG: red, green, blue + cyan light sources (RGBC)', prog(t, 14.95, 15.25)); }
  if (id === 'S7') { big('more colors inside', 1370, prog(t, E.toward - 0.1, E.toward + 0.15), C_.green, { size: 78 }); small('shape illustrative, not LG’s measured primaries', prog(t, 17.4, 17.7)); }
  if (id === 'S8') { big('up to 130%', 1370, prog(t, E.n130 - 0.1, E.n130 + 0.15), C_.cyan, { size: 88 }); small('LG claim · color-gamut area ratio vs BT.2020', prog(t, 20.4, 20.7)); }
  captions(t);
}

// english-40 fix: at some S3 camera positions the software renderer mis-clipped the two desk-mat cards' huge triangles (they pass under
// the camera): frame 256 went half black / drew the desk over the chart, frames 194, 258, 260 smeared. The mats get the same box split
// into 24 × 24 tiles (same size, UVs and paper look) and lose the bump perturbation that turned the bad fragments into NaN.
scene.children.filter((o) => o.isMesh && o.geometry.type === 'BoxGeometry' && [13.2, 12.8].includes(o.geometry.parameters.width)).forEach((m) => { const p = m.geometry.parameters;
  m.geometry.dispose(); m.geometry = new THREE.BoxGeometry(p.width, p.height, p.depth, 24, 1, 24); m.material = m.material.map((x) => { const c = x.clone(); c.bumpMap = null; c.needsUpdate = true; return c; }); });
scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
