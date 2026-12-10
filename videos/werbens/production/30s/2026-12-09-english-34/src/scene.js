// Werbens · 30 s English-34 — "WHO'S RIGHT?" (how the Guinness Book of Records began as a brewery promotion: Guinness's managing
// director Sir Hugh Beaver argued about Europe's fastest game bird and found no answer in any reference book; in 1954 he had the idea
// for a Guinness promotion based on settling pub arguments; the McWhirter twins compiled the book of facts; first edition 27 August
// 1955; 23,950,000 sales by 1974 — all per Guinness World Records' own history pages), in the accepted 'Satisfying Product Theatre'
// style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-10). Original generic props; no Guinness harp,
// label, wordmark, book title or real cover.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "WHO’S RIGHT? FASTEST BIRD? NO ANSWER PUB ARGUMENTS FACT-FINDERS 23,950,000 THE ANSWER EARLY 1950s BY 1954 1955 1974 ?! 0123456789:")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL pub table — a round wooden table,
// two generic pint glasses of stout on beer mats (no brand, harp, label or logo), two speech bubbles, two generic game-bird cut-outs
// (no species claimed), three plain reference books, a thick record book with a generic laurel-and-star emblem (no title, no Guinness
// mark), a 1955 stamp, a room of small pub tables with question bubbles, two twin card-index boxes and fact cards, a tower of copies,
// an answer card, date chips. Palette: app.werbens.com (navy / teal / mint / white; amber only in the clash burst); dark wood + stout.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const TOP = 0.022; // table surface
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  paper: new THREE.MeshStandardMaterial({ color: "#EDEBE3", roughness: 0.9 }), stout: mat("#0D0705", { roughness: 0.28, clearcoat: 0.7 }),
  cream: new THREE.MeshStandardMaterial({ color: "#F1ECDD", roughness: 0.75 }), woodEdge: new THREE.MeshStandardMaterial({ color: "#2E2119", roughness: 0.6 }),
  glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.9, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const decal = (w, h, map, o = {}) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.7, ...o })); p.receiveShadow = true; return p; };
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

// --- the hero table: dark wood planks, a dark edge
const WOOD_TEX = canvasTex(1024, 1024, (k, w, h) => { k.fillStyle = "#3A2A20"; k.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { const x = (i * w) / 8; k.fillStyle = `hsl(24, 28%, ${17 + 6 * hash(i, 3)}%)`; k.fillRect(x, 0, w / 8, h);
    for (let j = 0; j < 26; j++) { k.strokeStyle = `rgba(20,12,8,${0.12 + 0.16 * hash(i * 31 + j, 4)})`; k.lineWidth = 1 + 2 * hash(j, i); const xx = x + 6 + hash(i, j) * (w / 8 - 12);
      k.beginPath(); k.moveTo(xx, 0); for (let y = 0; y <= h; y += 64) k.lineTo(xx + 5 * Math.sin(y * 0.01 + i + j), y); k.stroke(); }
    k.fillStyle = "rgba(8,5,3,0.75)"; k.fillRect(x, 0, 3, h); }
  const g = k.createRadialGradient(w / 2, h / 2, w * 0.1, w / 2, h / 2, w * 0.5); g.addColorStop(0, "rgba(255,230,200,0.08)"); g.addColorStop(1, "rgba(0,0,0,0.25)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const TABLE_R = 0.5;
const TABLE = new THREE.Mesh(new THREE.CylinderGeometry(TABLE_R, TABLE_R, TOP, 96), [M.woodEdge, new THREE.MeshStandardMaterial({ map: WOOD_TEX, roughness: 0.9, metalness: 0, envMapIntensity: 0.5 }), M.woodEdge]);
TABLE.position.y = TOP / 2; TABLE.receiveShadow = true; TABLE.castShadow = true; stage.add(TABLE);

// --- pint glasses of stout (lathe profiles; no branding) on teal beer mats
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const GLASS_G = lathe([[0.0001, 0], [0.029, 0], [0.031, 0.004], [0.034, 0.06], [0.038, 0.112], [0.0425, 0.124], [0.0415, 0.136], [0.0405, 0.152]]);
const STOUT_G = lathe([[0.0001, 0.006], [0.028, 0.006], [0.0328, 0.06], [0.0367, 0.112], [0.0398, 0.123], [0.0394, 0.128], [0.0001, 0.128]]);
const HEAD_G = lathe([[0.0001, 0.1278], [0.0394, 0.1278], [0.0392, 0.1435], [0.033, 0.1468], [0.0001, 0.1475]]);
const glassMat = new THREE.MeshPhysicalMaterial({ color: "#EAF6F5", roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 2.4 });
const MAT_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#316879"; k.beginPath(); k.arc(w / 2, h / 2, 126, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#7FE7DC"; k.lineWidth = 8; k.beginPath(); k.arc(w / 2, h / 2, 106, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "rgba(240,253,250,0.85)"; rr(k, 78, 120, 100, 14, 7); });
const GL_POS = [v3(-0.135, TOP, 0.065), v3(0.135, TOP, 0.065)];
const glasses = GL_POS.map((p, i) => { const g = new THREE.Group(); g.position.copy(p); stage.add(g);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.003, 48), [M.woodEdge, new THREE.MeshStandardMaterial({ map: MAT_TEX, roughness: 0.8 }), M.woodEdge]); m.position.y = 0.0015; m.receiveShadow = true; g.add(m);
  const inner = new THREE.Group(); inner.position.y = 0.003; g.add(inner); const st = new THREE.Mesh(STOUT_G, M.stout); st.castShadow = true; inner.add(st); inner.add(new THREE.Mesh(HEAD_G, M.cream));
  const gs = new THREE.Mesh(GLASS_G, glassMat); gs.renderOrder = 4; inner.add(gs); g.userData.inner = inner; return g; });

// --- speech bubbles (camera-facing): the argument (a bird + "?" vs a bird + "!"), then a check mark when the answer appears
function birdPath(k, s, flip = 1) { k.save(); k.scale(s * flip, -s); k.beginPath(); k.moveTo(-0.065, 0.004); k.lineTo(-0.035, 0.008); k.quadraticCurveTo(0.0, 0.026, 0.035, 0.02); k.quadraticCurveTo(0.048, 0.03, 0.058, 0.022);
  k.lineTo(0.072, 0.016); k.lineTo(0.057, 0.011); k.quadraticCurveTo(0.04, -0.012, 0.0, -0.016); k.quadraticCurveTo(-0.03, -0.014, -0.045, -0.004); k.lineTo(-0.068, -0.006); k.closePath(); k.fill();
  k.beginPath(); k.moveTo(0.012, 0.012); k.lineTo(-0.034, 0.016); k.quadraticCurveTo(-0.05, 0.04, -0.062, 0.066); k.quadraticCurveTo(-0.01, 0.05, 0.012, 0.012); k.fill(); k.restore(); }
const bubbleTex = (tail, draw) => canvasTex(600, 480, (k, w, h) => { k.fillStyle = "#F4FBFA"; rr(k, 8, 8, w - 16, 384, 90); k.beginPath(); const tx = tail < 0 ? 170 : w - 170;
  k.moveTo(tx - 52, 380); k.lineTo(tx + 52, 380); k.lineTo(tx + tail * 34, 474); k.closePath(); k.fill(); k.strokeStyle = "rgba(49,104,121,0.55)"; k.lineWidth = 6; k.beginPath(); k.roundRect(11, 11, w - 22, 378, 88); k.stroke(); draw(k, w, h); });
const glyph = (k, txt, x, y, px, col) => { k.fillStyle = col; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, x, y); };
const checkMark = (k, cx, cy, s, col, lw) => { k.strokeStyle = col; k.lineWidth = lw; k.lineCap = "round"; k.lineJoin = "round"; k.beginPath(); k.moveTo(cx - 0.9 * s, cy); k.lineTo(cx - 0.25 * s, cy + 0.62 * s); k.lineTo(cx + 0.95 * s, cy - 0.7 * s); k.stroke(); };
const BUB_TEX = [bubbleTex(-1, (k) => { k.fillStyle = "#0F172A"; k.save(); k.translate(190, 205); birdPath(k, 2300); k.restore(); glyph(k, "?", 448, 214, 250, "#316879"); }),
  bubbleTex(1, (k) => { k.fillStyle = "#0F172A"; k.save(); k.translate(410, 205); birdPath(k, 2100, -1); k.restore(); glyph(k, "!", 160, 214, 250, "#316879"); })];
