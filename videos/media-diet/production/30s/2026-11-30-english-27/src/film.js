// Media Diet · 30 s English episode 27 — "A thousand-degree fire. Ten minutes. Still walking." A robot dog in a 5–6 mm suit adapted from
// Long March 5 rocket thermal protection ran ~10 min in ~1,000 °C at a Suzhou fire station (25 Nov 2026; Science and Technology Daily
// via IT之家; SCMP figures: battery bay ~45 °C, joint motors ~70 °C). Mechanism: layers that reflect, block and char. Style recipe:
// LAYERED TECH CUTAWAY (context/11), renderer core unchanged from the accepted english-12…26 builds. New setting: a paper fire-station
// yard with animated flames. The dog, suit, rocket and cutaway are illustrative. Deterministic: window.render(f).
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
const fill = new THREE.DirectionalLight('#ffe6cc', 0.8); fill.position.set(4, 6, 9); scene.add(fill);
const CYAN = '#2addfa', GREEN = '#3ddc84', AMBER = '#ffb21f', GOLD = '#ffd23f', RED = '#ff4d6d', FIRE = '#ff7a1a';
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
const smooth = (u) => u * u * (3 - 2 * u);
let rs = 9; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647);
const G = DESK + 0.03;

// ------------------------------------------------------------------ fire-station training yard: concrete pad, brick wall, steps
const yard = new THREE.Group(); scene.add(yard);
{ const pad = card(4.2, 0.03, 3.4, '#6d6a78', '#9b97a8'); pad.position.set(0, DESK + 0.015, 0.2); yard.add(pad);
  const bt = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#7a3a2e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9b8a8'; g.lineWidth = 4; for (let r = 0; r < 8; r++) { const y = r * 32; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let c = 0; c < 9; c++) { const x = c * 64 + (r % 2) * 32; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } } });
  const wall = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.6, 0.12), [paper('#6a3328'), paper('#6a3328'), paper('#8a4a3a'), paper('#6a3328'), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.9 }), paper('#6a3328')]); wall.position.set(0, G + 0.8, -1.25); wall.receiveShadow = true; yard.add(wall);
  for (let k = 0; k < 4; k++) { const st = card(0.6, 0.08 * (k + 1), 0.22, '#8d899a', '#b5b1c2'); st.position.set(1.55, G + 0.04 * (k + 1), -0.65 + k * 0.22); yard.add(st); } }
// the burning pile (straw and charcoal) and animated paper flames
const fire = new THREE.Group(); scene.add(fire); fire.position.set(-0.15, G, -0.2);
{ for (let k = 0; k < 14; k++) { const log = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.7, 8), paper(k % 3 ? '#2a2026' : '#4a2f22')); log.rotation.set(Math.PI / 2, 0, (k / 14) * Math.PI * 2 + rnd()); log.position.set((rnd() - 0.5) * 0.9, 0.04 + 0.03 * (k % 3), (rnd() - 0.5) * 0.6); log.castShadow = true; fire.add(log); }
  const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.08, 24), paper('#b58a3a')); straw.position.y = 0.04; fire.add(straw); }
const FLAMES = Array.from({ length: 26 }, (_, i) => { const outer = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.5, 10, 1, true), glowMat(i % 3 ? FIRE : '#ff4d1a', 0.75)); outer.geometry.translate(0, 0.25, 0);
  const inner = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 10, 1, true), glowMat(GOLD, 0.85)); inner.geometry.translate(0, 0.16, 0); outer.add(inner);
  fire.add(outer); return { m: outer, x: (rnd() - 0.5) * 1.1, z: (rnd() - 0.5) * 0.8, s: 0.7 + rnd() * 1.1, ph: rnd() * 6, sp: 5 + rnd() * 5 }; });
