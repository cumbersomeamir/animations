// Werbens · 30 s English-28 — "CLOSED ON BLACK FRIDAY?" (REI's #OptOutside launch, 2015: announced Oct. 26 that all 143 stores
// would close on Black Friday, Nov. 27, paying employees to go outside; national outlets covered it within a day; the campaign invited
// people to share their plans outdoors — contemporaneous reports quoting REI (Bicycle Retailer, 27 Oct 2015; ABC7/AP, 27 Nov 2015)),
// in the accepted 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-01). Original props.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "CLOSED ON BLACK FRIDAY? 143 STORES A MONTH AHEAD NEWS IN A DAY DO THE OPPOSITE SALE 50% 70% OFF DEALS CLOSED OCT NOV 26 27 #OptOutside $ Werbens")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL Black Friday shopping street at
// night — six lit generic shopfronts with SALE / % OFF / DEALS signs and queues of shopper pawns, one shuttered store (no name, no logo)
// with a CLOSED sign whose back shows a mountain, a panel of 143 store icons, staff pawns and a back-door trail up a low-poly mountain
// range, a date rail on the road (OCT 26 → NOV 27), press pawns with cameras and microphones, generic news cards, people and plan
// bubbles on the mountain, a #OptOutside trail sign. No REI logo, colours, typefaces, photos or store design. Palette: app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), walk: mat("#16233A", { roughness: 0.8, clearcoat: 0.1 }), metal: mat("#64748B", { roughness: 0.35, metalness: 0.3 }),
  dark: mat("#1B2638", { roughness: 0.45 }), closedBody: mat("#1E3A4A", { roughness: 0.55, clearcoat: 0.3 }), shutter: mat("#3B4C60", { roughness: 0.5, metalness: 0.2 }),
  pawnMint: mat(C3.mint, { roughness: 0.35 }), pawnTeal: mat(C3.teal, { roughness: 0.4 }), pawnWhite: mat(C3.mintw, { roughness: 0.45 }), pawnSlate: mat("#7C8BA1", { roughness: 0.45 }),
  mount: mat("#22344A", { roughness: 0.85, clearcoat: 0, flatShading: true }), snow: mat("#CFE9E5", { roughness: 0.7, flatShading: true }), wood: mat("#5B6B82", { roughness: 0.7 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const basic = (map, o = {}) => new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o });
function makePawn(m, s = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.014 * s, 0.026 * s, 5, 12), m); b.position.y = 0.027 * s; b.castShadow = true; g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.012 * s, 16, 10), m); hd.position.y = 0.064 * s; hd.castShadow = true; g.add(hd); g.userData.head = hd; return g; }
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const textTex = (w, h, txt, { bg = "#0F172A", fg = "#7FE7DC", px = 120, border = null, icon = null } = {}) => canvasTex(w, h, (k) => {
  k.fillStyle = bg; k.fillRect(0, 0, w, h); if (border) { k.strokeStyle = border; k.lineWidth = h * 0.08; k.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08); }
  if (icon) icon(k, w, h); if (txt) { let s = px; k.font = `700 ${s}px SG`; while (k.measureText(txt).width > w * 0.84 && s > 10) { s -= 2; k.font = `700 ${s}px SG`; }
    k.fillStyle = fg; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, w / 2, h / 2 + h * 0.04); } });
function mountainIcon(k, cx, cy, s, col = "#0F172A") { k.fillStyle = col; k.beginPath(); k.moveTo(cx - s, cy + s * 0.6); k.lineTo(cx - s * 0.25, cy - s * 0.55); k.lineTo(cx + s * 0.1, cy - s * 0.05); k.lineTo(cx + s * 0.4, cy - s * 0.35); k.lineTo(cx + s, cy + s * 0.6); k.closePath(); k.fill(); }

