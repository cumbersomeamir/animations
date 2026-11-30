// ------------------------------------------------------------------ props (illustration): an ORIGINAL reply studio — generic comment
// cards (avatar disc + text bars; a star badge marks a well-known commenter) on a comment wall, a writers' desk (three writer pawns,
// laptops, a script card), a small stage with a host pawn under a spotlight, a teleprompter, a camera on a tripod, reply video tiles
// (play icon + the commenter's avatar colour), a 20-minute stopwatch, a wall of 186 posted replies, three day markers, a crowd of avatar
// dots and a loop path. No Old Spice logo, colours, packaging or imagery, no actor likeness, no platform logos. Palette: app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
// comment-wall clipping (world y): cards scroll in from the bottom edge and out of the top edge of the wall
const CLIP = [new THREE.Plane(new THREE.Vector3(0, -1, 0), 0.535), new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.03)];
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), board: mat("#14243C", { roughness: 0.6, clearcoat: 0.3 }), plinth: mat(C3.ink, { roughness: 0.4, clearcoat: 0.6 }),
  card: mat(C3.mintw, { roughness: 0.5, clearcoat: 0.4, clippingPlanes: CLIP }), tileBody: mat("#16233A", { roughness: 0.4, clippingPlanes: CLIP }),
  desk: mat(C3.teal, { roughness: 0.5, clearcoat: 0.4 }), metal: mat("#64748B", { roughness: 0.35, metalness: 0.3 }), dark: mat("#1B2638", { roughness: 0.4 }),
  pawnMint: mat(C3.mint, { roughness: 0.35 }), pawnTeal: mat(C3.teal, { roughness: 0.4 }), pawnWhite: mat(C3.mintw, { roughness: 0.45 }), pawnSlate: mat("#7C8BA1", { roughness: 0.45 }),
  stageDisc: mat("#1C3350", { roughness: 0.5, clearcoat: 0.5 }), acrylic: mat("#9FE9E0", { roughness: 0.1, transparent: true, opacity: 0.35 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
// avatar colours (app palette); variants 8 and 9 = well-known commenters (star badge)
const AV = ["#7FE7DC", "#316879", "#5CE0D2", "#F0FDFA", "#94A3B8", "#2A6273", "#45C9BC", "#64748B", "#7FE7DC", "#F0FDFA"];
const isStar = (v) => v >= 8;
function starPath(k, cx, cy, r) { k.beginPath(); for (let i = 0; i < 10; i++) { const a = -HALF + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; k.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } k.closePath(); }
function avatar(k, cx, cy, r, v) { k.fillStyle = AV[v]; k.beginPath(); k.arc(cx, cy, r, 0, Math.PI * 2); k.fill(); k.lineWidth = r * 0.14; k.strokeStyle = "#316879"; k.stroke();
  k.fillStyle = v === 3 || v === 9 ? "#316879" : "#F0FDFA"; k.globalAlpha = 0.9; k.beginPath(); k.arc(cx, cy - r * 0.22, r * 0.32, 0, Math.PI * 2); k.fill(); k.beginPath(); k.ellipse(cx, cy + r * 0.55, r * 0.55, r * 0.38, 0, Math.PI, 0); k.fill(); k.globalAlpha = 1;
  if (isStar(v)) { k.fillStyle = "#0F172A"; k.beginPath(); k.arc(cx + r * 0.72, cy + r * 0.7, r * 0.42, 0, Math.PI * 2); k.fill(); k.fillStyle = "#7FE7DC"; starPath(k, cx + r * 0.72, cy + r * 0.7, r * 0.32); k.fill(); } }
const CARD_TEX = AV.map((_, v) => canvasTex(512, 132, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); avatar(k, 66, 66, 44, v);
  k.fillStyle = "#94A3B8"; k.beginPath(); k.roundRect(136, 34, 150 + (v * 37) % 120, 20, 10); k.fill(); k.fillStyle = "#CBD5E1"; k.beginPath(); k.roundRect(136, 74, 260 + (v * 53) % 90, 18, 9); k.fill();
  if (isStar(v)) { k.strokeStyle = "#7FE7DC"; k.lineWidth = 10; k.strokeRect(5, 5, w - 10, h - 10); } }));
