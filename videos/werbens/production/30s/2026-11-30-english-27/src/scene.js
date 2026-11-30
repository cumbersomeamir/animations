// Werbens · 30 s English-27 — "THE AD REPLIED?" (the Old Spice response campaign, 2010: writers picked fans' comments and wrote
// answers, the ads' star read them on camera; many replies took 10 to 15 minutes start to finish; influencers first, to spread the
// word and invite comments; 186 replies in two and a half days — Wieden+Kennedy work page and the D&AD case study), in the accepted
// 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-11-30). Original props.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "THE AD REPLIED? 10–15 MIN BIG NAMES FIRST 186 REPLIES REPLY IN PUBLIC 0 5 10 15 Werbens")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL reply studio — generic comment
// cards (avatar disc + text bars; a star badge marks a well-known commenter) on a comment wall, a writers' desk (three writer pawns,
// laptops, a script card), a small stage with a host pawn under a spotlight, a teleprompter, a camera on a tripod, reply video tiles
// (play icon + the commenter's avatar colour), a 20-minute stopwatch, a wall of 186 posted replies, three day markers, a crowd of avatar
// dots and a loop path. No Old Spice logo, colours, packaging or imagery, no actor likeness, no platform logos. Palette: app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
// comment-wall clipping (world y): cards scroll in from the bottom edge and out of the top edge of the wall
const CLIP = [new THREE.Plane(new THREE.Vector3(0, -1, 0), 0.535), new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.03)];
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), board: mat("#14243C", { roughness: 0.6, clearcoat: 0.3 }), plinth: mat(C3.ink, { roughness: 0.4, clearcoat: 0.6 }),
  card: mat(C3.mintw, { roughness: 0.5, clearcoat: 0.4, clippingPlanes: CLIP }), tileBody: mat("#16233A", { roughness: 0.4, clippingPlanes: CLIP }),
  desk: mat(C3.teal, { roughness: 0.5, clearcoat: 0.4 }), metal: mat("#64748B", { roughness: 0.35, metalness: 0.3 }), dark: mat("#1B2638", { roughness: 0.4 }),
  pawnMint: mat(C3.mint, { roughness: 0.35 }), pawnTeal: mat(C3.teal, { roughness: 0.4 }), pawnWhite: mat(C3.mintw, { roughness: 0.45 }), pawnSlate: mat("#7C8BA1", { roughness: 0.45 }),
  stageDisc: mat("#1C3350", { roughness: 0.5, clearcoat: 0.5 }), acrylic: mat("#9FE9E0", { roughness: 0.1, transparent: true, opacity: 0.35 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
// avatar colours (app palette); variants 8 and 9 = well-known commenters (star badge)
const AV = ["#7FE7DC", "#316879", "#5CE0D2", "#F0FDFA", "#94A3B8", "#2A6273", "#45C9BC", "#64748B", "#7FE7DC", "#F0FDFA"];
const isStar = (v) => v >= 8;
function starPath(k, cx, cy, r) { k.beginPath(); for (let i = 0; i < 10; i++) { const a = -HALF + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; k.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } k.closePath(); }
function avatar(k, cx, cy, r, v) { k.fillStyle = AV[v]; k.beginPath(); k.arc(cx, cy, r, 0, Math.PI * 2); k.fill(); k.lineWidth = r * 0.14; k.strokeStyle = "#316879"; k.stroke();
  k.fillStyle = v === 3 || v === 9 ? "#316879" : "#F0FDFA"; k.globalAlpha = 0.9; k.beginPath(); k.arc(cx, cy - r * 0.22, r * 0.32, 0, Math.PI * 2); k.fill(); k.beginPath(); k.ellipse(cx, cy + r * 0.55, r * 0.55, r * 0.38, 0, Math.PI, 0); k.fill(); k.globalAlpha = 1;
  if (isStar(v)) { k.fillStyle = "#0F172A"; k.beginPath(); k.arc(cx + r * 0.72, cy + r * 0.7, r * 0.42, 0, Math.PI * 2); k.fill(); k.fillStyle = "#7FE7DC"; starPath(k, cx + r * 0.72, cy + r * 0.7, r * 0.32); k.fill(); } }
const CARD_TEX = AV.map((_, v) => canvasTex(512, 132, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); avatar(k, 66, 66, 44, v);
  k.fillStyle = "#94A3B8"; k.beginPath(); k.roundRect(136, 34, 150 + (v * 37) % 120, 20, 10); k.fill(); k.fillStyle = "#CBD5E1"; k.beginPath(); k.roundRect(136, 74, 260 + (v * 53) % 90, 18, 9); k.fill();
  if (isStar(v)) { k.strokeStyle = "#7FE7DC"; k.lineWidth = 10; k.strokeRect(5, 5, w - 10, h - 10); } }));
const TILE_TEX = AV.map((_, v) => canvasTex(320, 180, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#1C3350"); g.addColorStop(1, "#0F172A"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 7; k.beginPath(); k.arc(w / 2, h / 2 - 8, 38, 0, Math.PI * 2); k.stroke(); k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(w / 2 - 12, h / 2 - 28); k.lineTo(w / 2 + 22, h / 2 - 8); k.lineTo(w / 2 - 12, h / 2 + 12); k.closePath(); k.fill();
  k.fillStyle = "#316879"; k.fillRect(64, h - 22, w - 84, 8); k.fillStyle = "#7FE7DC"; k.fillRect(64, h - 22, (w - 84) * 0.38, 8); avatar(k, 34, h - 30, 22, v); }));
