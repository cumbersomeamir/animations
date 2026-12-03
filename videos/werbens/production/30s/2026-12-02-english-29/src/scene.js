// Werbens · 30 s English-29 — "WHO'S NEXT?" (the ALS Ice Bucket Challenge, 2014: each participant was soaked and named who was next;
// the named had 24 hours to take the bucket or donate; videos carried the next names; donations July 29–Aug 26 were $88.5M vs $2.6M
// in the same period a year earlier — The ALS Association's releases (PR Newswire) and Facebook's newsroom), in the accepted
// 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-02). Original props.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "WHO'S NEXT? 24 HOURS 34× BUILT-IN NEXT 2013 2014 $2.6M $88.5M JUL 29 AUG 26 0 6 12 18 Werbens")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL splash stage — one person (a
// generic pawn) under a tipped bucket with a sheet of ice water frozen a split second before impact, ice cubes and droplets, three
// nominees waiting in the dark behind; then name tags, nominee buckets, a 24-hour clock ring, a take-the-bucket / donate choice,
// public video tiles carrying the next names, two donation columns (same four weeks, a year apart) and a growing nomination tree.
// No ALS Association logo, colours or imagery, no real people or photos, no platform logos. Palette: app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), metal: mat("#64748B", { roughness: 0.35, metalness: 0.3 }),
  hero: mat("#24566A", { roughness: 0.4, clearcoat: 0.6 }), heroWet: mat("#2E7A8C", { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }),
  bucket: mat(C3.teal, { roughness: 0.28, metalness: 0.35, side: THREE.DoubleSide }), bucketIn: mat("#163445", { roughness: 0.4, side: THREE.BackSide }),
  pawnMint: mat(C3.mint, { roughness: 0.35 }), pawnWhite: mat(C3.mintw, { roughness: 0.45 }), pawnSlate: mat("#7C8BA1", { roughness: 0.45 }), pawnTeal: mat(C3.teal, { roughness: 0.4 }),
  plinth: mat(C3.ink, { roughness: 0.4, clearcoat: 0.6 }), coin: mat(C3.mint, { roughness: 0.3, metalness: 0.4 }), coinDim: mat("#3A5560", { roughness: 0.4, metalness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24, open = false) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
function makePawn(m, s = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.014 * s, 0.026 * s, 6, 16), m); b.position.y = 0.027 * s; b.castShadow = true; g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.012 * s, 24, 16), m); hd.position.y = 0.064 * s; hd.castShadow = true; g.add(hd); g.userData.head = hd; g.userData.body = b; return g; }
function makeBucket(s = 1, m = M.bucket) { const g = new THREE.Group(); const R = 0.045 * s, r = 0.036 * s, H = 0.07 * s;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, r, H, 40, 1, true), m); wall.castShadow = true; g.add(wall);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.97, r * 0.97, H * 0.98, 40, 1, true), M.bucketIn); g.add(inner);
  const base = new THREE.Mesh(new THREE.CircleGeometry(r, 40), m); base.rotation.x = HALF; base.position.y = -H / 2; g.add(base);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.003 * s, 8, 48), M.metal); rim.rotation.x = HALF; rim.position.y = H / 2; g.add(rim);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(R * 0.98, 0.0018 * s, 6, 40, Math.PI), M.metal); handle.position.y = H / 2; g.add(handle);
  g.userData.mouth = v3(0, H / 2, 0); return g; }

