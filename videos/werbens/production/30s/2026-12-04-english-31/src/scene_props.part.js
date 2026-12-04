// ------------------------------------------------------------------ props (illustration): an ORIGINAL press table — a generic fleece
// jacket on a wire hanger (no Patagonia logo, label, colours or cut), a generic newspaper page and stack (no masthead or logo; the
// headline words are set in the app's display face), sale tags and bags, a date card, a water tank, a balance with a basket of
// scraps, a pledge card (five rows: the second is REPAIR, as in the ad), a rip, a needle, a patch, a price tag with a % OFF sticker, a rail of
// copies, a lifespan bar, your product, a repair tag and a receipt. Palette: app.werbens.com.
const HALF = Math.PI / 2;
scene.fog.near = 3.4; // english-31: the rack shot sits ~2.8 m out; push the fog back so it keeps its contrast
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), metal: mat("#94A3B8", { roughness: 0.25, metalness: 0.6 }),
  steel: mat("#CBD5E1", { roughness: 0.18, metalness: 0.85 }), slate: mat("#7C8BA1", { roughness: 0.45 }), teal: mat(C3.teal, { roughness: 0.35 }), mint: mat(C3.mint, { roughness: 0.3 }),
  white: mat(C3.mintw, { roughness: 0.5, clearcoat: 0.3 }), glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.55, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24, open = false) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const sph = (r, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), m); o.position.set(x, y, z); o.castShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

// --- the jacket: an original, generic full-zip fleece (extruded body, capsule sleeves, stand-up collar, mint zip); no logo or label
const FLEECE_BUMP = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#808080"; k.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 90 + Math.floor(hash(i, 1) * 120); k.fillStyle = `rgb(${v},${v},${v})`; k.beginPath(); k.arc(hash(i, 2) * w, hash(i, 3) * h, 1 + hash(i, 4) * 2.2, 0, Math.PI * 2); k.fill(); } });
FLEECE_BUMP.wrapS = FLEECE_BUMP.wrapT = THREE.RepeatWrapping; FLEECE_BUMP.repeat.set(3, 3);
const fleece = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.86, sheen: 1, sheenColor: new THREE.Color("#9FF3EA"), sheenRoughness: 0.45, bumpMap: FLEECE_BUMP, bumpScale: 1.2 });
const JK_COL = "#2F6E7D", JK_TRIM = "#1E4A57";
const JK_D = 0.05, JK_BEV = 0.011, JK_FRONT = JK_D / 2 + JK_BEV + 0.0008; // front face z (decals sit just above it)
const bodyShape = (() => { const s = new THREE.Shape(); s.moveTo(-0.05, 0); s.lineTo(-0.148, -0.034); s.quadraticCurveTo(-0.162, -0.042, -0.158, -0.07); s.lineTo(-0.145, -0.15);
  s.lineTo(-0.14, -0.395); s.quadraticCurveTo(-0.14, -0.41, -0.125, -0.41); s.quadraticCurveTo(0, -0.418, 0.125, -0.41); s.quadraticCurveTo(0.14, -0.41, 0.14, -0.395);
  s.lineTo(0.145, -0.15); s.lineTo(0.158, -0.07); s.quadraticCurveTo(0.162, -0.042, 0.148, -0.034); s.lineTo(0.05, 0); s.quadraticCurveTo(0, -0.03, -0.05, 0); return s; })();
const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, { depth: JK_D, bevelEnabled: true, bevelThickness: JK_BEV, bevelSize: 0.008, bevelSegments: 3, curveSegments: 16 }); bodyGeo.translate(0, 0, -JK_D / 2);
const sleeveGeo = new THREE.CapsuleGeometry(0.037, 0.27, 8, 20), cuffGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.03, 20), collarGeo = new THREE.TorusGeometry(0.05, 0.016, 10, 28);
function makeJacket(col = JK_COL, trim = JK_TRIM, detail = true) {
  const g = new THREE.Group(), fm = fleece(col), tm = fleece(trim);
  const body = new THREE.Mesh(bodyGeo, fm); body.castShadow = true; body.receiveShadow = true; g.add(body);
  [-1, 1].forEach((s) => { const sl = new THREE.Mesh(sleeveGeo, fm); sl.position.set(s * 0.178, -0.2, -0.004); sl.rotation.z = s * 0.13; sl.castShadow = true; g.add(sl);
    const cf = new THREE.Mesh(cuffGeo, tm); cf.position.set(s * 0.2, -0.375, -0.004); cf.rotation.z = s * 0.13; g.add(cf); });
  const cl_ = new THREE.Mesh(collarGeo, tm); cl_.rotation.x = HALF; cl_.scale.set(1, 0.62, 1); cl_.position.set(0, -0.006, 0.002); cl_.castShadow = true; g.add(cl_);
  g.add(box(0.27, 0.026, JK_D + 2 * JK_BEV + 0.002, tm, 0, -0.398, 0, 0.008)); // hem band
  if (detail) { g.add(box(0.0075, 0.39, 0.003, M.glowMint, 0, -0.215, JK_FRONT, 0.002)); g.add(box(0.016, 0.03, 0.005, M.steel, 0.0, -0.045, JK_FRONT + 0.002, 0.003)); // zip + pull
    const pz = box(0.06, 0.005, 0.003, M.mint, -0.072, -0.12, JK_FRONT, 0.002); pz.rotation.z = -0.12; g.add(pz); } // chest-pocket zip
  return g; }
