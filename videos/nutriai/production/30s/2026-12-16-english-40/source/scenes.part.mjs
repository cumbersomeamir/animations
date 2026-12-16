// ---------------- frame-0 candidates (turquoise lagoon stage): A = a worried banana slice in a coral bowl with a fork about to press it, "MASHING / ADDS kcal?";
// B = a bowl of slices and a bowl of mash on two scales, both 118 g, "SLICED OR / MASHED?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1300, 60, 540, 1200, 1450); bg.addColorStop(0, '#8FF5E6'); bg.addColorStop(0.3, '#2BB6AE'); bg.addColorStop(0.66, '#0B5A60'); bg.addColorStop(1, '#04252A'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1300); g.rotate(ph * 0.002); g.fillStyle = 'rgba(210,255,248,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 12; i++) { const q = rng(990 + i), y = ((q() * 1500 - ph * (0.8 + q() * 1.2)) % 1500 + 1500) % 1500 + 450; softGlow(g, 60 + q() * 960 + Math.sin(ph * 0.03 + i) * 20, y, 8 + q() * 16, '200,255,245', 0.35); }
  const vg = g.createLinearGradient(0, 250, 0, 1000); vg.addColorStop(0, 'rgba(2,24,28,0.74)'); vg.addColorStop(1, 'rgba(2,24,28,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1300); /* darker field behind the headline */
  g.fillStyle = '#06373B'; g.beginPath(); g.ellipse(540, 1790, 880, 230, 0, 0, 7); g.fill();
}
const BW0 = { x: 540, y: 1330, w: 840 }, HC = { x: 540, y: 1205, r: 205 }, FK = { x: 680, y: 1040 };
const press = (f, a) => eo(seg(f, a, a + 5)) * (1 - seg(f, a + 8, a + 16));
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, BW0.x, BW0.y - 60, 600, '170,255,240', 0.35);
  const p1 = press(ph, E.mashing), p2 = press(ph, E.mashing + 18), p = Math.max(p1, p2), morph = seg(ph, E.mashing + 22, E.mashing + 29);
  const happy = seg(ph, E.mashing + 34, E.mashing + 50), hop = Math.sin(Math.PI * seg(ph, E.no, E.no + 14)) * 46, flat = 0.08 * seg(ph, E.mashing + 5, E.mashing + 9);
  dishBack(g, BW0.x, BW0.y, BW0.w);
  slicePile(g, BW0.x, BW0.y + 84, 330, 6, ph, { r: 64, seed: 31 });
  if (morph < 1) coin(g, HC.x, HC.y, HC.r, { a: 1 - morph, seed: 2, squish: [1 + 0.2 * p + flat, 1 - 0.34 * p - flat], face: { look: [0.55, -0.9], blink: p > 0.3 ? 1 : (still ? 0 : blinkAt(f, 61, 20)), mood: -0.7 }, arms: [0.92 + 0.08 * Math.sin(ph * 0.5), 0.92 + 0.08 * Math.cos(ph * 0.45)] });
  if (morph > 0) { const m = back(morph); mashBlob(g, HC.x, HC.y + 0.82 * HC.r - hop, 470, { a: morph, h: lerp(0.35, 1, m), seed: 7, wob: ph * 0.08, face: { look: [0.1 * Math.sin(ph * 0.05), -0.4], blink: blinkAt(ph, 73, 30), mood: lerp(-0.4, 0.95, happy) }, arms: [lerp(0.2, 0.95, happy) + 0.1 * Math.sin(ph * 0.4), lerp(0.2, 0.8, happy) + 0.1 * Math.cos(ph * 0.35)] }); }
  splat(g, HC.x, HC.y, seg(ph, E.mashing + 4, E.mashing + 24), 7, 260, 5); splat(g, HC.x, HC.y + 20, seg(ph, E.mashing + 22, E.mashing + 44), 10, 330, 9);
  burstFX(g, HC.x, HC.y + 40, seg(ph, E.mashing + 22, E.mashing + 36), 40, 260, 14, '255,246,200');
  dishFront(g, BW0.x, BW0.y, BW0.w);
  const fo = seg(ph, E.mashing + 36, E.mashing + 48), fs = 1 - 0.3 * fo; /* the fork fades and shrinks in place */
  g.save(); g.translate(FK.x, FK.y); g.scale(fs, fs); g.translate(-FK.x, -FK.y); fork(g, FK.x - 70 * p, FK.y + 140 * p + 6 * Math.sin(ph * 0.4), 330, 0.95, 1 - fo); g.restore();
}
const SCB = { l: 300, r: 780, top: 1270, w: 340 }, RIMB = SCB.top - 99;
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1250, 560, '170,255,240', 0.3);
  drawScale(g, SCB.l, SCB.top, SCB.w, null, null, 0, true); scaleText(g, SCB.l, SCB.top, SCB.w, '118 g');
  drawScale(g, SCB.r, SCB.top, SCB.w, null, null, 0, true); scaleText(g, SCB.r, SCB.top, SCB.w, '118 g');
  dishBack(g, SCB.l, RIMB, 300); slicePile(g, SCB.l, RIMB + 30, 150, 6, ph, { r: 40, seed: 41, faces: [3, 5], mood: 0.7 }); dishFront(g, SCB.l, RIMB, 300, false);
  dishBack(g, SCB.r, RIMB, 300); mashBlob(g, SCB.r, RIMB + 30, 220, { h: 0.75, noShadow: true, seed: 12, wob: ph * 0.08, face: { look: [-0.5, -0.3], blink: still ? 0 : blinkAt(f, 79), mood: 0.8 }, arms: [0.85, 0.4] }); dishFront(g, SCB.r, RIMB, 300, false);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['MASHING', 'ADDS kcal?'] : ['SLICED OR', 'MASHED?'], A = which === 'A';
  const px = big ? (A ? [184, 176] : [170, 184]) : (A ? [150, 144] : [140, 150]), ys = big ? (A ? [634, 822] : [624, 812]) : (A ? [614, 792] : [604, 784]), cx = big ? 530 : 540, mw = big ? 790 : 720;
  label(g, l1, cx, ys[0], px[0], WHITE, a, -0.03, mw); label(g, l2, cx, ys[1], px[1], YELLOW, a, -0.03, mw);
}

