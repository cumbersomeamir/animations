// ------------------------------------------------------------------ props (illustration): an ORIGINAL tabletop set on one sideboard —
// a 1930s-style radio (rounded-shoulder cabinet, slatted grille, amber dial, two knobs) that can turn into a 1950s-style TV (screen
// showing a drama: two figures and a heart; rabbit-ear antenna); a plain white soap bar (bubbles); three sponsor soap bars and coins
// (left); a show card on an easel (right: sponsor line + title, text only); a weekday strip M T W T F (front); four listener pawns and
// one pawn for the radio mother. Everything is generic: no Oxydol, P&G or other logo, box or packaging, no real radio or TV model, no
// real actor or person; pawns are the series' own. Palette: app.werbens.com (navy / teal / mint / white / amber accent; slate).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.5, clearcoat: 0.3 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), tealD: mat("#1F4C5A", { roughness: 0.42 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.4, clearcoat: 0.6 }),
  whiteB: mat("#DCEBEA", { roughness: 0.4, clearcoat: 0.6 }), amber: mat("#E8920B", { roughness: 0.45, clearcoat: 0.5 }), soap: mat("#F4FBFA", { roughness: 0.25, clearcoat: 0.9 }),
  coin: new THREE.MeshPhysicalMaterial({ color: "#F2A81E", metalness: 0.75, roughness: 0.3, clearcoat: 0.6 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; sp.visible = false; stage.add(sp); return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const camFace = (o) => { o.renderOrder = 8; o.visible = false; stage.add(o); return o; };
const txt = (k, s, x, y, px, col, font = "IDBK", maxW = 0) => { k.font = `400 ${px}px "${font}"`; if (maxW) while (k.measureText(s).width > maxW && px > 10) { px -= 2; k.font = `400 ${px}px "${font}"`; }
  k.fillStyle = col; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(s, x, y); };

// --- the sideboard (one long low cabinet), a dark wall behind it with faint teal stripes (a 1930s room, kept dim)
const TT = 0.05, SB_W = 1.5, SB_D = 0.66, SB_Z = 0.1;
const SB_M = mat("#16213A", { roughness: 0.8, clearcoat: 0 }), SB_T = mat("#1A3442", { roughness: 0.7, clearcoat: 0 });
stage.add(box(SB_W, TT, SB_D, SB_M, 0, TT / 2, SB_Z, 0.006), box(SB_W + 0.01, 0.006, SB_D + 0.01, SB_T, 0, TT - 0.003, SB_Z, 0.003),
  box(SB_W - 0.02, 0.004, 0.006, M.mint, 0, TT - 0.012, SB_Z + SB_D / 2 + 0.003, 0.002));
{ const WALL_TEX = canvasTex(512, 256, (k, w, h) => { k.fillStyle = "#101B2E"; k.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { k.fillStyle = "rgba(49,104,121,0.22)"; k.fillRect(x + 12, 0, 8, h); } });
  WALL_TEX.wrapS = THREE.RepeatWrapping; WALL_TEX.repeat.set(5, 1);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.4), new THREE.MeshStandardMaterial({ map: WALL_TEX, roughness: 0.9 })); wall.position.set(0, 0.7, SB_Z - SB_D / 2 - 0.02); wall.receiveShadow = true; stage.add(wall);
  stage.add(box(3.2, 0.03, 0.02, M.tealD, 0, 0.36, SB_Z - SB_D / 2 - 0.008, 0.004)); } // a dado rail

// --- the RADIO: cabinet = an extruded outline with rounded shoulders (flat top so the soap bar can sit on it)
const R_W = 0.3, R_H = 0.36, R_D = 0.15, R_SH = 0.085; // width, height, depth, shoulder radius
const radio = new THREE.Group(); radio.position.y = TT; stage.add(radio);
const radioBody = new THREE.Group(); radio.add(radioBody);
const shoulderShape = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - r); s.quadraticCurveTo(w / 2, h, w / 2 - r, h); s.lineTo(-w / 2 + r, h); s.quadraticCurveTo(-w / 2, h, -w / 2, h - r); s.closePath(); return s; };
{ const g = new THREE.ExtrudeGeometry(shoulderShape(R_W, R_H, R_SH), { depth: R_D, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 3, curveSegments: 18 }); g.translate(0, 0, -R_D / 2);
  radioBody.add(mesh(g, M.teal)); }
