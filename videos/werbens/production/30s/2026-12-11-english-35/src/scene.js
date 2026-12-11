// Werbens · 30 s English-35 — "WHY GROW THIS?" (Movember's mechanism: start clean-shaven on 1 November and grow a moustache all
// month; a new moustache gets questions, and each answer is a men's-health conversation and a reason to donate; Movember's report on
// its 2006 campaign: growers explained their new look on average twice a day, and by its count the message reached over 3 million
// people first hand — per movember.com / us.movember.com FAQ and Movember's Annual Report FY2006-2007), in the accepted 'Satisfying
// Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-11). Original generic props; no
// Movember logo, wordmark or campaign art; no real person.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT, WALK } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "WHY GROW THIS? CLEAN-SHAVEN MEN’S HEALTH TWICE A DAY 3,000,000+ MAKE IT VISIBLE OCT NOV DAY 2006 REPORT MOVEMBER’S COUNT ?! 0123456789:")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL walking-billboard set — a generic
// white ceramic bust (no real person) with a big dark moustache, on a teal plinth on a round dais; a donation jar with a heart label and
// mint heart coins; a desk flip calendar (OCT 31 → NOV 1 … NOV 30); a generic safety razor; small "pawn" people with question bubbles
// that turn into health hearts; a path of DAY tiles; a crowd that lights up. No Movember logo, wordmark, campaign art or real moustache
// style. Palette: app.werbens.com (navy / teal / mint / white); the moustache in the app's ink navy.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const TOP = 0.02; // dais surface
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  ceramic: mat("#EDF3F2", { roughness: 0.36, clearcoat: 0.7, clearcoatRoughness: 0.18 }), paper: new THREE.MeshStandardMaterial({ color: "#EDEBE3", roughness: 0.9 }),
  glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.9, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const decal = (w, h, map, o = {}) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.7, ...o })); p.receiveShadow = true; return p; };
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const SPH = new THREE.SphereGeometry(1, 48, 32);
const ellip = (m, sx, sy, sz, x, y, z) => { const o = mesh(SPH, m, x, y, z); o.scale.set(sx, sy, sz); return o; };

// --- the round dais (dark navy top with fine rings, teal edge, a mint ring that lights up in the payoff)
const DAIS_TEX = canvasTex(1024, 1024, (k, w, h) => { k.fillStyle = "#15223A"; k.fillRect(0, 0, w, h);
  for (let r = 40; r < 512; r += 26) { k.strokeStyle = `rgba(127,231,220,${0.035 + 0.03 * hash(r, 3)})`; k.lineWidth = 2; k.beginPath(); k.arc(w / 2, h / 2, r, 0, 2 * Math.PI); k.stroke(); }
  const g = k.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, 512); g.addColorStop(0, "rgba(255,255,255,0.05)"); g.addColorStop(1, "rgba(0,0,0,0.3)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const DAIS_R = 0.56;
const DAIS = new THREE.Group(); stage.add(DAIS);
{ const d = new THREE.Mesh(new THREE.CylinderGeometry(DAIS_R, DAIS_R + 0.01, TOP, 96), [M.teal, new THREE.MeshStandardMaterial({ map: DAIS_TEX, roughness: 0.85 }), M.teal]); d.position.y = TOP / 2; d.receiveShadow = true; DAIS.add(d); }
const RING_M = new THREE.MeshBasicMaterial({ color: C.mint, transparent: true, opacity: 0.3, toneMapped: false });
{ const r = new THREE.Mesh(new THREE.TorusGeometry(DAIS_R - 0.03, 0.0045, 8, 160), RING_M); r.rotation.x = HALF; r.position.y = TOP + 0.001; DAIS.add(r); }

// --- the bust: plinth + ceramic chest/neck (lathe, flattened front-to-back) + head, nose, ears, eyes, brows; the moustache on its own group
const PL_H = 0.07, HEAD_Y = 0.34, HEAD_R = [0.074, 0.094, 0.082];
const BUST = new THREE.Group(); stage.add(BUST);
const BODY = new THREE.Group(); BUST.add(BODY); // everything above the plinth (bobs and leans on the walk)
BUST.add(mesh(new THREE.CylinderGeometry(0.125, 0.135, PL_H, 64), M.teal, 0, PL_H / 2, 0));
BUST.add(mesh(new THREE.CylinderGeometry(0.1292, 0.1292, 0.008, 64), M.mint, 0, PL_H * 0.72, 0));
{ const ch = mesh(lathe([[0.0001, 0], [0.118, 0], [0.126, 0.012], [0.128, 0.05], [0.118, 0.095], [0.094, 0.125], [0.058, 0.145], [0.04, 0.158], [0.035, 0.205], [0.0001, 0.205]], 64), M.ceramic, 0, PL_H, 0);
  ch.scale.z = 0.62; BODY.add(ch); }
const HEAD = new THREE.Group(); HEAD.position.set(0, HEAD_Y, 0); BODY.add(HEAD); // head-local: centre of the head
HEAD.add(ellip(M.ceramic, ...HEAD_R, 0, 0, 0));
HEAD.add(ellip(M.ceramic, 0.012, 0.019, 0.016, 0, -0.012, 0.079)); // nose
for (const sg of [-1, 1]) HEAD.add(ellip(M.ceramic, 0.011, 0.022, 0.016, sg * 0.073, -0.002, -0.004)); // ears
for (const sg of [-1, 1]) HEAD.add(ellip(M.ink, 0.0085, 0.0095, 0.006, sg * 0.028, 0.022, 0.0712)); // eyes
const BROWS = [-1, 1].map((sg) => { const b = box(0.03, 0.0065, 0.008, M.ink, sg * 0.03, 0.052, 0.062, 0.003); b.rotation.set(0, sg * 0.38, -sg * 0.1); HEAD.add(b); return b; });
// moustache: a handlebar outline (droops a little, tips curl up), extruded, then bent round the face
function mouGeo() { const N = 36, X = 0.074, top = [], bot = [];
  for (let i = 0; i <= N; i++) { const a = i / N, yc = (a < 0.75 ? -0.009 * Math.sin((Math.PI * a) / 0.75) : 0) + 0.034 * Math.max(0, (a - 0.6) / 0.4) ** 2, th = 0.0175 * (1 - a ** 1.7) + 0.0016, notch = a < 0.12 ? 0.005 * (1 - a / 0.12) : 0;
    top.push([X * a, yc + th - notch]); bot.push([X * a, yc - th * 1.1]); }
  const pts = []; for (let i = N; i >= 0; i--) pts.push([-top[i][0], top[i][1]]); for (let i = 1; i <= N; i++) pts.push(top[i]);
  for (let i = N; i >= 0; i--) pts.push(bot[i]); for (let i = 1; i <= N; i++) pts.push([-bot[i][0], bot[i][1]]);
  const s = new THREE.Shape(); s.moveTo(...pts[0]); for (const p of pts.slice(1)) s.lineTo(...p); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.0024, bevelSegments: 3 }); g.translate(0, 0, -0.005);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) - 6 * x * x); } g.computeVertexNormals(); return g; }