const TILE_TEX = AV.map((_, v) => canvasTex(320, 180, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#1C3350"); g.addColorStop(1, "#0F172A"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 7; k.beginPath(); k.arc(w / 2, h / 2 - 8, 38, 0, Math.PI * 2); k.stroke(); k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(w / 2 - 12, h / 2 - 28); k.lineTo(w / 2 + 22, h / 2 - 8); k.lineTo(w / 2 - 12, h / 2 + 12); k.closePath(); k.fill();
  k.fillStyle = "#316879"; k.fillRect(64, h - 22, w - 84, 8); k.fillStyle = "#7FE7DC"; k.fillRect(64, h - 22, (w - 84) * 0.38, 8); avatar(k, 34, h - 30, 22, v); }));
const MINI_TEX = canvasTex(96, 54, (k, w, h) => { k.fillStyle = "#1C3350"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(40, 14); k.lineTo(60, 27); k.lineTo(40, 40); k.closePath(); k.fill(); k.fillStyle = "#316879"; k.fillRect(6, h - 8, w - 12, 4); });
const cardFaceMat = CARD_TEX.map((map) => new THREE.MeshStandardMaterial({ map, roughness: 0.55, clippingPlanes: CLIP }));
const tileFaceMat = TILE_TEX.map((map) => new THREE.MeshBasicMaterial({ map, toneMapped: false, clippingPlanes: CLIP }));
const CW_ = 0.24, CH_ = 0.062, TW_ = 0.11, TH_ = 0.062;
function makeCard(v) { const g = new THREE.Group(); g.add(box(CW_, CH_, 0.008, M.card, 0, 0, 0, 0.006)); const f = new THREE.Mesh(new THREE.PlaneGeometry(CW_ - 0.006, CH_ - 0.006), cardFaceMat[v]); f.position.z = 0.0042; g.add(f); g.userData.v = v; g.userData.avatar = v3(-CW_ / 2 + CW_ * (66 / 512), 0, 0.005); return g; }
function makeTile(v) { const g = new THREE.Group(); g.add(box(TW_, TH_, 0.007, M.tileBody, 0, 0, 0, 0.005)); const f = new THREE.Mesh(new THREE.PlaneGeometry(TW_ - 0.005, TH_ - 0.005), tileFaceMat[v]); f.position.z = 0.0037; g.add(f); g.userData.badge = v3(-TW_ / 2 + TW_ * (34 / 320), TH_ / 2 - TH_ * ((180 - 30) / 180), 0.005); return g; }
function makePawn(m, s = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.02 * s, 0.04 * s, 6, 16), m); b.position.y = 0.04 * s; b.castShadow = true; g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.018 * s, 20, 14), m); hd.position.y = 0.093 * s; hd.castShadow = true; g.add(hd); g.userData.head = hd; return g; }

// --- hook plinth: the hero comment card (behind, higher) and its reply tile (front, lower), joined by an arrow
const PL = v3(0.0, 0, 0.36); const plinthG = new THREE.Group(); stage.add(plinthG); plinthG.add(box(0.34, 0.02, 0.2, M.plinth, PL.x, 0.01, PL.z, 0.006));
const HC_AT = v3(-0.03, 0.2, 0.31), HT_AT = v3(0.05, 0.088, 0.42), HT_S = 1.45;
const heroCard = makeCard(0); stage.add(heroCard); const heroTile = makeTile(0); stage.add(heroTile);
const heroStands = [cyl(0.004, 0.004, HC_AT.y - 0.02 - CH_ / 2, M.acrylic, HC_AT.x, 0.02 + (HC_AT.y - 0.02 - CH_ / 2) / 2, HC_AT.z, 10), cyl(0.004, 0.004, HT_AT.y - 0.02 - (TH_ * HT_S) / 2, M.acrylic, HT_AT.x, 0.02 + (HT_AT.y - 0.02 - (TH_ * HT_S) / 2) / 2, HT_AT.z, 10)];
heroStands.forEach((s) => plinthG.add(s));
const ARROW = new THREE.QuadraticBezierCurve3(v3(HC_AT.x + 0.1, HC_AT.y - 0.04, HC_AT.z + 0.01), v3(HC_AT.x + 0.2, HC_AT.y - 0.03, HC_AT.z + 0.08), v3(HT_AT.x + 0.04, HT_AT.y + (TH_ * HT_S) / 2 + 0.008, HT_AT.z));
const arrowMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true });
const arrowTube = new THREE.Mesh(new THREE.TubeGeometry(ARROW, 64, 0.0032, 8, false), arrowMat); stage.add(arrowTube);
const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.02, 16), arrowMat); stage.add(arrowHead);
const glowA = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })), glowB = glowA.clone(); glowB.material = glowA.material.clone();
glowA.renderOrder = glowB.renderOrder = 6; stage.add(glowA, glowB);
const arrowGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); arrowGlow.renderOrder = 7; arrowGlow.scale.setScalar(0.05); stage.add(arrowGlow);

