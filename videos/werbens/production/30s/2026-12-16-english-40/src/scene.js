// Werbens · 30 s English-40 — "SOAP / OPERA?" (why TV dramas are called soap operas: the term comes from radio dramas' original
// sponsorship by soap manufacturers (Wikipedia "Soap opera", citing Oxford Reference); in the 1930s daily daytime radio serials were
// paid for by soap makers — Ma Perkins, "sometimes called Oxydol's Own Ma Perkins", 1933–1960, sponsored for most of its run by
// Procter & Gamble's Oxydol (Wikipedia "Ma Perkins"; St. James Encyclopedia of Popular Culture); its commercials usually repeated the
// product name at least two dozen times per episode (St. James Encyclopedia); each episode ended with the story to be continued
// (Wikipedia "Soap opera"); P&G's Guiding Light ran on radio from 1937 and on TV from 1952 to 2009, 72 years (Wikipedia "Guiding
// Light")), in the accepted 'Satisfying Product Theatre' style on the app.werbens.com dark-navy theme (context/17; live site down
// 2026-12-16, last verified snapshot 2026-12-14). Original generic radio, TV, soap bars and pawns; no Oxydol, P&G or other logo, box
// or packaging; no real actor or person.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT, NAMES, NAME_TIMES, YEARS } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "SOAP OPERA? ×0123456789 24+ TIMES 72 YEARS COME BACK SIGN IT 1930s 1933–1960 OXYDOL'S OWN MA PERKINS P&G'S GUIDING LIGHT TO BE CONTINUED… MTWF")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL tabletop set on one sideboard —
// a 1930s-style radio (rounded-shoulder cabinet, slatted grille, amber dial, two knobs) that can turn into a 1950s-style TV (screen
// showing a drama: two figures and a heart; rabbit-ear antenna); a plain white soap bar (bubbles); three sponsor soap bars and coins
// (left); a show card on an easel (right: sponsor line + title, text only); a weekday strip M T W T F (front); four listener pawns and
// one pawn for the radio mother. Everything is generic: no Oxydol, P&G or other logo, box or packaging, no real radio or TV model, no
// real actor or person; pawns are the series' own. Palette: app.werbens.com (navy / teal / mint / white / amber accent; slate).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.5, clearcoat: 0.3 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), tealD: mat("#1F4C5A", { roughness: 0.42 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.4, clearcoat: 0.6 }),
  whiteB: mat("#DCEBEA", { roughness: 0.4, clearcoat: 0.6 }), amber: mat("#E8920B", { roughness: 0.45, clearcoat: 0.5 }), soap: mat("#F4FBFA", { roughness: 0.25, clearcoat: 0.9 }),
  coin: new THREE.MeshPhysicalMaterial({ color: "#F2A81E", metalness: 0.75, roughness: 0.3, clearcoat: 0.6 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; sp.visible = false; stage.add(sp); return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const camFace = (o) => { o.renderOrder = 8; o.visible = false; stage.add(o); return o; };
const txt = (k, s, x, y, px, col, font = "IDBK", maxW = 0) => { k.font = `400 ${px}px "${font}"`; if (maxW) while (k.measureText(s).width > maxW && px > 10) { px -= 2; k.font = `400 ${px}px "${font}"`; }
  k.fillStyle = col; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(s, x, y); };

// --- the sideboard (one long low cabinet), a dark wall behind it with faint teal stripes (a 1930s room, kept dim)
const TT = 0.05, SB_W = 1.5, SB_D = 0.66, SB_Z = 0.1;
const SB_M = mat("#16213A", { roughness: 0.8, clearcoat: 0 }), SB_T = mat("#1A3442", { roughness: 0.7, clearcoat: 0 });
stage.add(box(SB_W, TT, SB_D, SB_M, 0, TT / 2, SB_Z, 0.006), box(SB_W + 0.01, 0.006, SB_D + 0.01, SB_T, 0, TT - 0.003, SB_Z, 0.003),
  box(SB_W - 0.02, 0.004, 0.006, M.mint, 0, TT - 0.012, SB_Z + SB_D / 2 + 0.003, 0.002));
{ const WALL_TEX = canvasTex(512, 256, (k, w, h) => { k.fillStyle = "#101B2E"; k.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { k.fillStyle = "rgba(49,104,121,0.22)"; k.fillRect(x + 12, 0, 8, h); } });
  WALL_TEX.wrapS = THREE.RepeatWrapping; WALL_TEX.repeat.set(5, 1);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.4), new THREE.MeshStandardMaterial({ map: WALL_TEX, roughness: 0.9 })); wall.position.set(0, 0.7, SB_Z - SB_D / 2 - 0.02); wall.receiveShadow = true; stage.add(wall);
  stage.add(box(3.2, 0.03, 0.02, M.tealD, 0, 0.36, SB_Z - SB_D / 2 - 0.008, 0.004)); } // a dado rail

// --- the RADIO: cabinet = an extruded outline with rounded shoulders (flat top so the soap bar can sit on it)
const R_W = 0.3, R_H = 0.36, R_D = 0.15, R_SH = 0.085; // width, height, depth, shoulder radius
const radio = new THREE.Group(); radio.position.y = TT; stage.add(radio);
const radioBody = new THREE.Group(); radio.add(radioBody);
const shoulderShape = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - r); s.quadraticCurveTo(w / 2, h, w / 2 - r, h); s.lineTo(-w / 2 + r, h); s.quadraticCurveTo(-w / 2, h, -w / 2, h - r); s.closePath(); return s; };
{ const g = new THREE.ExtrudeGeometry(shoulderShape(R_W, R_H, R_SH), { depth: R_D, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 3, curveSegments: 18 }); g.translate(0, 0, -R_D / 2);
  radioBody.add(mesh(g, M.teal)); }
