// ------------------------------------------------------------------ props (illustration): an ORIGINAL packing bench — a generic retail
// pack (a printed card backer with a hang slot, a clear hard-plastic clamshell sealed around it, a generic portable speaker held by two
// plastic-coated wire ties), generic scissors, a plain kraft cardboard box with a lid, a tear strip and a pull tab, a generic recycling
// mark, a generic check seal (not Amazon's certification logo), a blank shipping label (bars only, no text), 19 small boxes, an extra
// shipping box, a wall of shipping boxes, your own taped package, date chips. No Amazon logo, smile arrow, box print or real product.
// Palette: app.werbens.com (navy / teal / mint / white; amber only for the "rage" burst); kraft for the cardboard.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), steel: mat("#D5DEE6", { roughness: 0.16, metalness: 0.9 }),
  slate: mat("#7C8BA1", { roughness: 0.45 }), teal: mat(C3.teal, { roughness: 0.35 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  kraft: new THREE.MeshStandardMaterial({ color: "#B48C5C", roughness: 0.88 }), kraftIn: new THREE.MeshStandardMaterial({ color: "#C9A677", roughness: 0.9 }),
  kraftDark: new THREE.MeshStandardMaterial({ color: "#8E6B45", roughness: 0.88 }),
  tape: new THREE.MeshPhysicalMaterial({ color: "#D8C9A6", roughness: 0.18, clearcoat: 1, transparent: true, opacity: 0.92 }),
  glowMint: mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.9, roughness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const decal = (w, h, map, o = {}) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.7, ...o })); p.receiveShadow = true; return p; };
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

// --- the product: a generic portable speaker (teal body, round grille, mint ring, three buttons)
const PW = 0.13, PH = 0.17, PD = 0.05;
const PROD_TEX = canvasTex(390, 510, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#3A7A8C"); g.addColorStop(1, "#24566A"); k.fillStyle = g; rr(k, 0, 0, w, h, 40);
  const cx = w / 2, cy = h * 0.47, R = w * 0.38; k.fillStyle = "#0F172A"; k.beginPath(); k.arc(cx, cy, R, 0, 2 * Math.PI); k.fill();
  k.fillStyle = "#3B5C6C"; for (let y = -R; y <= R; y += 15) for (let x = -R; x <= R; x += 15) if (x * x + y * y < (R - 12) ** 2) { k.beginPath(); k.arc(cx + x, cy + y, 4.2, 0, 2 * Math.PI); k.fill(); }
  k.strokeStyle = "#7FE7DC"; k.lineWidth = 10; k.beginPath(); k.arc(cx, cy, R + 4, 0, 2 * Math.PI); k.stroke();
  k.fillStyle = "#7FE7DC"; rr(k, cx - 46, 34, 92, 12, 6); k.fillStyle = "#F0FDFA"; [-60, 0, 60].forEach((dx) => { k.beginPath(); k.arc(cx + dx, h - 50, 14, 0, 2 * Math.PI); k.fill(); }); });
const PROD = new THREE.Group(); stage.add(PROD);
{ PROD.add(box(PW, PH, PD, M.teal, 0, 0, 0, 0.018)); const f = new THREE.Mesh(new THREE.PlaneGeometry(PW * 0.97, PH * 0.97), new THREE.MeshStandardMaterial({ map: PROD_TEX, roughness: 0.4 })); f.position.z = PD / 2 + 0.0008; PROD.add(f); }
const prodGlow = glowSprite(0.42, 0); stage.add(prodGlow);

