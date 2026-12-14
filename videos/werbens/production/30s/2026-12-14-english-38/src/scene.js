// Werbens · 30 s English-38 — "18 MILLION RETWEETS?" (Wendy's #NuggsForCarter, 2017: in April 2017 a 16-year-old asked Wendy's on Twitter
// how many retweets he would need for a year of free chicken nuggets; Wendy's replied "18 Million" (Guinness World Records, TechCrunch,
// Fortune, NRN, 9 May 2017; NRN, 6 Apr 2017). Wendy's cheered him on (its 14 Apr 2017 tweet, via NRN) and other brands joined in (NRN;
// TechCrunch). On 9 May 2017 his tweet passed the record for the most-retweeted tweet, 3,430,249 (Ellen DeGeneres's 2014 Oscars selfie),
// with 3,430,500 (Guinness World Records); he missed 18 million and Wendy's gave him the year of nuggets anyway (NRN; Wendy's), in the
// accepted 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-14). Original
// generic toy props; no Wendy's or Twitter logo, mascot, colours, packaging or post art; no real person, handle or likeness.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { E, clamp, lerp, ramp, window as win } from "./lib/anim.js";
import { T, CAPTIONS, HIGHLIGHT, REC_M, PASS_DRAW } from "./timeline.js";

const W = 1080, H = 1920, $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search), THUMB = Q.get("thumb") === "1";
await Promise.all(["52px IDXB", "130px IDBK", "34px ISB", "40px IB", "700 120px SG", "700 104px SG"].map((f) => document.fonts.load(f, "18 MILLION RETWEETS? RECORD: 3.4M NEW RECORD NUGGETS ANYWAY A NUMBER CHEER REWARD TWITTER · APRIL 2017 RECORD SINCE 2014 MAY 2017 18M ? 0123456789")));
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

