// Werbens · 30 s English-37 — "HOW DID IT RISE?" (Hyundai Assurance, US, 2009: buy or lease a new Hyundai and, if you lose your job
// within a year, Hyundai takes the car back. In January 2009 U.S. car and truck sales fell 37% as buyers feared for their jobs (AP,
// 3 Feb 2009); Hyundai's January sales rose 14% and Hyundai credited the program (Hyundai release, 3 Feb 2009); by Hyundai's count
// fewer than 100 cars came back in the first year (NPR via The Truth About Cars, 12 Jan 2010) of 435,064 sold in 2009 (Hyundai release,
// 5 Jan 2010)), in the accepted 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked
// 2026-12-13). Original generic toy props; no Hyundai logo, badge, model, ad or campaign art; no real person.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "HOW DID IT RISE? −37% +14% THE PROMISE TAKE IT BACK FEWER THAN 100 435,000 SOLD OFF THE TABLE U.S. · JANUARY 2009 HYUNDAI · FEB 2009 HYUNDAI · 2009 12 MONTHS 0123456789")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL toy showroom — a sales chart of
// five columns with a toy car on each (four grey "market" cars, one mint car standing in for Hyundai, unbadged); small "pawn" buyers;
// a worry cloud with a briefcase and a lightning bolt (fear of losing a job); a mint car on a turntable; a promise seal (rosette with a
// U-turn arrow); a dropped briefcase; a 12-month ring; a U-turn arrow on the floor; a car park of mint cars; a table with three tokens and
// a lens. Column heights follow the January 2009 data (level start = B; market 0.63 B = −37%; the mint column 1.14 B = +14%); the car park
// is illustrative (not one car per sale). No Hyundai logo, badge, model, ad or campaign art; no real person.
// Palette: app.werbens.com (navy / teal / mint / white; slate for the market cars and the cloud).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  glass: mat("#13283C", { roughness: 0.15, clearcoat: 1 }), grey: mat("#8A97A8", { roughness: 0.4, clearcoat: 0.6 }), tyre: mat("#0B111C", { roughness: 0.7, clearcoat: 0 }),
  colM: mat("#1E2A3D", { roughness: 0.5, clearcoat: 0.3 }), wood: mat("#2F6F80", { roughness: 0.55, clearcoat: 0.4 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const SPH = new THREE.SphereGeometry(1, 48, 32);
const ellip = (m, sx, sy, sz, x, y, z) => { const o = mesh(SPH, m, x, y, z); o.scale.set(sx, sy, sz); return o; };
const glyph = (k, txt, x, y, px, col) => { k.fillStyle = col; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, x, y); };
const camFace = (o) => { o.renderOrder = 8; o.visible = false; stage.add(o); return o; };

// --- toy cars: rounded body, a cabin with dark glass and a body-coloured roof, two axles of wheels, mint headlights; length along +x
const CAR_L = 0.13;
const CARP = { body: new RoundedBoxGeometry(CAR_L, 0.034, 0.058, 2, 0.012), glass: new RoundedBoxGeometry(CAR_L * 0.5, 0.02, 0.054, 2, 0.008),
  roof: new RoundedBoxGeometry(CAR_L * 0.5, 0.012, 0.05, 2, 0.005), wheel: new THREE.CylinderGeometry(0.016, 0.016, 0.064, 20).rotateX(HALF),
  lamp: new RoundedBoxGeometry(0.006, 0.008, 0.044, 1, 0.002) };
const CAR_OFF = { body: [0, 0.031, 0], glass: [-0.01, 0.057, 0], roof: [-0.01, 0.07, 0], w1: [CAR_L * 0.3, 0.016, 0], w2: [-CAR_L * 0.3, 0.016, 0], lamp: [CAR_L / 2 - 0.001, 0.036, 0] };
const makeCar = (bodyM, roofM = bodyM) => { const g = new THREE.Group();
  g.add(mesh(CARP.body, bodyM, ...CAR_OFF.body), mesh(CARP.glass, M.glass, ...CAR_OFF.glass), mesh(CARP.roof, roofM, ...CAR_OFF.roof),
    mesh(CARP.wheel, M.tyre, ...CAR_OFF.w1), mesh(CARP.wheel, M.tyre, ...CAR_OFF.w2));
  const lp = mesh(CARP.lamp, new THREE.MeshBasicMaterial({ color: "#BFF6F0", toneMapped: false }), ...CAR_OFF.lamp); lp.castShadow = false; g.add(lp);
  stage.add(g); return g; };

// --- the sales chart: five columns (rise out of the floor), a toy car on each; index 2 = the mint (Hyundai stand-in) column
const COL_X = [-0.36, -0.18, 0, 0.18, 0.36], HERO = 2, COL_W = 0.15, COL_D = 0.09, B = 0.255; // B = the level start (January 2008 = 100%)
const columns = COL_X.map((x, i) => { const c = box(COL_W, 1, COL_D, i === HERO ? M.teal : M.colM, x, 0, 0, 0.01); stage.add(c);
  const cap = box(COL_W + 0.004, 0.012, COL_D + 0.004, i === HERO ? M.mint : M.slate, x, 0, 0, 0.004); stage.add(cap); c.userData.cap = cap; return c; });
const chartCars = COL_X.map((x, i) => makeCar(i === HERO ? M.mint : M.grey, i === HERO ? M.white : M.grey));
const baseLine = (() => { const p = plane(0.9, 0.012, canvasTex(512, 8, (k) => { k.fillStyle = "rgba(240,253,250,0.75)"; for (let x = 0; x < 512; x += 24) k.fillRect(x, 0, 14, 8); }), { depthWrite: false }); p.renderOrder = 7; p.visible = false; stage.add(p); return p; })();
const heroGlow = glowSprite(0.5, 0); stage.add(heroGlow);
const UP_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "#7FE7DC"; for (let j = 0; j < 2; j++) { const y = 150 - j * 70; k.beginPath(); k.moveTo(128, y - 60); k.lineTo(210, y + 20); k.lineTo(176, y + 44); k.lineTo(128, y - 4); k.lineTo(80, y + 44); k.lineTo(46, y + 20); k.closePath(); k.globalAlpha = j ? 0.6 : 1; k.fill(); } });
const upArrow = camFace(plane(0.09, 0.09, UP_TEX, { depthWrite: false }));
const dust = Array.from({ length: 8 }, () => { const p = plane(0.035, 0.035, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6 }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });

