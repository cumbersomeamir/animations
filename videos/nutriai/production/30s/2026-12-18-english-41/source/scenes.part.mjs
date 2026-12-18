// ---------------- frame-0 candidates (lime stage): A = a syrup-coated peach half lifting out of an open can of heavy syrup, "SAME PEACH / 3× kcal?";
// B = two glass bowls, a peach half in water and one in heavy syrup, "WATER / OR SYRUP?"
const PAL = ['#F6FFC4', '#BDE04E', '#5C8A12', '#18260A', '14,22,4', '#253A0A', '246,255,210']; /* lime stage: inner, mid, outer, edge, headline vignette, floor, rays/bokeh */
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1300, 60, 540, 1200, 1450); bg.addColorStop(0, PAL[0]); bg.addColorStop(0.3, PAL[1]); bg.addColorStop(0.66, PAL[2]); bg.addColorStop(1, PAL[3]); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1300); g.rotate(ph * 0.002); g.fillStyle = `rgba(${PAL[6]},0.05)`; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 12; i++) { const q = rng(4100 + i), y = ((q() * 1500 - ph * (0.8 + q() * 1.2)) % 1500 + 1500) % 1500 + 450; softGlow(g, 60 + q() * 960 + Math.sin(ph * 0.03 + i) * 20, y, 8 + q() * 16, PAL[6], 0.35); }
  const vg = g.createLinearGradient(0, 250, 0, 1000); vg.addColorStop(0, `rgba(${PAL[4]},0.74)`); vg.addColorStop(1, `rgba(${PAL[4]},0)`); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1300); /* darker field behind the headline */
  g.fillStyle = PAL[5]; g.beginPath(); g.ellipse(540, 1800, 880, 230, 0, 0, 7); g.fill();
}
const CAN0 = { x: 540, base: 1700, w: 560, h: 420 }, PK0 = { x: 540, y: 1010, r: 215 };
const STR = [[-0.62, 15, 0], [-0.18, 22, 1], [0.27, 13, 2], [0.6, 17, 3]];
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1250, 620, '255,214,120', 0.3);
  const lift = still ? 0 : 70 * eio(seg(f, E.it, E.liquid + 6)), bob = still ? 0 : 7 * Math.sin(ph * 0.08), py = PK0.y - lift + bob, d = PK0.r * 0.95;
  const sy = openCanBack(g, CAN0.x, CAN0.base, CAN0.w, CAN0.h, ph);
  const glow = seg(ph, E.liquid, E.liquid + 6) * (1 - seg(ph, E.whipAB - 8, E.whipAB)); if (glow > 0) softGlow(g, CAN0.x, sy, 320, '255,240,170', 0.7 * glow);
  ringPulse(g, CAN0.x, sy, seg(ph, E.liquid, E.liquid + 20), 30, 260, '255,246,200');
  STR.forEach(([u, w, k]) => { const x = PK0.x + u * PK0.r; syrupStrand(g, x, py + d * Math.sqrt(1 - u * u) - 8, sy + 6 + k * 4, w, ph + k * 20); });
  for (let k = 0; k < 3; k++) { const t = ((ph * 0.03 + k / 3) % 1), x = PK0.x + [-0.3, 0.3, -0.05][k] * PK0.r; syrupDrop(g, x + 30, lerp(py + d * 0.9, sy, t * t), 11, 1 - seg(t, 0.85, 1)); }
  const look = f < E.it || still ? [0.15 * Math.cos(ph * 0.05), -0.2] : [0.1, 0.9], down = seg(ph, E.it + 4, E.liquid + 2);
  peachHalf(g, PK0.x, py, PK0.r, { gloss: 1, ph, noShadow: true, face: { look, blink: still ? 0 : blinkAt(f, 67, 15), mood: -0.6 }, arms: [lerp(0.95, 0.05, down) + 0.05 * Math.sin(ph * 0.4), 0.95 + 0.05 * Math.cos(ph * 0.45)] });
  openCanFront(g, CAN0.x, CAN0.base, CAN0.w, CAN0.h, { col: '#C8352B' });
  cube(g, 185, 1735, 70); cube(g, 885, 1748, 62); cube(g, 250, 1790, 54);
}
const SCB = { l: 345, r: 735, top: 1311, w: 280 }, BW = 320, RIMB = SCB.top - 121;
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1280, 600, '255,214,120', 0.25);
  const BX = [285, 795], BY = 1300, BWW = 480;
  softShadow(g, BX[0], BY + bowlD(BWW) + 12, BWW * 0.34, 16, 0.3); softShadow(g, BX[1], BY + bowlD(BWW) + 12, BWW * 0.34, 16, 0.3);
  bowlPeach(g, BX[0], BY, BWW, LIQ.water, { face: { look: [0.4, -0.3], blink: still ? 0 : blinkAt(f, 71), mood: 0.7 }, arms: [0.3, 0.6] });
  bowlPeach(g, BX[1], BY, BWW, LIQ.syrup, { gloss: 1, ph, face: { look: [-0.4, -0.3], blink: still ? 0 : blinkAt(f, 79), mood: -0.6 }, arms: [0.9, 0.9] });
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['SAME PEACH', '3× kcal?'] : ['WATER', 'OR SYRUP?'], A = which === 'A';
  const px = big ? (A ? [172, 196] : [184, 176]) : (A ? [140, 160] : [150, 144]), ys = big ? (A ? [624, 830] : [634, 822]) : (A ? [604, 796] : [614, 792]), cx = big ? 530 : 540, mw = big ? 800 : 720;
  label(g, l1, cx, ys[0], px[0], WHITE, a, -0.03, mw); label(g, l2, cx, ys[1], px[1], YELLOW, a, -0.03, mw);
}