// --- the retail pack: card backer (hang slot, generic print) + clear clamshell (front shell with a bubble, back plate) + wire ties
const CB_W = 0.26, CB_H = 0.36, FL_W = 0.28, FL_H = 0.38, BUB_W = 0.17, BUB_H = 0.22, BUB_D = 0.072, PROD_Y = 0.165;
const CARD_TEX = canvasTex(520, 720, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1B3A4E"); g.addColorStop(1, "#0F172A"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.fillStyle = "#7FE7DC"; k.fillRect(0, 0, w, 92); k.fillStyle = "#0B1120"; rr(k, w / 2 - 50, 26, 100, 22, 11); k.beginPath(); k.arc(w / 2, 37, 20, 0, 2 * Math.PI); k.fill(); // hang slot
  const rg = k.createRadialGradient(w / 2, h * 0.53, 10, w / 2, h * 0.53, w * 0.45); rg.addColorStop(0, "rgba(127,231,220,0.35)"); rg.addColorStop(1, "rgba(127,231,220,0)"); k.fillStyle = rg; k.fillRect(0, 0, w, h);
  k.fillStyle = "#F0FDFA"; k.beginPath(); for (let i = 0; i < 24; i++) { const a = (i * Math.PI) / 12, r = i % 2 ? 34 : 52; k.lineTo(w - 78 + r * Math.cos(a), 160 + r * Math.sin(a)); } k.closePath(); k.fill(); // a generic starburst
  k.fillStyle = "rgba(240,253,250,0.85)"; rr(k, 40, h - 92, 200, 18, 9); k.fillStyle = "rgba(127,231,220,0.7)"; rr(k, 40, h - 60, 140, 14, 7); k.fillStyle = "rgba(240,253,250,0.85)"; rr(k, 36, 130, 150, 22, 11); rr(k, 36, 166, 100, 14, 7); });
const PACK = new THREE.Group(); stage.add(PACK);
const PACK_CARD = new THREE.Group(); PACK.add(PACK_CARD);
{ const em = mat("#D8E3E6", { roughness: 0.8, clearcoat: 0 }), fm = new THREE.MeshStandardMaterial({ map: CARD_TEX, roughness: 0.55 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(CB_W, CB_H, 0.004), [em, em, em, em, fm, em]); m.position.y = CB_H / 2; m.castShadow = true; m.receiveShadow = true; PACK_CARD.add(m); }
const plastic = (o = 0.2, side = THREE.FrontSide) => new THREE.MeshPhysicalMaterial({ color: "#EAF6F5", roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: o, depthWrite: false, side, envMapIntensity: 2.2 });
const GLARE_TEX = canvasTex(256, 256, (k, w, h) => { const g = k.createLinearGradient(0, h, w, 0); g.addColorStop(0.28, "rgba(255,255,255,0)"); g.addColorStop(0.4, "rgba(255,255,255,0.55)"); g.addColorStop(0.46, "rgba(255,255,255,0.08)"); g.addColorStop(0.58, "rgba(255,255,255,0.3)"); g.addColorStop(0.64, "rgba(255,255,255,0)"); k.fillStyle = g; k.fillRect(0, 0, w, h); });
function rimFrame(w, h, z, op) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: "#F0FDFA", transparent: true, opacity: op, depthWrite: false, toneMapped: false }), t = 0.0028;
  for (const [x, y, ww, hh] of [[0, h / 2 - 0.008, w - 0.016, t], [0, -h / 2 + 0.008, w - 0.016, t], [w / 2 - 0.008, 0, t, h - 0.016], [-w / 2 + 0.008, 0, t, h - 0.016]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(ww, hh), m); p.position.set(x, y, z); g.add(p); } return g; }
// front shell: hinged along its bottom edge (group origin = bottom edge of the flange, at the card's front)
const SHELL = new THREE.Group(); SHELL.position.set(0, (CB_H - FL_H) / 2, 0.0045); PACK.add(SHELL);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(FL_W, FL_H), plastic(0.16, THREE.DoubleSide)); fl.position.set(0, FL_H / 2, 0); fl.renderOrder = 4; SHELL.add(fl);
  const bub = new THREE.Mesh(new RoundedBoxGeometry(BUB_W, BUB_H, BUB_D, 4, 0.022), plastic(0.2)); bub.position.set(0, PROD_Y - (CB_H - FL_H) / 2, BUB_D / 2 - 0.004); bub.renderOrder = 5; SHELL.add(bub);
  const bubB = new THREE.Mesh(bub.geometry, plastic(0.1, THREE.BackSide)); bubB.position.copy(bub.position); bubB.renderOrder = 4; SHELL.add(bubB);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(BUB_W * 0.96, BUB_H * 0.96), new THREE.MeshBasicMaterial({ map: GLARE_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0.85 }));
  gl.position.set(bub.position.x, bub.position.y, BUB_D - 0.003); gl.renderOrder = 6; SHELL.add(gl);
  const fr = rimFrame(FL_W, FL_H, 0.0015, 0.55); fr.position.y = FL_H / 2; SHELL.add(fr); const fr2 = rimFrame(BUB_W + 0.03, BUB_H + 0.03, 0.002, 0.35); fr2.position.y = bub.position.y; SHELL.add(fr2); }
