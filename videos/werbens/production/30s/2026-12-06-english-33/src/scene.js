// Werbens · 30 s English-33 — "WRAP RAGE?" (how Amazon's Frustration-Free Packaging redesigned the opening: launched in November 2008
// with 19 products, no clamshells or wire ties, an easy-to-open recyclable cardboard box; certified items ship in their own box with no
// extra shipping box; Amazon's own count by 2017: 307 million shipping boxes avoided), in the accepted 'Satisfying Product Theatre'
// style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-06). Original generic props; no Amazon logo,
// smile arrow, box print, certification logo or real product.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "WRAP RAGE? 19 PRODUCTS NO EXTRA BOX 307 MILLION NO SCISSORS BY 2008 2017 0123456789:")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL packing bench — a generic retail
// pack (a printed card backer with a hang slot, a clear hard-plastic clamshell sealed around it, a generic portable speaker held by two
// plastic-coated wire ties), generic scissors, a plain kraft cardboard box with a lid, a tear strip and a pull tab, a generic recycling
// mark, a generic check seal (not Amazon's certification logo), a blank shipping label (bars only, no text), 19 small boxes, an extra
// shipping box, a wall of shipping boxes, your own taped package, date chips. No Amazon logo, smile arrow, box print or real product.
// Palette: app.werbens.com (navy / teal / mint / white; amber only for the "rage" burst); kraft for the cardboard.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), steel: mat("#D5DEE6", { roughness: 0.16, metalness: 0.9 }),
  slate: mat("#7C8BA1", { roughness: 0.45 }), teal: mat(C3.teal, { roughness: 0.35 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  kraft: new THREE.MeshStandardMaterial({ color: "#B48C5C", roughness: 0.88 }), kraftIn: new THREE.MeshStandardMaterial({ color: "#C9A677", roughness: 0.9 }),
  kraftDark: new THREE.MeshStandardMaterial({ color: "#8E6B45", roughness: 0.88 }),
  tape: new THREE.MeshPhysicalMaterial({ color: "#D8C9A6", roughness: 0.18, clearcoat: 1, transparent: true, opacity: 0.92 }),
  glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.9, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const decal = (w, h, map, o = {}) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.7, ...o })); p.receiveShadow = true; return p; };
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

// --- the product: a generic portable speaker (teal body, round grille, mint ring, three buttons)
const PW = 0.13, PH = 0.17, PD = 0.05;
const PROD_TEX = canvasTex(390, 510, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#3A7A8C"); g.addColorStop(1, "#24566A"); k.fillStyle = g; rr(k, 0, 0, w, h, 40);
  const cx = w / 2, cy = h * 0.47, R = w * 0.38; k.fillStyle = "#0F172A"; k.beginPath(); k.arc(cx, cy, R, 0, 2 * Math.PI); k.fill();
  k.fillStyle = "#3B5C6C"; for (let y = -R; y <= R; y += 15) for (let x = -R; x <= R; x += 15) if (x * x + y * y < (R - 12) ** 2) { k.beginPath(); k.arc(cx + x, cy + y, 4.2, 0, 2 * Math.PI); k.fill(); }
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 10; k.beginPath(); k.arc(cx, cy, R + 4, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "#7FE7DC"; rr(k, cx - 46, 34, 92, 12, 6); k.fillStyle = "#F0FDFA"; [-60, 0, 60].forEach((dx) => { k.beginPath(); k.arc(cx + dx, h - 50, 14, 0, 2 * Math.PI); k.fill(); }); });
const PROD = new THREE.Group(); stage.add(PROD);
{ PROD.add(box(PW, PH, PD, M.teal, 0, 0, 0, 0.018)); const f = new THREE.Mesh(new THREE.PlaneGeometry(PW * 0.97, PH * 0.97), new THREE.MeshStandardMaterial({ map: PROD_TEX, roughness: 0.4 })); f.position.z = PD / 2 + 0.0008; PROD.add(f); }
const prodGlow = glowSprite(0.42, 0); stage.add(prodGlow);

// --- the retail pack: card backer (hang slot, generic print) + clear clamshell (front shell with a bubble, back plate) + wire ties
const CB_W = 0.26, CB_H = 0.36, FL_W = 0.28, FL_H = 0.38, BUB_W = 0.17, BUB_H = 0.22, BUB_D = 0.072, PROD_Y = 0.165;
const CARD_TEX = canvasTex(520, 720, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1B3A4E"); g.addColorStop(1, "#0F172A"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.fillStyle = "#7FE7DC"; k.fillRect(0, 0, w, 92); k.fillStyle = "#0B1120"; rr(k, w / 2 - 50, 26, 100, 22, 11); k.beginPath(); k.arc(w / 2, 37, 20, 0, 2 * Math.PI); k.fill(); // hang slot
  const rg = k.createRadialGradient(w / 2, h * 0.53, 10, w / 2, h * 0.53, w * 0.45); rg.addColorStop(0, "rgba(127,231,220,0.35)"); rg.addColorStop(1, "rgba(127,231,220,0)"); k.fillStyle = rg; k.fillRect(0, 0, w, h);
  k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 24; i++) { const a = (i * Math.PI) / 12, r = i % 2 ? 34 : 52; k.lineTo(w - 78 + r * Math.cos(a), 160 + r * Math.sin(a)); } k.closePath(); k.fill(); // a generic starburst
  k.fillStyle = "rgba(240,253,250,0.85)"; rr(k, 40, h - 92, 200, 18, 9); k.fillStyle = "rgba(127,231,220,0.7)"; rr(k, 40, h - 60, 140, 14, 7); k.fillStyle = "rgba(240,253,250,0.85)"; rr(k, 36, 130, 150, 22, 11); rr(k, 36, 166, 100, 14, 7); });
