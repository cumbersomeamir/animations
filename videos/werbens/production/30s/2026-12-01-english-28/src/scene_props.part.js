// ------------------------------------------------------------------ props (illustration): an ORIGINAL Black Friday shopping street at
// night — six lit generic shopfronts with SALE / % OFF / DEALS signs and queues of shopper pawns, one shuttered store (no name, no logo)
// with a CLOSED sign whose back shows a mountain, a panel of 143 store icons, staff pawns and a back-door trail up a low-poly mountain
// range, a date rail on the road (OCT 26 → NOV 27), press pawns with cameras and microphones, generic news cards, people and plan
// bubbles on the mountain, a #OptOutside trail sign. No REI logo, colours, typefaces, photos or store design. Palette: app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), walk: mat("#16233A", { roughness: 0.8, clearcoat: 0.1 }), metal: mat("#64748B", { roughness: 0.35, metalness: 0.3 }),
  dark: mat("#1B2638", { roughness: 0.45 }), closedBody: mat("#1E3A4A", { roughness: 0.55, clearcoat: 0.3 }), shutter: mat("#3B4C60", { roughness: 0.5, metalness: 0.2 }),
  pawnMint: mat(C3.mint, { roughness: 0.35 }), pawnTeal: mat(C3.teal, { roughness: 0.4 }), pawnWhite: mat(C3.mintw, { roughness: 0.45 }), pawnSlate: mat("#7C8BA1", { roughness: 0.45 }),
  mount: mat("#22344A", { roughness: 0.85, clearcoat: 0, flatShading: true }), snow: mat("#CFE9E5", { roughness: 0.7, flatShading: true }), wood: mat("#5B6B82", { roughness: 0.7 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const basic = (map, o = {}) => new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o });
function makePawn(m, s = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.014 * s, 0.026 * s, 5, 12), m); b.position.y = 0.027 * s; b.castShadow = true; g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.012 * s, 16, 10), m); hd.position.y = 0.064 * s; hd.castShadow = true; g.add(hd); g.userData.head = hd; return g; }
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const textTex = (w, h, txt, { bg = "#0F172A", fg = "#7FE7DC", px = 120, border = null, icon = null } = {}) => canvasTex(w, h, (k) => {
  k.fillStyle = bg; k.fillRect(0, 0, w, h); if (border) { k.strokeStyle = border; k.lineWidth = h * 0.08; k.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08); }
  if (icon) icon(k, w, h); if (txt) { let s = px; k.font = `700 ${s}px SG`; while (k.measureText(txt).width > w * 0.84 && s > 10) { s -= 2; k.font = `700 ${s}px SG`; }
    k.fillStyle = fg; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, w / 2, h / 2 + h * 0.04); } });
function mountainIcon(k, cx, cy, s, col = "#0F172A") { k.fillStyle = col; k.beginPath(); k.moveTo(cx - s, cy + s * 0.6); k.lineTo(cx - s * 0.25, cy - s * 0.55); k.lineTo(cx + s * 0.1, cy - s * 0.05); k.lineTo(cx + s * 0.4, cy - s * 0.35); k.lineTo(cx + s, cy + s * 0.6); k.closePath(); k.fill(); }

// --- street: sidewalk, kerb, road markings
stage.add(box(1.7, 0.012, 0.13, M.walk, 0, 0.006, -0.135, 0.003));
for (let i = -6; i <= 6; i++) stage.add(box(0.06, 0.002, 0.008, mat("#2A3B55", { roughness: 0.8 }), i * 0.13, 0.001, 0.2, 0.001));
// --- shopfronts: x positions; index 3 = the shuttered store
const SX = [-0.66, -0.44, -0.22, 0, 0.22, 0.44, 0.66], SH = [0.22, 0.26, 0.21, 0.25, 0.21, 0.27, 0.23], FRONT = -0.2, SD = 0.13, SW_ = 0.2;
const SIGNS = ["SALE", "50% OFF", "DEALS", null, "SALE", "70% OFF", "DEALS"];
const BODY = ["#2A4A5C", "#33465E", "#2B5466", null, "#34495F", "#2A4A5C", "#304C62"];
const shops = [], saleMats = [], windowMats = [];
SX.forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, 0, FRONT - SD / 2); stage.add(g); const h = SH[i], closed = i === 3;
  g.add(box(SW_, h, SD, closed ? M.closedBody : mat(BODY[i], { roughness: 0.55, clearcoat: 0.3 }), 0, h / 2, 0, 0.004));
  g.add(box(SW_ + 0.012, 0.012, SD + 0.012, M.ink, 0, h + 0.006, 0, 0.003)); // roof trim
  // awning
  const aw = box(SW_ - 0.01, 0.006, 0.045, closed ? mat("#2A6273", { roughness: 0.5 }) : mat(i % 2 ? C3.teal : C3.mint, { roughness: 0.45 }), 0, 0.158, SD / 2 + 0.02, 0.002); aw.rotation.x = 0.35; g.add(aw);
  if (!closed) { // lit window + open door (glow), SALE sign
    const wm = new THREE.MeshBasicMaterial({ color: "#E9FFFB", toneMapped: false }); windowMats.push(wm);
    const win1 = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.085), wm); win1.position.set(-0.045, 0.085, SD / 2 + 0.0015); g.add(win1);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.11), wm); door.position.set(0.055, 0.056, SD / 2 + 0.0015); g.add(door);
    const st = textTex(256, 96, SIGNS[i], { bg: "#0B1120", fg: "#7FE7DC", px: 64, border: "#7FE7DC" }); const sm = basic(st); saleMats.push(sm);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.056), sm); sg.position.set(0, h - 0.04, SD / 2 + 0.002); g.add(sg);
    const gl = glowSprite(0.22, 0.35); gl.position.set(0, 0.05, SD / 2 + 0.08); g.add(gl); g.userData.glow = gl; }
  shops.push(g); });
