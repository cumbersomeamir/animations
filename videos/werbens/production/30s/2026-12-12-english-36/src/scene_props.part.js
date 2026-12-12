// ------------------------------------------------------------------ props (illustration): an ORIGINAL sketch-studio set — two easels with
// paper boards on which two pencil portraits of the SAME generic, invented woman are drawn stroke by stroke (sketch 1 from her own
// description: heavier, wider, frowning; sketch 2 from a stranger's: lighter, softer, smiling); a pencil standing in for the artist; a
// pleated curtain on a rail with a stool behind it; small "pawn" people (the woman, a stranger, a viewer); description bubbles with
// doodled faces (no invented quotes); number badges, a ≠ sign, a quick clock, sparkles, a check, a field of phone screens, a "!" claim
// burst and compare arrows. No Dove logo, wordmark, campaign art, real person or real sketch. Palette: app.werbens.com (navy / teal /
// mint / white); the paper off-white, the graphite in the app's ink navy.
const HALF = Math.PI / 2;
const stage = new THREE.Group(); scene.add(stage);
const M = { ink: mat(C3.ink, { roughness: 0.45, clearcoat: 0.5 }), dark: mat("#1B2638", { roughness: 0.45 }), slate: mat("#56667D", { roughness: 0.5, clearcoat: 0.3 }),
  teal: mat(C3.teal, { roughness: 0.38 }), mint: mat(C3.mint, { roughness: 0.3 }), white: mat(C3.mintw, { roughness: 0.45, clearcoat: 0.4 }),
  wood: mat("#E6D9BF", { roughness: 0.7, clearcoat: 0.1 }), graphite: mat("#2B3342", { roughness: 0.35, metalness: 0.3 }) };
const box = (w, h, d, m, x = 0, y = 0, z = 0, r = 0.002) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const glowSprite = (s, o = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_TEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o })); sp.scale.setScalar(s); sp.renderOrder = 6; return sp; };
const plane = (w, h, map, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, ...o }));
const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const rr = (k, x, y, w, h, r) => { k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const SPH = new THREE.SphereGeometry(1, 48, 32);
const ellip = (m, sx, sy, sz, x, y, z) => { const o = mesh(SPH, m, x, y, z); o.scale.set(sx, sy, sz); return o; };
const rod = (a, b, r, m) => { const d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(r, r, d.length(), 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return o; };
const glyph = (k, txt, x, y, px, col) => { k.fillStyle = col; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, x, y); };

// --- the two portraits: one invented face (same hair, side parting, shoulders), two descriptions. Strokes are polylines in a 512×640
// design space (Catmull-Rom smoothed); each sketch is revealed by drawn length, so the pencil tip is always at the end of the line.
const crSpline = (P, n = 10) => { if (P.length < 3) return P; const o = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
  for (let s = 0; s < n; s++) { const u = s / n, u2 = u * u, u3 = u2 * u; o.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3))); } }
  o.push(P.at(-1)); return o; };
