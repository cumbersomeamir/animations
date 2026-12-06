// ---------------- frame-0 candidates (same deep-ocean stage): A = two open cans, nine golden omega-3 drops float over the salmon and two over the tuna (illustrative 9 : 2,
// computed 9.2 : 1.9 at 100 mg a drop), "WHICH CAN?"; B = the same cans under two glass gauge tubes filled to scale (9.2 vs 1.9 drops), "SAME 3 OZ?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#2C6EA8'); bg.addColorStop(0.55, '#0F3560'); bg.addColorStop(1, '#05132A'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(200,230,255,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(910 + i); const y = ((q() * 1500 + 700 - ph * (1 + q() * 1.5)) % 1100 + 1100) % 1100 + 560, x = 120 + q() * 840 + Math.sin(ph * 0.05 + i) * 8; g.strokeStyle = 'rgba(200,235,255,0.28)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 7 + q() * 9, 0, 7); g.stroke(); }
  g.fillStyle = '#071C38'; g.beginPath(); g.ellipse(540, 1690, 820, 190, 0, 0, 7); g.fill();
}
const HOOK_DROPS = [[-135, 1062], [-45, 1062], [45, 1062], [135, 1062], [-90, 960], [0, 960], [90, 960], [-45, 858], [45, 858]], SX = 290, TX = 790;
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, SX, 980, 380, '255,200,90', 0.42);
  const hop = (k) => (still ? 0 : Math.sin(Math.PI * seg(f, E.hop + k, E.hop + k + 12)) * 30);
  const glint = still ? 0 : Math.sin(Math.PI * seg(f, E.glint, E.glint + 16)), shrug = still ? 0 : Math.sin(Math.PI * seg(f, E.sBoing - 4, E.sBoing + 14));
  const hs = hop(0), ht = hop(3);
  canM(g, SX, 1450 - hs, 330, 'salmon', ph, { look: [0.15, -0.85], mood: 1, glow: 0.45 + 0.4 * glint, arms: [0.55, 0.75], blink: !still && f % 89 > 84 ? 1 : 0 });
  HOOK_DROPS.forEach(([dx, y], i) => { const b = still ? 0 : (Math.sin(f * 0.1 + i * 0.9) - Math.sin(i * 0.9)) * 6; /* anchored so frame 0 equals the thumbnail */ drop(g, SX + dx, y - hs - b, 32, { glow: 0.55 + 0.45 * glint, face: i === 5, look: [0.5, 0.2] }); });
  const look = still || f < E.look ? [-0.25, -0.85] : [-0.85, -0.45];
  canM(g, TX, 1450 - ht, 330, 'tuna', ph, { look, mood: 0.25 - 0.4 * shrug, arms: [0.2 + 0.55 * shrug, 0.2 + 0.55 * shrug], blink: !still && f % 97 > 92 ? 1 : 0 });
  [[-45, 1062], [45, 1062]].forEach(([dx, y], i) => drop(g, TX + dx, y - ht - (still ? 0 : (Math.sin(f * 0.1 + i * 1.3) - Math.sin(i * 1.3)) * 6), 32, { glow: 0.3 }));
  if (!still) burstFX(g, SX, 960, seg(f, E.glint - 2, E.glint + 14), 160, 290, 14, '255,220,120');
  for (let i = 0; i < 5; i++) { const q = rng(330 + i); sparkle(g, SX - 160 + q() * 320, 820 + q() * 300, 9 + q() * 8, 0.55 * Math.abs(Math.sin(ph * 0.15 + i))); }
}
function tubeStack(g, cx, top, bot, w, n, prog, f, glow = 0) {
  /* glass gauge tube with golden drops stacked two per row, one drop per 100 mg (the last drop clipped to its fraction); prog(i) = flight 0..1 of drop i out of the can below */
  tubeGlass(g, cx, top, bot, w, false); const row = (bot - top - 10) / 5, r = Math.min(row * 0.27, w * 0.15), dx = w * 0.24;
  for (let i = 0; i < Math.ceil(n - 1e-6); i++) { const t = prog(i); if (t <= 0) continue; const tx = cx + (i % 2 ? dx : -dx), ty = bot - 6 - row * (Math.floor(i / 2) + 0.5) + r * 0.05, y = t < 1 ? lerp(bot + 120, ty, eio(t)) : ty;
    drop(g, t < 1 ? lerp(cx, tx, eio(t)) + Math.sin(Math.PI * t) * 26 * (i % 2 ? 1 : -1) : tx, y, r, { glow: t < 1 ? 0.6 : glow, clip: Math.min(1, n - i) }); }
  tubeGlass(g, cx, top, bot, w, true);
}
const stackTop = (top, bot, n) => bot - 6 - ((bot - top - 10) / 5) * Math.ceil(n / 2);
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, SX, 1000, 360, '255,200,90', 0.4);
  [[SX, 9.16, 'salmon'], [TX, 1.9, 'tuna']].forEach(([cx, n, kind], ti) => {
    tubeStack(g, cx, 836, 1184, 156, n, () => 1, ph, ti ? 0.25 : 0.5);
    canM(g, cx, 1450, 300, kind, ph, { look: ti ? [-0.5, -0.85] : [0.2, -0.9], mood: ti ? 0.1 : 1, glow: ti ? 0 : 0.4 });
  });
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['WHICH', 'CAN?'] : ['SAME', '3 OZ?'];
  label(g, l1, 540, big ? 578 : 600, big ? 170 : 136, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 790 : 770, big ? 240 : 184, YELLOW, a, -0.03, big ? 790 : 720);
}
const WIN = 'A';
function sceneHook(g, f) { if (WIN === 'A') heroA(g, f); else heroB(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- B: proof: the same 3 oz (85 g) serving; drops rise out of each can into a gauge tube, 1 drop = 100 mg EPA+DHA (salmon 9.16, tuna 1.90)
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
function sceneProof(g, f, jit, cam) {
  bgScene(g, '#E6F6FF', '#4A97CF', f, 133, 540, 1000, cam); counter(g, 1440, '#EAF6FD');
  const TOP = 770, BOT = 1200, TW = 150, five = seg(f, E.x5, E.x5 + 8);
  const C = [{ cx: 300, f0: E.canL, kind: 'salmon', n: 9.16, d0: E.dropsS, gap: 2.6, mg: '900 mg', m0: E.mg900 }, { cx: 780, f0: E.canR, kind: 'tuna', n: 1.9, d0: E.dropsT, gap: 4, mg: '200 mg', m0: E.mg200 }];
  C.forEach((c, ci) => {
    if (f < c.f0 - 8) return; const land = bounce(seg(f, c.f0 - 8, c.f0 + 10)), dy = lerp(-900, 0, land), [sx, sy] = squash(seg(f, c.f0 - 8, c.f0 + 10));
    const ta = eo(seg(f, Math.max(E.dropsS - 12, c.f0 + 10), Math.max(E.dropsS - 2, c.f0 + 20)));
    if (ta > 0) { g.save(); g.globalAlpha = ta; g.translate(c.cx, BOT); g.scale(1, lerp(0.3, 1, ta)); g.translate(-c.cx, -BOT); tubeStack(g, c.cx, TOP, BOT, TW, c.n, (i) => seg(f, c.d0 + i * c.gap, c.d0 + i * c.gap + 12), f, ci === 0 ? 0.25 + 0.45 * five : 0.15); g.restore(); }
    const fill = seg(f, c.d0, c.d0 + Math.ceil(c.n) * c.gap + 12), look = f < c.d0 ? [ci ? -0.3 : 0.3, 0.2] : [ci ? -0.15 : 0.15, -0.9];
    canM(g, c.cx, 1440 + dy, 250, c.kind, f, { look, mood: ci ? 0.3 - 0.5 * five : 0.6 + 0.4 * fill, sx, sy, glow: ci === 0 ? 0.55 * five : 0, arms: ci === 0 ? [0.2, 0.2 + 0.7 * five] : [0.2, 0.2] });
    chip(g, c.cx - (ci ? 24 : 0), stackTop(TOP, BOT, c.n) - 60, c.mg, GOLD_D, seg(f, c.m0, c.m0 + 6));
  });
  label(g, '3 OZ (85 g) EACH', 540, 625, 104, WHITE, seg(f, E.oz, E.oz + 8) * (1 - seg(f, E.epa - 6, E.epa)), -0.02, 760);
  label(g, 'EPA + DHA', 540, 625, 124, YELLOW, seg(f, E.epa, E.epa + 8) * (1 - seg(f, E.x5 - 6, E.x5)), -0.02, 700);
  kinetic(g, 'NEARLY 5×', 540, 630, 150, YELLOW, five, f, E.x5, -0.03, 720);
}

// ---------------- C: why: omega-3s are a type of fat; salmon is an oily fish (4.27 g fat per 3 oz) and this light tuna is lean (0.82 g); 1 cube = 1 g fat
function fatBox(g, x, yb, s, hgt, a = 1) {
  if (a <= 0 || hgt <= 0) return; const d = s * 0.28, yt = yb - hgt; g.save(); g.globalAlpha *= a; g.lineJoin = 'round';
  poly(g, [[x - s / 2, yt], [x - s / 2 + d, yt - d], [x + s / 2 + d, yt - d], [x + s / 2, yt]]); g.fillStyle = '#FFF9DE'; g.fill();
  poly(g, [[x + s / 2, yt], [x + s / 2 + d, yt - d], [x + s / 2 + d, yb - d], [x + s / 2, yb]]); g.fillStyle = '#E2C470'; g.fill();
  g.fillStyle = '#FFEDA6'; g.fillRect(x - s / 2, yt, s, hgt); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(x - s / 2 + s * 0.12, yt + Math.min(hgt * 0.15, s * 0.12), s * 0.3, Math.min(s * 0.1, hgt * 0.3));
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.strokeRect(x - s / 2, yt, s, hgt); poly(g, [[x - s / 2, yt], [x - s / 2 + d, yt - d], [x + s / 2 + d, yt - d], [x + s / 2 + d, yb - d], [x + s / 2, yb]], false); g.stroke(); g.beginPath(); g.moveTo(x + s / 2, yt); g.lineTo(x + s / 2 + d, yt - d); g.stroke(); g.restore();
}
function fatStack(g, cx, yb, s, n, prog, from) {
  for (let i = 0; i < Math.ceil(n - 1e-6); i++) { const t = prog(i); if (t <= 0) continue; const hgt = s * Math.min(1, n - i), tyb = yb - i * s, [x, y] = flight(from, { x: cx, y: tyb }, eio(t), 120); fatBox(g, x, y, s, hgt, 1); }
}
function sceneFat(g, f, jit, cam) {
  bgScene(g, '#FFF3E6', '#F0A07A', f, 141, 540, 1000, cam); counter(g, 1440, '#FBE3CF');
  g.fillStyle = '#B9874F'; g.beginPath(); g.roundRect(70, 1318, 940, 150, 46); g.fill(); g.fillStyle = '#E9C28E'; g.beginPath(); g.roundRect(70, 1296, 940, 140, 46); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  g.strokeStyle = 'rgba(150,100,50,0.35)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(130 + i * 40, 1320 + i * 22); g.bezierCurveTo(400, 1300 + i * 24, 700, 1350 + i * 18, 950, 1322 + i * 20); g.stroke(); }
  const oil = seg(f, E.fat, E.fat + 10), oily = seg(f, E.oily, E.oily + 8), hopT = Math.sin(Math.PI * seg(f, E.tunaHop, E.tunaHop + 12)) * 34, hopS = Math.sin(Math.PI * seg(f, E.oily, E.oily + 12)) * 30;
  const q = back(seg(f, E.why, E.why + 10)) * (1 - seg(f, E.fat - 6, E.fat)), bobS = Math.sin(f * 0.11) * 7, bobT = Math.sin(f * 0.11 + 1.6) * 7;
  chunkM(g, 300, 1232 - hopS - bobS, 370, 'salmon', f, { look: f < E.cubesS ? [0.2 + 0.25 * Math.sin(f * 0.07), -0.6] : [0, -1], mood: 1, blink: f % 83 > 78 ? 1 : 0, sx: 1 + 0.02 * Math.sin(f * 0.22), sy: 1 - 0.02 * Math.sin(f * 0.22), oil: Math.max(oil, 0.6 * oily), glow: 0.4 * oil * (1 - 0.5 * seg(f, E.lean, E.lean + 8)) });
  chunkM(g, 780, 1232 - hopT - bobT, 370, 'tuna', f, { look: f < E.tunaHop ? [-0.6, -0.3 + 0.2 * Math.sin(f * 0.09)] : [0, -1], mood: 0.6, blink: f % 97 > 92 ? 1 : 0, sx: 1 + 0.02 * Math.sin(f * 0.22 + 1.6), sy: 1 - 0.02 * Math.sin(f * 0.22 + 1.6) });
  fatStack(g, 300, 1112, 72, 4.27, (i) => seg(f, E.cubesS + i * 5, E.cubesS + i * 5 + 12), { x: 300, y: 1230 });
  fatStack(g, 780, 1112, 72, 0.82, () => seg(f, E.cubeT, E.cubeT + 12), { x: 780, y: 1230 });
  chip(g, 300, 1112 - 72 * 4.27 - 84, '4.3 g', '#9A6A00', seg(f, E.cubesS + 26, E.cubesS + 32));
  chip(g, 780, 1112 - 72 * 0.82 - 84, '0.8 g', '#9A6A00', seg(f, E.cubeT + 10, E.cubeT + 16));
  if (q > 0) { g.save(); g.translate(540, 1000 + Math.sin(f * 0.15) * 14); g.scale(q, q); g.rotate(0.12 + Math.sin(f * 0.2) * 0.12); g.lineJoin = 'round'; g.font = '900 220px NDisplay'; g.textAlign = 'center'; g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeText('?', 0, 0); text(g, '?', 0, 0, '900 220px NDisplay', '#FFFFFF', 'center', 0, 'deco'); g.restore(); }
  label(g, 'A TYPE OF FAT', 540, 630, 124, YELLOW, oil * (1 - seg(f, E.oily - 6, E.oily)), -0.02, 720);
  label(g, 'OILY FISH', 540, 630, 140, '#FFE8A0', oily * (1 - seg(f, E.lean - 6, E.lean)), -0.02, 700);
  label(g, '< 1 g FAT', 540, 630, 140, WHITE, seg(f, E.lean, E.lean + 8), -0.02, 700);
}

// ---------------- D: your body needs omega-3s from food, to build brain cells: drops from a forkful of salmon fly to a brain and become cells
const LAND = [[-0.55, -0.3], [0.52, -0.38], [-0.12, -0.6], [0.3, 0.12], [-0.62, 0.22], [0.66, 0.02], [0.08, -0.25]];
function sceneBrain(g, f, jit, cam) {
  bgScene(g, '#FFF0FB', '#C27AD6', f, 151, 600, 1000, cam);
  const BX = 630, BY = 1020, S = 240, pop = back(seg(f, E.brain - 4, E.brain + 10)), fk = eo(seg(f, E.fork, E.fork + 14)), ang = -0.72;
  const FS = 430, fx = lerp(-260, 250, fk), fy = lerp(1760, 1420, fk) + Math.sin(f * 0.12) * 5, px = fx + Math.cos(ang) * FS * 0.2, py = fy + Math.sin(ang) * FS * 0.2;
  const cells = LAND.map((_, i) => E.drops + i * 4 + 14), built = seg(f, E.cells, E.cells + 20);
  const hungry = seg(f, E.fork + 4, E.fork + 10) * (1 - seg(f, E.drops + 2, E.drops + 8));
  brainM(g, BX, BY, S, f, { sx: pop, sy: pop, look: f < E.fork + 4 ? [-0.2, -0.3] : f < E.drops + 20 ? [-0.8, 0.6] : [-0.2, -0.5], mood: 0.4 + 0.6 * built, mouth: hungry, arms: [0.2 + 0.7 * built, 0.2 + 0.7 * built], glow: 0.6 * built });
  LAND.forEach(([u, v], i) => neuron(g, BX + u * S * pop, BY + v * S * 0.74 * pop, 15, seg(f, cells[i], cells[i] + 8), i * 0.7));
  if (fk > 0) forkS(g, fx, fy, ang, FS, f);
  LAND.forEach(([u, v], i) => { const t = seg(f, E.drops + i * 4, E.drops + i * 4 + 14); if (t <= 0 || t >= 1) return; const [x, y] = flight({ x: px, y: py - 10 }, { x: BX + u * S, y: BY + v * S * 0.74 }, eio(t), 170); drop(g, x, y, 20, { glow: 0.7 }); });
  for (let i = 0; i < 6; i++) { const q = rng(620 + i); sparkle(g, BX - 260 + q() * 520, BY - 250 + q() * 420, 9 + q() * 8, built * Math.abs(Math.sin(f * 0.18 + i))); }
  label(g, 'FROM FOOD', 540, 630, 140, WHITE, seg(f, E.food, E.food + 8) * (1 - seg(f, E.cells - 6, E.cells)), -0.02, 700);
  label(g, 'BRAIN CELLS', 540, 630, 136, YELLOW, seg(f, E.cells, E.cells + 8), -0.02, 720);
}

// ---------------- E: payoff: for more omega-3s pick salmon (9 drops vs 2, computed 9.2 vs 1.9); calories per 3 oz 117 vs 73 kcal, +44 kcal
const PAY_DROPS = [[-70, 1120], [0, 1120], [70, 1120], [-70, 1045], [0, 1045], [70, 1045], [-70, 970], [0, 970], [70, 970]];
function scenePayoff(g, f, jit, cam) {
  bgScene(g, '#E9FFF6', '#4FB995', f, 161, 540, 1050, cam);
  g.fillStyle = '#2F8F6E'; g.beginPath(); g.ellipse(540, 1590, 760, 170, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(540, 1560, 640, 110, 0, 0, 7); g.fill();
  const ps = back(seg(f, E.pay - 4, E.pay + 10)), pt = back(seg(f, E.pay, E.pay + 14)), pick = seg(f, E.pick, E.pick + 10), hopS = Math.sin(Math.PI * seg(f, E.pick, E.pick + 14)) * 40;
  const wink = f > E.wink && f < E.wink + 7 ? 1 : 0, nod = Math.sin(Math.PI * seg(f, E.k44, E.k44 + 14)) * 0.12;
  g.save(); g.translate(300, 1440); g.scale(ps, ps); g.translate(-300, -1440);
  canM(g, 300, 1440 - hopS, 270, 'salmon', f, { look: f < E.pick ? [0.4, -0.5] : [0.1, -0.9], mood: 1, glow: 0.65 * pick, arms: [0.3 + 0.55 * pick, 0.3 + 0.6 * pick], blink: wink });
  PAY_DROPS.forEach(([dx, y], i) => drop(g, 300 + dx, y - hopS - Math.sin(f * 0.1 + i) * 5, 24, { glow: 0.25 + 0.5 * pick }));
  g.restore();
  g.save(); g.translate(780, 1440); g.scale(pt, pt); g.translate(-780, -1440);
  canM(g, 780, 1440, 270, 'tuna', f, { look: f < E.pick ? [-0.4, -0.5] : [-0.8, -0.3], mood: 0.7, rot: nod, arms: [0.25, 0.25 + 0.5 * seg(f, E.k44, E.k44 + 8)] });
  [[-35, 1120], [35, 1120]].forEach(([dx, y], i) => drop(g, 780 + dx, y - Math.sin(f * 0.1 + i * 1.4) * 5, 24, { glow: 0.2 }));
  g.restore();
  const kb = seg(f, E.kcal - 4, E.kcal + 8) * (1 - seg(f, E.cta - 4, E.cta + 2));
  [[300, 117], [780, 73]].forEach(([cx, v], ci) => { const n = Math.round(lerp(0, v, eo(seg(f, E.kcal + ci * 3, E.kcal + 18 + ci * 3)))); flame(g, cx, 820 + Math.sin(f * 0.12 + ci) * 6, 0.8 * back(kb), n, kb); });
  label(g, 'PICK SALMON', 540, 630, 130, WHITE, pick * (1 - seg(f, E.k44 - 6, E.k44)), -0.02, 720);
  kinetic(g, '+44 kcal', 540, 630, 150, YELLOW, seg(f, E.k44, E.k44 + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.k44, -0.02, 680);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.dive + 18], [E.dive, E.whipBC + 12], [E.whipBC, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.glint, E.mg900, E.mg200, E.x5, E.oily, E.lean, E.cells, E.pick, E.k44].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.canL + 2, 8), shake(f, E.canR + 2, 8)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: a deep-ocean square wipe; salmon can and tuna can high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#2C6EA8'); gr.addColorStop(0.6, '#0F3560'); gr.addColorStop(1, '#05132A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(200,230,255,0.07)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1760, 1170, pop);
  canM(g, lerp(320, 385, hi5), my + Math.sin(f * 0.13) * 8, 250, 'salmon', f, { arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1 });
  canM(g, lerp(760, 695, hi5), my + Math.sin(f * 0.13 + 1) * 8, 250, 'tuna', f, { arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1 });
  if (hi5 > 0.9) burstFX(g, 540, my - 230, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, dive into the salmon can, whip, vertical whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneProof, sceneFat, sceneBrain, scenePayoff];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.dive, d: 18, type: 'dive', cx: 300, cy: 1250 }, { at: E.whipBC, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) hookWords(ctx, f, 1 - seg(f, 92, 100)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 9; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b - len / 2); ctx.lineTo(a, b + len / 2); } else { ctx.moveTo(b - len / 2, a); ctx.lineTo(b + len / 2, a); } ctx.stroke(); } ctx.restore(); }