const PACK = new THREE.Group(); stage.add(PACK);
const PACK_CARD = new THREE.Group(); PACK.add(PACK_CARD);
{ const em = mat("#D8E3E6", { roughness: 0.8, clearcoat: 0 }), fm = new THREE.MeshStandardMaterial({ map: CARD_TEX, roughness: 0.55 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(CB_W, CB_H, 0.004), [em, em, em, em, fm, em]); m.position.y = CB_H / 2; m.castShadow = true; m.receiveShadow = true; PACK_CARD.add(m); }
const plastic = (o = 0.2, side = THREE.FrontSide) => new THREE.MeshPhysicalMaterial({ color: "#EAF6F5", roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: o, depthWrite: false, side, envMapIntensity: 2.2 });
const GLARE_TEX = canvasTex(256, 256, (k, w, h) => { const g = k.createLinearGradient(0, h, w, 0); g.addColorStop(0.28, "rgba(255,255,255,0)"); g.addColorStop(0.4, "rgba(255,255,255,0.55)"); g.addColorStop(0.46, "rgba(255,255,255,0.08)"); g.addColorStop(0.58, "rgba(255,255,255,0.3)"); g.addColorStop(0.64, "rgba(255,255,255,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
function rimFrame(w, h, z, op) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: "#F0FDFA", transparent: true, opacity: op, depthWrite: false, toneMapped: false }), t = 0.0028;
  for (const [x, y, ww, hh] of [[0, h / 2 - 0.008, w - 0.016, t], [0, -h / 2 + 0.008, w - 0.016, t], [w / 2 - 0.008, 0, t, h - 0.016], [-w / 2 + 0.008, 0, t, h - 0.016]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(ww, hh), m); p.position.set(x, y, z); g.add(p); } return g; }
// front shell: hinged along its bottom edge (group origin = bottom edge of the flange, at the card's front)
const SHELL = new THREE.Group(); SHELL.position.set(0, (CB_H - FL_H) / 2, 0.0045); PACK.add(SHELL);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(FL_W, FL_H), plastic(0.16, THREE.DoubleSide)); fl.position.set(0, FL_H / 2, 0); fl.renderOrder = 4; SHELL.add(fl);
  const bub = new THREE.Mesh(new RoundedBoxGeometry(BUB_W, BUB_H, BUB_D, 4, 0.022), plastic(0.2)); bub.position.set(0, PROD_Y - (CB_H - FL_H) / 2, BUB_D / 2 - 0.004); bub.renderOrder = 5; SHELL.add(bub);
  const bubB = new THREE.Mesh(bub.geometry, plastic(0.1, THREE.BackSide)); bubB.position.copy(bub.position); bubB.renderOrder = 4; SHELL.add(bubB);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(BUB_W * 0.96, BUB_H * 0.96), new THREE.MeshBasicMaterial({ map: GLARE_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0.85 }));
  gl.position.set(bub.position.x, bub.position.y, BUB_D - 0.003); gl.renderOrder = 6; SHELL.add(gl);
  const fr = rimFrame(FL_W, FL_H, 0.0015, 0.55); fr.position.y = FL_H / 2; SHELL.add(fr); const fr2 = rimFrame(BUB_W + 0.03, BUB_H + 0.03, 0.002, 0.35); fr2.position.y = bub.position.y; SHELL.add(fr2); }
const BACKP = new THREE.Group(); BACKP.position.set(0, (CB_H - FL_H) / 2, -0.0045); PACK.add(BACKP);
{ const bp = new THREE.Mesh(new THREE.PlaneGeometry(FL_W, FL_H), plastic(0.14, THREE.DoubleSide)); bp.position.y = FL_H / 2; bp.renderOrder = 3; BACKP.add(bp); const fr = rimFrame(FL_W, FL_H, -0.0015, 0.45); fr.position.y = FL_H / 2; BACKP.add(fr); }
const PROD_IN_PACK = v3(0, PROD_Y, 0.004 + PD / 2);
// wire ties: plastic-coated wire around the product's waist (two half loops each, so they can snap at the front)
class Ell extends THREE.Curve { constructor(a, b, t0, t1) { super(); this.a = a; this.b = b; this.t0 = t0; this.t1 = t1; } getPoint(u, o = new THREE.Vector3()) { const th = this.t0 + (this.t1 - this.t0) * u; return o.set(this.a * Math.cos(th), 0, this.b * Math.sin(th)); } }
const TIE_A = PW / 2 + 0.005, TIE_B = PD / 2 + 0.008, TIE_Y = [0.048, -0.05];
const ties = TIE_Y.map((dy) => [[HALF, 1.5 * Math.PI], [-HALF, HALF]].map(([a, b]) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.TubeGeometry(new Ell(TIE_A, TIE_B, a, b), 40, 0.0032, 8, false), M.white); m.castShadow = true; g.add(m); stage.add(g); g.userData.dy = dy; return g; }));
const BURST_TEX = canvasTex(512, 512, (k, w, h) => { k.lineCap = "round"; k.lineJoin = "round"; for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * Math.PI + 0.2, r0 = 170 + 20 * hash(i, 5), r1 = 236;
  k.strokeStyle = i % 2 ? "#F59E0B" : "#7FE7DC"; k.lineWidth = 17; k.beginPath(); const mx = (r0 + r1) / 2, ja = 0.07; k.moveTo(w / 2 + r0 * Math.cos(a), h / 2 + r0 * Math.sin(a)); k.lineTo(w / 2 + mx * Math.cos(a + ja), h / 2 + mx * Math.sin(a + ja)); k.lineTo(w / 2 + r1 * Math.cos(a), h / 2 + r1 * Math.sin(a)); k.stroke(); } });
const burst = plane(0.62, 0.62, BURST_TEX, { depthWrite: false, depthTest: false }); burst.renderOrder = 9; stage.add(burst);

