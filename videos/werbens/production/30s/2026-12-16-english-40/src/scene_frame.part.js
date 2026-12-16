// ------------------------------------------------------------------ camera: the set (this episode's choreography): the camera stays on
// the one set and only trucks along the sideboard and moves in or out: frame 0 → pull back (TV) → left for the 1930s sponsors → right
// to the show card → in on the dial → back for the listeners → right to the card again (1937 → 2009) → wide for the payoff → CTA.
// Frame 0 has two art-directed candidates (A: the whole radio with the soap bar on top, bubbles rising, under the headline; B: low and
// close on the soap bar on the sideboard, the glowing radio behind it); ?cand=B renders B for the comparison; the delivered video and
// thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.43, 1.3], [0, 0.365, 0]), B: K([0.06, 0.18, 0.86], [0, 0.135, 0]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const SOAP_FRONT = CANDK === "B"; // in B the soap bar starts on the sideboard in front of the radio and hops onto the set on "soap"
const HOOK = K([0, 0.42, 1.56], [0, 0.25, 0]), HOOKb = push(HOOK, 0.96);
const S30 = K([-0.13, 0.42, 1.58], [-0.13, 0.23, 0.05]), S30b = push(S30, 0.96);
const CARD = K([0.22, 0.38, 1.33], [0.22, 0.22, 0.05]), CARDb = push(CARD, 0.96);
const DIAL = K([0, 0.3, 1.3], [0, 0.225, 0]), DIALb = push(DIAL, 0.94);
const ROOM = K([0.09, 0.56, 2.0], [0.09, 0.2, 0.1]), ROOMb = push(ROOM, 0.985);
const CARD2 = K([0.16, 0.42, 1.56], [0.16, 0.22, 0.05]), CARD2b = push(CARD2, 0.96);
const PAY = K([0.1, 0.57, 2.0], [0.1, 0.2, 0.08]), PAYb = push(PAY, 0.98);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.25, ...F0], [0.95, ...HOOK], [2.95, ...HOOKb], [3.65, ...S30], [6.95, ...S30b], [7.75, ...CARD], [10.4, ...CARDb], [11.05, ...DIAL], [14.0, ...DIALb],
  [14.8, ...ROOM], [17.5, ...ROOMb], [18.2, ...CARD2], [21.3, ...CARD2b], [22.3, ...PAY], [26.4, ...PAYb], [26.55, ...PAYb], [26.9, ...CTAV], [30, ...CTAV2]];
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
const face = (o) => o.quaternion.copy(camera.quaternion);

// the set: radio (0) or TV (1); each change shrinks the old set and pops the new one; the soap bar hops across the change
const MORPHS = [[T.morph1, 1], [T.morph2, 0], [T.morph3, 1]];
function setState(t) { let st = 0, rs = 1, ts = 0, u = -1;
  for (const [[a, b], to] of MORPHS) { if (t < a) break; if (t >= b) { st = to; rs = to ? 0 : 1; ts = to; u = -1; continue; }
    u = (t - a) / (b - a); const out = 1 - E.in(clamp(u / 0.5)), inn = E.outBack(clamp((u - 0.5) / 0.5)); rs = to ? out : inn; ts = to ? inn : out; st = to; break; }
  return { st, rs, ts, u }; }
const R_TOP = TT + R_H + 0.006, TV_TOP = TT + TV_FEET + TV_H;
function soapPos(t, S) { // top of the set, following the morphs — B: on the sideboard in front until the hop on "soap"
  let top = S.st ? TV_TOP : R_TOP, hy = 0; if (S.u >= 0) { const from = S.st ? R_TOP : TV_TOP, to = S.st ? TV_TOP : R_TOP; top = lerp(from, to, E.inOut(S.u)); hy = 0.07 * Math.sin(Math.PI * S.u); }
  const onTop = v3(0, top + hy, 0.015);
  if (SOAP_FRONT && t < T.soapHop[1]) { const fr = v3(0, TT, 0.22); if (t <= T.soapHop[0]) return fr; return arc(fr, onTop, ramp(t, ...T.soapHop, E.inOut), 0.12); }
  if (!SOAP_FRONT) onTop.y += 0.06 * hop(t, T.soapHop[0], T.soapHop[1] - T.soapHop[0]);
  return onTop; }
