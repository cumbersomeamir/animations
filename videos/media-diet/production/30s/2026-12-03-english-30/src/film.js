// Media Diet · 30 s English episode 30 — "Why white pixels?" Fujifilm X-T6 (announced 2 Dec 2026): its new X-Trans CMOS 6 HR sensor uses
// "highly sensitive white pixels" as phase-detection (focus) pixels, sensitive to red and blue as well as green (the X-T5's focus pixels
// were green), so phase-detection AF works "one stop darker" — half the light (Fujifilm). Mechanism: a colour filter absorbs the colours
// it does not pass; a clear (white) pixel keeps them. Style recipe: LAYERED TECH CUTAWAY (context/11), renderer core as english-29 (thumbnail-
// grade hook). Camera, sensor, mosaic layout, pixel stacks, lamp and threshold are generic illustrations (no Fujifilm artwork or logos).
// Frame-zero candidates: B = sensor + loupe (exported, default) / ?hook=A = macro mosaic (rejected). Deterministic: window.render(f).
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
const HOOKV = new URLSearchParams(location.search).get('hook') || 'B';   // frame-zero candidates: B (sensor + loupe) = exported winner; A (macro mosaic) rejected
const fill = new THREE.DirectionalLight('#dfe6ff', 0.9); fill.position.set(4, 6, 9); scene.add(fill);
const KEY0 = key.intensity, RIM0 = rim.intensity, FILL0 = fill.intensity;
const COL = { R: '#ff4d6d', G: '#3ddc84', B: '#4d8bff', W: '#ffffff' };
const glowMat = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
const G = DESK + 0.03;
const smooth = (u) => u * u * (3 - 2 * u);
const UPY = V3(0, 1, 0);

// ------------------------------------------------------------------ one pixel = well (photodiode) + colour filter + microlens (generic illustration)
function makePixel(type, s = 1) {
  const g = new THREE.Group(); g.scale.setScalar(s);
  const well = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.34), new THREE.MeshStandardMaterial({ color: '#1d2147', transparent: true, opacity: 0.62, roughness: 0.5, depthWrite: false })); well.position.y = 0.13; well.castShadow = true; g.add(well);
  const fillM = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1, 0.24), glowMat(COL[type], 0.9)); g.add(fillM);
  const filt = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.34), new THREE.MeshStandardMaterial({ color: COL[type], emissive: COL[type], emissiveIntensity: 0.25, roughness: 0.4, transparent: true, opacity: type === 'W' ? 0.9 : 0.95 })); filt.position.y = 0.285; filt.castShadow = true; g.add(filt);
  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#eaf6ff', transparent: true, opacity: 0.4, roughness: 0.08, metalness: 0.1 })); lens.scale.y = 0.55; lens.position.y = 0.31; g.add(lens);
  well.renderOrder = 1; fillM.renderOrder = 3; filt.renderOrder = 2; lens.renderOrder = 4;   // fixed draw order: the glow inside a well never sorts behind its translucent wall
  const px = { g, well, fillM, filt, lens, type, level: 0 };
  setLevel(px, 0); return px;
}
function setLevel(px, h) { px.level = h; const hh = Math.max(0.002, 0.22 * clamp(h, 0, 1.2)); px.fillM.scale.y = hh; px.fillM.position.y = 0.02 + hh / 2; px.fillM.visible = h > 0.005; }

// ------------------------------------------------------------------ macro mosaic: X-Trans-like 6×6 colour pattern, two green sites replaced by white focus pixels (illustrative layout)
const PAT = ['GBGGRG', 'RGRBGB', 'GBWGRG', 'GRGGBG', 'BGBRGR', 'GRGWBG'];
const PITCH = 0.38, MZ = 2.4;
const mos = new THREE.Group(); mos.position.set(0, G, MZ); scene.add(mos);
const PIX = [];
PAT.forEach((row, r) => [...row].forEach((t, c) => { const p = makePixel(t); p.g.position.set((c - 2.5) * PITCH, 0, (r - 2.5) * PITCH); p.home = p.g.position.clone(); p.r = r; p.c = c; mos.add(p.g); PIX.push(p); }));
{ const base = card(6 * PITCH + 0.2, 0.03, 6 * PITCH + 0.2, '#11142e', P.lav); base.position.y = -0.015; mos.add(base); }
const pixAt = (c, r) => PIX.find((p) => p.c === c && p.r === r);
const WPIX = [pixAt(2, 2), pixAt(3, 5)], GSEL = pixAt(3, 3), GOLD_AF = pixAt(2, 2);   // GSEL: the green pixel used for the filter demo
const afTag = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 8, 4), glowMat('#ffd23f', 0)); afTag.rotation.set(-Math.PI / 2, 0, Math.PI / 4); scene.add(afTag);   // square "AF" marker around a focus pixel
const wHalo = WPIX.map(() => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.3, 32), glowMat('#ffffff', 0)); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });

