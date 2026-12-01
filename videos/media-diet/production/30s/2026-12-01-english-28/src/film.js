// Media Diet · 30 s English episode 28 — "Same Switch 2. One battery's glued in. One isn't." iFixit's teardown of Nintendo's revised
// European Switch 2 (reported by The Verge, 30 Nov 2026): the launch model's battery sits on adhesive foam that needed pry tools and
// isopropyl alcohol (iFixit 2025 teardown); the revised EU model's battery comes out with a standard Phillips screwdriver, ahead of the
// EU Battery Regulation's user-replaceability rule (applies 18 Feb 2027). Not planned for Japan or the Americas (per iFixit). Style
// recipe: LAYERED TECH CUTAWAY (context/11), renderer core unchanged from the accepted english-12…27 builds. The consoles, bracket,
// screws, tools, rulebook and globe are generic illustrations (no logos, no exact internal layout). Deterministic: window.render(f).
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
  if (c.hook) { og.save(); og.font = '700 100px "Space Grotesk"'; const hw = Math.max(...c.lines.map((l) => og.measureText(l).width)); og.restore(); const hf = hw > 690 ? Math.floor(100 * 690 / hw) : 100;   // the hook question, full size from frame 0
    const gr0 = og.createLinearGradient(0, 270, 0, 590); gr0.addColorStop(0, 'rgba(4,6,30,0)'); gr0.addColorStop(0.3, 'rgba(4,6,30,0.55)'); gr0.addColorStop(0.75, 'rgba(4,6,30,0.55)'); gr0.addColorStop(1, 'rgba(4,6,30,0)'); og.fillStyle = gr0; og.fillRect(0, 270, W, 320);
    c.lines.forEach((l, i) => otext(l, 540, 412 + i * Math.round(hf * 1.02), { kind: 'caption', font: `700 ${hf}px "Space Grotesk"`, color: i ? '#f6f4ff' : '#ffd23f', shadow: 18 })); return; }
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
const fill = new THREE.DirectionalLight('#ffe6cc', 1.0); fill.position.set(4, 6, 9); scene.add(fill);
const GREEN = '#3ddc84', PINK = '#ff7fb0';
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
let rs = 13; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const G = DESK + 0.03;
const smooth = (u) => u * u * (3 - 2 * u);
const metal = (c = '#d8dbe3') => new THREE.MeshStandardMaterial({ color: c, metalness: 0.85, roughness: 0.28 });

// ------------------------------------------------------------------ teardown mat (generic blue grid mat)
const matTex = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = '#1f5fa8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(220,235,255,0.32)'; g.lineWidth = 2; for (let k = 0; k <= w; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, h); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(w, k); g.stroke(); } });
const mat = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.02, 2.6), [paper('#174a86'), paper('#174a86'), new THREE.MeshStandardMaterial({ map: matTex, roughness: 0.95 }), paper('#174a86'), paper('#174a86'), paper('#174a86')]); mat.position.set(0, DESK + 0.02, 0); mat.receiveShadow = true; scene.add(mat);