// ------------------------------------------------------------------ props (illustration): an ORIGINAL toy "goal meter" set — a tall glass
// tube on a plinth, drawn to scale (the full tube = 18 million retweets) with a ring every million, an 18M flag on top and a dashed record
// ring at 3.43 million with a crown on a bracket; a mint fill that rises as retweet tokens (a generic two-arrow loop) drop in; a teen pawn
// (white) with a question bubble; the brand pawn (teal, white cap) with a reply bubble and a megaphone; a crowd of small pawns; four
// generic brand pawns with geometric heads; a nugget carton (amber nuggets — amber #F59E0B is on the app.werbens.com palette). No Wendy's
// or Twitter logo, mascot, colours, packaging or post art; no real person or handle.
// Palette: app.werbens.com (navy / teal / mint / white / amber accent; slate for the crowd).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  amber: mat("#E8920B", { roughness: 0.62, clearcoat: 0.15 }), amberD: mat("#B8670A", { roughness: 0.7, clearcoat: 0 }),
  fill: new THREE.MeshStandardMaterial({ color: "#5CE0D2", emissive: "#2BB3A6", emissiveIntensity: 0.55, roughness: 0.25 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#BFEFEA", roughness: 0.06, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const SPH = new THREE.SphereGeometry(1, 32, 20);
const camFace = (o) => { o.renderOrder = 8; o.visible = false; stage.add(o); return o; };

// --- the goal meter: plinth, glass tube (18M = full height), a ring every million, rim, cap, flag pole + 18M flag
const TUBE_R = 0.14, Y0 = 0.04, TH = 1.2, UNIT = TH / 18; // world units per million retweets
const yM = (m) => Y0 + m * UNIT;
const REC_Y = yM(REC_M);
const plinth = mesh(new THREE.CylinderGeometry(TUBE_R + 0.05, TUBE_R + 0.06, Y0, 64), M.teal, 0, Y0 / 2, 0); stage.add(plinth);
stage.add(mesh(new THREE.TorusGeometry(TUBE_R + 0.052, 0.004, 8, 64).rotateX(HALF), M.mint, 0, Y0, 0));
const tube = new THREE.Mesh(new THREE.CylinderGeometry(TUBE_R, TUBE_R, TH, 64, 1, true), M.glass); tube.position.set(0, Y0 + TH / 2, 0); tube.renderOrder = 5; stage.add(tube);
const TICK_M = new THREE.MeshBasicMaterial({ color: "#F0FDFA", transparent: true, opacity: 0.28, depthWrite: false, toneMapped: false });
for (let m = 1; m < 18; m++) { const r = new THREE.Mesh(new THREE.TorusGeometry(TUBE_R + 0.002, m % 6 === 0 ? 0.0028 : 0.0016, 6, 64).rotateX(HALF), TICK_M); r.position.y = yM(m); r.renderOrder = 5; stage.add(r); }
const rimTop = mesh(new THREE.TorusGeometry(TUBE_R + 0.004, 0.008, 10, 64).rotateX(HALF), M.mint, 0, Y0 + TH, 0); stage.add(rimTop);
const capTop = mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.02, 32), M.teal, 0, Y0 + TH + 0.01, 0); stage.add(capTop);
const pole = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.17, 12), M.white, 0, Y0 + TH + 0.085, 0); stage.add(pole);
const FLAG_W = 0.2, FLAG_H = 0.125;
const flagGeo = new THREE.PlaneGeometry(FLAG_W, FLAG_H, 16, 1); flagGeo.translate(FLAG_W / 2, 0, 0);
const FLAG_BASE = Float32Array.from(flagGeo.attributes.position.array);
const flag = new THREE.Mesh(flagGeo, new THREE.MeshBasicMaterial({ map: canvasTex(512, 320, (k) => { k.fillStyle = "#7FE7DC"; k.fillRect(0, 0, 512, 320); k.fillStyle = "#0F172A";
  k.font = '400 200px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("18M", 256, 172); }), side: THREE.DoubleSide, toneMapped: false }));
flag.position.set(0.004, Y0 + TH + 0.105, 0); flag.renderOrder = 7; stage.add(flag);
const flagGlow = glowSprite(0.5, 0); stage.add(flagGlow);
// the fill (mint, slightly emissive) + a bright surface disc + bubbles rising inside
const FILL_R = TUBE_R - 0.012;
const fillG = new THREE.CylinderGeometry(FILL_R, FILL_R, 1, 64); fillG.translate(0, 0.5, 0);
const fill = new THREE.Mesh(fillG, M.fill); fill.position.y = Y0; fill.castShadow = false; fill.receiveShadow = false; stage.add(fill);
const fillTop = new THREE.Mesh(new THREE.CircleGeometry(FILL_R, 64).rotateX(-HALF), new THREE.MeshBasicMaterial({ color: "#C9FBF5", toneMapped: false })); fillTop.renderOrder = 4; stage.add(fillTop);
const fillGlow = glowSprite(0.42, 0); stage.add(fillGlow);
const bubbles = Array.from({ length: 10 }, () => { const p = plane(0.012, 0.012, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }); p.renderOrder = 6; p.visible = false; stage.add(p); return p; });
// the record ring: 28 dashes round the tube at 3.43M, a bracket on the left with a crown on it
const recRing = new THREE.Group(); recRing.position.y = REC_Y; stage.add(recRing);
const DASH_M = new THREE.MeshBasicMaterial({ color: "#F0FDFA", toneMapped: false });
for (let i = 0; i < 28; i++) { const a = (i / 28) * 2 * Math.PI, d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.006, 0.004), DASH_M); d.position.set((TUBE_R + 0.009) * Math.cos(a), 0, (TUBE_R + 0.009) * Math.sin(a)); d.rotation.y = -a + HALF; recRing.add(d); }
const bracket = box(0.075, 0.008, 0.03, M.white, -(TUBE_R + 0.045), -0.004, 0, 0.003); recRing.add(bracket);
const recGlow = glowSprite(0.34, 0); stage.add(recGlow);
const CROWN_TEX = canvasTex(256, 200, (k) => { k.lineJoin = "round"; k.beginPath(); k.moveTo(30, 170); k.lineTo(22, 52); k.lineTo(78, 108); k.lineTo(128, 30); k.lineTo(178, 108); k.lineTo(234, 52); k.lineTo(226, 170); k.closePath();
  k.fillStyle = "#7FE7DC"; k.fill(); k.lineWidth = 12; k.strokeStyle = "#F0FDFA"; k.stroke(); k.fillStyle = "#F0FDFA"; for (const x of [22, 128, 234]) { k.beginPath(); k.arc(x, x === 128 ? 30 : 52, 15, 0, 2 * Math.PI); k.fill(); } k.fillStyle = "#316879"; k.fillRect(48, 136, 160, 14); });
const crown = camFace(plane(0.07, 0.055, CROWN_TEX, { depthWrite: false }));

// --- people (generic pawns: bell body, round head, two dot eyes)
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (m, head = M.white) => { const g = new THREE.Group(); stage.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031)); g.visible = false; return g; };
const FAN = v3(-0.2, 0, 0.3), BRAND = v3(0.21, 0, 0.27);
const fan = person(M.white); // the teen
const brandP = person(M.teal, M.mint); // the brand (generic): teal body, mint head, white cap
brandP.add(mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.022, 32), M.white, 0, 0.206, 0), mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.001, 8), M.white, 0, 0.19, 0));
{ const brim = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.004, 32, 1, false, -HALF, Math.PI), M.white, 0, 0.197, 0.012); brim.scale.set(1, 1, 1.6); brandP.add(brim); }
// the megaphone (held at the brand's side, pointing at the teen): a teal cone with a white rim
const MEGA = new THREE.Group(); brandP.add(MEGA);
{ const c = mesh(lathe([[0.009, 0], [0.011, 0.012], [0.03, 0.062], [0.033, 0.066], [0.0001, 0.066]], 32), M.teal); const rim = mesh(new THREE.TorusGeometry(0.031, 0.004, 8, 32).rotateX(HALF), M.white, 0, 0.064, 0);
  const h = box(0.012, 0.03, 0.012, M.ink, 0, 0.012, 0.012, 0.003); MEGA.add(c, rim, h); }
