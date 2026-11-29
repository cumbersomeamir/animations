// Werbens · 30 s English-26 — "WHY GIVE IT AWAY?" (the Michelin Guide: in 1900 the Michelin brothers made a free guide for
// motorists — fuel depots, garages, restaurants, accommodation on unsigned roads; easier trips mean more trips, and for tyre makers more
// miles mean more tyres wearing out; stars since 1926 mark restaurants "worth a special journey"; Michelin-owned history pages), in the
// accepted 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-11-29). Original props.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "WHY GIVE IT AWAY? MORE TRIPS TYRES WEAR OUT WORTH A TRIP SELL A REASON FREE 1900 Werbens")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL map table — a small guidebook
// (teal cover, "1900", car glyph; no Michelin logo, Bibendum, red cover or guide typography), a FREE tag, a three-panel fold-out map,
// a road loop with blank signposts that flip to icons (fuel, garage, food, bed), toy cars, a hero tyre whose tread wears, a spare
// tyre, a road extension to a far restaurant pin with a star. Palette from app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), tyre: mat("#151C2B", { roughness: 0.82, clearcoat: 0.1 }), tread: mat("#1B2436", { roughness: 0.9, clearcoat: 0 }),
  rim: mat(C3.mintw, { roughness: 0.25, clearcoat: 1, metalness: 0.2 }), hub: mat(C3.mint, { roughness: 0.3 }), cover: mat("#24586A", { roughness: 0.55, clearcoat: 0.3 }),
  pages: mat(C3.mintw, { roughness: 0.7 }), car: mat(C3.mint, { roughness: 0.3, clearcoat: 0.8 }), car2: mat("#5CC4B8", { roughness: 0.3, clearcoat: 0.8 }), glass: mat("#0F2A33", { roughness: 0.15, clearcoat: 1 }),
  post: mat("#64748B", { roughness: 0.5 }), road: mat("#5B6B82", { roughness: 0.8, clearcoat: 0, side: THREE.DoubleSide }), plinth: mat(C3.ink, { roughness: 0.4, clearcoat: 0.6 }),
  star: mat(C3.mint, { roughness: 0.25, emissive: C.mint, emissiveIntensity: 0.4 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
// icons (canvas): fuel pump, wrench, fork & knife, bed; blank disc for the unsigned side
function iconTex(kind) { return canvasTex(256, 256, (k, w) => { const c = w / 2; k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(c, c, c * 0.96, 0, Math.PI * 2); k.fill(); k.strokeStyle = "#7FE7DC"; k.lineWidth = 12; k.beginPath(); k.arc(c, c, c * 0.88, 0, Math.PI * 2); k.stroke();
  k.fillStyle = "#0F172A"; k.strokeStyle = "#0F172A"; k.lineWidth = 14; k.lineCap = "round"; k.lineJoin = "round";
  if (kind === "fuel") { k.fillRect(84, 70, 64, 116); k.fillStyle = "#F0FDFA"; k.fillRect(96, 84, 40, 30); k.beginPath(); k.moveTo(148, 96); k.lineTo(172, 112); k.lineTo(172, 160); k.stroke(); }
  else if (kind === "garage") { k.beginPath(); k.moveTo(86, 170); k.lineTo(150, 106); k.stroke(); k.lineWidth = 0; k.beginPath(); k.arc(160, 96, 30, 0, Math.PI * 2); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(168, 88, 14, 0, Math.PI * 2); k.fill(); }
  else if (kind === "food") { for (const x of [94, 108, 122]) { k.beginPath(); k.moveTo(x, 74); k.lineTo(x, 112); k.stroke(); } k.beginPath(); k.moveTo(108, 112); k.lineTo(108, 184); k.stroke(); k.beginPath(); k.moveTo(160, 74); k.quadraticCurveTo(184, 110, 162, 128); k.lineTo(162, 184); k.stroke(); }
  else if (kind === "bed") { k.fillRect(70, 132, 120, 30); k.fillRect(70, 100, 12, 82); k.fillRect(178, 140, 12, 42); k.beginPath(); k.arc(104, 120, 14, 0, Math.PI * 2); k.fill(); k.fillRect(122, 110, 66, 22); } }); }
const BLANK_TEX = canvasTex(256, 256, (k, w) => { const c = w / 2; k.fillStyle = "#C9DCD8"; k.beginPath(); k.arc(c, c, c * 0.96, 0, Math.PI * 2); k.fill(); k.strokeStyle = "#94A3B8"; k.lineWidth = 12; k.beginPath(); k.arc(c, c, c * 0.88, 0, Math.PI * 2); k.stroke(); });
// guidebook: cover (opens on a spine hinge), page block with the four icons, FREE tag
const GB = { x: 0, z: 0.22, W: 0.13, D: 0.19, T: 0.02 };
const COVER_TEX = canvasTex(260, 380, (k, w, h) => { k.fillStyle = "#24586A"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; k.fillRect(0, 70, w, 16); k.fillRect(0, h - 86, w, 16);
  k.fillStyle = "#F0FDFA"; k.font = "700 64px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("1900", w / 2, 150);
  k.fillStyle = "#F0FDFA"; k.beginPath(); k.roundRect(70, 226, 120, 38, 10); k.fill(); k.beginPath(); k.roundRect(98, 206, 64, 28, 8); k.fill(); k.fillStyle = "#24586A"; for (const x of [96, 164]) { k.beginPath(); k.arc(x, 266, 15, 0, Math.PI * 2); k.fill(); } });
const PAGE_TEX = canvasTex(256, 380, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.strokeStyle = "#C9DCD8"; k.lineWidth = 4; for (let y = 40; y < h; y += 26) { k.beginPath(); k.moveTo(24, y); k.lineTo(w - 24, y); k.stroke(); } });
const guide = new THREE.Group(); guide.position.set(GB.x, 0, GB.z); stage.add(guide);
const pageBlock = box(GB.W - 0.006, GB.T - 0.004, GB.D - 0.006, M.pages, 0, (GB.T - 0.004) / 2, 0, 0.002); guide.add(pageBlock);
{ const pt = new THREE.Mesh(new THREE.PlaneGeometry(GB.W - 0.012, GB.D - 0.012), new THREE.MeshStandardMaterial({ map: PAGE_TEX, roughness: 0.8 })); pt.rotation.x = -HALF; pt.position.y = GB.T - 0.0035; guide.add(pt);
  ["fuel", "garage", "food", "bed"].forEach((kd, i) => { const ic = new THREE.Mesh(new THREE.CircleGeometry(0.022, 32), new THREE.MeshBasicMaterial({ map: iconTex(kd), toneMapped: false })); ic.rotation.x = -HALF; ic.position.set((i % 2 ? 0.028 : -0.028), GB.T - 0.003, (i < 2 ? -0.04 : 0.04)); guide.add(ic); }); }
const backCover = box(GB.W, 0.003, GB.D, M.cover, 0, 0.0015, 0, 0.0015); guide.add(backCover);
const coverHinge = new THREE.Group(); coverHinge.position.set(-GB.W / 2, GB.T, 0); guide.add(coverHinge);
{ const cv = box(GB.W, 0.003, GB.D, M.cover, GB.W / 2, 0.0015, 0, 0.0015); coverHinge.add(cv); const face = new THREE.Mesh(new THREE.PlaneGeometry(GB.W - 0.006, GB.D - 0.006), new THREE.MeshStandardMaterial({ map: COVER_TEX, roughness: 0.6, emissive: "#7FE7DC", emissiveIntensity: 0 })); face.rotation.x = -HALF; face.position.set(GB.W / 2, 0.0032, 0); coverHinge.add(face); coverHinge.userData.face = face; }
const tagG = new THREE.Group(); stage.add(tagG);
{ const tt = canvasTex(220, 110, (k, w, h) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(30, 0); k.lineTo(w, 0); k.lineTo(w, h); k.lineTo(30, h); k.lineTo(0, h / 2); k.closePath(); k.fill(); k.fillStyle = "#0B1120"; k.beginPath(); k.arc(26, h / 2, 9, 0, Math.PI * 2); k.fill(); k.fillStyle = "#0F172A"; k.font = "700 54px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("FREE", 128, h / 2 + 3); });
  const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.03), new THREE.MeshBasicMaterial({ map: tt, transparent: true, toneMapped: false, side: THREE.DoubleSide })); tg.rotation.x = -HALF; tagG.add(tg); }
