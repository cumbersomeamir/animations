// ---------------- frame-0 candidates (leaf-green stage): A = one oat flake being pressed flat under a big steel roller, "SAME / OAT?";
// B = a thick rolled flake and a thin instant flake flexing at each other, "THICK / OR THIN?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#CFF7A2'); bg.addColorStop(0.5, '#3C9A3A'); bg.addColorStop(1, '#082B0F'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(236,255,222,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(960 + i); softGlow(g, 60 + q() * 960, ((q() * 1500 - ph * (0.6 + q())) % 1500 + 1500) % 1500 + 500, 20 + q() * 40, '232,255,214', 0.16); }
  const vg = g.createLinearGradient(0, 250, 0, 980); vg.addColorStop(0, 'rgba(4,26,8,0.7)'); vg.addColorStop(1, 'rgba(4,26,8,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1280); /* darker field behind the headline */
  g.fillStyle = '#0E3815'; g.beginPath(); g.ellipse(540, 1760, 860, 230, 0, 0, 7); g.fill();
}
const FL = { th: 0.15, thin: 0.03 };
const NX = [320, 760]; /* name labels and chips stay inside x 100-940 */
// hook geometry: the pressed flake at the centre; afterwards the rolled flake stands left, the instant flake right
const HX = [300, 780], HY = 1330, HS = 380;
function crumbs(g, x, y, f, a, seed = 11) { if (a <= 0) return; for (let i = 0; i < 8; i++) { const q = rng(seed + i), t = ((f * 0.03 + q()) % 1), sd = i % 2 ? 1 : -1; const xx = x + sd * (60 + t * 260 + q() * 40), yy = y - 40 - Math.sin(Math.PI * t) * (80 + q() * 60) + t * 60; g.save(); g.globalAlpha *= a * (1 - t); miniFlake(g, xx, yy, 34 + q() * 16, q() * 6 + f * 0.1 * sd, 0.1, i + 2); g.restore(); } }
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1150, 480, '255,240,190', 0.3);
  // roller 1 lifts off the first flake (it springs back as a rolled flake and hops left); flake 2 drops right; roller 2 slams it thin
  const up1 = eio(seg(f, E.lift, E.lift + 9)), toL = eio(seg(f, E.aL, E.aL + 14)), sq1 = 1 - eo(seg(f, E.lift + 2, E.lift + 10));
  const wob = (1 - up1) * Math.sin(ph * 0.9) * 0.04;
  const x1 = lerp(540, HX[0], toL), s1 = lerp(560, HS, toL), y1 = lerp(1300, HY, toL) - Math.sin(Math.PI * toL) * 120;
  const flex = (i) => seg(f, E.flex + i * 6, E.flex + 8 + i * 6) * (1 - seg(f, E.tie - 6, E.tie)), tie = seg(f, E.tie, E.tie + 10), hug = eio(seg(f, E.tie, E.tie + 10));
  const armsUp = (i) => { const k = flex(i) * (0.55 + 0.45 * Math.sin(f * 0.35 + i * 2.6)); return [Math.min(1, k + tie), Math.min(1, k + tie)]; };
  // flake 2 (instant): drops at bDrop, slammed at slam
  if (f >= E.bDrop - 12) { const [dy, [sx, sy]] = landY(f, E.bDrop), sl = eo(seg(f, E.slam - 2, E.slam + 3)), th = lerp(FL.th, FL.thin, sl), sq2 = sl * (1 - seg(f, E.slam + 3, E.slam + 12)) * 0.8;
    const x2 = lerp(HX[1], 660, hug * 0.6) ; g.save(); g.translate(x2, HY + dy - Math.sin(Math.PI * seg(f, E.tie + 4, E.tie + 18)) * 30); g.scale(sx, sy);
    flake(g, 0, 0, HS * (1 + 0.06 * sl), { th, seed: 5, squish: sq2, face: { look: [-0.6 * (1 - tie) - 0.2, -0.3], blink: f % 97 > 92 ? 1 : 0, mood: sl > 0.5 && f < E.slam + 10 ? -0.6 : 0.7 }, arms: armsUp(1) }); g.restore(); }
  // flake 1 (rolled): pressed at frame 0
  g.save(); g.translate(lerp(x1, 420, hug * 0.6), y1 + wob * 40 - Math.sin(Math.PI * seg(f, E.tie + 2, E.tie + 16)) * 30);
  flake(g, 0, 0, s1, { th: FL.th, seed: 3, squish: sq1 * (0.92 + wob), face: { look: [0.3 * toL, -0.5 * (1 - toL)], blink: sq1 > 0.5 ? 0.55 : (f % 89 > 84 ? 1 : 0), mood: sq1 > 0.5 ? -0.7 : 0.7 }, arms: sq1 > 0.5 ? [0.6 + 0.3 * Math.sin(ph * 0.8), 0.6 + 0.3 * Math.cos(ph * 0.8)] : armsUp(0) }); g.restore();
  if (hug > 0.9) burstFX(g, 540, 1170, seg(f, E.tie + 8, E.tie + 22), 20, 130, 12);
  crumbs(g, 540, 1240, ph, (1 - up1) * 0.9);
  // roller 1 (over the centre flake) and roller 2 (slams the right flake)
  if (up1 < 1) { g.save(); g.translate(0, -up1 * 1700); pressRoller(g, 540, 1112, 700, 92, ph * 0.02); g.restore(); }
  if (f >= E.bDrop - 4) { const dn = seg(f, E.bDrop - 4, E.slam) ** 2, out = eio(seg(f, E.rOut, E.rOut + 14)); const yy = lerp(300, 1186, dn) - out * 1700 - Math.sin(Math.PI * seg(f, E.slam, E.slam + 6)) * 14; g.save(); pressRoller(g, HX[1], yy, 420, 70, f * 0.08); g.restore(); }
  for (let i = 0; i < 5; i++) { const q = rng(360 + i); sparkle(g, 140 + q() * 800, 880 + q() * 160, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
}
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1150, 480, '255,240,190', 0.28);
  flake(g, 300, 1300, 420, { th: FL.th, seed: 3, face: { look: [0.6, -0.2], mood: 0.4 }, arms: [1, 0.9] });
  flake(g, 780, 1300, 420, { th: FL.thin, seed: 5, face: { look: [-0.6, -0.2], mood: 0.4 }, arms: [0.9, 1] });
  // a lightning bolt between them (no text)
  g.save(); g.translate(540, 1150); g.fillStyle = YELLOW; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(-10, -130); g.lineTo(46, -130); g.lineTo(16, -30); g.lineTo(58, -30); g.lineTo(-30, 130); g.lineTo(-4, 10); g.lineTo(-48, 10); g.closePath(); g.fill(); g.stroke(); g.restore();
  softGlow(g, 540, 1150, 160, '255,240,150', 0.4);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['SAME', 'OAT?'] : ['THICK', 'OR THIN?'];
  label(g, l1, 540, big ? 614 : 600, big ? 168 : 140, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 790 : 770, big ? 200 : 172, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  const ca = (f0) => seg(f, f0, f0 + 8) * (1 - seg(f, E.whipAB - 6, E.whipAB));
  chip(g, NX[0] - 10, 1060, 'ROLLED', '#8C622C', ca(E.aL + 8), 64); chip(g, NX[1] + 10, 1060, 'INSTANT', '#8C622C', ca(E.iChip), 64);
  kinetic(g, 'WHO PACKS MORE?', 540, 655, 120, WHITE, seg(f, E.flex, E.flex + 8) * (1 - seg(f, E.tie - 6, E.tie)), f, E.flex, -0.03, 720);
  kinetic(g, '≈ TIE!', 540, 660, 180, YELLOW, seg(f, E.tie, E.tie + 8) * (1 - seg(f, E.whipAB - 4, E.whipAB + 2)), f, E.tie, -0.05, 700);
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-900, 0, bounce(t)), squash(t)]; };