const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  const out = 1 - seg(f, E.whipAB - 4, E.whipAB + 2); /* drawn lower: the hook camera pushes in */
  label(g, 'GRAM FOR GRAM', 540, 760, 96, WHITE, seg(f, E.gram, E.gram + 8) * out, -0.03, 630);
  kinetic(g, 'NO CHANGE', 540, 900, 130, YELLOW, seg(f, E.no, E.no + 8) * out, f, E.no, -0.03, 630);
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-1600, 0, bounce(t)), squash(t)]; };
const count = (f, a, b, v) => Math.round(v * eo(seg(f, a, b)));
const GS = 1.22, toS = (x, y) => [540 + (x - 540) * GS, 1340 + (y - 1340) * GS];

// ---------------- B: USDA: one medium banana (118 g) sliced, one mashed: ≈ 105 kcal either way
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#F1FFFB', '#1C9D98', f, 301, 540, 1000, cam); counter(g, 1440, '#BFEDE6');
  const endA = 1 - seg(f, E.whipBC - 2, E.whipBC + 6), hi = seg(f, E.k105, E.k105 + 6);
  g.save(); g.translate(540, 1340); g.scale(GS, GS); g.translate(-540, -1340); /* props enlarged about the counter */
  drawScale(g, SCB.l, SCB.top, SCB.w, null, jit, hi, true); scaleText(g, SCB.l, SCB.top, SCB.w, `${count(f, E.sliced + 4, E.sliced + 26, 118)} g`);
  drawScale(g, SCB.r, SCB.top, SCB.w, null, jit, hi, true); scaleText(g, SCB.r, SCB.top, SCB.w, `${count(f, E.mashed + 4, E.mashed + 22, 118)} g`);
  [[SCB.l, E.land1, 0], [SCB.r, E.land2, 1]].forEach(([x, ev, side]) => {
    const [dy, [sx, sy]] = landY(f, ev); g.save(); g.translate(x, SCB.top + dy); g.scale(sx, sy); g.translate(-x, -SCB.top);
    dishBack(g, x, RIMB, 300);
    if (side === 0) slicePile(g, x, RIMB + 30, 150, 6, f, { r: 44, seed: 41, faces: [3, 5], mood: 0.7, drop: (k) => { const t = seg(f, E.sliced + 3 + k * 1.6, E.sliced + 13 + k * 1.6); return t <= 0 ? -1 : (1 - eo(t)) * 220; } });
    else if (f >= E.mashed + 3) { const m = back(seg(f, E.mashed + 3, E.mashed + 15)), ok = seg(f, E.mashed + 12, E.mashed + 20);
      mashBlob(g, x, RIMB + 30, 240, { h: lerp(0.25, 0.8, m), noShadow: true, seed: 12, wob: f * 0.08, face: { look: [-0.5 * ok, -0.3], blink: ok < 1 ? 1 - ok : blinkAt(f, 79), mood: 0.8 * ok }, arms: [0.3 + 0.55 * ok + 0.1 * Math.sin(f * 0.3) * ok, 0.4] }); }
    dishFront(g, x, RIMB, 300, false); g.restore(); });
  g.restore();
  // two medium bananas drop in above the bowls: the left one pops into slices, the right one is squashed into mash
  const [lx] = toS(SCB.l, 0), [rx] = toS(SCB.r, 0), hy = 940, inB = (k) => bounce(seg(f, E.one - 6 + k * 4, E.one + 8 + k * 4));
  if (f < E.sliced + 4) banana(g, lx, lerp(-200, hy, inB(0)) + Math.sin(f * 0.15) * 6, 300, 0.12, { a: 1 - seg(f, E.sliced, E.sliced + 4), face: { look: [0, 0.8], blink: blinkAt(f, 57), mood: 0.8 } });
  if (f < E.mashed + 4) { const sq = seg(f, E.mashed - 4, E.mashed + 1); g.save(); g.translate(rx, hy + 40); g.scale(1 + 0.3 * sq, 1 - 0.55 * sq); g.translate(-rx, -(hy + 40));
    banana(g, rx, lerp(-200, hy, inB(1)) + 130 * sq * sq + Math.sin(f * 0.15 + 1) * 6, 300, -0.12, { a: 1 - seg(f, E.mashed + 1, E.mashed + 4), face: { look: [0, 0.8], blink: sq > 0.2 ? 1 : blinkAt(f, 63), mood: sq > 0.2 ? -0.5 : 0.8 } }); g.restore(); }
  burstFX(g, lx, hy, seg(f, E.sliced, E.sliced + 14), 20, 150, 12, '255,240,180'); splat(g, rx, 1110, seg(f, E.mashed + 2, E.mashed + 20), 8, 200, 17);
  chip(g, 300, 1010, 'SLICED', '#B8860B', seg(f, E.sliced + 4, E.sliced + 12) * endA, 54); chip(g, 765, 1010, 'MASHED', '#B8860B', seg(f, E.mashed + 4, E.mashed + 12) * endA, 54);
  label(g, '=', 540, 1215, 120, WHITE, seg(f, E.k105 + 4, E.k105 + 12) * endA, 0, 120);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.one - 6, E.one)), -0.02, 720);
  label(g, '1 MEDIUM BANANA', 540, 650, 110, WHITE, seg(f, E.one, E.one + 8) * (1 - seg(f, E.k105 - 6, E.k105)), -0.02, 700);
  kinetic(g, '≈ 105 kcal', 540, 658, 170, YELLOW, seg(f, E.k105, E.k105 + 8) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.k105, -0.03, 680);
  label(g, 'EITHER WAY', 540, 800, 72, WHITE, seg(f, E.k105 + 6, E.k105 + 14) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), 0, 600);
}