const MINI_TEX = canvasTex(96, 54, (k, w, h) => { k.fillStyle = "#1C3350"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(40, 14); k.lineTo(60, 27); k.lineTo(40, 40); k.closePath(); k.fill(); k.fillStyle = "#316879"; k.fillRect(6, h - 8, w - 12, 4); });
const cardFaceMat = CARD_TEX.map((map) => new THREE.MeshStandardMaterial({ map, roughness: 0.55, clippingPlanes: CLIP }));
const tileFaceMat = TILE_TEX.map((map) => new THREE.MeshBasicMaterial({ map, toneMapped: false, clippingPlanes: CLIP }));
const CW_ = 0.24, CH_ = 0.062, TW_ = 0.11, TH_ = 0.062;
function makeCard(v) { const g = new THREE.Group(); g.add(box(CW_, CH_, 0.008, M.card, 0, 0, 0, 0.006)); const f = new THREE.Mesh(new THREE.PlaneGeometry(CW_ - 0.006, CH_ - 0.006), cardFaceMat[v]); f.position.z = 0.0042; g.add(f); g.userData.v = v; g.userData.avatar = v3(-CW_ / 2 + CW_ * (66 / 512), 0, 0.005); return g; }
function makeTile(v) { const g = new THREE.Group(); g.add(box(TW_, TH_, 0.007, M.tileBody, 0, 0, 0, 0.005)); const f = new THREE.Mesh(new THREE.PlaneGeometry(TW_ - 0.005, TH_ - 0.005), tileFaceMat[v]); f.position.z = 0.0037; g.add(f); g.userData.badge = v3(-TW_ / 2 + TW_ * (34 / 320), TH_ / 2 - TH_ * ((180 - 30) / 180), 0.005); return g; }
function makePawn(m, s = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.02 * s, 0.04 * s, 6, 16), m); b.position.y = 0.04 * s; b.castShadow = true; g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.018 * s, 20, 14), m); hd.position.y = 0.093 * s; hd.castShadow = true; g.add(hd); g.userData.head = hd; return g; }

// --- hook plinth: the hero comment card (behind, higher) and its reply tile (front, lower), joined by an arrow
const PL = v3(0.0, 0, 0.36); const plinthG = new THREE.Group(); stage.add(plinthG); plinthG.add(box(0.34, 0.02, 0.2, M.plinth, PL.x, 0.01, PL.z, 0.006));
const HC_AT = v3(-0.03, 0.2, 0.31), HT_AT = v3(0.05, 0.088, 0.42), HT_S = 1.45;
const heroCard = makeCard(0); stage.add(heroCard); const heroTile = makeTile(0); stage.add(heroTile);
const heroStands = [cyl(0.004, 0.004, HC_AT.y - 0.02 - CH_ / 2, M.acrylic, HC_AT.x, 0.02 + (HC_AT.y - 0.02 - CH_ / 2) / 2, HC_AT.z, 10), cyl(0.004, 0.004, HT_AT.y - 0.02 - (TH_ * HT_S) / 2, M.acrylic, HT_AT.x, 0.02 + (HT_AT.y - 0.02 - (TH_ * HT_S) / 2) / 2, HT_AT.z, 10)];
heroStands.forEach((s) => plinthG.add(s));
const ARROW = new THREE.QuadraticBezierCurve3(v3(HC_AT.x + 0.1, HC_AT.y - 0.04, HC_AT.z + 0.01), v3(HC_AT.x + 0.2, HC_AT.y - 0.03, HC_AT.z + 0.08), v3(HT_AT.x + 0.04, HT_AT.y + (TH_ * HT_S) / 2 + 0.008, HT_AT.z));
const arrowMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true });
const arrowTube = new THREE.Mesh(new THREE.TubeGeometry(ARROW, 64, 0.0032, 8, false), arrowMat); stage.add(arrowTube);
const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.02, 16), arrowMat); stage.add(arrowHead);
const glowA = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })), glowB = glowA.clone(); glowB.material = glowA.material.clone();
glowA.renderOrder = glowB.renderOrder = 6; stage.add(glowA, glowB);
const arrowGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); arrowGlow.renderOrder = 7; arrowGlow.scale.setScalar(0.05); stage.add(arrowGlow);

// --- comment wall (left, back): six card slots, cards scroll upward; slot 0 is the hero card's place
const CWL = { x: -0.2, z: -0.42, rot: 0.24, y0: 0.03, W: 0.3, H: 0.505 };
const wallG = new THREE.Group(); wallG.position.set(CWL.x, 0, CWL.z); wallG.rotation.y = CWL.rot; stage.add(wallG);
wallG.add(box(CWL.W, CWL.H, 0.02, M.board, 0, CWL.y0 + CWL.H / 2, -0.012, 0.008)); wallG.add(box(CWL.W + 0.03, 0.02, 0.06, M.ink, 0, 0.01, 0, 0.004));
const slotY = (k) => 0.49 - 0.0745 * k; // local y of slot k (0 = top)
const slotLocal = (k, dz = 0.006) => v3(0, slotY(k), dz);
const WALL_V = [null, 4, 8, 1, 9, 6, 2, 5, 3, 7, 4, 1, 6, 2, 5, 0, 3, 7]; // card variant per slot (slot 0 = hero card; star cards at slots 2 and 4)
const wallCards = WALL_V.map((v, k) => { if (v === null) return null; const c = makeCard(v); c.position.copy(slotLocal(k)); wallG.add(c); return c; });
const ringMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
const pickRing = new THREE.Mesh(new THREE.PlaneGeometry(CW_ + 0.036, CH_ + 0.036), ringMat); pickRing.renderOrder = 3; wallG.add(pickRing); // drawn as a mint halo behind the picked card
const starRings = [2, 4].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.056, 48), ringMat.clone()); r.renderOrder = 6; wallG.add(r); return r; });
// reply tiles that dock on the commenter's card: hero (slot 0) + the two star cards (slots 2, 4)
const bigTiles = [8, 9].map((v) => { const tl = makeTile(v); stage.add(tl); return tl; });
const DOCK = v3(0.07, -0.014, 0.026);