const BUB_OK = [bubbleTex(-1, (k) => checkMark(k, 300, 200, 120, "#2A9D8F", 44)), bubbleTex(1, (k) => checkMark(k, 300, 200, 120, "#2A9D8F", 44))];
const BW = 0.17, BH = 0.136;
const bubbles = [0, 1].map((i) => { const g = new THREE.Group(); stage.add(g); const a = plane(BW, BH, BUB_TEX[i], { depthWrite: false }); const b = plane(BW, BH, BUB_OK[i], { depthWrite: false, opacity: 0 });
  a.renderOrder = 7 + i; b.renderOrder = 7 + i; g.add(a, b); g.userData = { a, b }; return g; });
const BURST_TEX = canvasTex(512, 512, (k, w, h) => { const star = (R, r, n, rot) => { k.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = rot + (i * Math.PI) / n, rad = i % 2 ? r * (0.85 + 0.3 * hash(i, 9)) : R * (0.8 + 0.2 * hash(i, 8)); k.lineTo(w / 2 + rad * Math.cos(a), h / 2 + rad * Math.sin(a)); } k.closePath(); };
  star(236, 120, 9, -0.2); k.fillStyle = "#F59E0B"; k.fill(); k.lineWidth = 12; k.strokeStyle = "#0B1120"; k.stroke(); star(130, 66, 9, 0.15); k.fillStyle = "#FDE7B0"; k.fill(); }); // a clash spark where the two bubbles meet
const burst = plane(0.07, 0.07, BURST_TEX, { depthWrite: false, depthTest: false }); burst.renderOrder = 9; stage.add(burst);

// --- two game birds (generic side-view cut-outs with a flapping wing) and their speed streaks
function birdShape() { const s = new THREE.Shape(); s.moveTo(-0.065, 0.004); s.lineTo(-0.035, 0.008); s.quadraticCurveTo(0.0, 0.026, 0.035, 0.02); s.quadraticCurveTo(0.048, 0.03, 0.058, 0.022); s.lineTo(0.072, 0.016);
  s.lineTo(0.057, 0.011); s.quadraticCurveTo(0.04, -0.012, 0.0, -0.016); s.quadraticCurveTo(-0.03, -0.014, -0.045, -0.004); s.lineTo(-0.068, -0.006); s.closePath(); return s; }
