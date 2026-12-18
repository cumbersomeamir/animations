// ------------------------------------------------------------------ props (illustration): an ORIGINAL column from a small ground station
// up to a balloon capsule above a generic Earth — a generic capsule (rounded shell, open door, a step, a boom camera), a generic
// high-altitude balloon and its lines, a suited figure with a helmet and a dark visor (no face, no likeness of a real person), a generic
// parachute; a generic outside-broadcast van with a dish, a camera on a tripod, a wall of 50 small TVs, three date tiles; phones and chat
// bubbles; a plain drink can (no logo, no text). No Red Bull logo, can design, capsule livery or suit markings: the name appears only as
// text in a label. Palette: app.werbens.com (navy / teal / mint / white; amber accent; slate).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
{ const floor = scene.children.find((o) => o.isMesh); if (floor) floor.visible = false; } // the studio floor gives way to the Earth
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.5, clearcoat: 0.3 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), tealD: mat("#1F4C5A", { roughness: 0.42 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.4, clearcoat: 0.6 }),
  whiteB: mat("#DCEBEA", { roughness: 0.4, clearcoat: 0.6 }), amber: mat("#E8920B", { roughness: 0.45, clearcoat: 0.5 }),
  suit: mat("#EAF4F2", { roughness: 0.62, clearcoat: 0.15 }), visor: mat("#0A1322", { roughness: 0.06, clearcoat: 1, metalness: 0.4 }),
  shell: mat("#E4EFEE", { roughness: 0.35, clearcoat: 0.8 }), metal: new THREE.MeshPhysicalMaterial({ color: "#B9C6CE", metalness: 0.7, roughness: 0.3, clearcoat: 0.5 }),
  line: new THREE.MeshBasicMaterial({ color: "#8FA3AE" }) };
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
const rod = (a, b, r, m) => { const d = b.clone().sub(a), L = d.length(), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 6), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return o; };
const wrapDraw = (k, w, h, f) => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { k.save(); k.translate(dx, dy); f(); k.restore(); } };