const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  const out = 1 - seg(f, E.whipAB - 4, E.whipAB + 2); /* drawn lower: the hook camera pushes in */
  kinetic(g, 'THE LIQUID', 540, 820, 130, YELLOW, seg(f, E.liquid, E.liquid + 8) * out, f, E.liquid, -0.03, 640);
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-1600, 0, bounce(t)), squash(t)]; };
const count = (f, a, b, v) => Math.round(v * eo(seg(f, a, b)));
const GS = 1.4, toS = (x, y) => [540 + (x - 540) * GS, 1440 + (y - 1440) * GS];

// ---------------- B: USDA: one canned half with its liquid (98 g): ≈ 24 kcal in water, ≈ 73 kcal in heavy syrup (×3)
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#FBFFEF', '#86B43A', f, 411, 540, 1000, cam); counter(g, 1440, '#E4F0C6');
  const endA = 1 - seg(f, E.whipBC - 2, E.whipBC + 6), wow = seg(f, E.k73, E.k73 + 6);
  g.save(); g.translate(540, 1440); g.scale(GS, GS); g.translate(-540, -1440); /* props enlarged about the counter line */
  drawScale(g, SCB.l, SCB.top, SCB.w, null, jit, seg(f, E.k24, E.k24 + 6) * (1 - wow), true); scaleText(g, SCB.l, SCB.top, SCB.w, `${count(f, E.land1 + 2, E.land1 + 22, 98)} g`);
  drawScale(g, SCB.r, SCB.top, SCB.w, null, jit, wow, true); scaleText(g, SCB.r, SCB.top, SCB.w, `${count(f, E.land2 + 2, E.land2 + 22, 98)} g`);
  [[SCB.l, E.land1, 0], [SCB.r, E.land2, 1]].forEach(([x, ev, side]) => {
    const [dy, [sx, sy]] = landY(f, ev); if (dy < -1500) return; g.save(); g.translate(x, SCB.top + dy); g.scale(sx, sy); g.translate(-x, -SCB.top);
    if (side === 0) bowlPeach(g, x, RIMB, BW, LIQ.water, { face: { look: [0.5 * Math.sin(f * 0.04), -0.4], blink: blinkAt(f, 71, 5), mood: 0.6 + 0.3 * seg(f, E.k24, E.k24 + 8) }, arms: [0.3 + 0.1 * Math.sin(f * 0.2), 0.35 + 0.5 * seg(f, E.k24, E.k24 + 8)] });
    else bowlPeach(g, x, RIMB, BW, LIQ.syrup, { gloss: 1, ph: f, face: { look: [-0.4 * (1 - wow), -0.4], blink: blinkAt(f, 79, 9), mood: lerp(0.4, -0.7, wow) }, arms: [lerp(0.3, 0.95, wow), lerp(0.3, 0.95, wow)] });
    g.restore(); });
  g.restore();
  chip(g, 300, 905, 'WATER', '#2B6FC4', seg(f, E.water, E.water + 8) * endA, 54); chip(g, 735, 905, 'HEAVY SYRUP', '#C25E00', seg(f, E.heavy, E.heavy + 8) * endA, 44);
  kinetic(g, '≈ 24 kcal', 320, 790, 96, WHITE, seg(f, E.k24, E.k24 + 8) * endA, f, E.k24, -0.03, 320);
  kinetic(g, '≈ 73 kcal', 740, 790, 96, YELLOW, seg(f, E.k73, E.k73 + 8) * endA, f, E.k73, -0.03, 320);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.one - 6, E.one)), -0.02, 720);
  label(g, '1 HALF + ITS LIQUID', 540, 650, 104, WHITE, seg(f, E.one, E.one + 8) * (1 - seg(f, E.water - 6, E.water)), -0.02, 720);
  kinetic(g, '×3', 540, 680, 190, YELLOW, seg(f, E.x3, E.x3 + 8) * endA, f, E.x3, -0.04, 400);
}