const mir = (P) => P.map(([x, y]) => [512 - x, y]);
const zig = (x0, y0, x1, y1, n, dx, dy) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u); o.push(i % 2 ? [x + dx, y + dy] : [x, y]); } return o; }; // quick hatching
const ring = (cx, cy, rx, ry, a0 = 0, a1 = 2 * Math.PI, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
function portrait(self) {
  const S = [], C_ = self ? 1 : 0.82, HA = self ? 0.8 : 0.55; // contour weight, hair-strand darkness
  const add = (P, w, a, smooth = true) => S.push({ pts: smooth ? crSpline(P) : P, w, a });
  const hatch = (x0, y0, x1, y1, n, dx, dy, w, a) => { for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0, x = lerp(x0, x1, u), y = lerp(y0, y1, u); S.push({ pts: [[x, y], [x + dx, y + dy]], w, a }); } };
  // hair: one rounded outer silhouette over the crown, a side parting with a swept fringe, flowing strands
  add([[138, 508], [150, 440], [146, 360], [142, 262], [150, 190], [176, 140], [222, 112], [280, 112], [330, 136], [358, 186], [366, 262], [364, 350], [360, 440], [374, 508]], 4.6 * C_, 0.9);
  add([[218, 114], [200, 150], [184, 200], [176, 256]], 3.6 * C_, 0.85); add([[218, 114], [266, 128], [312, 166], [334, 214], [338, 256]], 3.6 * C_, 0.85);
  for (let i = 0; i < 4; i++) { add([[212 - i * 12, 118 + i * 2], [176 - i * 6, 168 + i * 8], [162 - i * 4, 260 + i * 10], [160 - i * 3, 380 + i * 14], [154 - i * 2, 470 + i * 8]], 2, HA * (1 - 0.12 * i));
    add([[230 + i * 22, 118 + i * 6], [300 + i * 10, 146 + i * 10], [342 - i * 2, 230 + i * 10], [350 - i * 3, 360 + i * 14], [356 - i * 2, 470 + i * 8]], 2, HA * (1 - 0.12 * i)); }
  // face outline (sketch 1 wider and heavier in the jaw)
  add(self ? [[172, 248], [168, 336], [178, 414], [212, 454], [256, 470], [300, 454], [334, 414], [344, 336], [340, 248]]
           : [[178, 248], [180, 330], [194, 400], [222, 438], [256, 452], [290, 438], [318, 400], [332, 330], [334, 248]], 5.2 * C_, 0.92);
  // brows: sketch 2 soft and lifted; sketch 1 low, flat, pinched
  const browL = self ? [[188, 282], [210, 279], [240, 287]] : [[190, 272], [206, 260], [228, 258], [242, 265]];
  add(browL, 5.4 * C_, 0.95); add(mir(browL), 5.4 * C_, 0.95);
  if (self) { add([[251, 288], [250, 300]], 2.2, 0.6, false); add([[261, 288], [262, 300]], 2.2, 0.6, false); }
  // eyes: sketch 2 open almond eyes, shaded irises, lashes; sketch 1 narrower, drooping, with dark circles
  const spiral = (cx, cy, r0, r1, turns) => Array.from({ length: 60 }, (_, i) => { const u = i / 59, a = u * turns * 2 * Math.PI, r = lerp(r0, r1, u); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  for (const sg of [-1, 1]) { const cx = 256 + sg * 40, f = (P) => (sg < 0 ? P : mir(P));
    if (self) { add(f([[194, 308], [206, 300], [218, 298], [230, 300], [239, 308]]), 3.8, 0.95); add(f([[194, 308], [208, 312], [224, 313], [239, 308]]), 2.4, 0.8);
      S.push({ pts: spiral(cx, 305, 6, 1, 2.5), w: 2.6, a: 0.95 }); add(f([[198, 322], [216, 330], [236, 322]]), 2.4, 0.75); add(f([[200, 333], [218, 340], [234, 332]]), 2, 0.55);
      hatch(...(sg < 0 ? [202, 324, 230, 326] : [282, 326, 310, 324]), 5, 4, 8, 1.6, 0.45); add(f([[233, 301], [238, 295]]), 1.8, 0.7, false); add(f([[237, 304], [243, 299]]), 1.8, 0.6, false); }
    else { add(f([[192, 302], [204, 290], [216, 286], [230, 290], [240, 301]]), 3.8, 0.95); add(f([[194, 303], [206, 309], [222, 310], [239, 302]]), 2.2, 0.75);
      S.push({ pts: spiral(cx, 298, 8.5, 1, 3.2), w: 2.8, a: 0.95 }); add(f([[198, 287], [214, 279], [236, 285]]), 1.8, 0.55);
      add(f([[228, 289], [234, 281]]), 2, 0.8, false); add(f([[234, 292], [242, 286]]), 2, 0.8, false); add(f([[238, 296], [246, 292]]), 2, 0.7, false); } }
  // nose
  if (self) { add([[248, 308], [246, 336], [244, 362]], 2.4, 0.7); add([[226, 368], [238, 378], [256, 382], [274, 378], [286, 368]], 3.8, 0.92); add([[232, 362], [227, 370], [236, 374]], 3, 0.85); add([[280, 362], [285, 370], [276, 374]], 3, 0.85); }
  else { add([[250, 304], [248, 332], [247, 356]], 2, 0.45); add([[240, 362], [249, 368], [256, 370], [263, 368], [272, 362]], 3, 0.85); }
  // mouth: sketch 2 full lips in a gentle smile; sketch 1 thin and turned down, with deep lines from the nose
  if (self) { add([[222, 428], [237, 421], [256, 419], [275, 421], [290, 428]], 4.2, 0.95); add([[230, 419], [244, 411], [256, 414], [268, 411], [282, 419]], 2.4, 0.7); add([[238, 433], [256, 437], [274, 433]], 2.4, 0.7);
    add([[230, 374], [218, 398], [216, 424]], 3, 0.85); add([[282, 374], [294, 398], [296, 424]], 3, 0.85); }
  else { add([[218, 396], [232, 400], [246, 396], [256, 399], [266, 396], [280, 400], [294, 396]], 3, 0.8); add([[218, 396], [232, 405], [256, 408], [280, 405], [294, 396]], 4.2, 0.95);
    add([[228, 410], [256, 424], [284, 410]], 2.8, 0.8); add([[214, 391], [219, 399]], 2, 0.55, false); add([[298, 391], [293, 399]], 2, 0.55, false); }
  // neck, shoulders, neckline
  const nk = self ? [[222, 462], [216, 528]] : [[228, 446], [224, 522]];
  add(nk, 4 * C_, 0.9, false); add(mir(nk), 4 * C_, 0.9, false);
  add([[nk[1][0], nk[1][1]], [170, 546], [112, 574], [76, 640]], 4.4 * C_, 0.9); add(mir([[nk[1][0], nk[1][1]], [170, 546], [112, 574], [76, 640]]), 4.4 * C_, 0.9);
  add([[204, 566], [256, 604], [308, 566]], 3.2 * C_, 0.8);
  // shading: parallel hatching. Sketch 1 heavy (outer cheeks, jaw edge, under the chin, beside the nose); sketch 2 light (under the chin)
  if (self) { hatch(182, 334, 186, 388, 7, 12, -8, 1.8, 0.42); hatch(330, 334, 326, 388, 7, -12, -8, 1.8, 0.42);
    hatch(228, 476, 286, 478, 10, -8, 26, 2, 0.55); hatch(236, 330, 238, 356, 4, -8, 4, 1.8, 0.45); hatch(276, 330, 274, 356, 4, 8, 4, 1.8, 0.45);
    add([[226, 232], [256, 228], [286, 232]], 1.8, 0.4); }
  else hatch(234, 458, 280, 460, 8, -6, 22, 1.6, 0.32);
  let L = 0; for (const s of S) { s.len = 0; for (let i = 1; i < s.pts.length; i++) s.len += Math.hypot(s.pts[i][0] - s.pts[i - 1][0], s.pts[i][1] - s.pts[i - 1][1]); s.c0 = L; L += s.len; }
  return { S, L, ink: self ? "24,32,48" : "38,48,66" };
}
const PORT = [portrait(true), portrait(false)];
// the point at drawn length d (for the pencil tip)
const tipAt = (P, d) => { d = clamp(d, 0, P.L - 0.01); const s = P.S.find((q) => d < q.c0 + q.len) || P.S.at(-1); let r = d - s.c0;
  for (let i = 1; i < s.pts.length; i++) { const a = s.pts[i - 1], b = s.pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (r <= l || i === s.pts.length - 1) { const u = l ? clamp(r / l) : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; } r -= l; } return s.pts.at(-1); };
const PAPER = (() => { const cv = document.createElement("canvas"); cv.width = 640; cv.height = 800; const k = cv.getContext("2d"); k.fillStyle = "#F1EEE6"; k.fillRect(0, 0, 640, 800);
  for (let i = 0; i < 2600; i++) { k.fillStyle = `rgba(${hash(i, 1) > 0.5 ? "120,118,110" : "255,255,255"},${0.05 + 0.06 * hash(i, 2)})`; k.fillRect(hash(i, 3) * 640, hash(i, 4) * 800, 1 + 2 * hash(i, 5), 1 + 2 * hash(i, 6)); }
  const g = k.createRadialGradient(320, 380, 200, 320, 400, 520); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(60,58,50,0.12)"); k.fillStyle = g; k.fillRect(0, 0, 640, 800); return cv; })();
// draw a portrait up to fraction p of its total line length (two jittered graphite passes per stroke)
function drawPortrait(k, P, p, sc = 1.25) {
  k.setTransform(1, 0, 0, 1, 0, 0); k.drawImage(PAPER, 0, 0, k.canvas.width, k.canvas.height); k.setTransform(sc, 0, 0, sc, 0, 0); k.lineCap = "round"; k.lineJoin = "round";
  const D = p * P.L; P.S.forEach((s, si) => { if (D <= s.c0) return; let r = D - s.c0;
    for (let pass = 0; pass < 2; pass++) { const jx = pass ? (hash(si, 7) - 0.5) * 2.4 : 0, jy = pass ? (hash(si, 8) - 0.5) * 2.4 : 0; let rem = r;
      k.strokeStyle = `rgba(${P.ink},${s.a * (pass ? 0.45 : 1)})`; k.lineWidth = s.w * (pass ? 0.55 : 1); k.beginPath(); k.moveTo(s.pts[0][0] + jx, s.pts[0][1] + jy);
      for (let i = 1; i < s.pts.length && rem > 0; i++) { const a = s.pts[i - 1], b = s.pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = l ? Math.min(1, rem / l) : 1;
        k.lineTo(lerp(a[0], b[0], u) + jx, lerp(a[1], b[1], u) + jy); rem -= l; } k.stroke(); } });
  k.setTransform(1, 0, 0, 1, 0, 0); }
const dynTex = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { k: cv.getContext("2d"), key: "" }; return t; };
const SK_TEX = [dynTex(640, 800), dynTex(640, 800)];
const setSketch = (i, p) => { const tx = SK_TEX[i], key = Math.round(p * 900); if (tx.userData.key === key) return; tx.userData.key = key; drawPortrait(tx.userData.k, PORT[i], key / 900); tx.needsUpdate = true; };

// --- the easels: A-frame of teal legs, a mint ledge, a dark board with the paper; the board group is what moves
const PW = 0.23, PH = 0.2875, BY = 0.36; // paper size, board centre height
const easels = [0, 1].map((i) => { const g = new THREE.Group(); stage.add(g);
  for (const sg of [-1, 1]) g.add(rod(v3(sg * 0.1, BY - PH / 2 - 0.02, 0.025), v3(sg * 0.14, 0, 0.075), 0.0065, M.teal));
  g.add(rod(v3(0, BY + PH / 2 + 0.03, -0.012), v3(0, 0, -0.17), 0.0065, M.teal), rod(v3(0, BY + PH / 2 - 0.01, 0.0), v3(0, BY + PH / 2 + 0.05, -0.01), 0.006, M.teal));
  g.add(box(PW + 0.05, 0.012, 0.04, M.mint, 0, BY - PH / 2 - 0.016, 0.012, 0.004));
  const b = new THREE.Group(); b.position.set(0, BY, 0); b.rotation.x = -0.06; g.add(b);
  b.add(box(PW + 0.022, PH + 0.022, 0.012, M.ink, 0, 0, -0.004, 0.003));
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: SK_TEX[i], toneMapped: false })); paper.position.z = 0.0025; paper.renderOrder = 2; b.add(paper);
  g.userData = { b, paper }; return g; });
