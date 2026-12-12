// Werbens · 30 s English-36 — "WHICH IS HER?" (Dove Real Beauty Sketches, 2013: an FBI-trained forensic artist drew women he
// couldn't see — sketch one from each woman's own description, sketch two from a stranger she had met briefly; per Dove's release,
// most of the strangers' sketches were more beautiful, happier and frequently more accurate; per AFP, May 2013, Unilever said the film
// had been seen more than 114 million times — Dove press release, PR Newswire, 16 April 2013; AFP via phys.org, 20 May 2013), in the
// accepted 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-12). Original
// generic props and an invented illustrated face; no Dove logo, wordmark, campaign art, real person or real sketch.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "WHICH IS HER? UNSEEN HERSELF A STRANGER MORE BEAUTIFUL OFTEN ACCURATE 114,000,000+ COMPARE DOVE · 2013 UNILEVER · MAY 2013 ! 0123456789")));
const WJ = await (await fetch("/src/words.json")).json();
// brand tokens measured on app.werbens.com (context/17, re-checked 2026-11-15); C3 = lit 3D bases (pre-compensated for ACES
// under this lighting; rendered values measured in QA)
const C = { teal: "#316879", mint: "#7FE7DC", teal2: "#5CE0D2", ink: "#0F172A", mintw: "#F0FDFA", navy: "#0B1120", slate: "#64748B" };
const C3 = { teal: "#2A6273", mint: "#45C9BC", mintw: "#EEF9F7", floor: "#0C1526", ink: "#101A2E", navyLiquid: "#0B1120" };

// ------------------------------------------------------------------ renderer + studio (accepted setup; dark app.werbens.com theme)
const canvas = $("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.localClippingEnabled = true;
const scene = new THREE.Scene(); scene.background = new THREE.Color(C.navy); scene.fog = new THREE.Fog(C.navy, 2.2, 6.0);
const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.22;
const camera = new THREE.PerspectiveCamera(38, W / H, 0.03, 60);
{ const g = new THREE.PlaneGeometry(40, 30, 1, 120); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const z = p.getZ(i); if (z < -2.5) { const d = -2.5 - z; p.setY(i, d * d * 0.32); p.setZ(i, -2.5 - d * 0.75); } }
  g.computeVertexNormals(); const floor = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: C3.floor, roughness: 0.92, metalness: 0 })); floor.receiveShadow = true; scene.add(floor); }
scene.add(new THREE.HemisphereLight("#B4D6E2", "#0B1120", 0.36));
const key_ = new THREE.SpotLight("#FFFFFF", 11, 0, 0.62, 0.9, 2); key_.castShadow = true; key_.shadow.mapSize.set(2048, 2048); key_.shadow.radius = 5; key_.shadow.bias = -0.0004; key_.shadow.normalBias = 0.02; key_.shadow.camera.near = 0.5; key_.shadow.camera.far = 8; scene.add(key_, key_.target);
const hero = new THREE.SpotLight("#F4FFFD", 0, 0, 0.24, 0.85, 2); hero.castShadow = true; hero.shadow.mapSize.set(1024, 1024); hero.shadow.radius = 4; hero.shadow.bias = -0.0004; hero.shadow.camera.near = 0.3; hero.shadow.camera.far = 5; scene.add(hero, hero.target);
const heroC = new THREE.SpotLight("#F4FFFD", 0, 0, 0.26, 0.8, 2); scene.add(heroC, heroC.target);
const rim = new THREE.DirectionalLight(C.mint, 1.6); rim.position.set(0.5, 1.3, -2.2); scene.add(rim);

const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12, ...o });
const SHADOW_TEX = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d"); const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128); grd.addColorStop(0, "rgba(2,6,14,0.95)"); grd.addColorStop(0.45, "rgba(2,6,14,0.5)"); grd.addColorStop(1, "rgba(2,6,14,0)"); g.fillStyle = grd; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(cv); })();
function contactShadow() { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: SHADOW_TEX, transparent: true, depthWrite: false, opacity: 0.6 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.002; m.renderOrder = 1; scene.add(m); return m; }
function placeShadow(sh, x, z, h, rx, rz = rx, op = 1) { const s = 1 + h * 0.9; sh.position.set(x, 0.002, z); sh.scale.set(rx * 2.7 * s, rz * 2.7 * s, 1); sh.material.opacity = (op * 0.7) / (1 + h * 2.4); sh.visible = op > 0.01; }
function canvasTex(w, h, draw) { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const fitText = (k, txt, font, maxW, px) => { let s = px; k.font = `${s}px ${font}`; while (k.measureText(txt).width > maxW && s > 10) { s -= 2; k.font = `${s}px ${font}`; } };
const GLOW_TEX = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d"); const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128); grd.addColorStop(0, "rgba(127,231,220,0.85)"); grd.addColorStop(0.35, "rgba(92,224,210,0.35)"); grd.addColorStop(1, "rgba(92,224,210,0)"); g.fillStyle = grd; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------ props (illustration): an ORIGINAL sketch-studio set — two easels with
// paper boards on which two pencil portraits of the SAME generic, invented woman are drawn stroke by stroke (sketch 1 from her own
// description: heavier, wider, frowning; sketch 2 from a stranger's: lighter, softer, smiling); a pencil standing in for the artist; a
// pleated curtain on a rail with a stool behind it; small "pawn" people (the woman, a stranger, a viewer); description bubbles with
// doodled faces (no invented quotes); number badges, a ≠ sign, a quick clock, sparkles, a check, a field of phone screens, a "!" claim
// burst and compare arrows. No Dove logo, wordmark, campaign art, real person or real sketch. Palette: app.werbens.com (navy / teal /
// mint / white); the paper off-white, the graphite in the app's ink navy.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  wood: mat("#E6D9BF", { roughness: 0.7, clearcoat: 0.1 }), graphite: mat("#2B3342", { roughness: 0.35, metalness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const SPH = new THREE.SphereGeometry(1, 48, 32);
const ellip = (m, sx, sy, sz, x, y, z) => { const o = mesh(SPH, m, x, y, z); o.scale.set(sx, sy, sz); return o; };
const rod = (a, b, r, m) => { const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return o; };
const glyph = (k, txt, x, y, px, col) => { k.fillStyle = col; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, x, y); };

// --- the two portraits: one invented face (same hair, side parting, shoulders), two descriptions. Strokes are polylines in a 512×640
// design space (Catmull-Rom smoothed); each sketch is revealed by drawn length, so the pencil tip is always at the end of the line.
const crSpline = (P, n = 10) => { if (P.length < 3) return P; const o = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
  for (let s = 0; s < n; s++) { const u = s / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3))); } }
  o.push(P.at(-1)); return o; };