MEGA.position.set(-0.05, 0.155, 0.03); MEGA.rotation.set(0, 0, HALF); MEGA.scale.setScalar(0.001);
const RING_TEX = canvasTex(256, 256, (k) => { k.strokeStyle = "#7FE7DC"; k.lineWidth = 14; k.beginPath(); k.arc(128, 128, 100, -0.9, 0.9); k.stroke(); });
const soundRings = Array.from({ length: 6 }, () => camFace(plane(0.14, 0.14, RING_TEX, { depthWrite: false })));
// speech bubbles (camera-facing): the teen's question (retweet token ? carton) and the brand's reply (18M)
const TOKEN_DRAW = (k, cx, cy, r) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(cx, cy, r, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#0F172A"; k.fillStyle = "#0F172A"; k.lineWidth = r * 0.16; k.lineCap = "round";
  for (const [a0, a1] of [[-2.75, -0.4], [0.39, 2.74]]) { k.beginPath(); k.arc(cx, cy, r * 0.52, a0, a1); k.stroke(); // two clockwise arcs, an arrowhead at each end (a generic repost loop)
    const px = cx + r * 0.52 * Math.cos(a1), py = cy + r * 0.52 * Math.sin(a1), tx = -Math.sin(a1), ty = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1), hs = r * 0.26;
    k.beginPath(); k.moveTo(px + tx * hs, py + ty * hs); k.lineTo(px + nx * hs * 0.85, py + ny * hs * 0.85); k.lineTo(px - nx * hs * 0.85, py - ny * hs * 0.85); k.closePath(); k.fill(); } };
const CARTON_ICON = (k, cx, cy, s) => { k.fillStyle = "#F59E0B"; for (const [dx, dy] of [[-0.3, -0.42], [0.05, -0.5], [0.32, -0.38], [-0.08, -0.62]]) { k.beginPath(); k.ellipse(cx + dx * s, cy + dy * s, 0.2 * s, 0.15 * s, 0.3, 0, 2 * Math.PI); k.fill(); }
  k.fillStyle = "#316879"; k.beginPath(); k.moveTo(cx - 0.55 * s, cy - 0.3 * s); k.lineTo(cx + 0.55 * s, cy - 0.3 * s); k.lineTo(cx + 0.45 * s, cy + 0.45 * s); k.lineTo(cx - 0.45 * s, cy + 0.45 * s); k.closePath(); k.fill();
  k.fillStyle = "#F0FDFA"; k.fillRect(cx - 0.5 * s, cy - 0.02 * s, s, 0.12 * s); };
const bubbleTex = (fillC, tailLeft, draw) => canvasTex(560, 400, (k) => { k.fillStyle = "rgba(11,17,32,0.5)"; rr(k, 26, 30, 520, 290, 60); k.fillStyle = fillC; rr(k, 20, 20, 520, 290, 60);
  k.beginPath(); const tx = tailLeft ? 120 : 440; k.moveTo(tx - 40, 300); k.lineTo(tx + 40, 300); k.lineTo(tx + (tailLeft ? -30 : 30), 390); k.closePath(); k.fill(); draw(k); });
