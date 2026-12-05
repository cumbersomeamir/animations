// ------------------------------------------------------------------ camera: the card table (this episode's choreography): close on the
// raw-data sheet and its cut-out card → pull back while the sheet deals a fan of cards → a phone rises and the cards fly into the app →
// each story pops back out as its own card → crane up over towers of pre-made cards → close on one card: mood orbs merge into an aura →
// it flips into a trading card and two more fan out → a report drops and its pages become cards → CTA. Frame 0 has two art-directed
// candidates (A: frontal close-up, the card half pulled out of its cut in the sheet; B: low angle, the card standing on the floor in
// front of the towering sheet); ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0.02, 0.812, 1.395], [0.02, 0.69, 0]), B: K([0.483, 0.834, 1.204], [0, 0.255, 0.12]) };
const LOOK = { A: { sheetS: 1.08, sheetP: [0, 0, -0.05], sheetR: 0, card: [0.058, 0.547, 0.07], cardR: [0.06, -0.42, 0.05], glow: 0.9 },
  B: { sheetS: 1.2, sheetP: [0, 0.018, 0.828], sheetR: -Math.PI / 2, card: [0, CH / 2 + 0.037, 0], cardR: [0, 0.42, 0], glow: 0.7 } }; // B: the sheet lies flat, the card stands up behind its cut
const FRAME0 = "B";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK], F0L = LOOK[CANDK];
const H1 = K([0, 0.8, 2.3], [0, 0.5, 0.05]), H1b = push(H1, 0.97);
const D1 = K([0, 0.986, 2.015], [0, 0.745, 0.05]), D1b = push(D1, 0.96);
const PHC = K([0, 0.637, 1.335], [0, 0.52, 0]); // close on the phone for the story bar
const P1 = K([0, 0.678, 1.923], [0, 0.51, 0]), P1b = push(P1, 0.97);
const TW = K([0, 2.0, 2.504], [0, 0.41, -0.25]), TWb = push(TW, 0.97);
const A1 = K([0, 0.668, 1.455], [0, 0.545, 0.05]), A1b = push(A1, 0.95);
const A2 = K([0.33, 0.62, 1.92], [0, 0.5, 0.05]), A2b = push(A2, 0.97);
const R0 = K([0, 0.497, 1.347], [0, 0.315, 0.05]), R0b = push(R0, 0.97); // close on the report as it lands
const R1 = K([0, 0.733, 1.985], [0, 0.495, 0.05]), R1b = push(R1, 0.97);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [1.3, ...H1], [3.4, ...H1b], [4.3, ...D1], [5.9, ...D1b], [7.0, ...PHC], [7.9, ...P1], [10.2, ...P1b], [11.4, ...TW], [14.2, ...TWb],
  [15.0, ...A1], [18.6, ...A1b], [19.7, ...A2], [22.2, ...A2b], [23.0, ...R0], [23.75, ...R0b], [24.4, ...R1], [26.0, ...R1b], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), tmpV = v3(0, 0, 0);