// --- the Earth: a very large sphere under the station (radius 200, so the horizon dips more the higher the camera rides), unlit, with
// generic land and cloud patches (no real map); a thin glow band along the horizon (placed per frame at the limb); a few stars
const R_E = 200;
const EARTH_TEX = canvasTex(1024, 512, (k, w, h) => { k.fillStyle = "#0D2233"; k.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { const x = hash(i, 1) * w, y = hash(i, 2) * h, r = 26 + 70 * hash(i, 3);
    wrapDraw(k, w, h, () => { const g = k.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(40,92,102,0.85)"); g.addColorStop(0.7, "rgba(36,82,94,0.5)"); g.addColorStop(1, "rgba(36,82,94,0)"); k.fillStyle = g; k.beginPath(); k.arc(x, y, r, 0, 2 * Math.PI); k.fill(); }); }
  for (let i = 0; i < 110; i++) { const x = hash(i, 4) * w, y = hash(i, 5) * h, rx = 24 + 80 * hash(i, 6), ry = 3 + 9 * hash(i, 7), a = (hash(i, 9) - 0.5) * 0.5, o = 0.07 + 0.16 * hash(i, 8);
    wrapDraw(k, w, h, () => { k.fillStyle = `rgba(226,242,242,${o.toFixed(3)})`; k.beginPath(); k.ellipse(x, y, rx, ry, a, 0, 2 * Math.PI); k.fill(); }); } });
EARTH_TEX.wrapS = EARTH_TEX.wrapT = THREE.RepeatWrapping; EARTH_TEX.repeat.set(72, 36);
const earthMat = new THREE.MeshBasicMaterial({ map: EARTH_TEX, color: "#A9BEC1" });
const earth = new THREE.Mesh(new THREE.SphereGeometry(R_E, 384, 192), earthMat); earth.rotation.z = HALF; earth.position.y = -R_E; scene.add(earth); // pole on the side: no pinching under the column
const ATMO_TEX = canvasTex(8, 256, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(49,104,121,0)"); g.addColorStop(0.3, "rgba(49,104,121,0.16)"); g.addColorStop(0.44, "rgba(92,224,210,0.5)");
  g.addColorStop(0.495, "rgba(240,253,250,0.95)"); g.addColorStop(0.52, "rgba(127,231,220,0.45)"); g.addColorStop(0.7, "rgba(49,104,121,0)"); g.addColorStop(1, "rgba(49,104,121,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const atmo = new THREE.Mesh(new THREE.PlaneGeometry(240, 9), new THREE.MeshBasicMaterial({ map: ATMO_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
atmo.renderOrder = 2; scene.add(atmo);
const stars = (() => { const n = 240, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const az = (hash(i, 11) - 0.5) * 2.2, el = 0.03 + 0.95 * Math.pow(hash(i, 12), 0.8); p[3 * i] = 45 * Math.cos(el) * Math.sin(az); p[3 * i + 1] = 45 * Math.sin(el); p[3 * i + 2] = -45 * Math.cos(el) * Math.cos(az); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const s = new THREE.Points(g, new THREE.PointsMaterial({ color: "#D4ECE9", size: 2.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.5, depthWrite: false })); scene.add(s); return s; })();

// --- clouds: a loose deck of soft puffs half way down the column (camera-facing), kept off the column itself
const CLOUD_TEX = canvasTex(256, 128, (k) => { for (let i = 0; i < 9; i++) { const x = 44 + 168 * hash(i, 21), y = 70 + 24 * (hash(i, 22) - 0.5), r = 24 + 26 * hash(i, 23); const g = k.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "rgba(240,253,250,0.7)"); g.addColorStop(1, "rgba(240,253,250,0)"); k.fillStyle = g; k.beginPath(); k.arc(x, y, r, 0, 2 * Math.PI); k.fill(); } });
const clouds = Array.from({ length: 22 }, (_, i) => { const s = 0.5 + 0.5 * hash(i, 31), p = plane(s, s / 2, CLOUD_TEX, { depthWrite: false, opacity: 0.22 + 0.22 * hash(i, 32), toneMapped: true });
  let x = (hash(i, 33) - 0.5) * 2.8; const z = -1.5 + 1.6 * hash(i, 35); if (Math.abs(x) < 0.35 && z > -0.7) x = Math.sign(x || 1) * (0.35 + Math.abs(x));
  p.position.set(x, 0.62 + 0.7 * hash(i, 34), z); p.renderOrder = 3; stage.add(p); return p; });

// --- the ground station (on a pad at the foot of the column)
const PAD_R = 0.42;
stage.add(mesh(new THREE.CylinderGeometry(PAD_R, PAD_R + 0.015, 0.02, 72), mat("#16213A", { roughness: 0.85, clearcoat: 0 }), 0, -0.008, 0));
{ const ring = new THREE.Mesh(new THREE.TorusGeometry(PAD_R - 0.012, 0.0035, 8, 96).rotateX(HALF), M.mint); ring.position.y = 0.0025; stage.add(ring); }
// outside-broadcast van: box body, white cab, wheels, a LIVE panel on the side, a dish on the roof aimed up the column
const LIVE_TEX = canvasTex(256, 96, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 2, 2, w - 4, h - 4, 46); k.strokeStyle = "rgba(127,231,220,0.9)"; k.lineWidth = 5; k.beginPath(); k.roundRect(4, 4, w - 8, h - 8, 44); k.stroke();
  k.fillStyle = "#F2A81E"; k.beginPath(); k.arc(58, h / 2, 17, 0, 2 * Math.PI); k.fill(); txt(k, "LIVE", 158, h / 2 + 3, 58, "#F0FDFA"); });
const van = new THREE.Group(); van.position.set(-0.12, 0.002, -0.07); van.rotation.y = 0.42; van.scale.setScalar(0.85); stage.add(van);
van.add(box(0.19, 0.085, 0.1, M.teal, -0.025, 0.064, 0, 0.012), box(0.06, 0.066, 0.098, M.white, 0.1, 0.055, 0, 0.012), box(0.004, 0.03, 0.074, M.ink, 0.131, 0.07, 0, 0.002),
  box(0.19, 0.008, 0.102, M.mint, -0.025, 0.03, 0, 0.003));
for (const x of [-0.08, 0.085]) for (const z of [-0.05, 0.05]) van.add(mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.014, 20).rotateX(HALF), M.ink, x, 0.019, z));
const vanLive = plane(0.09, 0.034, LIVE_TEX, { color: "#8A9AA8" }); vanLive.position.set(-0.03, 0.072, 0.0512); van.add(vanLive);
const dish = new THREE.Group(); dish.position.set(-0.06, 0.107, 0); van.add(dish);
dish.add(mesh(new THREE.CylinderGeometry(0.005, 0.006, 0.03, 10), M.slate, 0, 0.015, 0));
{ const bowl = mesh(lathe([[0.004, 0], [0.022, 0.003], [0.04, 0.01], [0.05, 0.018]], 32), new THREE.MeshPhysicalMaterial({ color: C3.mintw, roughness: 0.35, clearcoat: 0.6, side: THREE.DoubleSide }), 0, 0.03, 0);
  bowl.rotation.z = -0.12; dish.add(bowl); dish.add(rod(v3(0, 0.034, 0), v3(0.004, 0.07, 0), 0.0018, M.slate), mesh(new THREE.SphereGeometry(0.006, 12, 8), M.amber, 0.004, 0.072, 0)); }
