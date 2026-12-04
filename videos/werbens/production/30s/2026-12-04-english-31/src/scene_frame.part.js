// ------------------------------------------------------------------ camera: the press (this episode's choreography): the jacket on its
// hanger → it lies down on a newspaper page and the headline is printed over it (top-down) → pull back over the stack while Black Friday
// sale tags blow past → eye level: the jacket and a filling water tank → the jacket on a balance against a basket of scraps → close on
// the pledge, a rip, a needle and a patch → a price tag struck and its discount sticker dropped → a rail of copies thins to one, a lifespan bar grows →
// your product on the bar with a repair tag → CTA. Frame 0 has two art-directed candidates (A: frontal, back-lit jacket on its hanger;
// B: high angle onto the jacket lying on the newspaper page); ?cand=B renders B for the comparison; the delivered video and thumbnail
// use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
// framings solved with a projection script (scratchpad tools30/solve2.mjs): key objects below the caption band and the label row (y 630)
const CAND = { A: K([0, 0.688, 1.686], [0, 0.57, 0]), B: K([0.188, 1.96, 0.886], [0, 0.51, 0]) };
const LOOK = { A: { halo: 0.8, haloS: 1.75, lie: 0 }, B: { halo: 0, haloS: 1, lie: 1 } };
const FRAME0 = "B"; // winner of the 160 px comparison (the light page gives the boldest contrast and reads as a printed ad at once; A's jacket sank into the teal floor glow) — context/47 §7
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK], F0L = LOOK[CANDK];
const H1 = K([0, 2.005, 0.093], [0, 1.12, 0]), H1b = push(H1, 0.94);
const S1 = K([-0.842, 2.153, 1.805], [0, 0.36, 0]), S1b = K([-0.62, 2.0, 1.95], [0, 0.36, 0]);
const B1 = K([0.03, 0.777, 2.447], [0.03, 0.52, 0]), B1b = push(B1, 0.95);
const BM = K([0.03, 0.911, 2.675], [0.03, 0.63, 0]), BMb = push(BM, 0.96);
const P1 = K([0, 0.666, 1.444], [0, 0.54, 0]), P1R = K([-0.06, 0.56, 1.126], [-0.06, 0.465, 0.04]), P1Rb = push(P1R, 0.94);
const CH = K([0, 0.677, 1.514], [0, 0.545, 0]);
const RK = K([1.827, 0.976, 1.767], [0.06, 0.58, 0]), PL = K([0, 0.769, 2.128], [0, 0.545, 0]), PLb = push(PL, 0.96);
const PY = K([0.239, 0.563, 1.358], [0, 0.32, 0]), PYb = push(PY, 0.95);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [1.45, ...H1], [3.4, ...H1b], [4.5, ...S1], [6.75, ...S1b], [7.7, ...B1], [10.7, ...B1b], [11.35, ...BM], [13.25, ...BMb],
  [13.95, ...P1], [14.85, ...P1], [15.35, ...P1R], [16.9, ...P1Rb], [17.75, ...CH], [19.9, ...CH], [20.55, ...RK], [21.25, ...PL], [22.3, ...PLb], [23.05, ...PY], [26.0, ...PYb], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
// a point at pixel (x, y) and distance d in front of the camera (for the storm and the date card)
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));

// the jacket's places: hanging (frame 0 / proof), lying on the page, beside the tank, on the balance, on the rail
const JK0 = v3(0, 0.62, 0), JKB = v3(-0.14, 0.62, 0), JK_LIE_RX = -HALF;
const BEAM_TH0 = 0.22, SC_LAND = scraps.map((_, i) => T.scraps[0] + i * 0.055 + 0.2), SC_LAST = SC_LAND[SC_LAND.length - 1];
const beamTheta = (t) => { const hook = E.inOut(ramp(t, T.beamIn[1] - 0.05, T.beamIn[1] + 0.25)), w = (2 / 3) * SC_LAND.reduce((s, tl) => s + ramp(t, tl, tl + 0.12), 0) / SC_LAND.length;
  const wob = t > T.beamIn[1] + 0.25 && t < T.scraps[0] ? 0.03 * Math.exp(-(t - T.beamIn[1] - 0.25) * 6) * Math.sin((t - T.beamIn[1] - 0.25) * 14) : 0;
  const settle = t > SC_LAST ? 0.025 * Math.exp(-(t - SC_LAST) * 5) * Math.sin((t - SC_LAST) * 12) : 0;
  return hook * BEAM_TH0 * (1 - w) / (1 + w) + wob + settle; };