const EMBER = new THREE.InstancedMesh(new THREE.SphereGeometry(0.008, 6, 4), glowMat(GOLD, 0.9), 120); EMBER.frustumCulled = false; fire.add(EMBER);
const EMB = Array.from({ length: 120 }, () => ({ x: (rnd() - 0.5) * 1.1, z: (rnd() - 0.5) * 0.8, v: 0.25 + rnd() * 0.4, ph: rnd(), w: rnd() * 6 }));
const fireLight = new THREE.PointLight('#ff8a3a', 4.0, 6, 1.6); fireLight.position.set(-0.15, G + 0.7, 0.1); scene.add(fireLight);
function animFire(t, k = 1) { FLAMES.forEach((f, i) => { const fl = 0.75 + 0.25 * Math.sin(t * f.sp + f.ph) + 0.12 * Math.sin(t * 13 + i); f.m.position.set(f.x, 0.07, f.z); f.m.scale.set(f.s * (0.85 + 0.15 * fl), f.s * fl * 1.5 * k, f.s * (0.85 + 0.15 * fl)); f.m.rotation.z = 0.12 * Math.sin(t * 3 + i); });
  const M4 = new THREE.Matrix4(); EMB.forEach((e, i) => { const u = (t * e.v * 0.6 + e.ph) % 1; M4.makeTranslation(e.x + 0.12 * Math.sin(t * 2 + e.w), 0.1 + u * 1.6, e.z + 0.08 * Math.cos(t * 1.7 + e.w)); EMBER.setMatrixAt(i, M4); }); EMBER.instanceMatrix.needsUpdate = true;
  fireLight.intensity = (3.6 + 0.8 * Math.sin(t * 17) + 0.5 * Math.sin(t * 7.3)) * k; }

// ------------------------------------------------------------------ the robot dog (generic quadruped) in a quilted silver fire suit
const quiltTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c9ccd6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8c90a2'; g.lineWidth = 3; for (let k = -w; k < 2 * w; k += 42) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + h, h); g.stroke(); g.beginPath(); g.moveTo(k, h); g.lineTo(k + h, 0); g.stroke(); } });
quiltTex.wrapS = quiltTex.wrapT = THREE.RepeatWrapping; quiltTex.repeat.set(2, 1);
const suitMat = new THREE.MeshStandardMaterial({ map: quiltTex, color: '#ffffff', roughness: 0.45, metalness: 0.35, transparent: true, opacity: 1, depthWrite: true });
const charMat = new THREE.MeshStandardMaterial({ color: '#2a2228', roughness: 0.95, transparent: true, opacity: 0 });
const dog = new THREE.Group(); scene.add(dog);
const dogBody = new THREE.Group(); dog.add(dogBody);
const torso = new THREE.Mesh(new RoundedBoxGeometry(0.64, 0.2, 0.3, 3, 0.07), suitMat); torso.position.y = 0.42; torso.castShadow = true; dogBody.add(torso);
const scorch = new THREE.Mesh(new RoundedBoxGeometry(0.645, 0.205, 0.305, 3, 0.07), charMat); scorch.position.copy(torso.position); dogBody.add(scorch);
const head = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.12, 0.2, 2, 0.03), paper('#2b2f5e')); head.position.set(0.38, 0.46, 0); head.castShadow = true; dogBody.add(head);
[-0.05, 0.05].forEach((z) => { const eye = new THREE.Mesh(new THREE.CircleGeometry(0.022, 16), new THREE.MeshStandardMaterial({ color: '#0d1240', emissive: CYAN, emissiveIntensity: 1.0 })); eye.rotation.y = Math.PI / 2; eye.position.set(0.461, 0.47, z); dogBody.add(eye); });
const battery = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.08, 0.16, 2, 0.015), new THREE.MeshStandardMaterial({ color: '#2a9fbf', emissive: '#2addfa', emissiveIntensity: 0.6 })); battery.position.set(-0.02, 0.41, 0); battery.visible = false; dogBody.add(battery);
const LEGS = [[0.24, 0.13], [0.24, -0.13], [-0.24, 0.13], [-0.24, -0.13]].map(([x, z], i) => { const hip = new THREE.Group(); hip.position.set(x, 0.38, z); dogBody.add(hip);
  const th = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.2, 0.07, 2, 0.025), suitMat); th.position.y = -0.1; th.castShadow = true; hip.add(th);
  const knee = new THREE.Group(); knee.position.y = -0.2; hip.add(knee); const sn = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.19, 0.055, 2, 0.02), suitMat); sn.position.y = -0.095; sn.castShadow = true; knee.add(sn);
  const foot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 10), paper('#1a1a22')); foot.position.y = -0.19; foot.castShadow = true; knee.add(foot);
  return { hip, knee, foot, ph: i === 0 || i === 3 ? 0 : Math.PI }; });
