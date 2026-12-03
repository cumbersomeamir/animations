// Werbens · 30 s English-30 — "WILL IT BLEND?" (Blendtec's Will It Blend? series: begun in 2006 with its founder blending odd
// things on camera; the first five videos cost $50; six days later, six million views; six years on, 120+ videos and 219 million
// views — Blendtec's About page and its Jan. 2013 Q&A with Tom Dickson), in the accepted 'Satisfying Product Theatre' style on the
// live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-03). Original props; no Blendtec logo, colours or jar shape.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "WILL IT BLEND? $50 6M VIEWS SAME QUESTION 219M VIEWS REPEATABLE 2006 TAKE 1 0123456789 Werbens")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL test bench — a generic blender
// (no Blendtec logo, colours or jar shape), an ordinary smartphone with a generic screen, odd test objects (golf ball, marbles, a plain
// can, a rake handle), a clapperboard, a camera on a tripod, a generic figure in a lab coat (the founder; not a likeness), video tiles,
// six day tiles, a $50 tag, a wall of 120 tiles, a question card, your product, people and a loop arrow. Palette: app.werbens.com.
const HALF = Math.PI / 2;
scene.fog.near = 3.2; // english-30: the wall shot sits ~3 m out; push the fog back so it keeps its contrast
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), metal: mat("#94A3B8", { roughness: 0.25, metalness: 0.6 }),
  steel: mat("#CBD5E1", { roughness: 0.18, metalness: 0.85 }), slate: mat("#7C8BA1", { roughness: 0.45 }), teal: mat(C3.teal, { roughness: 0.35 }), mint: mat(C3.mint, { roughness: 0.3 }),
  white: mat(C3.mintw, { roughness: 0.5, clearcoat: 0.3 }), bench: mat("#14203A", { roughness: 0.5, clearcoat: 0.4 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24, open = false) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const sph = (r, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), m); o.position.set(x, y, z); o.castShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
function makePawn(m, s = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.014 * s, 0.026 * s, 6, 16), m); b.position.y = 0.027 * s; b.castShadow = true; g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.012 * s, 24, 16), m); hd.position.y = 0.064 * s; hd.castShadow = true; g.add(hd); g.userData.head = hd; return g; }

// --- the bench and the blender (generic: dark base, round tapered glass jar, steel blades)
const BENCH_TOP = 0.085;
const bench = box(0.66, BENCH_TOP, 0.3, M.bench, 0, BENCH_TOP / 2, 0, 0.008); stage.add(bench);
const benchTrim = box(0.66, 0.006, 0.006, mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.4 }), 0, BENCH_TOP - 0.008, 0.151, 0.002); stage.add(benchTrim);
const BL = new THREE.Group(); BL.position.set(0, BENCH_TOP, 0); stage.add(BL);
BL.add(box(0.15, 0.09, 0.14, M.dark, 0, 0.045, 0, 0.014)); BL.add(box(0.152, 0.012, 0.142, M.ink, 0, 0.004, 0, 0.004));
const dial = cyl(0.016, 0.016, 0.01, M.metal, 0, 0.045, 0.072, 32); dial.rotation.x = HALF; BL.add(dial);
const dialRing = new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.0022, 8, 40), new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false })); dialRing.position.set(0, 0.045, 0.071); BL.add(dialRing);
BL.add(cyl(0.064, 0.068, 0.022, M.ink, 0, 0.1, 0, 40));
const JAR_B = 0.111, JAR_H = 0.26, JAR_RB = 0.056, JAR_RT = 0.078;
const glassMat = new THREE.MeshPhysicalMaterial({ color: "#D9FFF9", transparent: true, opacity: 0.2, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide, depthWrite: false, emissive: "#7FE7DC", emissiveIntensity: 0.05 });
const jar = new THREE.Mesh(new THREE.CylinderGeometry(JAR_RT, JAR_RB, JAR_H, 64, 1, true), glassMat); jar.position.y = JAR_B + JAR_H / 2; jar.renderOrder = 3; BL.add(jar);
const jarRim = new THREE.Mesh(new THREE.TorusGeometry(JAR_RT, 0.0028, 8, 64), new THREE.MeshPhysicalMaterial({ color: "#E6FFFB", roughness: 0.1, clearcoat: 1, emissive: C.mint, emissiveIntensity: 0.25 })); jarRim.rotation.x = HALF; jarRim.position.y = JAR_B + JAR_H; BL.add(jarRim);
const jarFloor = new THREE.Mesh(new THREE.CircleGeometry(JAR_RB, 48), mat("#0E1A2C", { roughness: 0.3 })); jarFloor.rotation.x = -HALF; jarFloor.position.y = JAR_B + 0.002; BL.add(jarFloor);
const handle = new THREE.Group(); BL.add(handle); handle.add(box(0.05, 0.016, 0.022, M.ink, 0.093, JAR_B + 0.205, 0, 0.006), box(0.04, 0.016, 0.022, M.ink, 0.084, JAR_B + 0.045, 0, 0.006), box(0.02, 0.176, 0.026, M.ink, 0.112, JAR_B + 0.125, 0, 0.008)); // a blender-style grip (not a mug handle)
for (let k = 1; k <= 4; k++) { const tk = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.0022), new THREE.MeshBasicMaterial({ color: C.mintw, toneMapped: false, transparent: true, opacity: 0.55 })); const y = JAR_B + 0.04 * k, r = JAR_RB + (JAR_RT - JAR_RB) * (0.04 * k) / JAR_H; tk.position.set(-0.012, y, r + 0.0015); tk.rotation.y = -0.15; BL.add(tk); }
const blades = new THREE.Group(); blades.position.y = JAR_B + 0.018; BL.add(blades); blades.add(cyl(0.008, 0.01, 0.016, M.steel, 0, -0.006, 0, 20));
[0, HALF].forEach((a, i) => { const b = box(0.085, 0.0035, 0.014, M.steel, 0, 0.002 + i * 0.003, 0, 0.0015); b.rotation.y = a; b.rotation.x = i ? 0.25 : -0.25; blades.add(b); });
const JAR_MOUTH = () => BL.localToWorld(v3(0, JAR_B + JAR_H, 0));
// dust inside the jar (the verdict you can see): a filled tapered volume whose level rises
const DUST_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#6B7A90"; k.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = (i * 73.13) % w, y = (i * 151.7) % h, r = 1 + ((i * 7) % 5); k.fillStyle = i % 9 === 0 ? "rgba(127,231,220,0.55)" : `rgba(${i % 2 ? 40 : 160},${i % 2 ? 52 : 172},${i % 2 ? 70 : 190},0.35)`; k.beginPath(); k.arc(x, y, r, 0, Math.PI * 2); k.fill(); } });
DUST_TEX.wrapS = DUST_TEX.wrapT = THREE.RepeatWrapping;
const dustGeo = new THREE.CylinderGeometry(JAR_RT - 0.004, JAR_RB - 0.003, 1, 40, 1, false); dustGeo.translate(0, 0.5, 0);
const dustMat = new THREE.MeshStandardMaterial({ map: DUST_TEX, color: "#9AA8BC", roughness: 1, transparent: true, opacity: 0.9, depthWrite: false });
const dust = new THREE.Mesh(dustGeo, dustMat); dust.position.y = JAR_B + 0.004; dust.renderOrder = 2; BL.add(dust);
// smoke puffs out of the jar mouth (a pool of soft grey sprites, deterministic per event)
const SMOKE_TEX = canvasTex(128, 128, (k, w) => { const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(176,188,204,0.9)"); g.addColorStop(0.5, "rgba(120,134,154,0.45)"); g.addColorStop(1, "rgba(120,134,154,0)"); k.fillStyle = g; k.fillRect(0, 0, w, w); });
const PUFF_N = 7, PUFFS = []; const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
function makePuffs(n) { const a = []; for (let i = 0; i < n * PUFF_N; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: SMOKE_TEX, transparent: true, depthWrite: false, opacity: 0 })); s.renderOrder = 7; stage.add(s); a.push(s); } return a; }
// shards of the phone swirling in the jar
const NSH = 64, shards = new THREE.InstancedMesh(new THREE.BoxGeometry(0.011, 0.016, 0.0025), new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.2 }), NSH); stage.add(shards);
const SH_COL = [new THREE.Color("#0F172A"), new THREE.Color(C3.mint), new THREE.Color("#7C8BA1"), new THREE.Color("#1C3350")]; for (let i = 0; i < NSH; i++) shards.setColorAt(i, SH_COL[i % 4]);