// --- scissors: two steel blades and teal handle loops around a pivot screw (local: blades along +x, pivot at the origin)
function bladeShape(sg) { const s = new THREE.Shape(); s.moveTo(-0.012, 0.009 * sg); s.lineTo(0.03, 0.0105 * sg); s.lineTo(0.15, 0.0016 * sg); s.lineTo(0.151, -0.0006 * sg); s.lineTo(0.03, -0.0035 * sg); s.lineTo(-0.012, -0.007 * sg); s.closePath(); return s; }
const SC = new THREE.Group(); stage.add(SC); // posed by quaternion (frame part)
const scHalves = [1, -1].map((sg) => { const g = new THREE.Group(); const bg = new THREE.ExtrudeGeometry(bladeShape(sg), { depth: 0.0024, bevelEnabled: false }); bg.translate(0, 0, sg > 0 ? 0.0002 : -0.0026);
  const bl = new THREE.Mesh(bg, M.steel); bl.castShadow = true; g.add(bl); const sh = box(0.036, 0.009, 0.006, M.ink, -0.028, -0.004 * sg, sg * 0.0012, 0.003); sh.rotation.z = -0.22 * sg; g.add(sh);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.019, 0.0058, 10, 28), sg > 0 ? M.mint : M.teal); ring.scale.set(1.25, 0.9, 1); ring.position.set(-0.066, -0.016 * sg, sg * 0.0012); ring.castShadow = true; g.add(ring); SC.add(g); return g; });
{ const s = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.009, 16), M.steel); s.rotation.x = HALF; SC.add(s); }
const scOpen = (a) => { scHalves[0].rotation.z = a / 2; scHalves[1].rotation.z = -a / 2; };

// --- kraft boxes (lid hinged on the back edge): the product's own box and, in the payoff, your own taped package
const BX = 0.16, BY = 0.072, BZ = 0.2, WT = 0.004;
function makeBox(m, mi) { const g = new THREE.Group(); g.add(box(BX, WT, BZ, m, 0, WT / 2, 0, 0.001));
  for (const [w, d, x, z] of [[BX, WT, 0, BZ / 2 - WT / 2], [BX, WT, 0, -BZ / 2 + WT / 2], [WT, BZ - 2 * WT, BX / 2 - WT / 2, 0], [WT, BZ - 2 * WT, -BX / 2 + WT / 2, 0]]) g.add(box(w, BY, d, m, x, BY / 2, z, 0.001));
  const inner = new THREE.Mesh(new THREE.PlaneGeometry(BX - 2 * WT, BZ - 2 * WT), mi); inner.rotation.x = -HALF; inner.position.y = WT + 0.0005; inner.receiveShadow = true; g.add(inner);
  const lid = new THREE.Group(); lid.position.set(0, BY, -BZ / 2); g.add(lid); const lm = box(BX + 0.002, WT, BZ + 0.002, m, 0, WT / 2, BZ / 2, 0.001); lid.add(lm);
  const flap = box(BX - 0.01, 0.022, WT, m, 0, -0.011 + WT / 2, BZ + 0.001 - WT / 2, 0.001); lid.add(flap); // tuck flap
  g.userData = { lid }; stage.add(g); return g; }
const BOX = makeBox(M.kraft, M.kraftIn), PKG = makeBox(M.kraftDark, M.kraftIn);
const boxGlow = glowSprite(0.5, 0); stage.add(boxGlow);
// tear strip + pull tab on the front wall (anchored at the left end so it can zip open / be pulled away)
function tearStrip(parent) { const gg = new THREE.PlaneGeometry(BX * 0.9, 0.009); gg.translate((BX * 0.9) / 2, 0, 0); const s = new THREE.Mesh(gg, M.glowMint.clone()); s.position.set(-BX * 0.45, BY - 0.015, BZ / 2 + 0.0012); parent.add(s);
  const tg = new THREE.Shape(); tg.moveTo(0, -0.008); tg.lineTo(0.016, -0.008); tg.lineTo(0.022, 0); tg.lineTo(0.016, 0.008); tg.lineTo(0, 0.008); tg.closePath(); const tab = new THREE.Mesh(new THREE.ShapeGeometry(tg), M.glowMint.clone()); tab.position.set(-BX * 0.45 - 0.02, BY - 0.015, BZ / 2 + 0.0016); parent.add(tab); return { s, tab }; }
const BOX_TEAR = tearStrip(BOX), PKG_TEAR = tearStrip(PKG);
const RECY_TEX = canvasTex(256, 256, (k, w, h) => { k.strokeStyle = "#1B2638"; k.fillStyle = "#1B2638"; k.lineWidth = 20; k.lineCap = "round"; const c = [w / 2, h / 2 + 10], R = 92;
  for (let i = 0; i < 3; i++) { const a0 = -HALF + (i * 2 * Math.PI) / 3, a1 = a0 + (2 * Math.PI) / 3, p = (a) => [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)], s = p(a0 + 0.42), e = p(a1 - 0.5);
    k.beginPath(); k.moveTo(...s); k.lineTo(...e); k.stroke(); const dx = e[0] - s[0], dy = e[1] - s[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; // arrow head
    k.beginPath(); k.moveTo(e[0] + ux * 26, e[1] + uy * 26); k.lineTo(e[0] - uy * 24, e[1] + ux * 24); k.lineTo(e[0] + uy * 24, e[1] - ux * 24); k.closePath(); k.fill(); } }); // a generic recycling mark (three chasing arrows)