// fine strands (front-face UVs are in metres: one tile = 2 cm)
const MOU_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#121A2A"; k.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const x = hash(i, 5) * w, y = hash(i, 6) * h, l = 40 + 60 * hash(i, 7);
  k.strokeStyle = `rgba(${hash(i, 8) > 0.5 ? "70,88,118" : "4,8,16"},${0.35 + 0.3 * hash(i, 9)})`; k.lineWidth = 2 + 2 * hash(i, 10); k.beginPath(); k.moveTo(x, y); k.quadraticCurveTo(x + 8, y + l / 2, x + 4 * (hash(i, 11) - 0.5) * 8, y + l); k.stroke(); } });
MOU_TEX.wrapS = MOU_TEX.wrapT = THREE.RepeatWrapping; MOU_TEX.repeat.set(50, 50);
const MOU_CLIP = new THREE.Plane(v3(-1, 0, 0), 10); // the razor's edge in world space (constant 10 = nothing clipped)
const MOU_M = new THREE.MeshStandardMaterial({ map: MOU_TEX, roughness: 0.72, clippingPlanes: [MOU_CLIP], clipShadows: true });
const MOU = new THREE.Group(); MOU.position.set(0, -0.036, 0.074); HEAD.add(MOU);
MOU.add(mesh(mouGeo(), MOU_M));
const mouGlow = glowSprite(0.3, 0); stage.add(mouGlow);

// --- the razor (generic): a vertical head with a mint edge on the leading side, a white handle angled down and toward the camera
const RAZOR = new THREE.Group(); stage.add(RAZOR);
RAZOR.add(box(0.016, 0.056, 0.014, M.teal, 0, 0, 0, 0.004), box(0.004, 0.054, 0.016, M.glowMint, -0.009, 0, 0, 0.0015));
{ const d = v3(0.45, -1, 0.35).normalize(), q = new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), d), b0 = v3(0.002, -0.026, 0);
  const h = mesh(new THREE.CylinderGeometry(0.0072, 0.0088, 0.13, 24), M.white); h.quaternion.copy(q); h.position.copy(b0).addScaledVector(d, 0.075); RAZOR.add(h);
  const c = mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.014, 24), M.mint); c.quaternion.copy(q); c.position.copy(b0).addScaledVector(d, 0.006); RAZOR.add(c); }

// --- the donation jar: glass, teal lid with a slot, a white label band with a teal heart; a pile of mint coins inside
function heartPath(k, cx, cy, s) { k.beginPath(); k.moveTo(cx, cy + 0.32 * s); k.bezierCurveTo(cx - 0.95 * s, cy - 0.28 * s, cx - 0.42 * s, cy - 0.95 * s, cx, cy - 0.45 * s);
  k.bezierCurveTo(cx + 0.42 * s, cy - 0.95 * s, cx + 0.95 * s, cy - 0.28 * s, cx, cy + 0.32 * s); k.closePath(); }
const pulseLine = (k, x0, x1, y, a, col, lw) => { k.strokeStyle = col; k.lineWidth = lw; k.lineJoin = "round"; k.lineCap = "round"; const w = x1 - x0; k.beginPath(); k.moveTo(x0, y); k.lineTo(x0 + w * 0.34, y);
  k.lineTo(x0 + w * 0.42, y - a * 0.55); k.lineTo(x0 + w * 0.52, y + a); k.lineTo(x0 + w * 0.6, y - a); k.lineTo(x0 + w * 0.67, y); k.lineTo(x1, y); k.stroke(); };