// --- the hero object: an ordinary smartphone (generic screen, no logos)
const PHONE_TEX = canvasTex(200, 400, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1C3350"); g.addColorStop(1, "#0B1120"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(w / 2, 120, 46, 0, Math.PI * 2); k.fill(); k.fillStyle = "#0B1120"; k.beginPath(); k.moveTo(w / 2 - 14, 98); k.lineTo(w / 2 + 22, 120); k.lineTo(w / 2 - 14, 142); k.closePath(); k.fill();
  [[200, 130, "#F0FDFA"], [232, 96, "#5CE0D2"], [264, 112, "#316879"]].forEach(([y, ww, c]) => { k.fillStyle = c; k.beginPath(); k.roundRect((w - ww) / 2, y, ww, 16, 8); k.fill(); });
  k.fillStyle = "#F0FDFA"; k.beginPath(); k.roundRect(w / 2 - 40, h - 30, 80, 8, 4); k.fill(); });
function makePhone(s = 1) { const g = new THREE.Group(); g.add(box(0.084 * s, 0.17 * s, 0.009 * s, M.ink, 0, 0, 0, 0.012 * s)); const scr = plane(0.077 * s, 0.162 * s, PHONE_TEX, { transparent: false }); scr.position.z = 0.0047 * s; g.add(scr);
  const cam = cyl(0.006 * s, 0.006 * s, 0.002 * s, M.metal, -0.022 * s, 0.065 * s, -0.0055 * s, 20); cam.rotation.x = HALF; g.add(cam); return g; }
const phone = makePhone(1.3); stage.add(phone);
const PHONE_AT = v3(0, 0.6, 0.0), PHONE_ROT = new THREE.Euler(-0.3, 0.5, 0.36);
const halo = glowSprite(0.95, 0.3); halo.position.set(0, 0.53, -0.45); stage.add(halo); // soft mint halo behind the hanging phone (silhouette separation)
// odd things for the procession and the carousel: golf ball, marbles, a plain can, a rake handle
const golfMat = new THREE.MeshPhysicalMaterial({ color: "#F4FFFD", roughness: 0.55, clearcoat: 0.4, bumpMap: canvasTex(128, 64, (k, w, h) => { k.fillStyle = "#fff"; k.fillRect(0, 0, w, h); k.fillStyle = "#999"; for (let y = 4; y < h; y += 8) for (let x = (y / 8) % 2 ? 4 : 0; x < w; x += 8) { k.beginPath(); k.arc(x, y, 2.6, 0, Math.PI * 2); k.fill(); } }), bumpScale: 0.6 });
const makeGolf = () => sph(0.021, golfMat);
const marbleMats = ["#7FE7DC", "#5CE0D2", "#316879"].map((c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85, emissive: c, emissiveIntensity: 0.15 }));
const makeMarbles = () => { const g = new THREE.Group(); [[-0.012, 0, 0], [0.012, 0, 0.004], [0, 0.017, -0.002]].forEach(([x, y, z], i) => g.add(sph(0.011, marbleMats[i], x, y, z))); return g; };
const CAN_TEX = canvasTex(256, 128, (k, w, h) => { k.fillStyle = "#316879"; k.fillRect(0, 0, w, h); k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(0, 70); for (let x = 0; x <= w; x += 8) k.lineTo(x, 70 + 12 * Math.sin(x / 20)); k.lineTo(w, 90); for (let x = w; x >= 0; x -= 8) k.lineTo(x, 90 + 12 * Math.sin(x / 20)); k.fill(); k.fillStyle = "#7FE7DC"; k.fillRect(0, 22, w, 10); });
const makeCan = () => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.066, 32), new THREE.MeshPhysicalMaterial({ map: CAN_TEX, roughness: 0.25, metalness: 0.5, clearcoat: 1 })); b.castShadow = true; g.add(b); g.add(cyl(0.016, 0.019, 0.006, M.steel, 0, 0.036, 0, 32)); g.add(cyl(0.019, 0.016, 0.005, M.steel, 0, -0.035, 0, 32)); return g; };
const makeRake = () => { const g = new THREE.Group(); g.add(cyl(0.0075, 0.0075, 0.3, mat("#7C8BA1", { roughness: 0.6 }), 0, 0.15, 0, 16)); g.add(cyl(0.0095, 0.0095, 0.05, M.mint, 0, 0.29, 0, 16)); return g; };
const ODD = [makeGolf(), makeMarbles(), makeCan()]; ODD.forEach((o) => stage.add(o));
const ODD_FROM = [v3(-0.55, 0.85, 0.1), v3(0.6, 0.9, 0.05), v3(-0.5, 0.95, -0.1)];