// --- people (generic pawns: bell body, round head, two dot eyes)
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (m, head = M.white) => { const g = new THREE.Group(); stage.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031)); g.visible = false; return g; };
const buyers = [M.white, M.white, M.white, M.white].map((m) => person(m));
const BUY_AT = [[-0.27, 0.42], [-0.09, 0.47], [0.09, 0.45], [0.27, 0.41]]; // where the four buyers stop, in front of the chart (x, z)
const buyer = person(M.white); // the buyer in the promise scene
const tokBuyer = person(M.white); // the buyer token on the table
// the buyer's briefcase (held at the side, drops on "lose your job")
const BRIEF = new THREE.Group(); stage.add(BRIEF);
BRIEF.add(box(0.05, 0.036, 0.016, M.ink, 0, 0, 0, 0.004), box(0.051, 0.004, 0.017, M.slate, 0, 0.006, 0, 0.001));
{ const h = mesh(new THREE.TorusGeometry(0.009, 0.0025, 8, 20, Math.PI), M.ink, 0, 0.018, 0); BRIEF.add(h); }

// --- the worry cloud (fear of losing a job): a slate cloud with a white briefcase; a mint lightning bolt flashes under it
const CLOUD_TEX = canvasTex(512, 380, (k) => { const blobs = [[150, 210, 92], [250, 160, 116], [360, 200, 96], [250, 250, 96], [110, 262, 62], [400, 262, 62]];
  k.fillStyle = "rgba(11,17,32,0.55)"; for (const [x, y, r] of blobs) { k.beginPath(); k.arc(x + 6, y + 10, r, 0, 2 * Math.PI); k.fill(); }
  k.fillStyle = "#56667D"; for (const [x, y, r] of blobs) { k.beginPath(); k.arc(x, y, r, 0, 2 * Math.PI); k.fill(); }
  k.fillStyle = "#6D7D93"; for (const [x, y, r] of blobs.slice(0, 3)) { k.beginPath(); k.arc(x - r * 0.18, y - r * 0.22, r * 0.55, 0, 2 * Math.PI); k.fill(); }
  k.fillStyle = "#F0FDFA"; rr(k, 178, 176, 156, 104, 16); k.fillStyle = "#56667D"; rr(k, 178, 214, 156, 10, 3); k.strokeStyle = "#F0FDFA"; k.lineWidth = 14; k.beginPath(); k.roundRect(222, 146, 68, 44, 12); k.stroke(); });
const BOLT_TEX = canvasTex(160, 256, (k) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(96, 0); k.lineTo(30, 138); k.lineTo(78, 138); k.lineTo(52, 256); k.lineTo(134, 104); k.lineTo(86, 104); k.lineTo(118, 0); k.closePath(); k.fill(); });
const mkCloud = (w) => { const g = new THREE.Group(); const c = plane(w, w * 380 / 512, CLOUD_TEX, { depthWrite: false }); c.renderOrder = 8; g.add(c);
  const b = plane(w * 0.22, w * 0.35, BOLT_TEX, { depthWrite: false }); b.position.set(w * 0.06, -w * 0.42, -0.001); b.renderOrder = 8; g.add(b); g.userData.bolt = b; g.visible = false; stage.add(g); return g; };
const cloudA = mkCloud(0.26), cloudB = mkCloud(0.2), cloudTok = mkCloud(0.1);