// ---------------- C: drain the syrup (≈ 20 kcal pours off), but the drained half (73 g) soaked up sugar: still ≈ 53 kcal
const SV = { x: 540, y: 960, w: 400 }, TU = { x: 540, base: 1430, w: 230, h: 270 }, SC2 = { x: 420, top: 1276, w: 360 }, PR2 = 130, GD = 1.2;
function sceneDrain(g, f, jit, cam) {
  bgScene(g, '#FFFBEC', '#97BE46', f, 421, 540, 1000, cam); counter(g, 1440, '#EBF3D0');
  const endA = 1 - seg(f, E.whipCD - 2, E.whipCD + 6), pour = seg(f, E.pour - 2, E.pour + 50), sOut = seg(f, E.land3 - 16, E.land3 - 4), mv = eio(seg(f, E.land3 - 16, E.land3));
  g.save(); g.translate(540, 1440); g.scale(GD, GD); g.translate(-540, -1440); /* props enlarged about the counter line */
  const tx = lerp(TU.x, 790, mv), ts = lerp(1, 0.72, mv), lvlT = 0.55 * eo(pour), soak = seg(f, E.soaked + 6, E.soaked + 36), happy = seg(f, E.k53, E.k53 + 10);
  // scale (part 2) under everything
  const sA = seg(f, E.land3 - 12, E.land3 - 4); if (sA > 0) { g.save(); g.globalAlpha *= sA; drawScale(g, SC2.x, SC2.top, SC2.w, null, jit, seg(f, E.k53, E.k53 + 6), true); scaleText(g, SC2.x, SC2.top, SC2.w, `${count(f, E.land3 + 1, E.land3 + 20, 73)} g`); g.restore(); }
  // tumbler collecting the syrup; slides aside before the half lands
  g.save(); g.translate(tx, TU.base); g.scale(ts, ts); g.translate(-TU.x, -TU.base); tumbler(g, TU.x, TU.base, TU.w, TU.h, lvlT, LIQ.syrup, 1, f); g.restore();
  // stream from the strainer into the tumbler
  const sBot = SV.y + SV.w * 0.4 - 6, surf = lerp(TU.base, TU.base - TU.h, lvlT * 0.92);
  syrupStrand(g, SV.x + 6, sBot, surf, 30 * (1 - seg(f, E.k20 + 4, E.land3 - 18)) + 6, f, seg(f, E.pour - 2, E.pour + 6), (1 - seg(f, E.land3 - 20, E.land3 - 14)) * (f >= E.pour - 2 ? 1 : 0));
  // strainer with the syrupy half (part 1); fades and shrinks in place
  if (sOut < 1) { const k = 1 - 0.3 * sOut; g.save(); g.translate(SV.x, SV.y); g.scale(k, k); g.translate(-SV.x, -SV.y); sieveBack(g, SV.x, SV.y, SV.w, 1 - sOut);
    const pool = 0.5 * (1 - eo(pour)); if (pool > 0.02) { g.save(); g.globalAlpha *= 1 - sOut; g.beginPath(); g.ellipse(SV.x, SV.y, SV.w / 2 - 6, SV.w * 0.4 - 6, 0, 0, Math.PI); g.closePath(); g.clip(); g.fillStyle = LIQ.syrup.body; g.fillRect(SV.x - SV.w, SV.y + SV.w * 0.4 * (1 - pool), 2 * SV.w, SV.w); g.restore(); }
    g.restore(); }
  // the half: in the strainer, then hops down onto the scale
  const fl = seg(f, E.land3 - 14, E.land3), land = f >= E.land3, [lx, ly] = flight({ x: SV.x, y: SV.y - 14 }, { x: SC2.x, y: SC2.top - PR2 * 0.95 - 8 }, eio(fl), 40), sq = squash(seg(f, E.land3 - 10, E.land3 + 8));
  const r = lerp(SV.w * 0.3, PR2, eio(fl)), gl = 1 - 0.5 * seg(f, E.drain, E.pour + 40);
  const br = land ? 0.025 * Math.sin(f * 0.22) * seg(f, E.land3 + 8, E.land3 + 16) : 0; /* idle breathing on the hold */
  peachHalf(g, lx, ly, r, { gloss: gl, ph: f, soak, squish: land ? [sq[0] + br, sq[1] - br] : null, noShadow: !land, face: { look: land ? [0.6 * (1 - happy) * Math.sin(f * 0.1) + 0.3 * happy * Math.sin(f * 0.07), -0.5] : [0, 0.8], blink: blinkAt(f, 73, 22), mood: land ? lerp(-0.6, 0.3, happy) : -0.4 }, arms: [land ? 0.3 + 0.4 * happy + 0.12 * happy * Math.sin(f * 0.3) : 0.9, land ? 0.3 + 0.5 * soak + 0.1 * happy * Math.cos(f * 0.27) : 0.9] });
  if (sOut < 1) { const k = 1 - 0.3 * sOut; g.save(); g.translate(SV.x, SV.y); g.scale(k, k); g.translate(-SV.x, -SV.y); sieveFront(g, SV.x, SV.y, SV.w, 1 - sOut); g.restore(); }
  // sugar cubes fly into the half and dissolve
  const tgt = [SC2.x, SC2.top - PR2 * 1.1];
  [[120, 760, 0], [880, 700, 4], [160, 1010, 8], [900, 960, 12]].forEach(([x0, y0, dl], i) => { const t = seg(f, E.soaked + dl, E.soaked + dl + 16); if (t <= 0 || t >= 1) return; const [cx, cy] = flight({ x: x0, y: y0 }, { x: tgt[0], y: tgt[1] }, eio(t), 120); cube(g, cx, cy, 64 * (1 - 0.8 * t * t), 1 - seg(t, 0.8, 1)); });
  for (let i = 0; i < 4; i++) sparkle(g, tgt[0] + [-60, 50, -20, 70][i], tgt[1] + [-10, 20, 40, -30][i], 22, Math.sin(Math.PI * seg(f, E.soaked + 14 + i * 4, E.soaked + 30 + i * 4)));
  burstFX(g, tgt[0], tgt[1] + 40, seg(f, E.soaked + 22, E.soaked + 38), 30, 220, 12, '255,236,150');
  g.restore();
  chip(g, 540, 745, '≈ 73 kcal', '#C25E00', seg(f, E.drain + 2, E.drain + 10) * (1 - seg(f, E.k20 - 6, E.k20)), 50);
  chip(g, 800, 1110, '≈ 20 kcal', '#C25E00', seg(f, E.land3, E.land3 + 8) * endA, 40);
  label(g, 'DRAIN', 540, 650, 160, WHITE, seg(f, E.drain, E.drain + 8) * (1 - seg(f, E.and - 6, E.and)), -0.02, 720);
  label(g, 'POURED OFF', 540, 600, 96, WHITE, seg(f, E.and, E.and + 8) * (1 - seg(f, E.land3 - 16, E.land3 - 10)), -0.02, 720);
  kinetic(g, '≈ 20 kcal', 540, 760, 150, YELLOW, seg(f, E.k20, E.k20 + 8) * (1 - seg(f, E.land3 - 16, E.land3 - 10)), f, E.k20, -0.03, 720);
  label(g, 'SOAKED UP SUGAR', 540, 680, 120, WHITE, seg(f, E.soaked, E.soaked + 8) * (1 - seg(f, E.k53 - 8, E.k53 - 2)), -0.02, 680);
  label(g, 'STILL', 540, 600, 96, WHITE, seg(f, E.k53, E.k53 + 8) * endA, -0.02, 720);
  kinetic(g, '≈ 53 kcal', 540, 760, 150, YELLOW, seg(f, E.k53, E.k53 + 8) * endA, f, E.k53, -0.03, 720);
}

