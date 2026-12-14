// ---------------- frame-0 candidates (cobalt stage): A = a tipped can pouring salty brine (salt cubes ride the stream) through a colander while three kidney beans cling to the rim, "DRAIN / THE SALT?";
// B = beans in a colander under a running tap, salt cubes washing out below, "RINSE / IT OFF?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#BCD6FF'); bg.addColorStop(0.5, '#2D62DE'); bg.addColorStop(1, '#06154A'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(222,236,255,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(980 + i); softGlow(g, 60 + q() * 960, ((q() * 1500 - ph * (0.6 + q())) % 1500 + 1500) % 1500 + 500, 20 + q() * 40, '222,236,255', 0.16); }
  const vg = g.createLinearGradient(0, 250, 0, 980); vg.addColorStop(0, 'rgba(3,12,48,0.72)'); vg.addColorStop(1, 'rgba(3,12,48,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1280); /* darker field behind the headline */
  g.fillStyle = '#0A2170'; g.beginPath(); g.ellipse(540, 1760, 860, 230, 0, 0, 7); g.fill();
}
const NX = [320, 760]; /* name labels and chips stay inside x 100-940 */
const CAN0 = { x: 370, y: 1080, w: 330, h: 440 }, COL0 = { x: 770, y: 1420, w: 390 };
function hookCan(g, ph, rot, mood) {
  tinCan(g, CAN0.x, CAN0.y, CAN0.w, CAN0.h, { rot, noLid: true, inner: (top) => {
    [[-0.36, -34], [-0.04, -52], [0.26, -30]].forEach(([u, dy], i) => { const wig = Math.sin(ph * 0.22 + i * 2) * 0.06;
      bean(g, u * CAN0.w, top + dy, 182, { rot: -rot + 0.12 * (i - 1) + wig, noShadow: true, face: { look: [0.55, 0.65], blink: (ph + i * 30) % 97 > 92 ? 1 : 0, mood }, arms: [0.85 + 0.12 * Math.sin(ph * 0.3 + i), 0.85 + 0.12 * Math.cos(ph * 0.3 + i)] }); }); } });
}
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 600, 1200, 540, '200,225,255', 0.3);
  const rot = 1.74 + 0.025 * Math.sin(ph * 0.12), salt = still ? 0 : seg(f, E.saltR, E.saltR + 16), liq = still ? 0 : seg(f, E.liq, E.liq + 10) * (1 - seg(f, E.whipAB - 6, E.whipAB)), lot = still ? 0 : seg(f, E.lot, E.lot + 10);
  softGlow(g, COL0.x, COL0.y + 40, 320, '255,226,140', 0.55 * liq);
  // the colander: brine pools and runs out through the holes; salt cubes drop out underneath
  drips(g, COL0.x, COL0.y + 190, 250, 260, ph, 1, '226,184,101', 5);
  for (let k = 0; k < 3; k++) { const t = (ph * 0.016 + k / 3 + 0.12) % 1; saltCube(g, COL0.x - 60 + k * 62 + Math.sin(k * 2.1) * 14, COL0.y + 200 + t * 240, 38, 1 - seg(t, 0.7, 1), t * 4 + k, liq * 0.6); }
  colBack(g, COL0.x, COL0.y, COL0.w); g.save(); g.fillStyle = 'rgba(226,184,101,0.95)'; g.beginPath(); g.ellipse(COL0.x, COL0.y + 14, COL0.w * 0.36, COL0.w * 0.08, 0, 0, 7); g.fill(); g.restore();
  saltCube(g, COL0.x + 70, COL0.y + 2, 40, 1, 0.3, liq * 0.6); saltCube(g, COL0.x - 96, COL0.y + 8, 36, 1, -0.2, liq * 0.6);
  colFront(g, COL0.x, COL0.y, COL0.w);
  hookCan(g, ph, rot, -0.6 + 0.2 * lot);
  const [lx, ly] = canLip(CAN0.x, CAN0.y, CAN0.w, CAN0.h, rot), pts = arcPts(lx - 6, ly - 10, Math.sin(rot), -Math.cos(rot), COL0.x - 20, COL0.y - 4);
  brine(g, pts, 58 + 10 * lot, ph);
  for (let k = 0; k < 3; k++) { const u = (ph * 0.011 + (k + 0.55) / 3) % 1, [cx, cy] = along(pts, u); saltCube(g, cx, cy - 4, 42, 1 - seg(u, 0.88, 1), ph * 0.09 + k * 1.7, salt * (1 - salt) * 4); ringPulse(g, cx, cy, salt, 20, 90); }
  for (let i = 0; i < 5; i++) { const q = rng(360 + i); sparkle(g, 140 + q() * 800, 880 + q() * 160, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
}
const COLB = { x: 540, y: 1340, w: 500 };
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1250, 500, '200,240,255', 0.3);
  colBack(g, COLB.x, COLB.y, COLB.w); beanDome(g, COLB.x, COLB.y - 6, COLB.w, 16, 7, 74);
  [[-100, -78, -0.12], [105, -84, 0.1]].forEach(([dx, dy, r], i) => bean(g, COLB.x + dx, COLB.y + dy, 200, { rot: r, noShadow: true, wet: true, seed: i, face: { look: [i ? -0.4 : 0.4, -0.7], blink: 0, mood: 0.9 }, arms: [0.9, 0.9] }));
  colFront(g, COLB.x, COLB.y, COLB.w);
  water(g, 540, 1066, 1200, 60, ph, 1); tap(g, 540, 1060, 280, 0);
  drips(g, COLB.x, COLB.y + 215, 300, 230, ph, 0.9, '190,232,255', 6);
  [[470, 1612, 40, -0.3], [600, 1660, 34, 0.5], [530, 1730, 30, 0.2]].forEach(([x, y, s, r]) => saltCube(g, x, y, s, 0.95, r));
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['DRAIN', 'THE SALT?'] : ['RINSE', 'IT OFF?'];
  label(g, l1, 540, big ? 614 : 600, big ? 168 : 140, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 790 : 770, big ? 200 : 172, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  kinetic(g, 'IN THE LIQUID!', 540, 705, 130, YELLOW, seg(f, E.liq, E.liq + 8) * (1 - seg(f, E.whipAB - 4, E.whipAB + 2)), f, E.liq, -0.04, 680); /* drawn lower: the hook camera pushes in */
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function splash(g, x, y, t, n = 10, spread = 200, col = '226,184,101') { if (t <= 0 || t >= 1) return; const q = rng(55); for (let i = 0; i < n; i++) { const an = -Math.PI / 2 + (q() - 0.5) * 1.8, v = spread * (0.5 + q() * 0.5), xx = x + Math.cos(an) * v * t, yy = y + Math.sin(an) * v * t + 380 * t * t, r = (7 + q() * 8) * (1 - 0.5 * t); g.fillStyle = `rgba(${col},${1 - t * 0.6})`; g.beginPath(); g.arc(xx, yy, r, 0, 7); g.fill(); g.strokeStyle = `rgba(34,8,30,${0.8 * (1 - t)})`; g.lineWidth = 2; g.stroke(); } }
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-900, 0, bounce(t)), squash(t)]; };

