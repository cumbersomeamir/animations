// ------------------------------------------------------------------ camera: the walking billboard (this episode's choreography): close
// on the bust and its moustache, back to the donation jar beside it → left to the desk calendar (OCT 31 → NOV 1) → in close for the
// razor → back as the calendar runs to 30 and the moustache grows → up and back as people gather with questions → hearts and coins →
// down in front for the walk towards us along the day tiles → crane high over the crowd as the wave of light spreads → down to the
// bust in the spotlight → CTA. Frame 0 has two art-directed candidates (A: frontal, bust + jar; B: close three-quarter from the left on the face);
// ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0.03, 0.5, 1.35], [0.03, 0.32, 0]), B: K([-0.24, 0.42, 0.92], [0, 0.38, 0.02]) };
const FRAME0 = "B"; // B won the 160-px comparison (qa/thumbnail-phone-grid.png): the moustache reads at twice the size
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(CAND.A, 0.92), H0b = push(CAND.A, 0.87);
const CL = K([-0.2, 0.52, 1.42], [-0.06, 0.34, 0.06]), CLb = push(CL, 0.96);
const SH = K([0.03, 0.43, 1.08], [0, 0.36, 0.02]), SHb = push(SH, 0.97);
const GR = K([-0.19, 0.51, 1.38], [-0.06, 0.34, 0.06]), GRb = push(GR, 0.95);
const AS = K([0, 0.95, 1.75], [0, 0.31, 0]), ASb = push(AS, 0.97);
const AS2 = K([0.03, 0.9, 1.68], [0.02, 0.31, 0]), AS2b = push(AS2, 0.96);
const WK = K([0, 0.85, 1.6], [0, 0.34, -0.15]), WKb = push(WK, 0.95);
const CW = K([0, 2.5, 2.6], [0, 0, -0.5]), CWb = K([0, 2.9, 2.95], [0, 0, -0.6]);
const PO = K([0.02, 0.52, 1.5], [-0.08, 0.34, 0]), POb = push(PO, 0.94);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.3, ...F0], [1.2, ...H0], [2.1, ...H0b], [3.0, ...CL], [3.95, ...CLb], [4.45, ...SH], [5.25, ...SHb], [6.0, ...GR], [7.25, ...GRb],
  [8.1, ...AS], [9.6, ...ASb], [10.5, ...AS2], [13.25, ...AS2b], [14.7, ...WK], [18.7, ...WKb], [20.25, ...CW], [22.6, ...CWb],
  [23.7, ...PO], [26.3, ...POb], [26.9, ...CTAV], [30, ...CTAV2]];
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