function wingShape() { const s = new THREE.Shape(); s.moveTo(0.022, 0); s.lineTo(-0.024, 0); s.quadraticCurveTo(-0.046, 0.032, -0.062, 0.07); s.quadraticCurveTo(-0.006, 0.052, 0.022, 0); return s; }
const STREAK_TEX = canvasTex(512, 64, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(127,231,220,0)"); g.addColorStop(1, "rgba(127,231,220,0.75)"); k.fillStyle = g; rr(k, 0, 22, w, 20, 10); });
const birds = [M.mint, M.white].map((m) => { const g = new THREE.Group(); stage.add(g); const bg = new THREE.ExtrudeGeometry(birdShape(), { depth: 0.008, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0015, bevelSegments: 2 }); bg.translate(0, 0, -0.004);
  const body = new THREE.Mesh(bg, m); body.castShadow = true; g.add(body); const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0032, 10, 8), M.ink); eye.position.set(0.052, 0.02, 0.0062); g.add(eye);
  const wing = new THREE.Group(); wing.position.set(0.004, 0.016, 0); g.add(wing); const wg = new THREE.ExtrudeGeometry(wingShape(), { depth: 0.004, bevelEnabled: false }); wg.translate(0, 0, -0.002); const wm = new THREE.Mesh(wg, m === M.mint ? M.teal : M.mint); wm.castShadow = true; wing.add(wm);
  const st = plane(0.26, 0.032, STREAK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); st.position.set(-0.19, 0.004, 0); st.renderOrder = 5; g.add(st); g.userData = { wing, st }; return g; });