const closedShop = shops[3];
// shuttered store: roll-down shutter over window + door, dark window band, CLOSED sign (back: mountain) hanging under the awning
const SHUT_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#3B4C60"; k.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { k.fillStyle = "#2C3A4C"; k.fillRect(0, y, w, 5); k.fillStyle = "#4A5D74"; k.fillRect(0, y + 6, w, 2); } });
const shutter = new THREE.Mesh(new THREE.PlaneGeometry(SW_ - 0.03, 0.135), new THREE.MeshStandardMaterial({ map: SHUT_TEX, roughness: 0.55, metalness: 0.2 })); shutter.position.set(0, 0.0675, SD / 2 + 0.002); closedShop.add(shutter);
closedShop.add(box(SW_ - 0.02, 0.014, 0.02, M.ink, 0, 0.142, SD / 2 + 0.006, 0.003)); // shutter box
const CLOSED_TEX = textTex(256, 128, "CLOSED", { bg: "#F0FDFA", fg: "#0F172A", px: 84, border: "#316879" });
const WHY_TEX = canvasTex(256, 128, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.strokeStyle = "#316879"; k.lineWidth = 10; k.strokeRect(5, 5, w - 10, h - 10); mountainIcon(k, w / 2, h / 2 + 4, 52, "#316879"); k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(w / 2 + 50, h / 2 - 22, 12, 0, Math.PI * 2); k.fill(); });
const signG = new THREE.Group(); signG.position.set(0, 0.125, SD / 2 + 0.035); closedShop.add(signG);
for (const dx of [-0.03, 0.03]) { const c = cyl(0.0008, 0.0008, 0.03, M.metal, dx, 0.015, 0, 6); signG.add(c); }
const signBody = new THREE.Group(); signBody.position.y = -0.012; signG.add(signBody);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(0.088, 0.044), new THREE.MeshBasicMaterial({ map: CLOSED_TEX, toneMapped: false })); f.position.z = 0.0012; signBody.add(f);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(0.088, 0.044), new THREE.MeshBasicMaterial({ map: WHY_TEX, toneMapped: false })); b.rotation.y = Math.PI; b.position.z = -0.0012; signBody.add(b);
  signBody.add(box(0.09, 0.046, 0.0018, M.ink, 0, 0, 0, 0.001)); }
// spotlight on the closed door
const spotMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const spotCone = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.42, 40, 1, true), spotMat); spotCone.position.set(0, 0.23, FRONT + 0.06); stage.add(spotCone);
const spotPool = glowSprite(0.3, 0); spotPool.position.set(0, 0.01, FRONT + 0.05); stage.add(spotPool);
// queues in front of each open store
const queues = []; SX.forEach((x, i) => { if (i === 3) return; for (let q = 0; q < 5; q++) { const p = makePawn([M.pawnSlate, M.pawnWhite, M.pawnTeal][(i + q) % 3], 0.95); const base = v3(x + 0.055 + (q % 2 ? 0.006 : -0.006), 0.012, FRONT + 0.03 + q * 0.03); p.position.copy(base); p.userData.base = base; p.userData.k = q; stage.add(p); queues.push(p); } });