// --- the floor plinth (a low disc under the hero) and the dark backdrop that gives the silhouette its separation
stage.add(cyl(0.16, 0.17, 0.012, M.plinth, 0, 0.006, 0, 64));
const backGlow = glowSprite(0.9, 0.22); backGlow.position.set(0.0, 0.2, -0.55); stage.add(backGlow); // soft mint halo behind the hero
// --- hero person + bucket + frozen sheet of water
const HS = 2.3, heroP = makePawn(M.hero, HS); stage.add(heroP); const HEAD_Y = 0.064 * HS, HEAD_R = 0.012 * HS;
const BK = makeBucket(1.15); stage.add(BK); const BK_AT = v3(0.035, 0.335, -0.01); BK.position.copy(BK_AT); BK.rotation.set(1.95, 0, 0.35); // tipped forward over the head
// water sheet: a curved curtain from the bucket mouth down to just above the head (u = along the fall, v = across the width)
const SHEET_U = 26, SHEET_V = 30;
const sheetGeo = new THREE.PlaneGeometry(1, 1, SHEET_V, SHEET_U); const sheetBase = sheetGeo.attributes.position.array.slice();
const WATER_TEX = canvasTex(256, 512, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(220,255,250,0.55)"); g.addColorStop(0.7, "rgba(190,245,238,0.75)"); g.addColorStop(1, "rgba(240,255,252,0.95)"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = (i * 97.3) % w, a = 0.08 + ((i * 37) % 10) / 40; k.strokeStyle = `rgba(255,255,255,${a})`; k.lineWidth = 1 + ((i * 13) % 4); k.beginPath(); k.moveTo(x, 0); k.bezierCurveTo(x + 6, h * 0.3, x - 8, h * 0.6, x + 4, h); k.stroke(); } });
const sheetMat = new THREE.MeshPhysicalMaterial({ map: WATER_TEX, color: "#D9FFF9", transparent: true, opacity: 0.86, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide, emissive: "#7FE7DC", emissiveIntensity: 0.22, depthWrite: false });
const sheet = new THREE.Mesh(sheetGeo, sheetMat); sheet.renderOrder = 4; stage.add(sheet);
// shape: u 0 → 1 = mouth → leading edge (frozen just above the head at frame 0); the edge breaks into fingers
function shapeSheet(drop = 0, spread = 1) { const p = sheetGeo.attributes.position.array; const mouth = BK.localToWorld(BK.userData.mouth.clone());
  for (let i = 0; i < p.length; i += 3) { const v = sheetBase[i] * 2, u = 0.5 - sheetBase[i + 1]; // v −1..1, u 0..1
    const fing = (0.009 * Math.sin(v * 7.3 + 0.4) + 0.0045 * Math.sin(v * 15.7 + 1.1)) * u * u * u, wid = (0.036 + 0.06 * u) * spread; // soft liquid waves on the leading edge
    p[i] = mouth.x - 0.005 * u + v * wid; p[i + 1] = mouth.y - 0.01 - (0.135 + drop) * u + fing - 0.008 * v * v * u; p[i + 2] = mouth.z + 0.045 * u - 0.032 * u * u + 0.012 * Math.cos(v * 1.6) * u; }
  sheetGeo.attributes.position.needsUpdate = true; sheetGeo.computeVertexNormals(); }
// ice cubes caught in the sheet and droplets around its edges
const ICE = new THREE.MeshPhysicalMaterial({ color: "#E8FFFC", transparent: true, opacity: 0.78, roughness: 0.04, clearcoat: 1, emissive: "#BFF5EE", emissiveIntensity: 0.25 });
const cubes = [[-0.03, 0.55, 0.012], [0.035, 0.4, 0.011], [0.0, 0.78, 0.013], [-0.06, 0.88, 0.009], [0.065, 0.83, 0.01], [0.015, 0.25, 0.009]].map(([vx, u, s], i) => { const c = box(s, s, s, ICE, 0, 0, 0, s * 0.25); c.userData = { vx, u, rot: v3(0.6 + i, 1.1 * i, 0.3 * i) }; c.renderOrder = 5; stage.add(c); return c; });
const NDROP = 90, drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0034, 10, 8), new THREE.MeshPhysicalMaterial({ color: "#E6FFFB", roughness: 0.05, clearcoat: 1, emissive: "#9FEDE4", emissiveIntensity: 0.35, transparent: true, opacity: 0.9 }), NDROP); drops.renderOrder = 5; stage.add(drops);
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }; // deterministic, uncorrelated per-drop values
const DROP = []; for (let i = 0; i < NDROP; i++) { const a = hash(i, 1) * Math.PI * 2, r = 0.3 + 0.7 * hash(i, 2); DROP.push({ a, r, s: 0.6 + 0.8 * hash(i, 3), v: v3(Math.cos(a) * (0.12 + 0.42 * r), 0.15 + 0.55 * hash(i, 4), Math.sin(a) * (0.1 + 0.35 * r)) }); }
const fgDrops = [[-0.085, 0.24, 0.38, 0.06], [0.11, 0.14, 0.34, 0.05], [0.07, 0.31, 0.42, 0.035]].map(([x, y, z, s]) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, opacity: 0.35, color: "#DFFFFA" })); sp.position.set(x, y, z); sp.scale.setScalar(s); sp.renderOrder = 8; stage.add(sp); return sp; }); // out-of-focus droplets near the lens (depth)
const splashRing = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.062, 64), new THREE.MeshBasicMaterial({ color: C.mintw, toneMapped: false, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); splashRing.rotation.x = -HALF; splashRing.position.y = 0.014; stage.add(splashRing);
const crown = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.6, 1, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: "#DFFFFA", transparent: true, opacity: 0, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, emissive: "#7FE7DC", emissiveIntensity: 0.25, depthWrite: false })); crown.renderOrder = 5; stage.add(crown);
const flash = glowSprite(0.35, 0); stage.add(flash);
const puddle = new THREE.Mesh(new THREE.CircleGeometry(0.11, 48), new THREE.MeshPhysicalMaterial({ color: "#2A6273", roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0 })); puddle.rotation.x = -HALF; puddle.position.y = 0.0125; stage.add(puddle);