// ------------------------------------------------------------------ a generic handheld console, back open (illustrative: no logos, no real layout claims)
const battTex = canvasTex(512, 384, (g, w, h) => { g.fillStyle = '#d9dce6'; g.fillRect(0, 0, w, h); g.fillStyle = '#14163a'; g.textAlign = 'center'; g.font = '700 64px "Space Grotesk"'; g.fillText('Li-ion', w / 2, 170); g.font = '700 50px "Space Grotesk"'; g.fillText('19.74 Wh', w / 2, 245); g.strokeStyle = '#8c90a2'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28); });
const battTex2 = canvasTex(512, 384, (g, w, h) => { g.fillStyle = '#d9dce6'; g.fillRect(0, 0, w, h); g.fillStyle = '#14163a'; g.textAlign = 'center'; g.font = '700 62px "Space Grotesk"'; g.fillText('Li-ion', w / 2, 138); g.strokeStyle = '#8c90a2'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28); });   // revised model: capacity not verified, so no figure
const boardTex = canvasTex(512, 768, (g, w, h) => { g.fillStyle = '#1f7a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#14163a'; [[60, 300, 170, 170], [270, 320, 150, 110], [60, 520, 140, 90], [260, 500, 170, 140], [80, 660, 330, 60]].forEach(([x, y, a, b]) => g.fillRect(x, y, a, b)); g.strokeStyle = '#e0b43a'; g.lineWidth = 4; for (let k = 0; k < 14; k++) { g.beginPath(); g.moveTo(30 + k * 33, 740); g.lineTo(45 + k * 31, 690); g.stroke(); } });
function makeConsole(revised) {
  const g = new THREE.Group(); g.scale.setScalar(0.85); scene.add(g);
  const tray = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.09, 0.9, 3, 0.04), paper('#3a3d4f')); tray.position.y = 0.045; tray.castShadow = tray.receiveShadow = true; g.add(tray);
  const inner = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.01, 0.8), paper('#565b73')); inner.position.y = 0.092; inner.receiveShadow = true; g.add(inner);
  [-1, 1].forEach((s) => { const grip = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.11, 0.86, 3, 0.06), paper(s < 0 ? '#2a9fbf' : '#e0485f')); grip.position.set(s * 0.87, 0.055, 0); grip.castShadow = true; g.add(grip); });
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.74), [paper('#1f7a4a'), paper('#1f7a4a'), new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.8 }), paper('#1f7a4a'), paper('#1f7a4a'), paper('#1f7a4a')]); board.position.set(0.44, 0.104, 0); board.castShadow = true; g.add(board);
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.03, 24), paper('#2b2f5e')); fan.position.set(0.44, 0.125, -0.22); g.add(fan);
  const foam = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.024, 0.74), new THREE.MeshStandardMaterial({ color: PINK, roughness: 0.95, emissive: PINK, emissiveIntensity: 0 })); foam.position.set(-0.2, 0.108, 0); foam.visible = !revised; g.add(foam);
  const battG = new THREE.Group(); battG.position.set(-0.2, 0.1, 0); g.add(battG);
  const batt = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.05, 0.64, 2, 0.015), [paper('#c9ccd6'), paper('#c9ccd6'), new THREE.MeshStandardMaterial({ map: revised ? battTex2 : battTex, roughness: 0.6 }), paper('#c9ccd6'), paper('#c9ccd6'), paper('#c9ccd6')]); batt.position.y = 0.045; batt.castShadow = true; battG.add(batt);
  const parts = { g, battG, batt, foam, screws: [], bracket: null, cover: null };
  if (revised) { const br = new THREE.Group(); br.position.set(-0.2, 0, 0); g.add(br); parts.bracket = br;
    [-0.37, 0.37].forEach((x) => { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.014, 0.84), metal()); bar.position.set(x, 0.178, 0); bar.castShadow = true; br.add(bar);
      [-0.38, 0.38].forEach((z) => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 12), paper('#2b2f5e')); post.position.set(x - 0.2, 0.135, z); g.add(post); }); });
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.014, 0.06), metal()); cross.position.set(0, 0.178, 0); cross.castShadow = true; br.add(cross);
    [[-0.37, -0.38], [0.37, -0.38], [0.37, 0.38], [-0.37, 0.38]].forEach(([x, z]) => { const sc = new THREE.Group(); sc.position.set(x - 0.2, 0.19, z); g.add(sc); sc.userData.base = sc.position.clone();
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.016, 18), metal('#b9bcc6')); sc.add(head);
      [0, Math.PI / 2].forEach((r) => { const slot = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.006, 0.01), paper('#2b2f5e')); slot.position.y = 0.007; slot.rotation.y = r; sc.add(slot); });
      parts.screws.push(sc); });
    const cover = new THREE.Mesh(new RoundedBoxGeometry(1.42, 0.03, 0.84, 2, 0.012), paper('#2f3242')); cover.castShadow = true; g.add(cover); parts.cover = cover; }
  return parts; }
const oldC = makeConsole(false), newC = makeConsole(true);
// stretched foam strands (launch model), in the old console's local frame
const STRANDS = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.01, 1, 6), new THREE.MeshStandardMaterial({ color: PINK, roughness: 0.9 })); oldC.g.add(m); m.userData.x = -0.38 + rnd() * 0.5; m.userData.z = (rnd() - 0.5) * 0.56; return m; });

