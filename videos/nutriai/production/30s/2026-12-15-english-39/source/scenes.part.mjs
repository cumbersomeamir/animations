// ---------------- frame-0 candidates (ember-charcoal stage): A = a shrunken patty sizzling in a cast-iron pan inside a dashed outline of its raw size, steam rising,
// fat drops sneaking off into the drippings, "BURGER / SHRANK?"; B = raw patty on a tray (113 g) vs cooked patty on a plate (83 g) on two scales, "¼ lb IN / 83 g OUT?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1300, 60, 540, 1200, 1450); bg.addColorStop(0, '#FFA05A'); bg.addColorStop(0.3, '#B5451F'); bg.addColorStop(0.66, '#3B160D'); bg.addColorStop(1, '#130807'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1300); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,214,170,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 12; i++) { const q = rng(990 + i), y = ((q() * 1500 - ph * (0.8 + q() * 1.2)) % 1500 + 1500) % 1500 + 450; softGlow(g, 60 + q() * 960 + Math.sin(ph * 0.03 + i) * 20, y, 8 + q() * 16, '255,170,90', 0.35); }
  const vg = g.createLinearGradient(0, 250, 0, 1000); vg.addColorStop(0, 'rgba(18,6,4,0.74)'); vg.addColorStop(1, 'rgba(18,6,4,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1300); /* darker field behind the headline */
  g.fillStyle = '#1E0C08'; g.beginPath(); g.ellipse(540, 1790, 880, 230, 0, 0, 7); g.fill();
}
const PAN0 = { x: 500, y: 1330, w: 860 }, PT0 = { x: 500, y: 1214, w: 430 }, GH0 = 560;
const blinkAt = (f, p, o = 0) => ((f + o) % p > p - 5 ? 1 : 0);
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, PAN0.x, PAN0.y + 140, 640, '255,130,50', 0.5);
  const q = still ? 0 : seg(f, E.quarter, E.quarter + 6) * (1 - seg(f, E.quarter + 22, E.quarter + 40)), plop = still ? 0 : seg(f, E.pan, E.pan + 16), wor = still ? 0 : seg(f, E.burger, E.burger + 8) * (1 - seg(f, E.burger + 30, E.burger + 50));
  skilletBack(g, PAN0.x, PAN0.y, PAN0.w, { pool: 0.6 + 0.12 * plop, f: ph });
  sizeGhost(g, PT0.x, PT0.y - 10, GH0, 0.9 + 0.1 * q, ph); softGlow(g, PT0.x, PT0.y - 40, GH0 * 0.7, '255,255,255', 0.22 * q);
  patty(g, PT0.x, PT0.y, PT0.w, { cook: 0.88, seed: 11, sizzle: 1, f: ph, face: { look: [-0.4 + 0.2 * wor, -0.8], blink: still ? 0 : blinkAt(f, 83, 20), mood: -0.7 - 0.2 * wor }, arms: [0.85 + 0.15 * Math.sin(ph * 0.35), 0.9 + 0.15 * Math.cos(ph * 0.3)] });
  // fat drops sneaking off into the drippings
  const drops = [0, 1, 2].map((k) => [((ph * 0.018 + k / 3 + 0.1) % 1), k % 2 ? 1 : -1]); /* the cover uses the f = 0 positions, so frame 0 = thumbnail below the headline */
  drops.forEach(([t, s], k) => { const x0 = PT0.x + s * (PT0.w * 0.42 - k * 30), y0 = PT0.y + 150 - k * 6, x1 = PT0.x + s * (PT0.w * 0.56 + k * 14), y1 = PAN0.y + 105 + k * 14, e = eio(t);
    fatDrop(g, lerp(x0, x1, e), lerp(y0, y1, e) - Math.sin(Math.PI * t) * 30, 30 - k * 3, { a: seg(t, 0, 0.1) * (1 - seg(t, 0.85, 1)), rot: s * 0.4 * (1 - e), face: { look: [s * 0.8, 0.2], mood: 0.6 } }); });
  // the plop on "pan": one drop falls into the pool
  if (!still && f >= E.into && f < E.pan + 18) { const t = seg(f, E.into, E.pan); fatDrop(g, PT0.x - 40, lerp(PT0.y + 60, PAN0.y + 140, t * t), 32, { a: 1 - seg(f, E.pan, E.pan + 3), face: { look: [0, 1], mood: 0.7 } }); ringPulse(g, PT0.x - 40, PAN0.y + 150, plop, 20, 120, '255,226,150'); }
  skilletFront(g, PAN0.x, PAN0.y, PAN0.w);
  // steam rising from the patty
  for (let k = 0; k < 5; k++) { const t = (ph * 0.011 + k / 5 + 0.1) % 1; steamPuff(g, PT0.x + (k - 2) * 70 + Math.sin(ph * 0.05 + k) * 18, PT0.y - 30 - t * 460, 52 + t * 70, 0.85 * Math.sin(Math.PI * Math.min(1, t * 1.3))); }
}
const SCB = { l: 300, r: 780, top: 1270, w: 340 };
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1250, 560, '255,200,140', 0.3);
  drawScale(g, SCB.l, SCB.top, SCB.w, null, null, 0, true); scaleText(g, SCB.l, SCB.top, SCB.w, '113 g');
  drawScale(g, SCB.r, SCB.top, SCB.w, null, null, 0.6, true); scaleText(g, SCB.r, SCB.top, SCB.w, '83 g');
  trayBack(g, SCB.l, SCB.top - 58, 310); patty(g, SCB.l, SCB.top - 118, 250, { cook: 0, seed: 5, noShadow: true, face: { look: [0.6, -0.3], mood: 0.8 }, arms: [0.3, 0.9] }); trayFront(g, SCB.l, SCB.top - 58, 310, 1, false);
  plate(g, SCB.r, SCB.top - 40, 300); sizeGhost(g, SCB.r, SCB.top - 96, 250, 0.9); patty(g, SCB.r, SCB.top - 88, 205, { cook: 1, seed: 6, noShadow: true, sizzle: 0.6, f: ph, face: { look: [-0.6, -0.4], mood: -0.6 }, arms: [0.9, 0.7] });
  steamPuff(g, SCB.r - 20, SCB.top - 260, 70, 0.7); steamPuff(g, SCB.r + 40, SCB.top - 360, 90, 0.5);
  arrowCurve(g, SCB.l + 120, SCB.top - 250, SCB.r - 120, SCB.top - 250, [0, -110], 1, YELLOW);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['BURGER', 'SHRANK?'] : ['¼ lb IN', '83 g OUT?'], A = which === 'A';
  const px = big ? (A ? [184, 200] : [160, 176]) : (A ? [150, 166] : [136, 150]), ys = big ? (A ? [634, 822] : [614, 794]) : (A ? [614, 792] : [600, 774]), cx = big ? 530 : 540, mw = big ? 790 : 720;
  label(g, l1, cx, ys[0], px[0], WHITE, a, -0.03, mw); label(g, l2, cx, ys[1], px[1], YELLOW, a, -0.03, mw);
}