// fold-out map: three panels hinged (axis x) in an accordion from the guide's back edge, extending away from the camera (portrait)
const PW = 0.42, PD = 0.26, MAP_Z0 = GB.z - GB.D / 2 - 0.006;
const MAP_TEX = canvasTex(900, 1536, (k, w, h) => { k.fillStyle = "#14303A"; k.fillRect(0, 0, w, h); const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  k.fillStyle = "#1A3B47"; for (let i = 0; i < 14; i++) { k.beginPath(); const cx = rnd() * w, cy = rnd() * h, r = 90 + rnd() * 160; for (let a = 0; a < 14; a++) { const an = (a / 14) * Math.PI * 2, rr = r * (0.75 + 0.4 * rnd()); k.lineTo(cx + rr * Math.cos(an), cy + rr * Math.sin(an)); } k.closePath(); k.fill(); }
  k.strokeStyle = "rgba(127,231,220,0.10)"; k.lineWidth = 4; for (let i = 0; i < 7; i++) { k.beginPath(); k.moveTo(rnd() * w, 0); k.bezierCurveTo(rnd() * w, h * 0.33, rnd() * w, h * 0.66, rnd() * w, h); k.stroke(); }
  k.strokeStyle = "rgba(240,253,250,0.06)"; k.lineWidth = 2; for (let x = 0; x < w; x += 100) { k.beginPath(); k.moveTo(x, 0); k.lineTo(x, h); k.stroke(); } for (let y = 0; y < h; y += 100) { k.beginPath(); k.moveTo(0, y); k.lineTo(w, y); k.stroke(); }
  k.strokeStyle = "rgba(127,231,220,0.35)"; k.lineWidth = 6; k.strokeRect(6, 6, w - 12, h - 12); });
