// Werbens · 30 s English-39 — "10,000 FANS / A NEW SET?" (LEGO Ideas: fans post their own set designs; a project supported by 10,000
// users becomes eligible for LEGO review (Wikipedia "Lego Ideas"; LEGO help page "What happens to my product idea after I reach 10,000
// supporters?"); in the third 2025 review period 3 of the 75 qualifying projects passed (Brickset, 14 Jul 2026); approved projects are
// further developed by LEGO set designers and released as official sets, and the fan designer earns a royalty (Wikipedia, citing LEGO's
// guidelines: 1% of net sales; Brickset interview, 23 Jun 2025: "royalty payments on all sales")), in the accepted 'Satisfying Product
// Theatre' style on the app.werbens.com dark-navy theme (context/17; live site down 2026-12-15, last verified snapshot 2026-12-14).
// Original generic studded bricks and pawns; no LEGO logo, minifigure, set, box art or packaging; no real fan designer or person.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT, THRESHOLD } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "10,000 FANS A NEW SET? 3 OF 75 ROYALTY PITCH PROVE FINAL CALL LEGO IDEAS THIRD 2025 REVIEW ? 0123456789")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL toy turntable with four
// dioramas — POST (five plinths where fan pawns put their own brick-built models), SUPPORT (a fan's house on a plinth, a crowd of small
// pawns, a signboard ♥ counter), REVIEW (a desk with 75 small qualified models, two team pawns, a scan light; 3 pass), PRODUCTION (two
// team pawns finish the house, a generic box folds up round it, royalty coins fly to the fan). Generic studded bricks drawn here (no
// LEGO logo, no minifigures, no real set, box or packaging art, no real fan designer, project or person); pawns are the series' own.
// Palette: app.werbens.com (navy / teal / mint / white / amber accent; slate for the crowd).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.5, clearcoat: 0.3 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.4, clearcoat: 0.6 }), whiteB: mat("#DCEBEA", { roughness: 0.4, clearcoat: 0.6 }),
  amber: mat("#E8920B", { roughness: 0.45, clearcoat: 0.5 }), amberD: mat("#B8670A", { roughness: 0.6, clearcoat: 0.2 }), glass: mat("#16314A", { roughness: 0.15, clearcoat: 1 }),
  coin: new THREE.MeshPhysicalMaterial({ color: "#F2A81E", metalness: 0.75, roughness: 0.3, clearcoat: 0.6 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; sp.visible = false; stage.add(sp); return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const camFace = (o) => { o.renderOrder = 8; o.visible = false; stage.add(o); return o; };

// --- the turntable: navy disc with a mint rim, a teal skirt, four faint dividers between the stations, a hub; one sector glow per station
const TR = 0.8, TT = 0.05, SR = 0.42; // table radius, top height, station distance from the centre
const table = new THREE.Group(); stage.add(table);
table.add(mesh(new THREE.CylinderGeometry(TR, TR + 0.012, TT, 128), M.dark, 0, TT / 2, 0));
table.add(mesh(new THREE.CylinderGeometry(TR + 0.014, TR + 0.02, 0.014, 128), M.teal, 0, 0.007, 0));
table.add(mesh(new THREE.TorusGeometry(TR, 0.006, 10, 128).rotateX(HALF), M.mint, 0, TT, 0));
// a central pillar (it carries the SUPPORT sign) and four low divider walls make each station a room and hide the stations behind it
const PIL_R = 0.1, PIL_H = 0.46, WALL_H = 0.24;
table.add(mesh(new THREE.CylinderGeometry(PIL_R, PIL_R + 0.006, PIL_H, 64), M.dark, 0, TT + PIL_H / 2, 0), mesh(new THREE.TorusGeometry(PIL_R + 0.002, 0.004, 8, 64).rotateX(HALF), M.mint, 0, TT + PIL_H, 0),
  mesh(new THREE.TorusGeometry(PIL_R + 0.007, 0.003, 8, 64).rotateX(HALF), M.teal, 0, TT + 0.01, 0), mesh(new THREE.CylinderGeometry(PIL_R - 0.01, PIL_R - 0.01, 0.004, 64), M.teal, 0, TT + PIL_H + 0.002, 0));
for (let k = 0; k < 4; k++) { const a = HALF / 2 + k * HALF, L = TR - 0.03 - PIL_R, w = new THREE.Group(); w.rotation.y = a; table.add(w);
  w.add(box(0.012, WALL_H, L, M.ink, 0, TT + WALL_H / 2, PIL_R + L / 2, 0.004), box(0.016, 0.006, L, M.mint, 0, TT + WALL_H, PIL_R + L / 2, 0.002)); }
const sectorGlow = [0, 1, 2, 3].map((k) => { const phi = k * HALF, g = new THREE.Mesh(new THREE.RingGeometry(0.11, TR - 0.03, 64, 1, phi - HALF - HALF / 2 + 0.03, HALF - 0.06).rotateX(-HALF),
  new THREE.MeshBasicMaterial({ color: "#7FE7DC", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); g.position.y = TT + 0.001; g.renderOrder = 3; g.visible = false; table.add(g); return g; });
// stations: local +z points out of the table (towards the camera when the station is in front)
const ST = [0, 1, 2, 3].map((k) => { const g = new THREE.Group(), phi = k * HALF; g.position.set(SR * Math.sin(phi), TT, SR * Math.cos(phi)); g.rotation.y = phi; table.add(g); return g; });
const WP = (st, x, y, z) => stage.worldToLocal(st.localToWorld(v3(x, y, z))); // station-local point → stage space (camera-facing sprites live in the stage)

// --- generic studded bricks: a model = rounded brick bodies + one instanced mesh of studs (stud pitch U, course height PH)
const U = 0.016, PH = 1.2 * U;
const STUD_G = new THREE.CylinderGeometry(0.3 * U, 0.3 * U, 0.2 * U, 16), STUD_M = new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.12 });
const BG = {}; const brickG = (w, h, d) => (BG[[w, h, d].map((v) => v.toFixed(5)).join()] ??= new RoundedBoxGeometry(w, h, d, 2, Math.min(0.0028, w / 2.4, h / 2.4, d / 2.4)));
function Model() { const g = new THREE.Group(), studs = [];
  const api = { g,
    // a brick nx × nz studs, `c` courses high (c may be fractional for plates), bottom centre at (x, y, z); studs on top unless studs=false
    brick(nx, nz, c, m, x, y, z, studs_ = true) { const w = nx * U - 0.0008, d = nz * U - 0.0008, h = c * PH - 0.0006; g.add(mesh(brickG(w, h, d), m, x, y + h / 2, z));
      if (studs_) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) studs.push([x + (i - (nx - 1) / 2) * U, y + c * PH + 0.1 * U - 0.0006, z + (j - (nz - 1) / 2) * U, m.color]); return api; },
    stud(x, y, z, m) { studs.push([x, y + 0.1 * U, z, m.color]); return api; },
    add(...o) { g.add(...o); return api; },
    done() { if (studs.length) { const im = new THREE.InstancedMesh(STUD_G, STUD_M, studs.length), m4 = new THREE.Matrix4(); im.castShadow = true; im.receiveShadow = true;
        studs.forEach(([x, y, z, c], i) => { im.setMatrixAt(i, m4.makeTranslation(x, y, z)); im.setColorAt(i, c); }); g.add(im); } return g; } };
  return api; }
// the hero model: a brick-built house (baseplate 10 × 8, three courses of walls, amber door, two windows, stepped teal roof, chimney)
function house() { const b = Model(), P0 = PH / 3; b.brick(10, 8, 1 / 3, M.teal, 0, 0, 0, false);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) if (i === 0 || i === 9 || j === 0 || j === 7) b.stud((i - 4.5) * U, P0 - 0.0006, (j - 3.5) * U, M.teal);
  for (let c = 0; c < 3; c++) { const y = P0 + c * PH, m = c % 2 ? M.whiteB : M.white, segs = c % 2 ? [[2, -3], [4, 0], [2, 3]] : [[4, -2], [4, 2]];
    for (const zz of [2.5, -2.5]) for (const [n, x] of segs) b.brick(n, 1, 1, m, x * U, y, zz * U, false);
    for (const xx of [-3.5, 3.5]) b.brick(1, 4, 1, m, xx * U, y, 0, false); }
  b.add(box(1.7 * U, 2 * PH, 0.36 * U, M.amber, 0, P0 + PH, 3 * U + 0.0012, 0.0015), box(0.3 * U, 0.3 * U, 0.2 * U, M.white, 0.45 * U, P0 + 1.05 * PH, 3.2 * U + 0.0012, 0.0008));
  for (const x of [-2.5, 2.5]) b.add(box(1.9 * U, 1.25 * PH, 0.22 * U, M.mint, x * U, P0 + 1.55 * PH, 3 * U + 0.0008, 0.0012), box(1.45 * U, 0.85 * PH, 0.3 * U, M.glass, x * U, P0 + 1.55 * PH, 3.04 * U + 0.0008, 0.001));
  // pitched roof: two teal slabs from a studded ridge brick down past the eaves; white gable triangles; amber chimney through the back slope
  const R0 = P0 + 3 * PH, RH = 3.2 * U, RL = Math.hypot(3.6 * U, RH + 0.2 * U), RA = Math.atan2(RH + 0.2 * U, 3.6 * U);
  for (const sg of [1, -1]) { const sl = box(9.8 * U, 0.7 * U, RL, M.teal, 0, R0 + RH / 2 - 0.1 * U, sg * 1.8 * U, 0.002); sl.rotation.x = sg * RA; b.add(sl); }
  { const sh = new THREE.Shape(); sh.moveTo(-3 * U, 0); sh.lineTo(3 * U, 0); sh.lineTo(0, RH); sh.closePath(); const gg = new THREE.ExtrudeGeometry(sh, { depth: 0.8 * U, bevelEnabled: false }).rotateY(HALF);
    for (const x of [-4 * U, 3.2 * U]) b.add(mesh(gg, M.whiteB, x, R0, 0)); }
  b.brick(10, 1, 0.6, M.teal, 0, R0 + RH - 0.25 * U, 0);
  b.brick(1, 1, 2.6, M.amber, 2.4 * U, R0 + 0.6 * U, -1.7 * U); return b.done(); }