// ---------------- C: texture changes (the fork mashes one bowl), nutrients don't: sugar 14 g, fibre 3.1 g, potassium 422 mg per medium banana either way
const TB = { l: 280, r: 800, y: 1300, w: 470 }, FK2 = { x: 850, y: 1080 };
const ROWS = [['SUGAR', '14 g', 'sugar', 890], ['FIBRE', '3.1 g', 'fibre', 1000], ['POTASSIUM', '422 mg', 'potas', 1110]];
function sceneTex(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1250, 560, '170,255,240', 0.25);
  const endA = 1 - seg(f, E.whipCD - 2, E.whipCD + 6), p = Math.max(press(f, E.mash), press(f, E.mash + 14)), morph = seg(f, E.mash + 18, E.mash + 25), same = seg(f, E.not, E.not + 10);
  dishBack(g, TB.l, TB.y, TB.w); slicePile(g, TB.l, TB.y + 46, 235, 6, f, { r: 60, seed: 51, faces: [3, 5], mood: 0.4 + 0.5 * same }); dishFront(g, TB.l, TB.y, TB.w);
  dishBack(g, TB.r, TB.y, TB.w);
  if (morph < 1) { g.save(); g.translate(TB.r, TB.y + 70); g.scale(1 + 0.15 * p, 1 - 0.3 * p); g.translate(-TB.r, -(TB.y + 70)); slicePile(g, TB.r, TB.y + 46, 235, 6, f, { r: 60, seed: 52, a: 1 - morph, faces: [5], mood: -0.5 }); g.restore(); }
  if (morph > 0) { const m = back(morph), ok = seg(f, E.mash + 30, E.mash + 40); mashBlob(g, TB.r, TB.y + 70, 370, { a: morph, h: lerp(0.3, 0.72, m), noShadow: true, seed: 14, wob: f * 0.08, face: { look: [-0.3, -0.5 + 0.2 * Math.sin(f * 0.07)], blink: blinkAt(f, 83, 10), mood: lerp(-0.3, 0.9, Math.max(ok * 0.6, same)) }, arms: [0.3 + 0.6 * same + 0.1 * Math.sin(f * 0.3), 0.3 + 0.5 * ok] }); }
  splat(g, TB.r, TB.y - 20, seg(f, E.mash + 4, E.mash + 22), 7, 220, 23); splat(g, TB.r, TB.y - 10, seg(f, E.mash + 18, E.mash + 38), 9, 280, 29);
  dishFront(g, TB.r, TB.y, TB.w);
  const fo = seg(f, E.mash + 30, E.mash + 42), fs = 1 - 0.3 * fo;
  g.save(); g.translate(FK2.x, FK2.y); g.scale(fs, fs); g.translate(-FK2.x, -FK2.y); fork(g, FK2.x - 30 * p, FK2.y + 180 * p, 330, 0.55, 1 - fo); g.restore();
  // identical values per medium banana, row by row
  ROWS.forEach(([nm, v, ev, y], i) => { const a = seg(f, E[ev], E[ev] + 8) * endA; if (a <= 0) return;
    chip(g, 540, y, `${nm}  ${v}`, '#9A6B00', a, 60); ringPulse(g, 540, y - 14, seg(f, E[ev] + 2, E[ev] + 20), 60, 420, '190,255,240'); });
  label(g, '=', 540, 1225, 130, WHITE, same * endA, 0, 140); /* same values in both bowls */
  kinetic(g, 'SQUISH!', 640, 860, 110, YELLOW, seg(f, E.mash + 2, E.mash + 8) * (1 - seg(f, E.texture - 8, E.texture - 2)), f, E.mash + 2, -0.08, 380);
  label(g, 'TEXTURE', 540, 650, 150, WHITE, seg(f, E.texture, E.texture + 8) * (1 - seg(f, E.not - 6, E.not)), -0.03 + 0.03 * Math.sin(f * 0.2), 720);
  kinetic(g, 'SAME INSIDE', 540, 655, 140, YELLOW, same * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.not, -0.03, 720);
}