const askBubble = camFace(plane(0.18, 0.18 * 400 / 560, bubbleTex("#F0FDFA", true, (k) => { TOKEN_DRAW(k, 130, 165, 72); k.fillStyle = "#0F172A"; k.font = '400 190px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("?", 282, 178); CARTON_ICON(k, 430, 190, 150); }), { depthWrite: false }));
const replyBubble = camFace(plane(0.19, 0.19 * 400 / 560, bubbleTex("#7FE7DC", false, (k) => { k.fillStyle = "#0F172A"; k.font = '400 200px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("18M", 280, 178); }), { depthWrite: false }));
const ping = camFace(plane(0.05, 0.05, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }));

// --- the nugget carton: teal box, white band, an open lid, amber nuggets on top
const CARTON = new THREE.Group(); stage.add(CARTON);
CARTON.add(box(0.11, 0.07, 0.075, M.teal, 0, 0.035, 0, 0.008), box(0.112, 0.012, 0.077, M.white, 0, 0.03, 0, 0.003), box(0.1, 0.004, 0.065, M.amberD, 0, 0.068, 0, 0.002));
const LID = new THREE.Group(); LID.position.set(0, 0.07, -0.0375); CARTON.add(LID); LID.add(box(0.11, 0.004, 0.075, M.teal, 0, 0, 0.0375, 0.002));
const NUG_AT = [[-0.03, 0.006, 0.012, 0.4], [0.008, 0.01, -0.01, 1.4], [0.034, 0.006, 0.014, 2.3], [-0.008, 0.012, 0.022, 0.9], [-0.034, 0.01, -0.016, 2.0], [0.03, 0.012, -0.018, 0.2]];
// nuggets: lumpy (noise-displaced icosphere), golden on top, darker crust underneath (vertex colours)
const NUG_G = [0, 1, 2].map((v) => { const g = new THREE.SphereGeometry(1, 28, 18), p = g.attributes.position, cols = new Float32Array(p.count * 3), top = new THREE.Color("#F2B045"), bot = new THREE.Color("#A85E0C"), cc = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.16 * Math.sin(x * 5.1 + v * 2 + y * 3.3) * Math.cos(z * 4.7 - v) + 0.07 * Math.sin(x * 13 + z * 11 + v * 5) + 0.05 * Math.sin(y * 17 - x * 7);
    p.setXYZ(i, x * n, y * n * (y < 0 ? 0.7 : 1), z * n); cc.copy(bot).lerp(top, clamp(0.5 + 0.6 * y + 0.15 * Math.sin(x * 9 + z * 8))); cols.set([cc.r, cc.g, cc.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(cols, 3)); g.computeVertexNormals(); return g; });
const NUG_M = new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", vertexColors: true, roughness: 0.78, clearcoat: 0.05 });
const nuggets = NUG_AT.map(([x, y, z, r], j) => { const n = mesh(NUG_G[j % 3], NUG_M, x, 0.072 + y, z); n.scale.set(0.021, 0.0125, 0.016); n.rotation.y = r; CARTON.add(n); n.userData.base = n.position.clone(); return n; });
const cartonGlow = glowSprite(0.32, 0); stage.add(cartonGlow);
const PRIZE0 = v3(0.03, 0, 0.36), PRIZE1 = v3(-0.105, 0, 0.4);

// --- retweet tokens (camera-facing coins: a generic two-arrow loop) and the throwers: a crowd of small pawns (instanced) + four
// generic brand pawns with geometric heads
const TOKEN_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.55)"; k.beginPath(); k.arc(132, 134, 110, 0, 2 * Math.PI); k.fill(); TOKEN_DRAW(k, 128, 128, 108); k.strokeStyle = "#F0FDFA"; k.lineWidth = 8; k.beginPath(); k.arc(128, 128, 104, 0, 2 * Math.PI); k.stroke(); });
const tokens = Array.from({ length: 64 }, () => camFace(plane(0.036, 0.036, TOKEN_TEX, { depthWrite: false })));
const flashes = Array.from({ length: 64 }, () => { const p = plane(0.05, 0.05, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });
const CROWD = []; for (let ring = 0; ring < 3; ring++) { const n = 9 + ring * 3; for (let j = 0; j < n; j++) { const a = lerp(-2.45, -0.69, (j + 0.5 * (ring % 2)) / (n - 0.5)), r = 0.62 + ring * 0.17 + (hash(ring, j) - 0.5) * 0.05;
  CROWD.push({ x: r * Math.cos(a), z: r * Math.sin(a), a, ring, k: hash(j, ring + 7) }); } }
const CN = CROWD.length;
const crowdBody = new THREE.InstancedMesh(PERSON_G, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.5 }), CN), crowdHead = new THREE.InstancedMesh(HEADP_G, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.45 }), CN);
for (const im of [crowdBody, crowdHead]) { im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.visible = false; stage.add(im); }
{ const cs = ["#56667D", "#6D7D93", "#8A97A8", "#2A6273"], ch = ["#EEF9F7", "#DCE6E9", "#C9D4D8"]; const c = new THREE.Color();
  CROWD.forEach((p, i) => { crowdBody.setColorAt(i, c.set(cs[Math.floor(p.k * cs.length) % cs.length])); crowdHead.setColorAt(i, c.set(ch[i % ch.length])); }); }
const BRANDS_AT = [[-0.42, 0.04], [-0.3, -0.28], [0.31, -0.28], [0.43, 0.04]];
const otherBrands = BRANDS_AT.map(([x, z], i) => { const g = new THREE.Group(); stage.add(g); g.visible = false; g.add(mesh(PERSON_G, [M.slate, M.white, M.slate, M.white][i]));
  const hm = [M.white, M.mint, M.teal, M.mint][i], geo = [new RoundedBoxGeometry(0.062, 0.062, 0.062, 2, 0.008), new THREE.OctahedronGeometry(0.042), new THREE.ConeGeometry(0.04, 0.07, 32), new THREE.TorusGeometry(0.03, 0.012, 12, 32)][i];
  const h = mesh(geo, hm, 0, 0.18, 0); if (i === 3) h.rotation.y = 0; g.add(h); g.userData.head = h; g.position.set(x, 0, z); return g; });
const confetti = Array.from({ length: 36 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.007), new THREE.MeshBasicMaterial({ color: ["#7FE7DC", "#F0FDFA", "#F59E0B", "#5CE0D2"][i % 4], side: THREE.DoubleSide, toneMapped: false }));
  p.renderOrder = 9; p.visible = false; stage.add(p); return p; });

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject)
const chipTex = (txt, px = 96) => { const cv = document.createElement("canvas").getContext("2d"); cv.font = `400 ${px}px "IDBK"`; const w = Math.ceil(cv.measureText(txt).width) + 110;
  return [canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
    k.fillStyle = "#F0FDFA"; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); }), w]; };
const chips = [["TWITTER · APRIL 2017", 80], ["RECORD SINCE 2014", 84], ["MAY 2017", 88]].map(([txt, px]) => { const [tx, w] = chipTex(txt, px), p = plane(0.042 * (w / 150), 0.042, tx); p.renderOrder = 10; p.material.depthTest = false; p.visible = false; stage.add(p); return p; });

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