// four other fan ideas (generic): a rocket, a tree, a car, a robot
function rocket() { const b = Model(); b.brick(6, 6, 1 / 3, M.slate, 0, 0, 0, false); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i === 0 || i === 5 || j === 0 || j === 5) b.stud((i - 2.5) * U, PH / 3 - 0.0006, (j - 2.5) * U, M.slate);
  const cyl = new THREE.CylinderGeometry(1.5 * U, 1.5 * U, PH - 0.0006, 32); [M.white, M.white, M.mint, M.white, M.white].forEach((m, i) => b.add(mesh(cyl, m, 0, PH / 3 + (i + 0.5) * PH, 0)));
  b.add(mesh(new THREE.ConeGeometry(1.5 * U, 2.6 * U, 32), M.amber, 0, PH / 3 + 5 * PH + 1.3 * U, 0), mesh(new THREE.SphereGeometry(0.55 * U, 16, 12), M.glass, 0, PH / 3 + 3.5 * PH, 1.42 * U));
  for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5, f = box(0.3 * U, 2.2 * PH, 1.5 * U, M.teal, Math.sin(a) * 1.9 * U, PH / 3 + 1.1 * PH, Math.cos(a) * 1.9 * U, 0.001); f.rotation.y = a; b.add(f); } return b.done(); }
function tree() { const b = Model(); b.brick(6, 6, 1 / 3, M.slate, 0, 0, 0, false); b.brick(2, 2, 2, M.amberD, 0, PH / 3, 0, false);
  b.brick(6, 6, 1, M.teal, 0, PH / 3 + 2 * PH, 0).brick(4, 4, 1, M.mint, 0, PH / 3 + 3 * PH, 0).brick(2, 2, 1, M.white, 0, PH / 3 + 4 * PH, 0); return b.done(); }
function car() { const b = Model(); b.brick(8, 4, 1, M.white, 0, 0.9 * U, 0, false); b.brick(4, 4, 1, M.mint, -0.6 * U, 0.9 * U + PH, 0); b.stud(3 * U, 0.9 * U + PH - 0.0006, -1 * U, M.white).stud(3 * U, 0.9 * U + PH - 0.0006, 1 * U, M.white);
  const wg = new THREE.CylinderGeometry(0.9 * U, 0.9 * U, 0.7 * U, 24).rotateX(HALF); for (const x of [-2.6, 2.6]) for (const z of [-2.1, 2.1]) b.add(mesh(wg, M.ink, x * U, 0.9 * U, z * U));
  for (const z of [-1.2, 1.2]) b.add(box(0.2 * U, 0.4 * U, 0.6 * U, M.amber, 4.02 * U, 0.9 * U + 0.6 * PH, z * U, 0.0006)); return b.done(); }
