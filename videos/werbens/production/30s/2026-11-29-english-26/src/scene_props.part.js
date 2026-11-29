// ------------------------------------------------------------------ props (illustration): an ORIGINAL map table — a small guidebook
// (teal cover, "1900", car glyph; no Michelin logo, Bibendum, red cover or guide typography), a FREE tag, a three-panel fold-out map,
// a road loop with blank signposts that flip to icons (fuel, garage, food, bed), toy cars, a hero tyre whose tread wears, a spare
// tyre, a road extension to a far restaurant pin with a star. Palette from app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), tyre: mat("#151C2B", { roughness: 0.82, clearcoat: 0.1 }), tread: mat("#1B2436", { roughness: 0.9, clearcoat: 0 }),
  rim: mat(C3.mintw, { roughness: 0.25, clearcoat: 1, metalness: 0.2 }), hub: mat(C3.mint, { roughness: 0.3 }), cover: mat("#24586A", { roughness: 0.55, clearcoat: 0.3 }),
  pages: mat(C3.mintw, { roughness: 0.7 }), car: mat(C3.mint, { roughness: 0.3, clearcoat: 0.8 }), car2: mat("#5CC4B8", { roughness: 0.3, clearcoat: 0.8 }), glass: mat("#0F2A33", { roughness: 0.15, clearcoat: 1 }),
  post: mat("#64748B", { roughness: 0.5 }), road: mat("#5B6B82", { roughness: 0.8, clearcoat: 0, side: THREE.DoubleSide }), plinth: mat(C3.ink, { roughness: 0.4, clearcoat: 0.6 }),
  star: mat(C3.mint, { roughness: 0.25, emissive: C.mint, emissiveIntensity: 0.4 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
// icons (canvas): fuel pump, wrench, fork & knife, bed; blank disc for the unsigned side
function iconTex(kind) { return canvasTex(256, 256, (k, w) => { const c = w / 2; k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(c, c, c * 0.96, 0, Math.PI * 2); k.fill(); k.strokeStyle = "#7FE7DC"; k.lineWidth = 12; k.beginPath(); k.arc(c, c, c * 0.88, 0, Math.PI * 2); k.stroke();
  k.fillStyle = "#0F172A"; k.strokeStyle = "#0F172A"; k.lineWidth = 14; k.lineCap = "round"; k.lineJoin = "round";
  if (kind === "fuel") { k.fillRect(84, 70, 64, 116); k.fillStyle = "#F0FDFA"; k.fillRect(96, 84, 40, 30); k.beginPath(); k.moveTo(148, 96); k.lineTo(172, 112); k.lineTo(172, 160); k.stroke(); }
  else if (kind === "garage") { k.beginPath(); k.moveTo(86, 170); k.lineTo(150, 106); k.stroke(); k.lineWidth = 0; k.beginPath(); k.arc(160, 96, 30, 0, Math.PI * 2); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(168, 88, 14, 0, Math.PI * 2); k.fill(); }
  else if (kind === "food") { for (const x of [94, 108, 122]) { k.beginPath(); k.moveTo(x, 74); k.lineTo(x, 112); k.stroke(); } k.beginPath(); k.moveTo(108, 112); k.lineTo(108, 184); k.stroke(); k.beginPath(); k.moveTo(160, 74); k.quadraticCurveTo(184, 110, 162, 128); k.lineTo(162, 184); k.stroke(); }
  else if (kind === "bed") { k.fillRect(70, 132, 120, 30); k.fillRect(70, 100, 12, 82); k.fillRect(178, 140, 12, 42); k.beginPath(); k.arc(104, 120, 14, 0, Math.PI * 2); k.fill(); k.fillRect(122, 110, 66, 22); } }); }
const BLANK_TEX = canvasTex(256, 256, (k, w) => { const c = w / 2; k.fillStyle = "#C9DCD8"; k.beginPath(); k.arc(c, c, c * 0.96, 0, Math.PI * 2); k.fill(); k.strokeStyle = "#94A3B8"; k.lineWidth = 12; k.beginPath(); k.arc(c, c, c * 0.88, 0, Math.PI * 2); k.stroke(); });
// guidebook: cover (opens on a spine hinge), page block with the four icons, FREE tag
const GB = { x: 0, z: 0.22, W: 0.13, D: 0.19, T: 0.02 };
const COVER_TEX = canvasTex(260, 380, (k, w, h) => { k.fillStyle = "#24586A"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; k.fillRect(0, 70, w, 16); k.fillRect(0, h - 86, w, 16);
  k.fillStyle = "#F0FDFA"; k.font = "700 64px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("1900", w / 2, 150);
  k.fillStyle = "#F0FDFA"; k.beginPath(); k.roundRect(70, 226, 120, 38, 10); k.fill(); k.beginPath(); k.roundRect(98, 206, 64, 28, 8); k.fill(); k.fillStyle = "#24586A"; for (const x of [96, 164]) { k.beginPath(); k.arc(x, 266, 15, 0, Math.PI * 2); k.fill(); } });
const PAGE_TEX = canvasTex(256, 380, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.strokeStyle = "#C9DCD8"; k.lineWidth = 4; for (let y = 40; y < h; y += 26) { k.beginPath(); k.moveTo(24, y); k.lineTo(w - 24, y); k.stroke(); } });
const guide = new THREE.Group(); guide.position.set(GB.x, 0, GB.z); stage.add(guide);
const pageBlock = box(GB.W - 0.006, GB.T - 0.004, GB.D - 0.006, M.pages, 0, (GB.T - 0.004) / 2, 0, 0.002); guide.add(pageBlock);
{ const pt = new THREE.Mesh(new THREE.PlaneGeometry(GB.W - 0.012, GB.D - 0.012), new THREE.MeshStandardMaterial({ map: PAGE_TEX, roughness: 0.8 })); pt.rotation.x = -HALF; pt.position.y = GB.T - 0.0035; guide.add(pt);
  ["fuel", "garage", "food", "bed"].forEach((kd, i) => { const ic = new THREE.Mesh(new THREE.CircleGeometry(0.022, 32), new THREE.MeshBasicMaterial({ map: iconTex(kd), toneMapped: false })); ic.rotation.x = -HALF; ic.position.set((i % 2 ? 0.028 : -0.028), GB.T - 0.003, (i < 2 ? -0.04 : 0.04)); guide.add(ic); }); }
const backCover = box(GB.W, 0.003, GB.D, M.cover, 0, 0.0015, 0, 0.0015); guide.add(backCover);
const coverHinge = new THREE.Group(); coverHinge.position.set(-GB.W / 2, GB.T, 0); guide.add(coverHinge);
{ const cv = box(GB.W, 0.003, GB.D, M.cover, GB.W / 2, 0.0015, 0, 0.0015); coverHinge.add(cv); const face = new THREE.Mesh(new THREE.PlaneGeometry(GB.W - 0.006, GB.D - 0.006), new THREE.MeshStandardMaterial({ map: COVER_TEX, roughness: 0.6, emissive: "#7FE7DC", emissiveIntensity: 0 })); face.rotation.x = -HALF; face.position.set(GB.W / 2, 0.0032, 0); coverHinge.add(face); coverHinge.userData.face = face; }
const tagG = new THREE.Group(); stage.add(tagG);
{ const tt = canvasTex(220, 110, (k, w, h) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(30, 0); k.lineTo(w, 0); k.lineTo(w, h); k.lineTo(30, h); k.lineTo(0, h / 2); k.closePath(); k.fill(); k.fillStyle = "#0B1120"; k.beginPath(); k.arc(26, h / 2, 9, 0, Math.PI * 2); k.fill(); k.fillStyle = "#0F172A"; k.font = "700 54px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("FREE", 128, h / 2 + 3); });
  const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.03), new THREE.MeshBasicMaterial({ map: tt, transparent: true, toneMapped: false, side: THREE.DoubleSide })); tg.rotation.x = -HALF; tagG.add(tg); }