const mir = (P) => P.map(([x, y]) => [512 - x, y]);
const zig = (x0, y0, x1, y1, n, dx, dy) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u); o.push(i % 2 ? [x + dx, y + dy] : [x, y]); } return o; }; // quick hatching
const ring = (cx, cy, rx, ry, a0 = 0, a1 = 2 * Math.PI, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
function portrait(self) {
  const S = [], C_ = self ? 1 : 0.82, HA = self ? 0.8 : 0.55; // contour weight, hair-strand darkness
  const add = (P, w, a, smooth = true) => S.push({ pts: smooth ? crSpline(P) : P, w, a });
  const hatch = (x0, y0, x1, y1, n, dx, dy, w, a) => { for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0, x = lerp(x0, x1, u), y = lerp(y0, y1, u); S.push({ pts: [[x, y], [x + dx, y + dy]], w, a }); } };
  // hair: one rounded outer silhouette over the crown, a side parting with a swept fringe, flowing strands
  add([[138, 508], [150, 440], [146, 360], [142, 262], [150, 190], [176, 140], [222, 112], [280, 112], [330, 136], [358, 186], [366, 262], [364, 350], [360, 440], [374, 508]], 4.6 * C_, 0.9);
  add([[218, 114], [200, 150], [184, 200], [176, 256]], 3.6 * C_, 0.85); add([[218, 114], [266, 128], [312, 166], [334, 214], [338, 256]], 3.6 * C_, 0.85);
  for (let i = 0; i < 4; i++) { add([[212 - i * 12, 118 + i * 2], [176 - i * 6, 168 + i * 8], [162 - i * 4, 260 + i * 10], [160 - i * 3, 380 + i * 14], [154 - i * 2, 470 + i * 8]], 2, HA * (1 - 0.12 * i));
    add([[230 + i * 22, 118 + i * 6], [300 + i * 10, 146 + i * 10], [342 - i * 2, 230 + i * 10], [350 - i * 3, 360 + i * 14], [356 - i * 2, 470 + i * 8]], 2, HA * (1 - 0.12 * i)); }
  // face outline (sketch 1 wider and heavier in the jaw)
  add(self ? [[172, 248], [168, 336], [178, 414], [212, 454], [256, 470], [300, 454], [334, 414], [344, 336], [340, 248]]
           : [[178, 248], [180, 330], [194, 400], [222, 438], [256, 452], [290, 438], [318, 400], [332, 330], [334, 248]], 5.2 * C_, 0.92);
  // brows: sketch 2 soft and lifted; sketch 1 low, flat, pinched
  const browL = self ? [[188, 282], [210, 279], [240, 287]] : [[190, 272], [206, 260], [228, 258], [242, 265]];
  add(browL, 5.4 * C_, 0.95); add(mir(browL), 5.4 * C_, 0.95);
  if (self) { add([[251, 288], [250, 300]], 2.2, 0.6, false); add([[261, 288], [262, 300]], 2.2, 0.6, false); }
  // eyes: sketch 2 open almond eyes, shaded irises, lashes; sketch 1 narrower, drooping, with dark circles
  const spiral = (cx, cy, r0, r1, turns) => Array.from({ length: 60 }, (_, i) => { const u = i / 59, a = u * turns * 2 * Math.PI, r = lerp(r0, r1, u); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  for (const sg of [-1, 1]) { const cx = 256 + sg * 40, f = (P) => (sg < 0 ? P : mir(P));
    if (self) { add(f([[194, 308], [206, 300], [218, 298], [230, 300], [239, 308]]), 3.8, 0.95); add(f([[194, 308], [208, 312], [224, 313], [239, 308]]), 2.4, 0.8);
      S.push({ pts: spiral(cx, 305, 6, 1, 2.5), w: 2.6, a: 0.95 }); add(f([[198, 322], [216, 330], [236, 322]]), 2.4, 0.75); add(f([[200, 333], [218, 340], [234, 332]]), 2, 0.55);
      hatch(...(sg < 0 ? [202, 324, 230, 326] : [282, 326, 310, 324]), 5, 4, 8, 1.6, 0.45); add(f([[233, 301], [238, 295]]), 1.8, 0.7, false); add(f([[237, 304], [243, 299]]), 1.8, 0.6, false); }
    else { add(f([[192, 302], [204, 290], [216, 286], [230, 290], [240, 301]]), 3.8, 0.95); add(f([[194, 303], [206, 309], [222, 310], [239, 302]]), 2.2, 0.75);
      S.push({ pts: spiral(cx, 298, 8.5, 1, 3.2), w: 2.8, a: 0.95 }); add(f([[198, 287], [214, 279], [236, 285]]), 1.8, 0.55);
      add(f([[228, 289], [234, 281]]), 2, 0.8, false); add(f([[234, 292], [242, 286]]), 2, 0.8, false); add(f([[238, 296], [246, 292]]), 2, 0.7, false); } }
  // nose
  if (self) { add([[248, 308], [246, 336], [244, 362]], 2.4, 0.7); add([[226, 368], [238, 378], [256, 382], [274, 378], [286, 368]], 3.8, 0.92); add([[232, 362], [227, 370], [236, 374]], 3, 0.85); add([[280, 362], [285, 370], [276, 374]], 3, 0.85); }
  else { add([[250, 304], [248, 332], [247, 356]], 2, 0.45); add([[240, 362], [249, 368], [256, 370], [263, 368], [272, 362]], 3, 0.85); }
  // mouth: sketch 2 full lips in a gentle smile; sketch 1 thin and turned down, with deep lines from the nose
  if (self) { add([[222, 428], [237, 421], [256, 419], [275, 421], [290, 428]], 4.2, 0.95); add([[230, 419], [244, 411], [256, 414], [268, 411], [282, 419]], 2.4, 0.7); add([[238, 433], [256, 437], [274, 433]], 2.4, 0.7);
    add([[230, 374], [218, 398], [216, 424]], 3, 0.85); add([[282, 374], [294, 398], [296, 424]], 3, 0.85); }
  else { add([[218, 396], [232, 400], [246, 396], [256, 399], [266, 396], [280, 400], [294, 396]], 3, 0.8); add([[218, 396], [232, 405], [256, 408], [280, 405], [294, 396]], 4.2, 0.95);
    add([[228, 410], [256, 424], [284, 410]], 2.8, 0.8); add([[214, 391], [219, 399]], 2, 0.55, false); add([[298, 391], [293, 399]], 2, 0.55, false); }
  // neck, shoulders, neckline
  const nk = self ? [[222, 462], [216, 528]] : [[228, 446], [224, 522]];
  add(nk, 4 * C_, 0.9, false); add(mir(nk), 4 * C_, 0.9, false);
  add([[nk[1][0], nk[1][1]], [170, 546], [112, 574], [76, 640]], 4.4 * C_, 0.9); add(mir([[nk[1][0], nk[1][1]], [170, 546], [112, 574], [76, 640]]), 4.4 * C_, 0.9);
  add([[204, 566], [256, 604], [308, 566]], 3.2 * C_, 0.8);
  // shading: parallel hatching. Sketch 1 heavy (outer cheeks, jaw edge, under the chin, beside the nose); sketch 2 light (under the chin)
  if (self) { hatch(182, 334, 186, 388, 7, 12, -8, 1.8, 0.42); hatch(330, 334, 326, 388, 7, -12, -8, 1.8, 0.42);
    hatch(228, 476, 286, 478, 10, -8, 26, 2, 0.55); hatch(236, 330, 238, 356, 4, -8, 4, 1.8, 0.45); hatch(276, 330, 274, 356, 4, 8, 4, 1.8, 0.45);
    add([[226, 232], [256, 228], [286, 232]], 1.8, 0.4); }
  else hatch(234, 458, 280, 460, 8, -6, 22, 1.6, 0.32);
  let L = 0; for (const s of S) { s.len = 0; for (let i = 1; i < s.pts.length; i++) s.len += Math.hypot(s.pts[i][0] - s.pts[i - 1][0], s.pts[i][1] - s.pts[i - 1][1]); s.c0 = L; L += s.len; }
  return { S, L, ink: self ? "24,32,48" : "38,48,66" };
}
const PORT = [portrait(true), portrait(false)];
// the point at drawn length d (for the pencil tip)
const tipAt = (P, d) => { d = clamp(d, 0, P.L - 0.01); const s = P.S.find((q) => d < q.c0 + q.len) || P.S.at(-1); let r = d - s.c0;
  for (let i = 1; i < s.pts.length; i++) { const a = s.pts[i - 1], b = s.pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (r <= l || i === s.pts.length - 1) { const u = l ? clamp(r / l) : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; } r -= l; } return s.pts.at(-1); };
const PAPER = (() => { const cv = document.createElement("canvas"); cv.width = 640; cv.height = 800; const k = cv.getContext("2d"); k.fillStyle = "#F1EEE6"; k.fillRect(0, 0, 640, 800);
  for (let i = 0; i < 2600; i++) { k.fillStyle = `rgba(${hash(i, 1) > 0.5 ? "120,118,110" : "255,255,255"},${0.05 + 0.06 * hash(i, 2)})`; k.fillRect(hash(i, 3) * 640, hash(i, 4) * 800, 1 + 2 * hash(i, 5), 1 + 2 * hash(i, 6)); }
  const g = k.createRadialGradient(320, 380, 200, 320, 400, 520); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(60,58,50,0.12)"); k.fillStyle = g; k.fillRect(0, 0, 640, 800); return cv; })();
// draw a portrait up to fraction p of its total line length (two jittered graphite passes per stroke)
function drawPortrait(k, P, p, sc = 1.25) {
  k.setTransform(1, 0, 0, 1, 0, 0); k.drawImage(PAPER, 0, 0, k.canvas.width, k.canvas.height); k.setTransform(sc, 0, 0, sc, 0, 0); k.lineCap = "round"; k.lineJoin = "round";
  const D = p * P.L; P.S.forEach((s, si) => { if (D <= s.c0) return; let r = D - s.c0;
    for (let pass = 0; pass < 2; pass++) { const jx = pass ? (hash(si, 7) - 0.5) * 2.4 : 0, jy = pass ? (hash(si, 8) - 0.5) * 2.4 : 0; let rem = r;
      k.strokeStyle = `rgba(${P.ink},${s.a * (pass ? 0.45 : 1)})`; k.lineWidth = s.w * (pass ? 0.55 : 1); k.beginPath(); k.moveTo(s.pts[0][0] + jx, s.pts[0][1] + jy);
      for (let i = 1; i < s.pts.length && rem > 0; i++) { const a = s.pts[i - 1], b = s.pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = l ? Math.min(1, rem / l) : 1;
        k.lineTo(lerp(a[0], b[0], u) + jx, lerp(a[1], b[1], u) + jy); rem -= l; } k.stroke(); } });
  k.setTransform(1, 0, 0, 1, 0, 0); }
const dynTex = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { k: cv.getContext("2d"), key: "" }; return t; };
const SK_TEX = [dynTex(640, 800), dynTex(640, 800)];
const setSketch = (i, p) => { const tx = SK_TEX[i], key = Math.round(p * 900); if (tx.userData.key === key) return; tx.userData.key = key; drawPortrait(tx.userData.k, PORT[i], key / 900); tx.needsUpdate = true; };

// --- the easels: A-frame of teal legs, a mint ledge, a dark board with the paper; the board group is what moves
const PW = 0.23, PH = 0.2875, BY = 0.36; // paper size, board centre height
const easels = [0, 1].map((i) => { const g = new THREE.Group(); stage.add(g);
  for (const sg of [-1, 1]) g.add(rod(v3(sg * 0.1, BY - PH / 2 - 0.02, 0.025), v3(sg * 0.14, 0, 0.075), 0.0065, M.teal));
  g.add(rod(v3(0, BY + PH / 2 + 0.03, -0.012), v3(0, 0, -0.17), 0.0065, M.teal), rod(v3(0, BY + PH / 2 - 0.01, 0.0), v3(0, BY + PH / 2 + 0.05, -0.01), 0.006, M.teal));
  g.add(box(PW + 0.05, 0.012, 0.04, M.mint, 0, BY - PH / 2 - 0.016, 0.012, 0.004));
  const b = new THREE.Group(); b.position.set(0, BY, 0); b.rotation.x = -0.06; g.add(b);
  b.add(box(PW + 0.022, PH + 0.022, 0.012, M.ink, 0, 0, -0.004, 0.003));
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: SK_TEX[i], toneMapped: false })); paper.position.z = 0.0025; paper.renderOrder = 2; b.add(paper);
  g.userData = { b, paper }; return g; });
