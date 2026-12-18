// ------------------------------------------------------------------ camera: the column (this episode's choreography): the camera only
// rides up and down one vertical line — the balloon capsule at the top, the ground station at the foot — and moves in or out along it,
// never sideways: frame 0 at the capsule → pull back and tilt down to the Earth → the capsule and the lines (the name) → crane down to the
// station (in-house broadcast, weather delays) → crane up to the capsule → fall with the jumper (faster than sound, the live streams) →
// crane down to the TV wall (50 countries) → pull out to the whole column for the payoff → CTA.
// Frame 0 has two art-directed candidates (A: the whole capsule with the figure on the step, the Earth's glowing horizon behind its lower
// half, under the headline; B: from the side, the figure at the edge of the step, the open drop and the horizon beyond); ?cand=B renders B for the comparison;
// the delivered video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 2.1, 1.6], [0, 2.1, 0]), B: K([-0.9, 2.15, 1.25], [-0.05, 2.08, 0.1]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const HOOK = K([0, 2.36, 2.35], [0, 1.96, 0]), HOOKb = push(HOOK, 0.97);
const NAME = K([0.04, 2.03, 1.95], [0.04, 1.95, 0]), NAMEb = push(NAME, 0.97);
const MEDIA = K([0, 0.44, 1.5], [0, 0.17, -0.05]), MEDIAb = push(MEDIA, 0.96);
const DELAY = K([0, 0.32, 1.45], [0, 0.12, 0.08]), DELAYb = push(DELAY, 0.97);
const JUMP = K([0, 2.02, 1.25], [0, 1.94, 0.1]), JUMPb = push(JUMP, 0.97);
const WALLV = K([0, 0.33, 1.45], [0, 0.19, -0.3]), WALLVb = push(WALLV, 0.97);
const PAY = K([0, 2.784, 8.9], [0, 2.784, 0]), PAYb = push(PAY, 0.985); // the whole column: balloon top ~700 px, station ~1800 px; the label sits over the sky above
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
// the jumper's feet (stage space): on the step until "jumped"; a short hop out, then a fall that speeds up and settles to a slow drift
// (the camera follows, so the speed reads from the streaks and clouds rushing past)
const FALL0 = T.jump + 0.2;
function fallPos(t) {
  if (t < T.jump) return v3(0, STEP_Y, STEP_Z);
  if (t < FALL0) { const u = (t - T.jump) / 0.2; return v3(0, STEP_Y + 0.025 * Math.sin(Math.PI * u), STEP_Z + 0.03 * u); }
  const tc = T.chute[0], u = Math.min(t, tc) - FALL0, A = 0.35, UA = 1.2, VT = 0.03, TAU = 0.9, V1 = A * UA;
  const s = (u < UA ? 0.5 * A * u * u : 0.5 * A * UA * UA + VT * (u - UA) + (V1 - VT) * TAU * (1 - Math.exp(-(u - UA) / TAU))) + 0.15 * Math.max(0, t - tc); // under the canopy: a slow descent
  return v3(0, STEP_Y - s, STEP_Z + 0.03 + 0.07 * (1 - Math.exp(-(t - FALL0) / 0.7))); }
const FOLLOW = (t) => { const p = fallPos(t); return K([0, p.y + 0.2, p.z + 1.35], [0, p.y + 0.08, p.z]); };
const CAMS = [[0, F0], [0.25, F0], [1.0, HOOK], [2.85, HOOKb], [3.45, NAME], [6.3, NAMEb], [7.2, MEDIA], [9.25, MEDIAb], [9.6, DELAY], [11.45, DELAYb], [12.45, JUMP], [13.9, JUMPb],
  [14.45, FOLLOW], [20.31, FOLLOW], [20.32, WALLV], [24.72, WALLVb], [24.725, PAY], [26.55, PAYb], [26.88, PAYb], [26.89, CTAV], [27.0, CTAV], [30, CTAV2]];