// camera on a tripod, lens tilted up the column; a tally light that comes on "live"
const tripod = new THREE.Group(); tripod.position.set(0.135, 0.002, 0.06); stage.add(tripod);
for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3 + 0.4; tripod.add(rod(v3(0, 0.1, 0), v3(0.045 * Math.cos(a), 0, 0.045 * Math.sin(a)), 0.0025, M.ink)); }
tripod.add(box(0.03, 0.012, 0.03, M.ink, 0, 0.104, 0, 0.003));
const tCam = new THREE.Group(); tCam.position.y = 0.122; tCam.rotation.order = "YXZ"; tCam.rotation.y = -0.35; tCam.rotation.x = -1.0; tripod.add(tCam);
tCam.add(box(0.036, 0.03, 0.062, M.dark, 0, 0, -0.004, 0.006), mesh(new THREE.CylinderGeometry(0.0135, 0.0135, 0.026, 24).rotateX(HALF), M.ink, 0, 0, 0.038), mesh(new THREE.TorusGeometry(0.0135, 0.002, 8, 24), M.mint, 0, 0, 0.051));
const tally = mesh(new THREE.SphereGeometry(0.005, 12, 8), new THREE.MeshBasicMaterial({ color: "#5A4A2A", toneMapped: false }), 0, 0.017, -0.02); tCam.add(tally);
// the TV wall behind the station: 10 × 5 small sets (one per country), off until "TV stations"
const ROWS = SCREENS / WALL_COLS, TVW = 0.046, TVH = 0.036, GAP = 0.007, WALL_Z = -0.33, WALL_Y0 = 0.06;
const WW = WALL_COLS * (TVW + GAP) + GAP, WH = ROWS * (TVH + GAP) + GAP;
const wall = new THREE.Group(); wall.position.set(0, 0, WALL_Z); stage.add(wall);
const rackMat = mat("#121C2E", { roughness: 0.6, clearcoat: 0.2 });
wall.add(box(WW + 0.012, WH + 0.012, 0.03, rackMat, 0, WALL_Y0 + WH / 2, -0.018, 0.006));
for (const x of [-WW * 0.38, WW * 0.38]) wall.add(box(0.02, WALL_Y0, 0.03, M.ink, x, WALL_Y0 / 2, -0.018, 0.004));
const rackEdge = new THREE.Mesh(new THREE.PlaneGeometry(WW + 0.026, WH + 0.026), new THREE.MeshBasicMaterial({ color: "#7FE7DC", toneMapped: false, transparent: true, opacity: 0 }));
rackEdge.position.set(0, WALL_Y0 + WH / 2, -0.035); wall.add(rackEdge);
const screenTex = (draw) => canvasTex(128, 96, (k, w, h) => { k.save(); k.beginPath(); k.roundRect(0, 0, w, h, 10); k.clip(); draw(k, w, h); k.restore(); });
const OFF_TEX = screenTex((k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#14223A"); g.addColorStop(1, "#0B1424"); k.fillStyle = g; k.fillRect(0, 0, w, h); k.strokeStyle = "rgba(127,231,220,0.18)"; k.lineWidth = 4; k.strokeRect(2, 2, w - 4, h - 4); });
const FEED_TEX = screenTex((k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0B1120"); g.addColorStop(1, "#1F4C5A"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.fillStyle = "#316879"; k.beginPath(); k.ellipse(w / 2, h + 150, 190, 180, 0, 0, 2 * Math.PI); k.fill(); k.fillStyle = "rgba(127,231,220,0.9)"; k.fillRect(0, h - 33, w, 3);
  k.fillStyle = "#F0FDFA"; k.beginPath(); k.ellipse(w / 2, 40, 9, 17, 0.5, 0, 2 * Math.PI); k.fill(); k.beginPath(); k.arc(w / 2 + 9, 24, 8, 0, 2 * Math.PI); k.fill();
  k.fillStyle = "#F2A81E"; k.beginPath(); k.arc(16, 14, 7, 0, 2 * Math.PI); k.fill(); });
const AD_TEX = screenTex((k, w, h) => { k.fillStyle = "#56667D"; k.fillRect(0, 0, w, h); txt(k, "AD", w / 2, h / 2 + 3, 64, "#DCEBEA"); });
const screens = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < WALL_COLS; c++) {
  const x = -WW / 2 + GAP + c * (TVW + GAP) + TVW / 2, y = WALL_Y0 + WH - GAP - r * (TVH + GAP) - TVH / 2;
  wall.add(box(TVW, TVH, 0.012, M.dark, x, y, 0, 0.003));
  const s = new THREE.Mesh(new THREE.PlaneGeometry(TVW - 0.006, TVH - 0.006), new THREE.MeshBasicMaterial({ map: OFF_TEX, toneMapped: false, color: "#FFFFFF" })); s.position.set(x, y, 0.0065); wall.add(s);
  screens.push({ s, r, c, rank: 0 }); }
{ const order = screens.map((o, i) => [hash(i, 41) + 0.35 * Math.abs(o.c - 4.5) / 4.5, i]).sort((a, b) => a[0] - b[0]); order.forEach(([, i], k) => { screens[i].rank = k; }); } // lights from the middle outwards, loosely
const wallGlow = glowSprite(0.9, 0);
// three date tiles at the front of the pad: OCT 9 · OCT 11 · OCT 14 (crossed, crossed, ticked)
const DATE_TEX = [9, 11, 14].map((d) => canvasTex(160, 192, (k, w, h) => { k.fillStyle = "#F0FDFA"; rr(k, 0, 0, w, h, 18); k.fillStyle = "#316879"; k.beginPath(); k.roundRect(0, 0, w, 56, [18, 18, 0, 0]); k.fill();
  txt(k, "OCT", w / 2, 31, 40, "#F0FDFA"); txt(k, String(d), w / 2, 124, 96, "#0F172A"); }));
const X_TEX = canvasTex(128, 128, (k) => { k.strokeStyle = "rgba(232,146,11,0.92)"; k.lineCap = "round"; k.lineWidth = 12; k.beginPath(); k.moveTo(24, 24); k.lineTo(104, 104); k.moveTo(104, 24); k.lineTo(24, 104); k.stroke(); });
const TICK_TEX = canvasTex(128, 128, (k) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(64, 64, 58, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#0F172A"; k.lineCap = "round"; k.lineJoin = "round"; k.lineWidth = 16; k.beginPath(); k.moveTo(36, 66); k.lineTo(56, 86); k.lineTo(94, 44); k.stroke(); });
const DATE_X = [-0.115, 0, 0.115], DATE_Z = 0.25;
const dates = DATE_X.map((x, i) => { const g = new THREE.Group(); g.position.set(x, 0.002, DATE_Z); g.rotation.x = -0.22; stage.add(g); g.add(box(0.07, 0.084, 0.008, M.white, 0, 0.042, -0.002, 0.004));
  const f = plane(0.066, 0.079, DATE_TEX[i], { transparent: false }); f.position.set(0, 0.042, 0.0025); g.add(f);
  const st = i < 2 ? plane(0.06, 0.06, X_TEX, { depthWrite: false }) : plane(0.032, 0.032, TICK_TEX, { depthWrite: false }); if (i < 2) st.position.set(0, 0.04, 0.006); else st.position.set(0.03, 0.08, 0.007); /* the tick sits on the corner so the 14 stays readable */ st.renderOrder = 7; g.add(st); g.userData.stamp = st; g.visible = false; return g; });

// --- the column: the capsule (generic rounded shell on a base, a framed open door, a step, a camera on a boom), its lines and the balloon
const CAP_Y = 1.8, STEP_Y = CAP_Y + 0.024, STEP_Z = 0.222;
const capsule = new THREE.Group(); capsule.position.y = CAP_Y; stage.add(capsule);
capsule.add(mesh(lathe([[0.0001, 0], [0.11, 0], [0.135, 0.012], [0.155, 0.05], [0.168, 0.11], [0.172, 0.18], [0.166, 0.25], [0.15, 0.31], [0.12, 0.355], [0.08, 0.385], [0.035, 0.4], [0.0001, 0.403]], 64), M.shell));
capsule.add(mesh(new THREE.TorusGeometry(0.147, 0.008, 10, 64).rotateX(HALF), M.teal, 0, 0.31, 0), mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.03, 40), M.ink, 0, -0.012, 0),
  mesh(new THREE.TorusGeometry(0.04, 0.007, 8, 32).rotateX(HALF), M.teal, 0, 0.398, 0));
const DOOR_TEX = canvasTex(192, 280, (k, w, h) => { const g = k.createRadialGradient(w / 2, h * 0.55, 10, w / 2, h * 0.55, h * 0.6); g.addColorStop(0, "#1F4C5A"); g.addColorStop(1, "#0A1322"); k.fillStyle = g; rr(k, 0, 0, w, h, 40);
  k.fillStyle = "rgba(127,231,220,0.35)"; for (let i = 0; i < 3; i++) rr(k, 30 + i * 52, 30, 28, 14, 6); });
{ const outer = new THREE.Shape(); outer.moveTo(-0.095, 0); outer.lineTo(0.095, 0); outer.lineTo(0.095, 0.22); outer.quadraticCurveTo(0.095, 0.27, 0.045, 0.27); outer.lineTo(-0.045, 0.27); outer.quadraticCurveTo(-0.095, 0.27, -0.095, 0.22); outer.closePath();
  const hole = new THREE.Path(); hole.moveTo(-0.075, 0.015); hole.lineTo(-0.075, 0.21); hole.quadraticCurveTo(-0.075, 0.25, -0.035, 0.25); hole.lineTo(0.035, 0.25); hole.quadraticCurveTo(0.075, 0.25, 0.075, 0.21); hole.lineTo(0.075, 0.015); hole.closePath(); outer.holes.push(hole);
  const fr = mesh(new THREE.ExtrudeGeometry(outer, { depth: 0.034, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 12 }), M.teal, 0, 0.03, 0.146); capsule.add(fr);
  const door = plane(0.152, 0.237, DOOR_TEX, { transparent: false }); door.position.set(0, 0.03 + 0.132, 0.162); capsule.add(door); }
capsule.add(box(0.2, 0.012, 0.11, M.teal, 0, 0.018, 0.2, 0.004), box(0.2, 0.004, 0.006, M.mint, 0, 0.026, 0.256, 0.002));
const boom = new THREE.Group(); capsule.add(boom); boom.add(rod(v3(0.15, 0.33, 0.04), v3(0.24, 0.36, 0.18), 0.004, M.slate));
const boomCam = new THREE.Group(); boomCam.position.set(0.245, 0.362, 0.19); boom.add(boomCam);
boomCam.add(box(0.03, 0.026, 0.042, M.dark, 0, 0, 0, 0.005), mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.016, 18).rotateX(HALF), M.ink, 0, 0, 0.027), mesh(new THREE.TorusGeometry(0.01, 0.0018, 8, 20), M.mint, 0, 0, 0.035));
const boomTally = mesh(new THREE.SphereGeometry(0.0045, 12, 8), new THREE.MeshBasicMaterial({ color: "#5A4A2A", toneMapped: false }), 0, 0.016, -0.012); boomCam.add(boomTally);
stage.updateMatrixWorld(true); boomCam.lookAt(v3(0, CAP_Y + 0.13, STEP_Z));
const tallyGlow = glowSprite(0.05, 0), boomGlow = glowSprite(0.05, 0);
// load lines up to the balloon (a generic onion-shaped high-altitude balloon, thin gores)
const BAL_Y = CAP_Y + 0.75;
for (const [x, z] of [[0.03, 0.03], [-0.03, 0.03], [0.03, -0.03], [-0.03, -0.03]]) stage.add(rod(v3(x, CAP_Y + 0.402, z), v3(0, BAL_Y, 0), 0.0013, M.line));
stage.add(rod(v3(0, CAP_Y + 0.405, 0), v3(0, BAL_Y + 0.01, 0), 0.0022, M.line));
const GORE_TEX = canvasTex(512, 64, (k, w, h) => { k.fillStyle = "#FFFFFF"; k.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) { k.fillStyle = "rgba(100,116,139,0.4)"; k.fillRect((i * w) / 24, 0, 3, h); } });
const balloon = mesh(lathe([[0.0001, 0], [0.025, 0.02], [0.07, 0.08], [0.15, 0.2], [0.25, 0.35], [0.33, 0.5], [0.385, 0.63], [0.4, 0.73], [0.37, 0.83], [0.28, 0.91], [0.14, 0.955], [0.0001, 0.965]], 72),
  new THREE.MeshPhysicalMaterial({ color: "#E3EFEE", map: GORE_TEX, roughness: 0.42, clearcoat: 0.5 }), 0, BAL_Y, 0); balloon.castShadow = false; stage.add(balloon);

