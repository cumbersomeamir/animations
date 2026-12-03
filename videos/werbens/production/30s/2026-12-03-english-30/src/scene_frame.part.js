// ------------------------------------------------------------------ camera: the test bench (this episode's choreography): the phone over
// the jar → it drops and blends → the odd things → pull back to the set (clapperboard, founder, camera) → the first five videos fly out of
// the lens → six days, views stream in → the format loop at the jar → crane back to the wall of 120 → down to your demo → CTA. Frame 0 has
// two art-directed candidates (A: low 3/4 hero shot; B: high angle down into the open jar); ?cand=B renders B for the comparison; the
// delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const CAND = { A: K([0.495, 1.045, 1.984], [0.0, 0.61, 0.0]), B: K([0.0, 0.529, 2.179], [0.0, 0.605, 0.0]) }; // solved: phone top y≈830 px, blender base y≈1650 px (hook band y 330–777 stays clear)
const LOOK = { A: { halo: 0.3, haloS: 0.95 }, B: { halo: 0.8, haloS: 1.7 } }; // B = frontal, back-lit silhouette
const FRAME0 = "B"; // winner of the 160 px phone-grid comparison (back-lit frontal silhouette; A was busier) — context/46 §7
const F0 = CAND[Q.get("cand") || FRAME0], F0L = LOOK[Q.get("cand") || FRAME0];
const H1 = K([0.24, 0.6, 0.78], [0.0, 0.42, 0.0]), H2 = K([0.3, 0.66, 0.98], [0.0, 0.44, 0.0]), H2b = K([0.31, 0.67, 1.02], [0.0, 0.44, 0.0]);
// framings solved with a projection script (scratchpad tools30/solve2.mjs): key objects below the label band, inside x 100–980
const S1 = K([0.838, 0.652, 1.425], [0.08, 0.425, 0.0]), S1b = K([0.8, 0.64, 1.36], [0.08, 0.425, 0.0]);
const R1 = K([0.95, 0.762, 1.23], [-0.05, 0.475, -0.05]);
const TL = K([0.181, 0.867, 1.24], [0.0, 0.73, -0.05]), TLb = K([0.17, 0.86, 1.18], [0.0, 0.73, -0.05]), TL2 = K([0.14, 0.85, 1.12], [0.0, 0.72, -0.05]);
const B1 = K([0.238, 0.816, 1.117], [0.0, 0.615, 0.0]), B1b = K([0.225, 0.8, 1.06], [0.0, 0.61, 0.0]);
const W0 = K([0.0, 0.99, 0.58], [0.0, 0.98, -0.72]), W1 = K([0.0, 1.29, 2.246], [0.0, 1.135, -0.72]), W1b = K([0.0, 1.27, 2.15], [0.0, 1.13, -0.72]);
const P1 = K([0.17, 0.57, 1.211], [0.0, 0.265, 0.0]), P1b = K([0.155, 0.55, 1.13], [0.0, 0.262, 0.0]);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [0.95, ...H1], [1.45, ...H2], [3.3, ...H2b], [4.9, ...S1], [6.8, ...S1b], [7.75, ...R1], [8.35, ...R1], [9.0, ...TL], [10.6, ...TLb], [11.6, ...TL2], [13.2, ...TL2],
  [13.95, ...B1], [17.3, ...B1b], [18.3, ...W0], [19.9, ...W1], [22.45, ...W1b], [23.3, ...P1], [26.0, ...P1b], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