radioBody.add(box(R_W + 0.03, 0.022, R_D + 0.03, M.tealD, 0, 0.011, 0, 0.005), box(R_W + 0.024, 0.006, 0.006, M.mint, 0, 0.022, R_D / 2 + 0.016, 0.002));
// grille: arched window, dark with vertical mint slats; brightness = speaking (material colour); a glow plane behind the slats
const GRILLE_W = 0.2, GRILLE_H = 0.17, GRILLE_Y = 0.235, FRONT_Z = R_D / 2 + 0.0065;
const GRILLE_TEX = canvasTex(400, 340, (k, w, h) => { k.save(); k.beginPath(); k.moveTo(0, h); k.lineTo(0, 120); k.quadraticCurveTo(0, 0, 120, 0); k.lineTo(w - 120, 0); k.quadraticCurveTo(w, 0, w, 120); k.lineTo(w, h); k.closePath(); k.clip();
  const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2D8F88"); g.addColorStop(1, "#174A52"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  for (let x = 22; x < w; x += 36) { k.fillStyle = "#0B1120"; k.fillRect(x, 0, 16, h); k.fillStyle = "rgba(240,253,250,0.18)"; k.fillRect(x + 16, 0, 3, h); } k.restore();
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 12; k.beginPath(); k.moveTo(6, h); k.lineTo(6, 120); k.quadraticCurveTo(6, 6, 120, 6); k.lineTo(w - 120, 6); k.quadraticCurveTo(w - 6, 6, w - 6, 120); k.lineTo(w - 6, h); k.stroke(); });
const grilleMat = new THREE.MeshBasicMaterial({ map: GRILLE_TEX, transparent: true, toneMapped: false, color: "#8A9AA8" });
const grille = new THREE.Mesh(new THREE.PlaneGeometry(GRILLE_W, GRILLE_H), grilleMat); grille.position.set(0, GRILLE_Y, FRONT_Z); radioBody.add(grille);
// dial (amber face, ticks) with a needle; two knobs
const DIAL_Y = 0.095, DIAL_R = 0.034;
const DIAL_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "#0F172A"; k.beginPath(); k.arc(128, 128, 126, 0, 2 * Math.PI); k.fill(); const g = k.createRadialGradient(128, 128, 10, 128, 128, 112); g.addColorStop(0, "#FFD27A"); g.addColorStop(1, "#E8920B");
  k.fillStyle = g; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#5A3A06"; for (let i = 0; i <= 20; i++) { const a = Math.PI * (0.8 + 1.4 * (i / 20)), r0 = i % 5 ? 88 : 76; k.lineWidth = i % 5 ? 4 : 7;
    k.beginPath(); k.moveTo(128 + r0 * Math.cos(a), 128 + r0 * Math.sin(a)); k.lineTo(128 + 104 * Math.cos(a), 128 + 104 * Math.sin(a)); k.stroke(); } k.strokeStyle = "#7FE7DC"; k.lineWidth = 8; k.beginPath(); k.arc(128, 128, 120, 0, 2 * Math.PI); k.stroke(); });
const dial = new THREE.Mesh(new THREE.CircleGeometry(DIAL_R, 48), new THREE.MeshBasicMaterial({ map: DIAL_TEX, toneMapped: false, color: "#C9B48A" })); dial.position.set(0, DIAL_Y, FRONT_Z + 0.0005); radioBody.add(dial);
const needle = new THREE.Group(); needle.position.set(0, DIAL_Y, FRONT_Z + 0.0025); radioBody.add(needle); needle.add(box(0.0024, DIAL_R * 0.9, 0.0016, M.ink, 0, DIAL_R * 0.4, 0, 0.0006));
for (const x of [-0.095, 0.095]) { const kn = mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.014, 32).rotateX(HALF), M.white, x, DIAL_Y - 0.01, FRONT_Z + 0.006); kn.add(box(0.003, 0.016, 0.003, M.ink, 0, 0.004, 0.007, 0.001)); radioBody.add(kn); }
const grilleGlow = glowSprite(0.42, 0);
// the episode ring round the dial (a canvas arc drawn as it sweeps)
const ringCv = document.createElement("canvas"); ringCv.width = ringCv.height = 256; const ringK = ringCv.getContext("2d"), ringTex = new THREE.CanvasTexture(ringCv); ringTex.colorSpace = THREE.SRGBColorSpace;
let ringShown = -1;
function drawRing(u) { const q = Math.round(u * 200); if (q === ringShown) return; ringShown = q; const k = ringK; k.clearRect(0, 0, 256, 256); k.lineCap = "round";
  k.strokeStyle = "rgba(127,231,220,0.25)"; k.lineWidth = 14; k.beginPath(); k.arc(128, 128, 112, 0, 2 * Math.PI); k.stroke();
  if (q > 0) { k.strokeStyle = "#7FE7DC"; k.lineWidth = 18; k.beginPath(); k.arc(128, 128, 112, -HALF, -HALF + 2 * Math.PI * (q / 200)); k.stroke(); } ringTex.needsUpdate = true; }
