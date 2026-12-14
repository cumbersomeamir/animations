// ------------------------------------------------------------------ props (illustration): an ORIGINAL toy "goal meter" set — a tall glass
// tube on a plinth, drawn to scale (the full tube = 18 million retweets) with a ring every million, an 18M flag on top and a dashed record
// ring at 3.43 million with a crown on a bracket; a mint fill that rises as retweet tokens (a generic two-arrow loop) drop in; a teen pawn
// (white) with a question bubble; the brand pawn (teal, white cap) with a reply bubble and a megaphone; a crowd of small pawns; four
// generic brand pawns with geometric heads; a nugget carton (amber nuggets — amber #F59E0B is on the app.werbens.com palette). No Wendy's
// or Twitter logo, mascot, colours, packaging or post art; no real person or handle.
// Palette: app.werbens.com (navy / teal / mint / white / amber accent; slate for the crowd).
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  amber: mat("#E8920B", { roughness: 0.62, clearcoat: 0.15 }), amberD: mat("#B8670A", { roughness: 0.7, clearcoat: 0 }),
  fill: new THREE.MeshStandardMaterial({ color: "#5CE0D2", emissive: "#2BB3A6", emissiveIntensity: 0.55, roughness: 0.25 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#BFEFEA", roughness: 0.06, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const SPH = new THREE.SphereGeometry(1, 32, 20);
const camFace = (o) => { o.renderOrder = 8; o.visible = false; stage.add(o); return o; };

// --- the goal meter: plinth, glass tube (18M = full height), a ring every million, rim, cap, flag pole + 18M flag
const TUBE_R = 0.14, Y0 = 0.04, TH = 1.2, UNIT = TH / 18; // world units per million retweets
const yM = (m) => Y0 + m * UNIT;
const REC_Y = yM(REC_M);
const plinth = mesh(new THREE.CylinderGeometry(TUBE_R + 0.05, TUBE_R + 0.06, Y0, 64), M.teal, 0, Y0 / 2, 0); stage.add(plinth);
stage.add(mesh(new THREE.TorusGeometry(TUBE_R + 0.052, 0.004, 8, 64).rotateX(HALF), M.mint, 0, Y0, 0));
const tube = new THREE.Mesh(new THREE.CylinderGeometry(TUBE_R, TUBE_R, TH, 64, 1, true), M.glass); tube.position.set(0, Y0 + TH / 2, 0); tube.renderOrder = 5; stage.add(tube);
const TICK_M = new THREE.MeshBasicMaterial({ color: "#F0FDFA", transparent: true, opacity: 0.28, depthWrite: false, toneMapped: false });
for (let m = 1; m < 18; m++) { const r = new THREE.Mesh(new THREE.TorusGeometry(TUBE_R + 0.002, m % 6 === 0 ? 0.0028 : 0.0016, 6, 64).rotateX(HALF), TICK_M); r.position.y = yM(m); r.renderOrder = 5; stage.add(r); }
const rimTop = mesh(new THREE.TorusGeometry(TUBE_R + 0.004, 0.008, 10, 64).rotateX(HALF), M.mint, 0, Y0 + TH, 0); stage.add(rimTop);
const capTop = mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.02, 32), M.teal, 0, Y0 + TH + 0.01, 0); stage.add(capTop);
const pole = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.17, 12), M.white, 0, Y0 + TH + 0.085, 0); stage.add(pole);
const FLAG_W = 0.2, FLAG_H = 0.125;
const flagGeo = new THREE.PlaneGeometry(FLAG_W, FLAG_H, 16, 1); flagGeo.translate(FLAG_W / 2, 0, 0);
const FLAG_BASE = Float32Array.from(flagGeo.attributes.position.array);
const flag = new THREE.Mesh(flagGeo, new THREE.MeshBasicMaterial({ map: canvasTex(512, 320, (k) => { k.fillStyle = "#7FE7DC"; k.fillRect(0, 0, 512, 320); k.fillStyle = "#0F172A";
  k.font = '400 200px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("18M", 256, 172); }), side: THREE.DoubleSide, toneMapped: false }));
flag.position.set(0.004, Y0 + TH + 0.105, 0); flag.renderOrder = 7; stage.add(flag);
const flagGlow = glowSprite(0.5, 0); stage.add(flagGlow);
// the fill (mint, slightly emissive) + a bright surface disc + bubbles rising inside
const FILL_R = TUBE_R - 0.012;
const fillG = new THREE.CylinderGeometry(FILL_R, FILL_R, 1, 64); fillG.translate(0, 0.5, 0);
const fill = new THREE.Mesh(fillG, M.fill); fill.position.y = Y0; fill.castShadow = false; fill.receiveShadow = false; stage.add(fill);
const fillTop = new THREE.Mesh(new THREE.CircleGeometry(FILL_R, 64).rotateX(-HALF), new THREE.MeshBasicMaterial({ color: "#C9FBF5", toneMapped: false })); fillTop.renderOrder = 4; stage.add(fillTop);
const fillGlow = glowSprite(0.42, 0); stage.add(fillGlow);
const bubbles = Array.from({ length: 10 }, () => { const p = plane(0.012, 0.012, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }); p.renderOrder = 6; p.visible = false; stage.add(p); return p; });
// the record ring: 28 dashes round the tube at 3.43M, a bracket on the left with a crown on it
const recRing = new THREE.Group(); recRing.position.y = REC_Y; stage.add(recRing);
const DASH_M = new THREE.MeshBasicMaterial({ color: "#F0FDFA", toneMapped: false });
for (let i = 0; i < 28; i++) { const a = (i / 28) * 2 * Math.PI, d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.006, 0.004), DASH_M); d.position.set((TUBE_R + 0.009) * Math.cos(a), 0, (TUBE_R + 0.009) * Math.sin(a)); d.rotation.y = -a + HALF; recRing.add(d); }
const bracket = box(0.075, 0.008, 0.03, M.white, -(TUBE_R + 0.045), -0.004, 0, 0.003); recRing.add(bracket);
const recGlow = glowSprite(0.34, 0); stage.add(recGlow);
const CROWN_TEX = canvasTex(256, 200, (k) => { k.lineJoin = "round"; k.beginPath(); k.moveTo(30, 170); k.lineTo(22, 52); k.lineTo(78, 108); k.lineTo(128, 30); k.lineTo(178, 108); k.lineTo(234, 52); k.lineTo(226, 170); k.closePath();
  k.fillStyle = "#7FE7DC"; k.fill(); k.lineWidth = 12; k.strokeStyle = "#F0FDFA"; k.stroke(); k.fillStyle = "#F0FDFA"; for (const x of [22, 128, 234]) { k.beginPath(); k.arc(x, x === 128 ? 30 : 52, 15, 0, 2 * Math.PI); k.fill(); } k.fillStyle = "#316879"; k.fillRect(48, 136, 160, 14); });
const crown = camFace(plane(0.07, 0.055, CROWN_TEX, { depthWrite: false }));

// --- people (generic pawns: bell body, round head, two dot eyes)
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (m, head = M.white) => { const g = new THREE.Group(); stage.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031)); g.visible = false; return g; };
const FAN = v3(-0.2, 0, 0.3), BRAND = v3(0.21, 0, 0.27);
const fan = person(M.white); // the teen
const brandP = person(M.teal, M.mint); // the brand (generic): teal body, mint head, white cap
brandP.add(mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.022, 32), M.white, 0, 0.206, 0), mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.001, 8), M.white, 0, 0.19, 0));
{ const brim = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.004, 32, 1, false, -HALF, Math.PI), M.white, 0, 0.197, 0.012); brim.scale.set(1, 1, 1.6); brandP.add(brim); }
// the megaphone (held at the brand's side, pointing at the teen): a teal cone with a white rim
const MEGA = new THREE.Group(); brandP.add(MEGA);
{ const c = mesh(lathe([[0.009, 0], [0.011, 0.012], [0.03, 0.062], [0.033, 0.066], [0.0001, 0.066]], 32), M.teal); const rim = mesh(new THREE.TorusGeometry(0.031, 0.004, 8, 32).rotateX(HALF), M.white, 0, 0.064, 0);
  const h = box(0.012, 0.03, 0.012, M.ink, 0, 0.012, 0.012, 0.003); MEGA.add(c, rim, h); }