// --- comment wall (left, back): six card slots, cards scroll upward; slot 0 is the hero card's place
const CWL = { x: -0.2, z: -0.42, rot: 0.24, y0: 0.03, W: 0.3, H: 0.505 };
const wallG = new THREE.Group(); wallG.position.set(CWL.x, 0, CWL.z); wallG.rotation.y = CWL.rot; stage.add(wallG);
wallG.add(box(CWL.W, CWL.H, 0.02, M.board, 0, CWL.y0 + CWL.H / 2, -0.012, 0.008)); wallG.add(box(CWL.W + 0.03, 0.02, 0.06, M.ink, 0, 0.01, 0, 0.004));
const slotY = (k) => 0.49 - 0.0745 * k; // local y of slot k (0 = top)
const slotLocal = (k, dz = 0.006) => v3(0, slotY(k), dz);
const WALL_V = [null, 4, 8, 1, 9, 6, 2, 5, 3, 7, 4, 1, 6, 2, 5, 0, 3, 7]; // card variant per slot (slot 0 = hero card; star cards at slots 2 and 4)
const wallCards = WALL_V.map((v, k) => { if (v === null) return null; const c = makeCard(v); c.position.copy(slotLocal(k)); wallG.add(c); return c; });
const ringMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
const pickRing = new THREE.Mesh(new THREE.PlaneGeometry(CW_ + 0.036, CH_ + 0.036), ringMat); pickRing.renderOrder = 3; wallG.add(pickRing); // drawn as a mint halo behind the picked card
const starRings = [2, 4].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.056, 48), ringMat.clone()); r.renderOrder = 6; wallG.add(r); return r; });
// reply tiles that dock on the commenter's card: hero (slot 0) + the two star cards (slots 2, 4)
const bigTiles = [8, 9].map((v) => { const tl = makeTile(v); stage.add(tl); return tl; });
const DOCK = v3(0.07, -0.014, 0.026);