function mapPanel(i) { const g = new THREE.Group(); const t = MAP_TEX.clone(); t.repeat.set(1, 1 / 3); t.offset.set(0, i / 3); t.needsUpdate = true;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })); top.rotation.x = -HALF; top.position.set(0, 0.0021, -PD / 2); top.receiveShadow = true; g.add(top);
  const bot = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), new THREE.MeshStandardMaterial({ color: "#C9DCD8", roughness: 0.9 })); bot.rotation.x = HALF; bot.position.set(0, 0.0019, -PD / 2); g.add(bot); return g; }
const hinge0 = new THREE.Group(); hinge0.position.set(GB.x, 0, MAP_Z0); stage.add(hinge0); hinge0.add(mapPanel(0));
const hinge1 = new THREE.Group(); hinge1.position.set(0, 0, -PD); hinge0.add(hinge1); hinge1.add(mapPanel(1));
const hinge2 = new THREE.Group(); hinge2.position.set(0, 0, -PD); hinge1.add(hinge2); hinge2.add(mapPanel(2));
// road loop on the flat map (world coords; map spans x ±PW/2, z MAP_Z0 … MAP_Z0 − 3·PD); u = depth 0…1, v = across −1…1
const MZ = (u) => MAP_Z0 - u * 3 * PD, MX = (v) => GB.x + v * PW * 0.45;
const LOOP = new THREE.CatmullRomCurve3([[0.07, -0.5], [0.22, -0.78], [0.45, -0.55], [0.7, -0.75], [0.9, -0.25], [0.86, 0.5], [0.62, 0.75], [0.38, 0.5], [0.15, 0.7], [0.05, 0.1]].map(([u, v]) => new THREE.Vector3(MX(v), 0.0045, MZ(u))), true, "catmullrom", 0.5);
const ROAD_N = 260, ROAD_W = 0.022;
function ribbon(curve, n, w, closed) { const pos = new Float32Array((n + 1) * 2 * 3), idx = []; for (let i = 0; i <= n; i++) { const u = i / n, p = curve.getPointAt(closed ? u % 1 : u), tn = curve.getTangentAt(closed ? u % 1 : Math.min(u, 0.999)), nx = -tn.z, nz = tn.x, l = Math.hypot(nx, nz) || 1;
    pos.set([p.x + (nx / l) * w / 2, p.y, p.z + (nz / l) * w / 2, p.x - (nx / l) * w / 2, p.y, p.z - (nz / l) * w / 2], i * 6); if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
const roadMesh = new THREE.Mesh(ribbon(LOOP, ROAD_N, ROAD_W, true), M.road); roadMesh.receiveShadow = true; stage.add(roadMesh);
const laneMat = new THREE.MeshBasicMaterial({ color: "#7FE7DC", transparent: true, opacity: 0.85, toneMapped: false, side: THREE.DoubleSide }); const lane = new THREE.Mesh(ribbon(LOOP, ROAD_N, 0.0025, true), laneMat); lane.position.y = 0.0004; stage.add(lane);
// signposts (blank → icon) at loop positions where the car passes on each word
const POST_U = [0.2, 0.45, 0.58, 0.82], POST_KIND = ["fuel", "garage", "food", "bed"];
const POSTS = POST_U.map((u, i) => { const p = LOOP.getPointAt(u), tn = LOOP.getTangentAt(u), side = i % 2 ? 1 : -1, off = new THREE.Vector3(-tn.z, 0, tn.x).normalize().multiplyScalar(0.03 * side);
  const g = new THREE.Group(); g.position.copy(p).add(off).setY(0); stage.add(g); g.add(cyl(0.0018, 0.0018, 0.05, M.post, 0, 0.025, 0, 8), cyl(0.006, 0.007, 0.002, M.ink, 0, 0.001, 0));
  const disc = new THREE.Group(); disc.position.y = 0.062; g.add(disc); const front = new THREE.Mesh(new THREE.CircleGeometry(0.014, 32), new THREE.MeshBasicMaterial({ map: iconTex(POST_KIND[i]), toneMapped: false })); front.position.z = 0.0006; disc.add(front);
  const back = new THREE.Mesh(new THREE.CircleGeometry(0.014, 32), new THREE.MeshBasicMaterial({ map: BLANK_TEX, toneMapped: false })); back.rotation.y = Math.PI; back.position.z = -0.0006; disc.add(back);
  g.userData = { disc, u }; return g; });
// toy cars
function makeCar(m) { const g = new THREE.Group(); g.add(box(0.07, 0.016, 0.034, m, 0, 0.013, 0, 0.005), box(0.034, 0.014, 0.028, M.glass, -0.004, 0.027, 0, 0.004));
  for (const [x, z] of [[-0.022, -0.017], [0.022, -0.017], [-0.022, 0.017], [0.022, 0.017]]) { const w = cyl(0.0075, 0.0075, 0.006, M.ink, x, 0.0075, z, 16); w.rotation.x = HALF; g.add(w); } return g; }
const CARS = [makeCar(M.car), makeCar(M.car2), makeCar(M.car2)]; CARS.forEach((c) => stage.add(c));
// trip trail: glowing dots along the loop that brighten with each pass
const TRAIL_N = 200, trailGeo = new THREE.BufferGeometry(); { const p = new Float32Array(TRAIL_N * 3); for (let i = 0; i < TRAIL_N; i++) { const q = LOOP.getPointAt(i / TRAIL_N); p.set([q.x, 0.006, q.z], i * 3); } trailGeo.setAttribute("position", new THREE.BufferAttribute(p, 3)); trailGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(TRAIL_N * 3), 3)); }
const trail = new THREE.Points(trailGeo, new THREE.PointsMaterial({ size: 0.012, map: GLOW_TEX, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); trail.renderOrder = 4; stage.add(trail);
// far restaurant with a star, and the road extension to it (off the map, across the table)
let EXT_U = 0; { let zMin = 9; for (let i = 0; i < 200; i++) { const q = LOOP.getPointAt(i / 200); if (q.z < zMin) { zMin = q.z; EXT_U = i / 200; } } } // the loop's far point
const EXT_FROM = LOOP.getPointAt(EXT_U), STAR_AT = new THREE.Vector3(GB.x + 0.12, 0, MAP_Z0 - 3 * PD - 0.36);
const EXT = new THREE.CatmullRomCurve3([EXT_FROM, new THREE.Vector3(EXT_FROM.x + 0.01, 0.0045, EXT_FROM.z - 0.1), new THREE.Vector3(STAR_AT.x - 0.06, 0.0045, STAR_AT.z + 0.16), new THREE.Vector3(STAR_AT.x - 0.02, 0.0045, STAR_AT.z + 0.04)]);
const EXT_N = 120, extMesh = new THREE.Mesh(ribbon(EXT, EXT_N, ROAD_W, false), M.road); extMesh.receiveShadow = true; stage.add(extMesh);
const extLane = new THREE.Mesh(ribbon(EXT, EXT_N, 0.0025, false), laneMat); extLane.position.y = 0.0004; stage.add(extLane);
const starPin = new THREE.Group(); starPin.position.copy(STAR_AT); stage.add(starPin);
{ starPin.add(cyl(0.0022, 0.0022, 0.07, M.post, 0, 0.035, 0, 8), cyl(0.009, 0.01, 0.003, M.ink, 0, 0.0015, 0)); const d = new THREE.Mesh(new THREE.CircleGeometry(0.02, 32), new THREE.MeshBasicMaterial({ map: iconTex("food"), toneMapped: false })); d.position.set(0, 0.09, 0.001); starPin.add(d);
  const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.011 : 0.026, a = HALF + (i * Math.PI) / 5; if (i === 0) sh.moveTo(r * Math.cos(a), r * Math.sin(a)); else sh.lineTo(r * Math.cos(a), r * Math.sin(a)); } sh.closePath();
  const star = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2 }), M.star); star.position.set(0, 0.142, -0.003); star.castShadow = true; starPin.add(star); starPin.userData.star = star; }
const starGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); starGlow.scale.setScalar(0.16); starGlow.position.copy(STAR_AT).setY(0.145); starGlow.renderOrder = 6; stage.add(starGlow);
// tyres: hero (wears) and spare (drops in); axis along z (sidewall to camera), rolls along x
const TY_R = 0.105, TY_TUBE = 0.034, TREAD_N = 40;
function makeTyre() { const g = new THREE.Group(), spin = new THREE.Group(); g.add(spin);
  const body = new THREE.Mesh(new THREE.TorusGeometry(TY_R, TY_TUBE, 24, 72), M.tyre); body.castShadow = true; spin.add(body);
  const rim = cyl(0.068, 0.068, 0.05, M.rim, 0, 0, 0, 40); rim.rotation.x = HALF; spin.add(rim); const hub = cyl(0.02, 0.02, 0.056, M.hub, 0, 0, 0, 24); hub.rotation.x = HALF; spin.add(hub);
  for (let k = 0; k < 6; k++) { const s = box(0.052, 0.008, 0.05, M.rim, 0, 0, 0, 0.002); s.rotation.z = (k / 6) * Math.PI; spin.add(s); }
  const blocks = []; for (let i = 0; i < TREAD_N; i++) { const a = (i / TREAD_N) * Math.PI * 2, piv = new THREE.Group(); piv.rotation.z = a; spin.add(piv); const b = box(0.011, 0.02, 0.05, M.tread, 0, TY_R + TY_TUBE + 0.002, 0, 0.002); b.castShadow = true; piv.add(b); blocks.push(b); }
  g.userData = { spin, blocks }; return g; }