// --- the promise: a mint car on a turntable; the seal (rosette with a U-turn arrow); a U-turn arrow on the floor; a 12-month ring
const SHOW = v3(-0.1, 0, 0.6), OUT = v3(0.08, 0, 0.6), BUYER_AT = v3(0.24, 0, 0.66), UT_C = v3(-0.01, 0, 0.6), UT_R = 0.09;
const turntable = mesh(new THREE.CylinderGeometry(0.105, 0.11, 0.014, 48), M.dark, SHOW.x, 0.007, SHOW.z); stage.add(turntable);
const ttRing = mesh(new THREE.TorusGeometry(0.104, 0.003, 8, 64).rotateX(HALF), M.mint, SHOW.x, 0.014, SHOW.z); stage.add(ttRing);
const car2 = makeCar(M.mint, M.white);
const uturn = (k, cx, cy, r, lw, head) => { k.lineWidth = lw; k.lineCap = "round"; k.beginPath(); k.arc(cx, cy, r, -0.05, Math.PI + 0.05, true); k.stroke(); // ∩ shape, arrowhead at the left end pointing down
  const x = cx - r, y = cy + 8; k.beginPath(); k.moveTo(x - head, y); k.lineTo(x + head, y); k.lineTo(x, y + head * 1.3); k.closePath(); k.fill(); };
const SEAL_TEX = canvasTex(320, 380, (k) => { k.fillStyle = "#316879"; for (const sg of [-1, 1]) { k.beginPath(); k.moveTo(160 + sg * 30, 200); k.lineTo(160 + sg * 92, 370); k.lineTo(160 + sg * 52, 344); k.lineTo(160 + sg * 30, 376); k.lineTo(160 + sg * 4, 220); k.closePath(); k.fill(); }
  k.fillStyle = "#7FE7DC"; k.beginPath(); for (let j = 0; j < 40; j++) { const a = (j / 40) * 2 * Math.PI, r = j % 2 ? 136 : 152; k.lineTo(160 + r * Math.cos(a), 160 + r * Math.sin(a)); } k.closePath(); k.fill();
  k.fillStyle = "#0F172A"; k.beginPath(); k.arc(160, 160, 112, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#F0FDFA"; k.fillStyle = "#F0FDFA"; uturn(k, 160, 168, 50, 22, 26); });
const seal = camFace(plane(0.1, 0.1 * 380 / 320, SEAL_TEX, { depthWrite: false }));
const FLOOR_ARROW = (() => { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.2), new THREE.MeshBasicMaterial({ map: canvasTex(680, 400, (k) => { k.strokeStyle = "rgba(127,231,220,0.9)"; k.fillStyle = "rgba(127,231,220,0.9)";
    k.lineWidth = 26; k.lineCap = "round"; k.beginPath(); k.arc(340, 40, 240, 0.05, Math.PI - 0.05); k.stroke(); k.beginPath(); k.moveTo(64, 60); k.lineTo(140, 60); k.lineTo(100, 0); k.closePath(); k.fill(); }), transparent: true, depthWrite: false, toneMapped: false }));
  p.rotation.x = -HALF; p.scale.set(0.75, 0.75, 1); p.position.set(UT_C.x, 0.004, UT_C.z + 0.06); p.renderOrder = 3; p.visible = false; stage.add(p); return p; })();
const YEAR_TEX = dynTexR(256, 256), yearRing = camFace(plane(0.17, 0.17, YEAR_TEX, { depthWrite: false }));
function dynTexR(w, h) { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.userData = { k: cv.getContext("2d"), key: -1 }; return t; }
const setYear = (p) => { const key = Math.round(p * 120); if (YEAR_TEX.userData.key === key) return; YEAR_TEX.userData.key = key; const k = YEAR_TEX.userData.k; k.clearRect(0, 0, 256, 256);
  for (let j = 0; j < 12; j++) { const a0 = -HALF + (j / 12) * 2 * Math.PI + 0.05, a1 = -HALF + ((j + 1) / 12) * 2 * Math.PI - 0.05, f = clamp(key / 10 - j);
    k.strokeStyle = "rgba(240,253,250,0.22)"; k.lineWidth = 20; k.beginPath(); k.arc(128, 128, 112, a0, a1); k.stroke();
    if (f > 0) { k.strokeStyle = "#7FE7DC"; k.beginPath(); k.arc(128, 128, 112, a0, lerp(a0, a1, f)); k.stroke(); } }
  k.fillStyle = "#F0FDFA"; k.font = '400 64px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("12", 128, 116); k.font = '400 30px "IDBK"'; k.fillText("MONTHS", 128, 166); YEAR_TEX.needsUpdate = true; };

// --- the car park (illustrative): mint cars in rows round the chart; three of them come back
const LOT = []; for (let gx = -9; gx <= 9; gx++) for (let gz = -13; gz <= 10; gz++) { const x = gx * 0.165 + (hash(gx, gz) - 0.5) * 0.02, z = gz * 0.12, r = Math.hypot(x, z * 1.1);
  if (r > 2.6 || z < -0.62 || Math.abs(x) > 0.95 || (Math.abs(x) < 0.52 && z > -0.2 && z < 0.3)) continue; LOT.push({ x, z, r, rot: hash(gx * 3, gz) > 0.5 ? 0 : Math.PI, back: false }); }
const LOT_BACK = [[-0.38, 0.45], [0.36, 0.5], [0.08, 0.62]].map(([x, z]) => { let bi = 0, bd = 9; LOT.forEach((p, i) => { const d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; bi = i; } }); LOT[bi].back = true; return bi; });
const LOT_N = LOT.length;
const lotIM = (g, m, n = 1) => { const im = new THREE.InstancedMesh(g, m, LOT_N * n); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.visible = false; stage.add(im); return im; };
const LOT_BODY = lotIM(CARP.body, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.35 })), LOT_GLASS = lotIM(CARP.glass, M.glass), LOT_ROOF = lotIM(CARP.roof, M.white), LOT_WHEEL = lotIM(CARP.wheel, M.tyre, 2);
LOT_BODY.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(LOT_N * 3), 3);
const backArrows = LOT_BACK.map(() => camFace(plane(0.09, 0.07, canvasTex(256, 200, (k) => { k.strokeStyle = "#F0FDFA"; k.fillStyle = "#F0FDFA"; uturn(k, 128, 120, 70, 26, 30); }), { depthWrite: false })));