// a wire hanger (hook + shoulders); the jacket's collar top is the group origin, the hook tops out at y 0.078
const wire = (pts, r = 0.0032) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => v3(...p))), 40, r, 8, false), M.steel);
function makeHanger() { const g = new THREE.Group();
  g.add(wire([[0.0, 0.03, 0], [0.0, 0.05, 0], [0.004, 0.066, 0], [0.018, 0.076, 0], [0.03, 0.066, 0], [0.028, 0.052, 0]]));
  g.add(wire([[0.0, 0.03, 0], [-0.04, 0.0, -0.012], [-0.15, -0.045, -0.012]])); g.add(wire([[0.0, 0.03, 0], [0.04, 0.0, -0.012], [0.15, -0.045, -0.012]])); return g; }
const JK = makeJacket(); stage.add(JK); const hanger = makeHanger(); JK.add(hanger);
const HOOK_Y = 0.078;
const halo = glowSprite(1.0, 0); halo.position.set(0, 0.45, -0.5); stage.add(halo); // back-light behind the hanging jacket (frame 0)

// --- the newspaper: a stack with a generic page on top (rules + grey text bars, no masthead); the headline is printed on it word by word
const PAGE_W = 0.6, PAGE_D = 0.86, STACK_H = 0.1;
const PAGE_TEX = canvasTex(600, 860, (k, w, h) => { k.fillStyle = "#DCE6E9"; k.fillRect(0, 0, w, h);
  k.fillStyle = "#1B2638"; k.fillRect(24, 22, w - 48, 3); k.fillRect(24, 29, w - 48, 1.5); // generic top rules
  for (let x = 24; x < w - 30; x += 46) { k.fillStyle = "rgba(27,38,56,0.32)"; k.fillRect(x, 10, 30, 5); }
  k.fillStyle = "#1B2638"; k.fillRect(24, 660, w - 48, 2);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 14; r++) { const x = 24 + c * 140, y = 676 + r * 12, ww = 124 - (r === 13 ? 50 : (hash(c, r) * 14)); k.fillStyle = "rgba(27,38,56,0.38)"; k.fillRect(x, y, ww, 6); }
  k.fillStyle = "rgba(27,38,56,0.12)"; k.fillRect(0, 0, w, 2); });
const EDGE_TEX = canvasTex(256, 64, (k, w, h) => { k.fillStyle = "#C9D4D8"; k.fillRect(0, 0, w, h); for (let y = 1; y < h; y += 3) { k.fillStyle = `rgba(90,104,124,${0.25 + 0.25 * hash(y, 9)})`; k.fillRect(0, y, w, 1); } });
const NEWS = new THREE.Group(); stage.add(NEWS);
{ const sm = new THREE.MeshStandardMaterial({ map: EDGE_TEX, roughness: 0.9 }); const st = new THREE.Mesh(new THREE.BoxGeometry(PAGE_W, STACK_H, PAGE_D), [sm, sm, mat("#DCE6E9", { roughness: 0.9 }), sm, sm, sm]);
  st.position.y = STACK_H / 2; st.castShadow = true; st.receiveShadow = true; NEWS.add(st);
  const pg = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_D), new THREE.MeshStandardMaterial({ map: PAGE_TEX, roughness: 0.85 })); pg.rotation.x = -HALF; pg.position.y = STACK_H + 0.0012; pg.receiveShadow = true; NEWS.add(pg); }