const TYRE_AT = new THREE.Vector3(0.3, TY_R + TY_TUBE + 0.012 + 0.012 + 0.002, 0.27); // beside the guide, in front of the map; tread clears the plinth
const tyre = makeTyre(); tyre.position.copy(TYRE_AT); stage.add(tyre); const spare = makeTyre(); stage.add(spare);
const tyreSh = contactShadow(), spareSh = contactShadow();
const plinth = box(0.24, 0.012, 0.16, M.plinth, TYRE_AT.x, 0.006, TYRE_AT.z, 0.004); stage.add(plinth);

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

// ------------------------------------------------------------------ camera: map-table macro (this episode's choreography): 3/4 on
// tyre + guide → close on the cover → pull back as the map unfolds → low 3/4 along the road → top-down laps → tread macro →
// overview to the far star → payoff on the tyre, pull back → CTA
const K = (p, t) => [p, t];
const F0 = K([0.12, 0.62, 1.62], [0.2, 0.13, 0.25]), H1 = K([0.13, 0.61, 1.56], [0.2, 0.13, 0.25]);
const C1 = K([-0.04, 0.42, 0.56], [0.0, 0.0, 0.2]), C1b = K([-0.04, 0.4, 0.53], [0.0, 0.0, 0.2]);
const C2 = K([0.0, 0.88, 0.85], [0.0, 0, -0.22]);
const CU = K([-0.02, 0.68, 1.12], [-0.03, 0.1, 0.12]); // the open guide and the first map panel swinging up out of it, both in frame
const B1 = K([-0.1, 0.62, 0.8], [0.0, 0.0, -0.22]), B1b = K([0.06, 0.6, 0.78], [0.0, 0.0, -0.22]);
const O1 = K([0.0, 1.45, 0.06], [0.0, 0, -0.26]), O1b = K([0.0, 1.4, 0.05], [0.0, 0, -0.26]);
const TY = K([0.76, 0.62, 0.88], [0.3, 0.12, 0.27]), TYb = K([0.74, 0.6, 0.85], [0.3, 0.12, 0.27]);
const O2 = K([-0.05, 0.95, 0.7], [0.05, 0, -0.45]), O2b = K([-0.04, 0.93, 0.67], [0.05, 0, -0.45]);
const P1 = K([0.52, 0.52, 1.1], [0.28, 0.12, 0.25]), P1b = K([0.16, 1.15, 1.5], [0.12, 0.02, -0.1]);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [2.8, ...H1], [3.6, ...C1], [6.15, ...C1b], [6.9, ...CU], [7.6, ...C2], [8.4, ...B1], [12.2, ...B1b], [12.9, ...O1], [14.3, ...O1b],
  [15.0, ...TY], [18.4, ...TYb], [19.2, ...O2], [21.9, ...O2b], [22.6, ...P1], [23.8, ...P1], [25.6, ...P1b], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