// --- the set: clapperboard (2006), the founder (generic figure in a lab coat + goggles), a camera on a tripod
const CLAP_TEX = canvasTex(256, 192, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); k.strokeStyle = "rgba(240,253,250,0.35)"; k.lineWidth = 3; k.strokeRect(10, 10, w - 20, h - 20); k.beginPath(); k.moveTo(10, 78); k.lineTo(w - 10, 78); k.stroke();
  k.fillStyle = "#7FE7DC"; k.font = "700 92px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("2006", w / 2, 136); k.fillStyle = "#F0FDFA"; k.font = "700 34px SG"; k.fillText("TAKE 1", w / 2, 46); });
const STRIPE_TEX = canvasTex(256, 32, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.fillStyle = "#0F172A"; for (let x = -20; x < w; x += 48) { k.beginPath(); k.moveTo(x, h); k.lineTo(x + 24, 0); k.lineTo(x + 48, 0); k.lineTo(x + 24, h); k.closePath(); k.fill(); } });
const clapG = new THREE.Group(); stage.add(clapG); const CLAP_AT = v3(-0.17, BENCH_TOP, 0.07);
clapG.add(box(0.13, 0.095, 0.007, M.ink, 0, 0.0475, 0, 0.004)); { const f = plane(0.126, 0.091, CLAP_TEX, { transparent: false }); f.position.set(0, 0.0475, 0.0037); clapG.add(f); }
const clapArm = new THREE.Group(); clapArm.position.set(-0.065, 0.1, 0); clapG.add(clapArm); { const a = box(0.13, 0.018, 0.007, M.ink, 0.065, 0.009, 0, 0.003); clapArm.add(a); const f = plane(0.128, 0.016, STRIPE_TEX, { transparent: false }); f.position.set(0.065, 0.009, 0.0037); clapArm.add(f); }
{ const base = box(0.13, 0.018, 0.007, M.ink, 0, 0.104, 0, 0.003); clapG.add(base); const f = plane(0.128, 0.016, STRIPE_TEX, { transparent: false }); f.position.set(0, 0.104, 0.0037); clapG.add(f); }
const FS = 7.6, founder = makePawn(M.white, FS); founder.position.set(-0.3, 0, -0.28); stage.add(founder);
{ const hy = 0.064 * FS, hr = 0.012 * FS; const band = new THREE.Mesh(new THREE.TorusGeometry(hr * 1.01, hr * 0.12, 10, 48), mat("#1B2638", { roughness: 0.4 })); band.rotation.x = HALF; band.position.y = hy + hr * 0.12; founder.add(band);
  [-1, 1].forEach((sx) => { const l = new THREE.Mesh(new THREE.CircleGeometry(hr * 0.32, 32), new THREE.MeshPhysicalMaterial({ color: C3.mint, roughness: 0.05, clearcoat: 1, emissive: C.mint, emissiveIntensity: 0.35 })); l.position.set(sx * hr * 0.38, hy + hr * 0.12, hr * 0.93); founder.add(l); });
  const coatEdge = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.026 * FS), M.slate); coatEdge.position.set(0, 0.027 * FS, 0.0142 * FS); founder.add(coatEdge); }
const CAMG = new THREE.Group(); const CAMG_AT = v3(0.5, 0, 0.42); CAMG.position.copy(CAMG_AT); CAMG.rotation.y = Math.atan2(0 - CAMG_AT.x, 0 - CAMG_AT.z); stage.add(CAMG);
CAMG.add(box(0.075, 0.062, 0.1, M.ink, 0, 0.4, 0, 0.008)); CAMG.add(box(0.03, 0.02, 0.05, M.dark, 0, 0.44, -0.01, 0.004));
{ const lens = cyl(0.026, 0.03, 0.055, M.dark, 0, 0.4, 0.075, 32); lens.rotation.x = HALF; CAMG.add(lens); const glass = new THREE.Mesh(new THREE.CircleGeometry(0.022, 32), new THREE.MeshPhysicalMaterial({ color: "#1C3350", roughness: 0.02, clearcoat: 1, emissive: C.teal, emissiveIntensity: 0.4 })); glass.position.set(0, 0.4, 0.1031); CAMG.add(glass);
  CAMG.add(box(0.05, 0.01, 0.05, M.metal, 0, 0.364, 0, 0.003)); for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5, leg = cyl(0.0045, 0.0045, 0.38, M.metal, 0.06 * Math.cos(a), 0.18, 0.06 * Math.sin(a), 10); leg.rotation.set(0.16 * Math.sin(a), 0, -0.16 * Math.cos(a)); CAMG.add(leg); } }
const recDot = sph(0.0065, new THREE.MeshBasicMaterial({ color: "#3A5560", toneMapped: false }), 0.025, 0.437, 0.04); CAMG.add(recDot); const recGlow = glowSprite(0.07, 0); stage.add(recGlow);
const LENS_W = () => CAMG.localToWorld(v3(0, 0.4, 0.11));

// --- video tiles (4:3), the $50 tag, six day tiles, the stream of views
const VID_TEX = canvasTex(240, 180, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1C3350"); g.addColorStop(1, "#101A2E"); k.fillStyle = g; k.fillRect(8, 8, w - 16, h - 16);
  k.fillStyle = "#24566A"; k.fillRect(w / 2 - 34, h - 62, 68, 34); k.fillStyle = "rgba(191,245,238,0.75)"; k.beginPath(); k.moveTo(w / 2 - 30, h - 64); k.lineTo(w / 2 - 22, 34); k.lineTo(w / 2 + 22, 34); k.lineTo(w / 2 + 30, h - 64); k.closePath(); k.fill();
  k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(w / 2, 82, 14, 0, Math.PI * 2); k.fill();
  k.fillStyle = "rgba(240,253,250,0.92)"; k.beginPath(); k.moveTo(w - 46, h - 40); k.lineTo(w - 22, h - 28); k.lineTo(w - 46, h - 16); k.closePath(); k.fill(); k.fillStyle = "#7FE7DC"; k.fillRect(14, h - 12, w * 0.45, 4); });
