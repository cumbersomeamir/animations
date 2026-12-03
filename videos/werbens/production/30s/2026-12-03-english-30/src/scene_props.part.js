// ------------------------------------------------------------------ props (illustration): an ORIGINAL test bench — a generic blender
// (no Blendtec logo, colours or jar shape), an ordinary smartphone with a generic screen, odd test objects (golf ball, marbles, a plain
// can, a rake handle), a clapperboard, a camera on a tripod, a generic figure in a lab coat (the founder; not a likeness), video tiles,
// six day tiles, a $50 tag, a wall of 120 tiles, a question card, your product, people and a loop arrow. Palette: app.werbens.com.
const HALF = Math.PI / 2;
scene.fog.near = 3.2; // english-30: the wall shot sits ~3 m out; push the fog back so it keeps its contrast
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), metal: mat("#94A3B8", { roughness: 0.25, metalness: 0.6 }),
  steel: mat("#CBD5E1", { roughness: 0.18, metalness: 0.85 }), slate: mat("#7C8BA1", { roughness: 0.45 }), teal: mat(C3.teal, { roughness: 0.35 }), mint: mat(C3.mint, { roughness: 0.3 }),
  white: mat(C3.mintw, { roughness: 0.5, clearcoat: 0.3 }), bench: mat("#14203A", { roughness: 0.5, clearcoat: 0.4 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24, open = false) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const sph = (r, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), m); o.position.set(x, y, z); o.castShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
function makePawn(m, s = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.014 * s, 0.026 * s, 6, 16), m); b.position.y = 0.027 * s; b.castShadow = true; g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.012 * s, 24, 16), m); hd.position.y = 0.064 * s; hd.castShadow = true; g.add(hd); g.userData.head = hd; return g; }