const glassMat = new THREE.MeshPhysicalMaterial({ color: "#EAF6F5", roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 2.4 });
const JAR_R = 0.052, JAR_H = 0.12;
const LABEL_TEX = canvasTex(1024, 200, (k, w, h) => { k.fillStyle = "#F4FBFA"; k.fillRect(0, 0, w, h); k.fillStyle = "#316879"; k.fillRect(0, 0, w, 12); k.fillRect(0, h - 12, w, 12);
  k.fillStyle = "#2A9D8F"; heartPath(k, w / 2, h / 2 + 6, 92); k.fill(); pulseLine(k, w / 2 - 70, w / 2 + 70, h / 2 + 2, 30, "#F4FBFA", 9); });
const JAR = new THREE.Group(); stage.add(JAR);
{ const gl = new THREE.Mesh(new THREE.CylinderGeometry(JAR_R, JAR_R * 0.97, JAR_H, 48, 1, true), glassMat); gl.position.y = JAR_H / 2; gl.renderOrder = 4; JAR.add(gl);
  JAR.add(mesh(new THREE.CylinderGeometry(JAR_R * 0.97, JAR_R * 0.97, 0.004, 48), M.dark, 0, 0.002, 0));
  JAR.add(mesh(new THREE.CylinderGeometry(JAR_R + 0.004, JAR_R + 0.004, 0.016, 48), M.teal, 0, JAR_H + 0.006, 0));
  JAR.add(box(0.036, 0.004, 0.007, M.ink, 0, JAR_H + 0.0145, 0, 0.0015));
  const lb = new THREE.Mesh(new THREE.CylinderGeometry(JAR_R + 0.0012, JAR_R + 0.0012, 0.046, 48, 1, true, -Math.PI, 2 * Math.PI), new THREE.MeshStandardMaterial({ map: LABEL_TEX, roughness: 0.7 }));
  lb.position.y = JAR_H * 0.56; lb.renderOrder = 5; JAR.add(lb); }
const PILE = mesh(new THREE.CylinderGeometry(JAR_R * 0.9, JAR_R * 0.9, 1, 40), mat(C3.mint, { roughness: 0.35, metalness: 0.2 })); JAR.add(PILE);
const jarGlow = glowSprite(0.34, 0); stage.add(jarGlow);
const COIN_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#45C9BC"; k.beginPath(); k.arc(w / 2, h / 2, 126, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#E6FBF8"; k.lineWidth = 10; k.beginPath(); k.arc(w / 2, h / 2, 104, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "#F4FBFA"; heartPath(k, w / 2, h / 2 + 8, 78); k.fill(); });
const COIN_G = new THREE.CylinderGeometry(0.02, 0.02, 0.0055, 32), COIN_MS = [mat(C3.mint, { roughness: 0.3, metalness: 0.2 }), new THREE.MeshStandardMaterial({ map: COIN_TEX, roughness: 0.4, metalness: 0.15 })];
const coins = Array.from({ length: 5 }, () => { const c = new THREE.Mesh(COIN_G, [COIN_MS[0], COIN_MS[1], COIN_MS[1]]); c.castShadow = true; stage.add(c); return c; });

// --- the desk flip calendar: teal stand, a dark board leaning back, the page (redrawn when the date changes) and a flap that flips over
const CAL_W = 0.118, CAL_H = 0.14;
const calPage = (k, w, h, mon, day) => { k.clearRect(0, 0, w, h); k.fillStyle = "#F8FAFC"; rr(k, 0, 0, w, h, 26); k.fillStyle = mon === "NOV" ? "#316879" : "#56667D"; rr(k, 0, 0, w, 110, 26); k.fillRect(0, 60, w, 50);
  k.fillStyle = "#F0FDFA"; k.font = '400 74px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(mon, w / 2, 60);
  k.fillStyle = "#0F172A"; k.font = `400 ${day > 9 ? 250 : 270}px "IDBK"`; k.fillText(String(day), w / 2, 300); };
const dynTex = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { k: cv.getContext("2d"), key: "" }; return t; };
const CAL_FACE = dynTex(360, 430), CAL_FLAP = dynTex(360, 430);
const setPage = (tx, mon, day) => { const key = mon + day; if (tx.userData.key === key) return; tx.userData.key = key; calPage(tx.userData.k, 360, 430, mon, day); tx.needsUpdate = true; };
const CAL = new THREE.Group(); stage.add(CAL);
CAL.add(box(0.14, 0.022, 0.08, M.teal, 0, 0.011, -0.006, 0.005));
const CALB = new THREE.Group(); CALB.position.set(0, 0.018, 0); CALB.rotation.x = -0.2; CAL.add(CALB);
CALB.add(box(CAL_W + 0.01, CAL_H + 0.014, 0.008, M.dark, 0, CAL_H / 2 + 0.006, -0.006, 0.003));
{ const f = decal(CAL_W, CAL_H, CAL_FACE); f.position.set(0, CAL_H / 2 + 0.006, -0.0015); CALB.add(f); }
const CAL_FLIP = new THREE.Group(); CAL_FLIP.position.set(0, CAL_H + 0.006, 0.0005); CALB.add(CAL_FLIP);
{ const f = decal(CAL_W, CAL_H, CAL_FLAP); f.position.set(0, -CAL_H / 2, 0); CAL_FLIP.add(f);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(CAL_W, CAL_H), new THREE.MeshStandardMaterial({ color: "#E9EEF0", roughness: 0.9, side: THREE.BackSide })); b.position.copy(f.position); CAL_FLIP.add(b); } // the back of a page is blank
for (const sg of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.008, 0.0022, 8, 20), M.mint); r.position.set(sg * 0.03, CAL_H + 0.007, -0.002); r.rotation.y = HALF; CALB.add(r); }