const epRing = new THREE.Mesh(new THREE.PlaneGeometry(DIAL_R * 2.9, DIAL_R * 2.9), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, toneMapped: false, depthWrite: false }));
epRing.position.set(0, DIAL_Y, FRONT_Z + 0.004); epRing.renderOrder = 5; epRing.visible = false; radioBody.add(epRing);

// --- the TV (1950s-style table set): box cabinet, rounded screen with a mint bezel, knob strip, feet, rabbit ears
const TV_W = 0.34, TV_H = 0.27, TV_D = 0.2, TV_FEET = 0.018;
const tv = new THREE.Group(); tv.position.y = TT; stage.add(tv); tv.visible = false;
tv.add(box(TV_W, TV_H, TV_D, M.teal, 0, TV_FEET + TV_H / 2, 0, 0.02));
for (const x of [-0.13, 0.13]) for (const z of [-0.07, 0.07]) tv.add(mesh(new THREE.CylinderGeometry(0.008, 0.006, TV_FEET, 12), M.ink, x, TV_FEET / 2, z));
const SCR_W = 0.25, SCR_H = 0.18, SCR_Y = TV_FEET + 0.155;
tv.add(box(SCR_W + 0.024, SCR_H + 0.024, 0.01, M.mint, 0, SCR_Y, TV_D / 2 - 0.002, 0.02));
const SCREEN_TEX = canvasTex(500, 360, (k, w, h) => { k.save(); k.beginPath(); k.roundRect(0, 0, w, h, 60); k.clip(); const g = k.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.6); g.addColorStop(0, "#3A9C96"); g.addColorStop(1, "#123A44");
  k.fillStyle = g; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(11,17,32,0.55)"; k.fillRect(0, h - 70, w, 70); // a stage floor
  const fig = (x, col, head) => { k.fillStyle = col; k.beginPath(); k.moveTo(x - 46, h - 70); k.quadraticCurveTo(x - 40, h - 190, x, h - 200); k.quadraticCurveTo(x + 40, h - 190, x + 46, h - 70); k.closePath(); k.fill();
    k.fillStyle = head; k.beginPath(); k.arc(x, h - 232, 34, 0, 2 * Math.PI); k.fill(); };
  fig(150, "#0F172A", "#F0FDFA"); fig(350, "#0F172A", "#C9D4D8");
  for (let y = 0; y < h; y += 6) { k.fillStyle = "rgba(255,255,255,0.04)"; k.fillRect(0, y, w, 2); } k.restore(); });
const screenMat = new THREE.MeshBasicMaterial({ map: SCREEN_TEX, transparent: true, toneMapped: false, color: "#FFFFFF" });
const screen = new THREE.Mesh(new THREE.PlaneGeometry(SCR_W, SCR_H), screenMat); screen.position.set(0, SCR_Y, TV_D / 2 + 0.0045); tv.add(screen);
for (const x of [-0.11, -0.075]) tv.add(mesh(new THREE.CylinderGeometry(0.01, 0.011, 0.01, 24).rotateX(HALF), M.white, x, TV_FEET + 0.03, TV_D / 2 + 0.004));
tv.add(box(0.12, 0.012, 0.004, M.mint, 0.07, TV_FEET + 0.03, TV_D / 2 + 0.002, 0.002));
for (const sg of [-1, 1]) { const a = new THREE.Group(); a.position.set(0.03 * sg, TV_FEET + TV_H, -0.06); a.rotation.z = -0.42 * sg; a.rotation.x = -0.2; tv.add(a);
  a.add(mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.17, 8), M.ink, 0, 0.085, 0), mesh(new THREE.SphereGeometry(0.006, 12, 8), M.mint, 0, 0.17, 0)); }