// --- the table (payoff): a teal top on four legs; tokens: the buyer, a mint car, the worry cloud; a lens
const TABLE = v3(-0.05, 0, 0.32), TOP_Y = 0.2, TW = 0.4, TD = 0.26;
const table = new THREE.Group(); stage.add(table); table.visible = false;
table.add(box(TW, 0.018, TD, M.wood, 0, TOP_Y - 0.009, 0, 0.006), box(TW - 0.02, 0.006, TD - 0.02, M.mint, 0, TOP_Y - 0.019, 0, 0.002));
for (const sx of [-1, 1]) for (const sz of [-1, 1]) table.add(box(0.016, TOP_Y - 0.02, 0.016, M.dark, sx * (TW / 2 - 0.03), (TOP_Y - 0.02) / 2, sz * (TD / 2 - 0.03), 0.004));
const tokCar = makeCar(M.mint, M.white); tokCar.visible = false;
const LENS = camFace(plane(0.14, 0.14, canvasTex(256, 256, (k) => { k.strokeStyle = "#7FE7DC"; k.lineWidth = 16; k.beginPath(); k.arc(110, 110, 78, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "rgba(127,231,220,0.12)"; k.beginPath(); k.arc(110, 110, 70, 0, 2 * Math.PI); k.fill(); k.lineWidth = 26; k.lineCap = "round"; k.beginPath(); k.moveTo(170, 170); k.lineTo(230, 230); k.stroke(); }), { depthWrite: false }));
const puffs = Array.from({ length: 8 }, () => { const p = plane(0.04, 0.04, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject)
const chipTex = (txt, px = 96) => { const cv = document.createElement("canvas").getContext("2d"); cv.font = `400 ${px}px "IDBK"`; const w = Math.ceil(cv.measureText(txt).width) + 110;
  return [canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
    k.fillStyle = "#F0FDFA"; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); }), w]; };
const chips = [["U.S. · JANUARY 2009", 80], ["HYUNDAI · FEB 2009", 80], ["HYUNDAI · 2009", 88]].map(([txt, px]) => { const [tx, w] = chipTex(txt, px), p = plane(0.05 * (w / 150), 0.05, tx); p.renderOrder = 10; p.material.depthTest = false; p.visible = false; stage.add(p); return p; });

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