// --- writers' desk (left, front): three writer pawns behind laptops; the script card rises from the desk
const DK = v3(-0.25, 0, 0.1);
stage.add(box(0.26, 0.012, 0.1, M.desk, DK.x, 0.066, DK.z, 0.004)); for (const dx of [-0.115, 0.115]) for (const dz of [-0.04, 0.04]) stage.add(cyl(0.004, 0.004, 0.06, M.metal, DK.x + dx, 0.03, DK.z + dz, 8));
const writers = [M.pawnTeal, M.pawnWhite, M.pawnSlate].map((m, i) => { const p = makePawn(m, 0.85); p.position.set(DK.x - 0.08 + i * 0.08, 0.0, DK.z - 0.085); stage.add(p); return p; });
writers.forEach((p) => p.scale.y = 1.25);
const SCREEN_TEX = canvasTex(160, 110, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; for (let i = 0; i < 6; i++) { k.globalAlpha = 0.9 - i * 0.1; k.fillRect(14, 14 + i * 15, 40 + ((i * 47) % 90), 7); } });
const screenMats = [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ map: SCREEN_TEX, toneMapped: false, color: "#3A5560" }));
const laptops = [0, 1, 2].map((i) => { const g = new THREE.Group(); g.position.set(DK.x - 0.08 + i * 0.08, 0.072, DK.z - 0.005); stage.add(g); g.add(box(0.05, 0.004, 0.034, M.dark, 0, 0.002, 0, 0.002));
  const lid = new THREE.Group(); lid.position.set(0, 0.004, -0.016); lid.rotation.x = -0.25; g.add(lid); lid.add(box(0.05, 0.034, 0.003, M.dark, 0, 0.017, 0, 0.0015));
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.046, 0.03), screenMats[i]); sc.position.set(0, 0.017, 0.0018); lid.add(sc); return g; });
const SCRIPT_TEX = canvasTex(200, 250, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.fillStyle = "#316879"; k.fillRect(18, 18, 90, 14); k.fillStyle = "#94A3B8"; for (let i = 0; i < 8; i++) k.fillRect(18, 50 + i * 24, w - 36 - ((i * 37) % 60), 9); });
const scriptCard = new THREE.Group(); stage.add(scriptCard); scriptCard.add(box(0.07, 0.088, 0.003, mat(C3.mintw, { roughness: 0.6 }), 0, 0, 0, 0.002));
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.084), new THREE.MeshStandardMaterial({ map: SCRIPT_TEX, roughness: 0.7 })); f.position.z = 0.0016; scriptCard.add(f); }

// --- stage (centre): host pawn on a round stage, spotlight cone; teleprompter and camera rig at its front-right
const ST = v3(0.07, 0, -0.17);
const stageDisc = cyl(0.12, 0.125, 0.014, M.stageDisc, ST.x, 0.007, ST.z, 48); stage.add(stageDisc);
const host = makePawn(M.pawnMint, 1.45); host.position.set(ST.x, 0.014, ST.z); stage.add(host);
const spotMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const spotCone = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.36, 40, 1, true), spotMat); spotCone.position.set(ST.x, 0.2, ST.z); stage.add(spotCone);
const PROMPT_TEX = canvasTex(128, 256, (k, w, h) => { k.fillStyle = "#0B1120"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; for (let i = 0; i < 14; i++) k.fillRect(14, 10 + i * 18, w - 28 - ((i * 29) % 46), 8); });
PROMPT_TEX.wrapT = THREE.RepeatWrapping; PROMPT_TEX.repeat.set(1, 0.45);
const promptMat = new THREE.MeshBasicMaterial({ map: PROMPT_TEX, toneMapped: false, color: "#2A3A48" });
const prompter = new THREE.Group(); prompter.position.set(ST.x + 0.11, 0, ST.z + 0.13); prompter.rotation.y = Math.atan2(ST.x - (ST.x + 0.11), ST.z - (ST.z + 0.13)) + Math.PI; stage.add(prompter);
prompter.add(cyl(0.0035, 0.0035, 0.1, M.metal, 0, 0.05, 0, 8)); prompter.add(cyl(0.02, 0.024, 0.006, M.metal, 0, 0.003, 0, 16));
{ const hd = new THREE.Group(); hd.position.y = 0.112; hd.rotation.x = -0.35; prompter.add(hd); hd.add(box(0.06, 0.045, 0.006, M.dark, 0, 0, 0, 0.003)); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.054, 0.039), promptMat); sc.position.z = -0.0032; sc.rotation.y = Math.PI; hd.add(sc); prompter.userData.head = hd; }
// camera rig: tripod, body, lens toward the host, REC light
const RIG = v3(ST.x + 0.2, 0, ST.z + 0.1);
const rig = new THREE.Group(); rig.position.copy(RIG); rig.rotation.y = Math.atan2(ST.x - RIG.x, ST.z - RIG.z); stage.add(rig); // local +z points at the host
for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.4, leg = cyl(0.0025, 0.0025, 0.125, M.metal, 0.022 * Math.sin(a), 0.058, 0.022 * Math.cos(a), 8); leg.rotation.set(0.18 * Math.cos(a), 0, -0.18 * Math.sin(a)); rig.add(leg); }
rig.add(box(0.04, 0.036, 0.06, M.dark, 0, 0.135, 0, 0.005)); { const ln = cyl(0.014, 0.016, 0.026, M.ink, 0, 0.135, 0.042, 24); ln.rotation.x = HALF; rig.add(ln); }
const LENS_LOCAL = v3(0, 0.135, 0.056);
const recMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false }); const recLight = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 12, 8), recMat); recLight.position.set(0.012, 0.157, 0.02); rig.add(recLight);
const recGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); recGlow.scale.setScalar(0.03); recGlow.position.copy(recLight.position); rig.add(recGlow);

