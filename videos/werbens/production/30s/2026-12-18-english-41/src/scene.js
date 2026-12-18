// Werbens · 30 s English-41 — "LIVE FROM / 39 KM UP" (how Red Bull Stratos turned a live event into a marketing story: on 14 Oct 2012
// Felix Baumgartner jumped from a balloon capsule at about 39 km over New Mexico and broke the sound barrier in freefall (FAI-ratified
// 1,357.6 km/h; Wikipedia "Red Bull Stratos"); the mission carried the sponsor's name; Red Bull Media House produced the live show; weather
// delays (Oct 9, Oct 11) "only added to the buzz"; the feed was picked up by 80 TV outlets in 50 countries (Sports Video Group, 16 Oct
// 2012); at peak more than 8 million concurrent live streams, then the most ever on YouTube (YouTube Official Blog, 14 Oct 2012)), in
// the accepted 'Satisfying Product Theatre' style on the app.werbens.com dark-navy theme (context/17; re-checked live 2026-12-18).
// Original generic capsule, balloon, suited figure (no face, no likeness), van, TV wall, phones and a plain can; no Red Bull logo, can
// design, livery or markings; no real footage.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT, SCREENS, WALL_COLS, PHONES } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "LIVE FROM 39 KM UP RED BULL STRATOS IN-HOUSE OCT 0123456789 14 OCT 2012 1,357.6 KM/H M+ STREAMS YOUTUBE RECORD COUNTRIES COUNTRY AD BE THE EVENT")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL column from a small ground station
// up to a balloon capsule above a generic Earth — a generic capsule (rounded shell, open door, a step, a boom camera), a generic
// high-altitude balloon and its lines, a suited figure with a helmet and a dark visor (no face, no likeness of a real person), a generic
// parachute; a generic outside-broadcast van with a dish, a camera on a tripod, a wall of 50 small TVs, three date tiles; phones and chat
// bubbles; a plain drink can (no logo, no text). No Red Bull logo, can design, capsule livery or suit markings: the name appears only as
// text in a label. Palette: app.werbens.com (navy / teal / mint / white; amber accent; slate).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
{ const floor = scene.children.find((o) => o.isMesh); if (floor) floor.visible = false; } // the studio floor gives way to the Earth
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.5, clearcoat: 0.3 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), tealD: mat("#1F4C5A", { roughness: 0.42 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.4, clearcoat: 0.6 }),
  whiteB: mat("#DCEBEA", { roughness: 0.4, clearcoat: 0.6 }), amber: mat("#E8920B", { roughness: 0.45, clearcoat: 0.5 }),
  suit: mat("#EAF4F2", { roughness: 0.62, clearcoat: 0.15 }), visor: mat("#0A1322", { roughness: 0.06, clearcoat: 1, metalness: 0.4 }),
  shell: mat("#E4EFEE", { roughness: 0.35, clearcoat: 0.8 }), metal: new THREE.MeshPhysicalMaterial({ color: "#B9C6CE", metalness: 0.7, roughness: 0.3, clearcoat: 0.5 }),
  line: new THREE.MeshBasicMaterial({ color: "#8FA3AE" }) };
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
const rod = (a, b, r, m) => { const d = b.clone().sub(a), L = d.length(), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 6), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return o; };
const wrapDraw = (k, w, h, f) => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { k.save(); k.translate(dx, dy); f(); k.restore(); } };