// ---------------- D: payoff: check the pack on the label; per half with its liquid: water ≈ 24, juice ≈ 43, light syrup ≈ 53, heavy syrup ≈ 73; log the match
const RW = [['WATER', '≈ 24', 23.52, '#A6D8FF', 'rW', 870], ['JUICE', '≈ 43', 43.12, '#FFD86E', 'rJ', 1005], ['LIGHT SYRUP', '≈ 53', 52.92, '#FFB957', 'rL', 1140], ['HEAVY SYRUP', '≈ 73', 72.52, '#F28C18', 'rH', 1275]];
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1200, 600, '255,214,120', 0.22);
  const [dy, [sx, sy]] = landY(f, E.check + 6), cOut = seg(f, E.rW - 8, E.rW + 2), cs = 1 - 0.3 * cOut, hl = seg(f, E.label, E.label + 6) * (1 - cOut), hi = seg(f, E.log, E.log + 10), tk = seg(f, E.match, E.match + 8);
  if (cOut < 1) { g.save(); g.translate(540, 1420); g.scale(cs, cs); g.translate(-540, -1420); g.translate(540, 1420 + dy); g.scale(sx, sy); g.translate(-540, -1420);
    if (hl > 0) softGlow(g, 540, 1290, 360, '255,240,140', 0.75 * hl);
    can(g, 540, 1420, 400, 470, { col: '#2F8F5B', lines: dy > -6 ? ['PEACH HALVES', 'IN HEAVY SYRUP'] : null, a: 1 - cOut }); /* label text stays hidden until the can lands */
    ringPulse(g, 540, 1290, seg(f, E.label + 2, E.label + 22), 60, 320, '255,240,140'); g.restore(); }
  RW.forEach(([nm, v, k, col, ev, y]) => ladderRow(g, y, nm, v, k / 72.52, col, seg(f, E[ev], E[ev] + 8), nm === 'HEAVY SYRUP' ? hi : 0, nm === 'HEAVY SYRUP' ? tk : 0));
  label(g, 'kcal PER HALF + LIQUID', 540, 772, 54, WHITE, seg(f, E.rW, E.rW + 8), 0, 760);
  const wave = Math.sin(f * 0.35);
  peachHalf(g, 190, 1485, 104, { face: { look: [0.6, -0.4], blink: blinkAt(f, 67, 12), mood: 0.5 + 0.4 * tk }, arms: [0.3, 0.5 + 0.4 * tk + 0.1 * wave] });
  peachHalf(g, 890, 1495, 96, { gloss: 1, ph: f, face: { look: [-0.6, -0.4], blink: blinkAt(f, 89, 40), mood: 0.5 + 0.4 * tk }, arms: [0.5 + 0.4 * tk, 0.3] });
  label(g, 'CHECK THE PACK', 540, 650, 130, WHITE, seg(f, E.check, E.check + 8) * (1 - seg(f, E.log - 6, E.log)), -0.02, 700);
  kinetic(g, 'LOG THE MATCH', 540, 650, 124, YELLOW, seg(f, E.log, E.log + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.log, -0.02, 680);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const p = eio(seg(f, E.hw0 + 4, E.liquid + 6)); z *= 1 + 0.06 * p; cy += 70 * p; }
  const kicks = [E.liquid, E.k24, E.k73, E.x3, E.k20, E.k53, E.match].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.land1 + 1, 8), shake(f, E.land2 + 1, 6), shake(f, E.land3 + 1, 6), shake(f, E.check + 7, 5)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: a lime square wipe; a water-pack half and a syrup-pack half high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#F6FFC4'); gr.addColorStop(0.45, '#86B828'); gr.addColorStop(1, '#18260A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(246,255,210,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.hi5 - 10, E.hi5) * (1 - seg(f, E.hi5 + 16, E.hi5 + 26)), my = lerp(1780, 1000, pop);
  peachHalf(g, lerp(310, 360, hi5), my + Math.sin(f * 0.13) * 8, 150, { face: { look: [0.6, -0.2], mood: 1, blink: blinkAt(f, 89) }, arms: [0.2, 0.6 + 0.5 * hi5] });
  peachHalf(g, lerp(770, 720, hi5), my + Math.sin(f * 0.13 + 1) * 8, 150, { gloss: 1, ph: f, face: { look: [-0.6, -0.2], mood: 1, blink: blinkAt(f, 97) }, arms: [0.6 + 0.5 * hi5, 0.2] });
  if (hi5 > 0.9) burstFX(g, 540, my - 20, seg(f, E.hi5, E.hi5 + 14), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', 'rgba(255,255,255,0.0)', 'left', 0, 'cta-shine'); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(cx - R0, cy - 90, ww + 2 * R0 + gap + 20, 180); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, zoom-dive into the syrup bowl, vertical whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, sceneDrain, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive', x: toS(SCB.r, 0)[0], y: 1150, col: '#FFC94A' }, { at: E.whipCD, d: 12, type: 'whipV' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) hookWords(ctx, f, 1 - seg(f, E.hw0, E.hw0 + 8)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 6; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b); ctx.lineTo(a, b + len * v); } else { ctx.moveTo(b, a); ctx.lineTo(b + len * v, a); } ctx.stroke(); } ctx.restore(); }