const BACKP = new THREE.Group(); BACKP.position.set(0, (CB_H - FL_H) / 2, -0.0045); PACK.add(BACKP);
{ const bp = new THREE.Mesh(new THREE.PlaneGeometry(FL_W, FL_H), plastic(0.14, THREE.DoubleSide)); bp.position.y = FL_H / 2; bp.renderOrder = 3; BACKP.add(bp); const fr = rimFrame(FL_W, FL_H, -0.0015, 0.45); fr.position.y = FL_H / 2; BACKP.add(fr); }
const PROD_IN_PACK = v3(0, PROD_Y, 0.004 + PD / 2);
// wire ties: plastic-coated wire around the product's waist (two half loops each, so they can snap at the front)
class Ell extends THREE.Curve { constructor(a, b, t0, t1) { super(); this.a = a; this.b = b; this.t0 = t0; this.t1 = t1; } getPoint(u, o = new THREE.Vector3()) { const th = this.t0 + (this.t1 - this.t0) * u; return o.set(this.a * Math.cos(th), 0, this.b * Math.sin(th)); } }
const TIE_A = PW / 2 + 0.005, TIE_B = PD / 2 + 0.008, TIE_Y = [0.048, -0.05];
const ties = TIE_Y.map((dy) => [[HALF, 1.5 * Math.PI], [-HALF, HALF]].map(([a, b]) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.TubeGeometry(new Ell(TIE_A, TIE_B, a, b), 40, 0.0032, 8, false), M.white); m.castShadow = true; g.add(m); stage.add(g); g.userData.dy = dy; return g; }));
const BURST_TEX = canvasTex(512, 512, (k, w, h) => { k.lineCap = "round"; k.lineJoin = "round"; for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * Math.PI + 0.2, r0 = 170 + 20 * hash(i, 5), r1 = 236;
  k.strokeStyle = i % 2 ? "#F59E0B" : "#7FE7DC"; k.lineWidth = 17; k.beginPath(); const mx = (r0 + r1) / 2, ja = 0.07; k.moveTo(w / 2 + r0 * Math.cos(a), h / 2 + r0 * Math.sin(a)); k.lineTo(w / 2 + mx * Math.cos(a + ja), h / 2 + mx * Math.sin(a + ja)); k.lineTo(w / 2 + r1 * Math.cos(a), h / 2 + r1 * Math.sin(a)); k.stroke(); } });
const burst = plane(0.62, 0.62, BURST_TEX, { depthWrite: false, depthTest: false }); burst.renderOrder = 9; stage.add(burst);

// --- scissors: two steel blades and teal handle loops around a pivot screw (local: blades along +x, pivot at the origin)
function bladeShape(sg) { const s = new THREE.Shape(); s.moveTo(-0.012, 0.009 * sg); s.lineTo(0.03, 0.0105 * sg); s.lineTo(0.15, 0.0016 * sg); s.lineTo(0.151, -0.0006 * sg); s.lineTo(0.03, -0.0035 * sg); s.lineTo(-0.012, -0.007 * sg); s.closePath(); return s; }
const SC = new THREE.Group(); stage.add(SC); // posed by quaternion (frame part)
const scHalves = [1, -1].map((sg) => { const g = new THREE.Group(); const bg = new THREE.ExtrudeGeometry(bladeShape(sg), { depth: 0.0024, bevelEnabled: false }); bg.translate(0, 0, sg > 0 ? 0.0002 : -0.0026);
  const bl = new THREE.Mesh(bg, M.steel); bl.castShadow = true; g.add(bl); const sh = box(0.036, 0.009, 0.006, M.ink, -0.028, -0.004 * sg, sg * 0.0012, 0.003); sh.rotation.z = -0.22 * sg; g.add(sh);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.019, 0.0058, 10, 28), sg > 0 ? M.mint : M.teal); ring.scale.set(1.25, 0.9, 1); ring.position.set(-0.066, -0.016 * sg, sg * 0.0012); ring.castShadow = true; g.add(ring); SC.add(g); return g; });
{ const s = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.009, 16), M.steel); s.rotation.x = HALF; SC.add(s); }
const scOpen = (a) => { scHalves[0].rotation.z = a / 2; scHalves[1].rotation.z = -a / 2; };