const WORDS = ["DON'T", "BUY", "THIS", "JACKET"], WORD_H = 0.056;
const wordTex = WORDS.map((wd) => { const cv = document.createElement("canvas"), k = cv.getContext("2d"); k.font = '400 120px "IDBK"'; const ww = Math.ceil(k.measureText(wd).width) + 12; cv.width = ww; cv.height = 140;
  k.font = '400 120px "IDBK"'; k.fillStyle = "#0B1120"; k.textBaseline = "alphabetic"; k.fillText(wd, 6, 116); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return { tx, ar: ww / 140 }; });
const wordGap = 0.018, wordScale = Math.min(1, (PAGE_W - 0.05 - wordGap * 3) / wordTex.reduce((s, w) => s + w.ar * WORD_H, 0));
const printed = []; { let x = -wordTex.reduce((s, w) => s + w.ar * WORD_H * wordScale, 0) / 2 - wordGap * 1.5;
  wordTex.forEach((w, i) => { const ww = w.ar * WORD_H * wordScale, p = plane(ww, WORD_H * wordScale, w.tx, { depthWrite: false }); p.rotation.x = -HALF; p.position.set(x + ww / 2, STACK_H + 0.002, -0.33); p.renderOrder = 3; NEWS.add(p); printed.push(p); x += ww + wordGap; }); }
const LIE_AT = v3(0, STACK_H + JK_FRONT - 0.002, -0.2); // the jacket lying face-up on the page (collar towards the headline)

// --- Black Friday: sale tags and shopping bags blow past the camera; a date card (FRI · NOV 25 · 2011)
const SALE_TEX = canvasTex(256, 150, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(46, 0); k.lineTo(w - 14, 0); k.quadraticCurveTo(w, 0, w, 14); k.lineTo(w, h - 14); k.quadraticCurveTo(w, h, w - 14, h); k.lineTo(46, h); k.lineTo(0, h / 2); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(30, h / 2, 9, 0, Math.PI * 2); k.fill(); k.fillStyle = "#316879"; k.font = '400 70px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; fitText(k, "SALE", "IDBK", 170, 70); k.fillText("SALE", 150, h / 2 + 4); });
const NTAG = 14, NBAG = 5, storm = [];
for (let i = 0; i < NTAG; i++) { const p = plane(0.085, 0.05, SALE_TEX, { side: THREE.DoubleSide }); p.renderOrder = 8; stage.add(p); storm.push(p); }
for (let i = 0; i < NBAG; i++) { const g = new THREE.Group(); g.add(box(0.06, 0.068, 0.028, i % 2 ? M.teal : M.mint, 0, 0, 0, 0.004)); g.add(box(0.048, 0.01, 0.029, i % 2 ? M.mint : M.teal, 0, 0.016, 0, 0.002));
  [-1, 1].forEach((s) => { const hd = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0025, 6, 20, Math.PI), M.ink); hd.position.set(s * 0.014, 0.034, 0); g.add(hd); }); stage.add(g); storm.push(g); }
const CARD_TEX = (txt, w0 = 680, fs = 74) => canvasTex(w0, 160, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 0, 0, w, h, 34); k.strokeStyle = "rgba(127,231,220,0.7)"; k.lineWidth = 6; k.beginPath(); k.roundRect(5, 5, w - 10, h - 10, 30); k.stroke();
  k.fillStyle = "#F0FDFA"; k.textAlign = "center"; k.textBaseline = "middle"; fitText(k, txt, "IDXB", w - 70, fs); k.fillText(txt, w / 2, h / 2 + 4); });
const dateCard = new THREE.Group(); { dateCard.add(box(0.3, 0.071, 0.006, M.ink, 0, 0, -0.0035, 0.012)); const f = plane(0.296, 0.0697, CARD_TEX("FRI · NOV 25 · 2011")); dateCard.add(f); } stage.add(dateCard);

