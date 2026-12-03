// ------------------------------------------------------------------ props (illustration): an ORIGINAL splash stage — one person (a
// generic pawn) under a tipped bucket with a sheet of ice water frozen a split second before impact, ice cubes and droplets, three
// nominees waiting in the dark behind; then name tags, nominee buckets, a 24-hour clock ring, a take-the-bucket / donate choice,
// public video tiles carrying the next names, two donation columns (same four weeks, a year apart) and a growing nomination tree.
// No ALS Association logo, colours or imagery, no real people or photos, no platform logos. Palette: app.werbens.com.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), metal: mat("#64748B", { roughness: 0.35, metalness: 0.3 }),
  hero: mat("#24566A", { roughness: 0.4, clearcoat: 0.6 }), heroWet: mat("#2E7A8C", { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }),
  bucket: mat(C3.teal, { roughness: 0.28, metalness: 0.35, side: THREE.DoubleSide }), bucketIn: mat("#163445", { roughness: 0.4, side: THREE.BackSide }),
  pawnMint: mat(C3.mint, { roughness: 0.35 }), pawnWhite: mat(C3.mintw, { roughness: 0.45 }), pawnSlate: mat("#7C8BA1", { roughness: 0.45 }), pawnTeal: mat(C3.teal, { roughness: 0.4 }),
  plinth: mat(C3.ink, { roughness: 0.4, clearcoat: 0.6 }), coin: mat(C3.mint, { roughness: 0.3, metalness: 0.4 }), coinDim: mat("#3A5560", { roughness: 0.4, metalness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const cyl = (rt, rb, h, m, x = 0, y = 0, z = 0, seg = 24, open = false) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, open), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
function makePawn(m, s = 1) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.014 * s, 0.026 * s, 6, 16), m); b.position.y = 0.027 * s; b.castShadow = true; g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(0.012 * s, 24, 16), m); hd.position.y = 0.064 * s; hd.castShadow = true; g.add(hd); g.userData.head = hd; g.userData.body = b; return g; }
function makeBucket(s = 1, m = M.bucket) { const g = new THREE.Group(); const R = 0.045 * s, r = 0.036 * s, H = 0.07 * s;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, r, H, 40, 1, true), m); wall.castShadow = true; g.add(wall);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.97, r * 0.97, H * 0.98, 40, 1, true), M.bucketIn); g.add(inner);
  const base = new THREE.Mesh(new THREE.CircleGeometry(r, 40), m); base.rotation.x = HALF; base.position.y = -H / 2; g.add(base);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.003 * s, 8, 48), M.metal); rim.rotation.x = HALF; rim.position.y = H / 2; g.add(rim);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(R * 0.98, 0.0018 * s, 6, 40, Math.PI), M.metal); handle.position.y = H / 2; g.add(handle);
  g.userData.mouth = v3(0, H / 2, 0); return g; }