// --- writers' desk (left, front): three writer pawns behind laptops; the script card rises from the desk
const DK = v3(-0.25, 0, 0.1);
stage.add(box(0.26, 0.012, 0.1, M.desk, DK.x, 0.066, DK.z, 0.004)); for (const dx of [-0.115, 0.115]) for (const dz of [-0.04, 0.04]) stage.add(cyl(0.004, 0.004, 0.06, M.metal, DK.x + dx, 0.03, DK.z + dz, 8));
const writers = [M.pawnTeal, M.pawnWhite, M.pawnSlate].map((m, i) => { const p = makePawn(m, 0.85); p.position.set(DK.x - 0.08 + i * 0.08, 0.0, DK.z - 0.085); stage.add(p); return p; });
writers.forEach((p) => p.scale.y = 1.25);
const SCREEN_TEX = canvasTex(160, 110, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; for (let i = 0; i < 6; i++) { k.globalAlpha = 0.9 - i * 0.1; k.fillRect(14, 14 + i * 15, 40 + ((i * 47) % 90), 7); } });
const screenMats = [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ map: SCREEN_TEX, toneMapped: false, color: "#3A5560" }));
const laptops = [0, 1, 2].map((i) => { const g = new THREE.Group(); g.position.set(DK.x - 0.08 + i * 0.08, 0.072, DK.z - 0.005); stage.add(g); g.add(box(0.05, 0.004, 0.034, M.dark, 0, 0.002, 0, 0.002));
  const lid = new THREE.Group(); lid.position.set(0, 0.004, -0.016); lid.rotation.x = -0.25; g.add(lid); lid.add(box(0.05, 0.034, 0.003, M.dark, 0, 0.017, 0, 0.0015));
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.046, 0.03), screenMats[i]); sc.position.set(0, 0.017, 0.0018); lid.add(sc); return g; });
const SCRIPT_TEX = canvasTex(200, 250, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.fillStyle = "#316879"; k.fillRect(18, 18, 90, 14); k.fillStyle = "#94A3B8"; for (let i = 0; i < 8; i++) k.fillRect(18, 50 + i * 24, w - 36 - ((i * 37) % 60), 9); });
const scriptCard = new THREE.Group(); stage.add(scriptCard); scriptCard.add(box(0.07, 0.088, 0.003, mat(C3.mintw, { roughness: 0.6 }), 0, 0, 0, 0.002));
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.084), new THREE.MeshStandardMaterial({ map: SCRIPT_TEX, roughness: 0.7 })); f.position.z = 0.0016; scriptCard.add(f); }

// --- stage (centre): host pawn on a round stage, spotlight cone; teleprompter and camera rig at its front-right
const ST = v3(0.07, 0, -0.17);
const stageDisc = cyl(0.12, 0.125, 0.014, M.stageDisc, ST.x, 0.007, ST.z, 48); stage.add(stageDisc);
const host = makePawn(M.pawnMint, 1.45); host.position.set(ST.x, 0.014, ST.z); stage.add(host);
const spotMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const spotCone = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.36, 40, 1, true), spotMat); spotCone.position.set(ST.x, 0.2, ST.z); stage.add(spotCone);
const PROMPT_TEX = canvasTex(128, 256, (k, w, h) => { k.fillStyle = "#0B1120"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; for (let i = 0; i < 14; i++) k.fillRect(14, 10 + i * 18, w - 28 - ((i * 29) % 46), 8); });
PROMPT_TEX.wrapT = THREE.RepeatWrapping; PROMPT_TEX.repeat.set(1, 0.45);
const promptMat = new THREE.MeshBasicMaterial({ map: PROMPT_TEX, toneMapped: false, color: "#2A3A48" });
const prompter = new THREE.Group(); prompter.position.set(ST.x + 0.11, 0, ST.z + 0.13); prompter.rotation.y = Math.atan2(ST.x - (ST.x + 0.11), ST.z - (ST.z + 0.13)) + Math.PI; stage.add(prompter);
prompter.add(cyl(0.0035, 0.0035, 0.1, M.metal, 0, 0.05, 0, 8)); prompter.add(cyl(0.02, 0.024, 0.006, M.metal, 0, 0.003, 0, 16));
{ const hd = new THREE.Group(); hd.position.y = 0.112; hd.rotation.x = -0.35; prompter.add(hd); hd.add(box(0.06, 0.045, 0.006, M.dark, 0, 0, 0, 0.003)); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.054, 0.039), promptMat); sc.position.z = -0.0032; sc.rotation.y = Math.PI; hd.add(sc); prompter.userData.head = hd; }
// camera rig: tripod, body, lens toward the host, REC light
const RIG = v3(ST.x + 0.2, 0, ST.z + 0.1);
const rig = new THREE.Group(); rig.position.copy(RIG); rig.rotation.y = Math.atan2(ST.x - RIG.x, ST.z - RIG.z); stage.add(rig); // local +z points at the host
for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.4, leg = cyl(0.0025, 0.0025, 0.125, M.metal, 0.022 * Math.sin(a), 0.058, 0.022 * Math.cos(a), 8); leg.rotation.set(0.18 * Math.cos(a), 0, -0.18 * Math.sin(a)); rig.add(leg); }
rig.add(box(0.04, 0.036, 0.06, M.dark, 0, 0.135, 0, 0.005)); { const ln = cyl(0.014, 0.016, 0.026, M.ink, 0, 0.135, 0.042, 24); ln.rotation.x = HALF; rig.add(ln); }
const LENS_LOCAL = v3(0, 0.135, 0.056);
const recMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false }); const recLight = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 12, 8), recMat); recLight.position.set(0.012, 0.157, 0.02); rig.add(recLight);
const recGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); recGlow.scale.setScalar(0.03); recGlow.position.copy(recLight.position); rig.add(recGlow);