// car positions along the loop (u in laps); car 0 also drives the extension to the star
function carU(k, t) { if (k === 0) { if (t < T.lap1[0]) return 0; if (t < T.lap1[1]) return (t - T.lap1[0]) / (T.lap1[1] - T.lap1[0]); if (t < T.laps[0]) return 1;
    if (t < 18.3) return 1 + (t - T.laps[0]) / 1.0; return EXT_U; }
  return (t - T.laps[0]) / 1.0 + k / 3; }
const placeCar = (car, p, tn) => { car.position.set(p.x, 0.003, p.z); car.rotation.y = Math.atan2(-tn.z, tn.x); };
const tmpV = new THREE.Vector3();

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999;
  const alone = win(t, T.alone[0], T.reason + 0.1, 0.35, 0.45); key_.intensity = 11 * (1 - 0.6 * alone);
  hero.intensity = 3.4 * alone; hero.position.set(TYRE_AT.x + 0.15, 0.95, TYRE_AT.z + 0.45); hero.target.position.copy(TYRE_AT); hero.target.updateMatrixWorld(); heroC.intensity = 0;

  // --- guide: hop on "guidebook"; "1900" glows; FREE tag; cover opens
  guide.position.y = 0.02 * pulse(t, T.guideHop, 0.35); coverHinge.userData.face.material.emissiveIntensity = 0.35 * win(t, T.year, T.year + 1.0, 0.2, 0.5);
  coverHinge.rotation.z = Math.PI * E.inOut(ramp(t, ...T.open));
  { const tp = E.outBack(ramp(t, T.free, T.free + 0.3)), off = ramp(t, T.open[0] - 0.1, T.open[0] + 0.3, E.inOut); tagG.visible = tp > 0.01; tagG.scale.setScalar(Math.max(0.001, tp));
    tagG.position.set(GB.x + 0.02 + 0.08 * off, lerp(GB.T + 0.006, 0.0025, off) + 0.006 * pulse(t, T.free, 0.4), GB.z + 0.03 + 0.06 * off); tagG.rotation.y = 0.25 - 0.4 * off; }
  // --- map: accordion unfold out of the open guide
  { const u0 = E.inOut(ramp(t, T.unfold[0], T.unfold[0] + 0.4)), u1 = E.inOut(ramp(t, T.unfold[0] + 0.3, T.unfold[0] + 0.7)), u2 = E.inOut(ramp(t, T.unfold[0] + 0.6, T.unfold[1]));
    const ms = (0.3 + 0.7 * E.inOut(ramp(t, T.unfold[0], T.unfold[0] + 0.75))) * clamp((t - (T.unfold[0] - 0.15)) / 0.15); // folded map tucked in the guide, grows as it opens
    hinge0.visible = ms > 0.001; hinge0.scale.setScalar(Math.max(0.001, ms)); hinge0.rotation.x = Math.PI * (1 - u0); hinge0.position.y = (GB.T + 0.004) * (1 - u0); hinge1.rotation.x = -Math.PI * (1 - u1); hinge1.position.y = 0.002 * (1 - u1); hinge2.rotation.x = Math.PI * (1 - u2); hinge2.position.y = 0.002 * (1 - u2); }
  // --- road draws itself; lane line; posts rise blank and flip to icons as the car passes
  { const rp = ramp(t, ...T.road, E.inOut), n = Math.floor(rp * ROAD_N) * 6; roadMesh.geometry.setDrawRange(0, n); lane.geometry.setDrawRange(0, n); roadMesh.visible = lane.visible = n > 0;
    const ep = ramp(t, ...T.ext, E.inOut), en = Math.floor(ep * EXT_N) * 6; extMesh.geometry.setDrawRange(0, en); extLane.geometry.setDrawRange(0, en); extMesh.visible = extLane.visible = en > 0;
    laneMat.opacity = 0.85 * (1 - 0.6 * alone); }
  const flipT = [T.fuel, T.garage, T.food, T.beds];
  POSTS.forEach((p, i) => { const rise = E.outBack(ramp(t, T.posts[0] + i * 0.15, T.posts[0] + i * 0.15 + 0.35)); p.visible = rise > 0.01; p.scale.set(1, Math.max(0.001, rise), 1);
    const fl = E.inOut(ramp(t, flipT[i], flipT[i] + 0.3)); p.userData.disc.rotation.set(-0.45, Math.PI * (1 - fl), 0); p.userData.disc.scale.setScalar(1 + 0.25 * pulse(t, flipT[i], 0.45)); });
  // --- cars: car 0 appears at the start, laps once past the posts, laps faster with two more cars, then drives to the star
  CARS.forEach((car, k) => { let vis, u = carU(k, t);
    if (k === 0) { vis = t >= T.carIn; const s = E.outBack(ramp(t, T.carIn, T.carIn + 0.3)); car.scale.setScalar(Math.max(0.001, s));
      if (t >= T.ext[0] - 0.2 && t < T.alone[0] + 0.4) { const e = ramp(t, ...T.drive, E.inOut); placeCar(car, EXT.getPointAt(Math.max(0.001, e * 0.97)), EXT.getTangentAt(Math.min(0.999, Math.max(0.001, e * 0.97)))); }
      else placeCar(car, LOOP.getPointAt(((u % 1) + 1) % 1), LOOP.getTangentAt(((u % 1) + 1) % 1)); }
    else { const pin = T.carsMore[0] + (k - 1) * 0.35, s = E.outBack(ramp(t, pin, pin + 0.3)); vis = t >= pin; car.scale.setScalar(Math.max(0.001, s)); const uu = ((u % 1) + 1) % 1; placeCar(car, LOOP.getPointAt(uu), LOOP.getTangentAt(uu)); }
    car.visible = vis && cl < 1; car.position.y = 0.003 + (vis ? 0.002 * Math.abs(Math.sin(t * 22 + k)) : 0); });
  // --- trip trail: brightens with each lap; a glow follows each car
  { const col = trailGeo.attributes.color.array, base = 0.08 + 0.5 * ramp(t, ...T.laps) + 0.2 * ramp(t, T.reason, T.reason + 0.6) - 0.25 * alone, on = t >= T.lap1[0] ? 1 : 0;
    const us = CARS.map((car, k) => (car.visible ? ((carU(k, t) % 1) + 1) % 1 : -9));
    for (let i = 0; i < TRAIL_N; i++) { const s = i / TRAIL_N; let g = 0; for (const u of us) { const d = Math.min(Math.abs(s - u), 1 - Math.abs(s - u)); g = Math.max(g, Math.exp(-(d * d) / 0.0012)); }
      const b = on * Math.max(0, Math.min(1, base * (t < T.laps[0] ? clamp((carU(0, t) - s) * 4 + 0.2) : 1) + 0.8 * g)); col[i * 3] = 0.5 * b; col[i * 3 + 1] = 0.9 * b; col[i * 3 + 2] = 0.86 * b; }
    trailGeo.attributes.color.needsUpdate = true; trail.visible = on > 0 && cl < 1; }
  // --- star over the far restaurant
  { const sp = E.outBack(ramp(t, T.star, T.star + 0.35)); starPin.visible = sp > 0.01 || t >= T.star; starPin.scale.setScalar(Math.max(0.001, sp)); starPin.userData.star.rotation.y = 0.6 * Math.sin(t * 1.5);
    M.star.emissiveIntensity = 0.4 + 0.6 * pulse(t, T.star, 0.6) + 0.5 * pulse(t, T.reason, 0.8); starGlow.material.opacity = (0.5 + 0.3 * pulse(t, T.star, 0.6)) * sp * (1 - 0.6 * alone); starGlow.visible = sp > 0.01; }
  // --- tyres: nudge on "tyre company"; spins as the miles roll; tread wears; the worn tyre rolls out to the right while the new one drops in
  // from just above the frame (no empty plinth; centres stay > 2 outer radii apart), landing with a squash on T.swap[1]
  { const sw = ramp(t, T.swap[0], T.swap[0] + 0.4, E.inOut), wear = ramp(t, ...T.wear, E.inOut), roll = ramp(t, ...T.spin);
    const spinA = -(0.25 * pulse(t, T.tyreNudge, 0.5) + 26 * roll * roll + (t > T.spin[1] ? 0 : 0)), outX = 0.6 * sw;
    tyre.position.set(TYRE_AT.x + outX + 0.012 * pulse(t, T.tyreNudge, 0.5), TYRE_AT.y, TYRE_AT.z); tyre.userData.spin.rotation.z = spinA - outX / (TY_R + TY_TUBE); tyre.visible = sw < 0.999;
    tyre.userData.blocks.forEach((b) => { const s = 1 - 0.85 * wear; b.scale.y = Math.max(0.05, s); b.position.y = TY_R + TY_TUBE + 0.002 - 0.01 * (1 - s); });
    const d0 = T.swap[0] + 0.15, DH = 0.34, dropT = clamp((t - d0) / (T.swap[1] - d0)), dropY = t < d0 ? DH : (dropT < 1 ? DH * (1 - dropT * dropT) : 0) + 0.02 * squash(t, T.swap[1], 0.6); spare.position.set(TYRE_AT.x, TYRE_AT.y + dropY, TYRE_AT.z); spare.userData.spin.rotation.z = 0; spare.visible = t >= d0;
    placeShadow(tyreSh, tyre.position.x, TYRE_AT.z, 0, 0.11, 0.04, tyre.visible ? 0.9 : 0); placeShadow(spareSh, spare.position.x, TYRE_AT.z, 0, 0.11, 0.04, spare.visible ? 0.9 : 0); }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lTrips", T.tripsLab); lab("lWear", T.wearLab); lab("lJourney", T.journeyLab); lab("lReason", T.reasonLab);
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