// --- street: sidewalk, kerb, road markings
stage.add(box(1.7, 0.012, 0.13, M.walk, 0, 0.006, -0.135, 0.003));
for (let i = -6; i <= 6; i++) stage.add(box(0.06, 0.002, 0.008, mat("#2A3B55", { roughness: 0.8 }), i * 0.13, 0.001, 0.2, 0.001));
// --- shopfronts: x positions; index 3 = the shuttered store
const SX = [-0.66, -0.44, -0.22, 0, 0.22, 0.44, 0.66], SH = [0.22, 0.26, 0.21, 0.25, 0.21, 0.27, 0.23], FRONT = -0.2, SD = 0.13, SW_ = 0.2;
const SIGNS = ["SALE", "50% OFF", "DEALS", null, "SALE", "70% OFF", "DEALS"];
const BODY = ["#2A4A5C", "#33465E", "#2B5466", null, "#34495F", "#2A4A5C", "#304C62"];
const shops = [], saleMats = [], windowMats = [];
SX.forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, 0, FRONT - SD / 2); stage.add(g); const h = SH[i], closed = i === 3;
  g.add(box(SW_, h, SD, closed ? M.closedBody : mat(BODY[i], { roughness: 0.55, clearcoat: 0.3 }), 0, h / 2, 0, 0.004));
  g.add(box(SW_ + 0.012, 0.012, SD + 0.012, M.ink, 0, h + 0.006, 0, 0.003)); // roof trim
  // awning
  const aw = box(SW_ - 0.01, 0.006, 0.045, closed ? mat("#2A6273", { roughness: 0.5 }) : mat(i % 2 ? C3.teal : C3.mint, { roughness: 0.45 }), 0, 0.158, SD / 2 + 0.02, 0.002); aw.rotation.x = 0.35; g.add(aw);
  if (!closed) { // lit window + open door (glow), SALE sign
    const wm = new THREE.MeshBasicMaterial({ color: "#E9FFFB", toneMapped: false }); windowMats.push(wm);
    const win1 = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.085), wm); win1.position.set(-0.045, 0.085, SD / 2 + 0.0015); g.add(win1);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.11), wm); door.position.set(0.055, 0.056, SD / 2 + 0.0015); g.add(door);
    const st = textTex(256, 96, SIGNS[i], { bg: "#0B1120", fg: "#7FE7DC", px: 64, border: "#7FE7DC" }); const sm = basic(st); saleMats.push(sm);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.056), sm); sg.position.set(0, h - 0.04, SD / 2 + 0.002); g.add(sg);
    const gl = glowSprite(0.22, 0.35); gl.position.set(0, 0.05, SD / 2 + 0.08); g.add(gl); g.userData.glow = gl; }
  shops.push(g); });
const closedShop = shops[3];
// shuttered store: roll-down shutter over window + door, dark window band, CLOSED sign (back: mountain) hanging under the awning
const SHUT_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#3B4C60"; k.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { k.fillStyle = "#2C3A4C"; k.fillRect(0, y, w, 5); k.fillStyle = "#4A5D74"; k.fillRect(0, y + 6, w, 2); } });
const shutter = new THREE.Mesh(new THREE.PlaneGeometry(SW_ - 0.03, 0.135), new THREE.MeshStandardMaterial({ map: SHUT_TEX, roughness: 0.55, metalness: 0.2 })); shutter.position.set(0, 0.0675, SD / 2 + 0.002); closedShop.add(shutter);
closedShop.add(box(SW_ - 0.02, 0.014, 0.02, M.ink, 0, 0.142, SD / 2 + 0.006, 0.003)); // shutter box
const CLOSED_TEX = textTex(256, 128, "CLOSED", { bg: "#F0FDFA", fg: "#0F172A", px: 84, border: "#316879" });
const WHY_TEX = canvasTex(256, 128, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.strokeStyle = "#316879"; k.lineWidth = 10; k.strokeRect(5, 5, w - 10, h - 10); mountainIcon(k, w / 2, h / 2 + 4, 52, "#316879"); k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(w / 2 + 50, h / 2 - 22, 12, 0, Math.PI * 2); k.fill(); });
const signG = new THREE.Group(); signG.position.set(0, 0.125, SD / 2 + 0.035); closedShop.add(signG);
for (const dx of [-0.03, 0.03]) { const c = cyl(0.0008, 0.0008, 0.03, M.metal, dx, 0.015, 0, 6); signG.add(c); }
const signBody = new THREE.Group(); signBody.position.y = -0.012; signG.add(signBody);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(0.088, 0.044), new THREE.MeshBasicMaterial({ map: CLOSED_TEX, toneMapped: false })); f.position.z = 0.0012; signBody.add(f);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(0.088, 0.044), new THREE.MeshBasicMaterial({ map: WHY_TEX, toneMapped: false })); b.rotation.y = Math.PI; b.position.z = -0.0012; signBody.add(b);
  signBody.add(box(0.09, 0.046, 0.0018, M.ink, 0, 0, 0, 0.001)); }
// spotlight on the closed door
const spotMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const spotCone = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.42, 40, 1, true), spotMat); spotCone.position.set(0, 0.23, FRONT + 0.06); stage.add(spotCone);
const spotPool = glowSprite(0.3, 0); spotPool.position.set(0, 0.01, FRONT + 0.05); stage.add(spotPool);
// queues in front of each open store
const queues = []; SX.forEach((x, i) => { if (i === 3) return; for (let q = 0; q < 5; q++) { const p = makePawn([M.pawnSlate, M.pawnWhite, M.pawnTeal][(i + q) % 3], 0.95); const base = v3(x + 0.055 + (q % 2 ? 0.006 : -0.006), 0.012, FRONT + 0.03 + q * 0.03); p.position.copy(base); p.userData.base = base; p.userData.k = q; stage.add(p); queues.push(p); } });

