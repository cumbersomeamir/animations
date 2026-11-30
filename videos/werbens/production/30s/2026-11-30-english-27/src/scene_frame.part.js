// ------------------------------------------------------------------ camera: follow one comment (this episode's choreography): the hero
// pair → reveal the reply studio → rewind into the comment wall → follow the picked comment to the writers' desk, the teleprompter and the
// stage → the stopwatch at the rig and the reply's flight back → the wall and its crowd → the posted wall → a high overview of the loop → CTA
const K = (p, t) => [p, t];
const F0 = K([-0.02, 0.75, 1.05], [-0.015, 0.15, 0.3]), H1 = K([-0.02, 0.72, 0.99], [-0.015, 0.15, 0.3]); // high, looking down (solved by projection): floor behind the headline, comment wall out of frame
const OV = K([0.05, 0.85, 1.45], [0.0, 0.12, -0.18]);
const W1 = K([-0.06, 0.52, 0.34], [-0.2, 0.39, -0.42]), W1b = K([-0.07, 0.51, 0.35], [-0.2, 0.39, -0.42]);
const D1 = K([-0.1, 0.32, 0.55], [-0.25, 0.12, 0.08]), D1b = K([-0.11, 0.31, 0.54], [-0.25, 0.12, 0.08]);
const S1 = K([-0.12, 0.3, 0.42], [0.12, 0.1, -0.12]), S1b = K([-0.04, 0.3, 0.44], [0.17, 0.11, -0.1]); // host, prompter and the camera rig (REC)
const R1 = K([0.5, 0.22, 0.4], [0.28, 0.12, -0.02]), R1b = K([0.48, 0.22, 0.38], [0.28, 0.12, -0.02]);
const CV = K([-0.12, 0.49, 0.72], [-0.28, 0.455, -0.45]), CVb = K([-0.13, 0.5, 0.7], [-0.28, 0.455, -0.45]); // wall below the label band (render-1 review)
const PV = K([0.3, 0.33, 0.3], [0.22, 0.3, -0.62]), PVb = K([0.31, 0.38, 0.48], [0.22, 0.31, -0.62]); // grid + day markers (host out of frame)
const LP = K([0.0, 1.28, 1.08], [0.0, 0.12, -0.24]), LPb = K([0.0, 1.24, 1.03], [0.0, 0.12, -0.24]);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [2.3, ...H1], [4.6, ...OV], [5.6, ...OV], [6.7, ...W1], [7.3, ...W1b], [8.0, ...D1], [8.7, ...D1b], [9.5, ...S1], [11.0, ...S1b],
  [11.6, ...R1], [13.35, ...R1b], [14.3, ...CV], [17.95, ...CVb], [18.5, ...PV], [21.7, ...PVb], [22.4, ...LP], [25.6, ...LPb], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(), tmpM = new THREE.Matrix4(), ID_Q = new THREE.Quaternion();