// --- the bench and the blender (generic: dark base, round tapered glass jar, steel blades)
const BENCH_TOP = 0.085;
const bench = box(0.66, BENCH_TOP, 0.3, M.bench, 0, BENCH_TOP / 2, 0, 0.008); stage.add(bench);
const benchTrim = box(0.66, 0.006, 0.006, mat(C3.mint, { emissive: C.mint, emissiveIntensity: 0.4 }), 0, BENCH_TOP - 0.008, 0.151, 0.002); stage.add(benchTrim);
const BL = new THREE.Group(); BL.position.set(0, BENCH_TOP, 0); stage.add(BL);
BL.add(box(0.15, 0.09, 0.14, M.dark, 0, 0.045, 0, 0.014)); BL.add(box(0.152, 0.012, 0.142, M.ink, 0, 0.004, 0, 0.004));
const dial = cyl(0.016, 0.016, 0.01, M.metal, 0, 0.045, 0.072, 32); dial.rotation.x = HALF; BL.add(dial);
const dialRing = new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.0022, 8, 40), new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false })); dialRing.position.set(0, 0.045, 0.071); BL.add(dialRing);
BL.add(cyl(0.064, 0.068, 0.022, M.ink, 0, 0.1, 0, 40));
const JAR_B = 0.111, JAR_H = 0.26, JAR_RB = 0.056, JAR_RT = 0.078;
const glassMat = new THREE.MeshPhysicalMaterial({ color: "#D9FFF9", transparent: true, opacity: 0.2, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide, depthWrite: false, emissive: "#7FE7DC", emissiveIntensity: 0.05 });
const jar = new THREE.Mesh(new THREE.CylinderGeometry(JAR_RT, JAR_RB, JAR_H, 64, 1, true), glassMat); jar.position.y = JAR_B + JAR_H / 2; jar.renderOrder = 3; BL.add(jar);
const jarRim = new THREE.Mesh(new THREE.TorusGeometry(JAR_RT, 0.0028, 8, 64), new THREE.MeshPhysicalMaterial({ color: "#E6FFFB", roughness: 0.1, clearcoat: 1, emissive: C.mint, emissiveIntensity: 0.25 })); jarRim.rotation.x = HALF; jarRim.position.y = JAR_B + JAR_H; BL.add(jarRim);
const jarFloor = new THREE.Mesh(new THREE.CircleGeometry(JAR_RB, 48), mat("#0E1A2C", { roughness: 0.3 })); jarFloor.rotation.x = -HALF; jarFloor.position.y = JAR_B + 0.002; BL.add(jarFloor);
const handle = new THREE.Group(); BL.add(handle); handle.add(box(0.05, 0.016, 0.022, M.ink, 0.093, JAR_B + 0.205, 0, 0.006), box(0.04, 0.016, 0.022, M.ink, 0.084, JAR_B + 0.045, 0, 0.006), box(0.02, 0.176, 0.026, M.ink, 0.112, JAR_B + 0.125, 0, 0.008)); // a blender-style grip (not a mug handle)
for (let k = 1; k <= 4; k++) { const tk = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.0022), new THREE.MeshBasicMaterial({ color: C.mintw, toneMapped: false, transparent: true, opacity: 0.55 })); const y = JAR_B + 0.04 * k, r = JAR_RB + (JAR_RT - JAR_RB) * (0.04 * k) / JAR_H; tk.position.set(-0.012, y, r + 0.0015); tk.rotation.y = -0.15; BL.add(tk); }
const blades = new THREE.Group(); blades.position.y = JAR_B + 0.018; BL.add(blades); blades.add(cyl(0.008, 0.01, 0.016, M.steel, 0, -0.006, 0, 20));
[0, HALF].forEach((a, i) => { const b = box(0.085, 0.0035, 0.014, M.steel, 0, 0.002 + i * 0.003, 0, 0.0015); b.rotation.y = a; b.rotation.x = i ? 0.25 : -0.25; blades.add(b); });
const JAR_MOUTH = () => BL.localToWorld(v3(0, JAR_B + JAR_H, 0));
// dust inside the jar (the verdict you can see): a filled tapered volume whose level rises
const DUST_TEX = canvasTex(256, 256, (k, w, h) => { k.fillStyle = "#6B7A90"; k.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = (i * 73.13) % w, y = (i * 151.7) % h, r = 1 + ((i * 7) % 5); k.fillStyle = i % 9 === 0 ? "rgba(127,231,220,0.55)" : `rgba(${i % 2 ? 40 : 160},${i % 2 ? 52 : 172},${i % 2 ? 70 : 190},0.35)`; k.beginPath(); k.arc(x, y, r, 0, Math.PI * 2); k.fill(); } });
DUST_TEX.wrapS = DUST_TEX.wrapT = THREE.RepeatWrapping;
const dustGeo = new THREE.CylinderGeometry(JAR_RT - 0.004, JAR_RB - 0.003, 1, 40, 1, false); dustGeo.translate(0, 0.5, 0);
const dustMat = new THREE.MeshStandardMaterial({ map: DUST_TEX, color: "#9AA8BC", roughness: 1, transparent: true, opacity: 0.9, depthWrite: false });
const dust = new THREE.Mesh(dustGeo, dustMat); dust.position.y = JAR_B + 0.004; dust.renderOrder = 2; BL.add(dust);
// smoke puffs out of the jar mouth (a pool of soft grey sprites, deterministic per event)
const SMOKE_TEX = canvasTex(128, 128, (k, w) => { const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(176,188,204,0.9)"); g.addColorStop(0.5, "rgba(120,134,154,0.45)"); g.addColorStop(1, "rgba(120,134,154,0)"); k.fillStyle = g; k.fillRect(0, 0, w, w); });
const PUFF_N = 7, PUFFS = []; const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
function makePuffs(n) { const a = []; for (let i = 0; i < n * PUFF_N; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: SMOKE_TEX, transparent: true, depthWrite: false, opacity: 0 })); s.renderOrder = 7; stage.add(s); a.push(s); } return a; }
// shards of the phone swirling in the jar
const NSH = 64, shards = new THREE.InstancedMesh(new THREE.BoxGeometry(0.011, 0.016, 0.0025), new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.2 }), NSH); stage.add(shards);
const SH_COL = [new THREE.Color("#0F172A"), new THREE.Color(C3.mint), new THREE.Color("#7C8BA1"), new THREE.Color("#1C3350")]; for (let i = 0; i < NSH; i++) shards.setColorAt(i, SH_COL[i % 4]);