function draw(f) {
  FRAME = f; const jit = rng(1000 + Math.floor(f / 2) * 2);
  let cur = 0; TRANS.forEach((t, i) => { if (f >= t.at + t.d / 2) cur = i + 1; });
  const ti = TRANS.findIndex((t) => f >= t.at && f < t.at + t.d);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (ti < 0) paintScene(g, cur, f, jit);
  else {
    const t = TRANS[ti], p = (f - t.at) / t.d; paintScene(gA, ti, f, jit); paintScene(gB, ti + 1, f, jit);
    const e = eio(p), v = Math.sin(Math.PI * p), V = t.type === 'whipV'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    if (t.type === 'dive') {
      g.fillStyle = t.col; g.fillRect(0, 0, W, H);
      g.save(); g.translate(540, 1000); g.scale(lerp(0.75, 1, e), lerp(0.75, 1, e)); g.translate(-540, -1000); g.drawImage(offB, 0, 0); g.restore();
      g.save(); g.globalAlpha = 1 - e; g.translate(t.x, t.y); g.scale(lerp(1, 2.6, e), lerp(1, 2.6, e)); g.translate(-t.x, -t.y); g.drawImage(offA, 0, 0); g.restore(); g.globalAlpha = 1;
      softGlow(g, 540, 1000, 900 * v + 10, '255,255,255', 0.5 * v);
    } else {
      for (const [src, o0] of [[offA, -(V ? H : W) * e], [offB, (V ? H : W) * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, V ? 0 : o0, V ? o0 : 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, V ? 0 : o0 + k * 34 * v, V ? o0 + k * 34 * v : 0); } }
      g.globalAlpha = 1; speedLines(g, v, 900 + ti, V);
    }
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  drawCTA(g, f, rng(5000 + Math.floor(f / 2) * 2));
  g.setTransform(1, 0, 0, 1, 0, 0);
  captions(g, f);
}
function drawThumb(which = 'A') {
  FRAME = -1; g.setTransform(1, 0, 0, 1, 0, 0);
  if (which === 'A') heroA(g, 0, true); else heroB(g, 0, true);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  heroWords(g, 1, true, which);
}