function robot() { const b = Model(); for (const x of [-1, 1]) b.brick(1, 2, 2, M.slate, x * U, 0, 0, false); b.brick(4, 2, 2, M.white, 0, 2 * PH, 0, false); for (const x of [-2.5, 2.5]) b.brick(1, 1, 2, M.mint, x * U, 2 * PH, 0, false);
  b.brick(2, 2, 1, M.mint, 0, 4 * PH, 0); for (const x of [-0.45, 0.45]) b.add(mesh(new THREE.SphereGeometry(0.22 * U, 12, 8), M.ink, x * U, 4.5 * PH, 1.0 * U));
  b.add(mesh(new THREE.CylinderGeometry(0.08 * U, 0.08 * U, 1.2 * U, 8), M.white, 0.5 * U, 5 * PH + 0.8 * U, 0.5 * U), mesh(new THREE.SphereGeometry(0.25 * U, 12, 8), M.amber, 0.5 * U, 5 * PH + 1.45 * U, 0.5 * U)); return b.done(); }

// --- people (generic pawns: bell body, round head, two dot eyes); team pawns (teal, mint head, white headband)
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (parent, m, head = M.white) => { const g = new THREE.Group(); parent.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031)); g.visible = false; return g; };
const teamPawn = (parent) => { const g = person(parent, M.teal, M.mint); g.add(mesh(new THREE.TorusGeometry(0.0365, 0.005, 8, 32).rotateX(HALF), M.white, 0, 0.19, 0)); return g; };

// --- camera-facing sprites: hearts (votes), a question mark, check badges, sparkles
const HEART_PATH = (k, cx, cy, s) => { k.beginPath(); k.moveTo(cx, cy + 0.36 * s); k.bezierCurveTo(cx - 0.62 * s, cy - 0.06 * s, cx - 0.42 * s, cy - 0.56 * s, cx, cy - 0.26 * s);
  k.bezierCurveTo(cx + 0.42 * s, cy - 0.56 * s, cx + 0.62 * s, cy - 0.06 * s, cx, cy + 0.36 * s); k.closePath(); };
const HEART_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.55)"; HEART_PATH(k, 132, 140, 220); k.fill(); k.fillStyle = "#7FE7DC"; HEART_PATH(k, 128, 132, 210); k.fill(); k.lineWidth = 12; k.strokeStyle = "#F0FDFA"; k.stroke(); });
const hearts = Array.from({ length: 78 }, () => camFace(plane(0.034, 0.034, HEART_TEX, { depthWrite: false })));
const flashes = Array.from({ length: 78 }, () => { const p = plane(0.05, 0.05, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });
const Q_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.5)"; k.beginPath(); k.arc(134, 136, 112, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.fill();
  k.fillStyle = "#0F172A"; k.font = '400 190px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("?", 128, 140); });
const qmark = camFace(plane(0.1, 0.1, Q_TEX, { depthWrite: false }));
const CHECK_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.5)"; k.beginPath(); k.arc(134, 136, 112, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.fill();
  k.strokeStyle = "#0F172A"; k.lineWidth = 30; k.lineCap = "round"; k.lineJoin = "round"; k.beginPath(); k.moveTo(72, 132); k.lineTo(112, 172); k.lineTo(186, 92); k.stroke(); });
const checks = [0, 1, 2].map(() => camFace(plane(0.034, 0.034, CHECK_TEX, { depthWrite: false })));
const SPARK_TEX = canvasTex(128, 128, (k) => { k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 16 : 60; k.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); } k.closePath(); k.fill(); });
const sparks = Array.from({ length: 24 }, () => camFace(plane(0.03, 0.03, SPARK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));

// --- station 0, POST: five plinths in a shallow arc, a fan pawn behind each, five fan models (the hero house in the middle)
const S0 = ST[0], POST_AT = [[-0.184, -0.01], [-0.092, 0.03], [0, 0.055], [0.092, 0.03], [0.184, -0.01]];
const plinthG = new THREE.CylinderGeometry(0.042, 0.046, 0.03, 48), plinthRing = new THREE.TorusGeometry(0.042, 0.0026, 8, 48).rotateX(HALF);
POST_AT.forEach(([x, z]) => S0.add(mesh(plinthG, M.teal, x, 0.015, z), mesh(plinthRing, M.mint, x, 0.03, z)));
const postModels = [rocket(), tree(), house(), car(), robot()].map((m, i) => { const g = new THREE.Group(); g.add(m); m.scale.setScalar(i === 2 ? 0.56 : 0.58); S0.add(g); g.visible = false; g.position.set(POST_AT[i][0], 0.03, POST_AT[i][1]); return g; });
const postFans = POST_AT.map(([x, z], i) => { const f = person(S0, i === 2 ? M.white : [M.slate, M.whiteB, M.white, M.slate, M.whiteB][i], i === 2 ? M.white : [M.whiteB, M.slate, M.white, M.white, M.slate][i]); f.userData.at = [x + (i - 2) * 0.008, z - 0.085]; return f; });
const postGlow = glowSprite(0.3, 0);

// --- station 1, SUPPORT: a plinth with the house, a crowd of small pawns round it, a signboard with a heart and the supporter count
const S1 = ST[1], PL1 = [0, 0.06];
S1.add(mesh(new THREE.CylinderGeometry(0.085, 0.09, 0.045, 64), M.teal, PL1[0], 0.0225, PL1[1]), mesh(new THREE.TorusGeometry(0.086, 0.0032, 8, 64).rotateX(HALF), M.mint, PL1[0], 0.045, PL1[1]));
const house1 = house(); house1.scale.setScalar(0.85); house1.position.set(PL1[0], 0.045, PL1[1]); S1.add(house1);
const plinthGlow = glowSprite(0.42, 0);
const BOARD_Z = PIL_R - SR + 0.012, BOARD_Y = 0.3, BOARD_W = 0.36, BOARD_H = 0.18; // mounted on the pillar's face
// the sign is a group so it can fold away while the camera moves past it (it would cross the caption band) and pop back on arrival
const boardG = new THREE.Group(); boardG.position.set(0, BOARD_Y, BOARD_Z); S1.add(boardG);
boardG.add(box(BOARD_W + 0.014, BOARD_H + 0.014, 0.014, M.ink, 0, 0, -0.01, 0.004));
const boardCv = document.createElement("canvas"); boardCv.width = 768; boardCv.height = 384; const boardK = boardCv.getContext("2d"), boardTex = new THREE.CanvasTexture(boardCv); boardTex.colorSpace = THREE.SRGBColorSpace; boardTex.anisotropy = 8;
let boardShown = -1;
function drawBoard(n) { if (n === boardShown) return; boardShown = n; const k = boardK; k.clearRect(0, 0, 768, 384); k.fillStyle = "#0F172A"; rr(k, 6, 6, 756, 372, 44); k.strokeStyle = "rgba(127,231,220,0.9)"; k.lineWidth = 10; k.beginPath(); k.roundRect(8, 8, 752, 368, 42); k.stroke();
  k.fillStyle = "#7FE7DC"; HEART_PATH(k, 150, 196, 190); k.fill(); k.fillStyle = "#F0FDFA"; k.font = '400 168px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(n.toLocaleString("en-US"), 480, 204); boardTex.needsUpdate = true; }
const board = plane(BOARD_W, BOARD_H, boardTex); board.renderOrder = 1; boardG.add(board);
const boardGlow = glowSprite(0.6, 0);
const CROWD = []; for (let ring = 0; ring < 3; ring++) { const n = 10 + ring * 3, R = 0.165 + ring * 0.062; for (let j = 0; j < n; j++) { const a = lerp(Math.PI - 0.32, 2 * Math.PI + 0.32, (j + 0.5 * (ring % 2)) / (n - 0.5)) + (hash(ring, j) - 0.5) * 0.06;
  CROWD.push({ x: PL1[0] + R * Math.cos(a), z: PL1[1] + R * Math.sin(a), ring, k: hash(j, ring + 7), a }); } }
const CN = CROWD.length;
const crowdBody = new THREE.InstancedMesh(PERSON_G, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.5 }), CN), crowdHead = new THREE.InstancedMesh(HEADP_G, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.45 }), CN);
for (const im of [crowdBody, crowdHead]) { im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.visible = false; S1.add(im); }
{ const cs = ["#56667D", "#6D7D93", "#8A97A8", "#2A6273", "#EEF9F7"], ch = ["#EEF9F7", "#DCE6E9", "#C9D4D8"]; const c = new THREE.Color();
  CROWD.forEach((p, i) => { crowdBody.setColorAt(i, c.set(cs[Math.floor(p.k * cs.length) % cs.length])); crowdHead.setColorAt(i, c.set(ch[i % ch.length])); }); }