// --- stopwatch (20-minute dial; the 10–15 band fills as the hand passes), beside the rig
const SW = v3(RIG.x + 0.075, 0.105, RIG.z + 0.09);
const SW_TEX = canvasTex(512, 512, (k, w) => { const c = w / 2; k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(c, c, c * 0.98, 0, Math.PI * 2); k.fill();
  for (let m = 0; m < 20; m++) { const a = -HALF + (m / 20) * Math.PI * 2, r0 = m % 5 ? c * 0.86 : c * 0.8; k.strokeStyle = "#0F172A"; k.lineWidth = m % 5 ? 6 : 12; k.beginPath(); k.moveTo(c + r0 * Math.cos(a), c + r0 * Math.sin(a)); k.lineTo(c + c * 0.93 * Math.cos(a), c + c * 0.93 * Math.sin(a)); k.stroke(); }
  k.fillStyle = "#0F172A"; k.font = "700 62px SG"; k.textAlign = "center"; k.textBaseline = "middle"; [[0, "0"], [5, "5"], [10, "10"], [15, "15"]].forEach(([m, s]) => { const a = -HALF + (m / 20) * Math.PI * 2; k.fillText(s, c + c * 0.64 * Math.cos(a), c + c * 0.64 * Math.sin(a)); }); });
const watch = new THREE.Group(); watch.position.copy(SW); stage.add(watch);
{ const body = cyl(0.056, 0.056, 0.014, M.ink, 0, 0, 0, 48); body.rotation.x = HALF; watch.add(body); const face = new THREE.Mesh(new THREE.CircleGeometry(0.052, 64), new THREE.MeshBasicMaterial({ map: SW_TEX, toneMapped: false })); face.position.z = 0.0072; watch.add(face);
  const crown = cyl(0.007, 0.007, 0.012, M.metal, 0, 0.062, 0, 16); watch.add(crown); watch.add(cyl(0.004, 0.004, 0.006, M.metal, 0, 0.071, 0, 8)); }
const bandMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.75, depthWrite: false });
const band = new THREE.Mesh(new THREE.RingGeometry(0.008, 0.023, 48, 1, 0, 0.001), bandMat); band.position.z = 0.0076; watch.add(band);
const handG = new THREE.Group(); handG.position.z = 0.0082; watch.add(handG); handG.add(box(0.004, 0.024, 0.0016, M.ink, 0, 0.011, 0, 0.001)); { const hub = cyl(0.005, 0.005, 0.003, M.ink, 0, 0, 0, 16); hub.rotation.x = HALF; handG.add(hub); }
const minAngle = (m) => HALF - (m / 20) * Math.PI * 2; // canvas angle of minute m measured CCW from +x (dial: 0 at top, clockwise)