// --- the Earth: a very large sphere under the station (radius 200, so the horizon dips more the higher the camera rides), unlit, with
// generic land and cloud patches (no real map); a thin glow band along the horizon (placed per frame at the limb); a few stars
const R_E = 200;
const EARTH_TEX = canvasTex(1024, 512, (k, w, h) => { k.fillStyle = "#0D2233"; k.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { const x = hash(i, 1) * w, y = hash(i, 2) * h, r = 26 + 70 * hash(i, 3);
    wrapDraw(k, w, h, () => { const g = k.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(40,92,102,0.85)"); g.addColorStop(0.7, "rgba(36,82,94,0.5)"); g.addColorStop(1, "rgba(36,82,94,0)"); k.fillStyle = g; k.beginPath(); k.arc(x, y, r, 0, 2 * Math.PI); k.fill(); }); }
  for (let i = 0; i < 110; i++) { const x = hash(i, 4) * w, y = hash(i, 5) * h, rx = 24 + 80 * hash(i, 6), ry = 3 + 9 * hash(i, 7), a = (hash(i, 9) - 0.5) * 0.5, o = 0.07 + 0.16 * hash(i, 8);
    wrapDraw(k, w, h, () => { k.fillStyle = `rgba(226,242,242,${o.toFixed(3)})`; k.beginPath(); k.ellipse(x, y, rx, ry, a, 0, 2 * Math.PI); k.fill(); }); } });
EARTH_TEX.wrapS = EARTH_TEX.wrapT = THREE.RepeatWrapping; EARTH_TEX.repeat.set(72, 36);
const earthMat = new THREE.MeshBasicMaterial({ map: EARTH_TEX, color: "#A9BEC1" });
const earth = new THREE.Mesh(new THREE.SphereGeometry(R_E, 384, 192), earthMat); earth.rotation.z = HALF; earth.position.y = -R_E; scene.add(earth); // pole on the side: no pinching under the column
const ATMO_TEX = canvasTex(8, 256, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(49,104,121,0)"); g.addColorStop(0.3, "rgba(49,104,121,0.16)"); g.addColorStop(0.44, "rgba(92,224,210,0.5)");
  g.addColorStop(0.495, "rgba(240,253,250,0.95)"); g.addColorStop(0.52, "rgba(127,231,220,0.45)"); g.addColorStop(0.7, "rgba(49,104,121,0)"); g.addColorStop(1, "rgba(49,104,121,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const atmo = new THREE.Mesh(new THREE.PlaneGeometry(240, 9), new THREE.MeshBasicMaterial({ map: ATMO_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
atmo.renderOrder = 2; scene.add(atmo);
const stars = (() => { const n = 240, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const az = (hash(i, 11) - 0.5) * 2.2, el = 0.03 + 0.95 * Math.pow(hash(i, 12), 0.8); p[3 * i] = 45 * Math.cos(el) * Math.sin(az); p[3 * i + 1] = 45 * Math.sin(el); p[3 * i + 2] = -45 * Math.cos(el) * Math.cos(az); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const s = new THREE.Points(g, new THREE.PointsMaterial({ color: "#D4ECE9", size: 2.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.5, depthWrite: false })); scene.add(s); return s; })();

// --- clouds: a loose deck of soft puffs half way down the column (camera-facing), kept off the column itself
const CLOUD_TEX = canvasTex(256, 128, (k) => { for (let i = 0; i < 9; i++) { const x = 44 + 168 * hash(i, 21), y = 70 + 24 * (hash(i, 22) - 0.5), r = 24 + 26 * hash(i, 23); const g = k.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "rgba(240,253,250,0.7)"); g.addColorStop(1, "rgba(240,253,250,0)"); k.fillStyle = g; k.beginPath(); k.arc(x, y, r, 0, 2 * Math.PI); k.fill(); } });
const clouds = Array.from({ length: 22 }, (_, i) => { const s = 0.5 + 0.5 * hash(i, 31), p = plane(s, s / 2, CLOUD_TEX, { depthWrite: false, opacity: 0.22 + 0.22 * hash(i, 32), toneMapped: true });
  let x = (hash(i, 33) - 0.5) * 2.8; const z = -1.5 + 1.6 * hash(i, 35); if (Math.abs(x) < 0.35 && z > -0.7) x = Math.sign(x || 1) * (0.35 + Math.abs(x));
  p.position.set(x, 0.62 + 0.7 * hash(i, 34), z); p.renderOrder = 3; stage.add(p); return p; });

// --- the ground station (on a pad at the foot of the column)
const PAD_R = 0.42;
stage.add(mesh(new THREE.CylinderGeometry(PAD_R, PAD_R + 0.015, 0.02, 72), mat("#16213A", { roughness: 0.85, clearcoat: 0 }), 0, -0.008, 0));
{ const ring = new THREE.Mesh(new THREE.TorusGeometry(PAD_R - 0.012, 0.0035, 8, 96).rotateX(HALF), M.mint); ring.position.y = 0.0025; stage.add(ring); }
// outside-broadcast van: box body, white cab, wheels, a LIVE panel on the side, a dish on the roof aimed up the column
const LIVE_TEX = canvasTex(256, 96, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 2, 2, w - 4, h - 4, 46); k.strokeStyle = "rgba(127,231,220,0.9)"; k.lineWidth = 5; k.beginPath(); k.roundRect(4, 4, w - 8, h - 8, 44); k.stroke();
  k.fillStyle = "#F2A81E"; k.beginPath(); k.arc(58, h / 2, 17, 0, 2 * Math.PI); k.fill(); txt(k, "LIVE", 158, h / 2 + 3, 58, "#F0FDFA"); });
const van = new THREE.Group(); van.position.set(-0.12, 0.002, -0.07); van.rotation.y = 0.42; van.scale.setScalar(0.85); stage.add(van);
van.add(box(0.19, 0.085, 0.1, M.teal, -0.025, 0.064, 0, 0.012), box(0.06, 0.066, 0.098, M.white, 0.1, 0.055, 0, 0.012), box(0.004, 0.03, 0.074, M.ink, 0.131, 0.07, 0, 0.002),
  box(0.19, 0.008, 0.102, M.mint, -0.025, 0.03, 0, 0.003));
for (const x of [-0.08, 0.085]) for (const z of [-0.05, 0.05]) van.add(mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.014, 20).rotateX(HALF), M.ink, x, 0.019, z));
const vanLive = plane(0.09, 0.034, LIVE_TEX, { color: "#8A9AA8" }); vanLive.position.set(-0.03, 0.072, 0.0512); van.add(vanLive);
const dish = new THREE.Group(); dish.position.set(-0.06, 0.107, 0); van.add(dish);
dish.add(mesh(new THREE.CylinderGeometry(0.005, 0.006, 0.03, 10), M.slate, 0, 0.015, 0));
{ const bowl = mesh(lathe([[0.004, 0], [0.022, 0.003], [0.04, 0.01], [0.05, 0.018]], 32), new THREE.MeshPhysicalMaterial({ color: C3.mintw, roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide }), 0, 0.03, 0);
  bowl.rotation.z = -0.12; dish.add(bowl); dish.add(rod(v3(0, 0.034, 0), v3(0.004, 0.07, 0), 0.0018, M.slate), mesh(new THREE.SphereGeometry(0.006, 12, 8), M.amber, 0.004, 0.072, 0)); }