// --- kraft boxes (lid hinged on the back edge): the product's own box and, in the payoff, your own taped package
const BX = 0.16, BY = 0.072, BZ = 0.2, WT = 0.004;
function makeBox(m, mi) { const g = new THREE.Group(); g.add(box(BX, WT, BZ, m, 0, WT / 2, 0, 0.001));
  for (const [w, d, x, z] of [[BX, WT, 0, BZ / 2 - WT / 2], [BX, WT, 0, -BZ / 2 + WT / 2], [WT, BZ - 2 * WT, BX / 2 - WT / 2, 0], [WT, BZ - 2 * WT, -BX / 2 + WT / 2, 0]]) g.add(box(w, BY, d, m, x, BY / 2, z, 0.001));
  const inner = new THREE.Mesh(new THREE.PlaneGeometry(BX - 2 * WT, BZ - 2 * WT), mi); inner.rotation.x = -HALF; inner.position.y = WT + 0.0005; inner.receiveShadow = true; g.add(inner);
  const lid = new THREE.Group(); lid.position.set(0, BY, -BZ / 2); g.add(lid); const lm = box(BX + 0.002, WT, BZ + 0.002, m, 0, WT / 2, BZ / 2, 0.001); lid.add(lm);
  const flap = box(BX - 0.01, 0.022, WT, m, 0, -0.011 + WT / 2, BZ + 0.001 - WT / 2, 0.001); lid.add(flap); // tuck flap
  g.userData = { lid }; stage.add(g); return g; }
const BOX = makeBox(M.kraft, M.kraftIn), PKG = makeBox(M.kraftDark, M.kraftIn);
const boxGlow = glowSprite(0.5, 0); stage.add(boxGlow);
// tear strip + pull tab on the front wall (anchored at the left end so it can zip open / be pulled away)
function tearStrip(parent) { const gg = new THREE.PlaneGeometry(BX * 0.9, 0.009); gg.translate((BX * 0.9) / 2, 0, 0); const s = new THREE.Mesh(gg, M.glowMint.clone()); s.position.set(-BX * 0.45, BY - 0.015, BZ / 2 + 0.0012); parent.add(s);
  const tg = new THREE.Shape(); tg.moveTo(0, -0.008); tg.lineTo(0.016, -0.008); tg.lineTo(0.022, 0); tg.lineTo(0.016, 0.008); tg.lineTo(0, 0.008); tg.closePath(); const tab = new THREE.Mesh(new THREE.ShapeGeometry(tg), M.glowMint.clone()); tab.position.set(-BX * 0.45 - 0.02, BY - 0.015, BZ / 2 + 0.0016); parent.add(tab); return { s, tab }; }
const BOX_TEAR = tearStrip(BOX), PKG_TEAR = tearStrip(PKG);
const RECY_TEX = canvasTex(256, 256, (k, w, h) => { k.strokeStyle = "#1B2638"; k.fillStyle = "#1B2638"; k.lineWidth = 20; k.lineCap = "round"; const c = [w / 2, h / 2 + 10], R = 92;
  for (let i = 0; i < 3; i++) { const a0 = -HALF + (i * 2 * Math.PI) / 3, a1 = a0 + (2 * Math.PI) / 3, p = (a) => [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)], s = p(a0 + 0.42), e = p(a1 - 0.5);
    k.beginPath(); k.moveTo(...s); k.lineTo(...e); k.stroke(); const dx = e[0] - s[0], dy = e[1] - s[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; // arrow head
    k.beginPath(); k.moveTo(e[0] + ux * 26, e[1] + uy * 26); k.lineTo(e[0] - uy * 24, e[1] + ux * 24); k.lineTo(e[0] + uy * 24, e[1] - ux * 24); k.closePath(); k.fill(); } }); // a generic recycling mark (three chasing arrows)