// ---------------- D: one cup: slices leave air gaps (150 g, ≈ 1.3 bananas, ≈ 135 kcal); mash packs in (225 g, ≈ 1.9 bananas, ≈ 200 kcal)
const GS3 = 1.15, CW = 230, CH = 220, CB = SCB.top - CW * 0.14;
const CL = 310, CR = 770, toS3 = (x, y) => [540 + (x - 540) * GS3, 1340 + (y - 1340) * GS3];
function sceneCups(g, f, jit, cam) {
  bgScene(g, '#F4FBFF', '#4FAEE0', f, 351, 540, 1000, cam); counter(g, 1440, '#D6EDF8');
  const endA = 1 - seg(f, E.whipDE - 2, E.whipDE + 6), hiR = seg(f, E.half, E.half + 6), lvl = eo(seg(f, E.mash2, E.mash2 + 16));
  g.save(); g.translate(540, 1340); g.scale(GS3, GS3); g.translate(-540, -1340);
  drawScale(g, CL, SCB.top, SCB.w, null, jit, 0, true); scaleText(g, CL, SCB.top, SCB.w, `${count(f, E.cup + 2, E.cup + 28, 150)} g`);
  drawScale(g, CR, SCB.top, SCB.w, null, jit, hiR, true); scaleText(g, CR, SCB.top, SCB.w, `${count(f, E.mash2 + 2, E.mash2 + 22, 225)} g`);
  cupBack(g, CL, CB, CW, CH); cupSlices(g, CL, CB, CW, CH, f, seg(f, E.cup, E.cup + 26), [1, 9, 13]); cupFront(g, CL, CB, CW, CH);
  cupBack(g, CR, CB, CW, CH);
  const ok = seg(f, E.mash2 + 16, E.mash2 + 24);
  cupMash(g, CR, CB, CW, CH, f, lvl, lvl > 0.7 ? { look: [-0.3, -0.3 + 0.2 * Math.sin(f * 0.06)], blink: ok < 1 ? 1 - ok : blinkAt(f, 77), mood: 0.4 + 0.5 * hiR } : null);
  cupFront(g, CR, CB, CW, CH);
  // a dollop of mash drops into the right cup
  if (f >= E.mash2 - 8 && f < E.mash2 + 4) { const t = seg(f, E.mash2 - 8, E.mash2 + 2); mashBlob(g, CR, lerp(CB - CH - 260, CB - CH + 40, t * t), 170, { h: 0.8, noShadow: true, seed: 15, a: 1 - seg(f, E.mash2 + 1, E.mash2 + 4) }); }
  g.restore();
  const [lx] = toS3(CL, 0), [rx] = toS3(CR, 0), cx2 = (x) => x < 540 ? 310 : 740;
  bananaChip(g, cx2(lx), 880, '≈ 1.3', seg(f, E.banana2 - 12, E.banana2 - 4) * (1 - seg(f, E.k135 - 4, E.k135)), 56);
  bananaChip(g, cx2(rx), 880, '≈ 1.9', seg(f, E.banana2 - 6, E.banana2 + 2) * (1 - seg(f, E.k200 - 4, E.k200)), 56);
  chip(g, cx2(rx), 880, '≈ 200 kcal', '#D8342A', seg(f, E.k200, E.k200 + 8) * endA, 54); chip(g, cx2(lx), 880, '≈ 135 kcal', INK, seg(f, E.k135, E.k135 + 8) * endA, 54);
  label(g, '1 CUP EACH', 540, 650, 140, WHITE, seg(f, E.cup, E.cup + 8) * (1 - seg(f, E.half - 6, E.half)), -0.02, 720);
  kinetic(g, '×1.5', 540, 668, 190, YELLOW, seg(f, E.half, E.half + 8) * (1 - seg(f, E.k200 - 8, E.k200 - 2)), f, E.half, -0.04, 600);
  label(g, 'MORE BANANA', 540, 790, 72, WHITE, seg(f, E.banana2 - 12, E.banana2 - 4) * (1 - seg(f, E.k200 - 8, E.k200 - 2)), 0, 600);
  label(g, 'PER CUP', 540, 650, 150, WHITE, seg(f, E.k200, E.k200 + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), -0.02, 720);
}