// --- the jumper: a suited figure (bell body, helmet with a dark visor, chest pack, parachute pack, simple arms); pivot at the waist
const jumper = new THREE.Group(); stage.add(jumper);
const jPivot = new THREE.Group(); jPivot.position.y = 0.1; jumper.add(jPivot);
const jBody = new THREE.Group(); jBody.position.y = -0.1; jPivot.add(jBody);
jBody.add(mesh(lathe([[0.0001, 0], [0.042, 0], [0.046, 0.008], [0.043, 0.04], [0.036, 0.09], [0.03, 0.12], [0.026, 0.135], [0.0001, 0.142]], 40), M.suit),
  mesh(new THREE.SphereGeometry(0.038, 32, 24), M.suit, 0, 0.172, 0), mesh(new THREE.SphereGeometry(0.0393, 32, 16, HALF - 1.0, 2.0, 1.1, 0.64), M.visor, 0, 0.172, 0),
  mesh(new THREE.TorusGeometry(0.025, 0.006, 8, 24).rotateX(HALF), M.teal, 0, 0.14, 0), box(0.04, 0.03, 0.014, M.teal, 0, 0.097, 0.037, 0.004), box(0.05, 0.066, 0.024, M.whiteB, 0, 0.088, -0.043, 0.007));
const arms = [-1, 1].map((sg) => { const a = new THREE.Group(); a.position.set(sg * 0.036, 0.124, 0); jBody.add(a); a.add(mesh(new THREE.CapsuleGeometry(0.0105, 0.06, 6, 12), M.suit, 0, -0.04, 0), mesh(new THREE.SphereGeometry(0.012, 12, 8), M.teal, 0, -0.078, 0)); a.userData.sg = sg; return a; });
// the shock cone (a soft white cone ahead of the helmet, opening back along the body) and the parachute (striped canopy, eight lines)
const MACH_TEX = canvasTex(4, 128, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(240,253,250,0.95)"); g.addColorStop(0.5, "rgba(127,231,220,0.35)"); g.addColorStop(1, "rgba(127,231,220,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const mach = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 40, 1, true), new THREE.MeshBasicMaterial({ map: MACH_TEX, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
mach.position.y = -0.02; mach.renderOrder = 7; mach.visible = false; jPivot.add(mach);
const CHUTE_TEX = canvasTex(512, 64, (k, w, h) => { const cols = ["#F0FDFA", "#316879", "#7FE7DC", "#316879"]; for (let i = 0; i < 16; i++) { k.fillStyle = cols[i % 4]; k.fillRect((i * w) / 16, 0, w / 16 + 1, h); } });
const chute = new THREE.Group(); chute.position.y = 0.4; jumper.add(chute); chute.visible = false;
const canopy = mesh(lathe([[0.0001, 0.075], [0.06, 0.07], [0.11, 0.052], [0.15, 0.024], [0.168, 0]], 48), new THREE.MeshStandardMaterial({ map: CHUTE_TEX, side: THREE.DoubleSide, roughness: 0.6 })); chute.add(canopy);
const chuteLines = new THREE.Group(); chute.add(chuteLines);
for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8; chuteLines.add(rod(v3(0.165 * Math.cos(a), 0, 0.165 * Math.sin(a)), v3(0.02 * Math.cos(a), -0.27, 0.02 * Math.sin(a)), 0.0011, M.line)); }

// --- a plain drink can (no logo, no text) that pops beside the capsule on "drink"
const can = new THREE.Group(); stage.add(can); can.visible = false;
can.add(mesh(lathe([[0.0001, 0], [0.03, 0], [0.036, 0.006], [0.038, 0.018], [0.038, 0.17], [0.034, 0.185], [0.03, 0.192], [0.03, 0.197], [0.0001, 0.197]], 48), M.teal),
  mesh(new THREE.CylinderGeometry(0.0386, 0.0386, 0.07, 48, 1, true), M.white, 0, 0.095, 0), mesh(new THREE.CylinderGeometry(0.0388, 0.0388, 0.008, 48, 1, true), M.mint, 0, 0.056, 0),
  mesh(new THREE.TorusGeometry(0.03, 0.0032, 8, 32).rotateX(HALF), M.metal, 0, 0.196, 0), box(0.018, 0.003, 0.011, M.metal, 0.006, 0.199, 0, 0.001));
const canGlow = glowSprite(0.3, 0);

// --- camera-facing sprites: LIVE tag, broadcast rings, chat bubbles, phones, speed streaks, gust lines, beam dashes, sparkles
const liveTag = camFace(plane(0.1, 0.0375, LIVE_TEX, { depthWrite: false })); liveTag.renderOrder = 9;
const SRING_TEX = canvasTex(256, 256, (k) => { k.strokeStyle = "rgba(127,231,220,0.95)"; k.lineWidth = 10; k.beginPath(); k.arc(128, 128, 110, 0, 2 * Math.PI); k.stroke(); });
const bRings = [0, 1, 2].map(() => camFace(plane(0.1, 0.1, SRING_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const shockRings = [0, 1, 2].map(() => camFace(plane(0.2, 0.2, SRING_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const CHAT_TEX = canvasTex(200, 160, (k, w, h) => { k.fillStyle = "rgba(11,17,32,0.45)"; rr(k, 8, 12, w - 12, h - 52, 40); k.fillStyle = "#F0FDFA"; rr(k, 4, 4, w - 16, h - 52, 40);
  k.beginPath(); k.moveTo(40, h - 50); k.lineTo(30, h - 10); k.lineTo(78, h - 50); k.closePath(); k.fill(); k.fillStyle = "#316879"; for (let i = 0; i < 3; i++) { k.beginPath(); k.arc(58 + i * 38, (h - 48) / 2 + 4, 12, 0, 2 * Math.PI); k.fill(); } });
const chats = Array.from({ length: 22 }, () => camFace(plane(0.05, 0.04, CHAT_TEX, { depthWrite: false })));
const PHONE_TEX = canvasTex(120, 216, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 0, 0, w, h, 20); k.fillStyle = "rgba(127,231,220,0.9)"; k.lineWidth = 4; k.strokeStyle = "rgba(127,231,220,0.7)"; k.beginPath(); k.roundRect(2, 2, w - 4, h - 4, 18); k.stroke();
  k.save(); k.beginPath(); k.roundRect(8, 14, w - 16, h - 28, 10); k.clip(); const g = k.createLinearGradient(0, 14, 0, h - 14); g.addColorStop(0, "#0B1120"); g.addColorStop(1, "#1F4C5A"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.fillStyle = "#316879"; k.beginPath(); k.ellipse(w / 2, h + 120, 150, 150, 0, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.ellipse(w / 2, 100, 10, 22, 0.4, 0, 2 * Math.PI); k.fill();
  k.beginPath(); k.arc(w / 2 + 9, 78, 10, 0, 2 * Math.PI); k.fill(); k.fillStyle = "#F2A81E"; k.beginPath(); k.arc(24, 30, 7, 0, 2 * Math.PI); k.fill(); k.restore(); });
const phones = Array.from({ length: PHONES }, () => camFace(plane(0.04, 0.072, PHONE_TEX, { depthWrite: false })));
const STREAK_TEX = canvasTex(8, 128, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(240,253,250,0)"); g.addColorStop(0.5, "rgba(240,253,250,0.85)"); g.addColorStop(1, "rgba(240,253,250,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
const streaks = Array.from({ length: 18 }, () => camFace(plane(0.004, 0.16, STREAK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const gusts = Array.from({ length: 8 }, () => camFace(plane(0.16, 0.004, STREAK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const DOT_TEX = canvasTex(64, 64, (k) => { const g = k.createRadialGradient(32, 32, 0, 32, 32, 30); g.addColorStop(0, "rgba(240,253,250,1)"); g.addColorStop(0.4, "rgba(127,231,220,0.8)"); g.addColorStop(1, "rgba(127,231,220,0)"); k.fillStyle = g; k.fillRect(0, 0, 64, 64); });
const dashes = Array.from({ length: 56 }, () => camFace(plane(0.016, 0.016, DOT_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));
const SPARK_TEX = canvasTex(128, 128, (k) => { k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 16 : 60; k.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); } k.closePath(); k.fill(); });
const sparks = Array.from({ length: 30 }, () => camFace(plane(0.028, 0.028, SPARK_TEX, { depthWrite: false, blending: THREE.AdditiveBlending })));

// --- chip (dark pill, mint-ringed, white text; camera space, under the subject); text changes: 39 KM UP · 14 OCT 2012 · 1,357.6 KM/H · YOUTUBE RECORD
const chipCv = document.createElement("canvas"); chipCv.width = 1024; chipCv.height = 150; const chipK = chipCv.getContext("2d"), chipTex = new THREE.CanvasTexture(chipCv); chipTex.colorSpace = THREE.SRGBColorSpace; chipTex.anisotropy = 8;
let chipShown = "";
function drawChip(s) { if (s === chipShown) return; chipShown = s; const k = chipK; k.clearRect(0, 0, 1024, 150); k.font = '400 88px "IDBK"'; const w = Math.ceil(k.measureText(s).width) + 110, x0 = (1024 - w) / 2;
  k.fillStyle = "#0F172A"; rr(k, x0 + 4, 4, w - 8, 142, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(x0 + 4, 4, w - 8, 142, 50); k.stroke();
  txt(k, s, 512, 81, 88, "#F0FDFA"); chipTex.needsUpdate = true; }
const chip = plane(0.042 * (1024 / 150), 0.042, chipTex); chip.renderOrder = 10; chip.material.depthTest = false; chip.visible = false; stage.add(chip);