const SEAL_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#7FE7DC"; k.beginPath(); for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16, r = i % 2 ? 112 : 124; k.lineTo(w / 2 + r * Math.cos(a), h / 2 + r * Math.sin(a)); } k.closePath(); k.fill();
  k.strokeStyle = "#316879"; k.lineWidth = 8; k.beginPath(); k.arc(w / 2, h / 2, 92, 0, 2 * Math.PI); k.stroke(); k.strokeStyle = "#0F172A"; k.lineWidth = 24; k.lineCap = "round"; k.lineJoin = "round";
  k.beginPath(); k.moveTo(78, 132); k.lineTo(112, 166); k.lineTo(180, 94); k.stroke(); }); // a generic check seal (not a certification logo)
const LABEL_TEX = canvasTex(400, 260, (k, w, h) => { k.fillStyle = "#F8FAFC"; rr(k, 0, 0, w, h, 14); k.fillStyle = "#316879"; k.fillRect(0, 0, w, 34);
  k.fillStyle = "#1B2638"; for (let i = 0, x = 24; x < w - 30; i++) { const bw = [3, 6, 2, 4, 8][Math.floor(hash(i, 9) * 5)]; k.fillRect(x, 170, bw, 66); x += bw + 3 + Math.floor(hash(i, 8) * 4); } // barcode bars
  k.fillStyle = "rgba(27,38,56,0.55)"; rr(k, 24, 56, 220, 16, 8); rr(k, 24, 86, 300, 16, 8); rr(k, 24, 116, 180, 16, 8); k.fillStyle = "#7FE7DC"; rr(k, w - 92, 56, 66, 66, 10); }); // a blank shipping label
const lidDecal = (w, h, tex, x, z, y = WT + 0.0006) => { const d = decal(w, h, tex); d.rotation.x = -HALF; d.position.set(x, y, z); BOX.userData.lid.add(d); return d; };
const recyMark = lidDecal(0.05, 0.05, RECY_TEX, -0.042, BZ - 0.048), sealMark = lidDecal(0.056, 0.056, SEAL_TEX, 0.04, BZ - 0.05, WT + 0.0008), shipLabel = lidDecal(0.11, 0.0715, LABEL_TEX, 0, 0.066, WT + 0.001);
const recyGlow = glowSprite(0.16, 0), sealGlow = glowSprite(0.2, 0); stage.add(recyGlow, sealGlow);
// your own package: heavy tape over the lid seam and across the lid, down the front
const pkgTape = [[0.05, BZ + 0.004, 0, BZ / 2, 0], [BX + 0.006, 0.05, 0, BZ * 0.58, 0]].map(([w, d, x, z]) => { const m = box(w, 0.0016, d, M.tape, x, WT + 0.0012, z, 0.0006); PKG.userData.lid.add(m); return m; });
{ const fr = box(0.05, 0.05, 0.0016, M.tape, 0, BY - 0.02, BZ / 2 + 0.0012, 0.0006); PKG.add(fr); pkgTape.push(fr); }
const pkgGlow = glowSprite(0.42, 0); stage.add(pkgGlow);

// --- 19 small boxes (the launch products): kraft, a mint tear-strip band; rows of 5 + 5 + 5 + 4 behind the bench
const MINI_TEX = canvasTex(120, 150, (k, w, h) => { k.fillStyle = "#B48C5C"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; k.fillRect(0, 26, w, 9); k.fillStyle = "rgba(27,38,56,0.55)"; rr(k, 18, 70, 60, 10, 5); rr(k, 18, 92, 40, 10, 5); });
const MINI_POS = []; [[5, -0.32], [5, -0.46], [5, -0.6], [4, -0.74]].forEach(([n, z], r) => { for (let i = 0; i < n; i++) MINI_POS.push(v3(0.06 + (i - (n - 1) / 2) * 0.12, 0, z)); });
const minis = MINI_POS.map(() => { const sm = M.kraft, fm = new THREE.MeshStandardMaterial({ map: MINI_TEX, roughness: 0.85 }); const g = new THREE.BoxGeometry(0.08, 0.1, 0.055); g.translate(0, 0.05, 0);
  const m = new THREE.Mesh(g, [sm, sm, sm, sm, fm, sm]); m.castShadow = true; m.receiveShadow = true; stage.add(m); return m; });

