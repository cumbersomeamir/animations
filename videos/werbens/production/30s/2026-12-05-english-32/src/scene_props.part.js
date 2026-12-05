// ------------------------------------------------------------------ props (illustration): an ORIGINAL card table — a generic raw-data
// sheet (a grid of rows with random digits and grey bars; no real data) with a card-shaped cut, generic 9:16 story cards in the app
// palette (abstract record, ranked dots, ring, genre bars, globe; no Spotify logo, colours, fonts or UI; no song or artist names), a
// generic phone with a segmented story bar, towers of stacked cards, six mood orbs and a two-colour aura (app palette tints, not
// Spotify's aura colours), generic trading cards (a silhouette, no artist), a stapled report, date chips. Palette: app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), metal: mat("#94A3B8", { roughness: 0.25, metalness: 0.6 }),
  steel: mat("#CBD5E1", { roughness: 0.18, metalness: 0.85 }), slate: mat("#7C8BA1", { roughness: 0.45 }), teal: mat(C3.teal, { roughness: 0.35 }), mint: mat(C3.mint, { roughness: 0.3 }),
  white: mat(C3.mintw, { roughness: 0.5, clearcoat: 0.3 }), glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.55, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const sph = (r, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), m); o.position.set(x, y, z); o.castShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

// --- the raw data: a light sheet standing on the floor — numbered rows, grey name bars, durations and play counts — with a card-shaped cut
const SH_W = 0.5, SH_H = 0.74, SH_D = 0.03;
const HOLE = { x: 0, y: 0.53, w: 0.158, h: 0.281 }; // sheet-local, y measured from the sheet's foot
const SHEET_TEX = canvasTex(500, 740, (k, w, h) => { k.fillStyle = "#E3ECEE"; k.fillRect(0, 0, w, h);
  const top = 44, rows = 27, rh = (h - top - 10) / rows; k.fillStyle = "#316879"; k.fillRect(0, 0, w, top);
  k.fillStyle = "rgba(240,253,250,0.8)"; [[18, 30], [78, 120], [262, 64], [372, 84]].forEach(([x, ww]) => rr(k, x, 15, ww, 14, 6));
  k.textBaseline = "middle"; k.font = '600 16px "ISB"';
  for (let r = 0; r < rows; r++) { const y = top + r * rh, cy = y + rh / 2; if (r % 2) { k.fillStyle = "rgba(49,104,121,0.08)"; k.fillRect(0, y, w, rh); }
    k.fillStyle = "rgba(15,23,42,0.6)"; k.fillText(String(r + 1).padStart(2, "0"), 18, cy);
    k.fillStyle = "rgba(15,23,42,0.28)"; rr(k, 78, cy - 4, 70 + 100 * hash(r, 1), 8, 4);
    k.fillStyle = "rgba(15,23,42,0.6)"; k.fillText(`${1 + Math.floor(hash(r, 2) * 5)}:${String(Math.floor(hash(r, 3) * 60)).padStart(2, "0")}`, 262, cy);
    k.fillText(String(Math.floor(100 + hash(r, 4) * 9800)), 372, cy); }
  k.strokeStyle = "rgba(15,23,42,0.2)"; k.lineWidth = 1.5; for (const x of [64, 250, 360]) { k.beginPath(); k.moveTo(x, top); k.lineTo(x, h); k.stroke(); }
  for (let r = 0; r <= rows; r++) { const y = top + r * rh; k.beginPath(); k.moveTo(0, y); k.lineTo(w, y); k.stroke(); }
  const hx = (0.5 + (HOLE.x - HOLE.w / 2) / SH_W) * w, hy = (1 - (HOLE.y + HOLE.h / 2) / SH_H) * h, hw = (HOLE.w / SH_W) * w, hh = (HOLE.h / SH_H) * h;
  k.fillStyle = "#0B1120"; rr(k, hx, hy, hw, hh, 16); k.strokeStyle = "#7FE7DC"; k.lineWidth = 4; k.setLineDash([12, 8]); k.beginPath(); k.roundRect(hx, hy, hw, hh, 16); k.stroke(); k.setLineDash([]); });