// the hook's question: a ghost box (thin mint edges, faint faces) round the house
const GHOST = new THREE.Group(); S1.add(GHOST); GHOST.position.set(PL1[0], 0.045, PL1[1]); GHOST.visible = false;
{ const w = 0.2, h = 0.17, d = 0.17, e = 0.0032, em = new THREE.MeshBasicMaterial({ color: "#7FE7DC", toneMapped: false });
  for (const [sx, sy, sz, x, y, z] of [[w, e, e, 0, 0, d / 2], [w, e, e, 0, 0, -d / 2], [w, e, e, 0, h, d / 2], [w, e, e, 0, h, -d / 2], [e, e, d, w / 2, 0, 0], [e, e, d, -w / 2, 0, 0], [e, e, d, w / 2, h, 0], [e, e, d, -w / 2, h, 0],
    [e, h, e, w / 2, h / 2, d / 2], [e, h, e, -w / 2, h / 2, d / 2], [e, h, e, w / 2, h / 2, -d / 2], [e, h, e, -w / 2, h / 2, -d / 2]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), em); b.position.set(x, y, z); GHOST.add(b); }
  const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: "#7FE7DC", transparent: true, opacity: 0.07, depthWrite: false, toneMapped: false })); f.position.y = h / 2; f.renderOrder = 4; GHOST.add(f); }

// --- station 2, REVIEW: a desk with 75 small models (72 instanced brick stacks + 3 distinct ones that pass), two team pawns, a scan light
const S2 = ST[2], DESK_Y = 0.085, DESK_Z = 0.03, COLS = 11, ROWS = 7, PX = 0.034, PZ = 0.034;
S2.add(box(0.44, 0.014, 0.29, M.white, 0, DESK_Y - 0.007, DESK_Z, 0.004));
for (const x of [-0.2, 0.2]) for (const z of [-0.125, 0.125]) S2.add(box(0.012, DESK_Y - 0.014, 0.012, M.teal, x, (DESK_Y - 0.014) / 2, DESK_Z + z, 0.003));
const cellPos = (r, c) => [(c - (COLS - 1) / 2) * PX, DESK_Z + (r - (ROWS - 1) / 2) * PZ];
const WIN_CELLS = [[6, 5], [2, 2], [3, 8]], EMPTY_CELLS = [[0, 0], [0, 10]]; // [row, col], row 6 = front — 77 cells − 2 empty = 75 models
const MU = 0.0098, MINI = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { if ([...WIN_CELLS, ...EMPTY_CELLS].some(([a, b]) => a === r && b === c)) continue; const h = hash(r * 31 + c, 2);
  MINI.push({ r, c, nx: h > 0.62 ? 3 : 2, courses: 1 + Math.floor(hash(r, c + 40) * 3), col: ["#EEF9F7", "#45C9BC", "#2A6273", "#E8920B", "#6D7D93", "#DCEBEA"][Math.floor(hash(c, r + 9) * 6)] }); }
const MN = MINI.length; // 72
const miniBody = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.12), new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", roughness: 0.35, clearcoat: 0.8 }), MN);
const miniStud = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3 * MU, 0.3 * MU, 0.2 * MU, 12), STUD_M.clone(), MN * 6);
for (const im of [miniBody, miniStud]) { im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; S2.add(im); }
const MINI_COL = MINI.map((m) => new THREE.Color(m.col)), DIM_COL = new THREE.Color("#2B3648"), tmpC = new THREE.Color();
const winners = [house(), rocket(), robot()].map((m, i) => { const g = new THREE.Group(); m.scale.setScalar(i === 0 ? 0.22 : 0.27); g.add(m); const [x, z] = cellPos(...WIN_CELLS[i]); g.position.set(x, DESK_Y, z); S2.add(g); return g; });
const lifts = WIN_CELLS.map(([r, c]) => { const [x, z] = cellPos(r, c), l = mesh(new THREE.CylinderGeometry(0.0145, 0.0155, 1, 32), M.mint, x, DESK_Y, z); l.scale.y = 0.001; l.visible = false; S2.add(l); return l; });
const winGlow = [0, 1, 2].map(() => glowSprite(0.12, 0));
const reviewers = [-0.12, 0.12].map((x) => { const p = teamPawn(S2); p.position.set(x, 0, -0.19); p.scale.setScalar(0.8); return p; });
const scanBar = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.29).rotateX(-HALF), new THREE.MeshBasicMaterial({ map: GLOW_TEX, color: "#7FE7DC", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
scanBar.position.set(0, DESK_Y + 0.045, DESK_Z); scanBar.renderOrder = 7; scanBar.visible = false; S2.add(scanBar);
const scanLine = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.003, 0.29), new THREE.MeshBasicMaterial({ color: "#C9FBF5", toneMapped: false })); scanLine.position.set(0, DESK_Y + 0.05, DESK_Z); scanLine.visible = false; S2.add(scanLine);