// --- 135 liters: a glass tank that fills beside the hanging jacket (tick marks on the front pane)
const TK_W = 0.3, TK_H = 0.36, TK_D = 0.24;
const glassMat = new THREE.MeshPhysicalMaterial({ color: "#D9FFF9", transparent: true, opacity: 0.16, roughness: 0.04, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, emissive: "#7FE7DC", emissiveIntensity: 0.05 });
const TANK = new THREE.Group(); stage.add(TANK);
{ const gl = new THREE.Mesh(new THREE.BoxGeometry(TK_W, TK_H, TK_D), glassMat); gl.position.y = TK_H / 2; gl.renderOrder = 4; TANK.add(gl);
  for (const x of [-1, 1]) for (const z of [-1, 1]) TANK.add(box(0.012, TK_H, 0.012, M.ink, x * TK_W / 2, TK_H / 2, z * TK_D / 2, 0.003));
  for (const y of [0.006, TK_H]) for (const z of [-1, 1]) TANK.add(box(TK_W, 0.012, 0.012, M.ink, 0, y, z * TK_D / 2, 0.003));
  for (const y of [0.006, TK_H]) for (const x of [-1, 1]) TANK.add(box(0.012, 0.012, TK_D, M.ink, x * TK_W / 2, y, 0, 0.003));
  for (let k = 1; k <= 5; k++) { const tk = new THREE.Mesh(new THREE.PlaneGeometry(k % 5 ? 0.022 : 0.04, 0.0035), new THREE.MeshBasicMaterial({ color: C.mintw, toneMapped: false, transparent: true, opacity: 0.6 })); tk.position.set(-TK_W / 2 + 0.03, k * TK_H / 5.6, TK_D / 2 + 0.0025); TANK.add(tk); } }
const waterGeo = new THREE.BoxGeometry(TK_W - 0.014, 1, TK_D - 0.014); waterGeo.translate(0, 0.5, 0);
const water = new THREE.Mesh(waterGeo, new THREE.MeshPhysicalMaterial({ color: "#5CE0D2", transparent: true, opacity: 0.72, roughness: 0.08, clearcoat: 1, emissive: "#2BA89C", emissiveIntensity: 0.5, depthWrite: false }));
water.position.y = 0.012; water.renderOrder = 3; TANK.add(water);
const stream = cyl(0.011, 0.011, 1, new THREE.MeshPhysicalMaterial({ color: "#7FE7DC", transparent: true, opacity: 0.6, roughness: 0.05, emissive: "#316879", emissiveIntensity: 0.4 }), 0, 0, 0, 16); stream.geometry.translate(0, 0.5, 0); stream.castShadow = false; TANK.add(stream);
const spout = new THREE.Group(); TANK.add(spout); { const pm = M.metal; const hp = cyl(0.014, 0.014, 0.62, pm, 0.31, 0.47, 0, 16); hp.rotation.z = HALF; spout.add(hp); spout.add(sph(0.016, pm, 0, 0.47, 0)); spout.add(cyl(0.014, 0.012, 0.05, pm, 0, 0.445, 0, 16)); } // a plain pipe in from the right
const SPOUT_Y = 0.42;
const drips = [0, 1, 2, 3, 4, 5].map(() => { const d = sph(0.007, water.material); TANK.add(d); return d; });
const TANK_AT = v3(0.21, 0, 0.02);

// --- two-thirds its weight: a balance (post, beam) — the jacket hangs on the left, a basket of fabric scraps on the right
const BEAM = new THREE.Group(); stage.add(BEAM); const BEAM_X = 0.08, BEAM_Y = 0.8, ARM = 0.25;
BEAM.add(cyl(0.012, 0.012, BEAM_Y, M.metal, 0, BEAM_Y / 2, 0, 20)); BEAM.add(cyl(0.07, 0.08, 0.016, M.ink, 0, 0.008, 0, 40)); BEAM.add(sph(0.016, M.mint, 0, BEAM_Y, 0.0));
const beamBar = new THREE.Group(); beamBar.position.y = BEAM_Y; BEAM.add(beamBar); beamBar.add(box(2 * ARM + 0.03, 0.014, 0.022, M.ink, 0, 0, 0, 0.005));
[-1, 1].forEach((s) => beamBar.add(sph(0.011, M.mint, s * ARM, 0, 0)));
const needle_ = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.07, 12), M.glowMint); needle_.rotation.z = Math.PI; needle_.position.y = -0.045; beamBar.add(needle_); // the balance pointer
const basket = new THREE.Group(); BEAM.add(basket);
{ const bw = cyl(0.085, 0.06, 0.06, M.dark, 0, 0, 0, 36, true); bw.material = bw.material.clone(); bw.material.side = THREE.DoubleSide; basket.add(bw); basket.add(cyl(0.06, 0.06, 0.004, M.dark, 0, -0.03, 0, 36));
  const rim_ = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.004, 8, 40), M.mint); rim_.rotation.x = HALF; rim_.position.y = 0.03; basket.add(rim_);
  [0, 1, 2].forEach((i) => { const a = (i / 3) * Math.PI * 2 + 0.4, top = v3(0, 0.2, 0), bot = v3(Math.cos(a) * 0.082, 0.03, Math.sin(a) * 0.082); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, top.distanceTo(bot), 6), M.slate);
    s.position.copy(top).add(bot).multiplyScalar(0.5); s.quaternion.setFromUnitVectors(v3(0, 1, 0), bot.clone().sub(top).normalize()); basket.add(s); }); }