// --- stopwatch (20-minute dial; the 10–15 band fills as the hand passes), beside the rig
const SW = v3(RIG.x + 0.075, 0.105, RIG.z + 0.09);
const SW_TEX = canvasTex(512, 512, (k, w) => { const c = w / 2; k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(c, c, c * 0.98, 0, Math.PI * 2); k.fill();
  for (let m = 0; m < 20; m++) { const a = -HALF + (m / 20) * Math.PI * 2, r0 = m % 5 ? c * 0.86 : c * 0.8; k.strokeStyle = "#0F172A"; k.lineWidth = m % 5 ? 6 : 12; k.beginPath(); k.moveTo(c + r0 * Math.cos(a), c + r0 * Math.sin(a)); k.lineTo(c + c * 0.93 * Math.cos(a), c + c * 0.93 * Math.sin(a)); k.stroke(); }
  k.fillStyle = "#0F172A"; k.font = "700 62px SG"; k.textAlign = "center"; k.textBaseline = "middle"; [[0, "0"], [5, "5"], [10, "10"], [15, "15"]].forEach(([m, s]) => { const a = -HALF + (m / 20) * Math.PI * 2; k.fillText(s, c + c * 0.64 * Math.cos(a), c + c * 0.64 * Math.sin(a)); }); });
const watch = new THREE.Group(); watch.position.copy(SW); stage.add(watch);
{ const body = cyl(0.056, 0.056, 0.014, M.ink, 0, 0, 0, 48); body.rotation.x = HALF; watch.add(body); const face = new THREE.Mesh(new THREE.CircleGeometry(0.052, 64), new THREE.MeshBasicMaterial({ map: SW_TEX, toneMapped: false })); face.position.z = 0.0072; watch.add(face);
  const crown = cyl(0.007, 0.007, 0.012, M.metal, 0, 0.062, 0, 16); watch.add(crown); watch.add(cyl(0.004, 0.004, 0.006, M.metal, 0, 0.071, 0, 8)); }
const bandMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.75, depthWrite: false });
const band = new THREE.Mesh(new THREE.RingGeometry(0.008, 0.023, 48, 1, 0, 0.001), bandMat); band.position.z = 0.0076; watch.add(band);
const handG = new THREE.Group(); handG.position.z = 0.0082; watch.add(handG); handG.add(box(0.004, 0.024, 0.0016, M.ink, 0, 0.011, 0, 0.001)); { const hub = cyl(0.005, 0.005, 0.003, M.ink, 0, 0, 0, 16); hub.rotation.x = HALF; handG.add(hub); }
const minAngle = (m) => HALF - (m / 20) * Math.PI * 2; // canvas angle of minute m measured CCW from +x (dial: 0 at top, clockwise)

// --- posted-replies wall (right, back): 186 mini tiles fill a 12 × 16 grid (last row partly filled)
const PW = v3(0.22, 0, -0.64);
const postG = new THREE.Group(); postG.position.copy(PW); postG.rotation.y = -0.18; stage.add(postG);
const postBoardMat = mat("#14243C", { roughness: 0.6, clearcoat: 0.3, emissive: C.mint, emissiveIntensity: 0 });
postG.add(box(0.37, 0.39, 0.02, postBoardMat, 0, 0.265, -0.012, 0.008)); postG.add(box(0.4, 0.02, 0.06, M.ink, 0, 0.01, 0, 0.004)); postG.add(cyl(0.004, 0.004, 0.07, M.metal, -0.15, 0.035, -0.01, 8)); postG.add(cyl(0.004, 0.004, 0.07, M.metal, 0.15, 0.035, -0.01, 8));
const NPOST = 186;
const posted = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0245, 0.0138, 0.003), new THREE.MeshBasicMaterial({ map: MINI_TEX, toneMapped: false }), NPOST); postG.add(posted);
const postPos = (j) => v3((j % 12 - 5.5) * 0.0285, 0.437 - Math.floor(j / 12) * 0.0225, 0.004);
const postT = (j) => T.fill[0] + (T.fill[1] - T.fill[0]) * Math.sqrt(j / (NPOST - 1)); // slow start, then faster
// day markers above the wall: two full days and half of the third
const dayG = new THREE.Group(); dayG.position.set(0, 0.5, 0.0); postG.add(dayG);
const dayOff = new THREE.MeshBasicMaterial({ color: "#2A3A55", toneMapped: false }), dayOn = [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0 }));
[-0.055, 0, 0.055].forEach((x, i) => { const b = new THREE.Mesh(new THREE.CircleGeometry(0.019, 40), dayOff); b.position.set(x, 0, 0); dayG.add(b);
  const on = new THREE.Mesh(i < 2 ? new THREE.CircleGeometry(0.019, 40) : new THREE.CircleGeometry(0.019, 40, HALF, Math.PI), dayOn[i]); on.position.set(x, 0, 0.001); dayG.add(on);
  for (let r = 0; r < 8; r++) { const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.008), i < 2 || (r >= 2 && r <= 5) ? dayOn[i] : dayOff); const a = (r / 8) * Math.PI * 2; ray.position.set(x + 0.027 * Math.cos(a), 0.027 * Math.sin(a), 0.001); ray.rotation.z = a - HALF; dayG.add(ray); } });