// render 2: keep the caption pill on clear ground (context/46 §9). For each wall tile, project its top edge along the camera path:
// it may not appear while the camera puts it in the caption band (y < 470 px; the camera only pulls back from W0, so this is monotonic),
// and it collapses just before the crane down to the payoff carries it into the band (a top-down sweep, all gone by 23.2 s).
const bandTimes = (pts, t0, t1, wantFirst) => { const c = new THREE.PerspectiveCamera(camera.fov, camera.aspect, camera.near, camera.far), q = new THREE.Vector3(), out = pts.map(() => (wantFirst ? 23.2 : 0));
  for (let f = Math.round(t0 * 30); f <= Math.round(t1 * 30); f++) { const t = f / 30, k = cameraAt(t); c.position.copy(k.pos); c.lookAt(k.tgt); c.updateMatrixWorld(); c.updateProjectionMatrix();
    pts.forEach((p, i) => { q.copy(p).add(v3(0, 0.04, 0)).project(c); const y = (1 - q.y) / 2 * 1920, x = (q.x + 1) / 2 * 1080; const inBand = y < 470 && x > 60 && x < 1020;
      if (inBand && wantFirst) out[i] = Math.min(out[i], t); else if (inBand && !wantFirst) out[i] = t + 1 / 30; }); }
  return out; };
