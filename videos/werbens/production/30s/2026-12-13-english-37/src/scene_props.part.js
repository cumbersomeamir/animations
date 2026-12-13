// ------------------------------------------------------------------ props (illustration): an ORIGINAL toy showroom — a sales chart of
// five columns with a toy car on each (four grey "market" cars, one mint car standing in for Hyundai, unbadged); small "pawn" buyers;
// a worry cloud with a briefcase and a lightning bolt (fear of losing a job); a mint car on a turntable; a promise seal (rosette with a
// U-turn arrow); a dropped briefcase; a 12-month ring; a U-turn arrow on the floor; a car park of mint cars; a table with three tokens and
// a lens. Column heights follow the January 2009 data (level start = B; market 0.63 B = −37%; the mint column 1.14 B = +14%); the car park
// is illustrative (not one car per sale). No Hyundai logo, badge, model, ad or campaign art; no real person.
// Palette: app.werbens.com (navy / teal / mint / white; slate for the market cars and the cloud).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  glass: mat("#13283C", { roughness: 0.15, clearcoat: 1 }), grey: mat("#8A97A8", { roughness: 0.4, clearcoat: 0.6 }), tyre: mat("#0B111C", { roughness: 0.7, clearcoat: 0 }),
  colM: mat("#1E2A3D", { roughness: 0.5, clearcoat: 0.3 }), wood: mat("#2F6F80", { roughness: 0.55, clearcoat: 0.4 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const SPH = new THREE.SphereGeometry(1, 48, 32);
const ellip = (m, sx, sy, sz, x, y, z) => { const o = mesh(SPH, m, x, y, z); o.scale.set(sx, sy, sz); return o; };
const glyph = (k, txt, x, y, px, col) => { k.fillStyle = col; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, x, y); };
const camFace = (o) => { o.renderOrder = 8; o.visible = false; stage.add(o); return o; };

// --- toy cars: rounded body, a cabin with dark glass and a body-coloured roof, two axles of wheels, mint headlights; length along +x
const CAR_L = 0.13;
const CARP = { body: new RoundedBoxGeometry(CAR_L, 0.034, 0.058, 2, 0.012), glass: new RoundedBoxGeometry(CAR_L * 0.5, 0.02, 0.054, 2, 0.008),
  roof: new RoundedBoxGeometry(CAR_L * 0.5, 0.012, 0.05, 2, 0.005), wheel: new THREE.CylinderGeometry(0.016, 0.016, 0.064, 20).rotateX(HALF),
  lamp: new RoundedBoxGeometry(0.006, 0.008, 0.044, 1, 0.002) };
const CAR_OFF = { body: [0, 0.031, 0], glass: [-0.01, 0.057, 0], roof: [-0.01, 0.07, 0], w1: [CAR_L * 0.3, 0.016, 0], w2: [-CAR_L * 0.3, 0.016, 0], lamp: [CAR_L / 2 - 0.001, 0.036, 0] };
const makeCar = (bodyM, roofM = bodyM) => { const g = new THREE.Group();
  g.add(mesh(CARP.body, bodyM, ...CAR_OFF.body), mesh(CARP.glass, M.glass, ...CAR_OFF.glass), mesh(CARP.roof, roofM, ...CAR_OFF.roof),
    mesh(CARP.wheel, M.tyre, ...CAR_OFF.w1), mesh(CARP.wheel, M.tyre, ...CAR_OFF.w2));
  const lp = mesh(CARP.lamp, new THREE.MeshBasicMaterial({ color: "#BFF6F0", toneMapped: false }), ...CAR_OFF.lamp); lp.castShadow = false; g.add(lp);
  stage.add(g); return g; };

// --- the sales chart: five columns (rise out of the floor), a toy car on each; index 2 = the mint (Hyundai stand-in) column
const COL_X = [-0.36, -0.18, 0, 0.18, 0.36], HERO = 2, COL_W = 0.15, COL_D = 0.09, B = 0.255; // B = the level start (January 2008 = 100%)
const columns = COL_X.map((x, i) => { const c = box(COL_W, 1, COL_D, i === HERO ? M.teal : M.colM, x, 0, 0, 0.01); stage.add(c);
  const cap = box(COL_W + 0.004, 0.012, COL_D + 0.004, i === HERO ? M.mint : M.slate, x, 0, 0, 0.004); stage.add(cap); c.userData.cap = cap; return c; });
const chartCars = COL_X.map((x, i) => makeCar(i === HERO ? M.mint : M.grey, i === HERO ? M.white : M.grey));
const baseLine = (() => { const p = plane(0.9, 0.012, canvasTex(512, 8, (k) => { k.fillStyle = "rgba(240,253,250,0.75)"; for (let x = 0; x < 512; x += 24) k.fillRect(x, 0, 14, 8); }), { depthWrite: false }); p.renderOrder = 7; p.visible = false; stage.add(p); return p; })();
const heroGlow = glowSprite(0.5, 0); stage.add(heroGlow);
const UP_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "#7FE7DC"; for (let j = 0; j < 2; j++) { const y = 150 - j * 70; k.beginPath(); k.moveTo(128, y - 60); k.lineTo(210, y + 20); k.lineTo(176, y + 44); k.lineTo(128, y - 4); k.lineTo(80, y + 44); k.lineTo(46, y + 20); k.closePath(); k.globalAlpha = j ? 0.6 : 1; k.fill(); } });
const upArrow = camFace(plane(0.09, 0.09, UP_TEX, { depthWrite: false }));
const dust = Array.from({ length: 8 }, () => { const p = plane(0.035, 0.035, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6 }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });

// --- people (generic pawns: bell body, round head, two dot eyes)
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (m, head = M.white) => { const g = new THREE.Group(); stage.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031)); g.visible = false; return g; };
const buyers = [M.white, M.white, M.white, M.white].map((m) => person(m));
const BUY_AT = [[-0.27, 0.42], [-0.09, 0.47], [0.09, 0.45], [0.27, 0.41]]; // where the four buyers stop, in front of the chart (x, z)
const buyer = person(M.white); // the buyer in the promise scene
const tokBuyer = person(M.white); // the buyer token on the table
// the buyer's briefcase (held at the side, drops on "lose your job")
const BRIEF = new THREE.Group(); stage.add(BRIEF);
BRIEF.add(box(0.05, 0.036, 0.016, M.ink, 0, 0, 0, 0.004), box(0.051, 0.004, 0.017, M.slate, 0, 0.006, 0, 0.001));
{ const h = mesh(new THREE.TorusGeometry(0.009, 0.0025, 8, 20, Math.PI), M.ink, 0, 0.018, 0); BRIEF.add(h); }

// --- the worry cloud (fear of losing a job): a slate cloud with a white briefcase; a mint lightning bolt flashes under it
const CLOUD_TEX = canvasTex(512, 380, (k) => { const blobs = [[150, 210, 92], [250, 160, 116], [360, 200, 96], [250, 250, 96], [110, 262, 62], [400, 262, 62]];
  k.fillStyle = "rgba(11,17,32,0.55)"; for (const [x, y, r] of blobs) { k.beginPath(); k.arc(x + 6, y + 10, r, 0, 2 * Math.PI); k.fill(); }
  k.fillStyle = "#56667D"; for (const [x, y, r] of blobs) { k.beginPath(); k.arc(x, y, r, 0, 2 * Math.PI); k.fill(); }
  k.fillStyle = "#6D7D93"; for (const [x, y, r] of blobs.slice(0, 3)) { k.beginPath(); k.arc(x - r * 0.18, y - r * 0.22, r * 0.55, 0, 2 * Math.PI); k.fill(); }
  k.fillStyle = "#F0FDFA"; rr(k, 178, 176, 156, 104, 16); k.fillStyle = "#56667D"; rr(k, 178, 214, 156, 10, 3); k.strokeStyle = "#F0FDFA"; k.lineWidth = 14; k.beginPath(); k.roundRect(222, 146, 68, 44, 12); k.stroke(); });
const BOLT_TEX = canvasTex(160, 256, (k) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(96, 0); k.lineTo(30, 138); k.lineTo(78, 138); k.lineTo(52, 256); k.lineTo(134, 104); k.lineTo(86, 104); k.lineTo(118, 0); k.closePath(); k.fill(); });
const mkCloud = (w) => { const g = new THREE.Group(); const c = plane(w, w * 380 / 512, CLOUD_TEX, { depthWrite: false }); c.renderOrder = 8; g.add(c);
  const b = plane(w * 0.22, w * 0.35, BOLT_TEX, { depthWrite: false }); b.position.set(w * 0.06, -w * 0.42, -0.001); b.renderOrder = 8; g.add(b); g.userData.bolt = b; g.visible = false; stage.add(g); return g; };