const paperPt = (i, u, v, lift = 0) => easels[i].userData.b.localToWorld(v3((u / 512 - 0.5) * PW, (0.5 - v / 640) * PH, 0.0025 + lift));

// --- the pencil (the artist's hand): hex teal body, mint ferrule, white eraser, wood cone with a graphite point; tip at the group origin
const PENCIL = new THREE.Group(); stage.add(PENCIL);
{ const ax = new THREE.Group(); PENCIL.add(ax); // local +Y runs from the tip up the pencil
  ax.add(mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.004, 12), M.graphite, 0, 0.002, 0));
  ax.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0011, 0.02, 6), M.wood, 0, 0.012, 0));
  ax.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.1, 6), M.teal, 0, 0.072, 0));
  ax.add(mesh(new THREE.CylinderGeometry(0.0058, 0.0058, 0.012, 16), M.mint, 0, 0.128, 0));
  ax.add(mesh(new THREE.CylinderGeometry(0.0052, 0.0052, 0.01, 16), M.white, 0, 0.139, 0)); }
const PEN_DIR = v3(0.42, 0.62, 0.66).normalize(); PENCIL.quaternion.setFromUnitVectors(v3(0, 1, 0), PEN_DIR);

// --- the curtain on a rail (pleated; gathers to the right when open), the stool behind it
const CUR_W = 0.9, CUR_H = 0.36, CUR_Z = -0.22, RAIL_Y = 0.375;
const CURTAIN = new THREE.Group(); CURTAIN.position.set(CUR_W / 2, 0, CUR_Z); stage.add(CURTAIN);
{ const g = new THREE.PlaneGeometry(CUR_W, CUR_H, 180, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.011 * Math.sin((x / 0.05) * 2 * Math.PI) * (1 - 0.15 * (y / CUR_H))); }
  g.computeVertexNormals(); const c = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: "#2A6273", roughness: 0.82, side: THREE.DoubleSide })); c.position.set(-CUR_W / 2, RAIL_Y - 0.008 - CUR_H / 2, 0); c.castShadow = true; c.receiveShadow = true; CURTAIN.add(c); }