// --- 143-store panel (floats above the street): 13 × 11 store icons, lights go out in a wave
const PANEL = new THREE.Group(); PANEL.position.set(0, 0.46, FRONT - 0.02); stage.add(PANEL);
PANEL.add(box(0.37, 0.31, 0.008, mat("#0F1B2E", { roughness: 0.6, transparent: true, opacity: 0.9 }), 0, 0, -0.006, 0.006));
const NSTORE = 143, storeIcons = new THREE.InstancedMesh(new THREE.BoxGeometry(0.018, 0.016, 0.006), new THREE.MeshBasicMaterial({ toneMapped: false }), NSTORE); PANEL.add(storeIcons);
const roofIcons = new THREE.InstancedMesh(new THREE.ConeGeometry(0.0135, 0.008, 4), new THREE.MeshBasicMaterial({ color: "#316879", toneMapped: false }), NSTORE); PANEL.add(roofIcons);
const iconPos = (j) => v3((j % 13 - 6) * 0.026, (5 - Math.floor(j / 13)) * 0.026 - 0.002, 0.002);
const ICON_ON = new THREE.Color("#E9FFFB"), ICON_OFF = new THREE.Color("#1C2B40"), tmpCol = new THREE.Color();

// --- staff (leave by the back door, walk up the trail) and the trail up the mountain
const MT = [{ x: -0.55, z: -1.15, r: 0.42, h: 0.42 }, { x: 0.12, z: -1.1, r: 0.5, h: 0.55 }, { x: 0.72, z: -1.15, r: 0.4, h: 0.4 }, { x: -0.15, z: -1.6, r: 0.6, h: 0.5 }];
const range = new THREE.Group(); stage.add(range); // rises out of the ground on "go outside" (frame 0 keeps the sky clear for the headline)
MT.forEach((m) => { const c = new THREE.Mesh(new THREE.ConeGeometry(m.r, m.h, 7, 1), M.mount); c.position.set(m.x, m.h / 2, m.z); c.receiveShadow = true; range.add(c);
  const s = new THREE.Mesh(new THREE.ConeGeometry(m.r * 0.28, m.h * 0.28, 7, 1), M.snow); s.position.set(m.x, m.h - m.h * 0.14 + 0.001, m.z); range.add(s); });
const MAIN = MT[1], slopeY = (x, z) => { const d = Math.hypot(x - MAIN.x, z - MAIN.z); return Math.max(0, MAIN.h * (1 - d / MAIN.r)); };
const TRAIL_PTS = []; { const a0 = v3(0.0, 0, FRONT - SD - 0.01); const g = [a0, v3(0.06, 0, -0.45), v3(-0.03, 0, -0.55)];
  for (const p of g) TRAIL_PTS.push(p.clone()); for (let k = 1; k <= 7; k++) { const ang = -HALF - 0.25 + k * 0.42, d = MAIN.r * (1 - k * 0.11); const x = MAIN.x + d * Math.cos(ang) * 0.9, z = MAIN.z - d * Math.sin(ang) * 0.9; TRAIL_PTS.push(v3(x, 0, z)); }
  TRAIL_PTS.forEach((p) => (p.y = slopeY(p.x, p.z) + 0.006)); }
const TRAIL = new THREE.CatmullRomCurve3(TRAIL_PTS, false, "catmullrom", 0.5), TRAIL_SEG = 220;
const trailMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.9 });
const trailTube = new THREE.Mesh(new THREE.TubeGeometry(TRAIL, TRAIL_SEG, 0.0042, 8, false), trailMat); trailTube.renderOrder = 2; stage.add(trailTube);
const staff = [0, 1, 2, 3].map((i) => { const p = makePawn(M.pawnMint, 1.05); stage.add(p); return p; });
const COIN_TEX = canvasTex(128, 128, (k, w) => { const c = w / 2; k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(c, c, c * 0.92, 0, Math.PI * 2); k.fill(); k.strokeStyle = "#316879"; k.lineWidth = 10; k.beginPath(); k.arc(c, c, c * 0.72, 0, Math.PI * 2); k.stroke(); k.fillStyle = "#316879"; k.font = "700 70px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("$", c, c + 4); });
const coins = staff.map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: COIN_TEX, transparent: true, depthWrite: false })); s.scale.setScalar(0.03); s.renderOrder = 7; stage.add(s); return s; });
// trail sign at the trailhead
const TAG_TEX = textTex(512, 128, "#OptOutside", { bg: "#0F172A", fg: "#7FE7DC", px: 92, border: "#316879" });
const tagSign = new THREE.Group(); tagSign.position.set(0.11, 0, -0.6); tagSign.rotation.y = -0.2; range.add(tagSign); // rises with the range (keeps frame 0 clean)
tagSign.add(cyl(0.004, 0.004, 0.17, M.wood, 0, 0.085, 0, 8)); const tagMat = new THREE.MeshBasicMaterial({ map: TAG_TEX, toneMapped: false, color: "#6B7C8C" });
{ tagSign.add(box(0.15, 0.042, 0.006, M.wood, 0, 0.17, 0, 0.002)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.144, 0.036), tagMat); f.position.set(0, 0.17, 0.0035); tagSign.add(f); }
const tagGlow = glowSprite(0.22, 0); tagGlow.position.set(0.11, 0.17, -0.59); stage.add(tagGlow);

