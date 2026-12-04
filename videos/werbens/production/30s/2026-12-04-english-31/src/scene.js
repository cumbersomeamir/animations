// Werbens · 30 s English-31 — "DON'T BUY THIS?" (Patagonia's "Don't Buy This Jacket" ad, The New York Times, Black Friday
// 2011: the ad's own figures — 135 liters of water to make the jacket, two-thirds its weight in waste on the way to the warehouse —
// and its Common Threads pledge: we help you repair your gear, you fix what's broken; no price, no discount: buy less), in the accepted
// 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-04). Original props;
// no Patagonia logo, label or jacket design; no newspaper masthead.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "DON'T BUY THIS JACKET? 135 LITERS 2/3 ITS WEIGHT NO DISCOUNT $ % OFF PROMISE THE REPAIR SALE FRI · NOV 25 2011 0123456789 Werbens")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL press table — a generic fleece
// jacket on a wire hanger (no Patagonia logo, label, colours or cut), a generic newspaper page and stack (no masthead or logo; the
// headline words are set in the app's display face), sale tags and bags, a date card, a water tank, a balance with a basket of
// scraps, a pledge card (five rows: the second is REPAIR, as in the ad), a rip, a needle, a patch, a price tag with a % OFF sticker, a rail of
// copies, a lifespan bar, your product, a repair tag and a receipt. Palette: app.werbens.com.
const HALF = Math.PI / 2;
scene.fog.near = 3.4; // english-31: the rack shot sits ~2.8 m out; push the fog back so it keeps its contrast
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), metal: mat("#94A3B8", { roughness: 0.25, metalness: 0.6 }),
  steel: mat("#CBD5E1", { roughness: 0.18, metalness: 0.85 }), slate: mat("#7C8BA1", { roughness: 0.45 }), teal: mat(C3.teal, { roughness: 0.35 }), mint: mat(C3.mint, { roughness: 0.3 }),
  white: mat(C3.mintw, { roughness: 0.5, clearcoat: 0.3 }), glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.55, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24, open = false) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const sph = (r, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), m); o.position.set(x, y, z); o.castShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

// --- the jacket: an original, generic full-zip fleece (extruded body, capsule sleeves, stand-up collar, mint zip); no logo or label
const FLEECE_BUMP = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#808080"; k.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 90 + Math.floor(hash(i, 1) * 120); k.fillStyle = `rgb(${v},${v},${v})`; k.beginPath(); k.arc(hash(i, 2) * w, hash(i, 3) * h, 1 + hash(i, 4) * 2.2, 0, Math.PI * 2); k.fill(); } });
FLEECE_BUMP.wrapS = FLEECE_BUMP.wrapT = THREE.RepeatWrapping; FLEECE_BUMP.repeat.set(3, 3);
const fleece = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.86, sheen: 1, sheenColor: new THREE.Color("#9FF3EA"), sheenRoughness: 0.45, bumpMap: FLEECE_BUMP, bumpScale: 1.2 });
const JK_COL = "#2F6E7D", JK_TRIM = "#1E4A57";
const JK_D = 0.05, JK_BEV = 0.011, JK_FRONT = JK_D / 2 + JK_BEV + 0.0008; // front face z (decals sit just above it)
const bodyShape = (() => { const s = new THREE.Shape(); s.moveTo(-0.05, 0); s.lineTo(-0.148, -0.034); s.quadraticCurveTo(-0.162, -0.042, -0.158, -0.07); s.lineTo(-0.145, -0.15);
  s.lineTo(-0.14, -0.395); s.quadraticCurveTo(-0.14, -0.41, -0.125, -0.41); s.quadraticCurveTo(0, -0.418, 0.125, -0.41); s.quadraticCurveTo(0.14, -0.41, 0.14, -0.395);
  s.lineTo(0.145, -0.15); s.lineTo(0.158, -0.07); s.quadraticCurveTo(0.162, -0.042, 0.148, -0.034); s.lineTo(0.05, 0); s.quadraticCurveTo(0, -0.03, -0.05, 0); return s; })();
const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, { depth: JK_D, bevelEnabled: true, bevelThickness: JK_BEV, bevelSize: 0.008, bevelSegments: 3, curveSegments: 16 }); bodyGeo.translate(0, 0, -JK_D / 2);
const sleeveGeo = new THREE.CapsuleGeometry(0.037, 0.27, 8, 20), cuffGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.03, 20), collarGeo = new THREE.TorusGeometry(0.05, 0.016, 10, 28);
function makeJacket(col = JK_COL, trim = JK_TRIM, detail = true) {
  const g = new THREE.Group(), fm = fleece(col), tm = fleece(trim);
  const body = new THREE.Mesh(bodyGeo, fm); body.castShadow = true; body.receiveShadow = true; g.add(body);
  [-1, 1].forEach((s) => { const sl = new THREE.Mesh(sleeveGeo, fm); sl.position.set(s * 0.178, -0.2, -0.004); sl.rotation.z = s * 0.13; sl.castShadow = true; g.add(sl);
    const cf = new THREE.Mesh(cuffGeo, tm); cf.position.set(s * 0.2, -0.375, -0.004); cf.rotation.z = s * 0.13; g.add(cf); });
  const cl_ = new THREE.Mesh(collarGeo, tm); cl_.rotation.x = HALF; cl_.scale.set(1, 0.62, 1); cl_.position.set(0, -0.006, 0.002); cl_.castShadow = true; g.add(cl_);
  g.add(box(0.27, 0.026, JK_D + 2 * JK_BEV + 0.002, tm, 0, -0.398, 0, 0.008)); // hem band
  if (detail) { g.add(box(0.0075, 0.39, 0.003, M.glowMint, 0, -0.215, JK_FRONT, 0.002)); g.add(box(0.016, 0.03, 0.005, M.steel, 0.0, -0.045, JK_FRONT + 0.002, 0.003)); // zip + pull
    const pz = box(0.06, 0.005, 0.003, M.mint, -0.072, -0.12, JK_FRONT, 0.002); pz.rotation.z = -0.12; g.add(pz); } // chest-pocket zip
  return g; }
// a wire hanger (hook + shoulders); the jacket's collar top is the group origin, the hook tops out at y 0.078
const wire = (pts, r = 0.0032) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => v3(...p))), 40, r, 8, false), M.steel);
function makeHanger() { const g = new THREE.Group();
  g.add(wire([[0.0, 0.03, 0], [0.0, 0.05, 0], [0.004, 0.066, 0], [0.018, 0.076, 0], [0.03, 0.066, 0], [0.028, 0.052, 0]]));
  g.add(wire([[0.0, 0.03, 0], [-0.04, 0.0, -0.012], [-0.15, -0.045, -0.012]])); g.add(wire([[0.0, 0.03, 0], [0.04, 0.0, -0.012], [0.15, -0.045, -0.012]])); return g; }