// ------------------------------------------------------------------ places
const JAR_AT = v3(0.17, TOP, 0.16), CAL_AT = v3(-0.2, TOP, 0.16), ASK2_AT = v3(-0.25, TOP, 0.12);
const MOU_Y = TOP + HEAD_Y - 0.036, SLOT = JAR_AT.clone().add(v3(0, JAR_H + 0.02, 0));
const WV = TL / 0.5; // walk speed: one day tile per 0.5 s
const tileZ = (i, t) => (WALK.dayT(i) - clamp(t, T.walk[0], T.walk[1])) * WV; // + = towards the camera
const W_OFF = WALK.W_DX.map((dz, s) => [dz, s ? 0.25 : -0.25]), passT = WALK.passT; // per day: one person each side of the path
const RING_T = [9.42, 9.58, 9.74, ...Array.from({ length: WALK.DAYS * 2 }, (_, j) => passT(j >> 1, j % 2) - 0.03), T.heart2[0] - 0.02];
const tmpV1 = v3(0, 0, 0), m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0);
const flipBub = (b, fl) => { const f = fl < 0.5 ? 1 - 2 * fl : 2 * fl - 1; b.scale.x *= Math.max(0.02, f); b.userData.a.visible = fl < 0.5; b.userData.b.visible = fl >= 0.5; }; // a card flip from "?" to the heart

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.7 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  const sp = ramp(t, ...T.spot, E.out) * (1 - ramp(t, T.ctaClear[0] - 0.1, T.ctaClear[0] + 0.15));
  key_.intensity = 9 - 3.5 * sp; hero.intensity = 2.6 * sp; hero.position.set(0.12, 1.7, 0.6); hero.target.position.set(0, 0.3, 0); hero.target.updateMatrixWorld(); heroC.intensity = 0;
  // the crowd shot: fog starts just behind the bust, so the far crowd and path fade into the navy before they reach the caption band
  { const fw = win(t, 18.9, 23.4, 0.8, 0.4), dB = c.pos.distanceTo(v3(0, 0.3, 0)); scene.fog.near = lerp(2.2, dB + 0.15, fw); scene.fog.far = lerp(6.0, dB + 1.8, fw); }

  // --- the dais: away for the walk and the crowd, back for the payoff; its ring lights up with the spotlight
  { const s = t < 18 ? 1 - E.in(ramp(t, 14.15, 14.5)) : E.outBack(ramp(t, 22.95, 23.35)); show(DAIS, s); RING_M.opacity = 0.3 + 0.6 * sp + 0.25 * pulse(t, T.jarGlow, 0.5); }

  // --- the bust: still on its plinth; bobs and leans forward on the walk; brows lift at the questions
  { const wk = win(t, T.walk[0], T.walk[1], 0.3, 0.3), ph = t * Math.PI * 4;
    BUST.position.set(0, TOP, 0); BUST.visible = cl < 1; BODY.position.y = 0.006 * wk * Math.abs(Math.sin(ph)); BODY.rotation.set(0.03 * wk, 0, 0.025 * wk * Math.sin(ph));
    const up = 0.006 * (pulse(t, T.twitch - 0.05, 0.5) + pulse(t, T.qs[0], 0.7) + pulse(t, T.q2[0], 0.5)); BROWS.forEach((b) => (b.position.y = 0.052 + up)); }

  // --- the moustache: twitches on "moustache"; the razor shaves it off (a clipping plane at the blade); grows back out from under the
  // nose as the calendar runs
  { const sh = ramp(t, ...T.shave, E.inOut), grown = ramp(t, T.grow[0] + 0.05, T.grow[1] + 0.1, E.out2), gs = t >= T.shave[1] ? grown : 1, w = wig(t, T.twitch);
    const ms = 0.1 + 0.9 * gs; MOU.visible = gs > 0.01 && cl < 1; MOU.scale.set(ms, ms * (1 + 0.12 * Math.abs(w)), 0.55 + 0.45 * gs); MOU.rotation.z = 0.1 * w; MOU.position.y = -0.036 + 0.003 * Math.abs(w);
    const rx = lerp(0.088, -0.082, sh); MOU_CLIP.constant = t >= T.shave[0] && t < T.shave[1] ? rx - 0.006 : 10;
    const ri = E.out(ramp(t, ...T.razorIn)), ro = E.in(ramp(t, ...T.razorOut)); RAZOR.visible = ri > 0.001 && ro < 1 && cl < 1;
    if (RAZOR.visible) { RAZOR.position.set(rx + 0.17 * (1 - ri) - 0.17 * ro, MOU_Y - 0.004 - 0.07 * (1 - ri) + 0.05 * ro, 0.093 - 7 * rx * rx + 0.12 * (1 - ri) + 0.12 * ro); RAZOR.rotation.set(0, Math.atan(12 * rx), 0.05 * Math.sin(t * 20) * (sh > 0 && sh < 1 ? 1 : 0)); }
    BUST.updateMatrixWorld(true); MOU.getWorldPosition(tmpV1);
    const g = 0.55 * pulse(t, T.twitch - 0.05, 0.55) + 0.6 * pulse(t, T.shave[1] - 0.05, 0.45) + 0.55 * pulse(t, T.grow[1] - 0.15, 0.6) + 0.5 * pulse(t, T.spot[0], 0.6);
    mouGlow.position.copy(tmpV1).add(v3(0, 0, 0.03)); mouGlow.material.opacity = g; mouGlow.visible = g > 0.01 && cl < 1; }

  // --- the donation jar: a coin drops in on "charity"; four more arc in from the people on "reason to donate"; it glows; away for the walk
  { const out = E.in(ramp(t, 13.1, 13.5)), s = 1 - out; JAR.visible = s > 0.002 && cl < 1;
    JAR.position.copy(JAR_AT).add(v3(0, 0.022 * hop(t, T.jarHop, 0.25) + 0.014 * hop(t, T.coins[1] - 0.05, 0.25) - 0.05 * out, 0)); JAR.scale.setScalar(Math.max(0.001, s));
    const fill = 0.018 + 0.008 * ramp(t, T.coin0[1] - 0.04, T.coin0[1] + 0.02) + 0.03 * ramp(t, T.coins[0] + 0.45, T.coins[1]); PILE.scale.y = fill; PILE.position.y = 0.004 + fill / 2;
    const g = 0.5 * pulse(t, T.coin0[1] - 0.05, 0.5) + 0.9 * pulse(t, T.jarGlow - 0.05, 0.6); jarGlow.position.copy(JAR.position).add(v3(0, 0.07, 0.02)); jarGlow.material.opacity = g; jarGlow.visible = g > 0.01 && JAR.visible;
    coins.forEach((cn, j) => { let u, from; if (j === 0) { u = ramp(t, ...T.coin0, E.in); from = JAR_AT.clone().add(v3(0, 0.36, 0)); } else { const t0 = T.coins[0] + (j - 1) * 0.12; u = ramp(t, t0, t0 + 0.5, E.inOut); from = PEOPLE_AT[j - 1].clone().add(v3(0, TOP + 0.24, 0)); }
      cn.visible = u > 0 && u < 1 && cl < 1; if (!cn.visible) return;
      cn.position.copy(j === 0 ? from.clone().lerp(SLOT, u) : arc(from, SLOT, u, 0.18)); cn.rotation.set(HALF, 0, j === 0 ? 0.3 : 5 * u); cn.scale.setScalar(Math.max(0.001, 1 - ramp(u, 0.86, 1))); }); }

  // --- the desk calendar: pops up on "rule" at OCT 31; flips to NOV 1 on "November"; runs to NOV 30 on "grow it all month"
  { const ci = E.outBack(ramp(t, ...T.cal)), co = E.in(ramp(t, ...T.calOut)), s = ci * (1 - co); CAL.visible = s > 0.002 && cl < 1;
    if (CAL.visible) { CAL.position.copy(CAL_AT).add(v3(0, -0.04 * co, 0)); CAL.rotation.y = 0.32; CAL.scale.setScalar(Math.max(0.001, s));
      const X = ramp(t, ...T.nov1, E.inOut) + 29 * ramp(t, ...T.grow, E.inOut), lab = (n) => (n <= 0 ? ["OCT", 31] : ["NOV", Math.min(30, n)]);
      const n = Math.floor(X + 1e-6), f = X - n, moving = f > 1e-3 && f < 0.92 && X < 30;
      setPage(CAL_FACE, ...lab(f > 1e-3 && X < 30 ? n + 1 : n)); CAL_FLIP.visible = moving; if (moving) { setPage(CAL_FLAP, ...lab(n)); CAL_FLIP.rotation.x = -1.1 * Math.PI * f; } } }

  // --- four people pop up round the bust; their questions pop on "gets questions"; each turns to a heart through "talk about men's health"
  { const out = E.in(ramp(t, ...T.peopleOut));
    people.forEach((g, i) => { const ts = T.people[0] + i * 0.12, u = E.outBack(ramp(t, ts, ts + 0.3)), s = u * (1 - out); g.visible = s > 0.002 && cl < 1; if (!g.visible) return;
      const p = PEOPLE_AT[i]; g.position.set(p.x, TOP - 0.06 * out + 0.015 * hop(t, T.qs[0] + i * 0.11, 0.25) + 0.012 * hop(t, T.hearts[i], 0.25), p.z); g.rotation.set(0, Math.atan2(-p.x, -p.z), 0); g.scale.setScalar(Math.max(0.001, s)); });
    pBubs.forEach((b, i) => { const q = T.qs[0] + i * 0.11, s = E.outBack(ramp(t, q, q + 0.26)) * (1 - out); b.visible = s > 0.002 && cl < 1; if (!b.visible) return;
      const p = PEOPLE_AT[i], sg = p.x < 0 ? -1 : 1; b.position.set(p.x - sg * 0.06, TOP + 0.3 + 0.006 * Math.sin(t * 3 + i), p.z); b.quaternion.copy(camera.quaternion); b.scale.setScalar(Math.max(0.001, s));
      flipBub(b, ramp(t, T.hearts[i] - 0.08, T.hearts[i] + 0.12)); });
    const live = RING_T.filter((r) => t >= r && t < r + 0.45); MOU.getWorldPosition(tmpV1); tmpV1.add(camera.position.clone().sub(tmpV1).normalize().multiplyScalar(0.06)); // the bust answers: rings open out from the moustache
    rings.forEach((rg, k) => { const r0 = live[k]; rg.visible = r0 !== undefined && cl < 1; if (!rg.visible) return; const u = (t - r0) / 0.45;
      rg.position.copy(tmpV1); rg.quaternion.copy(camera.quaternion); rg.scale.setScalar(0.4 + 0.75 * E.out(u)); rg.material.opacity = 0.7 * (1 - u) * Math.min(1, u * 6); }); }

  // --- the walk: day tiles slide in under the bust and scroll past (a walking billboard); two people per day ask as it passes, each
  // question turns to a heart once answered; everything sinks as the crowd takes over
  { const tin = (j) => E.outBack(ramp(t, T.tilesIn[0] + j * 0.06, T.tilesIn[0] + 0.25 + j * 0.06)), out = E.in(ramp(t, ...T.crowdOut));
    tiles.forEach((g, j) => { const s = tin(j) * (1 - out); g.visible = s > 0.002 && cl < 1; if (!g.visible) return; g.position.set(0, -0.03 * out, tileZ(g.userData.i, t)); g.scale.setScalar(Math.max(0.001, s)); });
    const wOut = E.in(ramp(t, 19.0, 19.35));
    walkers.forEach((w, j) => { const [dz, x] = W_OFF[w.side], z = tileZ(w.day, t) + dz, s = tin(w.day + 2) * (1 - wOut); w.p.visible = s > 0.002 && cl < 1;
      if (w.p.visible) { w.p.position.set(x, 0.016 + 0.012 * hop(t, passT(w.day, w.side) - 0.35, 0.25), z); w.p.rotation.set(0, Math.atan2(-x, -z), 0); w.p.scale.setScalar(Math.max(0.001, s * 0.95)); }
      const pt = passT(w.day, w.side), bs = E.outBack(ramp(t, pt - 0.35, pt - 0.12)) * (1 - E.in(ramp(t, pt + 0.4, pt + 0.6))) * (1 - wOut); w.b.visible = bs > 0.002 && cl < 1;
      if (w.b.visible) { const sg = w.side ? 1 : -1; w.b.position.set(x - sg * 0.06, 0.016 + 0.29, z); w.b.quaternion.copy(camera.quaternion); w.b.scale.setScalar(Math.max(0.001, bs)); flipBub(w.b, ramp(t, pt - 0.02, pt + 0.14)); } }); }

  // --- the crowd: pops up outward round the path; a wave of light runs out through it from "over" to "first hand"; sinks for the payoff
  { const out = E.in(ramp(t, ...T.crowdOut)), on = t > T.crowd[0] && out < 1 && cl < 1, rw = T.wave[1] - T.wave[0];
    for (const im of [CR_BODY, CR_HEAD, CR_LIT]) im.visible = on;
    if (on) { CROWD.forEach((p, i) => { const tc = T.crowd[0] + 0.95 * ((p.r - 0.34) / 2.71), u = E.outBack(ramp(t, tc, tc + 0.3)), s = Math.max(0.001, u * (1 - out)) * p.s;
        const tl = T.wave[0] + rw * ((p.r - 0.34) / 2.71), lu = E.outBack(ramp(t, tl, tl + 0.25)), y = -0.05 * out + 0.02 * hop(t, tl, 0.3) * p.s;
        qq.setFromAxisAngle(v3(0, 1, 0), p.ry); ps3.set(p.x, y, p.z); sc3.set(s, s, s); m4.compose(ps3, qq, sc3); CR_BODY.setMatrixAt(i, m4);
        ps3.set(p.x, y + 0.172 * s, p.z); const hd = Math.max(0.001, s * (1 - Math.min(1, lu))), hl = Math.max(0.001, s * lu * 1.12);
        sc3.set(hd, hd, hd); m4.compose(ps3, qq, sc3); CR_HEAD.setMatrixAt(i, m4); sc3.set(hl, hl, hl); m4.compose(ps3, qq, sc3); CR_LIT.setMatrixAt(i, m4); });
      for (const im of [CR_BODY, CR_HEAD, CR_LIT]) im.instanceMatrix.needsUpdate = true; } }

  // --- payoff: the spotlight beam and pool on "visible"; one more person asks; the question turns to a heart on "ask"
  { BEAM.visible = sp > 0.01 && cl < 1; BEAM.position.set(0, TOP + 0.75, 0); BEAM.material.opacity = 0.08 * sp; POOL.visible = BEAM.visible; POOL.material.opacity = 0.45 * sp;
    const a = E.outBack(ramp(t, ...T.asker)); show(asker2, a * (cl < 1 ? 1 : 0)); if (asker2.visible) { asker2.position.copy(ASK2_AT).add(v3(0, 0.012 * hop(t, T.q2[0], 0.25), 0)); asker2.rotation.set(0, Math.atan2(-ASK2_AT.x, -ASK2_AT.z), 0); }
    const q = E.outBack(ramp(t, ...T.q2)); q2Bub.visible = q > 0.002 && cl < 1;
    if (q2Bub.visible) { q2Bub.position.set(ASK2_AT.x + 0.065, TOP + 0.31 + 0.006 * Math.sin(t * 3), ASK2_AT.z); q2Bub.quaternion.copy(camera.quaternion); q2Bub.scale.setScalar(Math.max(0.001, q)); flipBub(q2Bub, ramp(t, ...T.heart2)); } }

  // --- 2006 REPORT / MOVEMBER'S COUNT chips (camera space, under the subject)
  [[T.chip06, T.walk[0] + 1.2], [T.chipCount, T.wave[1]]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lClean", T.labClean); lab("lHealth", T.labHealth); lab("lTwice", T.labTwice); lab("l3m", T.lab3m); lab("lVis", T.labVis);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
