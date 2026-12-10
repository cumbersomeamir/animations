// ------------------------------------------------------------------ props (illustration): an ORIGINAL pub table — a round wooden table,
// two generic pint glasses of stout on beer mats (no brand, harp, label or logo), two speech bubbles, two generic game-bird cut-outs
// (no species claimed), three plain reference books, a thick record book with a generic laurel-and-star emblem (no title, no Guinness
// mark), a 1955 stamp, a room of small pub tables with question bubbles, two twin card-index boxes and fact cards, a tower of copies,
// an answer card, date chips. Palette: app.werbens.com (navy / teal / mint / white; amber only in the clash burst); dark wood + stout.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const TOP = 0.022; // table surface
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  paper: new THREE.MeshStandardMaterial({ color: "#EDEBE3", roughness: 0.9 }), stout: mat("#0D0705", { roughness: 0.28, clearcoat: 0.7 }),
  cream: new THREE.MeshStandardMaterial({ color: "#F1ECDD", roughness: 0.75 }), woodEdge: new THREE.MeshStandardMaterial({ color: "#2E2119", roughness: 0.6 }),
  glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.9, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const decal = (w, h, map, o = {}) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.7, ...o })); p.receiveShadow = true; return p; };
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

// --- the hero table: dark wood planks, a dark edge
const WOOD_TEX = canvasTex(1024, 1024, (k, w, h) => { k.fillStyle = "#3A2A20"; k.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { const x = (i * w) / 8; k.fillStyle = `hsl(24, 28%, ${17 + 6 * hash(i, 3)}%)`; k.fillRect(x, 0, w / 8, h);
    for (let j = 0; j < 26; j++) { k.strokeStyle = `rgba(20,12,8,${0.12 + 0.16 * hash(i * 31 + j, 4)})`; k.lineWidth = 1 + 2 * hash(j, i); const xx = x + 6 + hash(i, j) * (w / 8 - 12);
      k.beginPath(); k.moveTo(xx, 0); for (let y = 0; y <= h; y += 64) k.lineTo(xx + 5 * Math.sin(y * 0.01 + i + j), y); k.stroke(); }
    k.fillStyle = "rgba(8,5,3,0.75)"; k.fillRect(x, 0, 3, h); }
  const g = k.createRadialGradient(w / 2, h / 2, w * 0.1, w / 2, h / 2, w * 0.5); g.addColorStop(0, "rgba(255,230,200,0.08)"); g.addColorStop(1, "rgba(0,0,0,0.25)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const TABLE_R = 0.5;
const TABLE = new THREE.Mesh(new THREE.CylinderGeometry(TABLE_R, TABLE_R, TOP, 96), [M.woodEdge, new THREE.MeshStandardMaterial({ map: WOOD_TEX, roughness: 0.9, metalness: 0, envMapIntensity: 0.5 }), M.woodEdge]);
TABLE.position.y = TOP / 2; TABLE.receiveShadow = true; TABLE.castShadow = true; stage.add(TABLE);

// --- pint glasses of stout (lathe profiles; no branding) on teal beer mats
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const GLASS_G = lathe([[0.0001, 0], [0.029, 0], [0.031, 0.004], [0.034, 0.06], [0.038, 0.112], [0.0425, 0.124], [0.0415, 0.136], [0.0405, 0.152]]);
const STOUT_G = lathe([[0.0001, 0.006], [0.028, 0.006], [0.0328, 0.06], [0.0367, 0.112], [0.0398, 0.123], [0.0394, 0.128], [0.0001, 0.128]]);
const HEAD_G = lathe([[0.0001, 0.1278], [0.0394, 0.1278], [0.0392, 0.1435], [0.033, 0.1468], [0.0001, 0.1475]]);
const glassMat = new THREE.MeshPhysicalMaterial({ color: "#EAF6F5", roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 2.4 });
const MAT_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#316879"; k.beginPath(); k.arc(w / 2, h / 2, 126, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#7FE7DC"; k.lineWidth = 8; k.beginPath(); k.arc(w / 2, h / 2, 106, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "rgba(240,253,250,0.85)"; rr(k, 78, 120, 100, 14, 7); });
const GL_POS = [v3(-0.135, TOP, 0.065), v3(0.135, TOP, 0.065)];
const glasses = GL_POS.map((p, i) => { const g = new THREE.Group(); g.position.copy(p); stage.add(g);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.054, 0.003, 48), [M.woodEdge, new THREE.MeshStandardMaterial({ map: MAT_TEX, roughness: 0.8 }), M.woodEdge]); m.position.y = 0.0015; m.receiveShadow = true; g.add(m);
  const inner = new THREE.Group(); inner.position.y = 0.003; g.add(inner); const st = new THREE.Mesh(STOUT_G, M.stout); st.castShadow = true; inner.add(st); inner.add(new THREE.Mesh(HEAD_G, M.cream));
  const gs = new THREE.Mesh(GLASS_G, glassMat); gs.renderOrder = 4; inner.add(gs); g.userData.inner = inner; return g; });

// --- speech bubbles (camera-facing): the argument (a bird + "?" vs a bird + "!"), then a check mark when the answer appears
function birdPath(k, s, flip = 1) { k.save(); k.scale(s * flip, -s); k.beginPath(); k.moveTo(-0.065, 0.004); k.lineTo(-0.035, 0.008); k.quadraticCurveTo(0.0, 0.026, 0.035, 0.02); k.quadraticCurveTo(0.048, 0.03, 0.058, 0.022);
  k.lineTo(0.072, 0.016); k.lineTo(0.057, 0.011); k.quadraticCurveTo(0.04, -0.012, 0.0, -0.016); k.quadraticCurveTo(-0.03, -0.014, -0.045, -0.004); k.lineTo(-0.068, -0.006); k.closePath(); k.fill();
  k.beginPath(); k.moveTo(0.012, 0.012); k.lineTo(-0.034, 0.016); k.quadraticCurveTo(-0.05, 0.04, -0.062, 0.066); k.quadraticCurveTo(-0.01, 0.05, 0.012, 0.012); k.fill(); k.restore(); }
const bubbleTex = (tail, draw) => canvasTex(600, 480, (k, w, h) => { k.fillStyle = "#F4FBFA"; rr(k, 8, 8, w - 16, 384, 90); k.beginPath(); const tx = tail < 0 ? 170 : w - 170;
  k.moveTo(tx - 52, 380); k.lineTo(tx + 52, 380); k.lineTo(tx + tail * 34, 474); k.closePath(); k.fill(); k.strokeStyle = "rgba(49,104,121,0.55)"; k.lineWidth = 6; k.beginPath(); k.roundRect(11, 11, w - 22, 378, 88); k.stroke(); draw(k, w, h); });
const glyph = (k, txt, x, y, px, col) => { k.fillStyle = col; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, x, y); };
const checkMark = (k, cx, cy, s, col, lw) => { k.strokeStyle = col; k.lineWidth = lw; k.lineCap = "round"; k.lineJoin = "round"; k.beginPath(); k.moveTo(cx - 0.9 * s, cy); k.lineTo(cx - 0.25 * s, cy + 0.62 * s); k.lineTo(cx + 0.95 * s, cy - 0.7 * s); k.stroke(); };
const BUB_TEX = [bubbleTex(-1, (k) => { k.fillStyle = "#0F172A"; k.save(); k.translate(190, 205); birdPath(k, 2300); k.restore(); glyph(k, "?", 448, 214, 250, "#316879"); }),
  bubbleTex(1, (k) => { k.fillStyle = "#0F172A"; k.save(); k.translate(410, 205); birdPath(k, 2100, -1); k.restore(); glyph(k, "!", 160, 214, 250, "#316879"); })];