// --- the floor plinth (a low disc under the hero) and the dark backdrop that gives the silhouette its separation
stage.add(cyl(0.16, 0.17, 0.012, M.plinth, 0, 0.006, 0, 64));
const backGlow = glowSprite(0.9, 0.22); backGlow.position.set(0.0, 0.2, -0.55); stage.add(backGlow); // soft mint halo behind the hero
// --- hero person + bucket + frozen sheet of water
const HS = 2.3, heroP = makePawn(M.hero, HS); stage.add(heroP); const HEAD_Y = 0.064 * HS, HEAD_R = 0.012 * HS;
const BK = makeBucket(1.15); stage.add(BK); const BK_AT = v3(0.035, 0.335, -0.01); BK.position.copy(BK_AT); BK.rotation.set(1.95, 0, 0.35); // tipped forward over the head
// water sheet: a curved curtain from the bucket mouth down to just above the head (u = along the fall, v = across the width)
const SHEET_U = 26, SHEET_V = 30;
const sheetGeo = new THREE.PlaneGeometry(1, 1, SHEET_V, SHEET_U); const sheetBase = sheetGeo.attributes.position.array.slice();
const WATER_TEX = canvasTex(256, 512, (k, w, h) => { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(220,255,250,0.55)"); g.addColorStop(0.7, "rgba(190,245,238,0.75)"); g.addColorStop(1, "rgba(240,255,252,0.95)"); k.fillStyle = g; k.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = (i * 97.3) % w, a = 0.08 + ((i * 37) % 10) / 40; k.strokeStyle = `rgba(255,255,255,${a})`; k.lineWidth = 1 + ((i * 13) % 4); k.beginPath(); k.moveTo(x, 0); k.bezierCurveTo(x + 6, h * 0.3, x - 8, h * 0.6, x + 4, h); k.stroke(); } });
const sheetMat = new THREE.MeshPhysicalMaterial({ map: WATER_TEX, color: "#D9FFF9", transparent: true, opacity: 0.86, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide, emissive: "#7FE7DC", emissiveIntensity: 0.22, depthWrite: false });
const sheet = new THREE.Mesh(sheetGeo, sheetMat); sheet.renderOrder = 4; stage.add(sheet);
// shape: u 0 → 1 = mouth → leading edge (frozen just above the head at frame 0); the edge breaks into fingers
function shapeSheet(drop = 0, spread = 1) { const p = sheetGeo.attributes.position.array; const mouth = BK.localToWorld(BK.userData.mouth.clone());
  for (let i = 0; i < p.length; i += 3) { const v = sheetBase[i] * 2, u = 0.5 - sheetBase[i + 1]; // v −1..1, u 0..1
    const fing = (0.009 * Math.sin(v * 7.3 + 0.4) + 0.0045 * Math.sin(v * 15.7 + 1.1)) * u * u * u, wid = (0.036 + 0.06 * u) * spread; // soft liquid waves on the leading edge
    p[i] = mouth.x - 0.005 * u + v * wid; p[i + 1] = mouth.y - 0.01 - (0.135 + drop) * u + fing - 0.008 * v * v * u; p[i + 2] = mouth.z + 0.045 * u - 0.032 * u * u + 0.012 * Math.cos(v * 1.6) * u; }
  sheetGeo.attributes.position.needsUpdate = true; sheetGeo.computeVertexNormals(); }
// ice cubes caught in the sheet and droplets around its edges
const ICE = new THREE.MeshPhysicalMaterial({ color: "#E8FFFC", transparent: true, opacity: 0.78, roughness: 0.04, clearcoat: 1, emissive: "#BFF5EE", emissiveIntensity: 0.25 });
const cubes = [[-0.03, 0.55, 0.012], [0.035, 0.4, 0.011], [0.0, 0.78, 0.013], [-0.06, 0.88, 0.009], [0.065, 0.83, 0.01], [0.015, 0.25, 0.009]].map(([vx, u, s], i) => { const c = box(s, s, s, ICE, 0, 0, 0, s * 0.25); c.userData = { vx, u, rot: v3(0.6 + i, 1.1 * i, 0.3 * i) }; c.renderOrder = 5; stage.add(c); return c; });
const NDROP = 90, drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0034, 10, 8), new THREE.MeshPhysicalMaterial({ color: "#E6FFFB", roughness: 0.05, clearcoat: 1, emissive: "#9FEDE4", emissiveIntensity: 0.35, transparent: true, opacity: 0.9 }), NDROP); drops.renderOrder = 5; stage.add(drops);
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }; // deterministic, uncorrelated per-drop values
const DROP = []; for (let i = 0; i < NDROP; i++) { const a = hash(i, 1) * Math.PI * 2, r = 0.3 + 0.7 * hash(i, 2); DROP.push({ a, r, s: 0.6 + 0.8 * hash(i, 3), v: v3(Math.cos(a) * (0.12 + 0.42 * r), 0.15 + 0.55 * hash(i, 4), Math.sin(a) * (0.1 + 0.35 * r)) }); }
const fgDrops = [[-0.085, 0.24, 0.38, 0.06], [0.11, 0.14, 0.34, 0.05], [0.07, 0.31, 0.42, 0.035]].map(([x, y, z, s]) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, opacity: 0.35, color: "#DFFFFA" })); sp.position.set(x, y, z); sp.scale.setScalar(s); sp.renderOrder = 8; stage.add(sp); return sp; }); // out-of-focus droplets near the lens (depth)
const splashRing = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.062, 64), new THREE.MeshBasicMaterial({ color: C.mintw, toneMapped: false, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); splashRing.rotation.x = -HALF; splashRing.position.y = 0.014; stage.add(splashRing);
const crown = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.6, 1, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: "#DFFFFA", transparent: true, opacity: 0, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, emissive: "#7FE7DC", emissiveIntensity: 0.25, depthWrite: false })); crown.renderOrder = 5; stage.add(crown);
const flash = glowSprite(0.35, 0); stage.add(flash);
const puddle = new THREE.Mesh(new THREE.CircleGeometry(0.11, 48), new THREE.MeshPhysicalMaterial({ color: "#2A6273", roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0 })); puddle.rotation.x = -HALF; puddle.position.y = 0.0125; stage.add(puddle);