const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  kinetic(g, 'INTO THE PAN!', 540, 730, 124, YELLOW, seg(f, E.into, E.into + 8) * (1 - seg(f, E.whipAB - 4, E.whipAB + 2)), f, E.into, -0.04, 630); /* drawn lower: the hook camera pushes in */
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-1600, 0, bounce(t)), squash(t)]; };
const count = (f, a, b, v) => Math.round(v * eo(seg(f, a, b)));

// ---------------- B: USDA, a quarter pound (113 g) raw -> an 83 g pan-broiled patty
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#FFF8EC', '#D9863A', f, 301, 540, 1000, cam); counter(g, 1440, '#F7DEC0');
  const endA = 1 - seg(f, E.whipBC - 2, E.whipBC + 6);
  g.save(); g.translate(540, 1340); g.scale(1.22, 1.22); g.translate(-540, -1340); /* props enlarged about the counter */
  drawScale(g, SCB.l, SCB.top, SCB.w, null, jit, seg(f, E.qlb, E.qlb + 6) * (1 - seg(f, E.hop, E.hop + 10)), true); scaleText(g, SCB.l, SCB.top, SCB.w, `${f >= E.hop + 4 ? 0 : count(f, E.trayLand + 2, E.trayLand + 22, 113)} g`);
  drawScale(g, SCB.r, SCB.top, SCB.w, null, jit, seg(f, E.k83, E.k83 + 6), true); scaleText(g, SCB.r, SCB.top, SCB.w, `${count(f, E.land2, E.k83, 83)} g`);
  // tray lands on the left scale with the raw patty
  const [dy, [sx, sy]] = landY(f, E.trayLand), wave = seg(f, E.raw, E.raw + 6) * (1 - seg(f, E.raw + 14, E.raw + 22));
  g.save(); g.translate(SCB.l, SCB.top + dy); g.scale(sx, sy); g.translate(-SCB.l, -SCB.top);
  trayBack(g, SCB.l, SCB.top - 58, 310);
  if (f < E.hop) patty(g, SCB.l, SCB.top - 118 - Math.sin(Math.PI * wave) * 16, 250, { cook: 0, seed: 5, noShadow: true, face: { look: [0.4, -0.5], blink: blinkAt(f, 91), mood: 0.8 }, arms: [0.3, 0.3 + 0.7 * wave + 0.15 * Math.sin(f * 0.6) * wave] });
  trayFront(g, SCB.l, SCB.top - 58, 310, seg(f, E.trayLand - 3, E.trayLand + 1), true); g.restore(); /* film + sticker appear as it lands */
  // the patty hops over, cooking and shrinking in mid-air, and lands on a plate on the right scale
  plate(g, SCB.r, SCB.top - 40, 300);
  if (f >= E.hop) { const t = seg(f, E.hop, E.land2), [x, y] = flight({ x: SCB.l, y: SCB.top - 118 }, { x: SCB.r, y: SCB.top - 88 }, eio(t), 300), [qx, qy] = squash(0.62 + 0.38 * seg(f, E.land2, E.land2 + 8)), ck = eio(seg(f, E.hop + 2, E.land2 - 2));
    if (t > 0.98) sizeGhost(g, SCB.r, SCB.top - 96, 250, seg(f, E.k83 + 4, E.k83 + 12) * endA, f);
    g.save(); g.translate(x, y + 60); g.scale(qx, qy); g.translate(-x, -(y + 60));
    patty(g, x, y, lerp(250, 205, ck), { cook: ck, seed: 5, noShadow: true, sizzle: Math.sin(Math.PI * t) + 0.4 * seg(f, E.land2, E.land2 + 10), f, face: { look: t < 1 ? [0.8, 0.2] : [-0.5, -0.4], blink: blinkAt(f, 79), mood: t < 1 ? 0.9 : -0.4 }, arms: [0.9, 0.9] }); g.restore();
    if (t > 0 && t < 1) { for (let k = 0; k < 3; k++) steamPuff(g, x - 40 + k * 40, y - 40 - 80 * t - k * 20, 40 + 30 * t, 0.7 * Math.sin(Math.PI * t)); burstFX(g, x, y, seg(f, E.hop + 4, E.hop + 18), 30, 160, 12, '255,190,120'); }
    if (t >= 1) for (let k = 0; k < 2; k++) { const u = ((f - E.land2) * 0.02 + k / 2) % 1; steamPuff(g, SCB.r - 30 + k * 60, SCB.top - 160 - u * 260, 40 + u * 50, 0.55 * Math.sin(Math.PI * u) * endA); } }
  g.restore();
  chip(g, 284, 980, 'RAW', '#C9485A', seg(f, E.qlb + 2, E.qlb + 10) * endA, 56); chip(g, 778, 980, 'COOKED', '#7A3F22', seg(f, E.land2, E.land2 + 8) * endA, 56);
  chip(g, 540, 1110, '−30 g', '#D8342A', seg(f, E.k83 + 16, E.k83 + 24) * endA, 58);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.qlb - 6, E.qlb)), -0.02, 720);
  label(g, '¼ lb RAW', 540, 650, 150, WHITE, seg(f, E.qlb, E.qlb + 8) * (1 - seg(f, E.k83 - 6, E.k83)), -0.02, 720);
  kinetic(g, '≈ 83 g', 540, 658, 180, YELLOW, seg(f, E.k83, E.k83 + 8) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.k83, -0.03, 720);
  label(g, 'PAN-BROILED', 540, 812, 76, WHITE, seg(f, E.k83 + 6, E.k83 + 14) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), 0, 640);
}