const TW = 0.11, TH = 0.0825;
function makeTile() { const g = new THREE.Group(); g.add(box(TW + 0.006, TH + 0.006, 0.006, M.ink, 0, 0, -0.0035, 0.006)); const f = plane(TW, TH, VID_TEX, { transparent: false }); g.add(f); g.userData.f = f; stage.add(g); return g; }
const tiles5 = [0, 1, 2, 3, 4].map(makeTile);
const ROW_AT = (i) => (i < 3 ? v3((i - 1) * 0.13, 0.8, -0.05) : v3((i - 3.5) * 0.13, 0.69, -0.05)); // 3 + 2: fits the portrait frame
const TAG_TEX = canvasTex(256, 160, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(40, 0); k.lineTo(w - 12, 0); k.quadraticCurveTo(w, 0, w, 12); k.lineTo(w, h - 12); k.quadraticCurveTo(w, h, w - 12, h); k.lineTo(40, h); k.lineTo(0, h / 2); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(34, h / 2, 10, 0, Math.PI * 2); k.fill(); k.fillStyle = "#0F172A"; k.font = "700 92px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("$50", 150, h / 2 + 4); });
const tag50 = new THREE.Group(); { const f = plane(0.17, 0.106, TAG_TEX); f.position.x = 0.085; tag50.add(f); const str = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.07, 6), M.slate); str.position.set(0.012, 0.035, -0.001); str.rotation.z = -0.3; tag50.add(str); } stage.add(tag50);
const DAY_TEX = [1, 2, 3, 4, 5, 6].map((d) => [false, true].map((on) => canvasTex(96, 112, (k, w, h) => { k.fillStyle = on ? "#7FE7DC" : "#1B2638"; k.beginPath(); k.roundRect(0, 0, w, h, 14); k.fill(); k.fillStyle = on ? "#316879" : "#2A3B55"; k.beginPath(); k.roundRect(0, 0, w, 26, [14, 14, 0, 0]); k.fill();
  k.fillStyle = on ? "#0B1120" : "#64748B"; k.font = "700 64px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(String(d), w / 2, 72); })));
const days = DAY_TEX.map((tx, i) => { const p = plane(0.05, 0.058, tx[0]); p.position.set((i - 2.5) * 0.062, 0.585, -0.04); p.renderOrder = 4; stage.add(p); return p; });
const NV = 160, viewsPts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.005, 8, 6), new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.95 }), NV); viewsPts.renderOrder = 6; stage.add(viewsPts);
const VP = []; for (let i = 0; i < NV; i++) { const a = hash(i, 5) * Math.PI * 2, r = 0.45 + 0.4 * hash(i, 6); VP.push({ from: v3(Math.cos(a) * r, 0.69 + Math.sin(a) * r * 1.3, -0.05 + 0.25 * (hash(i, 7) - 0.5)), tile: i % 5, d: hash(i, 8) }); }

// --- the format loop: the question card and a carousel of new objects over the jar
const CARD_TEX = (txt) => canvasTex(640, 160, (k, w, h) => { k.fillStyle = "#0F172A"; k.beginPath(); k.roundRect(0, 0, w, h, 34); k.fill(); k.strokeStyle = "rgba(127,231,220,0.6)"; k.lineWidth = 5; k.beginPath(); k.roundRect(4, 4, w - 8, h - 8, 30); k.stroke();
  k.fillStyle = "#7FE7DC"; k.font = "700 92px SG"; k.textAlign = "center"; k.textBaseline = "middle"; if (txt) k.fillText(txt, w / 2, h / 2 + 4);
  else { k.fillText("WILL IT", w / 2 - 100, h / 2 + 4); k.fillStyle = "#F0FDFA"; [0, 1, 2].forEach((j) => { k.beginPath(); k.arc(w / 2 + 118 + j * 30, h / 2 + 28, 9, 0, Math.PI * 2); k.fill(); }); k.fillStyle = "#7FE7DC"; k.fillText("?", w / 2 + 232, h / 2 + 4); } });
const qCardBlend = new THREE.Group(); { qCardBlend.add(box(0.205, 0.054, 0.006, M.ink, 0, 0, -0.0035, 0.01)); const f = plane(0.2, 0.05, CARD_TEX("WILL IT BLEND?")); qCardBlend.add(f); } stage.add(qCardBlend);
const CAR = [makePhone(0.62), makeGolf(), makeCan(), makeMarbles()]; CAR.forEach((o) => stage.add(o)); const CAR_Y = 0.6, CAR_R = 0.12, CAR_S = 1.5;

// --- the wall of 120 videos (8 × 15); the first five sit in its middle row
const WALL_C = v3(0.05, 0.98, -0.72), WCOLS = 8, WROWS = 15, WSX = 0.1, WSY = 0.08, WTS = 0.82;
const WALL_AT = (c, r) => v3(WALL_C.x + (c - (WCOLS - 1) / 2) * WSX, WALL_C.y + ((WROWS - 1) / 2 - r) * WSY, WALL_C.z);
const FIRST5 = [1, 2, 3, 4, 5].map((c) => [c + 0, 7]);
const WALL = []; for (let r = 0; r < WROWS; r++) for (let c = 0; c < WCOLS; c++) { if (r === 7 && c >= 1 && c <= 5) continue; const p = WALL_AT(c, r); WALL.push({ p, d: Math.hypot(c - 3.5, (r - 7) * 0.8) }); }
const wallMax = Math.max(...WALL.map((w) => w.d));
const wallTiles = new THREE.InstancedMesh(new THREE.PlaneGeometry(TW * WTS, TH * WTS), new THREE.MeshBasicMaterial({ map: VID_TEX, toneMapped: false }), WALL.length); stage.add(wallTiles);
const wallBack = new THREE.InstancedMesh(new THREE.PlaneGeometry(TW * WTS + 0.008, TH * WTS + 0.008), new THREE.MeshBasicMaterial({ color: "#0B1120", toneMapped: false }), WALL.length); stage.add(wallBack);
const wallGlow = glowSprite(2.2, 0); wallGlow.position.copy(WALL_C).add(v3(0, 0, -0.05)); stage.add(wallGlow);