const JK = makeJacket(); stage.add(JK); const hanger = makeHanger(); JK.add(hanger);
const HOOK_Y = 0.078;
const halo = glowSprite(1.0, 0); halo.position.set(0, 0.45, -0.5); stage.add(halo); // back-light behind the hanging jacket (frame 0)

// --- the newspaper: a stack with a generic page on top (rules + grey text bars, no masthead); the headline is printed on it word by word
const PAGE_W = 0.6, PAGE_D = 0.86, STACK_H = 0.1;
const PAGE_TEX = canvasTex(600, 860, (k, w, h) => { k.fillStyle = "#DCE6E9"; k.fillRect(0, 0, w, h);
  k.fillStyle = "#1B2638"; k.fillRect(24, 22, w - 48, 3); k.fillRect(24, 29, w - 48, 1.5); // generic top rules
  for (let x = 24; x < w - 30; x += 46) { k.fillStyle = "rgba(27,38,56,0.32)"; k.fillRect(x, 10, 30, 5); }
  k.fillStyle = "#1B2638"; k.fillRect(24, 660, w - 48, 2);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 14; r++) { const x = 24 + c * 140, y = 676 + r * 12, ww = 124 - (r === 13 ? 50 : (hash(c, r) * 14)); k.fillStyle = "rgba(27,38,56,0.38)"; k.fillRect(x, y, ww, 6); }
  k.fillStyle = "rgba(27,38,56,0.12)"; k.fillRect(0, 0, w, 2); });
const EDGE_TEX = canvasTex(256, 64, (k, w, h) => { k.fillStyle = "#C9D4D8"; k.fillRect(0, 0, w, h); for (let y = 1; y < h; y += 3) { k.fillStyle = `rgba(90,104,124,${0.25 + 0.25 * hash(y, 9)})`; k.fillRect(0, y, w, 1); } });
const NEWS = new THREE.Group(); stage.add(NEWS);
{ const sm = new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 }); const st = new THREE.Mesh(new THREE.BoxGeometry(PAGE_W, STACK_H, PAGE_D), [sm, sm, mat("#DCE6E9", { roughness: 0.9 }), sm, sm, sm]);
  st.position.y = STACK_H / 2; st.castShadow = true; st.receiveShadow = true; NEWS.add(st);
  const pg = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_D), new THREE.MeshStandardMaterial({ map: PAGE_TEX, roughness: 0.85 })); pg.rotation.x = -HALF; pg.position.y = STACK_H + 0.0012; pg.receiveShadow = true; NEWS.add(pg); }
const WORDS = ["DON'T", "BUY", "THIS", "JACKET"], WORD_H = 0.056;
const wordTex = WORDS.map((wd) => { const cv = document.createElement("canvas"), k = cv.getContext("2d"); k.font = '400 120px "IDBK"'; const ww = Math.ceil(k.measureText(wd).width) + 12; cv.width = ww; cv.height = 140;
  k.font = '400 120px "IDBK"'; k.fillStyle = "#0B1120"; k.textBaseline = "alphabetic"; k.fillText(wd, 6, 116); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return { tx, ar: ww / 140 }; });
const wordGap = 0.018, wordScale = Math.min(1, (PAGE_W - 0.05 - wordGap * 3) / wordTex.reduce((s, w) => s + w.ar * WORD_H, 0));
const printed = []; { let x = -wordTex.reduce((s, w) => s + w.ar * WORD_H * wordScale, 0) / 2 - wordGap * 1.5;
  wordTex.forEach((w, i) => { const ww = w.ar * WORD_H * wordScale, p = plane(ww, WORD_H * wordScale, w.tx, { depthWrite: false }); p.rotation.x = -HALF; p.position.set(x + ww / 2, STACK_H + 0.002, -0.33); p.renderOrder = 3; NEWS.add(p); printed.push(p); x += ww + wordGap; }); }
const LIE_AT = v3(0, STACK_H + JK_FRONT - 0.002, -0.2); // the jacket lying face-up on the page (collar towards the headline)

// --- Black Friday: sale tags and shopping bags blow past the camera; a date card (FRI · NOV 25 · 2011)
const SALE_TEX = canvasTex(256, 150, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(46, 0); k.lineTo(w - 14, 0); k.quadraticCurveTo(w, 0, w, 14); k.lineTo(w, h - 14); k.quadraticCurveTo(w, h, w - 14, h); k.lineTo(46, h); k.lineTo(0, h / 2); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(30, h / 2, 9, 0, Math.PI * 2); k.fill(); k.fillStyle = "#316879"; k.font = '400 70px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; fitText(k, "SALE", "IDBK", 170, 70); k.fillText("SALE", 150, h / 2 + 4); });
const NTAG = 14, NBAG = 5, storm = [];
for (let i = 0; i < NTAG; i++) { const p = plane(0.085, 0.05, SALE_TEX, { side: THREE.DoubleSide }); p.renderOrder = 8; stage.add(p); storm.push(p); }
for (let i = 0; i < NBAG; i++) { const g = new THREE.Group(); g.add(box(0.06, 0.068, 0.028, i % 2 ? M.teal : M.mint, 0, 0, 0, 0.004)); g.add(box(0.048, 0.01, 0.029, i % 2 ? M.mint : M.teal, 0, 0.016, 0, 0.002));
  [-1, 1].forEach((s) => { const hd = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0025, 6, 20, Math.PI), M.ink); hd.position.set(s * 0.014, 0.034, 0); g.add(hd); }); stage.add(g); storm.push(g); }
const CARD_TEX = (txt, w0 = 680, fs = 74) => canvasTex(w0, 160, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 0, 0, w, h, 34); k.strokeStyle = "rgba(127,231,220,0.7)"; k.lineWidth = 6; k.beginPath(); k.roundRect(5, 5, w - 10, h - 10, 30); k.stroke();
  k.fillStyle = "#F0FDFA"; k.textAlign = "center"; k.textBaseline = "middle"; fitText(k, txt, "IDXB", w - 70, fs); k.fillText(txt, w / 2, h / 2 + 4); });
const dateCard = new THREE.Group(); { dateCard.add(box(0.3, 0.071, 0.006, M.ink, 0, 0, -0.0035, 0.012)); const f = plane(0.296, 0.0697, CARD_TEX("FRI · NOV 25 · 2011")); dateCard.add(f); } stage.add(dateCard);