radioBody.add(box(R_W + 0.03, 0.022, R_D + 0.03, M.tealD, 0, 0.011, 0, 0.005), box(R_W + 0.024, 0.006, 0.006, M.mint, 0, 0.022, R_D / 2 + 0.016, 0.002));
// grille: arched window, dark with vertical mint slats; brightness = speaking (material colour); a glow plane behind the slats
const GRILLE_W = 0.2, GRILLE_H = 0.17, GRILLE_Y = 0.235, FRONT_Z = R_D / 2 + 0.0065;
const GRILLE_TEX = canvasTex(400, 340, (k, w, h) => { k.save(); k.beginPath(); k.moveTo(0, h); k.lineTo(0, 120); k.quadraticCurveTo(0, 0, 120, 0); k.lineTo(w - 120, 0); k.quadraticCurveTo(w, 0, w, 120); k.lineTo(w, h); k.closePath(); k.clip();
  const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2D8F88"); g.addColorStop(1, "#174A52"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  for (let x = 22; x < w; x += 36) { k.fillStyle = "#0B1120"; k.fillRect(x, 0, 16, h); k.fillStyle = "rgba(240,253,250,0.18)"; k.fillRect(x + 16, 0, 3, h); } k.restore();
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 12; k.beginPath(); k.moveTo(6, h); k.lineTo(6, 120); k.quadraticCurveTo(6, 6, 120, 6); k.lineTo(w - 120, 6); k.quadraticCurveTo(w - 6, 6, w - 6, 120); k.lineTo(w - 6, h); k.stroke(); });
const grilleMat = new THREE.MeshBasicMaterial({ map: GRILLE_TEX, transparent: true, toneMapped: false, color: "#8A9AA8" });
const grille = new THREE.Mesh(new THREE.PlaneGeometry(GRILLE_W, GRILLE_H), grilleMat); grille.position.set(0, GRILLE_Y, FRONT_Z); radioBody.add(grille);
// dial (amber face, ticks) with a needle; two knobs
const DIAL_Y = 0.095, DIAL_R = 0.034;
const DIAL_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "#0F172A"; k.beginPath(); k.arc(128, 128, 126, 0, 2 * Math.PI); k.fill(); const g = k.createRadialGradient(128, 128, 10, 128, 128, 112); g.addColorStop(0, "#FFD27A"); g.addColorStop(1, "#E8920B");
  k.fillStyle = g; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#5A3A06"; for (let i = 0; i <= 20; i++) { const a = Math.PI * (0.8 + 1.4 * (i / 20)), r0 = i % 5 ? 88 : 76; k.lineWidth = i % 5 ? 4 : 7;
    k.beginPath(); k.moveTo(128 + r0 * Math.cos(a), 128 + r0 * Math.sin(a)); k.lineTo(128 + 104 * Math.cos(a), 128 + 104 * Math.sin(a)); k.stroke(); } k.strokeStyle = "#7FE7DC"; k.lineWidth = 8; k.beginPath(); k.arc(128, 128, 120, 0, 2 * Math.PI); k.stroke(); });
const dial = new THREE.Mesh(new THREE.CircleGeometry(DIAL_R, 48), new THREE.MeshBasicMaterial({ map: DIAL_TEX, toneMapped: false, color: "#C9B48A" })); dial.position.set(0, DIAL_Y, FRONT_Z + 0.0005); radioBody.add(dial);
const needle = new THREE.Group(); needle.position.set(0, DIAL_Y, FRONT_Z + 0.0025); radioBody.add(needle); needle.add(box(0.0024, DIAL_R * 0.9, 0.0016, M.ink, 0, DIAL_R * 0.4, 0, 0.0006));
for (const x of [-0.095, 0.095]) { const kn = mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.014, 32).rotateX(HALF), M.white, x, DIAL_Y - 0.01, FRONT_Z + 0.006); kn.add(box(0.003, 0.016, 0.003, M.ink, 0, 0.004, 0.007, 0.001)); radioBody.add(kn); }
const grilleGlow = glowSprite(0.42, 0);
// the episode ring round the dial (a canvas arc drawn as it sweeps)
const ringCv = document.createElement("canvas"); ringCv.width = ringCv.height = 256; const ringK = ringCv.getContext("2d"), ringTex = new THREE.CanvasTexture(ringCv); ringTex.colorSpace = THREE.SRGBColorSpace;
let ringShown = -1;
function drawRing(u) { const q = Math.round(u * 200); if (q === ringShown) return; ringShown = q; const k = ringK; k.clearRect(0, 0, 256, 256); k.lineCap = "round";
  k.strokeStyle = "rgba(127,231,220,0.25)"; k.lineWidth = 14; k.beginPath(); k.arc(128, 128, 112, 0, 2 * Math.PI); k.stroke();
  if (q > 0) { k.strokeStyle = "#7FE7DC"; k.lineWidth = 18; k.beginPath(); k.arc(128, 128, 112, -HALF, -HALF + 2 * Math.PI * (q / 200)); k.stroke(); } ringTex.needsUpdate = true; }
const epRing = new THREE.Mesh(new THREE.PlaneGeometry(DIAL_R * 2.9, DIAL_R * 2.9), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, toneMapped: false, depthWrite: false }));
epRing.position.set(0, DIAL_Y, FRONT_Z + 0.004); epRing.renderOrder = 5; epRing.visible = false; radioBody.add(epRing);

// --- the TV (1950s-style table set): box cabinet, rounded screen with a mint bezel, knob strip, feet, rabbit ears
const TV_W = 0.34, TV_H = 0.27, TV_D = 0.2, TV_FEET = 0.018;
const tv = new THREE.Group(); tv.position.y = TT; stage.add(tv); tv.visible = false;
tv.add(box(TV_W, TV_H, TV_D, M.teal, 0, TV_FEET + TV_H / 2, 0, 0.02));
for (const x of [-0.13, 0.13]) for (const z of [-0.07, 0.07]) tv.add(mesh(new THREE.CylinderGeometry(0.008, 0.006, TV_FEET, 12), M.ink, x, TV_FEET / 2, z));
const SCR_W = 0.25, SCR_H = 0.18, SCR_Y = TV_FEET + 0.155;
tv.add(box(SCR_W + 0.024, SCR_H + 0.024, 0.01, M.mint, 0, SCR_Y, TV_D / 2 - 0.002, 0.02));
const SCREEN_TEX = canvasTex(500, 360, (k, w, h) => { k.save(); k.beginPath(); k.roundRect(0, 0, w, h, 60); k.clip(); const g = k.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.6); g.addColorStop(0, "#3A9C96"); g.addColorStop(1, "#123A44");
  k.fillStyle = g; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(11,17,32,0.55)"; k.fillRect(0, h - 70, w, 70); // a stage floor
  const fig = (x, col, head) => { k.fillStyle = col; k.beginPath(); k.moveTo(x - 46, h - 70); k.quadraticCurveTo(x - 40, h - 190, x, h - 200); k.quadraticCurveTo(x + 40, h - 190, x + 46, h - 70); k.closePath(); k.fill();
    k.fillStyle = head; k.beginPath(); k.arc(x, h - 232, 34, 0, 2 * Math.PI); k.fill(); };
  fig(150, "#0F172A", "#F0FDFA"); fig(350, "#0F172A", "#C9D4D8");
  for (let y = 0; y < h; y += 6) { k.fillStyle = "rgba(255,255,255,0.04)"; k.fillRect(0, y, w, 2); } k.restore(); });