// ------------------------------------------------------------------ tools: pry card, alcohol dropper + drops (old console frame), screwdriver (world)
const pry = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.01, 0.2, 2, 0.004), new THREE.MeshStandardMaterial({ color: '#7fd0ff', transparent: true, opacity: 0.9, roughness: 0.3 })); pry.castShadow = true; oldC.g.add(pry);
const dropper = new THREE.Group(); oldC.g.add(dropper);
{ const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), paper('#e0485f')); bulb.scale.y = 1.3; bulb.position.y = 0.33; dropper.add(bulb); const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.009, 0.28, 12), new THREE.MeshStandardMaterial({ color: '#e8f4ff', transparent: true, opacity: 0.7, roughness: 0.2 })); tube.position.y = 0.14; dropper.add(tube); }
const DROPS = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), new THREE.MeshStandardMaterial({ color: '#8fd6ff', transparent: true, opacity: 0.9, roughness: 0.1 })); m.scale.y = 1.4; oldC.g.add(m); return m; });
const wet = new THREE.Mesh(new THREE.CircleGeometry(0.09, 24), new THREE.MeshStandardMaterial({ color: '#8fd6ff', transparent: true, opacity: 0, roughness: 0.05 })); wet.rotation.x = -Math.PI / 2; oldC.g.add(wet);
const driver = new THREE.Group(); scene.add(driver);
{ const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.3, 10), metal('#c9ccd6')); shaft.position.y = 0.17; driver.add(shaft);
  const handle = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.24, 0.075, 3, 0.033), paper('#e0b43a')); handle.position.y = 0.43; handle.castShadow = true; driver.add(handle);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.03, 4), metal('#c9ccd6')); tip.rotation.x = Math.PI; tip.position.y = 0.012; driver.add(tip); }
const check = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 8, 32), glowMat(GREEN, 0)); check.rotation.x = -Math.PI / 2; newC.g.add(check); check.position.set(-0.2, 0.105, 0);

// ------------------------------------------------------------------ generic rulebook + calendar (no EU emblem)
const book = new THREE.Group(); scene.add(book);
{ const bt = canvasTex(640, 800, (g, w, h) => { g.fillStyle = '#25307e'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd23f'; g.textAlign = 'center'; g.font = '700 74px "Space Grotesk"'; g.fillText('EU BATTERY', w / 2, 200); g.fillText('REGULATION', w / 2, 285); g.fillStyle = '#efecff'; g.font = '600 42px "Space Grotesk"'; g.fillText('portable batteries:', w / 2, 390); g.fillText('removable & replaceable', w / 2, 445); g.fillText('by the end user', w / 2, 500); });
  const cover = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.12, 1.0, 2, 0.02), [paper('#e9e4ff'), paper('#e9e4ff'), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.8 }), paper('#25307e'), paper('#e9e4ff'), paper('#e9e4ff')]); cover.position.y = 0.06; cover.castShadow = true; book.add(cover);
  const ct = canvasTex(320, 380, (g, w) => { g.fillStyle = '#f3f1ff'; g.fillRect(0, 0, w, 380); g.fillStyle = '#c4284a'; g.fillRect(0, 0, w, 96); g.fillStyle = '#ffffff'; g.font = '700 60px "Space Grotesk"'; g.textAlign = 'center'; g.fillText('FEB', w / 2, 70); g.fillStyle = '#14163a'; g.font = '700 160px "Space Grotesk"'; g.fillText('18', w / 2, 255); g.font = '700 60px "Space Grotesk"'; g.fillText('2027', w / 2, 345); });
  const calP = new THREE.Group(); calP.position.set(0.6, 0.0, -0.12); book.add(calP); book.userData.calP = calP;
  const cal = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.52, 0.03), [paper('#e9e4ff'), paper('#e9e4ff'), paper('#e9e4ff'), paper('#e9e4ff'), new THREE.MeshStandardMaterial({ map: ct, roughness: 0.85 }), paper('#e9e4ff')]); cal.position.y = 0.26; cal.castShadow = true; calP.add(cal);
  const bat2 = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.05, 0.3, 2, 0.012), [paper('#c9ccd6'), paper('#c9ccd6'), new THREE.MeshStandardMaterial({ map: battTex2, roughness: 0.6 }), paper('#c9ccd6'), paper('#c9ccd6'), paper('#c9ccd6')]); bat2.castShadow = true; book.add(bat2); book.userData.bat2 = bat2;
  const halo2 = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.3, 40), glowMat(GREEN, 0)); halo2.rotation.x = -Math.PI / 2; halo2.position.set(0, 0.125, 0.36); book.add(halo2); book.userData.halo2 = halo2; }

