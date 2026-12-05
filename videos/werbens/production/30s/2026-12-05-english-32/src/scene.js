// Werbens · 30 s English-32 — "WHO POSTS RAW DATA?" (how Spotify Wrapped turned listening data into cards people share: in 2019
// Wrapped moved into the app as stories, each story with its own shareable card; about 535 million images were pre-made for launch;
// 2021's Audio Aura turned the top two moods into colours; 2026's top artists arrive as trading cards), in the accepted 'Satisfying
// Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-05). Original props; no Spotify
// logo, colours, fonts or UI; no song or artist names; no real user data.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "WHO POSTS RAW DATA? 1 STORY, 1 CARD 535 MILLION TOP 2 MOODS 1 FACT, 1 CARD 2019 2021 2026 0123456789:")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL card table — a generic raw-data
// sheet (a grid of rows with random digits and grey bars; no real data) with a card-shaped cut, generic 9:16 story cards in the app
// palette (abstract record, ranked dots, ring, genre bars, globe; no Spotify logo, colours, fonts or UI; no song or artist names), a
// generic phone with a segmented story bar, towers of stacked cards, six mood orbs and a two-colour aura (app palette tints, not
// Spotify's aura colours), generic trading cards (a silhouette, no artist), a stapled report, date chips. Palette: app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), metal: mat("#94A3B8", { roughness: 0.25, metalness: 0.6 }),
  steel: mat("#CBD5E1", { roughness: 0.18, metalness: 0.85 }), slate: mat("#7C8BA1", { roughness: 0.45 }), teal: mat(C3.teal, { roughness: 0.35 }), mint: mat(C3.mint, { roughness: 0.3 }),
  white: mat(C3.mintw, { roughness: 0.5, clearcoat: 0.3 }), glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.55, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const sph = (r, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), m); o.position.set(x, y, z); o.castShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

// --- the raw data: a light sheet standing on the floor — numbered rows, grey name bars, durations and play counts — with a card-shaped cut
const SH_W = 0.5, SH_H = 0.74, SH_D = 0.03;
const HOLE = { x: 0, y: 0.53, w: 0.158, h: 0.281 }; // sheet-local, y measured from the sheet's foot
const SHEET_TEX = canvasTex(500, 740, (k, w, h) => { k.fillStyle = "#E3ECEE"; k.fillRect(0, 0, w, h);
  const top = 44, rows = 27, rh = (h - top - 10) / rows; k.fillStyle = "#316879"; k.fillRect(0, 0, w, top);
  k.fillStyle = "rgba(240,253,250,0.8)"; [[18, 30], [78, 120], [262, 64], [372, 84]].forEach(([x, ww]) => rr(k, x, 15, ww, 14, 6));
  k.textBaseline = "middle"; k.font = '600 16px "ISB"';
  for (let r = 0; r < rows; r++) { const y = top + r * rh, cy = y + rh / 2; if (r % 2) { k.fillStyle = "rgba(49,104,121,0.08)"; k.fillRect(0, y, w, rh); }
    k.fillStyle = "rgba(15,23,42,0.6)"; k.fillText(String(r + 1).padStart(2, "0"), 18, cy);
    k.fillStyle = "rgba(15,23,42,0.28)"; rr(k, 78, cy - 4, 70 + 100 * hash(r, 1), 8, 4);
    k.fillStyle = "rgba(15,23,42,0.6)"; k.fillText(`${1 + Math.floor(hash(r, 2) * 5)}:${String(Math.floor(hash(r, 3) * 60)).padStart(2, "0")}`, 262, cy);
    k.fillText(String(Math.floor(100 + hash(r, 4) * 9800)), 372, cy); }
  k.strokeStyle = "rgba(15,23,42,0.2)"; k.lineWidth = 1.5; for (const x of [64, 250, 360]) { k.beginPath(); k.moveTo(x, top); k.lineTo(x, h); k.stroke(); }
  for (let r = 0; r <= rows; r++) { const y = top + r * rh; k.beginPath(); k.moveTo(0, y); k.lineTo(w, y); k.stroke(); }
  const hx = (0.5 + (HOLE.x - HOLE.w / 2) / SH_W) * w, hy = (1 - (HOLE.y + HOLE.h / 2) / SH_H) * h, hw = (HOLE.w / SH_W) * w, hh = (HOLE.h / SH_H) * h;
  k.fillStyle = "#0B1120"; rr(k, hx, hy, hw, hh, 16); k.strokeStyle = "#7FE7DC"; k.lineWidth = 4; k.setLineDash([12, 8]); k.beginPath(); k.roundRect(hx, hy, hw, hh, 16); k.stroke(); k.setLineDash([]); });