const screenMat = new THREE.MeshBasicMaterial({ map: SCREEN_TEX, transparent: true, toneMapped: false, color: "#FFFFFF" });
const screen = new THREE.Mesh(new THREE.PlaneGeometry(SCR_W, SCR_H), screenMat); screen.position.set(0, SCR_Y, TV_D / 2 + 0.0045); tv.add(screen);
for (const x of [-0.11, -0.075]) tv.add(mesh(new THREE.CylinderGeometry(0.01, 0.011, 0.01, 24).rotateX(HALF), M.white, x, TV_FEET + 0.03, TV_D / 2 + 0.004));
tv.add(box(0.12, 0.012, 0.004, M.mint, 0.07, TV_FEET + 0.03, TV_D / 2 + 0.002, 0.002));
for (const sg of [-1, 1]) { const a = new THREE.Group(); a.position.set(0.03 * sg, TV_FEET + TV_H, -0.06); a.rotation.z = -0.42 * sg; a.rotation.x = -0.2; tv.add(a);
  a.add(mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.12, 8), M.ink, 0, 0.06, 0), mesh(new THREE.SphereGeometry(0.006, 12, 8), M.mint, 0, 0.12, 0)); }
tv.add(mesh(new THREE.SphereGeometry(0.014, 16, 10, 0, 2 * Math.PI, 0, HALF), M.ink, 0, TV_FEET + TV_H, -0.06));
// heart sprite for the drama on the screen
const HEART_PATH = (k, cx, cy, s) => { k.beginPath(); k.moveTo(cx, cy + 0.36 * s); k.bezierCurveTo(cx - 0.62 * s, cy - 0.06 * s, cx - 0.42 * s, cy - 0.56 * s, cx, cy - 0.26 * s);
  k.bezierCurveTo(cx + 0.42 * s, cy - 0.56 * s, cx + 0.62 * s, cy - 0.06 * s, cx, cy + 0.36 * s); k.closePath(); };
const HEART_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "#F0FDFA"; HEART_PATH(k, 128, 132, 210); k.fill(); k.lineWidth = 12; k.strokeStyle = "#7FE7DC"; k.stroke(); });
const scrHeart = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05), new THREE.MeshBasicMaterial({ map: HEART_TEX, transparent: true, toneMapped: false, depthWrite: false }));
scrHeart.position.set(0, SCR_Y + 0.02, TV_D / 2 + 0.006); scrHeart.renderOrder = 5; tv.add(scrHeart);
const screenGlow = glowSprite(0.5, 0);

// --- the soap bar (plain white bar, a soft engraved oval and the word SOAP)
const SOAP_W = 0.115, SOAP_H = 0.036, SOAP_D = 0.072;
const SOAP_TEX = canvasTex(460, 132, (k, w, h) => { txt(k, "SOAP", w / 2, h / 2 + 6, 104, "#316879"); });
const soap = new THREE.Group(); stage.add(soap);
soap.add(box(SOAP_W, SOAP_H, SOAP_D, M.soap, 0, SOAP_H / 2, 0, 0.012));
{ const top = new THREE.Mesh(new THREE.PlaneGeometry(SOAP_W - 0.04, SOAP_D - 0.034).rotateX(-HALF), new THREE.MeshBasicMaterial({ color: "#E3F1EF", toneMapped: false })); top.position.y = SOAP_H + 0.0004; soap.add(top);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(SOAP_W - 0.032, (SOAP_W - 0.032) * (132 / 460)), new THREE.MeshStandardMaterial({ map: SOAP_TEX, roughness: 0.3, transparent: true })); fr.position.set(0, SOAP_H / 2, SOAP_D / 2 + 0.0006); fr.receiveShadow = true; soap.add(fr); } // the word on the front face
const soapGlow = glowSprite(0.3, 0);

// --- three sponsor soap bars (white / mint / amber), slide in from the left; coins fly from them into the radio
const MAKER_AT = [[-0.3, 0.04], [-0.24, 0.18], [-0.38, 0.16]];
const makers = [M.soap, M.mint, M.amber].map((m, i) => { const g = new THREE.Group(); g.add(box(0.092, 0.03, 0.058, m, 0, 0.015, 0, 0.011)); g.rotation.y = [0.25, -0.15, 0.5][i]; g.visible = false; stage.add(g); return g; });
const COIN_G = new THREE.CylinderGeometry(0.02, 0.02, 0.005, 32);
const coins = [0, 1, 2].map(() => { const c = mesh(COIN_G, M.coin); c.visible = false; stage.add(c); return c; });

// --- the weekday strip (front): five small tiles M T W T F, leaning back; lit = mint face
const DAY_X = [-0.088, -0.044, 0, 0.044, 0.088], DAY_Z = 0.17;
const DAY_TEX = ["M", "T", "W", "T", "F"].map((d) => [canvasTex(128, 144, (k, w, h) => { k.fillStyle = "#24324A"; rr(k, 0, 0, w, h, 20); txt(k, d, w / 2, h / 2 + 4, 96, "#8A97A8"); }),
  canvasTex(128, 144, (k, w, h) => { k.fillStyle = "#7FE7DC"; rr(k, 0, 0, w, h, 20); txt(k, d, w / 2, h / 2 + 4, 96, "#0F172A"); })]);
const days = DAY_X.map((x, i) => { const g = new THREE.Group(); g.position.set(x, TT, DAY_Z); g.rotation.x = -0.35; stage.add(g); g.add(box(0.04, 0.045, 0.008, M.ink, 0, 0.0225, 0, 0.003));
  const off = plane(0.036, 0.0405, DAY_TEX[i][0]), on = plane(0.036, 0.0405, DAY_TEX[i][1], { opacity: 0 }); off.position.set(0, 0.0225, 0.0045); on.position.set(0, 0.0225, 0.0047); g.add(off, on); g.userData.on = on; return g; });