// --- nominees: three people waiting in the dark behind (frame 0), later named; each gets a tag, a bucket and a 24-hour ring
const NOM_AT = [v3(-0.26, 0, -0.42), v3(0.02, 0, -0.62), v3(0.3, 0, -0.44)];
const noms = NOM_AT.map((p, i) => { const n = makePawn([M.pawnWhite, M.pawnSlate, M.pawnTeal][i], 1.7); n.position.copy(p); stage.add(n); n.add(cyl(0.05, 0.055, 0.008, M.plinth, 0, 0.004, 0, 40)); return n; });
const qGlow = NOM_AT.map((p) => { const g = glowSprite(0.12, 0); g.position.copy(p).add(v3(0, 0.2, 0)); stage.add(g); return g; });
const QMARK_TEX = canvasTex(128, 128, (k, w) => { k.fillStyle = "#7FE7DC"; k.font = "700 110px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("?", w / 2, w / 2 + 6); });
const qMarks = NOM_AT.map((p) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: QMARK_TEX, transparent: true, depthWrite: false, opacity: 0 })); s.position.copy(p).add(v3(0, 0.2, 0)); s.scale.setScalar(0.06); s.renderOrder = 7; stage.add(s); return s; });
const TAG_TEX = [0, 1, 2].map((i) => canvasTex(256, 96, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.roundRect(0, 0, w, h, 22); k.fill(); k.fillStyle = ["#7FE7DC", "#316879", "#5CE0D2"][i]; k.beginPath(); k.arc(48, 48, 30, 0, Math.PI * 2); k.fill();
  k.fillStyle = "#F0FDFA"; k.beginPath(); k.arc(48, 40, 10, 0, Math.PI * 2); k.fill(); k.beginPath(); k.ellipse(48, 66, 17, 11, 0, Math.PI, 0); k.fill(); k.fillStyle = "#0F172A"; k.beginPath(); k.roundRect(92, 30, 120 - i * 18, 16, 8); k.fill(); k.fillStyle = "#94A3B8"; k.beginPath(); k.roundRect(92, 56, 140, 12, 6); k.fill(); }));
const tags = TAG_TEX.map((map) => { const g = new THREE.Group(); g.add(box(0.085, 0.032, 0.004, M.ink, 0, 0, -0.0025, 0.004)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.083, 0.031), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true })); g.add(f); stage.add(g); return g; });
const nomBuckets = NOM_AT.map((p) => { const b = makeBucket(0.62); b.position.copy(p).add(v3(0.0, 0.25, 0)); b.rotation.set(Math.PI, 0, 0); stage.add(b); return b; });
// 24-hour ring (around nominee 0): a dial of 24 ticks with a sweeping arc
const RING_AT = NOM_AT[0].clone().add(v3(0, 0.075, 0.0));
const ringG = new THREE.Group(); ringG.position.copy(RING_AT); stage.add(ringG);
const ringBase = new THREE.Mesh(new THREE.RingGeometry(0.105, 0.112, 96), new THREE.MeshBasicMaterial({ color: "#2A3B55", toneMapped: false, transparent: true, side: THREE.DoubleSide })); ringG.add(ringBase);
for (let h = 0; h < 24; h++) { const a = HALF - (h / 24) * Math.PI * 2, tk = new THREE.Mesh(new THREE.PlaneGeometry(h % 6 ? 0.003 : 0.005, h % 6 ? 0.01 : 0.016), new THREE.MeshBasicMaterial({ color: h % 6 ? "#5B6B82" : C.mintw, toneMapped: false, side: THREE.DoubleSide })); tk.position.set(0.123 * Math.cos(a), 0.123 * Math.sin(a), 0); tk.rotation.z = a - HALF; ringG.add(tk); }
const sweepMat = new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.95, side: THREE.DoubleSide }); const sweep = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.117, 96, 1, HALF, 0.0001), sweepMat); sweep.position.z = 0.001; ringG.add(sweep);
// the choice: take the bucket (left pedestal) or donate (right pedestal with a jar and a coin)
const CH_L = NOM_AT[0].clone().add(v3(-0.125, 0, 0.13)), CH_R = NOM_AT[0].clone().add(v3(0.125, 0, 0.13));
const pedL = new THREE.Group(); pedL.position.copy(CH_L); stage.add(pedL); pedL.add(box(0.09, 0.05, 0.09, M.plinth, 0, 0.025, 0, 0.006)); const choiceBucket = makeBucket(0.7); choiceBucket.position.set(0, 0.075, 0); pedL.add(choiceBucket);
const pedR = new THREE.Group(); pedR.position.copy(CH_R); stage.add(pedR); pedR.add(box(0.09, 0.05, 0.09, M.plinth, 0, 0.025, 0, 0.006));
const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: "#CFF7F2", transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide })); jar.position.set(0, 0.08, 0); pedR.add(jar);
pedR.add(cyl(0.031, 0.031, 0.004, M.metal, 0, 0.111, 0, 32)); const slot = box(0.022, 0.002, 0.005, M.ink, 0, 0.1135, 0, 0.001); pedR.add(slot);
const coinJ = cyl(0.012, 0.012, 0.003, M.coin, 0, 0.16, 0, 28); coinJ.rotation.x = HALF; pedR.add(coinJ);
const choiceGlow = [glowSprite(0.2, 0), glowSprite(0.2, 0)]; choiceGlow[0].position.copy(CH_L).add(v3(0, 0.09, 0)); choiceGlow[1].position.copy(CH_R).add(v3(0, 0.09, 0)); stage.add(...choiceGlow);