stage.add(rod(v3(-CUR_W / 2 - 0.03, RAIL_Y, CUR_Z), v3(CUR_W / 2 + 0.03, RAIL_Y, CUR_Z), 0.0045, M.mint));
for (const sg of [-1, 1]) { stage.add(rod(v3(sg * (CUR_W / 2 + 0.03), 0, CUR_Z), v3(sg * (CUR_W / 2 + 0.03), RAIL_Y + 0.01, CUR_Z), 0.006, M.teal)); stage.add(mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.008, 24), M.teal, sg * (CUR_W / 2 + 0.03), 0.004, CUR_Z)); }
const STOOL_AT = v3(0, 0, -0.6), STOOL_H = 0.09;
stage.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 32), M.mint, STOOL_AT.x, STOOL_H - 0.006, STOOL_AT.z));
for (let j = 0; j < 3; j++) { const a = (j / 3) * 2 * Math.PI; stage.add(rod(v3(STOOL_AT.x + 0.035 * Math.cos(a), STOOL_H - 0.01, STOOL_AT.z + 0.035 * Math.sin(a)), v3(STOOL_AT.x + 0.05 * Math.cos(a), 0, STOOL_AT.z + 0.05 * Math.sin(a)), 0.004, M.teal)); }

// --- people (generic pawns: bell body, round head, two dot eyes); the woman has an ink bob of hair like the sketches
const PERSON_PTS = [[0.0001, 0], [0.05, 0], [0.054, 0.008], [0.05, 0.04], [0.04, 0.09], [0.03, 0.12], [0.024, 0.135], [0.0001, 0.142]];
const PERSON_G = lathe(PERSON_PTS, 40);
const HEADP_G = new THREE.SphereGeometry(0.036, 32, 24), EYE_G = new THREE.SphereGeometry(0.0055, 12, 8);
const person = (m, head = M.white, hair = false) => { const g = new THREE.Group(); stage.add(g); g.add(mesh(PERSON_G, m), mesh(HEADP_G, head, 0, 0.172, 0));
  for (const sg of [-1, 1]) g.add(mesh(EYE_G, M.ink, sg * 0.013, 0.178, 0.031));
  if (hair) { g.add(ellip(M.ink, 0.04, 0.026, 0.04, 0, 0.192, -0.004)); g.add(ellip(M.ink, 0.041, 0.042, 0.03, 0, 0.162, -0.017)); for (const sg of [-1, 1]) g.add(ellip(M.ink, 0.012, 0.03, 0.022, sg * 0.032, 0.16, 0.004)); }
  g.visible = false; return g; };