// --- the show card on an easel (right): card body + sponsor line + title (two sets, the card flips between them)
const CARD_X = 0.33, CARD_Z = 0.02, CARD_W = 0.22, CARD_H = 0.16, CARD_Y = 0.2;
const easel = new THREE.Group(); easel.position.set(CARD_X, TT, CARD_Z); easel.rotation.y = -0.32; stage.add(easel);
for (const sg of [-1, 1]) { const l = box(0.008, 0.2, 0.008, M.ink, sg * 0.07, 0.1, 0, 0.002); l.rotation.z = sg * 0.08; l.rotation.x = -0.12; easel.add(l); }
{ const l = box(0.008, 0.19, 0.008, M.ink, 0, 0.095, -0.05, 0.002); l.rotation.x = 0.32; easel.add(l); }
easel.add(box(CARD_W * 0.92, 0.008, 0.03, M.ink, 0, CARD_Y - CARD_H / 2 - 0.004, 0.012, 0.002));
const card = new THREE.Group(); card.position.set(0, CARD_Y, 0.018); card.rotation.x = -0.1; easel.add(card);
const CARD_TEX = canvasTex(660, 480, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.strokeStyle = "#316879"; k.lineWidth = 16; k.strokeRect(14, 14, w - 28, h - 28); k.lineWidth = 5; k.strokeRect(36, 36, w - 72, h - 72);
  k.fillStyle = "#7FE7DC"; for (const [x, y] of [[36, 36], [w - 36, 36], [36, h - 36], [w - 36, h - 36]]) { k.beginPath(); k.arc(x, y, 14, 0, 2 * Math.PI); k.fill(); } });
card.add(box(CARD_W, CARD_H, 0.008, M.white, 0, 0, -0.004, 0.003));
const cardFace = plane(CARD_W, CARD_H, CARD_TEX, { transparent: false }); cardFace.position.z = 0.0002; card.add(cardFace);
const lineTex = (s, px, col, w = 620, h = 150) => canvasTex(w, h, (k) => txt(k, s, w / 2, h / 2 + 4, px, col, "IDBK", w - 40));
const CARD_SETS = [[lineTex("OXYDOL'S OWN", 92, "#316879"), lineTex("MA PERKINS", 150, "#0F172A", 620, 190)], [lineTex("P&G'S", 104, "#316879"), lineTex("GUIDING LIGHT", 150, "#0F172A", 620, 190)]];
const sponsorP = plane(CARD_W * 0.86, CARD_W * 0.86 * (150 / 620), CARD_SETS[0][0], { depthWrite: false }); sponsorP.position.set(0, 0.034, 0.001); card.add(sponsorP);
const titleP = plane(CARD_W * 0.88, CARD_W * 0.88 * (190 / 620), CARD_SETS[0][1], { depthWrite: false }); titleP.position.set(0, -0.022, 0.001); card.add(titleP);
const sponsorGlow = glowSprite(0.2, 0);

// --- people (generic pawns: bell body, round head, two dot eyes); the radio mother (white head with a bun, amber apron band)
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (parent, m, head = M.white) => { const g = new THREE.Group(); parent.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031)); g.visible = false; return g; };
const MA_AT = [0.2, 0.15];
const ma = person(stage, M.slate, M.white); ma.add(mesh(new THREE.SphereGeometry(0.018, 16, 12), M.whiteB, 0, 0.2, -0.026), mesh(new THREE.TorusGeometry(0.047, 0.007, 8, 40).rotateX(HALF), M.amber, 0, 0.045, 0));
// listeners: four pawns at the front corners, facing the set
const LIS_AT = [[-0.2, 0.28], [-0.13, 0.37], [0.13, 0.37], [0.2, 0.28]];
const listeners = LIS_AT.map(([x, z], i) => { const p = person(stage, [M.slate, M.whiteB, M.teal, M.slate][i], [M.whiteB, M.white, M.white, M.white][i]); p.userData.at = [x, z]; return p; });

// --- camera-facing sprites: bubbles (plain; with a small soap bar inside for the "named" bubbles), sound rings, "?", sparkles
const BUB_TEX = canvasTex(256, 256, (k) => { const g = k.createRadialGradient(128, 128, 60, 128, 128, 120); g.addColorStop(0, "rgba(127,231,220,0.05)"); g.addColorStop(0.8, "rgba(127,231,220,0.25)"); g.addColorStop(1, "rgba(240,253,250,0.9)");
  k.fillStyle = g; k.beginPath(); k.arc(128, 128, 120, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "rgba(240,253,250,0.9)"; k.lineWidth = 7; k.beginPath(); k.arc(128, 128, 116, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "rgba(255,255,255,0.95)"; k.beginPath(); k.ellipse(88, 82, 26, 14, -0.7, 0, 2 * Math.PI); k.fill(); });
const NAME_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.55)"; k.beginPath(); k.arc(128, 128, 120, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#7FE7DC"; k.lineWidth = 12; k.beginPath(); k.arc(128, 128, 112, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "#F4FBFA"; rr(k, 62, 98, 132, 64, 22); k.strokeStyle = "rgba(49,104,121,0.8)"; k.lineWidth = 6; k.beginPath(); k.ellipse(128, 130, 46, 18, 0, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "rgba(255,255,255,0.9)"; k.beginPath(); k.ellipse(86, 70, 20, 10, -0.7, 0, 2 * Math.PI); k.fill(); });
const bubbles = Array.from({ length: 64 }, () => camFace(plane(0.03, 0.03, BUB_TEX, { depthWrite: false })));
const nameBubs = Array.from({ length: NAMES }, () => camFace(plane(0.05, 0.05, NAME_TEX, { depthWrite: false })));
const SRING_TEX = canvasTex(256, 256, (k) => { k.strokeStyle = "rgba(127,231,220,0.95)"; k.lineWidth = 10; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.stroke(); });
const soundRings = [0, 1, 2].map(() => { const p = plane(0.2, 0.2, SRING_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 7; p.visible = false; radioBody.add(p); return p; });
const Q_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.5)"; k.beginPath(); k.arc(134, 136, 112, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.fill();
  txt(k, "?", 128, 140, 190, "#0F172A"); });