const BASKET_DROP = 0.2; // basket rim hangs this far under the beam end
const NSC = 16, SC_COL = [M.teal, M.slate, mat("#3E7F8E", { roughness: 0.8 }), M.dark];
const scraps = []; for (let i = 0; i < NSC; i++) { const s = box(0.028 + 0.02 * hash(i, 1), 0.006, 0.02 + 0.016 * hash(i, 2), SC_COL[i % 4], 0, 0, 0, 0.002); stage.add(s); scraps.push(s); }

// --- the pledge (Common Threads): a card with five rows — the second reads REPAIR, the others are bars (sparse type)
const PLEDGE_TEX = canvasTex(600, 380, (k, w, h) => { k.fillStyle = "#0F172A"; rr(k, 0, 0, w, h, 34); k.strokeStyle = "rgba(127,231,220,0.7)"; k.lineWidth = 6; k.beginPath(); k.roundRect(5, 5, w - 10, h - 10, 30); k.stroke();
  [0, 2, 3, 4].forEach((r) => { k.fillStyle = "rgba(124,139,161,0.55)"; rr(k, 56, 42 + r * 66, [300, 0, 250, 280, 320][r], 22, 11); }); });
const pledge = new THREE.Group(); { pledge.add(box(0.25, 0.158, 0.006, M.ink, 0, 0, -0.0035, 0.014)); pledge.add(plane(0.245, 0.155, PLEDGE_TEX)); } stage.add(pledge);
const REP_ROW_TEX = canvasTex(420, 90, (k, w, h) => { k.fillStyle = "#7FE7DC"; rr(k, 0, 0, w, h, 26); k.fillStyle = "#0B1120"; k.textAlign = "center"; k.textBaseline = "middle"; fitText(k, "REPAIR", "IDBK", w - 50, 70); k.fillText("REPAIR", w / 2, h / 2 + 3); });
const repRow = plane(0.17, 0.0364, REP_ROW_TEX); repRow.position.set(-0.012, 0.155 / 2 - (42 + 66 + 11) / 380 * 0.155, 0.002); repRow.renderOrder = 5; pledge.add(repRow);
const repGlow = glowSprite(0.25, 0); repGlow.position.set(-0.012, repRow.position.y, -0.01); pledge.add(repGlow);

// --- the rip, the needle and thread, the stitches and the patch (children of the jacket, on its front face, lower left)
const RIP_AT = v3(-0.062, -0.285, JK_FRONT + 0.0006);
const RIP_TEX = canvasTex(256, 96, (k, w, h) => { k.fillStyle = "#0B1120"; k.beginPath(); k.moveTo(8, h / 2); for (let x = 8; x <= w - 8; x += 12) k.lineTo(x, h / 2 - 8 - 22 * Math.sin(Math.PI * x / w) * (0.6 + 0.4 * hash(x, 1))); for (let x = w - 8; x >= 8; x -= 12) k.lineTo(x, h / 2 + 8 + 20 * Math.sin(Math.PI * x / w) * (0.6 + 0.4 * hash(x, 2))); k.closePath(); k.fill();
  k.strokeStyle = "rgba(159,243,234,0.55)"; k.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = 18 + hash(i, 3) * (w - 36), s = hash(i, 4) > 0.5 ? 1 : -1; k.beginPath(); k.moveTo(x, h / 2 + s * 16 * Math.sin(Math.PI * x / w)); k.lineTo(x + 4, h / 2 + s * (30 * Math.sin(Math.PI * x / w) + 6)); k.stroke(); } });