MEGA.position.set(-0.05, 0.155, 0.03); MEGA.rotation.set(0, 0, HALF); MEGA.scale.setScalar(0.001);
const RING_TEX = canvasTex(256, 256, (k) => { k.strokeStyle = "#7FE7DC"; k.lineWidth = 14; k.beginPath(); k.arc(128, 128, 100, -0.9, 0.9); k.stroke(); });
const soundRings = Array.from({ length: 6 }, () => camFace(plane(0.14, 0.14, RING_TEX, { depthWrite: false })));
// speech bubbles (camera-facing): the teen's question (retweet token ? carton) and the brand's reply (18M)
const TOKEN_DRAW = (k, cx, cy, r) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(cx, cy, r, 0, 2 * Math.PI); k.fill(); k.strokeStyle = "#0F172A"; k.fillStyle = "#0F172A"; k.lineWidth = r * 0.16; k.lineCap = "round";
  for (const [a0, a1] of [[-2.75, -0.4], [0.39, 2.74]]) { k.beginPath(); k.arc(cx, cy, r * 0.52, a0, a1); k.stroke(); // two clockwise arcs, an arrowhead at each end (a generic repost loop)
    const px = cx + r * 0.52 * Math.cos(a1), py = cy + r * 0.52 * Math.sin(a1), tx = -Math.sin(a1), ty = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1), hs = r * 0.26;
    k.beginPath(); k.moveTo(px + tx * hs, py + ty * hs); k.lineTo(px + nx * hs * 0.85, py + ny * hs * 0.85); k.lineTo(px - nx * hs * 0.85, py - ny * hs * 0.85); k.closePath(); k.fill(); } };