const SHEET = new THREE.Group(); stage.add(SHEET);
{ const em = mat("#C9D4D8", { roughness: 0.8 }), fm = new THREE.MeshStandardMaterial({ map: SHEET_TEX, roughness: 0.85 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(SH_W, SH_H, SH_D), [em, em, em, em, fm, em]); m.position.y = SH_H / 2; m.castShadow = true; m.receiveShadow = true; SHEET.add(m); }
const sheetGlow = glowSprite(0.55, 0); sheetGlow.position.set(HOLE.x, HOLE.y, SH_D / 2 + 0.02); SHEET.add(sheetGlow);

// --- story cards: 9:16 faces in the app gradient; abstract contents only; a share badge pops in the corner
const CW = 0.15, CH = (CW * 16) / 9;
const cardBg = (k, w, h, a, b) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, a); g.addColorStop(1, b); k.fillStyle = g; rr(k, 0, 0, w, h, 30); };
const FACES = [
  (k, w, h) => { cardBg(k, w, h, "#316879", "#7FE7DC"); const cx = w / 2, cy = h * 0.4; k.fillStyle = "#0B1120"; k.beginPath(); k.arc(cx, cy, w * 0.34, 0, 2 * Math.PI); k.fill(); // a record
    k.strokeStyle = "rgba(127,231,220,0.28)"; k.lineWidth = 2; for (let r = 0.13; r < 0.33; r += 0.035) { k.beginPath(); k.arc(cx, cy, w * r, 0, 2 * Math.PI); k.stroke(); }
    k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(cx, cy, w * 0.1, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#0B1120"; k.beginPath(); k.arc(cx, cy, w * 0.022, 0, 2 * Math.PI); k.fill();
    k.fillStyle = "rgba(240,253,250,0.95)"; rr(k, w * 0.16, h * 0.7, w * 0.62, 24, 12); k.fillStyle = "rgba(11,17,32,0.45)"; rr(k, w * 0.16, h * 0.7 + 40, w * 0.4, 18, 9); },
  (k, w, h) => { cardBg(k, w, h, "#0F172A", "#316879"); for (let i = 0; i < 5; i++) { const y = h * 0.17 + i * h * 0.13; k.fillStyle = i ? "#5CE0D2" : "#7FE7DC"; k.beginPath(); k.arc(w * 0.22, y, i ? 22 : 28, 0, 2 * Math.PI); k.fill(); // ranked dots
    k.fillStyle = `rgba(240,253,250,${0.95 - i * 0.13})`; rr(k, w * 0.36, y - 11, w * (0.48 - i * 0.05), 22, 11); } },
  (k, w, h) => { cardBg(k, w, h, "#5CE0D2", "#316879"); const cx = w / 2, cy = h * 0.42; k.lineCap = "round"; k.lineWidth = 36; k.strokeStyle = "rgba(11,17,32,0.28)"; k.beginPath(); k.arc(cx, cy, w * 0.29, 0, 2 * Math.PI); k.stroke(); // a ring
    k.strokeStyle = "#F0FDFA"; k.beginPath(); k.arc(cx, cy, w * 0.29, -HALF, -HALF + 2 * Math.PI * 0.72); k.stroke(); k.fillStyle = "#0B1120"; rr(k, w * 0.3, cy - 15, w * 0.4, 30, 15);
    k.fillStyle = "rgba(11,17,32,0.7)"; rr(k, w * 0.2, h * 0.73, w * 0.6, 22, 11); },
  (k, w, h) => { cardBg(k, w, h, "#316879", "#0F172A"); [0.72, 0.5, 0.88, 0.36, 0.6].forEach((v, i) => { k.fillStyle = i === 2 ? "#7FE7DC" : "rgba(127,231,220,0.55)"; rr(k, w * 0.12 + i * w * 0.157, h * 0.7 - v * h * 0.48, w * 0.11, v * h * 0.48, 10); }); // genre bars
    k.fillStyle = "rgba(240,253,250,0.9)"; rr(k, w * 0.16, h * 0.77, w * 0.5, 20, 10); },
  (k, w, h) => { cardBg(k, w, h, "#7FE7DC", "#5CE0D2"); const cx = w / 2, cy = h * 0.42, r = w * 0.31; k.strokeStyle = "#0B1120"; k.lineWidth = 7; k.beginPath(); k.arc(cx, cy, r, 0, 2 * Math.PI); k.stroke(); // a globe
    for (const e of [0.36, 0.76]) { k.beginPath(); k.ellipse(cx, cy, r * e, r, 0, 0, 2 * Math.PI); k.stroke(); } for (const yy of [-0.5, 0, 0.5]) { const hw = r * Math.sqrt(1 - yy * yy); k.beginPath(); k.moveTo(cx - hw, cy + yy * r); k.lineTo(cx + hw, cy + yy * r); k.stroke(); }
    k.fillStyle = "rgba(11,17,32,0.72)"; rr(k, w * 0.18, h * 0.74, w * 0.55, 20, 10); },
];
const FACE_TEX = FACES.map((f) => canvasTex(300, 533, f));
const BADGE_TEX = canvasTex(128, 128, (k, w, h) => { const cx = w / 2, cy = h / 2; k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(cx, cy, 58, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#0B1120"; k.lineWidth = 9; k.lineCap = "round"; k.lineJoin = "round";
  k.beginPath(); k.moveTo(cx, cy + 12); k.lineTo(cx, cy - 26); k.moveTo(cx - 14, cy - 12); k.lineTo(cx, cy - 26); k.lineTo(cx + 14, cy - 12); k.stroke(); k.beginPath(); k.moveTo(cx - 24, cy - 2); k.lineTo(cx - 24, cy + 24); k.lineTo(cx + 24, cy + 24); k.lineTo(cx + 24, cy - 2); k.stroke(); }); // a generic share icon
const BADGE_AT = v3(CW / 2 - 0.022, -CH / 2 + 0.022, 0.003);
function makeCard(tex) { const g = new THREE.Group(); g.add(box(CW, CH, 0.006, M.ink, 0, 0, -0.0035, 0.012)); const f = plane(CW * 0.985, CH * 0.988, tex); g.add(f);
  const b = plane(0.032, 0.032, BADGE_TEX); b.position.copy(BADGE_AT); b.renderOrder = 3; g.add(b); g.userData = { face: f, badge: b }; return g; }
const cards = FACE_TEX.map((tx) => { const c = makeCard(tx); stage.add(c); return c; }); // card 0 is the one cut out of the sheet (frame 0)
const cardGlow = glowSprite(0.45, 0); stage.add(cardGlow);

// --- the phone: a generic handset; its screen plays the stories with a segmented bar on top
const PH_W = 0.19, PH_H = 0.39, PH_D = 0.016, SCR_W = PH_W - 0.016, SCR_H = PH_H - 0.026;
const PHONE = new THREE.Group(); stage.add(PHONE);
PHONE.add(box(PH_W, PH_H, PH_D, M.ink, 0, 0, 0, 0.026));
const SCR_OFF = canvasTex(64, 112, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#111C30"); g.addColorStop(1, "#0B1120"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const screen = plane(SCR_W, SCR_H, SCR_OFF); screen.position.z = PH_D / 2 + 0.0008; PHONE.add(screen);
const NSEG = 5, SEG_G = 0.004, SEG_W = (SCR_W - 0.02 - SEG_G * (NSEG - 1)) / NSEG, SEG_Y = SCR_H / 2 - 0.012;
const SEG_BG = [], SEG_FG = [];
for (let i = 0; i < NSEG; i++) { const x = -SCR_W / 2 + 0.01 + SEG_W / 2 + i * (SEG_W + SEG_G);
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(SEG_W, 0.0042), new THREE.MeshBasicMaterial({ color: "#F0FDFA", transparent: true, opacity: 0.35, toneMapped: false })); bg.position.set(x, SEG_Y, PH_D / 2 + 0.0014); PHONE.add(bg); SEG_BG.push(bg);
  const fgG = new THREE.PlaneGeometry(SEG_W, 0.0042); fgG.translate(SEG_W / 2, 0, 0); const fg = new THREE.Mesh(fgG, new THREE.MeshBasicMaterial({ color: "#FFFFFF", toneMapped: false })); fg.position.set(x - SEG_W / 2, SEG_Y, PH_D / 2 + 0.0018); PHONE.add(fg); SEG_FG.push(fg); }
const SCREEN_Z = PH_D / 2 + 0.0008;

// --- pre-made images: towers of stacked cards (edge stripes) with a face on top; mini cards stream into them from the phone
const TOWER_TEX = canvasTex(64, 256, (k, w, h) => { for (let y = 0; y < h; y += 4) { const j = (y / 4) % 4; k.fillStyle = ["#7FE7DC", "#316879", "#5CE0D2", "#1B2638"][j]; k.fillRect(0, y, w, 3); k.fillStyle = "#0B1120"; k.fillRect(0, y + 3, w, 1); } });
const NT = 9, towers = [];
for (let i = 0; i < NT; i++) { const a = -1.05 + (2.1 * i) / (NT - 1), R = 0.5 + 0.12 * hash(i, 21), tx = TOWER_TEX.clone(); tx.wrapT = THREE.RepeatWrapping; tx.needsUpdate = true;
  const sm = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 }), top = new THREE.MeshBasicMaterial({ map: FACE_TEX[i % 5], toneMapped: false });
  const g = new THREE.BoxGeometry(CW * 0.92, 1, CH * 0.92); g.translate(0, 0.5, 0); const m = new THREE.Mesh(g, [sm, sm, top, sm, sm, sm]); m.castShadow = true; m.receiveShadow = true;
  m.position.set(R * Math.sin(a), 0, -0.12 - R * Math.cos(a) * 0.75); m.rotation.y = -a * 0.6; stage.add(m); towers.push({ m, tx, h: 0.22 + 0.3 * hash(i, 22), t0: 0 }); }