// --- payoff: your product, a WILL IT …? card, people, a loop arrow
const PRODUCT = new THREE.Group(); PRODUCT.position.set(0, BENCH_TOP, 0); stage.add(PRODUCT);
PRODUCT.add(box(0.11, 0.15, 0.075, M.teal, 0, 0.075, 0, 0.018)); { const scr = plane(0.08, 0.06, canvasTex(160, 120, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7FE7DC"); g.addColorStop(1, "#316879"); k.fillStyle = g; k.beginPath(); k.roundRect(0, 0, w, h, 14); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(w / 2, h / 2, 22, 0, Math.PI * 2); k.fill(); })); scr.position.set(0, 0.095, 0.0381); PRODUCT.add(scr); }
PRODUCT.add(cyl(0.012, 0.012, 0.01, M.mint, 0, 0.155, 0, 24));
const qCardYour = new THREE.Group(); { qCardYour.add(box(0.205, 0.054, 0.006, M.ink, 0, 0, -0.0035, 0.01)); const f = plane(0.2, 0.05, CARD_TEX("")); qCardYour.add(f); } stage.add(qCardYour);
const PEOPLE_AT = [[-0.15, 0.09], [0.15, 0.09], [-0.2, -0.03], [0.2, -0.03], [-0.1, -0.11], [0.1, -0.11]].map(([x, z]) => v3(x, BENCH_TOP, z));
const people = PEOPLE_AT.map((p, i) => { const n = makePawn([M.white, M.slate, M.mint, M.teal, M.slate, M.white][i], 1.55); n.position.copy(p); n.rotation.y = Math.atan2(-p.x, -p.z); stage.add(n); return n; });
const loopG = new THREE.Group(); loopG.position.set(0, BENCH_TOP + 0.075, 0); stage.add(loopG);
{ const lm = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false }); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.0055, 8, 72, Math.PI * 1.65), lm); ring.rotation.x = HALF; loopG.add(ring);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.034, 20), lm); const a = Math.PI * 1.65; head.position.set(0.12 * Math.cos(a), 0, 0.12 * Math.sin(a)); head.quaternion.setFromUnitVectors(v3(0, 1, 0), v3(-Math.sin(a), 0, Math.cos(a))); loopG.add(head); }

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

// ------------------------------------------------------------------ camera: the test bench (this episode's choreography): the phone over
// the jar → it drops and blends → the odd things → pull back to the set (clapperboard, founder, camera) → the first five videos fly out of
// the lens → six days, views stream in → the format loop at the jar → crane back to the wall of 120 → down to your demo → CTA. Frame 0 has
// two art-directed candidates (A: low 3/4 hero shot; B: high angle down into the open jar); ?cand=B renders B for the comparison; the
// delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const CAND = { A: K([0.495, 1.045, 1.984], [0.0, 0.61, 0.0]), B: K([0.0, 0.529, 2.179], [0.0, 0.605, 0.0]) }; // solved: phone top y≈830 px, blender base y≈1650 px (hook band y 330–777 stays clear)
const LOOK = { A: { halo: 0.3, haloS: 0.95 }, B: { halo: 0.8, haloS: 1.7 } }; // B = frontal, back-lit silhouette
const FRAME0 = "B"; // winner of the 160 px phone-grid comparison (back-lit frontal silhouette; A was busier) — context/46 §7
const F0 = CAND[Q.get("cand") || FRAME0], F0L = LOOK[Q.get("cand") || FRAME0];
const H1 = K([0.24, 0.6, 0.78], [0.0, 0.42, 0.0]), H2 = K([0.3, 0.66, 0.98], [0.0, 0.44, 0.0]), H2b = K([0.31, 0.67, 1.02], [0.0, 0.44, 0.0]);
// framings solved with a projection script (scratchpad tools30/solve2.mjs): key objects below the label band, inside x 100–980
const S1 = K([0.838, 0.652, 1.425], [0.08, 0.425, 0.0]), S1b = K([0.8, 0.64, 1.36], [0.08, 0.425, 0.0]);
const R1 = K([0.95, 0.762, 1.23], [-0.05, 0.475, -0.05]);
const TL = K([0.181, 0.867, 1.24], [0.0, 0.73, -0.05]), TLb = K([0.17, 0.86, 1.18], [0.0, 0.73, -0.05]), TL2 = K([0.14, 0.85, 1.12], [0.0, 0.72, -0.05]);
const B1 = K([0.238, 0.816, 1.117], [0.0, 0.615, 0.0]), B1b = K([0.225, 0.8, 1.06], [0.0, 0.61, 0.0]);
const W0 = K([0.0, 0.99, 0.58], [0.0, 0.98, -0.72]), W1 = K([0.0, 1.29, 2.246], [0.0, 1.135, -0.72]), W1b = K([0.0, 1.27, 2.15], [0.0, 1.13, -0.72]);
const P1 = K([0.17, 0.57, 1.211], [0.0, 0.265, 0.0]), P1b = K([0.155, 0.55, 1.13], [0.0, 0.262, 0.0]);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [0.95, ...H1], [1.45, ...H2], [3.3, ...H2b], [4.9, ...S1], [6.8, ...S1b], [7.75, ...R1], [8.35, ...R1], [9.0, ...TL], [10.6, ...TLb], [11.6, ...TL2], [13.2, ...TL2],
  [13.95, ...B1], [17.3, ...B1b], [18.3, ...W0], [19.9, ...W1], [22.45, ...W1b], [23.3, ...P1], [26.0, ...P1b], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
// render 2: keep the caption pill on clear ground (context/46 §9). For each wall tile, project its top edge along the camera path:
// it may not appear while the camera puts it in the caption band (y < 470 px; the camera only pulls back from W0, so this is monotonic),
// and it collapses just before the crane down to the payoff carries it into the band (a top-down sweep, all gone by 23.2 s).
const bandTimes = (pts, t0, t1, wantFirst) => { const c = new THREE.PerspectiveCamera(camera.fov, camera.aspect, camera.near, camera.far), q = new THREE.Vector3(), out = pts.map(() => (wantFirst ? 23.2 : 0));
  for (let f = Math.round(t0 * 30); f <= Math.round(t1 * 30); f++) { const t = f / 30, k = cameraAt(t); c.position.copy(k.pos); c.lookAt(k.tgt); c.updateMatrixWorld(); c.updateProjectionMatrix();
    pts.forEach((p, i) => { q.copy(p).add(v3(0, 0.04, 0)).project(c); const y = (1 - q.y) / 2 * 1920, x = (q.x + 1) / 2 * 1080; const inBand = y < 470 && x > 60 && x < 1020;
      if (inBand && wantFirst) out[i] = Math.min(out[i], t); else if (inBand && !wantFirst) out[i] = t + 1 / 30; }); }
  return out; };