const paperPt = (i, u, v, lift = 0) => easels[i].userData.b.localToWorld(v3((u / 512 - 0.5) * PW, (0.5 - v / 640) * PH, 0.0025 + lift));

// --- the pencil (the artist's hand): hex teal body, mint ferrule, white eraser, wood cone with a graphite point; tip at the group origin
const PENCIL = new THREE.Group(); stage.add(PENCIL);
{ const ax = new THREE.Group(); PENCIL.add(ax); // local +Y runs from the tip up the pencil
  ax.add(mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.004, 12), M.graphite, 0, 0.002, 0));
  ax.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0011, 0.02, 6), M.wood, 0, 0.012, 0));
  ax.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.1, 6), M.teal, 0, 0.072, 0));
  ax.add(mesh(new THREE.CylinderGeometry(0.0058, 0.0058, 0.012, 16), M.mint, 0, 0.128, 0));
  ax.add(mesh(new THREE.CylinderGeometry(0.0052, 0.0052, 0.01, 16), M.white, 0, 0.139, 0)); }
const PEN_DIR = v3(0.42, 0.62, 0.66).normalize(); PENCIL.quaternion.setFromUnitVectors(v3(0, 1, 0), PEN_DIR);

// --- the curtain on a rail (pleated; gathers to the right when open), the stool behind it
const CUR_W = 0.9, CUR_H = 0.36, CUR_Z = -0.22, RAIL_Y = 0.375;
const CURTAIN = new THREE.Group(); CURTAIN.position.set(CUR_W / 2, 0, CUR_Z); stage.add(CURTAIN);
{ const g = new THREE.PlaneGeometry(CUR_W, CUR_H, 180, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.011 * Math.sin((x / 0.05) * 2 * Math.PI) * (1 - 0.15 * (y / CUR_H))); }
  g.computeVertexNormals(); const c = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: "#2A6273", roughness: 0.82, side: THREE.DoubleSide })); c.position.set(-CUR_W / 2, RAIL_Y - 0.008 - CUR_H / 2, 0); c.castShadow = true; c.receiveShadow = true; CURTAIN.add(c); }
