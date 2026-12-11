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