// --- 143-store panel (floats above the street): 13 × 11 store icons, lights go out in a wave
const PANEL = new THREE.Group(); PANEL.position.set(0, 0.46, FRONT - 0.02); stage.add(PANEL);
PANEL.add(box(0.37, 0.31, 0.008, mat("#0F1B2E", { roughness: 0.6, transparent: true, opacity: 0.9 }), 0, 0, -0.006, 0.006));
const NSTORE = 143, storeIcons = new THREE.InstancedMesh(new THREE.BoxGeometry(0.018, 0.016, 0.006), new THREE.MeshBasicMaterial({ toneMapped: false }), NSTORE); PANEL.add(storeIcons);
const roofIcons = new THREE.InstancedMesh(new THREE.ConeGeometry(0.0135, 0.008, 4), new THREE.MeshBasicMaterial({ color: "#316879", toneMapped: false }), NSTORE); PANEL.add(roofIcons);
const iconPos = (j) => v3((j % 13 - 6) * 0.026, (5 - Math.floor(j / 13)) * 0.026 - 0.002, 0.002);
const ICON_ON = new THREE.Color("#E9FFFB"), ICON_OFF = new THREE.Color("#1C2B40"), tmpCol = new THREE.Color();

// --- staff (leave by the back door, walk up the trail) and the trail up the mountain
const MT = [{ x: -0.55, z: -1.15, r: 0.42, h: 0.42 }, { x: 0.12, z: -1.1, r: 0.5, h: 0.55 }, { x: 0.72, z: -1.15, r: 0.4, h: 0.4 }, { x: -0.15, z: -1.6, r: 0.6, h: 0.5 }];
const range = new THREE.Group(); stage.add(range); // rises out of the ground on "go outside" (frame 0 keeps the sky clear for the headline)
MT.forEach((m) => { const c = new THREE.Mesh(new THREE.ConeGeometry(m.r, m.h, 7, 1), M.mount); c.position.set(m.x, m.h / 2, m.z); c.receiveShadow = true; range.add(c);
  const s = new THREE.Mesh(new THREE.ConeGeometry(m.r * 0.28, m.h * 0.28, 7, 1), M.snow); s.position.set(m.x, m.h - m.h * 0.14 + 0.001, m.z); range.add(s); });
const MAIN = MT[1], slopeY = (x, z) => { const d = Math.hypot(x - MAIN.x, z - MAIN.z); return Math.max(0, MAIN.h * (1 - d / MAIN.r)); };
const TRAIL_PTS = []; { const a0 = v3(0.0, 0, FRONT - SD - 0.01); const g = [a0, v3(0.06, 0, -0.45), v3(-0.03, 0, -0.55)];
  for (const p of g) TRAIL_PTS.push(p.clone()); for (let k = 1; k <= 7; k++) { const ang = -HALF - 0.25 + k * 0.42, d = MAIN.r * (1 - k * 0.11); const x = MAIN.x + d * Math.cos(ang) * 0.9, z = MAIN.z - d * Math.sin(ang) * 0.9; TRAIL_PTS.push(v3(x, 0, z)); }
  TRAIL_PTS.forEach((p) => (p.y = slopeY(p.x, p.z) + 0.006)); }