const qmark = camFace(plane(0.085, 0.085, Q_TEX, { depthWrite: false }));
const SPARK_TEX = canvasTex(128, 128, (k) => { k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 16 : 60; k.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); } k.closePath(); k.fill(); });
const sparks = Array.from({ length: 30 }, () => camFace(plane(0.028, 0.028, SPARK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));

// --- the TO BE CONTINUED… ribbon (slides across the front of the set)
const RIB_TEX = canvasTex(1024, 170, (k, w, h) => { k.fillStyle = "#0F172A"; k.beginPath(); k.moveTo(0, 0); k.lineTo(w, 0); k.lineTo(w - 40, h / 2); k.lineTo(w, h); k.lineTo(0, h); k.lineTo(40, h / 2); k.closePath(); k.fill();
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 8; k.stroke(); txt(k, "TO BE CONTINUED…", w / 2, h / 2 + 6, 104, "#F0FDFA", "IDBK", w - 150); });
const ribbon = plane(0.44, 0.44 * (170 / 1024), RIB_TEX, { depthWrite: false }); ribbon.renderOrder = 9; ribbon.visible = false; stage.add(ribbon);

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject); one dynamic chip (text changes: 1930s, 1933–1960, year count)
const chipCv = document.createElement("canvas"); chipCv.width = 1024; chipCv.height = 150; const chipK = chipCv.getContext("2d"), chipTex = new THREE.CanvasTexture(chipCv); chipTex.colorSpace = THREE.SRGBColorSpace; chipTex.anisotropy = 8;
let chipShown = "";
function drawChip(s) { if (s === chipShown) return; chipShown = s; const k = chipK; k.clearRect(0, 0, 1024, 150); k.font = '400 88px "IDBK"'; const w = Math.ceil(k.measureText(s).width) + 110, x0 = (1024 - w) / 2;
  k.fillStyle = "#0F172A"; rr(k, x0 + 4, 4, w - 8, 142, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(x0 + 4, 4, w - 8, 142, 50); k.stroke();
  txt(k, s, 512, 81, 88, "#F0FDFA"); chipTex.needsUpdate = true; }
const chip = plane(0.042 * (1024 / 150), 0.042, chipTex); chip.renderOrder = 10; chip.material.depthTest = false; chip.visible = false; stage.add(chip);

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

// ------------------------------------------------------------------ camera: the set (this episode's choreography): the camera stays on
// the one set and only trucks along the sideboard and moves in or out: frame 0 → pull back (TV) → left for the 1930s sponsors → right
// to the show card → in on the dial → back for the listeners → right to the card again (1937 → 2009) → wide for the payoff → CTA.
// Frame 0 has two art-directed candidates (A: the whole radio with the soap bar on top, bubbles rising, under the headline; B: low and
// close on the soap bar on the sideboard, the glowing radio behind it); ?cand=B renders B for the comparison; the delivered video and
// thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.43, 1.3], [0, 0.365, 0]), B: K([0.06, 0.18, 0.86], [0, 0.135, 0]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const SOAP_FRONT = CANDK === "B"; // in B the soap bar starts on the sideboard in front of the radio and hops onto the set on "soap"
const HOOK = K([0, 0.42, 1.56], [0, 0.25, 0]), HOOKb = push(HOOK, 0.96);
const S30 = K([-0.13, 0.42, 1.58], [-0.13, 0.23, 0.05]), S30b = push(S30, 0.96);
const CARD = K([0.22, 0.38, 1.33], [0.22, 0.22, 0.05]), CARDb = push(CARD, 0.96);
const DIAL = K([0, 0.3, 1.3], [0, 0.225, 0]), DIALb = push(DIAL, 0.94);
const ROOM = K([0.09, 0.56, 2.0], [0.09, 0.2, 0.1]), ROOMb = push(ROOM, 0.985);
const CARD2 = K([0.16, 0.42, 1.56], [0.16, 0.22, 0.05]), CARD2b = push(CARD2, 0.96);
const PAY = K([0.1, 0.57, 2.0], [0.1, 0.2, 0.08]), PAYb = push(PAY, 0.98);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.25, ...F0], [0.95, ...HOOK], [2.95, ...HOOKb], [3.65, ...S30], [6.95, ...S30b], [7.75, ...CARD], [10.4, ...CARDb], [11.05, ...DIAL], [14.0, ...DIALb],
  [14.8, ...ROOM], [17.5, ...ROOMb], [18.2, ...CARD2], [21.3, ...CARD2b], [22.3, ...PAY], [26.4, ...PAYb], [26.55, ...PAYb], [26.9, ...CTAV], [30, ...CTAV2]];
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
const faceTo = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);
const face = (o) => o.quaternion.copy(camera.quaternion);

// the set: radio (0) or TV (1); each change shrinks the old set and pops the new one; the soap bar hops across the change
const MORPHS = [[T.morph1, 1], [T.morph2, 0], [T.morph3, 1]];
function setState(t) { let st = 0, rs = 1, ts = 0, u = -1;
  for (const [[a, b], to] of MORPHS) { if (t < a) break; if (t >= b) { st = to; rs = to ? 0 : 1; ts = to; u = -1; continue; }
    u = (t - a) / (b - a); const out = 1 - E.in(clamp(u / 0.5)), inn = E.outBack(clamp((u - 0.5) / 0.5)); rs = to ? out : inn; ts = to ? inn : out; st = to; break; }
  return { st, rs, ts, u }; }
const R_TOP = TT + R_H + 0.006, TV_TOP = TT + TV_FEET + TV_H;
function soapPos(t, S) { // top of the set, following the morphs — B: on the sideboard in front until the hop on "soap"
  let top = S.st ? TV_TOP : R_TOP, hy = 0; if (S.u >= 0) { const from = S.st ? R_TOP : TV_TOP, to = S.st ? TV_TOP : R_TOP; top = lerp(from, to, E.inOut(S.u)); hy = 0.07 * Math.sin(Math.PI * S.u); }
  const onTop = v3(0, top + hy, 0.015);
  if (SOAP_FRONT && t < T.soapHop[1]) { const fr = v3(0, TT, 0.22); if (t <= T.soapHop[0]) return fr; return arc(fr, onTop, ramp(t, ...T.soapHop, E.inOut), 0.12); }
  if (!SOAP_FRONT) onTop.y += 0.06 * hop(t, T.soapHop[0], T.soapHop[1] - T.soapHop[0]);
  return onTop; }