tv.add(mesh(new THREE.SphereGeometry(0.014, 16, 10, 0, 2 * Math.PI, 0, HALF), M.ink, 0, TV_FEET + TV_H, -0.06));
// heart sprite for the drama on the screen
const HEART_PATH = (k, cx, cy, s) => { k.beginPath(); k.moveTo(cx, cy + 0.36 * s); k.bezierCurveTo(cx - 0.62 * s, cy - 0.06 * s, cx - 0.42 * s, cy - 0.56 * s, cx, cy - 0.26 * s);
  k.bezierCurveTo(cx + 0.42 * s, cy - 0.56 * s, cx + 0.62 * s, cy - 0.06 * s, cx, cy + 0.36 * s); k.closePath(); };
const HEART_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "#F0FDFA"; HEART_PATH(k, 128, 132, 210); k.fill(); k.lineWidth = 12; k.strokeStyle = "#7FE7DC"; k.stroke(); });
const scrHeart = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05), new THREE.MeshBasicMaterial({ map: HEART_TEX, transparent: true, toneMapped: false, depthWrite: false }));
scrHeart.position.set(0, SCR_Y + 0.02, TV_D / 2 + 0.006); scrHeart.renderOrder = 5; tv.add(scrHeart);
const screenGlow = glowSprite(0.5, 0);

// --- the soap bar (plain white bar, a soft engraved oval and the word SOAP)
const SOAP_W = 0.115, SOAP_H = 0.036, SOAP_D = 0.072;
const SOAP_TEX = canvasTex(460, 132, (k, w, h) => { txt(k, "SOAP", w / 2, h / 2 + 6, 104, "#316879"); });
const soap = new THREE.Group(); stage.add(soap);
soap.add(box(SOAP_W, SOAP_H, SOAP_D, M.soap, 0, SOAP_H / 2, 0, 0.012));
{ const top = new THREE.Mesh(new THREE.PlaneGeometry(SOAP_W - 0.04, SOAP_D - 0.034).rotateX(-HALF), new THREE.MeshBasicMaterial({ color: "#E3F1EF", toneMapped: false })); top.position.y = SOAP_H + 0.0004; soap.add(top);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(SOAP_W - 0.032, (SOAP_W - 0.032) * (132 / 460)), new THREE.MeshStandardMaterial({ map: SOAP_TEX, roughness: 0.3, transparent: true })); fr.position.set(0, SOAP_H / 2, SOAP_D / 2 + 0.0006); fr.receiveShadow = true; soap.add(fr); } // the word on the front face
const soapGlow = glowSprite(0.3, 0);

// --- three sponsor soap bars (white / mint / amber), slide in from the left; coins fly from them into the radio
const MAKER_AT = [[-0.3, 0.04], [-0.24, 0.18], [-0.38, 0.16]];
const makers = [M.soap, M.mint, M.amber].map((m, i) => { const g = new THREE.Group(); g.add(box(0.092, 0.03, 0.058, m, 0, 0.015, 0, 0.011)); g.rotation.y = [0.25, -0.15, 0.5][i]; g.visible = false; stage.add(g); return g; });
const COIN_G = new THREE.CylinderGeometry(0.02, 0.02, 0.005, 32);
const coins = [0, 1, 2].map(() => { const c = mesh(COIN_G, M.coin); c.visible = false; stage.add(c); return c; });

// --- the weekday strip (front): five small tiles M T W T F, leaning back; lit = mint face
const DAY_X = [-0.088, -0.044, 0, 0.044, 0.088], DAY_Z = 0.17;
const DAY_TEX = ["M", "T", "W", "T", "F"].map((d) => [canvasTex(128, 144, (k, w, h) => { k.fillStyle = "#24324A"; rr(k, 0, 0, w, h, 20); txt(k, d, w / 2, h / 2 + 4, 96, "#8A97A8"); }),
  canvasTex(128, 144, (k, w, h) => { k.fillStyle = "#7FE7DC"; rr(k, 0, 0, w, h, 20); txt(k, d, w / 2, h / 2 + 4, 96, "#0F172A"); })]);
const days = DAY_X.map((x, i) => { const g = new THREE.Group(); g.position.set(x, TT, DAY_Z); g.rotation.x = -0.35; stage.add(g); g.add(box(0.04, 0.045, 0.008, M.ink, 0, 0.0225, 0, 0.003));
  const off = plane(0.036, 0.0405, DAY_TEX[i][0]), on = plane(0.036, 0.0405, DAY_TEX[i][1], { opacity: 0 }); off.position.set(0, 0.0225, 0.0045); on.position.set(0, 0.0225, 0.0047); g.add(off, on); g.userData.on = on; return g; });