stage.add(rod(v3(-CUR_W / 2 - 0.03, RAIL_Y, CUR_Z), v3(CUR_W / 2 + 0.03, RAIL_Y, CUR_Z), 0.0045, M.mint));
for (const sg of [-1, 1]) { stage.add(rod(v3(sg * (CUR_W / 2 + 0.03), 0, CUR_Z), v3(sg * (CUR_W / 2 + 0.03), RAIL_Y + 0.01, CUR_Z), 0.006, M.teal)); stage.add(mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.008, 24), M.teal, sg * (CUR_W / 2 + 0.03), 0.004, CUR_Z)); }
const STOOL_AT = v3(0, 0, -0.6), STOOL_H = 0.09;
stage.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 32), M.mint, STOOL_AT.x, STOOL_H - 0.006, STOOL_AT.z));
for (let j = 0; j < 3; j++) { const a = (j / 3) * 2 * Math.PI; stage.add(rod(v3(STOOL_AT.x + 0.035 * Math.cos(a), STOOL_H - 0.01, STOOL_AT.z + 0.035 * Math.sin(a)), v3(STOOL_AT.x + 0.05 * Math.cos(a), 0, STOOL_AT.z + 0.05 * Math.sin(a)), 0.004, M.teal)); }

// --- people (generic pawns: bell body, round head, two dot eyes); the woman has an ink bob of hair like the sketches
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (m, head = M.white, hair = false) => { const g = new THREE.Group(); stage.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031));
  if (hair) { g.add(ellip(M.ink, 0.04, 0.026, 0.04, 0, 0.192, -0.004)); g.add(ellip(M.ink, 0.041, 0.042, 0.03, 0, 0.162, -0.017)); for (const sg of [-1, 1]) g.add(ellip(M.ink, 0.012, 0.03, 0.022, sg * 0.032, 0.16, 0.004)); }
  g.visible = false; return g; };
const woman = person(M.white, M.white, true), stranger = person(M.mint), viewer = person(M.teal);

// --- bubbles (camera-facing): description bubbles with a doodled face and scribble lines (sketch 1: frowning, slate; sketch 2: smiling, teal)
const bubbleTex = (tail, draw, edge = "rgba(49,104,121,0.55)") => canvasTex(600, 480, (k, w, h) => { k.fillStyle = "#F4FBFA"; rr(k, 8, 8, w - 16, 384, 90); k.beginPath(); const tx = tail < 0 ? 170 : w - 170;
  k.moveTo(tx - 52, 380); k.lineTo(tx + 52, 380); k.lineTo(tx + tail * 34, 474); k.closePath(); k.fill(); k.strokeStyle = edge; k.lineWidth = 6; k.beginPath(); k.roundRect(11, 11, w - 22, 378, 88); k.stroke(); draw(k, w, h); });
const doodle = (k, smile, col) => { k.strokeStyle = col; k.lineWidth = 13; k.lineCap = "round"; k.lineJoin = "round"; const cx = 170, cy = 200;
  k.beginPath(); k.ellipse(cx, cy, smile ? 92 : 104, 118, 0, 0, 2 * Math.PI); k.stroke();
  for (const sg of [-1, 1]) { k.beginPath(); if (smile) k.arc(cx + sg * 36, cy - 34, 22, 1.15 * Math.PI, 1.85 * Math.PI); else { k.moveTo(cx + sg * 62, cy - 44); k.lineTo(cx + sg * 14, cy - 30); } k.stroke();
    k.beginPath(); k.arc(cx + sg * 36, cy - 4, smile ? 10 : 6, 0, 2 * Math.PI); k.fillStyle = col; k.fill(); }
  k.beginPath(); if (smile) k.arc(cx, cy + 28, 44, 0.15 * Math.PI, 0.85 * Math.PI); else k.arc(cx, cy + 92, 40, 1.2 * Math.PI, 1.8 * Math.PI); k.stroke();
  k.lineWidth = 14; for (let j = 0; j < 3; j++) { k.beginPath(); const y = 120 + j * 74; k.moveTo(310, y); for (let x = 310; x <= 520 - j * 40; x += 10) k.lineTo(x, y + 9 * Math.sin(x / 14 + j)); k.stroke(); } };
const BUB_TEX = [bubbleTex(-1, (k) => doodle(k, false, "#56667D"), "rgba(86,102,125,0.7)"), bubbleTex(-1, (k) => doodle(k, true, "#2A9D8F"))];
const BW = 0.2, BH = 0.16;
const bubbles = BUB_TEX.map((tx) => { const p = plane(BW, BH, tx, { depthWrite: false }); p.renderOrder = 7; p.visible = false; stage.add(p); return p; });

// --- badges and signs (camera-facing planes): number badges 1 / 2, the ≠ sign, a check, a quick clock, sparkles, compare arrows, the "!" claim
const disc = (draw, ring = "#7FE7DC", fill = "#0F172A") => canvasTex(256, 256, (k, w, h) => { k.fillStyle = fill; k.beginPath(); k.arc(128, 128, 120, 0, 2 * Math.PI); k.fill();
  k.strokeStyle = ring; k.lineWidth = 12; k.beginPath(); k.arc(128, 128, 112, 0, 2 * Math.PI); k.stroke(); draw(k); });
const badges = ["1", "2"].map((n) => { const p = plane(0.06, 0.06, disc((k) => glyph(k, n, 128, 138, 170, "#F0FDFA"))); p.renderOrder = 8; p.visible = false; stage.add(p); return p; });
const NEQ = plane(0.1, 0.1, disc((k) => { k.strokeStyle = "#7FE7DC"; k.lineWidth = 20; k.lineCap = "round"; k.beginPath(); k.moveTo(70, 104); k.lineTo(186, 104); k.moveTo(70, 156); k.lineTo(186, 156); k.moveTo(160, 58); k.lineTo(96, 202); k.stroke(); }));
NEQ.renderOrder = 8; NEQ.visible = false; stage.add(NEQ);
const CHECK = plane(0.07, 0.07, disc((k) => { k.strokeStyle = "#0F172A"; k.lineWidth = 26; k.lineCap = "round"; k.lineJoin = "round"; k.beginPath(); k.moveTo(72, 132); k.lineTo(112, 172); k.lineTo(186, 90); k.stroke(); }, "#F0FDFA", "#7FE7DC"));
CHECK.renderOrder = 8; CHECK.visible = false; stage.add(CHECK);
const CLOCK = new THREE.Group(); stage.add(CLOCK); CLOCK.visible = false; // drawn at 0.07 m, shown at 1.6×
{ const f = plane(0.07, 0.07, disc((k) => { k.fillStyle = "#7FE7DC"; for (let j = 0; j < 12; j++) { const a = (j / 12) * 2 * Math.PI; k.beginPath(); k.arc(128 + 86 * Math.cos(a), 128 + 86 * Math.sin(a), j % 3 ? 5 : 9, 0, 2 * Math.PI); k.fill(); } k.beginPath(); k.arc(128, 128, 12, 0, 2 * Math.PI); k.fill(); }));
  f.renderOrder = 8; CLOCK.add(f); const hd = plane(0.005, 0.026, canvasTex(16, 64, (k) => { k.fillStyle = "#F0FDFA"; rr(k, 2, 0, 12, 64, 6); })); hd.geometry.translate(0, 0.011, 0.001); hd.renderOrder = 9; CLOCK.add(hd); CLOCK.userData.hand = hd; }