const minis = Array.from({ length: 12 }, (_, i) => { const c = makeCard(FACE_TEX[i % 5]); c.scale.setScalar(0.42); c.userData.badge.visible = false; stage.add(c); return c; });

// --- the aura card: a larger card whose face blooms into a two-colour aura (drawn live), with a trading card on its back
const AS = 1.3, AUW = CW * AS, AUH = CH * AS;
const AURA_CV = document.createElement("canvas"); AURA_CV.width = 300; AURA_CV.height = 533; const AURA_TEX = new THREE.CanvasTexture(AURA_CV); AURA_TEX.colorSpace = THREE.SRGBColorSpace; AURA_TEX.anisotropy = 8;
const MOOD_COL = ["#7FE7DC", "#5CE0D2", "#316879", "#F59E0B", "#64748B", "#F0FDFA"], TOP2 = [3, 0]; // six mood orbs in app palette tints; the top two blend
function drawAura(t, bloom) { const k = AURA_CV.getContext("2d"), w = 300, h = 533; k.save(); k.clearRect(0, 0, w, h); k.beginPath(); k.roundRect(0, 0, w, h, 30); k.clip();
  k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(49,104,121,0.75)"); g.addColorStop(1, "rgba(49,104,121,0.1)"); k.fillStyle = g; k.fillRect(0, 0, w, h); }
  if (bloom < 1) { k.globalAlpha = 1 - bloom; k.strokeStyle = "rgba(127,231,220,0.95)"; k.lineWidth = 7; k.setLineDash([14, 12]); k.beginPath(); k.arc(w / 2, h * 0.42, w * 0.3, 0, 2 * Math.PI); k.stroke(); k.setLineDash([]);
    k.fillStyle = "rgba(240,253,250,0.35)"; rr(k, w * 0.2, h * 0.76, w * 0.6, 22, 11); k.globalAlpha = 1; }
  if (bloom > 0) { k.globalAlpha = bloom; k.filter = "blur(26px)"; const sw = t * 1.6;
    [[MOOD_COL[TOP2[0]], 0], [MOOD_COL[TOP2[1]], Math.PI]].forEach(([c, ph]) => { const x = w / 2 + Math.cos(sw + ph) * w * 0.24, y = h * 0.45 + Math.sin(sw * 0.8 + ph) * h * 0.2, r = w * (0.62 + 0.08 * Math.sin(sw * 1.3 + ph));
      const g = k.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, "rgba(15,23,42,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
    const g = k.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, w * 0.32); g.addColorStop(0, "rgba(240,253,250,0.75)"); g.addColorStop(1, "rgba(240,253,250,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); k.filter = "none";
    k.fillStyle = "rgba(11,17,32,0.55)"; rr(k, w * 0.2, h * 0.8, w * 0.6, 22, 11); k.globalAlpha = 1; }
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 10; k.beginPath(); k.roundRect(12, 12, w - 24, h - 24, 22); k.stroke();
  k.restore(); AURA_TEX.needsUpdate = true; }
const TRADE_TEX = [0, 1, 2].map((v) => canvasTex(300, 533, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 0, 0, w, h, 30); k.strokeStyle = v ? "#5CE0D2" : "#7FE7DC"; k.lineWidth = 10; k.beginPath(); k.roundRect(12, 12, w - 24, h - 24, 22); k.stroke();
  const g = k.createLinearGradient(0, 40, w, 330); g.addColorStop(0, v === 1 ? "#316879" : "#5CE0D2"); g.addColorStop(1, v === 2 ? "#316879" : "#7FE7DC"); k.fillStyle = g; rr(k, 34, 40, w - 68, 300, 18); // window
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(w / 2, 150, 54, 0, 2 * Math.PI); k.fill(); k.beginPath(); k.ellipse(w / 2, 330, 108, 110, 0, Math.PI, 2 * Math.PI); k.fill(); // a generic silhouette
  k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 10; i++) { const a = -HALF + (i * Math.PI) / 5, r = i % 2 ? 11 : 26; k.lineTo(70 + r * Math.cos(a), 76 + r * Math.sin(a)); } k.closePath(); k.fill(); // star
  k.fillStyle = "rgba(240,253,250,0.92)"; rr(k, 40, 372, w - 110, 24, 12); k.fillStyle = "rgba(127,231,220,0.75)"; rr(k, 40, 414, w - 150, 18, 9); k.fillStyle = "rgba(127,231,220,0.45)"; rr(k, 40, 448, w - 180, 18, 9); }));