// ------------------------------------------------------------------ paper globe (stylised continents), Europe lights up
const LAND = { na: [[-168, 65], [-140, 70], [-95, 72], [-66, 62], [-60, 52], [-70, 42], [-81, 31], [-80, 25], [-97, 27], [-97, 21], [-84, 11], [-79, 8], [-92, 15], [-110, 24], [-118, 34], [-124, 46], [-133, 57], [-155, 58]],
  gr: [[-50, 60], [-20, 70], [-25, 82], [-60, 82], [-72, 77]],
  sa: [[-79, 8], [-62, 11], [-50, 1], [-35, -5], [-41, -22], [-53, -33], [-65, -42], [-70, -55], [-74, -50], [-71, -30], [-76, -14], [-81, -5]],
  eu: [[-10, 36], [-9, 43], [-2, 44], [-4, 48], [5, 53], [8, 57], [5, 62], [20, 70], [32, 70], [30, 60], [28, 52], [30, 45], [27, 41], [20, 40], [12, 44], [8, 44], [0, 38]], uk: [[-5, 50], [1, 51], [0, 53], [-3, 58], [-6, 57], [-5, 54]],
  af: [[-17, 15], [-12, 28], [-6, 35], [10, 37], [32, 31], [43, 12], [51, 12], [40, -15], [28, -34], [18, -34], [12, -18], [8, 4], [-12, 8]],
  as: [[30, 45], [28, 52], [30, 60], [32, 70], [60, 70], [100, 77], [160, 70], [180, 66], [155, 50], [130, 42], [122, 31], [108, 20], [100, 13], [103, 1], [92, 22], [80, 15], [73, 18], [57, 26], [44, 12], [36, 36]],
  jp: [[130, 31], [135, 34], [141, 36], [142, 42], [140, 40], [135, 36]], au: [[114, -22], [114, -34], [130, -32], [146, -39], [153, -28], [142, -11], [130, -12]] };
function mapTex(on) { return canvasTex(2048, 1024, (g, w, h) => { g.fillStyle = '#2a63b8'; g.fillRect(0, 0, w, h); Object.entries(LAND).forEach(([name, pts]) => { g.beginPath(); pts.forEach(([lo, la], i) => { const x = (lo + 180) / 360 * w, y = (90 - la) / 180 * h; if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath();
  const eu = name === 'eu' || name === 'uk'; g.fillStyle = eu && on ? '#3ddc84' : '#e9e4ff'; g.fill(); g.lineWidth = 5; g.strokeStyle = eu && on ? '#d8ffe6' : '#a99ff0'; g.stroke(); }); }); }
const mapOff = mapTex(false), mapOn = mapTex(true);
const globeG = new THREE.Group(); scene.add(globeG);
const globeMat = new THREE.MeshStandardMaterial({ map: mapOff, roughness: 0.85 });
const globe = new THREE.Mesh(new THREE.SphereGeometry(0.62, 64, 48), globeMat); globe.castShadow = true; globeG.add(globe);
{ const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.06, 32), paper(P.violet)); stand.position.y = -0.72; stand.castShadow = true; globeG.add(stand);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 12), paper(P.violet)); neck.position.y = -0.66; globeG.add(neck);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.014, 8, 64, Math.PI), paper('#e0b43a')); ring.rotation.z = Math.PI / 2; globeG.add(ring); }
globeG.position.set(0, G + 0.75, 0);
const ll = (lo, la, r) => { const phi = (lo + 180) / 360 * Math.PI * 2, th = (90 - la) / 180 * Math.PI; return V3(-r * Math.cos(phi) * Math.sin(th), r * Math.cos(th), r * Math.sin(phi) * Math.sin(th)); };
const house = new THREE.Group(); globeG.add(house);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.08), paper('#ffd23f')); b.position.y = 0.035; b.castShadow = true; house.add(b); const roof = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.06, 4), paper('#c4284a')); roof.rotation.y = Math.PI / 4; roof.position.y = 0.1; house.add(roof);
  house.position.set(0, 0.62 * Math.sin(0.5236) - 0.03, 0.62 * Math.cos(0.5236) - 0.02); }