// ------------------------------------------------------------------ camera: the goal meter (this episode's choreography): frame 0 →
// the fill drains (rewind) as the camera comes to the foot of the meter: the teen asks, the brand replies 18M → crane up the empty tube to
// the 18M flag → down to the record line → pull back over the crowd: cheering, tokens, other brands; the fill climbs → in on the record
// line: the fill passes it, the crown jumps to the teen → crane up again to the far-off flag → down: the carton is handed over anyway →
// wide on the whole meter for the payoff → CTA. Frame 0 has two art-directed candidates (A: the whole meter, the flag far above a tiny
// carton; B: low and close on the carton with the glowing tube rising behind it); ?cand=B renders B for the comparison; the delivered
// video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.84, 4.6], [0, 0.91, 0]), B: K([0.06, 0.3, 1.3], [0.03, 0.15, 0]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(F0, 0.95);
const BASE = K([0, 0.45, 1.95], [0, 0.21, 0.2]), BASEb = push(BASE, 0.93);
const UP = K([0.03, 1.2, 1.3], [0.05, 1.26, 0]);
const REC = K([-0.06, 0.44, 1.4], [-0.06, 0.26, 0.08]), RECb = push(REC, 0.95);
const CRW = K([0, 0.85, 2.2], [0, 0.25, -0.2]), CRWb = push(CRW, 0.95);
const PASS = K([-0.08, 0.4, 1.5], [-0.06, 0.25, 0.15]), PASSb = push(PASS, 0.94);
const UP2 = K([0, 1.18, 1.4], [0.03, 1.25, 0]);
const DOWN = K([-0.02, 0.45, 1.9], [-0.02, 0.18, 0.3]), DOWNb = push(DOWN, 0.94);
const PAY = K([0, 0.5, 2.0], [0, 0.2, 0.1]), PAYb = push(PAY, 0.94);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.3, ...F0], [1.3, ...H0], [2.9, ...BASE], [T.crane1, ...BASEb], [8.25, ...UP], [9.15, ...UP], [10.0, ...REC], [12.4, ...RECb], [13.3, ...CRW],
  [15.6, ...CRWb], [16.4, ...PASS], [18.3, ...PASSb], [19.25, ...UP2], [19.75, ...UP2], [20.5, ...DOWN], [22.0, ...DOWNb], [22.9, ...PAY], [26.4, ...PAYb], [26.55, ...PAYb],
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
const face = (g, th) => g.rotation.set(0, th, 0);
const faceTo = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0), YAX = v3(0, 1, 0);

// the fill, in millions (see timeline.js): the final count (drawn a hair above the record) → drain → climb → pass on "took"
const FINAL_DRAW = REC_M + PASS_DRAW;
/* the 18M flag (and its pole): full in frame 0; folds as the fill rewinds; pops on "million" and folds as the camera leaves; pops on
   "18" in the second crane and folds as the camera leaves — so it never crosses the caption band on a camera move */
function flagVis(t) { if (t < T.flagOut[0]) return 1; if (t < T.flag[0]) return 1 - E.in(ramp(t, ...T.flagOut));
  if (t < T.flag2[0]) return E.outBack(ramp(t, ...T.flag)) * (1 - E.in(ramp(t, ...T.flagFold)));
  return E.outBack(ramp(t, ...T.flag2)) * (1 - E.in(ramp(t, ...T.flagOut2))); }
function fillM(t) { if (t < T.drain[1]) return lerp(FINAL_DRAW, 0, E.inOut(ramp(t, ...T.drain)));
  return 0.85 * E.in(ramp(t, 12.95, 14.35)) + 2.4 * E.inOut(ramp(t, 14.35, 16.6)) + (REC_M - 3.25) * ramp(t, 16.6, T.pass) + PASS_DRAW * E.outBack(ramp(t, T.pass, T.pass + 0.3)); }
// the token schedule: thrown by the crowd (and, after "other brands", by the four brand pawns) into the tube at the fill surface
const TOK = tokens.map((_, i) => { const u = i / (tokens.length - 1), tl = 13.3 + (T.tokens[1] - 0.55 - 13.3) * Math.pow(u, 0.8);
  const byBrand = tl > T.brands[0] + 0.3 && i % 4 === 0, src = byBrand ? otherBrands[(i / 4) % 4] : null, cw = CROWD[(i * 7) % CN];
  return { tl, d: 0.5 + 0.12 * hash(i, 3), brand: byBrand ? (i / 4) % 4 : -1, cw: byBrand ? -1 : (i * 7) % CN, h: 0.12 + 0.1 * hash(i, 5) }; });