// ---------------- C: in the pan: water steams off (≈ 24 g), about a third of the fat drips out (≈ 5 g)
const PAN2 = { x: 520, y: 1300, w: 900 }, PT2 = { x: 520, y: 1190, w: 450 };
function scenePan(g, f, jit, cam) {
  stage(g, f); softGlow(g, PAN2.x, PAN2.y + 120, 660, '255,130,50', 0.55);
  const wat = seg(f, E.water, E.water + 10), fatT = (k) => seg(f, E.fat + k * 6, E.fat + 22 + k * 6), endA = 1 - seg(f, E.whipCD - 2, E.whipCD + 6);
  const pool = 0.3 + 0.55 * seg(f, E.fat, E.fat + 50);
  skilletBack(g, PAN2.x, PAN2.y, PAN2.w, { pool, f });
  patty(g, PT2.x, PT2.y, PT2.w, { cook: lerp(0.75, 1, seg(f, E.whipBC, E.whipCD)), seed: 21, sizzle: 1, f, face: { look: f < E.third ? [0.2, -0.9] : [0.5, 0.7], blink: wat > 0.5 && f < E.third ? 0.6 : blinkAt(f, 87), mood: f < E.third ? 0.2 : -0.5 }, arms: [0.55 + 0.15 * Math.sin(f * 0.3), 0.55 + 0.15 * Math.cos(f * 0.3)] });
  // five fat drops (≈ 1 g each) slide off into the drippings
  for (let k = 0; k < 5; k++) { const t = fatT(k); if (t <= 0) continue; const s = k % 2 ? 1 : -1, x0 = PT2.x + s * (120 + k * 22), y0 = PT2.y + 120, x1 = PT2.x + s * (290 + (k >> 1) * 40), y1 = PAN2.y + 70 + (k % 3) * 26, e = eio(t);
    if (t < 1) fatDrop(g, lerp(x0, x1, e), lerp(y0, y1, e) - Math.sin(Math.PI * t) * 60, 30, { rot: s * 0.5 * (1 - e), face: { look: [s * 0.8, 0.4], mood: 0.7 } });
    else { fatDrop(g, x1, y1 + 6, 26, { face: { look: [0, -0.6], mood: 0.8, blink: blinkAt(f, 70, k * 13) } }); ringPulse(g, x1, y1 + 14, seg(f, E.fat + 22 + k * 6, E.fat + 36 + k * 6), 10, 70, '255,226,150'); } }
  skilletFront(g, PAN2.x, PAN2.y, PAN2.w);
  // steam: water cooking off
  for (let k = 0; k < 7; k++) { const t = (f * 0.014 + k / 7) % 1; steamPuff(g, PT2.x + (k - 3) * 60 + Math.sin(f * 0.05 + k) * 22, PT2.y - 30 - t * 420, 50 + t * 80, (0.35 + 0.55 * wat) * Math.sin(Math.PI * Math.min(1, t * 1.25))); }
  chip(g, 800, 880, '≈ 24 g', '#2F6FD0', seg(f, E.water + 18, E.water + 26) * endA, 60);
  chip(g, 250, 1000, '≈ 5 g', '#C77A10', seg(f, E.drips + 14, E.drips + 22) * endA, 60);
  label(g, 'WATER', 540, 650, 150, WHITE, wat * (1 - seg(f, E.third - 6, E.third)), -0.02, 720);
  kinetic(g, '⅓ OF THE FAT', 540, 655, 140, YELLOW, seg(f, E.third, E.third + 8) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.third, -0.03, 720);
  label(g, 'DRIPS OUT', 540, 812, 80, WHITE, seg(f, E.drips, E.drips + 8) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), 0, 640);
}