const stuckLift = (t) => (t > T.stuck[0] - 0.22 && t < T.stuck[1] ? 0.08 * E.out(ramp(t, T.stuck[0] - 0.22, T.stuck[0] + 0.05)) * (1 - E.in(ramp(t, T.stuck[0] + 0.05, T.stuck[1]))) : 0);

// bubbles (one sprite per scheduled bubble): rising from the soap bar in the hook (already in flight at frame 0), bursts on the soap
// landing / the stamp / SOAP OPERA / SIGN IT, two from each sponsor bar as it slides in
const BUBS = []; const addBub = (t0, src, k) => BUBS.push({ t0, src, life: 0.9 + 0.5 * hash(k, 1), dx: (hash(k, 2) - 0.5) * 0.09, rise: 0.07 + 0.07 * hash(k, 3), s: 0.7 + 0.6 * hash(k, 4), ph: hash(k, 5) * 6 });
for (let i = 0; i < 24; i++) addBub(-1.0 + 0.16 * i, "soap", i);
for (let i = 0; i < 6; i++) addBub(T.soapHop[1] + 0.04 * i, "soap", 30 + i);
for (let i = 0; i < 6; i++) addBub(T.makers[0] + 0.25 + 0.12 * (i >> 1) + 0.05 * (i & 1), "m" + (i >> 1), 40 + i);
for (let i = 0; i < 10; i++) addBub(T.stuck[1] + 0.03 * i, "soap", 50 + i);
for (let i = 0; i < 8; i++) addBub(T.labSoap[0] + 0.1 * i, "soap", 60 + i);
for (let i = 0; i < 6; i++) addBub(T.labSign[0] + 0.05 * i, "soap", 70 + i);
// "named" bubbles: one per mention (NAME_TIMES), out of the grille to either side, then pop
const NB = NAME_TIMES.map((t0, i) => ({ t0, side: i % 2 ? 1 : -1, x: 0.1 + 0.07 * hash(i, 7), y: 0.16 + 0.16 * hash(i, 8), life: 0.85 }));
const named = (t) => NAME_TIMES.filter((x) => x <= t).length;
const sparkBurst = (t, t0, c, n0, n, r = 0.08) => { for (let j = n0; j < n0 + n; j++) { const s = sparks[j], u = ramp(t, t0 + 0.03 * (j - n0), t0 + 0.03 * (j - n0) + 0.5); if (u <= 0 || u >= 1) continue;
    const a = hash(j, 1) * 2 * Math.PI; s.position.set(c.x + Math.cos(a) * r * (0.5 + 0.5 * u), c.y + 0.04 * u + 0.03 * hash(j, 2), c.z + Math.sin(a) * r * 0.4 * (0.5 + 0.5 * u));
    show(s, Math.sin(Math.PI * u) * (0.8 + 0.4 * hash(j, 3))); face(s); s.rotateZ(u * 2); } };
// caption-band guard: once the headline has cleared (0.3–0.5 s), a bubble fades out as it rises above y 540 px on screen, so no
// bubble crosses the caption band (y 280–460); frame 0 and the thumbnail are untouched
const _bp = v3(0, 0, 0);
const bandFade = (o, t) => { if (THUMB || t <= 0) return 1; const y = (1 - o.getWorldPosition(_bp).project(camera).y) * 960; return 1 - ramp(t, 0.3, 0.5) * (1 - clamp((y - 480) / 60)); };
const DAYS_UP = (t, i) => Math.max(win(t, T.daily[0] + 0.08 * i, 7.3, 0.2, 0.4), ramp(t, T.days[0] + 0.11 * i - 0.06, T.days[0] + 0.11 * i + 0.14, E.outBack));
const DAYS_LIT = (t, i) => Math.max(win(t, T.daily[0] + 0.08 * i, 7.0, 0.06, 0.4), t >= T.days[0] + 0.11 * i ? 1 - ramp(t, 26.3, 26.55) : 0);