// camera on a tripod, lens tilted up the column; a tally light that comes on "live"
const tripod = new THREE.Group(); tripod.position.set(0.135, 0.002, 0.06); stage.add(tripod);
for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3 + 0.4; tripod.add(rod(v3(0, 0.1, 0), v3(0.045 * Math.cos(a), 0, 0.045 * Math.sin(a)), 0.0025, M.ink)); }
tripod.add(box(0.03, 0.012, 0.03, M.ink, 0, 0.104, 0, 0.003));
const tCam = new THREE.Group(); tCam.position.y = 0.122; tCam.rotation.order = "YXZ"; tCam.rotation.y = -0.35; tCam.rotation.x = -1.0; tripod.add(tCam);
tCam.add(box(0.036, 0.03, 0.062, M.dark, 0, 0, -0.004, 0.006), mesh(new THREE.CylinderGeometry(0.0135, 0.0135, 0.026, 24).rotateX(HALF), M.ink, 0, 0, 0.038), mesh(new THREE.TorusGeometry(0.0135, 0.002, 8, 24), M.mint, 0, 0, 0.051));
const tally = mesh(new THREE.SphereGeometry(0.005, 12, 8), new THREE.MeshBasicMaterial({ color: "#5A4A2A", toneMapped: false }), 0, 0.017, -0.02); tCam.add(tally);
// the TV wall behind the station: 10 × 5 small sets (one per country), off until "TV stations"
const ROWS = SCREENS / WALL_COLS, TVW = 0.046, TVH = 0.036, GAP = 0.007, WALL_Z = -0.33, WALL_Y0 = 0.06;
const WW = WALL_COLS * (TVW + GAP) + GAP, WH = ROWS * (TVH + GAP) + GAP;
const wall = new THREE.Group(); wall.position.set(0, 0, WALL_Z); stage.add(wall);
const rackMat = mat("#121C2E", { roughness: 0.6, clearcoat: 0.2 });
wall.add(box(WW + 0.012, WH + 0.012, 0.03, rackMat, 0, WALL_Y0 + WH / 2, -0.018, 0.006));
for (const x of [-WW * 0.38, WW * 0.38]) wall.add(box(0.02, WALL_Y0, 0.03, M.ink, x, WALL_Y0 / 2, -0.018, 0.004));
const rackEdge = new THREE.Mesh(new THREE.PlaneGeometry(WW + 0.026, WH + 0.026), new THREE.MeshBasicMaterial({ color: "#7FE7DC", toneMapped: false, transparent: true, opacity: 0 }));
rackEdge.position.set(0, WALL_Y0 + WH / 2, -0.035); wall.add(rackEdge);
const screenTex = (draw) => canvasTex(128, 96, (k, w, h) => { k.save(); k.beginPath(); k.roundRect(0, 0, w, h, 10); k.clip(); draw(k, w, h); k.restore(); });
const OFF_TEX = screenTex((k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#14223A"); g.addColorStop(1, "#0B1424"); k.fillStyle = g; k.fillRect(0, 0, w, h); k.strokeStyle = "rgba(127,231,220,0.18)"; k.lineWidth = 4; k.strokeRect(2, 2, w - 4, h - 4); });
const FEED_TEX = screenTex((k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0B1120"); g.addColorStop(1, "#1F4C5A"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.fillStyle = "#316879"; k.beginPath(); k.ellipse(w / 2, h + 150, 190, 180, 0, 0, 2 * Math.PI); k.fill(); k.fillStyle = "rgba(127,231,220,0.9)"; k.fillRect(0, h - 33, w, 3);
  k.fillStyle = "#F0FDFA"; k.beginPath(); k.ellipse(w / 2, 40, 9, 17, 0.5, 0, 2 * Math.PI); k.fill(); k.beginPath(); k.arc(w / 2 + 9, 24, 8, 0, 2 * Math.PI); k.fill();
  k.fillStyle = "#F2A81E"; k.beginPath(); k.arc(16, 14, 7, 0, 2 * Math.PI); k.fill(); });
const AD_TEX = screenTex((k, w, h) => { k.fillStyle = "#56667D"; k.fillRect(0, 0, w, h); txt(k, "AD", w / 2, h / 2 + 3, 64, "#DCEBEA"); });
const screens = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < WALL_COLS; c++) {
  const x = -WW / 2 + GAP + c * (TVW + GAP) + TVW / 2, y = WALL_Y0 + WH - GAP - r * (TVH + GAP) - TVH / 2;
  wall.add(box(TVW, TVH, 0.012, M.dark, x, y, 0, 0.003));
  const s = new THREE.Mesh(new THREE.PlaneGeometry(TVW - 0.006, TVH - 0.006), new THREE.MeshBasicMaterial({ map: OFF_TEX, toneMapped: false, color: "#FFFFFF" })); s.position.set(x, y, 0.0065); wall.add(s);
  screens.push({ s, r, c, rank: 0 }); }
{ const order = screens.map((o, i) => [hash(i, 41) + 0.35 * Math.abs(o.c - 4.5) / 4.5, i]).sort((a, b) => a[0] - b[0]); order.forEach(([, i], k) => { screens[i].rank = k; }); } // lights from the middle outwards, loosely
const wallGlow = glowSprite(0.9, 0);
// three date tiles at the front of the pad: OCT 9 · OCT 11 · OCT 14 (crossed, crossed, ticked)
const DATE_TEX = [9, 11, 14].map((d) => canvasTex(160, 192, (k, w, h) => { k.fillStyle = "#F0FDFA"; rr(k, 0, 0, w, h, 18); k.fillStyle = "#316879"; k.beginPath(); k.roundRect(0, 0, w, 56, [18, 18, 0, 0]); k.fill();
  txt(k, "OCT", w / 2, 31, 40, "#F0FDFA"); txt(k, String(d), w / 2, 124, 96, "#0F172A"); }));
const X_TEX = canvasTex(128, 128, (k) => { k.strokeStyle = "rgba(232,146,11,0.92)"; k.lineCap = "round"; k.lineWidth = 12; k.beginPath(); k.moveTo(24, 24); k.lineTo(104, 104); k.moveTo(104, 24); k.lineTo(24, 104); k.stroke(); });
const TICK_TEX = canvasTex(128, 128, (k) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(64, 64, 58, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#0F172A"; k.lineCap = "round"; k.lineJoin = "round"; k.lineWidth = 16; k.beginPath(); k.moveTo(36, 66); k.lineTo(56, 86); k.lineTo(94, 44); k.stroke(); });
const DATE_X = [-0.115, 0, 0.115], DATE_Z = 0.25;
const dates = DATE_X.map((x, i) => { const g = new THREE.Group(); g.position.set(x, 0.002, DATE_Z); g.rotation.x = -0.22; stage.add(g); g.add(box(0.07, 0.084, 0.008, M.white, 0, 0.042, -0.002, 0.004));
  const f = plane(0.066, 0.079, DATE_TEX[i], { transparent: false }); f.position.set(0, 0.042, 0.0025); g.add(f);
  const st = i < 2 ? plane(0.06, 0.06, X_TEX, { depthWrite: false }) : plane(0.032, 0.032, TICK_TEX, { depthWrite: false }); if (i < 2) st.position.set(0, 0.04, 0.006); else st.position.set(0.03, 0.08, 0.007); /* the tick sits on the corner so the 14 stays readable */ st.renderOrder = 7; g.add(st); g.userData.stamp = st; g.visible = false; return g; });

// --- the column: the capsule (generic rounded shell on a base, a framed open door, a step, a camera on a boom), its lines and the balloon
const CAP_Y = 1.8, STEP_Y = CAP_Y + 0.024, STEP_Z = 0.222;
const capsule = new THREE.Group(); capsule.position.y = CAP_Y; stage.add(capsule);
capsule.add(mesh(lathe([[0.0001, 0], [0.11, 0], [0.135, 0.012], [0.155, 0.05], [0.168, 0.11], [0.172, 0.18], [0.166, 0.25], [0.15, 0.31], [0.12, 0.355], [0.08, 0.385], [0.035, 0.4], [0.0001, 0.403]], 64), M.shell));
capsule.add(mesh(new THREE.TorusGeometry(0.147, 0.008, 10, 64).rotateX(HALF), M.teal, 0, 0.31, 0), mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.03, 40), M.ink, 0, -0.012, 0),
  mesh(new THREE.TorusGeometry(0.04, 0.007, 8, 32).rotateX(HALF), M.teal, 0, 0.398, 0));
const DOOR_TEX = canvasTex(192, 280, (k, w, h) => { const g = k.createRadialGradient(w / 2, h * 0.55, 10, w / 2, h * 0.55, h * 0.6); g.addColorStop(0, "#1F4C5A"); g.addColorStop(1, "#0A1322"); k.fillStyle = g; rr(k, 0, 0, w, h, 40);
  k.fillStyle = "rgba(127,231,220,0.35)"; for (let i = 0; i < 3; i++) rr(k, 30 + i * 52, 30, 28, 14, 6); });
{ const outer = new THREE.Shape(); outer.moveTo(-0.095, 0); outer.lineTo(0.095, 0); outer.lineTo(0.095, 0.22); outer.quadraticCurveTo(0.095, 0.27, 0.045, 0.27); outer.lineTo(-0.045, 0.27); outer.quadraticCurveTo(-0.095, 0.27, -0.095, 0.22); outer.closePath();
  const hole = new THREE.Path(); hole.moveTo(-0.075, 0.015); hole.lineTo(-0.075, 0.21); hole.quadraticCurveTo(-0.075, 0.25, -0.035, 0.25); hole.lineTo(0.035, 0.25); hole.quadraticCurveTo(0.075, 0.25, 0.075, 0.21); hole.lineTo(0.075, 0.015); hole.closePath(); outer.holes.push(hole);
  const fr = mesh(new THREE.ExtrudeGeometry(outer, { depth: 0.034, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 12 }), M.teal, 0, 0.03, 0.146); capsule.add(fr);
  const door = plane(0.152, 0.237, DOOR_TEX, { transparent: false }); door.position.set(0, 0.03 + 0.132, 0.162); capsule.add(door); }
capsule.add(box(0.2, 0.012, 0.11, M.teal, 0, 0.018, 0.2, 0.004), box(0.2, 0.004, 0.006, M.mint, 0, 0.026, 0.256, 0.002));
const boom = new THREE.Group(); capsule.add(boom); boom.add(rod(v3(0.15, 0.33, 0.04), v3(0.24, 0.36, 0.18), 0.004, M.slate));
const boomCam = new THREE.Group(); boomCam.position.set(0.245, 0.362, 0.19); boom.add(boomCam);
boomCam.add(box(0.03, 0.026, 0.042, M.dark, 0, 0, 0, 0.005), mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.016, 18).rotateX(HALF), M.ink, 0, 0, 0.027), mesh(new THREE.TorusGeometry(0.01, 0.0018, 8, 20), M.mint, 0, 0, 0.035));
const boomTally = mesh(new THREE.SphereGeometry(0.0045, 12, 8), new THREE.MeshBasicMaterial({ color: "#5A4A2A", toneMapped: false }), 0, 0.016, -0.012); boomCam.add(boomTally);
stage.updateMatrixWorld(true); boomCam.lookAt(v3(0, CAP_Y + 0.13, STEP_Z));
const tallyGlow = glowSprite(0.05, 0), boomGlow = glowSprite(0.05, 0);
// load lines up to the balloon (a generic onion-shaped high-altitude balloon, thin gores)
const BAL_Y = CAP_Y + 0.75;
for (const [x, z] of [[0.03, 0.03], [-0.03, 0.03], [0.03, -0.03], [-0.03, -0.03]]) stage.add(rod(v3(x, CAP_Y + 0.402, z), v3(0, BAL_Y, 0), 0.0013, M.line));
stage.add(rod(v3(0, CAP_Y + 0.405, 0), v3(0, BAL_Y + 0.01, 0), 0.0022, M.line));
const GORE_TEX = canvasTex(512, 64, (k, w, h) => { k.fillStyle = "#FFFFFF"; k.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { k.fillStyle = "rgba(100,116,139,0.4)"; k.fillRect((i * w) / 24, 0, 3, h); } });
const balloon = mesh(lathe([[0.0001, 0], [0.025, 0.02], [0.07, 0.08], [0.15, 0.2], [0.25, 0.35], [0.33, 0.5], [0.385, 0.63], [0.4, 0.73], [0.37, 0.83], [0.28, 0.91], [0.14, 0.955], [0.0001, 0.965]], 72),
  new THREE.MeshPhysicalMaterial({ color: "#E3EFEE", map: GORE_TEX, roughness: 0.42, clearcoat: 0.5 }), 0, BAL_Y, 0); balloon.castShadow = false; stage.add(balloon);