const wallQ = new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), CWL.rot);
const wallW = (local) => { wallG.updateMatrixWorld(); return wallG.localToWorld(local.clone()); };
const lensW = () => { rig.updateMatrixWorld(); return rig.localToWorld(LENS_LOCAL.clone()); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
let bandM = -1;

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 11; hero.intensity = 0; heroC.intensity = 0;
  // reveal: the comment wall and the posted wall rise out of the floor while the camera pulls back (frame 0 keeps them out of view)
  const wallRise = E.out(ramp(t, T.reveal[0] + 0.25, T.reveal[0] + 1.05));
  { const su = E.out(ramp(t, T.reveal[0] + 0.35, T.reveal[0] + 1.0)); for (const o of [stageDisc, prompter, rig]) { o.visible = su > 0.001; } stageDisc.position.y = 0.007 - 0.1 * (1 - su); prompter.position.y = -0.2 * (1 - su); rig.position.y = -0.25 * (1 - su); }
  { const wu = wallRise, pu = E.out(ramp(t, T.reveal[0] + 0.45, T.reveal[0] + 1.25));
    wallG.position.y = -0.56 * (1 - wu); postG.position.y = -0.56 * (1 - pu); wallG.visible = wu > 0.001; postG.visible = pu > 0.001; }
  // wall scroll: 2 new comments on "invite comments", 3 more on "invites more"
  const scroll = 2 * ramp(t, ...T.invite, E.inOut) + 3 * ramp(t, ...T.more, E.inOut);

  // --- hook: the arrow draws on "answered"; the card bounces on "comment"; card avatar + tile badge glow on "personal"
  { const u = 1, fade = 1 - ramp(t, T.rewind[0] - 0.25, T.rewind[0] + 0.1); const n = Math.floor(u * 64) * 8 * 6; // drawn from frame 0; a glow runs along it on "answered"
    { const g = ramp(t, ...T.arrow, E.inOut), on = win(t, T.arrow[0], T.arrow[1] + 0.15, 0.08, 0.2); arrowGlow.position.copy(ARROW.getPointAt(Math.min(0.999, g))); arrowGlow.material.opacity = 0.95 * on * fade; arrowGlow.visible = on > 0.01; }
    arrowTube.geometry.setDrawRange(0, n); arrowTube.visible = n > 0 && fade > 0.01; arrowMat.opacity = fade;
    arrowHead.visible = u > 0.02 && fade > 0.01; const uu = Math.max(0.02, u); arrowHead.position.copy(ARROW.getPointAt(uu)); arrowHead.quaternion.setFromUnitVectors(v3(0, 1, 0), ARROW.getTangentAt(uu)); arrowHead.scale.setScalar(Math.min(1, u * 4)); }
  { const sink = ramp(t, T.rewind[1], T.rewind[1] + 0.45, E.inOut); plinthG.scale.y = Math.max(0.001, 1 - sink); plinthG.visible = sink < 0.999; }
  // --- hero card: plinth → (rewind) wall slot 0 → (pick) writers' desk → back to its slot; scrolls with the wall
  { const slot = wallW(slotLocal(0 - scroll)); let p, q = ID_Q.clone(), s = 1;
    if (t < T.rewind[0]) { p = HC_AT.clone(); p.y += 0.012 * pulse(t, T.comment, 0.35); s = 1 + 0.04 * pulse(t, T.comment, 0.35); }
    else if (t < T.toDesk[0]) { const u = ramp(t, ...T.rewind, E.inOut); p = arc(HC_AT, slot, u, 0.08); q.slerpQuaternions(ID_Q, wallQ, u); if (t >= T.pick) { p.add(v3(0, 0, 0.02 * ramp(t, T.pick, T.pick + 0.2))); } }
    else if (t < T.cardBack[0]) { const u = ramp(t, ...T.toDesk, E.inOut), hov = v3(DK.x + 0.01, 0.175 + 0.004 * Math.sin(t * 5), DK.z + 0.03); p = arc(slot, hov, u, 0.06); q.slerpQuaternions(wallQ, ID_Q, u); s = lerp(1, 0.62, u); }
    else { const u = ramp(t, ...T.cardBack, E.inOut), hov = v3(DK.x + 0.01, 0.175, DK.z + 0.03); p = arc(hov, slot, u, 0.06); q.slerpQuaternions(ID_Q, wallQ, u); s = lerp(0.62, 1, u); }
    heroCard.position.copy(p); heroCard.quaternion.copy(q); heroCard.scale.setScalar(s); }
  ringMat.opacity = 0.85 * win(t, T.pick - 0.05, T.toDesk[0] + 0.15, 0.12, 0.2); pickRing.position.copy(slotLocal(0 - scroll, -0.003)); pickRing.visible = ringMat.opacity > 0.01;
  // --- hero tile: plinth → (rewind) into the camera lens; out of the lens on "start"; docks on the commenter's card on "finish"
  { const lens = lensW(); let vis = true;
    if (t < T.rewind[0]) { heroTile.position.copy(HT_AT); heroTile.quaternion.copy(ID_Q); heroTile.scale.setScalar(HT_S * (1 + 0.05 * pulse(t, T.video, 0.35))); }
    else if (t < T.tileOut) { const u = ramp(t, ...T.rewind, E.inOut); heroTile.position.copy(arc(HT_AT, lens, u, 0.06)); heroTile.scale.setScalar(lerp(HT_S, 0.06, u)); vis = u < 0.999; }
    else { const o = E.outBack(ramp(t, T.tileOut, T.tileOut + 0.25)), lensOut = lens.clone().add(v3(-0.03, 0.03, 0.05)); const dock = wallW(slotLocal(0 - scroll).add(DOCK)); const u = ramp(t, ...T.tileDock, E.inOut);
      heroTile.position.copy(arc(lens.clone().lerp(lensOut, Math.min(1, o)), dock, u, 0.1)); heroTile.quaternion.slerpQuaternions(ID_Q, wallQ, u); heroTile.scale.setScalar(Math.max(0.001, lerp(0.9 * Math.min(1, o), 0.8, u))); }
    heroTile.visible = vis; }
  { const g = win(t, T.personal - 0.05, T.personal + 0.95, 0.15, 0.35); heroCard.updateMatrixWorld(); heroTile.updateMatrixWorld();
    glowA.position.copy(heroCard.localToWorld(heroCard.userData.avatar.clone())); glowB.position.copy(heroTile.localToWorld(heroTile.userData.badge.clone()));
    glowA.scale.setScalar(0.07); glowB.scale.setScalar(0.07); glowA.material.opacity = glowB.material.opacity = 0.9 * g; glowA.visible = glowB.visible = g > 0.01; }

  // --- comment wall: cards scroll; star cards glow on "Big names" and send rings out on "spread the word"
  wallCards.forEach((cd, k) => { if (!cd) return; cd.position.copy(slotLocal(k - scroll)); cd.scale.setScalar(1 + 0.05 * (k === 2 || k === 4 ? pulse(t, T.big, 0.5) : 0)); });
  starRings.forEach((r, i) => { const k = i ? 4 : 2, av = slotLocal(k - scroll).add(v3(-CW_ / 2 + CW_ * (66 / 512), 0, 0.006)); r.position.copy(av);
    const g = win(t, T.big, T.spread[1] + 0.3, 0.15, 0.3), ex = ramp(t, T.spread[0] + i * 0.12, T.spread[0] + 0.7 + i * 0.12, E.out);
    r.scale.setScalar(1 + 2.6 * ex); r.material.opacity = g * (ex > 0 ? 0.9 * (1 - ex) + 0.0 : 0.9); r.visible = r.material.opacity > 0.01; });
  // --- replies to the two big names: out of the lens, dock on their cards ("came first")
  bigTiles.forEach((tl, i) => { const k = i ? 4 : 2, t0 = T.bigDock[0] + i * 0.18, t1 = t0 + 0.55, lens = lensW(), dock = wallW(slotLocal(k - scroll).add(DOCK)); const u = ramp(t, t0, t1, E.inOut);
    tl.visible = t >= t0 && cl < 1; tl.position.copy(arc(lens, dock, u, 0.14)); tl.quaternion.slerpQuaternions(ID_Q, wallQ, u); tl.scale.setScalar(Math.max(0.001, lerp(0.3, 0.8, u))); });

  // --- writers: screens light and heads bob on "wrote answers"; the script card rises, then flies into the teleprompter
  { const w = ramp(t, T.write[0] - 0.1, T.write[0] + 0.15); screenMats.forEach((m, i) => m.color.set(w > 0 ? "#FFFFFF" : "#3A5560").lerp(new THREE.Color("#3A5560"), 1 - w));
    writers.forEach((p, i) => { p.userData.head.position.y = 0.093 * 0.85 + 0.004 * Math.max(0, Math.sin((t - T.write[0]) * 16 + i * 2)) * win(t, T.write[0], T.cardBack[1], 0.1, 0.2); }); }
  { const r = ramp(t, T.write[0], T.write[0] + 0.4, E.outBack), f = ramp(t, ...T.toPrompter, E.inOut); prompter.updateMatrixWorld(); const ph = prompter.userData.head.localToWorld(v3(0, 0, -0.004));
    const rise = v3(DK.x + 0.12, 0.072 + 0.07 * Math.min(1, r), DK.z + 0.02); scriptCard.visible = t >= T.write[0] && f < 0.999; scriptCard.position.copy(arc(rise, ph, f, 0.1));
    scriptCard.scale.set(lerp(1, 0.35, f), Math.max(0.001, Math.min(1.1, r)) * lerp(1, 0.35, f), 1); scriptCard.rotation.set(0, lerp(-0.2, prompter.rotation.y, f), 0.06 * Math.sin(t * 3) * (1 - f)); }
  { const on = ramp(t, T.toPrompter[1] - 0.05, T.toPrompter[1] + 0.2); promptMat.color.set("#2A3A48").lerp(new THREE.Color("#FFFFFF"), on); PROMPT_TEX.offset.y = -0.55 * ramp(t, T.read[0], 13.5, E.lin); }
  // --- stage: spotlight on "star"; the host reads (gentle bob); REC on "camera"
  { const sp = ramp(t, T.star, T.star + 0.3, E.out2); spotMat.opacity = 0.13 * sp; spotCone.visible = sp > 0.01;
    const hu = E.outBack(ramp(t, T.reveal[0] + 0.7, T.reveal[0] + 1.15)); host.visible = hu > 0.01; host.scale.set(Math.max(0.001, hu), Math.max(0.001, hu), Math.max(0.001, hu)); // the host pops onto the stage during the reveal
    host.position.y = 0.014 + 0.003 * Math.sin(t * 2.2) * sp; host.userData.head.position.y = 0.093 * 1.45 + 0.004 * Math.sin((t - T.read[0]) * 7) * win(t, T.read[0], T.read[1], 0.1, 0.2);
    const rec = t >= T.rec ? 0.55 + 0.45 * Math.cos((t - T.rec) * 5.5) : 0; recMat.color.set(rec > 0 ? C.mint : "#2A3A48"); recGlow.material.opacity = 0.8 * rec; recGlow.visible = rec > 0.01; }

  // --- stopwatch: pops in; the hand reaches 10 on "10" and 15 on "15"; the 10–15 band fills behind the hand
  { const sc = E.outBack(ramp(t, T.watch, T.watch + 0.3)); watch.visible = sc > 0.01; watch.scale.setScalar(Math.max(0.001, sc)); watch.rotation.y = Math.atan2(camera.position.x - SW.x, camera.position.z - SW.z) * 0.6 + 0.25;
    const m = t < 11.53 ? 0 : t < T.w10 ? 10 * E.inOut(ramp(t, 11.53, T.w10, E.lin)) : 10 + 5 * E.inOut(ramp(t, T.w10, T.w15, E.lin)); handG.rotation.z = -(m / 20) * Math.PI * 2;
    const mm = Math.round(Math.max(10, m) * 20) / 20; if (mm !== bandM) { band.geometry.dispose(); band.geometry = new THREE.RingGeometry(0.008, 0.023, 48, 1, minAngle(mm), Math.max(0.0001, ((mm - 10) / 20) * Math.PI * 2)); bandM = mm; }
    band.visible = m > 10.01; }

  // --- posted wall: 186 replies fill the grid from "186"; day markers on "two" and "half"; the wall glows on "public"
  { for (let j = 0; j < NPOST; j++) { const s = Math.max(0.0001, Math.min(1, pop(t, postT(j), 0.16))); tmpM.compose(postPos(j), ID_Q, tmpS.set(s, s, s)); posted.setMatrixAt(j, tmpM); } posted.instanceMatrix.needsUpdate = true;
    dayOn[0].opacity = ramp(t, T.day1, T.day1 + 0.15); dayOn[1].opacity = ramp(t, T.day2, T.day2 + 0.15); dayOn[2].opacity = ramp(t, T.dayHalf, T.dayHalf + 0.2);
    postBoardMat.emissiveIntensity = 0.22 * win(t, T.publicT, 26.2, 0.3, 0.3); }

  // --- crowd: dim dots; the word spreads from the star cards on "spread the word"; some fly into the wall as new comments; all light on "public"
  { const stars = [2, 4].map((k) => wallW(slotLocal(k)));
    for (let i = 0; i < NCROWD; i++) { const b = crowdBase[i]; const d = Math.min(...stars.map((s) => s.distanceTo(b))); const lit = ramp(t, T.spread[0] + d * 1.6, T.spread[0] + d * 1.6 + 0.18), pub = win(t, T.publicT, 26.2, 0.25, 0.3);
      crowdCol.copy(CROWD_DIM).lerp(CROWD_LIT, Math.max(lit * 0.85, pub)); if (pub > 0) crowdCol.lerp(CROWD_W, 0.25 * pulse(t, T.publicT + i * 0.004, 0.5));
      let p = b.clone(), s = (1 + 0.35 * pulse(t, T.spread[0] + d * 1.6, 0.3)) * wallRise; const iv = inviteIdx.indexOf(i), mv = moreIdx.indexOf(i);
      const fly = (t0, n) => { const u = ramp(t, t0 + n * 0.05, t0 + 0.45 + n * 0.05, E.inOut); if (u > 0) { const tgt = wallW(slotLocal(5.3 + 0.35 * (n % 2))); p = arc(b, tgt, u, 0.05); s *= 1 - u; } };
      if (iv >= 0) fly(T.invite[0], iv); if (mv >= 0) fly(T.more[0], mv);
      tmpM.compose(p, ID_Q, tmpS.set(s, s, s).max(v3(0.0001, 0.0001, 0.0001))); crowd.setMatrixAt(i, tmpM); crowd.setColorAt(i, crowdCol); }
    crowd.instanceMatrix.needsUpdate = true; crowd.instanceColor.needsUpdate = true; crowd.visible = cl < 1; }

  // --- payoff: the loop path draws on "Answer"; replies run the loop on "every reply invites more"
  { const u = ramp(t, ...T.loop, E.inOut), n = Math.floor(u * LOOP_SEG) * 8 * 6; loopTube.geometry.setDrawRange(0, n); loopTube.visible = n > 0;
    packets.forEach((pk, i) => { const on = ramp(t, T.loop[1] - 0.2 + i * 0.08, T.loop[1] + 0.1 + i * 0.08); const uu = ((0.08 + i / packets.length + (t - T.loop[1]) * (0.12 + 0.16 * ramp(t, ...T.run))) % 1 + 1) % 1;
      pk.visible = on > 0.01 && cl < 1; const pp = LOOP.getPointAt(uu), tn = LOOP.getTangentAt(uu); pk.position.set(pp.x, 0.06, pp.z); pk.rotation.set(-0.5, Math.atan2(tn.x, tn.z) + HALF, 0); pk.scale.setScalar(Math.max(0.001, 1.0 * on)); }); }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lTimer", T.timerLab); lab("lBig", T.bigLab); lab("lCount", T.countLab); lab("lPublic", T.payLab);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}