// ------------------------------------------------------------------ light rays (white beam splitting into R, G, B)
const beam = (r, col) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 10, 1, true), glowMat(col, 0.9)); m.visible = false; scene.add(m); return m; };
const RAYS = Array.from({ length: 60 }, (_, i) => beam(0.011, '#ffffff'));
const FLASH = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), glowMat('#ffffff', 0)); m.visible = false; scene.add(m); return m; });
let rayN = 0, flashN = 0;
function resetRays() { RAYS.forEach((m) => (m.visible = false)); FLASH.forEach((m) => (m.visible = false)); rayN = 0; flashN = 0; }
function ray(a, b, col, op = 0.9, w = 1) { if (rayN >= RAYS.length || op <= 0.01) return; const m = RAYS[rayN++]; const d = b.clone().sub(a); const L = d.length(); if (L < 1e-4) return;
  m.visible = true; m.material.color.set(col); m.material.opacity = op; m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UPY, d.normalize()); m.scale.set(w, L, w); }
function flash(p, col, a) { if (flashN >= FLASH.length || a <= 0.01) return; const m = FLASH[flashN++]; m.visible = true; m.position.copy(p); m.material.color.set(col); m.material.opacity = a; m.scale.setScalar(1.2 + 1.5 * a); }
// light falling onto pixel px: white beam from above, splitting into R/G/B just above the lens; blocked colours stop at the filter
function illuminate(px, t, k = 1, beamW = 1, from = null) { if (k <= 0.01) return; px.g.updateMatrixWorld(true); const s = px.g.getWorldScale(tmpS).x;
  const top = from ? from.clone() : px.g.localToWorld(V3(0, 1.6, 0)), split = px.g.localToWorld(V3(0, 0.62, 0)), filt = px.g.localToWorld(V3(0, 0.31, 0)), bot = px.g.localToWorld(V3(0, 0.04, 0));
  ray(top, split, '#ffffff', 0.85 * k, 2.6 * beamW * s);
  [['R', -0.07], ['G', 0], ['B', 0.07]].forEach(([c, dx]) => { const f = px.g.localToWorld(V3(dx, 0.31, 0)); ray(split, f, COL[c], 0.95 * k, 1.1 * s);
    const pass = px.type === 'W' || px.type === c;
    if (pass) ray(f, px.g.localToWorld(V3(dx * 0.6, 0.04, 0)), COL[c], 0.85 * k, 1.1 * s); else flash(f.clone().add(V3(0, 0.02 * s, 0)), COL[c], k * (0.55 + 0.35 * Math.sin(t * 17 + dx * 40))); }); }
const tmpS = new THREE.Vector3();