const cloudA = mkCloud(0.26), cloudB = mkCloud(0.2), cloudTok = mkCloud(0.1);

// --- the promise: a mint car on a turntable; the seal (rosette with a U-turn arrow); a U-turn arrow on the floor; a 12-month ring
const SHOW = v3(-0.1, 0, 0.6), OUT = v3(0.08, 0, 0.6), BUYER_AT = v3(0.24, 0, 0.66), UT_C = v3(-0.01, 0, 0.6), UT_R = 0.09;
const turntable = mesh(new THREE.CylinderGeometry(0.105, 0.11, 0.014, 48), M.dark, SHOW.x, 0.007, SHOW.z); stage.add(turntable);
const ttRing = mesh(new THREE.TorusGeometry(0.104, 0.003, 8, 64).rotateX(HALF), M.mint, SHOW.x, 0.014, SHOW.z); stage.add(ttRing);
const car2 = makeCar(M.mint, M.white);
const uturn = (k, cx, cy, r, lw, head) => { k.lineWidth = lw; k.lineCap = "round"; k.beginPath(); k.arc(cx, cy, r, -0.05, Math.PI + 0.05, true); k.stroke(); // ∩ shape, arrowhead at the left end pointing down
  const x = cx - r, y = cy + 8; k.beginPath(); k.moveTo(x - head, y); k.lineTo(x + head, y); k.lineTo(x, y + head * 1.3); k.closePath(); k.fill(); };
const SEAL_TEX = canvasTex(320, 380, (k) => { k.fillStyle = "#316879"; for (const sg of [-1, 1]) { k.beginPath(); k.moveTo(160 + sg * 30, 200); k.lineTo(160 + sg * 92, 370); k.lineTo(160 + sg * 52, 344); k.lineTo(160 + sg * 30, 376); k.lineTo(160 + sg * 4, 220); k.closePath(); k.fill(); }
  k.fillStyle = "#7FE7DC"; k.beginPath(); for (let j = 0; j < 40; j++) { const a = (j / 40) * 2 * Math.PI, r = j % 2 ? 136 : 152; k.lineTo(160 + r * Math.cos(a), 160 + r * Math.sin(a)); } k.closePath(); k.fill();
  k.fillStyle = "#0F172A"; k.beginPath(); k.arc(160, 160, 112, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#F0FDFA"; k.fillStyle = "#F0FDFA"; uturn(k, 160, 168, 50, 22, 26); });
const seal = camFace(plane(0.1, 0.1 * 380 / 320, SEAL_TEX, { depthWrite: false }));
const FLOOR_ARROW = (() => { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.2), new THREE.MeshBasicMaterial({ map: canvasTex(680, 400, (k) => { k.strokeStyle = "rgba(127,231,220,0.9)"; k.fillStyle = "rgba(127,231,220,0.9)";
    k.lineWidth = 26; k.lineCap = "round"; k.beginPath(); k.arc(340, 40, 240, 0.05, Math.PI - 0.05); k.stroke(); k.beginPath(); k.moveTo(64, 60); k.lineTo(140, 60); k.lineTo(100, 0); k.closePath(); k.fill(); }), transparent: true, depthWrite: false, toneMapped: false }));
  p.rotation.x = -HALF; p.scale.set(0.75, 0.75, 1); p.position.set(UT_C.x, 0.004, UT_C.z + 0.06); p.renderOrder = 3; p.visible = false; stage.add(p); return p; })();
const YEAR_TEX = dynTexR(256, 256), yearRing = camFace(plane(0.17, 0.17, YEAR_TEX, { depthWrite: false }));
function dynTexR(w, h) { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.userData = { k: cv.getContext("2d"), key: -1 }; return t; }
const setYear = (p) => { const key = Math.round(p * 120); if (YEAR_TEX.userData.key === key) return; YEAR_TEX.userData.key = key; const k = YEAR_TEX.userData.k; k.clearRect(0, 0, 256, 256);
  for (let j = 0; j < 12; j++) { const a0 = -HALF + (j / 12) * 2 * Math.PI + 0.05, a1 = -HALF + ((j + 1) / 12) * 2 * Math.PI - 0.05, f = clamp(key / 10 - j);
    k.strokeStyle = "rgba(240,253,250,0.22)"; k.lineWidth = 20; k.beginPath(); k.arc(128, 128, 112, a0, a1); k.stroke();
    if (f > 0) { k.strokeStyle = "#7FE7DC"; k.beginPath(); k.arc(128, 128, 112, a0, lerp(a0, a1, f)); k.stroke(); } }
  k.fillStyle = "#F0FDFA"; k.font = '400 64px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("12", 128, 116); k.font = '400 30px "IDBK"'; k.fillText("MONTHS", 128, 166); YEAR_TEX.needsUpdate = true; };

// --- the car park (illustrative): mint cars in rows round the chart; three of them come back
const LOT = []; for (let gx = -9; gx <= 9; gx++) for (let gz = -13; gz <= 10; gz++) { const x = gx * 0.165 + (hash(gx, gz) - 0.5) * 0.02, z = gz * 0.12, r = Math.hypot(x, z * 1.1);
  if (r > 2.6 || z < -0.62 || Math.abs(x) > 0.95 || (Math.abs(x) < 0.52 && z > -0.2 && z < 0.3)) continue; LOT.push({ x, z, r, rot: hash(gx * 3, gz) > 0.5 ? 0 : Math.PI, back: false }); }
const LOT_BACK = [[-0.38, 0.45], [0.36, 0.5], [0.08, 0.62]].map(([x, z]) => { let bi = 0, bd = 9; LOT.forEach((p, i) => { const d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; bi = i; } }); LOT[bi].back = true; return bi; });
const LOT_N = LOT.length;
const lotIM = (g, m, n = 1) => { const im = new THREE.InstancedMesh(g, m, LOT_N * n); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.visible = false; stage.add(im); return im; };
const LOT_BODY = lotIM(CARP.body, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.35 })), LOT_GLASS = lotIM(CARP.glass, M.glass), LOT_ROOF = lotIM(CARP.roof, M.white), LOT_WHEEL = lotIM(CARP.wheel, M.tyre, 2);
LOT_BODY.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(LOT_N * 3), 3);
const backArrows = LOT_BACK.map(() => camFace(plane(0.09, 0.07, canvasTex(256, 200, (k) => { k.strokeStyle = "#F0FDFA"; k.fillStyle = "#F0FDFA"; uturn(k, 128, 120, 70, 26, 30); }), { depthWrite: false })));

