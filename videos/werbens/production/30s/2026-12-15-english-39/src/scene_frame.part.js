// ------------------------------------------------------------------ camera: the turntable (this episode's choreography): the table
// turns to bring each station to the camera; the camera holds, pushes and cranes: frame 0 at SUPPORT → up for the 270° spin → POST →
// SUPPORT (closer on the sign for the 10,000) → REVIEW (high over the desk, closer for the pick) → PRODUCTION (then towards the fan for
// the royalty) → crane up over the whole turning table for the payoff → CTA. Frame 0 has two art-directed candidates (A: the whole
// support station, the sign big above the house and the crowd; B: low and close on the house with the sign rising behind it);
// ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.56, 1.72], [0, 0.27, 0.3]), B: K([0.28, 0.245, 0.9], [-0.008, 0.143, 0.44]) };
const FRAME0 = "B"; // B won the 160-px comparison (qa/thumbnail-phone-grid.png): one big focal point, less text
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const HOOKW = K([0, 0.52, 1.52], [0, 0.25, 0.31]), HOOKWb = push(HOOKW, 0.96); // the hook pulls back from the house to the crowd and the sign
const SPINV = K([0, 1.0, 1.85], [0, 0.04, 0.22]);
const S0V = K([0, 0.36, 1.58], [0, 0.1, 0.42]), S0Vb = push(S0V, 0.93);
const S1V = K([0, 0.6, 1.6], [0, 0.25, 0.3]), S1Vb = push(S1V, 0.95);
const S1H = K([0, 0.48, 1.34], [0, 0.275, 0.24]), S1Hb = push(S1H, 0.96);
const S2V = K([0, 0.93, 1.3], [0, 0.13, 0.42]), S2Vb = push(S2V, 0.96);
const S2P = push(S2V, 0.9, 0.01), S2Pb = push(S2P, 0.97);
const S3V = K([0, 0.44, 1.5], [0, 0.1, 0.42]), S3Vb = push(S3V, 0.95);
const S3F = K([0.07, 0.42, 1.48], [0.07, 0.1, 0.46]), S3Fb = push(S3F, 0.96);
const PAY = K([0, 2.85, 3.3], [0, 0.0, 0.02]), PAYb = push(PAY, 0.96);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.25, ...F0], [0.95, ...HOOKW], [3.2, ...HOOKWb], [3.75, ...SPINV], [4.4, ...S0V], [7.05, ...S0Vb], [7.9, ...S1V], [10.45, ...S1Vb], [11.15, ...S1H], [12.85, ...S1Hb],
  [14.1, ...S2V], [16.75, ...S2Vb], [17.35, ...S2P], [18.35, ...S2Pb], [19.3, ...S3V], [21.2, ...S3Vb], [21.75, ...S3F], [22.6, ...S3Fb], [23.75, ...PAY], [26.4, ...PAYb], [26.55, ...PAYb],
  [26.9, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const hop = (t, t0, d) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * ((t - t0) / d)));
const wig = (t, t0, f = 28, d = 5) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));
const faceTo = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0), YAX = v3(0, 1, 0);

// the table angle: SUPPORT in front for the hook; a 270° spin to POST; a quarter turn per station; a slow turn in the payoff; each turn
// settles with a small wobble
function tableRot(t) { let th = -HALF - 3 * HALF * E.inOut(ramp(t, ...T.spin)) - HALF * (E.inOut(ramp(t, ...T.toS1)) + E.inOut(ramp(t, ...T.toS2)) + E.inOut(ramp(t, ...T.toS3)));
  th -= 0.5 * E.inOut(ramp(t, T.payCrane[0], 26.6)); for (const k of [T.spin, T.toS1, T.toS2, T.toS3]) th += 0.022 * wig(t, k[1], 16, 5); return th; }
// the support count (story numbers): 10,000 in frame 0 and the hook; 0 while SUPPORT is away; 0 → 10,000 from "vote" to the hit
function count(t) { if (t < 4.0) return THRESHOLD; if (t < T.votes[0]) return 0; return Math.min(THRESHOLD, Math.round(THRESHOLD * Math.pow(ramp(t, T.votes[0], T.hit), 1.7))); }
// hearts: the first 6 are already in flight in frame 0, 6 more fly in the hook; the rest are the votes (8.0 → the hit)
const HT = hearts.map((_, i) => { let tl; if (i < 6) tl = -0.42 + 0.07 * i; else if (i < 12) tl = T.hookHearts[0] + 0.14 * (i - 6); else tl = T.votes[0] + (T.hit - 0.5 - T.votes[0]) * Math.pow((i - 12) / (hearts.length - 13), 0.8);
  return { tl, d: 0.5 + 0.1 * hash(i, 3), cw: (i * 7 + 3) % CN, bx: (hash(i, 4) - 0.5) * 0.22, by: (hash(i, 5) - 0.5) * 0.07, h: 0.09 + 0.06 * hash(i, 6) }; });