// ------------------------------------------------------------------ generic mirrorless camera body (no logos), lens removed, sensor visible
const camG = new THREE.Group(); scene.add(camG); camG.position.set(0, G, -2.2);
const SENSOR_TEX = (big) => canvasTex(big ? 1536 : 768, big ? 1024 : 512, (g, w, h) => { const n = big ? 54 : 48, pw = w / n, ph = pw; g.fillStyle = '#0c0e22'; g.fillRect(0, 0, w, h);
  for (let y = 0; y * ph < h; y++) for (let x = 0; x < n; x++) { const t = PAT[y % 6][x % 6]; g.fillStyle = t === 'W' ? '#ffffff' : t === 'R' ? '#d8435f' : t === 'G' ? '#2fb070' : '#3d6fd8'; g.globalAlpha = t === 'W' ? 1 : 0.78; g.fillRect(x * pw + 1.5, y * ph + 1.5, pw - 3, ph - 3); } g.globalAlpha = 1; });
{ const dark = paper('#2a2d3a'), silver = new THREE.MeshStandardMaterial({ color: '#c9ccd6', metalness: 0.85, roughness: 0.3 });
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.7, 1.0, 0.55, 3, 0.07), dark); body.position.y = 0.55; body.castShadow = true; camG.add(body);
  const grip = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.92, 0.78, 3, 0.12), paper('#20222c')); grip.position.set(-0.66, 0.53, 0.06); grip.castShadow = true; camG.add(grip);
  const hump = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.32, 0.5, 2, 0.05), dark); hump.position.set(0.1, 1.15, -0.02); hump.castShadow = true; camG.add(hump);
  [[-0.5, 0.15], [0.62, 0.13], [0.42, 0.1]].forEach(([x, r]) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.09, 24), silver); d.position.set(x, 1.1, 0.02); d.castShadow = true; camG.add(d); });
  const mount = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 12, 48), silver); mount.position.set(0.1, 0.55, 0.285); camG.add(mount);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.33, 48), paper('#07081a')); hole.position.set(0.1, 0.55, 0.279); camG.add(hole);
  const sensor = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.24), new THREE.MeshStandardMaterial({ map: SENSOR_TEX(false), emissive: '#ffffff', emissiveMap: SENSOR_TEX(false), emissiveIntensity: 0.35, roughness: 0.3 })); sensor.position.set(0.1, 0.55, 0.284); camG.add(sensor); camG.userData.sensor = sensor; }
const sensRing = new THREE.Mesh(new THREE.RingGeometry(0.018, 0.026, 32), glowMat('#ffd23f', 0)); scene.add(sensRing);
const lcdCanvas = (locked) => canvasTex(640, 420, (g, w, h) => { g.fillStyle = '#141625'; g.fillRect(0, 0, w, h); const gr = g.createRadialGradient(w * 0.55, h * 0.45, 20, w * 0.55, h * 0.45, 260); gr.addColorStop(0, '#5a4a6a'); gr.addColorStop(1, '#141625'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c9a26b'; g.beginPath(); g.moveTo(w * 0.5, h * 0.82); g.lineTo(w * 0.47, h * 0.5); g.quadraticCurveTo(w * 0.55, h * 0.38, w * 0.63, h * 0.5); g.lineTo(w * 0.6, h * 0.82); g.closePath(); g.fill();
  g.fillStyle = '#e46a8a'; [[0.5, 0.3], [0.58, 0.26], [0.64, 0.33]].forEach(([x, y]) => { g.beginPath(); g.arc(w * x, h * y, 22, 0, Math.PI * 2); g.fill(); });
  g.strokeStyle = locked ? '#3ddc84' : '#ffffff'; g.lineWidth = locked ? 9 : 5; if (!locked) g.setLineDash([18, 12]); g.strokeRect(w * 0.43, h * 0.18, w * 0.27, h * 0.42); g.setLineDash([]);
  if (locked) { g.fillStyle = '#3ddc84'; g.beginPath(); g.arc(w * 0.12, h * 0.12, 16, 0, Math.PI * 2); g.fill(); } });
const LCD_HUNT = lcdCanvas(false), LCD_LOCK = lcdCanvas(true);
const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.64), new THREE.MeshBasicMaterial({ map: LCD_HUNT })); lcd.position.set(0.12, 0.52, -0.281); lcd.rotation.y = Math.PI; camG.add(lcd);
// dim-room subject in front of the camera (paper vase with flowers) + a small warm lamp
const subj = new THREE.Group(); scene.add(subj); subj.position.set(0.1, G, 0.4);
{ const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.6, 24), paper('#c9a26b')); vase.position.y = 0.3; vase.castShadow = true; subj.add(vase);
  [[-0.1, 0.95, 0], [0.12, 1.02, 0.05], [0.0, 1.12, -0.06]].forEach(([x, y, z]) => { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, y - 0.5, 6), paper('#3fae6a')); st.position.set(x / 2, 0.5 + (y - 0.5) / 2, z / 2); subj.add(st); const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), paper('#e46a8a')); f.position.set(x, y, z); f.castShadow = true; subj.add(f); }); }
const roomLamp = new THREE.PointLight('#ffb36b', 0, 4, 2); roomLamp.position.set(0.9, G + 1.3, 0.8); scene.add(roomLamp);