// --- nominees: three people waiting in the dark behind (frame 0), later named; each gets a tag, a bucket and a 24-hour ring
const NOM_AT = [v3(-0.26, 0, -0.42), v3(0.02, 0, -0.62), v3(0.3, 0, -0.44)];
const noms = NOM_AT.map((p, i) => { const n = makePawn([M.pawnWhite, M.pawnSlate, M.pawnTeal][i], 1.7); n.position.copy(p); stage.add(n); n.add(cyl(0.05, 0.055, 0.008, M.plinth, 0, 0.004, 0, 40)); return n; });
const qGlow = NOM_AT.map((p) => { const g = glowSprite(0.12, 0); g.position.copy(p).add(v3(0, 0.2, 0)); stage.add(g); return g; });
const QMARK_TEX = canvasTex(128, 128, (k, w) => { k.fillStyle = "#7FE7DC"; k.font = "700 110px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("?", w / 2, w / 2 + 6); });
const qMarks = NOM_AT.map((p) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: QMARK_TEX, transparent: true, depthWrite: false, opacity: 0 })); s.position.copy(p).add(v3(0, 0.2, 0)); s.scale.setScalar(0.06); s.renderOrder = 7; stage.add(s); return s; });
const TAG_TEX = [0, 1, 2].map((i) => canvasTex(256, 96, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.roundRect(0, 0, w, h, 22); k.fill(); k.fillStyle = ["#7FE7DC", "#316879", "#5CE0D2"][i]; k.beginPath(); k.arc(48, 48, 30, 0, Math.PI * 2); k.fill();
  k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(48, 40, 10, 0, Math.PI * 2); k.fill(); k.beginPath(); k.ellipse(48, 66, 17, 11, 0, Math.PI, 0); k.fill(); k.fillStyle = "#0F172A"; k.beginPath(); k.roundRect(92, 30, 120 - i * 18, 16, 8); k.fill(); k.fillStyle = "#94A3B8"; k.beginPath(); k.roundRect(92, 56, 140, 12, 6); k.fill(); }));
const tags = TAG_TEX.map((map) => { const g = new THREE.Group(); g.add(box(0.085, 0.032, 0.004, M.ink, 0, 0, -0.0025, 0.004)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.083, 0.031), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true })); g.add(f); stage.add(g); return g; });
const nomBuckets = NOM_AT.map((p) => { const b = makeBucket(0.62); b.position.copy(p).add(v3(0.0, 0.25, 0)); b.rotation.set(Math.PI, 0, 0); stage.add(b); return b; });
// 24-hour ring (around nominee 0): a dial of 24 ticks with a sweeping arc
const RING_AT = NOM_AT[0].clone().add(v3(0, 0.075, 0.0));
const ringG = new THREE.Group(); ringG.position.copy(RING_AT); stage.add(ringG);
const ringBase = new THREE.Mesh(new THREE.RingGeometry(0.105, 0.112, 96), new THREE.MeshBasicMaterial({ color: "#2A3B55", toneMapped: false, transparent: true, side: THREE.DoubleSide })); ringG.add(ringBase);
for (let h = 0; h < 24; h++) { const a = HALF - (h / 24) * Math.PI * 2, tk = new THREE.Mesh(new THREE.PlaneGeometry(h % 6 ? 0.003 : 0.005, h % 6 ? 0.01 : 0.016), new THREE.MeshBasicMaterial({ color: h % 6 ? "#5B6B82" : C.mintw, toneMapped: false, side: THREE.DoubleSide })); tk.position.set(0.123 * Math.cos(a), 0.123 * Math.sin(a), 0); tk.rotation.z = a - HALF; ringG.add(tk); }
const sweepMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.95, side: THREE.DoubleSide }); const sweep = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.117, 96, 1, HALF, 0.0001), sweepMat); sweep.position.z = 0.001; ringG.add(sweep);
// the choice: take the bucket (left pedestal) or donate (right pedestal with a jar and a coin)
const CH_L = NOM_AT[0].clone().add(v3(-0.125, 0, 0.13)), CH_R = NOM_AT[0].clone().add(v3(0.125, 0, 0.13));
const pedL = new THREE.Group(); pedL.position.copy(CH_L); stage.add(pedL); pedL.add(box(0.09, 0.05, 0.09, M.plinth, 0, 0.025, 0, 0.006)); const choiceBucket = makeBucket(0.7); choiceBucket.position.set(0, 0.075, 0); pedL.add(choiceBucket);
const pedR = new THREE.Group(); pedR.position.copy(CH_R); stage.add(pedR); pedR.add(box(0.09, 0.05, 0.09, M.plinth, 0, 0.025, 0, 0.006));
const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: "#CFF7F2", transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide })); jar.position.set(0, 0.08, 0); pedR.add(jar);
pedR.add(cyl(0.031, 0.031, 0.004, M.metal, 0, 0.111, 0, 32)); const slot = box(0.022, 0.002, 0.005, M.ink, 0, 0.1135, 0, 0.001); pedR.add(slot);
const coinJ = cyl(0.012, 0.012, 0.003, M.coin, 0, 0.16, 0, 28); coinJ.rotation.x = HALF; pedR.add(coinJ);
const choiceGlow = [glowSprite(0.2, 0), glowSprite(0.2, 0)]; choiceGlow[0].position.copy(CH_L).add(v3(0, 0.09, 0)); choiceGlow[1].position.copy(CH_R).add(v3(0, 0.09, 0)); stage.add(...choiceGlow);