// three cuts (no camera move past the column through the caption band or the lens): to the TV wall at frame 610 ("TV stations"),
// to the whole column at frame 742 ("Be the event"), and to the CTA at frame 807 once the column has sunk
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  const ka = typeof a[1] === "function" ? a[1](t) : a[1], kb = typeof b[1] === "function" ? b[1](t) : b[1];
  return { pos: v3(...ka[0].map((v, k) => lerp(v, kb[0][k], u))), tgt: v3(...ka[1].map((v, k) => lerp(v, kb[1][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const hop = (t, t0, d) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * ((t - t0) / d)));
const wig = (t, t0, f = 28, d = 5) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));
const face = (o) => o.quaternion.copy(camera.quaternion);
const wpos = (o, x = 0, y = 0, z = 0) => stage.worldToLocal(o.localToWorld(v3(x, y, z))); // a point on an object, in stage space

// the jumper's orientation: standing → leaning out → head-down dive (belly to camera) → flat, belly to the Earth → upright under the canopy
const qE = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, "YXZ"));
const Q_STAND = qE(0, 0, 0), Q_LEAN = qE(0.5, 0, 0), Q_DIVE = qE(0.25, 0, 2.8), Q_FLAT = qE(HALF, -HALF, 0);
const POSES = [[T.jump, Q_STAND], [T.jump + 0.22, Q_LEAN], [T.jump + 0.8, Q_DIVE], [16.1, Q_DIVE], [17.0, Q_FLAT], [T.chute[0], Q_FLAT], [T.chute[1], Q_STAND]];
const _q = new THREE.Quaternion(), _qw = new THREE.Quaternion();
function jumperQ(t) { if (t <= POSES[0][0]) _q.copy(Q_STAND); else if (t >= POSES.at(-1)[0]) _q.copy(POSES.at(-1)[1]);
  else { const i = POSES.findIndex((p) => p[0] > t); const [t0, q0] = POSES[i - 1], [t1, q1] = POSES[i]; _q.slerpQuaternions(q0, q1, E.inOut(clamp((t - t0) / (t1 - t0)))); }
  const ff = win(t, T.jump + 0.8, T.chute[0], 0.4, 0.3); _qw.setFromEuler(new THREE.Euler(0.05 * pulse(t, 12.7, 0.6), 0, 0.07 * ff * Math.sin(t * 2.3))); return _q.multiply(_qw); }
const armAngle = (t) => (t < T.chute[0] ? lerp(0.18, 1.35, ramp(t, T.jump, T.jump + 0.5)) : lerp(1.35, 2.65, ramp(t, ...T.chute)));

const sparkBurst = (t, t0, c, n0, n, r = 0.08) => { for (let j = n0; j < n0 + n; j++) { const s = sparks[j], u = ramp(t, t0 + 0.03 * (j - n0), t0 + 0.03 * (j - n0) + 0.5); if (u <= 0 || u >= 1) continue;
    const a = hash(j, 1) * 2 * Math.PI; s.position.set(c.x + Math.cos(a) * r * (0.5 + 0.5 * u), c.y + 0.04 * u + 0.03 * hash(j, 2), c.z + Math.sin(a) * r * 0.4 * (0.5 + 0.5 * u));
    show(s, Math.sin(Math.PI * u) * (0.8 + 0.4 * hash(j, 3))); face(s); s.rotateZ(u * 2); } };