function walk(t, speed = 1) { LEGS.forEach((L) => { const p = t * 7 * speed + L.ph; L.hip.rotation.z = 0.32 * Math.sin(p) * speed; L.knee.rotation.z = -0.25 - 0.3 * Math.max(0, Math.cos(p)) * speed; }); dogBody.position.y = 0.012 * Math.abs(Math.sin(t * 7 * speed)) * speed; }

// ------------------------------------------------------------------ props: thermometer pair, generic rocket, suit swatch + ruler, layered cutaway, firefighter, sign
function thermo(label, col) { const g = new THREE.Group(); scene.add(g);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 24), new THREE.MeshStandardMaterial({ color: '#eef0ff', transparent: true, opacity: 0.55, roughness: 0.2 })); tube.position.y = 0.75; g.add(tube);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.5 })); bulb.position.y = 0.11; g.add(bulb);
  const col0 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 16), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.6 })); col0.geometry.translate(0, 0.5, 0); col0.position.y = 0.15; g.add(col0);
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.16), new THREE.MeshStandardMaterial({ map: canvasTex(320, 100, (c) => { c.fillStyle = '#efecff'; c.fillRect(0, 0, 320, 100); c.fillStyle = '#14163a'; c.font = '700 44px "Space Grotesk"'; c.textAlign = 'center'; c.fillText(label, 160, 64); }), roughness: 0.9 })); tag.position.set(0, -0.06, 0.12); g.add(tag);
  g.userData.col = col0; return g; }
const thOut = thermo('OUTSIDE', RED), thIn = thermo('BATTERY', GREEN);
const dangerLine = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.012, 0.02), glowMat(RED, 0.95)); scene.add(dangerLine);
const rocket = new THREE.Group(); scene.add(rocket);
{ const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.2, 32), paper('#f3f1ff')); body.position.y = 1.1; body.castShadow = true; rocket.add(body);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.4, 32), paper('#f3f1ff')); nose.position.y = 2.4; rocket.add(nose);
  [-1, 1].forEach((s) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.3, 24), paper('#f3f1ff')); b.position.set(s * 0.26, 0.65, 0); rocket.add(b); const bn = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 24), paper('#f3f1ff')); bn.position.set(s * 0.26, 1.41, 0); rocket.add(bn); });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.35, 32), paper('#e0b43a')); band.position.y = 1.5; rocket.add(band); }
const swatch = new THREE.Group(); scene.add(swatch);
{ const L = [['#2a2228', 0.012], ['#f2efe8', 0.032], ['#d7dbe6', 0.006], ['#c9ccd6', 0.01]]; let y = 0; L.forEach(([c, h], i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, h * 6, 0.6), i === 2 ? new THREE.MeshStandardMaterial({ color: '#e8ecf5', metalness: 0.9, roughness: 0.15 }) : paper(c)); m.position.y = y + h * 3; m.castShadow = true; swatch.add(m); y += h * 6; });
  const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.42, 0.18), new THREE.MeshStandardMaterial({ map: canvasTex(64, 512, (g) => { g.fillStyle = '#ffd23f'; g.fillRect(0, 0, 64, 512); g.fillStyle = '#14163a'; for (let k = 0; k < 10; k++) g.fillRect(0, 512 - k * 51, k % 5 ? 22 : 40, 4); g.font = '700 26px "Space Grotesk"'; g.fillText('6', 30, 512 - 6 * 51 + 30); }), roughness: 0.8 })); ruler.position.set(0.47, 0.18, 0.2); swatch.add(ruler); }