// --- public video tiles (phone frames), each with a splash icon and three small name tags hanging below
const VID_TEX = canvasTex(180, 320, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); const g = k.createLinearGradient(0, 40, 0, h); g.addColorStop(0, "#1C3350"); g.addColorStop(1, "#0F172A"); k.fillStyle = g; k.fillRect(10, 30, w - 20, h - 60);
  k.fillStyle = "#316879"; k.save(); k.translate(w / 2 + 8, 92); k.rotate(-0.6); k.fillRect(-22, -18, 44, 36); k.restore(); k.fillStyle = "#BFF5EE"; k.beginPath(); k.moveTo(w / 2 - 6, 104); k.quadraticCurveTo(w / 2 - 40, 140, w / 2 - 24, 176); k.lineTo(w / 2 + 22, 176); k.quadraticCurveTo(w / 2 + 34, 140, w / 2 + 10, 104); k.closePath(); k.fill();
  k.fillStyle = "#24566A"; k.beginPath(); k.arc(w / 2, 196, 16, 0, Math.PI * 2); k.fill(); k.beginPath(); k.roundRect(w / 2 - 16, 212, 32, 50, 14); k.fill();
  k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(w - 40, h - 52); k.lineTo(w - 22, h - 42); k.lineTo(w - 40, h - 32); k.closePath(); k.fill(); });
const NVID = 9, vids = []; for (let i = 0; i < NVID; i++) { const g = new THREE.Group(); g.add(box(0.07, 0.124, 0.006, M.ink, 0, 0, -0.0035, 0.008)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.118), new THREE.MeshBasicMaterial({ map: VID_TEX, toneMapped: false })); g.add(f);
  const mini = [0, 1, 2].map((j) => { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.011), new THREE.MeshBasicMaterial({ map: TAG_TEX[(i + j) % 3], toneMapped: false, transparent: true })); t.position.set((j - 1) * 0.032, -0.074, 0.002); g.add(t); return t; }); g.userData.mini = mini; stage.add(g); vids.push(g); }
const VID_AT = (i) => v3(((i % 3) - 1) * 0.11, 0.17 + (1 - Math.floor(i / 3)) * 0.16, -0.95 + Math.floor(i / 3) * 0.02);

