// ------------------------------------------------------------------ camera: the goal meter (this episode's choreography): frame 0 →
// the fill drains (rewind) as the camera comes to the foot of the meter: the teen asks, the brand replies 18M → crane up the empty tube to
// the 18M flag → down to the record line → pull back over the crowd: cheering, tokens, other brands; the fill climbs → in on the record
// line: the fill passes it, the crown jumps to the teen → crane up again to the far-off flag → down: the carton is handed over anyway →
// wide on the whole meter for the payoff → CTA. Frame 0 has two art-directed candidates (A: the whole meter, the flag far above a tiny
// carton; B: low and close on the carton with the glowing tube rising behind it); ?cand=B renders B for the comparison; the delivered
// video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.84, 4.6], [0, 0.91, 0]), B: K([0.06, 0.3, 1.3], [0.03, 0.15, 0]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(F0, 0.95);
const BASE = K([0, 0.45, 1.95], [0, 0.21, 0.2]), BASEb = push(BASE, 0.93);
const UP = K([0.03, 1.2, 1.3], [0.05, 1.26, 0]);
const REC = K([-0.06, 0.44, 1.4], [-0.06, 0.26, 0.08]), RECb = push(REC, 0.95);
const CRW = K([0, 0.85, 2.2], [0, 0.25, -0.2]), CRWb = push(CRW, 0.95);
const PASS = K([-0.08, 0.4, 1.5], [-0.06, 0.25, 0.15]), PASSb = push(PASS, 0.94);
const UP2 = K([0, 1.18, 1.4], [0.03, 1.25, 0]);
const DOWN = K([-0.02, 0.45, 1.9], [-0.02, 0.18, 0.3]), DOWNb = push(DOWN, 0.94);
const PAY = K([0, 0.5, 2.0], [0, 0.2, 0.1]), PAYb = push(PAY, 0.94);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.3, ...F0], [1.3, ...H0], [2.9, ...BASE], [T.crane1, ...BASEb], [8.25, ...UP], [9.15, ...UP], [10.0, ...REC], [12.4, ...RECb], [13.3, ...CRW],
  [15.6, ...CRWb], [16.4, ...PASS], [18.3, ...PASSb], [19.25, ...UP2], [19.75, ...UP2], [20.5, ...DOWN], [22.0, ...DOWNb], [22.9, ...PAY], [26.4, ...PAYb], [26.55, ...PAYb],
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
const face = (g, th) => g.rotation.set(0, th, 0);
const faceTo = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);
const m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0), YAX = v3(0, 1, 0);

// the fill, in millions (see timeline.js): the final count (drawn a hair above the record) → drain → climb → pass on "took"
const FINAL_DRAW = REC_M + PASS_DRAW;
/* the 18M flag (and its pole): full in frame 0; folds as the fill rewinds; pops on "million" and folds as the camera leaves; pops on
   "18" in the second crane and folds as the camera leaves — so it never crosses the caption band on a camera move */
function flagVis(t) { if (t < T.flagOut[0]) return 1; if (t < T.flag[0]) return 1 - E.in(ramp(t, ...T.flagOut));
  if (t < T.flag2[0]) return E.outBack(ramp(t, ...T.flag)) * (1 - E.in(ramp(t, ...T.flagFold)));
  return E.outBack(ramp(t, ...T.flag2)) * (1 - E.in(ramp(t, ...T.flagOut2))); }
function fillM(t) { if (t < T.drain[1]) return lerp(FINAL_DRAW, 0, E.inOut(ramp(t, ...T.drain)));
  return 0.85 * E.in(ramp(t, 12.95, 14.35)) + 2.4 * E.inOut(ramp(t, 14.35, 16.6)) + (REC_M - 3.25) * ramp(t, 16.6, T.pass) + PASS_DRAW * E.outBack(ramp(t, T.pass, T.pass + 0.3)); }