const HERO = new THREE.Group(); stage.add(HERO);
{ HERO.add(box(AUW, AUH, 0.008, M.ink, 0, 0, 0, 0.016)); const f = plane(AUW * 0.985, AUH * 0.988, AURA_TEX); f.position.z = 0.0042; HERO.add(f); const b = plane(AUW * 0.985, AUH * 0.988, TRADE_TEX[0]); b.position.z = -0.0042; b.rotation.y = Math.PI; HERO.add(b); }
const heroGlow = glowSprite(0.5, 0); stage.add(heroGlow);
const orbs = MOOD_COL.map((c) => { const o = sph(0.022, new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.45, roughness: 0.25, clearcoat: 1 })); o.castShadow = false; stage.add(o); return o; });
const orbGlows = TOP2.map(() => { const g = glowSprite(0.16, 0); stage.add(g); return g; });
const trades = [1, 2].map((v) => { const g = new THREE.Group(); g.add(box(AUW, AUH, 0.008, M.ink, 0, 0, 0, 0.016)); const f = plane(AUW * 0.985, AUH * 0.988, TRADE_TEX[v]); f.position.z = 0.0042; g.add(f); stage.add(g); return g; });
const SHEEN_TEX = canvasTex(256, 64, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255,0.75)"); g.addColorStop(1, "rgba(255,255,255,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const sheen = plane(0.07, AUH * 1.25, SHEEN_TEX, { depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }); sheen.renderOrder = 7; stage.add(sheen);

// --- the report: a thick stapled stack of pages (title bar + text lines, all blank bars); four pages peel off and become cards
const RP_W = 0.26, RP_H = 0.34, RP_D = 0.05;
const REPORT_TEX = canvasTex(390, 510, (k, w, h) => { k.fillStyle = "#DCE3E8"; k.fillRect(0, 0, w, h); k.fillStyle = "#1B2638"; k.fillRect(30, 34, w * 0.56, 24); k.fillStyle = "rgba(27,38,56,0.5)"; k.fillRect(30, 70, w * 0.34, 12);
  for (let r = 0; r < 20; r++) { k.fillStyle = "rgba(27,38,56,0.32)"; k.fillRect(30, 108 + r * 18, (w - 60) * (r % 7 === 6 ? 0.55 : 1) - 26 * hash(r, 3), 7); }
  k.strokeStyle = "rgba(27,38,56,0.35)"; k.lineWidth = 2; for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) k.strokeRect(30 + c * 83, 446 + r * 0, 83, 26); });