const crowdPop = (j) => T.crowd[0] + (T.crowd[1] - T.crowd[0]) * clamp((CROWD[j].a + 2.45) / 1.76) * 0.8 + 0.1 * CROWD[j].ring;
const confettiBurst = (t, t0, c, n0, n) => { for (let j = n0; j < n0 + n; j++) { const p = confetti[j], u = t - t0; if (u < 0 || u > 1.1) continue; const a = hash(j, 1) * 2 * Math.PI, sp = 0.35 + 0.35 * hash(j, 2), vy = 0.6 + 0.5 * hash(j, 4);
    p.visible = true; p.scale.setScalar(1.6 * (1 - ramp(u, 0.8, 1.1))); p.position.set(c.x + Math.cos(a) * sp * u, c.y + vy * u - 1.4 * u * u, c.z + Math.sin(a) * sp * u * 0.6); p.rotation.set(u * 9 * hash(j, 6), u * 7, u * 5); } };

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, c.tgt.y + 2.3, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, Math.max(0.05, c.tgt.y - 0.2), c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -2.6 * cl; /* english-38: the tall meter must clear the floor before the stage hides */ stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const d = c.pos.distanceTo(c.tgt); scene.fog.near = d + 0.5; scene.fog.far = d + 3.6; } // fog follows the camera distance (wide shots stay clear)
  const live = cl < 1 ? 1 : 0;

  // --- the meter: fill, surface, bubbles; the flag waves; glows
  const fm = fillM(t), fy = yM(fm), fh = fy - Y0;
  fill.visible = fh > 0.002; fill.scale.set(1, Math.max(0.001, fh), 1); fillTop.visible = fill.visible; fillTop.position.y = fy + 0.0005;
  { const rising = win(t, 12.95, 17.6, 0.3, 0.4); fillGlow.visible = fill.visible && rising > 0.01; fillGlow.material.opacity = 0.42 * rising; fillGlow.position.set(0, fy + 0.02, 0.02); }
  bubbles.forEach((b, j) => { const on = t > 12.95 && t < 17.8 && fh > 0.03, u = ((t * (0.45 + 0.2 * hash(j, 8)) + hash(j, 9)) % 1); show(b, on ? 0.6 + 0.4 * Math.sin(Math.PI * u) : 0);
    if (b.visible) { const a = hash(j, 10) * 2 * Math.PI, r = FILL_R * 0.75 * hash(j, 11); b.position.set(r * Math.cos(a), Y0 + fh * u, r * Math.sin(a) + 0.004); b.quaternion.copy(camera.quaternion); } });
  { const pa = flagGeo.attributes.position.array, amp = 0.012 + 0.01 * hop(t, T.flag[0], 0.5); for (let i = 0; i < pa.length; i += 3) { const x = FLAG_BASE[i]; pa[i + 2] = FLAG_BASE[i + 2] + amp * (x / FLAG_W) * Math.sin(x * 26 - t * 6.5); }
    flagGeo.attributes.position.needsUpdate = true; const fv = flagVis(t), pv = Math.max(0.001, fv), s = pv * (1 + 0.12 * hop(t, T.pNumber, 0.4)); flag.scale.set(s, s, 1); flag.position.y = Y0 + TH + 0.105 * fv; flag.visible = fv > 0.002;
    pole.visible = flag.visible; pole.scale.set(1, pv, 1); pole.position.y = Y0 + TH + 0.085 * fv;
    const g = (0.9 * win(t, T.flag[0], 9.3, 0.2, 0.4) + 0.6 * win(t, T.gap[0], T.gap[1], 0.3, 0.3) + 0.9 * win(t, T.pNumber, 24.3, 0.12, 0.4)) * clamp(fv); flagGlow.visible = g > 0.01 && live; flagGlow.material.opacity = g; flagGlow.position.set(0.1, Y0 + TH + 0.105, -0.03); }
  // the record ring + crown: shown in frame 0 (the end state), away for the hook, slides in on "record", glows on "3.4 million"
  { const s = (1 - E.in(ramp(t, T.drain[0], T.drain[0] + 0.35))) + E.outBack(ramp(t, ...T.recRing)); recRing.visible = s > 0.01; recRing.scale.set(Math.max(0.001, s), 1, Math.max(0.001, s)); recRing.rotation.y = 2.5 * (1 - ramp(t, ...T.recRing, E.out)) * (t > 5 ? 1 : 0);
    const g = 0.8 * win(t, T.recGlow, 12.4, 0.12, 0.4) + 0.7 * win(t, T.pass, 17.9, 0.05, 0.5); recGlow.visible = g > 0.01 && live; recGlow.material.opacity = g; recGlow.position.set(0, REC_Y, TUBE_R + 0.02); recGlow.scale.set(0.5, 0.12, 1); }
  { const onB = (1 - E.in(ramp(t, T.drain[0], T.drain[0] + 0.3))) + E.outBack(ramp(t, T.recRing[1] - 0.1, T.recRing[1] + 0.2)), u = ramp(t, ...T.crown, E.inOut), onFan = t >= T.crown[1];
    show(crown, (onFan ? 0.8 : lerp(1, 0.8, u) * Math.min(1, onB)) * live);
    if (crown.visible) { const a = v3(-(TUBE_R + 0.065), REC_Y + 0.03, 0.005), b = FAN.clone().add(v3(0, 0.218 + 0.03 * hop(t, T.anyway, 0.3) + 0.03 * hop(t, T.pReward, 0.3), 0));
      crown.position.copy(t < T.crown[0] ? a : onFan ? b : arc(a, b, u, 0.07)); crown.position.y += 0.004 * Math.sin(t * 3); crown.quaternion.copy(camera.quaternion); crown.rotateZ(0.5 * Math.sin(Math.PI * u) + 0.15 * wig(t, T.crown[1], 24, 6)); } }

  // --- the hook: a few tokens flick out of the draining tube
  tokens.forEach((tk, i) => { if (i >= 6) return; const t0 = T.drain[0] + 0.1 * i, u = ramp(t, t0, t0 + 0.55); show(tk, u > 0 && u < 1 ? 1.9 : 0);
    if (tk.visible) { const a = -2.2 + 0.55 * i, fyy = yM(fillM(t0)), p0 = v3(0, fyy, 0), p1 = v3(0.55 * Math.cos(a), 0.12, 0.55 * Math.sin(a) * 0.4 + 0.1); tk.position.copy(arc(p0, p1, u, 0.25)); tk.quaternion.copy(camera.quaternion); } });

  // --- the teen and the brand; bubbles; the ping; the megaphone + sound rings
  { const s = E.outBack(ramp(t, ...T.fan)); show(fan, 0.8 * s * live); if (fan.visible) { fan.position.copy(FAN).add(v3(0, 0.02 * hop(t, T.ask[0], 0.25) + 0.035 * hop(t, T.crown[1] - 0.05, 0.3) + 0.03 * hop(t, T.anyway, 0.3) + 0.03 * hop(t, T.pReward, 0.3) + 0.02 * hop(t, T.give[1], 0.25), 0)); face(fan, 0.45); } }
  { const s = E.outBack(ramp(t, ...T.brand)); show(brandP, 0.9 * s * live);
    if (brandP.visible) { brandP.position.copy(BRAND).add(v3(0, 0.02 * hop(t, T.reply[0], 0.25) + 0.03 * hop(t, T.cheer[0], 0.3) + 0.02 * hop(t, T.give[0], 0.25) + 0.02 * hop(t, T.pCheer, 0.3), 0)); face(brandP, lerp(-0.55, -0.85, ramp(t, T.give[0] - 0.2, T.give[0]) * (1 - ramp(t, 22.0, 22.4))));
      const ms = E.outBack(ramp(t, T.cheer[0] - 0.12, T.cheer[0] + 0.15)) * (1 - E.in(ramp(t, 16.2, 16.45))) + E.outBack(ramp(t, T.pCheer - 0.15, T.pCheer + 0.1)) * (1 - E.in(ramp(t, 25.2, 25.5)));
      MEGA.scale.setScalar(Math.max(0.001, ms)); MEGA.visible = ms > 0.01; MEGA.rotation.z = HALF + 0.25 * wig(t, T.cheer[0], 20, 5); } }
  { const mouth = brandP.localToWorld(v3(-0.05 - 0.066, 0.155, 0.03)); soundRings.forEach((r, j) => { const t0 = (j < 3 ? T.cheer[0] : T.pCheer) + 0.16 * (j % 3), u = ramp(t, t0, t0 + 0.55); show(r, u > 0 && u < 1 && MEGA.visible ? 0.6 + 1.4 * u : 0);
      if (r.visible) { r.material.opacity = 1 - u; r.position.copy(mouth).add(v3(-0.09 * u, 0.01, 0.02)); r.quaternion.copy(camera.quaternion); r.rotateZ(Math.PI); } }); }
  { const s = E.outBack(ramp(t, ...T.ask)) * (1 - E.in(ramp(t, 8.85, 9.1))); show(askBubble, s * live); if (askBubble.visible) { askBubble.position.copy(FAN).add(v3(0.06, 0.36 + 0.004 * Math.sin(t * 3), 0.01)); askBubble.quaternion.copy(camera.quaternion); } }
  { const s = E.outBack(ramp(t, ...T.reply)) * (1 - E.in(ramp(t, 8.85, 9.1))) + E.outBack(ramp(t, T.pNumber - 0.08, T.pNumber + 0.2)) * (1 - E.in(ramp(t, 26.3, 26.55))); show(replyBubble, s * (1 + 0.1 * wig(t, T.reply[1], 24, 6) + 0.1 * wig(t, T.pNumber + 0.2, 24, 6)) * live); if (replyBubble.visible) { replyBubble.position.copy(BRAND).add(v3(-0.06, 0.37 + 0.004 * Math.sin(t * 3 + 1), 0.01)); replyBubble.quaternion.copy(camera.quaternion); } }
  { const u = ramp(t, ...T.ping, E.inOut); show(ping, u > 0 && u < 1 ? 0.7 : 0); if (ping.visible) { ping.position.copy(arc(FAN.clone().add(v3(0.06, 0.3, 0.02)), BRAND.clone().add(v3(-0.03, 0.22, 0.02)), u, 0.08)); ping.quaternion.copy(camera.quaternion); } }

  // --- the crowd (instanced pawns) and the four brand pawns
  { const on = t > T.crowd[0] - 0.05 && live; crowdBody.visible = crowdHead.visible = on;
    if (on) { CROWD.forEach((p, j) => { const s = 0.5 * E.outBack(ramp(t, crowdPop(j), crowdPop(j) + 0.3)); let y = 0;
        for (const tk of TOK) if (tk.cw === j) y += 0.025 * hop(t, tk.tl - 0.12, 0.25);
        y += 0.03 * hop(t, T.pCheer + 0.15 * p.k, 0.3) + 0.02 * hop(t, T.pass + 0.05 + 0.2 * p.k, 0.3);
        ps3.set(p.x, y, p.z); qq.setFromAxisAngle(YAX, faceTo(p.x, p.z)); sc3.setScalar(Math.max(0.001, s)); m4.compose(ps3, qq, sc3); crowdBody.setMatrixAt(j, m4);
        ps3.set(p.x, y + 0.172 * s, p.z); m4.compose(ps3, qq, sc3); crowdHead.setMatrixAt(j, m4); });
      crowdBody.instanceMatrix.needsUpdate = true; crowdHead.instanceMatrix.needsUpdate = true; } }
  otherBrands.forEach((g, i) => { const s = E.outBack(ramp(t, T.brands[0] + 0.1 * i, T.brands[0] + 0.1 * i + 0.3)); show(g, 0.85 * s * live); if (!g.visible) return;
    let y = 0.03 * hop(t, T.joined + 0.05 * i, 0.3) + 0.02 * hop(t, T.pCheer + 0.1 * i, 0.3); for (const tk of TOK) if (tk.brand === i) y += 0.025 * hop(t, tk.tl - 0.12, 0.25);
    const [x, z] = BRANDS_AT[i]; g.position.set(x, y, z); face(g, faceTo(x, z)); g.userData.head.rotation.y = t * (0.6 + 0.2 * i); });
  // tokens: thrower → tube surface at the fill top; a flash where each lands
  tokens.forEach((tk, i) => { if (i < 6) return; const k = TOK[i], u = ramp(t, k.tl, k.tl + k.d); const src = k.brand >= 0 ? v3(BRANDS_AT[k.brand][0], 0.17, BRANDS_AT[k.brand][1]) : v3(CROWD[k.cw].x, 0.1, CROWD[k.cw].z);
    const th = Math.atan2(src.z, src.x), dst = v3(TUBE_R * 0.6 * Math.cos(th), yM(fillM(k.tl + k.d)) + 0.03, TUBE_R * 0.6 * Math.sin(th));
    show(tk, u > 0 && u < 1 && live ? (k.brand >= 0 ? 1.35 : 1) : 0); if (tk.visible) { tk.position.copy(arc(src, dst, u, k.h + (src.y < 0.15 ? 0.1 : 0))); tk.quaternion.copy(camera.quaternion); }
    const f = flashes[i], fu = ramp(t, k.tl + k.d - 0.02, k.tl + k.d + 0.25); show(f, fu > 0 && fu < 1 && live ? 1.2 * (1 - fu) : 0); if (f.visible) { f.position.copy(dst); f.quaternion.copy(camera.quaternion); } });

  // --- the carton: lid flap + nuggets hop (hook), handed over on "gave him the nuggets", nuggets pop on "anyway" and on "reward"
  { CARTON.visible = live > 0; const u = ramp(t, ...T.give, E.inOut), p = t < T.give[0] ? PRIZE0.clone() : arc(PRIZE0, PRIZE1, u, 0.13), sq = 0.12 * wig(t, T.give[1], 22, 7);
    CARTON.position.copy(p); CARTON.rotation.set(0, lerp(-0.25, 0.3, u) + 0.6 * Math.sin(Math.PI * u), 0.25 * Math.sin(Math.PI * u)); CARTON.scale.set(1 + sq, 1 - sq, 1 + sq);
    LID.rotation.x = -1.95 + 0.6 * hop(t, T.lid[0], T.lid[1] - T.lid[0]) + 0.3 * wig(t, T.lid[1], 22, 6);
    nuggets.forEach((n, j) => { const hp = 0.03 * hop(t, T.nugHop + 0.06 * j, 0.32) + 0.04 * hop(t, T.anyway + 0.05 * j, 0.35) + 0.035 * hop(t, T.pReward + 0.05 * j, 0.35); n.position.copy(n.userData.base).add(v3(0, hp, 0)); n.rotation.z = 2.5 * hp; });
    const g = 0.8 * win(t, 0, 0.6, 0.01, 0.4) * (THUMB ? 1 : 1) + 0.55 * win(t, T.anyway, 22.3, 0.1, 0.4) + 0.6 * win(t, T.pReward, 26.3, 0.1, 0.4) + 0.5 * win(t, T.nugHop - 0.1, 2.6, 0.1, 0.3);
    cartonGlow.visible = g > 0.01 && live; cartonGlow.material.opacity = g; cartonGlow.position.copy(CARTON.position).add(v3(0, 0.1, -0.02)); }
  confetti.forEach((p) => { p.visible = false; }); if (live) { confettiBurst(t, T.pass, v3(0, REC_Y + 0.02, 0.05), 0, 18); confettiBurst(t, T.anyway, PRIZE1.clone().add(v3(0, 0.1, 0)), 18, 18); }

  // --- chips (camera space, under the subject)
  [[T.chipApr, 7.5], [T.chipRec, 12.4], [T.chipMay, 18.3]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l18", T.lab18, 1350); lab("lRec", T.labRec); lab("lNew", T.labNew); lab("lAnyway", T.labAnyway); lab("lNumber", T.labNumber, 1440); lab("lCheer", T.labCheer, 1440); lab("lReward", T.labReward, 1440);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
{ // headline lines (frame 0 + thumbnail) share one size that fits inside x 110–890 (centred at x 500)
  $("thumb").style.display = "block";
  const ls = [...document.querySelectorAll("#thumb .t")]; let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–38: very large 2–3-word hook, readable at 160 px */ const wide = () => Math.max(...ls.map((e) => e.getBoundingClientRect().width));
  while (wide() > 770 && fs > 60) { fs -= 2; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } }
  $("th2").style.top = 330 + fs * 1.08 + "px"; $("th1").style.top = "330px"; $("thLogo").style.display = THUMB ? "flex" : "none"; }
window.__frame = (t) => frame(t);
window.__info = () => ({ ...renderer.info.memory, calls: renderer.info.render.calls, caps: CAPS.map((c) => [c.line, +c.t0.toFixed(2), +c.t1.toFixed(2)]) });
window.__dispose = () => { renderer.dispose(); };
window.__bounds = (t) => { frame(t); const lines = [...document.querySelectorAll("#cap .ln")].map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }); const pill = document.querySelector("#cap .pill"), pr = pill ? pill.getBoundingClientRect() : null; const hud = [...document.querySelectorAll(".big, #lockup, #tagline, #thumb .t")].filter((e) => e.closest("#thumb") === null || $("thumb").style.display !== "none").filter((e) => e.style.display !== "none" && +getComputedStyle(e).opacity > 0.05).map((e) => { const r = e.getBoundingClientRect(); return [e.id, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }); return { lines, pill: pr ? [pr.left, pr.top, pr.right, pr.bottom] : null, hud }; };
frame(+(Q.get("t") || 0));
window.__ready = true;
