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