// --- the show card on an easel (right): card body + sponsor line + title (two sets, the card flips between them)
const CARD_X = 0.33, CARD_Z = 0.02, CARD_W = 0.22, CARD_H = 0.16, CARD_Y = 0.2;
const easel = new THREE.Group(); easel.position.set(CARD_X, TT, CARD_Z); easel.rotation.y = -0.32; stage.add(easel);
for (const sg of [-1, 1]) { const l = box(0.008, 0.2, 0.008, M.ink, sg * 0.07, 0.1, 0, 0.002); l.rotation.z = sg * 0.08; l.rotation.x = -0.12; easel.add(l); }
{ const l = box(0.008, 0.19, 0.008, M.ink, 0, 0.095, -0.05, 0.002); l.rotation.x = 0.32; easel.add(l); }
easel.add(box(CARD_W * 0.92, 0.008, 0.03, M.ink, 0, CARD_Y - CARD_H / 2 - 0.004, 0.012, 0.002));
const card = new THREE.Group(); card.position.set(0, CARD_Y, 0.018); card.rotation.x = -0.1; easel.add(card);
const CARD_TEX = canvasTex(660, 480, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.strokeStyle = "#316879"; k.lineWidth = 16; k.strokeRect(14, 14, w - 28, h - 28); k.lineWidth = 5; k.strokeRect(36, 36, w - 72, h - 72);
  k.fillStyle = "#7FE7DC"; for (const [x, y] of [[36, 36], [w - 36, 36], [36, h - 36], [w - 36, h - 36]]) { k.beginPath(); k.arc(x, y, 14, 0, 2 * Math.PI); k.fill(); } });
card.add(box(CARD_W, CARD_H, 0.008, M.white, 0, 0, -0.004, 0.003));
const cardFace = plane(CARD_W, CARD_H, CARD_TEX, { transparent: false }); cardFace.position.z = 0.0002; card.add(cardFace);
const lineTex = (s, px, col, w = 620, h = 150) => canvasTex(w, h, (k) => txt(k, s, w / 2, h / 2 + 4, px, col, "IDBK", w - 40));
const CARD_SETS = [[lineTex("OXYDOL'S OWN", 92, "#316879"), lineTex("MA PERKINS", 150, "#0F172A", 620, 190)], [lineTex("P&G'S", 104, "#316879"), lineTex("GUIDING LIGHT", 150, "#0F172A", 620, 190)]];
const sponsorP = plane(CARD_W * 0.86, CARD_W * 0.86 * (150 / 620), CARD_SETS[0][0], { depthWrite: false }); sponsorP.position.set(0, 0.034, 0.001); card.add(sponsorP);
const titleP = plane(CARD_W * 0.88, CARD_W * 0.88 * (190 / 620), CARD_SETS[0][1], { depthWrite: false }); titleP.position.set(0, -0.022, 0.001); card.add(titleP);
const sponsorGlow = glowSprite(0.2, 0);

// --- people (generic pawns: bell body, round head, two dot eyes); the radio mother (white head with a bun, amber apron band)
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (parent, m, head = M.white) => { const g = new THREE.Group(); parent.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031)); g.visible = false; return g; };
const MA_AT = [0.2, 0.15];
const ma = person(stage, M.slate, M.white); ma.add(mesh(new THREE.SphereGeometry(0.018, 16, 12), M.whiteB, 0, 0.2, -0.026), mesh(new THREE.TorusGeometry(0.047, 0.007, 8, 40).rotateX(HALF), M.amber, 0, 0.045, 0));
// listeners: four pawns at the front corners, facing the set
const LIS_AT = [[-0.24, 0.3], [-0.13, 0.37], [0.13, 0.37], [0.24, 0.3]];
const listeners = LIS_AT.map(([x, z], i) => { const p = person(stage, [M.slate, M.whiteB, M.teal, M.slate][i], [M.whiteB, M.white, M.white, M.white][i]); p.userData.at = [x, z]; return p; });