// --- date rail on the road: OCT 26 → NOV 27 (32 day ticks); news cards stack over OCT 27
const RL = { z0: 0.36, z1: 0.0, x: 0, n: 32 }, tickZ = (i) => RL.z0 + ((RL.z1 - RL.z0) * i) / RL.n; // runs from the viewer (OCT 26) to the closed door (NOV 27)
const railG = new THREE.Group(); stage.add(railG);
railG.add(box(0.026, 0.004, RL.z0 - RL.z1 + 0.02, M.ink, RL.x, 0.002, (RL.z0 + RL.z1) / 2, 0.002));
const railFillMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false }); const railFill = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.0045, 1), railFillMat); railFill.position.set(RL.x, 0.0035, RL.z0); railG.add(railFill);
const ticks = []; for (let i = 0; i <= RL.n; i++) { const t = box(0.02, 0.006, 0.003, mat("#64748B", { roughness: 0.5 }), RL.x, 0.004, tickZ(i), 0.001); railG.add(t); ticks.push(t); }
const DATE_TEX = (mon, day, icon) => canvasTex(256, 200, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.fillStyle = "#316879"; k.fillRect(0, 0, w, 56); k.fillStyle = "#F0FDFA"; k.font = "700 44px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(mon, w / 2, 30);
  k.fillStyle = "#0F172A"; k.font = "700 96px SG"; k.fillText(day, w / 2 - (icon ? 28 : 0), 128); if (icon) icon(k, w, h); });
const MEGA = (k, w) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(184, 110); k.lineTo(232, 88); k.lineTo(232, 168); k.lineTo(184, 146); k.closePath(); k.fill(); k.fillRect(170, 110, 16, 36); };
const DOORI = (k) => { k.fillStyle = "#3B4C60"; k.fillRect(186, 86, 46, 78); k.fillStyle = "#7FE7DC"; for (let y = 92; y < 160; y += 12) k.fillRect(190, y, 38, 4); };
const dateCard = (tex, z) => { const g = new THREE.Group(); g.position.set(RL.x, 0, z); railG.add(g); g.add(box(0.094, 0.074, 0.005, M.ink, 0, 0.042, -0.002, 0.003)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.07), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); f.position.set(0, 0.042, 0.001); g.add(f); g.rotation.x = -0.25; return g; };
const octCard = dateCard(DATE_TEX("OCT", "26", MEGA), RL.z0 + 0.03), novCard = dateCard(DATE_TEX("NOV", "27", DOORI), RL.z1 - 0.01);
const railMarker = glowSprite(0.05, 0); stage.add(railMarker);
const NEWS_TEX = [0, 1, 2, 3, 4].map((v) => canvasTex(200, 150, (k, w, h) => { const tv = v % 2 === 1; k.fillStyle = tv ? "#0F172A" : "#F0FDFA"; k.fillRect(0, 0, w, h);
  k.fillStyle = tv ? "#7FE7DC" : "#0F172A"; k.fillRect(14, 12, w - 28, 14); k.fillStyle = "#3B4C60"; k.fillRect(14, 36, 70, 96); k.fillStyle = "#7FE7DC"; for (let y = 42; y < 128; y += 12) k.fillRect(18, y, 62, 4);
  k.fillStyle = tv ? "#5B6B82" : "#94A3B8"; for (let r = 0; r < 6; r++) k.fillRect(96, 40 + r * 15, 90 - ((r * 17) % 30), 7); }));
const newsCards = NEWS_TEX.map((map, i) => { const g = new THREE.Group(); stage.add(g); g.add(box(0.074, 0.056, 0.003, M.ink, 0, 0, -0.0018, 0.002)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.052), new THREE.MeshBasicMaterial({ map, toneMapped: false })); g.add(f); return g; });