const SHEET = new THREE.Group(); stage.add(SHEET);
{ const em = mat("#C9D4D8", { roughness: 0.8 }), fm = new THREE.MeshStandardMaterial({ map: SHEET_TEX, roughness: 0.85 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(SH_W, SH_H, SH_D), [em, em, em, em, fm, em]); m.position.y = SH_H / 2; m.castShadow = true; m.receiveShadow = true; SHEET.add(m); }
const sheetGlow = glowSprite(0.55, 0); sheetGlow.position.set(HOLE.x, HOLE.y, SH_D / 2 + 0.02); SHEET.add(sheetGlow);

// --- story cards: 9:16 faces in the app gradient; abstract contents only; a share badge pops in the corner
const CW = 0.15, CH = (CW * 16) / 9;
const cardBg = (k, w, h, a, b) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, a); g.addColorStop(1, b); k.fillStyle = g; rr(k, 0, 0, w, h, 30); };
const FACES = [
  (k, w, h) => { cardBg(k, w, h, "#316879", "#7FE7DC"); const cx = w / 2, cy = h * 0.4; k.fillStyle = "#0B1120"; k.beginPath(); k.arc(cx, cy, w * 0.34, 0, 2 * Math.PI); k.fill(); // a record
    k.strokeStyle = "rgba(127,231,220,0.28)"; k.lineWidth = 2; for (let r = 0.13; r < 0.33; r += 0.035) { k.beginPath(); k.arc(cx, cy, w * r, 0, 2 * Math.PI); k.stroke(); }
    k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(cx, cy, w * 0.1, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#0B1120"; k.beginPath(); k.arc(cx, cy, w * 0.022, 0, 2 * Math.PI); k.fill();
    k.fillStyle = "rgba(240,253,250,0.95)"; rr(k, w * 0.16, h * 0.7, w * 0.62, 24, 12); k.fillStyle = "rgba(11,17,32,0.45)"; rr(k, w * 0.16, h * 0.7 + 40, w * 0.4, 18, 9); },
  (k, w, h) => { cardBg(k, w, h, "#0F172A", "#316879"); for (let i = 0; i < 5; i++) { const y = h * 0.17 + i * h * 0.13; k.fillStyle = i ? "#5CE0D2" : "#7FE7DC"; k.beginPath(); k.arc(w * 0.22, y, i ? 22 : 28, 0, 2 * Math.PI); k.fill(); // ranked dots
    k.fillStyle = `rgba(240,253,250,${0.95 - i * 0.13})`; rr(k, w * 0.36, y - 11, w * (0.48 - i * 0.05), 22, 11); } },
  (k, w, h) => { cardBg(k, w, h, "#5CE0D2", "#316879"); const cx = w / 2, cy = h * 0.42; k.lineCap = "round"; k.lineWidth = 36; k.strokeStyle = "rgba(11,17,32,0.28)"; k.beginPath(); k.arc(cx, cy, w * 0.29, 0, 2 * Math.PI); k.stroke(); // a ring
    k.strokeStyle = "#F0FDFA"; k.beginPath(); k.arc(cx, cy, w * 0.29, -HALF, -HALF + 2 * Math.PI * 0.72); k.stroke(); k.fillStyle = "#0B1120"; rr(k, w * 0.3, cy - 15, w * 0.4, 30, 15);
    k.fillStyle = "rgba(11,17,32,0.7)"; rr(k, w * 0.2, h * 0.73, w * 0.6, 22, 11); },
  (k, w, h) => { cardBg(k, w, h, "#316879", "#0F172A"); [0.72, 0.5, 0.88, 0.36, 0.6].forEach((v, i) => { k.fillStyle = i === 2 ? "#7FE7DC" : "rgba(127,231,220,0.55)"; rr(k, w * 0.12 + i * w * 0.157, h * 0.7 - v * h * 0.48, w * 0.11, v * h * 0.48, 10); }); // genre bars
    k.fillStyle = "rgba(240,253,250,0.9)"; rr(k, w * 0.16, h * 0.77, w * 0.5, 20, 10); },
  (k, w, h) => { cardBg(k, w, h, "#7FE7DC", "#5CE0D2"); const cx = w / 2, cy = h * 0.42, r = w * 0.31; k.strokeStyle = "#0B1120"; k.lineWidth = 7; k.beginPath(); k.arc(cx, cy, r, 0, 2 * Math.PI); k.stroke(); // a globe
    for (const e of [0.36, 0.76]) { k.beginPath(); k.ellipse(cx, cy, r * e, r, 0, 0, 2 * Math.PI); k.stroke(); } for (const yy of [-0.5, 0, 0.5]) { const hw = r * Math.sqrt(1 - yy * yy); k.beginPath(); k.moveTo(cx - hw, cy + yy * r); k.lineTo(cx + hw, cy + yy * r); k.stroke(); }
    k.fillStyle = "rgba(11,17,32,0.72)"; rr(k, w * 0.18, h * 0.74, w * 0.55, 20, 10); },
];
const FACE_TEX = FACES.map((f) => canvasTex(300, 533, f));
const BADGE_TEX = canvasTex(128, 128, (k, w, h) => { const cx = w / 2, cy = h / 2; k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(cx, cy, 58, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#0B1120"; k.lineWidth = 9; k.lineCap = "round"; k.lineJoin = "round";
  k.beginPath(); k.moveTo(cx, cy + 12); k.lineTo(cx, cy - 26); k.moveTo(cx - 14, cy - 12); k.lineTo(cx, cy - 26); k.lineTo(cx + 14, cy - 12); k.stroke(); k.beginPath(); k.moveTo(cx - 24, cy - 2); k.lineTo(cx - 24, cy + 24); k.lineTo(cx + 24, cy + 24); k.lineTo(cx + 24, cy - 2); k.stroke(); }); // a generic share icon
const BADGE_AT = v3(CW / 2 - 0.022, -CH / 2 + 0.022, 0.003);
function makeCard(tex) { const g = new THREE.Group(); g.add(box(CW, CH, 0.006, M.ink, 0, 0, -0.0035, 0.012)); const f = plane(CW * 0.985, CH * 0.988, tex); g.add(f);
  const b = plane(0.032, 0.032, BADGE_TEX); b.position.copy(BADGE_AT); b.renderOrder = 3; g.add(b); g.userData = { face: f, badge: b }; return g; }
const cards = FACE_TEX.map((tx) => { const c = makeCard(tx); stage.add(c); return c; }); // card 0 is the one cut out of the sheet (frame 0)
const cardGlow = glowSprite(0.45, 0); stage.add(cardGlow);

// --- the phone: a generic handset; its screen plays the stories with a segmented bar on top
const PH_W = 0.19, PH_H = 0.39, PH_D = 0.016, SCR_W = PH_W - 0.016, SCR_H = PH_H - 0.026;
const PHONE = new THREE.Group(); stage.add(PHONE);
PHONE.add(box(PH_W, PH_H, PH_D, M.ink, 0, 0, 0, 0.026));
const SCR_OFF = canvasTex(64, 112, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#111C30"); g.addColorStop(1, "#0B1120"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const screen = plane(SCR_W, SCR_H, SCR_OFF); screen.position.z = PH_D / 2 + 0.0008; PHONE.add(screen);
const NSEG = 5, SEG_G = 0.004, SEG_W = (SCR_W - 0.02 - SEG_G * (NSEG - 1)) / NSEG, SEG_Y = SCR_H / 2 - 0.012;
const SEG_BG = [], SEG_FG = [];
for (let i = 0; i < NSEG; i++) { const x = -SCR_W / 2 + 0.01 + SEG_W / 2 + i * (SEG_W + SEG_G);
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(SEG_W, 0.0042), new THREE.MeshBasicMaterial({ color: "#F0FDFA", transparent: true, opacity: 0.35, toneMapped: false })); bg.position.set(x, SEG_Y, PH_D / 2 + 0.0014); PHONE.add(bg); SEG_BG.push(bg);
  const fgG = new THREE.PlaneGeometry(SEG_W, 0.0042); fgG.translate(SEG_W / 2, 0, 0); const fg = new THREE.Mesh(fgG, new THREE.MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false })); fg.position.set(x - SEG_W / 2, SEG_Y, PH_D / 2 + 0.0018); PHONE.add(fg); SEG_FG.push(fg); }