const STAR_TEX = canvasTex(128, 128, (k) => { const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(127,231,220,0.9)"); g.addColorStop(1, "rgba(127,231,220,0)");
  k.fillStyle = g; k.beginPath(); k.moveTo(64, 0); k.quadraticCurveTo(70, 58, 128, 64); k.quadraticCurveTo(70, 70, 64, 128); k.quadraticCurveTo(58, 70, 0, 64); k.quadraticCurveTo(58, 58, 64, 0); k.fill(); });
const stars = Array.from({ length: 9 }, () => { const p = plane(0.05, 0.05, STAR_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });
const sk2Glow = glowSprite(0.55, 0); stage.add(sk2Glow);
const ARROWS = plane(0.2, 0.08, canvasTex(500, 200, (k) => { k.strokeStyle = "#7FE7DC"; k.fillStyle = "#7FE7DC"; k.lineWidth = 22; k.lineCap = "round";
  const ar = (y, d) => { const x0 = d > 0 ? 70 : 430, x1 = d > 0 ? 410 : 90; k.beginPath(); k.moveTo(x0, y); k.lineTo(x1, y); k.stroke(); k.beginPath(); k.moveTo(x1 + d * 40, y); k.lineTo(x1 - d * 18, y - 40); k.lineTo(x1 - d * 18, y + 40); k.closePath(); k.fill(); };
  ar(64, 1); ar(140, -1); }), { depthWrite: false }); ARROWS.renderOrder = 8; ARROWS.visible = false; stage.add(ARROWS);
const CLAIM = plane(0.2, 0.2, canvasTex(400, 400, (k) => { k.fillStyle = "#F4FBFA"; k.beginPath(); for (let j = 0; j < 28; j++) { const a = (j / 28) * 2 * Math.PI, r = j % 2 ? 150 : 196; k.lineTo(200 + r * Math.cos(a), 200 + r * Math.sin(a)); } k.closePath(); k.fill();
  k.strokeStyle = "rgba(49,104,121,0.7)"; k.lineWidth = 8; k.stroke(); glyph(k, "!", 200, 214, 230, "#316879"); }), { depthWrite: false });
CLAIM.renderOrder = 8; CLAIM.visible = false; stage.add(CLAIM);
const puffs = Array.from({ length: 8 }, () => { const p = plane(0.04, 0.04, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });

// --- the views: a field of phones standing round the easels, each playing the two sketches; a wave lights them up
const SCREEN_TEX = (() => { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 448; const k = cv.getContext("2d"); k.fillStyle = "#7FE7DC"; rr(k, 0, 0, 256, 448, 34);
  k.fillStyle = "#13283C"; rr(k, 10, 10, 236, 428, 26);
  const sk = document.createElement("canvas"); sk.width = 320; sk.height = 400; const kk = sk.getContext("2d");
  for (let i = 0; i < 2; i++) { drawPortrait(kk, PORT[i], 1, 0.625); k.drawImage(sk, 20 + i * 112, 96, 104, 130); }
  k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(108, 266); k.lineTo(156, 294); k.lineTo(108, 322); k.closePath(); k.fill(); k.fillStyle = "rgba(240,253,250,0.35)"; rr(k, 28, 370, 200, 12, 6); k.fillStyle = "#7FE7DC"; rr(k, 28, 370, 128, 12, 6);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
const SCR = []; for (let gx = -8; gx <= 8; gx++) for (let gz = -12; gz <= 7; gz++) { const x = gx * 0.19 + (hash(gx, gz) - 0.5) * 0.07, z = gz * 0.19 + (hash(gz, gx) - 0.5) * 0.07, r = Math.hypot(x, z * 1.2);
  if (r > 2.7 || r < 0.5 || z < -1.6 || Math.abs(x) > 1.5 || (Math.abs(x) < 0.62 && z > -0.9 && z < 0.45)) continue; SCR.push({ x, z, r, ry: (hash(gx * 5, gz) - 0.5) * 0.5, s: 1.35 + 0.25 * hash(gx, gz * 3) }); }
const SCR_N = SCR.length;
const SCR_BODY = new THREE.InstancedMesh(new RoundedBoxGeometry(0.072, 0.128, 0.008, 2, 0.003), new THREE.MeshStandardMaterial({ color: "#1B2638", roughness: 0.45 }), SCR_N);
const SCR_FACE = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.064, 0.112).translate(0, 0, 0.0045), new THREE.MeshBasicMaterial({ map: SCREEN_TEX, toneMapped: false }), SCR_N);
SCR_FACE.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(SCR_N * 3).fill(0.14), 3);
for (const im of [SCR_BODY, SCR_FACE]) { im.castShadow = im === SCR_BODY; im.receiveShadow = true; im.frustumCulled = false; im.visible = false; stage.add(im); }

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject)
const chipTex = (txt, px = 96) => { const cv = document.createElement("canvas").getContext("2d"); cv.font = `400 ${px}px "IDBK"`; const w = Math.ceil(cv.measureText(txt).width) + 110;
  return [canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
    k.fillStyle = "#F0FDFA"; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); }), w]; };
const chips = [["DOVE · 2013", 96], ["UNILEVER · MAY 2013", 80]].map(([txt, px]) => { const [tx, w] = chipTex(txt, px), p = plane(0.05 * (w / 150), 0.05, tx); p.renderOrder = 10; p.material.depthTest = false; p.visible = false; stage.add(p); return p; });

// ------------------------------------------------------------------ CTA tile: app.werbens.com logo (SVG unchanged, drawn to a canvas, not tone-mapped)
const tileCTA = new THREE.Group(); scene.add(tileCTA); const tileSh = contactShadow();
const LW = 0.3, LH = LW * (406 / 694);
const logoTex = await new Promise((res) => { const img = new Image(); img.onload = () => { const cv = document.createElement("canvas"); cv.width = 1388; cv.height = 812; cv.getContext("2d").drawImage(img, 0, 0, 1388, 812); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; res(t); }; img.src = "/assets/brand/app-werbens-logo.svg"; });
{ const slab = new THREE.Mesh(new RoundedBoxGeometry(LW + 0.016, LH + 0.016, 0.045, 5, 0.012), mat(C3.mint, { roughness: 0.3 })); slab.position.y = (LH + 0.016) / 2; slab.castShadow = true; tileCTA.add(slab);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(LW, LH), new THREE.MeshBasicMaterial({ map: logoTex, toneMapped: false })); face.position.set(0, (LH + 0.016) / 2, 0.0228); tileCTA.add(face); }