// --- crowd of avatar dots (followers) fanned around the comment wall's upper left; the word spreads from the star cards
const NCROWD = 84, crowdBase = [], crowdCol = new THREE.Color();
const crowd = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0085, 14, 10), new THREE.MeshBasicMaterial({ toneMapped: false }), NCROWD); stage.add(crowd);
for (let i = 0; i < NCROWD; i++) { const f = i / NCROWD, a = THREE.MathUtils.degToRad(78 + 120 * ((i * 0.618034) % 1)), r = 0.3 + 0.2 * Math.sqrt((i * 0.381966) % 1);
  crowdBase.push(v3(CWL.x + 0.02 + r * Math.cos(a) * 1.05, 0.27 + r * Math.sin(a) * 0.95, CWL.z - 0.04 - 0.06 * ((i * 7) % 3))); crowd.setColorAt(i, crowdCol.set("#22324A")); }
const CROWD_DIM = new THREE.Color("#2A3B55"), CROWD_LIT = new THREE.Color(C.mint), CROWD_W = new THREE.Color(C.mintw);
const inviteIdx = [3, 11, 19, 27, 41, 55], moreIdx = [7, 23, 35, 47, 63, 71];

// --- loop path (payoff): comment wall → writers' desk → stage → camera rig → posted wall → back to the comments
const LOOP = new THREE.CatmullRomCurve3([v3(-0.2, 0.004, -0.27), v3(-0.32, 0.004, -0.02), v3(-0.25, 0.004, 0.22), v3(0.0, 0.004, 0.1), v3(0.3, 0.004, 0.08), v3(0.34, 0.004, -0.42), v3(0.1, 0.004, -0.56)], true, "catmullrom", 0.5);
const LOOP_SEG = 260, loopMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.9 });
const loopTube = new THREE.Mesh(new THREE.TubeGeometry(LOOP, LOOP_SEG, 0.0045, 8, true), loopMat); loopTube.renderOrder = 2; stage.add(loopTube);
const packets = [0, 1, 2, 3, 4, 5].map((i) => { const p = makeTile([0, 8, 2, 9, 6, 1][i]); p.scale.setScalar(0.5); stage.add(p); return p; });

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

// ------------------------------------------------------------------ camera: follow one comment (this episode's choreography): the hero
// pair → reveal the reply studio → rewind into the comment wall → follow the picked comment to the writers' desk, the teleprompter and the
// stage → the stopwatch at the rig and the reply's flight back → the wall and its crowd → the posted wall → a high overview of the loop → CTA
const K = (p, t) => [p, t];
const F0 = K([-0.02, 0.75, 1.05], [-0.015, 0.15, 0.3]), H1 = K([-0.02, 0.72, 0.99], [-0.015, 0.15, 0.3]); // high, looking down (solved by projection): floor behind the headline, comment wall out of frame
const OV = K([0.05, 0.85, 1.45], [0.0, 0.12, -0.18]);
const W1 = K([-0.06, 0.52, 0.34], [-0.2, 0.39, -0.42]), W1b = K([-0.07, 0.51, 0.35], [-0.2, 0.39, -0.42]);
const D1 = K([-0.1, 0.32, 0.55], [-0.25, 0.12, 0.08]), D1b = K([-0.11, 0.31, 0.54], [-0.25, 0.12, 0.08]);
const S1 = K([-0.12, 0.3, 0.42], [0.12, 0.1, -0.12]), S1b = K([-0.04, 0.3, 0.44], [0.17, 0.11, -0.1]); // host, prompter and the camera rig (REC)
const R1 = K([0.5, 0.22, 0.4], [0.28, 0.12, -0.02]), R1b = K([0.48, 0.22, 0.38], [0.28, 0.12, -0.02]);
const CV = K([-0.12, 0.49, 0.72], [-0.28, 0.455, -0.45]), CVb = K([-0.13, 0.5, 0.7], [-0.28, 0.455, -0.45]); // wall below the label band (render-1 review)
const PV = K([0.3, 0.33, 0.3], [0.22, 0.3, -0.62]), PVb = K([0.31, 0.38, 0.48], [0.22, 0.31, -0.62]); // grid + day markers (host out of frame)
const LP = K([0.0, 1.28, 1.08], [0.0, 0.12, -0.24]), LPb = K([0.0, 1.24, 1.03], [0.0, 0.12, -0.24]);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [2.3, ...H1], [4.6, ...OV], [5.6, ...OV], [6.7, ...W1], [7.3, ...W1b], [8.0, ...D1], [8.7, ...D1b], [9.5, ...S1], [11.0, ...S1b],
  [11.6, ...R1], [13.35, ...R1b], [14.3, ...CV], [17.95, ...CVb], [18.5, ...PV], [21.7, ...PVb], [22.4, ...LP], [25.6, ...LPb], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(), tmpM = new THREE.Matrix4(), ID_Q = new THREE.Quaternion();