// --- donation columns: the same four weeks (29 Jul – 26 Aug), 2013 vs 2014 — heights in proportion (2.6 vs 88.5)
const COL_AT = v3(0.75, 0, -0.35), COLW = 0.08, COLMAX = 0.5;
const colG = new THREE.Group(); colG.position.copy(COL_AT); stage.add(colG); colG.add(box(0.36, 0.012, 0.16, M.plinth, 0, 0.006, 0, 0.004));
const colA = box(COLW, 1, COLW, mat("#5B6B82", { roughness: 0.4, clearcoat: 0.5 }), -0.08, 0, 0, 0.004), colB = box(COLW, 1, COLW, mat(C3.mint, { roughness: 0.3, clearcoat: 0.8, emissive: C.mint, emissiveIntensity: 0.15 }), 0.08, 0, 0, 0.004); colG.add(colA, colB);
const plate = (txt, sub, fg = "#0F172A") => canvasTex(256, 128, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.roundRect(0, 0, w, h, 20); k.fill(); k.fillStyle = fg; k.textAlign = "center"; k.textBaseline = "middle"; k.font = "700 62px SG"; k.fillText(txt, w / 2, 50); k.fillStyle = "#316879"; k.font = "700 30px SG"; k.fillText(sub, w / 2, 100); });
const plateA = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.055), new THREE.MeshBasicMaterial({ map: plate("$2.6M", "2013"), toneMapped: false, transparent: true })), plateB = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.055), new THREE.MeshBasicMaterial({ map: plate("$88.5M", "2014"), toneMapped: false, transparent: true }));
colG.add(plateA, plateB);
const datePlate = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.04), new THREE.MeshBasicMaterial({ map: canvasTex(400, 80, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; k.font = "700 40px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("JUL 29 – AUG 26", w / 2, h / 2 + 2); }), toneMapped: false }));
datePlate.position.set(0, 0.025, 0.082); datePlate.rotation.x = -0.35; colG.add(datePlate);

// --- the nomination tree (payoff): a fan that grows away from the viewer, 1 → 3 → 9 people (+ a faint fourth generation of 27)
const TREE = [{ p: v3(0, 0, 0), parent: -1, d: 0 }];
{ let frontier = [0]; for (let d = 1; d <= 3; d++) { const next = []; const total = Math.pow(3, d); let k = 0;
    frontier.forEach((pi) => { for (let j = 0; j < 3; j++, k++) { const a = THREE.MathUtils.degToRad(-38 + (76 * (k + 0.5)) / total), r = 0.19 * d; TREE.push({ p: v3(r * Math.sin(a), 0, -r * Math.cos(a)), parent: pi, d }); next.push(TREE.length - 1); } }); frontier = next; } }
const treePeople = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.017, 0.03, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.4 }), TREE.length); stage.add(treePeople);
const TREE_COL = [new THREE.Color(C3.mint), new THREE.Color(C3.mintw), new THREE.Color("#7C8BA1"), new THREE.Color(C3.teal)]; TREE.forEach((n, i) => treePeople.setColorAt(i, TREE_COL[n.d]));
const linkPos = new Float32Array((TREE.length - 1) * 6); TREE.forEach((n, i) => { if (i === 0) return; const a = TREE[n.parent].p, b = n.p, o = (i - 1) * 6; linkPos.set([a.x, 0.004, a.z, b.x, 0.004, b.z], o); });
const linkGeo = new THREE.BufferGeometry(); linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPos, 3)); const linkMat = new THREE.LineBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.9 });
const links = new THREE.LineSegments(linkGeo, linkMat); links.renderOrder = 2; stage.add(links); // the fan sits directly behind the donation columns: one continuous crane from the columns over the fan
const TREE_G = v3(0.75, 0, -0.98); treePeople.position.copy(TREE_G); links.position.copy(TREE_G);
const treeBuckets = [0, 1, 2, 3].map(() => { const b = makeBucket(0.4); b.visible = false; stage.add(b); return b; });
const treeTag = new THREE.Group(); { treeTag.add(box(0.085, 0.032, 0.004, M.ink, 0, 0, -0.0025, 0.004)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.083, 0.031), new THREE.MeshBasicMaterial({ map: TAG_TEX[0], toneMapped: false, transparent: true })); treeTag.add(f); } stage.add(treeTag);
const treeClock = new THREE.Group(); { treeClock.add(new THREE.Mesh(new THREE.RingGeometry(0.03, 0.036, 48), new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, side: THREE.DoubleSide })));
  const hand = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.026), new THREE.MeshBasicMaterial({ color: C.mintw, toneMapped: false, side: THREE.DoubleSide })); hand.position.y = 0.012; const hg = new THREE.Group(); hg.add(hand); treeClock.add(hg); treeClock.userData.hand = hg; } stage.add(treeClock);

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