// --- speech bubbles (camera-facing planes): "?" questions, health hearts (heart + pulse line)
const glyph = (k, txt, x, y, px, col) => { k.fillStyle = col; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, x, y); };
const bubbleTex = (tail, draw) => canvasTex(600, 480, (k, w, h) => { k.fillStyle = "#F4FBFA"; rr(k, 8, 8, w - 16, 384, 90); k.beginPath(); const tx = tail < 0 ? 170 : w - 170;
  k.moveTo(tx - 52, 380); k.lineTo(tx + 52, 380); k.lineTo(tx + tail * 34, 474); k.closePath(); k.fill(); k.strokeStyle = "rgba(49,104,121,0.55)"; k.lineWidth = 6; k.beginPath(); k.roundRect(11, 11, w - 22, 378, 88); k.stroke(); draw(k, w, h); });
const Q_TEX = [bubbleTex(-1, (k) => glyph(k, "?", 300, 214, 300, "#316879")), bubbleTex(1, (k) => glyph(k, "?", 300, 214, 300, "#316879"))];
const HEART_DRAW = (k) => { k.fillStyle = "#2A9D8F"; heartPath(k, 300, 222, 190); k.fill(); pulseLine(k, 160, 440, 200, 52, "#F4FBFA", 16); };
const H_TEX = [bubbleTex(-1, HEART_DRAW), bubbleTex(1, HEART_DRAW)];
const BW = 0.15, BH = 0.12;
const bubble = (tail, scale = 1) => { const g = new THREE.Group(); stage.add(g); const i = tail < 0 ? 0 : 1, a = plane(BW * scale, BH * scale, Q_TEX[i], { depthWrite: false }), b = plane(BW * scale, BH * scale, H_TEX[i], { depthWrite: false });
  a.renderOrder = 7; b.renderOrder = 7; g.add(a, b); g.userData = { a, b }; g.visible = false; return g; };
// the bust answering: mint speech rings that open out from the moustache
const RINGS_TEX = canvasTex(256, 256, (k, w, h) => { k.strokeStyle = "rgba(127,231,220,0.95)"; k.lineWidth = 9; k.beginPath(); k.arc(w / 2, h / 2, 112, 0, 2 * Math.PI); k.stroke(); });
const rings = Array.from({ length: 5 }, () => { const p = plane(0.2, 0.2, RINGS_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 6; p.visible = false; stage.add(p); return p; });

// --- people (generic pawns: bell body, round head, two dot eyes), facing where they are told
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const P_MATS = [M.teal, M.slate, M.mint, M.white];
const person = (k) => { const g = new THREE.Group(); stage.add(g); const m = P_MATS[k % 4]; g.add(mesh(PERSON_G, m), mesh(HEADP_G, m === M.white ? M.slate : M.white, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031)); g.visible = false; return g; };
const PEOPLE_AT = [v3(-0.24, 0, -0.12), v3(0.25, 0, -0.14), v3(-0.22, 0, 0.26), v3(0.3, 0, 0.02)];
const people = PEOPLE_AT.map((p, i) => person(i)), pBubs = PEOPLE_AT.map((p) => bubble(p.x < 0 ? -1 : 1, 0.95));
const asker2 = person(2), q2Bub = bubble(1, 1.05);

// --- the walk: a path of day tiles (DAY 1 … DAY 7; blank ones either end) running away from the camera, sliding back under the bust as
// it walks towards us; two people per day, one either side of the path
const TL = 0.36, TILE_I0 = -2, TILE_N = WALK.DAYS + 4;
const tileTex = (n) => canvasTex(420, 500, (k, w, h) => { k.fillStyle = "#13203A"; rr(k, 0, 0, w, h, 30); k.strokeStyle = "rgba(127,231,220,0.55)"; k.lineWidth = 8; k.beginPath(); k.roundRect(14, 14, w - 28, h - 28, 22); k.stroke();
  if (n > 0) { k.fillStyle = "#7FE7DC"; k.font = '400 66px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("DAY", w / 2, 140); k.fillStyle = "#F0FDFA"; k.font = '400 200px "IDBK"'; k.fillText(String(n), w / 2, 310); } });
const tiles = Array.from({ length: TILE_N }, (_, j) => { const i = TILE_I0 + j, g = new THREE.Group(); stage.add(g); g.add(box(0.3, 0.016, TL - 0.016, M.dark, 0, 0.008, 0, 0.004));
  const d = decal(0.27, TL - 0.04, tileTex(i >= 0 && i < WALK.DAYS ? i + 1 : 0)); d.rotation.x = -HALF; d.position.y = 0.0165; g.add(d); g.userData.i = i; g.visible = false; return g; });
const walkers = Array.from({ length: WALK.DAYS * 2 }, (_, j) => ({ p: person(j + 1), b: bubble(j % 2 ? 1 : -1, 0.95), day: j >> 1, side: j % 2 }));

// --- the crowd (instanced pawns on a jittered grid round the path); heads swap to lit mint heads as the wave passes
const CROWD = []; for (let gx = -26; gx <= 26; gx++) for (let gz = -24; gz <= 14; gz++) { const x = gx * 0.115 + (hash(gx, gz) - 0.5) * 0.06, z = gz * 0.115 + (hash(gz, gx) - 0.5) * 0.06, r = Math.hypot(x, z);
  if (r > 3.05 || r < 0.34 || Math.abs(x) < 0.21 || z < -2.3) continue; CROWD.push({ x, z, r, s: 0.62 + 0.12 * hash(gx * 3, gz), ry: (hash(gx, gz * 7) - 0.5) * 1.2, k: (((gx * 7 + gz * 3) % 4) + 4) % 4 }); }
const CROWD_N = CROWD.length;
const CR_BODY = new THREE.InstancedMesh(lathe(PERSON_PTS, 14), new THREE.MeshStandardMaterial({ roughness: 0.5 }), CROWD_N);
const CR_HEAD = new THREE.InstancedMesh(new THREE.SphereGeometry(0.036, 12, 8), new THREE.MeshStandardMaterial({ color: "#6B7B93", roughness: 0.5 }), CROWD_N);
const CR_LIT = new THREE.InstancedMesh(new THREE.SphereGeometry(0.036, 12, 8), new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false }), CROWD_N);
{ const cols = ["#24505E", "#3E4C63", "#2A5F63", "#334058"].map((c) => new THREE.Color(c)); CROWD.forEach((c, i) => CR_BODY.setColorAt(i, cols[c.k])); }
for (const im of [CR_BODY, CR_HEAD, CR_LIT]) { im.castShadow = im !== CR_LIT; im.receiveShadow = true; im.frustumCulled = false; im.visible = false; stage.add(im); }

// --- spotlight beam for the payoff (additive cone) + a light pool on the dais
const BEAM_TEX = canvasTex(64, 256, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(127,231,220,0.0)"); g.addColorStop(0.25, "rgba(200,250,244,0.5)"); g.addColorStop(1, "rgba(200,250,244,0.9)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const BEAM = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.5, 48, 1, true), new THREE.MeshBasicMaterial({ map: BEAM_TEX, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }));
BEAM.renderOrder = 3; BEAM.visible = false; stage.add(BEAM);
const POOL = plane(0.7, 0.7, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }); POOL.rotation.x = -HALF; POOL.position.y = TOP + 0.002; POOL.renderOrder = 2; stage.add(POOL);

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject)
const chipTex = (txt, px = 96) => { const cv = document.createElement("canvas").getContext("2d"); cv.font = `400 ${px}px "IDBK"`; const w = Math.ceil(cv.measureText(txt).width) + 110;
  return [canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
    k.fillStyle = "#F0FDFA"; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); }), w]; };