const euHalo = new THREE.Mesh(new THREE.CircleGeometry(0.2, 40), glowMat(GREEN, 0)); globe.add(euHalo); { const p = ll(12, 52, 0.63); euHalo.position.copy(p); euHalo.lookAt(p.clone().multiplyScalar(2)); }

// ------------------------------------------------------------------ CTA sign (Media Diet identity only)
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const face = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  face.position.y = 0.38; face.castShadow = true; const hinge = new THREE.Group(); hinge.add(face); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 1.4);

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const SHOTS = {
  S1: (t) => { const u = U('S1', t); return SH(L3([0.0, G + 4.0, 2.3], [0.0, G + 3.85, 2.2], u), V3(0.0, G + 0.05, -0.08), 40); },
  S2: (t) => { const u = U('S2', t); return SH(L3([0.75, G + 2.2, 2.75], [0.6, G + 1.9, 2.45], u), V3(-0.02, G + 0.12, 0.5), 40); },
  S3: (t) => { const u = U('S3', t); return SH(L3([-0.95, G + 0.42, 0.42], [-0.88, G + 0.38, 0.34], u), V3(-0.2, G + 0.1, -0.5), 40); },
  S4: (t) => { const u = U('S4', t); return SH(L3([-0.32, G + 1.45, 1.15], [-0.3, G + 1.36, 1.06], u), V3(-0.22, G + 0.13, -0.5), 40); },
  S5: (t) => { const u = U('S5', t); return SH(L3([0.0, G + 2.0, 2.45], [-0.02, G + 1.9, 2.32], u), V3(-0.2, G + 0.18, 0.48), 40); },
  S6: (t) => { const u = U('S6', t); return SH(L3([0.42, G + 2.35, 2.15], [0.38, G + 2.2, 2.0], u), V3(0.22, G + 0.16, 0.02), 40); },
  S7: (t) => { const u = U('S7', t); const d = lerp(3.1, 2.8, u); return SH(V3(0.0, G + 0.75 + d * 0.5, d * 0.866), V3(0.0, G + 0.72, 0.0), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.3, 1.75, 7.0], [0.25, 1.95, 7.4], u), L3([0, 0.85, 0.7], [0, 0.9, 0.65], u), 42); },
};