// --- 135 liters: a glass tank that fills beside the hanging jacket (tick marks on the front pane)
const TK_W = 0.3, TK_H = 0.36, TK_D = 0.24;
const glassMat = new THREE.MeshPhysicalMaterial({ color: "#D9FFF9", transparent: true, opacity: 0.16, roughness: 0.04, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, emissive: "#7FE7DC", emissiveIntensity: 0.05 });
const TANK = new THREE.Group(); stage.add(TANK);
{ const gl = new THREE.Mesh(new THREE.BoxGeometry(TK_W, TK_H, TK_D), glassMat); gl.position.y = TK_H / 2; gl.renderOrder = 4; TANK.add(gl);
  for (const x of [-1, 1]) for (const z of [-1, 1]) TANK.add(box(0.012, TK_H, 0.012, M.ink, x * TK_W / 2, TK_H / 2, z * TK_D / 2, 0.003));
  for (const y of [0.006, TK_H]) for (const z of [-1, 1]) TANK.add(box(TK_W, 0.012, 0.012, M.ink, 0, y, z * TK_D / 2, 0.003));
  for (const y of [0.006, TK_H]) for (const x of [-1, 1]) TANK.add(box(0.012, 0.012, TK_D, M.ink, x * TK_W / 2, y, 0, 0.003));
  for (let k = 1; k <= 5; k++) { const tk = new THREE.Mesh(new THREE.PlaneGeometry(k % 5 ? 0.022 : 0.04, 0.0035), new THREE.MeshBasicMaterial({ color: C.mintw, toneMapped: false, transparent: true, opacity: 0.6 })); tk.position.set(-TK_W / 2 + 0.03, k * TK_H / 5.6, TK_D / 2 + 0.0025); TANK.add(tk); } }
const waterGeo = new THREE.BoxGeometry(TK_W - 0.014, 1, TK_D - 0.014); waterGeo.translate(0, 0.5, 0);
const water = new THREE.Mesh(waterGeo, new THREE.MeshPhysicalMaterial({ color: "#5CE0D2", transparent: true, opacity: 0.72, roughness: 0.08, clearcoat: 1, emissive: "#2BA89C", emissiveIntensity: 0.5, depthWrite: false }));
water.position.y = 0.012; water.renderOrder = 3; TANK.add(water);
const stream = cyl(0.011, 0.011, 1, new THREE.MeshPhysicalMaterial({ color: "#7FE7DC", transparent: true, opacity: 0.6, roughness: 0.05, emissive: "#316879", emissiveIntensity: 0.4 }), 0, 0, 0, 16); stream.geometry.translate(0, 0.5, 0); stream.castShadow = false; TANK.add(stream);
const spout = new THREE.Group(); TANK.add(spout); { const pm = M.metal; const hp = cyl(0.014, 0.014, 0.62, pm, 0.31, 0.47, 0, 16); hp.rotation.z = HALF; spout.add(hp); spout.add(sph(0.016, pm, 0, 0.47, 0)); spout.add(cyl(0.014, 0.012, 0.05, pm, 0, 0.445, 0, 16)); } // a plain pipe in from the right
const SPOUT_Y = 0.42;
const drips = [0, 1, 2, 3, 4, 5].map(() => { const d = sph(0.007, water.material); TANK.add(d); return d; });
const TANK_AT = v3(0.21, 0, 0.02);

// --- two-thirds its weight: a balance (post, beam) — the jacket hangs on the left, a basket of fabric scraps on the right
const BEAM = new THREE.Group(); stage.add(BEAM); const BEAM_X = 0.08, BEAM_Y = 0.8, ARM = 0.25;
BEAM.add(cyl(0.012, 0.012, BEAM_Y, M.metal, 0, BEAM_Y / 2, 0, 20)); BEAM.add(cyl(0.07, 0.08, 0.016, M.ink, 0, 0.008, 0, 40)); BEAM.add(sph(0.016, M.mint, 0, BEAM_Y, 0.0));
const beamBar = new THREE.Group(); beamBar.position.y = BEAM_Y; BEAM.add(beamBar); beamBar.add(box(2 * ARM + 0.03, 0.014, 0.022, M.ink, 0, 0, 0, 0.005));
[-1, 1].forEach((s) => beamBar.add(sph(0.011, M.mint, s * ARM, 0, 0)));
const needle_ = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.07, 12), M.glowMint); needle_.rotation.z = Math.PI; needle_.position.y = -0.045; beamBar.add(needle_); // the balance pointer
const basket = new THREE.Group(); BEAM.add(basket);
{ const bw = cyl(0.085, 0.06, 0.06, M.dark, 0, 0, 0, 36, true); bw.material = bw.material.clone(); bw.material.side = THREE.DoubleSide; basket.add(bw); basket.add(cyl(0.06, 0.06, 0.004, M.dark, 0, -0.03, 0, 36));
  const rim_ = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.004, 8, 40), M.mint); rim_.rotation.x = HALF; rim_.position.y = 0.03; basket.add(rim_);
  [0, 1, 2].forEach((i) => { const a = (i / 3) * Math.PI * 2 + 0.4, top = v3(0, 0.2, 0), bot = v3(Math.cos(a) * 0.082, 0.03, Math.sin(a) * 0.082); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, top.distanceTo(bot), 6), M.slate);
    s.position.copy(top).add(bot).multiplyScalar(0.5); s.quaternion.setFromUnitVectors(v3(0, 1, 0), bot.clone().sub(top).normalize()); basket.add(s); }); }
const BASKET_DROP = 0.2; // basket rim hangs this far under the beam end
const NSC = 16, SC_COL = [M.teal, M.slate, mat("#3E7F8E", { roughness: 0.8 }), M.dark];
const scraps = []; for (let i = 0; i < NSC; i++) { const s = box(0.028 + 0.02 * hash(i, 1), 0.006, 0.02 + 0.016 * hash(i, 2), SC_COL[i % 4], 0, 0, 0, 0.002); stage.add(s); scraps.push(s); }

// --- the pledge (Common Threads): a card with five rows — the second reads REPAIR, the others are bars (sparse type)
const PLEDGE_TEX = canvasTex(600, 380, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 0, 0, w, h, 34); k.strokeStyle = "rgba(127,231,220,0.7)"; k.lineWidth = 6; k.beginPath(); k.roundRect(5, 5, w - 10, h - 10, 30); k.stroke();
  [0, 2, 3, 4].forEach((r) => { k.fillStyle = "rgba(124,139,161,0.55)"; rr(k, 56, 42 + r * 66, [300, 0, 250, 280, 320][r], 22, 11); }); });