const SCREEN_Z = PH_D / 2 + 0.0008;

// --- pre-made images: towers of stacked cards (edge stripes) with a face on top; mini cards stream into them from the phone
const TOWER_TEX = canvasTex(64, 256, (k, w, h) => { for (let y = 0; y < h; y += 4) { const j = (y / 4) % 4; k.fillStyle = ["#7FE7DC", "#316879", "#5CE0D2", "#1B2638"][j]; k.fillRect(0, y, w, 3); k.fillStyle = "#0B1120"; k.fillRect(0, y + 3, w, 1); } });
const NT = 9, towers = [];
for (let i = 0; i < NT; i++) { const a = -1.05 + (2.1 * i) / (NT - 1), R = 0.5 + 0.12 * hash(i, 21), tx = TOWER_TEX.clone(); tx.wrapT = THREE.RepeatWrapping; tx.needsUpdate = true;
  const sm = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 }), top = new THREE.MeshBasicMaterial({ map: FACE_TEX[i % 5], toneMapped: false });
  const g = new THREE.BoxGeometry(CW * 0.92, 1, CH * 0.92); g.translate(0, 0.5, 0); const m = new THREE.Mesh(g, [sm, sm, top, sm, sm, sm]); m.castShadow = true; m.receiveShadow = true;
  m.position.set(R * Math.sin(a), 0, -0.12 - R * Math.cos(a) * 0.75); m.rotation.y = -a * 0.6; stage.add(m); towers.push({ m, tx, h: 0.22 + 0.3 * hash(i, 22), t0: 0 }); }
const minis = Array.from({ length: 12 }, (_, i) => { const c = makeCard(FACE_TEX[i % 5]); c.scale.setScalar(0.42); c.userData.badge.visible = false; stage.add(c); return c; });