// --- station 3, PRODUCTION: a work mat, the house, two team pawns, an unfolded box (four hinged panels + a lid) that folds up round
// the house, the fan pawn, royalty coins
const S3 = ST[3];
S3.add(box(0.5, 0.004, 0.5, M.ink, 0, 0.002, 0.02, 0.003));
const house3 = house(); house3.scale.setScalar(0.85); house3.position.set(0, 0.004, 0.02); S3.add(house3);
const extra1 = Model().brick(2, 1, 1, M.amber, 0, 0, 0).done(), extra2 = Model().brick(1, 2, 1, M.mint, 0, 0, 0).done(); S3.add(extra1, extra2); extra1.visible = extra2.visible = false;
const BOX_W = 0.175, BOX_H = 0.155, BOX_D = 0.15, BOX_T = 0.004;
const ART_TEX = canvasTex(512, 456, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); k.fillStyle = "#316879"; k.fillRect(0, h - 120, w, 120); k.strokeStyle = "#7FE7DC"; k.lineWidth = 14; k.strokeRect(10, 10, w - 20, h - 20);
  k.fillStyle = "#F0FDFA"; k.fillRect(150, 196, 212, 128); k.fillStyle = "#2A6273"; k.beginPath(); k.moveTo(124, 204); k.lineTo(256, 104); k.lineTo(388, 204); k.closePath(); k.fill(); k.fillStyle = "#E8920B"; k.fillRect(236, 248, 40, 76); k.fillRect(316, 120, 26, 50);
  k.fillStyle = "#7FE7DC"; k.fillRect(170, 222, 44, 34); k.fillRect(298, 222, 44, 34); HEART_PATH(k, 430, 76, 96); k.fill(); });
const BOX = new THREE.Group(); BOX.position.set(0, 0.004, 0.02); S3.add(BOX);
const panelMat = new THREE.MeshStandardMaterial({ color: "#FFFFFF", map: ART_TEX, roughness: 0.55 });
const panels = [
  { g: new THREE.Group(), geo: new THREE.BoxGeometry(BOX_W, BOX_H, BOX_T).translate(0, BOX_H / 2, 0), at: [0, 0, BOX_D / 2], axis: "x", flat: HALF, art: true },
  { g: new THREE.Group(), geo: new THREE.BoxGeometry(BOX_W, BOX_H, BOX_T).translate(0, BOX_H / 2, 0), at: [0, 0, -BOX_D / 2], axis: "x", flat: -HALF },
  { g: new THREE.Group(), geo: new THREE.BoxGeometry(BOX_T, BOX_H, BOX_D).translate(0, BOX_H / 2, 0), at: [BOX_W / 2, 0, 0], axis: "z", flat: -HALF },
  { g: new THREE.Group(), geo: new THREE.BoxGeometry(BOX_T, BOX_H, BOX_D).translate(0, BOX_H / 2, 0), at: [-BOX_W / 2, 0, 0], axis: "z", flat: HALF } ];
panels.forEach((p) => { p.g.position.set(...p.at); const mm = p.art ? [M.teal, M.teal, M.teal, M.teal, panelMat, M.teal] : M.teal; const o = new THREE.Mesh(p.geo, mm); o.castShadow = true; o.receiveShadow = true; p.g.add(o); BOX.add(p.g); });
const lid = box(BOX_W + 0.01, 0.008, BOX_D + 0.01, M.teal, 0, BOX_H + 0.004, 0, 0.003); lid.add(box(BOX_W - 0.02, 0.002, BOX_D - 0.02, M.mint, 0, 0.005, 0, 0.001)); BOX.add(lid); lid.visible = false;
const boxGlow = glowSprite(0.4, 0);
const designers = [-0.155, 0.155].map((x) => { const p = teamPawn(S3); p.position.set(x, 0.004, -0.125); return p; }); // the back corners (the box panels lie flat in a cross)
const FAN3 = [0.19, 0.16]; const fan3 = person(S3, M.white); fan3.position.set(FAN3[0], 0.004, FAN3[1]);
const COIN_G = new THREE.CylinderGeometry(0.014, 0.014, 0.004, 32);
const coins = [0, 1, 2, 3].map(() => { const c = mesh(COIN_G, M.coin); c.visible = false; S3.add(c); return c; });

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject)
const chipTex = (txt, px = 96) => { const cv = document.createElement("canvas").getContext("2d"); cv.font = `400 ${px}px "IDBK"`; const w = Math.ceil(cv.measureText(txt).width) + 110;
  return [canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
    k.fillStyle = "#F0FDFA"; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); }), w]; };
const chips = [["LEGO IDEAS", 88], ["THIRD 2025 REVIEW", 84]].map(([txt, px]) => { const [tx, w] = chipTex(txt, px), p = plane(0.042 * (w / 150), 0.042, tx); p.renderOrder = 10; p.material.depthTest = false; p.visible = false; stage.add(p); return p; });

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

// ------------------------------------------------------------------ camera: the turntable (this episode's choreography): the table
// turns to bring each station to the camera; the camera holds, pushes and cranes: frame 0 at SUPPORT → up for the 270° spin → POST →
// SUPPORT (closer on the sign for the 10,000) → REVIEW (high over the desk, closer for the pick) → PRODUCTION (then towards the fan for
// the royalty) → crane up over the whole turning table for the payoff → CTA. Frame 0 has two art-directed candidates (A: the whole
// support station, the sign big above the house and the crowd; B: low and close on the house with the sign rising behind it);
// ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.56, 1.72], [0, 0.27, 0.3]), B: K([0.28, 0.245, 0.9], [-0.008, 0.143, 0.44]) };
const FRAME0 = "B"; // B won the 160-px comparison (qa/thumbnail-phone-grid.png): one big focal point, less text
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const HOOKW = K([0, 0.52, 1.52], [0, 0.25, 0.31]), HOOKWb = push(HOOKW, 0.96); // the hook pulls back from the house to the crowd and the sign
const SPINV = K([0, 1.0, 1.85], [0, 0.04, 0.22]);
const S0V = K([0, 0.36, 1.58], [0, 0.1, 0.42]), S0Vb = push(S0V, 0.93);
const S1V = K([0, 0.6, 1.6], [0, 0.25, 0.3]), S1Vb = push(S1V, 0.95);
const S1H = K([0, 0.48, 1.34], [0, 0.275, 0.24]), S1Hb = push(S1H, 0.96);
const S2V = K([0, 0.93, 1.3], [0, 0.13, 0.42]), S2Vb = push(S2V, 0.96);
const S2P = push(S2V, 0.9, 0.01), S2Pb = push(S2P, 0.97);
const S3V = K([0, 0.44, 1.5], [0, 0.1, 0.42]), S3Vb = push(S3V, 0.95);
const S3F = K([0.07, 0.42, 1.48], [0.07, 0.1, 0.46]), S3Fb = push(S3F, 0.96);
const PAY = K([0, 2.85, 3.3], [0, 0.0, 0.02]), PAYb = push(PAY, 0.96);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.25, ...F0], [0.95, ...HOOKW], [3.2, ...HOOKWb], [3.75, ...SPINV], [4.4, ...S0V], [7.05, ...S0Vb], [7.9, ...S1V], [10.45, ...S1Vb], [11.15, ...S1H], [12.85, ...S1Hb],
  [14.1, ...S2V], [16.75, ...S2Vb], [17.35, ...S2P], [18.35, ...S2Pb], [19.3, ...S3V], [21.2, ...S3Vb], [21.75, ...S3F], [22.6, ...S3Fb], [23.75, ...PAY], [26.4, ...PAYb], [26.55, ...PAYb],
  [26.9, ...CTAV], [30, ...CTAV2]];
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
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0), YAX = v3(0, 1, 0);