// --- public video tiles (phone frames), each with a splash icon and three small name tags hanging below
const VID_TEX = canvasTex(180, 320, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); const g = k.createLinearGradient(0, 40, 0, h); g.addColorStop(0, "#1C3350"); g.addColorStop(1, "#0F172A"); k.fillStyle = g; k.fillRect(10, 30, w - 20, h - 60);
  k.fillStyle = "#316879"; k.save(); k.translate(w / 2 + 8, 92); k.rotate(-0.6); k.fillRect(-22, -18, 44, 36); k.restore(); k.fillStyle = "#BFF5EE"; k.beginPath(); k.moveTo(w / 2 - 6, 104); k.quadraticCurveTo(w / 2 - 40, 140, w / 2 - 24, 176); k.lineTo(w / 2 + 22, 176); k.quadraticCurveTo(w / 2 + 34, 140, w / 2 + 10, 104); k.closePath(); k.fill();
  k.fillStyle = "#24566A"; k.beginPath(); k.arc(w / 2, 196, 16, 0, Math.PI * 2); k.fill(); k.beginPath(); k.roundRect(w / 2 - 16, 212, 32, 50, 14); k.fill();
  k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(w - 40, h - 52); k.lineTo(w - 22, h - 42); k.lineTo(w - 40, h - 32); k.closePath(); k.fill(); });
const NVID = 9, vids = []; for (let i = 0; i < NVID; i++) { const g = new THREE.Group(); g.add(box(0.07, 0.124, 0.006, M.ink, 0, 0, -0.0035, 0.008)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.118), new THREE.MeshBasicMaterial({ map: VID_TEX, toneMapped: false })); g.add(f);
  const mini = [0, 1, 2].map((j) => { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.011), new THREE.MeshBasicMaterial({ map: TAG_TEX[(i + j) % 3], toneMapped: false, transparent: true })); t.position.set((j - 1) * 0.032, -0.074, 0.002); g.add(t); return t; }); g.userData.mini = mini; stage.add(g); vids.push(g); }
const VID_AT = (i) => v3(((i % 3) - 1) * 0.11, 0.17 + (1 - Math.floor(i / 3)) * 0.16, -0.95 + Math.floor(i / 3) * 0.02);