// --- the jumper: a suited figure (bell body, helmet with a dark visor, chest pack, parachute pack, simple arms); pivot at the waist
const jumper = new THREE.Group(); stage.add(jumper);
const jPivot = new THREE.Group(); jPivot.position.y = 0.1; jumper.add(jPivot);
const jBody = new THREE.Group(); jBody.position.y = -0.1; jPivot.add(jBody);
jBody.add(mesh(lathe([[0.0001, 0], [0.042, 0], [0.046, 0.008], [0.043, 0.04], [0.036, 0.09], [0.03, 0.12], [0.026, 0.135], [0.0001, 0.142]], 40), M.suit),
  mesh(new THREE.SphereGeometry(0.038, 32, 24), M.suit, 0, 0.172, 0), mesh(new THREE.SphereGeometry(0.0393, 32, 16, HALF - 1.0, 2.0, 1.1, 0.64), M.visor, 0, 0.172, 0),
  mesh(new THREE.TorusGeometry(0.025, 0.006, 8, 24).rotateX(HALF), M.teal, 0, 0.14, 0), box(0.04, 0.03, 0.014, M.teal, 0, 0.097, 0.037, 0.004), box(0.05, 0.066, 0.024, M.whiteB, 0, 0.088, -0.043, 0.007));
const arms = [-1, 1].map((sg) => { const a = new THREE.Group(); a.position.set(sg * 0.036, 0.124, 0); jBody.add(a); a.add(mesh(new THREE.CapsuleGeometry(0.0105, 0.06, 6, 12), M.suit, 0, -0.04, 0), mesh(new THREE.SphereGeometry(0.012, 12, 8), M.teal, 0, -0.078, 0)); a.userData.sg = sg; return a; });
// the shock cone (a soft white cone ahead of the helmet, opening back along the body) and the parachute (striped canopy, eight lines)
const MACH_TEX = canvasTex(4, 128, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(240,253,250,0.95)"); g.addColorStop(0.5, "rgba(127,231,220,0.35)"); g.addColorStop(1, "rgba(127,231,220,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const mach = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 40, 1, true), new THREE.MeshBasicMaterial({ map: MACH_TEX, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
mach.position.y = -0.02; mach.renderOrder = 7; mach.visible = false; jPivot.add(mach);
const CHUTE_TEX = canvasTex(512, 64, (k, w, h) => { const cols = ["#F0FDFA", "#316879", "#7FE7DC", "#316879"]; for (let i = 0; i < 16; i++) { k.fillStyle = cols[i % 4]; k.fillRect((i * w) / 16, 0, w / 16 + 1, h); } });
const chute = new THREE.Group(); chute.position.y = 0.4; jumper.add(chute); chute.visible = false;
const canopy = mesh(lathe([[0.0001, 0.075], [0.06, 0.07], [0.11, 0.052], [0.15, 0.024], [0.168, 0]], 48), new THREE.MeshStandardMaterial({ map: CHUTE_TEX, side: THREE.DoubleSide, roughness: 0.6 })); chute.add(canopy);
const chuteLines = new THREE.Group(); chute.add(chuteLines);
for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8; chuteLines.add(rod(v3(0.165 * Math.cos(a), 0, 0.165 * Math.sin(a)), v3(0.02 * Math.cos(a), -0.27, 0.02 * Math.sin(a)), 0.0011, M.line)); }

// --- a plain drink can (no logo, no text) that pops beside the capsule on "drink"
const can = new THREE.Group(); stage.add(can); can.visible = false;
can.add(mesh(lathe([[0.0001, 0], [0.03, 0], [0.036, 0.006], [0.038, 0.018], [0.038, 0.17], [0.034, 0.185], [0.03, 0.192], [0.03, 0.197], [0.0001, 0.197]], 48), M.teal),
  mesh(new THREE.CylinderGeometry(0.0386, 0.0386, 0.07, 48, 1, true), M.white, 0, 0.095, 0), mesh(new THREE.CylinderGeometry(0.0388, 0.0388, 0.008, 48, 1, true), M.mint, 0, 0.056, 0),
  mesh(new THREE.TorusGeometry(0.03, 0.0032, 8, 32).rotateX(HALF), M.metal, 0, 0.196, 0), box(0.018, 0.003, 0.011, M.metal, 0.006, 0.199, 0, 0.001));
const canGlow = glowSprite(0.3, 0);

// --- camera-facing sprites: LIVE tag, broadcast rings, chat bubbles, phones, speed streaks, gust lines, beam dashes, sparkles
const liveTag = camFace(plane(0.1, 0.0375, LIVE_TEX, { depthWrite: false })); liveTag.renderOrder = 9;
const SRING_TEX = canvasTex(256, 256, (k) => { k.strokeStyle = "rgba(127,231,220,0.95)"; k.lineWidth = 10; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.stroke(); });
const bRings = [0, 1, 2].map(() => camFace(plane(0.1, 0.1, SRING_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const shockRings = [0, 1, 2].map(() => camFace(plane(0.2, 0.2, SRING_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const CHAT_TEX = canvasTex(200, 160, (k, w, h) => { k.fillStyle = "rgba(11,17,32,0.45)"; rr(k, 8, 12, w - 12, h - 52, 40); k.fillStyle = "#F0FDFA"; rr(k, 4, 4, w - 16, h - 52, 40);
  k.beginPath(); k.moveTo(40, h - 50); k.lineTo(30, h - 10); k.lineTo(78, h - 50); k.closePath(); k.fill(); k.fillStyle = "#316879"; for (let i = 0; i < 3; i++) { k.beginPath(); k.arc(58 + i * 38, (h - 48) / 2 + 4, 12, 0, 2 * Math.PI); k.fill(); } });
const chats = Array.from({ length: 22 }, () => camFace(plane(0.05, 0.04, CHAT_TEX, { depthWrite: false })));
const PHONE_TEX = canvasTex(120, 216, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 0, 0, w, h, 20); k.fillStyle = "rgba(127,231,220,0.9)"; k.lineWidth = 4; k.strokeStyle = "rgba(127,231,220,0.7)"; k.beginPath(); k.roundRect(2, 2, w - 4, h - 4, 18); k.stroke();
  k.save(); k.beginPath(); k.roundRect(8, 14, w - 16, h - 28, 10); k.clip(); const g = k.createLinearGradient(0, 14, 0, h - 14); g.addColorStop(0, "#0B1120"); g.addColorStop(1, "#1F4C5A"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.fillStyle = "#316879"; k.beginPath(); k.ellipse(w / 2, h + 120, 150, 150, 0, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.ellipse(w / 2, 100, 10, 22, 0.4, 0, 2 * Math.PI); k.fill();
  k.beginPath(); k.arc(w / 2 + 9, 78, 10, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#F2A81E"; k.beginPath(); k.arc(24, 30, 7, 0, 2 * Math.PI); k.fill(); k.restore(); });
const phones = Array.from({ length: PHONES }, () => camFace(plane(0.04, 0.072, PHONE_TEX, { depthWrite: false })));
const STREAK_TEX = canvasTex(8, 128, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(240,253,250,0)"); g.addColorStop(0.5, "rgba(240,253,250,0.85)"); g.addColorStop(1, "rgba(240,253,250,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const streaks = Array.from({ length: 18 }, () => camFace(plane(0.004, 0.16, STREAK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const gusts = Array.from({ length: 8 }, () => camFace(plane(0.16, 0.004, STREAK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const DOT_TEX = canvasTex(64, 64, (k) => { const g = k.createRadialGradient(32, 32, 0, 32, 32, 30); g.addColorStop(0, "rgba(240,253,250,1)"); g.addColorStop(0.4, "rgba(127,231,220,0.8)"); g.addColorStop(1, "rgba(127,231,220,0)"); k.fillStyle = g; k.fillRect(0, 0, 64, 64); });
const dashes = Array.from({ length: 56 }, () => camFace(plane(0.016, 0.016, DOT_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const SPARK_TEX = canvasTex(128, 128, (k) => { k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 16 : 60; k.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); } k.closePath(); k.fill(); });
const sparks = Array.from({ length: 30 }, () => camFace(plane(0.028, 0.028, SPARK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));

// --- chip (dark pill, mint-ringed, white text; camera space, under the subject); text changes: 39 KM UP · 14 OCT 2012 · 1,357.6 KM/H · YOUTUBE RECORD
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

// ------------------------------------------------------------------ camera: the column (this episode's choreography): the camera only
// rides up and down one vertical line — the balloon capsule at the top, the ground station at the foot — and moves in or out along it,
// never sideways: frame 0 at the capsule → pull back and tilt down to the Earth → the capsule and the lines (the name) → crane down to the
// station (in-house broadcast, weather delays) → crane up to the capsule → fall with the jumper (faster than sound, the live streams) →
// crane down to the TV wall (50 countries) → pull out to the whole column for the payoff → CTA.
// Frame 0 has two art-directed candidates (A: the whole capsule with the figure on the step, the Earth's glowing horizon behind its lower
// half, under the headline; B: from the side, the figure at the edge of the step, the open drop and the horizon beyond); ?cand=B renders B for the comparison;
// the delivered video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 2.1, 1.6], [0, 2.1, 0]), B: K([-0.9, 2.15, 1.25], [-0.05, 2.08, 0.1]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const HOOK = K([0, 2.36, 2.35], [0, 1.96, 0]), HOOKb = push(HOOK, 0.97);
const NAME = K([0.04, 2.03, 1.95], [0.04, 1.95, 0]), NAMEb = push(NAME, 0.97);
const MEDIA = K([0, 0.44, 1.5], [0, 0.17, -0.05]), MEDIAb = push(MEDIA, 0.96);
const DELAY = K([0, 0.32, 1.45], [0, 0.12, 0.08]), DELAYb = push(DELAY, 0.97);
const JUMP = K([0, 2.02, 1.25], [0, 1.94, 0.1]), JUMPb = push(JUMP, 0.97);
const WALLV = K([0, 0.33, 1.45], [0, 0.19, -0.3]), WALLVb = push(WALLV, 0.97);
const PAY = K([0, 2.784, 8.9], [0, 2.784, 0]), PAYb = push(PAY, 0.985); // the whole column: balloon top ~700 px, station ~1800 px; the label sits over the sky above
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
// the jumper's feet (stage space): on the step until "jumped"; a short hop out, then a fall that speeds up and settles to a slow drift
// (the camera follows, so the speed reads from the streaks and clouds rushing past)
const FALL0 = T.jump + 0.2;
function fallPos(t) {
  if (t < T.jump) return v3(0, STEP_Y, STEP_Z);
  if (t < FALL0) { const u = (t - T.jump) / 0.2; return v3(0, STEP_Y + 0.025 * Math.sin(Math.PI * u), STEP_Z + 0.03 * u); }
  const tc = T.chute[0], u = Math.min(t, tc) - FALL0, A = 0.35, UA = 1.2, VT = 0.03, TAU = 0.9, V1 = A * UA;
  const s = (u < UA ? 0.5 * A * u * u : 0.5 * A * UA * UA + VT * (u - UA) + (V1 - VT) * TAU * (1 - Math.exp(-(u - UA) / TAU))) + 0.15 * Math.max(0, t - tc); // under the canopy: a slow descent
  return v3(0, STEP_Y - s, STEP_Z + 0.03 + 0.07 * (1 - Math.exp(-(t - FALL0) / 0.7))); }
const FOLLOW = (t) => { const p = fallPos(t); return K([0, p.y + 0.2, p.z + 1.35], [0, p.y + 0.08, p.z]); };
const CAMS = [[0, F0], [0.25, F0], [1.0, HOOK], [2.85, HOOKb], [3.45, NAME], [6.3, NAMEb], [7.2, MEDIA], [9.25, MEDIAb], [9.6, DELAY], [11.45, DELAYb], [12.45, JUMP], [13.9, JUMPb],
  [14.45, FOLLOW], [20.31, FOLLOW], [20.32, WALLV], [24.72, WALLVb], [24.725, PAY], [26.55, PAYb], [26.88, PAYb], [26.89, CTAV], [27.0, CTAV], [30, CTAV2]];
// three cuts (no camera move past the column through the caption band or the lens): to the TV wall at frame 610 ("TV stations"),
// to the whole column at frame 742 ("Be the event"), and to the CTA at frame 807 once the column has sunk
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  const ka = typeof a[1] === "function" ? a[1](t) : a[1], kb = typeof b[1] === "function" ? b[1](t) : b[1];
  return { pos: v3(...ka[0].map((v, k) => lerp(v, kb[0][k], u))), tgt: v3(...ka[1].map((v, k) => lerp(v, kb[1][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const hop = (t, t0, d) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * ((t - t0) / d)));
const wig = (t, t0, f = 28, d = 5) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));
const face = (o) => o.quaternion.copy(camera.quaternion);
const wpos = (o, x = 0, y = 0, z = 0) => stage.worldToLocal(o.localToWorld(v3(x, y, z))); // a point on an object, in stage space

// the jumper's orientation: standing → leaning out → head-down dive (belly to camera) → flat, belly to the Earth → upright under the canopy
const qE = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, "YXZ"));
const Q_STAND = qE(0, 0, 0), Q_LEAN = qE(0.5, 0, 0), Q_DIVE = qE(0.25, 0, 2.8), Q_FLAT = qE(HALF, -HALF, 0);
const POSES = [[T.jump, Q_STAND], [T.jump + 0.22, Q_LEAN], [T.jump + 0.8, Q_DIVE], [16.1, Q_DIVE], [17.0, Q_FLAT], [T.chute[0], Q_FLAT], [T.chute[1], Q_STAND]];
const _q = new THREE.Quaternion(), _qw = new THREE.Quaternion();
function jumperQ(t) { if (t <= POSES[0][0]) _q.copy(Q_STAND); else if (t >= POSES.at(-1)[0]) _q.copy(POSES.at(-1)[1]);
  else { const i = POSES.findIndex((p) => p[0] > t); const [t0, q0] = POSES[i - 1], [t1, q1] = POSES[i]; _q.slerpQuaternions(q0, q1, E.inOut(clamp((t - t0) / (t1 - t0)))); }
  const ff = win(t, T.jump + 0.8, T.chute[0], 0.4, 0.3); _qw.setFromEuler(new THREE.Euler(0.05 * pulse(t, 12.7, 0.6), 0, 0.07 * ff * Math.sin(t * 2.3))); return _q.multiply(_qw); }
const armAngle = (t) => (t < T.chute[0] ? lerp(0.18, 1.35, ramp(t, T.jump, T.jump + 0.5)) : lerp(1.35, 2.65, ramp(t, ...T.chute)));

const sparkBurst = (t, t0, c, n0, n, r = 0.08) => { for (let j = n0; j < n0 + n; j++) { const s = sparks[j], u = ramp(t, t0 + 0.03 * (j - n0), t0 + 0.03 * (j - n0) + 0.5); if (u <= 0 || u >= 1) continue;
    const a = hash(j, 1) * 2 * Math.PI; s.position.set(c.x + Math.cos(a) * r * (0.5 + 0.5 * u), c.y + 0.04 * u + 0.03 * hash(j, 2), c.z + Math.sin(a) * r * 0.4 * (0.5 + 0.5 * u));
    show(s, Math.sin(Math.PI * u) * (0.8 + 0.4 * hash(j, 3))); face(s); s.rotateZ(u * 2); } };
// caption-band guard (english-40 lesson): once the headline has cleared (0.3–0.5 s), a camera-facing particle fades out as it rises above
// y 540 px on screen, so nothing small crosses the caption band (y 280–460); frame 0 and the thumbnail are untouched
const _bp = v3(0, 0, 0);
const bandFade = (o, t) => { if (THUMB || t <= 0) return 1; const y = (1 - o.getWorldPosition(_bp).project(camera).y) * 960; return 1 - ramp(t, 0.3, 0.5) * (1 - clamp((y - 480) / 60)); };
const LIVE_AT = CANDK === "B" ? v3(-0.12, CAP_Y + 0.3, 0.3) : v3(-0.14, CAP_Y + 0.36, 0.16);
stage.updateMatrixWorld(true);
const BOOM_AT = wpos(boomCam, 0, 0, 0.03), DISH_AT = wpos(dish, 0.004, 0.07, 0), WALL_AT = v3(0, WALL_Y0 + WH + 0.03, WALL_Z + 0.03);
const EARTH_C = earthMat.color.clone();
const litScreens = (t) => (t < T.screens[0] ? 0 : Math.min(SCREENS, 1 + Math.floor(((t - T.screens[0]) / (T.screens[1] - T.screens[0])) * (SCREENS - 1) + 1e-6)));
const beamDash = (t, a, b, n0, n, on, sp) => { for (let j = 0; j < n; j++) { const s = dashes[n0 + j]; if (on < 0.01) { s.visible = false; continue; } const u = (((j / n + t * sp) % 1) + 1) % 1;
    s.position.copy(a).lerp(b, u); face(s); const bf = bandFade(s, t); show(s, (0.8 + 0.3 * Math.sin(Math.PI * u)) * (bf > 0.01 ? 1 : 0)); s.material.opacity = on * Math.min(1, Math.sin(Math.PI * u) * 4) * bf; } };

const LAB_Y = 1426; // big-label centres (y px)

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, c.tgt.y + 2.3, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, Math.max(0.05, c.tgt.y - 0.2), c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.in); stage.position.y = -3.2 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld(true);
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const d = c.pos.distanceTo(c.tgt); scene.fog.near = d + 4; scene.fog.far = d + 40; }
  const live = cl < 1 ? 1 : 0;
  sparks.forEach((s) => { s.visible = false; });
  // the Earth: the horizon glow sits on the limb for the camera's height; stars at infinity, fainter near the ground; darker under the CTA
  { const h = Math.max(0.02, c.pos.y), dip = Math.acos(R_E / (R_E + h)); atmo.position.set(c.pos.x, c.pos.y - 40 * Math.tan(dip), c.pos.z - 40);
    stars.position.copy(c.pos); stars.material.opacity = 0.15 + 0.4 * clamp((h - 0.4) / 1.0); earthMat.color.copy(EARTH_C).multiplyScalar(1 - 0.45 * ramp(t, ...T.ctaClear)); }
  clouds.forEach(face);

  // --- the capsule: the boom camera's tally is lit from frame 0 (the stream is live); broadcast rings leave it on "stream"
  const blink = THUMB || t <= 0 ? 1 : 0.7 + 0.3 * Math.cos(2 * Math.PI * Math.max(0, t - T.live) * 1.2);
  boomTally.material.color.set("#F2A81E"); boomGlow.visible = live > 0; boomGlow.material.opacity = 0.55 * blink; boomGlow.position.copy(wpos(boomTally)); boomGlow.scale.setScalar(0.06 + 0.03 * pulse(t, T.live, 0.35));
  bRings.forEach((r, i) => { const t0 = T.rings[0] + 0.3 * i, u = ramp(t, t0, t0 + 0.8, E.out), on = u > 0 && u < 1 && live; r.visible = on; if (!on) return;
    r.position.copy(BOOM_AT); face(r); r.scale.setScalar(0.4 + 1.6 * u); r.material.opacity = 0.9 * (1 - u) * bandFade(r, t); });
  { const s = Math.max(1 - ramp(t, 3.0, 3.3), win(t, 12.3, 13.95, 0.25, 0.2)) * (1 + 0.15 * pulse(t, T.live, 0.35)) * (1 + 0.45 * ramp(t, 0.25, 1.0) * (1 - ramp(t, 3, 3.3)));
    show(liveTag, s * live); if (liveTag.visible) { liveTag.position.copy(t > 6 ? v3(-0.14, CAP_Y + 0.36, 0.16) : LIVE_AT); face(liveTag); liveTag.material.opacity = bandFade(liveTag, t); } }

  // --- the jumper: on the step, the dive, the fall (+ the shock cone and a pulse "faster than sound"), the canopy
  const jp = fallPos(t); jumper.position.copy(jp); jPivot.quaternion.copy(jumperQ(t)); jumper.visible = live > 0;
  arms.forEach((a) => { a.rotation.z = a.userData.sg * armAngle(t); });
  jumper.updateMatrixWorld(true);
  const headAt = wpos(jPivot, 0, 0.14, 0), bodyAt = wpos(jPivot);
  { const m = win(t, T.mach[0], T.mach[1], 0.2, 0.35); mach.visible = m > 0.01 && live > 0; mach.material.opacity = 0.9 * m; mach.scale.set(0.7 + 0.3 * m, 0.85 + 0.15 * m + 0.05 * Math.sin(t * 40), 0.7 + 0.3 * m); }
  shockRings.forEach((r, i) => { const t0 = T.boom + 0.12 * i, u = ramp(t, t0, t0 + 0.6, E.out), on = u > 0 && u < 1 && live; r.visible = on; if (!on) return;
    r.position.copy(headAt); face(r); r.scale.setScalar(0.35 + 1.7 * u); r.material.opacity = 0.85 * (1 - u) * bandFade(r, t); });
  { const o = ramp(t, ...T.chute, E.outBack); chute.visible = o > 0.01 && live > 0; if (chute.visible) { const w = 0.15 + 0.85 * o; canopy.scale.set(w, 0.5 + 0.5 * o, w); chuteLines.scale.set(w, 1, w); chute.rotation.y = 0.3 * Math.sin(t * 0.8); } }
  if (live) sparkBurst(t, T.chute[0] + 0.12, wpos(chute, 0, 0.04, 0), 8, 8, 0.16);
  // speed streaks rushing up past the falling figure (kept off the body)
  { const on = win(t, 14.05, 20.25, 0.3, 0.3) * live; streaks.forEach((s, i) => { if (on < 0.01) { s.visible = false; return; } const yy = (t * (0.9 + 0.6 * hash(i, 52)) + hash(i, 51)) % 1;
      const sx = (hash(i, 53) < 0.5 ? -1 : 1) * (0.09 + 0.2 * hash(i, 55)); s.position.set(sx, bodyAt.y - 0.32 + 0.64 * yy, bodyAt.z + (hash(i, 54) - 0.6) * 0.3); face(s);
      const bf = bandFade(s, t); show(s, bf > 0.01 ? 1 : 0); s.material.opacity = on * Math.sin(Math.PI * yy) * 0.7 * bf; }); }
  // phones pop round the falling figure from "peak" and orbit it (one per beat of the count; illustration of the live streams)
  phones.forEach((p, i) => { const t0 = T.phones[0] + (T.phones[1] - T.phones[0]) * (i / (PHONES - 1)), k = E.outBack(ramp(t, t0, t0 + 0.25)), out = ramp(t, 19.95 + 0.004 * i, 20.25 + 0.004 * i);
    const s = k * (1 - out) * live; if (s < 0.01) { p.visible = false; return; }
    const a = i * 2.39996 + 0.35 * (t - T.phones[0]), r = 0.12 + 0.09 * hash(i, 61), h = (hash(i, 62) - 0.5) * 0.26;
    p.position.set(bodyAt.x + r * Math.cos(a), bodyAt.y + h, bodyAt.z + 0.55 * r * Math.sin(a)); face(p); const bf = bandFade(p, t); show(p, s * (bf > 0.01 ? 1 : 0)); p.material.opacity = bf; });

  // --- the can (plain, no logo) beside the capsule on "drink"; it tips its top on "Red Bull Stratos" and sinks away
  { const s = E.outBack(ramp(t, ...T.can)) * (1 - E.in(ramp(t, ...T.canOut))); show(can, s * live); if (can.visible) { can.position.set(0.27, CAP_Y + 0.02 + 0.008 * Math.sin(t * 3) - 0.1 * ramp(t, ...T.canOut, E.in), 0.2);
      can.rotation.set(0.1, 0.7 * t + 1.2, -0.1 + 0.16 * pulse(t, T.nameLab[0], 0.45)); }
    canGlow.visible = can.visible; canGlow.material.opacity = 0.35 * s; canGlow.position.set(0.27, CAP_Y + 0.12, 0.17); }
  if (live) sparkBurst(t, T.can[0] + 0.06, v3(0.27, CAP_Y + 0.14, 0.2), 0, 8, 0.1);

  // --- the station: the van's LIVE panel and the camera's tally light up on "produced"; the beam runs down the column on "live show"
  { const on = ramp(t, T.produced, T.produced + 0.15); vanLive.material.color.setScalar(0.5 + 0.5 * on + 0.3 * pulse(t, T.produced, 0.4)); tally.material.color.set(on > 0.5 ? "#F2A81E" : "#5A4A2A");
    tallyGlow.visible = on > 0.01 && live > 0; tallyGlow.material.opacity = 0.6 * on * blink; tallyGlow.position.copy(wpos(tally)); }
  { const on1 = Math.max(win(t, T.beam1[0], T.beam1[1] + 0.5, 0.15, 0.3), ramp(t, T.event[0], T.event[0] + 0.3)) * live, on2 = Math.max(win(t, T.carried, 23.4, 0.1, 0.3), ramp(t, T.event[0], T.event[0] + 0.3)) * live;
    beamDash(t, BOOM_AT, DISH_AT, 0, 36, on1, 0.55); beamDash(t, DISH_AT, WALL_AT, 36, 12, on2, 0.9); }
  // date tiles: pop on "Weather", shiver in the gust; OCT 9 and OCT 11 crossed on "delays"; OCT 14 ticked
  dates.forEach((d, i) => { const s = E.outBack(ramp(t, T.tiles[0] + 0.07 * i, T.tiles[0] + 0.07 * i + 0.28)) * (1 - ramp(t, 12.2, 12.5)); show(d, s * live); if (!d.visible) return;
    const g = 0.12 * wig(t, T.gust[0] + 0.1 + 0.08 * i, 20, 5); d.rotation.set(-0.22 + g, 0, 0.5 * g); const ts = [T.x9, T.x11, T.tick14][i];
    d.position.y = 0.002 + (i === 2 ? 0.014 * hop(t, T.tick14, 0.3) : 0); const st = d.userData.stamp, v = E.outBack(ramp(t, ts, ts + 0.22)); st.visible = v > 0.01; st.scale.setScalar(Math.max(0.001, v * (1 + 0.3 * (1 - ramp(t, ts, ts + 0.15))))); });
  if (live) sparkBurst(t, T.tick14 + 0.02, v3(DATE_X[2], 0.09, DATE_Z + 0.02), 16, 6, 0.06);
  gusts.forEach((g, i) => { const t0 = T.gust[0] + 0.06 * i, u = ramp(t, t0, t0 + 0.45, E.lin); if (u <= 0 || u >= 1 || !live) { g.visible = false; return; }
    g.position.set(-0.45 + 0.9 * u, 0.03 + 0.16 * hash(i, 81), 0.16 + 0.14 * hash(i, 82)); face(g); show(g, 1); g.material.opacity = 0.6 * Math.sin(Math.PI * u); });
  chats.forEach((b, i) => { const t0 = T.buzz[0] + (T.buzz[1] - 0.25 - T.buzz[0]) * Math.pow(i / (chats.length - 1), 0.8), k = E.outBack(ramp(t, t0, t0 + 0.22)), out = ramp(t, 11.45 + 0.01 * i, 11.7 + 0.01 * i);
    const s = k * (1 - out) * live; if (s < 0.01) { b.visible = false; return; }
    b.position.set((hash(i, 71) - 0.5) * 0.42, 0.1 + 0.11 * hash(i, 72) + 0.025 * ramp(t, t0, t0 + 1.2, E.out), -0.05 + 0.24 * hash(i, 73)); face(b);
    const bf = bandFade(b, t); show(b, s * (0.8 + 0.4 * hash(i, 74)) * (bf > 0.01 ? 1 : 0)); b.material.opacity = bf; });
  // the TV wall: powers up on "TV stations"; screens light one by one on "50 countries"; flash on "carried"; AD on "ad break"; the jump on "Be the event"
  { const pw = ramp(t, ...T.wallOn); rackEdge.material.opacity = (0.22 * pw + 0.3 * pulse(t, T.carried, 0.5) + 0.25 * pulse(t, T.event[0], 0.5)) * live;
    for (const o of screens) { const tOn = T.screens[0] + (T.screens[1] - T.screens[0]) * (o.rank / (SCREENS - 1)); let map = OFF_TEX, b = 0.55 + 0.45 * pw;
      if (t >= tOn) { map = FEED_TEX; b = 1 + 0.4 * pulse(t, tOn, 0.3) + 0.35 * pulse(t, T.carried + 0.02 * o.c, 0.4); }
      const tAd = T.ads[0] + 0.02 * o.c + 0.01 * o.r, tEv = T.event[0] + 0.025 * Math.abs(o.c - 4.5) + 0.012 * o.r;
      if (t >= tAd && t < tEv) { map = AD_TEX; b = 0.9; } if (t >= tEv) { map = FEED_TEX; b = 1.1 + 0.5 * pulse(t, tEv, 0.35); }
      if (o.s.material.map !== map) o.s.material.map = map; o.s.material.color.setScalar(b); }
    const g = (litScreens(t) / SCREENS) * (t >= T.ads[0] + 0.1 && t < T.event[0] ? 0.4 : 1); wallGlow.visible = g > 0.01 && live > 0; wallGlow.material.opacity = 0.32 * g; wallGlow.position.set(0, WALL_Y0 + WH / 2, WALL_Z + 0.06); wallGlow.scale.set(0.95, 0.45, 1); }
  if (live) sparkBurst(t, T.event[0] + 0.05, v3(0, WALL_Y0 + WH + 0.02, WALL_Z + 0.05), 22, 8, 0.3);

  // --- chip (camera space, under the subject): 39 KM UP · 14 OCT 2012 · 1,357.6 KM/H · YOUTUBE RECORD
  { let s = 0, label = "";
    for (const [w, f] of [[T.chip39, "39 KM UP"], [T.chip2012, "14 OCT 2012"], [T.mach, "1,357.6 KM/H"], [T.chipYT, "YOUTUBE RECORD"]]) {
      const v = E.outBack(ramp(t, w[0] - 0.05, w[0] + 0.22)) * (1 - E.in(ramp(t, w[1] - 0.25, w[1]))); if (v > s) { s = v; label = f; } }
    if (s > 0.002) drawChip(label); show(chip, s * live); if (chip.visible) { chip.position.copy(camAt(540, 1690, 1.0)).sub(stage.position); face(chip); } }

  // --- CTA tile (app.werbens.com logo): pops up as the column sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  { const el = $("lStreams"), n = Math.max(1, Math.min(8, 1 + Math.floor(7 * ramp(t, ...T.count, E.lin) + 1e-6))), s = n + "M+ STREAMS"; if (el.textContent !== s) el.textContent = s; }
  { const el = $("l50"), n = Math.max(1, litScreens(t)), s = n === 1 ? "1 COUNTRY" : n + " COUNTRIES"; if (el.textContent !== s) el.textContent = s; }
  const lab = (id, w, y = LAB_Y) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lName", T.nameLab, 1388); lab("lHouse", T.house, 1420); lab("lStreams", T.labStreams, 1430); lab("l50", T.lab50, 1430); lab("lEvent", T.labEvent, 618);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–41: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