// ---------------- D: per 100 g (215 -> 232 kcal) vs per patty (≈ 240 -> ≈ 190 kcal; 1 block = 10 kcal, 5 blocks end in the pan)
const BL = (k) => { const r = Math.floor(k / 4), c = k % 4; return [435 + c * 70, 1225 - r * 70]; };
const FALL = [23, 22, 21, 20, 19]; /* the top row and one more: 5 blocks ≈ 50 kcal */
function sceneCal(g, f, jit, cam) {
  bgScene(g, '#F6F2FF', '#7B5BD6', f, 341, 540, 1000, cam); counter(g, 1450, '#E3DBFB');
  const out1 = eio(seg(f, E.patty - 10, E.patty + 6)), in2 = eo(seg(f, E.patty - 4, E.patty + 10)), endA = 1 - seg(f, E.whipDE - 2, E.whipDE + 6);
  // part 1: 100 g of each on two scales
  if (out1 < 1) { g.save(); g.globalAlpha *= 1 - clamp(out1 * 1.6); g.translate(540, 1150); g.scale(1 - 0.18 * out1, 1 - 0.18 * out1); g.translate(-540, -1150); /* fades and shrinks in place */
    for (const [x, ck, v, nm, seed] of [[SCB.l, 0, 215, 'RAW', 31], [SCB.r, 1, 232, 'COOKED', 32]]) {
      const hi = ck ? seg(f, E.cooked, E.cooked + 6) : 0, sx = ck ? 800 : 270;
      g.save(); g.translate(540, 1340); g.scale(1.22, 1.22); g.translate(-540, -1340);
      drawScale(g, x, SCB.top, SCB.w, null, jit, hi, true); scaleText(g, x, SCB.top, SCB.w, '100 g');
      const bob = Math.sin(f * 0.16 + seed) * 6, sw = 0.12 * Math.sin(f * 0.22 + seed); /* idle breathing so the hold never freezes */
      patty(g, x, SCB.top - 62 - Math.max(0, bob), ck ? 190 : 205, { cook: ck, seed, noShadow: true, squish: [1 + 0.012 * bob / 6, 1 - 0.012 * bob / 6], face: { look: [ck ? -0.5 : 0.5, -0.4 + 0.2 * Math.sin(f * 0.07 + seed)], blink: blinkAt(f, 47, seed), mood: ck ? 0.7 * hi : 0.5 }, arms: [0.3 + 0.6 * hi + sw, 0.3 + 0.6 * hi - sw] }); g.restore();
      chip(g, sx, 1065, nm, ck ? '#7A3F22' : '#C9485A', seg(f, E.p100 + 4, E.p100 + 12), 54);
      chip(g, sx, 930, `${v} kcal`, ck ? '#D8342A' : INK, seg(f, E.more - 2 + ck * 6, E.more + 6 + ck * 6), 58); }
    label(g, '↑', 800, 842, 96, '#3BD16F', seg(f, E.more + 8, E.more + 16), 0, 200); g.restore(); }
  label(g, 'PER 100 g', 540, 650, 150, WHITE, seg(f, E.p100, E.p100 + 8) * (1 - seg(f, E.patty - 6, E.patty)), -0.02, 720);
  // part 2: one patty on a plate with its kcal blocks
  if (in2 > 0) { g.save(); g.globalAlpha *= clamp(in2 * 1.5); g.translate(0, (1 - in2) * 380);
    const ck = eio(seg(f, E.cook, E.cook + 26)), glow240 = seg(f, E.k240, E.k240 + 6) * (1 - seg(f, E.k240 + 14, E.k240 + 40));
    skilletBack(g, 885, 1430, 290, { pool: 0.3 + 0.5 * seg(f, E.cook + 8, E.cook + 40), f, handle: false });
    plate(g, 540, 1330, 400); patty(g, 540, 1262, lerp(300, 255, ck), { cook: ck, seed: 33, noShadow: true, sizzle: Math.sin(Math.PI * seg(f, E.cook, E.cook + 30)), f, face: { look: f < E.cook ? [0, -0.8] : [0.7, 0.5], blink: blinkAt(f, 89), mood: f < E.cook ? 0.5 : 0.2 }, arms: [0.4, 0.4 + 0.4 * ck] });
    for (let k = 0; k < 24; k++) { const l = E.stack + k * 0.8, t = seg(f, l, l + 8); if (t <= 0) continue; let [x, y] = BL(k); const fi = FALL.indexOf(k);
      if (fi >= 0) { const u = seg(f, E.cook + 4 + fi * 4, E.cook + 22 + fi * 4); if (u >= 1) { const [px, py] = [835 + fi * 25, 1418 + (fi % 2) * 12]; kcalBlock(g, px, py, 44, endA, seg(f, E.k190, E.k190 + 6) * (1 - seg(f, E.k190 + 20, E.k190 + 40))); continue; }
        if (u > 0) { const [fx, fy] = flight({ x, y }, { x: 835 + fi * 25, y: 1418 + (fi % 2) * 12 }, eio(u), 120); g.save(); g.translate(fx, fy); g.rotate(u * 4); kcalBlock(g, 0, 0, lerp(62, 44, u), 1); g.restore(); continue; } }
      const [qx, qy] = squash(0.62 + 0.38 * seg(f, l + 6, l + 12)); g.save(); g.translate(x, lerp(y - 300, y, eo(t)) + 31); g.scale(qx, qy); kcalBlock(g, 0, -31, 62, 1, glow240 + (fi < 0 ? seg(f, E.k190, E.k190 + 6) * (1 - seg(f, E.k190 + 20, E.k190 + 40)) : 0)); g.restore(); }
    skilletFront(g, 885, 1430, 290);
    kcalBlock(g, 150, 1000, 46, seg(f, E.stack + 4, E.stack + 12)); label(g, '= 10 kcal', 285, 1017, 46, WHITE, seg(f, E.stack + 6, E.stack + 14), 0, 240);
    g.restore(); }
  label(g, 'PER PATTY', 540, 650, 150, WHITE, seg(f, E.patty, E.patty + 8) * (1 - seg(f, E.k240 - 6, E.k240)), -0.02, 720);
  kinetic(g, '≈ 240 kcal', 540, 658, 160, WHITE, seg(f, E.k240, E.k240 + 8) * (1 - seg(f, E.k190 - 6, E.k190)), f, E.k240, -0.03, 720);
  kinetic(g, '≈ 190 kcal', 540, 658, 160, YELLOW, seg(f, E.k190, E.k190 + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), f, E.k190, -0.03, 720);
  label(g, 'RAW', 540, 800, 64, '#FFC2C8', seg(f, E.k240 + 4, E.k240 + 10) * (1 - seg(f, E.k190 - 6, E.k190)), 0, 400);
  label(g, 'COOKED PATTY', 540, 800, 64, '#FFE6C4', seg(f, E.k190 + 4, E.k190 + 10) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), 0, 600);
}

