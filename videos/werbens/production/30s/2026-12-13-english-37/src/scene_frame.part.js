// ------------------------------------------------------------------ camera: the showroom (this episode's choreography): close on the
// sales chart (four grey cars sunk low, the mint car high) → the chart resets to a level start as the camera pulls back over the
// showroom floor: buyers walk up, a worry cloud stops them, they walk away, the grey columns sink → in on a mint car on a turntable: the
// promise; a buyer takes it, loses the job, and the car comes back on a U-turn → back to the chart: the mint column rises → crane up over
// a car park: three cars come back, the rest light up → down to a table: the fear is found and pushed off → CTA. Frame 0 has two
// art-directed candidates (A: frontal, the whole chart; B: low and close on the mint column with the grey cars below); ?cand=B renders B
// for the comparison; the delivered video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.42, 1.62], [0, 0.27, 0]), B: K([0.02, 0.2, 1.0], [0, 0.33, 0]) };
const FRAME0 = "B";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(F0, 0.94);
const ST = K([0, 0.8, 2.3], [0, 0.26, 0.4]), STb = push(ST, 0.95);
const BD = K([0.05, 0.85, 2.05], [0.05, 0.14, 0.6]), BDb = push(BD, 0.95);
const SB = K([0, 0.5, 1.6], [0, 0.31, 0]), SBb = push(SB, 0.93);
const CR = K([0, 1.95, 2.35], [0, 0.04, -0.2]), CRb = K([0, 2.2, 2.6], [0, 0.03, -0.25]);
const PO = K([0.02, 0.72, 1.85], [0.02, 0.14, 0.32]), POb = push(PO, 0.9);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.3, ...F0], [3.0, ...H0], [3.85, ...ST], [8.6, ...STb], [9.4, ...BD], [13.8, ...BDb], [14.5, ...SB], [18.2, ...SBb], [19.6, ...CR], [23.6, ...CRb],
  [24.35, ...PO], [26.75, ...POb], [26.9, ...POb], [27.25, ...CTAV], [30, ...CTAV2]];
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
const face = (g, th) => g.rotation.set(0, th, 0);
const head = (dx, dz) => Math.atan2(-dz, dx); // rotation.y for a car (forward = +x) driving along (dx, dz)
const m4 = new THREE.Matrix4(), m4b = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0), col = new THREE.Color(), YAX = v3(0, 1, 0);
const PART_M = Object.fromEntries(Object.entries(CAR_OFF).map(([k, o]) => [k, new THREE.Matrix4().makeTranslation(...o)]));
const LOT_MINT = new THREE.Color(C3.mint), LOT_LIT = new THREE.Color("#C9FBF5"), LOT_BACKC = new THREE.Color("#FFFFFF");