const LAB_Y = 1426; // big-label centres (y px)

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, c.tgt.y + 2.3, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, Math.max(0.05, c.tgt.y - 0.2), c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -1.1 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld(true);
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const d = c.pos.distanceTo(c.tgt); scene.fog.near = d + 0.5; scene.fog.far = d + 3.6; }
  const live = cl < 1 ? 1 : 0;
  sparks.forEach((s) => { s.visible = false; });

  // --- the set: radio / TV morphs (squash on the way out, pop on the way in), sparkle at each swap
  const S = setState(t);
  { const rsy = Math.max(0.001, S.rs), sq = 0.12 * wig(t, MORPHS[0][0][1], 22, 7); radio.visible = S.rs > 0.002; radio.scale.set(lerp(1.25, 1, rsy), rsy, lerp(1.25, 1, rsy));
    tv.visible = S.ts > 0.002; tv.scale.set(Math.max(0.001, S.ts) * (1 + sq * 0.5), Math.max(0.001, S.ts) * (1 - sq), Math.max(0.001, S.ts)); }
  for (const [[a, b]] of MORPHS) if (live) sparkBurst(t, (a + b) / 2, v3(0, 0.22, 0.1), 0, 10, 0.16);
  // grille: lit in frame 0 and the hook; brighter while the radio "speaks" (rings, the named bubbles)
  const speak = Math.max(win(t, ...T.rings, 0.1, 0.3), win(t, T.names[0] - 0.1, T.names[1] + 0.5, 0.1, 0.3)) * (0.85 + 0.15 * Math.sin(t * 31));
  { const b = 0.62 + 0.38 * speak; grilleMat.color.setRGB(b, b, b); dial.material.color.setScalar(0.78 + 0.22 * speak);
    const g = (0.32 + 0.45 * speak + 0.3 * pulse(t, T.chip1930[0], 0.5)) * S.rs; grilleGlow.visible = radio.visible && g > 0.01 && live; grilleGlow.material.opacity = g; grilleGlow.position.set(0, TT + GRILLE_Y * S.rs, FRONT_Z + 0.02); grilleGlow.scale.set(0.42, 0.36, 1); }
  needle.rotation.z = 1.1 - 2.2 * ramp(t, T.ring[1], T.ring[2], E.lin) + 0.15 * Math.sin(t * 1.3) * (1 - win(t, T.ring[0], 14.1));
  soundRings.forEach((r, i) => { const t0 = T.rings[0] + 0.3 * i, u = ramp(t, t0, t0 + 0.75, E.out); const on = u > 0 && u < 1 && live; r.visible = on; if (!on) return;
    r.position.set(0, GRILLE_Y, FRONT_Z + 0.01 + 0.06 * u); r.scale.setScalar(0.5 + 1.1 * u); r.material.opacity = 0.9 * (1 - u); });
  { const o = win(t, T.ring[0], 14.1, 0.15, 0.3); epRing.visible = o > 0.01 && live > 0; epRing.material.opacity = o; epRing.scale.setScalar(0.8 + 0.2 * E.outBack(ramp(t, T.ring[0], T.ring[0] + 0.3)) + 0.06 * pulse(t, T.dozen, 0.4));
    if (epRing.visible) drawRing(ramp(t, T.ring[1], T.ring[2], E.lin)); }
  // TV screen: the drama (two figures) + a heart that pops on "drama" and beats on "story"
  { const h = E.outBack(ramp(t, T.drama, T.drama + 0.3)) * (1 + 0.25 * pulse(t, T.story, 0.5) + 0.08 * Math.sin(t * 5)); scrHeart.visible = h > 0.002; scrHeart.scale.setScalar(Math.max(0.001, h));
    const g = 0.35 * S.ts + 0.35 * pulse(t, T.story, 0.6) * S.ts; screenGlow.visible = tv.visible && g > 0.01 && live; screenGlow.material.opacity = g; screenGlow.position.set(0, TT + SCR_Y * S.ts, TV_D / 2 + 0.03); screenGlow.scale.set(0.5, 0.38, 1); }

  // --- the soap bar (+ glow on "sign")
  const sp = soapPos(t, S); sp.y += stuckLift(t); soap.position.copy(sp); soap.visible = live > 0;
  { const sq = 0.16 * wig(t, T.stuck[1], 24, 7) + 0.12 * wig(t, T.soapHop[1], 24, 7); soap.scale.set(1 + sq, 1 - sq, 1 + sq); soap.rotation.y = -0.18 + 0.3 * Math.sin(Math.PI * ramp(t, ...T.soapHop)) + 0.25 * Math.sin(Math.PI * ramp(t, T.stuck[0] - 0.22, T.stuck[1]));
    const g = 0.25 * (1 - ramp(t, 0.6, 1.2)) + 0.6 * win(t, T.labSign[0], 26.5, 0.08, 0.3) + 0.4 * pulse(t, T.stuck[1], 0.5); soapGlow.visible = g > 0.01 && live; soapGlow.material.opacity = g; soapGlow.position.set(sp.x, sp.y + 0.03, sp.z + 0.04); }
  if (live) { sparkBurst(t, T.labSign[0], v3(sp.x, sp.y + 0.03, sp.z), 10, 8, 0.08); sparkBurst(t, T.stuck[1], v3(sp.x, sp.y, sp.z), 18, 6, 0.1); }

  // --- bubbles
  BUBS.forEach((b, i) => { const s = bubbles[i], u = (THUMB || t <= 0 ? 0 : t) - b.t0, k = u / b.life; if (k <= 0 || k >= 1 || !live) { s.visible = false; return; }
    let o; if (b.src === "soap") o = v3(sp.x, sp.y + SOAP_H, sp.z); else { const m = makers[+b.src[1]]; o = v3(m.position.x, TT + 0.03, m.position.z); }
    s.position.set(o.x + b.dx * k + 0.008 * Math.sin(b.ph + u * 7), o.y + b.rise * E.out(k), o.z + 0.01); face(s);
    const pop = k > 0.85 ? 1 + 1.8 * (k - 0.85) : 1, bf = bandFade(s, t); show(s, b.s * Math.min(1, k * 6) * pop * (bf > 0.01 ? 1 : 0)); s.material.opacity = (k > 0.85 ? 1 - (k - 0.85) / 0.15 : 1) * bf; });
  NB.forEach((b, i) => { const s = nameBubs[i], k = ((THUMB ? 0 : t) - b.t0) / b.life; if (k <= 0 || k >= 1 || !live) { s.visible = false; return; }
    const a = v3(0, TT + GRILLE_Y, FRONT_Z + 0.02), z = v3(b.side * b.x, TT + b.y, FRONT_Z + 0.08); s.position.copy(arc(a, z, E.out(Math.min(1, k * 1.4)), 0.04)); face(s);
    const pop = k > 0.8 ? 1 + 2 * (k - 0.8) : 1, bf = bandFade(s, t); show(s, (0.4 + 0.6 * E.outBack(Math.min(1, k * 3))) * pop * (bf > 0.01 ? 1 : 0)); s.material.opacity = (k > 0.8 ? 1 - (k - 0.8) / 0.2 : 1) * bf; });

  // --- hook question mark
  { const q = E.outBack(ramp(t, ...T.qmark)) * (1 - E.in(ramp(t, ...T.qOut))); show(qmark, q * (1 + 0.1 * wig(t, T.qmark[1], 22, 6)) * live); if (qmark.visible) { qmark.position.set(0.21, 0.36 + 0.005 * Math.sin(t * 3), 0.12); face(qmark); } }

  // --- sponsors: three soap bars slide in from the left; coins fly from them into the radio on "paid"
  makers.forEach((m, i) => { const u = ramp(t, T.makers[0] + 0.12 * i, T.makers[0] + 0.12 * i + 0.4, E.out); const ex = ramp(t, 7.0 + 0.06 * i, 7.5 + 0.06 * i, E.in); m.visible = u > 0 && ex < 1 && live > 0; const [x, z] = MAKER_AT[i];
    m.position.set(lerp(lerp(-0.85, x, u), -0.85, ex), TT + 0.012 * hop(t, T.paid[0] + 0.12 * i - 0.05, 0.25) + 0.012 * hop(t, T.labSign[0] + 0.06 * i, 0.3), z); });
  coins.forEach((cn, i) => { const t0 = T.paid[0] + 0.12 * i, u = ramp(t, t0, t0 + 0.38, E.lin); cn.visible = u > 0 && u < 1 && live > 0; if (!cn.visible) return; const [x, z] = MAKER_AT[i];
    cn.position.copy(arc(v3(x, TT + 0.04, z), v3(0, R_TOP - 0.01, 0), u, 0.18)); cn.rotation.set(u * 9, 0, u * 4); });
  if (live) [0, 1, 2].forEach((i) => sparkBurst(t, T.paid[0] + 0.12 * i + 0.36, v3(0, R_TOP, 0.02), 24 + 2 * i, 2, 0.06));

  // --- the weekday strip: pops up on "daily" (lit M→F, then dim); lights again one day at a time on "each day" and stays lit
  days.forEach((d, i) => { const s = E.outBack(ramp(t, T.daily[0] + 0.08 * i, T.daily[0] + 0.08 * i + 0.25)) * (1 - win(t, 10.45, 14.35, 0.25, 0.3)); show(d, s * live); if (!d.visible) return;
    d.position.y = TT + 0.012 * hop(t, T.days[0] + 0.11 * i, 0.22) + 0.01 * hop(t, T.daily[0] + 0.08 * i, 0.22); d.rotation.x = lerp(-HALF + 0.06, -0.35, DAYS_UP(t, i)); d.userData.on.material.opacity = DAYS_LIT(t, i); });

  // --- the show card: rises on its easel; sponsor line, title; flips to the second show; the sponsor line glows on "sign"
  { const s = E.outBack(ramp(t, ...T.cardUp)); show(easel, s * live); easel.position.x = CARD_X + 0.08 * win(t, 10.42, 14.6, 0.45, 0.6); const set = t >= T.cardFlip[0] + 0.25 * (T.cardFlip[1] - T.cardFlip[0]) ? 1 : 0;
    card.rotation.y = 2 * Math.PI * E.inOut(ramp(t, ...T.cardFlip)); sponsorP.material.map = CARD_SETS[set][0]; titleP.material.map = CARD_SETS[set][1];
    const sp1 = set ? 1 : E.outBack(ramp(t, T.sponsor1, T.sponsor1 + 0.25)), tt = set ? E.outBack(ramp(t, T.title2, T.title2 + 0.25)) : E.outBack(ramp(t, T.title1, T.title1 + 0.25));
    show(sponsorP, sp1 * (1 + 0.15 * pulse(t, T.labSign[0], 0.45))); show(titleP, tt);
    const g = 0.6 * win(t, T.labSign[0], 26.5, 0.08, 0.3) + 0.35 * pulse(t, T.sponsor1, 0.5); sponsorGlow.visible = easel.visible && g > 0.01 && live; sponsorGlow.material.opacity = g; sponsorGlow.position.copy(sponsorP.getWorldPosition(v3(0, 0, 0))).sub(stage.position); sponsorGlow.scale.set(0.26, 0.1, 1); }
  { const s = E.outBack(ramp(t, ...T.ma)) * (1 - E.in(ramp(t, 10.42, 10.65))); show(ma, 0.75 * s * live); if (ma.visible) { ma.position.set(0.19, TT + 0.015 * hop(t, T.title1 + 0.1, 0.3), 0.16); ma.rotation.y = faceTo(0.19, 0.16, 0.1, 1.2); } }

  // --- listeners: pop on "listeners", slip out on "came", back on "back", a hop per lit day; hop towards the set on "come back"
  listeners.forEach((p, i) => { const s = E.outBack(ramp(t, T.listeners[0] + 0.06 * i, T.listeners[0] + 0.06 * i + 0.3)); show(p, 0.5 * s * live); if (!p.visible) return; const [x, z] = p.userData.at;
    const out = ramp(t, ...T.leave, E.in) * (1 - ramp(t, ...T.comeBack, E.out)), toward = hop(t, T.labBack[0] + 0.05 * i, 0.4);
    p.position.set(x * (1 + 1.6 * out) - 0.06 * x * toward, TT + 0.016 * hop(t, T.days[0] + 0.11 * (i + 0.5), 0.22) + 0.03 * toward + 0.012 * hop(t, T.labSign[0] + 0.05 * i, 0.3), z - 0.08 * toward);
    p.rotation.y = faceTo(x, z, 0, 0) + (out > 0.01 ? Math.sign(x) * 1.2 * out : 0); });

  // --- TO BE CONTINUED… ribbon across the front of the set
  { const a = ramp(t, T.ribbon[0], T.ribbon[1], E.out), b = ramp(t, T.ribbon[2], T.ribbon[2] + 0.3, E.in); ribbon.visible = a > 0 && b < 1 && live > 0;
    if (ribbon.visible) { ribbon.position.set(0.7 * (1 - a) - 0.7 * b, TT + 0.15 + 0.004 * Math.sin(t * 4), 0.2); ribbon.rotation.set(-0.12, 0, 0.02 * Math.sin(t * 2.5)); ribbon.scale.setScalar(1 + 0.04 * pulse(t, 16.65, 0.4)); } }

  // --- chip (camera space, under the subject): 1930s · 1933–1960 · the year count 1937 → 2009
  { let s = 0, label = "";
    for (const [w, f] of [[T.chip1930, () => "1930s"], [T.chip1933, () => "1933–1960"], [T.chipYear, () => String(Math.round(lerp(YEARS[0], YEARS[2], ramp(t, ...T.count, E.lin))))]]) {
      const v = E.outBack(ramp(t, w[0] - 0.05, w[0] + 0.22)) * (1 - E.in(ramp(t, w[1] - 0.25, w[1]))); if (v > s) { s = v; label = f(); } }
    if (s > 0.002) drawChip(label); show(chip, s * (1 + 0.1 * pulse(t, T.chipYear[0] + 0.25, 0.35))); if (chip.visible) { chip.position.copy(camAt(540, 1690, 1.0)).sub(stage.position); face(chip); } }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  { const el = $("lCount"), n = named(t), done = t >= T.dozen; const s = done ? "24+ TIMES" : "×" + Math.max(1, n); if (el.textContent !== s) el.textContent = s; el.classList.toggle("sm", done); }
  const lab = (id, w, y = LAB_Y) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lCount", T.labCount); lab("l72", T.lab72); lab("lSoap", T.labSoap); lab("lBack", T.labBack); lab("lSign", T.labSign);
  if (!THUMB && t >= T.labCount[0] && t < T.labCount[1]) $("lCount").style.transform += ` scale(${1 + 0.06 * pulse(t, NAME_TIMES[Math.max(0, named(t) - 1)], 0.12)})`;
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–40: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