// ---------------- E: protein, 21.0 g raw quarter pound vs 20.4 g in the patty
function sceneProt(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1250, 520, '255,200,140', 0.3);
  const endA = 1 - seg(f, E.whipEF - 2, E.whipEF + 6), st = seg(f, E.stays, E.stays + 10), barT = (i) => seg(f, E.prot + 2 + i * 5, E.prot + 22 + i * 5);
  [[420, 21.0, '¼ lb RAW'], [660, 20.4, 'PATTY']].forEach(([x, v, nm], i) => { const t = barT(i); if (t <= 0) return; pBar(g, x, 1356, v * 15, 130, t);
    label(g, `${v.toFixed(1)} g`, x, 1356 - v * 15 * eo(t) - 30, 60, '#FFB08A', seg(t, 0.5, 1) * endA, 0, 190); label(g, nm, x, 1412, 48, WHITE, seg(t, 0.2, 0.6) * endA, 0, 220); });
  const hop = (i) => Math.sin(Math.PI * seg(f, E.stays + i * 4, E.stays + 16 + i * 4)) * 40;
  patty(g, 210, 1250 - hop(0), 210, { cook: 0, seed: 41, face: { look: [0.6, -0.3], blink: blinkAt(f, 81), mood: 0.4 + 0.5 * st }, arms: [0.5 + 0.5 * st, 0.95] });
  patty(g, 875, 1262 - hop(1), 180, { cook: 1, seed: 42, face: { look: [-0.6, -0.3], blink: blinkAt(f, 93, 30), mood: 0.4 + 0.5 * st }, arms: [0.95, 0.5 + 0.5 * st] });
  for (let i = 0; i < 6; i++) { const q = rng(660 + i); sparkle(g, 150 + q() * 780, 880 + q() * 160, 9 + q() * 8, st * Math.abs(Math.sin(f * 0.18 + i))); }
  label(g, 'PROTEIN', 540, 650, 150, '#FFB08A', seg(f, E.prot, E.prot + 8) * (1 - seg(f, E.whipEF - 4, E.whipEF + 4)), -0.02, 720);
  kinetic(g, 'NEARLY ALL STAYS ✓', 540, 812, 84, YELLOW, seg(f, E.stays, E.stays + 8) * (1 - seg(f, E.whipEF - 4, E.whipEF + 4)), f, E.stays, -0.02, 700);
}