const beamY = (t) => -0.95 * (1 - E.out(ramp(t, ...T.beamIn))) - 0.95 * E.in(ramp(t, ...T.beamOut));
const beamEnd = (t, s) => { const th = beamTheta(t); return v3(BEAM_X + s * ARM * Math.cos(th), beamY(t) + BEAM_Y + s * ARM * Math.sin(th), 0); };
function jacketPose(t) { // → position of the collar top, x-rotation, scale, hanger attached (0..1)
  const fall = F0L.lie ? 1 : ramp(t, ...T.fall, E.in), rise = E.inOut(ramp(t, ...T.rise));
  const lie = LIE_AT.clone();
  if (rise <= 0) { const p = arc(JK0, lie, fall, 0.04); if (F0L.lie) p.y += 0.07 * Math.sin(Math.PI * ramp(t, ...T.fall)); /* B: a hop that lands on "jacket" */ return { p, rx: JK_LIE_RX * E.inOut(fall), s: 1, h: 1 - fall }; }
  if (t < T.beamIn[0]) return { p: arc(lie, JKB, rise, 0.12), rx: JK_LIE_RX * (1 - rise), s: 1, h: rise };
  if (t < T.beamOut[0]) { const u = E.inOut(ramp(t, T.beamIn[0], T.beamIn[1])), e = beamEnd(t, -1).sub(v3(0, HOOK_Y - 0.004, 0)); return { p: JKB.clone().lerp(e, u), rx: 0, s: 1, h: 1 }; }
  const u = E.inOut(ramp(t, ...T.beamOut)), e = beamEnd(T.beamOut[0], -1).sub(v3(0, HOOK_Y - 0.004, 0)), sw = 1 - E.in(ramp(t, T.swap[0], T.swap[0] + 0.25));
  return { p: e.lerp(JK0, u).add(v3(0, -0.25 * (1 - sw), 0)), rx: 0, s: sw, h: 1 }; }