// ------------------------------------------------------------------ motion helpers
const squash = (t, tl, amt = 0.12) => (t < tl ? 0 : amt * Math.exp(-(t - tl) * 9) * Math.cos((t - tl) * 26));
const pulse = (t, t0, d = 0.35) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * ((t - t0) / d)));
const pop = (t, t0, d = 0.25) => (t < t0 ? 0 : E.outBack(clamp((t - t0) / d)));
const drop = (t, [t0, t1], h) => (t < t1 ? h * (1 - clamp((t - t0) / (t1 - t0)) ** 2) : 0);



// ------------------------------------------------------------------ captions (accepted word-timed groups; English script words aligned to Whisper tokens)
const nrm = (s) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9%]/g, "");
function align(line) { const sw = line.script.split(" "), tok = line.words, out = []; let j = 0; for (const w of sw) { const target = nrm(w); let acc = "", t0 = null, t1 = null; while (j < tok.length && acc.length < target.length) { if (t0 === null) t0 = tok[j].t0; acc += nrm(tok[j].w); t1 = tok[j].t1; j++; } out.push({ w, t0: t0 ?? line.end, t1: t1 ?? line.end }); } return out; }
const AW = Object.fromEntries(WJ.lines.map((l) => [l.id, align(l)]));
const CAPS = CAPTIONS.map((c) => ({ ...c, words: AW[c.line].slice(c.from, c.to) }));
CAPS.forEach((c, i) => { c.t0 = CAPTIONS[i].t0 ?? c.words[0].t0 - 0.1; const nx = CAPTIONS[i + 1], end = c.words.at(-1).t1 + 0.45; c.t1 = nx ? AW[nx.line][nx.from].t0 - 0.12 : end + 0.4; if (nx && nx.line !== c.line) c.t1 = Math.min(c.t1, Math.max(end, c.words.at(-1).t1 + 0.6)); });
let capShown = -1;
function captions(t) {
  const i = THUMB ? -1 : CAPS.findIndex((c) => t >= c.t0 && t < c.t1), cap = $("cap");
  if (i !== capShown) { cap.innerHTML = "";
    if (i >= 0) { const c = CAPS[i], pill = document.createElement("div"); pill.className = "pill"; const lines = c.br ? [c.words.slice(0, c.br - c.from), c.words.slice(c.br - c.from)] : [c.words];
      for (const L of lines) { const ln = document.createElement("span"); ln.className = "ln"; for (const w of L) { const s = document.createElement("span"); s.className = "w" + (HIGHLIGHT.includes(nrm(w.w)) ? " hi" : ""); s.textContent = w.w; s.dataset.t0 = w.t0; ln.appendChild(s); } pill.appendChild(ln); }
      cap.appendChild(pill);
      // keep every line inside the 800-px caption box (x 100–900): shrink the group's type only if a line would overflow
      const wmax = Math.max(...[...pill.querySelectorAll(".ln")].map((e) => e.scrollWidth)); if (wmax > 740) for (const e of pill.querySelectorAll(".ln")) { const s = (52 * 740) / wmax; e.style.fontSize = s + "px"; e.style.lineHeight = s * 1.16 + "px"; } }
    capShown = i; }
  if (i < 0) return; const c = CAPS[i], pill = cap.firstChild;
  pill.style.opacity = String(Math.min(ramp(t, c.t0, c.t0 + 0.12, E.out2), 1 - ramp(t, c.t1 - 0.1, c.t1)));
  for (const s of pill.querySelectorAll(".w")) s.style.opacity = String(0.4 + 0.6 * ramp(t, +s.dataset.t0 - 0.05, +s.dataset.t0 + 0.1));
}
function hudAt(el, xy, o, sc = 1) { el.style.display = o > 0.01 ? "" : "none"; const hw = el.offsetWidth / 2; if (hw > 0) xy = [clamp(xy[0], 110 + hw, 890 - hw), xy[1]]; el.style.left = xy[0] + "px"; el.style.top = xy[1] + "px"; el.style.opacity = String(o); el.style.transform = `translate(-50%, -50%) scale(${sc})`; }

// ------------------------------------------------------------------ camera: the sketch studio (this episode's choreography): the two
// finished sketches side by side → they rewind to blank paper as the camera pulls back to the studio (two easels in front of a curtain)
// → the curtain opens on the woman and closes again → in on easel 1 as her own description is drawn → up over the curtain: a stranger
// meets her briefly and takes her seat → down to easel 2 as the stranger's description is drawn → the two hung side by side → crane up
// over a field of phone screens → down to the pair for the payoff → CTA. Frame 0 has two art-directed candidates (A: wider studio, both
// easels + curtain; B: tight frontal pair); ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0.1, 0.62, 2.2], [0, 0.44, -0.1]), B: K([0, 0.46, 1.6], [0, 0.47, 0]) };
const FRAME0 = "B";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(F0, 0.94);
const ST = K([0.25, 0.98, 2.4], [0, 0.31, -0.2]), STb = push(ST, 0.95);
const B1 = K([-0.24, 0.66, 1.22], [-0.15, 0.46, -0.12]), B1b = push(B1, 0.94);
const HI = K([0.05, 1.35, 0.55], [0, 0, -1.0]), HIb = push(HI, 0.97);
const B2 = K([0.24, 0.66, 1.22], [0.15, 0.46, -0.12]), B2b = push(B2, 0.95);
const SB = K([0, 0.5, 1.85], [0, 0.48, 0]), SBb = push(SB, 0.93);
const CR = K([0, 1.9, 2.3], [0, 0.1, -0.4]), CRb = K([0, 2.1, 2.45], [0, 0.08, -0.45]);
const PO = K([0, 0.5, 1.85], [0, 0.48, 0]), POb = push(PO, 0.94);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.3, ...F0], [2.95, ...H0], [3.95, ...ST], [7.55, ...STb], [8.45, ...B1], [10.95, ...B1b], [11.9, ...HI], [13.2, ...HIb],
  [13.95, ...B2], [15.0, ...B2b], [15.7, ...SB], [19.25, ...SBb], [21.0, ...CR], [23.9, ...CRb], [24.6, ...PO], [26.6, ...POb], [26.8, ...POb], [27.12, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const hop = (t, t0, d) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * ((t - t0) / d)));
const wig = (t, t0, f = 28, d = 5) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));
const face = (g, th) => g.rotation.set(0, th, 0);