// fold-out map: three panels hinged (axis x) in an accordion from the guide's back edge, extending away from the camera (portrait)
const PW = 0.42, PD = 0.26, MAP_Z0 = GB.z - GB.D / 2 - 0.006;
const MAP_TEX = canvasTex(900, 1536, (k, w, h) => { k.fillStyle = "#14303A"; k.fillRect(0, 0, w, h); const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  k.fillStyle = "#1A3B47"; for (let i = 0; i < 14; i++) { k.beginPath(); const cx = rnd() * w, cy = rnd() * h, r = 90 + rnd() * 160; for (let a = 0; a < 14; a++) { const an = (a / 14) * Math.PI * 2, rr = r * (0.75 + 0.4 * rnd()); k.lineTo(cx + rr * Math.cos(an), cy + rr * Math.sin(an)); } k.closePath(); k.fill(); }
  k.strokeStyle = "rgba(127,231,220,0.10)"; k.lineWidth = 4; for (let i = 0; i < 7; i++) { k.beginPath(); k.moveTo(rnd() * w, 0); k.bezierCurveTo(rnd() * w, h * 0.33, rnd() * w, h * 0.66, rnd() * w, h); k.stroke(); }
  k.strokeStyle = "rgba(240,253,250,0.06)"; k.lineWidth = 2; for (let x = 0; x < w; x += 100) { k.beginPath(); k.moveTo(x, 0); k.lineTo(x, h); k.stroke(); } for (let y = 0; y < h; y += 100) { k.beginPath(); k.moveTo(0, y); k.lineTo(w, y); k.stroke(); }
  k.strokeStyle = "rgba(127,231,220,0.35)"; k.lineWidth = 6; k.strokeRect(6, 6, w - 12, h - 12); });