// --- the hero object: an ordinary smartphone (generic screen, no logos)
const PHONE_TEX = canvasTex(200, 400, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1C3350"); g.addColorStop(1, "#0B1120"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(w / 2, 120, 46, 0, Math.PI * 2); k.fill(); k.fillStyle = "#0B1120"; k.beginPath(); k.moveTo(w / 2 - 14, 98); k.lineTo(w / 2 + 22, 120); k.lineTo(w / 2 - 14, 142); k.closePath(); k.fill();
  [[200, 130, "#F0FDFA"], [232, 96, "#5CE0D2"], [264, 112, "#316879"]].forEach(([y, ww, c]) => { k.fillStyle = c; k.beginPath(); k.roundRect((w - ww) / 2, y, ww, 16, 8); k.fill(); });
  k.fillStyle = "#F0FDFA"; k.beginPath(); k.roundRect(w / 2 - 40, h - 30, 80, 8, 4); k.fill(); });
function makePhone(s = 1) { const g = new THREE.Group(); g.add(box(0.084 * s, 0.17 * s, 0.009 * s, M.ink, 0, 0, 0, 0.012 * s)); const scr = plane(0.077 * s, 0.162 * s, PHONE_TEX, { transparent: false }); scr.position.z = 0.0047 * s; g.add(scr);
  const cam = cyl(0.006 * s, 0.006 * s, 0.002 * s, M.metal, -0.022 * s, 0.065 * s, -0.0055 * s, 20); cam.rotation.x = HALF; g.add(cam); return g; }
const phone = makePhone(1.3); stage.add(phone);
const PHONE_AT = v3(0, 0.6, 0.0), PHONE_ROT = new THREE.Euler(-0.3, 0.5, 0.36);
const halo = glowSprite(0.95, 0.3); halo.position.set(0, 0.53, -0.45); stage.add(halo); // soft mint halo behind the hanging phone (silhouette separation)
// odd things for the procession and the carousel: golf ball, marbles, a plain can, a rake handle
const golfMat = new THREE.MeshPhysicalMaterial({ color: "#F4FFFD", roughness: 0.55, clearcoat: 0.4, bumpMap: canvasTex(128, 64, (k, w, h) => { k.fillStyle = "#fff"; k.fillRect(0, 0, w, h); k.fillStyle = "#999"; for (let y = 4; y < h; y += 8) for (let x = (y / 8) % 2 ? 4 : 0; x < w; x += 8) { k.beginPath(); k.arc(x, y, 2.6, 0, Math.PI * 2); k.fill(); } }), bumpScale: 0.6 });
const makeGolf = () => sph(0.021, golfMat);
const marbleMats = ["#7FE7DC", "#5CE0D2", "#316879"].map((c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85, emissive: c, emissiveIntensity: 0.15 }));
const makeMarbles = () => { const g = new THREE.Group(); [[-0.012, 0, 0], [0.012, 0, 0.004], [0, 0.017, -0.002]].forEach(([x, y, z], i) => g.add(sph(0.011, marbleMats[i], x, y, z))); return g; };
const CAN_TEX = canvasTex(256, 128, (k, w, h) => { k.fillStyle = "#316879"; k.fillRect(0, 0, w, h); k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(0, 70); for (let x = 0; x <= w; x += 8) k.lineTo(x, 70 + 12 * Math.sin(x / 20)); k.lineTo(w, 90); for (let x = w; x >= 0; x -= 8) k.lineTo(x, 90 + 12 * Math.sin(x / 20)); k.fill(); k.fillStyle = "#7FE7DC"; k.fillRect(0, 22, w, 10); });
const makeCan = () => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.066, 32), new THREE.MeshPhysicalMaterial({ map: CAN_TEX, roughness: 0.25, metalness: 0.5, clearcoat: 1 })); b.castShadow = true; g.add(b); g.add(cyl(0.016, 0.019, 0.006, M.steel, 0, 0.036, 0, 32)); g.add(cyl(0.019, 0.016, 0.005, M.steel, 0, -0.035, 0, 32)); return g; };
const makeRake = () => { const g = new THREE.Group(); g.add(cyl(0.0075, 0.0075, 0.3, mat("#7C8BA1", { roughness: 0.6 }), 0, 0.15, 0, 16)); g.add(cyl(0.0095, 0.0095, 0.05, M.mint, 0, 0.29, 0, 16)); return g; };
const ODD = [makeGolf(), makeMarbles(), makeCan()]; ODD.forEach((o) => stage.add(o));
const ODD_FROM = [v3(-0.55, 0.85, 0.1), v3(0.6, 0.9, 0.05), v3(-0.5, 0.95, -0.1)];