// --- three plain reference books (standing, cover hinged at the left edge); a blank page with a question mark inside
const REF_PAGE = canvasTex(280, 380, (k, w, h) => { k.fillStyle = "#EDEBE3"; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(49,104,121,0.25)"; rr(k, 30, 34, 150, 12, 6); glyph(k, "?", w / 2, h / 2 + 20, 230, "#316879"); });
const RW = 0.13, RH = 0.19, RD = 0.026;
const refs = [M.slate, M.dark, M.teal].map((m, i) => { const g = new THREE.Group(); stage.add(g); g.add(box(RW, RH, RD - 0.006, M.paper, 0.003, RH / 2, -0.002, 0.002)); g.add(box(RW + 0.004, RH + 0.006, 0.004, m, 0, RH / 2, -RD / 2, 0.0015));
  g.add(box(0.008, RH + 0.006, RD, m, -RW / 2 - 0.002, RH / 2, 0, 0.002)); const pg = decal(RW - 0.012, RH - 0.016, REF_PAGE); pg.position.set(0.003, RH / 2, RD / 2 - 0.004); g.add(pg);
  const hinge = new THREE.Group(); hinge.position.set(-RW / 2 - 0.002, 0, RD / 2); g.add(hinge); hinge.add(box(RW + 0.004, RH + 0.006, 0.004, m, RW / 2 + 0.002, RH / 2, 0, 0.0015));
  const band = box(RW + 0.006, 0.012, 0.005, M.mint, RW / 2 + 0.002, RH * 0.78, 0.0004, 0.001); hinge.add(band); g.userData = { hinge }; return g; });
const REF_POS = [v3(-0.16, TOP, -0.17), v3(0, TOP, -0.2), v3(0.16, TOP, -0.17)];

// --- the record book: closed 0.13 × 0.034 × 0.18 (generic laurel-and-star emblem on a teal cover; no title, no brand)
const HW = 0.13, HT = 0.034, HD = 0.18;
const COVER_TEX = canvasTex(520, 720, (k, w, h) => { k.fillStyle = "#1F5566"; k.fillRect(0, 0, w, h); k.strokeStyle = "#7FE7DC"; k.lineWidth = 7; k.strokeRect(30, 30, w - 60, h - 60); k.lineWidth = 3; k.strokeRect(46, 46, w - 92, h - 92);
  const cx = w / 2, cy = 300; k.fillStyle = "#7FE7DC"; for (const sg of [-1, 1]) for (let i = 0; i < 9; i++) { const a = HALF + sg * (0.45 + i * 0.26), x = cx + 118 * Math.cos(a), y = cy + 118 * Math.sin(a);
    k.save(); k.translate(x, y); k.rotate(a + sg * 0.9); k.beginPath(); k.ellipse(0, 0, 24, 9, 0, 0, 2 * Math.PI); k.fill(); k.restore(); }
  k.beginPath(); for (let i = 0; i < 10; i++) { const a = -HALF + (i * Math.PI) / 5, r = i % 2 ? 30 : 72; k.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } k.closePath(); k.fill();
  k.fillStyle = "rgba(240,253,250,0.9)"; rr(k, 110, 480, 300, 26, 13); k.fillStyle = "rgba(127,231,220,0.75)"; rr(k, 150, 530, 220, 18, 9); });
const EDGE_TEX = canvasTex(256, 64, (k, w, h) => { k.fillStyle = "#EDEBE3"; k.fillRect(0, 0, w, h); for (let y = 2; y < h; y += 3) { k.fillStyle = `rgba(120,110,95,${0.12 + 0.1 * hash(y, 2)})`; k.fillRect(0, y, w, 1); } });
const PAGE_BLANK = canvasTex(500, 700, (k, w, h) => { k.fillStyle = "#EFEDE5"; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(49,104,121,0.18)"; for (let i = 0; i < 4; i++) rr(k, 50, 70 + i * 40, 160 + 120 * hash(i, 7), 12, 6); });
const PAGE_FULL = canvasTex(500, 700, (k, w, h) => { k.fillStyle = "#EFEDE5"; k.fillRect(0, 0, w, h); k.fillStyle = "#316879"; rr(k, 50, 50, 260, 26, 13);
  for (let c = 0; c < 2; c++) for (let i = 0; i < 15; i++) { k.fillStyle = i % 5 === 0 ? "rgba(15,23,42,0.75)" : "rgba(15,23,42,0.32)"; rr(k, 50 + c * 210, 110 + i * 34, i % 5 === 0 ? 120 : 150 + 30 * hash(i, c), 11, 5); }
  k.fillStyle = "#0F172A"; k.save(); k.translate(380, 640); birdPath(k, 1000); k.restore(); k.fillStyle = "#2A9D8F"; [40, 64, 92].forEach((bh, i) => rr(k, 60 + i * 34, 670 - bh, 24, bh, 4)); });
const STAMP_TEX = canvasTex(360, 140, (k, w, h) => { k.fillStyle = "#7FE7DC"; k.font = '400 104px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("1955", w / 2, h / 2 + 4); });
const HB = new THREE.Group(); stage.add(HB);
{ const cm = new THREE.MeshStandardMaterial({ map: COVER_TEX, roughness: 0.5 }), em = new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 });
  HB.add(box(HW, 0.004, HD, M.teal, 0, 0.002, 0, 0.0015)); const pb = new THREE.Mesh(new THREE.BoxGeometry(HW - 0.006, HT - 0.008, HD - 0.008), [em, em, M.paper, em, em, em]); pb.position.set(0.002, HT / 2, 0); pb.castShadow = true; pb.receiveShadow = true; HB.add(pb);
  HB.add(box(0.007, HT, HD + 0.002, M.teal, -HW / 2 + 0.0005, HT / 2, 0, 0.003)); }
const HB_PAGE = [PAGE_BLANK, PAGE_FULL].map((tx) => { const d = decal(HW - 0.012, HD - 0.014, tx); d.rotation.x = -HALF; d.position.set(0.002, HT - 0.0035, 0); HB.add(d); return d; });
const HB_COVER = new THREE.Group(); HB_COVER.position.set(-HW / 2, HT - 0.002, 0); HB.add(HB_COVER);
{ const cm = new THREE.MeshStandardMaterial({ map: COVER_TEX, roughness: 0.5 }), inm = new THREE.MeshStandardMaterial({ color: "#BFEDE7", roughness: 0.8 });
  const c = new THREE.Mesh(new THREE.BoxGeometry(HW, 0.004, HD), [M.teal, M.teal, cm, inm, M.teal, M.teal]); c.position.x = HW / 2; c.castShadow = true; c.receiveShadow = true; HB_COVER.add(c); }
const HB_STAMP = decal(0.1, 0.039, STAMP_TEX, { emissive: new THREE.Color(C.mint), emissiveIntensity: 0.5, emissiveMap: STAMP_TEX }); HB_STAMP.rotation.x = -HALF; HB_STAMP.position.set(HW / 2, 0.0024, HD * 0.33); HB_COVER.add(HB_STAMP);
const hbGlow = glowSprite(0.42, 0); stage.add(hbGlow);
const ANS_TEX = canvasTex(400, 280, (k, w, h) => { k.fillStyle = "#F8FAFC"; rr(k, 0, 0, w, h, 26); k.fillStyle = "#7FE7DC"; rr(k, 0, 0, w, 40, 20); k.fillRect(0, 20, w, 20); checkMark(k, 110, 160, 62, "#2A9D8F", 26);
  k.fillStyle = "rgba(15,23,42,0.55)"; rr(k, 200, 110, 160, 16, 8); rr(k, 200, 150, 120, 16, 8); rr(k, 200, 190, 140, 16, 8); });
const ANS = plane(0.1, 0.07, ANS_TEX, { side: THREE.DoubleSide }); ANS.renderOrder = 5; stage.add(ANS);
const ansGlow = glowSprite(0.3, 0); stage.add(ansGlow);

// --- a room of pub tables (instanced): wood tops, two small pints each, a question bubble over each
const PUB_AT = [[-0.52, 0.62], [0.52, 0.62], [-0.6, -0.42], [0.6, -0.42], [0, -0.88], [-0.5, -1.3], [0.5, -1.3]].map(([x, z]) => v3(x, 0, z)); // none further back: their questions would sit behind the caption pill
const PUB_N = PUB_AT.length, PUB_R = 0.22;
const PUB_TOPS = new THREE.InstancedMesh(new THREE.CylinderGeometry(PUB_R, PUB_R, TOP, 48), [M.woodEdge, new THREE.MeshStandardMaterial({ map: WOOD_TEX, roughness: 0.8, emissive: "#FFFFFF", emissiveMap: WOOD_TEX, emissiveIntensity: 0.55 }), M.woodEdge], PUB_N); // lit a little from within so the room reads from the crane
const PUB_ST = new THREE.InstancedMesh(STOUT_G, M.stout, PUB_N * 2), PUB_HD = new THREE.InstancedMesh(HEAD_G, M.cream, PUB_N * 2);
for (const im of [PUB_TOPS, PUB_ST, PUB_HD]) { im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; stage.add(im); }
const Q_TEX = bubbleTex(-1, (k) => glyph(k, "?", 300, 214, 300, "#316879"));
const qBubs = PUB_AT.map(() => { const p = plane(0.16, 0.128, Q_TEX, { depthWrite: false }); p.renderOrder = 7; stage.add(p); return p; });

// --- twin card-index boxes (teal, open top, fact cards standing inside) + flying fact cards
const FACT_TEX = canvasTex(240, 170, (k, w, h) => { k.fillStyle = "#F8FAFC"; rr(k, 0, 0, w, h, 14); k.fillStyle = "#7FE7DC"; k.fillRect(0, 0, w, 26); k.fillStyle = "rgba(15,23,42,0.55)"; rr(k, 20, 52, 150, 12, 6); rr(k, 20, 82, 190, 12, 6); rr(k, 20, 112, 110, 12, 6);
  k.fillStyle = "#316879"; rr(k, 170, 112, 46, 40, 6); });
const IX = 0.075, IY = 0.05, IZ = 0.1;
const idx = [0, 1].map((i) => { const g = new THREE.Group(); stage.add(g); g.add(box(IX, 0.004, IZ, M.teal, 0, 0.002, 0, 0.0015));
  for (const [w, d, x, z] of [[IX, 0.004, 0, IZ / 2 - 0.002], [IX, 0.004, 0, -IZ / 2 + 0.002], [0.004, IZ, IX / 2 - 0.002, 0], [0.004, IZ, -IX / 2 + 0.002, 0]]) g.add(box(w, IY, d, M.teal, x, IY / 2, z, 0.0015));
  g.add(box(IX * 0.6, 0.014, 0.003, M.mint, 0, IY * 0.55, IZ / 2 + 0.001, 0.001)); for (let c = 0; c < 6; c++) g.add(box(IX - 0.012, IY + 0.012 + 0.004 * hash(c, i), 0.0015, c === 2 ? M.mint : M.white, 0, (IY + 0.012) / 2 + 0.003, -IZ / 2 + 0.014 + c * 0.014, 0.0005));
  const gl = glowSprite(0.22, 0); stage.add(gl); g.userData.glow = gl; return g; });
const IDX_POS = [v3(-0.17, TOP, 0.21), v3(0.17, TOP, 0.21)]; // in front of the pints, so both stay in view
const cards = Array.from({ length: 8 }, () => { const p = plane(0.05, 0.035, FACT_TEX, { side: THREE.DoubleSide }); p.renderOrder = 5; stage.add(p); return p; });

// --- copies: a tower of 23 more books stacked on the record book (instanced)
const COPIES = 23;
const COPY = new THREE.InstancedMesh(new THREE.BoxGeometry(HW, HT, HD), [new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 }), M.teal, new THREE.MeshStandardMaterial({ map: COVER_TEX, roughness: 0.5 }), M.teal,
  new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 }), new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 })], COPIES);