// caption-band guard (english-40 lesson): once the headline has cleared (0.3–0.5 s), a camera-facing particle fades out as it rises above
// y 540 px on screen, so nothing small crosses the caption band (y 280–460); frame 0 and the thumbnail are untouched
const _bp = v3(0, 0, 0);
const bandFade = (o, t) => { if (THUMB || t <= 0) return 1; const y = (1 - o.getWorldPosition(_bp).project(camera).y) * 960; return 1 - ramp(t, 0.3, 0.5) * (1 - clamp((y - 480) / 60)); };
const LIVE_AT = CANDK === "B" ? v3(-0.12, CAP_Y + 0.3, 0.3) : v3(-0.14, CAP_Y + 0.36, 0.16);
stage.updateMatrixWorld(true);
const BOOM_AT = wpos(boomCam, 0, 0, 0.03), DISH_AT = wpos(dish, 0.004, 0.07, 0), WALL_AT = v3(0, WALL_Y0 + WH + 0.03, WALL_Z + 0.03);
const EARTH_C = earthMat.color.clone();
const litScreens = (t) => (t < T.screens[0] ? 0 : Math.min(SCREENS, 1 + Math.floor(((t - T.screens[0]) / (T.screens[1] - T.screens[0])) * (SCREENS - 1) + 1e-6)));
const beamDash = (t, a, b, n0, n, on, sp) => { for (let j = 0; j < n; j++) { const s = dashes[n0 + j]; if (on < 0.01) { s.visible = false; continue; } const u = (((j / n + t * sp) % 1) + 1) % 1;
    s.position.copy(a).lerp(b, u); face(s); const bf = bandFade(s, t); show(s, (0.8 + 0.3 * Math.sin(Math.PI * u)) * (bf > 0.01 ? 1 : 0)); s.material.opacity = on * Math.min(1, Math.sin(Math.PI * u) * 4) * bf; } };