const wallQ = new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), CWL.rot);
const wallW = (local) => { wallG.updateMatrixWorld(); return wallG.localToWorld(local.clone()); };
const lensW = () => { rig.updateMatrixWorld(); return rig.localToWorld(LENS_LOCAL.clone()); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
let bandM = -1;

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 11; hero.intensity = 0; heroC.intensity = 0;
  // reveal: the comment wall and the posted wall rise out of the floor while the camera pulls back (frame 0 keeps them out of view)
  const wallRise = E.out(ramp(t, T.reveal[0] + 0.25, T.reveal[0] + 1.05));
  { const su = E.out(ramp(t, T.reveal[0] + 0.35, T.reveal[0] + 1.0)); for (const o of [stageDisc, prompter, rig]) { o.visible = su > 0.001; } stageDisc.position.y = 0.007 - 0.1 * (1 - su); prompter.position.y = -0.2 * (1 - su); rig.position.y = -0.25 * (1 - su); }
  { const wu = wallRise, pu = E.out(ramp(t, T.reveal[0] + 0.45, T.reveal[0] + 1.25));
    wallG.position.y = -0.56 * (1 - wu); postG.position.y = -0.56 * (1 - pu); wallG.visible = wu > 0.001; postG.visible = pu > 0.001; }
  // wall scroll: 2 new comments on "invite comments", 3 more on "invites more"
  const scroll = 2 * ramp(t, ...T.invite, E.inOut) + 3 * ramp(t, ...T.more, E.inOut);

  // --- hook: the arrow draws on "answered"; the card bounces on "comment"; card avatar + tile badge glow on "personal"
  { const u = 1, fade = 1 - ramp(t, T.rewind[0] - 0.25, T.rewind[0] + 0.1); const n = Math.floor(u * 64) * 8 * 6; // drawn from frame 0; a glow runs along it on "answered"
    { const g = ramp(t, ...T.arrow, E.inOut), on = win(t, T.arrow[0], T.arrow[1] + 0.15, 0.08, 0.2); arrowGlow.position.copy(ARROW.getPointAt(Math.min(0.999, g))); arrowGlow.material.opacity = 0.95 * on * fade; arrowGlow.visible = on > 0.01; }
    arrowTube.geometry.setDrawRange(0, n); arrowTube.visible = n > 0 && fade > 0.01; arrowMat.opacity = fade;
    arrowHead.visible = u > 0.02 && fade > 0.01; const uu = Math.max(0.02, u); arrowHead.position.copy(ARROW.getPointAt(uu)); arrowHead.quaternion.setFromUnitVectors(v3(0, 1, 0), ARROW.getTangentAt(uu)); arrowHead.scale.setScalar(Math.min(1, u * 4)); }
  { const sink = ramp(t, T.rewind[1], T.rewind[1] + 0.45, E.inOut); plinthG.scale.y = Math.max(0.001, 1 - sink); plinthG.visible = sink < 0.999; }
  // --- hero card: plinth → (rewind) wall slot 0 → (pick) writers' desk → back to its slot; scrolls with the wall
  { const slot = wallW(slotLocal(0 - scroll)); let p, q = ID_Q.clone(), s = 1;
    if (t < T.rewind[0]) { p = HC_AT.clone(); p.y += 0.012 * pulse(t, T.comment, 0.35); s = 1 + 0.04 * pulse(t, T.comment, 0.35); }
    else if (t < T.toDesk[0]) { const u = ramp(t, ...T.rewind, E.inOut); p = arc(HC_AT, slot, u, 0.08); q.slerpQuaternions(ID_Q, wallQ, u); if (t >= T.pick) { p.add(v3(0, 0, 0.02 * ramp(t, T.pick, T.pick + 0.2))); } }
    else if (t < T.cardBack[0]) { const u = ramp(t, ...T.toDesk, E.inOut), hov = v3(DK.x + 0.01, 0.175 + 0.004 * Math.sin(t * 5), DK.z + 0.03); p = arc(slot, hov, u, 0.06); q.slerpQuaternions(wallQ, ID_Q, u); s = lerp(1, 0.62, u); }
    else { const u = ramp(t, ...T.cardBack, E.inOut), hov = v3(DK.x + 0.01, 0.175, DK.z + 0.03); p = arc(hov, slot, u, 0.06); q.slerpQuaternions(ID_Q, wallQ, u); s = lerp(0.62, 1, u); }
    heroCard.position.copy(p); heroCard.quaternion.copy(q); heroCard.scale.setScalar(s); }
  ringMat.opacity = 0.85 * win(t, T.pick - 0.05, T.toDesk[0] + 0.15, 0.12, 0.2); pickRing.position.copy(slotLocal(0 - scroll, -0.003)); pickRing.visible = ringMat.opacity > 0.01;
  // --- hero tile: plinth → (rewind) into the camera lens; out of the lens on "start"; docks on the commenter's card on "finish"
  { const lens = lensW(); let vis = true;
    if (t < T.rewind[0]) { heroTile.position.copy(HT_AT); heroTile.quaternion.copy(ID_Q); heroTile.scale.setScalar(HT_S * (1 + 0.05 * pulse(t, T.video, 0.35))); }
    else if (t < T.tileOut) { const u = ramp(t, ...T.rewind, E.inOut); heroTile.position.copy(arc(HT_AT, lens, u, 0.06)); heroTile.scale.setScalar(lerp(HT_S, 0.06, u)); vis = u < 0.999; }
    else { const o = E.outBack(ramp(t, T.tileOut, T.tileOut + 0.25)), lensOut = lens.clone().add(v3(-0.03, 0.03, 0.05)); const dock = wallW(slotLocal(0 - scroll).add(DOCK)); const u = ramp(t, ...T.tileDock, E.inOut);
      heroTile.position.copy(arc(lens.clone().lerp(lensOut, Math.min(1, o)), dock, u, 0.1)); heroTile.quaternion.slerpQuaternions(ID_Q, wallQ, u); heroTile.scale.setScalar(Math.max(0.001, lerp(0.9 * Math.min(1, o), 0.8, u))); }
    heroTile.visible = vis; }
  { const g = win(t, T.personal - 0.05, T.personal + 0.95, 0.15, 0.35); heroCard.updateMatrixWorld(); heroTile.updateMatrixWorld();
    glowA.position.copy(heroCard.localToWorld(heroCard.userData.avatar.clone())); glowB.position.copy(heroTile.localToWorld(heroTile.userData.badge.clone()));
    glowA.scale.setScalar(0.07); glowB.scale.setScalar(0.07); glowA.material.opacity = glowB.material.opacity = 0.9 * g; glowA.visible = glowB.visible = g > 0.01; }

  // --- comment wall: cards scroll; star cards glow on "Big names" and send rings out on "spread the word"
  wallCards.forEach((cd, k) => { if (!cd) return; cd.position.copy(slotLocal(k - scroll)); cd.scale.setScalar(1 + 0.05 * (k === 2 || k === 4 ? pulse(t, T.big, 0.5) : 0)); });
  starRings.forEach((r, i) => { const k = i ? 4 : 2, av = slotLocal(k - scroll).add(v3(-CW_ / 2 + CW_ * (66 / 512), 0, 0.006)); r.position.copy(av);
    const g = win(t, T.big, T.spread[1] + 0.3, 0.15, 0.3), ex = ramp(t, T.spread[0] + i * 0.12, T.spread[0] + 0.7 + i * 0.12, E.out);
    r.scale.setScalar(1 + 2.6 * ex); r.material.opacity = g * (ex > 0 ? 0.9 * (1 - ex) + 0.0 : 0.9); r.visible = r.material.opacity > 0.01; });
  // --- replies to the two big names: out of the lens, dock on their cards ("came first")
  bigTiles.forEach((tl, i) => { const k = i ? 4 : 2, t0 = T.bigDock[0] + i * 0.18, t1 = t0 + 0.55, lens = lensW(), dock = wallW(slotLocal(k - scroll).add(DOCK)); const u = ramp(t, t0, t1, E.inOut);
    tl.visible = t >= t0 && cl < 1; tl.position.copy(arc(lens, dock, u, 0.14)); tl.quaternion.slerpQuaternions(ID_Q, wallQ, u); tl.scale.setScalar(Math.max(0.001, lerp(0.3, 0.8, u))); });

  // --- writers: screens light and heads bob on "wrote answers"; the script card rises, then flies into the teleprompter
  { const w = ramp(t, T.write[0] - 0.1, T.write[0] + 0.15); screenMats.forEach((m, i) => m.color.set(w > 0 ? "#FFFFFF" : "#3A5560").lerp(new THREE.Color("#3A5560"), 1 - w));
    writers.forEach((p, i) => { p.userData.head.position.y = 0.093 * 0.85 + 0.004 * Math.max(0, Math.sin((t - T.write[0]) * 16 + i * 2)) * win(t, T.write[0], T.cardBack[1], 0.1, 0.2); }); }
  { const r = ramp(t, T.write[0], T.write[0] + 0.4, E.outBack), f = ramp(t, ...T.toPrompter, E.inOut); prompter.updateMatrixWorld(); const ph = prompter.userData.head.localToWorld(v3(0, 0, -0.004));
    const rise = v3(DK.x + 0.12, 0.072 + 0.07 * Math.min(1, r), DK.z + 0.02); scriptCard.visible = t >= T.write[0] && f < 0.999; scriptCard.position.copy(arc(rise, ph, f, 0.1));
    scriptCard.scale.set(lerp(1, 0.35, f), Math.max(0.001, Math.min(1.1, r)) * lerp(1, 0.35, f), 1); scriptCard.rotation.set(0, lerp(-0.2, prompter.rotation.y, f), 0.06 * Math.sin(t * 3) * (1 - f)); }
  { const on = ramp(t, T.toPrompter[1] - 0.05, T.toPrompter[1] + 0.2); promptMat.color.set("#2A3A48").lerp(new THREE.Color("#FFFFFF"), on); PROMPT_TEX.offset.y = -0.55 * ramp(t, T.read[0], 13.5, E.lin); }
  // --- stage: spotlight on "star"; the host reads (gentle bob); REC on "camera"
  { const sp = ramp(t, T.star, T.star + 0.3, E.out2); spotMat.opacity = 0.13 * sp; spotCone.visible = sp > 0.01;
    const hu = E.outBack(ramp(t, T.reveal[0] + 0.7, T.reveal[0] + 1.15)); host.visible = hu > 0.01; host.scale.set(Math.max(0.001, hu), Math.max(0.001, hu), Math.max(0.001, hu)); // the host pops onto the stage during the reveal
    host.position.y = 0.014 + 0.003 * Math.sin(t * 2.2) * sp; host.userData.head.position.y = 0.093 * 1.45 + 0.004 * Math.sin((t - T.read[0]) * 7) * win(t, T.read[0], T.read[1], 0.1, 0.2);
    const rec = t >= T.rec ? 0.55 + 0.45 * Math.cos((t - T.rec) * 5.5) : 0; recMat.color.set(rec > 0 ? C.mint : "#2A3A48"); recGlow.material.opacity = 0.8 * rec; recGlow.visible = rec > 0.01; }

  // --- stopwatch: pops in; the hand reaches 10 on "10" and 15 on "15"; the 10–15 band fills behind the hand
  { const sc = E.outBack(ramp(t, T.watch, T.watch + 0.3)); watch.visible = sc > 0.01; watch.scale.setScalar(Math.max(0.001, sc)); watch.rotation.y = Math.atan2(camera.position.x - SW.x, camera.position.z - SW.z) * 0.6 + 0.25;
    const m = t < 11.53 ? 0 : t < T.w10 ? 10 * E.inOut(ramp(t, 11.53, T.w10, E.lin)) : 10 + 5 * E.inOut(ramp(t, T.w10, T.w15, E.lin)); handG.rotation.z = -(m / 20) * Math.PI * 2;
    const mm = Math.round(Math.max(10, m) * 20) / 20; if (mm !== bandM) { band.geometry.dispose(); band.geometry = new THREE.RingGeometry(0.008, 0.023, 48, 1, minAngle(mm), Math.max(0.0001, ((mm - 10) / 20) * Math.PI * 2)); bandM = mm; }
    band.visible = m > 10.01; }

  // --- posted wall: 186 replies fill the grid from "186"; day markers on "two" and "half"; the wall glows on "public"
  { for (let j = 0; j < NPOST; j++) { const s = Math.max(0.0001, Math.min(1, pop(t, postT(j), 0.16))); tmpM.compose(postPos(j), ID_Q, tmpS.set(s, s, s)); posted.setMatrixAt(j, tmpM); } posted.instanceMatrix.needsUpdate = true;
    dayOn[0].opacity = ramp(t, T.day1, T.day1 + 0.15); dayOn[1].opacity = ramp(t, T.day2, T.day2 + 0.15); dayOn[2].opacity = ramp(t, T.dayHalf, T.dayHalf + 0.2);
    postBoardMat.emissiveIntensity = 0.22 * win(t, T.publicT, 26.2, 0.3, 0.3); }

  // --- crowd: dim dots; the word spreads from the star cards on "spread the word"; some fly into the wall as new comments; all light on "public"
  { const stars = [2, 4].map((k) => wallW(slotLocal(k)));
    for (let i = 0; i < NCROWD; i++) { const b = crowdBase[i]; const d = Math.min(...stars.map((s) => s.distanceTo(b))); const lit = ramp(t, T.spread[0] + d * 1.6, T.spread[0] + d * 1.6 + 0.18), pub = win(t, T.publicT, 26.2, 0.25, 0.3);
      crowdCol.copy(CROWD_DIM).lerp(CROWD_LIT, Math.max(lit * 0.85, pub)); if (pub > 0) crowdCol.lerp(CROWD_W, 0.25 * pulse(t, T.publicT + i * 0.004, 0.5));
      let p = b.clone(), s = (1 + 0.35 * pulse(t, T.spread[0] + d * 1.6, 0.3)) * wallRise; const iv = inviteIdx.indexOf(i), mv = moreIdx.indexOf(i);
      const fly = (t0, n) => { const u = ramp(t, t0 + n * 0.05, t0 + 0.45 + n * 0.05, E.inOut); if (u > 0) { const tgt = wallW(slotLocal(5.3 + 0.35 * (n % 2))); p = arc(b, tgt, u, 0.05); s *= 1 - u; } };
      if (iv >= 0) fly(T.invite[0], iv); if (mv >= 0) fly(T.more[0], mv);
      tmpM.compose(p, ID_Q, tmpS.set(s, s, s).max(v3(0.0001, 0.0001, 0.0001))); crowd.setMatrixAt(i, tmpM); crowd.setColorAt(i, crowdCol); }
    crowd.instanceMatrix.needsUpdate = true; crowd.instanceColor.needsUpdate = true; crowd.visible = cl < 1; }

  // --- payoff: the loop path draws on "Answer"; replies run the loop on "every reply invites more"
  { const u = ramp(t, ...T.loop, E.inOut), n = Math.floor(u * LOOP_SEG) * 8 * 6; loopTube.geometry.setDrawRange(0, n); loopTube.visible = n > 0;
    packets.forEach((pk, i) => { const on = ramp(t, T.loop[1] - 0.2 + i * 0.08, T.loop[1] + 0.1 + i * 0.08); const uu = ((0.08 + i / packets.length + (t - T.loop[1]) * (0.12 + 0.16 * ramp(t, ...T.run))) % 1 + 1) % 1;
      pk.visible = on > 0.01 && cl < 1; const pp = LOOP.getPointAt(uu), tn = LOOP.getTangentAt(uu); pk.position.set(pp.x, 0.06, pp.z); pk.rotation.set(-0.5, Math.atan2(tn.x, tn.z) + HALF, 0); pk.scale.setScalar(Math.max(0.001, 1.0 * on)); }); }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lTimer", T.timerLab); lab("lBig", T.bigLab); lab("lCount", T.countLab); lab("lPublic", T.payLab);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}

{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 150; const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