const crowdPop = (j) => T.crowd[0] + (T.crowd[1] - T.crowd[0]) * clamp((CROWD[j].a - (Math.PI - 0.32)) / (Math.PI + 0.64)) * 0.8 + 0.06 * CROWD[j].ring;
const POST_ORDER = [0, 4, 1, 3];
const dropT = (i) => (i === 2 ? T.heroDrop[0] : T.post[0] + 0.14 * POST_ORDER.indexOf(i));
const ROOF_TOP = (PH / 3 + 3 * PH + 3.2 * U - 0.25 * U + 0.6 * PH) * 0.85 + 0.004; // on the ridge brick
const BRICK_TO = [v3(-2.5 * U * 0.85, ROOF_TOP, 0.02), v3(3.5 * U * 0.85, (PH / 3) * 0.85 + 0.004, 3.5 * U * 0.85 + 0.02)];
const sparkBurst = (t, t0, st, c, n0, n, r = 0.08) => { for (let j = n0; j < n0 + n; j++) { const s = sparks[j], u = ramp(t, t0 + 0.03 * (j - n0), t0 + 0.03 * (j - n0) + 0.5); if (u <= 0 || u >= 1) continue;
    const a = hash(j, 1) * 2 * Math.PI, p = WP(st, c[0] + Math.cos(a) * r * (0.5 + 0.5 * u), c[1] + 0.04 * u + 0.03 * hash(j, 2), c[2] + Math.sin(a) * r * 0.5 * (0.5 + 0.5 * u));
    show(s, Math.sin(Math.PI * u) * (0.8 + 0.4 * hash(j, 3))); s.position.copy(p); s.quaternion.copy(camera.quaternion); s.rotateZ(u * 2); } };

// the sign folds before each camera move that would carry it through the caption band (the hook pull back, the crane into the spin,
// the turn to REVIEW) and pops back once the camera has arrived: on "10,000" in the hook, with 0 when SUPPORT comes round, on "prove"
function signVis(t) { const pop = (a) => E.outBack(ramp(t, a, a + 0.22)), fold = (a) => 1 - E.inOut(ramp(t, a, a + 0.14));
  if (t < T.signPulse) return fold(0.28); if (t < 3.0) return pop(T.signPulse); if (t < 7.5) return fold(3.2);
  if (t < 12.9) return pop(T.signBack); if (t < 24.0) return fold(12.95); return pop(T.pProve); }