function mapPanel(i) { const g = new THREE.Group(); const t = MAP_TEX.clone(); t.repeat.set(1, 1 / 3); t.offset.set(0, i / 3); t.needsUpdate = true;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })); top.rotation.x = -HALF; top.position.set(0, 0.0021, -PD / 2); top.receiveShadow = true; g.add(top);
  const bot = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), new THREE.MeshStandardMaterial({ color: "#C9DCD8", roughness: 0.9 })); bot.rotation.x = HALF; bot.position.set(0, 0.0019, -PD / 2); g.add(bot); return g; }
const hinge0 = new THREE.Group(); hinge0.position.set(GB.x, 0, MAP_Z0); stage.add(hinge0); hinge0.add(mapPanel(0));
const hinge1 = new THREE.Group(); hinge1.position.set(0, 0, -PD); hinge0.add(hinge1); hinge1.add(mapPanel(1));
const hinge2 = new THREE.Group(); hinge2.position.set(0, 0, -PD); hinge1.add(hinge2); hinge2.add(mapPanel(2));
// road loop on the flat map (world coords; map spans x ±PW/2, z MAP_Z0 … MAP_Z0 − 3·PD); u = depth 0…1, v = across −1…1
const MZ = (u) => MAP_Z0 - u * 3 * PD, MX = (v) => GB.x + v * PW * 0.45;
const LOOP = new THREE.CatmullRomCurve3([[0.07, -0.5], [0.22, -0.78], [0.45, -0.55], [0.7, -0.75], [0.9, -0.25], [0.86, 0.5], [0.62, 0.75], [0.38, 0.5], [0.15, 0.7], [0.05, 0.1]].map(([u, v]) => new THREE.Vector3(MX(v), 0.0045, MZ(u))), true, "catmullrom", 0.5);
const ROAD_N = 260, ROAD_W = 0.022;
function ribbon(curve, n, w, closed) { const pos = new Float32Array((n + 1) * 2 * 3), idx = []; for (let i = 0; i <= n; i++) { const u = i / n, p = curve.getPointAt(closed ? u % 1 : u), tn = curve.getTangentAt(closed ? u % 1 : Math.min(u, 0.999)), nx = -tn.z, nz = tn.x, l = Math.hypot(nx, nz) || 1;
    pos.set([p.x + (nx / l) * w / 2, p.y, p.z + (nz / l) * w / 2, p.x - (nx / l) * w / 2, p.y, p.z - (nz / l) * w / 2], i * 6); if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
const roadMesh = new THREE.Mesh(ribbon(LOOP, ROAD_N, ROAD_W, true), M.road); roadMesh.receiveShadow = true; stage.add(roadMesh);
const laneMat = new THREE.MeshBasicMaterial({ color: "#7FE7DC", transparent: true, opacity: 0.85, toneMapped: false, side: THREE.DoubleSide }); const lane = new THREE.Mesh(ribbon(LOOP, ROAD_N, 0.0025, true), laneMat); lane.position.y = 0.0004; stage.add(lane);
// signposts (blank → icon) at loop positions where the car passes on each word
const POST_U = [0.2, 0.45, 0.58, 0.82], POST_KIND = ["fuel", "garage", "food", "bed"];
const POSTS = POST_U.map((u, i) => { const p = LOOP.getPointAt(u), tn = LOOP.getTangentAt(u), side = i % 2 ? 1 : -1, off = new THREE.Vector3(-tn.z, 0, tn.x).normalize().multiplyScalar(0.03 * side);
  const g = new THREE.Group(); g.position.copy(p).add(off).setY(0); stage.add(g); g.add(cyl(0.0018, 0.0018, 0.05, M.post, 0, 0.025, 0, 8), cyl(0.006, 0.007, 0.002, M.ink, 0, 0.001, 0));
  const disc = new THREE.Group(); disc.position.y = 0.062; g.add(disc); const front = new THREE.Mesh(new THREE.CircleGeometry(0.014, 32), new THREE.MeshBasicMaterial({ map: iconTex(POST_KIND[i]), toneMapped: false })); front.position.z = 0.0006; disc.add(front);
  const back = new THREE.Mesh(new THREE.CircleGeometry(0.014, 32), new THREE.MeshBasicMaterial({ map: BLANK_TEX, toneMapped: false })); back.rotation.y = Math.PI; back.position.z = -0.0006; disc.add(back);
  g.userData = { disc, u }; return g; });
// toy cars
function makeCar(m) { const g = new THREE.Group(); g.add(box(0.07, 0.016, 0.034, m, 0, 0.013, 0, 0.005), box(0.034, 0.014, 0.028, M.glass, -0.004, 0.027, 0, 0.004));
  for (const [x, z] of [[-0.022, -0.017], [0.022, -0.017], [-0.022, 0.017], [0.022, 0.017]]) { const w = cyl(0.0075, 0.0075, 0.006, M.ink, x, 0.0075, z, 16); w.rotation.x = HALF; g.add(w); } return g; }
const CARS = [makeCar(M.car), makeCar(M.car2), makeCar(M.car2)]; CARS.forEach((c) => stage.add(c));
// trip trail: glowing dots along the loop that brighten with each pass
const TRAIL_N = 200, trailGeo = new THREE.BufferGeometry(); { const p = new Float32Array(TRAIL_N * 3); for (let i = 0; i < TRAIL_N; i++) { const q = LOOP.getPointAt(i / TRAIL_N); p.set([q.x, 0.006, q.z], i * 3); } trailGeo.setAttribute("position", new THREE.BufferAttribute(p, 3)); trailGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(TRAIL_N * 3), 3)); }
const trail = new THREE.Points(trailGeo, new THREE.PointsMaterial({ size: 0.012, map: GLOW_TEX, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); trail.renderOrder = 4; stage.add(trail);
// far restaurant with a star, and the road extension to it (off the map, across the table)
let EXT_U = 0; { let zMin = 9; for (let i = 0; i < 200; i++) { const q = LOOP.getPointAt(i / 200); if (q.z < zMin) { zMin = q.z; EXT_U = i / 200; } } } // the loop's far point
const EXT_FROM = LOOP.getPointAt(EXT_U), STAR_AT = new THREE.Vector3(GB.x + 0.12, 0, MAP_Z0 - 3 * PD - 0.36);
const EXT = new THREE.CatmullRomCurve3([EXT_FROM, new THREE.Vector3(EXT_FROM.x + 0.01, 0.0045, EXT_FROM.z - 0.1), new THREE.Vector3(STAR_AT.x - 0.06, 0.0045, STAR_AT.z + 0.16), new THREE.Vector3(STAR_AT.x - 0.02, 0.0045, STAR_AT.z + 0.04)]);
const EXT_N = 120, extMesh = new THREE.Mesh(ribbon(EXT, EXT_N, ROAD_W, false), M.road); extMesh.receiveShadow = true; stage.add(extMesh);
const extLane = new THREE.Mesh(ribbon(EXT, EXT_N, 0.0025, false), laneMat); extLane.position.y = 0.0004; stage.add(extLane);
const starPin = new THREE.Group(); starPin.position.copy(STAR_AT); stage.add(starPin);
{ starPin.add(cyl(0.0022, 0.0022, 0.07, M.post, 0, 0.035, 0, 8), cyl(0.009, 0.01, 0.003, M.ink, 0, 0.0015, 0)); const d = new THREE.Mesh(new THREE.CircleGeometry(0.02, 32), new THREE.MeshBasicMaterial({ map: iconTex("food"), toneMapped: false })); d.position.set(0, 0.09, 0.001); starPin.add(d);
  const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.011 : 0.026, a = HALF + (i * Math.PI) / 5; if (i === 0) sh.moveTo(r * Math.cos(a), r * Math.sin(a)); else sh.lineTo(r * Math.cos(a), r * Math.sin(a)); } sh.closePath();
  const star = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 2 }), M.star); star.position.set(0, 0.142, -0.003); star.castShadow = true; starPin.add(star); starPin.userData.star = star; }
const starGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); starGlow.scale.setScalar(0.16); starGlow.position.copy(STAR_AT).setY(0.145); starGlow.renderOrder = 6; stage.add(starGlow);
// tyres: hero (wears) and spare (rolls in); axis along z (sidewall to camera), rolls along x
const TY_R = 0.105, TY_TUBE = 0.034, TREAD_N = 40;
function makeTyre() { const g = new THREE.Group(), spin = new THREE.Group(); g.add(spin);
  const body = new THREE.Mesh(new THREE.TorusGeometry(TY_R, TY_TUBE, 24, 72), M.tyre); body.castShadow = true; spin.add(body);
  const rim = cyl(0.068, 0.068, 0.05, M.rim, 0, 0, 0, 40); rim.rotation.x = HALF; spin.add(rim); const hub = cyl(0.02, 0.02, 0.056, M.hub, 0, 0, 0, 24); hub.rotation.x = HALF; spin.add(hub);
  for (let k = 0; k < 6; k++) { const s = box(0.052, 0.008, 0.05, M.rim, 0, 0, 0, 0.002); s.rotation.z = (k / 6) * Math.PI; spin.add(s); }
  const blocks = []; for (let i = 0; i < TREAD_N; i++) { const a = (i / TREAD_N) * Math.PI * 2, piv = new THREE.Group(); piv.rotation.z = a; spin.add(piv); const b = box(0.011, 0.02, 0.05, M.tread, 0, TY_R + TY_TUBE + 0.002, 0, 0.002); b.castShadow = true; piv.add(b); blocks.push(b); }
  g.userData = { spin, blocks }; return g; }
const TYRE_AT = new THREE.Vector3(0.3, TY_R + TY_TUBE + 0.012 + 0.012 + 0.002, 0.27); // beside the guide, in front of the map; tread clears the plinth
const tyre = makeTyre(); tyre.position.copy(TYRE_AT); stage.add(tyre); const spare = makeTyre(); stage.add(spare);
const tyreSh = contactShadow(), spareSh = contactShadow();
const plinth = box(0.24, 0.012, 0.16, M.plinth, TYRE_AT.x, 0.006, TYRE_AT.z, 0.004); stage.add(plinth);