const pledge = new THREE.Group(); { pledge.add(box(0.25, 0.158, 0.006, M.ink, 0, 0, -0.0035, 0.014)); pledge.add(plane(0.245, 0.155, PLEDGE_TEX)); } stage.add(pledge);
const REP_ROW_TEX = canvasTex(420, 90, (k, w, h) => { k.fillStyle = "#7FE7DC"; rr(k, 0, 0, w, h, 26); k.fillStyle = "#0B1120"; k.textAlign = "center"; k.textBaseline = "middle"; fitText(k, "REPAIR", "IDBK", w - 50, 70); k.fillText("REPAIR", w / 2, h / 2 + 3); });
const repRow = plane(0.17, 0.0364, REP_ROW_TEX); repRow.position.set(-0.012, 0.155 / 2 - (42 + 66 + 11) / 380 * 0.155, 0.002); repRow.renderOrder = 5; pledge.add(repRow);
const repGlow = glowSprite(0.25, 0); repGlow.position.set(-0.012, repRow.position.y, -0.01); pledge.add(repGlow);

// --- the rip, the needle and thread, the stitches and the patch (children of the jacket, on its front face, lower left)
const RIP_AT = v3(-0.062, -0.285, JK_FRONT + 0.0006);
const RIP_TEX = canvasTex(256, 96, (k, w, h) => { k.fillStyle = "#0B1120"; k.beginPath(); k.moveTo(8, h / 2); for (let x = 8; x <= w - 8; x += 12) k.lineTo(x, h / 2 - 8 - 22 * Math.sin(Math.PI * x / w) * (0.6 + 0.4 * hash(x, 1))); for (let x = w - 8; x >= 8; x -= 12) k.lineTo(x, h / 2 + 8 + 20 * Math.sin(Math.PI * x / w) * (0.6 + 0.4 * hash(x, 2))); k.closePath(); k.fill();
  k.strokeStyle = "rgba(159,243,234,0.55)"; k.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = 18 + hash(i, 3) * (w - 36), s = hash(i, 4) > 0.5 ? 1 : -1; k.beginPath(); k.moveTo(x, h / 2 + s * 16 * Math.sin(Math.PI * x / w)); k.lineTo(x + 4, h / 2 + s * (30 * Math.sin(Math.PI * x / w) + 6)); k.stroke(); } });
const rip = plane(0.105, 0.04, RIP_TEX, { depthWrite: false }); rip.position.copy(RIP_AT); rip.rotation.z = -0.12; rip.renderOrder = 3; JK.add(rip);
const stitches = [0, 1, 2, 3, 4, 5].map((i) => { const s = box(0.0035, 0.03, 0.003, M.glowMint, RIP_AT.x - 0.04 + i * 0.016, RIP_AT.y + (-0.04 + i * 0.016) * Math.tan(-0.12), RIP_AT.z + 0.001, 0.0015); s.rotation.z = 0.35; JK.add(s); return s; });
const needleG = new THREE.Group(); { const n = cyl(0.0018, 0.0018, 0.07, M.steel, 0, 0, 0, 10); needleG.add(n); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.0018, 0.012, 10), M.steel); tip.position.y = -0.041; tip.rotation.z = Math.PI; needleG.add(tip);
  const eye = new THREE.Mesh(new THREE.TorusGeometry(0.003, 0.0008, 6, 12), M.steel); eye.position.y = 0.036; needleG.add(eye);
  needleG.add(wire([[0, 0.036, 0], [0.02, 0.07, 0.01], [0.06, 0.08, 0.02], [0.1, 0.06, 0.03], [0.13, 0.1, 0.03]], 0.0013)); needleG.children[needleG.children.length - 1].material = M.glowMint; } stage.add(needleG);
const PATCH_TEX = canvasTex(256, 168, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7FE7DC"); g.addColorStop(1, "#5CE0D2"); k.fillStyle = g; rr(k, 0, 0, w, h, 36);
  k.strokeStyle = "#0F172A"; k.lineWidth = 5; k.setLineDash([14, 10]); k.beginPath(); k.roundRect(16, 16, w - 32, h - 32, 24); k.stroke(); });
const patch = new THREE.Group(); { const b = box(0.122, 0.08, 0.005, mat("#5CE0D2", { roughness: 0.7 }), 0, 0, -0.0026, 0.012); patch.add(b); const f = plane(0.12, 0.078, PATCH_TEX); f.position.z = 0.0002; patch.add(f); } JK.add(patch);
const patchGlow = glowSprite(0.3, 0); stage.add(patchGlow);

// --- no price, no discount: a Black Friday price tag — a "$" with blank digits (struck) and a % OFF sticker (drops off)
const PRICE_TEX = canvasTex(560, 320, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(90, 0); k.lineTo(w - 26, 0); k.quadraticCurveTo(w, 0, w, 26); k.lineTo(w, h - 26); k.quadraticCurveTo(w, h, w - 26, h); k.lineTo(90, h); k.lineTo(0, h / 2); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(56, h / 2, 17, 0, Math.PI * 2); k.fill(); k.font = '400 200px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillStyle = "#316879"; k.fillText("$", 205, h / 2 + 10);
  k.fillStyle = "rgba(124,139,161,0.55)"; rr(k, 290, 120, 92, 112, 18); rr(k, 400, 120, 92, 112, 18); });
const chart = new THREE.Group(); { const f = plane(0.28, 0.16, PRICE_TEX, { side: THREE.DoubleSide }); chart.add(f); const sh = plane(0.28, 0.16, PRICE_TEX, { color: "#1B2638", side: THREE.DoubleSide }); sh.position.set(0.004, -0.004, -0.003); chart.add(sh); } stage.add(chart);
const STICK_TEX = canvasTex(200, 200, (k, w, h) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2); k.fill(); k.strokeStyle = "#0F172A"; k.lineWidth = 5; k.setLineDash([10, 8]); k.beginPath(); k.arc(w / 2, h / 2, w / 2 - 14, 0, Math.PI * 2); k.stroke();
  k.fillStyle = "#0B1120"; k.textAlign = "center"; k.textBaseline = "middle"; k.font = '400 84px "IDBK"'; k.fillText("%", w / 2, h / 2 - 16); k.font = '400 44px "IDBK"'; k.fillText("OFF", w / 2, h / 2 + 44); });
const sticker = plane(0.085, 0.085, STICK_TEX, { side: THREE.DoubleSide }); sticker.renderOrder = 5; chart.add(sticker); const STICK_AT = v3(0.105, 0.05, 0.004);
const strike = box(0.2, 0.02, 0.006, M.ink, -0.04, 0, 0.006, 0.008); strike.rotation.z = 0.5; chart.add(strike); /* across the $ and its blank digits */