// ---------------- B: USDA per 40 g dry: rolled vs plain instant; gram blocks for protein (5.3 vs 4.8 g) and fibre (4.0 vs 4.0 g)
const UX = [320, 760], SCT = 1290, UB = 1040, BW = 96, BH = 40;
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#EEF8FF', '#3D96DB', f, 201, 540, 1000, cam); counter(g, 1430, '#D9ECFA');
  const same = seg(f, E.same, E.same + 8), ba = 1 - seg(f, E.whipBC - 2, E.whipBC + 6);
  [[E.dropL, 'R', 5.26, 4.04], [E.dropR, 'I', 4.77, 4.0]].forEach(([f0, kind, p, fi], i) => {
    const x = UX[i], grams = f < E.perG ? 0 : 40 * eo(seg(f, E.perG, E.perG + 16));
    drawScale(g, x, SCT, 340, null, jit, same * ba, true); scaleText(g, x, SCT, 340, `${Math.round(grams)} g`);
    if (f >= f0 - 12) { const [dy, [sx, sy]] = landY(f, f0), hop = Math.sin(Math.PI * seg(f, E.same + i * 3, E.same + 14 + i * 3)) * 24;
      g.save(); g.translate(x, SCT + dy); g.scale(sx, sy); g.translate(-x, -SCT);
      oatBowl(g, x, SCT - 128, 360, kind, 1, 20 + i * 7, undefined, () => flake(g, x + (i ? 14 : -14), SCT - 188 - hop, 160, { th: i ? FL.thin : FL.th, seed: 3 + i * 2, noShadow: true, face: { look: [i ? -0.3 : 0.3, -0.9], blink: (f + i * 30) % 87 > 82 ? 1 : 0, mood: 0.5 + 0.5 * same }, arms: [0.3 + 0.7 * same, 0.3 + 0.7 * same] }));
      g.restore(); }
    if (ba > 0) { g.save(); g.globalAlpha *= ba; gramBlocks(g, x - 70, UB, p, 'P', f, E.kP, 5, BW, BH); gramBlocks(g, x + 70, UB, fi, 'F', f, E.kF, 5, BW, BH); g.restore();
      label(g, `${p.toFixed(1)} g`, x - 70, UB - p * BH - 20, 52, '#FFB08A', seg(f, E.chipP, E.chipP + 8) * ba, 0, 150);
      label(g, `${fi.toFixed(1)} g`, x + 70, UB - fi * BH - 20, 52, '#BDF08F', seg(f, E.chipF, E.chipF + 8) * ba, 0, 150); }
    label(g, i ? 'INSTANT' : 'ROLLED', x, 748, 60, WHITE, seg(f, E.dropL + 6 + i * 5, E.dropL + 14 + i * 5) * ba, 0, 300);
  });
  label(g, 'PER 40 g DRY', 540, 650, 140, WHITE, seg(f, E.perG, E.perG + 8) * (1 - seg(f, E.usda - 6, E.usda)), -0.02, 720);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.kP - 6, E.kP)), -0.02, 720);
  label(g, 'PROTEIN', 540, 650, 150, '#FFB08A', seg(f, E.kP, E.kP + 8) * (1 - seg(f, E.kF - 6, E.kF)), -0.02, 720);
  label(g, 'FIBRE', 540, 650, 150, '#BDF08F', seg(f, E.kF, E.kF + 8) * (1 - seg(f, E.same - 6, E.same)), -0.02, 720);
  kinetic(g, '≈ SAME', 540, 655, 170, YELLOW, same * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.same, -0.03, 680);
}
// ---------------- C: same oat (Harvard Nutrition Source): instant is steamed longer and rolled thinner, so it cooks in 1-2 minutes (illustrative)
const MX = [290, 790], MG = 965, MR = 1235, MF = 1495;
function sceneMill(g, f, jit, cam) {
  bgScene(g, '#FFE4C2', '#DC6A22', f, 221, 540, 1000, cam); counter(g, 1632, '#F8D2A8');
  const tw = (i) => seg(f, E.twin + i * 4, E.twin + 10 + i * 4), roll = (i) => eio(seg(f, E.roll + i * 3, E.roll + 12 + i * 3)), outp = (i) => eo(seg(f, E.roll + 12 + i * 3, E.roll + 26 + i * 3));
  [0, 1].forEach((i) => {
    const x = MX[i], gap = i ? 12 : 44, spin = f * 0.05 + roll(i) * 6;
    rollerPair(g, x, MR, 100, gap, spin, { glow: Math.sin(Math.PI * roll(i)) }); burstFX(g, x, MR, seg(f, E.roll + 9 + i * 3, E.roll + 21 + i * 3), 20, 120, 12);
    // the groat: pops in, gets steamed, drops into the nip
    const st = i ? seg(f, E.steam, E.steam + 8) * (1 - seg(f, E.roll - 6, E.roll + 2)) : seg(f, E.steam, E.steam + 8) * (1 - seg(f, E.steamL - 4, E.steamL + 6));
    steamCloud(g, x, MG + 10, i ? 400 : 320, st, f, 40 + i); steamPuffs(g, x, MG - 50, i ? 280 : 220, f, st * 0.9, 5 + i, 130);
    const r = roll(i), gy = lerp(MG, MR - 40, r), ga = tw(i) * (1 - seg(r, 0.75, 0.95));
    if (ga > 0) groat(g, x, gy + Math.sin(f * 0.12 + i) * 4 * (1 - r), 260 * back(tw(i)) * (1 - 0.45 * r), Math.PI / 2 * r * 0.9 + 0.05, { a: ga, face: { look: [i ? -0.4 : 0.4, -0.3 + 0.8 * r], blink: (f + i * 20) % 91 > 86 ? 1 : 0, mood: 0.7 - 1.2 * Math.sin(Math.PI * r) } });
    // the flake comes out under the rollers
    const o = outp(i); if (o > 0) { const fy = lerp(MR + 60, MF, o), mood = 0.8, cheer = i ? seg(f, E.minL, E.minL + 10) : 0;
      flake(g, x, fy - Math.sin(Math.PI * seg(f, E.minL, E.minL + 14)) * 26 * i, lerp(110, i ? 330 : 300, o), { th: i ? FL.thin : FL.th, seed: 3 + i * 2, face: { look: [i ? -0.3 : 0.3, -0.5], blink: (f + i * 40) % 89 > 84 ? 1 : 0, mood }, arms: [0.3 + 0.7 * cheer, 0.3 + 0.7 * cheer] }); }
  });
  // steaming time: the right groat's timer ring keeps going after the left one stops
  const ringT = (i) => (i ? seg(f, E.steam, E.roll - 4) : seg(f, E.steam, E.steamL)), ra = seg(f, E.steam, E.steam + 6) * (1 - seg(f, E.roll - 4, E.roll + 4));
  [0, 1].forEach((i) => { if (ra <= 0) return; const cx = MX[i] + (i ? 200 : -200), cy = MG - 70; g.save(); g.globalAlpha *= ra; g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(cx, cy, 44, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#E25A12'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, 28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.02, ringT(i) * (i ? 1 : 0.42))); g.stroke(); g.restore(); });
  // cook time: a stopwatch for the thin flake
  const sw = seg(f, E.cook, E.cook + 10); if (sw > 0) stopwatch(g, MX[1], MG + 18, 112 * back(sw), seg(f, E.cook, E.cook + 40) * 0.9, { face: { look: [0, -0.2], mood: 1, blink: f % 83 > 79 ? 1 : 0 } });
  const na = (i) => seg(f, E.twin + 6 + i * 4, E.twin + 14 + i * 4) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4));
  label(g, 'ROLLED', NX[0], 812, 64, WHITE, na(0), 0, 300); label(g, 'INSTANT', NX[1], 812, 64, WHITE, na(1), 0, 300);
  label(g, 'SAME OAT', 540, 650, 150, WHITE, seg(f, E.twin, E.twin + 8) * (1 - seg(f, E.longer - 6, E.longer)), -0.02, 720);
  label(g, 'STEAMED LONGER', 540, 650, 120, WHITE, seg(f, E.longer, E.longer + 8) * (1 - seg(f, E.roll - 4, E.roll + 2)), -0.02, 720);
  kinetic(g, 'ROLLED THINNER', 540, 655, 124, YELLOW, seg(f, E.roll, E.roll + 8) * (1 - seg(f, E.minL - 6, E.minL)), f, E.roll, -0.03, 720);
  kinetic(g, '1–2 MIN', 540, 660, 170, YELLOW, seg(f, E.minL, E.minL + 8) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.minL, -0.04, 700);
}
// ---------------- D: the catch: one flavoured packet (maple and brown sugar, 43 g) has about 13 g of sugar; plain oats under 1 g
const CX = [290, 790], CB = 1430;
function sceneCatch(g, f, jit, cam) {
  bgScene(g, '#F8EEFF', '#9558DC', f, 241, 540, 1000, cam); counter(g, 1606, '#EBDDFB');
  const pour = seg(f, E.pour, E.pour + 44), tilt = eio(seg(f, E.pour - 6, E.pour + 8)) * (1 - eio(seg(f, E.pour + 46, E.pour + 58))), gone = eio(seg(f, E.pour + 50, E.pour + 64));
  const endA = 1 - seg(f, E.whipDE - 4, E.whipDE + 2);
  // left bowl: plain oats; the packet's sugar piles up beside its worried flake. right bowl: plain oats (a pinch of natural sugar)
  [0, 1].forEach((i) => { const x = CX[i], hop = i ? Math.sin(Math.PI * seg(f, E.k1, E.k1 + 14)) * 26 : 0, k13 = seg(f, E.k13, E.k13 + 8), k1 = seg(f, E.k1, E.k1 + 8);
    g.save(); g.translate(0, -hop); oatBowl(g, x, CB, 380, 'I', 1, 40 + i * 5, i ? '#8E44D6' : '#C2410C', () => {
      flake(g, x + (i ? 0 : -78), CB - 58, 176, { th: FL.thin, seed: 5 + i, noShadow: true, face: { look: i ? [-0.4, -0.6] : [0.8, -0.5 + 0.3 * k13], blink: (f + i * 33) % 89 > 84 ? 1 : 0, mood: i ? 0.4 + 0.6 * k1 : 0.6 - 1.3 * k13 }, arms: i ? [0.3 + 0.7 * k1, 0.3 + 0.7 * k1] : [0.2, 0.2 + 0.8 * k13] });
      if (i === 0) sugarHeap(g, x + 62, CB - 10, 280, pour, f, 7); });
    g.restore(); });
  // the packet: drops in, tears open, tips over the left bowl and pours, then slides away to the right
  if (f >= E.pkt - 12 && gone < 1) { const [dy, [sx, sy]] = landY(f, E.pkt), px = lerp(CX[0] + 60, CX[0] + 130, tilt) + gone * 900, py = lerp(1040, 1030, tilt) + dy;
    const th = -tilt * 2.3 + Math.sin(f * 0.6) * 0.05 * tilt; g.save(); g.translate(px, py); g.scale(sx, sy); packet(g, 0, 0, 380, { open: seg(f, E.tear, E.tear + 12), tilt: th, face: { look: [-0.4, 0.5], blink: f % 79 > 75 ? 1 : 0, mood: 0.9 } }); g.restore();
    const ox = px + 159.6 * Math.sin(th), oy = py - 159.6 * Math.cos(th); sugarStream(g, ox, oy, CX[0] + 62, CB - 40, seg(tilt, 0.85, 1) * (1 - seg(f, E.pour + 40, E.pour + 48)), f); }
  chip(g, CX[0] + 40, 1150, '13 g', '#B42318', seg(f, E.sugarL + 8, E.sugarL + 16) * endA, 84);
  chip(g, NX[1], 1150, '< 1 g', '#1F7A2C', seg(f, E.k1, E.k1 + 8) * endA, 84);
  label(g, 'THE CATCH', 540, 650, 150, WHITE, seg(f, E.catchL, E.catchL + 8) * (1 - seg(f, E.pkt - 4, E.pkt + 2)), -0.02, 720);
  label(g, 'FLAVOURED', 540, 650, 140, WHITE, seg(f, E.pkt, E.pkt + 8) * (1 - seg(f, E.k13 - 6, E.k13)), -0.02, 720);
  label(g, 'MAPLE PACKET', 540, 812, 70, WHITE, seg(f, E.pour, E.pour + 8) * (1 - seg(f, E.plain - 6, E.plain)), 0, 640);
  kinetic(g, '13 g SUGAR!', 540, 655, 150, YELLOW, seg(f, E.k13, E.k13 + 8) * (1 - seg(f, E.plain - 6, E.plain)), f, E.k13, -0.04, 720);
  label(g, 'PLAIN?', 540, 650, 150, WHITE, seg(f, E.plain, E.plain + 8) * (1 - seg(f, E.k1 - 6, E.k1)), -0.02, 720);
  label(g, 'PLAIN OATS', 540, 812, 70, WHITE, seg(f, E.plain, E.plain + 8) * endA, 0, 640);
  kinetic(g, 'UNDER 1 g', 540, 655, 160, YELLOW, seg(f, E.k1, E.k1 + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), f, E.k1, -0.03, 720);
}
// ---------------- E: payoff: two bowls of plain oats, a thick and a thin flake cheering; pick your speed, keep it plain
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1150, 480, '255,240,190', 0.3);
  const ch = seg(f, E.keep, E.keep + 10), sp = seg(f, E.speed, E.speed + 10);
  [0, 1].forEach((i) => { const x = HX[i], hop = Math.sin(Math.PI * seg(f, E.keep + i * 4, E.keep + 16 + i * 4)) * 30;
    oatBowl(g, x, 1330, 360, i ? 'I' : 'R', 1, 60 + i * 5);
    flake(g, x, 1190 - hop, 290, { th: i ? FL.thin : FL.th, seed: 3 + i * 2, face: { look: [i ? -0.4 : 0.4, -0.4], blink: (f + i * 25) % 89 > 84 ? 1 : 0, mood: 0.8 + 0.2 * ch }, arms: [0.4 + 0.6 * ch, 0.4 + 0.6 * ch] }); });
  stopwatch(g, 540, 1000, 70 * back(sp), seg(f, E.speed, E.speed + 30) * 0.8, { rot: Math.sin(f * 0.2) * 0.1 * sp });
  for (let i = 0; i < 6; i++) { const q = rng(640 + i); sparkle(g, 150 + q() * 780, 820 + q() * 200, 9 + q() * 8, ch * Math.abs(Math.sin(f * 0.18 + i))); }
  kinetic(g, 'PICK YOUR SPEED', 540, 655, 120, WHITE, sp * (1 - seg(f, E.keep - 6, E.keep)), f, E.speed, -0.03, 720);
  kinetic(g, 'KEEP IT PLAIN ✓', 540, 655, 120, YELLOW, ch * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.keep, -0.03, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.slam, E.tie, E.chipP, E.chipF, E.same, E.thin, E.minL, E.k13, E.k1, E.keep].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.slam, 12), shake(f, E.dropL + 2, 7), shake(f, E.dropR + 2, 7), shake(f, E.pkt + 2, 7)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: a leaf-green square wipe; the thick and the thin flake high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#CFF7A2'); gr.addColorStop(0.55, '#3C9A3A'); gr.addColorStop(1, '#082B0F'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(236,255,222,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1780, 1060, pop);
  flake(g, lerp(330, 400, hi5), my + Math.sin(f * 0.13) * 8, 300, { th: FL.th, seed: 3, face: { look: [0.6, -0.2], mood: 1, blink: f % 89 > 84 ? 1 : 0 }, arms: [0.2, 0.6 + 0.5 * hi5] });
  flake(g, lerp(750, 680, hi5), my + Math.sin(f * 0.13 + 1) * 8, 300, { th: FL.thin, seed: 5, face: { look: [-0.6, -0.2], mood: 1, blink: f % 97 > 92 ? 1 : 0 }, arms: [0.6 + 0.5 * hi5, 0.2] });
  if (hi5 > 0.9) burstFX(g, 540, my - 120, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, zoom-dive into the oats, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, sceneMill, sceneCatch, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.whipDE, d: 12, type: 'whip' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) hookWords(ctx, f, 1 - seg(f, E.hw0, E.hw0 + 8)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 9; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b - len / 2); ctx.lineTo(a, b + len / 2); } else { ctx.moveTo(b - len / 2, a); ctx.lineTo(b + len / 2, a); } ctx.stroke(); } ctx.restore(); }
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
      g.fillStyle = '#F6C98A'; g.fillRect(0, 0, W, H); /* oat colour behind the incoming scene */
      g.save(); g.translate(540, 1000); g.scale(lerp(0.75, 1, e), lerp(0.75, 1, e)); g.translate(-540, -1000); g.drawImage(offB, 0, 0); g.restore();
      g.save(); g.globalAlpha = 1 - e; g.translate(UX[1], 1150); g.scale(lerp(1, 2.6, e), lerp(1, 2.6, e)); g.translate(-UX[1], -1150); g.drawImage(offA, 0, 0); g.restore(); g.globalAlpha = 1;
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