// --- the set: clapperboard (2006), the founder (generic figure in a lab coat + goggles), a camera on a tripod
const CLAP_TEX = canvasTex(256, 192, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); k.strokeStyle = "rgba(240,253,250,0.35)"; k.lineWidth = 3; k.strokeRect(10, 10, w - 20, h - 20); k.beginPath(); k.moveTo(10, 78); k.lineTo(w - 10, 78); k.stroke();
  k.fillStyle = "#7FE7DC"; k.font = "700 92px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("2006", w / 2, 136); k.fillStyle = "#F0FDFA"; k.font = "700 34px SG"; k.fillText("TAKE 1", w / 2, 46); });
const STRIPE_TEX = canvasTex(256, 32, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.fillRect(0, 0, w, h); k.fillStyle = "#0F172A"; for (let x = -20; x < w; x += 48) { k.beginPath(); k.moveTo(x, h); k.lineTo(x + 24, 0); k.lineTo(x + 48, 0); k.lineTo(x + 24, h); k.closePath(); k.fill(); } });
const clapG = new THREE.Group(); stage.add(clapG); const CLAP_AT = v3(-0.17, BENCH_TOP, 0.07);
clapG.add(box(0.13, 0.095, 0.007, M.ink, 0, 0.0475, 0, 0.004)); { const f = plane(0.126, 0.091, CLAP_TEX, { transparent: false }); f.position.set(0, 0.0475, 0.0037); clapG.add(f); }
const clapArm = new THREE.Group(); clapArm.position.set(-0.065, 0.1, 0); clapG.add(clapArm); { const a = box(0.13, 0.018, 0.007, M.ink, 0.065, 0.009, 0, 0.003); clapArm.add(a); const f = plane(0.128, 0.016, STRIPE_TEX, { transparent: false }); f.position.set(0.065, 0.009, 0.0037); clapArm.add(f); }
{ const base = box(0.13, 0.018, 0.007, M.ink, 0, 0.104, 0, 0.003); clapG.add(base); const f = plane(0.128, 0.016, STRIPE_TEX, { transparent: false }); f.position.set(0, 0.104, 0.0037); clapG.add(f); }
const FS = 7.6, founder = makePawn(M.white, FS); founder.position.set(-0.3, 0, -0.28); stage.add(founder);
{ const hy = 0.064 * FS, hr = 0.012 * FS; const band = new THREE.Mesh(new THREE.TorusGeometry(hr * 1.01, hr * 0.12, 10, 48), mat("#1B2638", { roughness: 0.4 })); band.rotation.x = HALF; band.position.y = hy + hr * 0.12; founder.add(band);
  [-1, 1].forEach((sx) => { const l = new THREE.Mesh(new THREE.CircleGeometry(hr * 0.32, 32), new THREE.MeshPhysicalMaterial({ color: C3.mint, roughness: 0.05, clearcoat: 1, emissive: C.mint, emissiveIntensity: 0.35 })); l.position.set(sx * hr * 0.38, hy + hr * 0.12, hr * 0.93); founder.add(l); });
  const coatEdge = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.026 * FS), M.slate); coatEdge.position.set(0, 0.027 * FS, 0.0142 * FS); founder.add(coatEdge); }