const TRAIL = new THREE.CatmullRomCurve3(TRAIL_PTS, false, "catmullrom", 0.5), TRAIL_SEG = 220;
const trailMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.9 });
const trailTube = new THREE.Mesh(new THREE.TubeGeometry(TRAIL, TRAIL_SEG, 0.0042, 8, false), trailMat); trailTube.renderOrder = 2; stage.add(trailTube);
const staff = [0, 1, 2, 3].map((i) => { const p = makePawn(M.pawnMint, 1.05); stage.add(p); return p; });
const COIN_TEX = canvasTex(128, 128, (k, w) => { const c = w / 2; k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(c, c, c * 0.92, 0, Math.PI * 2); k.fill(); k.strokeStyle = "#316879"; k.lineWidth = 10; k.beginPath(); k.arc(c, c, c * 0.72, 0, Math.PI * 2); k.stroke(); k.fillStyle = "#316879"; k.font = "700 70px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("$", c, c + 4); });
const coins = staff.map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: COIN_TEX, transparent: true, depthWrite: false })); s.scale.setScalar(0.03); s.renderOrder = 7; stage.add(s); return s; });
// trail sign at the trailhead
const TAG_TEX = textTex(512, 128, "#OptOutside", { bg: "#0F172A", fg: "#7FE7DC", px: 92, border: "#316879" });
const tagSign = new THREE.Group(); tagSign.position.set(0.11, 0, -0.6); tagSign.rotation.y = -0.2; range.add(tagSign); // rises with the range (keeps frame 0 clean)
tagSign.add(cyl(0.004, 0.004, 0.17, M.wood, 0, 0.085, 0, 8)); const tagMat = new THREE.MeshBasicMaterial({ map: TAG_TEX, toneMapped: false, color: "#6B7C8C" });
{ tagSign.add(box(0.15, 0.042, 0.006, M.wood, 0, 0.17, 0, 0.002)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.144, 0.036), tagMat); f.position.set(0, 0.17, 0.0035); tagSign.add(f); }
const tagGlow = glowSprite(0.22, 0); tagGlow.position.set(0.11, 0.17, -0.59); stage.add(tagGlow);

// --- date rail on the road: OCT 26 → NOV 27 (32 day ticks); news cards stack over OCT 27
const RL = { z0: 0.36, z1: 0.0, x: 0, n: 32 }, tickZ = (i) => RL.z0 + ((RL.z1 - RL.z0) * i) / RL.n; // runs from the viewer (OCT 26) to the closed door (NOV 27)
const railG = new THREE.Group(); stage.add(railG);
railG.add(box(0.026, 0.004, RL.z0 - RL.z1 + 0.02, M.ink, RL.x, 0.002, (RL.z0 + RL.z1) / 2, 0.002));
const railFillMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false }); const railFill = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.0045, 1), railFillMat); railFill.position.set(RL.x, 0.0035, RL.z0); railG.add(railFill);
const ticks = []; for (let i = 0; i <= RL.n; i++) { const t = box(0.02, 0.006, 0.003, mat("#64748B", { roughness: 0.5 }), RL.x, 0.004, tickZ(i), 0.001); railG.add(t); ticks.push(t); }
const DATE_TEX = (mon, day, icon) => canvasTex(256, 200, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.fillStyle = "#316879"; k.fillRect(0, 0, w, 56); k.fillStyle = "#F0FDFA"; k.font = "700 44px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(mon, w / 2, 30);
  k.fillStyle = "#0F172A"; k.font = "700 96px SG"; k.fillText(day, w / 2 - (icon ? 28 : 0), 128); if (icon) icon(k, w, h); });
const MEGA = (k, w) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(184, 110); k.lineTo(232, 88); k.lineTo(232, 168); k.lineTo(184, 146); k.closePath(); k.fill(); k.fillRect(170, 110, 16, 36); };
const DOORI = (k) => { k.fillStyle = "#3B4C60"; k.fillRect(186, 86, 46, 78); k.fillStyle = "#7FE7DC"; for (let y = 92; y < 160; y += 12) k.fillRect(190, y, 38, 4); };
const dateCard = (tex, z) => { const g = new THREE.Group(); g.position.set(RL.x, 0, z); railG.add(g); g.add(box(0.094, 0.074, 0.005, M.ink, 0, 0.042, -0.002, 0.003)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.07), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); f.position.set(0, 0.042, 0.001); g.add(f); g.rotation.x = -0.25; return g; };
const octCard = dateCard(DATE_TEX("OCT", "26", MEGA), RL.z0 + 0.03), novCard = dateCard(DATE_TEX("NOV", "27", DOORI), RL.z1 - 0.01);
const railMarker = glowSprite(0.05, 0); stage.add(railMarker);
const NEWS_TEX = [0, 1, 2, 3, 4].map((v) => canvasTex(200, 150, (k, w, h) => { const tv = v % 2 === 1; k.fillStyle = tv ? "#0F172A" : "#F0FDFA"; k.fillRect(0, 0, w, h);
  k.fillStyle = tv ? "#7FE7DC" : "#0F172A"; k.fillRect(14, 12, w - 28, 14); k.fillStyle = "#3B4C60"; k.fillRect(14, 36, 70, 96); k.fillStyle = "#7FE7DC"; for (let y = 42; y < 128; y += 12) k.fillRect(18, y, 62, 4);
  k.fillStyle = tv ? "#5B6B82" : "#94A3B8"; for (let r = 0; r < 6; r++) k.fillRect(96, 40 + r * 15, 90 - ((r * 17) % 30), 7); }));