const CARTON_ICON = (k, cx, cy, s) => { k.fillStyle = "#F59E0B"; for (const [dx, dy] of [[-0.3, -0.42], [0.05, -0.5], [0.32, -0.38], [-0.08, -0.62]]) { k.beginPath(); k.ellipse(cx + dx * s, cy + dy * s, 0.2 * s, 0.15 * s, 0.3, 0, 2 * Math.PI); k.fill(); }
  k.fillStyle = "#316879"; k.beginPath(); k.moveTo(cx - 0.55 * s, cy - 0.3 * s); k.lineTo(cx + 0.55 * s, cy - 0.3 * s); k.lineTo(cx + 0.45 * s, cy + 0.45 * s); k.lineTo(cx - 0.45 * s, cy + 0.45 * s); k.closePath(); k.fill();
  k.fillStyle = "#F0FDFA"; k.fillRect(cx - 0.5 * s, cy - 0.02 * s, s, 0.12 * s); };
const bubbleTex = (fillC, tailLeft, draw) => canvasTex(560, 400, (k) => { k.fillStyle = "rgba(11,17,32,0.5)"; rr(k, 26, 30, 520, 290, 60); k.fillStyle = fillC; rr(k, 20, 20, 520, 290, 60);
  k.beginPath(); const tx = tailLeft ? 120 : 440; k.moveTo(tx - 40, 300); k.lineTo(tx + 40, 300); k.lineTo(tx + (tailLeft ? -30 : 30), 390); k.closePath(); k.fill(); draw(k); });