const CAMG = new THREE.Group(); const CAMG_AT = v3(0.5, 0, 0.42); CAMG.position.copy(CAMG_AT); CAMG.rotation.y = Math.atan2(0 - CAMG_AT.x, 0 - CAMG_AT.z); stage.add(CAMG);
CAMG.add(box(0.075, 0.062, 0.1, M.ink, 0, 0.4, 0, 0.008)); CAMG.add(box(0.03, 0.02, 0.05, M.dark, 0, 0.44, -0.01, 0.004));
{ const lens = cyl(0.026, 0.03, 0.055, M.dark, 0, 0.4, 0.075, 32); lens.rotation.x = HALF; CAMG.add(lens); const glass = new THREE.Mesh(new THREE.CircleGeometry(0.022, 32), new THREE.MeshPhysicalMaterial({ color: "#1C3350", roughness: 0.02, clearcoat: 1, emissive: C.teal, emissiveIntensity: 0.4 })); glass.position.set(0, 0.4, 0.1031); CAMG.add(glass);
  CAMG.add(box(0.05, 0.01, 0.05, M.metal, 0, 0.364, 0, 0.003)); for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5, leg = cyl(0.0045, 0.0045, 0.38, M.metal, 0.06 * Math.cos(a), 0.18, 0.06 * Math.sin(a), 10); leg.rotation.set(0.16 * Math.sin(a), 0, -0.16 * Math.cos(a)); CAMG.add(leg); } }
const recDot = sph(0.0065, new THREE.MeshBasicMaterial({ color: "#3A5560", toneMapped: false }), 0.025, 0.437, 0.04); CAMG.add(recDot); const recGlow = glowSprite(0.07, 0); stage.add(recGlow);
const LENS_W = () => CAMG.localToWorld(v3(0, 0.4, 0.11));

// --- video tiles (4:3), the $50 tag, six day tiles, the stream of views
const VID_TEX = canvasTex(240, 180, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1C3350"); g.addColorStop(1, "#101A2E"); k.fillStyle = g; k.fillRect(8, 8, w - 16, h - 16);
  k.fillStyle = "#24566A"; k.fillRect(w / 2 - 34, h - 62, 68, 34); k.fillStyle = "rgba(191,245,238,0.75)"; k.beginPath(); k.moveTo(w / 2 - 30, h - 64); k.lineTo(w / 2 - 22, 34); k.lineTo(w / 2 + 22, 34); k.lineTo(w / 2 + 30, h - 64); k.closePath(); k.fill();
  k.fillStyle = "#7FE7DC"; k.beginPath(); k.arc(w / 2, 82, 14, 0, Math.PI * 2); k.fill();
  k.fillStyle = "rgba(240,253,250,0.92)"; k.beginPath(); k.moveTo(w - 46, h - 40); k.lineTo(w - 22, h - 28); k.lineTo(w - 46, h - 16); k.closePath(); k.fill(); k.fillStyle = "#7FE7DC"; k.fillRect(14, h - 12, w * 0.45, 4); });