const newsCards = NEWS_TEX.map((map, i) => { const g = new THREE.Group(); stage.add(g); g.add(box(0.074, 0.056, 0.003, M.ink, 0, 0, -0.0018, 0.002)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.052), new THREE.MeshBasicMaterial({ map, toneMapped: false })); g.add(f); return g; });

// --- press pawns with cameras / microphones (arrive from both sides, face the closed store)
const press = [0, 1, 2, 3, 4, 5].map((i) => { const p = makePawn([M.pawnWhite, M.pawnSlate][i % 2], 1.0); stage.add(p);
  if (i % 2 === 0) { p.add(box(0.022, 0.016, 0.02, M.dark, 0.008, 0.06, -0.02, 0.003)); const l = cyl(0.005, 0.006, 0.01, M.ink, 0.008, 0.06, -0.034, 12); l.rotation.x = HALF; p.add(l); }
  else { const m = cyl(0.0015, 0.0015, 0.04, M.metal, 0.012, 0.05, -0.016, 6); m.rotation.x = 0.9; p.add(m); p.add(new THREE.Mesh(new THREE.SphereGeometry(0.005, 10, 8), M.dark).translateX(0.012).translateY(0.064).translateZ(-0.03)); }
  const fl = glowSprite(0.05, 0); fl.position.set(0.008, 0.06, -0.04); p.add(fl); p.userData.flash = fl;
  const side = i % 2 ? 1 : -1, slot = Math.floor(i / 2); p.userData.from = v3(side * 0.75, 0.012, 0.02 + slot * 0.04); p.userData.to = v3(side * (0.075 + slot * 0.05), 0.012, -0.02 + slot * 0.045); return p; });

// --- people on the mountain + plan bubbles
const NPEOPLE = 48, people = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.014, 0.026, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.4 }), NPEOPLE); stage.add(people);
const PEOPLE_COL = [C3.mint, C3.mintw, "#7C8BA1", C3.teal].map((c) => new THREE.Color(c)); const peoplePos = [];
for (let i = 0; i < NPEOPLE; i++) { const u = 0.18 + 0.8 * ((i * 0.618034) % 1), p = TRAIL.getPointAt(Math.min(0.999, u)); const off = v3(0.06 * Math.sin(i * 2.3), 0, 0.06 * Math.cos(i * 1.7)); const q = p.clone().add(off); q.y = (u > 0.3 ? slopeY(q.x, q.z) : 0) + 0.027; peoplePos.push({ p: q, u }); people.setColorAt(i, PEOPLE_COL[i % 4]); }
const PLAN_ICONS = [(k, c) => { k.beginPath(); k.moveTo(c - 34, c + 26); k.lineTo(c, c - 30); k.lineTo(c + 34, c + 26); k.closePath(); k.fill(); }, // tent
  (k, c) => { k.lineWidth = 9; k.beginPath(); k.arc(c - 22, c + 12, 16, 0, Math.PI * 2); k.stroke(); k.beginPath(); k.arc(c + 22, c + 12, 16, 0, Math.PI * 2); k.stroke(); k.beginPath(); k.moveTo(c - 22, c + 12); k.lineTo(c - 4, c - 16); k.lineTo(c + 22, c + 12); k.stroke(); }, // bike
  (k, c) => mountainIcon(k, c, c + 4, 38, "#0F172A"), // hike
  (k, c) => { k.lineWidth = 9; k.beginPath(); k.moveTo(c - 36, c + 10); k.quadraticCurveTo(c, c + 34, c + 36, c + 10); k.stroke(); k.beginPath(); k.moveTo(c - 10, c - 26); k.lineTo(c - 10, c + 14); k.stroke(); k.beginPath(); k.moveTo(c - 10, c - 26); k.lineTo(c + 18, c - 2); k.lineTo(c - 10, c - 2); k.fill(); }, // boat
  (k, c) => { k.beginPath(); k.arc(c, c - 6, 18, 0, Math.PI * 2); k.fill(); for (let r = 0; r < 8; r++) { const a = (r / 8) * Math.PI * 2; k.fillRect(c + 28 * Math.cos(a) - 3, c - 6 + 28 * Math.sin(a) - 3, 6, 6); } }]; // sun