const SEAL_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#7FE7DC"; k.beginPath(); for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16, r = i % 2 ? 112 : 124; k.lineTo(w / 2 + r * Math.cos(a), h / 2 + r * Math.sin(a)); } k.closePath(); k.fill();
  k.strokeStyle = "#316879"; k.lineWidth = 8; k.beginPath(); k.arc(w / 2, h / 2, 92, 0, 2 * Math.PI); k.stroke(); k.strokeStyle = "#0F172A"; k.lineWidth = 24; k.lineCap = "round"; k.lineJoin = "round";
  k.beginPath(); k.moveTo(78, 132); k.lineTo(112, 166); k.lineTo(180, 94); k.stroke(); }); // a generic check seal (not a certification logo)
const LABEL_TEX = canvasTex(400, 260, (k, w, h) => { k.fillStyle = "#F8FAFC"; rr(k, 0, 0, w, h, 14); k.fillStyle = "#316879"; k.fillRect(0, 0, w, 34);
  k.fillStyle = "#1B2638"; for (let i = 0, x = 24; x < w - 30; i++) { const bw = [3, 6, 2, 4, 8][Math.floor(hash(i, 9) * 5)]; k.fillRect(x, 170, bw, 66); x += bw + 3 + Math.floor(hash(i, 8) * 4); } // barcode bars
  k.fillStyle = "rgba(27,38,56,0.55)"; rr(k, 24, 56, 220, 16, 8); rr(k, 24, 86, 300, 16, 8); rr(k, 24, 116, 180, 16, 8); k.fillStyle = "#7FE7DC"; rr(k, w - 92, 56, 66, 66, 10); }); // a blank shipping label
const lidDecal = (w, h, tex, x, z, y = WT + 0.0006) => { const d = decal(w, h, tex); d.rotation.x = -HALF; d.position.set(x, y, z); BOX.userData.lid.add(d); return d; };
const recyMark = lidDecal(0.05, 0.05, RECY_TEX, -0.042, BZ - 0.048), sealMark = lidDecal(0.056, 0.056, SEAL_TEX, 0.04, BZ - 0.05, WT + 0.0008), shipLabel = lidDecal(0.11, 0.0715, LABEL_TEX, 0, 0.066, WT + 0.001);
const recyGlow = glowSprite(0.16, 0), sealGlow = glowSprite(0.2, 0); stage.add(recyGlow, sealGlow);
// your own package: heavy tape over the lid seam and across the lid, down the front
const pkgTape = [[0.05, BZ + 0.004, 0, BZ / 2, 0], [BX + 0.006, 0.05, 0, BZ * 0.58, 0]].map(([w, d, x, z]) => { const m = box(w, 0.0016, d, M.tape, x, WT + 0.0012, z, 0.0006); PKG.userData.lid.add(m); return m; });
{ const fr = box(0.05, 0.05, 0.0016, M.tape, 0, BY - 0.02, BZ / 2 + 0.0012, 0.0006); PKG.add(fr); pkgTape.push(fr); }
const pkgGlow = glowSprite(0.42, 0); stage.add(pkgGlow);

// --- 19 small boxes (the launch products): kraft, a mint tear-strip band; rows of 5 + 5 + 5 + 4 behind the bench
const MINI_TEX = canvasTex(120, 150, (k, w, h) => { k.fillStyle = "#B48C5C"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; k.fillRect(0, 26, w, 9); k.fillStyle = "rgba(27,38,56,0.55)"; rr(k, 18, 70, 60, 10, 5); rr(k, 18, 92, 40, 10, 5); });
const MINI_POS = []; [[5, -0.32], [5, -0.46], [5, -0.6], [4, -0.74]].forEach(([n, z], r) => { for (let i = 0; i < n; i++) MINI_POS.push(v3(0.06 + (i - (n - 1) / 2) * 0.12, 0, z)); });
const minis = MINI_POS.map(() => { const sm = M.kraft, fm = new THREE.MeshStandardMaterial({ map: MINI_TEX, roughness: 0.85 }); const g = new THREE.BoxGeometry(0.08, 0.1, 0.055); g.translate(0, 0.05, 0);
  const m = new THREE.Mesh(g, [sm, sm, sm, sm, fm, sm]); m.castShadow = true; m.receiveShadow = true; stage.add(m); return m; });

// --- the extra shipping box (open at the bottom; packing tape over the top)
const OX = 0.25, OY = 0.15, OZ = 0.29;
const OVER = new THREE.Group(); stage.add(OVER);
{ OVER.add(box(OX, WT, OZ, M.kraft, 0, OY - WT / 2, 0, 0.001)); for (const [w, d, x, z] of [[OX, WT, 0, OZ / 2 - WT / 2], [OX, WT, 0, -OZ / 2 + WT / 2], [WT, OZ, OX / 2 - WT / 2, 0], [WT, OZ, -OX / 2 + WT / 2, 0]]) OVER.add(box(w, OY, d, M.kraft, x, OY / 2, z, 0.001));
  OVER.add(box(0.05, 0.0016, OZ + 0.004, M.tape, 0, OY + 0.0008, 0, 0.0006)); OVER.add(box(0.05, 0.05, 0.0016, M.tape, 0, OY - 0.025, OZ / 2 + 0.0008, 0.0006)); }