COPY.castShadow = true; COPY.receiveShadow = true; COPY.frustumCulled = false; stage.add(COPY);

// --- date chips (dark pill, mint text)
const chipTex = (txt, w = 360) => canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
  k.fillStyle = "#F0FDFA"; k.font = '400 96px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); });
const chips = [["EARLY 1950s", 680, 0.227], ["1954", 360, 0.12], ["BY 1974", 520, 0.173]].map(([y, w, s]) => { const p = plane(s, 0.05, chipTex(y, w)); p.renderOrder = 8; p.material.depthTest = false; stage.add(p); return p; });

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

// ------------------------------------------------------------------ camera: the pub table (this episode's choreography): close on two
// pints whose speech bubbles clash → a thick book drops between them → wide and low as two game birds race over the table → up over
// three reference books that open blank and topple → crane up over a room of pub tables, a question over each; down to the record book
// as the questions fly into it → push in: twin card boxes feed it fact cards; it shuts with a 1955 stamp → crane back as copies stack
// into a tower → back to the two pints: the book opens, the answer card pops up, both bubbles turn to a check → CTA. Frame 0 has two
// art-directed candidates (A: frontal, both pints and the clash between their bubbles; B: high 3/4 from the right, closer on the clash);
// ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.55, 1.312], [0, 0.28, 0.04]), B: K([0.631, 0.695, 0.975], [0, 0.285, 0.04]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(CAND.A, 0.95), H1 = push(CAND.A, 1.12, 0.03), S1 = push(CAND.A, 0.9), S1b = push(CAND.A, 0.86);
const BR = K([0, 0.45, 1.35], [0, 0.24, 0]), BRb = push(BR, 0.97);
const RF = K([0, 0.782, 1.144], [0, 0.195, -0.06]), RFb = push(RF, 0.96);
const CR = K([0, 3.4, 1.25], [0, 0, -0.95]), CRb = push(CR, 0.95);
const CR2 = K([0, 1.293, 0.819], [0, 0.05, -0.02]), CR2b = push(CR2, 0.95);
const PI = K([0, 0.918, 1.149], [0, 0.13, -0.02]), PIb = push(PI, 0.94);
const TW = K([0.631, 1.22, 2.997], [0, 0.685, 0.03]), TWb = K([0.317, 1.22, 3.047], [0, 0.685, 0.03]);
const PO = K([-0.245, 0.579, 1.427], [0, 0.28, 0.04]), POb = push(PO, 0.95);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [1.3, ...H0], [1.62, ...H0], [2.5, ...H1], [2.75, ...H1], [4.0, ...S1], [4.6, ...S1b], [5.3, ...BR], [7.0, ...BRb], [7.6, ...RF], [9.1, ...RFb],
  [10.2, ...CR], [11.9, ...CRb], [12.7, ...CR2], [14.3, ...CR2b], [15.0, ...PI], [18.1, ...PIb], [19.4, ...TW], [22.5, ...TWb], [23.5, ...PO], [26.3, ...POb], [26.9, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const bez = (a, c, b, u) => a.clone().multiplyScalar((1 - u) ** 2).add(c.clone().multiplyScalar(2 * (1 - u) * u)).add(b.clone().multiplyScalar(u * u));
const hop = (t, t0, d) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * ((t - t0) / d)));