// column heights from the January 2009 data: level start B; the market −37% (0.63 B); the mint column +14% (1.14 B)
const chartDown = (t) => (1 - E.in(ramp(t, 23.75, 24.1))) * (1 - win(t, 8.75, 14.4, 0.5, 0.45)); // away for the promise scene, back for proof 1
function colH(t, i) { let h;
  if (i === HERO) { h = t < T.reset[0] ? 1.14 * B + 0.02 * hop(t, T.rise[0], 0.45) : t < T.heroRise[0] ? lerp(1.14 * B, B, ramp(t, ...T.reset, E.inOut)) : lerp(B, 1.14 * B, E.outBack(ramp(t, ...T.heroRise))); }
  else { h = t < T.reset[0] ? 0.63 * B - 0.022 * hop(t, T.crash[0], 0.32) : t < T.sink[0] ? lerp(0.63 * B, B, ramp(t, ...T.reset, E.inOut)) : lerp(B, 0.63 * B, E.outBack(ramp(t, ...T.sink))); }
  return h * chartDown(t); }

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.7 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  // the crane shot: fog from just behind the chart, so the far cars fade into the navy before they reach the caption band
  { const fw = win(t, 18.6, 24.2, 0.8, 0.3), dB = c.pos.distanceTo(v3(0, 0.15, 0)); scene.fog.near = lerp(2.2, dB + 0.2, fw); scene.fog.far = lerp(6.0, dB + 1.5, fw); }

  // --- the chart: columns + cars; the grey cars jolt on "crashed"; the mint column climbs on "rise"
  const hH = colH(t, HERO);
  columns.forEach((cm, i) => { const h = colH(t, i); cm.position.y = h - 0.5; cm.userData.cap.position.y = h + 0.006; cm.visible = h > 0.001; cm.userData.cap.visible = h > 0.001;
    const car = chartCars[i]; car.visible = h > 0.002; car.scale.setScalar(Math.max(0.001, clamp(h / 0.06))); car.position.set(COL_X[i], h + 0.012 + (i === HERO ? 0.03 * hop(t, T.rise[0], 0.4) + 0.025 * hop(t, T.heroHop, 0.3) + 0.02 * hop(t, T.heroRise[1] - 0.1, 0.3) : 0.018 * hop(t, T.crash[0] + 0.05, 0.25) + 0.012 * hop(t, T.sink[0] + 0.15, 0.22)), 0);
    car.rotation.set(0, 0, i === HERO ? 0 : 0.12 * wig(t, T.crash[0] + 0.05, 26, 4) * (i % 2 ? 1 : -1) + 0.1 * wig(t, T.sink[0] + 0.1, 26, 4) * (i % 2 ? -1 : 1)); });
  { const s = win(t, T.reset[1], 18.4, 0.3, 0.3) * clamp(colH(t, 0) / (0.63 * B)); baseLine.visible = s > 0.01 && cl < 1; baseLine.material.opacity = s; baseLine.position.set(0, B + 0.012, COL_D / 2 + 0.006); }
  { const g = 0.9 * win(t, T.rise[0], 3.05, 0.15, 0.3) + 0.9 * win(t, T.heroRise[0], 17.6, 0.2, 0.5); heroGlow.visible = g > 0.01 && cl < 1; heroGlow.material.opacity = g; heroGlow.position.set(0, hH + 0.05, -0.06);
    const a = E.outBack(ramp(t, T.rise[0], T.rise[0] + 0.25)) * (1 - E.in(ramp(t, 3.0, 3.2))) + E.outBack(ramp(t, T.heroRise[0], T.heroRise[0] + 0.25)) * (1 - E.in(ramp(t, 17.4, 17.6)));
    show(upArrow, a); if (upArrow.visible) { upArrow.position.set(0, hH + 0.14 + 0.012 * Math.sin(t * 8), 0.02); upArrow.quaternion.copy(camera.quaternion); } }
  dust.forEach((d, j) => { const i = [0, 1, 3, 4][j % 4], t0 = j < 4 ? T.crash[0] + 0.06 : T.sink[0] + 0.12, u = clamp((t - t0) / 0.5); show(d, u > 0 && u < 1 ? (1 - u) * 1.2 : 0);
    if (d.visible) { d.position.set(COL_X[i] + (j % 2 ? 0.05 : -0.05) * (0.4 + u), colH(t, i) + 0.02 + 0.03 * u, 0.05); d.quaternion.copy(camera.quaternion); } });

  // --- super hook: four buyers walk up, the worry cloud stops them, they turn and walk away
  buyers.forEach((b, i) => { const [bx, bz] = BUY_AT[i], d0 = T.buyersIn[0] + 0.08 * i, wi = ramp(t, d0, d0 + 1.2, E.out), wo = ramp(t, T.buyersOut[0] + 0.08 * i, T.buyersOut[1], E.in);
    const s = t < d0 || t > T.buyersOut[1] ? 0 : 0.8 * (1 - ramp(t, T.buyersOut[1] - 0.3, T.buyersOut[1]));
    show(b, s * (cl < 1 ? 1 : 0)); if (!b.visible) return;
    const z = lerp(1.2, bz, wi) + (1.35 - bz) * wo, x = bx * (1 + 0.25 * wo); b.position.set(x, 0.012 * Math.abs(Math.sin((t - d0) * 9)) * (wi < 1 || wo > 0 ? 1 : 0) + 0.012 * hop(t, T.cloud[0] + 0.03 * i, 0.22), z);
    face(b, lerp(Math.PI, 0, ramp(t, T.buyersOut[0] + 0.08 * i, T.buyersOut[0] + 0.08 * i + 0.3, E.inOut))); });
  const cloudShow = (g, a, out, t0b) => { const s = E.outBack(ramp(t, ...a)) * (1 - E.in(ramp(t, ...out))); show(g, s * (1 + 0.08 * wig(t, a[1], 24, 6)) * (cl < 1 ? 1 : 0));
    if (g.visible) { g.quaternion.copy(camera.quaternion); g.userData.bolt.visible = t0b.some((tb) => t > tb && t < tb + 0.22 && Math.floor((t - tb) * 30) % 3 !== 2); } };
  cloudShow(cloudA, T.cloud, T.cloudOut, [T.bolt, 6.35, 7.4]); if (cloudA.visible) cloudA.position.set(0.012 * Math.sin(t * 2), 0.2 + 0.008 * Math.sin(t * 3), 0.5);

  // --- build: the turntable car; the promise seal; the buyer takes the car, drops the briefcase; the 12-month ring; the car comes back
  { const tt = E.outBack(ramp(t, 8.95, 9.3)) * (1 - E.in(ramp(t, 13.95, 14.25))); show(turntable, tt * (cl < 1 ? 1 : 0)); turntable.scale.y = 1; show(ttRing, tt * (cl < 1 ? 1 : 0));
    show(car2, tt * (cl < 1 ? 1 : 0));
    if (car2.visible) { let p = SHOW.clone(), r = 0.5 * (t - 8.6);
      if (t >= T.buyer[0]) r = lerp(0.5 * (T.buyer[0] - 8.6), Math.round(0.5 * (T.buyer[0] - 8.6) / (2 * Math.PI)) * 2 * Math.PI, ramp(t, T.buyer[0], T.driveOut[0], E.inOut));
      const yo = 0.014 * (1 - ramp(t, T.driveOut[0], T.driveOut[0] + 0.08));
      if (t >= T.driveOut[0] && t < T.driveBack[0]) { p = SHOW.clone().lerp(OUT, ramp(t, ...T.driveOut, E.inOut)); }
      else if (t >= T.driveBack[0]) { const u = ramp(t, ...T.driveBack, E.inOut), th = Math.PI * u; p = v3(UT_C.x + UT_R * Math.cos(th), 0, UT_C.z + UT_R * Math.sin(th)); r = lerp(0, head(-Math.sin(th), Math.cos(th)), ramp(t, T.driveBack[0], T.driveBack[0] + 0.15)); }
      car2.position.copy(p).add(v3(0, t >= T.driveBack[1] - 0.05 ? 0.014 * ramp(t, T.driveBack[1] - 0.05, T.driveBack[1] + 0.05) : yo, 0)); car2.rotation.set(0, r, 0); } }
  { const s = E.outBack(ramp(t, ...T.seal)) * (1 - E.in(ramp(t, 18.2, 18.45))); show(seal, s * (1 + 0.08 * wig(t, T.seal[1], 24, 6)) * (cl < 1 ? 1 : 0));
    if (seal.visible) { const a = SHOW.clone().add(v3(0, 0.2 + 0.006 * Math.sin(t * 3), 0)), b = v3(0.12, hH + 0.11 + 0.006 * Math.sin(t * 3), 0.05), u = ramp(t, ...T.sealFly, E.inOut);
      seal.position.copy(arc(a, b, u, 0.12)); seal.quaternion.copy(camera.quaternion); seal.rotateZ(0.25 * Math.sin(Math.PI * u)); } }
  { const s = E.outBack(ramp(t, ...T.buyer)) * (1 - E.in(ramp(t, 13.95, 14.2))); show(buyer, 0.8 * s * (cl < 1 ? 1 : 0));
    if (buyer.visible) { buyer.position.copy(BUYER_AT).add(v3(0, 0.018 * hop(t, T.driveOut[1] - 0.05, 0.25) + 0.022 * hop(t, T.relief, 0.3) - 0.01 * ramp(t, T.drop[0], T.drop[0] + 0.2) * (1 - ramp(t, T.relief - 0.1, T.relief)), 0)); face(buyer, -HALF + 0.35); } }
  { BRIEF.visible = buyer.visible; if (BRIEF.visible) { const s = buyer.scale.x / 0.8, d = ramp(t, ...T.drop, E.in), lie = ramp(t, T.drop[0] + 0.15, T.drop[1]);
      BRIEF.scale.setScalar(Math.max(0.001, s)); BRIEF.position.copy(BUYER_AT).add(v3(-0.02 + 0.03 * lie, lerp(0.05, 0.009, d) + 0.012 * hop(t, T.drop[1] - 0.05, 0.2), 0.06 + 0.02 * lie)); BRIEF.rotation.set(HALF * lie, 0.3, 0.15 * wig(t, T.drop[1] - 0.05, 30, 6)); } }
  cloudShow(cloudB, T.cloud2, T.cloud2Out, [11.75, 12.6]); if (cloudB.visible) cloudB.position.copy(BUYER_AT).add(v3(-0.02, 0.26 + 0.006 * Math.sin(t * 3), 0));
  { const s = E.outBack(ramp(t, T.year[0] - 0.1, T.year[0] + 0.15)) * (1 - E.in(ramp(t, 12.75, 13.0))); show(yearRing, s * (cl < 1 ? 1 : 0));
    if (yearRing.visible) { setYear(ramp(t, ...T.year, E.lin)); yearRing.position.copy(BUYER_AT).add(v3(-0.2, 0.24, -0.04)); yearRing.quaternion.copy(camera.quaternion); } }
  { const s = E.out(ramp(t, ...T.arrow)) * (1 - E.in(ramp(t, 13.9, 14.15))); FLOOR_ARROW.visible = s > 0.01 && cl < 1; FLOOR_ARROW.material.opacity = s; }

  // --- proof 2: the car park (illustrative): pops up in rings; three cars light up and come back; a light wave runs through the rest
  { const out = E.in(ramp(t, ...T.lotOut)), on = t > T.lot[0] && out < 1 && cl < 1, rw = T.wave[1] - T.wave[0];
    for (const im of [LOT_BODY, LOT_GLASS, LOT_ROOF, LOT_WHEEL]) im.visible = on;
    if (on) { LOT.forEach((p, i) => { const rn = clamp((p.r - 0.5) / 1.2), tc = T.lot[0] + (T.lot[1] - T.lot[0] - 0.3) * rn; let s = E.outBack(ramp(t, tc, tc + 0.3)) * 0.85;
        let x = p.x, z = p.z, y = -0.06 * out, rot = p.rot;
        if (p.back) { const cb = ramp(t, ...T.comeBack, E.inOut); x = lerp(p.x, p.x * 0.55, cb); z = lerp(p.z, 0.4, cb); y += 0.025 * hop(t, T.few[0], 0.3); rot = lerp(p.rot, head(-p.x, 0.4 - p.z), ramp(t, T.comeBack[0], T.comeBack[0] + 0.15)); s *= (1 - E.in(ramp(t, T.comeBack[1] - 0.05, T.comeBack[1] + 0.2))) * (1 + 0.3 * E.outBack(ramp(t, T.few[0], T.few[0] + 0.25))); }
        s = Math.max(0.001, s * (1 - out)); ps3.set(x, y, z); qq.setFromAxisAngle(YAX, rot); sc3.set(s, s, s); m4.compose(ps3, qq, sc3);
        LOT_BODY.setMatrixAt(i, m4b.multiplyMatrices(m4, PART_M.body)); LOT_GLASS.setMatrixAt(i, m4b.multiplyMatrices(m4, PART_M.glass)); LOT_ROOF.setMatrixAt(i, m4b.multiplyMatrices(m4, PART_M.roof));
        LOT_WHEEL.setMatrixAt(2 * i, m4b.multiplyMatrices(m4, PART_M.w1)); LOT_WHEEL.setMatrixAt(2 * i + 1, m4b.multiplyMatrices(m4, PART_M.w2));
        const tl = T.wave[0] + rw * rn, lu = ramp(t, tl, tl + 0.25); col.copy(LOT_MINT).lerp(LOT_LIT, lu);
        if (p.back) col.copy(LOT_MINT).lerp(LOT_BACKC, ramp(t, T.few[0], T.few[0] + 0.2)); LOT_BODY.setColorAt(i, col); });
      for (const im of [LOT_BODY, LOT_GLASS, LOT_ROOF, LOT_WHEEL]) im.instanceMatrix.needsUpdate = true; LOT_BODY.instanceColor.needsUpdate = true; }
    backArrows.forEach((ba, k) => { const p = LOT[LOT_BACK[k]], cb = ramp(t, ...T.comeBack, E.inOut), s = E.outBack(ramp(t, T.few[0] + 0.05 * k, T.few[0] + 0.05 * k + 0.25)) * (1 - E.in(ramp(t, T.comeBack[1] - 0.05, T.comeBack[1] + 0.2)));
      show(ba, 1.6 * s * (on ? 1 : 0)); if (ba.visible) { ba.position.set(lerp(p.x, p.x * 0.55, cb), 0.16 + 0.01 * Math.sin(t * 6 + k), lerp(p.z, 0.4, cb)); ba.quaternion.copy(camera.quaternion); } }); }

  // --- payoff: the table with three tokens; the lens finds the fear; the fear is pushed off the table and bursts; the buyer hops
  { const s = E.outBack(ramp(t, ...T.table)) * (cl < 1 ? 1 : 0); show(table, s); table.position.copy(TABLE);
    show(tokBuyer, 0.5 * s); if (tokBuyer.visible) { tokBuyer.position.copy(TABLE).add(v3(-0.14, TOP_Y + 0.024 * hop(t, T.relief2, 0.3), 0.02)); face(tokBuyer, 0.5); }
    show(tokCar, 0.8 * s); if (tokCar.visible) { tokCar.position.copy(TABLE).add(v3(-0.01 + 0.16 * ramp(t, T.push[0] - 0.12, T.push[1], E.inOut), TOP_Y, 0.03)); tokCar.rotation.set(0, 0.35, 0); }
    const pu = ramp(t, ...T.push, E.inOut), fa = ramp(t, ...T.fall, E.in), gone = t > T.fall[1];
    show(cloudTok, gone ? 0 : s * (1 + 0.1 * wig(t, T.lens[1] - 0.05, 26, 5)));
    if (cloudTok.visible) { cloudTok.position.copy(TABLE).add(v3(0.13 + 0.13 * pu + 0.03 * fa, TOP_Y + 0.04 - 0.24 * fa * fa, 0.04)); cloudTok.quaternion.copy(camera.quaternion); cloudTok.rotateZ(-1.2 * fa); cloudTok.userData.bolt.visible = false; }
    const ls = E.outBack(ramp(t, T.lens[0], T.lens[0] + 0.25)) * (1 - E.in(ramp(t, T.push[0] - 0.1, T.push[0] + 0.15))); show(LENS, ls);
    if (LENS.visible) { const u = ramp(t, T.lens[0], T.lens[1], E.inOut); LENS.position.copy(TABLE).add(v3(lerp(-0.13, 0.135, u) + 0.01, TOP_Y + 0.05 + 0.02 * Math.sin(Math.PI * u), 0.09)); LENS.quaternion.copy(camera.quaternion); }
    puffs.forEach((pf, j) => { const u = ramp(t, T.fall[1] - 0.05, T.fall[1] + 0.4, E.out); show(pf, u > 0 && u < 1 ? 1.3 * (1 - u) : 0);
      if (pf.visible) { const a = (j / 8) * 2 * Math.PI; pf.position.copy(TABLE).add(v3(0.27 + 0.08 * u * Math.cos(a), TOP_Y - 0.17 + 0.08 * u * Math.sin(a), 0.04)); pf.quaternion.copy(camera.quaternion); } }); }

  // --- U.S. · JANUARY 2009 / HYUNDAI · FEB 2009 / HYUNDAI · 2009 chips (camera space, under the subject)
  [[T.chipJan, 8.7], [T.chipFeb, 18.3], [T.chip09, T.lotOut[0]]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l37", T.lab37); lab("lPromise", T.labPromise, 620); lab("lBack", T.labBack, 620); lab("l14", T.lab14); lab("lFew", T.labFew);
  { const n = Math.round((435000 * ramp(t, ...T.count, E.out)) / 1000) * 1000; $("l435").textContent = n.toLocaleString("en-US") + " SOLD"; } lab("l435", T.lab435); lab("lTable", T.labTable);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