// --- press pawns with cameras / microphones (arrive from both sides, face the closed store)
const press = [0, 1, 2, 3, 4, 5].map((i) => { const p = makePawn([M.pawnWhite, M.pawnSlate][i % 2], 1.0); stage.add(p);
  if (i % 2 === 0) { p.add(box(0.022, 0.016, 0.02, M.dark, 0.008, 0.06, -0.02, 0.003)); const l = cyl(0.005, 0.006, 0.01, M.ink, 0.008, 0.06, -0.034, 12); l.rotation.x = HALF; p.add(l); }
  else { const m = cyl(0.0015, 0.0015, 0.04, M.metal, 0.012, 0.05, -0.016, 6); m.rotation.x = 0.9; p.add(m); p.add(new THREE.Mesh(new THREE.SphereGeometry(0.005, 10, 8), M.dark).translateX(0.012).translateY(0.064).translateZ(-0.03)); }
  const fl = glowSprite(0.05, 0); fl.position.set(0.008, 0.06, -0.04); p.add(fl); p.userData.flash = fl;
  const side = i % 2 ? 1 : -1, slot = Math.floor(i / 2); p.userData.from = v3(side * 0.75, 0.012, 0.02 + slot * 0.04); p.userData.to = v3(side * (0.075 + slot * 0.05), 0.012, -0.02 + slot * 0.045); return p; });

// --- people on the mountain + plan bubbles
const NPEOPLE = 48, people = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.014, 0.026, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.4 }), NPEOPLE); stage.add(people);
const PEOPLE_COL = [C3.mint, C3.mintw, "#7C8BA1", C3.teal].map((c) => new THREE.Color(c)); const peoplePos = [];
for (let i = 0; i < NPEOPLE; i++) { const u = 0.18 + 0.8 * ((i * 0.618034) % 1), p = TRAIL.getPointAt(Math.min(0.999, u)); const off = v3(0.06 * Math.sin(i * 2.3), 0, 0.06 * Math.cos(i * 1.7)); const q = p.clone().add(off); q.y = (u > 0.3 ? slopeY(q.x, q.z) : 0) + 0.027; peoplePos.push({ p: q, u }); people.setColorAt(i, PEOPLE_COL[i % 4]); }
const PLAN_ICONS = [(k, c) => { k.beginPath(); k.moveTo(c - 34, c + 26); k.lineTo(c, c - 30); k.lineTo(c + 34, c + 26); k.closePath(); k.fill(); }, // tent
  (k, c) => { k.lineWidth = 9; k.beginPath(); k.arc(c - 22, c + 12, 16, 0, Math.PI * 2); k.stroke(); k.beginPath(); k.arc(c + 22, c + 12, 16, 0, Math.PI * 2); k.stroke(); k.beginPath(); k.moveTo(c - 22, c + 12); k.lineTo(c - 4, c - 16); k.lineTo(c + 22, c + 12); k.stroke(); }, // bike
  (k, c) => mountainIcon(k, c, c + 4, 38, "#0F172A"), // hike
  (k, c) => { k.lineWidth = 9; k.beginPath(); k.moveTo(c - 36, c + 10); k.quadraticCurveTo(c, c + 34, c + 36, c + 10); k.stroke(); k.beginPath(); k.moveTo(c - 10, c - 26); k.lineTo(c - 10, c + 14); k.stroke(); k.beginPath(); k.moveTo(c - 10, c - 26); k.lineTo(c + 18, c - 2); k.lineTo(c - 10, c - 2); k.fill(); }, // boat
  (k, c) => { k.beginPath(); k.arc(c, c - 6, 18, 0, Math.PI * 2); k.fill(); for (let r = 0; r < 8; r++) { const a = (r / 8) * Math.PI * 2; k.fillRect(c + 28 * Math.cos(a) - 3, c - 6 + 28 * Math.sin(a) - 3, 6, 6); } }]; // sun
const bubbles = PLAN_ICONS.map((fn, i) => { const tex = canvasTex(128, 128, (k, w) => { const c = w / 2; k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(c, c - 6, c * 0.82, 0, Math.PI * 2); k.fill(); k.beginPath(); k.moveTo(c - 12, c + 40); k.lineTo(c, c + 62); k.lineTo(c + 12, c + 40); k.fill(); k.fillStyle = "#316879"; k.strokeStyle = "#316879"; k.save(); k.translate(0, -6); fn(k, c); k.restore(); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); s.scale.setScalar(0.05); s.renderOrder = 7; stage.add(s); s.userData.at = peoplePos[[3, 9, 15, 22, 30][i]].p.clone().add(v3(0, 0.045, 0)); return s; });