// ------------------------------------------------------------------ per-frame update
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  VIS([mat], ['S1', 'S2', 'S3', 'S4', 'S5'].includes(id)); VIS([oldC.g], ['S1', 'S2', 'S3', 'S4'].includes(id)); VIS([newC.g], ['S1', 'S2', 'S5'].includes(id));
  VIS([pry, dropper, wet, driver, book, globeG, sign], false); DROPS.forEach((d) => (d.visible = false)); STRANDS.forEach((s) => (s.visible = false));
  oldC.g.position.set(0, G, -0.5); newC.g.position.set(0, G, 0.5);
  oldC.battG.position.set(-0.2, 0.1, 0); oldC.battG.rotation.set(0, 0, 0); oldC.foam.material.emissiveIntensity = 0;
  newC.battG.position.set(-0.2, 0.1, 0); newC.bracket.position.set(-0.2, 0, 0); newC.cover.visible = false; check.material.opacity = 0;
  newC.screws.forEach((sc) => { sc.position.copy(sc.userData.base); sc.rotation.set(0, 0, 0); sc.visible = true; });
  const scW = (i) => newC.screws[i].getWorldPosition(V3(0, 0, 0));
  if (id === 'S1') { oldC.foam.material.emissiveIntensity = 0.25 + 0.1 * Math.sin(t * 5); driver.visible = true; newC.g.updateMatrixWorld(true); const p = scW(1); driver.position.set(p.x, p.y + 0.05 + 0.02 * Math.sin(t * 4), p.z); driver.rotation.set(0, -t * 3, 0); }
  if (id === 'S2') { const k = prog(t, E.labTear - 0.25, E.labTear + 0.7); newC.cover.visible = k < 0.999; newC.cover.position.set(1.4 * k * k, 0.215 + 0.9 * k, -0.25 * k); newC.cover.rotation.set(0.0, 0, -0.9 * k); }
  if (id === 'S3') { oldC.foam.material.emissiveIntensity = 0.55 * prog(t, E.glue - 0.1, E.glue + 0.3) * (0.75 + 0.25 * Math.sin(t * 9)); }
  if (id === 'S4') { const k = prog(t, E.pry - 0.45, E.pry + 0.35); pry.visible = true; pry.position.set(-0.98 + 0.5 * k, 0.118, 0.05); pry.rotation.set(0, 0.25, 0.0);
    const lift = prog(t, E.alcohol + 0.45, sh('S4').out - 0.35); pry.rotation.z = -0.32 * lift; pry.position.y = 0.118 + 0.04 * lift;
    dropper.visible = true; dropper.position.set(-0.63, 0.2 + 0.05 * (1 - prog(t, sh('S4').in, sh('S4').in + 0.5)), -0.18); const dk = t - E.alcohol;
    DROPS.forEach((d, i) => { const u = (dk * 1.6 + i / DROPS.length) % 1; d.visible = dk > 0 && dk < 2.6; d.position.set(-0.63, 0.2 - 0.09 * u, -0.18); });
    wet.visible = dk > 0; wet.material.opacity = 0.55 * prog(t, E.alcohol, E.alcohol + 0.6); wet.position.set(-0.63, 0.121, -0.18); wet.scale.setScalar(0.6 + 0.8 * prog(t, E.alcohol, E.alcohol + 1.2));
    oldC.battG.position.y = 0.1 + 0.2 * lift; oldC.battG.rotation.z = -0.22 * lift; oldC.foam.material.emissiveIntensity = 0.2;
    STRANDS.forEach((s) => { s.visible = lift > 0.04; const x = s.userData.x; const by = 0.119; const ty = 0.1 + 0.2 * lift + 0.02 + Math.sin(-0.22 * lift) * x; const len = Math.max(0.001, ty - by); s.position.set(-0.2 + x, by + len / 2, s.userData.z); s.scale.set(1 - 0.5 * lift, len, 1 - 0.5 * lift); }); }
  if (id === 'S5') { driver.visible = true; newC.g.updateMatrixWorld(true); const per = 0.4, turn = 0.27;   // unscrew 0.27 s, then a 0.13 s hop to the next screw
    const base = newC.screws.map((sc) => sc.getWorldPosition(V3(0, 0, 0)));
    newC.screws.forEach((sc, i) => { const t0 = E.screw + i * per; const k = prog(t, t0, t0 + turn); sc.position.y = sc.userData.base.y + 0.09 * k; sc.rotation.y = 10 * k; sc.visible = k < 0.97; });
    newC.g.updateMatrixWorld(true); const cur = clamp(Math.floor((t - E.screw) / per), 0, 3); const lt0 = t - E.screw - cur * per; const k = prog(t, E.screw + cur * per, E.screw + cur * per + turn);
    const rise = 0.09 * 0.85 * k; const end = E.screw + 3 * per + turn;
    if (t < E.screw) { const p = base[0]; driver.position.set(p.x, p.y + 0.012 + 0.08 * (1 - prog(t, E.screw - 0.3, E.screw)), p.z); driver.rotation.set(0, 0, 0); }
    else if (t < end) { const p = base[cur]; driver.rotation.set(0, 10 * (cur + k), 0);
      if (lt0 <= turn || cur === 3) driver.position.set(p.x, p.y + 0.012 + rise, p.z);
      else { const u = smooth(clamp((lt0 - turn) / (per - turn))); const q = base[cur + 1]; driver.position.set(lerp(p.x, q.x, u), lerp(p.y + 0.012 + rise, q.y + 0.012, u) + 0.07 * Math.sin(Math.PI * u), lerp(p.z, q.z, u)); } }
    else { const p = base[3]; const kk = prog(t, end, end + 0.4); driver.rotation.set(0, 40, 0); driver.position.set(p.x + 0.45 * kk, p.y + 0.012 + 0.077 + 0.55 * kk, p.z - 0.35 * kk); }
    const lb = prog(t, E.lift, E.lift + 0.45); newC.bracket.position.set(-0.2 + 0.5 * lb, 0.35 * lb, -0.1 * lb); const lt = prog(t, E.lift + 0.3, E.lift + 0.75); newC.battG.position.y = 0.1 + 0.3 * lt; newC.battG.position.x = -0.2 - 0.1 * lt;
    check.material.opacity = 0.9 * prog(t, E.noglue, E.noglue + 0.3) * (1 - 0.5 * lt); }
  if (id === 'S6') { book.visible = true; const d = prog(t, sh('S6').in, sh('S6').in + 0.5, outBack); book.position.set(0.05, G + 0.4 * (1 - d), 0.0); book.rotation.set(0, 0.18, 0);
    book.userData.calP.rotation.x = -Math.PI / 2 * (1 - clamp(prog(t, E.rule - 0.35, E.rule + 0.15, outBack), 0, 1.2));
    const bs = prog(t, E.swap - 0.3, E.swap + 0.3, outBack); book.userData.bat2.visible = bs > 0.01; book.userData.bat2.scale.setScalar(Math.max(0.01, bs)); book.userData.bat2.position.set(0, 0.16 + 0.12 * bs * (1 - prog(t, E.swap + 0.3, E.swap + 0.9)), 0.36); book.userData.bat2.rotation.y = 2 * Math.PI * (1 - clamp(bs)); book.userData.halo2.material.opacity = 0.8 * clamp(bs) * (0.7 + 0.3 * Math.sin(t * 7)); }
  if (id === 'S7') { globeG.visible = true; const on = t >= E.euro - 0.1; globeMat.map = on ? mapOn : mapOff; globe.rotation.set(0.35, lerp(-0.25, -1.75, prog(t, sh('S7').in + 0.1, E.home - 0.15)), 0);
    const hk = prog(t, E.home - 0.1, E.home + 0.3, outBack); house.visible = hk > 0.01; house.scale.setScalar(Math.max(0.01, hk)); euHalo.material.opacity = on ? 0.35 + 0.15 * Math.sin(t * 6) : 0; }
  if (id === 'S8') sign.visible = true;
  const cam = SHOTS[id](t);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look);
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' ? 0.0012 : 0.0008; bokeh.uniforms.maxblur.value = 0.006;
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
const C = { teal: 'rgba(18,122,143,0.94)', red: 'rgba(196,40,74,0.94)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 520, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.45)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · launch model (top) vs revised EU model', 1);
  if (id === 'S2') { big('revised EU model', 1370, prog(t, E.labTear, E.labTear + 0.25), C.violet, { size: 74 }); small('iFixit teardown · reported 30 Nov 2026', prog(t, 3.8, 4.1)); }
  if (id === 'S3') big('battery on foam glue', 1370, prog(t, E.glue, E.glue + 0.25), C.red, { size: 70 });
  if (id === 'S4') { big('pry tools + alcohol', 1370, prog(t, E.pry, E.pry + 0.25), C.red, { size: 72 }); small('iFixit, launch-model teardown (2025)', prog(t, 10.4, 10.7)); }
  if (id === 'S5') big('no glue · standard screwdriver', 1370, prog(t, E.noglue, E.noglue + 0.25), C.green, { size: 62 });
  if (id === 'S6') { big('user-replaceable by law', 1370, prog(t, E.rule, E.rule + 0.25), C.teal, { size: 70 }); small('EU Battery Regulation · applies from 18 Feb 2027', prog(t, 18.0, 18.3)); }
  if (id === 'S7') { big('Europe only, for now', 1370, prog(t, E.euro, E.euro + 0.25), C.green, { size: 72 }); small('not planned for Japan or the Americas (iFixit)', prog(t, 21.8, 22.1)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