// ------------------------------------------------------------------ card choreography (cards 0–4)
const CUT = v3(0, HOLE.y, -0.05 + SH_D / 2 + 0.004); // where card 0 sits inside its cut (standard sheet place)
const FAN = (i, n, sp, y, z) => ({ p: v3((i - (n - 1) / 2) * sp, y - 0.012 * (i - (n - 1) / 2) ** 2, z + 0.004 * i), rz: -(i - (n - 1) / 2) * 0.09 });
const DEAL_SLOT = [2, 0, 1, 3, 4]; // card 0 takes the middle of the fan
const DEAL_FROM = [null, v3(-0.13, 0.66, -0.03), v3(0.15, 0.24, -0.03), v3(-0.12, 0.2, -0.03), v3(0.14, 0.62, -0.03)]; // rows of the sheet the cards come out of
const APP_ORDER = [4, 3, 2, 1, 0]; // order in which the fan flies into the phone (card 0 last → its face is on the screen)
const PH_AT = v3(0, 0.42, 0), SCR_AT = v3(0, 0.42, SCREEN_Z + 0.004);
const POP_SLOT = [v3(-0.205, 0.56, 0.02), v3(0.205, 0.56, 0.02), v3(-0.205, 0.285, 0.02), v3(0.205, 0.285, 0.02)];
const FACT = (i) => ({ p: v3([-0.24, -0.08, 0.08, 0.24][i], 0.5 - (i === 0 || i === 3 ? 0.035 : 0), 0.12), rz: [0.12, 0.04, -0.04, -0.12][i] });
const RP_AT = v3(0, RP_H / 2, 0);
function cardPose(i, t) { // → { p, r: [x, y, z], s, vis, badge (0..1) }
  // hook: card 0 in front of its cut (frame 0) → frontal; others dealt from the sheet into the fan
  if (t < T.intoApp[0]) {
    const fu = E.inOut(ramp(t, ...T.fanUp)), slot = DEAL_SLOT[i], a = FAN(slot, 5, 0.088, 0.47, 0.16), b = FAN(slot, 5, 0.07, 0.82, 0.12), fp = a.p.clone().lerp(b.p, fu), frz = lerp(a.rz, b.rz, fu), fs = lerp(1, 0.82, fu);
    if (i === 0) { const lu = E.inOut(ramp(t, ...T.lift)), du = E.inOut(ramp(t, T.deal[0] - 0.1, T.deal[0] + 0.25)), p0 = v3(...F0L.card), p1 = v3(0, 0.48, 0.16);
      const p = p0.clone().lerp(p1, lu).lerp(fp, du); return { p, r: [F0L.cardR[0] * (1 - lu), F0L.cardR[1] * (1 - lu), lerp(F0L.cardR[2] * (1 - lu), frz, du)], s: lerp(1, fs, du), vis: 1, badge: 0 }; }
    const k = DEAL_SLOT[i] < 2 ? DEAL_SLOT[i] : DEAL_SLOT[i] - 1, ts = T.deal[0] + k * 0.13, u = ramp(t, ts, ts + 0.32, E.out);
    if (u <= 0) return { vis: 0 };
    const p = arc(DEAL_FROM[i], fp, u, 0.06); return { p, r: [0, (1 - u) * 1.2 * (i % 2 ? 1 : -1), frz * u], s: lerp(0.55, fs, u), vis: 1, badge: 0 }; }
  // into the app: each card flies into the screen and vanishes there
  if (t < T.pops[0] - 0.02) { const k = APP_ORDER.indexOf(i), ts = T.intoApp[0] + k * 0.15, u = ramp(t, ts, ts + 0.36, E.inOut), b = FAN(DEAL_SLOT[i], 5, 0.07, 0.82, 0.12);
    if (u >= 1) return { vis: 0 }; return { p: arc(b.p, SCR_AT, u, 0.05), r: [0, 0, b.rz * (1 - u)], s: lerp(0.82, SCR_W / CW, u) * (1 - 0.15 * u), vis: 1, badge: 0 }; }
  // stories: cards 0–3 pop back out of the phone into the 2 × 2 frame; badges pop on "shareable"
  if (t < T.tradeOut[1] && i < 4) { if (t < T.pops[i]) return { vis: 0 }; const u = ramp(t, T.pops[i], T.pops[i] + 0.3, E.outBack), sl = POP_SLOT[i];
    const out = ramp(t, T.towersOut[0] + i * 0.04, T.towersOut[0] + 0.3 + i * 0.04, E.inBack); if (out >= 1) return { vis: 0 };
    const p = SCR_AT.clone().lerp(sl, clamp(u)).add(v3(0, 0, 0.04 * Math.sin(Math.PI * clamp(u)))), bd = i < 3 ? ramp(t, T.share, T.share + 0.2, E.outBack) : ramp(t, T.pops[3] + 0.1, T.pops[3] + 0.3, E.outBack);
    return { p: p.add(v3(0, -0.3 * out, 0)), r: [0, (sl.x > 0 ? -1 : 1) * 0.22 * clamp(u), 0], s: Math.max(0.001, lerp(0.35, 0.8, u) * (1 - out)), vis: 1, badge: bd }; }
  // payoff: four report pages become fact cards (cards 0–3)
  if (i < 4 && t >= T.peel[0]) { const ts = T.peel[i], u = ramp(t, ts + 0.2, ts + 0.42, E.outBack); if (u <= 0) return { vis: 0 }; const f = FACT(i), ex = ramp(t, T.ctaClear[0] - 0.05, T.ctaClear[0] + 0.15, E.inBack);
    const bd = ramp(t, T.fanDone, T.fanDone + 0.2, E.outBack); return { p: f.p, r: [0, 0, f.rz], s: Math.max(0.001, 0.9 * clamp(u) * (1 - ex)), vis: ex < 1 ? 1 : 0, badge: bd }; }
  return { vis: 0 }; }

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- the raw-data sheet: frame-0 place → standard place on the lift; sinks after the deal
  { const lu = E.inOut(ramp(t, ...T.lift)), so = E.in(ramp(t, ...T.sheetOut)), s = lerp(F0L.sheetS, 1, lu); SHEET.scale.setScalar(Math.max(0.001, s * (1 - 0.3 * so)));
    const lz = 1 - (1 - lu) ** 2; // a flat frame-0 sheet slides back faster than it stands up, so it clears the card
    SHEET.position.set(lerp(F0L.sheetP[0], 0, lu), lerp(F0L.sheetP[1], 0, lu) - 0.9 * so, lerp(F0L.sheetP[2], -0.05, lz)); SHEET.rotation.x = lerp(F0L.sheetR, 0, lu); SHEET.visible = so < 1;
    sheetGlow.material.opacity = (THUMB ? 1 : 1 - ramp(t, 0.6, 1.4)) * 0.75 + 0.6 * pulse(t, T.deal[0], 0.5); sheetGlow.visible = sheetGlow.material.opacity > 0.01 && SHEET.visible;
    sheetGlow.material.depthTest = !(F0L.sheetR && lu < 1); } // a flat sheet would slice the glow sprite

  // --- story cards
  cards.forEach((cd, i) => { const ps = cardPose(i, t); cd.visible = !!ps.vis && cl < 1; if (!cd.visible) return; cd.position.copy(ps.p); cd.rotation.set(...ps.r); cd.scale.setScalar(Math.max(0.001, ps.s));
    const b = cd.userData.badge, bs = ps.badge || 0, bp = 1 + 0.35 * (pulse(t, T.share + 0.25, 0.4) + pulse(t, T.pops[3] + 0.35, 0.4) + pulse(t, T.fanDone + 0.25, 0.4)); b.visible = bs > 0.01; b.scale.setScalar(Math.max(0.001, bs * bp)); });
  { const p = cards[0].position, g = (THUMB ? 1 : 1 - ramp(t, 0.5, 1.2)) * F0L.glow + 0.9 * pulse(t, T.glow - 0.05, 0.7); cardGlow.position.set(p.x, p.y, p.z - 0.03); cardGlow.material.opacity = g; cardGlow.visible = g > 0.01 && cards[0].visible; }

  // --- the phone rises; its screen shows the cards that fly in, then plays the stories (segmented bar)
  { const pi = E.outBack(ramp(t, ...T.phoneIn)), po = E.in(ramp(t, T.towersOut[0] + 0.1, T.towersOut[1] + 0.05)); PHONE.visible = pi > 0.002 && po < 1 && cl < 1;
    PHONE.position.set(PH_AT.x, lerp(-0.25, PH_AT.y, pi) - 0.75 * po, PH_AT.z); PHONE.rotation.set(0, 0.06 * Math.sin(t * 0.7), 0); PHONE.scale.setScalar(Math.max(0.001, 1 - 0.3 * po));
    let face = -1; APP_ORDER.forEach((ci, k) => { if (t >= T.intoApp[0] + k * 0.15 + 0.3) face = ci; }); T.pops.forEach((p, k) => { if (t >= p) face = k + 1; });
    screen.material.map = face < 0 ? SCR_OFF : FACE_TEX[face];
    const bo = ramp(t, T.bar, T.bar + 0.15); const segT = [T.bar, ...T.pops, T.pops[3] + 1.1];
    SEG_BG.forEach((s, k) => { s.visible = bo > 0.01; s.material.opacity = 0.35 * bo; SEG_FG[k].visible = bo > 0.01; SEG_FG[k].scale.x = Math.max(0.001, ramp(t, segT[k], segT[k + 1], E.lin)); }); }

  // --- 2019 / 2021 / 2026 chips (camera space, under the subject)
  [[T.chip19, T.intoApp[1] + 0.3], [T.chip21, T.orbs - 0.1], [T.chip26, T.fanT[0] - 0.05]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1555, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- towers of pre-made cards rise behind the phone; mini cards stream from the screen onto them
  { const tO = E.in(ramp(t, ...T.towersOut)); const ORDER = [4, 3, 5, 2, 6, 1, 7, 0, 8], span = T.towers[1] - T.towers[0];
    towers.forEach((tw, i) => { const ts = T.towers[0] + (ORDER.indexOf(i) / (NT - 1)) * (span - 0.5), g = E.outBack(ramp(t, ts, ts + 0.55)), hh = Math.max(0.001, tw.h * g * (1 - tO));
      tw.m.visible = g > 0.002 && tO < 1 && cl < 1; tw.m.scale.y = hh; tw.tx.repeat.set(1, hh * 60); });
    minis.forEach((mc, k) => { const per = 0.55, ph = (t - T.stream[0] - k * (per / minis.length) * 2) / per, cyc = Math.floor(ph), u = ph - cyc; const on = t > T.stream[0] && t < T.stream[1] && ph >= 0;
      mc.visible = on && cl < 1; if (!on) return; const tw = towers[(k * 5 + cyc * 4) % NT], top = tw.m.position.clone().add(v3(0, tw.m.scale.y + 0.01, 0));
      mc.position.copy(arc(SCR_AT, top, u, 0.25)); mc.rotation.set(-HALF * u, tw.m.rotation.y * u, 0.6 * Math.sin(u * 3 + k)); mc.scale.setScalar(Math.max(0.001, 0.42 * (1 - 0.5 * u))); }); }

  // --- the aura card: rises; six mood orbs; the top two grow, fly in and the face blooms into a two-colour aura; flips into a trading card
  { const hi = E.outBack(ramp(t, ...T.heroIn)), ho = E.inBack(ramp(t, ...T.tradeOut)); HERO.visible = hi > 0.002 && ho < 1 && cl < 1;
    const hop = 0.045 * Math.sin(Math.PI * ramp(t, ...T.flip, E.lin)), fl = E.inOut(ramp(t, ...T.flip));
    HERO.position.set(0, lerp(-0.25, 0.45, hi) + hop - 0.5 * ho, 0.05); HERO.rotation.set(0, Math.PI * fl + 0.06 * Math.sin(t * 0.9), 0); HERO.scale.setScalar(Math.max(0.001, 1 - 0.3 * ho));
    const bloom = ramp(t, ...T.bloom, E.out); if (HERO.visible && t < T.flip[1]) drawAura(t, bloom);
    const hg = 0.5 * pulse(t, T.bloom[0], 0.9) + 0.2 * bloom * (1 - fl); heroGlow.position.set(0, HERO.position.y, 0.0); heroGlow.material.opacity = hg; heroGlow.visible = hg > 0.01 && HERO.visible;
    orbs.forEach((o, k) => { const oi = E.outBack(ramp(t, T.orbs + k * 0.05, T.orbs + k * 0.05 + 0.25)), top = TOP2.includes(k), gone = top ? 0 : E.inBack(ramp(t, T.two + 0.05, T.two + 0.35)), mg = top ? ramp(t, T.merge[0] + TOP2.indexOf(k) * 0.08, T.merge[1], E.in) : 0;
      const a = (k / 6) * Math.PI * 2 + 0.5 * (t - T.orbs), ring = v3(0.165 * Math.cos(a), 0.45 + 0.19 * Math.sin(a), 0.11), p = ring.lerp(v3(0, 0.45, 0.06), mg); o.position.copy(p);
      const s = oi * (1 - gone) * (top ? 1 + 0.7 * E.outBack(ramp(t, T.two, T.two + 0.25)) : 1) * (1 - 0.6 * mg); o.visible = s > 0.002 && mg < 1 && cl < 1; o.scale.setScalar(Math.max(0.001, s));
      if (top) { const gl = orbGlows[TOP2.indexOf(k)]; gl.position.copy(p); gl.material.opacity = 0.8 * ramp(t, T.two, T.two + 0.2) * (1 - mg); gl.visible = gl.material.opacity > 0.01 && o.visible; } });
    trades.forEach((tr, k) => { const u = E.outBack(ramp(t, T.fanT[0] + k * 0.1, T.fanT[1] + k * 0.1)), s = k ? 1 : -1; tr.visible = u > 0.002 && ho < 1 && cl < 1;
      tr.position.set(s * 0.215 * u, 0.42 + 0.03 * u - 0.5 * ho, 0.05 - 0.03); tr.rotation.set(0, -s * 0.2 * u, -s * 0.14 * u); tr.scale.setScalar(Math.max(0.001, 0.9 * (1 - 0.3 * ho))); });
    const su = ramp(t, ...T.sheen, E.inOut); sheen.visible = su > 0 && su < 1 && HERO.visible; sheen.position.set(lerp(-AUW * 0.7, AUW * 0.7, su), HERO.position.y, 0.05 + 0.006); sheen.rotation.set(0, 0, -0.35); }

  // --- payoff: the report drops on "report"; its pages peel off one by one and become fact cards; it sinks away
  { const hov = E.out(ramp(t, T.tradeOut[0], T.report - 0.4)), fall = ramp(t, T.report - 0.22, T.report, E.in), out = E.in(ramp(t, ...T.reportOut)), np = T.peel.filter((p) => t >= p + 0.2).length;
    // the report slides in at hover height as the trading cards clear (kept below the caption band), then slams down on "report"
    REPORT.visible = hov > 0 && out < 1 && cl < 1; const sq = squash(t, T.report, 0.14);
    REPORT.position.set(RP_AT.x + 0.55 * (1 - hov), RP_AT.y + 0.12 * (1 - fall) + 0.01 * Math.sin(t * 5) * (1 - fall) * hov - 0.45 * out, RP_AT.z); REPORT.scale.set(1 + sq * 0.4, 1 - sq, Math.max(0.05, 1 - 0.18 * np)); REPORT.rotation.set(0, 0.04 * Math.sin(t) - 0.5 * (1 - hov), -0.06 * (1 - fall) * hov - 0.25 * (1 - hov));
    pages.forEach((pg, k) => { const ts = T.peel[k], u = ramp(t, ts, ts + 0.42, E.inOut), f = FACT(k); pg.visible = u > 0 && u < 0.62 && REPORT.visible;
      if (!pg.visible) return; const from = v3(0, RP_AT.y, RP_D / 2 + 0.003), to = f.p.clone(); pg.position.copy(arc(from, to, u, 0.12)); pg.rotation.set(-0.5 * Math.sin(Math.PI * u), Math.PI * 2 * u * 0.5, f.rz * u);
      const sx = lerp(1, (CW * 0.9) / RP_W, u), sy = lerp(1, (CH * 0.9) / RP_H, u); pg.scale.set(sx, sy, 1); pg.material.opacity = 1 - ramp(u, 0.45, 0.62); }); }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lStory", T.labStory); lab("l535", T.lab535); lab("lMood", T.labMood); lab("lPro", T.labPro);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