// the storm: sale tags and bags cross the frame right → left at staggered depths (screen-space paths, kept below the caption band)
const STORM = storm.map((o, i) => ({ t0: T.storm[0] + (i / storm.length) * 0.85, dur: 0.6 + 0.3 * hash(i, 10), y0: 620 + 1000 * hash(i, 11), dy: (hash(i, 12) - 0.5) * 420, d: 0.55 + 0.55 * hash(i, 13), sp: (hash(i, 14) - 0.5) * 9 }));
const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler();

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- the newspaper stack slides in under the jacket (A) or is already there (B); the headline is printed word by word; it leaves on the rise
  { const inX = F0L.lie ? 0 : lerp(1.15, 0, E.out(ramp(t, ...T.page))), outX = -1.4 * E.in(ramp(t, T.rise[0], T.rise[0] + 0.5));
    NEWS.position.set(inX + outX, 0, 0); NEWS.visible = t < T.rise[0] + 0.5; const sq = squash(t, T.times + 0.08, 0.06) + squash(t, T.fall[1], 0.05); NEWS.scale.set(1, 1 - sq, 1);
    printed.forEach((p, i) => { const ts = T.print[0] + i * 0.13, u = ramp(t, ts, ts + 0.1); p.visible = u > 0; p.material.opacity = u; p.scale.setScalar(1.6 - 0.6 * E.out(u)); }); }

  // --- the jacket and its hanger
  const jp = jacketPose(t), sway = jp.h > 0.99 ? 0.025 * Math.sin(t * 1.4) : 0;
  JK.position.copy(jp.p); JK.rotation.set(jp.rx, 0, sway); JK.scale.setScalar(Math.max(0.001, jp.s)); JK.visible = jp.s > 0.002 && cl < 1;
  { const land = squash(t, T.fall[1], 0.1); if (land) JK.scale.set(jp.s * (1 + land * 0.3), jp.s * (1 + land * 0.3), jp.s * (1 - land)); }
  // the hanger lets go (it lifts away while the jacket falls) and comes back on the rise
  { const off = 1 - jp.h; hanger.position.set(0, off * 0.5, 0); hanger.scale.setScalar(Math.max(0.001, jp.h)); hanger.visible = jp.h > 0.01; }
  JK.updateMatrixWorld();
  halo.material.opacity = (THUMB ? 1 : 1 - ramp(t, 0.3, 0.9)) * F0L.halo; halo.scale.setScalar(F0L.haloS); halo.visible = halo.material.opacity > 0.005;

  // --- Black Friday: tags and bags blow past (camera-space paths); the date card pops on "2011" and leaves before the rise
  STORM.forEach((s, i) => { const u = (t - s.t0) / s.dur, o = storm[i]; o.visible = u > 0 && u < 1 && !THUMB; if (!o.visible) return;
    o.position.copy(camAt(lerp(1260, -240, u), s.y0 + s.dy * u, s.d)); tmpE.set(0.4 * Math.sin(u * 5 + i), s.sp * u, s.sp * 0.6 * u); o.quaternion.copy(camera.quaternion).multiply(tmpQ.setFromEuler(tmpE)); });
  { const di = E.outBack(ramp(t, T.date - 0.05, T.date + 0.25)) * (1 - E.in(ramp(t, T.rise[0] - 0.3, T.rise[0]))); show(dateCard, di * 0.86 * (1 + 0.08 * pulse(t, T.times, 0.4)));
    if (dateCard.visible) { dateCard.position.copy(camAt(540, 770, 1.15)); dateCard.quaternion.copy(camera.quaternion); } }

  // --- 135 liters: the tank glides in beside the jacket, fills (stream + drips), glides out
  { const inn = E.out(ramp(t, T.rise[0] + 0.2, T.rise[1] + 0.1)), out = E.in(ramp(t, ...T.tankOut)); TANK.position.set(TANK_AT.x + 1.2 * (1 - inn) + 1.3 * out, 0, TANK_AT.z); TANK.visible = inn > 0 && out < 1;
    const lv = (TK_H * 0.9 - 0.012) * E.inOut(ramp(t, ...T.fill)); water.scale.y = Math.max(0.001, lv); water.visible = lv > 0.002;
    const sOn = win(t, T.fill[0] - 0.08, T.fill[1] + 0.05, 0.06, 0.12); stream.visible = sOn > 0.01; stream.position.y = 0.012 + lv; stream.scale.set(sOn, Math.max(0.001, SPOUT_Y - 0.012 - lv), sOn);
    drips.forEach((d, i) => { const ph = ((t * 2.2 + i / drips.length) % 1), a = i * 2.4; d.visible = sOn > 0.3; d.position.set(Math.cos(a) * 0.03 * (0.5 + ph), 0.012 + lv + 0.05 * Math.sin(Math.PI * ph), Math.sin(a) * 0.03 * (0.5 + ph)); d.scale.setScalar(Math.max(0.001, 1 - ph)); }); }

  // --- two-thirds its weight: the balance rises, takes the jacket, scraps fall into its basket and it settles (jacket side still lower)
  { const by = beamY(t), th = beamTheta(t); BEAM.position.set(BEAM_X, by, 0); BEAM.visible = t > T.beamIn[0] && t < T.beamOut[1] + 0.05 && cl < 1; BEAM.scale.setScalar(Math.max(0.001, 1 - E.in(ramp(t, ...T.beamOut)))); beamBar.position.y = BEAM_Y; beamBar.rotation.z = th;
    basket.position.set(ARM * Math.cos(th), BEAM_Y + ARM * Math.sin(th) - BASKET_DROP, 0); BEAM.updateMatrixWorld();
    const bw = basket.getWorldPosition(v3(0, 0, 0));
    scraps.forEach((s, i) => { const tl = SC_LAND[i], u = ramp(t, tl - 0.2, tl, E.in), a = hash(i, 5) * Math.PI * 2, r = 0.045 * Math.sqrt(hash(i, 6)), lay = Math.floor(i / 5) * 0.007;
      const tgt = bw.clone().add(v3(Math.cos(a) * r, -0.022 + lay, Math.sin(a) * r)); s.visible = BEAM.visible && u > 0; s.position.copy(tgt).add(v3(0, 0.28 * (1 - u), 0)); s.rotation.set(hash(i, 7) * 0.6 * (1 - u) + 0.1, a + (1 - u) * 4, 0); }); }

  // --- the pledge card (REPAIR lights on "repair"); the rip opens, the needle stitches it, the patch presses on and seals
  { const pi = E.outBack(ramp(t, T.tiles - 0.05, T.tiles + 0.25)) * (1 - E.in(ramp(t, ...T.tilesOut))); show(pledge, pi);
    if (pledge.visible) { pledge.position.set(0.02 + 0.5 * E.in(ramp(t, ...T.tilesOut)), 0.585, 0.1); pledge.lookAt(camera.position); }
    const rp = pulse(t, T.repair, 0.5), lit = ramp(t, T.repair, T.repair + 0.15) * (1 - ramp(t, T.stitch[0] + 0.4, T.stitch[1])); repRow.scale.setScalar(1 + 0.22 * rp); repGlow.material.opacity = 0.85 * lit + 0.4 * rp; repGlow.visible = repGlow.material.opacity > 0.01;
    const st = ramp(t, ...T.stitch), op = E.outBack(ramp(t, T.rip, T.rip + 0.22)); rip.visible = op > 0.002 && t < T.patch + 0.12; rip.scale.set(0.5 + 0.5 * clamp(op), Math.max(0.001, op * (1 - 0.7 * st)), 1);
    stitches.forEach((s, i) => { const u = ramp(t, T.stitch[0] + ((i + 0.6) / 6) * (T.stitch[1] - T.stitch[0]), T.stitch[0] + ((i + 0.6) / 6) * (T.stitch[1] - T.stitch[0]) + 0.08); s.visible = u > 0 && t < T.patch + 0.12; s.scale.setScalar(Math.max(0.001, E.outBack(u))); });
    const nIn = ramp(t, T.stitch[0] - 0.12, T.stitch[0]), nOut = ramp(t, T.stitch[1], T.stitch[1] + 0.15), nv = nIn * (1 - nOut); needleG.visible = nv > 0.01 && JK.visible;
    if (needleG.visible) { const dip = Math.abs(Math.sin(Math.PI * 6 * st)), lp = v3(RIP_AT.x - 0.045 + 0.09 * st, RIP_AT.y + 0.012 + (-0.045 + 0.09 * st) * Math.tan(-0.12), JK_FRONT + 0.006 + 0.03 * dip + 0.05 * (1 - nIn) + 0.06 * nOut);
      needleG.position.copy(JK.localToWorld(lp)).add(v3(0, 0.035, 0)); needleG.rotation.set(-0.55 + 0.25 * dip, 0, 0.5); needleG.scale.setScalar(Math.max(0.001, nv)); }
    const pu = ramp(t, T.patch - 0.12, T.patch, E.in), psq = squash(t, T.patch, 0.18); patch.visible = pu > 0 && JK.visible; patch.position.set(RIP_AT.x, RIP_AT.y, JK_FRONT + 0.0032 + 0.14 * (1 - pu)); patch.rotation.set(0, 0, -0.12 + 0.3 * (1 - pu));
    patch.scale.set(1 + psq * 0.5, 1 + psq * 0.5, Math.max(0.001, 1 - psq)); patchGlow.position.copy(JK.localToWorld(v3(RIP_AT.x, RIP_AT.y, JK_FRONT + 0.03))); patchGlow.material.opacity = 0.9 * pulse(t, T.seal - 0.05, 0.6) + 0.35 * pulse(t, T.patch, 0.3); patchGlow.visible = patchGlow.material.opacity > 0.01; }

  // --- no price, no discount: the tag's "$" is struck on "no price" and its % OFF sticker drops off on "no discount"; flipped away
  { const ci = E.outBack(ramp(t, T.chart - 0.08, T.chart + 0.22)), co = ramp(t, ...T.chartOut, E.in); show(chart, ci * (1 - co)); if (chart.visible) { chart.position.set(0, 0.47, 0.17); chart.lookAt(camera.position); chart.rotateY(co * HALF); }
    const sk = E.out(ramp(t, T.strike, T.strike + 0.16)); strike.visible = sk > 0.002; strike.scale.set(Math.max(0.001, sk), 1 + 0.6 * squash(t, T.strike + 0.16, 0.5), 1);
    const pd = clamp((t - T.drop) / 0.6), peel = E.outBack(ramp(t, T.drop, T.drop + 0.12)); sticker.visible = pd < 1; sticker.position.set(STICK_AT.x + 0.03 * pd, STICK_AT.y + 0.012 * peel - 0.55 * pd * pd, STICK_AT.z + 0.05 * pd); sticker.rotation.set(0, 0.8 * pd, -0.5 * peel - 2.2 * pd); }

  // --- buy less: the rail and its copies pop in, then thin out (outside in) to the one jacket; the rail shrinks to a stand
  { const ri = E.outBack(ramp(t, T.rack[0], T.rack[0] + 0.3)), sw = 1 - E.in(ramp(t, T.swap[0], T.swap[0] + 0.25)), half = lerp(0.58, 0.16, E.inOut(ramp(t, T.less[0] + 0.15, T.less[1])));
    RAIL.visible = ri > 0.002 && sw > 0.002 && cl < 1; railBar.scale.set(1, 2 * half * ri, 1); railPosts.forEach((p, i) => { p.position.set((i ? 1 : -1) * half, 0, 0); p.scale.set(1, Math.max(0.001, ri), 1); });
    RAIL.position.y = -0.3 * (1 - sw);
    const ORDER = [0, 3, 1, 2]; copies.forEach((cp, i) => { const ci = E.outBack(ramp(t, T.rack[0] + 0.05 + i * 0.06, T.rack[0] + 0.33 + i * 0.06)), k = ORDER.indexOf(i), go = ramp(t, T.less[0] + k * 0.09, T.less[0] + k * 0.09 + 0.22, E.inBack);
      show(cp, 0.92 * ci * (1 - go)); cp.position.y = RAIL_Y - HOOK_Y - 0.12 * go; cp.rotation.z = 0.02 * Math.sin(t * 1.3 + i); }); }

  // --- keep it longer: the lifespan bar grows left → right under the jacket; your product later stands on it
  { const gi = ramp(t, T.longer[0] - 0.1, T.longer[0] + 0.1), gr = E.inOut(ramp(t, T.longer[0], T.longer[1])), x0 = -0.28, x1 = lerp(-0.2, 0.28, gr) + 0.02 * pulse(t, 23.12, 0.4);
    LIFE.visible = gi > 0 && cl < 1; LIFE.position.set(0, LIFE_Y, 0.08); lifeBar.scale.set(Math.max(0.001, x1 - x0), Math.max(0.001, gi) * (1 + 0.5 * pulse(t, 23.12, 0.4)), 1); lifeBar.position.x = (x0 + x1) / 2;
    lifeTicks.forEach((tk, i) => { const x = x0 + 0.02 + i * 0.043; tk.position.x = x; const u = clamp((x1 - x) / 0.03); tk.visible = u > 0 && gi > 0.5; tk.scale.set(1, Math.max(0.001, u), 1); }); lifeCap.position.x = x1; lifeCap.scale.setScalar(Math.max(0.001, gi)); }

  // --- payoff: your product rises onto the bar; a repair tag swings on; a small SALE receipt prints beside it
  { const ex = 1 - ramp(t, T.ctaClear[0] - 0.05, T.ctaClear[0] + 0.15, E.inBack), pi = E.outBack(ramp(t, T.swap[0] + 0.15, T.swap[1])) * ex;
    show(PRODUCT, pi); PRODUCT.visible = PRODUCT.visible && cl < 1; PRODUCT.position.set(0, LIFE_Y + 0.008, 0.08); PRODUCT.rotation.y = -0.2 + 0.08 * Math.sin(t * 0.8); PRODUCT.updateMatrixWorld();
    const ti = E.outBack(ramp(t, T.repTag - 0.05, T.repTag + 0.25)) * ex; show(repTag, ti); repTag.visible = repTag.visible && cl < 1;
    if (repTag.visible) { repTag.position.copy(PRODUCT.localToWorld(PROD_TOP.clone().add(v3(0, 0, 0.056)))); repTag.quaternion.copy(PRODUCT.quaternion); const dt = t - T.repTag; repTag.rotateZ(0.6 * Math.exp(-dt * 3) * Math.cos(dt * 9) + 0.08); }
    const rc = ramp(t, ...T.receipt, E.out) * ex; receipt.visible = rc > 0.002 && cl < 1; receipt.position.set(-0.2, LIFE_Y + 0.01 + 0.056 * rc, 0.09); receipt.scale.set(0.85, Math.max(0.001, rc * 0.85), 1); receipt.lookAt(camera.position.x, receipt.position.y, camera.position.z); }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l135", T.lab135); lab("l23", T.lab23); lab("lNo", T.labNo); lab("lPro", T.labPro);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