const BUB_OK = [bubbleTex(-1, (k) => checkMark(k, 300, 200, 120, "#2A9D8F", 44)), bubbleTex(1, (k) => checkMark(k, 300, 200, 120, "#2A9D8F", 44))];
const BW = 0.17, BH = 0.136;
const bubbles = [0, 1].map((i) => { const g = new THREE.Group(); stage.add(g); const a = plane(BW, BH, BUB_TEX[i], { depthWrite: false }); const b = plane(BW, BH, BUB_OK[i], { depthWrite: false, opacity: 0 });
  a.renderOrder = 7 + i; b.renderOrder = 7 + i; g.add(a, b); g.userData = { a, b }; return g; });
const BURST_TEX = canvasTex(512, 512, (k, w, h) => { const star = (R, r, n, rot) => { k.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = rot + (i * Math.PI) / n, rad = i % 2 ? r * (0.85 + 0.3 * hash(i, 9)) : R * (0.8 + 0.2 * hash(i, 8)); k.lineTo(w / 2 + rad * Math.cos(a), h / 2 + rad * Math.sin(a)); } k.closePath(); };
  star(236, 120, 9, -0.2); k.fillStyle = "#F59E0B"; k.fill(); k.lineWidth = 12; k.strokeStyle = "#0B1120"; k.stroke(); star(130, 66, 9, 0.15); k.fillStyle = "#FDE7B0"; k.fill(); }); // a clash spark where the two bubbles meet