// ------------------------------------------------------------------ camera: the showroom (this episode's choreography): close on the
// sales chart (four grey cars sunk low, the mint car high) → the chart resets to a level start as the camera pulls back over the
// showroom floor: buyers walk up, a worry cloud stops them, they walk away, the grey columns sink → in on a mint car on a turntable: the
// promise; a buyer takes it, loses the job, and the car comes back on a U-turn → back to the chart: the mint column rises → crane up over
// a car park: three cars come back, the rest light up → down to a table: the fear is found and pushed off → CTA. Frame 0 has two
// art-directed candidates (A: frontal, the whole chart; B: low and close on the mint column with the grey cars below); ?cand=B renders B
// for the comparison; the delivered video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.42, 1.62], [0, 0.27, 0]), B: K([0.02, 0.2, 1.0], [0, 0.33, 0]) };
const FRAME0 = "B";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(F0, 0.94);
const ST = K([0, 0.8, 2.3], [0, 0.26, 0.4]), STb = push(ST, 0.95);
const BD = K([0.05, 0.85, 2.05], [0.05, 0.14, 0.6]), BDb = push(BD, 0.95);
const SB = K([0, 0.5, 1.6], [0, 0.31, 0]), SBb = push(SB, 0.93);
const CR = K([0, 1.95, 2.35], [0, 0.04, -0.2]), CRb = K([0, 2.2, 2.6], [0, 0.03, -0.25]);
const PO = K([0.02, 0.72, 1.85], [0.02, 0.14, 0.32]), POb = push(PO, 0.9);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.3, ...F0], [3.0, ...H0], [3.85, ...ST], [8.6, ...STb], [9.4, ...BD], [13.8, ...BDb], [14.5, ...SB], [18.2, ...SBb], [19.6, ...CR], [23.6, ...CRb],
  [24.35, ...PO], [26.75, ...POb], [26.9, ...POb], [27.25, ...CTAV], [30, ...CTAV2]];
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
const head = (dx, dz) => Math.atan2(-dz, dx); // rotation.y for a car (forward = +x) driving along (dx, dz)
const m4 = new THREE.Matrix4(), m4b = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0), col = new THREE.Color(), YAX = v3(0, 1, 0);
const PART_M = Object.fromEntries(Object.entries(CAR_OFF).map(([k, o]) => [k, new THREE.Matrix4().makeTranslation(...o)]));
const LOT_MINT = new THREE.Color(C3.mint), LOT_LIT = new THREE.Color("#C9FBF5"), LOT_BACKC = new THREE.Color("#FFFFFF");