const stuckLift = (t) => (t > T.stuck[0] - 0.22 && t < T.stuck[1] ? 0.08 * E.out(ramp(t, T.stuck[0] - 0.22, T.stuck[0] + 0.05)) * (1 - E.in(ramp(t, T.stuck[0] + 0.05, T.stuck[1]))) : 0);

// bubbles (one sprite per scheduled bubble): rising from the soap bar in the hook (already in flight at frame 0), bursts on the soap
// landing / the stamp / SOAP OPERA / SIGN IT, two from each sponsor bar as it slides in
const BUBS = []; const addBub = (t0, src, k) => BUBS.push({ t0, src, life: 0.9 + 0.5 * hash(k, 1), dx: (hash(k, 2) - 0.5) * 0.09, rise: 0.07 + 0.07 * hash(k, 3), s: 0.7 + 0.6 * hash(k, 4), ph: hash(k, 5) * 6 });
for (let i = 0; i < 24; i++) addBub(-1.0 + 0.16 * i, "soap", i);
for (let i = 0; i < 6; i++) addBub(T.soapHop[1] + 0.04 * i, "soap", 30 + i);
for (let i = 0; i < 6; i++) addBub(T.makers[0] + 0.25 + 0.12 * (i >> 1) + 0.05 * (i & 1), "m" + (i >> 1), 40 + i);
for (let i = 0; i < 10; i++) addBub(T.stuck[1] + 0.03 * i, "soap", 50 + i);
for (let i = 0; i < 8; i++) addBub(T.labSoap[0] + 0.1 * i, "soap", 60 + i);
for (let i = 0; i < 6; i++) addBub(T.labSign[0] + 0.05 * i, "soap", 70 + i);
// "named" bubbles: one per mention (NAME_TIMES), out of the grille to either side, then pop
const NB = NAME_TIMES.map((t0, i) => ({ t0, side: i % 2 ? 1 : -1, x: 0.1 + 0.07 * hash(i, 7), y: 0.16 + 0.16 * hash(i, 8), life: 0.85 }));
const named = (t) => NAME_TIMES.filter((x) => x <= t).length;
const sparkBurst = (t, t0, c, n0, n, r = 0.08) => { for (let j = n0; j < n0 + n; j++) { const s = sparks[j], u = ramp(t, t0 + 0.03 * (j - n0), t0 + 0.03 * (j - n0) + 0.5); if (u <= 0 || u >= 1) continue;
    const a = hash(j, 1) * 2 * Math.PI; s.position.set(c.x + Math.cos(a) * r * (0.5 + 0.5 * u), c.y + 0.04 * u + 0.03 * hash(j, 2), c.z + Math.sin(a) * r * 0.4 * (0.5 + 0.5 * u));
    show(s, Math.sin(Math.PI * u) * (0.8 + 0.4 * hash(j, 3))); face(s); s.rotateZ(u * 2); } };
// caption-band guard: once the headline has cleared (0.3–0.5 s), a bubble fades out as it rises above y 540 px on screen, so no
// bubble crosses the caption band (y 280–460); frame 0 and the thumbnail are untouched
const _bp = v3(0, 0, 0);
const bandFade = (o, t) => { if (THUMB || t <= 0) return 1; const y = (1 - o.getWorldPosition(_bp).project(camera).y) * 960; return 1 - ramp(t, 0.3, 0.5) * (1 - clamp((y - 480) / 60)); };
const DAYS_UP = (t, i) => Math.max(win(t, T.daily[0] + 0.08 * i, 7.3, 0.2, 0.4), ramp(t, T.days[0] + 0.11 * i - 0.06, T.days[0] + 0.11 * i + 0.14, E.outBack));
const DAYS_LIT = (t, i) => Math.max(win(t, T.daily[0] + 0.08 * i, 7.0, 0.06, 0.4), t >= T.days[0] + 0.11 * i ? 1 - ramp(t, 26.3, 26.55) : 0);