// the table angle: SUPPORT in front for the hook; a 270° spin to POST; a quarter turn per station; a slow turn in the payoff; each turn
// settles with a small wobble
function tableRot(t) { let th = -HALF - 3 * HALF * E.inOut(ramp(t, ...T.spin)) - HALF * (E.inOut(ramp(t, ...T.toS1)) + E.inOut(ramp(t, ...T.toS2)) + E.inOut(ramp(t, ...T.toS3)));
  th -= 0.5 * E.inOut(ramp(t, T.payCrane[0], 26.6)); for (const k of [T.spin, T.toS1, T.toS2, T.toS3]) th += 0.022 * wig(t, k[1], 16, 5); return th; }
// the support count (story numbers): 10,000 in frame 0 and the hook; 0 while SUPPORT is away; 0 → 10,000 from "vote" to the hit
function count(t) { if (t < 4.0) return THRESHOLD; if (t < T.votes[0]) return 0; return Math.min(THRESHOLD, Math.round(THRESHOLD * Math.pow(ramp(t, T.votes[0], T.hit), 1.7))); }
// hearts: the first 6 are already in flight in frame 0, 6 more fly in the hook; the rest are the votes (8.0 → the hit)
const HT = hearts.map((_, i) => { let tl; if (i < 6) tl = -0.42 + 0.07 * i; else if (i < 12) tl = T.hookHearts[0] + 0.14 * (i - 6); else tl = T.votes[0] + (T.hit - 0.5 - T.votes[0]) * Math.pow((i - 12) / (hearts.length - 13), 0.8);
  return { tl, d: 0.5 + 0.1 * hash(i, 3), cw: (i * 7 + 3) % CN, bx: (hash(i, 4) - 0.5) * 0.22, by: (hash(i, 5) - 0.5) * 0.07, h: 0.09 + 0.06 * hash(i, 6) }; });
const crowdPop = (j) => T.crowd[0] + (T.crowd[1] - T.crowd[0]) * clamp((CROWD[j].a - (Math.PI - 0.32)) / (Math.PI + 0.64)) * 0.8 + 0.06 * CROWD[j].ring;
const POST_ORDER = [0, 4, 1, 3];
const dropT = (i) => (i === 2 ? T.heroDrop[0] : T.post[0] + 0.14 * POST_ORDER.indexOf(i));
const ROOF_TOP = (PH / 3 + 3 * PH + 3.2 * U - 0.25 * U + 0.6 * PH) * 0.85 + 0.004; // on the ridge brick
const BRICK_TO = [v3(-2.5 * U * 0.85, ROOF_TOP, 0.02), v3(3.5 * U * 0.85, (PH / 3) * 0.85 + 0.004, 3.5 * U * 0.85 + 0.02)];
const sparkBurst = (t, t0, st, c, n0, n, r = 0.08) => { for (let j = n0; j < n0 + n; j++) { const s = sparks[j], u = ramp(t, t0 + 0.03 * (j - n0), t0 + 0.03 * (j - n0) + 0.5); if (u <= 0 || u >= 1) continue;
    const a = hash(j, 1) * 2 * Math.PI, p = WP(st, c[0] + Math.cos(a) * r * (0.5 + 0.5 * u), c[1] + 0.04 * u + 0.03 * hash(j, 2), c[2] + Math.sin(a) * r * 0.5 * (0.5 + 0.5 * u));
    show(s, Math.sin(Math.PI * u) * (0.8 + 0.4 * hash(j, 3))); s.position.copy(p); s.quaternion.copy(camera.quaternion); s.rotateZ(u * 2); } };

// the sign folds before each camera move that would carry it through the caption band (the hook pull back, the crane into the spin,
// the turn to REVIEW) and pops back once the camera has arrived: on "10,000" in the hook, with 0 when SUPPORT comes round, on "prove"
function signVis(t) { const pop = (a) => E.outBack(ramp(t, a, a + 0.22)), fold = (a) => 1 - E.inOut(ramp(t, a, a + 0.14));
  if (t < T.signPulse) return fold(0.28); if (t < 3.0) return pop(T.signPulse); if (t < 7.5) return fold(3.2);
  if (t < 12.9) return pop(T.signBack); if (t < 24.0) return fold(12.95); return pop(T.pProve); }