// --- the aura card: a larger card whose face blooms into a two-colour aura (drawn live), with a trading card on its back
const AS = 1.3, AUW = CW * AS, AUH = CH * AS;
const AURA_CV = document.createElement("canvas"); AURA_CV.width = 300; AURA_CV.height = 533; const AURA_TEX = new THREE.CanvasTexture(AURA_CV); AURA_TEX.colorSpace = THREE.SRGBColorSpace; AURA_TEX.anisotropy = 8;
const MOOD_COL = ["#7FE7DC", "#5CE0D2", "#316879", "#F59E0B", "#64748B", "#F0FDFA"], TOP2 = [3, 0]; // six mood orbs in app palette tints; the top two blend
function drawAura(t, bloom) { const k = AURA_CV.getContext("2d"), w = 300, h = 533; k.save(); k.clearRect(0, 0, w, h); k.beginPath(); k.roundRect(0, 0, w, h, 30); k.clip();
  k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(49,104,121,0.75)"); g.addColorStop(1, "rgba(49,104,121,0.1)"); k.fillStyle = g; k.fillRect(0, 0, w, h); }
  if (bloom < 1) { k.globalAlpha = 1 - bloom; k.strokeStyle = "rgba(127,231,220,0.95)"; k.lineWidth = 7; k.setLineDash([14, 12]); k.beginPath(); k.arc(w / 2, h * 0.42, w * 0.3, 0, 2 * Math.PI); k.stroke(); k.setLineDash([]);
    k.fillStyle = "rgba(240,253,250,0.35)"; rr(k, w * 0.2, h * 0.76, w * 0.6, 22, 11); k.globalAlpha = 1; }
  if (bloom > 0) { k.globalAlpha = bloom; k.filter = "blur(26px)"; const sw = t * 1.6;
    [[MOOD_COL[TOP2[0]], 0], [MOOD_COL[TOP2[1]], Math.PI]].forEach(([c, ph]) => { const x = w / 2 + Math.cos(sw + ph) * w * 0.24, y = h * 0.45 + Math.sin(sw * 0.8 + ph) * h * 0.2, r = w * (0.62 + 0.08 * Math.sin(sw * 1.3 + ph));
      const g = k.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, "rgba(15,23,42,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
    const g = k.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, w * 0.32); g.addColorStop(0, "rgba(240,253,250,0.75)"); g.addColorStop(1, "rgba(240,253,250,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); k.filter = "none";
    k.fillStyle = "rgba(11,17,32,0.55)"; rr(k, w * 0.2, h * 0.8, w * 0.6, 22, 11); k.globalAlpha = 1; }
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 10; k.beginPath(); k.roundRect(12, 12, w - 24, h - 24, 22); k.stroke();
  k.restore(); AURA_TEX.needsUpdate = true; }
const TRADE_TEX = [0, 1, 2].map((v) => canvasTex(300, 533, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 0, 0, w, h, 30); k.strokeStyle = v ? "#5CE0D2" : "#7FE7DC"; k.lineWidth = 10; k.beginPath(); k.roundRect(12, 12, w - 24, h - 24, 22); k.stroke();
  const g = k.createLinearGradient(0, 40, w, 330); g.addColorStop(0, v === 1 ? "#316879" : "#5CE0D2"); g.addColorStop(1, v === 2 ? "#316879" : "#7FE7DC"); k.fillStyle = g; rr(k, 34, 40, w - 68, 300, 18); // window
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(w / 2, 150, 54, 0, 2 * Math.PI); k.fill(); k.beginPath(); k.ellipse(w / 2, 330, 108, 110, 0, Math.PI, 2 * Math.PI); k.fill(); // a generic silhouette
  k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 10; i++) { const a = -HALF + (i * Math.PI) / 5, r = i % 2 ? 11 : 26; k.lineTo(70 + r * Math.cos(a), 76 + r * Math.sin(a)); } k.closePath(); k.fill(); // star
  k.fillStyle = "rgba(240,253,250,0.92)"; rr(k, 40, 372, w - 110, 24, 12); k.fillStyle = "rgba(127,231,220,0.75)"; rr(k, 40, 414, w - 150, 18, 9); k.fillStyle = "rgba(127,231,220,0.45)"; rr(k, 40, 448, w - 180, 18, 9); }));
const HERO = new THREE.Group(); stage.add(HERO);
{ HERO.add(box(AUW, AUH, 0.008, M.ink, 0, 0, 0, 0.016)); const f = plane(AUW * 0.985, AUH * 0.988, AURA_TEX); f.position.z = 0.0042; HERO.add(f); const b = plane(AUW * 0.985, AUH * 0.988, TRADE_TEX[0]); b.position.z = -0.0042; b.rotation.y = Math.PI; HERO.add(b); }
const heroGlow = glowSprite(0.5, 0); stage.add(heroGlow);
const orbs = MOOD_COL.map((c) => { const o = sph(0.022, new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.45, roughness: 0.25, clearcoat: 1 })); o.castShadow = false; stage.add(o); return o; });
const orbGlows = TOP2.map(() => { const g = glowSprite(0.16, 0); stage.add(g); return g; });
const trades = [1, 2].map((v) => { const g = new THREE.Group(); g.add(box(AUW, AUH, 0.008, M.ink, 0, 0, 0, 0.016)); const f = plane(AUW * 0.985, AUH * 0.988, TRADE_TEX[v]); f.position.z = 0.0042; g.add(f); stage.add(g); return g; });
const SHEEN_TEX = canvasTex(256, 64, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255,0.75)"); g.addColorStop(1, "rgba(255,255,255,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const sheen = plane(0.07, AUH * 1.25, SHEEN_TEX, { depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }); sheen.renderOrder = 7; stage.add(sheen);

// --- the report: a thick stapled stack of pages (title bar + text lines, all blank bars); four pages peel off and become cards
const RP_W = 0.26, RP_H = 0.34, RP_D = 0.05;
const REPORT_TEX = canvasTex(390, 510, (k, w, h) => { k.fillStyle = "#DCE3E8"; k.fillRect(0, 0, w, h); k.fillStyle = "#1B2638"; k.fillRect(30, 34, w * 0.56, 24); k.fillStyle = "rgba(27,38,56,0.5)"; k.fillRect(30, 70, w * 0.34, 12);
  for (let r = 0; r < 20; r++) { k.fillStyle = "rgba(27,38,56,0.32)"; k.fillRect(30, 108 + r * 18, (w - 60) * (r % 7 === 6 ? 0.55 : 1) - 26 * hash(r, 3), 7); }
  k.strokeStyle = "rgba(27,38,56,0.35)"; k.lineWidth = 2; for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) k.strokeRect(30 + c * 83, 446 + r * 0, 83, 26); });