const LAB_Y = 1426; // big-label centres (y px)

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, c.tgt.y + 2.3, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, Math.max(0.05, c.tgt.y - 0.2), c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -1.1 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld(true);
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const d = c.pos.distanceTo(c.tgt); scene.fog.near = d + 0.5; scene.fog.far = d + 3.6; }
  const live = cl < 1 ? 1 : 0;
  sparks.forEach((s) => { s.visible = false; });

  // --- the set: radio / TV morphs (squash on the way out, pop on the way in), sparkle at each swap
  const S = setState(t);
  { const rsy = Math.max(0.001, S.rs), sq = 0.12 * wig(t, MORPHS[0][0][1], 22, 7); radio.visible = S.rs > 0.002; radio.scale.set(lerp(1.25, 1, rsy), rsy, lerp(1.25, 1, rsy));
    tv.visible = S.ts > 0.002; tv.scale.set(Math.max(0.001, S.ts) * (1 + sq * 0.5), Math.max(0.001, S.ts) * (1 - sq), Math.max(0.001, S.ts)); }
  for (const [[a, b]] of MORPHS) if (live) sparkBurst(t, (a + b) / 2, v3(0, 0.22, 0.1), 0, 10, 0.16);
  // grille: lit in frame 0 and the hook; brighter while the radio "speaks" (rings, the named bubbles)
  const speak = Math.max(win(t, ...T.rings, 0.1, 0.3), win(t, T.names[0] - 0.1, T.names[1] + 0.5, 0.1, 0.3)) * (0.85 + 0.15 * Math.sin(t * 31));
  { const b = 0.62 + 0.38 * speak; grilleMat.color.setRGB(b, b, b); dial.material.color.setScalar(0.78 + 0.22 * speak);
    const g = (0.32 + 0.45 * speak + 0.3 * pulse(t, T.chip1930[0], 0.5)) * S.rs; grilleGlow.visible = radio.visible && g > 0.01 && live; grilleGlow.material.opacity = g; grilleGlow.position.set(0, TT + GRILLE_Y * S.rs, FRONT_Z + 0.02); grilleGlow.scale.set(0.42, 0.36, 1); }
  needle.rotation.z = 1.1 - 2.2 * ramp(t, T.ring[1], T.ring[2], E.lin) + 0.15 * Math.sin(t * 1.3) * (1 - win(t, T.ring[0], 14.1));
  soundRings.forEach((r, i) => { const t0 = T.rings[0] + 0.3 * i, u = ramp(t, t0, t0 + 0.75, E.out); const on = u > 0 && u < 1 && live; r.visible = on; if (!on) return;
    r.position.set(0, GRILLE_Y, FRONT_Z + 0.01 + 0.06 * u); r.scale.setScalar(0.5 + 1.1 * u); r.material.opacity = 0.9 * (1 - u); });
  { const o = win(t, T.ring[0], 14.1, 0.15, 0.3); epRing.visible = o > 0.01 && live > 0; epRing.material.opacity = o; epRing.scale.setScalar(0.8 + 0.2 * E.outBack(ramp(t, T.ring[0], T.ring[0] + 0.3)) + 0.06 * pulse(t, T.dozen, 0.4));
    if (epRing.visible) drawRing(ramp(t, T.ring[1], T.ring[2], E.lin)); }
  // TV screen: the drama (two figures) + a heart that pops on "drama" and beats on "story"
  { const h = E.outBack(ramp(t, T.drama, T.drama + 0.3)) * (1 + 0.25 * pulse(t, T.story, 0.5) + 0.08 * Math.sin(t * 5)); scrHeart.visible = h > 0.002; scrHeart.scale.setScalar(Math.max(0.001, h));
    const g = 0.35 * S.ts + 0.35 * pulse(t, T.story, 0.6) * S.ts; screenGlow.visible = tv.visible && g > 0.01 && live; screenGlow.material.opacity = g; screenGlow.position.set(0, TT + SCR_Y * S.ts, TV_D / 2 + 0.03); screenGlow.scale.set(0.5, 0.38, 1); }

  // --- the soap bar (+ glow on "sign")
  const sp = soapPos(t, S); sp.y += stuckLift(t); soap.position.copy(sp); soap.visible = live > 0;
  { const sq = 0.16 * wig(t, T.stuck[1], 24, 7) + 0.12 * wig(t, T.soapHop[1], 24, 7); soap.scale.set(1 + sq, 1 - sq, 1 + sq); soap.rotation.y = -0.18 + 0.3 * Math.sin(Math.PI * ramp(t, ...T.soapHop)) + 0.25 * Math.sin(Math.PI * ramp(t, T.stuck[0] - 0.22, T.stuck[1]));
    const g = 0.25 * (1 - ramp(t, 0.6, 1.2)) + 0.6 * win(t, T.labSign[0], 26.5, 0.08, 0.3) + 0.4 * pulse(t, T.stuck[1], 0.5); soapGlow.visible = g > 0.01 && live; soapGlow.material.opacity = g; soapGlow.position.set(sp.x, sp.y + 0.03, sp.z + 0.04); }
  if (live) { sparkBurst(t, T.labSign[0], v3(sp.x, sp.y + 0.03, sp.z), 10, 8, 0.08); sparkBurst(t, T.stuck[1], v3(sp.x, sp.y, sp.z), 18, 6, 0.1); }

  // --- bubbles
  BUBS.forEach((b, i) => { const s = bubbles[i], u = (THUMB || t <= 0 ? 0 : t) - b.t0, k = u / b.life; if (k <= 0 || k >= 1 || !live) { s.visible = false; return; }
    let o; if (b.src === "soap") o = v3(sp.x, sp.y + SOAP_H, sp.z); else { const m = makers[+b.src[1]]; o = v3(m.position.x, TT + 0.03, m.position.z); }
    s.position.set(o.x + b.dx * k + 0.008 * Math.sin(b.ph + u * 7), o.y + b.rise * E.out(k), o.z + 0.01); face(s);
    const pop = k > 0.85 ? 1 + 1.8 * (k - 0.85) : 1, bf = bandFade(s, t); show(s, b.s * Math.min(1, k * 6) * pop * (bf > 0.01 ? 1 : 0)); s.material.opacity = (k > 0.85 ? 1 - (k - 0.85) / 0.15 : 1) * bf; });
  NB.forEach((b, i) => { const s = nameBubs[i], k = ((THUMB ? 0 : t) - b.t0) / b.life; if (k <= 0 || k >= 1 || !live) { s.visible = false; return; }
    const a = v3(0, TT + GRILLE_Y, FRONT_Z + 0.02), z = v3(b.side * b.x, TT + b.y, FRONT_Z + 0.08); s.position.copy(arc(a, z, E.out(Math.min(1, k * 1.4)), 0.04)); face(s);
    const pop = k > 0.8 ? 1 + 2 * (k - 0.8) : 1, bf = bandFade(s, t); show(s, (0.4 + 0.6 * E.outBack(Math.min(1, k * 3))) * pop * (bf > 0.01 ? 1 : 0)); s.material.opacity = (k > 0.8 ? 1 - (k - 0.8) / 0.2 : 1) * bf; });

  // --- hook question mark
  { const q = E.outBack(ramp(t, ...T.qmark)) * (1 - E.in(ramp(t, ...T.qOut))); show(qmark, q * (1 + 0.1 * wig(t, T.qmark[1], 22, 6)) * live); if (qmark.visible) { qmark.position.set(0.21, 0.36 + 0.005 * Math.sin(t * 3), 0.12); face(qmark); } }

  // --- sponsors: three soap bars slide in from the left; coins fly from them into the radio on "paid"
  makers.forEach((m, i) => { const u = ramp(t, T.makers[0] + 0.12 * i, T.makers[0] + 0.12 * i + 0.4, E.out); const ex = ramp(t, 7.0 + 0.06 * i, 7.5 + 0.06 * i, E.in); m.visible = u > 0 && ex < 1 && live > 0; const [x, z] = MAKER_AT[i];
    m.position.set(lerp(lerp(-0.85, x, u), -0.85, ex), TT + 0.012 * hop(t, T.paid[0] + 0.12 * i - 0.05, 0.25) + 0.012 * hop(t, T.labSign[0] + 0.06 * i, 0.3), z); });
  coins.forEach((cn, i) => { const t0 = T.paid[0] + 0.12 * i, u = ramp(t, t0, t0 + 0.38, E.lin); cn.visible = u > 0 && u < 1 && live > 0; if (!cn.visible) return; const [x, z] = MAKER_AT[i];
    cn.position.copy(arc(v3(x, TT + 0.04, z), v3(0, R_TOP - 0.01, 0), u, 0.18)); cn.rotation.set(u * 9, 0, u * 4); });
  if (live) [0, 1, 2].forEach((i) => sparkBurst(t, T.paid[0] + 0.12 * i + 0.36, v3(0, R_TOP, 0.02), 24 + 2 * i, 2, 0.06));

  // --- the weekday strip: pops up on "daily" (lit M→F, then dim); lights again one day at a time on "each day" and stays lit
  days.forEach((d, i) => { const s = E.outBack(ramp(t, T.daily[0] + 0.08 * i, T.daily[0] + 0.08 * i + 0.25)) * (1 - win(t, 10.45, 14.35, 0.25, 0.3)); show(d, s * live); if (!d.visible) return;
    d.position.y = TT + 0.012 * hop(t, T.days[0] + 0.11 * i, 0.22) + 0.01 * hop(t, T.daily[0] + 0.08 * i, 0.22); d.rotation.x = lerp(-HALF + 0.06, -0.35, DAYS_UP(t, i)); d.userData.on.material.opacity = DAYS_LIT(t, i); });

  // --- the show card: rises on its easel; sponsor line, title; flips to the second show; the sponsor line glows on "sign"
  { const s = E.outBack(ramp(t, ...T.cardUp)); show(easel, s * live); easel.position.x = CARD_X + 0.08 * win(t, 10.42, 14.6, 0.45, 0.6); const set = t >= T.cardFlip[0] + 0.25 * (T.cardFlip[1] - T.cardFlip[0]) ? 1 : 0;
    card.rotation.y = 2 * Math.PI * E.inOut(ramp(t, ...T.cardFlip)); sponsorP.material.map = CARD_SETS[set][0]; titleP.material.map = CARD_SETS[set][1];
    const sp1 = set ? 1 : E.outBack(ramp(t, T.sponsor1, T.sponsor1 + 0.25)), tt = set ? E.outBack(ramp(t, T.title2, T.title2 + 0.25)) : E.outBack(ramp(t, T.title1, T.title1 + 0.25));
    show(sponsorP, sp1 * (1 + 0.15 * pulse(t, T.labSign[0], 0.45))); show(titleP, tt);
    const g = 0.6 * win(t, T.labSign[0], 26.5, 0.08, 0.3) + 0.35 * pulse(t, T.sponsor1, 0.5); sponsorGlow.visible = easel.visible && g > 0.01 && live; sponsorGlow.material.opacity = g; sponsorGlow.position.copy(sponsorP.getWorldPosition(v3(0, 0, 0))).sub(stage.position); sponsorGlow.scale.set(0.26, 0.1, 1); }
  { const s = E.outBack(ramp(t, ...T.ma)) * (1 - E.in(ramp(t, 10.42, 10.65))); show(ma, 0.75 * s * live); if (ma.visible) { ma.position.set(0.19, TT + 0.015 * hop(t, T.title1 + 0.1, 0.3), 0.16); ma.rotation.y = faceTo(0.19, 0.16, 0.1, 1.2); } }

  // --- listeners: pop on "listeners", slip out on "came", back on "back", a hop per lit day; hop towards the set on "come back"
  listeners.forEach((p, i) => { const s = E.outBack(ramp(t, T.listeners[0] + 0.06 * i, T.listeners[0] + 0.06 * i + 0.3)); show(p, 0.5 * s * live); if (!p.visible) return; const [x, z] = p.userData.at;
    const out = ramp(t, ...T.leave, E.in) * (1 - ramp(t, ...T.comeBack, E.out)), toward = hop(t, T.labBack[0] + 0.05 * i, 0.4);
    p.position.set(x * (1 + 1.6 * out) - 0.06 * x * toward, TT + 0.016 * hop(t, T.days[0] + 0.11 * (i + 0.5), 0.22) + 0.03 * toward + 0.012 * hop(t, T.labSign[0] + 0.05 * i, 0.3), z - 0.08 * toward);
    p.rotation.y = faceTo(x, z, 0, 0) + (out > 0.01 ? Math.sign(x) * 1.2 * out : 0); });

  // --- TO BE CONTINUED… ribbon across the front of the set
  { const a = ramp(t, T.ribbon[0], T.ribbon[1], E.out), b = ramp(t, T.ribbon[2], T.ribbon[2] + 0.3, E.in); ribbon.visible = a > 0 && b < 1 && live > 0;
    if (ribbon.visible) { ribbon.position.set(0.7 * (1 - a) - 0.7 * b, TT + 0.15 + 0.004 * Math.sin(t * 4), 0.2); ribbon.rotation.set(-0.12, 0, 0.02 * Math.sin(t * 2.5)); ribbon.scale.setScalar(1 + 0.04 * pulse(t, 16.65, 0.4)); } }

  // --- chip (camera space, under the subject): 1930s · 1933–1960 · the year count 1937 → 2009
  { let s = 0, label = "";
    for (const [w, f] of [[T.chip1930, () => "1930s"], [T.chip1933, () => "1933–1960"], [T.chipYear, () => String(Math.round(lerp(YEARS[0], YEARS[2], ramp(t, ...T.count, E.lin))))]]) {
      const v = E.outBack(ramp(t, w[0] - 0.05, w[0] + 0.22)) * (1 - E.in(ramp(t, w[1] - 0.25, w[1]))); if (v > s) { s = v; label = f(); } }
    if (s > 0.002) drawChip(label); show(chip, s * (1 + 0.1 * pulse(t, T.chipYear[0] + 0.25, 0.35))); if (chip.visible) { chip.position.copy(camAt(540, 1690, 1.0)).sub(stage.position); face(chip); } }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  { const el = $("lCount"), n = named(t), done = t >= T.dozen; const s = done ? "24+ TIMES" : "×" + Math.max(1, n); if (el.textContent !== s) el.textContent = s; el.classList.toggle("sm", done); }
  const lab = (id, w, y = LAB_Y) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lCount", T.labCount); lab("l72", T.lab72); lab("lSoap", T.labSoap); lab("lBack", T.labBack); lab("lSign", T.labSign);
  if (!THUMB && t >= T.labCount[0] && t < T.labCount[1]) $("lCount").style.transform += ` scale(${1 + 0.06 * pulse(t, NAME_TIMES[Math.max(0, named(t) - 1)], 0.12)})`;
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