// --- the table (payoff): a teal top on four legs; tokens: the buyer, a mint car, the worry cloud; a lens
const TABLE = v3(-0.05, 0, 0.32), TOP_Y = 0.2, TW = 0.4, TD = 0.26;
const table = new THREE.Group(); stage.add(table); table.visible = false;
table.add(box(TW, 0.018, TD, M.wood, 0, TOP_Y - 0.009, 0, 0.006), box(TW - 0.02, 0.006, TD - 0.02, M.mint, 0, TOP_Y - 0.019, 0, 0.002));
for (const sx of [-1, 1]) for (const sz of [-1, 1]) table.add(box(0.016, TOP_Y - 0.02, 0.016, M.dark, sx * (TW / 2 - 0.03), (TOP_Y - 0.02) / 2, sz * (TD / 2 - 0.03), 0.004));
const tokCar = makeCar(M.mint, M.white); tokCar.visible = false;
const LENS = camFace(plane(0.14, 0.14, canvasTex(256, 256, (k) => { k.strokeStyle = "#7FE7DC"; k.lineWidth = 16; k.beginPath(); k.arc(110, 110, 78, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "rgba(127,231,220,0.12)"; k.beginPath(); k.arc(110, 110, 70, 0, 2 * Math.PI); k.fill(); k.lineWidth = 26; k.lineCap = "round"; k.beginPath(); k.moveTo(170, 170); k.lineTo(230, 230); k.stroke(); }), { depthWrite: false }));
const puffs = Array.from({ length: 8 }, () => { const p = plane(0.04, 0.04, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject)
const chipTex = (txt, px = 96) => { const cv = document.createElement("canvas").getContext("2d"); cv.font = `400 ${px}px "IDBK"`; const w = Math.ceil(cv.measureText(txt).width) + 110;
  return [canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
    k.fillStyle = "#F0FDFA"; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); }), w]; };
const chips = [["U.S. · JANUARY 2009", 80], ["HYUNDAI · FEB 2009", 80], ["HYUNDAI · 2009", 88]].map(([txt, px]) => { const [tx, w] = chipTex(txt, px), p = plane(0.05 * (w / 150), 0.05, tx); p.renderOrder = 10; p.material.depthTest = false; p.visible = false; stage.add(p); return p; });