// layered cutaway (outside → inside): char, insulation, reflective foil, robot body
const layers = new THREE.Group(); scene.add(layers);
const LYR = [['char', '#2a2228', 0.12], ['insulation', '#f2efe8', 0.3], ['foil', '#e8ecf5', 0.05], ['body', '#2b2f74', 0.25]].map(([n, c, w], i, arr) => { const x0 = arr.slice(0, i).reduce((a, b) => a + b[2], 0);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.9, 0.5), n === 'foil' ? new THREE.MeshStandardMaterial({ color: c, metalness: 0.9, roughness: 0.12, emissive: '#9fb4ff', emissiveIntensity: 0.15 }) : paper(c)); m.position.set(x0 + w / 2, 0.45, 0); m.castShadow = m.receiveShadow = true; layers.add(m); return m; });
const charGlow = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.9, 0.52), glowMat(FIRE, 0)); charGlow.position.set(-0.005, 0.45, 0); layers.add(charGlow);
const heatIn = Array.from({ length: 5 }, () => makeArrow(FIRE, 0.02)), heatBack = Array.from({ length: 3 }, () => makeArrow(GOLD, 0.02)), heatLeak = makeArrow(AMBER, 0.012);
const fighter = new THREE.Group(); scene.add(fighter);
{ const coat = paper('#c9ccd6'); const bodyF = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.5, 0.22, 3, 0.06), coat); bodyF.position.y = 0.85; bodyF.castShadow = true; fighter.add(bodyF);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.6), paper('#e0b43a')); helmet.position.y = 1.25; fighter.add(helmet); const face = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), paper('#e8c6a8')); face.position.y = 1.2; fighter.add(face);
  [-1, 1].forEach((s) => { const leg = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.55, 0.14, 2, 0.04), paper('#2b2f5e')); leg.position.set(s * 0.09, 0.3, 0); leg.castShadow = true; fighter.add(leg); const arm = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.45, 0.1, 2, 0.04), coat); arm.position.set(s * 0.23, 0.82, 0); arm.rotation.z = s * 0.12; arm.castShadow = true; fighter.add(arm); });
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.345, 0.04, 0.225), glowMat('#ffe08a', 0.9)); stripe.position.y = 0.72; fighter.add(stripe); }
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const face = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  face.position.y = 0.38; face.castShadow = true; const hinge = new THREE.Group(); hinge.add(face); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 1.6);

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const SHOTS = {
  S1: (t) => { const u = U('S1', t); return SH(L3([1.3, G + 0.45, 2.15], [1.23, G + 0.46, 2.02], u), V3(0.42, G + 0.5, 0.18), 40, 2.1); },
  S2: (t) => { const u = U('S2', t); return SH(L3([1.9, G + 1.3, 3.1], [1.75, G + 1.25, 2.95], u), V3(0.1, G + 0.55, -0.15), 40); },
  S3: (t) => { const u = U('S3', t); return SH(L3([0.95, G + 0.9, 1.55], [0.9, G + 0.88, 1.45], u), V3(0.0, G + 0.45, 0.25), 40); },
  S4: (t) => { const u = U('S4', t); return SH(L3([0.55, G + 1.05, 2.5], [0.5, G + 1.0, 2.38], u), V3(0.0, G + 0.85, -0.1), 40); },
  S5: (t) => { const u = U('S5', t); return SH(L3([0.2, G + 0.8, 2.45], [0.18, G + 0.78, 2.35], u), V3(0.05, G + 0.48, 0.0), 40); },
  S6: (t) => { const u = U('S6', t); return SH(L3([0.3, G + 1.0, 2.45], [0.28, G + 0.98, 2.35], u), V3(0.0, G + 0.78, 0.0), 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([0.6, G + 0.95, 2.9], [0.55, G + 0.93, 2.8], u), V3(0.05, G + 0.65, 0.25), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([0.3, 1.75, 7.0], [0.25, 1.95, 7.4], u), L3([0, 0.85, 0.9], [0, 0.9, 0.85], u), 42); },
};