const LAB_Y = 1426; // big-label centres (y px)

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, c.tgt.y + 2.3, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, Math.max(0.05, c.tgt.y - 0.2), c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.in); stage.position.y = -3.2 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld(true);
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const d = c.pos.distanceTo(c.tgt); scene.fog.near = d + 4; scene.fog.far = d + 40; }
  const live = cl < 1 ? 1 : 0;
  sparks.forEach((s) => { s.visible = false; });
  // the Earth: the horizon glow sits on the limb for the camera's height; stars at infinity, fainter near the ground; darker under the CTA
  { const h = Math.max(0.02, c.pos.y), dip = Math.acos(R_E / (R_E + h)); atmo.position.set(c.pos.x, c.pos.y - 40 * Math.tan(dip), c.pos.z - 40);
    stars.position.copy(c.pos); stars.material.opacity = 0.15 + 0.4 * clamp((h - 0.4) / 1.0); earthMat.color.copy(EARTH_C).multiplyScalar(1 - 0.45 * ramp(t, ...T.ctaClear)); }
  clouds.forEach(face);

  // --- the capsule: the boom camera's tally is lit from frame 0 (the stream is live); broadcast rings leave it on "stream"
  const blink = THUMB || t <= 0 ? 1 : 0.7 + 0.3 * Math.cos(2 * Math.PI * Math.max(0, t - T.live) * 1.2);
  boomTally.material.color.set("#F2A81E"); boomGlow.visible = live > 0; boomGlow.material.opacity = 0.55 * blink; boomGlow.position.copy(wpos(boomTally)); boomGlow.scale.setScalar(0.06 + 0.03 * pulse(t, T.live, 0.35));
  bRings.forEach((r, i) => { const t0 = T.rings[0] + 0.3 * i, u = ramp(t, t0, t0 + 0.8, E.out), on = u > 0 && u < 1 && live; r.visible = on; if (!on) return;
    r.position.copy(BOOM_AT); face(r); r.scale.setScalar(0.4 + 1.6 * u); r.material.opacity = 0.9 * (1 - u) * bandFade(r, t); });
  { const s = Math.max(1 - ramp(t, 3.0, 3.3), win(t, 12.3, 13.95, 0.25, 0.2)) * (1 + 0.15 * pulse(t, T.live, 0.35)) * (1 + 0.45 * ramp(t, 0.25, 1.0) * (1 - ramp(t, 3, 3.3)));
    show(liveTag, s * live); if (liveTag.visible) { liveTag.position.copy(t > 6 ? v3(-0.14, CAP_Y + 0.36, 0.16) : LIVE_AT); face(liveTag); liveTag.material.opacity = bandFade(liveTag, t); } }

  // --- the jumper: on the step, the dive, the fall (+ the shock cone and a pulse "faster than sound"), the canopy
  const jp = fallPos(t); jumper.position.copy(jp); jPivot.quaternion.copy(jumperQ(t)); jumper.visible = live > 0;
  arms.forEach((a) => { a.rotation.z = a.userData.sg * armAngle(t); });
  jumper.updateMatrixWorld(true);
  const headAt = wpos(jPivot, 0, 0.14, 0), bodyAt = wpos(jPivot);
  { const m = win(t, T.mach[0], T.mach[1], 0.2, 0.35); mach.visible = m > 0.01 && live > 0; mach.material.opacity = 0.9 * m; mach.scale.set(0.7 + 0.3 * m, 0.85 + 0.15 * m + 0.05 * Math.sin(t * 40), 0.7 + 0.3 * m); }
  shockRings.forEach((r, i) => { const t0 = T.boom + 0.12 * i, u = ramp(t, t0, t0 + 0.6, E.out), on = u > 0 && u < 1 && live; r.visible = on; if (!on) return;
    r.position.copy(headAt); face(r); r.scale.setScalar(0.35 + 1.7 * u); r.material.opacity = 0.85 * (1 - u) * bandFade(r, t); });
  { const o = ramp(t, ...T.chute, E.outBack); chute.visible = o > 0.01 && live > 0; if (chute.visible) { const w = 0.15 + 0.85 * o; canopy.scale.set(w, 0.5 + 0.5 * o, w); chuteLines.scale.set(w, 1, w); chute.rotation.y = 0.3 * Math.sin(t * 0.8); } }
  if (live) sparkBurst(t, T.chute[0] + 0.12, wpos(chute, 0, 0.04, 0), 8, 8, 0.16);
  // speed streaks rushing up past the falling figure (kept off the body)
  { const on = win(t, 14.05, 20.25, 0.3, 0.3) * live; streaks.forEach((s, i) => { if (on < 0.01) { s.visible = false; return; } const yy = (t * (0.9 + 0.6 * hash(i, 52)) + hash(i, 51)) % 1;
      const sx = (hash(i, 53) < 0.5 ? -1 : 1) * (0.09 + 0.2 * hash(i, 55)); s.position.set(sx, bodyAt.y - 0.32 + 0.64 * yy, bodyAt.z + (hash(i, 54) - 0.6) * 0.3); face(s);
      const bf = bandFade(s, t); show(s, bf > 0.01 ? 1 : 0); s.material.opacity = on * Math.sin(Math.PI * yy) * 0.7 * bf; }); }
  // phones pop round the falling figure from "peak" and orbit it (one per beat of the count; illustration of the live streams)
  phones.forEach((p, i) => { const t0 = T.phones[0] + (T.phones[1] - T.phones[0]) * (i / (PHONES - 1)), k = E.outBack(ramp(t, t0, t0 + 0.25)), out = ramp(t, 19.95 + 0.004 * i, 20.25 + 0.004 * i);
    const s = k * (1 - out) * live; if (s < 0.01) { p.visible = false; return; }
    const a = i * 2.39996 + 0.35 * (t - T.phones[0]), r = 0.12 + 0.09 * hash(i, 61), h = (hash(i, 62) - 0.5) * 0.26;
    p.position.set(bodyAt.x + r * Math.cos(a), bodyAt.y + h, bodyAt.z + 0.55 * r * Math.sin(a)); face(p); const bf = bandFade(p, t); show(p, s * (bf > 0.01 ? 1 : 0)); p.material.opacity = bf; });

  // --- the can (plain, no logo) beside the capsule on "drink"; it tips its top on "Red Bull Stratos" and sinks away
  { const s = E.outBack(ramp(t, ...T.can)) * (1 - E.in(ramp(t, ...T.canOut))); show(can, s * live); if (can.visible) { can.position.set(0.27, CAP_Y + 0.02 + 0.008 * Math.sin(t * 3) - 0.1 * ramp(t, ...T.canOut, E.in), 0.2);
      can.rotation.set(0.1, 0.7 * t + 1.2, -0.1 + 0.16 * pulse(t, T.nameLab[0], 0.45)); }
    canGlow.visible = can.visible; canGlow.material.opacity = 0.35 * s; canGlow.position.set(0.27, CAP_Y + 0.12, 0.17); }
  if (live) sparkBurst(t, T.can[0] + 0.06, v3(0.27, CAP_Y + 0.14, 0.2), 0, 8, 0.1);

  // --- the station: the van's LIVE panel and the camera's tally light up on "produced"; the beam runs down the column on "live show"
  { const on = ramp(t, T.produced, T.produced + 0.15); vanLive.material.color.setScalar(0.5 + 0.5 * on + 0.3 * pulse(t, T.produced, 0.4)); tally.material.color.set(on > 0.5 ? "#F2A81E" : "#5A4A2A");
    tallyGlow.visible = on > 0.01 && live > 0; tallyGlow.material.opacity = 0.6 * on * blink; tallyGlow.position.copy(wpos(tally)); }
  { const on1 = Math.max(win(t, T.beam1[0], T.beam1[1] + 0.5, 0.15, 0.3), ramp(t, T.event[0], T.event[0] + 0.3)) * live, on2 = Math.max(win(t, T.carried, 23.4, 0.1, 0.3), ramp(t, T.event[0], T.event[0] + 0.3)) * live;
    beamDash(t, BOOM_AT, DISH_AT, 0, 36, on1, 0.55); beamDash(t, DISH_AT, WALL_AT, 36, 12, on2, 0.9); }
  // date tiles: pop on "Weather", shiver in the gust; OCT 9 and OCT 11 crossed on "delays"; OCT 14 ticked
  dates.forEach((d, i) => { const s = E.outBack(ramp(t, T.tiles[0] + 0.07 * i, T.tiles[0] + 0.07 * i + 0.28)) * (1 - ramp(t, 12.2, 12.5)); show(d, s * live); if (!d.visible) return;
    const g = 0.12 * wig(t, T.gust[0] + 0.1 + 0.08 * i, 20, 5); d.rotation.set(-0.22 + g, 0, 0.5 * g); const ts = [T.x9, T.x11, T.tick14][i];
    d.position.y = 0.002 + (i === 2 ? 0.014 * hop(t, T.tick14, 0.3) : 0); const st = d.userData.stamp, v = E.outBack(ramp(t, ts, ts + 0.22)); st.visible = v > 0.01; st.scale.setScalar(Math.max(0.001, v * (1 + 0.3 * (1 - ramp(t, ts, ts + 0.15))))); });
  if (live) sparkBurst(t, T.tick14 + 0.02, v3(DATE_X[2], 0.09, DATE_Z + 0.02), 16, 6, 0.06);
  gusts.forEach((g, i) => { const t0 = T.gust[0] + 0.06 * i, u = ramp(t, t0, t0 + 0.45, E.lin); if (u <= 0 || u >= 1 || !live) { g.visible = false; return; }
    g.position.set(-0.45 + 0.9 * u, 0.03 + 0.16 * hash(i, 81), 0.16 + 0.14 * hash(i, 82)); face(g); show(g, 1); g.material.opacity = 0.6 * Math.sin(Math.PI * u); });
  chats.forEach((b, i) => { const t0 = T.buzz[0] + (T.buzz[1] - 0.25 - T.buzz[0]) * Math.pow(i / (chats.length - 1), 0.8), k = E.outBack(ramp(t, t0, t0 + 0.22)), out = ramp(t, 11.45 + 0.01 * i, 11.7 + 0.01 * i);
    const s = k * (1 - out) * live; if (s < 0.01) { b.visible = false; return; }
    b.position.set((hash(i, 71) - 0.5) * 0.42, 0.1 + 0.11 * hash(i, 72) + 0.025 * ramp(t, t0, t0 + 1.2, E.out), -0.05 + 0.24 * hash(i, 73)); face(b);
    const bf = bandFade(b, t); show(b, s * (0.8 + 0.4 * hash(i, 74)) * (bf > 0.01 ? 1 : 0)); b.material.opacity = bf; });
  // the TV wall: powers up on "TV stations"; screens light one by one on "50 countries"; flash on "carried"; AD on "ad break"; the jump on "Be the event"
  { const pw = ramp(t, ...T.wallOn); rackEdge.material.opacity = (0.22 * pw + 0.3 * pulse(t, T.carried, 0.5) + 0.25 * pulse(t, T.event[0], 0.5)) * live;
    for (const o of screens) { const tOn = T.screens[0] + (T.screens[1] - T.screens[0]) * (o.rank / (SCREENS - 1)); let map = OFF_TEX, b = 0.55 + 0.45 * pw;
      if (t >= tOn) { map = FEED_TEX; b = 1 + 0.4 * pulse(t, tOn, 0.3) + 0.35 * pulse(t, T.carried + 0.02 * o.c, 0.4); }
      const tAd = T.ads[0] + 0.02 * o.c + 0.01 * o.r, tEv = T.event[0] + 0.025 * Math.abs(o.c - 4.5) + 0.012 * o.r;
      if (t >= tAd && t < tEv) { map = AD_TEX; b = 0.9; } if (t >= tEv) { map = FEED_TEX; b = 1.1 + 0.5 * pulse(t, tEv, 0.35); }
      if (o.s.material.map !== map) o.s.material.map = map; o.s.material.color.setScalar(b); }
    const g = (litScreens(t) / SCREENS) * (t >= T.ads[0] + 0.1 && t < T.event[0] ? 0.4 : 1); wallGlow.visible = g > 0.01 && live > 0; wallGlow.material.opacity = 0.32 * g; wallGlow.position.set(0, WALL_Y0 + WH / 2, WALL_Z + 0.06); wallGlow.scale.set(0.95, 0.45, 1); }
  if (live) sparkBurst(t, T.event[0] + 0.05, v3(0, WALL_Y0 + WH + 0.02, WALL_Z + 0.05), 22, 8, 0.3);

  // --- chip (camera space, under the subject): 39 KM UP · 14 OCT 2012 · 1,357.6 KM/H · YOUTUBE RECORD
  { let s = 0, label = "";
    for (const [w, f] of [[T.chip39, "39 KM UP"], [T.chip2012, "14 OCT 2012"], [T.mach, "1,357.6 KM/H"], [T.chipYT, "YOUTUBE RECORD"]]) {
      const v = E.outBack(ramp(t, w[0] - 0.05, w[0] + 0.22)) * (1 - E.in(ramp(t, w[1] - 0.25, w[1]))); if (v > s) { s = v; label = f; } }
    if (s > 0.002) drawChip(label); show(chip, s * live); if (chip.visible) { chip.position.copy(camAt(540, 1690, 1.0)).sub(stage.position); face(chip); } }

  // --- CTA tile (app.werbens.com logo): pops up as the column sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  { const el = $("lStreams"), n = Math.max(1, Math.min(8, 1 + Math.floor(7 * ramp(t, ...T.count, E.lin) + 1e-6))), s = n + "M+ STREAMS"; if (el.textContent !== s) el.textContent = s; }
  { const el = $("l50"), n = Math.max(1, litScreens(t)), s = n === 1 ? "1 COUNTRY" : n + " COUNTRIES"; if (el.textContent !== s) el.textContent = s; }
  const lab = (id, w, y = LAB_Y) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lName", T.nameLab, 1388); lab("lHouse", T.house, 1420); lab("lStreams", T.labStreams, 1430); lab("l50", T.lab50, 1430); lab("lEvent", T.labEvent, 618);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