const LAB_Y = { l375: 1426, lRoyalty: 1426, pay: 1426 }; // big-label centres (y px)

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, c.tgt.y + 2.3, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, Math.max(0.05, c.tgt.y - 0.2), c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -1.1 * cl; stage.visible = cl < 0.999;
  table.rotation.y = tableRot(t); stage.updateMatrixWorld(true);
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const d = c.pos.distanceTo(c.tgt); scene.fog.near = d + 0.5; scene.fog.far = d + 3.6; } // fog follows the camera distance (wide shots stay clear)
  const live = cl < 1 ? 1 : 0;
  sparks.forEach((s) => { s.visible = false; });

  // --- SUPPORT: sign count, crowd, hearts, ghost box + question, plinth glow
  drawBoard(count(t));
  const sv = THUMB || t <= 0 ? 1 : signVis(t);
  { const g = sv * (0.5 * (1 - ramp(t, 3.2, 3.5)) + 0.9 * win(t, T.hit, 12.9, 0.06, 0.4) + 0.5 * win(t, T.pProve, 25.4, 0.1, 0.4) + 0.35 * pulse(t, T.signPulse, 0.4));
    boardGlow.visible = g > 0.01 && live; boardGlow.material.opacity = g; boardGlow.position.copy(WP(S1, 0, BOARD_Y, BOARD_Z - 0.03)); boardGlow.scale.set(0.62, 0.36, 1);
    boardG.visible = sv > 0.002; boardG.scale.setScalar(Math.max(0.001, sv * (1 + 0.06 * pulse(t, T.hit, 0.4)))); }
  { const g = 0.55 * (1 - ramp(t, 3.2, 3.5)) + 0.8 * win(t, T.hit, 12.9, 0.1, 0.4) + 0.45 * win(t, T.pProve, 25.4, 0.1, 0.4); plinthGlow.visible = g > 0.01 && live; plinthGlow.material.opacity = g; plinthGlow.position.copy(WP(S1, PL1[0], 0.13, PL1[1] + 0.02)); }
  { const on = (t < 4.0 || t >= T.crowd[0] - 0.05) && live; crowdBody.visible = crowdHead.visible = on;
    if (on) { CROWD.forEach((p, j) => { const s = 0.42 * (t < 4.0 ? 1 : E.outBack(ramp(t, crowdPop(j), crowdPop(j) + 0.3))); let y = 0.022 * hop(t, T.crowdHop + 0.3 * clamp((p.a - 2.8) / 3.6), 0.3);
        for (const h of HT) if (h.cw === j) y += 0.016 * hop(t, h.tl - 0.12, 0.24);
        y += 0.024 * hop(t, T.hit + 0.04 + 0.2 * p.k, 0.3) + 0.02 * hop(t, T.pProve + 0.15 * p.k, 0.3);
        ps3.set(p.x, y, p.z); qq.setFromAxisAngle(YAX, faceTo(p.x, p.z, PL1[0], PL1[1])); sc3.setScalar(Math.max(0.001, s)); m4.compose(ps3, qq, sc3); crowdBody.setMatrixAt(j, m4);
        ps3.set(p.x, y + 0.172 * s, p.z); m4.compose(ps3, qq, sc3); crowdHead.setMatrixAt(j, m4); });
      crowdBody.instanceMatrix.needsUpdate = true; crowdHead.instanceMatrix.needsUpdate = true; } }
  hearts.forEach((hk, i) => { const k = HT[i], u = THUMB || t <= 0 ? ramp(0, k.tl, k.tl + k.d) : ramp(t, k.tl, k.tl + k.d), p = CROWD[k.cw];
    const visible = u > 0 && u < 1 && live && (i < 12 ? t < 3.3 : true); show(hk, visible ? 1 : 0);
    if (hk.visible) { const a = WP(S1, p.x, 0.1, p.z), b = WP(S1, k.bx, BOARD_Y + k.by, BOARD_Z + 0.012); hk.position.copy(arc(a, b, u, k.h)); hk.quaternion.copy(camera.quaternion); hk.scale.setScalar(0.85 + 0.3 * Math.sin(Math.PI * u)); }
    const f = flashes[i], fu = ramp(t, k.tl + k.d - 0.02, k.tl + k.d + 0.25); show(f, fu > 0 && fu < 1 && live && t > 0 ? 1.1 * (1 - fu) * sv : 0); if (f.visible) { f.position.copy(WP(S1, k.bx, BOARD_Y + k.by, BOARD_Z + 0.02)); f.quaternion.copy(camera.quaternion); } });
  { const s = E.outBack(ramp(t, ...T.ghost)) * (1 - E.in(ramp(t, ...T.ghostOut))); GHOST.visible = s > 0.002; GHOST.scale.setScalar(Math.max(0.001, s * (1 + 0.04 * Math.sin(t * 7))));
    const q = E.outBack(ramp(t, ...T.qmark)) * (1 - E.in(ramp(t, ...T.ghostOut))); show(qmark, q * (1 + 0.1 * wig(t, T.qmark[1], 22, 6)) * live); if (qmark.visible) { qmark.position.copy(WP(S1, PL1[0] + 0.115, 0.225 + 0.005 * Math.sin(t * 3), PL1[1] + 0.07)); qmark.quaternion.copy(camera.quaternion); } }

  // --- POST: fan pawns pop up behind the plinths; models drop onto the plinths (the house last); payoff hop on "pitch"
  postFans.forEach((f, i) => { const s = E.outBack(ramp(t, T.fans[0] + 0.06 * i, T.fans[0] + 0.06 * i + 0.3)); show(f, 0.7 * s * live);
    if (f.visible) { const [x, z] = f.userData.at; f.position.set(x, 0.02 * hop(t, dropT(i) - 0.1, 0.3) + 0.025 * hop(t, T.pPitch + 0.06 * i, 0.3), z); f.rotation.y = faceTo(x, z, POST_AT[i][0], POST_AT[i][1] + 0.2) * 0.5; } });
  postModels.forEach((g, i) => { const t0 = dropT(i), u = ramp(t, t0, t0 + 0.24); g.visible = u > 0 && live > 0; if (!g.visible) return; const sq = 0.12 * wig(t, t0 + 0.24, 24, 7);
    g.position.y = 0.03 + 0.18 * (1 - E.in(u)) + 0.02 * hop(t, T.pPitch + 0.08 * i, 0.3); g.scale.set(1 + sq, 1 - sq, 1 + sq); g.rotation.y = (1 - E.out(u)) * 0.6 * (i % 2 ? 1 : -1); });
  { const g = 0.7 * win(t, T.heroDrop[1], 7.3, 0.05, 0.5) + 0.5 * win(t, T.pPitch, 24.3, 0.1, 0.4); postGlow.visible = g > 0.01 && live; postGlow.material.opacity = g; postGlow.position.copy(WP(S0, POST_AT[2][0], 0.09, POST_AT[2][1] + 0.02)); }
  if (live) sparkBurst(t, T.designs, S0, [POST_AT[2][0], 0.1, POST_AT[2][1]], 0, 8, 0.07);

  // --- REVIEW: 72 instanced models + 3 that pass (lifts, checks, glow), scan light, team pawns
  { const dm = E.inOut(ramp(t, ...T.pick)); let si = 0;
    MINI.forEach((m, i) => { const [x, z] = cellPos(m.r, m.c), w = m.nx * MU - 0.0006, d = 2 * MU - 0.0006, h = m.courses * 1.2 * MU * (1 - 0.35 * dm), y = DESK_Y - 0.004 * dm;
      ps3.set(x, y + h / 2, z); qq.identity(); sc3.set(w, h, d); m4.compose(ps3, qq, sc3); miniBody.setMatrixAt(i, m4); miniBody.setColorAt(i, tmpC.copy(MINI_COL[i]).lerp(DIM_COL, 0.82 * dm));
      for (let a = 0; a < m.nx; a++) for (let b = 0; b < 2; b++) { ps3.set(x + (a - (m.nx - 1) / 2) * MU, y + h + 0.1 * MU, z + (b - 0.5) * MU); sc3.set(1, 1, 1); m4.compose(ps3, qq, sc3); miniStud.setMatrixAt(si, m4); miniStud.setColorAt(si, tmpC.copy(MINI_COL[i]).lerp(DIM_COL, 0.82 * dm)); si++; } });
    miniStud.count = si; for (const im of [miniBody, miniStud]) { im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; } }
  winners.forEach((g, i) => { const lh = 0.032 * E.outBack(ramp(t, T.pick[0] + 0.06 * i, T.pick[1] + 0.06 * i)), [x, z] = cellPos(...WIN_CELLS[i]);
    g.position.y = DESK_Y + lh + 0.01 * hop(t, T.passed + 0.06 * i, 0.3) + 0.01 * hop(t, T.pCall + 0.06 * i, 0.3); g.rotation.y = 0.9 * E.inOut(ramp(t, T.pick[0], T.pick[1] + 0.3)) * (i === 0 ? 0.3 : 1);
    const l = lifts[i]; l.visible = lh > 0.001; l.scale.y = Math.max(0.001, lh); l.position.y = DESK_Y + lh / 2;
    const ck = E.outBack(ramp(t, T.checks[i], T.checks[i] + 0.22)) * (1 - E.in(ramp(t, 26.3, 26.55))); show(checks[i], ck * (1 + 0.12 * wig(t, T.checks[i] + 0.22, 24, 6)) * live);
    if (checks[i].visible) { checks[i].position.copy(WP(S2, x, DESK_Y + lh + 0.072, z)); checks[i].quaternion.copy(camera.quaternion); }
    const gw = 0.55 * win(t, T.passed, 18.4, 0.08, 0.35) + 0.55 * win(t, T.pCall, 26.4, 0.08, 0.3) + 0.4 * win(t, T.checks[i], T.checks[i] + 0.6, 0.05, 0.3); winGlow[i].visible = gw > 0.01 && live; winGlow[i].material.opacity = gw; winGlow[i].position.copy(WP(S2, x, DESK_Y + lh + 0.03, z + 0.01)); });
  { const u = ramp(t, ...T.scan), o = win(t, ...T.scan, 0.15, 0.2); scanBar.visible = scanLine.visible = o > 0.01 && live > 0; scanBar.material.opacity = 0.9 * o; const x = -0.2 * Math.cos(2 * Math.PI * u); scanBar.position.x = x; scanLine.position.x = x; scanLine.scale.y = 1; }
  reviewers.forEach((p, i) => { p.visible = live > 0; p.position.y = 0.02 * hop(t, 14.97 + 0.08 * i, 0.3) + 0.025 * hop(t, T.passed + 0.1 * i, 0.3) + 0.03 * hop(t, T.pCall + 0.1 * i, 0.3);
    p.rotation.y = (i ? -0.35 : 0.35) + 0.25 * Math.sin(Math.PI * ramp(t, ...T.scan)) * (i ? 1 : -1); });

  // --- PRODUCTION: team pawns pop + hop, two bricks fly onto the house, the box folds up and the lid drops, the fan pops, royalty coins
  designers.forEach((p, i) => { const s = E.outBack(ramp(t, T.designers + 0.07 * i, T.designers + 0.07 * i + 0.3)); show(p, s * live);
    if (p.visible) { p.position.y = 0.004 + 0.02 * hop(t, (i ? T.brick2[0] : T.brick1[0]) - 0.12, 0.25) + 0.02 * hop(t, T.winners + 0.05 * i, 0.3); p.rotation.y = faceTo(i ? 0.155 : -0.155, -0.125, 0, 0.02); } });
  [extra1, extra2].forEach((b, i) => { const w = i ? T.brick2 : T.brick1, u = ramp(t, ...w, E.inOut), from = v3(i ? 0.14 : -0.14, 0.15, -0.11); b.visible = u > 0 && live > 0; if (!b.visible) return;
    b.position.copy(u < 1 ? arc(from, BRICK_TO[i], u, 0.09) : BRICK_TO[i]); const sq = 0.15 * wig(t, w[1], 24, 7); b.scale.set(0.85 * (1 + sq), 0.85 * (1 - sq), 0.85 * (1 + sq)); b.rotation.set(0, (1 - u) * 2.5, (1 - u) * 1.2); });
  if (live) { sparkBurst(t, T.winners, S3, [0, 0.13, 0.04], 8, 8, 0.09); }
  [1, 2, 3, 0].forEach((pi, j) => { const p = panels[pi], u = E.inOut(ramp(t, T.fold[0] + 0.1 * j, T.fold[0] + 0.1 * j + 0.3)), a = p.flat * (1 - u) + (u >= 1 ? 0 : 0.06 * Math.sin(Math.PI * u) * Math.sign(p.flat));
    if (p.axis === "x") p.g.rotation.set(a, 0, 0); else p.g.rotation.set(0, 0, a); });
  { const u = ramp(t, ...T.lid); lid.visible = u > 0; lid.position.y = BOX_H + 0.004 + 0.13 * (1 - E.in(u)); const sq = 0.1 * wig(t, T.lid[1], 22, 7);
    BOX.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5); BOX.position.y = 0.004 + 0.012 * hop(t, T.labRoyalty[0], 0.3);
    const g = 0.6 * win(t, T.lid[1], 22.8, 0.06, 0.4); boxGlow.visible = g > 0.01 && live; boxGlow.material.opacity = g; boxGlow.position.copy(WP(S3, 0, 0.1, 0.06)); }
  { const s = E.outBack(ramp(t, ...T.fanPop)); show(fan3, 0.85 * s * live); if (fan3.visible) { fan3.position.y = 0.004 + 0.025 * hop(t, T.labRoyalty[0], 0.3) + [0, 1, 2, 3].reduce((a, i) => a + 0.012 * hop(t, T.coins[0] + 0.24 * i + 0.38, 0.2), 0); fan3.rotation.y = faceTo(FAN3[0], FAN3[1], 0, 0.02); } }
  coins.forEach((cn, i) => { const t0 = T.coins[0] + 0.24 * i, u = ramp(t, t0, t0 + 0.42); cn.visible = u > 0 && live > 0; if (!cn.visible) return; const to = v3(FAN3[0] + 0.045, 0.004 + 0.002 + 0.0044 * i, FAN3[1] + 0.035);
    cn.position.copy(u < 1 ? arc(v3(0, BOX_H + 0.03, 0.02), to, u, 0.1) : to); cn.rotation.set(u < 1 ? u * 9 : 0, 0, u < 1 ? u * 4 : 0.2 * i); });

  // --- payoff: one station glows per word (POST on "pitch", SUPPORT on "prove", REVIEW on "final call")
  [[0, T.pPitch], [1, T.pProve], [2, T.pCall]].forEach(([k, t0]) => { const o = 0.3 * win(t, t0, 26.45, 0.15, 0.3) + 0.25 * pulse(t, t0 + 0.1, 0.45); sectorGlow[k].visible = o > 0.005 && live > 0; sectorGlow[k].material.opacity = o; });

  // --- chips (camera space, under the subject)
  [[T.chipIdeas, 7.0], [T.chipRound, 18.3]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l375", T.lab375, LAB_Y.l375); lab("lRoyalty", T.labRoyalty, LAB_Y.lRoyalty); lab("lPitch", T.labPitch, LAB_Y.pay); lab("lProve", T.labProve, LAB_Y.pay); lab("lCall", T.labCall, LAB_Y.pay);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–39: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