// --- buy less: a rail with copies of the jacket (simplified, no details) that thin out to the one
const RAIL = new THREE.Group(); stage.add(RAIL); const RAIL_Y = 0.70;
const railBar = cyl(0.007, 0.007, 1, M.steel, 0, RAIL_Y, 0, 14); railBar.rotation.z = HALF; RAIL.add(railBar);
const railPosts = [-1, 1].map((s) => { const p = new THREE.Group(); p.add(cyl(0.008, 0.008, RAIL_Y, M.steel, 0, RAIL_Y / 2, 0, 12)); p.add(box(0.012, 0.012, 0.2, M.ink, 0, 0.006, 0, 0.003)); RAIL.add(p); return p; });
const COPY_X = [-0.44, -0.22, 0.22, 0.44], copies = COPY_X.map((x, i) => { const c = makeJacket(i % 2 ? "#3A7C8B" : "#28606E", JK_TRIM, false); c.add(makeHanger()); c.position.set(x, RAIL_Y - HOOK_Y, -0.06 - 0.02 * (i % 2)); c.scale.setScalar(0.92); stage.add(c); return c; });

// --- keep it longer: a lifespan bar with ticks under the jacket; later your product stands on it
const LIFE = new THREE.Group(); stage.add(LIFE); const LIFE_Y = 0.13;
const lifeBar = box(1, 0.016, 0.03, M.glowMint, 0, 0, 0, 0.006); LIFE.add(lifeBar);
const lifeTicks = Array.from({ length: 13 }, (_, i) => { const tk = box(0.006, i % 4 === 0 ? 0.04 : 0.026, 0.006, M.white, 0, -0.018, 0.012, 0.002); LIFE.add(tk); return tk; });
const lifeCap = sph(0.016, M.white); LIFE.add(lifeCap);

// --- payoff: your product (generic teal device), a repair tag with a wrench on a string, a small SALE receipt
const PRODUCT = new THREE.Group(); stage.add(PRODUCT);
PRODUCT.add(box(0.16, 0.22, 0.11, M.teal, 0, 0.11, 0, 0.024)); { const scr = plane(0.116, 0.088, canvasTex(160, 120, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7FE7DC"); g.addColorStop(1, "#316879"); k.fillStyle = g; rr(k, 0, 0, w, h, 14); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(w / 2, h / 2, 22, 0, Math.PI * 2); k.fill(); })); scr.position.set(0, 0.14, 0.0556); PRODUCT.add(scr); }
PRODUCT.add(cyl(0.016, 0.016, 0.012, M.mint, 0, 0.226, 0, 24)); const PROD_TOP = v3(0.07, 0.205, 0.0);
const WRENCH_TEX = canvasTex(256, 150, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(46, 0); k.lineTo(w - 14, 0); k.quadraticCurveTo(w, 0, w, 14); k.lineTo(w, h - 14); k.quadraticCurveTo(w, h, w - 14, h); k.lineTo(46, h); k.lineTo(0, h / 2); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(30, h / 2, 9, 0, Math.PI * 2); k.fill();
  k.save(); k.translate(150, h / 2); k.rotate(-0.7); k.fillStyle = "#316879"; rr(k, -10, -6, 92, 20, 10); k.beginPath(); k.arc(-18, 4, 30, 0, Math.PI * 2); k.fill(); k.fillStyle = "#F0FDFA"; k.fillRect(-56, -4, 34, 16); k.restore(); });
const repTag = new THREE.Group(); { const f = plane(0.1, 0.0586, WRENCH_TEX, { side: THREE.DoubleSide }); f.position.set(0, -0.1, 0.002); f.rotation.z = -HALF; repTag.add(f);
  const str = cyl(0.0012, 0.0012, 0.05, M.slate, 0, -0.025, 0, 6); repTag.add(str); } stage.add(repTag);
const RECEIPT_TEX = canvasTex(150, 280, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(0, 0); k.lineTo(w, 0); k.lineTo(w, h - 14); for (let x = w; x >= 0; x -= 15) k.lineTo(x, h - ((x / 15) % 2 ? 0 : 14)); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.textAlign = "center"; k.textBaseline = "middle"; fitText(k, "SALE", "IDBK", w - 30, 46); k.fillText("SALE", w / 2, 40); for (let r = 0; r < 6; r++) { k.fillStyle = "rgba(27,38,56,0.35)"; k.fillRect(20, 84 + r * 26, (r % 2 ? 70 : 100), 8); k.fillRect(w - 44, 84 + r * 26, 24, 8); } });
const receipt = plane(0.06, 0.112, RECEIPT_TEX, { side: THREE.DoubleSide }); receipt.renderOrder = 4; stage.add(receipt);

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

// ------------------------------------------------------------------ camera: the press (this episode's choreography): the jacket on its
// hanger → it lies down on a newspaper page and the headline is printed over it (top-down) → pull back over the stack while Black Friday
// sale tags blow past → eye level: the jacket and a filling water tank → the jacket on a balance against a basket of scraps → close on
// the pledge, a rip, a needle and a patch → a price tag struck and its discount sticker dropped → a rail of copies thins to one, a lifespan bar grows →
// your product on the bar with a repair tag → CTA. Frame 0 has two art-directed candidates (A: frontal, back-lit jacket on its hanger;
// B: high angle onto the jacket lying on the newspaper page); ?cand=B renders B for the comparison; the delivered video and thumbnail
// use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
// framings solved with a projection script (scratchpad tools30/solve2.mjs): key objects below the caption band and the label row (y 630)
const CAND = { A: K([0, 0.688, 1.686], [0, 0.57, 0]), B: K([0.188, 1.96, 0.886], [0, 0.51, 0]) };
const LOOK = { A: { halo: 0.8, haloS: 1.75, lie: 0 }, B: { halo: 0, haloS: 1, lie: 1 } };
const FRAME0 = "B"; // winner of the 160 px comparison (the light page gives the boldest contrast and reads as a printed ad at once; A's jacket sank into the teal floor glow) — context/47 §7
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK], F0L = LOOK[CANDK];
const H1 = K([0, 2.005, 0.093], [0, 1.12, 0]), H1b = push(H1, 0.94);
const S1 = K([-0.842, 2.153, 1.805], [0, 0.36, 0]), S1b = K([-0.62, 2.0, 1.95], [0, 0.36, 0]);
const B1 = K([0.03, 0.777, 2.447], [0.03, 0.52, 0]), B1b = push(B1, 0.95);
const BM = K([0.03, 0.911, 2.675], [0.03, 0.63, 0]), BMb = push(BM, 0.96);
const P1 = K([0, 0.666, 1.444], [0, 0.54, 0]), P1R = K([-0.06, 0.56, 1.126], [-0.06, 0.465, 0.04]), P1Rb = push(P1R, 0.94);
const CH = K([0, 0.677, 1.514], [0, 0.545, 0]);
const RK = K([1.827, 0.976, 1.767], [0.06, 0.58, 0]), PL = K([0, 0.769, 2.128], [0, 0.545, 0]), PLb = push(PL, 0.96);
const PY = K([0.239, 0.563, 1.358], [0, 0.32, 0]), PYb = push(PY, 0.95);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [1.45, ...H1], [3.4, ...H1b], [4.5, ...S1], [6.75, ...S1b], [7.7, ...B1], [10.7, ...B1b], [11.35, ...BM], [13.25, ...BMb],
  [13.95, ...P1], [14.85, ...P1], [15.35, ...P1R], [16.9, ...P1Rb], [17.75, ...CH], [19.9, ...CH], [20.55, ...RK], [21.25, ...PL], [22.3, ...PLb], [23.05, ...PY], [26.0, ...PYb], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