// ------------------------------------------------------------------ places
const GAP = v3(0, 0.37, -0.12); // the voice through the curtain: description bubbles sit between the parted easels
const SEAT = v3(STOOL_AT.x, STOOL_H, STOOL_AT.z), MEET = v3(0.2, 0, -0.66), ASIDE = v3(-0.17, 0, -0.76), FRONT = v3(0, 0, 0.25), VIEW_AT = v3(0, 0, 0.32);
const tmpV1 = v3(0, 0, 0), m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0), col = new THREE.Color(), eu = new THREE.Euler(-0.55, 0, 0, "YXZ");
const prog = (t, i) => { const d = i ? T.draw2 : T.draw1; return t < T.rewind[0] ? 1 : t < d[0] ? 1 - ramp(t, ...T.rewind, E.inOut) : ramp(t, ...d, E.lin); };
const tipW = (i, p) => { const P = PORT[i], o = v3(0, 0, 0); for (let j = 0; j < 6; j++) { const [u, v] = tipAt(P, p * P.L - j * 0.006 * P.L); o.add(paperPt(i, u, v, 0.002)); } return o.multiplyScalar(1 / 6); };

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.7 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  // the crane shot: fog starts just behind the easels, so the far screens fade into the navy before they reach the caption band
  { const fw = win(t, 19.4, 24.4, 0.8, 0.3), dB = c.pos.distanceTo(v3(0, 0.3, 0)); scene.fog.near = lerp(2.2, dB + 0.15, fw); scene.fog.far = lerp(6.0, dB + 1.4, fw); }

  // --- the easels: part for the studio, slide back together to hang side by side; sketch 2 hops on "happier"
  const bx = 0.16 + 0.1 * ramp(t, ...T.part) - 0.1 * ramp(t, ...T.hang);
  easels.forEach((g, i) => { g.position.set((i ? 1 : -1) * bx, 0.016 * hop(t, T.happy, 0.3) * i, 0); g.updateMatrixWorld(true); setSketch(i, prog(t, i)); });

  // --- the curtain: closed at first; opens on "a forensic" (the woman is behind it); closes on "couldn't see"
  CURTAIN.scale.x = 1 - 0.8 * ramp(t, ...T.curtainOpen, E.inOut) + 0.8 * ramp(t, ...T.curtainClose, E.inOut);

  // --- the woman: on the stool behind the curtain; hops on "women"; turns to the stranger, steps aside for them; steps out in front of
  // the sketches on "accurate"; away for the payoff
  { const sw = ramp(t, ...T.swap, E.inOut), fr = t >= T.womanFront[0] - 0.05, s = fr ? E.outBack(ramp(t, ...T.womanFront)) * (1 - E.in(ramp(t, ...T.screensOut))) : t >= 3.4 ? 1 : 0;
    show(woman, s * (cl < 1 ? 1 : 0));
    if (woman.visible) { if (fr) { woman.position.copy(FRONT); face(woman, 0); }
      else { woman.position.copy(arc(SEAT, ASIDE, sw, 0.08)).add(v3(0, 0.025 * hop(t, T.womanHop, 0.3) + 0.015 * hop(t, T.meet, 0.25), 0)); face(woman, lerp(0, HALF, ramp(t, T.stranger[0] + 0.2, T.meet, E.inOut)) * (1 - sw) + 0.5 * sw); } } }
  // --- the stranger: pops up beside her on "stranger"; they meet; takes the stool and describes her
  { const s = E.outBack(ramp(t, ...T.stranger)) * (1 - E.in(ramp(t, ...T.screensOut))); show(stranger, s * (cl < 1 ? 1 : 0));
    if (stranger.visible) { const sw = ramp(t, ...T.swap, E.inOut); stranger.position.copy(arc(MEET, SEAT, sw, 0.1)).add(v3(0, 0.015 * hop(t, T.meet, 0.25), 0)); face(stranger, -HALF * (1 - sw)); } }
  // --- the quick clock on "briefly"
  { const s = E.outBack(ramp(t, T.clock[0], T.clock[0] + 0.15)) * (1 - E.in(ramp(t, T.clock[1] - 0.12, T.clock[1]))); show(CLOCK, 1.6 * s);
    if (CLOCK.visible) { CLOCK.position.set(0.02, 0.36, -0.72); CLOCK.quaternion.copy(camera.quaternion); CLOCK.userData.hand.rotation.z = -2 * Math.PI * ramp(t, T.clock[0] + 0.05, T.clock[1] - 0.1, E.inOut); } }

  // --- description bubbles: hers on "each woman", the stranger's on "described"
  [[T.bub1, T.bub1Out], [T.bub2, T.bub2Out]].forEach(([a, b], i) => { const s = E.outBack(ramp(t, ...a)) * (1 - E.in(ramp(t, ...b))), p = bubbles[i]; show(p, s);
    if (p.visible) { p.position.copy(GAP).add(v3(0, 0.006 * Math.sin(t * 3 + i), 0)); p.quaternion.copy(camera.quaternion); } });

  // --- the pencil: flies in on "artist", taps on "drew"; draws sketch 1 then sketch 2 (tip on the line being drawn); flies off
  { const rest = paperPt(0, 474, 600, 0.004), rest2 = paperPt(1, 474, 600, 0.004), inU = E.out(ramp(t, ...T.pencilIn)), offU = E.in(ramp(t, 15.0, 15.35));
    PENCIL.visible = inU > 0.001 && offU < 1 && cl < 1;
    if (PENCIL.visible) { let p;
      if (t < T.draw1[0] - 0.25) p = rest.clone().add(v3(0, 0.012 * hop(t, T.pencilTap - 0.1, 0.2), 0));
      else if (t < T.draw1[0]) p = rest.clone().lerp(tipW(0, 0.0001), ramp(t, T.draw1[0] - 0.25, T.draw1[0]));
      else if (t < T.draw1[1]) p = tipW(0, prog(t, 0));
      else if (t < T.draw2[0] - 0.3) p = tipW(0, 1).lerp(rest, ramp(t, T.draw1[1], T.draw1[1] + 0.25));
      else if (t < T.draw2[0]) p = arc(rest, tipW(1, 0.0001), ramp(t, T.draw2[0] - 0.3, T.draw2[0]), 0.05);
      else if (t < T.draw2[1]) p = tipW(1, prog(t, 1));
      else p = tipW(1, 1).lerp(rest2, ramp(t, T.draw2[1], T.draw2[1] + 0.2));
      p.add(v3(0.35, 0.3, 0.3).multiplyScalar(1 - inU)).add(v3(0.3, 0.4, 0.25).multiplyScalar(offU)); PENCIL.position.copy(p);
      const dr = (t > T.draw1[0] && t < T.draw1[1]) || (t > T.draw2[0] && t < T.draw2[1]) ? 1 : 0; PENCIL.rotation.set(0, 0, 0); PENCIL.quaternion.setFromUnitVectors(v3(0, 1, 0), PEN_DIR);
      PENCIL.rotateY(0.3 * Math.sin(t * 7) * dr); } }

  // --- number badges over the boards (hook, then on "Sketch one" / "Sketch two"); the ≠ sign on "different"
  badges.forEach((b, i) => { const tb = i ? T.badge2 : T.badge1, tb2 = i ? T.badge2b[0] : T.badge1b[0];
    const s = t < tb2 ? E.outBack(ramp(t, tb, tb + 0.25)) * (1 - E.in(ramp(t, ...T.badgesOut))) : E.outBack(ramp(t, tb2, tb2 + 0.25)) * (1 - E.in(ramp(t, 26.62, 26.8))); show(b, s * (1 + 0.12 * pulse(t, tb2 + 0.2, 0.3)) * (cl < 1 ? 1 : 0));
    if (b.visible) { b.position.copy(easels[i].position).add(v3(0, BY + PH / 2 + 0.05, 0.01)); b.quaternion.copy(camera.quaternion); } });
  { const s = E.outBack(ramp(t, ...T.neq)) * (1 - E.in(ramp(t, ...T.badgesOut))); show(NEQ, s * (1 + 0.1 * wig(t, T.neq[1], 30, 6))); if (NEQ.visible) { NEQ.position.set(0, BY, 0.05); NEQ.quaternion.copy(camera.quaternion); } }

  // --- proof: sketch 2 glows and sparkles on "more beautiful" (again on "happier"); a check on "accurate"
  { const g = 1.0 * win(t, T.sparkle[0], T.happy + 0.6, 0.2, 0.5) + 0.4 * pulse(t, T.happy, 0.5); sk2Glow.visible = g > 0.01 && cl < 1; sk2Glow.material.opacity = g;
    sk2Glow.position.copy(easels[1].position).add(v3(0, BY, -0.06));
    stars.forEach((st, j) => { const t0 = T.sparkle[0] + 0.07 * j + (j % 2) * 0.9, u = clamp((t - t0) / 0.55); show(st, u > 0 && u < 1 ? Math.sin(Math.PI * u) * (1.3 + 0.6 * hash(j, 2)) : 0);
      if (st.visible) { const a = (j / 9) * 2 * Math.PI + 0.4; st.position.copy(easels[1].position).add(v3(0.15 * Math.cos(a), BY + 0.17 * Math.sin(a), 0.03)); st.quaternion.copy(camera.quaternion); st.rotateZ(u * 1.5); } });
    const ck = E.outBack(ramp(t, ...T.check)) * (1 - E.in(ramp(t, ...T.screensOut))); show(CHECK, ck * (cl < 1 ? 1 : 0));
    if (CHECK.visible) { CHECK.position.copy(easels[1].position).add(v3(0.09, BY + 0.11, 0.03)); CHECK.quaternion.copy(camera.quaternion); } }

  // --- the views: phones pop up round the easels from "reported"; a wave lights them on "114 million views"; they sink for the payoff
  { const out = E.in(ramp(t, ...T.screensOut)), on = t > T.screens[0] && out < 1 && cl < 1, rw = T.wave[1] - T.wave[0];
    for (const im of [SCR_BODY, SCR_FACE]) im.visible = on;
    if (on) { SCR.forEach((p, i) => { const rn = clamp((p.r - 0.5) / 2.2), tc = T.screens[0] + (T.screens[1] - T.screens[0] - 0.3) * rn, s = Math.max(0.001, E.outBack(ramp(t, tc, tc + 0.3)) * (1 - out)) * p.s;
        const tl = T.wave[0] + rw * rn, lu = ramp(t, tl, tl + 0.2), y = -0.05 * out + 0.015 * hop(t, tl, 0.3);
        eu.y = p.ry; qq.setFromEuler(eu); ps3.set(p.x, y + 0.064 * s * Math.cos(0.55), p.z); sc3.set(s, s, s); m4.compose(ps3, qq, sc3); SCR_BODY.setMatrixAt(i, m4); SCR_FACE.setMatrixAt(i, m4);
        const v = 0.14 + 0.86 * lu; col.setRGB(v, v, v); SCR_FACE.setColorAt(i, col); });
      SCR_BODY.instanceMatrix.needsUpdate = true; SCR_FACE.instanceMatrix.needsUpdate = true; SCR_FACE.instanceColor.needsUpdate = true; } }

  // --- payoff: a "!" claim bursts on "claim it"; a viewer steps up and looks from one sketch to the other; compare arrows on "compare"
  { const s = E.outBack(ramp(t, ...T.claim)), bu = ramp(t, ...T.claimOut, E.lin), bs = bu < 0.35 ? 1 + 0.3 * E.out(bu / 0.35) : 1.3 * (1 - E.in((bu - 0.35) / 0.65)); // the claim swells, then bursts
    show(CLAIM, s * bs * (1 + 0.06 * wig(t, T.claim[1], 34, 7))); if (CLAIM.visible) { CLAIM.position.set(0, 0.585, 0.12); CLAIM.quaternion.copy(camera.quaternion); }
    puffs.forEach((pf, j) => { const u = ramp(t, T.claimOut[0] + 0.08, T.claimOut[0] + 0.5, E.out); show(pf, u > 0 && u < 1 ? 1 - u : 0);
      if (pf.visible) { const a = (j / 8) * 2 * Math.PI; pf.position.set(0.2 * u * Math.cos(a), 0.585 + 0.2 * u * Math.sin(a), 0.12); pf.scale.setScalar(Math.max(0.001, 1.6 * (1 - u))); pf.quaternion.copy(camera.quaternion); } });
    const v = E.outBack(ramp(t, ...T.viewer)); show(viewer, v * (cl < 1 ? 1 : 0));
    if (viewer.visible) { viewer.position.copy(VIEW_AT).add(v3(0, 0.014 * hop(t, T.arrows[0], 0.25), 0)); face(viewer, Math.PI + 0.46 * Math.cos(2 * Math.PI * ramp(t, ...T.look, E.lin)) * ramp(t, T.look[0] - 0.1, T.look[0] + 0.05)); }
    const a = E.outBack(ramp(t, ...T.arrows)) * (1 - ramp(t, T.ctaClear[0] - 0.1, T.ctaClear[0] + 0.1)); show(ARROWS, a);
    if (ARROWS.visible) { ARROWS.position.set(0.012 * Math.sin(t * 9), 0.545, 0.03); ARROWS.quaternion.copy(camera.quaternion); } }

  // --- DOVE · 2013 / UNILEVER · MAY 2013 chips (camera space, under the subject)
  [[T.chip13, 6.95], [T.chipMay, T.screensOut[0]]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lUnseen", T.labUnseen); lab("lHerself", T.labHerself); lab("lStranger", T.labStranger); lab("lBeaut", T.labBeaut); lab("lAcc", T.labAcc, 660); { const n = Math.round((114e6 * ramp(t, ...T.count, E.out)) / 1e5) * 1e5; $("l114").textContent = n.toLocaleString("en-US") + (t >= T.count[1] ? "+" : ""); } lab("l114", T.lab114); lab("lCompare", T.labCompare);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–36: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