const TW = 0.11, TH = 0.0825;
function makeTile() { const g = new THREE.Group(); g.add(box(TW + 0.006, TH + 0.006, 0.006, M.ink, 0, 0, -0.0035, 0.006)); const f = plane(TW, TH, VID_TEX, { transparent: false }); g.add(f); g.userData.f = f; stage.add(g); return g; }
const tiles5 = [0, 1, 2, 3, 4].map(makeTile);
const ROW_AT = (i) => (i < 3 ? v3((i - 1) * 0.13, 0.8, -0.05) : v3((i - 3.5) * 0.13, 0.69, -0.05)); // 3 + 2: fits the portrait frame
const TAG_TEX = canvasTex(256, 160, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.moveTo(40, 0); k.lineTo(w - 12, 0); k.quadraticCurveTo(w, 0, w, 12); k.lineTo(w, h - 12); k.quadraticCurveTo(w, h, w - 12, h); k.lineTo(40, h); k.lineTo(0, h / 2); k.closePath(); k.fill();
  k.fillStyle = "#0B1120"; k.beginPath(); k.arc(34, h / 2, 10, 0, Math.PI * 2); k.fill(); k.fillStyle = "#0F172A"; k.font = "700 92px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("$50", 150, h / 2 + 4); });
const tag50 = new THREE.Group(); { const f = plane(0.17, 0.106, TAG_TEX); f.position.x = 0.085; tag50.add(f); const str = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.07, 6), M.slate); str.position.set(0.012, 0.035, -0.001); str.rotation.z = -0.3; tag50.add(str); } stage.add(tag50);
const DAY_TEX = [1, 2, 3, 4, 5, 6].map((d) => [false, true].map((on) => canvasTex(96, 112, (k, w, h) => { k.fillStyle = on ? "#7FE7DC" : "#1B2638"; k.beginPath(); k.roundRect(0, 0, w, h, 14); k.fill(); k.fillStyle = on ? "#316879" : "#2A3B55"; k.beginPath(); k.roundRect(0, 0, w, 26, [14, 14, 0, 0]); k.fill();
  k.fillStyle = on ? "#0B1120" : "#64748B"; k.font = "700 64px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(String(d), w / 2, 72); })));
const days = DAY_TEX.map((tx, i) => { const p = plane(0.05, 0.058, tx[0]); p.position.set((i - 2.5) * 0.062, 0.585, -0.04); p.renderOrder = 4; stage.add(p); return p; });
const NV = 160, viewsPts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.005, 8, 6), new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.95 }), NV); viewsPts.renderOrder = 6; stage.add(viewsPts);
const VP = []; for (let i = 0; i < NV; i++) { const a = hash(i, 5) * Math.PI * 2, r = 0.45 + 0.4 * hash(i, 6); VP.push({ from: v3(Math.cos(a) * r, 0.69 + Math.sin(a) * r * 1.3, -0.05 + 0.25 * (hash(i, 7) - 0.5)), tile: i % 5, d: hash(i, 8) }); }

// --- the format loop: the question card and a carousel of new objects over the jar
const CARD_TEX = (txt) => canvasTex(640, 160, (k, w, h) => { k.fillStyle = "#0F172A"; k.beginPath(); k.roundRect(0, 0, w, h, 34); k.fill(); k.strokeStyle = "rgba(127,231,220,0.6)"; k.lineWidth = 5; k.beginPath(); k.roundRect(4, 4, w - 8, h - 8, 30); k.stroke();
  k.fillStyle = "#7FE7DC"; k.font = "700 92px SG"; k.textAlign = "center"; k.textBaseline = "middle"; if (txt) k.fillText(txt, w / 2, h / 2 + 4);
  else { k.fillText("WILL IT", w / 2 - 100, h / 2 + 4); k.fillStyle = "#F0FDFA"; [0, 1, 2].forEach((j) => { k.beginPath(); k.arc(w / 2 + 118 + j * 30, h / 2 + 28, 9, 0, Math.PI * 2); k.fill(); }); k.fillStyle = "#7FE7DC"; k.fillText("?", w / 2 + 232, h / 2 + 4); } });
const qCardBlend = new THREE.Group(); { qCardBlend.add(box(0.205, 0.054, 0.006, M.ink, 0, 0, -0.0035, 0.01)); const f = plane(0.2, 0.05, CARD_TEX("WILL IT BLEND?")); qCardBlend.add(f); } stage.add(qCardBlend);
const CAR = [makePhone(0.62), makeGolf(), makeCan(), makeMarbles()]; CAR.forEach((o) => stage.add(o)); const CAR_Y = 0.6, CAR_R = 0.12, CAR_S = 1.5;