// ---------------- E: payoff: weigh it (the cup of mash reads 225 g) or log the USDA cup measure that matches the texture
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1300, 560, '170,255,240', 0.3);
  const top = 1230, sw = 400, base = top - CW * 0.14, ck = seg(f, E.texture2, E.texture2 + 8), [dy, [sx, sy]] = landY(f, E.weigh), PS = 1.1, landed = f >= E.weigh + 1;
  g.save(); g.translate(540, top); g.scale(PS, PS); g.translate(-540, -top); g.translate(540, top + dy); g.scale(sx, sy); g.translate(-540, -top);
  drawScale(g, 540, top, sw, null, jit, ck, true); if (landed) scaleText(g, 540, top, sw, '225 g'); /* the readout lights up on landing */
  cupBack(g, 540, base, CW, CH); cupMash(g, 540, base, CW, CH, f, 1, { look: [-0.4 + 0.2 * Math.sin(f * 0.05), -0.5], blink: blinkAt(f, 71), mood: 0.4 + 0.55 * ck }); cupFront(g, 540, base, CW, CH, { mark: landed });
  g.restore();
  const wave = Math.sin(f * 0.35);
  coin(g, 165, 1320, 96, { seed: 4, face: { look: [0.6, -0.4], blink: blinkAt(f, 67, 12), mood: 0.5 + 0.4 * ck }, arms: [0.3, 0.6 + 0.3 * wave] });
  coin(g, 915, 1340, 84, { seed: 8, face: { look: [-0.6, -0.4], blink: blinkAt(f, 89, 40), mood: 0.5 + 0.4 * ck }, arms: [0.5 + 0.4 * ck, 0.3] });
  chip(g, 540, 770, '1 CUP SLICED = 150 g', INK, seg(f, E.log, E.log + 8) * (1 - 0.6 * ck), 52);
  chip(g, 540, 870, '1 CUP MASHED = 225 g', ck > 0 ? mix('#16201A', '#1F8A4C', ck) : INK, seg(f, E.cupP, E.cupP + 8), 52);
  label(g, '✓', 180, 898, 84, '#3BD16F', ck, 0, 120); /* a tick box in front of the matching measure */
  label(g, 'WEIGH IT', 540, 650, 150, WHITE, seg(f, E.weigh, E.weigh + 8) * (1 - seg(f, E.log - 6, E.log)), -0.02, 720);
  kinetic(g, 'OR LOG THE CUP', 540, 650, 120, YELLOW, seg(f, E.log, E.log + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.log, -0.02, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const p = eio(seg(f, E.hw0 + 4, E.gram + 6)); z *= 1 + 0.06 * p; cy += 60 * p; }
  const kicks = [E.no, E.k105, E.texture, E.half, E.k200, E.k135, E.texture2].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.land1 + 1, 8), shake(f, E.land2 + 1, 6), shake(f, E.weigh + 1, 6)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: a turquoise square wipe; a banana slice and a mash blob high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#8FF5E6'); gr.addColorStop(0.45, '#1FA39C'); gr.addColorStop(1, '#04252A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(210,255,248,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.hi5 - 10, E.hi5) * (1 - seg(f, E.hi5 + 16, E.hi5 + 26)), my = lerp(1780, 1040, pop);
  coin(g, lerp(300, 350, hi5), my + Math.sin(f * 0.13) * 8, 150, { seed: 61, face: { look: [0.6, -0.2], mood: 1, blink: blinkAt(f, 89) }, arms: [0.2, 0.6 + 0.5 * hi5] });
  mashBlob(g, lerp(780, 730, hi5), my + 123 + Math.sin(f * 0.13 + 1) * 8, 300, { seed: 62, h: 0.85, wob: f * 0.08, face: { look: [-0.6, -0.2], mood: 1, blink: blinkAt(f, 97) }, arms: [0.6 + 0.5 * hi5, 0.2] });
  if (hi5 > 0.9) burstFX(g, 540, my - 60, seg(f, E.hi5, E.hi5 + 14), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', 'rgba(255,255,255,0.0)', 'left', 0, 'cta-shine'); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(cx - R0, cy - 90, ww + 2 * R0 + gap + 20, 180); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, zoom-dive into the mash bowl, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, sceneTex, sceneCups, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive', x: toS(SCB.r, 0)[0], y: 1150, col: '#FFF3C8' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.whipDE, d: 12, type: 'whip' }];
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