// ---------------- F: payoff: the raw package counts ≈ 240 kcal; the patty is ≈ 190; ≈ 50 kcal stays in the pan
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1300, 560, '255,170,100', 0.35);
  const pf = seg(f, E.panFat, E.panFat + 10), arr = eio(seg(f, E.count2, E.count2 + 22));
  skilletBack(g, 540, 1395, 560, { pool: 0.75, f, handle: false });
  for (let k = 0; k < 3; k++) fatDrop(g, 440 + k * 100, 1430 + (k % 2) * 18 - Math.sin(Math.PI * seg(f, E.panFat + k * 4, E.panFat + 14 + k * 4)) * 34, 24, { face: { look: [0, -0.7], mood: 0.8, blink: blinkAt(f, 77, k * 17) } });
  skilletFront(g, 540, 1395, 560);
  trayBack(g, 290, 1080, 330); patty(g, 290, 1020, 260, { cook: 0, seed: 51, noShadow: true, face: { look: [0.5, 0.5], blink: blinkAt(f, 85), mood: 0.4 }, arms: [0.3, 0.3] }); trayFront(g, 290, 1080, 330, 1, true);
  plate(g, 790, 1100, 300); patty(g, 790, 1046, 210, { cook: 1, seed: 52, noShadow: true, face: { look: [-0.5, 0.4], blink: blinkAt(f, 95, 40), mood: 0.5 + 0.4 * pf }, arms: [0.3, 0.3 + 0.6 * pf] });
  chip(g, 290, 880, '≈ 240 kcal', INK, seg(f, E.pkg + 8, E.pkg + 16), 54); chip(g, 790, 900, '≈ 190 kcal', '#7A3F22', seg(f, E.pkg + 14, E.pkg + 22), 54);
  arrowCurve(g, 300, 1200, 470, 1360, [-60, 40], arr, YELLOW);
  if (pf > 0) { softGlow(g, 540, 1420, 300, '255,220,120', 0.5 * pf * (1 - seg(f, E.panFat + 20, E.panFat + 50)) + 0.15); }
  chip(g, 640, 1300, '≈ 50 kcal', '#C77A10', pf, 56);
  label(g, 'RAW PACKAGE', 540, 650, 140, WHITE, seg(f, E.pkg, E.pkg + 8) * (1 - seg(f, E.panFat - 6, E.panFat)), -0.02, 720);
  kinetic(g, 'LEFT IN THE PAN', 540, 655, 130, YELLOW, pf * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.panFat, -0.03, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, E.whipEF + 12], [E.whipEF, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const p = eio(seg(f, E.hw0 + 4, E.into + 6)); z *= 1 + 0.06 * p; cx -= 20 * p; cy += 60 * p; }
  const kicks = [E.into, E.k83, E.third, E.k240, E.k190, E.stays, E.panFat].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.trayLand + 1, 8), shake(f, E.land2 + 1, 6)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: an ember square wipe; the raw and the cooked patty high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FFA05A'); gr.addColorStop(0.45, '#B5451F'); gr.addColorStop(1, '#170A08'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,214,170,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.hi5 - 10, E.hi5) * (1 - seg(f, E.hi5 + 16, E.hi5 + 26)), my = lerp(1780, 1040, pop);
  patty(g, lerp(300, 345, hi5), my + Math.sin(f * 0.13) * 8, 330, { cook: 0, seed: 61, face: { look: [0.6, -0.2], mood: 1, blink: blinkAt(f, 89) }, arms: [0.2, 0.6 + 0.5 * hi5] });
  patty(g, lerp(780, 735, hi5), my + 10 + Math.sin(f * 0.13 + 1) * 8, 285, { cook: 1, seed: 62, face: { look: [-0.6, -0.2], mood: 1, blink: blinkAt(f, 97) }, arms: [0.6 + 0.5 * hi5, 0.2] });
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
// ---------------- compositor: whip, zoom-dive into the patty, vertical whip, whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, scenePan, sceneCal, sceneProt, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive', x: SCB.r, y: SCB.top - 90, col: '#FFB070' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.whipDE, d: 12, type: 'whip' }, { at: E.whipEF, d: 12, type: 'whip' }];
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