// ------------------------------------------------------------------ places
const HB_AT = v3(0, TOP, 0.03), HB_OPEN = 1.75; // the cover opens to just past upright (clear of the left pint)
const PAGE_AT = v3(0.004, TOP + HT + 0.004, 0.03);
const BUB_X = 0.078, BUB_Y = 0.305, BUB_Z = 0.075;
const tmpV1 = v3(0, 0, 0), m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0);

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const fw = win(t, 18.5, 23.0, 0.6, 0.5); scene.fog.near = 2.2 + 1.5 * fw; scene.fog.far = 6.0 + 2.0 * fw; } // the tower shot sits further back

  // --- the pints: a hop when the book lands; a small rock on every butt of the bubbles
  const allBumps = [...T.bumps, ...T.bumps2, ...T.bumps3], bumpP = Math.max(0, ...allBumps.map((s) => pulse(t, s - 0.1, 0.34)));
  glasses.forEach((g, i) => { g.visible = cl < 1; g.userData.inner.position.y = 0.003 + 0.014 * hop(t, T.drop[1], 0.26); g.rotation.z = (i ? -1 : 1) * 0.03 * bumpP; });

  // --- the speech bubbles: pressed together; butt on the beats; part for the falling book; fade out for the birds; return for the payoff
  { const sep = 0.8 * E.out(ramp(t, T.drop[0] - 0.14, T.drop[0] + 0.08)) * (1 - E.inOut(ramp(t, 2.25, 2.75))), sep2 = 0.5 * E.out(ramp(t, T.open2[0] - 0.05, T.open2[0] + 0.25));
    const outS = 1 - E.in(ramp(t, ...T.bubOut)), inS = E.outBack(ramp(t, ...T.bubIn)), s = THUMB || t < T.bubIn[0] ? outS : inS, calm = ramp(t, ...T.calm, E.inOut);
    bubbles.forEach((g, i) => { const sg = i ? 1 : -1; g.visible = s > 0.002 && cl < 1; if (!g.visible) return;
      const x = sg * (BUB_X + 0.1 * sep + 0.05 * sep2 + 0.025 * calm - 0.016 * bumpP), y = BUB_Y + 0.05 * hop(t, T.drop[1], 0.3) + 0.006 * Math.sin(t * 2.2 + i * 2) * (1 - bumpP) + 0.012 * calm * Math.sin(t * 5 + i);
      g.position.set(x, y, BUB_Z); g.quaternion.copy(camera.quaternion); g.rotateZ(-sg * (0.05 + 0.08 * bumpP - 0.05 * calm)); g.scale.setScalar(Math.max(0.001, s * (1 + 0.07 * bumpP)));
      const fl = calm < 0.5 ? 1 - 2 * calm : 2 * calm - 1; g.scale.x *= Math.max(0.02, fl); g.userData.a.visible = calm < 0.5; g.userData.b.visible = calm >= 0.5; g.userData.b.material.opacity = 1; }); // a card flip from the argument to a check
    const bo = (t < 0.12 ? 0.85 : 0.95 * bumpP) * (t >= T.bubOut[0] && t < T.bubIn[0] ? 0 : 1) * (1 - calm); burst.visible = (THUMB || bo > 0.01) && cl < 1;
    if (burst.visible) { burst.position.set(0, BUB_Y + 0.004, BUB_Z + 0.03); burst.quaternion.copy(camera.quaternion); burst.material.opacity = THUMB ? 0.85 : bo; burst.scale.setScalar(1 + 0.45 * bumpP); burst.rotateZ(0.4 * bumpP); } }

  // --- the two game birds race over the table; the lead swaps on "fastest" and on "bird"
  { const u = ramp(t, ...T.birds, E.lin), on = t > T.birds[0] && t < T.birds[1] && cl < 1, lead = 0.045 * (1 - 2 * ramp(t, T.swaps[0] - 0.1, T.swaps[0] + 0.25, E.inOut) + 2 * ramp(t, T.swaps[1] - 0.1, T.swaps[1] + 0.25, E.inOut));
    birds.forEach((g, k) => { g.visible = on; if (!on) return; const x = lerp(-0.5, 0.52, u) + (k ? -lead : lead);
      g.position.set(x, 0.235 + (k ? 0.04 : 0) + 0.012 * Math.sin(t * 9 + k * 2), k ? -0.07 : 0.02); g.rotation.set(0, 0, 0.06 * Math.sin(t * 9 + k * 2 + 1)); g.scale.setScalar(1.4);
      g.userData.wing.rotation.x = 1.3 + 1.15 * Math.sin(t * 26 + k * 1.7); g.userData.st.material.opacity = 0.7 * Math.min(1, u * 8) * (1 - ramp(u, 0.9, 1)); }); }

  // --- three reference books: pop up on "reference", open on a blank question page, close and topple
  refs.forEach((g, i) => { const pin = E.outBack(ramp(t, T.refIn[0] + i * 0.08, T.refIn[0] + 0.26 + i * 0.08)), fall = E.in(ramp(t, T.refFall[0] + 0.1 + i * 0.06, T.refFall[0] + 0.38 + i * 0.06)), gone = ramp(t, T.refFall[1] - 0.05, T.refFall[1] + 0.25);
    g.visible = pin > 0.002 && gone < 1 && cl < 1; if (!g.visible) return; g.position.copy(REF_POS[i]).add(v3(0, -0.06 * gone, 0)); g.scale.setScalar(Math.max(0.001, pin * (1 - gone)));
    g.rotation.set(-HALF * fall * 0.98, (i - 1) * -0.18, 0); const op = E.out(ramp(t, T.refOpen[i], T.refOpen[i] + 0.22)) * (1 - E.in(ramp(t, T.refFall[0] - 0.08 + i * 0.04, T.refFall[0] + 0.1 + i * 0.04)));
    g.userData.hinge.rotation.y = -1.95 * op; });

  // --- the record book: drops between the pints on "book"; glows on "records" / "idea"; opens; fills; shuts; 1955 stamp; opens again
  { const dr = ramp(t, ...T.drop, E.in), lsq = squash(t, T.drop[1], 0.16) + squash(t, T.close1[1], 0.08) + squash(t, T.idea + 0.25, 0.06);
    HB.visible = t >= T.drop[0] && cl < 1; HB.position.copy(HB_AT).add(v3(0, 0.4 * (1 - dr) + 0.05 * hop(t, T.idea, 0.25), 0)); HB.rotation.set(0.9 * (1 - dr), 0, -0.55 * (1 - dr));
    const hin = E.out(ramp(t, T.drop[0], T.drop[0] + 0.1)); HB.scale.set((1 + lsq * 0.4) * hin, Math.max(0.001, (1 - lsq) * hin), (1 + lsq * 0.4) * hin); // appears below the caption band, then drops
    const o1 = E.outBack(ramp(t, ...T.open1)) * (1 - E.in(ramp(t, ...T.close1))), o2 = E.outBack(ramp(t, ...T.open2)); HB_COVER.rotation.z = HB_OPEN * Math.max(o1, o2);
    const fill = ramp(t, T.cards[0] + 0.2, T.cards[1] + 0.1); HB_PAGE[1].material.opacity = fill; HB_PAGE[1].visible = fill > 0; HB_PAGE[0].material.opacity = 1;
    const st = ramp(t, T.stamp - 0.06, T.stamp + 0.06, E.in); HB_STAMP.visible = st > 0; HB_STAMP.scale.setScalar(lerp(1.8, 1, st)); HB_STAMP.material.opacity = st;
    HB.updateMatrixWorld();
    const g = 0.75 * pulse(t, T.recGlow - 0.05, 0.6) + 0.9 * pulse(t, T.idea - 0.05, 0.7) + 0.35 * pulse(t, T.suck[1] - 0.15, 0.6) + 0.6 * pulse(t, T.stamp, 0.5) + 0.5 * pulse(t, T.open2[0], 0.5);
    hbGlow.position.copy(HB.localToWorld(v3(0, 0.05, 0))); hbGlow.material.opacity = g; hbGlow.visible = g > 0.01 && HB.visible;
    const a = E.outBack(ramp(t, ...T.ans)); ANS.visible = a > 0.002 && cl < 1; if (ANS.visible) { ANS.position.copy(PAGE_AT).add(v3(0, 0.004 + 0.07 * a + 0.004 * Math.sin(t * 4), 0.01)); ANS.quaternion.copy(camera.quaternion); ANS.rotateZ(0.05 * Math.sin(t * 3)); ANS.scale.setScalar(Math.max(0.001, a)); }
    const ag = 0.8 * pulse(t, T.ans[0], 0.6); ansGlow.position.copy(PAGE_AT).add(v3(0, 0.08, 0.01)); ansGlow.material.opacity = ag; ansGlow.visible = ag > 0.01 && cl < 1; }

  // --- a room of pub tables pops in around the hero table; a question over each; the questions fly into the open book (far tables' questions swing in round the sides: a straight zip from the top of the frame crossed the caption pill)
  { const out = E.in(ramp(t, ...T.tablesOut)); let any = false;
    PUB_AT.forEach((p, i) => { const ts = T.tables[0] + i * 0.09, u = E.outBack(ramp(t, ts, ts + 0.3)), s = Math.max(0.001, u * (1 - out)); if (u > 0.002 && out < 1) any = true;
      ps3.set(p.x, TOP / 2 - 0.05 * out, p.z); qq.identity(); sc3.set(s, s, s); m4.compose(ps3, qq, sc3); PUB_TOPS.setMatrixAt(i, m4);
      [-1, 1].forEach((sg, j) => { ps3.set(p.x + sg * 0.065 * s, TOP - 0.05 * out, p.z + 0.02 * sg); sc3.set(s * 0.8, s * 0.8, s * 0.8); m4.compose(ps3, qq, sc3); PUB_ST.setMatrixAt(i * 2 + j, m4); PUB_HD.setMatrixAt(i * 2 + j, m4); });
      const qb = qBubs[i], qu = E.outBack(ramp(t, T.qs[0] + i * 0.06, T.qs[0] + 0.26 + i * 0.06)), su0 = T.suck[0] + i * 0.05, su = ramp(t, su0, su0 + 0.42, E.inOut);
      qb.visible = qu > 0.002 && su < 1 && cl < 1; if (qb.visible) { const home = v3(p.x, 0.36 + 0.01 * Math.sin(t * 3 + i), p.z); qb.position.copy(p.z < 0 ? bez(home, v3((p.x > 0 ? 1 : -1) * 0.9, 0.4, -0.1), PAGE_AT, su) : arc(home, PAGE_AT, su, 0.25)); qb.quaternion.copy(camera.quaternion); qb.rotateZ(0.1 * Math.sin(i * 1.9)); qb.scale.setScalar(Math.max(0.001, qu * (1 - su * 0.85) * 1.9)); } });
    for (const im of [PUB_TOPS, PUB_ST, PUB_HD]) { im.visible = any && cl < 1; im.instanceMatrix.needsUpdate = true; } }

  // --- twin card boxes slide in on "twins"; one lights on "Norris", the other on "Ross"; fact cards fly into the book; out after the stamp
  { const ii = E.outBack(ramp(t, ...T.idxIn)), io = E.in(ramp(t, ...T.idxOut));
    idx.forEach((g, i) => { const sg = i ? 1 : -1; g.visible = ii > 0.002 && io < 1 && cl < 1; const lt = i ? T.idxR : T.idxN; if (!g.visible) { g.userData.glow.visible = false; return; }
      g.position.copy(IDX_POS[i]).add(v3(sg * (0.45 * (1 - ii) + 0.5 * io), 0.02 * hop(t, lt, 0.3), 0)); g.rotation.set(0, sg * 0.25, 0); g.scale.setScalar(Math.max(0.001, Math.min(1, ii) * (1 - io)));
      const gl = 0.85 * pulse(t, lt - 0.05, 0.7); g.userData.glow.position.copy(g.position).add(v3(0, 0.06, 0)); g.userData.glow.material.opacity = gl; g.userData.glow.visible = gl > 0.01; });
    cards.forEach((cd, j) => { const i = j % 2, ts = T.cards[0] + j * 0.14, u = ramp(t, ts, ts + 0.42, E.inOut); cd.visible = u > 0 && u < 1 && cl < 1; if (!cd.visible) return;
      const from = IDX_POS[i].clone().add(v3(0, 0.075, 0)), to = PAGE_AT.clone().add(v3((i ? 1 : -1) * 0.012, 0.002, 0.01 * (j % 3 - 1)));
      cd.position.copy(arc(from, to, u, 0.21)); cd.quaternion.copy(camera.quaternion); cd.rotateZ((i ? -1 : 1) * 0.5 * (1 - u)); cd.rotateX(-1.2 * ramp(u, 0.6, 1)); cd.scale.setScalar(Math.max(0.001, 1 - ramp(u, 0.85, 1))); }); }

  // --- copies stack into a tower on the record book from "1974" through "24 million"; they clear as the payoff starts
  { const span = T.tower[1] - T.tower[0], clr = t > T.towerOut[0]; let any = false;
    for (let i = 0; i < COPIES; i++) { const tl = T.tower[0] + span * Math.pow((i + 1) / COPIES, 0.7), u = ramp(t, tl - 0.24, tl, E.in), ou = ramp(t, T.towerOut[0] + (COPIES - 1 - i) * 0.008, T.towerOut[0] + 0.3 + (COPIES - 1 - i) * 0.008, E.in);
      const yl = TOP + HT * (i + 1) + HT / 2, ry = (hash(i, 51) - 0.5) * 0.3, dx = (hash(i, 52) - 0.5) * 0.012, dz = (hash(i, 53) - 0.5) * 0.01, lsq = squash(t, tl, 0.08);
      const s = u > 0 && ou < 1 ? 1 - ou : 0; if (s > 0) any = true; const dir = hash(i, 54) * 2 * Math.PI;
      ps3.set(HB_AT.x + dx + Math.cos(dir) * 0.5 * ou, yl + 0.2 * (1 - u) - 0.2 * ou * ou, HB_AT.z + dz + Math.sin(dir) * 0.3 * ou); qq.setFromEuler(new THREE.Euler(0.4 * ou, ry + 1.5 * ou, 0.6 * ou));
      sc3.set(Math.max(0.001, s * (1 + lsq * 0.3)), Math.max(0.001, s * (1 - lsq)), Math.max(0.001, s * (1 + lsq * 0.3))); m4.compose(ps3, qq, sc3); COPY.setMatrixAt(i, m4); }
    COPY.visible = any && cl < 1; COPY.instanceMatrix.needsUpdate = true; }

  // --- EARLY 1950s / 1954 / BY 1974 chips (camera space, under the subject)
  [[T.chip50, T.bubOut[0]], [T.chip54, T.qs[1] + 0.1], [T.chip74, T.lab24[1] - 0.1]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, k === 2 ? 1775 : 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } }); // BY 1974 sits under the tower's base

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lBird", T.labBird); lab("lNo", T.labNo); lab("lPub", T.labPub); lab("lTw", T.labTw); lab("l24", T.lab24); lab("lAns", T.labAns);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–34: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