const bubbles = PLAN_ICONS.map((fn, i) => { const tex = canvasTex(128, 128, (k, w) => { const c = w / 2; k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(c, c - 6, c * 0.82, 0, Math.PI * 2); k.fill(); k.beginPath(); k.moveTo(c - 12, c + 40); k.lineTo(c, c + 62); k.lineTo(c + 12, c + 40); k.fill(); k.fillStyle = "#316879"; k.strokeStyle = "#316879"; k.save(); k.translate(0, -6); fn(k, c); k.restore(); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); s.scale.setScalar(0.05); s.renderOrder = 7; stage.add(s); s.userData.at = peoplePos[[3, 9, 15, 22, 30][i]].p.clone().add(v3(0, 0.045, 0)); return s; });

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

// ------------------------------------------------------------------ camera: the street (this episode's choreography): low 3/4 on the
// shuttered store → rise for the 143-store panel → over the roof to the back-door trail → down to the date rail on the road → lateral
// dolly along the busy shopfronts to the closed door → behind the press → up over the roof to the mountains → the CLOSED sign → overview
const K = (p, t) => [p, t];
const F0 = K([0.03, 0.27, 1.25], [0.0, 0.135, -0.2]), H1 = K([0.03, 0.26, 1.12], [0.0, 0.13, -0.2]); // the dark store between lit neighbours, clear sky for the headline
const P1 = K([0.0, 0.42, 1.0], [0.0, 0.5, -0.25]), P2 = K([0.06, 0.85, 0.3], [0.02, 0.05, -0.72]), P2b = K([0.06, 0.83, 0.27], [0.02, 0.05, -0.72]); // high enough to see the staff on the trail past the roofs // panel below the label band; behind the store: back door, trail, rising range
const T1 = K([0.08, 0.36, 0.72], [0.0, 0.04, 0.12]), T1b = K([0.08, 0.35, 0.7], [0.0, 0.04, 0.12]); // the rail runs up the frame from OCT 26 to the closed door
const S1 = K([-0.48, 0.12, 0.36], [-0.36, 0.12, -0.22]), S2 = K([0.06, 0.13, 0.45], [0.0, 0.13, -0.22]), S2b = K([0.06, 0.13, 0.43], [0.0, 0.13, -0.22]);
const N1 = K([0.1, 0.38, 0.85], [0.0, 0.1, 0.05]), N1b = K([0.1, 0.37, 0.82], [0.0, 0.1, 0.05]);
const M1 = K([0.32, 0.62, 0.3], [0.04, 0.16, -0.8]), M2 = K([0.3, 0.6, 0.22], [0.05, 0.18, -0.82]); // over the roofs: trailhead sign, trail, people on the slope
const Q1 = K([0.05, 0.16, 0.38], [0.0, 0.14, -0.18]), Q1b = K([0.05, 0.17, 0.4], [0.0, 0.14, -0.18]);
const OV = K([0.0, 0.95, 1.05], [0.0, 0.15, -0.55]), OVb = K([0.0, 0.92, 1.0], [0.0, 0.15, -0.55]);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [3.6, ...H1], [5.3, ...P1], [6.7, ...P1], [7.7, ...P2], [8.6, ...P2b], [9.3, ...T1], [11.25, ...T1b], [11.9, ...S1], [14.15, ...S2], [14.6, ...S2b],
  [15.5, ...N1], [17.4, ...N1b], [18.5, ...M1], [22.3, ...M2], [23.0, ...Q1], [23.9, ...Q1b], [25.4, ...OV], [26.2, ...OVb], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const tmpM = new THREE.Matrix4(), tmpS = new THREE.Vector3(), ID_Q = new THREE.Quaternion();
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const swing = (t, t0, a = 0.3) => (t < t0 ? 0 : a * Math.exp(-(t - t0) * 3) * Math.sin((t - t0) * 9));
const staffU = (i, t) => 0.5 * E.inOut(clamp((t - T.walk[0] - i * 0.25) / (T.walk[1] - T.walk[0] - 0.75))) + 0.12 * ramp(t, T.people[0], T.people[1] + 1.5) ;

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999;
  key_.intensity = 8; hero.intensity = 0; heroC.intensity = 0;

  // --- shopfronts: SALE signs blink on "Black Friday" and flash during the surge; the queues surge toward the doors
  const surge = win(t, T.surge[0], T.spot + 0.4, 0.3, 0.5);
  saleMats.forEach((m, i) => { m.opacity = 0.75 + 0.25 * Math.max(pulse(t, T.blackFriday + i * 0.05, 0.35), surge * (0.5 + 0.5 * Math.sin(t * 14 + i * 2))); });
  shops.forEach((g) => { if (g.userData.glow) g.userData.glow.material.opacity = 0.3 + 0.25 * surge; });
  queues.forEach((p, k) => { const b = p.userData.base, q = p.userData.k; p.position.set(b.x + 0.004 * Math.sin(t * 2 + k), b.y + 0.004 * Math.abs(Math.sin(t * (surge > 0.01 ? 16 : 3) + k)) * (0.3 + surge), b.z - 0.022 * surge * (1 - q * 0.12)); });
  // --- the shuttered store: the CLOSED sign swings on "close"; the shutter drops its last bit on "shut"; spotlight on "closed";
  // the sign turns to show the mountain on "say why"
  signG.rotation.z = swing(t, T.closeT, 0.25) + swing(t, T.why, 0.12); signBody.rotation.y = Math.PI * E.inOut(ramp(t, T.why, T.why + 0.5));
  shutter.position.y = 0.0675 + 0.012 * (1 - ramp(t, T.shut - 0.12, T.shut, E.in)) + 0.003 * squash(t, T.shut, 0.6);
  { const sp = ramp(t, T.spot, T.spot + 0.35, E.out2) * (1 - ramp(t, 25.2, 26.0)); spotMat.opacity = 0.12 * sp; spotCone.visible = sp > 0.01; spotPool.material.opacity = 0.55 * sp; spotPool.visible = sp > 0.01; }

  // --- 143-store panel: rises on "143", every store goes dark on "stores", then sinks into the shuttered store
  { const up = 0.12 + 0.88 * E.outBack(ramp(t, ...T.panel)) * (t >= T.panel[0] ? 1 : 0), away = ramp(t, ...T.panelAway, E.inOut), s = Math.max(0.001, up * (1 - away)); PANEL.visible = t >= T.panel[0] && t < T.panelAway[1];
    PANEL.scale.setScalar(s); PANEL.position.y = lerp(lerp(0.28, 0.46, E.out(ramp(t, ...T.panel))), 0.27, away); // grows up out of the roof
    for (let j = 0; j < NSTORE; j++) { const p = iconPos(j), d = Math.hypot(j % 13 - 6, Math.floor(j / 13) - 5) / 8.5, off = ramp(t, T.panelOff[0] + d * 0.55, T.panelOff[0] + d * 0.55 + 0.12);
      tmpM.compose(p, ID_Q, tmpS.set(1, 1, 1)); storeIcons.setMatrixAt(j, tmpM); storeIcons.setColorAt(j, tmpCol.copy(ICON_ON).lerp(ICON_OFF, off));
      tmpM.compose(p.clone().add(v3(0, 0.012, 0)), ID_Q, tmpS.set(1, 1, 1)); roofIcons.setMatrixAt(j, tmpM); }
    storeIcons.instanceMatrix.needsUpdate = true; storeIcons.instanceColor.needsUpdate = true; roofIcons.instanceMatrix.needsUpdate = true; }

  { const ru = E.out(ramp(t, 7.35, 8.35)); range.position.y = -0.62 * (1 - ru); range.visible = ru > 0.001; } // the range rises on "go outside"
  // --- staff: out of the back door, coins on "paid", up the trail; the trail draws ahead of them
  { let lead = 0;
    staff.forEach((p, i) => { const out = ramp(t, 6.55 + i * 0.12, 6.85 + i * 0.12), u = staffU(i, t); lead = Math.max(lead, u); const pt = TRAIL.getPointAt(Math.max(0.0005, u)), tn = TRAIL.getTangentAt(Math.max(0.0005, u));
      p.visible = out > 0.01 && cl < 1; p.scale.setScalar(Math.max(0.001, out)); p.position.set(pt.x + (u < 0.01 ? (i - 1.5) * 0.03 : 0), pt.y + 0.004 * Math.abs(Math.sin(t * 12 + i)) * (u > 0.005 && u < 0.6 ? 1 : 0), pt.z); p.rotation.y = Math.atan2(tn.x, tn.z) + Math.PI;
      const co = coins[i], cp = pop(t, T.paid + i * 0.07, 0.25), cf = 1 - ramp(t, 7.45 + i * 0.04, 7.8 + i * 0.04); co.visible = cp > 0.01 && cf > 0.01 && cl < 1; // "paid": coins rise over the shuttered store's roof (the staff are inside)
      co.position.set((i - 1.5) * 0.045, 0.31 + 0.05 * ramp(t, T.paid + i * 0.07, T.paid + 0.9, E.out2), FRONT - SD / 2); co.scale.setScalar(0.04 * Math.min(1, cp)); co.material.opacity = cf; });
    const draw = Math.min(1, Math.max(ramp(t, T.walk[0] - 0.2, T.walk[0] + 0.3) * (lead + 0.12), ramp(t, T.people[0] - 0.5, T.people[0] + 0.9))); const n = Math.floor(draw * TRAIL_SEG) * 8 * 6;
    trailTube.geometry.setDrawRange(0, n); trailTube.visible = n > 0 && cl < 1; trailMat.opacity = 0.85 + 0.15 * pulse(t, T.join[0], 0.8); }

  // --- date rail: draws on the road; OCT 26 pops on "said"; the fill runs to NOV 27 on "a month ahead"; OCT 26 glows on "October"
  { const r = ramp(t, ...T.rail, E.out); railG.visible = r > 0.01 && cl < 1; railG.scale.set(1, 1, 1); railG.position.z = 0; ticks.forEach((tk, i) => { tk.visible = i / RL.n <= r + 0.001; });
    const oc = E.outBack(ramp(t, T.oct, T.oct + 0.3)), nc = E.outBack(ramp(t, T.nov, T.nov + 0.3)); octCard.scale.setScalar(Math.max(0.001, oc) * (1 + 0.08 * pulse(t, T.octGlow, 0.5))); novCard.scale.setScalar(Math.max(0.001, nc));
    const f = ramp(t, ...T.month, E.inOut), w = Math.max(0.0005, (RL.z0 - RL.z1) * f); railFill.scale.z = w; railFill.position.z = RL.z0 - w / 2; railFill.visible = f > 0.001;
    railMarker.position.set(RL.x, 0.012, RL.z0 - w); railMarker.material.opacity = 0.9 * win(t, T.month[0], T.month[1] + 0.3, 0.1, 0.3); railMarker.visible = railMarker.material.opacity > 0.01;
    ticks[1].scale.y = 1 + 1.5 * win(t, T.cards[0] - 0.3, 26, 0.2, 0.3); }

  // --- press: arrive from both sides on "national news"; camera flashes on "news"; news cards fly from the press to OCT 27 on "picked it up"
  press.forEach((p, i) => { const u = ramp(t, T.press[0] + i * 0.1, T.press[0] + 0.7 + i * 0.1, E.inOut); p.visible = u > 0.001 && cl < 1; p.position.copy(p.userData.from.clone().lerp(p.userData.to, u)); p.position.y += 0.004 * Math.abs(Math.sin(t * 14 + i)) * (u > 0 && u < 1 ? 1 : 0);
    p.rotation.y = 0; const fl = pulse(t, T.flash + i * 0.11, 0.18); p.userData.flash.material.opacity = fl; p.userData.flash.visible = fl > 0.01; });
  newsCards.forEach((g, i) => { const t0 = T.cards[0] + i * 0.12, u = ramp(t, t0, t0 + 0.42, E.inOut), src = press[i % press.length].position.clone().add(v3(0, 0.07, 0)), dst = v3(RL.x - 0.055 + (i % 2) * 0.11, 0.04 + Math.floor(i / 2) * 0.06, tickZ(1) - 0.012);
    g.visible = u > 0.001 && cl < 1; g.position.copy(arc(src, dst, u, 0.08)); g.rotation.set(-0.2 * u, 0.15 * (i % 2 ? -1 : 1) * u, 0.05 * (i % 2 ? 1 : -1)); g.scale.setScalar(Math.max(0.001, lerp(0.4, 1, u))); });

  // --- mountain: people appear along the trail on "people"; plan bubbles pop on "share their plans"; they hop on "a way to join"
  { for (let i = 0; i < NPEOPLE; i++) { const pp = peoplePos[i], at = T.people[0] + ((pp.u - 0.18) / 0.8) * (T.people[1] - T.people[0]), s = Math.min(1, pop(t, at, 0.25)), hop = 0.012 * Math.max(0, Math.sin(Math.PI * clamp((t - T.join[0] - pp.u * 0.9) / 0.35)));
      tmpM.compose(v3(pp.p.x, pp.p.y + hop, pp.p.z), ID_Q, tmpS.set(1, 1, 1).multiplyScalar(Math.max(0.0001, s))); people.setMatrixAt(i, tmpM); }
    people.instanceMatrix.needsUpdate = true; people.visible = t >= T.people[0] && cl < 1;
    bubbles.forEach((b, i) => { const s = Math.min(1, pop(t, T.plans[0] + i * 0.2, 0.3)) * (1 - ramp(t, 25.6, 26.1)); b.visible = s > 0.01 && cl < 1; b.position.copy(b.userData.at).add(v3(0, 0.006 * Math.sin(t * 3 + i), 0)); b.scale.setScalar(0.05 * s); });
    const tg = ramp(t, T.tag - 0.05, T.tag + 0.2); tagMat.color.set("#6B7C8C").lerp(new THREE.Color("#FFFFFF"), tg); tagGlow.material.opacity = 0.7 * tg * (0.6 + 0.4 * pulse(t, T.tag, 0.8)); tagGlow.visible = tg > 0.01 && cl < 1; }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lStores", [5.2, 7.05]); lab("lMonth", T.monthLab); lab("lNews", T.newsLab); lab("lOpp", T.payLab);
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