// --- a wall of shipping boxes (5 × 8) behind the bench; instanced
const WB = [0.12, 0.088, 0.1], WCOLS = 5, WROWS = 8, WALL_N = WCOLS * WROWS;
const WALL_FRONT = canvasTex(240, 176, (k, w, h) => { k.fillStyle = "#B48C5C"; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(216,201,166,0.95)"; k.fillRect(w / 2 - 22, 0, 44, 46); k.fillStyle = "#F8FAFC"; rr(k, 26, 92, 92, 56, 6); k.fillStyle = "rgba(27,38,56,0.5)"; k.fillRect(36, 104, 60, 6); k.fillRect(36, 118, 44, 6); k.strokeStyle = "rgba(60,40,20,0.35)"; k.lineWidth = 4; k.strokeRect(2, 2, w - 4, h - 4); });
const WALL_TOP = canvasTex(240, 200, (k, w, h) => { k.fillStyle = "#BE9766"; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(216,201,166,0.95)"; k.fillRect(w / 2 - 22, 0, 44, h); k.fillStyle = "rgba(60,40,20,0.35)"; k.fillRect(0, h / 2 - 1, w, 2); });
const WALL = new THREE.InstancedMesh(new THREE.BoxGeometry(...WB), [M.kraft, M.kraft, new THREE.MeshStandardMaterial({ map: WALL_TOP, roughness: 0.85 }), M.kraft, new THREE.MeshStandardMaterial({ map: WALL_FRONT, roughness: 0.85 }), M.kraft], WALL_N);
WALL.castShadow = true; WALL.receiveShadow = true; WALL.frustumCulled = false; stage.add(WALL);
const WALL_AT = []; for (let r = 0; r < WROWS; r++) for (let c = 0; c < WCOLS; c++) { const i = WALL_AT.length; WALL_AT.push({ r, c, p: v3(0.18 + (c - 2) * 0.128 + (hash(i, 31) - 0.5) * 0.012, WB[1] / 2 + r * (WB[1] + 0.003), -0.34 + (hash(i, 32) - 0.5) * 0.02), ry: (hash(i, 33) - 0.5) * 0.12 }); }
{ const col = new THREE.Color(); WALL_AT.forEach((w, i) => { col.setHSL(0.09, 0.32, 0.5 + 0.12 * hash(i, 34)); WALL.setColorAt(i, col); }); }

// --- date chips (dark pill, mint text)
const chipTex = (txt, w = 360) => canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
  k.fillStyle = "#F0FDFA"; k.font = '400 96px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); });
const chips = [["2008", 360, 0.12], ["BY 2017", 520, 0.173]].map(([y, w, s]) => { const p = plane(s, 0.05, chipTex(y, w)); p.renderOrder = 8; p.material.depthTest = false; stage.add(p); return p; });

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

// ------------------------------------------------------------------ camera: the packing bench (this episode's choreography): close on the
// clamshell pack with the scissors stuck in its sealed rim → pull back as an open cardboard box rises beside it → crane up over 19 small
// boxes → push in: the clamshell splits off and the wire ties snap → high over the box: the product lies down, the lid closes, tear strip,
// recycling mark → seal and shipping label on the box; an extra box drops, stops and folds flat → crane back over a wall of shipping boxes
// that folds flat → close on your own taped package; the scissors fold away and the pull tab opens it → CTA. Frame 0 has two
// art-directed candidates (A: frontal, the whole pack with the scissors jammed in its rim; B: low 3/4 close-up from the right on the
// blades biting the rim); ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0.03, 0.492, 1.297], [0.03, 0.31, 0]), B: K([0.651, 0.395, 0.879], [0.05, 0.34, 0.02]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = K([0.025, 0.452, 1.2], [0.025, 0.24, 0]), H0b = push(H0, 0.97);
const H1 = K([0.05, 0.574, 1.497], [0.05, 0.26, 0.02]), H1b = push(H1, 0.98);
const S1 = K([0.03, 0.61, 1.411], [0.03, 0.24, 0.03]), S1b = push(S1, 0.96);
const CR = K([0.06, 2.474, 1.163], [0.06, 0.385, -0.3]), CRb = push(CR, 0.97);
const PC = K([-0.17, 0.421, 1.068], [-0.06, 0.235, 0.02]), PCb = push(PC, 0.95);
const BX1 = K([0.17, 1.092, 0.843], [0.17, 0.2, 0.04]), BX1b = push(BX1, 0.93);
const BXC = K([0.17, 0.893, 0.696], [0.17, 0.135, 0.06]), BXCb = push(BXC, 0.97); // closer once the lid is shut
const BX2 = push(BXC, 0.92), BX2b = push(BX2, 0.98);
const OV = K([0.17, 0.906, 0.97], [0.17, 0.23, 0.04]), OVb = push(OV, 0.98);
const WL = K([0.17, 1.583, 2.718], [0.17, 0.55, -0.12]), WLb = push(WL, 0.96);
const PKc = K([0.18, 0.779, 0.771], [0.18, 0.13, 0.05]), PKcb = push(PKc, 1.06); // eases back so the opened lid stays under the label
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [1.25, ...H0], [1.75, ...H0b], [2.75, ...H1], [3.9, ...H1b], [5.0, ...S1], [7.4, ...S1b], [8.55, ...CR], [9.3, ...CRb], [10.05, ...PC], [11.2, ...PCb],
  [12.35, ...BX1], [12.75, ...BX1b], [13.35, ...BXC], [15.0, ...BXCb], [15.7, ...BX2], [16.85, ...BX2b], [17.35, ...OV], [18.9, ...OVb], [20.1, ...WL], [22.15, ...WLb], [23.35, ...PKc], [26.2, ...PKcb], [26.9, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const qE = (x, y, z, o = "XYZ") => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, o));
const qBasis = (d, n) => { const x = d.clone().normalize(), z = n.clone().sub(x.clone().multiplyScalar(n.dot(x))).normalize(), y = z.clone().cross(x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };

// ------------------------------------------------------------------ places and poses
const PK = v3(-0.06, 0.012, 0), PK_LEAN = -0.05;
const BXP = v3(0.17, 0, 0.06);
const PACK_REF = new THREE.Object3D(); // the pack's place without the sink, so the freed product does not follow the card down
const PROD_IN_BOX = v3(BXP.x, WT + PD / 2 + 0.001, BXP.z + 0.004);
const LID_OPEN = -1.9;
// scissors: jammed in the rim (blades pointing up-left into the right edge of the flange, rolled about the blade axis so the blades
// straddle the plastic); thrown onto the bench on "wrap"; back over your own package in the payoff
const SC_S = 1.1, SC_JAM_TIP = v3(PK.x + 0.1, PK.y + 0.21, 0.006), SC_JAM_G = Math.PI - 0.8, SC_JAM_Q = qE(0.9, 0, SC_JAM_G, "ZYX");
const SC_JAM_P = SC_JAM_TIP.clone().sub(v3(0.15 * SC_S * Math.cos(SC_JAM_G), 0.15 * SC_S * Math.sin(SC_JAM_G), 0));
const SC_FLOOR_P = v3(0.36, 0.006, 0.16), SC_FLOOR_Q = qE(-HALF, 0.5, 0, "ZYX");
const SC_HOV_P = v3(BXP.x + 0.115, BY + 0.105, BXP.z + 0.075), SC_HOV_Q = qBasis(v3(-0.11, -0.07, 0.025), v3(0, 0.67, 0.74));
const tmpQ = new THREE.Quaternion(), tmpV1 = v3(0, 0, 0);

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- the pack: bites and slips shake it a little; "rage" shakes it hard; the shell splits off; the card sinks once the product is free
  const snipC = Math.max(...T.snips.map((s) => ramp(t, s, s + 0.1, E.in) * (1 - ramp(t, s + 0.16, s + 0.36, E.out))));
  const slip = T.snips.reduce((a, s) => a + pulse(t, s + 0.1, 0.22), 0), rg = t > T.rage ? Math.exp(-(t - T.rage) * 4.5) * Math.sin((t - T.rage) * 44) : 0;
  const cardOut = E.in(ramp(t, ...T.minisOut));
  { PACK.visible = cardOut < 1 && cl < 1; PACK.position.set(PK.x, PK.y - 0.45 * cardOut, PK.z - 0.1 * cardOut); PACK.rotation.set(PK_LEAN, 0, 0.012 * slip + 0.05 * rg); PACK.scale.setScalar(Math.max(0.001, 1 - 0.3 * cardOut));
    const s1 = ramp(t, T.split[0], T.split[0] + 0.24, E.out), s2 = ramp(t, T.split[0] + 0.14, T.split[1] + 0.12, E.in);
    SHELL.visible = s2 < 1; SHELL.rotation.set(1.15 * s1, 0.4 * s2, 0); SHELL.position.set(-0.2 * s2, (CB_H - FL_H) / 2 - 0.14 * s2, 0.0045 + 0.22 * s2); SHELL.scale.setScalar(Math.max(0.001, 1 - s2));
    const b2 = ramp(t, T.split[0] + 0.06, T.split[1] + 0.12, E.in); BACKP.visible = b2 < 1; BACKP.position.set(0.22 * b2, (CB_H - FL_H) / 2 - 0.1 * b2, -0.0045 - 0.14 * b2); BACKP.rotation.set(0, -0.7 * b2, 0); BACKP.scale.setScalar(Math.max(0.001, 1 - b2));
    PACK.updateMatrixWorld(); }

  // --- the product: in the pack → freed (pops forward) → lies down in the box → rides with the box until the lid is shut
  const freed = E.outBack(ramp(t, T.ties[1] + 0.04, T.ties[1] + 0.3)), ib = ramp(t, ...T.intoBox, E.inOut);
  PACK_REF.position.copy(PK); PACK_REF.rotation.set(PK_LEAN, 0, 0.012 * slip + 0.05 * rg); PACK_REF.updateMatrixWorld();
  const pIn = PACK_REF.localToWorld(PROD_IN_PACK.clone()).add(v3(0, 0, 0.05 * freed)), boxY = { y: 0 };
  { const hu = ramp(t, ...T.hop, E.lin); boxY.y = 0.065 * Math.sin(Math.PI * hu); }
  { const pb = PROD_IN_BOX.clone().add(v3(0, boxY.y, 0)), p = ib > 0 ? arc(pIn, pb, ib, 0.14) : pIn; PROD.position.copy(p);
    PROD.rotation.set(lerp(PK_LEAN, -HALF, ib), 0, 0.012 * slip + 0.05 * rg * (1 - ib)); PROD.visible = t < T.lid[1] + 0.05 && cl < 1; PROD.updateMatrixWorld();
    const pg = 0.7 * pulse(t, T.ties[1] + 0.04, 0.6); prodGlow.position.copy(p).add(v3(0, 0, -0.04)); prodGlow.material.opacity = pg; prodGlow.visible = pg > 0.01; }

  // --- wire ties: follow the product; each snaps at the front on "wire" / "ties" and its halves spring apart and drop
  ties.forEach((pair, k) => { const ts = T.ties[k], u = ramp(t, ts, ts + 0.42); pair.forEach((g, h) => { const sg = h ? 1 : -1; g.visible = u < 1 && PROD.visible && cl < 1; if (!g.visible) return;
    g.position.copy(PROD.localToWorld(v3(sg * 0.07 * E.out(u), g.userData.dy + 0.03 * Math.sin(Math.PI * Math.min(1, u * 1.4)) - 0.16 * u * u, 0.02 * u)));
    g.quaternion.copy(PROD.quaternion).multiply(qE(0, 0, -sg * 1.3 * u)); g.scale.setScalar(Math.max(0.001, 1 - ramp(u, 0.6, 1))); }); });

  // --- "rage": burst lines around the pack (camera-facing)
  { const ru = ramp(t, T.rage - 0.03, T.rage + 0.5, E.lin), o = THUMB ? 0 : Math.min(1, ru * 6) * (1 - ramp(ru, 0.45, 1)); burst.visible = o > 0.01 && cl < 1; if (burst.visible) { burst.position.copy(PACK.localToWorld(v3(0, 0.19, 0.06))); burst.quaternion.copy(camera.quaternion);
    burst.scale.setScalar(0.95 + 0.25 * E.out(ru)); burst.material.opacity = o; } }

  // --- scissors
  { let p, q = new THREE.Quaternion(), a = 0.55, vis = true;
    if (t < T.jam) { const sx = 0.012 * slip; p = SC_JAM_P.clone().add(v3(sx, -0.004 * slip, 0)); q.copy(SC_JAM_Q); a = 0.55 - 0.36 * snipC; }
    else if (t < T.scOut[1]) { const u = ramp(t, T.jam, T.jam + 0.5, E.out), o = E.in(ramp(t, ...T.scOut)); p = arc(SC_JAM_P, SC_FLOOR_P, u, 0.12).add(v3(0.6 * o, 0, 0)); q.copy(SC_JAM_Q).slerp(SC_FLOOR_Q, u); a = lerp(0.55, 0.9, u) - 0.5 * o;
      q.multiply(qE(0, 0, 2.2 * Math.sin(Math.PI * u) * (1 - u))); vis = o < 1; }
    else if (t >= T.scIn[0]) { const u = ramp(t, ...T.scIn, E.out), ex = ramp(t, T.fix + 0.1, T.fix + 0.48, E.in); p = arc(SC_HOV_P.clone().add(v3(0.5, 0.2, 0)), SC_HOV_P, u, 0.05).add(v3(0.32 * ex, -0.3 * ex * ex, 0.05 * ex)).add(v3(0, 0.006 * Math.sin(t * 7) * (1 - ex), 0));
      q.copy(SC_HOV_Q).multiply(qE(0, 0, 0.5 * (1 - u) - 1.8 * ex)); a = 0.7 * (1 - ramp(t, T.fix, T.fix + 0.12, E.in)); vis = ex < 1; }
    else vis = false;
    SC.visible = vis && cl < 1; if (SC.visible) { SC.position.copy(p); SC.quaternion.copy(q); SC.scale.setScalar(SC_S); scOpen(Math.max(0, a)); } }

  // --- the product's box: rises open on "launched"; glows; lid closes on "easy"; tear strip; recycling mark; hop; seal; label; slides out
  { const bi = ramp(t, ...T.boxIn), sw = E.in(ramp(t, ...T.swap)); BOX.visible = bi > 0 && sw < 1 && cl < 1;
    const lsq = squash(t, T.hop[1], 0.12) + squash(t, T.seal + 0.06, 0.06);
    BOX.position.set(BXP.x + 0.75 * sw, lerp(-0.1, 0, E.outBack(bi)) + boxY.y, BXP.z); BOX.scale.set(Math.max(0.001, E.outBack(bi)) * (1 + lsq * 0.4), Math.max(0.001, E.outBack(bi)) * (1 - lsq), Math.max(0.001, E.outBack(bi)) * (1 + lsq * 0.4));
    BOX.rotation.set(0, -0.12 * pulse(t, T.hop[0], 0.5) + 0.05 * sw, 0);
    BOX.userData.lid.rotation.x = lerp(LID_OPEN, 0, ramp(t, ...T.lid, E.inOut)) + 0.08 * squash(t, T.lid[1], 1);
    const tz = ramp(t, ...T.tear, E.inOut); BOX_TEAR.s.visible = tz > 0.001; BOX_TEAR.s.scale.x = Math.max(0.001, tz); BOX_TEAR.tab.visible = tz > 0.95; BOX_TEAR.s.material.emissiveIntensity = 0.9 + 1.2 * pulse(t, T.tear[1], 0.4); BOX_TEAR.tab.material.emissiveIntensity = BOX_TEAR.s.material.emissiveIntensity;
    show(recyMark, E.outBack(ramp(t, T.recycle, T.recycle + 0.22)) * (1 + 0.6 * (1 - ramp(t, T.recycle, T.recycle + 0.12))));
    const se = ramp(t, T.seal - 0.06, T.seal + 0.06, E.in); show(sealMark, se > 0 ? lerp(1.8, 1, se) : 0); sealMark.material.opacity = se;
    const la = ramp(t, T.label - 0.1, T.label + 0.12, E.in); shipLabel.visible = la > 0; shipLabel.position.y = WT + 0.001 + 0.07 * (1 - la); shipLabel.rotation.z = 0.6 * (1 - la); shipLabel.material.opacity = Math.min(1, la * 3);
    BOX.updateMatrixWorld();
    const bg = 0.8 * pulse(t, T.boxGlow - 0.05, 0.8) + 0.35 * pulse(t, T.boxIn[1] - 0.1, 0.4) + 0.6 * pulse(t, T.collapse[1] - 0.05, 0.7); boxGlow.position.copy(BOX.localToWorld(v3(0, 0.05, 0))); boxGlow.material.opacity = bg; boxGlow.visible = bg > 0.01 && BOX.visible;
    const rgw = 0.8 * pulse(t, T.recycle, 0.4); recyGlow.position.copy(recyMark.getWorldPosition(tmpV1)); recyGlow.material.opacity = rgw; recyGlow.visible = rgw > 0.01 && BOX.visible;
    const sgw = 0.9 * pulse(t, T.seal, 0.45); sealGlow.position.copy(sealMark.getWorldPosition(tmpV1)); sealGlow.material.opacity = sgw; sealGlow.visible = sgw > 0.01 && BOX.visible; }

  // --- 19 small boxes pop up in rows behind the bench on "19 products"; they sink when the product goes into its box
  { const mo = E.in(ramp(t, ...T.minisOut)); minis.forEach((m, i) => { const ts = T.minis[0] + i * 0.044, u = E.outBack(ramp(t, ts, ts + 0.26)); m.visible = u > 0.002 && mo < 1 && cl < 1;
    m.position.copy(MINI_POS[i]).add(v3(0, -0.12 * mo, 0)); m.scale.setScalar(Math.max(0.001, u * (1 - 0.4 * mo))); m.rotation.y = 0.08 * Math.sin(i * 1.7); }); }

  // --- the extra shipping box: swings in over the box, stops on "No", folds flat on "extra box" and slides away
  { const ui = ramp(t, ...T.overIn, E.out), fo = ramp(t, ...T.overFold, E.inOut), oo = E.in(ramp(t, ...T.overOut)); OVER.visible = ui > 0 && oo < 1 && cl < 1;
    const hov = arc(v3(BXP.x + 0.5, 0.2, BXP.z - 0.05), v3(BXP.x, 0.105, BXP.z), ui, 0.03), dn = t > T.overNo ? Math.exp(-(t - T.overNo) * 6) * Math.sin((t - T.overNo) * 30) : 0;
    const flat = v3(BXP.x - 0.3, 0.004, BXP.z - 0.04); OVER.position.copy(hov.clone().lerp(flat, fo)).add(v3(-0.4 * oo, 0, 0)); OVER.rotation.set(0, 0.4 * (1 - ui) + 0.25 * fo, 0.07 * dn * (1 - fo));
    const osq = squash(t, T.overNo, 0.1); OVER.scale.set(lerp(1, 1.3, fo) * (1 - oo) * (1 + osq * 0.3), Math.max(0.001, lerp(1, 0.05, fo) * (1 - osq) * (1 - oo)), Math.max(0.001, (1 - oo) * (1 + osq * 0.3))); }

  // --- the wall of shipping boxes: rises row by row on "counted"; folds flat on "avoided"
  { const span = T.wall[1] - T.wall[0] - 0.3, co = ramp(t, T.collapse[1] - 0.12, T.collapse[1] + 0.08); WALL.visible = t > T.wall[0] && co < 1 && cl < 1;
    if (WALL.visible) { const m4 = new THREE.Matrix4(), sc = v3(1, 1, 1), ps = v3(0, 0, 0), qq = new THREE.Quaternion();
      WALL_AT.forEach((w, i) => { const ts = T.wall[0] + (w.r / (WROWS - 1)) * span + w.c * 0.025, u = ramp(t, ts, ts + 0.28, E.out), cu = ramp(t, T.collapse[0] + (WROWS - 1 - w.r) * 0.018, T.collapse[0] + 0.3 + (WROWS - 1 - w.r) * 0.018, E.in);
        ps.copy(w.p).add(v3(0, 0.16 * (1 - u), 0)); ps.y = lerp(ps.y, 0.003 + w.r * 0.004, cu); ps.x += (w.c - 2) * 0.05 * cu; qq.setFromEuler(new THREE.Euler(0, w.ry * (1 - cu), 0));
        const s = Math.max(0.001, u * (1 - co)); sc.set(s * (1 + 0.3 * cu), Math.max(0.001, s * lerp(1, 0.05, cu)), s * (1 + 0.15 * cu)); m4.compose(ps, qq, sc); WALL.setMatrixAt(i, m4); });
      WALL.instanceMatrix.needsUpdate = true; } }

  // --- your own package: slides in taped shut; on "fix it" the tape peels off, the pull tab is pulled and the lid opens
  { const si = E.out(ramp(t, ...T.swap)); PKG.visible = si > 0 && cl < 1; PKG.position.set(lerp(BXP.x - 0.7, BXP.x, si), 0, BXP.z); PKG.rotation.set(0, 0.1 * (1 - si), 0);
    const to = ramp(t, ...T.tapeOff, E.in); pkgTape.forEach((m, k) => { m.visible = to < 1; m.scale.setScalar(Math.max(0.001, 1 - to)); m.userData.base ??= m.position.clone(); m.position.copy(m.userData.base).add(v3((k - 1) * 0.05 * to, 0.08 * to, 0.03 * to)); m.rotation.set(0.9 * to, 0, (k - 1) * 0.8 * to); });
    const ap = ramp(t, T.tapeOff[0] + 0.04, T.tapeOff[0] + 0.14), pu = ramp(t, ...T.pull, E.inOut), L = BX * 0.9; PKG_TEAR.s.visible = ap > 0 && pu < 0.98; PKG_TEAR.tab.visible = ap > 0 && pu < 1;
    PKG_TEAR.s.position.x = -BX * 0.45 + L * pu; PKG_TEAR.s.scale.set(Math.max(0.001, 1 - pu), Math.max(0.001, ap), 1); PKG_TEAR.tab.position.set(-BX * 0.45 - 0.02 + (L + 0.02) * pu, BY - 0.015, BZ / 2 + 0.0016 + 0.03 * pu); PKG_TEAR.tab.scale.setScalar(Math.max(0.001, ap));
    PKG.userData.lid.rotation.x = lerp(0, LID_OPEN * 0.6, ramp(t, ...T.lidOpen, E.outBack)); /* opens partway, tipped toward the camera: stays under the label and the caption band */ PKG.updateMatrixWorld();
    const pg = 0.85 * ramp(t, T.lidOpen[0], T.lidOpen[1]) * (1 - cl); pkgGlow.position.copy(PKG.localToWorld(v3(0, 0.06, 0))); pkgGlow.material.opacity = pg; pkgGlow.visible = pg > 0.01 && PKG.visible; }

  // --- 2008 / BY 2017 chips (camera space, under the subject)
  [[T.chip08, T.boxGlow + 1.2], [T.chip17, T.collapse[0] + 0.3]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, k ? 1690 : 1555, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l19", T.lab19); lab("lNo", T.labNo); lab("l307", T.lab307); lab("lSc", T.labSc);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–33: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