// column heights from the January 2009 data: level start B; the market −37% (0.63 B); the mint column +14% (1.14 B)
const chartDown = (t) => (1 - E.in(ramp(t, 23.75, 24.1))) * (1 - win(t, 8.75, 14.4, 0.5, 0.45)); // away for the promise scene, back for proof 1
function colH(t, i) { let h;
  if (i === HERO) { h = t < T.reset[0] ? 1.14 * B + 0.02 * hop(t, T.rise[0], 0.45) : t < T.heroRise[0] ? lerp(1.14 * B, B, ramp(t, ...T.reset, E.inOut)) : lerp(B, 1.14 * B, E.outBack(ramp(t, ...T.heroRise))); }
  else { h = t < T.reset[0] ? 0.63 * B - 0.022 * hop(t, T.crash[0], 0.32) : t < T.sink[0] ? lerp(0.63 * B, B, ramp(t, ...T.reset, E.inOut)) : lerp(B, 0.63 * B, E.outBack(ramp(t, ...T.sink))); }
  return h * chartDown(t); }

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.7 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  // the crane shot: fog from just behind the chart, so the far cars fade into the navy before they reach the caption band
  { const fw = win(t, 18.6, 24.2, 0.8, 0.3), dB = c.pos.distanceTo(v3(0, 0.15, 0)); scene.fog.near = lerp(2.2, dB + 0.2, fw); scene.fog.far = lerp(6.0, dB + 1.5, fw); }

  // --- the chart: columns + cars; the grey cars jolt on "crashed"; the mint column climbs on "rise"
  const hH = colH(t, HERO);
  columns.forEach((cm, i) => { const h = colH(t, i); cm.position.y = h - 0.5; cm.userData.cap.position.y = h + 0.006; cm.visible = h > 0.001; cm.userData.cap.visible = h > 0.001;
    const car = chartCars[i]; car.visible = h > 0.002; car.scale.setScalar(Math.max(0.001, clamp(h / 0.06))); car.position.set(COL_X[i], h + 0.012 + (i === HERO ? 0.03 * hop(t, T.rise[0], 0.4) + 0.025 * hop(t, T.heroHop, 0.3) + 0.02 * hop(t, T.heroRise[1] - 0.1, 0.3) : 0.018 * hop(t, T.crash[0] + 0.05, 0.25) + 0.012 * hop(t, T.sink[0] + 0.15, 0.22)), 0);
    car.rotation.set(0, 0, i === HERO ? 0 : 0.12 * wig(t, T.crash[0] + 0.05, 26, 4) * (i % 2 ? 1 : -1) + 0.1 * wig(t, T.sink[0] + 0.1, 26, 4) * (i % 2 ? -1 : 1)); });
  { const s = win(t, T.reset[1], 18.4, 0.3, 0.3) * clamp(colH(t, 0) / (0.63 * B)); baseLine.visible = s > 0.01 && cl < 1; baseLine.material.opacity = s; baseLine.position.set(0, B + 0.012, COL_D / 2 + 0.006); }
  { const g = 0.9 * win(t, T.rise[0], 3.05, 0.15, 0.3) + 0.9 * win(t, T.heroRise[0], 17.6, 0.2, 0.5); heroGlow.visible = g > 0.01 && cl < 1; heroGlow.material.opacity = g; heroGlow.position.set(0, hH + 0.05, -0.06);
    const a = E.outBack(ramp(t, T.rise[0], T.rise[0] + 0.25)) * (1 - E.in(ramp(t, 3.0, 3.2))) + E.outBack(ramp(t, T.heroRise[0], T.heroRise[0] + 0.25)) * (1 - E.in(ramp(t, 17.4, 17.6)));
    show(upArrow, a); if (upArrow.visible) { upArrow.position.set(0, hH + 0.14 + 0.012 * Math.sin(t * 8), 0.02); upArrow.quaternion.copy(camera.quaternion); } }
  dust.forEach((d, j) => { const i = [0, 1, 3, 4][j % 4], t0 = j < 4 ? T.crash[0] + 0.06 : T.sink[0] + 0.12, u = clamp((t - t0) / 0.5); show(d, u > 0 && u < 1 ? (1 - u) * 1.2 : 0);
    if (d.visible) { d.position.set(COL_X[i] + (j % 2 ? 0.05 : -0.05) * (0.4 + u), colH(t, i) + 0.02 + 0.03 * u, 0.05); d.quaternion.copy(camera.quaternion); } });

  // --- super hook: four buyers walk up, the worry cloud stops them, they turn and walk away
  buyers.forEach((b, i) => { const [bx, bz] = BUY_AT[i], d0 = T.buyersIn[0] + 0.08 * i, wi = ramp(t, d0, d0 + 1.2, E.out), wo = ramp(t, T.buyersOut[0] + 0.08 * i, T.buyersOut[1], E.in);
    const s = t < d0 || t > T.buyersOut[1] ? 0 : 0.8 * (1 - ramp(t, T.buyersOut[1] - 0.3, T.buyersOut[1]));
    show(b, s * (cl < 1 ? 1 : 0)); if (!b.visible) return;
    const z = lerp(1.2, bz, wi) + (1.35 - bz) * wo, x = bx * (1 + 0.25 * wo); b.position.set(x, 0.012 * Math.abs(Math.sin((t - d0) * 9)) * (wi < 1 || wo > 0 ? 1 : 0) + 0.012 * hop(t, T.cloud[0] + 0.03 * i, 0.22), z);
    face(b, lerp(Math.PI, 0, ramp(t, T.buyersOut[0] + 0.08 * i, T.buyersOut[0] + 0.08 * i + 0.3, E.inOut))); });
  const cloudShow = (g, a, out, t0b) => { const s = E.outBack(ramp(t, ...a)) * (1 - E.in(ramp(t, ...out))); show(g, s * (1 + 0.08 * wig(t, a[1], 24, 6)) * (cl < 1 ? 1 : 0));
    if (g.visible) { g.quaternion.copy(camera.quaternion); g.userData.bolt.visible = t0b.some((tb) => t > tb && t < tb + 0.22 && Math.floor((t - tb) * 30) % 3 !== 2); } };
  cloudShow(cloudA, T.cloud, T.cloudOut, [T.bolt, 6.35, 7.4]); if (cloudA.visible) cloudA.position.set(0.012 * Math.sin(t * 2), 0.2 + 0.008 * Math.sin(t * 3), 0.5);

  // --- build: the turntable car; the promise seal; the buyer takes the car, drops the briefcase; the 12-month ring; the car comes back
  { const tt = E.outBack(ramp(t, 8.95, 9.3)) * (1 - E.in(ramp(t, 13.95, 14.25))); show(turntable, tt * (cl < 1 ? 1 : 0)); turntable.scale.y = 1; show(ttRing, tt * (cl < 1 ? 1 : 0));
    show(car2, tt * (cl < 1 ? 1 : 0));
    if (car2.visible) { let p = SHOW.clone(), r = 0.5 * (t - 8.6);
      if (t >= T.buyer[0]) r = lerp(0.5 * (T.buyer[0] - 8.6), Math.round(0.5 * (T.buyer[0] - 8.6) / (2 * Math.PI)) * 2 * Math.PI, ramp(t, T.buyer[0], T.driveOut[0], E.inOut));
      const yo = 0.014 * (1 - ramp(t, T.driveOut[0], T.driveOut[0] + 0.08));
      if (t >= T.driveOut[0] && t < T.driveBack[0]) { p = SHOW.clone().lerp(OUT, ramp(t, ...T.driveOut, E.inOut)); }
      else if (t >= T.driveBack[0]) { const u = ramp(t, ...T.driveBack, E.inOut), th = Math.PI * u; p = v3(UT_C.x + UT_R * Math.cos(th), 0, UT_C.z + UT_R * Math.sin(th)); r = lerp(0, head(-Math.sin(th), Math.cos(th)), ramp(t, T.driveBack[0], T.driveBack[0] + 0.15)); }
      car2.position.copy(p).add(v3(0, t >= T.driveBack[1] - 0.05 ? 0.014 * ramp(t, T.driveBack[1] - 0.05, T.driveBack[1] + 0.05) : yo, 0)); car2.rotation.set(0, r, 0); } }
  { const s = E.outBack(ramp(t, ...T.seal)) * (1 - E.in(ramp(t, 18.2, 18.45))); show(seal, s * (1 + 0.08 * wig(t, T.seal[1], 24, 6)) * (cl < 1 ? 1 : 0));
    if (seal.visible) { const a = SHOW.clone().add(v3(0, 0.2 + 0.006 * Math.sin(t * 3), 0)), b = v3(0.12, hH + 0.11 + 0.006 * Math.sin(t * 3), 0.05), u = ramp(t, ...T.sealFly, E.inOut);
      seal.position.copy(arc(a, b, u, 0.12)); seal.quaternion.copy(camera.quaternion); seal.rotateZ(0.25 * Math.sin(Math.PI * u)); } }
  { const s = E.outBack(ramp(t, ...T.buyer)) * (1 - E.in(ramp(t, 13.95, 14.2))); show(buyer, 0.8 * s * (cl < 1 ? 1 : 0));
    if (buyer.visible) { buyer.position.copy(BUYER_AT).add(v3(0, 0.018 * hop(t, T.driveOut[1] - 0.05, 0.25) + 0.022 * hop(t, T.relief, 0.3) - 0.01 * ramp(t, T.drop[0], T.drop[0] + 0.2) * (1 - ramp(t, T.relief - 0.1, T.relief)), 0)); face(buyer, -HALF + 0.35); } }
  { BRIEF.visible = buyer.visible; if (BRIEF.visible) { const s = buyer.scale.x / 0.8, d = ramp(t, ...T.drop, E.in), lie = ramp(t, T.drop[0] + 0.15, T.drop[1]);
      BRIEF.scale.setScalar(Math.max(0.001, s)); BRIEF.position.copy(BUYER_AT).add(v3(-0.02 + 0.03 * lie, lerp(0.05, 0.009, d) + 0.012 * hop(t, T.drop[1] - 0.05, 0.2), 0.06 + 0.02 * lie)); BRIEF.rotation.set(HALF * lie, 0.3, 0.15 * wig(t, T.drop[1] - 0.05, 30, 6)); } }
  cloudShow(cloudB, T.cloud2, T.cloud2Out, [11.75, 12.6]); if (cloudB.visible) cloudB.position.copy(BUYER_AT).add(v3(-0.03, 0.28 + 0.006 * Math.sin(t * 3), 0));
  { const s = E.outBack(ramp(t, T.year[0] - 0.1, T.year[0] + 0.15)) * (1 - E.in(ramp(t, 12.75, 13.0))); show(yearRing, s * (cl < 1 ? 1 : 0));
    if (yearRing.visible) { setYear(ramp(t, ...T.year, E.lin)); yearRing.position.copy(BUYER_AT).add(v3(-0.2, 0.24, -0.04)); yearRing.quaternion.copy(camera.quaternion); } }
  { const s = E.out(ramp(t, ...T.arrow)) * (1 - E.in(ramp(t, 13.9, 14.15))); FLOOR_ARROW.visible = s > 0.01 && cl < 1; FLOOR_ARROW.material.opacity = s; }

  // --- proof 2: the car park (illustrative): pops up in rings; three cars light up and come back; a light wave runs through the rest
  { const out = E.in(ramp(t, ...T.lotOut)), on = t > T.lot[0] && out < 1 && cl < 1, rw = T.wave[1] - T.wave[0];
    for (const im of [LOT_BODY, LOT_GLASS, LOT_ROOF, LOT_WHEEL]) im.visible = on;
    if (on) { LOT.forEach((p, i) => { const rn = clamp((p.r - 0.5) / 1.2), tc = T.lot[0] + (T.lot[1] - T.lot[0] - 0.3) * rn; let s = E.outBack(ramp(t, tc, tc + 0.3)) * 0.85;
        let x = p.x, z = p.z, y = -0.06 * out, rot = p.rot;
        if (p.back) { const cb = ramp(t, ...T.comeBack, E.inOut); x = lerp(p.x, p.x * 0.55, cb); z = lerp(p.z, 0.4, cb); y += 0.025 * hop(t, T.few[0], 0.3); rot = lerp(p.rot, head(-p.x, 0.4 - p.z), ramp(t, T.comeBack[0], T.comeBack[0] + 0.15)); s *= (1 - E.in(ramp(t, T.comeBack[1] - 0.05, T.comeBack[1] + 0.2))) * (1 + 0.3 * E.outBack(ramp(t, T.few[0], T.few[0] + 0.25))); }
        s = Math.max(0.001, s * (1 - out)); ps3.set(x, y, z); qq.setFromAxisAngle(YAX, rot); sc3.set(s, s, s); m4.compose(ps3, qq, sc3);
        LOT_BODY.setMatrixAt(i, m4b.multiplyMatrices(m4, PART_M.body)); LOT_GLASS.setMatrixAt(i, m4b.multiplyMatrices(m4, PART_M.glass)); LOT_ROOF.setMatrixAt(i, m4b.multiplyMatrices(m4, PART_M.roof));
        LOT_WHEEL.setMatrixAt(2 * i, m4b.multiplyMatrices(m4, PART_M.w1)); LOT_WHEEL.setMatrixAt(2 * i + 1, m4b.multiplyMatrices(m4, PART_M.w2));
        const tl = T.wave[0] + rw * rn, lu = ramp(t, tl, tl + 0.25); col.copy(LOT_MINT).lerp(LOT_LIT, lu);
        if (p.back) col.copy(LOT_MINT).lerp(LOT_BACKC, ramp(t, T.few[0], T.few[0] + 0.2)); LOT_BODY.setColorAt(i, col); });
      for (const im of [LOT_BODY, LOT_GLASS, LOT_ROOF, LOT_WHEEL]) im.instanceMatrix.needsUpdate = true; LOT_BODY.instanceColor.needsUpdate = true; }
    backArrows.forEach((ba, k) => { const p = LOT[LOT_BACK[k]], cb = ramp(t, ...T.comeBack, E.inOut), s = E.outBack(ramp(t, T.few[0] + 0.05 * k, T.few[0] + 0.05 * k + 0.25)) * (1 - E.in(ramp(t, T.comeBack[1] - 0.05, T.comeBack[1] + 0.2)));
      show(ba, 1.6 * s * (on ? 1 : 0)); if (ba.visible) { ba.position.set(lerp(p.x, p.x * 0.55, cb), 0.16 + 0.01 * Math.sin(t * 6 + k), lerp(p.z, 0.4, cb)); ba.quaternion.copy(camera.quaternion); } }); }

  // --- payoff: the table with three tokens; the lens finds the fear; the fear is pushed off the table and bursts; the buyer hops
  { const s = E.outBack(ramp(t, ...T.table)) * (cl < 1 ? 1 : 0); show(table, s); table.position.copy(TABLE);
    show(tokBuyer, 0.5 * s); if (tokBuyer.visible) { tokBuyer.position.copy(TABLE).add(v3(-0.14, TOP_Y + 0.024 * hop(t, T.relief2, 0.3), 0.02)); face(tokBuyer, 0.5); }
    show(tokCar, 0.8 * s); if (tokCar.visible) { tokCar.position.copy(TABLE).add(v3(-0.01 + 0.16 * ramp(t, T.push[0] - 0.12, T.push[1], E.inOut), TOP_Y, 0.03)); tokCar.rotation.set(0, 0.35, 0); }
    const pu = ramp(t, ...T.push, E.inOut), fa = ramp(t, ...T.fall, E.in), gone = t > T.fall[1];
    show(cloudTok, gone ? 0 : s * (1 + 0.1 * wig(t, T.lens[1] - 0.05, 26, 5)));
    if (cloudTok.visible) { cloudTok.position.copy(TABLE).add(v3(0.13 + 0.13 * pu + 0.03 * fa, TOP_Y + 0.04 - 0.24 * fa * fa, 0.04)); cloudTok.quaternion.copy(camera.quaternion); cloudTok.rotateZ(-1.2 * fa); cloudTok.userData.bolt.visible = false; }
    const ls = E.outBack(ramp(t, T.lens[0], T.lens[0] + 0.25)) * (1 - E.in(ramp(t, T.push[0] - 0.1, T.push[0] + 0.15))); show(LENS, ls);
    if (LENS.visible) { const u = ramp(t, T.lens[0], T.lens[1], E.inOut); LENS.position.copy(TABLE).add(v3(lerp(-0.13, 0.135, u) + 0.01, TOP_Y + 0.05 + 0.02 * Math.sin(Math.PI * u), 0.09)); LENS.quaternion.copy(camera.quaternion); }
    puffs.forEach((pf, j) => { const u = ramp(t, T.fall[1] - 0.05, T.fall[1] + 0.4, E.out); show(pf, u > 0 && u < 1 ? 1.3 * (1 - u) : 0);
      if (pf.visible) { const a = (j / 8) * 2 * Math.PI; pf.position.copy(TABLE).add(v3(0.27 + 0.08 * u * Math.cos(a), TOP_Y - 0.17 + 0.08 * u * Math.sin(a), 0.04)); pf.quaternion.copy(camera.quaternion); } }); }

  // --- U.S. · JANUARY 2009 / HYUNDAI · FEB 2009 / HYUNDAI · 2009 chips (camera space, under the subject)
  [[T.chipJan, 8.7], [T.chipFeb, 18.3], [T.chip09, T.lotOut[0]]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l37", T.lab37); lab("lPromise", T.labPromise, 600); lab("lBack", T.labBack, 600); lab("l14", T.lab14); lab("lFew", T.labFew);
  { const n = Math.round((435000 * ramp(t, ...T.count, E.out)) / 1000) * 1000; $("l435").textContent = n.toLocaleString("en-US") + " SOLD"; } lab("l435", T.lab435); lab("lTable", T.labTable);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–37: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