// --- posted-replies wall (right, back): 186 mini tiles fill a 12 × 16 grid (last row partly filled)
const PW = v3(0.22, 0, -0.64);
const postG = new THREE.Group(); postG.position.copy(PW); postG.rotation.y = -0.18; stage.add(postG);
const postBoardMat = mat("#14243C", { roughness: 0.6, clearcoat: 0.3, emissive: C.mint, emissiveIntensity: 0 });
postG.add(box(0.37, 0.39, 0.02, postBoardMat, 0, 0.265, -0.012, 0.008)); postG.add(box(0.4, 0.02, 0.06, M.ink, 0, 0.01, 0, 0.004)); postG.add(cyl(0.004, 0.004, 0.07, M.metal, -0.15, 0.035, -0.01, 8)); postG.add(cyl(0.004, 0.004, 0.07, M.metal, 0.15, 0.035, -0.01, 8));
const NPOST = 186;
const posted = new THREE.InstancedMesh(new THREE.BoxGeometry(0.0245, 0.0138, 0.003), new THREE.MeshBasicMaterial({ map: MINI_TEX, toneMapped: false }), NPOST); postG.add(posted);
const postPos = (j) => v3((j % 12 - 5.5) * 0.0285, 0.437 - Math.floor(j / 12) * 0.0225, 0.004);
const postT = (j) => T.fill[0] + (T.fill[1] - T.fill[0]) * Math.sqrt(j / (NPOST - 1)); // slow start, then faster
// day markers above the wall: two full days and half of the third
const dayG = new THREE.Group(); dayG.position.set(0, 0.5, 0.0); postG.add(dayG);
const dayOff = new THREE.MeshBasicMaterial({ color: "#2A3A55", toneMapped: false }), dayOn = [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0 }));
[-0.055, 0, 0.055].forEach((x, i) => { const b = new THREE.Mesh(new THREE.CircleGeometry(0.019, 40), dayOff); b.position.set(x, 0, 0); dayG.add(b);
  const on = new THREE.Mesh(i < 2 ? new THREE.CircleGeometry(0.019, 40) : new THREE.CircleGeometry(0.019, 40, HALF, Math.PI), dayOn[i]); on.position.set(x, 0, 0.001); dayG.add(on);
  for (let r = 0; r < 8; r++) { const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.008), i < 2 || (r >= 2 && r <= 5) ? dayOn[i] : dayOff); const a = (r / 8) * Math.PI * 2; ray.position.set(x + 0.027 * Math.cos(a), 0.027 * Math.sin(a), 0.001); ray.rotation.z = a - HALF; dayG.add(ray); } });

// --- crowd of avatar dots (followers) fanned around the comment wall's upper left; the word spreads from the star cards
const NCROWD = 84, crowdBase = [], crowdCol = new THREE.Color();
const crowd = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0085, 14, 10), new THREE.MeshBasicMaterial({ toneMapped: false }), NCROWD); stage.add(crowd);
for (let i = 0; i < NCROWD; i++) { const f = i / NCROWD, a = THREE.MathUtils.degToRad(78 + 120 * ((i * 0.618034) % 1)), r = 0.3 + 0.2 * Math.sqrt((i * 0.381966) % 1);
  crowdBase.push(v3(CWL.x + 0.02 + r * Math.cos(a) * 1.05, 0.27 + r * Math.sin(a) * 0.95, CWL.z - 0.04 - 0.06 * ((i * 7) % 3))); crowd.setColorAt(i, crowdCol.set("#22324A")); }
const CROWD_DIM = new THREE.Color("#2A3B55"), CROWD_LIT = new THREE.Color(C.mint), CROWD_W = new THREE.Color(C.mintw);
const inviteIdx = [3, 11, 19, 27, 41, 55], moreIdx = [7, 23, 35, 47, 63, 71];

// --- loop path (payoff): comment wall → writers' desk → stage → camera rig → posted wall → back to the comments
const LOOP = new THREE.CatmullRomCurve3([v3(-0.2, 0.004, -0.27), v3(-0.32, 0.004, -0.02), v3(-0.25, 0.004, 0.22), v3(0.0, 0.004, 0.1), v3(0.3, 0.004, 0.08), v3(0.34, 0.004, -0.42), v3(0.1, 0.004, -0.56)], true, "catmullrom", 0.5);
const LOOP_SEG = 260, loopMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.9 });
const loopTube = new THREE.Mesh(new THREE.TubeGeometry(LOOP, LOOP_SEG, 0.0045, 8, true), loopMat); loopTube.renderOrder = 2; stage.add(loopTube);
const packets = [0, 1, 2, 3, 4, 5].map((i) => { const p = makeTile([0, 8, 2, 9, 6, 1][i]); p.scale.setScalar(0.5); stage.add(p); return p; });