const WALL_CLEAR = bandTimes(WALL.map((w) => w.p), 17.3, 22, false), WALL_GONE = bandTimes(WALL.map((w) => w.p), 22.4, 23.2, true), FIVE_GONE = bandTimes(FIRST5.map((cr) => WALL_AT(...cr)), 22.4, 23.2, true);
const tmpM = new THREE.Matrix4(), tmpS = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), ID_Q = new THREE.Quaternion();
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const MOTOR = [T.blend1, T.blend2, [T.verdict + 0.15, T.see + 0.25]];
const runAmt = (t) => MOTOR.reduce((s, [a, b]) => s + clamp(t - a, 0, b - a), 0), running = (t) => Math.max(...MOTOR.map(([a, b]) => win(t, a, b, 0.12, 0.25)));
const PUFF_EV = [T.blend1[0] + 0.32, ...T.odd.map((x) => x + 0.28), T.blend2[0] + 0.45, T.rake[0] + 0.5, T.see - 0.05];
const puffs = makePuffs(PUFF_EV.length);
const rake = makeRake(); stage.add(rake);
const lensFlash = glowSprite(0.16, 0); stage.add(lensFlash);
const dustClip = new THREE.Plane(v3(0, -1, 0), 0); dustMat.clippingPlanes = [dustClip]; dustMat.side = THREE.DoubleSide;
const dustGeo2 = new THREE.CylinderGeometry(JAR_RT - 0.004, JAR_RB - 0.003, JAR_H - 0.006, 40, 1, false); dustGeo2.translate(0, (JAR_H - 0.006) / 2, 0); dust.geometry = dustGeo2;
const JAR_IN = (y) => BL.localToWorld(v3(0, JAR_B + y, 0));

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- the blender: swaps out for your product in the payoff; blades spin while the motor runs; the jar shakes a little
  { const out = ramp(t, T.swap[0], T.swap[0] + 0.35, E.inBack); BL.visible = out < 0.999; BL.scale.setScalar(Math.max(0.001, 1 - out));
    const run = running(t); blades.rotation.y = 70 * runAmt(t); jar.position.x = 0.0016 * run * Math.sin(t * 91); jar.position.z = 0.0012 * run * Math.cos(t * 77);
    jarRim.position.x = jar.position.x; jarRim.position.z = jar.position.z; dialRing.material.color.set(C.mint).multiplyScalar(0.6 + 0.8 * run); BL.updateMatrixWorld(); }
  const mouth = JAR_MOUTH();

  // --- hook: the phone hangs over the open jar (frame 0), drops on "blend?", breaks into shards that swirl, and dust fills the jar
  { const u = ramp(t, ...T.drop, E.in), gone = ramp(t, T.drop[1], T.drop[1] + 0.28); const inJar = JAR_IN(0.095);
    phone.visible = gone < 0.999 && cl < 1; phone.position.copy(PHONE_AT.clone().lerp(inJar, u)); phone.position.y += 0.004 * Math.sin(t * 2.4) * (1 - u) - 0.06 * gone;
    phone.rotation.set(lerp(PHONE_ROT.x, 0.05, u), PHONE_ROT.y + 1.6 * u + 6 * gone, lerp(PHONE_ROT.z, 0.15, u)); phone.scale.setScalar(Math.max(0.001, 1 - 0.85 * gone));
    halo.material.opacity = F0L.halo * (1 - ramp(t, 0.5, 1.4)); halo.scale.setScalar(F0L.haloS); halo.visible = halo.material.opacity > 0.01;
    for (let i = 0; i < NSH; i++) { const b = T.drop[1] + 0.2 * hash(i, 1), dt = t - b, a0 = hash(i, 2) * Math.PI * 2, r = 0.018 + 0.045 * hash(i, 3);
      const live = dt > 0 && t < T.blend1[1] + 0.3 && cl < 1, s = live ? (0.7 + 0.7 * hash(i, 4)) * (1 - 0.85 * ramp(t, b + 0.3, T.blend1[1])) * Math.min(1, dt / 0.05) : 0.0001;
      const p = JAR_IN(0.02 + 0.16 * Math.abs(Math.sin(2.2 * dt + hash(i, 5) * 3)) * (1 - 0.5 * ramp(t, b, T.blend1[1]))); p.x += r * Math.cos(a0 + 16 * dt); p.z += r * Math.sin(a0 + 16 * dt);
      tmpQ.setFromEuler(new THREE.Euler(a0 + 9 * dt, a0 * 2 + 7 * dt, 0)); tmpM.compose(p, tmpQ, tmpS.set(s, s, s)); shards.setMatrixAt(i, tmpM); }
    shards.instanceMatrix.needsUpdate = true; }
  // the odd things arc in from off-screen on "tried", "it", "everything" and vanish into the dust
  ODD.forEach((o, k) => { const tk = T.odd[k], u = ramp(t, tk - 0.4, tk + 0.22, E.inOut), dest = mouth.clone().add(v3(0, -0.05, 0));
    o.visible = t > tk - 0.4 && t < tk + 0.24 && cl < 1; o.position.copy(arc(ODD_FROM[k], dest, u, 0.12)); o.rotation.set(t * 5 + k, t * 3, 0); });
  // dust level (world clip height) and opacity per blending event
  { let lv = 0, op = 0;
    if (t < 4.5) { lv = 0.1 * ramp(t, 0.8, 1.6) + 0.035 * ramp(t, 1.8, 2.6); op = 1 - ramp(t, 3.05, 3.7); }
    else if (t < 12) { lv = 0.085 * ramp(t, 6.3, 7.1); op = 1 - ramp(t, 7.6, 8.3); }
    else { lv = 0.105 * ramp(t, T.verdict + 0.2, T.see + 0.05); op = 1 - ramp(t, 17.9, 18.6); }
    dust.visible = lv > 0.002 && op > 0.01 && BL.visible; dustMat.opacity = 0.93 * op; dustClip.constant = JAR_IN(0.004 + lv).y; DUST_TEX.offset.set(t * 0.9, t * 0.12); }
  // smoke puffs out of the jar mouth
  PUFF_EV.forEach((t0, e) => { for (let j = 0; j < PUFF_N; j++) { const s = puffs[e * PUFF_N + j], u = (t - t0 - 0.04 * j) / 1.25; s.visible = u > 0 && u < 1 && cl < 1 && t0 > 0; if (!s.visible) continue;
    const a = hash(e * 10 + j, 9) * Math.PI * 2, sp = 0.4 + 0.6 * hash(e * 10 + j, 10); s.position.copy(mouth).add(v3(Math.cos(a) * 0.07 * u * sp, 0.015 + 0.2 * u * (0.6 + 0.4 * sp), Math.sin(a) * 0.05 * u * sp));
    s.scale.setScalar(0.05 + 0.15 * Math.pow(u, 0.6)); s.material.opacity = 0.6 * Math.pow(Math.sin(Math.PI * u), 0.8) * (1 - 0.3 * u); } });

  // --- super hook: the set. Clapperboard slides in (2006) and claps; the founder pops up; a rake handle is chewed down; REC on "camera"
  { const ci = ramp(t, T.year - 0.25, T.year + 0.2, E.out), co = ramp(t, 13.25, 13.7, E.in); clapG.visible = ci > 0.001 && co < 0.999 && cl < 1;
    clapG.position.copy(CLAP_AT).add(v3(-0.6 * (1 - ci) - 0.6 * co, 0, 0)); clapG.rotation.y = 0.3; clapArm.rotation.z = 0.55 * (1 - ramp(t, T.clap - 0.09, T.clap, E.in)) + 0.06 * squash(t, T.clap, 1) ; }
  { const s = E.outBack(ramp(t, T.founder, T.founder + 0.4)) * (1 - ramp(t, 7.85, 8.2, E.inBack)); founder.visible = s > 0.002 && cl < 1; founder.scale.setScalar(Math.max(0.001, s)); /* exits after the "camera" beat, so later shots stay clear */
    founder.rotation.y = 0.35 + 0.08 * Math.sin(t * 0.9) + 0.45 * ramp(t, T.rec - 0.1, T.rec + 0.35); founder.rotation.x = -0.05 * win(t, ...T.blend2, 0.3, 0.3); }
  { const ru = ramp(t, T.rake[0] - 0.3, T.rake[0], E.in), chew = ramp(t, T.rake[0], T.rake[1], E.inOut); rake.visible = t > T.rake[0] - 0.3 && t < T.rake[1] + 0.05 && cl < 1;
    rake.position.copy(JAR_IN(0.02)).add(v3(0.008, 0.25 * (1 - ru), 0)); rake.rotation.set(0.05, t * 2, 0.14 + 0.02 * Math.sin(t * 60) * chew); rake.scale.set(1, Math.max(0.05, 1 - 0.85 * chew), 1); }
  { const on = t >= T.rec && t < 13.3; recDot.material.color.set(on ? C.mint : "#3A5560"); recGlow.position.copy(CAMG.localToWorld(v3(0.025, 0.437, 0.04)));
    recGlow.material.opacity = on ? 0.55 + 0.35 * Math.sin((t - T.rec) * 6) : 0; recGlow.visible = on && cl < 1; }

  // --- build: five tiles fly out of the lens into a row; the $50 tag; six day tiles light up; views stream into the tiles
  const lens = LENS_W(); lensFlash.position.copy(lens); lensFlash.material.opacity = 0.8 * Math.max(...[0, 1, 2, 3, 4].map((i) => win(t, T.tiles[0] + i * 0.08, T.tiles[0] + i * 0.08 + 0.2, 0.03, 0.15))); lensFlash.visible = lensFlash.material.opacity > 0.01 && cl < 1;
  tiles5.forEach((g, i) => { const t0 = T.tiles[0] + i * 0.08, u = ramp(t, t0, t0 + 0.45, E.inOut), w = ramp(t, 13.3 + i * 0.04, 13.9 + i * 0.04, E.inOut);
    g.visible = t > t0 && cl < 1; const row = ROW_AT(i), slot = WALL_AT(...FIRST5[i]), park = slot.clone().add(v3(0, 0.9, 0.25)), v = ramp(t, T.wallIn[0] + i * 0.05, T.wallIn[1] - 0.2 + i * 0.05, E.out);
    g.position.copy(v > 0 ? park.lerp(slot, v) : w > 0 ? arc(row, park, w, 0.2) : arc(lens, row, u, 0.1)); /* parked above the frame during the format loop, then they drop into the wall */
    g.scale.setScalar(Math.max(0.001, lerp(0.5, 1, u) * lerp(1, WTS, w) * (1 - E.in(ramp(t, FIVE_GONE[i] - 0.15, FIVE_GONE[i]))))); if (t >= FIVE_GONE[i]) g.visible = false; /* render 2: the wall clears for the payoff */ g.rotation.set(0, (1 - u) * -0.35, 0);
    const glow = 0.9 * ramp(t, T.views[0] + 0.2, T.views[1]) * (1 - ramp(t, 13.2, 13.6)) + 0.8 * win(t, T.glow219, 22.4, 0.2, 0.5); g.userData.f.material.color.setScalar((1 + glow) * (1 - 0.6 * ramp(t, 22.5, 23.2)) * (1 - cl)); });
  { const d = ramp(t, T.tag50 - 0.05, T.tag50 + 0.3, E.out), gone = ramp(t, T.days[0] - 0.25, T.days[0] + 0.05); tag50.visible = d > 0.001 && gone < 0.999 && cl < 1;
    tag50.position.set(-0.085, lerp(1.1, 0.585, d) + 0.5 * gone * gone, -0.02); tag50.rotation.set(0, 0, 0.25 * Math.sin((t - T.tag50) * 7) * Math.exp(-(t - T.tag50) * 2.2) * (t > T.tag50 ? 1 : 0)); }
  days.forEach((p, i) => { const t0 = T.days[0] + i * 0.12, s = E.outBack(ramp(t, T.days[0] - 0.2 + i * 0.03, T.days[0] + 0.1 + i * 0.03)) * (1 - ramp(t, 13.25, 13.55, E.in));
    p.visible = s > 0.002 && cl < 1; p.scale.setScalar(Math.max(0.001, s)); p.material.map = DAY_TEX[i][t >= t0 ? 1 : 0]; p.position.y = 0.585 + 0.006 * pulse(t, t0, 0.25); });
  { const st = t < 16 ? T.views[0] : T.glow219, span = t < 16 ? 0.75 : 1.2;
    for (let i = 0; i < NV; i++) { const v = VP[i], ts = st + span * v.d, u = clamp((t - ts) / 0.45); let p = null;
      if (u > 0 && u < 1 && cl < 1) { if (t < 16) p = v.from.clone().lerp(ROW_AT(v.tile), E.in(u)); else { const k = Math.floor(v.d * WALL.length) % WALL.length, a = hash(i, 11) * Math.PI * 2; p = WALL_C.clone().add(v3(Math.cos(a) * 0.9, Math.sin(a) * 1.0, 0.35)).lerp(WALL[k].p, E.in(u)); } }
      tmpM.compose(p || v3(0, -1, 0), ID_Q, tmpS.setScalar(p ? 1 : 0.0001)); viewsPts.setMatrixAt(i, tmpM); }
    viewsPts.instanceMatrix.needsUpdate = true; }

  // --- proof 1: the format loop — the question card; the carousel turns to a new object; it drops; the dust is the verdict
  { const ci = E.outBack(ramp(t, T.card, T.card + 0.35)), co = ramp(t, 17.35, 17.65, E.inBack); qCardBlend.visible = ci > 0.002 && co < 0.999 && cl < 1;
    qCardBlend.position.set(0, lerp(0.84, 0.675, ci), 0.0); qCardBlend.scale.setScalar(Math.max(0.001, ci * (1 - co) * (1 + 0.18 * pulse(t, T.sameQ, 0.5)))); qCardBlend.lookAt(camera.position); }
  { const ci = E.outBack(ramp(t, T.card + 0.15, T.card + 0.55)), phi = -Math.PI * ramp(t, ...T.newObj, E.inOut), sel = 2, toC = ramp(t, T.newObj[1] + 0.02, T.verdict - 0.04, E.inOut), fall = ramp(t, T.verdict, T.verdict + 0.18, E.in);
    const rest = 1 - ramp(t, 17.3, 17.6, E.inBack); /* the next objects keep waiting: more episodes to come */
    CAR.forEach((o, i) => { const th = HALF + i * HALF + phi, ring = v3(CAR_R * Math.cos(th), CAR_Y, CAR_R * Math.sin(th)); let s = ci;
      if (i === sel) { const center = v3(0, CAR_Y - 0.02, 0); o.position.copy(ring.lerp(center, toC)).lerp(JAR_IN(0.07), fall); s = ci * (1 - 0.85 * ramp(t, T.verdict + 0.2, T.see - 0.05)); o.visible = ci > 0.002 && t < T.see && cl < 1; if (fall > 0.99) o.position.add(v3(0.004 * Math.sin(t * 70), 0, 0.004 * Math.cos(t * 63))); }
      else { o.position.copy(ring); s = ci * rest; o.visible = s > 0.002 && cl < 1; }
      o.position.y += i === sel ? 0 : 0.004 * Math.sin(t * 3 + i); o.rotation.set(i === sel && fall > 0.99 ? t * 9 : 0, t * (i === sel && fall > 0.99 ? 14 : 1.2) + i, i === 0 ? 0.2 : 0); o.scale.setScalar(Math.max(0.001, s * CAR_S)); }); }

  // --- proof 2: the wall of 120 grows around the first five; it glows on "219 million views"; dims behind the payoff
  { const bright = (1 + 0.7 * win(t, T.glow219, 22.4, 0.2, 0.5)) * (1 - 0.62 * ramp(t, 22.5, 23.2)) * (1 - cl), col = new THREE.Color(1, 1, 1).multiplyScalar(bright);
    WALL.forEach((w, k) => { const tk = T.wall[0] + (T.wall[1] - T.wall[0] - 0.25) * Math.pow(w.d / wallMax, 1.5) /* render 2: inner ring first, from "6" */, tg = Math.max(tk, WALL_CLEAR[k]), s = E.outBack(ramp(t, tg, tg + 0.25)) * (1 - E.in(ramp(t, WALL_GONE[k] - 0.15, WALL_GONE[k]))); const sc = Math.max(0.0001, s); /* render 2: the wall shrinks away as the camera cranes down, so the payoff captions sit on clear ground */
      tmpM.compose(w.p, ID_Q, tmpS.set(sc, sc, sc)); wallTiles.setMatrixAt(k, tmpM); tmpM.compose(w.p.clone().add(v3(0, 0, -0.003)), ID_Q, tmpS.set(sc, sc, sc)); wallBack.setMatrixAt(k, tmpM); wallTiles.setColorAt(k, col); });
    wallTiles.instanceMatrix.needsUpdate = true; wallBack.instanceMatrix.needsUpdate = true; if (wallTiles.instanceColor) wallTiles.instanceColor.needsUpdate = true;
    const any = t >= T.wall[0] && t < 23.25 && cl < 1; wallTiles.visible = any; wallBack.visible = any; wallGlow.material.opacity = 0.4 * win(t, T.glow219, 22.4, 0.2, 0.5); wallGlow.visible = wallGlow.material.opacity > 0.01; }

  // --- payoff: your product rises where the blender stood; a WILL IT …? card; people gather; a loop arrow on "answered again"
  { const ex = 1 - ramp(t, T.ctaClear[0] - 0.05, T.ctaClear[0] + 0.15, E.inBack), pi = E.outBack(ramp(t, T.swap[0] + 0.3, T.swap[1])) * ex; PRODUCT.visible = pi > 0.002 && cl < 1; PRODUCT.scale.setScalar(Math.max(0.001, pi)); /* the payoff props clear before the CTA tile rises */ PRODUCT.rotation.y = -0.25 + 0.1 * Math.sin(t * 0.8);
    const qi = E.outBack(ramp(t, T.qCard - 0.05, T.qCard + 0.3)); qCardYour.visible = qi * ex > 0.002 && cl < 1; qCardYour.position.set(0, lerp(0.55, BENCH_TOP + 0.235, qi), 0.0);
    qCardYour.scale.setScalar(Math.max(0.001, ex * qi * (1 + 0.16 * pulse(t, 25.77, 0.45) + 0.1 * pulse(t, 25.32, 0.4)))); qCardYour.lookAt(camera.position);
    people.forEach((n, i) => { const s = ex * E.outBack(ramp(t, T.people + i * 0.06, T.people + 0.3 + i * 0.06)); n.visible = s > 0.002 && cl < 1; n.scale.setScalar(Math.max(0.001, s)); n.position.y = PEOPLE_AT[i].y + 0.012 * Math.abs(Math.sin((t - T.people) * 7 + i)) * win(t, T.people, 25.6, 0.1, 0.4); });
    const li = ex * E.outBack(ramp(t, T.loop[0], T.loop[0] + 0.3)); loopG.visible = li > 0.002 && cl < 1; loopG.scale.setScalar(Math.max(0.001, li)); loopG.rotation.y = -(t - T.loop[0]) * 3.2; }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l6M", T.lab6M); lab("lSame", T.labSame); lab("l219", T.lab219); lab("lRep", T.labRep);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}

{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29/30: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