// --- camera-facing sprites: bubbles (plain; with a small soap bar inside for the "named" bubbles), sound rings, "?", sparkles
const BUB_TEX = canvasTex(256, 256, (k) => { const g = k.createRadialGradient(128, 128, 60, 128, 128, 120); g.addColorStop(0, "rgba(127,231,220,0.05)"); g.addColorStop(0.8, "rgba(127,231,220,0.25)"); g.addColorStop(1, "rgba(240,253,250,0.9)");
  k.fillStyle = g; k.beginPath(); k.arc(128, 128, 120, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "rgba(240,253,250,0.9)"; k.lineWidth = 7; k.beginPath(); k.arc(128, 128, 116, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "rgba(255,255,255,0.95)"; k.beginPath(); k.ellipse(88, 82, 26, 14, -0.7, 0, 2 * Math.PI); k.fill(); });
const NAME_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.55)"; k.beginPath(); k.arc(128, 128, 120, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#7FE7DC"; k.lineWidth = 12; k.beginPath(); k.arc(128, 128, 112, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "#F4FBFA"; rr(k, 62, 98, 132, 64, 22); k.strokeStyle = "rgba(49,104,121,0.8)"; k.lineWidth = 6; k.beginPath(); k.ellipse(128, 130, 46, 18, 0, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "rgba(255,255,255,0.9)"; k.beginPath(); k.ellipse(86, 70, 20, 10, -0.7, 0, 2 * Math.PI); k.fill(); });
const bubbles = Array.from({ length: 64 }, () => camFace(plane(0.03, 0.03, BUB_TEX, { depthWrite: false })));
const nameBubs = Array.from({ length: NAMES }, () => camFace(plane(0.05, 0.05, NAME_TEX, { depthWrite: false })));
const SRING_TEX = canvasTex(256, 256, (k) => { k.strokeStyle = "rgba(127,231,220,0.95)"; k.lineWidth = 10; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.stroke(); });
const soundRings = [0, 1, 2].map(() => { const p = plane(0.2, 0.2, SRING_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 7; p.visible = false; radioBody.add(p); return p; });
const Q_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.5)"; k.beginPath(); k.arc(134, 136, 112, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.fill();
  txt(k, "?", 128, 140, 190, "#0F172A"); });
const qmark = camFace(plane(0.085, 0.085, Q_TEX, { depthWrite: false }));
const SPARK_TEX = canvasTex(128, 128, (k) => { k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 16 : 60; k.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); } k.closePath(); k.fill(); });
const sparks = Array.from({ length: 30 }, () => camFace(plane(0.028, 0.028, SPARK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));

// --- the TO BE CONTINUED… ribbon (slides across the front of the set)
const RIB_TEX = canvasTex(1024, 170, (k, w, h) => { k.fillStyle = "#0F172A"; k.beginPath(); k.moveTo(0, 0); k.lineTo(w, 0); k.lineTo(w - 40, h / 2); k.lineTo(w, h); k.lineTo(0, h); k.lineTo(40, h / 2); k.closePath(); k.fill();
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 8; k.stroke(); txt(k, "TO BE CONTINUED…", w / 2, h / 2 + 6, 104, "#F0FDFA", "IDBK", w - 150); });
const ribbon = plane(0.44, 0.44 * (170 / 1024), RIB_TEX, { depthWrite: false }); ribbon.renderOrder = 9; ribbon.visible = false; stage.add(ribbon);

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject); one dynamic chip (text changes: 1930s, 1933–1960, year count)
const chipCv = document.createElement("canvas"); chipCv.width = 1024; chipCv.height = 150; const chipK = chipCv.getContext("2d"), chipTex = new THREE.CanvasTexture(chipCv); chipTex.colorSpace = THREE.SRGBColorSpace; chipTex.anisotropy = 8;
let chipShown = "";
function drawChip(s) { if (s === chipShown) return; chipShown = s; const k = chipK; k.clearRect(0, 0, 1024, 150); k.font = '400 88px "IDBK"'; const w = Math.ceil(k.measureText(s).width) + 110, x0 = (1024 - w) / 2;
  k.fillStyle = "#0F172A"; rr(k, x0 + 4, 4, w - 8, 142, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(x0 + 4, 4, w - 8, 142, 50); k.stroke();
  txt(k, s, 512, 81, 88, "#F0FDFA"); chipTex.needsUpdate = true; }
const chip = plane(0.042 * (1024 / 150), 0.042, chipTex); chip.renderOrder = 10; chip.material.depthTest = false; chip.visible = false; stage.add(chip);