// a point at pixel (x, y) and distance d in front of the camera (for the storm and the date card)
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));

// the jacket's places: hanging (frame 0 / proof), lying on the page, beside the tank, on the balance, on the rail
const JK0 = v3(0, 0.62, 0), JKB = v3(-0.14, 0.62, 0), JK_LIE_RX = -HALF;
const BEAM_TH0 = 0.22, SC_LAND = scraps.map((_, i) => T.scraps[0] + i * 0.055 + 0.2), SC_LAST = SC_LAND[SC_LAND.length - 1];
const beamTheta = (t) => { const hook = E.inOut(ramp(t, T.beamIn[1] - 0.05, T.beamIn[1] + 0.25)), w = (2 / 3) * SC_LAND.reduce((s, tl) => s + ramp(t, tl, tl + 0.12), 0) / SC_LAND.length;
  const wob = t > T.beamIn[1] + 0.25 && t < T.scraps[0] ? 0.03 * Math.exp(-(t - T.beamIn[1] - 0.25) * 6) * Math.sin((t - T.beamIn[1] - 0.25) * 14) : 0;
  const settle = t > SC_LAST ? 0.025 * Math.exp(-(t - SC_LAST) * 5) * Math.sin((t - SC_LAST) * 12) : 0;
  return hook * BEAM_TH0 * (1 - w) / (1 + w) + wob + settle; };
const beamY = (t) => -0.95 * (1 - E.out(ramp(t, ...T.beamIn))) - 0.95 * E.in(ramp(t, ...T.beamOut));
const beamEnd = (t, s) => { const th = beamTheta(t); return v3(BEAM_X + s * ARM * Math.cos(th), beamY(t) + BEAM_Y + s * ARM * Math.sin(th), 0); };
function jacketPose(t) { // → position of the collar top, x-rotation, scale, hanger attached (0..1)
  const fall = F0L.lie ? 1 : ramp(t, ...T.fall, E.in), rise = E.inOut(ramp(t, ...T.rise));
  const lie = LIE_AT.clone();
  if (rise <= 0) { const p = arc(JK0, lie, fall, 0.04); if (F0L.lie) p.y += 0.07 * Math.sin(Math.PI * ramp(t, ...T.fall)); /* B: a hop that lands on "jacket" */ return { p, rx: JK_LIE_RX * E.inOut(fall), s: 1, h: 1 - fall }; }
  if (t < T.beamIn[0]) return { p: arc(lie, JKB, rise, 0.12), rx: JK_LIE_RX * (1 - rise), s: 1, h: rise };
  if (t < T.beamOut[0]) { const u = E.inOut(ramp(t, T.beamIn[0], T.beamIn[1])), e = beamEnd(t, -1).sub(v3(0, HOOK_Y - 0.004, 0)); return { p: JKB.clone().lerp(e, u), rx: 0, s: 1, h: 1 }; }
  const u = E.inOut(ramp(t, ...T.beamOut)), e = beamEnd(T.beamOut[0], -1).sub(v3(0, HOOK_Y - 0.004, 0)), sw = 1 - E.in(ramp(t, T.swap[0], T.swap[0] + 0.25));
  return { p: e.lerp(JK0, u).add(v3(0, -0.25 * (1 - sw), 0)), rx: 0, s: sw, h: 1 }; }