const PAGE_EDGE = canvasTex(128, 32, (k, w, h) => { k.fillStyle = "#CBD5DC"; k.fillRect(0, 0, w, h); for (let y = 1; y < h; y += 2) { k.fillStyle = "rgba(90,104,124,0.45)"; k.fillRect(0, y, w, 1); } });
const REPORT = new THREE.Group(); stage.add(REPORT);
{ const em = new THREE.MeshStandardMaterial({ map: PAGE_EDGE, roughness: 0.9 }), fm = new THREE.MeshStandardMaterial({ map: REPORT_TEX, roughness: 0.85 }), bm = mat("#C3CDD3", { roughness: 0.9 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(RP_W, RP_H, RP_D), [em, em, em, em, fm, bm]); m.castShadow = true; m.receiveShadow = true; REPORT.add(m);
  REPORT.add(box(0.07, 0.022, RP_D + 0.012, M.dark, 0, RP_H / 2 - 0.004, 0, 0.004)); } // binder clip
const pages = [0, 1, 2, 3].map(() => { const p = plane(RP_W * 0.98, RP_H * 0.98, REPORT_TEX, { side: THREE.DoubleSide }); p.renderOrder = 2; stage.add(p); return p; });

// --- date chips (dark pill, mint text)
const chipTex = (txt) => canvasTex(360, 150, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, w - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, w - 8, h - 8, 50); k.stroke();
  k.fillStyle = "#F0FDFA"; k.font = '400 96px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, w / 2, h / 2 + 6); });
const chips = ["2019", "2021", "2026"].map((y) => { const p = plane(0.12, 0.05, chipTex(y)); p.renderOrder = 8; p.material.depthTest = false; stage.add(p); return p; });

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

// ------------------------------------------------------------------ camera: the card table (this episode's choreography): close on the
// raw-data sheet and its cut-out card → pull back while the sheet deals a fan of cards → a phone rises and the cards fly into the app →
// each story pops back out as its own card → crane up over towers of pre-made cards → close on one card: mood orbs merge into an aura →
// it flips into a trading card and two more fan out → a report drops and its pages become cards → CTA. Frame 0 has two art-directed
// candidates (A: frontal close-up, the card half pulled out of its cut in the sheet; B: low angle, the card standing on the floor in
// front of the towering sheet); ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0.02, 0.812, 1.395], [0.02, 0.69, 0]), B: K([0.483, 0.834, 1.204], [0, 0.255, 0.12]) };
const LOOK = { A: { sheetS: 1.08, sheetP: [0, 0, -0.05], sheetR: 0, card: [0.058, 0.547, 0.07], cardR: [0.06, -0.42, 0.05], glow: 0.9 },
  B: { sheetS: 1.2, sheetP: [0, 0.018, 0.828], sheetR: -Math.PI / 2, card: [0, CH / 2 + 0.037, 0], cardR: [0, 0.42, 0], glow: 0.7 } }; // B: the sheet lies flat, the card stands up behind its cut
const FRAME0 = "B";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK], F0L = LOOK[CANDK];
const H1 = K([0, 0.8, 2.3], [0, 0.5, 0.05]), H1b = push(H1, 0.97);
const D1 = K([0, 0.986, 2.015], [0, 0.745, 0.05]), D1b = push(D1, 0.96);
const PHC = K([0, 0.637, 1.335], [0, 0.52, 0]); // close on the phone for the story bar
const P1 = K([0, 0.678, 1.923], [0, 0.51, 0]), P1b = push(P1, 0.97);
const TW = K([0, 2.0, 2.504], [0, 0.41, -0.25]), TWb = push(TW, 0.97);
const A1 = K([0, 0.668, 1.455], [0, 0.545, 0.05]), A1b = push(A1, 0.95);
const A2 = K([0.33, 0.62, 1.92], [0, 0.5, 0.05]), A2b = push(A2, 0.97);
const R0 = K([0, 0.497, 1.347], [0, 0.315, 0.05]), R0b = push(R0, 0.97); // close on the report as it lands
const R1 = K([0, 0.733, 1.985], [0, 0.495, 0.05]), R1b = push(R1, 0.97);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [1.3, ...H1], [3.4, ...H1b], [4.3, ...D1], [5.9, ...D1b], [7.0, ...PHC], [7.9, ...P1], [10.2, ...P1b], [11.4, ...TW], [14.2, ...TWb],
  [15.0, ...A1], [18.6, ...A1b], [19.7, ...A2], [22.2, ...A2b], [23.0, ...R0], [23.75, ...R0b], [24.4, ...R1], [26.0, ...R1b], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), tmpV = v3(0, 0, 0);