// --- donation columns: the same four weeks (29 Jul – 26 Aug), 2013 vs 2014 — heights in proportion (2.6 vs 88.5)
const COL_AT = v3(0.75, 0, -0.35), COLW = 0.08, COLMAX = 0.5;
const colG = new THREE.Group(); colG.position.copy(COL_AT); stage.add(colG); colG.add(box(0.36, 0.012, 0.16, M.plinth, 0, 0.006, 0, 0.004));
const colA = box(COLW, 1, COLW, mat("#5B6B82", { roughness: 0.4, clearcoat: 0.5 }), -0.08, 0, 0, 0.004), colB = box(COLW, 1, COLW, mat(C3.mint, { roughness: 0.3, clearcoat: 0.8, emissive: C.mint, emissiveIntensity: 0.15 }), 0.08, 0, 0, 0.004); colG.add(colA, colB);
const plate = (txt, sub, fg = "#0F172A") => canvasTex(256, 128, (k, w, h) => { k.fillStyle = "#F0FDFA"; k.beginPath(); k.roundRect(0, 0, w, h, 20); k.fill(); k.fillStyle = fg; k.textAlign = "center"; k.textBaseline = "middle"; k.font = "700 62px SG"; k.fillText(txt, w / 2, 50); k.fillStyle = "#316879"; k.font = "700 30px SG"; k.fillText(sub, w / 2, 100); });
const plateA = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.055), new THREE.MeshBasicMaterial({ map: plate("$2.6M", "2013"), toneMapped: false, transparent: true })), plateB = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.055), new THREE.MeshBasicMaterial({ map: plate("$88.5M", "2014"), toneMapped: false, transparent: true }));
colG.add(plateA, plateB);
const datePlate = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.04), new THREE.MeshBasicMaterial({ map: canvasTex(400, 80, (k, w, h) => { k.fillStyle = "#0F172A"; k.fillRect(0, 0, w, h); k.fillStyle = "#7FE7DC"; k.font = "700 40px SG"; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText("JUL 29 – AUG 26", w / 2, h / 2 + 2); }), toneMapped: false }));
datePlate.position.set(0, 0.025, 0.082); datePlate.rotation.x = -0.35; colG.add(datePlate);

// --- the nomination tree (payoff): a fan that grows away from the viewer, 1 → 3 → 9 people (+ a faint fourth generation of 27)
const TREE = [{ p: v3(0, 0, 0), parent: -1, d: 0 }];
{ let frontier = [0]; for (let d = 1; d <= 3; d++) { const next = []; const total = Math.pow(3, d); let k = 0;
    frontier.forEach((pi) => { for (let j = 0; j < 3; j++, k++) { const a = THREE.MathUtils.degToRad(-38 + (76 * (k + 0.5)) / total), r = 0.19 * d; TREE.push({ p: v3(r * Math.sin(a), 0, -r * Math.cos(a)), parent: pi, d }); next.push(TREE.length - 1); } }); frontier = next; } }
const treePeople = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.017, 0.03, 4, 10), new THREE.MeshStandardMaterial({ roughness: 0.4 }), TREE.length); stage.add(treePeople);
const TREE_COL = [new THREE.Color(C3.mint), new THREE.Color(C3.mintw), new THREE.Color("#7C8BA1"), new THREE.Color(C3.teal)]; TREE.forEach((n, i) => treePeople.setColorAt(i, TREE_COL[n.d]));
const linkPos = new Float32Array((TREE.length - 1) * 6); TREE.forEach((n, i) => { if (i === 0) return; const a = TREE[n.parent].p, b = n.p, o = (i - 1) * 6; linkPos.set([a.x, 0.004, a.z, b.x, 0.004, b.z], o); });
const linkGeo = new THREE.BufferGeometry(); linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPos, 3)); const linkMat = new THREE.LineBasicMaterial({ color: C.mint, toneMapped: false, transparent: true, opacity: 0.9 });
const links = new THREE.LineSegments(linkGeo, linkMat); links.renderOrder = 2; stage.add(links); // the fan sits directly behind the donation columns: one continuous crane from the columns over the fan
const TREE_G = v3(0.75, 0, -0.98); treePeople.position.copy(TREE_G); links.position.copy(TREE_G);
const treeBuckets = [0, 1, 2, 3].map(() => { const b = makeBucket(0.4); b.visible = false; stage.add(b); return b; });
const treeTag = new THREE.Group(); { treeTag.add(box(0.085, 0.032, 0.004, M.ink, 0, 0, -0.0025, 0.004)); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.083, 0.031), new THREE.MeshBasicMaterial({ map: TAG_TEX[0], toneMapped: false, transparent: true })); treeTag.add(f); } stage.add(treeTag);
const treeClock = new THREE.Group(); { treeClock.add(new THREE.Mesh(new THREE.RingGeometry(0.03, 0.036, 48), new THREE.MeshBasicMaterial({ color: C.mint, toneMapped: false, side: THREE.DoubleSide })));
  const hand = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.026), new THREE.MeshBasicMaterial({ color: C.mintw, toneMapped: false, side: THREE.DoubleSide })); hand.position.y = 0.012; const hg = new THREE.Group(); hg.add(hand); treeClock.add(hg); treeClock.userData.hand = hg; } stage.add(treeClock);