const woman = person(M.white, M.white, true), stranger = person(M.mint), viewer = person(M.teal);

// --- bubbles (camera-facing): description bubbles with a doodled face and scribble lines (sketch 1: frowning, slate; sketch 2: smiling, teal)
const bubbleTex = (tail, draw, edge = "rgba(49,104,121,0.55)") => canvasTex(600, 480, (k, w, h) => { k.fillStyle = "#F4FBFA"; rr(k, 8, 8, w - 16, 384, 90); k.beginPath(); const tx = tail < 0 ? 170 : w - 170;
  k.moveTo(tx - 52, 380); k.lineTo(tx + 52, 380); k.lineTo(tx + tail * 34, 474); k.closePath(); k.fill(); k.strokeStyle = edge; k.lineWidth = 6; k.beginPath(); k.roundRect(11, 11, w - 22, 378, 88); k.stroke(); draw(k, w, h); });
const doodle = (k, smile, col) => { k.strokeStyle = col; k.lineWidth = 13; k.lineCap = "round"; k.lineJoin = "round"; const cx = 170, cy = 200;
  k.beginPath(); k.ellipse(cx, cy, smile ? 92 : 104, 118, 0, 0, 2 * Math.PI); k.stroke();
  for (const sg of [-1, 1]) { k.beginPath(); if (smile) k.arc(cx + sg * 36, cy - 34, 22, 1.15 * Math.PI, 1.85 * Math.PI); else { k.moveTo(cx + sg * 62, cy - 44); k.lineTo(cx + sg * 14, cy - 30); } k.stroke();
    k.beginPath(); k.arc(cx + sg * 36, cy - 4, smile ? 10 : 6, 0, 2 * Math.PI); k.fillStyle = col; k.fill(); }
  k.beginPath(); if (smile) k.arc(cx, cy + 28, 44, 0.15 * Math.PI, 0.85 * Math.PI); else k.arc(cx, cy + 92, 40, 1.2 * Math.PI, 1.8 * Math.PI); k.stroke();
  k.lineWidth = 14; for (let j = 0; j < 3; j++) { k.beginPath(); const y = 120 + j * 74; k.moveTo(310, y); for (let x = 310; x <= 520 - j * 40; x += 10) k.lineTo(x, y + 9 * Math.sin(x / 14 + j)); k.stroke(); } };