// ------------------------------------------------------------------ card choreography (cards 0–4)
const CUT = v3(0, HOLE.y, -0.05 + SH_D / 2 + 0.004); // where card 0 sits inside its cut (standard sheet place)
const FAN = (i, n, sp, y, z) => ({ p: v3((i - (n - 1) / 2) * sp, y - 0.012 * (i - (n - 1) / 2) ** 2, z + 0.004 * i), rz: -(i - (n - 1) / 2) * 0.09 });
const DEAL_SLOT = [2, 0, 1, 3, 4]; // card 0 takes the middle of the fan
const DEAL_FROM = [null, v3(-0.13, 0.66, -0.03), v3(0.15, 0.24, -0.03), v3(-0.12, 0.2, -0.03), v3(0.14, 0.62, -0.03)]; // rows of the sheet the cards come out of
const APP_ORDER = [4, 3, 2, 1, 0]; // order in which the fan flies into the phone (card 0 last → its face is on the screen)
const PH_AT = v3(0, 0.42, 0), SCR_AT = v3(0, 0.42, SCREEN_Z + 0.004);
const POP_SLOT = [v3(-0.205, 0.56, 0.02), v3(0.205, 0.56, 0.02), v3(-0.205, 0.285, 0.02), v3(0.205, 0.285, 0.02)];
const FACT = (i) => ({ p: v3([-0.24, -0.08, 0.08, 0.24][i], 0.5 - (i === 0 || i === 3 ? 0.035 : 0), 0.12), rz: [0.12, 0.04, -0.04, -0.12][i] });
const RP_AT = v3(0, RP_H / 2, 0);
function cardPose(i, t) { // → { p, r: [x, y, z], s, vis, badge (0..1) }
  // hook: card 0 in front of its cut (frame 0) → frontal; others dealt from the sheet into the fan
  if (t < T.intoApp[0]) {
    const fu = E.inOut(ramp(t, ...T.fanUp)), slot = DEAL_SLOT[i], a = FAN(slot, 5, 0.088, 0.47, 0.16), b = FAN(slot, 5, 0.07, 0.82, 0.12), fp = a.p.clone().lerp(b.p, fu), frz = lerp(a.rz, b.rz, fu), fs = lerp(1, 0.82, fu);
    if (i === 0) { const lu = E.inOut(ramp(t, ...T.lift)), du = E.inOut(ramp(t, T.deal[0] - 0.1, T.deal[0] + 0.25)), p0 = v3(...F0L.card), p1 = v3(0, 0.48, 0.16);
      const p = p0.clone().lerp(p1, lu).lerp(fp, du); return { p, r: [F0L.cardR[0] * (1 - lu), F0L.cardR[1] * (1 - lu), lerp(F0L.cardR[2] * (1 - lu), frz, du)], s: lerp(1, fs, du), vis: 1, badge: 0 }; }
    const k = DEAL_SLOT[i] < 2 ? DEAL_SLOT[i] : DEAL_SLOT[i] - 1, ts = T.deal[0] + k * 0.13, u = ramp(t, ts, ts + 0.32, E.out);
    if (u <= 0) return { vis: 0 };
    const p = arc(DEAL_FROM[i], fp, u, 0.06); return { p, r: [0, (1 - u) * 1.2 * (i % 2 ? 1 : -1), frz * u], s: lerp(0.55, fs, u), vis: 1, badge: 0 }; }
  // into the app: each card flies into the screen and vanishes there
  if (t < T.pops[0] - 0.02) { const k = APP_ORDER.indexOf(i), ts = T.intoApp[0] + k * 0.15, u = ramp(t, ts, ts + 0.36, E.inOut), b = FAN(DEAL_SLOT[i], 5, 0.07, 0.82, 0.12);
    if (u >= 1) return { vis: 0 }; return { p: arc(b.p, SCR_AT, u, 0.05), r: [0, 0, b.rz * (1 - u)], s: lerp(0.82, SCR_W / CW, u) * (1 - 0.15 * u), vis: 1, badge: 0 }; }
  // stories: cards 0–3 pop back out of the phone into the 2 × 2 frame; badges pop on "shareable"
  if (t < T.tradeOut[1] && i < 4) { if (t < T.pops[i]) return { vis: 0 }; const u = ramp(t, T.pops[i], T.pops[i] + 0.3, E.outBack), sl = POP_SLOT[i];
    const out = ramp(t, T.towersOut[0] + i * 0.04, T.towersOut[0] + 0.3 + i * 0.04, E.inBack); if (out >= 1) return { vis: 0 };
    const p = SCR_AT.clone().lerp(sl, clamp(u)).add(v3(0, 0, 0.04 * Math.sin(Math.PI * clamp(u)))), bd = i < 3 ? ramp(t, T.share, T.share + 0.2, E.outBack) : ramp(t, T.pops[3] + 0.1, T.pops[3] + 0.3, E.outBack);
    return { p: p.add(v3(0, -0.3 * out, 0)), r: [0, (sl.x > 0 ? -1 : 1) * 0.22 * clamp(u), 0], s: Math.max(0.001, lerp(0.35, 0.8, u) * (1 - out)), vis: 1, badge: bd }; }
  // payoff: four report pages become fact cards (cards 0–3)
  if (i < 4 && t >= T.peel[0]) { const ts = T.peel[i], u = ramp(t, ts + 0.2, ts + 0.42, E.outBack); if (u <= 0) return { vis: 0 }; const f = FACT(i), ex = ramp(t, T.ctaClear[0] - 0.05, T.ctaClear[0] + 0.15, E.inBack);
    const bd = ramp(t, T.fanDone, T.fanDone + 0.2, E.outBack); return { p: f.p, r: [0, 0, f.rz], s: Math.max(0.001, 0.9 * clamp(u) * (1 - ex)), vis: ex < 1 ? 1 : 0, badge: bd }; }
  return { vis: 0 }; }

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- the raw-data sheet: frame-0 place → standard place on the lift; sinks after the deal
  { const lu = E.inOut(ramp(t, ...T.lift)), so = E.in(ramp(t, ...T.sheetOut)), s = lerp(F0L.sheetS, 1, lu); SHEET.scale.setScalar(Math.max(0.001, s * (1 - 0.3 * so)));
    const lz = 1 - (1 - lu) ** 2; // a flat frame-0 sheet slides back faster than it stands up, so it clears the card
    SHEET.position.set(lerp(F0L.sheetP[0], 0, lu), lerp(F0L.sheetP[1], 0, lu) - 0.9 * so, lerp(F0L.sheetP[2], -0.05, lz)); SHEET.rotation.x = lerp(F0L.sheetR, 0, lu); SHEET.visible = so < 1;
    sheetGlow.material.opacity = (THUMB ? 1 : 1 - ramp(t, 0.6, 1.4)) * 0.75 + 0.6 * pulse(t, T.deal[0], 0.5); sheetGlow.visible = sheetGlow.material.opacity > 0.01 && SHEET.visible;
    sheetGlow.material.depthTest = !(F0L.sheetR && lu < 1); } // a flat sheet would slice the glow sprite

  // --- story cards
  cards.forEach((cd, i) => { const ps = cardPose(i, t); cd.visible = !!ps.vis && cl < 1; if (!cd.visible) return; cd.position.copy(ps.p); cd.rotation.set(...ps.r); cd.scale.setScalar(Math.max(0.001, ps.s));
    const b = cd.userData.badge, bs = ps.badge || 0, bp = 1 + 0.35 * (pulse(t, T.share + 0.25, 0.4) + pulse(t, T.pops[3] + 0.35, 0.4) + pulse(t, T.fanDone + 0.25, 0.4)); b.visible = bs > 0.01; b.scale.setScalar(Math.max(0.001, bs * bp)); });
  { const p = cards[0].position, g = (THUMB ? 1 : 1 - ramp(t, 0.5, 1.2)) * F0L.glow + 0.9 * pulse(t, T.glow - 0.05, 0.7); cardGlow.position.set(p.x, p.y, p.z - 0.03); cardGlow.material.opacity = g; cardGlow.visible = g > 0.01 && cards[0].visible; }

  // --- the phone rises; its screen shows the cards that fly in, then plays the stories (segmented bar)
  { const pi = E.outBack(ramp(t, ...T.phoneIn)), po = E.in(ramp(t, T.towersOut[0] + 0.1, T.towersOut[1] + 0.05)); PHONE.visible = pi > 0.002 && po < 1 && cl < 1;
    PHONE.position.set(PH_AT.x, lerp(-0.25, PH_AT.y, pi) - 0.75 * po, PH_AT.z); PHONE.rotation.set(0, 0.06 * Math.sin(t * 0.7), 0); PHONE.scale.setScalar(Math.max(0.001, 1 - 0.3 * po));
    let face = -1; APP_ORDER.forEach((ci, k) => { if (t >= T.intoApp[0] + k * 0.15 + 0.3) face = ci; }); T.pops.forEach((p, k) => { if (t >= p) face = k + 1; });
    screen.material.map = face < 0 ? SCR_OFF : FACE_TEX[face];
    const bo = ramp(t, T.bar, T.bar + 0.15); const segT = [T.bar, ...T.pops, T.pops[3] + 1.1];
    SEG_BG.forEach((s, k) => { s.visible = bo > 0.01; s.material.opacity = 0.35 * bo; SEG_FG[k].visible = bo > 0.01; SEG_FG[k].scale.x = Math.max(0.001, ramp(t, segT[k], segT[k + 1], E.lin)); }); }

  // --- 2019 / 2021 / 2026 chips (camera space, under the subject)
  [[T.chip19, T.intoApp[1] + 0.3], [T.chip21, T.orbs - 0.1], [T.chip26, T.fanT[0] - 0.05]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1555, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- towers of pre-made cards rise behind the phone; mini cards stream from the screen onto them
  { const tO = E.in(ramp(t, ...T.towersOut)); const ORDER = [4, 3, 5, 2, 6, 1, 7, 0, 8], span = T.towers[1] - T.towers[0];
    towers.forEach((tw, i) => { const ts = T.towers[0] + (ORDER.indexOf(i) / (NT - 1)) * (span - 0.5), g = E.outBack(ramp(t, ts, ts + 0.55)), hh = Math.max(0.001, tw.h * g * (1 - tO));
      tw.m.visible = g > 0.002 && tO < 1 && cl < 1; tw.m.scale.y = hh; tw.tx.repeat.set(1, hh * 60); });
    minis.forEach((mc, k) => { const per = 0.55, ph = (t - T.stream[0] - k * (per / minis.length) * 2) / per, cyc = Math.floor(ph), u = ph - cyc; const on = t > T.stream[0] && t < T.stream[1] && ph >= 0;
      mc.visible = on && cl < 1; if (!on) return; const tw = towers[(k * 5 + cyc * 4) % NT], top = tw.m.position.clone().add(v3(0, tw.m.scale.y + 0.01, 0));
      mc.position.copy(arc(SCR_AT, top, u, 0.25)); mc.rotation.set(-HALF * u, tw.m.rotation.y * u, 0.6 * Math.sin(u * 3 + k)); mc.scale.setScalar(Math.max(0.001, 0.42 * (1 - 0.5 * u))); }); }

  // --- the aura card: rises; six mood orbs; the top two grow, fly in and the face blooms into a two-colour aura; flips into a trading card
  { const hi = E.outBack(ramp(t, ...T.heroIn)), ho = E.inBack(ramp(t, ...T.tradeOut)); HERO.visible = hi > 0.002 && ho < 1 && cl < 1;
    const hop = 0.045 * Math.sin(Math.PI * ramp(t, ...T.flip, E.lin)), fl = E.inOut(ramp(t, ...T.flip));
    HERO.position.set(0, lerp(-0.25, 0.45, hi) + hop - 0.5 * ho, 0.05); HERO.rotation.set(0, Math.PI * fl + 0.06 * Math.sin(t * 0.9), 0); HERO.scale.setScalar(Math.max(0.001, 1 - 0.3 * ho));
    const bloom = ramp(t, ...T.bloom, E.out); if (HERO.visible && t < T.flip[1]) drawAura(t, bloom);
    const hg = 0.5 * pulse(t, T.bloom[0], 0.9) + 0.2 * bloom * (1 - fl); heroGlow.position.set(0, HERO.position.y, 0.0); heroGlow.material.opacity = hg; heroGlow.visible = hg > 0.01 && HERO.visible;
    orbs.forEach((o, k) => { const oi = E.outBack(ramp(t, T.orbs + k * 0.05, T.orbs + k * 0.05 + 0.25)), top = TOP2.includes(k), gone = top ? 0 : E.inBack(ramp(t, T.two + 0.05, T.two + 0.35)), mg = top ? ramp(t, T.merge[0] + TOP2.indexOf(k) * 0.08, T.merge[1], E.in) : 0;
      const a = (k / 6) * Math.PI * 2 + 0.5 * (t - T.orbs), ring = v3(0.165 * Math.cos(a), 0.45 + 0.19 * Math.sin(a), 0.11), p = ring.lerp(v3(0, 0.45, 0.06), mg); o.position.copy(p);
      const s = oi * (1 - gone) * (top ? 1 + 0.7 * E.outBack(ramp(t, T.two, T.two + 0.25)) : 1) * (1 - 0.6 * mg); o.visible = s > 0.002 && mg < 1 && cl < 1; o.scale.setScalar(Math.max(0.001, s));
      if (top) { const gl = orbGlows[TOP2.indexOf(k)]; gl.position.copy(p); gl.material.opacity = 0.8 * ramp(t, T.two, T.two + 0.2) * (1 - mg); gl.visible = gl.material.opacity > 0.01 && o.visible; } });
    trades.forEach((tr, k) => { const u = E.outBack(ramp(t, T.fanT[0] + k * 0.1, T.fanT[1] + k * 0.1)), s = k ? 1 : -1; tr.visible = u > 0.002 && ho < 1 && cl < 1;
      tr.position.set(s * 0.215 * u, 0.42 + 0.03 * u - 0.5 * ho, 0.05 - 0.03); tr.rotation.set(0, -s * 0.2 * u, -s * 0.14 * u); tr.scale.setScalar(Math.max(0.001, 0.9 * (1 - 0.3 * ho))); });
    const su = ramp(t, ...T.sheen, E.inOut); sheen.visible = su > 0 && su < 1 && HERO.visible; sheen.position.set(lerp(-AUW * 0.7, AUW * 0.7, su), HERO.position.y, 0.05 + 0.006); sheen.rotation.set(0, 0, -0.35); }

  // --- payoff: the report drops on "report"; its pages peel off one by one and become fact cards; it sinks away
  { const hov = E.out(ramp(t, T.tradeOut[0], T.report - 0.4)), fall = ramp(t, T.report - 0.22, T.report, E.in), out = E.in(ramp(t, ...T.reportOut)), np = T.peel.filter((p) => t >= p + 0.2).length;
    // the report slides in at hover height as the trading cards clear (kept below the caption band), then slams down on "report"
    REPORT.visible = hov > 0 && out < 1 && cl < 1; const sq = squash(t, T.report, 0.14);
    REPORT.position.set(RP_AT.x + 0.55 * (1 - hov), RP_AT.y + 0.12 * (1 - fall) + 0.01 * Math.sin(t * 5) * (1 - fall) * hov - 0.45 * out, RP_AT.z); REPORT.scale.set(1 + sq * 0.4, 1 - sq, Math.max(0.05, 1 - 0.18 * np)); REPORT.rotation.set(0, 0.04 * Math.sin(t) - 0.5 * (1 - hov), -0.06 * (1 - fall) * hov - 0.25 * (1 - hov));
    pages.forEach((pg, k) => { const ts = T.peel[k], u = ramp(t, ts, ts + 0.42, E.inOut), f = FACT(k); pg.visible = u > 0 && u < 0.62 && REPORT.visible;
      if (!pg.visible) return; const from = v3(0, RP_AT.y, RP_D / 2 + 0.003), to = f.p.clone(); pg.position.copy(arc(from, to, u, 0.12)); pg.rotation.set(-0.5 * Math.sin(Math.PI * u), Math.PI * 2 * u * 0.5, f.rz * u);
      const sx = lerp(1, (CW * 0.9) / RP_W, u), sy = lerp(1, (CH * 0.9) / RP_H, u); pg.scale.set(sx, sy, 1); pg.material.opacity = 1 - ramp(u, 0.45, 0.62); }); }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lStory", T.labStory); lab("l535", T.lab535); lab("lMood", T.labMood); lab("lPro", T.labPro);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–32: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