const burst = plane(0.07, 0.07, BURST_TEX, { depthWrite: false, depthTest: false }); burst.renderOrder = 9; stage.add(burst);

// --- two game birds (generic side-view cut-outs with a flapping wing) and their speed streaks
function birdShape() { const s = new THREE.Shape(); s.moveTo(-0.065, 0.004); s.lineTo(-0.035, 0.008); s.quadraticCurveTo(0.0, 0.026, 0.035, 0.02); s.quadraticCurveTo(0.048, 0.03, 0.058, 0.022); s.lineTo(0.072, 0.016);
  s.lineTo(0.057, 0.011); s.quadraticCurveTo(0.04, -0.012, 0.0, -0.016); s.quadraticCurveTo(-0.03, -0.014, -0.045, -0.004); s.lineTo(-0.068, -0.006); s.closePath(); return s; }
function wingShape() { const s = new THREE.Shape(); s.moveTo(0.022, 0); s.lineTo(-0.024, 0); s.quadraticCurveTo(-0.046, 0.032, -0.062, 0.07); s.quadraticCurveTo(-0.006, 0.052, 0.022, 0); return s; }
const STREAK_TEX = canvasTex(512, 64, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(127,231,220,0)"); g.addColorStop(1, "rgba(127,231,220,0.75)"); k.fillStyle = g; rr(k, 0, 22, w, 20, 10); });
const birds = [M.mint, M.white].map((m) => { const g = new THREE.Group(); stage.add(g); const bg = new THREE.ExtrudeGeometry(birdShape(), { depth: 0.008, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0015, bevelSegments: 2 }); bg.translate(0, 0, -0.004);
  const body = new THREE.Mesh(bg, m); body.castShadow = true; g.add(body); const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0032, 10, 8), M.ink); eye.position.set(0.052, 0.02, 0.0062); g.add(eye);
  const wing = new THREE.Group(); wing.position.set(0.004, 0.016, 0); g.add(wing); const wg = new THREE.ExtrudeGeometry(wingShape(), { depth: 0.004, bevelEnabled: false }); wg.translate(0, 0, -0.002); const wm = new THREE.Mesh(wg, m === M.mint ? M.teal : M.mint); wm.castShadow = true; wing.add(wm);
  const st = plane(0.26, 0.032, STREAK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); st.position.set(-0.19, 0.004, 0); st.renderOrder = 5; g.add(st); g.userData = { wing, st }; return g; });