// ------------------------------------------------------------------ camera: the splash (this episode's choreography): the frozen moment
// → impact → pull back to the nominees → in on one nominee (clock + choice) → the named tag and the clock → the wall of public videos →
// the donation columns → crane over the nomination tree → CTA. Frame 0 has two art-directed candidates (A: low 3/4 hero shot; B: worm's-
// eye under the sheet); ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const CAND = { A: K([0.16, 0.16, 0.62], [0.0, 0.215, 0.0]), B: K([0.04, 0.05, 0.36], [0.0, 0.27, -0.02]), A2: K([0.15, 0.2, 0.74], [0.0, 0.29, 0.0]), A3: K([0.14, 0.22, 0.82], [0.0, 0.31, 0.0]) };
const FRAME0 = "A3"; // winner of the phone-grid comparison (A refined: hook over clean dark, liquid leading edge) — context/45 §7
const F0 = CAND[Q.get("cand") || FRAME0], H1 = K([F0[0][0] * 0.9, F0[0][1] + 0.01, F0[0][2] * 0.92], F0[1]);
const P1 = K([0.05, 0.42, 0.95], [0.0, 0.12, -0.3]), P1b = K([0.04, 0.4, 0.9], [0.0, 0.12, -0.32]);
const N0 = K([-0.26, 0.25, 0.78], [-0.26, 0.11, -0.36]), N0b = K([-0.24, 0.16, 0.2], [-0.26, 0.11, -0.42]), N0c = K([-0.25, 0.155, 0.17], [-0.26, 0.11, -0.42]);
const V1 = K([0.0, 0.33, -0.2], [0.0, 0.32, -0.95]), V1b = K([0.0, 0.33, -0.24], [0.0, 0.32, -0.95]);
const C1 = K([0.75, 0.33, 0.78], [0.75, 0.27, -0.35]), C1b = K([0.74, 0.34, 0.74], [0.75, 0.28, -0.35]);
const T1 = K([0.75, 1.25, -0.61], [0.75, 0.0, -1.25]), T1b = K([0.75, 1.18, -0.65], [0.75, 0.0, -1.25]); // the fan runs up the portrait frame
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [1.2, ...H1], [2.6, ...H1], [4.6, ...P1], [7.0, ...P1b], [8.2, ...N0], [11.2, ...N0], [12.0, ...N0b], [14.7, ...N0c], [15.75, ...V1], [17.4, ...V1b],
  [18.2, ...C1], [21.6, ...C1b], [22.45, ...T1], [26.0, ...T1b], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const tmpM = new THREE.Matrix4(), tmpS = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), ID_Q = new THREE.Quaternion();
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const sheetFrame = (t) => { const f = ramp(t, ...T.fall, E.in); return { drop: 0.02 * f, on: t < T.impact }; };
BK.updateMatrixWorld(); shapeSheet(0, 1);

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- hook: the sheet falls the last few centimetres and lands on "bucket"; splash ring, puddle, droplets; the hero gets wet
  { const fall = ramp(t, ...T.fall, E.in), hit = t >= T.impact; const off = ramp(t, T.impact + 0.05, T.impact + 0.75, E.in); BK.position.copy(BK_AT).add(v3(0.32 * off, 0.006 * fall + 0.5 * off, 0.05 * off)); BK.rotation.set(1.95 + 0.25 * fall + 1.4 * off, 0.6 * off, 0.35 - 0.8 * off); BK.visible = off < 0.999; BK.updateMatrixWorld(); // the empty bucket flies off
    { const cu = ramp(t, T.impact, T.impact + 0.35, E.out), co = 0.75 * win(t, T.impact, T.impact + 0.38, 0.03, 0.22); crown.visible = co > 0.01; crown.material.opacity = co; crown.scale.set(0.034 + 0.05 * cu, 0.045 + 0.02 * cu, 0.034 + 0.05 * cu); crown.position.set(0, HEAD_Y - 0.005 + 0.02 * cu, 0);
      flash.position.set(0, HEAD_Y + 0.02, 0.02); flash.material.opacity = 0.9 * win(t, T.impact, T.impact + 0.35, 0.02, 0.3); flash.visible = flash.material.opacity > 0.01; }
    sheet.visible = !hit; if (!hit) shapeSheet(0.045 * fall, 1 + 0.25 * fall);
    const pos = sheetGeo.attributes.position; cubes.forEach((cu, i) => { const d = cu.userData; if (!hit) { const vi = Math.round((d.vx / (0.036 + 0.06 * d.u) + 1) / 2 * SHEET_V), ui = Math.round(d.u * SHEET_U), idx = ui * (SHEET_V + 1) + Math.max(0, Math.min(SHEET_V, vi));
        cu.position.set(pos.getX(idx), pos.getY(idx), pos.getZ(idx) + 0.004); cu.rotation.set(d.rot.x + t * 0.4, d.rot.y + t * 0.3, d.rot.z); cu.visible = true; }
      else { const dt = t - T.impact, a = i * 1.7; cu.position.set(Math.cos(a) * (0.03 + 0.18 * dt), Math.max(0.017, HEAD_Y + 0.02 + 0.25 * dt - 1.2 * dt * dt), Math.sin(a) * (0.03 + 0.15 * dt)); cu.rotation.x += 0.2; cu.visible = dt < 1.6 && cl < 1; } });
    for (let i = 0; i < NDROP; i++) { const d = DROP[i]; let p;
      if (!hit) { const u = 0.15 + 0.85 * ((i * 0.37) % 1), vv = ((i * 0.53) % 1) * 2 - 1, edge = Math.sign(vv) * (0.036 + 0.06 * u) * (1.05 + 0.15 * ((i * 0.29) % 1)); const mouth = BK.localToWorld(BK.userData.mouth.clone());
        p = v3(mouth.x + edge, mouth.y - 0.01 - (0.135 + 0.045 * fall) * u - 0.01 * ((i * 0.71) % 1), mouth.z + 0.045 * u - 0.03 * u * u + 0.02 * (((i * 0.43) % 1) - 0.5)); if (i > 60) p = null; }
      else { const dt = t - T.impact, sc = 1 + 2.2 * ramp(t, ...T.scatter, E.inOut); p = v3(d.v.x * dt * sc * 0.75, Math.max(0.014, HEAD_Y + 0.01 + d.v.y * 1.2 * dt - 1.1 * dt * dt + 0.3 * ramp(t, ...T.scatter) * d.r), d.v.z * dt * sc * 0.75); } // crown spray, then it scatters outward
      const vis = p && cl < 1 && (!hit || t < T.scatter[1] + 0.4); const s = vis ? d.s * (hit ? (1.9 - 0.7 * ramp(t, T.impact, T.impact + 0.8)) * (1 - 0.7 * ramp(t, T.scatter[0], T.scatter[1] + 0.4)) : 1) : 0.0001; tmpM.compose(p || v3(0, -1, 0), ID_Q, tmpS.set(s, s, s)); drops.setMatrixAt(i, tmpM); }
    drops.instanceMatrix.needsUpdate = true;
    splashRing.material.opacity = 0.8 * win(t, T.impact, T.impact + 0.7, 0.05, 0.5); splashRing.scale.setScalar(1 + 1.6 * ramp(t, T.impact, T.impact + 0.7, E.out)); splashRing.visible = splashRing.material.opacity > 0.01;
    puddle.material.opacity = 0.75 * ramp(t, T.impact, T.impact + 0.3) * (1 - ramp(t, 24, 26)); puddle.scale.setScalar(0.6 + 0.5 * ramp(t, T.impact, T.impact + 0.6, E.out));
    const wet = hit; heroP.userData.body.material = heroP.userData.head.material = wet ? M.heroWet : M.hero;
    heroP.scale.set(1 + 0.08 * squash(t, T.impact, 0.6) / 0.6, 1 - 0.12 * squash(t, T.impact, 0.6) / 0.6, 1 + 0.08 * squash(t, T.impact, 0.6) / 0.6);
    heroP.rotation.y = 0.35 * Math.sin((t - T.shake) * 30) * win(t, T.shake, T.shake + 0.5, 0.05, 0.3);
    fgDrops.forEach((s, i) => { s.material.opacity = 0.35 * (1 - ramp(t, 0.6, 1.6)); s.visible = s.material.opacity > 0.01; });
    backGlow.material.opacity = 0.22 * (1 - 0.5 * ramp(t, 3, 5)); }

  // --- nominees: ? marks glow in the dark at frame 0 (faint), name tags fly from the hero on "named", buckets appear on "who was next"
  NOM_AT.forEach((p, i) => { const q = 0.35 + 0.65 * win(t, T.whoNext + i * 0.1, 7.6, 0.2, 0.4); qMarks[i].material.opacity = THUMB || t < 0.5 ? 0.45 : q * (1 - ramp(t, 7.4, 7.8)) ; qMarks[i].visible = qMarks[i].material.opacity > 0.01 && cl < 1;
    qGlow[i].material.opacity = 0.25 * win(t, T.whoNext + i * 0.1, 7.8, 0.2, 0.4) + (t < 0.5 ? 0.08 : 0); qGlow[i].visible = qGlow[i].material.opacity > 0.01;
    const tu = ramp(t, T.named + i * 0.15, T.named + 0.5 + i * 0.15, E.inOut), src = v3(0.0, HEAD_Y, 0.03), dst = p.clone().add(v3(0, 0.072, 0.03));
    tags[i].visible = tu > 0.001 && cl < 1; tags[i].position.copy(arc(src, dst, tu, 0.12)); tags[i].scale.setScalar(Math.max(0.001, lerp(0.4, 1, tu) * (1 + (i === 0 ? 0.35 * pulse(t, T.nameGlow, 0.6) + 0.25 * pulse(t, T.personal, 0.5) : 0))));
    const bu = E.outBack(ramp(t, T.nomBuckets + i * 0.1, T.nomBuckets + 0.35 + i * 0.1)); nomBuckets[i].visible = bu > 0.01 && cl < 1 && t < 15.3; nomBuckets[i].scale.setScalar(Math.max(0.001, bu)); nomBuckets[i].position.copy(p).add(v3(0, 0.25 + 0.006 * Math.sin(t * 3 + i), 0)); });
  // --- the 24-hour ring around nominee 0; the choice pedestals
  { const rp = E.outBack(ramp(t, T.ring - 0.2, T.ring + 0.15)); ringG.visible = rp > 0.01 && cl < 1 && t < 15.3; ringG.scale.setScalar(Math.max(0.001, rp * (1 - 0.18 * ramp(t, T.deadline, T.urgent + 0.3, E.inOut))));
    const sw = clamp((t - T.ring) / (T.ringEnd - T.ring)), fast = ramp(t, T.deadline, T.urgent + 0.3); const ang = Math.PI * 2 * Math.min(0.999, sw * (0.55 + 0.45 * fast) + 0.4 * fast * ramp(t, T.deadline, T.ringEnd));
    sweep.geometry.dispose(); sweep.geometry = new THREE.RingGeometry(0.1, 0.117, 96, 1, HALF - ang, Math.max(0.0001, ang)); sweepMat.color.set(C.mint).lerp(new THREE.Color("#FFFFFF"), 0.6 * pulse(t, T.urgent, 0.5) + 0.3 * fast); }
  { const cp = E.outBack(ramp(t, T.choice, T.choice + 0.35)); for (const g of [pedL, pedR]) { g.visible = cp > 0.01 && cl < 1 && t < 12.2; g.scale.setScalar(Math.max(0.001, cp)); }
    choiceBucket.rotation.z = 0.25 * Math.sin((t - T.takeB) * 9) * win(t, T.takeB, T.takeB + 0.8, 0.05, 0.4); choiceGlow[0].material.opacity = 0.6 * win(t, T.takeB - 0.05, T.donate, 0.15, 0.3); choiceGlow[1].material.opacity = 0.6 * win(t, T.donate - 0.05, 12.0, 0.15, 0.4);
    choiceGlow.forEach((g) => (g.visible = g.material.opacity > 0.01 && t < 12.2)); const cd = ramp(t, T.donate, T.donate + 0.45, E.in); coinJ.position.y = lerp(0.16, 0.1, cd); coinJ.visible = cd < 0.999 && cp > 0.01; }

  // --- public video tiles rise into a wall; the next names pop under each
  vids.forEach((g, i) => { const u = ramp(t, T.vids[0] + i * 0.06, T.vids[0] + 0.6 + i * 0.06, E.inOut), src = NOM_AT[i % 3].clone().add(v3(0, 0.1, 0)); g.visible = u > 0.001 && cl < 1 && t < 18.3; // rise while the camera turns to the wall; gone before the columns
    g.position.copy(arc(src, VID_AT(i), u, 0.15)); g.scale.setScalar(Math.max(0.001, lerp(0.3, 1, u))); g.userData.mini.forEach((m, j) => { const s = E.outBack(ramp(t, T.nextNames[0] + i * 0.06 + j * 0.05, T.nextNames[0] + 0.25 + i * 0.06 + j * 0.05)); m.visible = s > 0.01; m.scale.setScalar(Math.max(0.001, s)); }); });

  // --- donation columns (same four weeks, a year apart; heights in proportion)
  { const on = ramp(t, 17.6, 18.2), sink = ramp(t, 21.95, 22.5, E.inOut); colG.visible = on > 0.001 && cl < 1 && sink < 0.999; colG.position.y = -0.55 * sink; // sinks as the fan grows behind it colG.scale.setScalar(Math.max(0.001, E.out(on)));
    const ha = COLMAX * (2.6 / 88.5) * E.outBack(ramp(t, T.colA, T.colA + 0.3)), hb = COLMAX * E.inOut(ramp(t, ...T.colB)); colA.scale.y = Math.max(0.001, ha); colA.position.y = 0.012 + ha / 2; colB.scale.y = Math.max(0.001, hb); colB.position.y = 0.012 + hb / 2;
    plateA.position.set(-0.08, 0.05 + ha, 0.0); plateA.visible = t >= T.colA; plateB.position.set(0.08, 0.05 + hb, 0.0); plateB.visible = t >= T.colB[0] + 0.1; datePlate.visible = t >= T.weeks - 0.1; }

  // --- payoff: the nomination tree grows by generation; links pulse on "every share"; a name tag and a clock at the root
  { const gen = (d) => ramp(t, T.tree[0] + (d - 1) * 0.42, T.tree[0] + (d - 1) * 0.42 + 0.45, E.out); const any = t >= 21.95 && cl < 1; // the root appears on "So"
    TREE.forEach((n, i) => { const s = (n.d === 0 ? (any ? 1 : 0) : gen(n.d)) * (n.d === 3 ? 0.6 : 1); tmpM.compose(n.p.clone().add(v3(0, 0.025 * Math.max(0.0001, s), 0)), ID_Q, tmpS.set(1, Math.max(0.0001, s), 1).multiplyScalar(Math.max(0.0001, s))); treePeople.setMatrixAt(i, tmpM); });
    treePeople.instanceMatrix.needsUpdate = true; treePeople.visible = any; links.visible = any; const lp = ramp(t, T.tree[0], T.tree[1]); links.geometry.setDrawRange(0, Math.floor(lp * (TREE.length - 1)) * 2); linkMat.opacity = 0.75 + 0.25 * pulse(t, T.share, 0.6);
    treeBuckets.forEach((b, i) => { b.visible = false; });
    const tg = E.outBack(ramp(t, T.tagT, T.tagT + 0.3)), ck = E.outBack(ramp(t, T.clockT, T.clockT + 0.3)); treeTag.visible = tg > 0.01 && any; treeTag.scale.setScalar(Math.max(0.001, tg * 1.6)); treeTag.position.copy(TREE_G).add(v3(-0.085, 0.06, 0.0)); treeTag.lookAt(camera.position);
    treeClock.visible = ck > 0.01 && any; treeClock.scale.setScalar(Math.max(0.001, ck * 1.6)); treeClock.position.copy(TREE_G).add(v3(0.085, 0.06, 0.0)); treeClock.lookAt(camera.position); treeClock.userData.hand.rotation.z = -(t - T.clockT) * 6; }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lHours", T.hoursLab); lab("lNamed", T.namedLab); lab("lTimes", T.timesLab); lab("lNext", T.payLab);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}

{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29: very large 2-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