// the token schedule: thrown by the crowd (and, after "other brands", by the four brand pawns) into the tube at the fill surface
const TOK = tokens.map((_, i) => { const u = i / (tokens.length - 1), tl = 13.3 + (T.tokens[1] - 0.55 - 13.3) * Math.pow(u, 0.8);
  const byBrand = tl > T.brands[0] + 0.3 && i % 4 === 0, src = byBrand ? otherBrands[(i / 4) % 4] : null, cw = CROWD[(i * 7) % CN];
  return { tl, d: 0.5 + 0.12 * hash(i, 3), brand: byBrand ? (i / 4) % 4 : -1, cw: byBrand ? -1 : (i * 7) % CN, h: 0.12 + 0.1 * hash(i, 5) }; });
const crowdPop = (j) => T.crowd[0] + (T.crowd[1] - T.crowd[0]) * clamp((CROWD[j].a + 2.45) / 1.76) * 0.8 + 0.1 * CROWD[j].ring;
const confettiBurst = (t, t0, c, n0, n) => { for (let j = n0; j < n0 + n; j++) { const p = confetti[j], u = t - t0; if (u < 0 || u > 1.1) continue; const a = hash(j, 1) * 2 * Math.PI, sp = 0.35 + 0.35 * hash(j, 2), vy = 0.6 + 0.5 * hash(j, 4);
    p.visible = true; p.scale.setScalar(1.6 * (1 - ramp(u, 0.8, 1.1))); p.position.set(c.x + Math.cos(a) * sp * u, c.y + vy * u - 1.4 * u * u, c.z + Math.sin(a) * sp * u * 0.6); p.rotation.set(u * 9 * hash(j, 6), u * 7, u * 5); } };

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, c.tgt.y + 2.3, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, Math.max(0.05, c.tgt.y - 0.2), c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -2.6 * cl; /* english-38: the tall meter must clear the floor before the stage hides */ stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const d = c.pos.distanceTo(c.tgt); scene.fog.near = d + 0.5; scene.fog.far = d + 3.6; } // fog follows the camera distance (wide shots stay clear)
  const live = cl < 1 ? 1 : 0;

  // --- the meter: fill, surface, bubbles; the flag waves; glows
  const fm = fillM(t), fy = yM(fm), fh = fy - Y0;
  fill.visible = fh > 0.002; fill.scale.set(1, Math.max(0.001, fh), 1); fillTop.visible = fill.visible; fillTop.position.y = fy + 0.0005;
  { const rising = win(t, 12.95, 17.6, 0.3, 0.4); fillGlow.visible = fill.visible && rising > 0.01; fillGlow.material.opacity = 0.42 * rising; fillGlow.position.set(0, fy + 0.02, 0.02); }
  bubbles.forEach((b, j) => { const on = t > 12.95 && t < 17.8 && fh > 0.03, u = ((t * (0.45 + 0.2 * hash(j, 8)) + hash(j, 9)) % 1); show(b, on ? 0.6 + 0.4 * Math.sin(Math.PI * u) : 0);
    if (b.visible) { const a = hash(j, 10) * 2 * Math.PI, r = FILL_R * 0.75 * hash(j, 11); b.position.set(r * Math.cos(a), Y0 + fh * u, r * Math.sin(a) + 0.004); b.quaternion.copy(camera.quaternion); } });
  { const pa = flagGeo.attributes.position.array, amp = 0.012 + 0.01 * hop(t, T.flag[0], 0.5); for (let i = 0; i < pa.length; i += 3) { const x = FLAG_BASE[i]; pa[i + 2] = FLAG_BASE[i + 2] + amp * (x / FLAG_W) * Math.sin(x * 26 - t * 6.5); }
    flagGeo.attributes.position.needsUpdate = true; const fv = flagVis(t), pv = Math.max(0.001, fv), s = pv * (1 + 0.12 * hop(t, T.pNumber, 0.4)); flag.scale.set(s, s, 1); flag.position.y = Y0 + TH + 0.105 * fv; flag.visible = fv > 0.002;
    pole.visible = flag.visible; pole.scale.set(1, pv, 1); pole.position.y = Y0 + TH + 0.085 * fv;
    const g = (0.9 * win(t, T.flag[0], 9.3, 0.2, 0.4) + 0.6 * win(t, T.gap[0], T.gap[1], 0.3, 0.3) + 0.9 * win(t, T.pNumber, 24.3, 0.12, 0.4)) * clamp(fv); flagGlow.visible = g > 0.01 && live; flagGlow.material.opacity = g; flagGlow.position.set(0.1, Y0 + TH + 0.105, -0.03); }
  // the record ring + crown: shown in frame 0 (the end state), away for the hook, slides in on "record", glows on "3.4 million"
  { const s = (1 - E.in(ramp(t, T.drain[0], T.drain[0] + 0.35))) + E.outBack(ramp(t, ...T.recRing)); recRing.visible = s > 0.01; recRing.scale.set(Math.max(0.001, s), 1, Math.max(0.001, s)); recRing.rotation.y = 2.5 * (1 - ramp(t, ...T.recRing, E.out)) * (t > 5 ? 1 : 0);
    const g = 0.8 * win(t, T.recGlow, 12.4, 0.12, 0.4) + 0.7 * win(t, T.pass, 17.9, 0.05, 0.5); recGlow.visible = g > 0.01 && live; recGlow.material.opacity = g; recGlow.position.set(0, REC_Y, TUBE_R + 0.02); recGlow.scale.set(0.5, 0.12, 1); }
  { const onB = (1 - E.in(ramp(t, T.drain[0], T.drain[0] + 0.3))) + E.outBack(ramp(t, T.recRing[1] - 0.1, T.recRing[1] + 0.2)), u = ramp(t, ...T.crown, E.inOut), onFan = t >= T.crown[1];
    show(crown, (onFan ? 0.8 : lerp(1, 0.8, u) * Math.min(1, onB)) * live);
    if (crown.visible) { const a = v3(-(TUBE_R + 0.065), REC_Y + 0.03, 0.005), b = FAN.clone().add(v3(0, 0.218 + 0.03 * hop(t, T.anyway, 0.3) + 0.03 * hop(t, T.pReward, 0.3), 0));
      crown.position.copy(t < T.crown[0] ? a : onFan ? b : arc(a, b, u, 0.07)); crown.position.y += 0.004 * Math.sin(t * 3); crown.quaternion.copy(camera.quaternion); crown.rotateZ(0.5 * Math.sin(Math.PI * u) + 0.15 * wig(t, T.crown[1], 24, 6)); } }

  // --- the hook: a few tokens flick out of the draining tube
  tokens.forEach((tk, i) => { if (i >= 6) return; const t0 = T.drain[0] + 0.1 * i, u = ramp(t, t0, t0 + 0.55); show(tk, u > 0 && u < 1 ? 1.9 : 0);
    if (tk.visible) { const a = -2.2 + 0.55 * i, fyy = yM(fillM(t0)), p0 = v3(0, fyy, 0), p1 = v3(0.55 * Math.cos(a), 0.12, 0.55 * Math.sin(a) * 0.4 + 0.1); tk.position.copy(arc(p0, p1, u, 0.25)); tk.quaternion.copy(camera.quaternion); } });

  // --- the teen and the brand; bubbles; the ping; the megaphone + sound rings
  { const s = E.outBack(ramp(t, ...T.fan)); show(fan, 0.8 * s * live); if (fan.visible) { fan.position.copy(FAN).add(v3(0, 0.02 * hop(t, T.ask[0], 0.25) + 0.035 * hop(t, T.crown[1] - 0.05, 0.3) + 0.03 * hop(t, T.anyway, 0.3) + 0.03 * hop(t, T.pReward, 0.3) + 0.02 * hop(t, T.give[1], 0.25), 0)); face(fan, 0.45); } }
  { const s = E.outBack(ramp(t, ...T.brand)); show(brandP, 0.9 * s * live);
    if (brandP.visible) { brandP.position.copy(BRAND).add(v3(0, 0.02 * hop(t, T.reply[0], 0.25) + 0.03 * hop(t, T.cheer[0], 0.3) + 0.02 * hop(t, T.give[0], 0.25) + 0.02 * hop(t, T.pCheer, 0.3), 0)); face(brandP, lerp(-0.55, -0.85, ramp(t, T.give[0] - 0.2, T.give[0]) * (1 - ramp(t, 22.0, 22.4))));
      const ms = E.outBack(ramp(t, T.cheer[0] - 0.12, T.cheer[0] + 0.15)) * (1 - E.in(ramp(t, 16.2, 16.45))) + E.outBack(ramp(t, T.pCheer - 0.15, T.pCheer + 0.1)) * (1 - E.in(ramp(t, 25.2, 25.5)));
      MEGA.scale.setScalar(Math.max(0.001, ms)); MEGA.visible = ms > 0.01; MEGA.rotation.z = HALF + 0.25 * wig(t, T.cheer[0], 20, 5); } }
  { const mouth = brandP.localToWorld(v3(-0.05 - 0.066, 0.155, 0.03)); soundRings.forEach((r, j) => { const t0 = (j < 3 ? T.cheer[0] : T.pCheer) + 0.16 * (j % 3), u = ramp(t, t0, t0 + 0.55); show(r, u > 0 && u < 1 && MEGA.visible ? 0.6 + 1.4 * u : 0);
      if (r.visible) { r.material.opacity = 1 - u; r.position.copy(mouth).add(v3(-0.09 * u, 0.01, 0.02)); r.quaternion.copy(camera.quaternion); r.rotateZ(Math.PI); } }); }
  { const s = E.outBack(ramp(t, ...T.ask)) * (1 - E.in(ramp(t, 8.85, 9.1))); show(askBubble, s * live); if (askBubble.visible) { askBubble.position.copy(FAN).add(v3(0.06, 0.36 + 0.004 * Math.sin(t * 3), 0.01)); askBubble.quaternion.copy(camera.quaternion); } }
  { const s = E.outBack(ramp(t, ...T.reply)) * (1 - E.in(ramp(t, 8.85, 9.1))) + E.outBack(ramp(t, T.pNumber - 0.08, T.pNumber + 0.2)) * (1 - E.in(ramp(t, 26.3, 26.55))); show(replyBubble, s * (1 + 0.1 * wig(t, T.reply[1], 24, 6) + 0.1 * wig(t, T.pNumber + 0.2, 24, 6)) * live); if (replyBubble.visible) { replyBubble.position.copy(BRAND).add(v3(-0.06, 0.37 + 0.004 * Math.sin(t * 3 + 1), 0.01)); replyBubble.quaternion.copy(camera.quaternion); } }
  { const u = ramp(t, ...T.ping, E.inOut); show(ping, u > 0 && u < 1 ? 0.7 : 0); if (ping.visible) { ping.position.copy(arc(FAN.clone().add(v3(0.06, 0.3, 0.02)), BRAND.clone().add(v3(-0.03, 0.22, 0.02)), u, 0.08)); ping.quaternion.copy(camera.quaternion); } }

  // --- the crowd (instanced pawns) and the four brand pawns
  { const on = t > T.crowd[0] - 0.05 && live; crowdBody.visible = crowdHead.visible = on;
    if (on) { CROWD.forEach((p, j) => { const s = 0.5 * E.outBack(ramp(t, crowdPop(j), crowdPop(j) + 0.3)); let y = 0;
        for (const tk of TOK) if (tk.cw === j) y += 0.025 * hop(t, tk.tl - 0.12, 0.25);
        y += 0.03 * hop(t, T.pCheer + 0.15 * p.k, 0.3) + 0.02 * hop(t, T.pass + 0.05 + 0.2 * p.k, 0.3);
        ps3.set(p.x, y, p.z); qq.setFromAxisAngle(YAX, faceTo(p.x, p.z)); sc3.setScalar(Math.max(0.001, s)); m4.compose(ps3, qq, sc3); crowdBody.setMatrixAt(j, m4);
        ps3.set(p.x, y + 0.172 * s, p.z); m4.compose(ps3, qq, sc3); crowdHead.setMatrixAt(j, m4); });
      crowdBody.instanceMatrix.needsUpdate = true; crowdHead.instanceMatrix.needsUpdate = true; } }
  otherBrands.forEach((g, i) => { const s = E.outBack(ramp(t, T.brands[0] + 0.1 * i, T.brands[0] + 0.1 * i + 0.3)); show(g, 0.85 * s * live); if (!g.visible) return;
    let y = 0.03 * hop(t, T.joined + 0.05 * i, 0.3) + 0.02 * hop(t, T.pCheer + 0.1 * i, 0.3); for (const tk of TOK) if (tk.brand === i) y += 0.025 * hop(t, tk.tl - 0.12, 0.25);
    const [x, z] = BRANDS_AT[i]; g.position.set(x, y, z); face(g, faceTo(x, z)); g.userData.head.rotation.y = t * (0.6 + 0.2 * i); });
  // tokens: thrower → tube surface at the fill top; a flash where each lands
  tokens.forEach((tk, i) => { if (i < 6) return; const k = TOK[i], u = ramp(t, k.tl, k.tl + k.d); const src = k.brand >= 0 ? v3(BRANDS_AT[k.brand][0], 0.17, BRANDS_AT[k.brand][1]) : v3(CROWD[k.cw].x, 0.1, CROWD[k.cw].z);
    const th = Math.atan2(src.z, src.x), dst = v3(TUBE_R * 0.6 * Math.cos(th), yM(fillM(k.tl + k.d)) + 0.03, TUBE_R * 0.6 * Math.sin(th));
    show(tk, u > 0 && u < 1 && live ? (k.brand >= 0 ? 1.35 : 1) : 0); if (tk.visible) { tk.position.copy(arc(src, dst, u, k.h + (src.y < 0.15 ? 0.1 : 0))); tk.quaternion.copy(camera.quaternion); }
    const f = flashes[i], fu = ramp(t, k.tl + k.d - 0.02, k.tl + k.d + 0.25); show(f, fu > 0 && fu < 1 && live ? 1.2 * (1 - fu) : 0); if (f.visible) { f.position.copy(dst); f.quaternion.copy(camera.quaternion); } });

  // --- the carton: lid flap + nuggets hop (hook), handed over on "gave him the nuggets", nuggets pop on "anyway" and on "reward"
  { CARTON.visible = live > 0; const u = ramp(t, ...T.give, E.inOut), p = t < T.give[0] ? PRIZE0.clone() : arc(PRIZE0, PRIZE1, u, 0.13), sq = 0.12 * wig(t, T.give[1], 22, 7);
    CARTON.position.copy(p); CARTON.rotation.set(0, lerp(-0.25, 0.3, u) + 0.6 * Math.sin(Math.PI * u), 0.25 * Math.sin(Math.PI * u)); CARTON.scale.set(1 + sq, 1 - sq, 1 + sq);
    LID.rotation.x = -1.95 + 0.6 * hop(t, T.lid[0], T.lid[1] - T.lid[0]) + 0.3 * wig(t, T.lid[1], 22, 6);
    nuggets.forEach((n, j) => { const hp = 0.03 * hop(t, T.nugHop + 0.06 * j, 0.32) + 0.04 * hop(t, T.anyway + 0.05 * j, 0.35) + 0.035 * hop(t, T.pReward + 0.05 * j, 0.35); n.position.copy(n.userData.base).add(v3(0, hp, 0)); n.rotation.z = 2.5 * hp; });
    const g = 0.8 * win(t, 0, 0.6, 0.01, 0.4) * (THUMB ? 1 : 1) + 0.55 * win(t, T.anyway, 22.3, 0.1, 0.4) + 0.6 * win(t, T.pReward, 26.3, 0.1, 0.4) + 0.5 * win(t, T.nugHop - 0.1, 2.6, 0.1, 0.3);
    cartonGlow.visible = g > 0.01 && live; cartonGlow.material.opacity = g; cartonGlow.position.copy(CARTON.position).add(v3(0, 0.1, -0.02)); }
  confetti.forEach((p) => { p.visible = false; }); if (live) { confettiBurst(t, T.pass, v3(0, REC_Y + 0.02, 0.05), 0, 18); confettiBurst(t, T.anyway, PRIZE1.clone().add(v3(0, 0.1, 0)), 18, 18); }

  // --- chips (camera space, under the subject)
  [[T.chipApr, 7.5], [T.chipRec, 12.4], [T.chipMay, 18.3]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l18", T.lab18, 1350); lab("lRec", T.labRec); lab("lNew", T.labNew); lab("lAnyway", T.labAnyway); lab("lNumber", T.labNumber, 1440); lab("lCheer", T.labCheer, 1440); lab("lReward", T.labReward, 1440);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