const PAGE_EDGE = canvasTex(128, 32, (k, w, h) => { k.fillStyle = "#CBD5DC"; k.fillRect(0, 0, w, h); for (let y = 1; y < h; y += 2) { k.fillStyle = "rgba(90,104,124,0.45)"; k.fillRect(0, y, w, 1); } });
const REPORT = new THREE.Group(); stage.add(REPORT);
{ const em = new THREE.MeshStandardMaterial({ map: PAGE_EDGE, roughness: 0.9 }), fm = new THREE.MeshStandardMaterial({ map: REPORT_TEX, roughness: 0.85 }), bm = mat("#C3CDD3", { roughness: 0.9 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(RP_W, RP_H, RP_D), [em, em, em, em, fm, bm]); m.castShadow = true; m.receiveShadow = true; REPORT.add(m);
  REPORT.add(box(0.07, 0.022, RP_D + 0.012, M.dark, 0, RP_H / 2 - 0.004, 0, 0.004)); } // binder clip
const pages = [0, 1, 2, 3].map(() => { const p = plane(RP_W * 0.98, RP_H * 0.98, REPORT_TEX, { side: THREE.DoubleSide }); p.renderOrder = 2; stage.add(p); return p; });

// --- date chips (dark pill, mint text)
const chipTex = (txt) => canvasTex(360, 150, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, w - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, w - 8, h - 8, 50); k.stroke();
  k.fillStyle = "#F0FDFA"; k.font = '400 96px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, w / 2, h / 2 + 6); });
const chips = ["2019", "2021", "2026"].map((y) => { const p = plane(0.12, 0.05, chipTex(y)); p.renderOrder = 8; p.material.depthTest = false; stage.add(p); return p; });