// --- the wall of 120 videos (8 × 15); the first five sit in its middle row
const WALL_C = v3(0.05, 0.98, -0.72), WCOLS = 8, WROWS = 15, WSX = 0.1, WSY = 0.08, WTS = 0.82;
const WALL_AT = (c, r) => v3(WALL_C.x + (c - (WCOLS - 1) / 2) * WSX, WALL_C.y + ((WROWS - 1) / 2 - r) * WSY, WALL_C.z);
const FIRST5 = [1, 2, 3, 4, 5].map((c) => [c + 0, 7]);
const WALL = []; for (let r = 0; r < WROWS; r++) for (let c = 0; c < WCOLS; c++) { if (r === 7 && c >= 1 && c <= 5) continue; const p = WALL_AT(c, r); WALL.push({ p, d: Math.hypot(c - 3.5, (r - 7) * 0.8) }); }
const wallMax = Math.max(...WALL.map((w) => w.d));
const wallTiles = new THREE.InstancedMesh(new THREE.PlaneGeometry(TW * WTS, TH * WTS), new THREE.MeshBasicMaterial({ map: VID_TEX, toneMapped: false }), WALL.length); stage.add(wallTiles);
const wallBack = new THREE.InstancedMesh(new THREE.PlaneGeometry(TW * WTS + 0.008, TH * WTS + 0.008), new THREE.MeshBasicMaterial({ color: "#0B1120", toneMapped: false }), WALL.length); stage.add(wallBack);
const wallGlow = glowSprite(2.2, 0); wallGlow.position.copy(WALL_C).add(v3(0, 0, -0.05)); stage.add(wallGlow);

// --- payoff: your product, a WILL IT …? card, people, a loop arrow
const PRODUCT = new THREE.Group(); PRODUCT.position.set(0, BENCH_TOP, 0); stage.add(PRODUCT);
PRODUCT.add(box(0.11, 0.15, 0.075, M.teal, 0, 0.075, 0, 0.018)); { const scr = plane(0.08, 0.06, canvasTex(160, 120, (k, w, h) => { const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7FE7DC"); g.addColorStop(1, "#316879"); k.fillStyle = g; k.beginPath(); k.roundRect(0, 0, w, h, 14); k.fill(); k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(w / 2, h / 2, 22, 0, Math.PI * 2); k.fill(); })); scr.position.set(0, 0.095, 0.0381); PRODUCT.add(scr); }
PRODUCT.add(cyl(0.012, 0.012, 0.01, M.mint, 0, 0.155, 0, 24));
const qCardYour = new THREE.Group(); { qCardYour.add(box(0.205, 0.054, 0.006, M.ink, 0, 0, -0.0035, 0.01)); const f = plane(0.2, 0.05, CARD_TEX("")); qCardYour.add(f); } stage.add(qCardYour);
const PEOPLE_AT = [[-0.15, 0.09], [0.15, 0.09], [-0.2, -0.03], [0.2, -0.03], [-0.1, -0.11], [0.1, -0.11]].map(([x, z]) => v3(x, BENCH_TOP, z));
const people = PEOPLE_AT.map((p, i) => { const n = makePawn([M.white, M.slate, M.mint, M.teal, M.slate, M.white][i], 1.55); n.position.copy(p); n.rotation.y = Math.atan2(-p.x, -p.z); stage.add(n); return n; });
const loopG = new THREE.Group(); loopG.position.set(0, BENCH_TOP + 0.075, 0); stage.add(loopG);
{ const lm = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false }); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.0055, 8, 72, Math.PI * 1.65), lm); ring.rotation.x = HALF; loopG.add(ring);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.034, 20), lm); const a = Math.PI * 1.65; head.position.set(0.12 * Math.cos(a), 0, 0.12 * Math.sin(a)); head.quaternion.setFromUnitVectors(v3(0, 1, 0), v3(-Math.sin(a), 0, Math.cos(a))); loopG.add(head); }