// ------------------------------------------------------------------ candidate B: the whole sensor isolated, with a loupe on the white pixels
const bigSensor = new THREE.Group(); scene.add(bigSensor); bigSensor.position.set(-5, G + 1.15, 0);
{ const pkg = new THREE.Mesh(new RoundedBoxGeometry(2.3, 1.7, 0.1, 2, 0.03), paper('#16182c')); pkg.castShadow = true; bigSensor.add(pkg);
  const pads = canvasTex(1024, 760, (g, w, h) => { g.fillStyle = '#16182c'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9a93a'; for (let k = 0; k < 30; k++) { g.fillRect(30 + k * 32, 14, 16, 34); g.fillRect(30 + k * 32, h - 48, 16, 34); } });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.7), new THREE.MeshStandardMaterial({ map: pads, roughness: 0.6 })); face.position.z = 0.051; bigSensor.add(face);
  const die = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.27), new THREE.MeshStandardMaterial({ map: SENSOR_TEX(true), emissive: '#ffffff', emissiveMap: SENSOR_TEX(true), emissiveIntensity: 0.5, roughness: 0.25 })); die.position.z = 0.053; bigSensor.add(die);
  const loupeTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#0c0e22'; g.fillRect(0, 0, w, h); const n = 4, s = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const t = PAT[(y + 1) % 6][(x + 1) % 6]; g.fillStyle = t === 'W' ? '#ffffff' : t === 'R' ? '#ff4d6d' : t === 'G' ? '#3ddc84' : '#4d8bff'; g.fillRect(x * s + 10, y * s + 10, s - 20, s - 20); } });
  const loupe = new THREE.Group(); loupe.position.set(0.55, -0.15, 0.45); bigSensor.add(loupe); bigSensor.userData.loupe = loupe;
  const wGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.27), glowMat('#ffffff', 0)); wGlow.position.set(-0.145, 0.145, 0.012); loupe.add(wGlow); bigSensor.userData.wGlow = wGlow;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.58, 48), new THREE.MeshBasicMaterial({ map: loupeTex })); loupe.add(disc);
  const rim2 = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.05, 12, 64), new THREE.MeshStandardMaterial({ color: '#c9ccd6', metalness: 0.8, roughness: 0.3 })); loupe.add(rim2);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.7, 12), paper('#2a2d3a')); handle.position.set(0.55, -0.55, 0); handle.rotation.z = Math.PI / 4; loupe.add(handle); }

// ------------------------------------------------------------------ proof lab: a green and a white focus pixel under one lamp, with the AF threshold
const lab = new THREE.Group(); scene.add(lab); lab.position.set(4.2, G, 0);
const pG = makePixel('G', 2.4), pW = makePixel('W', 2.4); pG.g.position.set(-0.6, 0, 0); pW.g.position.set(0.6, 0, 0); lab.add(pG.g, pW.g);
{ const base = card(2.4, 0.03, 1.2, '#11142e', P.lav); base.position.y = -0.015; lab.add(base); }
const lampG = new THREE.Group(); lab.add(lampG); lampG.position.set(0, 2.25, 0);
{ const shade = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.42, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#ffd23f', side: THREE.DoubleSide, roughness: 0.6 })); shade.position.y = 0.05; lampG.add(shade);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.2, 6), paper('#2a2d3a')); cord.position.y = 0.85; lampG.add(cord); }
const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), new THREE.MeshBasicMaterial({ color: '#fff4d6' })); bulb.position.set(0, 2.12, 0); lab.add(bulb);
const thr = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.012, 0.012), glowMat('#ff8a3d', 0.95)); lab.add(thr);   // AF threshold line across both wells
const thrLab = label(['AF needs this much'], 'rgba(176,80,0,0.92)', 0.62, '#ffffff', 520);
const okW = label(['✓ focuses'], 'rgba(26,127,75,0.95)', 0.5, '#ffffff', 360), noG = label(['✗ hunts'], 'rgba(196,40,74,0.95)', 0.44, '#ffffff', 320);

// ------------------------------------------------------------------ CTA sign (Media Diet identity only)
const sign = new THREE.Group(); scene.add(sign);
{ const tex = canvasTex(1024, 300, (g) => { g.fillStyle = '#efecff'; g.fillRect(0, 0, 1024, 300); g.drawImage(iconImg, 40, 40, 220, 220); g.fillStyle = P.ink; g.font = '700 118px "Space Grotesk"'; g.textBaseline = 'middle'; g.fillText('Media Diet', 300, 158); });
  const face = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.76, 0.03), [paper(P.white), paper(P.white), paper(P.white), paper(P.white), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), paper('#cfc8ff')]);
  face.position.y = 0.38; face.castShadow = true; const hinge = new THREE.Group(); hinge.add(face); sign.add(hinge); sign.userData.hinge = hinge;
  const foot2 = card(2.6, 0.03, 0.5, '#cfc8ff', P.white); foot2.position.set(0, 0.015, 0.2); sign.add(foot2); }