const rip = plane(0.105, 0.04, RIP_TEX, { depthWrite: false }); rip.position.copy(RIP_AT); rip.rotation.z = -0.12; rip.renderOrder = 3; JK.add(rip);
const stitches = [0, 1, 2, 3, 4, 5].map((i) => { const s = box(0.0035, 0.03, 0.003, M.glowMint, RIP_AT.x - 0.04 + i * 0.016, RIP_AT.y + (-0.04 + i * 0.016) * Math.tan(-0.12), RIP_AT.z + 0.001, 0.0015); s.rotation.z = 0.35; JK.add(s); return s; });
const needleG = new THREE.Group(); { const n = cyl(0.0018, 0.0018, 0.07, M.steel, 0, 0, 0, 10); needleG.add(n); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.0018, 0.012, 10), M.steel); tip.position.y = -0.041; tip.rotation.z = Math.PI; needleG.add(tip);
  const eye = new THREE.Mesh(new THREE.TorusGeometry(0.003, 0.0008, 6, 12), M.steel); eye.position.y = 0.036; needleG.add(eye);
  needleG.add(wire([[0, 0.036, 0], [0.02, 0.07, 0.01], [0.06, 0.08, 0.02], [0.1, 0.06, 0.03], [0.13, 0.1, 0.03]], 0.0013)); needleG.children[needleG.children.length - 1].material = M.glowMint; } stage.add(needleG);
const PATCH_TEX = canvasTex(256, 168, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7FE7DC"); g.addColorStop(1, "#5CE0D2"); k.fillStyle = g; rr(k, 0, 0, w, h, 36);
  k.strokeStyle = "#0F172A"; k.lineWidth = 5; k.setLineDash([14, 10]); k.beginPath(); k.roundRect(16, 16, w - 32, h - 32, 24); k.stroke(); });
const patch = new THREE.Group(); { const b = box(0.122, 0.08, 0.005, mat("#5CE0D2", { roughness: 0.7 }), 0, 0, -0.0026, 0.012); patch.add(b); const f = plane(0.12, 0.078, PATCH_TEX); f.position.z = 0.0002; patch.add(f); } JK.add(patch);
const patchGlow = glowSprite(0.3, 0); stage.add(patchGlow);

// --- no price, no discount: a Black Friday price tag — a "$" with blank digits (struck) and a % OFF sticker (drops off)
const PRICE_TEX = canvasTex(560, 320, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(90, 0); k.lineTo(w - 26, 0); k.quadraticCurveTo(w, 0, w, 26); k.lineTo(w, h - 26); k.quadraticCurveTo(w, h, w - 26, h); k.lineTo(90, h); k.lineTo(0, h / 2); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(56, h / 2, 17, 0, Math.PI * 2); k.fill(); k.font = '400 200px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillStyle = "#316879"; k.fillText("$", 205, h / 2 + 10);
  k.fillStyle = "rgba(124,139,161,0.55)"; rr(k, 290, 120, 92, 112, 18); rr(k, 400, 120, 92, 112, 18); });
const chart = new THREE.Group(); { const f = plane(0.28, 0.16, PRICE_TEX, { side: THREE.DoubleSide }); chart.add(f); const sh = plane(0.28, 0.16, PRICE_TEX, { color: "#1B2638", side: THREE.DoubleSide }); sh.position.set(0.004, -0.004, -0.003); chart.add(sh); } stage.add(chart);
const STICK_TEX = canvasTex(200, 200, (k, w, h) => { k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2); k.fill(); k.strokeStyle = "#0F172A"; k.lineWidth = 5; k.setLineDash([10, 8]); k.beginPath(); k.arc(w / 2, h / 2, w / 2 - 14, 0, Math.PI * 2); k.stroke();
  k.fillStyle = "#0B1120"; k.textAlign = "center"; k.textBaseline = "middle"; k.font = '400 84px "IDBK"'; k.fillText("%", w / 2, h / 2 - 16); k.font = '400 44px "IDBK"'; k.fillText("OFF", w / 2, h / 2 + 44); });
const sticker = plane(0.085, 0.085, STICK_TEX, { side: THREE.DoubleSide }); sticker.renderOrder = 5; chart.add(sticker); const STICK_AT = v3(0.105, 0.05, 0.004);
const strike = box(0.2, 0.02, 0.006, M.ink, -0.04, 0, 0.006, 0.008); strike.rotation.z = 0.5; chart.add(strike); /* across the $ and its blank digits */