// ------------------------------------------------------------------ per-frame update
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  VIS([thOut, thIn, dangerLine, rocket, swatch, layers, fighter, sign], false); [...heatIn, ...heatBack, heatLeak].forEach((a) => (a.visible = false));
  const fireOn = ['S1', 'S2', 'S3', 'S7'].includes(id); fire.visible = fireOn; fireLight.visible = fireOn; yard.visible = id !== 'S5' && id !== 'S6' && id !== 'S8';
  dog.visible = ['S1', 'S2', 'S3', 'S4', 'S7'].includes(id); battery.visible = false; suitMat.opacity = 1; charMat.opacity = 0;
  if (fireOn) animFire(t);
  if (id === 'S1') { dog.position.set(0.25 + 0.06 * t, G, 0.25); dog.rotation.y = 0.25; walk(t); charMat.opacity = 0.35; }
  if (id === 'S2') { const u = prog(t, 3.23, 7.13, (x) => x); dog.position.set(-0.7 + 1.1 * u, G, 0.05); dog.rotation.y = 0.05; walk(t); charMat.opacity = 0.2 + 0.3 * u; }
  if (id === 'S3') { dog.position.set(0.0, G, 0.25); dog.rotation.y = 0.15; walk(t, 0.25); suitMat.opacity = 1 - 0.75 * prog(t, 7.4, 8.0); battery.visible = true;
    const hot = prog(t, E.labBat - 0.3, E.labBat + 0.6); battery.material.emissive.set(hot > 0.5 ? RED : CYAN); battery.material.emissiveIntensity = 0.6 + 0.6 * hot * (0.6 + 0.4 * Math.sin(t * 12)); }
  if (id === 'S4') { dog.position.set(0.55, G, -0.25); dog.rotation.y = 2.4; walk(t, 0.0); swatch.visible = rocket.visible = true; swatch.scale.setScalar(0.55); swatch.position.set(0.05, G + 0.42, 0.55); swatch.rotation.set(0.5, -0.45, 0); rocket.position.set(-0.35, G, -0.75); rocket.scale.setScalar(0.85 * prog(t, E.rocket - 0.4, E.rocket + 0.4, outBack) + 0.001); }
  if (id === 'S5') { layers.visible = true; layers.position.set(-0.05, G, 0); fire.visible = true; fire.position.set(-0.78, G, -0.15); fire.scale.setScalar(0.55); animFire(t, 0.7); fireLight.visible = true;
    const r1 = prog(t, E.reflect - 0.2, E.reflect + 0.5), b1 = prog(t, E.block - 0.2, E.block + 0.5), c1 = prog(t, E.char - 0.2, E.char + 0.5);
    heatIn.forEach((a, i) => { const y = G + 0.15 + i * 0.16; const k = (t * 0.9 + i * 0.21) % 1; setArrow(a, V3(-0.62 + 0.3 * k, y, 0.3), V3(1, 0, 0), 0.3, 0.9); });
    heatBack.forEach((a, i) => { const y = G + 0.25 + i * 0.22; setArrow(a, V3(0.4, y, 0.3), V3(-1, 0.15 * (i - 1), 0), 0.5 * r1, 1); });
    setArrow(heatLeak, V3(0.12, G + 0.45, 0.3), V3(1, 0, 0), 0.18 * (1 - 0.75 * b1) + 0.04, 0.9);
    charGlow.material.opacity = 0.6 * c1 * (0.7 + 0.3 * Math.sin(t * 9)); LYR[0].material.emissive = new THREE.Color(FIRE); LYR[0].material.emissiveIntensity = 0.25 * c1;
    fire.position.set(-0.15, G, -0.2); fire.scale.setScalar(1); }
  if (id === 'S6') { VIS([thOut, thIn, dangerLine], true); thOut.position.set(-0.32, G, 0); thIn.position.set(0.32, G, 0);
    const k = prog(t, 19.2, 20.4); thOut.userData.col.scale.y = Math.max(0.001, 1.15 * k); const kin = prog(t, 20.2, E.lab45, (x) => x); thIn.userData.col.scale.y = Math.max(0.001, 0.05 + 0.06 * kin);
    dangerLine.position.set(0.32, G + 0.15 + 0.23, 0.07); }
  if (id === 'S7') { dog.position.set(-0.3, G, 0.45); dog.rotation.y = 0.35; walk(t, 0.0); fighter.visible = true; fighter.position.set(0.42, G, 0.2); fighter.rotation.y = -0.35; fighter.scale.setScalar(0.9 * prog(t, E.ff - 0.5, E.ff + 0.3, outBack) + 0.001); }
  if (id === 'S8') { sign.visible = true; }
  const cam = SHOTS[id](t);
  camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look);
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' ? 0.0016 : 0.0006; bokeh.uniforms.maxblur.value = id === 'S1' ? 0.008 : 0.005;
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
const small = (text, a) => chip(text, 540, 1462, 'rgba(13,18,64,0.78)', { font: '700 25px "Space Grotesk"', h: 46, alpha: a, dy: 9 });
const C = { teal: 'rgba(18,122,143,0.94)', red: 'rgba(196,40,74,0.94)', gold: 'rgba(176,112,0,0.95)', green: 'rgba(26,127,75,0.95)', violet: 'rgba(85,45,188,0.94)' };
function drawOverlay(t, shot) {
  og.clearRect(0, 0, W, H); TEXTLOG = []; const id = shot.id;
  const v = og.createRadialGradient(540, 1060, 520, 540, 1060, 1250); v.addColorStop(0, 'rgba(4,5,26,0)'); v.addColorStop(1, 'rgba(4,5,26,0.45)'); og.fillStyle = v; og.fillRect(0, 0, W, H);
  if (id === 'S1') small('illustration · Suzhou fire-station test, 25 Nov 2026', 1);
  if (id === 'S2') { big('≈ 1,000 °C · 10 min', 1370, prog(t, E.labTest, E.labTest + 0.25), C.red, { size: 74 }); small('HIT Suzhou institute + Longjia Aerospace Materials', prog(t, 3.5, 3.8)); }
  if (id === 'S3') big('Li-ion danger ≈ 200 °C', 1370, prog(t, E.labBat, E.labBat + 0.25), C.red, { size: 68 });
  if (id === 'S4') { big('a 6 mm suit', 1370, prog(t, E.lab6, E.lab6 + 0.25), C.teal, { size: 80 }); small('adapted from Long March 5 thermal protection', prog(t, E.rocket, E.rocket + 0.3)); }
  if (id === 'S5') { const w = ['reflect', 'block', 'char']; const n = (t >= E.char ? 3 : t >= E.block ? 2 : t >= E.reflect ? 1 : 0); if (n) big(w.slice(0, n).join(' · '), 1370, prog(t, E.reflect, E.reflect + 0.25), C.gold, { size: 76 }); small('illustrative cross-section · layers per developers', prog(t, 15.5, 15.8)); }
  if (id === 'S6') { big('battery bay ≈ 45 °C', 1370, prog(t, E.lab45, E.lab45 + 0.25), C.green, { size: 72 }); small("motors ≈ 70 °C · developers' figures, unverified", prog(t, 19.3, 19.6)); }
  if (id === 'S7') { big("next: firefighters' gear", 1370, prog(t, E.labFF, E.labFF + 0.25), C.violet, { size: 66 }); small('first test: rubber feet caught fire → new soles', prog(t, 23.3, 23.6)); }
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && m.map !== quiltTex && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