const BUB_TEX = [bubbleTex(-1, (k) => doodle(k, false, "#56667D"), "rgba(86,102,125,0.7)"), bubbleTex(-1, (k) => doodle(k, true, "#2A9D8F"))];
const BW = 0.2, BH = 0.16;
const bubbles = BUB_TEX.map((tx) => { const p = plane(BW, BH, tx, { depthWrite: false }); p.renderOrder = 7; p.visible = false; stage.add(p); return p; });

// --- badges and signs (camera-facing planes): number badges 1 / 2, the ≠ sign, a check, a quick clock, sparkles, compare arrows, the "!" claim
const disc = (draw, ring = "#7FE7DC", fill = "#0F172A") => canvasTex(256, 256, (k, w, h) => { k.fillStyle = fill; k.beginPath(); k.arc(128, 128, 120, 0, 2 * Math.PI); k.fill();
  k.strokeStyle = ring; k.lineWidth = 12; k.beginPath(); k.arc(128, 128, 112, 0, 2 * Math.PI); k.stroke(); draw(k); });
const badges = ["1", "2"].map((n) => { const p = plane(0.06, 0.06, disc((k) => glyph(k, n, 128, 138, 170, "#F0FDFA"))); p.renderOrder = 8; p.visible = false; stage.add(p); return p; });
const NEQ = plane(0.1, 0.1, disc((k) => { k.strokeStyle = "#7FE7DC"; k.lineWidth = 20; k.lineCap = "round"; k.beginPath(); k.moveTo(70, 104); k.lineTo(186, 104); k.moveTo(70, 156); k.lineTo(186, 156); k.moveTo(160, 58); k.lineTo(96, 202); k.stroke(); }));
NEQ.renderOrder = 8; NEQ.visible = false; stage.add(NEQ);
const CHECK = plane(0.07, 0.07, disc((k) => { k.strokeStyle = "#0F172A"; k.lineWidth = 26; k.lineCap = "round"; k.lineJoin = "round"; k.beginPath(); k.moveTo(72, 132); k.lineTo(112, 172); k.lineTo(186, 90); k.stroke(); }, "#F0FDFA", "#7FE7DC"));
CHECK.renderOrder = 8; CHECK.visible = false; stage.add(CHECK);
const CLOCK = new THREE.Group(); stage.add(CLOCK); CLOCK.visible = false; // drawn at 0.07 m, shown at 1.6×
{ const f = plane(0.07, 0.07, disc((k) => { k.fillStyle = "#7FE7DC"; for (let j = 0; j < 12; j++) { const a = (j / 12) * 2 * Math.PI; k.beginPath(); k.arc(128 + 86 * Math.cos(a), 128 + 86 * Math.sin(a), j % 3 ? 5 : 9, 0, 2 * Math.PI); k.fill(); } k.beginPath(); k.arc(128, 128, 12, 0, 2 * Math.PI); k.fill(); }));
  f.renderOrder = 8; CLOCK.add(f); const hd = plane(0.005, 0.026, canvasTex(16, 64, (k) => { k.fillStyle = "#F0FDFA"; rr(k, 2, 0, 12, 64, 6); })); hd.geometry.translate(0, 0.011, 0.001); hd.renderOrder = 9; CLOCK.add(hd); CLOCK.userData.hand = hd; }