// --- the extra shipping box (open at the bottom; packing tape over the top)
const OX = 0.25, OY = 0.15, OZ = 0.29;
const OVER = new THREE.Group(); stage.add(OVER);
{ OVER.add(box(OX, WT, OZ, M.kraft, 0, OY - WT / 2, 0, 0.001)); for (const [w, d, x, z] of [[OX, WT, 0, OZ / 2 - WT / 2], [OX, WT, 0, -OZ / 2 + WT / 2], [WT, OZ, OX / 2 - WT / 2, 0], [WT, OZ, -OX / 2 + WT / 2, 0]]) OVER.add(box(w, OY, d, M.kraft, x, OY / 2, z, 0.001));
  OVER.add(box(0.05, 0.0016, OZ + 0.004, M.tape, 0, OY + 0.0008, 0, 0.0006)); OVER.add(box(0.05, 0.05, 0.0016, M.tape, 0, OY - 0.025, OZ / 2 + 0.0008, 0.0006)); }

// --- a wall of shipping boxes (5 × 8) behind the bench; instanced
const WB = [0.12, 0.088, 0.1], WCOLS = 5, WROWS = 8, WALL_N = WCOLS * WROWS;
const WALL_FRONT = canvasTex(240, 176, (k, w, h) => { k.fillStyle = "#B48C5C"; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(216,201,166,0.95)"; k.fillRect(w / 2 - 22, 0, 44, 46); k.fillStyle = "#F8FAFC"; rr(k, 26, 92, 92, 56, 6); k.fillStyle = "rgba(27,38,56,0.5)"; k.fillRect(36, 104, 60, 6); k.fillRect(36, 118, 44, 6); k.strokeStyle = "rgba(60,40,20,0.35)"; k.lineWidth = 4; k.strokeRect(2, 2, w - 4, h - 4); });
const WALL_TOP = canvasTex(240, 200, (k, w, h) => { k.fillStyle = "#BE9766"; k.fillRect(0, 0, w, h); k.fillStyle = "rgba(216,201,166,0.95)"; k.fillRect(w / 2 - 22, 0, 44, h); k.fillStyle = "rgba(60,40,20,0.35)"; k.fillRect(0, h / 2 - 1, w, 2); });
const WALL = new THREE.InstancedMesh(new THREE.BoxGeometry(...WB), [M.kraft, M.kraft, new THREE.MeshStandardMaterial({ map: WALL_TOP, roughness: 0.85 }), M.kraft, new THREE.MeshStandardMaterial({ map: WALL_FRONT, roughness: 0.85 }), M.kraft], WALL_N);
WALL.castShadow = true; WALL.receiveShadow = true; WALL.frustumCulled = false; stage.add(WALL);
const WALL_AT = []; for (let r = 0; r < WROWS; r++) for (let c = 0; c < WCOLS; c++) { const i = WALL_AT.length; WALL_AT.push({ r, c, p: v3(0.18 + (c - 2) * 0.128 + (hash(i, 31) - 0.5) * 0.012, WB[1] / 2 + r * (WB[1] + 0.003), -0.34 + (hash(i, 32) - 0.5) * 0.02), ry: (hash(i, 33) - 0.5) * 0.12 }); }
{ const col = new THREE.Color(); WALL_AT.forEach((w, i) => { col.setHSL(0.09, 0.32, 0.5 + 0.12 * hash(i, 34)); WALL.setColorAt(i, col); }); }

// --- date chips (dark pill, mint text)
const chipTex = (txt, w = 360) => canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
  k.fillStyle = "#F0FDFA"; k.font = '400 96px "IDBK"'; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); });
const chips = [["2008", 360, 0.12], ["BY 2017", 520, 0.173]].map(([y, w, s]) => { const p = plane(s, 0.05, chipTex(y, w)); p.renderOrder = 8; p.material.depthTest = false; stage.add(p); return p; });