// ---------------- B: USDA, one whole can of kidney beans with its liquid: 436 g, about 1,100 mg sodium (11 cubes, 1 cube ~ 100 mg)
const SX = 320, SCT = 1270, CANB = { w: 280, h: 330 };
const GRID = (k) => { const r = Math.floor(k / 4), c = k % 4; return [612 + c * 88, 1394 - r * 88]; };
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#F1F4FF', '#4A66E6', f, 201, 540, 1000, cam); counter(g, 1430, '#DCE3FB');
  const endA = 1 - seg(f, E.whipBC - 2, E.whipBC + 6), hiW = seg(f, E.whole, E.whole + 8) * (1 - seg(f, E.liqL, E.liqL + 10)), glowK = seg(f, E.k1100, E.k1100 + 6) * (1 - seg(f, E.k1100 + 14, E.k1100 + 40));
  drawScale(g, SX, SCT, 340, null, jit, hiW, true); scaleText(g, SX, SCT, 340, `${Math.round(436 * eo(seg(f, E.canLand, E.canLand + 16)))} g`);
  const [dy, [sx, sy]] = landY(f, E.canLand), cy = SCT - CANB.h / 2 - CANB.w * 0.17 - 6, look = f < E.cubes ? [0.2, -0.6] : [0.8, 0.3];
  const wh = Math.sin(Math.PI * seg(f, E.whole, E.whole + 12)) * 34, [wx, wy] = squash(0.62 + 0.38 * seg(f, E.whole + 8, E.whole + 16)), kid = (i) => Math.sin(Math.PI * seg(f, E.kid + i * 4, E.kid + 16 + i * 4)) * 40;
  g.save(); g.translate(SX, SCT + dy - wh); g.scale(sx * wx, sy * wy); g.translate(-SX, -SCT);
  tinCan(g, SX, cy, CANB.w, CANB.h, { inner: (top) => { [[-0.2, -24, -0.12], [0.2, -34, 0.14]].forEach(([u, ddy, r], i) => bean(g, u * CANB.w, top + ddy - kid(i) - Math.sin(Math.PI * seg(f, E.k1100 + i * 4, E.k1100 + 14 + i * 4)) * 22, 132, { rot: r, noShadow: true, face: { look, blink: (f + i * 31) % 89 > 84 ? 1 : 0, mood: f > E.k1100 ? -0.5 : 0.5 }, arms: f > E.k1100 ? [0.9, 0.9] : [0.75, 0.75] })); } });
  g.restore();
  splash(g, SX, cy - CANB.h / 2 - 10, seg(f, E.liqL, E.liqL + 20), 10, 230);
  // the sodium leaves the can as 11 cubes and stacks up 4-4-3 on the counter
  for (let k = 0; k < 11; k++) { const l = E.cubes + k * 2.4, t = seg(f, l, l + 12); if (t <= 0) continue; const [gx, gy] = GRID(k);
    const [x, y] = flight({ x: SX + 10, y: cy - CANB.h / 2 - 20 }, { x: gx, y: gy }, eio(t), 260 - k * 6), [qx, qy] = squash(0.62 + 0.38 * seg(f, l + 10, l + 16));
    g.save(); g.translate(x, y + 35); g.scale(qx, qy); saltCube(g, 0, -35, 70, 1, (1 - t) * 4, glowK); g.restore(); }
  label(g, '1 CUBE ≈ 100 mg', 724, 1118, 50, WHITE, seg(f, E.cubes + 30, E.cubes + 38) * endA, 0, 320);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.whole - 6, E.whole)), -0.02, 720);
  label(g, 'WHOLE CAN', 540, 650, 150, WHITE, seg(f, E.whole, E.whole + 8) * (1 - seg(f, E.liqL - 6, E.liqL)), -0.02, 720);
  label(g, '+ LIQUID', 540, 650, 150, '#FFE08A', seg(f, E.liqL, E.liqL + 8) * (1 - seg(f, E.k1100 - 6, E.k1100)), -0.02, 720);
  kinetic(g, '≈ 1,100 mg', 540, 658, 170, YELLOW, seg(f, E.k1100, E.k1100 + 8) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.k1100, -0.03, 720);
  label(g, 'SODIUM', NX[1], 812, 72, WHITE, seg(f, E.sodL, E.sodL + 8) * endA, 0, 330);
}
// ---------------- C: drained: the beans keep about 600 mg (6 cubes); nearly half (5 cubes) pours away with the liquid
const COL = { x: 440, y: 1060, w: 460 }, BWL = { x: 440, y: 1400, w: 500 };
const ON_BEANS = (j) => [COL.x - 165 + j * 66, COL.y - 112 + Math.abs(j - 2.5) * 10], IN_BOWL = (j) => [BWL.x - 160 + j * 80, BWL.y - 6 + (j % 2) * 10];
function sceneDrain(g, f, jit, cam) {
  bgScene(g, '#FFF3E8', '#E3683A', f, 221, 540, 1000, cam); counter(g, 1540, '#F9D9C4');
  const tip = eio(seg(f, E.drain - 8, E.drain + 6)), outC = eio(seg(f, E.k600 + 8, E.k600 + 24)), pour = seg(f, E.drain + 2, E.drain + 8) * (1 - seg(f, E.k600, E.k600 + 8));
  const canX = lerp(lerp(1020, 770, eo(seg(f, E.whipBC, E.whipBC + 12))), 1180, outC), canY = lerp(840, 500, outC), rot = lerp(-0.5, -2.05, tip);
  const half = seg(f, E.half, E.half + 8), away = eio(seg(f, E.bowlOut, E.bowlOut + 22)), k6 = seg(f, E.k600, E.k600 + 6) * (1 - seg(f, E.k600 + 14, E.k600 + 40));
  const [lx, ly] = canLip(canX, canY, 280, 360, rot);
  // catch bowl (slides away on "pours away"); its 5 cubes arrive through the colander
  const bc = []; for (let j = 0; j < 5; j++) { const l = E.split + 6 + j * 3; if (f >= l + 14) { const [x, y] = IN_BOWL(j); bc.push([x, y, 56, 1, half * (1 - half) * 4 + 0.6 * half * (1 - away)]); } }
  g.save(); g.translate(away * 760, 0); g.translate(BWL.x, BWL.y); g.rotate(away * 0.35); g.translate(-BWL.x, -BWL.y);
  brineBowl(g, BWL.x, BWL.y, BWL.w, 0.7 * seg(f, E.drain + 10, E.drain + 60), f, bc, '#3E7CC4'); g.restore();
  if (away > 0 && away < 1) speedLines(g, Math.sin(Math.PI * away) * 0.7, 77);
  drips(g, COL.x, COL.y + 180, 240, 140, f, seg(f, E.drain + 10, E.drain + 16) * (1 - seg(f, E.half + 10, E.half + 30)), '226,184,101', 4);
  // colander with the beans
  colBack(g, COL.x, COL.y, COL.w); beanDome(g, COL.x, COL.y - 4, COL.w, Math.round(14 * seg(f, E.beansIn - 4, E.beansIn + 14)), 3, 72);
  [[-112, -48, -0.15], [0, -68, 0.05], [112, -48, 0.18]].forEach(([dx, dy, r], i) => { const l = E.beansIn + i * 4, t = seg(f, l, l + 12); if (t <= 0) return;
    const [x, y] = flight({ x: lx, y: ly }, { x: COL.x + dx, y: COL.y + dy }, eio(t), 120), [sx, sy] = squash(0.62 + 0.38 * seg(f, l + 10, l + 18)), cheer = seg(f, E.half + 4 + i * 3, E.half + 14 + i * 3);
    g.save(); g.translate(x, y + 40); g.scale(sx, sy); bean(g, 0, -40 - Math.sin(Math.PI * cheer) * 20, 136, { rot: r + (1 - t) * 3, noShadow: true, face: { look: f > E.half ? [i === 2 ? 0.5 : 0.2, 0.7] : [0, -0.5], blink: (f + i * 23) % 91 > 86 ? 1 : 0, mood: f < E.k600 ? 0.2 : 0.8 }, arms: [0.3 + 0.7 * cheer, 0.3 + 0.7 * cheer] }); g.restore(); });
  colFront(g, COL.x, COL.y, COL.w);
  // 11 cubes leave the can: 6 stay on the beans, 5 slip through into the bowl
  for (let k = 0; k < 11; k++) { const stay = k < 6, j = stay ? k : k - 6, l = E.split + (stay ? j * 2 : 6 + j * 3), t = seg(f, l, l + 14); if (t <= 0) continue; if (!stay && f >= l + 14) continue;
    const to = stay ? ON_BEANS(j) : IN_BOWL(j), mid = stay ? null : [COL.x + (j - 2) * 30, COL.y + 40];
    let x, y; if (stay) [x, y] = flight({ x: lx, y: ly }, { x: to[0], y: to[1] }, eio(t), 120); else if (t < 0.55) [x, y] = flight({ x: lx, y: ly }, { x: mid[0], y: mid[1] }, eio(t / 0.55), 100); else [x, y] = [lerp(mid[0], to[0], eio((t - 0.55) / 0.45)), lerp(mid[1], to[1], (t - 0.55) / 0.45)];
    saltCube(g, x, y, stay ? 54 : 56, stay || t < 0.3 || t > 0.6 ? 1 : 0.55, (1 - t) * 3, stay ? k6 : 0); }
  if (f < E.whipCD + 12 && outC < 1) { tinCan(g, canX, canY, 280, 360, { rot, noLid: true, inner: (top) => bean(g, 0, top - 30, 112, { rot: -rot, noShadow: true, face: { look: [-0.6, 0.5], blink: f % 83 > 79 ? 1 : 0, mood: 0.5 }, arms: [0.9, 0.9] }) });
    if (pour > 0) brine(g, arcPts(lx, ly, Math.sin(rot), -Math.cos(rot), COL.x + 30, COL.y - 30), 34, f, pour); }
  label(g, 'DRAINED', 540, 650, 150, WHITE, seg(f, E.drain, E.drain + 8) * (1 - seg(f, E.k600 - 6, E.k600)), -0.02, 720);
  kinetic(g, '≈ 600 mg', 540, 658, 170, YELLOW, seg(f, E.k600, E.k600 + 8) * (1 - seg(f, E.half - 6, E.half)), f, E.k600, -0.03, 720);
  kinetic(g, 'NEARLY HALF', 540, 655, 140, YELLOW, half * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.half, -0.03, 720);
  label(g, 'POURS AWAY', 540, 812, 80, WHITE, seg(f, E.away, E.away + 8) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), 0, 640);
}
// ---------------- D: rinsed: USDA per 100 g of beans 231 -> 208 mg; then protein: whole can 22.8 g vs drained beans 21.2 g
const COLR = { y: 1230, w: 440 };
function sceneRinse(g, f, jit, cam) {
  bgScene(g, '#E8FFFA', '#1EA39A', f, 241, 540, 1000, cam); counter(g, 1450, '#CDF2EA');
  const tin = eo(seg(f, E.tapIn, E.tapIn + 10)), tout = eio(seg(f, E.tapOut, E.tapOut + 14)), run = seg(f, E.rinse - 2, E.rinse + 4) * (1 - seg(f, E.tapOff, E.tapOff + 5));
  const cx = lerp(540, 280, eio(seg(f, E.bars - 8, E.bars + 8))), fl = seg(f, E.stays, E.stays + 10), barT = (i) => seg(f, E.bars + i * 5, E.bars + 22 + i * 5);
  colBack(g, cx, COLR.y, COLR.w); beanDome(g, cx, COLR.y - 4, COLR.w, 14, 3, 70);
  [[-108, -46, -0.15], [0, -66, 0.05], [108, -46, 0.18]].forEach(([dx, dy, r], i) => { const sh = run * Math.sin(f * 0.6 + i * 2) * 0.12, hop = Math.sin(Math.PI * seg(f, E.stays + i * 3, E.stays + 14 + i * 3)) * 26;
    bean(g, cx + dx, COLR.y + dy - hop, 132, { rot: r + sh, noShadow: true, wet: f > E.rinse + 6, seed: i, face: { look: run > 0.5 ? [0, -0.9] : [i ? -0.3 : 0.3, -0.4], blink: run > 0.5 ? 0.6 : ((f + i * 27) % 89 > 84 ? 1 : 0), mood: 0.9 }, arms: run > 0.5 ? [0.6 + 0.3 * Math.sin(f * 0.5 + i), 0.6 + 0.3 * Math.cos(f * 0.5 + i)] : [0.3 + 0.7 * fl, 0.3 + 0.7 * fl] }); });
  colFront(g, cx, COLR.y, COLR.w);
  bubbles(g, cx, COLR.y - 30, 300, f, run, 9);
  drips(g, cx, COLR.y + 176, 240, 120, f, run, '190,232,255', 8);
  // a few salt grains wash out under the colander while the water runs
  for (let i = 0; i < 10; i++) { const q = rng(820 + i), t = (f * 0.04 + q()) % 1; g.save(); g.globalAlpha *= run * (1 - t); g.translate(cx + (q() - 0.5) * 220, COLR.y + 190 + t * 140); g.rotate(f * 0.1 + i); g.fillStyle = '#FFFFFF'; g.fillRect(-6, -6, 12, 12); g.strokeStyle = OUTLINE; g.lineWidth = 2; g.strokeRect(-6, -6, 12, 12); g.restore(); }
  if (tin > 0 && tout < 1) { const ox = (1 - tin) * 700 + tout * 700, oy = -tout * 200; water(g, 560 + ox, 1016 + oy, COLR.y - 64, 56, f, run); tap(g, 560 + ox, 1010 + oy, 260, seg(f, E.tapOff - 2, E.tapOff + 8)); }
  // protein bars: whole can (incl. liquid) vs drained beans
  [[620, 22.8, 'CAN'], [800, 21.2, 'BEANS']].forEach(([x, v, nm], i) => { const t = barT(i); if (t <= 0) return; pBar(g, x, 1356, v * 15, 116, t);
    label(g, `${v.toFixed(1)} g`, x, 1356 - v * 15 * eo(t) - 30, 60, '#FFB08A', seg(t, 0.5, 1), 0, 160); label(g, nm, x, 1408, 50, WHITE, seg(t, 0.2, 0.6), 0, 160); });
  kinetic(g, 'RINSE', 540, 655, 170, WHITE, seg(f, E.rinse, E.rinse + 8) * (1 - seg(f, E.per100 - 6, E.per100)), f, E.rinse, -0.03, 720);
  label(g, 'PER 100 g', 540, 650, 140, WHITE, seg(f, E.per100, E.per100 + 8) * (1 - seg(f, E.dips - 6, E.dips)), -0.02, 720);
  kinetic(g, `231 → ${Math.round(lerp(231, 208, eio(seg(f, E.dips + 2, E.dips + 18))))} mg`, 540, 655, 130, YELLOW, seg(f, E.dips, E.dips + 8) * (1 - seg(f, E.prot - 6, E.prot)), f, E.dips, -0.03, 720);
  label(g, 'PER 100 g', 540, 750, 64, WHITE, seg(f, E.dips + 6, E.dips + 14) * (1 - seg(f, E.prot - 6, E.prot)), 0, 640);
  label(g, 'PROTEIN', 540, 650, 150, '#FFB08A', seg(f, E.prot, E.prot + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), -0.02, 720);
  kinetic(g, 'MOST STAYS ✓', 540, 812, 84, YELLOW, seg(f, E.stays, E.stays + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), f, E.stays, -0.02, 640);
}
// ---------------- E: payoff: a bowl of drained, rinsed beans cheering; drain + rinse, same beans, less salt
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1200, 500, '200,225,255', 0.3);
  const ch = seg(f, E.less, E.less + 10), dr = seg(f, E.dr, E.dr + 10);
  cBowlBack(g, 540, 1270, 760); beanDome(g, 540, 1266, 760, 26, 11, 94);
  [[-195, -90, -0.2], [0, -126, 0.04], [195, -90, 0.2]].forEach(([dx, dy, r], i) => { const hop = Math.sin(Math.PI * seg(f, E.less + i * 4, E.less + 16 + i * 4)) * 34;
    bean(g, 540 + dx, 1270 + dy - hop, 232, { rot: r, noShadow: true, face: { look: [i === 0 ? 0.4 : i === 2 ? -0.4 : 0, -0.4], blink: (f + i * 25) % 89 > 84 ? 1 : 0, mood: 0.7 + 0.3 * ch }, arms: [0.4 + 0.6 * ch, 0.4 + 0.6 * ch] }); });
  cBowlFront(g, 540, 1270, 760, '#E0472F');
  // two leftover salt cubes hop out of the bowl and pop
  [[820, 1010, 60], [900, 1100, 52]].forEach(([x, y, s], i) => { const t = seg(f, E.less + i * 4, E.less + 14 + i * 4); if (t < 1) saltCube(g, lerp(x - 120, x, eo(t)), y - Math.sin(Math.PI * t) * 90, s * (1 - 0.5 * t), seg(f, E.dr + 10, E.dr + 18) * (1 - t), t * 3); burstFX(g, x, y - 20, seg(f, E.less + 12 + i * 4, E.less + 26 + i * 4), 10, 80, 10); });
  for (let i = 0; i < 6; i++) { const q = rng(640 + i); sparkle(g, 150 + q() * 780, 860 + q() * 200, 9 + q() * 8, ch * Math.abs(Math.sin(f * 0.18 + i))); }
  kinetic(g, 'DRAIN + RINSE', 540, 655, 130, WHITE, dr * (1 - seg(f, E.same - 6, E.same)), f, E.dr, -0.03, 720);
  label(g, 'SAME BEANS', 540, 650, 140, WHITE, seg(f, E.same, E.same + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), -0.02, 720);
  kinetic(g, 'LESS SALT ✓', 540, 812, 96, YELLOW, ch * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.less, -0.02, 640);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const p = eio(seg(f, E.hw0 + 4, E.liq + 4)); z *= 1 + 0.06 * p; cx += 20 * p; cy += 50 * p; }
  const kicks = [E.liq, E.k1100, E.k600, E.half, E.dips, E.stays, E.less].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.canLand + 1, 9), shake(f, E.beansIn + 12, 6)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: a cobalt square wipe; two kidney beans high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#BCD6FF'); gr.addColorStop(0.55, '#2D62DE'); gr.addColorStop(1, '#06154A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(222,236,255,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.hi5 - 10, E.hi5) * (1 - seg(f, E.hi5 + 16, E.hi5 + 26)), my = lerp(1780, 1060, pop);
  bean(g, lerp(330, 405, hi5), my + Math.sin(f * 0.13) * 8, 290, { rot: -0.12 + 0.15 * hi5, face: { look: [0.6, -0.2], mood: 1, blink: f % 89 > 84 ? 1 : 0 }, arms: [0.2, 0.6 + 0.5 * hi5] });
  bean(g, lerp(750, 675, hi5), my + Math.sin(f * 0.13 + 1) * 8, 290, { rot: 0.12 - 0.15 * hi5, flip: true, face: { look: [-0.6, -0.2], mood: 1, blink: f % 97 > 92 ? 1 : 0 }, arms: [0.2, 0.6 + 0.5 * hi5] });
  if (hi5 > 0.9) burstFX(g, 540, my - 130, seg(f, E.hi5, E.hi5 + 14), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, vertical whip, zoom-dive into the colander, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, sceneDrain, sceneRinse, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'whipV' }, { at: E.whipCD, d: 12, type: 'dive', x: COL.x, y: COL.y + 20, col: '#BFF3EA' }, { at: E.whipDE, d: 12, type: 'whip' }];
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