const chips = [["2006 REPORT", 96], ["MOVEMBER’S COUNT", 84]].map(([txt, px]) => { const [tx, w] = chipTex(txt, px), p = plane(0.05 * (w / 150), 0.05, tx); p.renderOrder = 8; p.material.depthTest = false; p.visible = false; stage.add(p); return p; });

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

// ------------------------------------------------------------------ camera: the walking billboard (this episode's choreography): close
// on the bust and its moustache, back to the donation jar beside it → left to the desk calendar (OCT 31 → NOV 1) → in close for the
// razor → back as the calendar runs to 30 and the moustache grows → up and back as people gather with questions → hearts and coins →
// down in front for the walk towards us along the day tiles → crane high over the crowd as the wave of light spreads → down to the
// bust in the spotlight → CTA. Frame 0 has two art-directed candidates (A: frontal, bust + jar; B: close three-quarter from the left on the face);
// ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0.03, 0.5, 1.35], [0.03, 0.32, 0]), B: K([-0.24, 0.42, 0.92], [0, 0.38, 0.02]) };
const FRAME0 = "B"; // B won the 160-px comparison (qa/thumbnail-phone-grid.png): the moustache reads at twice the size
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(CAND.A, 0.92), H0b = push(CAND.A, 0.87);
const CL = K([-0.2, 0.52, 1.42], [-0.06, 0.34, 0.06]), CLb = push(CL, 0.96);
const SH = K([0.03, 0.43, 1.08], [0, 0.36, 0.02]), SHb = push(SH, 0.97);
const GR = K([-0.19, 0.51, 1.38], [-0.06, 0.34, 0.06]), GRb = push(GR, 0.95);
const AS = K([0, 0.95, 1.75], [0, 0.31, 0]), ASb = push(AS, 0.97);
const AS2 = K([0.03, 0.9, 1.68], [0.02, 0.31, 0]), AS2b = push(AS2, 0.96);
const WK = K([0, 0.85, 1.6], [0, 0.34, -0.15]), WKb = push(WK, 0.95);
const CW = K([0, 2.5, 2.6], [0, 0, -0.5]), CWb = K([0, 2.9, 2.95], [0, 0, -0.6]);
const PO = K([0.02, 0.52, 1.5], [-0.08, 0.34, 0]), POb = push(PO, 0.94);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.3, ...F0], [1.2, ...H0], [2.1, ...H0b], [3.0, ...CL], [3.95, ...CLb], [4.45, ...SH], [5.25, ...SHb], [6.0, ...GR], [7.25, ...GRb],
  [8.1, ...AS], [9.6, ...ASb], [10.5, ...AS2], [13.25, ...AS2b], [14.7, ...WK], [18.7, ...WKb], [20.25, ...CW], [22.6, ...CWb],
  [23.7, ...PO], [26.3, ...POb], [26.9, ...CTAV], [30, ...CTAV2]];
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