const STAR_TEX = canvasTex(128, 128, (k) => { const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(127,231,220,0.9)"); g.addColorStop(1, "rgba(127,231,220,0)");
  k.fillStyle = g; k.beginPath(); k.moveTo(64, 0); k.quadraticCurveTo(70, 58, 128, 64); k.quadraticCurveTo(70, 70, 64, 128); k.quadraticCurveTo(58, 70, 0, 64); k.quadraticCurveTo(58, 58, 64, 0); k.fill(); });
const stars = Array.from({ length: 9 }, () => { const p = plane(0.05, 0.05, STAR_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });
const sk2Glow = glowSprite(0.55, 0); stage.add(sk2Glow);
const ARROWS = plane(0.2, 0.08, canvasTex(500, 200, (k) => { k.strokeStyle = "#7FE7DC"; k.fillStyle = "#7FE7DC"; k.lineWidth = 22; k.lineCap = "round";
  const ar = (y, d) => { const x0 = d > 0 ? 70 : 430, x1 = d > 0 ? 410 : 90; k.beginPath(); k.moveTo(x0, y); k.lineTo(x1, y); k.stroke(); k.beginPath(); k.moveTo(x1 + d * 40, y); k.lineTo(x1 - d * 18, y - 40); k.lineTo(x1 - d * 18, y + 40); k.closePath(); k.fill(); };
  ar(64, 1); ar(140, -1); }), { depthWrite: false }); ARROWS.renderOrder = 8; ARROWS.visible = false; stage.add(ARROWS);
const CLAIM = plane(0.2, 0.2, canvasTex(400, 400, (k) => { k.fillStyle = "#F4FBFA"; k.beginPath(); for (let j = 0; j < 28; j++) { const a = (j / 28) * 2 * Math.PI, r = j % 2 ? 150 : 196; k.lineTo(200 + r * Math.cos(a), 200 + r * Math.sin(a)); } k.closePath(); k.fill();
  k.strokeStyle = "rgba(49,104,121,0.7)"; k.lineWidth = 8; k.stroke(); glyph(k, "!", 200, 214, 230, "#316879"); }), { depthWrite: false });
CLAIM.renderOrder = 8; CLAIM.visible = false; stage.add(CLAIM);
const puffs = Array.from({ length: 8 }, () => { const p = plane(0.04, 0.04, GLOW_TEX, { depthWrite: false, blending: THREE.AdditiveBlending }); p.renderOrder = 9; p.visible = false; stage.add(p); return p; });

// --- the views: a field of phones standing round the easels, each playing the two sketches; a wave lights them up
const SCREEN_TEX = (() => { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 448; const k = cv.getContext("2d"); k.fillStyle = "#7FE7DC"; rr(k, 0, 0, 256, 448, 34);
  k.fillStyle = "#13283C"; rr(k, 10, 10, 236, 428, 26);
  const sk = document.createElement("canvas"); sk.width = 320; sk.height = 400; const kk = sk.getContext("2d");
  for (let i = 0; i < 2; i++) { drawPortrait(kk, PORT[i], 1, 0.625); k.drawImage(sk, 20 + i * 112, 96, 104, 130); }
  k.fillStyle = "#7FE7DC"; k.beginPath(); k.moveTo(108, 266); k.lineTo(156, 294); k.lineTo(108, 322); k.closePath(); k.fill(); k.fillStyle = "rgba(240,253,250,0.35)"; rr(k, 28, 370, 200, 12, 6); k.fillStyle = "#7FE7DC"; rr(k, 28, 370, 128, 12, 6);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
const SCR = []; for (let gx = -8; gx <= 8; gx++) for (let gz = -12; gz <= 7; gz++) { const x = gx * 0.19 + (hash(gx, gz) - 0.5) * 0.07, z = gz * 0.19 + (hash(gz, gx) - 0.5) * 0.07, r = Math.hypot(x, z * 1.2);
  if (r > 2.7 || r < 0.5 || z < -1.6 || Math.abs(x) > 1.5 || (Math.abs(x) < 0.62 && z > -0.9 && z < 0.45)) continue; SCR.push({ x, z, r, ry: (hash(gx * 5, gz) - 0.5) * 0.5, s: 1.35 + 0.25 * hash(gx, gz * 3) }); }
const SCR_N = SCR.length;
const SCR_BODY = new THREE.InstancedMesh(new RoundedBoxGeometry(0.072, 0.128, 0.008, 2, 0.003), new THREE.MeshStandardMaterial({ color: "#1B2638", roughness: 0.45 }), SCR_N);
const SCR_FACE = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.064, 0.112).translate(0, 0, 0.0045), new THREE.MeshBasicMaterial({ map: SCREEN_TEX, toneMapped: false }), SCR_N);
SCR_FACE.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(SCR_N * 3).fill(0.14), 3);
for (const im of [SCR_BODY, SCR_FACE]) { im.castShadow = im === SCR_BODY; im.receiveShadow = true; im.frustumCulled = false; im.visible = false; stage.add(im); }

// --- chips (dark pill, mint-ringed, white text; camera space, under the subject)
const chipTex = (txt, px = 96) => { const cv = document.createElement("canvas").getContext("2d"); cv.font = `400 ${px}px "IDBK"`; const w = Math.ceil(cv.measureText(txt).width) + 110;
  return [canvasTex(w, 150, (k, ww, h) => { k.fillStyle = "#0F172A"; rr(k, 4, 4, ww - 8, h - 8, 50); k.strokeStyle = "rgba(127,231,220,0.85)"; k.lineWidth = 6; k.beginPath(); k.roundRect(4, 4, ww - 8, h - 8, 50); k.stroke();
    k.fillStyle = "#F0FDFA"; k.font = `400 ${px}px "IDBK"`; k.textAlign = "center"; k.textBaseline = "middle"; k.fillText(txt, ww / 2, h / 2 + 6); }), w]; };
const chips = [["DOVE · 2013", 96], ["UNILEVER · MAY 2013", 80]].map(([txt, px]) => { const [tx, w] = chipTex(txt, px), p = plane(0.05 * (w / 150), 0.05, tx); p.renderOrder = 10; p.material.depthTest = false; p.visible = false; stage.add(p); return p; });