const askBubble = camFace(plane(0.18, 0.18 * 400 / 560, bubbleTex("#F0FDFA", true, (k) => { TOKEN_DRAW(k, 130, 165, 72); k.fillStyle = "#0F172A"; k.font = '400 190px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("?", 282, 178); CARTON_ICON(k, 430, 190, 150); }), { depthWrite: false }));
const replyBubble = camFace(plane(0.19, 0.19 * 400 / 560, bubbleTex("#7FE7DC", false, (k) => { k.fillStyle = "#0F172A"; k.font = '400 200px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("18M", 280, 178); }), { depthWrite: false }));
const ping = camFace(plane(0.05, 0.05, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }));

// --- the nugget carton: teal box, white band, an open lid, amber nuggets on top
const CARTON = new THREE.Group(); stage.add(CARTON);
CARTON.add(box(0.11, 0.07, 0.075, M.teal, 0, 0.035, 0, 0.008), box(0.112, 0.012, 0.077, M.white, 0, 0.03, 0, 0.003), box(0.1, 0.004, 0.065, M.amberD, 0, 0.068, 0, 0.002));
const LID = new THREE.Group(); LID.position.set(0, 0.07, -0.0375); CARTON.add(LID); LID.add(box(0.11, 0.004, 0.075, M.teal, 0, 0, 0.0375, 0.002));
const NUG_AT = [[-0.03, 0.006, 0.012, 0.4], [0.008, 0.01, -0.01, 1.4], [0.034, 0.006, 0.014, 2.3], [-0.008, 0.012, 0.022, 0.9], [-0.034, 0.01, -0.016, 2.0], [0.03, 0.012, -0.018, 0.2]];
// nuggets: lumpy (noise-displaced icosphere), golden on top, darker crust underneath (vertex colours)
const NUG_G = [0, 1, 2].map((v) => { const g = new THREE.SphereGeometry(1, 28, 18), p = g.attributes.position, cols = new Float32Array(p.count * 3), top = new THREE.Color("#F2B045"), bot = new THREE.Color("#A85E0C"), cc = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.16 * Math.sin(x * 5.1 + v * 2 + y * 3.3) * Math.cos(z * 4.7 - v) + 0.07 * Math.sin(x * 13 + z * 11 + v * 5) + 0.05 * Math.sin(y * 17 - x * 7);
    p.setXYZ(i, x * n, y * n * (y < 0 ? 0.7 : 1), z * n); cc.copy(bot).lerp(top, clamp(0.5 + 0.6 * y + 0.15 * Math.sin(x * 9 + z * 8))); cols.set([cc.r, cc.g, cc.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(cols, 3)); g.computeVertexNormals(); return g; });
const NUG_M = new THREE.MeshPhysicalMaterial({ color: "#FFFFFF", vertexColors: true, roughness: 0.78, clearcoat: 0.05 });
const nuggets = NUG_AT.map(([x, y, z, r], j) => { const n = mesh(NUG_G[j % 3], NUG_M, x, 0.072 + y, z); n.scale.set(0.021, 0.0125, 0.016); n.rotation.y = r; CARTON.add(n); n.userData.base = n.position.clone(); return n; });
const cartonGlow = glowSprite(0.32, 0); stage.add(cartonGlow);
const PRIZE0 = v3(0.03, 0, 0.36), PRIZE1 = v3(-0.105, 0, 0.4);

// --- retweet tokens (camera-facing coins: a generic two-arrow loop) and the throwers: a crowd of small pawns (instanced) + four
// generic brand pawns with geometric heads
const TOKEN_TEX = canvasTex(256, 256, (k) => { k.fillStyle = "rgba(11,17,32,0.55)"; k.beginPath(); k.arc(132, 134, 110, 0, 2 * Math.PI); k.fill(); TOKEN_DRAW(k, 128, 128, 108); k.strokeStyle = "#F0FDFA"; k.lineWidth = 8; k.beginPath(); k.arc(128, 128, 104, 0, 2 * Math.PI); k.stroke(); });
const tokens = Array.from({ length: 64 }, () => camFace(plane(0.036, 0.036, TOKEN_TEX, { depthWrite: false })));
const flashes = Array.from({ length: 64 }, () => { const p = plane(0.05, 0.05, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });
const CROWD = []; for (let ring = 0; ring < 3; ring++) { const n = 9 + ring * 3; for (let j = 0; j < n; j++) { const a = lerp(-2.45, -0.69, (j + 0.5 * (ring % 2)) / (n - 0.5)), r = 0.62 + ring * 0.17 + (hash(ring, j) - 0.5) * 0.05;
  CROWD.push({ x: r * Math.cos(a), z: r * Math.sin(a), a, ring, k: hash(j, ring + 7) }); } }
const CN = CROWD.length;
const crowdBody = new THREE.InstancedMesh(PERSON_G, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.5 }), CN), crowdHead = new THREE.InstancedMesh(HEADP_G, new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.45 }), CN);
for (const im of [crowdBody, crowdHead]) { im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.visible = false; stage.add(im); }
{ const cs = ["#56667D", "#6D7D93", "#8A97A8", "#2A6273"], ch = ["#EEF9F7", "#DCE6E9", "#C9D4D8"]; const c = new THREE.Color();
  CROWD.forEach((p, i) => { crowdBody.setColorAt(i, c.set(cs[Math.floor(p.k * cs.length) % cs.length])); crowdHead.setColorAt(i, c.set(ch[i % ch.length])); }); }
const BRANDS_AT = [[-0.42, 0.04], [-0.3, -0.28], [0.31, -0.28], [0.43, 0.04]];
const otherBrands = BRANDS_AT.map(([x, z], i) => { const g = new THREE.Group(); stage.add(g); g.visible = false; g.add(mesh(PERSON_G, [M.slate, M.white, M.slate, M.white][i]));
  const hm = [M.white, M.mint, M.teal, M.mint][i], geo = [new RoundedBoxGeometry(0.062, 0.062, 0.062, 2, 0.008), new THREE.OctahedronGeometry(0.042), new THREE.ConeGeometry(0.04, 0.07, 32), new THREE.TorusGeometry(0.03, 0.012, 12, 32)][i];
  const h = mesh(geo, hm, 0, 0.18, 0); if (i === 3) h.rotation.y = 0; g.add(h); g.userData.head = h; g.position.set(x, 0, z); return g; });
const confetti = Array.from({ length: 36 }, (_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.007), new THREE.MeshBasicMaterial({ color: ["#7FE7DC", "#F0FDFA", "#F59E0B", "#5CE0D2"][i % 4], side: THREE.DoubleSide, toneMapped: false }));
  p.renderOrder = 9; p.visible = false; stage.add(p); return p; });

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject)
const chipTex = (txt, px = 96) => { const cv = document.createElement("canvas").getContext("2d"); cv.font = `400 ${px}px "IDBK"`; const w = Math.ceil(cv.measureText(txt).width) + 110;
  return [canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
    k.fillStyle = "#F0FDFA"; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); }), w]; };
const chips = [["TWITTER · APRIL 2017", 80], ["RECORD SINCE 2014", 84], ["MAY 2017", 88]].map(([txt, px]) => { const [tx, w] = chipTex(txt, px), p = plane(0.042 * (w / 150), 0.042, tx); p.renderOrder = 10; p.material.depthTest = false; p.visible = false; stage.add(p); return p; });