const LAB_Y = { l375: 1426, lRoyalty: 1426, pay: 1426 }; // big-label centres (y px)

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, c.tgt.y + 2.3, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, Math.max(0.05, c.tgt.y - 0.2), c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -1.1 * cl; stage.visible = cl < 0.999;
  table.rotation.y = tableRot(t); stage.updateMatrixWorld(true);
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const d = c.pos.distanceTo(c.tgt); scene.fog.near = d + 0.5; scene.fog.far = d + 3.6; } // fog follows the camera distance (wide shots stay clear)
  const live = cl < 1 ? 1 : 0;
  sparks.forEach((s) => { s.visible = false; });

  // --- SUPPORT: sign count, crowd, hearts, ghost box + question, plinth glow
  drawBoard(count(t));
  const sv = THUMB || t <= 0 ? 1 : signVis(t);
  { const g = sv * (0.5 * (1 - ramp(t, 3.2, 3.5)) + 0.9 * win(t, T.hit, 12.9, 0.06, 0.4) + 0.5 * win(t, T.pProve, 25.4, 0.1, 0.4) + 0.35 * pulse(t, T.signPulse, 0.4));
    boardGlow.visible = g > 0.01 && live; boardGlow.material.opacity = g; boardGlow.position.copy(WP(S1, 0, BOARD_Y, BOARD_Z - 0.03)); boardGlow.scale.set(0.62, 0.36, 1);
    boardG.visible = sv > 0.002; boardG.scale.setScalar(Math.max(0.001, sv * (1 + 0.06 * pulse(t, T.hit, 0.4)))); }
  { const g = 0.55 * (1 - ramp(t, 3.2, 3.5)) + 0.8 * win(t, T.hit, 12.9, 0.1, 0.4) + 0.45 * win(t, T.pProve, 25.4, 0.1, 0.4); plinthGlow.visible = g > 0.01 && live; plinthGlow.material.opacity = g; plinthGlow.position.copy(WP(S1, PL1[0], 0.13, PL1[1] + 0.02)); }
  { const on = (t < 4.0 || t >= T.crowd[0] - 0.05) && live; crowdBody.visible = crowdHead.visible = on;
    if (on) { CROWD.forEach((p, j) => { const s = 0.42 * (t < 4.0 ? 1 : E.outBack(ramp(t, crowdPop(j), crowdPop(j) + 0.3))); let y = 0.022 * hop(t, T.crowdHop + 0.3 * clamp((p.a - 2.8) / 3.6), 0.3);
        for (const h of HT) if (h.cw === j) y += 0.016 * hop(t, h.tl - 0.12, 0.24);
        y += 0.024 * hop(t, T.hit + 0.04 + 0.2 * p.k, 0.3) + 0.02 * hop(t, T.pProve + 0.15 * p.k, 0.3);
        ps3.set(p.x, y, p.z); qq.setFromAxisAngle(YAX, faceTo(p.x, p.z, PL1[0], PL1[1])); sc3.setScalar(Math.max(0.001, s)); m4.compose(ps3, qq, sc3); crowdBody.setMatrixAt(j, m4);
        ps3.set(p.x, y + 0.172 * s, p.z); m4.compose(ps3, qq, sc3); crowdHead.setMatrixAt(j, m4); });
      crowdBody.instanceMatrix.needsUpdate = true; crowdHead.instanceMatrix.needsUpdate = true; } }
  hearts.forEach((hk, i) => { const k = HT[i], u = THUMB || t <= 0 ? ramp(0, k.tl, k.tl + k.d) : ramp(t, k.tl, k.tl + k.d), p = CROWD[k.cw];
    const visible = u > 0 && u < 1 && live && (i < 12 ? t < 3.3 : true); show(hk, visible ? 1 : 0);
    if (hk.visible) { const a = WP(S1, p.x, 0.1, p.z), b = WP(S1, k.bx, BOARD_Y + k.by, BOARD_Z + 0.012); hk.position.copy(arc(a, b, u, k.h)); hk.quaternion.copy(camera.quaternion); hk.scale.setScalar(0.85 + 0.3 * Math.sin(Math.PI * u)); }
    const f = flashes[i], fu = ramp(t, k.tl + k.d - 0.02, k.tl + k.d + 0.25); show(f, fu > 0 && fu < 1 && live && t > 0 ? 1.1 * (1 - fu) * sv : 0); if (f.visible) { f.position.copy(WP(S1, k.bx, BOARD_Y + k.by, BOARD_Z + 0.02)); f.quaternion.copy(camera.quaternion); } });
  { const s = E.outBack(ramp(t, ...T.ghost)) * (1 - E.in(ramp(t, ...T.ghostOut))); GHOST.visible = s > 0.002; GHOST.scale.setScalar(Math.max(0.001, s * (1 + 0.04 * Math.sin(t * 7))));
    const q = E.outBack(ramp(t, ...T.qmark)) * (1 - E.in(ramp(t, ...T.ghostOut))); show(qmark, q * (1 + 0.1 * wig(t, T.qmark[1], 22, 6)) * live); if (qmark.visible) { qmark.position.copy(WP(S1, PL1[0] + 0.115, 0.225 + 0.005 * Math.sin(t * 3), PL1[1] + 0.07)); qmark.quaternion.copy(camera.quaternion); } }

  // --- POST: fan pawns pop up behind the plinths; models drop onto the plinths (the house last); payoff hop on "pitch"
  postFans.forEach((f, i) => { const s = E.outBack(ramp(t, T.fans[0] + 0.06 * i, T.fans[0] + 0.06 * i + 0.3)); show(f, 0.7 * s * live);
    if (f.visible) { const [x, z] = f.userData.at; f.position.set(x, 0.02 * hop(t, dropT(i) - 0.1, 0.3) + 0.025 * hop(t, T.pPitch + 0.06 * i, 0.3), z); f.rotation.y = faceTo(x, z, POST_AT[i][0], POST_AT[i][1] + 0.2) * 0.5; } });
  postModels.forEach((g, i) => { const t0 = dropT(i), u = ramp(t, t0, t0 + 0.24); g.visible = u > 0 && live > 0; if (!g.visible) return; const sq = 0.12 * wig(t, t0 + 0.24, 24, 7);
    g.position.y = 0.03 + 0.18 * (1 - E.in(u)) + 0.02 * hop(t, T.pPitch + 0.08 * i, 0.3); g.scale.set(1 + sq, 1 - sq, 1 + sq); g.rotation.y = (1 - E.out(u)) * 0.6 * (i % 2 ? 1 : -1); });
  { const g = 0.7 * win(t, T.heroDrop[1], 7.3, 0.05, 0.5) + 0.5 * win(t, T.pPitch, 24.3, 0.1, 0.4); postGlow.visible = g > 0.01 && live; postGlow.material.opacity = g; postGlow.position.copy(WP(S0, POST_AT[2][0], 0.09, POST_AT[2][1] + 0.02)); }
  if (live) sparkBurst(t, T.designs, S0, [POST_AT[2][0], 0.1, POST_AT[2][1]], 0, 8, 0.07);

  // --- REVIEW: 72 instanced models + 3 that pass (lifts, checks, glow), scan light, team pawns
  { const dm = E.inOut(ramp(t, ...T.pick)); let si = 0;
    MINI.forEach((m, i) => { const [x, z] = cellPos(m.r, m.c), w = m.nx * MU - 0.0006, d = 2 * MU - 0.0006, h = m.courses * 1.2 * MU * (1 - 0.35 * dm), y = DESK_Y - 0.004 * dm;
      ps3.set(x, y + h / 2, z); qq.identity(); sc3.set(w, h, d); m4.compose(ps3, qq, sc3); miniBody.setMatrixAt(i, m4); miniBody.setColorAt(i, tmpC.copy(MINI_COL[i]).lerp(DIM_COL, 0.82 * dm));
      for (let a = 0; a < m.nx; a++) for (let b = 0; b < 2; b++) { ps3.set(x + (a - (m.nx - 1) / 2) * MU, y + h + 0.1 * MU, z + (b - 0.5) * MU); sc3.set(1, 1, 1); m4.compose(ps3, qq, sc3); miniStud.setMatrixAt(si, m4); miniStud.setColorAt(si, tmpC.copy(MINI_COL[i]).lerp(DIM_COL, 0.82 * dm)); si++; } });
    miniStud.count = si; for (const im of [miniBody, miniStud]) { im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; } }
  winners.forEach((g, i) => { const lh = 0.032 * E.outBack(ramp(t, T.pick[0] + 0.06 * i, T.pick[1] + 0.06 * i)), [x, z] = cellPos(...WIN_CELLS[i]);
    g.position.y = DESK_Y + lh + 0.01 * hop(t, T.passed + 0.06 * i, 0.3) + 0.01 * hop(t, T.pCall + 0.06 * i, 0.3); g.rotation.y = 0.9 * E.inOut(ramp(t, T.pick[0], T.pick[1] + 0.3)) * (i === 0 ? 0.3 : 1);
    const l = lifts[i]; l.visible = lh > 0.001; l.scale.y = Math.max(0.001, lh); l.position.y = DESK_Y + lh / 2;
    const ck = E.outBack(ramp(t, T.checks[i], T.checks[i] + 0.22)) * (1 - E.in(ramp(t, 26.3, 26.55))); show(checks[i], ck * (1 + 0.12 * wig(t, T.checks[i] + 0.22, 24, 6)) * live);
    if (checks[i].visible) { checks[i].position.copy(WP(S2, x, DESK_Y + lh + 0.072, z)); checks[i].quaternion.copy(camera.quaternion); }
    const gw = 0.55 * win(t, T.passed, 18.4, 0.08, 0.35) + 0.55 * win(t, T.pCall, 26.4, 0.08, 0.3) + 0.4 * win(t, T.checks[i], T.checks[i] + 0.6, 0.05, 0.3); winGlow[i].visible = gw > 0.01 && live; winGlow[i].material.opacity = gw; winGlow[i].position.copy(WP(S2, x, DESK_Y + lh + 0.03, z + 0.01)); });
  { const u = ramp(t, ...T.scan), o = win(t, ...T.scan, 0.15, 0.2); scanBar.visible = scanLine.visible = o > 0.01 && live > 0; scanBar.material.opacity = 0.9 * o; const x = -0.2 * Math.cos(2 * Math.PI * u); scanBar.position.x = x; scanLine.position.x = x; scanLine.scale.y = 1; }
  reviewers.forEach((p, i) => { p.visible = live > 0; p.position.y = 0.02 * hop(t, 14.97 + 0.08 * i, 0.3) + 0.025 * hop(t, T.passed + 0.1 * i, 0.3) + 0.03 * hop(t, T.pCall + 0.1 * i, 0.3);
    p.rotation.y = (i ? -0.35 : 0.35) + 0.25 * Math.sin(Math.PI * ramp(t, ...T.scan)) * (i ? 1 : -1); });

  // --- PRODUCTION: team pawns pop + hop, two bricks fly onto the house, the box folds up and the lid drops, the fan pops, royalty coins
  designers.forEach((p, i) => { const s = E.outBack(ramp(t, T.designers + 0.07 * i, T.designers + 0.07 * i + 0.3)); show(p, s * live);
    if (p.visible) { p.position.y = 0.004 + 0.02 * hop(t, (i ? T.brick2[0] : T.brick1[0]) - 0.12, 0.25) + 0.02 * hop(t, T.winners + 0.05 * i, 0.3); p.rotation.y = faceTo(i ? 0.155 : -0.155, -0.125, 0, 0.02); } });
  [extra1, extra2].forEach((b, i) => { const w = i ? T.brick2 : T.brick1, u = ramp(t, ...w, E.inOut), from = v3(i ? 0.14 : -0.14, 0.15, -0.11); b.visible = u > 0 && live > 0; if (!b.visible) return;
    b.position.copy(u < 1 ? arc(from, BRICK_TO[i], u, 0.09) : BRICK_TO[i]); const sq = 0.15 * wig(t, w[1], 24, 7); b.scale.set(0.85 * (1 + sq), 0.85 * (1 - sq), 0.85 * (1 + sq)); b.rotation.set(0, (1 - u) * 2.5, (1 - u) * 1.2); });
  if (live) { sparkBurst(t, T.winners, S3, [0, 0.13, 0.04], 8, 8, 0.09); }
  [1, 2, 3, 0].forEach((pi, j) => { const p = panels[pi], u = E.inOut(ramp(t, T.fold[0] + 0.1 * j, T.fold[0] + 0.1 * j + 0.3)), a = p.flat * (1 - u) + (u >= 1 ? 0 : 0.06 * Math.sin(Math.PI * u) * Math.sign(p.flat));
    if (p.axis === "x") p.g.rotation.set(a, 0, 0); else p.g.rotation.set(0, 0, a); });
  { const u = ramp(t, ...T.lid); lid.visible = u > 0; lid.position.y = BOX_H + 0.004 + 0.13 * (1 - E.in(u)); const sq = 0.1 * wig(t, T.lid[1], 22, 7);
    BOX.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5); BOX.position.y = 0.004 + 0.012 * hop(t, T.labRoyalty[0], 0.3);
    const g = 0.6 * win(t, T.lid[1], 22.8, 0.06, 0.4); boxGlow.visible = g > 0.01 && live; boxGlow.material.opacity = g; boxGlow.position.copy(WP(S3, 0, 0.1, 0.06)); }
  { const s = E.outBack(ramp(t, ...T.fanPop)); show(fan3, 0.85 * s * live); if (fan3.visible) { fan3.position.y = 0.004 + 0.025 * hop(t, T.labRoyalty[0], 0.3) + [0, 1, 2, 3].reduce((a, i) => a + 0.012 * hop(t, T.coins[0] + 0.24 * i + 0.38, 0.2), 0); fan3.rotation.y = faceTo(FAN3[0], FAN3[1], 0, 0.02); } }
  coins.forEach((cn, i) => { const t0 = T.coins[0] + 0.24 * i, u = ramp(t, t0, t0 + 0.42); cn.visible = u > 0 && live > 0; if (!cn.visible) return; const to = v3(FAN3[0] + 0.045, 0.004 + 0.002 + 0.0044 * i, FAN3[1] + 0.035);
    cn.position.copy(u < 1 ? arc(v3(0, BOX_H + 0.03, 0.02), to, u, 0.1) : to); cn.rotation.set(u < 1 ? u * 9 : 0, 0, u < 1 ? u * 4 : 0.2 * i); });

  // --- payoff: one station glows per word (POST on "pitch", SUPPORT on "prove", REVIEW on "final call")
  [[0, T.pPitch], [1, T.pProve], [2, T.pCall]].forEach(([k, t0]) => { const o = 0.3 * win(t, t0, 26.45, 0.15, 0.3) + 0.25 * pulse(t, t0 + 0.1, 0.45); sectorGlow[k].visible = o > 0.005 && live > 0; sectorGlow[k].material.opacity = o; });

  // --- chips (camera space, under the subject)
  [[T.chipIdeas, 7.0], [T.chipRound, 18.3]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l375", T.lab375, LAB_Y.l375); lab("lRoyalty", T.labRoyalty, LAB_Y.lRoyalty); lab("lPitch", T.labPitch, LAB_Y.pay); lab("lProve", T.labProve, LAB_Y.pay); lab("lCall", T.labCall, LAB_Y.pay);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