function draw(f) {
  FRAME = f; const jit = rng(1000 + Math.floor(f / 2) * 2);
  let cur = 0; TRANS.forEach((t, i) => { if (f >= t.at + t.d / 2) cur = i + 1; });
  const ti = TRANS.findIndex((t) => f >= t.at && f < t.at + t.d);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (ti < 0) paintScene(g, cur, f, jit);
  else {
    const t = TRANS[ti], p = (f - t.at) / t.d; paintScene(gA, ti, f, jit); paintScene(gB, ti + 1, f, jit);
    if (t.type === 'whip' || t.type === 'whipV') { const e = eio(p), v = Math.sin(Math.PI * p), V = t.type === 'whipV'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      for (const [src, o0] of [[offA, -(V ? H : W) * e], [offB, (V ? H : W) * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, V ? 0 : o0, V ? o0 : 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, V ? 0 : o0 + k * 34 * v, V ? o0 + k * 34 * v : 0); } }
      g.globalAlpha = 1; speedLines(g, v, 900 + ti, V); }
    else { const e = eio(p); { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FFF3E6'); bg.addColorStop(1, '#F0A07A'); g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, W, H); } /* the incoming scene's background under the dive, so the margins never show stale pixels */
      g.save(); g.translate(t.cx, t.cy); const z = 1 + 7 * e * e; g.scale(z, z); g.translate(-t.cx, -t.cy); g.globalAlpha = 1 - seg(p, 0.3, 0.62); g.drawImage(offA, 0, 0); g.restore();
      g.save(); g.globalAlpha = seg(p, 0.3, 0.62); const s = lerp(0.75, 1, eo(seg(p, 0.3, 1))); g.translate(540, 1010); g.scale(s, s); g.translate(-540, -1010); g.drawImage(offB, 0, 0); g.restore();
      g.globalAlpha = 1; softGlow(g, 540, 1000, 900, '255,240,200', 0.6 * Math.sin(Math.PI * p)); }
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