// the storm: sale tags and bags cross the frame right → left at staggered depths (screen-space paths, kept below the caption band)
const STORM = storm.map((o, i) => ({ t0: T.storm[0] + (i / storm.length) * 0.85, dur: 0.6 + 0.3 * hash(i, 10), y0: 620 + 1000 * hash(i, 11), dy: (hash(i, 12) - 0.5) * 420, d: 0.55 + 0.55 * hash(i, 13), sp: (hash(i, 14) - 0.5) * 9 }));
const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler();

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- the newspaper stack slides in under the jacket (A) or is already there (B); the headline is printed word by word; it leaves on the rise
  { const inX = F0L.lie ? 0 : lerp(1.15, 0, E.out(ramp(t, ...T.page))), outX = -1.4 * E.in(ramp(t, T.rise[0], T.rise[0] + 0.5));
    NEWS.position.set(inX + outX, 0, 0); NEWS.visible = t < T.rise[0] + 0.5; const sq = squash(t, T.times + 0.08, 0.06) + squash(t, T.fall[1], 0.05); NEWS.scale.set(1, 1 - sq, 1);
    printed.forEach((p, i) => { const ts = T.print[0] + i * 0.13, u = ramp(t, ts, ts + 0.1); p.visible = u > 0; p.material.opacity = u; p.scale.setScalar(1.6 - 0.6 * E.out(u)); }); }

  // --- the jacket and its hanger
  const jp = jacketPose(t), sway = jp.h > 0.99 ? 0.025 * Math.sin(t * 1.4) : 0;
  JK.position.copy(jp.p); JK.rotation.set(jp.rx, 0, sway); JK.scale.setScalar(Math.max(0.001, jp.s)); JK.visible = jp.s > 0.002 && cl < 1;
  { const land = squash(t, T.fall[1], 0.1); if (land) JK.scale.set(jp.s * (1 + land * 0.3), jp.s * (1 + land * 0.3), jp.s * (1 - land)); }
  // the hanger lets go (it lifts away while the jacket falls) and comes back on the rise
  { const off = 1 - jp.h; hanger.position.set(0, off * 0.5, 0); hanger.scale.setScalar(Math.max(0.001, jp.h)); hanger.visible = jp.h > 0.01; }
  JK.updateMatrixWorld();
  halo.material.opacity = (THUMB ? 1 : 1 - ramp(t, 0.3, 0.9)) * F0L.halo; halo.scale.setScalar(F0L.haloS); halo.visible = halo.material.opacity > 0.005;

  // --- Black Friday: tags and bags blow past (camera-space paths); the date card pops on "2011" and leaves before the rise
  STORM.forEach((s, i) => { const u = (t - s.t0) / s.dur, o = storm[i]; o.visible = u > 0 && u < 1 && !THUMB; if (!o.visible) return;
    o.position.copy(camAt(lerp(1260, -240, u), s.y0 + s.dy * u, s.d)); tmpE.set(0.4 * Math.sin(u * 5 + i), s.sp * u, s.sp * 0.6 * u); o.quaternion.copy(camera.quaternion).multiply(tmpQ.setFromEuler(tmpE)); });
  { const di = E.outBack(ramp(t, T.date - 0.05, T.date + 0.25)) * (1 - E.in(ramp(t, T.rise[0] - 0.3, T.rise[0]))); show(dateCard, di * 0.86 * (1 + 0.08 * pulse(t, T.times, 0.4)));
    if (dateCard.visible) { dateCard.position.copy(camAt(540, 770, 1.15)); dateCard.quaternion.copy(camera.quaternion); } }

  // --- 135 liters: the tank glides in beside the jacket, fills (stream + drips), glides out
  { const inn = E.out(ramp(t, T.rise[0] + 0.2, T.rise[1] + 0.1)), out = E.in(ramp(t, ...T.tankOut)); TANK.position.set(TANK_AT.x + 1.2 * (1 - inn) + 1.3 * out, 0, TANK_AT.z); TANK.visible = inn > 0 && out < 1;
    const lv = (TK_H * 0.9 - 0.012) * E.inOut(ramp(t, ...T.fill)); water.scale.y = Math.max(0.001, lv); water.visible = lv > 0.002;
    const sOn = win(t, T.fill[0] - 0.08, T.fill[1] + 0.05, 0.06, 0.12); stream.visible = sOn > 0.01; stream.position.y = 0.012 + lv; stream.scale.set(sOn, Math.max(0.001, SPOUT_Y - 0.012 - lv), sOn);
    drips.forEach((d, i) => { const ph = ((t * 2.2 + i / drips.length) % 1), a = i * 2.4; d.visible = sOn > 0.3; d.position.set(Math.cos(a) * 0.03 * (0.5 + ph), 0.012 + lv + 0.05 * Math.sin(Math.PI * ph), Math.sin(a) * 0.03 * (0.5 + ph)); d.scale.setScalar(Math.max(0.001, 1 - ph)); }); }

  // --- two-thirds its weight: the balance rises, takes the jacket, scraps fall into its basket and it settles (jacket side still lower)
  { const by = beamY(t), th = beamTheta(t); BEAM.position.set(BEAM_X, by, 0); BEAM.visible = t > T.beamIn[0] && t < T.beamOut[1] + 0.05 && cl < 1; BEAM.scale.setScalar(Math.max(0.001, 1 - E.in(ramp(t, ...T.beamOut)))); beamBar.position.y = BEAM_Y; beamBar.rotation.z = th;
    basket.position.set(ARM * Math.cos(th), BEAM_Y + ARM * Math.sin(th) - BASKET_DROP, 0); BEAM.updateMatrixWorld();
    const bw = basket.getWorldPosition(v3(0, 0, 0));
    scraps.forEach((s, i) => { const tl = SC_LAND[i], u = ramp(t, tl - 0.2, tl, E.in), a = hash(i, 5) * Math.PI * 2, r = 0.045 * Math.sqrt(hash(i, 6)), lay = Math.floor(i / 5) * 0.007;
      const tgt = bw.clone().add(v3(Math.cos(a) * r, -0.022 + lay, Math.sin(a) * r)); s.visible = BEAM.visible && u > 0; s.position.copy(tgt).add(v3(0, 0.28 * (1 - u), 0)); s.rotation.set(hash(i, 7) * 0.6 * (1 - u) + 0.1, a + (1 - u) * 4, 0); }); }

  // --- the pledge card (REPAIR lights on "repair"); the rip opens, the needle stitches it, the patch presses on and seals
  { const pi = E.outBack(ramp(t, T.tiles - 0.05, T.tiles + 0.25)) * (1 - E.in(ramp(t, ...T.tilesOut))); show(pledge, pi);
    if (pledge.visible) { pledge.position.set(0.02 + 0.5 * E.in(ramp(t, ...T.tilesOut)), 0.585, 0.1); pledge.lookAt(camera.position); }
    const rp = pulse(t, T.repair, 0.5), lit = ramp(t, T.repair, T.repair + 0.15) * (1 - ramp(t, T.stitch[0] + 0.4, T.stitch[1])); repRow.scale.setScalar(1 + 0.22 * rp); repGlow.material.opacity = 0.85 * lit + 0.4 * rp; repGlow.visible = repGlow.material.opacity > 0.01;
    const st = ramp(t, ...T.stitch), op = E.outBack(ramp(t, T.rip, T.rip + 0.22)); rip.visible = op > 0.002 && t < T.patch + 0.12; rip.scale.set(0.5 + 0.5 * clamp(op), Math.max(0.001, op * (1 - 0.7 * st)), 1);
    stitches.forEach((s, i) => { const u = ramp(t, T.stitch[0] + ((i + 0.6) / 6) * (T.stitch[1] - T.stitch[0]), T.stitch[0] + ((i + 0.6) / 6) * (T.stitch[1] - T.stitch[0]) + 0.08); s.visible = u > 0 && t < T.patch + 0.12; s.scale.setScalar(Math.max(0.001, E.outBack(u))); });
    const nIn = ramp(t, T.stitch[0] - 0.12, T.stitch[0]), nOut = ramp(t, T.stitch[1], T.stitch[1] + 0.15), nv = nIn * (1 - nOut); needleG.visible = nv > 0.01 && JK.visible;
    if (needleG.visible) { const dip = Math.abs(Math.sin(Math.PI * 6 * st)), lp = v3(RIP_AT.x - 0.045 + 0.09 * st, RIP_AT.y + 0.012 + (-0.045 + 0.09 * st) * Math.tan(-0.12), JK_FRONT + 0.006 + 0.03 * dip + 0.05 * (1 - nIn) + 0.06 * nOut);
      needleG.position.copy(JK.localToWorld(lp)).add(v3(0, 0.035, 0)); needleG.rotation.set(-0.55 + 0.25 * dip, 0, 0.5); needleG.scale.setScalar(Math.max(0.001, nv)); }
    const pu = ramp(t, T.patch - 0.12, T.patch, E.in), psq = squash(t, T.patch, 0.18); patch.visible = pu > 0 && JK.visible; patch.position.set(RIP_AT.x, RIP_AT.y, JK_FRONT + 0.0032 + 0.14 * (1 - pu)); patch.rotation.set(0, 0, -0.12 + 0.3 * (1 - pu));
    patch.scale.set(1 + psq * 0.5, 1 + psq * 0.5, Math.max(0.001, 1 - psq)); patchGlow.position.copy(JK.localToWorld(v3(RIP_AT.x, RIP_AT.y, JK_FRONT + 0.03))); patchGlow.material.opacity = 0.9 * pulse(t, T.seal - 0.05, 0.6) + 0.35 * pulse(t, T.patch, 0.3); patchGlow.visible = patchGlow.material.opacity > 0.01; }

  // --- no price, no discount: the tag's "$" is struck on "no price" and its % OFF sticker drops off on "no discount"; flipped away
  { const ci = E.outBack(ramp(t, T.chart - 0.08, T.chart + 0.22)), co = ramp(t, ...T.chartOut, E.in); show(chart, ci * (1 - co)); if (chart.visible) { chart.position.set(0, 0.47, 0.17); chart.lookAt(camera.position); chart.rotateY(co * HALF); }
    const sk = E.out(ramp(t, T.strike, T.strike + 0.16)); strike.visible = sk > 0.002; strike.scale.set(Math.max(0.001, sk), 1 + 0.6 * squash(t, T.strike + 0.16, 0.5), 1);
    const pd = clamp((t - T.drop) / 0.6), peel = E.outBack(ramp(t, T.drop, T.drop + 0.12)); sticker.visible = pd < 1; sticker.position.set(STICK_AT.x + 0.03 * pd, STICK_AT.y + 0.012 * peel - 0.55 * pd * pd, STICK_AT.z + 0.05 * pd); sticker.rotation.set(0, 0.8 * pd, -0.5 * peel - 2.2 * pd); }

  // --- buy less: the rail and its copies pop in, then thin out (outside in) to the one jacket; the rail shrinks to a stand
  { const ri = E.outBack(ramp(t, T.rack[0], T.rack[0] + 0.3)), sw = 1 - E.in(ramp(t, T.swap[0], T.swap[0] + 0.25)), half = lerp(0.58, 0.16, E.inOut(ramp(t, T.less[0] + 0.15, T.less[1])));
    RAIL.visible = ri > 0.002 && sw > 0.002 && cl < 1; railBar.scale.set(1, 2 * half * ri, 1); railPosts.forEach((p, i) => { p.position.set((i ? 1 : -1) * half, 0, 0); p.scale.set(1, Math.max(0.001, ri), 1); });
    RAIL.position.y = -0.3 * (1 - sw);
    const ORDER = [0, 3, 1, 2]; copies.forEach((cp, i) => { const ci = E.outBack(ramp(t, T.rack[0] + 0.05 + i * 0.06, T.rack[0] + 0.33 + i * 0.06)), k = ORDER.indexOf(i), go = ramp(t, T.less[0] + k * 0.09, T.less[0] + k * 0.09 + 0.22, E.inBack);
      show(cp, 0.92 * ci * (1 - go)); cp.position.y = RAIL_Y - HOOK_Y - 0.12 * go; cp.rotation.z = 0.02 * Math.sin(t * 1.3 + i); }); }

  // --- keep it longer: the lifespan bar grows left → right under the jacket; your product later stands on it
  { const gi = ramp(t, T.longer[0] - 0.1, T.longer[0] + 0.1), gr = E.inOut(ramp(t, T.longer[0], T.longer[1])), x0 = -0.28, x1 = lerp(-0.2, 0.28, gr) + 0.02 * pulse(t, 23.12, 0.4);
    LIFE.visible = gi > 0 && cl < 1; LIFE.position.set(0, LIFE_Y, 0.08); lifeBar.scale.set(Math.max(0.001, x1 - x0), Math.max(0.001, gi) * (1 + 0.5 * pulse(t, 23.12, 0.4)), 1); lifeBar.position.x = (x0 + x1) / 2;
    lifeTicks.forEach((tk, i) => { const x = x0 + 0.02 + i * 0.043; tk.position.x = x; const u = clamp((x1 - x) / 0.03); tk.visible = u > 0 && gi > 0.5; tk.scale.set(1, Math.max(0.001, u), 1); }); lifeCap.position.x = x1; lifeCap.scale.setScalar(Math.max(0.001, gi)); }

  // --- payoff: your product rises onto the bar; a repair tag swings on; a small SALE receipt prints beside it
  { const ex = 1 - ramp(t, T.ctaClear[0] - 0.05, T.ctaClear[0] + 0.15, E.inBack), pi = E.outBack(ramp(t, T.swap[0] + 0.15, T.swap[1])) * ex;
    show(PRODUCT, pi); PRODUCT.visible = PRODUCT.visible && cl < 1; PRODUCT.position.set(0, LIFE_Y + 0.008, 0.08); PRODUCT.rotation.y = -0.2 + 0.08 * Math.sin(t * 0.8); PRODUCT.updateMatrixWorld();
    const ti = E.outBack(ramp(t, T.repTag - 0.05, T.repTag + 0.25)) * ex; show(repTag, ti); repTag.visible = repTag.visible && cl < 1;
    if (repTag.visible) { repTag.position.copy(PRODUCT.localToWorld(PROD_TOP.clone().add(v3(0, 0, 0.056)))); repTag.quaternion.copy(PRODUCT.quaternion); const dt = t - T.repTag; repTag.rotateZ(0.6 * Math.exp(-dt * 3) * Math.cos(dt * 9) + 0.08); }
    const rc = ramp(t, ...T.receipt, E.out) * ex; receipt.visible = rc > 0.002 && cl < 1; receipt.position.set(-0.2, LIFE_Y + 0.01 + 0.056 * rc, 0.09); receipt.scale.set(0.85, Math.max(0.001, rc * 0.85), 1); receipt.lookAt(camera.position.x, receipt.position.y, camera.position.z); }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l135", T.lab135); lab("l23", T.lab23); lab("lNo", T.labNo); lab("lPro", T.labPro);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29/30/31: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