// --- three plain reference books (standing, cover hinged at the left edge); a blank page with a question mark inside
const REF_PAGE = canvasTex(280, 380, (k, w, h) => { k.fillStyle = "#EDEBE3"; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(49,104,121,0.25)"; rr(k, 30, 34, 150, 12, 6); glyph(k, "?", w / 2, h / 2 + 20, 230, "#316879"); });
const RW = 0.13, RH = 0.19, RD = 0.026;
const refs = [M.slate, M.dark, M.teal].map((m, i) => { const g = new THREE.Group(); stage.add(g); g.add(box(RW, RH, RD - 0.006, M.paper, 0.003, RH / 2, -0.002, 0.002)); g.add(box(RW + 0.004, RH + 0.006, 0.004, m, 0, RH / 2, -RD / 2, 0.0015));
  g.add(box(0.008, RH + 0.006, RD, m, -RW / 2 - 0.002, RH / 2, 0, 0.002)); const pg = decal(RW - 0.012, RH - 0.016, REF_PAGE); pg.position.set(0.003, RH / 2, RD / 2 - 0.004); g.add(pg);
  const hinge = new THREE.Group(); hinge.position.set(-RW / 2 - 0.002, 0, RD / 2); g.add(hinge); hinge.add(box(RW + 0.004, RH + 0.006, 0.004, m, RW / 2 + 0.002, RH / 2, 0, 0.0015));
  const band = box(RW + 0.006, 0.012, 0.005, M.mint, RW / 2 + 0.002, RH * 0.78, 0.0004, 0.001); hinge.add(band); g.userData = { hinge }; return g; });
const REF_POS = [v3(-0.16, TOP, -0.17), v3(0, TOP, -0.2), v3(0.16, TOP, -0.17)];

// --- the record book: closed 0.13 × 0.034 × 0.18 (generic laurel-and-star emblem on a teal cover; no title, no brand)
const HW = 0.13, HT = 0.034, HD = 0.18;
const COVER_TEX = canvasTex(520, 720, (k, w, h) => { k.fillStyle = "#1F5566"; k.fillRect(0, 0, w, h); k.strokeStyle = "#7FE7DC"; k.lineWidth = 7; k.strokeRect(30, 30, w - 60, h - 60); k.lineWidth = 3; k.strokeRect(46, 46, w - 92, h - 92);
  const cx = w / 2, cy = 300; k.fillStyle = "#7FE7DC"; for (const sg of [-1, 1]) for (let i = 0; i < 9; i++) { const a = HALF + sg * (0.45 + i * 0.26), x = cx + 118 * Math.cos(a), y = cy + 118 * Math.sin(a);
    k.save(); k.translate(x, y); k.rotate(a + sg * 0.9); k.beginPath(); k.ellipse(0, 0, 24, 9, 0, 0, 2 * Math.PI); k.fill(); k.restore(); }
  k.beginPath(); for (let i = 0; i < 10; i++) { const a = -HALF + (i * Math.PI) / 5, r = i % 2 ? 30 : 72; k.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } k.closePath(); k.fill();
  k.fillStyle = "rgba(240,253,250,0.9)"; rr(k, 110, 480, 300, 26, 13); k.fillStyle = "rgba(127,231,220,0.75)"; rr(k, 150, 530, 220, 18, 9); });
const EDGE_TEX = canvasTex(256, 64, (k, w, h) => { k.fillStyle = "#EDEBE3"; k.fillRect(0, 0, w, h); for (let y = 2; y < h; y += 3) { k.fillStyle = `rgba(120,110,95,${0.12 + 0.1 * hash(y, 2)})`; k.fillRect(0, y, w, 1); } });
const PAGE_BLANK = canvasTex(500, 700, (k, w, h) => { k.fillStyle = "#EFEDE5"; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(49,104,121,0.18)"; for (let i = 0; i < 4; i++) rr(k, 50, 70 + i * 40, 160 + 120 * hash(i, 7), 12, 6); });
const PAGE_FULL = canvasTex(500, 700, (k, w, h) => { k.fillStyle = "#EFEDE5"; k.fillRect(0, 0, w, h); k.fillStyle = "#316879"; rr(k, 50, 50, 260, 26, 13);
  for (let c = 0; c < 2; c++) for (let i = 0; i < 15; i++) { k.fillStyle = i % 5 === 0 ? "rgba(15,23,42,0.75)" : "rgba(15,23,42,0.32)"; rr(k, 50 + c * 210, 110 + i * 34, i % 5 === 0 ? 120 : 150 + 30 * hash(i, c), 11, 5); }
  k.fillStyle = "#0F172A"; k.save(); k.translate(380, 640); birdPath(k, 1000); k.restore(); k.fillStyle = "#2A9D8F"; [40, 64, 92].forEach((bh, i) => rr(k, 60 + i * 34, 670 - bh, 24, bh, 4)); });
const STAMP_TEX = canvasTex(360, 140, (k, w, h) => { k.fillStyle = "#7FE7DC"; k.font = '400 104px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("1955", w / 2, h / 2 + 4); });
const HB = new THREE.Group(); stage.add(HB);
{ const cm = new THREE.MeshStandardMaterial({ map: COVER_TEX, roughness: 0.5 }), em = new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 });
  HB.add(box(HW, 0.004, HD, M.teal, 0, 0.002, 0, 0.0015)); const pb = new THREE.Mesh(new THREE.BoxGeometry(HW - 0.006, HT - 0.008, HD - 0.008), [em, em, M.paper, em, em, em]); pb.position.set(0.002, HT / 2, 0); pb.castShadow = true; pb.receiveShadow = true; HB.add(pb);
  HB.add(box(0.007, HT, HD + 0.002, M.teal, -HW / 2 + 0.0005, HT / 2, 0, 0.003)); }
const HB_PAGE = [PAGE_BLANK, PAGE_FULL].map((tx) => { const d = decal(HW - 0.012, HD - 0.014, tx); d.rotation.x = -HALF; d.position.set(0.002, HT - 0.0035, 0); HB.add(d); return d; });
const HB_COVER = new THREE.Group(); HB_COVER.position.set(-HW / 2, HT - 0.002, 0); HB.add(HB_COVER);
{ const cm = new THREE.MeshStandardMaterial({ map: COVER_TEX, roughness: 0.5 }), inm = new THREE.MeshStandardMaterial({ color: "#BFEDE7", roughness: 0.8 });
  const c = new THREE.Mesh(new THREE.BoxGeometry(HW, 0.004, HD), [M.teal, M.teal, cm, inm, M.teal, M.teal]); c.position.x = HW / 2; c.castShadow = true; c.receiveShadow = true; HB_COVER.add(c); }
const HB_STAMP = decal(0.1, 0.039, STAMP_TEX, { emissive: new THREE.Color(C.mint), emissiveIntensity: 0.5, emissiveMap: STAMP_TEX }); HB_STAMP.rotation.x = -HALF; HB_STAMP.position.set(HW / 2, 0.0024, HD * 0.33); HB_COVER.add(HB_STAMP);
const hbGlow = glowSprite(0.42, 0); stage.add(hbGlow);
const ANS_TEX = canvasTex(400, 280, (k, w, h) => { k.fillStyle = "#F8FAFC"; rr(k, 0, 0, w, h, 26); k.fillStyle = "#7FE7DC"; rr(k, 0, 0, w, 40, 20); k.fillRect(0, 20, w, 20); checkMark(k, 110, 160, 62, "#2A9D8F", 26);
  k.fillStyle = "rgba(15,23,42,0.55)"; rr(k, 200, 110, 160, 16, 8); rr(k, 200, 150, 120, 16, 8); rr(k, 200, 190, 140, 16, 8); });
const ANS = plane(0.1, 0.07, ANS_TEX, { side: THREE.DoubleSide }); ANS.renderOrder = 5; stage.add(ANS);
const ansGlow = glowSprite(0.3, 0); stage.add(ansGlow);

// --- a room of pub tables (instanced): wood tops, two small pints each, a question bubble over each
const PUB_AT = [[-0.52, 0.62], [0.52, 0.62], [-0.6, -0.42], [0.6, -0.42], [0, -0.88], [-0.5, -1.3], [0.5, -1.3]].map(([x, z]) => v3(x, 0, z)); // none further back: their questions would sit behind the caption pill
const PUB_N = PUB_AT.length, PUB_R = 0.22;
const PUB_TOPS = new THREE.InstancedMesh(new THREE.CylinderGeometry(PUB_R, PUB_R, TOP, 48), [M.woodEdge, new THREE.MeshStandardMaterial({ map: WOOD_TEX, roughness: 0.8, emissive: "#FFFFFF", emissiveMap: WOOD_TEX, emissiveIntensity: 0.55 }), M.woodEdge], PUB_N); // lit a little from within so the room reads from the crane
const PUB_ST = new THREE.InstancedMesh(STOUT_G, M.stout, PUB_N * 2), PUB_HD = new THREE.InstancedMesh(HEAD_G, M.cream, PUB_N * 2);
for (const im of [PUB_TOPS, PUB_ST, PUB_HD]) { im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; stage.add(im); }
const Q_TEX = bubbleTex(-1, (k) => glyph(k, "?", 300, 214, 300, "#316879"));
const qBubs = PUB_AT.map(() => { const p = plane(0.16, 0.128, Q_TEX, { depthWrite: false }); p.renderOrder = 7; stage.add(p); return p; });

// --- twin card-index boxes (teal, open top, fact cards standing inside) + flying fact cards
const FACT_TEX = canvasTex(240, 170, (k, w, h) => { k.fillStyle = "#F8FAFC"; rr(k, 0, 0, w, h, 14); k.fillStyle = "#7FE7DC"; k.fillRect(0, 0, w, 26); k.fillStyle = "rgba(15,23,42,0.55)"; rr(k, 20, 52, 150, 12, 6); rr(k, 20, 82, 190, 12, 6); rr(k, 20, 112, 110, 12, 6);
  k.fillStyle = "#316879"; rr(k, 170, 112, 46, 40, 6); });
const IX = 0.075, IY = 0.05, IZ = 0.1;
const idx = [0, 1].map((i) => { const g = new THREE.Group(); stage.add(g); g.add(box(IX, 0.004, IZ, M.teal, 0, 0.002, 0, 0.0015));
  for (const [w, d, x, z] of [[IX, 0.004, 0, IZ / 2 - 0.002], [IX, 0.004, 0, -IZ / 2 + 0.002], [0.004, IZ, IX / 2 - 0.002, 0], [0.004, IZ, -IX / 2 + 0.002, 0]]) g.add(box(w, IY, d, M.teal, x, IY / 2, z, 0.0015));
  g.add(box(IX * 0.6, 0.014, 0.003, M.mint, 0, IY * 0.55, IZ / 2 + 0.001, 0.001)); for (let c = 0; c < 6; c++) g.add(box(IX - 0.012, IY + 0.012 + 0.004 * hash(c, i), 0.0015, c === 2 ? M.mint : M.white, 0, (IY + 0.012) / 2 + 0.003, -IZ / 2 + 0.014 + c * 0.014, 0.0005));
  const gl = glowSprite(0.22, 0); stage.add(gl); g.userData.glow = gl; return g; });
const IDX_POS = [v3(-0.17, TOP, 0.21), v3(0.17, TOP, 0.21)]; // in front of the pints, so both stay in view
const cards = Array.from({ length: 8 }, () => { const p = plane(0.05, 0.035, FACT_TEX, { side: THREE.DoubleSide }); p.renderOrder = 5; stage.add(p); return p; });

// --- copies: a tower of 23 more books stacked on the record book (instanced)
const COPIES = 23;
const COPY = new THREE.InstancedMesh(new THREE.BoxGeometry(HW, HT, HD), [new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 }), M.teal, new THREE.MeshStandardMaterial({ map: COVER_TEX, roughness: 0.5 }), M.teal,
  new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 }), new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 })], COPIES);
COPY.castShadow = true; COPY.receiveShadow = true; COPY.frustumCulled = false; stage.add(COPY);

// --- date chips (dark pill, mint text)
const chipTex = (txt, w = 360) => canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
  k.fillStyle = "#F0FDFA"; k.font = '400 96px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); });
const chips = [["EARLY 1950s", 680, 0.227], ["1954", 360, 0.12], ["BY 1974", 520, 0.173]].map(([y, w, s]) => { const p = plane(s, 0.05, chipTex(y, w)); p.renderOrder = 8; p.material.depthTest = false; stage.add(p); return p; });