// ------------------------------------------------------------------ places
const JAR_AT = v3(0.17, TOP, 0.16), CAL_AT = v3(-0.2, TOP, 0.16), ASK2_AT = v3(-0.25, TOP, 0.12);
const MOU_Y = TOP + HEAD_Y - 0.036, SLOT = JAR_AT.clone().add(v3(0, JAR_H + 0.02, 0));
const WV = TL / 0.5; // walk speed: one day tile per 0.5 s
const tileZ = (i, t) => (WALK.dayT(i) - clamp(t, T.walk[0], T.walk[1])) * WV; // + = towards the camera
const W_OFF = WALK.W_DX.map((dz, s) => [dz, s ? 0.25 : -0.25]), passT = WALK.passT; // per day: one person each side of the path
const RING_T = [9.42, 9.58, 9.74, ...Array.from({ length: WALK.DAYS * 2 }, (_, j) => passT(j >> 1, j % 2) - 0.03), T.heart2[0] - 0.02];
const tmpV1 = v3(0, 0, 0), m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0);
const flipBub = (b, fl) => { const f = fl < 0.5 ? 1 - 2 * fl : 2 * fl - 1; b.scale.x *= Math.max(0.02, f); b.userData.a.visible = fl < 0.5; b.userData.b.visible = fl >= 0.5; }; // a card flip from "?" to the heart

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.7 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  const sp = ramp(t, ...T.spot, E.out) * (1 - ramp(t, T.ctaClear[0] - 0.1, T.ctaClear[0] + 0.15));
  key_.intensity = 9 - 3.5 * sp; hero.intensity = 2.6 * sp; hero.position.set(0.12, 1.7, 0.6); hero.target.position.set(0, 0.3, 0); hero.target.updateMatrixWorld(); heroC.intensity = 0;
  // the crowd shot: fog starts just behind the bust, so the far crowd and path fade into the navy before they reach the caption band
  { const fw = win(t, 18.9, 23.4, 0.8, 0.4), dB = c.pos.distanceTo(v3(0, 0.3, 0)); scene.fog.near = lerp(2.2, dB + 0.15, fw); scene.fog.far = lerp(6.0, dB + 1.8, fw); }

  // --- the dais: away for the walk and the crowd, back for the payoff; its ring lights up with the spotlight
  { const s = t < 18 ? 1 - E.in(ramp(t, 14.15, 14.5)) : E.outBack(ramp(t, 22.95, 23.35)); show(DAIS, s); RING_M.opacity = 0.3 + 0.6 * sp + 0.25 * pulse(t, T.jarGlow, 0.5); }

  // --- the bust: still on its plinth; bobs and leans forward on the walk; brows lift at the questions
  { const wk = win(t, T.walk[0], T.walk[1], 0.3, 0.3), ph = t * Math.PI * 4;
    BUST.position.set(0, TOP, 0); BUST.visible = cl < 1; BODY.position.y = 0.006 * wk * Math.abs(Math.sin(ph)); BODY.rotation.set(0.03 * wk, 0, 0.025 * wk * Math.sin(ph));
    const up = 0.006 * (pulse(t, T.twitch - 0.05, 0.5) + pulse(t, T.qs[0], 0.7) + pulse(t, T.q2[0], 0.5)); BROWS.forEach((b) => (b.position.y = 0.052 + up)); }

  // --- the moustache: twitches on "moustache"; the razor shaves it off (a clipping plane at the blade); grows back out from under the
  // nose as the calendar runs
  { const sh = ramp(t, ...T.shave, E.inOut), grown = ramp(t, T.grow[0] + 0.05, T.grow[1] + 0.1, E.out2), gs = t >= T.shave[1] ? grown : 1, w = wig(t, T.twitch);
    const ms = 0.1 + 0.9 * gs; MOU.visible = gs > 0.01 && cl < 1; MOU.scale.set(ms, ms * (1 + 0.12 * Math.abs(w)), 0.55 + 0.45 * gs); MOU.rotation.z = 0.1 * w; MOU.position.y = -0.036 + 0.003 * Math.abs(w);
    const rx = lerp(0.088, -0.082, sh); MOU_CLIP.constant = t >= T.shave[0] && t < T.shave[1] ? rx - 0.006 : 10;
    const ri = E.out(ramp(t, ...T.razorIn)), ro = E.in(ramp(t, ...T.razorOut)); RAZOR.visible = ri > 0.001 && ro < 1 && cl < 1;
    if (RAZOR.visible) { RAZOR.position.set(rx + 0.17 * (1 - ri) - 0.17 * ro, MOU_Y - 0.004 - 0.07 * (1 - ri) + 0.05 * ro, 0.093 - 7 * rx * rx + 0.12 * (1 - ri) + 0.12 * ro); RAZOR.rotation.set(0, Math.atan(12 * rx), 0.05 * Math.sin(t * 20) * (sh > 0 && sh < 1 ? 1 : 0)); }
    BUST.updateMatrixWorld(true); MOU.getWorldPosition(tmpV1);
    const g = 0.55 * pulse(t, T.twitch - 0.05, 0.55) + 0.6 * pulse(t, T.shave[1] - 0.05, 0.45) + 0.55 * pulse(t, T.grow[1] - 0.15, 0.6) + 0.5 * pulse(t, T.spot[0], 0.6);
    mouGlow.position.copy(tmpV1).add(v3(0, 0, 0.03)); mouGlow.material.opacity = g; mouGlow.visible = g > 0.01 && cl < 1; }

  // --- the donation jar: a coin drops in on "charity"; four more arc in from the people on "reason to donate"; it glows; away for the walk
  { const out = E.in(ramp(t, 13.1, 13.5)), s = 1 - out; JAR.visible = s > 0.002 && cl < 1;
    JAR.position.copy(JAR_AT).add(v3(0, 0.022 * hop(t, T.jarHop, 0.25) + 0.014 * hop(t, T.coins[1] - 0.05, 0.25) - 0.05 * out, 0)); JAR.scale.setScalar(Math.max(0.001, s));
    const fill = 0.018 + 0.008 * ramp(t, T.coin0[1] - 0.04, T.coin0[1] + 0.02) + 0.03 * ramp(t, T.coins[0] + 0.45, T.coins[1]); PILE.scale.y = fill; PILE.position.y = 0.004 + fill / 2;
    const g = 0.5 * pulse(t, T.coin0[1] - 0.05, 0.5) + 0.9 * pulse(t, T.jarGlow - 0.05, 0.6); jarGlow.position.copy(JAR.position).add(v3(0, 0.07, 0.02)); jarGlow.material.opacity = g; jarGlow.visible = g > 0.01 && JAR.visible;
    coins.forEach((cn, j) => { let u, from; if (j === 0) { u = ramp(t, ...T.coin0, E.in); from = JAR_AT.clone().add(v3(0, 0.36, 0)); } else { const t0 = T.coins[0] + (j - 1) * 0.12; u = ramp(t, t0, t0 + 0.5, E.inOut); from = PEOPLE_AT[j - 1].clone().add(v3(0, TOP + 0.24, 0)); }
      cn.visible = u > 0 && u < 1 && cl < 1; if (!cn.visible) return;
      cn.position.copy(j === 0 ? from.clone().lerp(SLOT, u) : arc(from, SLOT, u, 0.18)); cn.rotation.set(HALF, 0, j === 0 ? 0.3 : 5 * u); cn.scale.setScalar(Math.max(0.001, 1 - ramp(u, 0.86, 1))); }); }

  // --- the desk calendar: pops up on "rule" at OCT 31; flips to NOV 1 on "November"; runs to NOV 30 on "grow it all month"
  { const ci = E.outBack(ramp(t, ...T.cal)), co = E.in(ramp(t, ...T.calOut)), s = ci * (1 - co); CAL.visible = s > 0.002 && cl < 1;
    if (CAL.visible) { CAL.position.copy(CAL_AT).add(v3(0, -0.04 * co, 0)); CAL.rotation.y = 0.32; CAL.scale.setScalar(Math.max(0.001, s));
      const X = ramp(t, ...T.nov1, E.inOut) + 29 * ramp(t, ...T.grow, E.inOut), lab = (n) => (n <= 0 ? ["OCT", 31] : ["NOV", Math.min(30, n)]);
      const n = Math.floor(X + 1e-6), f = X - n, moving = f > 1e-3 && f < 0.92 && X < 30;
      setPage(CAL_FACE, ...lab(f > 1e-3 && X < 30 ? n + 1 : n)); CAL_FLIP.visible = moving; if (moving) { setPage(CAL_FLAP, ...lab(n)); CAL_FLIP.rotation.x = -1.1 * Math.PI * f; } } }

  // --- four people pop up round the bust; their questions pop on "gets questions"; each turns to a heart through "talk about men's health"
  { const out = E.in(ramp(t, ...T.peopleOut));
    people.forEach((g, i) => { const ts = T.people[0] + i * 0.12, u = E.outBack(ramp(t, ts, ts + 0.3)), s = u * (1 - out); g.visible = s > 0.002 && cl < 1; if (!g.visible) return;
      const p = PEOPLE_AT[i]; g.position.set(p.x, TOP - 0.06 * out + 0.015 * hop(t, T.qs[0] + i * 0.11, 0.25) + 0.012 * hop(t, T.hearts[i], 0.25), p.z); g.rotation.set(0, Math.atan2(-p.x, -p.z), 0); g.scale.setScalar(Math.max(0.001, s)); });
    pBubs.forEach((b, i) => { const q = T.qs[0] + i * 0.11, s = E.outBack(ramp(t, q, q + 0.26)) * (1 - out); b.visible = s > 0.002 && cl < 1; if (!b.visible) return;
      const p = PEOPLE_AT[i], sg = p.x < 0 ? -1 : 1; b.position.set(p.x - sg * 0.06, TOP + 0.3 + 0.006 * Math.sin(t * 3 + i), p.z); b.quaternion.copy(camera.quaternion); b.scale.setScalar(Math.max(0.001, s));
      flipBub(b, ramp(t, T.hearts[i] - 0.08, T.hearts[i] + 0.12)); });
    const live = RING_T.filter((r) => t >= r && t < r + 0.45); MOU.getWorldPosition(tmpV1); tmpV1.add(camera.position.clone().sub(tmpV1).normalize().multiplyScalar(0.06)); // the bust answers: rings open out from the moustache
    rings.forEach((rg, k) => { const r0 = live[k]; rg.visible = r0 !== undefined && cl < 1; if (!rg.visible) return; const u = (t - r0) / 0.45;
      rg.position.copy(tmpV1); rg.quaternion.copy(camera.quaternion); rg.scale.setScalar(0.4 + 0.75 * E.out(u)); rg.material.opacity = 0.7 * (1 - u) * Math.min(1, u * 6); }); }

  // --- the walk: day tiles slide in under the bust and scroll past (a walking billboard); two people per day ask as it passes, each
  // question turns to a heart once answered; everything sinks as the crowd takes over
  { const tin = (j) => E.outBack(ramp(t, T.tilesIn[0] + j * 0.06, T.tilesIn[0] + 0.25 + j * 0.06)), out = E.in(ramp(t, ...T.crowdOut));
    tiles.forEach((g, j) => { const s = tin(j) * (1 - out); g.visible = s > 0.002 && cl < 1; if (!g.visible) return; g.position.set(0, -0.03 * out, tileZ(g.userData.i, t)); g.scale.setScalar(Math.max(0.001, s)); });
    const wOut = E.in(ramp(t, 19.0, 19.35));
    walkers.forEach((w, j) => { const [dz, x] = W_OFF[w.side], z = tileZ(w.day, t) + dz, s = tin(w.day + 2) * (1 - wOut); w.p.visible = s > 0.002 && cl < 1;
      if (w.p.visible) { w.p.position.set(x, 0.016 + 0.012 * hop(t, passT(w.day, w.side) - 0.35, 0.25), z); w.p.rotation.set(0, Math.atan2(-x, -z), 0); w.p.scale.setScalar(Math.max(0.001, s * 0.95)); }
      const pt = passT(w.day, w.side), bs = E.outBack(ramp(t, pt - 0.35, pt - 0.12)) * (1 - E.in(ramp(t, pt + 0.4, pt + 0.6))) * (1 - wOut); w.b.visible = bs > 0.002 && cl < 1;
      if (w.b.visible) { const sg = w.side ? 1 : -1; w.b.position.set(x - sg * 0.06, 0.016 + 0.29, z); w.b.quaternion.copy(camera.quaternion); w.b.scale.setScalar(Math.max(0.001, bs)); flipBub(w.b, ramp(t, pt - 0.02, pt + 0.14)); } }); }

  // --- the crowd: pops up outward round the path; a wave of light runs out through it from "over" to "first hand"; sinks for the payoff
  { const out = E.in(ramp(t, ...T.crowdOut)), on = t > T.crowd[0] && out < 1 && cl < 1, rw = T.wave[1] - T.wave[0];
    for (const im of [CR_BODY, CR_HEAD, CR_LIT]) im.visible = on;
    if (on) { CROWD.forEach((p, i) => { const tc = T.crowd[0] + 0.95 * ((p.r - 0.34) / 2.71), u = E.outBack(ramp(t, tc, tc + 0.3)), s = Math.max(0.001, u * (1 - out)) * p.s;
        const tl = T.wave[0] + rw * ((p.r - 0.34) / 2.71), lu = E.outBack(ramp(t, tl, tl + 0.25)), y = -0.05 * out + 0.02 * hop(t, tl, 0.3) * p.s;
        qq.setFromAxisAngle(v3(0, 1, 0), p.ry); ps3.set(p.x, y, p.z); sc3.set(s, s, s); m4.compose(ps3, qq, sc3); CR_BODY.setMatrixAt(i, m4);
        ps3.set(p.x, y + 0.172 * s, p.z); const hd = Math.max(0.001, s * (1 - Math.min(1, lu))), hl = Math.max(0.001, s * lu * 1.12);
        sc3.set(hd, hd, hd); m4.compose(ps3, qq, sc3); CR_HEAD.setMatrixAt(i, m4); sc3.set(hl, hl, hl); m4.compose(ps3, qq, sc3); CR_LIT.setMatrixAt(i, m4); });
      for (const im of [CR_BODY, CR_HEAD, CR_LIT]) im.instanceMatrix.needsUpdate = true; } }

  // --- payoff: the spotlight beam and pool on "visible"; one more person asks; the question turns to a heart on "ask"
  { BEAM.visible = sp > 0.01 && cl < 1; BEAM.position.set(0, TOP + 0.75, 0); BEAM.material.opacity = 0.08 * sp; POOL.visible = BEAM.visible; POOL.material.opacity = 0.45 * sp;
    const a = E.outBack(ramp(t, ...T.asker)); show(asker2, a * (cl < 1 ? 1 : 0)); if (asker2.visible) { asker2.position.copy(ASK2_AT).add(v3(0, 0.012 * hop(t, T.q2[0], 0.25), 0)); asker2.rotation.set(0, Math.atan2(-ASK2_AT.x, -ASK2_AT.z), 0); }
    const q = E.outBack(ramp(t, ...T.q2)); q2Bub.visible = q > 0.002 && cl < 1;
    if (q2Bub.visible) { q2Bub.position.set(ASK2_AT.x + 0.065, TOP + 0.31 + 0.006 * Math.sin(t * 3), ASK2_AT.z); q2Bub.quaternion.copy(camera.quaternion); q2Bub.scale.setScalar(Math.max(0.001, q)); flipBub(q2Bub, ramp(t, ...T.heart2)); } }

  // --- 2006 REPORT / MOVEMBER'S COUNT chips (camera space, under the subject)
  [[T.chip06, T.walk[0] + 1.2], [T.chipCount, T.wave[1]]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lClean", T.labClean); lab("lHealth", T.labHealth); lab("lTwice", T.labTwice); lab("l3m", T.lab3m); lab("lVis", T.labVis);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–35: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