const WALL_CLEAR = bandTimes(WALL.map((w) => w.p), 17.3, 22, false), WALL_GONE = bandTimes(WALL.map((w) => w.p), 22.4, 23.2, true), FIVE_GONE = bandTimes(FIRST5.map((cr) => WALL_AT(...cr)), 22.4, 23.2, true);
const tmpM = new THREE.Matrix4(), tmpS = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), ID_Q = new THREE.Quaternion();
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const MOTOR = [T.blend1, T.blend2, [T.verdict + 0.15, T.see + 0.25]];
const runAmt = (t) => MOTOR.reduce((s, [a, b]) => s + clamp(t - a, 0, b - a), 0), running = (t) => Math.max(...MOTOR.map(([a, b]) => win(t, a, b, 0.12, 0.25)));
const PUFF_EV = [T.blend1[0] + 0.32, ...T.odd.map((x) => x + 0.28), T.blend2[0] + 0.45, T.rake[0] + 0.5, T.see - 0.05];
const puffs = makePuffs(PUFF_EV.length);
const rake = makeRake(); stage.add(rake);
const lensFlash = glowSprite(0.16, 0); stage.add(lensFlash);
const dustClip = new THREE.Plane(v3(0, -1, 0), 0); dustMat.clippingPlanes = [dustClip]; dustMat.side = THREE.DoubleSide;
const dustGeo2 = new THREE.CylinderGeometry(JAR_RT - 0.004, JAR_RB - 0.003, JAR_H - 0.006, 40, 1, false); dustGeo2.translate(0, (JAR_H - 0.006) / 2, 0); dust.geometry = dustGeo2;
const JAR_IN = (y) => BL.localToWorld(v3(0, JAR_B + y, 0));

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- the blender: swaps out for your product in the payoff; blades spin while the motor runs; the jar shakes a little
  { const out = ramp(t, T.swap[0], T.swap[0] + 0.35, E.inBack); BL.visible = out < 0.999; BL.scale.setScalar(Math.max(0.001, 1 - out));
    const run = running(t); blades.rotation.y = 70 * runAmt(t); jar.position.x = 0.0016 * run * Math.sin(t * 91); jar.position.z = 0.0012 * run * Math.cos(t * 77);
    jarRim.position.x = jar.position.x; jarRim.position.z = jar.position.z; dialRing.material.color.set(C.mint).multiplyScalar(0.6 + 0.8 * run); BL.updateMatrixWorld(); }
  const mouth = JAR_MOUTH();

  // --- hook: the phone hangs over the open jar (frame 0), drops on "blend?", breaks into shards that swirl, and dust fills the jar
  { const u = ramp(t, ...T.drop, E.in), gone = ramp(t, T.drop[1], T.drop[1] + 0.28); const inJar = JAR_IN(0.095);
    phone.visible = gone < 0.999 && cl < 1; phone.position.copy(PHONE_AT.clone().lerp(inJar, u)); phone.position.y += 0.004 * Math.sin(t * 2.4) * (1 - u) - 0.06 * gone;
    phone.rotation.set(lerp(PHONE_ROT.x, 0.05, u), PHONE_ROT.y + 1.6 * u + 6 * gone, lerp(PHONE_ROT.z, 0.15, u)); phone.scale.setScalar(Math.max(0.001, 1 - 0.85 * gone));
    halo.material.opacity = F0L.halo * (1 - ramp(t, 0.5, 1.4)); halo.scale.setScalar(F0L.haloS); halo.visible = halo.material.opacity > 0.01;
    for (let i = 0; i < NSH; i++) { const b = T.drop[1] + 0.2 * hash(i, 1), dt = t - b, a0 = hash(i, 2) * Math.PI * 2, r = 0.018 + 0.045 * hash(i, 3);
      const live = dt > 0 && t < T.blend1[1] + 0.3 && cl < 1, s = live ? (0.7 + 0.7 * hash(i, 4)) * (1 - 0.85 * ramp(t, b + 0.3, T.blend1[1])) * Math.min(1, dt / 0.05) : 0.0001;
      const p = JAR_IN(0.02 + 0.16 * Math.abs(Math.sin(2.2 * dt + hash(i, 5) * 3)) * (1 - 0.5 * ramp(t, b, T.blend1[1]))); p.x += r * Math.cos(a0 + 16 * dt); p.z += r * Math.sin(a0 + 16 * dt);
      tmpQ.setFromEuler(new THREE.Euler(a0 + 9 * dt, a0 * 2 + 7 * dt, 0)); tmpM.compose(p, tmpQ, tmpS.set(s, s, s)); shards.setMatrixAt(i, tmpM); }
    shards.instanceMatrix.needsUpdate = true; }
  // the odd things arc in from off-screen on "tried", "it", "everything" and vanish into the dust
  ODD.forEach((o, k) => { const tk = T.odd[k], u = ramp(t, tk - 0.4, tk + 0.22, E.inOut), dest = mouth.clone().add(v3(0, -0.05, 0));
    o.visible = t > tk - 0.4 && t < tk + 0.24 && cl < 1; o.position.copy(arc(ODD_FROM[k], dest, u, 0.12)); o.rotation.set(t * 5 + k, t * 3, 0); });
  // dust level (world clip height) and opacity per blending event
  { let lv = 0, op = 0;
    if (t < 4.5) { lv = 0.1 * ramp(t, 0.8, 1.6) + 0.035 * ramp(t, 1.8, 2.6); op = 1 - ramp(t, 3.05, 3.7); }
    else if (t < 12) { lv = 0.085 * ramp(t, 6.3, 7.1); op = 1 - ramp(t, 7.6, 8.3); }
    else { lv = 0.105 * ramp(t, T.verdict + 0.2, T.see + 0.05); op = 1 - ramp(t, 17.9, 18.6); }
    dust.visible = lv > 0.002 && op > 0.01 && BL.visible; dustMat.opacity = 0.93 * op; dustClip.constant = JAR_IN(0.004 + lv).y; DUST_TEX.offset.set(t * 0.9, t * 0.12); }
  // smoke puffs out of the jar mouth
  PUFF_EV.forEach((t0, e) => { for (let j = 0; j < PUFF_N; j++) { const s = puffs[e * PUFF_N + j], u = (t - t0 - 0.04 * j) / 1.25; s.visible = u > 0 && u < 1 && cl < 1 && t0 > 0; if (!s.visible) continue;
    const a = hash(e * 10 + j, 9) * Math.PI * 2, sp = 0.4 + 0.6 * hash(e * 10 + j, 10); s.position.copy(mouth).add(v3(Math.cos(a) * 0.07 * u * sp, 0.015 + 0.2 * u * (0.6 + 0.4 * sp), Math.sin(a) * 0.05 * u * sp));
    s.scale.setScalar(0.05 + 0.15 * Math.pow(u, 0.6)); s.material.opacity = 0.6 * Math.pow(Math.sin(Math.PI * u), 0.8) * (1 - 0.3 * u); } });

  // --- super hook: the set. Clapperboard slides in (2006) and claps; the founder pops up; a rake handle is chewed down; REC on "camera"
  { const ci = ramp(t, T.year - 0.25, T.year + 0.2, E.out), co = ramp(t, 13.25, 13.7, E.in); clapG.visible = ci > 0.001 && co < 0.999 && cl < 1;
    clapG.position.copy(CLAP_AT).add(v3(-0.6 * (1 - ci) - 0.6 * co, 0, 0)); clapG.rotation.y = 0.3; clapArm.rotation.z = 0.55 * (1 - ramp(t, T.clap - 0.09, T.clap, E.in)) + 0.06 * squash(t, T.clap, 1) ; }
  { const s = E.outBack(ramp(t, T.founder, T.founder + 0.4)) * (1 - ramp(t, 7.85, 8.2, E.inBack)); founder.visible = s > 0.002 && cl < 1; founder.scale.setScalar(Math.max(0.001, s)); /* exits after the "camera" beat, so later shots stay clear */
    founder.rotation.y = 0.35 + 0.08 * Math.sin(t * 0.9) + 0.45 * ramp(t, T.rec - 0.1, T.rec + 0.35); founder.rotation.x = -0.05 * win(t, ...T.blend2, 0.3, 0.3); }
  { const ru = ramp(t, T.rake[0] - 0.3, T.rake[0], E.in), chew = ramp(t, T.rake[0], T.rake[1], E.inOut); rake.visible = t > T.rake[0] - 0.3 && t < T.rake[1] + 0.05 && cl < 1;
    rake.position.copy(JAR_IN(0.02)).add(v3(0.008, 0.25 * (1 - ru), 0)); rake.rotation.set(0.05, t * 2, 0.14 + 0.02 * Math.sin(t * 60) * chew); rake.scale.set(1, Math.max(0.05, 1 - 0.85 * chew), 1); }
  { const on = t >= T.rec && t < 13.3; recDot.material.color.set(on ? C.mint : "#3A5560"); recGlow.position.copy(CAMG.localToWorld(v3(0.025, 0.437, 0.04)));
    recGlow.material.opacity = on ? 0.55 + 0.35 * Math.sin((t - T.rec) * 6) : 0; recGlow.visible = on && cl < 1; }

  // --- build: five tiles fly out of the lens into a row; the $50 tag; six day tiles light up; views stream into the tiles
  const lens = LENS_W(); lensFlash.position.copy(lens); lensFlash.material.opacity = 0.8 * Math.max(...[0, 1, 2, 3, 4].map((i) => win(t, T.tiles[0] + i * 0.08, T.tiles[0] + i * 0.08 + 0.2, 0.03, 0.15))); lensFlash.visible = lensFlash.material.opacity > 0.01 && cl < 1;
  tiles5.forEach((g, i) => { const t0 = T.tiles[0] + i * 0.08, u = ramp(t, t0, t0 + 0.45, E.inOut), w = ramp(t, 13.3 + i * 0.04, 13.9 + i * 0.04, E.inOut);
    g.visible = t > t0 && cl < 1; const row = ROW_AT(i), slot = WALL_AT(...FIRST5[i]), park = slot.clone().add(v3(0, 0.9, 0.25)), v = ramp(t, T.wallIn[0] + i * 0.05, T.wallIn[1] - 0.2 + i * 0.05, E.out);
    g.position.copy(v > 0 ? park.lerp(slot, v) : w > 0 ? arc(row, park, w, 0.2) : arc(lens, row, u, 0.1)); /* parked above the frame during the format loop, then they drop into the wall */
    g.scale.setScalar(Math.max(0.001, lerp(0.5, 1, u) * lerp(1, WTS, w) * (1 - E.in(ramp(t, FIVE_GONE[i] - 0.15, FIVE_GONE[i]))))); if (t >= FIVE_GONE[i]) g.visible = false; /* render 2: the wall clears for the payoff */ g.rotation.set(0, (1 - u) * -0.35, 0);
    const glow = 0.9 * ramp(t, T.views[0] + 0.2, T.views[1]) * (1 - ramp(t, 13.2, 13.6)) + 0.8 * win(t, T.glow219, 22.4, 0.2, 0.5); g.userData.f.material.color.setScalar((1 + glow) * (1 - 0.6 * ramp(t, 22.5, 23.2)) * (1 - cl)); });
  { const d = ramp(t, T.tag50 - 0.05, T.tag50 + 0.3, E.out), gone = ramp(t, T.days[0] - 0.25, T.days[0] + 0.05); tag50.visible = d > 0.001 && gone < 0.999 && cl < 1;
    tag50.position.set(-0.085, lerp(1.1, 0.585, d) + 0.5 * gone * gone, -0.02); tag50.rotation.set(0, 0, 0.25 * Math.sin((t - T.tag50) * 7) * Math.exp(-(t - T.tag50) * 2.2) * (t > T.tag50 ? 1 : 0)); }
  days.forEach((p, i) => { const t0 = T.days[0] + i * 0.12, s = E.outBack(ramp(t, T.days[0] - 0.2 + i * 0.03, T.days[0] + 0.1 + i * 0.03)) * (1 - ramp(t, 13.25, 13.55, E.in));
    p.visible = s > 0.002 && cl < 1; p.scale.setScalar(Math.max(0.001, s)); p.material.map = DAY_TEX[i][t >= t0 ? 1 : 0]; p.position.y = 0.585 + 0.006 * pulse(t, t0, 0.25); });
  { const st = t < 16 ? T.views[0] : T.glow219, span = t < 16 ? 0.75 : 1.2;
    for (let i = 0; i < NV; i++) { const v = VP[i], ts = st + span * v.d, u = clamp((t - ts) / 0.45); let p = null;
      if (u > 0 && u < 1 && cl < 1) { if (t < 16) p = v.from.clone().lerp(ROW_AT(v.tile), E.in(u)); else { const k = Math.floor(v.d * WALL.length) % WALL.length, a = hash(i, 11) * Math.PI * 2; p = WALL_C.clone().add(v3(Math.cos(a) * 0.9, Math.sin(a) * 1.0, 0.35)).lerp(WALL[k].p, E.in(u)); } }
      tmpM.compose(p || v3(0, -1, 0), ID_Q, tmpS.setScalar(p ? 1 : 0.0001)); viewsPts.setMatrixAt(i, tmpM); }
    viewsPts.instanceMatrix.needsUpdate = true; }

  // --- proof 1: the format loop — the question card; the carousel turns to a new object; it drops; the dust is the verdict
  { const ci = E.outBack(ramp(t, T.card, T.card + 0.35)), co = ramp(t, 17.35, 17.65, E.inBack); qCardBlend.visible = ci > 0.002 && co < 0.999 && cl < 1;
    qCardBlend.position.set(0, lerp(0.84, 0.675, ci), 0.0); qCardBlend.scale.setScalar(Math.max(0.001, ci * (1 - co) * (1 + 0.18 * pulse(t, T.sameQ, 0.5)))); qCardBlend.lookAt(camera.position); }
  { const ci = E.outBack(ramp(t, T.card + 0.15, T.card + 0.55)), phi = -Math.PI * ramp(t, ...T.newObj, E.inOut), sel = 2, toC = ramp(t, T.newObj[1] + 0.02, T.verdict - 0.04, E.inOut), fall = ramp(t, T.verdict, T.verdict + 0.18, E.in);
    const rest = 1 - ramp(t, 17.3, 17.6, E.inBack); /* the next objects keep waiting: more episodes to come */
    CAR.forEach((o, i) => { const th = HALF + i * HALF + phi, ring = v3(CAR_R * Math.cos(th), CAR_Y, CAR_R * Math.sin(th)); let s = ci;
      if (i === sel) { const center = v3(0, CAR_Y - 0.02, 0); o.position.copy(ring.lerp(center, toC)).lerp(JAR_IN(0.07), fall); s = ci * (1 - 0.85 * ramp(t, T.verdict + 0.2, T.see - 0.05)); o.visible = ci > 0.002 && t < T.see && cl < 1; if (fall > 0.99) o.position.add(v3(0.004 * Math.sin(t * 70), 0, 0.004 * Math.cos(t * 63))); }
      else { o.position.copy(ring); s = ci * rest; o.visible = s > 0.002 && cl < 1; }
      o.position.y += i === sel ? 0 : 0.004 * Math.sin(t * 3 + i); o.rotation.set(i === sel && fall > 0.99 ? t * 9 : 0, t * (i === sel && fall > 0.99 ? 14 : 1.2) + i, i === 0 ? 0.2 : 0); o.scale.setScalar(Math.max(0.001, s * CAR_S)); }); }

  // --- proof 2: the wall of 120 grows around the first five; it glows on "219 million views"; dims behind the payoff
  { const bright = (1 + 0.7 * win(t, T.glow219, 22.4, 0.2, 0.5)) * (1 - 0.62 * ramp(t, 22.5, 23.2)) * (1 - cl), col = new THREE.Color(1, 1, 1).multiplyScalar(bright);
    WALL.forEach((w, k) => { const tk = T.wall[0] + (T.wall[1] - T.wall[0] - 0.25) * Math.pow(w.d / wallMax, 1.5) /* render 2: inner ring first, from "6" */, tg = Math.max(tk, WALL_CLEAR[k]), s = E.outBack(ramp(t, tg, tg + 0.25)) * (1 - E.in(ramp(t, WALL_GONE[k] - 0.15, WALL_GONE[k]))); const sc = Math.max(0.0001, s); /* render 2: the wall shrinks away as the camera cranes down, so the payoff captions sit on clear ground */
      tmpM.compose(w.p, ID_Q, tmpS.set(sc, sc, sc)); wallTiles.setMatrixAt(k, tmpM); tmpM.compose(w.p.clone().add(v3(0, 0, -0.003)), ID_Q, tmpS.set(sc, sc, sc)); wallBack.setMatrixAt(k, tmpM); wallTiles.setColorAt(k, col); });
    wallTiles.instanceMatrix.needsUpdate = true; wallBack.instanceMatrix.needsUpdate = true; if (wallTiles.instanceColor) wallTiles.instanceColor.needsUpdate = true;
    const any = t >= T.wall[0] && t < 23.25 && cl < 1; wallTiles.visible = any; wallBack.visible = any; wallGlow.material.opacity = 0.4 * win(t, T.glow219, 22.4, 0.2, 0.5); wallGlow.visible = wallGlow.material.opacity > 0.01; }

  // --- payoff: your product rises where the blender stood; a WILL IT …? card; people gather; a loop arrow on "answered again"
  { const ex = 1 - ramp(t, T.ctaClear[0] - 0.05, T.ctaClear[0] + 0.15, E.inBack), pi = E.outBack(ramp(t, T.swap[0] + 0.3, T.swap[1])) * ex; PRODUCT.visible = pi > 0.002 && cl < 1; PRODUCT.scale.setScalar(Math.max(0.001, pi)); /* the payoff props clear before the CTA tile rises */ PRODUCT.rotation.y = -0.25 + 0.1 * Math.sin(t * 0.8);
    const qi = E.outBack(ramp(t, T.qCard - 0.05, T.qCard + 0.3)); qCardYour.visible = qi * ex > 0.002 && cl < 1; qCardYour.position.set(0, lerp(0.55, BENCH_TOP + 0.235, qi), 0.0);
    qCardYour.scale.setScalar(Math.max(0.001, ex * qi * (1 + 0.16 * pulse(t, 25.77, 0.45) + 0.1 * pulse(t, 25.32, 0.4)))); qCardYour.lookAt(camera.position);
    people.forEach((n, i) => { const s = ex * E.outBack(ramp(t, T.people + i * 0.06, T.people + 0.3 + i * 0.06)); n.visible = s > 0.002 && cl < 1; n.scale.setScalar(Math.max(0.001, s)); n.position.y = PEOPLE_AT[i].y + 0.012 * Math.abs(Math.sin((t - T.people) * 7 + i)) * win(t, T.people, 25.6, 0.1, 0.4); });
    const li = ex * E.outBack(ramp(t, T.loop[0], T.loop[0] + 0.3)); loopG.visible = li > 0.002 && cl < 1; loopG.scale.setScalar(Math.max(0.001, li)); loopG.rotation.y = -(t - T.loop[0]) * 3.2; }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l6M", T.lab6M); lab("lSame", T.labSame); lab("l219", T.lab219); lab("lRep", T.labRep);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}