sign.position.set(0, DESK + 0.02, 4.9);

// ------------------------------------------------------------------ camera shots
const SH = (pos, look, fov, focus) => ({ pos, look, fov, focus: focus ?? pos.distanceTo(look) });
const L3 = (a, b, u) => V3(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
const U = (id, t) => prog(t, sh(id).in, sh(id).out, (x) => x);
const wp = (px, y = 0.2) => { px.g.updateMatrixWorld(true); return px.g.localToWorld(V3(0, y, 0)); };
const SHOTS = {
  S1: (t) => { const u = U('S1', t); if (HOOKV === 'B') return SH(L3([-4.55, G + 1.7, 5.6], [-4.57, G + 1.65, 5.4], u), V3(-4.78, G + 1.05, 0), 40);
    return SH(L3([0.3, G + 4.0, MZ + 4.0], [0.28, G + 3.85, MZ + 3.85], u), V3(0, G + 0.35, MZ + 0.12), 40); },
  S2: (t) => { const u = smooth(U('S2', t)); return SH(L3([0.75, G + 1.15, 1.3], [0.12, G + 0.57, -1.3], u), L3([0.1, G + 0.55, -2.2], [0.1, G + 0.55, -1.92], u), lerp(40, 34, u)); },
  S3: (t) => { const u = U('S3', t); return SH(L3([0.4, G + 2.6, MZ + 2.8], [0.35, G + 2.45, MZ + 2.6], u), V3(0, G + 0.15, MZ + 0.05), 40); },
  S4: (t) => { const u = U('S4', t); const c = wp(GSEL, 0.4); return SH(L3([c.x + 0.75, c.y + 0.55, c.z + 2.0], [c.x + 0.7, c.y + 0.5, c.z + 1.85], u), c, 40); },
  S5: (t) => { const u = U('S5', t); const c = wp(GOLD_AF, 0.3); return SH(L3([c.x + 0.7, c.y + 0.75, c.z + 1.5], [c.x + 0.65, c.y + 0.7, c.z + 1.4], u), c, 40); },
  S6: (t) => { const u = U('S6', t); const c = wp(WPIX[0], 0.45); return SH(L3([c.x - 0.5, c.y + 0.5, c.z + 1.45], [c.x - 0.45, c.y + 0.45, c.z + 1.3], u), c, 40); },
  S7: (t) => { const u = U('S7', t); return SH(L3([4.35, G + 2.1, 5.6], [4.32, G + 2.05, 5.3], u), V3(4.2, G + 1.0, 0), 40); },
  S8: (t) => { const u = U('S8', t); return SH(L3([1.35, G + 1.85, -5.0], [1.25, G + 1.75, -4.75], u), V3(0.12, G + 0.62, -2.4), 40); },
  S9: (t) => { const u = U('S9', t); return SH(L3([0.3, 1.75, 10.5], [0.25, 1.95, 10.9], u), L3([0, 0.85, 4.2], [0, 0.9, 4.15], u), 42); },
};

// ------------------------------------------------------------------ per-frame update
const VIS = (objs, on) => objs.forEach((o) => (o.visible = on));
function baseLevels(t) { PIX.forEach((p) => { setLevel(p, p.type === 'W' ? 0.95 : 0.4); p.filt.material.emissiveIntensity = p.type === 'W' ? 0.6 : 0.25; p.g.position.copy(p.home); p.filt.position.y = 0.285; p.filt.visible = true; }); }
function update(t) {
  const shot = TL.shots.find((s) => t >= s.in && t < s.out) || TL.shots[TL.shots.length - 1]; const id = shot.id;
  const cam = SHOTS[id](t); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.lookAt(cam.look); camera.updateMatrixWorld(true);
  const isB = id === 'S1' && HOOKV === 'B';
  VIS([mos], ['S1', 'S3', 'S4', 'S5', 'S6'].includes(id) && !isB); VIS([camG, subj], ['S2', 'S8'].includes(id)); VIS([bigSensor], isB); VIS([lab, okW, noG, thrLab], id === 'S7'); VIS([sign], id === 'S9');
  resetRays(); afTag.material.opacity = 0; wHalo.forEach((h) => (h.material.opacity = 0)); sensRing.material.opacity = 0; roomLamp.intensity = 0;
  key.intensity = KEY0; rim.intensity = RIM0; fill.intensity = FILL0; baseLevels(t);
  if (id === 'S1' && !isB) {   // hook: light falls on the mosaic; white pixels blaze
    PIX.forEach((p, i) => { const fl = 0.04 * Math.sin(t * 6 + i); setLevel(p, (p.type === 'W' ? 1.08 : 0.3) + fl); p.filt.material.emissiveIntensity = p.type === 'W' ? 1.1 : 0.18; });
    WPIX.forEach((p, i) => { illuminate(p, t, 1, 1.8); const c = wp(p, 0.33); wHalo[i].position.set(c.x, c.y + 0.004, c.z); wHalo[i].material.opacity = 0.55 + 0.15 * Math.sin(t * 5 + i); });
    key.intensity = KEY0 * 0.75; }
  if (isB) { key.intensity = KEY0 * 0.9; const lp = bigSensor.userData.loupe; lp.position.set(0.55, -0.15 + 0.03 * Math.sin(t * 2.2), 0.45); lp.rotation.z = 0.03 * Math.sin(t * 1.7); bigSensor.userData.wGlow.material.opacity = 0.35 + 0.25 * Math.sin(t * 5); }
  if (id === 'S2') { const k = prog(t, E.sensor - 0.2, E.sensor + 0.4); camG.userData.sensor.material.emissiveIntensity = 0.35 + 0.5 * k;
    camG.updateMatrixWorld(true); const c = camG.userData.sensor.localToWorld(V3(-0.04, 0.03, 0.004)); sensRing.position.copy(c); sensRing.quaternion.copy(camera.quaternion); sensRing.material.opacity = 0.95 * k; sensRing.scale.setScalar(1 + 0.4 * Math.sin(t * 6) * k); }
  if (id === 'S3') {   // filters drop onto the wells, colour by colour, in time with "red, green or blue"
    PIX.forEach((p) => { const t0 = p.type === 'R' ? E.red : p.type === 'B' ? E.blue : p.type === 'G' ? E.green : E.blue + 0.25; const k = prog(t, t0 - 0.35 - 0.04 * ((p.c + p.r) % 3), t0 + 0.05, outBack);
      p.filt.position.y = 0.285 + 0.9 * (1 - clamp(k, 0, 1.2)); p.filt.visible = k > 0.01 || t > t0; setLevel(p, k > 0.98 ? (p.type === 'W' ? 0.95 : 0.4) : 0); }); }
  if (id === 'S4') { illuminate(GSEL, t, 1, 1.4); setLevel(GSEL, 0.12 + 0.3 * prog(t, sh('S4').in, sh('S4').out)); }
  if (id === 'S5') {   // show the old focus pixel as green: temporarily recolour one focus site green
    const p = WPIX[0]; p.filt.material.color.set(COL.G); p.filt.material.emissive.set(COL.G); p.fillM.material.color.set(COL.G); setLevel(p, 0.18 + 0.27 * prog(t, sh('S5').in + 0.2, sh('S5').out));
    illuminate({ ...p, type: 'G' }, t, 1, 1.4); const c = wp(p, 0.335); afTag.position.set(c.x, c.y, c.z); afTag.material.opacity = 0.95 * prog(t, E.oldpix - 0.2, E.oldpix + 0.2); }
  else { const p = WPIX[0]; p.filt.material.color.set(COL.W); p.filt.material.emissive.set(COL.W); p.fillM.material.color.set(COL.W); }
  if (id === 'S6') { const p = WPIX[0]; illuminate(p, t, 1, 1.4); setLevel(p, 0.2 + 0.9 * prog(t, sh('S6').in + 0.2, sh('S6').out - 0.4)); const c = wp(p, 0.335); afTag.position.set(c.x, c.y, c.z); afTag.material.opacity = 0.95;
    wHalo[0].position.set(c.x, c.y + 0.004, c.z); wHalo[0].material.opacity = 0.5 * prog(t, E.white, E.white + 0.4); }
  if (id === 'S7') { const dim = 1 - 0.5 * prog(t, E.onestop - 0.25, E.onestop + 0.55);   // the lamp drops to half the light ("one stop")
    bulb.material.color.setRGB(1, 0.96, 0.84).multiplyScalar(0.35 + 0.65 * dim); bulb.scale.setScalar(0.7 + 0.3 * dim); lab.updateMatrixWorld(true); const bw = bulb.getWorldPosition(V3(0, 0, 0));
    key.intensity = KEY0 * (0.45 + 0.55 * dim); rim.intensity = RIM0 * (0.5 + 0.5 * dim); fill.intensity = FILL0 * (0.5 + 0.5 * dim);
    const lvG = 0.55 * dim, lvW = 1.1 * dim; setLevel(pG, lvG); setLevel(pW, lvW); illuminate(pG, t, dim, 0.6, bw); illuminate(pW, t, dim, 0.6, bw);
    thr.position.set(0, 0.02 * 2.4 + 0.22 * 0.42 * 2.4, 0.42); thr.visible = true;
    const tp = lab.localToWorld(V3(0, thr.position.y + 0.16, 0.5)); showLabel(thrLab, tp, prog(t, 18.9, 19.3) * (1 - prog(t, E.onestop + 0.4, E.onestop + 0.6)));
    const res = prog(t, E.onestop + 0.55, E.onestop + 0.85); showLabel(okW, lab.localToWorld(V3(0.6, 1.35, 0.3)), res); showLabel(noG, lab.localToWorld(V3(-0.6, 1.35, 0.3)), res); }
  if (id === 'S8') { key.intensity = KEY0 * 0.32; rim.intensity = RIM0 * 0.6; fill.intensity = FILL0 * 0.3; roomLamp.intensity = 2.2;
    const locked = t >= E.lock; lcd.material.map = locked ? LCD_LOCK : LCD_HUNT; lcd.position.x = 0.12 + (locked ? 0 : 0.006 * Math.sin(t * 23)); }
  bokeh.uniforms.focus.value = cam.focus; bokeh.uniforms.aperture.value = id === 'S1' ? 0.0016 : 0.0009; bokeh.uniforms.maxblur.value = 0.007;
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
  if (id === 'S1') small('illustration · Fujifilm X-T6 sensor, announced 2 Dec 2026', 1);
  if (id === 'S2') { big('X-T6: white focus pixels', 1370, prog(t, E.sensor, E.sensor + 0.25), C.violet, { size: 70 }); small('Fujifilm · announced 2 Dec 2026 · illustration', prog(t, 2.1, 2.4)); }
  if (id === 'S3') big('a color filter on every pixel', 1370, prog(t, E.wears, E.wears + 0.25), C.violet, { size: 64 });
  if (id === 'S4') big('green filter: red + blue blocked', 1370, prog(t, E.throws, E.throws + 0.25), C.red, { size: 62 });
  if (id === 'S5') big('X-T5 focus pixels: green', 1370, prog(t, E.oldpix, E.oldpix + 0.25), C.green, { size: 68 });
  if (id === 'S6') big('X-T6 focus pixels: white', 1370, prog(t, E.white, E.white + 0.25), C.teal, { size: 68 });
  if (id === 'S7') { big('1 stop darker = ½ the light', 1370, prog(t, E.onestop, E.onestop + 0.25), C.amber, { size: 66 }); small('Fujifilm: phase-detection AF works 1 EV darker · illustration', prog(t, 18.7, 19.0)); }
  if (id === 'S8') big('focus locked', 1370, prog(t, E.lock, E.lock + 0.25), C.green, { size: 74 });
  captions(t);
}

scene.traverse((o) => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; ms.forEach((m) => { if (m.isMeshStandardMaterial && m.map && m.map !== grain && !m.emissiveMap && m.emissiveIntensity > 0 && m.emissive.getHex() === 0xffffff) { m.emissiveMap = m.map; m.emissiveIntensity = Math.max(m.emissiveIntensity, 0.25); m.needsUpdate = true; } }); });
window.renderThumb = async () => { await window.render(0); return TEXTLOG; };   // thumbnail = frame 0
window.render = async (f) => { const t = f / FPS; const shot = update(t); composer.render(); drawOverlay(t, shot); return t; };
window.TEXTS = () => TEXTLOG;
window.__ready = true;