// --- buy less: a rail with copies of the jacket (simplified, no details) that thin out to the one
const RAIL = new THREE.Group(); stage.add(RAIL); const RAIL_Y = 0.70;
const railBar = cyl(0.007, 0.007, 1, M.steel, 0, RAIL_Y, 0, 14); railBar.rotation.z = HALF; RAIL.add(railBar);
const railPosts = [-1, 1].map((s) => { const p = new THREE.Group(); p.add(cyl(0.008, 0.008, RAIL_Y, M.steel, 0, RAIL_Y / 2, 0, 12)); p.add(box(0.012, 0.012, 0.2, M.ink, 0, 0.006, 0, 0.003)); RAIL.add(p); return p; });
const COPY_X = [-0.44, -0.22, 0.22, 0.44], copies = COPY_X.map((x, i) => { const c = makeJacket(i % 2 ? "#3A7C8B" : "#28606E", JK_TRIM, false); c.add(makeHanger()); c.position.set(x, RAIL_Y - HOOK_Y, -0.06 - 0.02 * (i % 2)); c.scale.setScalar(0.92); stage.add(c); return c; });

// --- keep it longer: a lifespan bar with ticks under the jacket; later your product stands on it
const LIFE = new THREE.Group(); stage.add(LIFE); const LIFE_Y = 0.13;
const lifeBar = box(1, 0.016, 0.03, M.glowMint, 0, 0, 0, 0.006); LIFE.add(lifeBar);
const lifeTicks = Array.from({ length: 13 }, (_, i) => { const tk = box(0.006, i % 4 === 0 ? 0.04 : 0.026, 0.006, M.white, 0, -0.018, 0.012, 0.002); LIFE.add(tk); return tk; });
const lifeCap = sph(0.016, M.white); LIFE.add(lifeCap);

// --- payoff: your product (generic teal device), a repair tag with a wrench on a string, a small SALE receipt
const PRODUCT = new THREE.Group(); stage.add(PRODUCT);
PRODUCT.add(box(0.16, 0.22, 0.11, M.teal, 0, 0.11, 0, 0.024)); { const scr = plane(0.116, 0.088, canvasTex(160, 120, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7FE7DC"); g.addColorStop(1, "#316879"); k.fillStyle = g; rr(k, 0, 0, w, h, 14); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(w / 2, h / 2, 22, 0, Math.PI * 2); k.fill(); })); scr.position.set(0, 0.14, 0.0556); PRODUCT.add(scr); }
PRODUCT.add(cyl(0.016, 0.016, 0.012, M.mint, 0, 0.226, 0, 24)); const PROD_TOP = v3(0.07, 0.205, 0.0);
const WRENCH_TEX = canvasTex(256, 150, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(46, 0); k.lineTo(w - 14, 0); k.quadraticCurveTo(w, 0, w, 14); k.lineTo(w, h - 14); k.quadraticCurveTo(w, h, w - 14, h); k.lineTo(46, h); k.lineTo(0, h / 2); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(30, h / 2, 9, 0, Math.PI * 2); k.fill();
  k.save(); k.translate(150, h / 2); k.rotate(-0.7); k.fillStyle = "#316879"; rr(k, -10, -6, 92, 20, 10); k.beginPath(); k.arc(-18, 4, 30, 0, Math.PI * 2); k.fill(); k.fillStyle = "#F0FDFA"; k.fillRect(-56, -4, 34, 16); k.restore(); });
const repTag = new THREE.Group(); { const f = plane(0.1, 0.0586, WRENCH_TEX, { side: THREE.DoubleSide }); f.position.set(0, -0.1, 0.002); f.rotation.z = -HALF; repTag.add(f);
  const str = cyl(0.0012, 0.0012, 0.05, M.slate, 0, -0.025, 0, 6); repTag.add(str); } stage.add(repTag);
const RECEIPT_TEX = canvasTex(150, 280, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(0, 0); k.lineTo(w, 0); k.lineTo(w, h - 14); for (let x = w; x >= 0; x -= 15) k.lineTo(x, h - ((x / 15) % 2 ? 0 : 14)); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.textAlign = "center"; k.textBaseline = "middle"; fitText(k, "SALE", "IDBK", w - 30, 46); k.fillText("SALE", w / 2, 40); for (let r = 0; r < 6; r++) { k.fillStyle = "rgba(27,38,56,0.35)"; k.fillRect(20, 84 + r * 26, (r % 2 ? 70 : 100), 8); k.fillRect(w - 44, 84 + r * 26, 24, 8); } });
const receipt = plane(0.06, 0.112, RECEIPT_TEX, { side: THREE.DoubleSide }); receipt.renderOrder = 4; stage.add(receipt);
