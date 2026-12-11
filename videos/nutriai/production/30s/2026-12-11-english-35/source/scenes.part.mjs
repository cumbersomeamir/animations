// ---------------- frame-0 candidates (same amber kitchen stage): A = a top-pan balance, level, with a 3-2-1 pyramid of six cups of raw spinach on the left
// and one cup of packed cooked spinach on the right, "6 CUPS / = 1 CUP?"; B = two identical cups (loose raw vs packed cooked) under calorie flames 7 and 41, "SAME / CUP?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#FFC94F'); bg.addColorStop(0.5, '#D9731C'); bg.addColorStop(1, '#3E1804'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,245,210,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(950 + i); softGlow(g, 60 + q() * 960, ((q() * 1500 - ph * (0.6 + q())) % 1500 + 1500) % 1500 + 500, 20 + q() * 40, '255,240,200', 0.16); }
  const vg = g.createLinearGradient(0, 250, 0, 980); vg.addColorStop(0, 'rgba(46,14,0,0.62)'); vg.addColorStop(1, 'rgba(46,14,0,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1280); /* darker field behind the headline */
  g.fillStyle = '#4A1E06'; g.beginPath(); g.ellipse(540, 1720, 860, 200, 0, 0, 7); g.fill();
}
const PY = 1310, SPAN = 560, CW = 140, HS = 1.06; /* hero group scaled about the base bottom (y PY + 150) */
function heroA(g, f, still = false, payoff = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1120, 460, '255,235,150', 0.35);
  let tilt = 0;
  if (!still && !payoff) tilt = 0.25 * Math.sin(Math.PI * seg(f, E.wob, E.same)) * Math.sin(seg(f, E.wob, E.same) * 9);
  if (payoff) { const c = seg(f, E.pop0, E.pop0 + 40); tilt = -0.75 * (1 - eio(c)) + (c > 0.95 ? 0.06 * Math.sin((f - E.pop0 - 38) * 0.6) * Math.exp(-(f - E.pop0 - 38) / 10) : 0); }
  g.save(); g.translate(540, PY + 150); g.scale(HS, HS); g.translate(-540, -(PY + 150));
  const [L, R] = balance(g, 540, PY, SPAN, tilt, ph);
  const bl = still ? 0 : f, blink = (p) => (!still && bl % p > p - 5 ? 1 : 0);
  const k = payoff ? (i) => seg(f, E.pop0 + i * 5, E.pop0 + i * 5 + 10) : () => 1;
  cupPyramid(g, L[0], L[1] - 4, CW, ph, k, { look: [0.6, -0.2], blink: blink(83), mood: 0.6 });
  const cw2 = 230, h2 = cw2 * 0.92, br = still ? 0 : Math.sin(f * 0.2) * 0.015;
  mcup(g, R[0], R[1] - 4, cw2, ph, { content: 'cooked', seed: 4 });
  clump(g, R[0], R[1] - 4 - h2 + 20, 206, 84, ph, { seed: 3, face: { look: [-0.6, -0.3], blink: blink(97), mood: 0.7 }, sx: 1 + br, sy: 1 - br });
  for (let i = 0; i < 5; i++) { const q = rng(350 + i); sparkle(g, 120 + q() * 840, 900 + q() * 200, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
  if (!still && !payoff) { const a = seg(f, E.tag, E.tag + 6); chip(g, L[0] + 30, PY + 78, '180 g', '#1F7A2C', a); chip(g, R[0] - 50, PY + 78, '180 g', '#1F7A2C', seg(f, E.tag + 4, E.tag + 10)); }
  g.restore();
}
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1120, 460, '255,235,150', 0.3);
  mcup(g, 290, 1330, 262, ph, { content: 'raw', leaves: 5, seed: 11, face: { look: [0.5, -0.6], mood: 0.6 } });
  mcup(g, 790, 1330, 262, ph, { content: 'cooked', seed: 6 });
  clump(g, 790, 1330 - 262 * 0.92 + 22, 230, 80, ph, { seed: 5, face: { look: [-0.5, -0.6], mood: 0.7 } });
  flame(g, 290, 905, 0.72, 7, 1); flame(g, 790, 905, 0.72, 41, 1);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['6 CUPS', '= 1 CUP?'] : ['SAME', 'CUP?'];
  label(g, l1, 540, big ? 604 : 600, big ? 156 : 136, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 766 : 760, big ? 178 : 160, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f) { if (WIN === 'A') heroA(g, f); else heroB(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 8, f0 + 10); return [lerp(-900, 0, bounce(t)), squash(t)]; };
// a fluffy mound of raw leaves standing on a point (base y)
function rawMound(g, x, y, s, f, face, n = 7, seed = 60) { const q = rng(seed); for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - 0.5 : 0, mid = i === Math.floor(n / 2); leaf(g, x + u * s * 0.9, y - (0.5 - Math.abs(u)) * s * 0.25, s * (0.85 + q() * 0.25 - Math.abs(u) * 0.3), u * 1.9 + Math.sin(f * 0.1 + i) * 0.03, { bend: 0.08 + q() * 0.06, seed: seed + i, face: mid ? face : null }); } }

// ---------------- B: superhook + heat in the pot: a heap of crisp leaves drops in; heat makes them go limp and sink
function scenePot(g, f, jit, cam) {
  bgScene(g, '#FFF3E6', '#F29A5E', f, 171, 540, 1000, cam); counter(g, 1395, '#FBE3CF');
  const heat = seg(f, E.heat, E.heat + 8), wilt = eio(seg(f, E.heat + 4, E.heat + 40));
  pot(g, 540, 1340, 560, f, 0.3 + 0.7 * heat, heat);
  const q = rng(88); const n = 9;
  for (let i = 0; i < n; i++) {
    const fall = bounce(seg(f, E.drop + i * 3, E.drop + i * 3 + 18)); if (fall <= 0) continue;
    const u = i / (n - 1) - 0.5, bx = 540 + u * 420 + (q() - 0.5) * 40, by = lerp(-300, 1000 - (0.5 - Math.abs(u)) * 90, fall) + wilt * (50 + 40 * Math.abs(u)), mid = i === 4;
    leaf(g, bx, by, 250 - Math.abs(u) * 60, u * 1.6 + (1 - fall) * 0.6 + wilt * u * 0.8, { bend: 0.08 + 0.9 * wilt, cooked: 0.8 * wilt, seed: 70 + i, face: mid ? { look: f < E.heat ? [0, -1] : [0, 0.6], blink: f % 89 > 84 ? 1 : 0, mood: f < E.heat ? 0.5 : -0.5 + wilt } : null });
  }
  potRim(g, 540, 1340, 560); /* leaves sink behind the rim */
  g.save(); const h = 560 * 0.62; g.beginPath(); g.rect(-300, 1340 - h, W + 600, 800); g.clip(); pot(g, 540, 1340, 560, f, 0, 0); g.restore();
  label(g, '?', 540, 705, 220, YELLOW, seg(f, E.q, E.q + 8) * (1 - seg(f, E.heat - 6, E.heat)), 0.08, 400);
  label(g, 'HEAT', 540, 650, 160, '#FFE0A0', heat * (1 - seg(f, E.dive - 6, E.dive)), -0.02, 700);
}
// ---------------- C: inside the leaf (illustrative cutaway): firm cells with pressure; heat -> cells sag, trapped air escapes, the leaf goes limp
function sceneCells(g, f, jit, cam) {
  bgScene(g, '#F4F0FF', '#8F7CE0', f, 191, 540, 1000, cam);
  const p = 0.45 * eio(seg(f, E.sag, E.sag + 30)) + 0.55 * eio(seg(f, E.limp, E.limp + 24)), air = seg(f, E.air, E.air + 34);
  for (let i = 0; i < 6; i++) { const x = 140 + i * 160; g.strokeStyle = `rgba(255,140,60,${0.55 + 0.25 * Math.sin(f * 0.3 + i)})`; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 10; k++) { const yy = 1440 - k * 9; const xx = x + Math.sin(k * 0.9 + f * 0.35 + i) * 14; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  softGlow(g, 540, 1460, 520, '255,150,60', 0.45);
  const br = 1 + 0.012 * Math.sin(f * 0.25) * (1 - p); g.save(); g.translate(540, 1320); g.scale(1, br); g.translate(-540, -1320); cellSection(g, f, p, air, jit); g.restore();
  label(g, 'INSIDE A LEAF', 540, 650, 118, WHITE, seg(f, E.whipBC + 4, E.whipBC + 12) * (1 - seg(f, E.sagL - 6, E.sagL)), -0.02, 720);
  label(g, 'CELLS SAG', 540, 650, 140, '#FFE8A0', seg(f, E.sagL, E.sagL + 8) * (1 - seg(f, E.airL - 6, E.airL)), -0.02, 720);
  label(g, 'AIR OUT', 540, 650, 150, WHITE, seg(f, E.airL, E.airL + 8) * (1 - seg(f, E.limpL - 6, E.limpL)), -0.02, 720);
  kinetic(g, 'LIMP!', 540, 655, 170, YELLOW, seg(f, E.limpL, E.limpL + 8), f, E.limpL, -0.04, 700);
}
// ---------------- D: per gram: 100 g raw (big fluffy mound) vs 100 g cooked (small clump): both 23 kcal per 100 g
function scenePerGram(g, f, jit, cam) {
  bgScene(g, '#EAF6FF', '#5AA9E6', f, 201, 540, 1000, cam); counter(g, 1418, '#DDEFFC');
  const k = seg(f, E.k23 - 2, E.k23 + 8), same = seg(f, E.same2, E.same2 + 8);
  [[300, E.dropL, true], [780, E.dropR, false]].forEach(([x, f0, raw], i) => {
    const grams = f < f0 + 4 ? 0 : 100 * eo(seg(f, f0 + 4, f0 + 14)); drawScale(g, x, 1270, 330, grams, jit, same * (1 - seg(f, E.whipDE - 10, E.whipDE)));
    if (f < f0 - 8) return; const [dy, [sx, sy]] = landY(f, f0), br = Math.sin(f * 0.2 + i * 1.6) * 0.015, hop = Math.sin(Math.PI * seg(f, E.same2, E.same2 + 14)) * 22;
    g.save(); g.translate(x, 1262 + dy - hop); g.scale(sx + br, sy - br);
    if (raw) rawMound(g, 0, 0, 250, f, { look: [0.5, -0.5 - 0.4 * same], blink: f % 83 > 78 ? 1 : 0, mood: 0.6 + 0.4 * same });
    else clump(g, 0, 0, 230, 105, f, { seed: 8, face: { look: [-0.5, -0.5 - 0.4 * same], blink: f % 91 > 86 ? 1 : 0, mood: 0.6 + 0.4 * same }, arms: [0.2 + 0.6 * same, 0.2 + 0.6 * same] });
    g.restore();
    flame(g, x, 880 + Math.sin(f * 0.12 + i) * 6, 0.72 * back(k), 23, k);
  });
  label(g, 'PER GRAM', 540, 650, 150, WHITE, seg(f, E.perG, E.perG + 8) * (1 - seg(f, E.same2 - 6, E.same2)), -0.02, 720);
  kinetic(g, '= SAME', 540, 655, 160, YELLOW, same, f, E.same2, -0.03, 680);
}
// ---------------- E: per cup: a loose cup of raw (30 g, 7 kcal) vs a packed cup of cooked (180 g, 41 kcal): six times the spinach
function scenePerCup(g, f, jit, cam) {
  bgScene(g, '#FFF0F5', '#EE89A9', f, 211, 540, 1000, cam); counter(g, 1330, '#FBE1EA');
  const six = seg(f, E.six, E.six + 8);
  [[300, E.cupL, 'raw', E.k7, 7], [780, E.cupR, 'cooked', E.k41, 41]].forEach(([x, f0, c, fk, v], i) => {
    if (f < f0 - 8) return; const [dy, [sx, sy]] = landY(f, f0), br = Math.sin(f * 0.2 + i * 1.6) * 0.012, hop = i ? Math.sin(Math.PI * seg(f, E.six, E.six + 14)) * 30 : 0;
    g.save(); g.translate(x, 1330 + dy - hop); g.scale(sx + br, sy - br); g.translate(-x, -1330);
    if (i && six > 0) softGlow(g, x, 1200, 260, '190,255,140', 0.5 * six);
    mcup(g, x, 1330, 290, f, { content: c, leaves: 5, seed: 13 + i, sway: 0.04, face: c === 'raw' ? { look: [0.6, -0.4], blink: f % 87 > 82 ? 1 : 0, mood: 0.5 } : null });
    if (c === 'cooked') clump(g, x, 1330 - 290 * 0.92 + 22, 250, 80, f, { seed: 9, face: { look: [-0.6, -0.4 - 0.4 * six], blink: f % 95 > 90 ? 1 : 0, mood: 0.5 + 0.5 * six }, arms: [0.2 + 0.7 * six, 0.2 + 0.7 * six] });
    g.restore();
    const a = seg(f, fk - 2, fk + 8); flame(g, x, 805 + Math.sin(f * 0.12 + i) * 6, 0.72 * back(a), v, a);
  });
  for (let i = 0; i < 6; i++) { const q = rng(610 + i); sparkle(g, 780 - 170 + q() * 340, 960 + q() * 220, 9 + q() * 8, six * Math.abs(Math.sin(f * 0.18 + i))); }
  label(g, 'PER CUP', 540, 650, 150, WHITE, seg(f, E.perC, E.perC + 8) * (1 - seg(f, E.six - 6, E.six)), -0.02, 720);
  kinetic(g, '6× THE SPINACH', 540, 655, 130, YELLOW, six, f, E.six, -0.03, 680);
}
// ---------------- F: payoff: the balance again; six loose cups pop onto the left pan until it levels with one packed cup: a cup is not a cup
function scenePay(g, f, jit, cam) { heroA(g, f, false, true); label(g, 'A CUP ≠ A CUP', 540, 650, 140, YELLOW, seg(f, E.cupne, E.cupne + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), -0.03, 700); }

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, E.whipEF + 12], [E.whipEF, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 1) { const d = eio(seg(f, E.dive, E.whipBC + 12)); z *= 1 + 1.6 * d; cy = lerp(1010, 905, d); }
  const kicks = [E.same + 2, E.heat + 2, E.limpL, E.same2, E.k41 + 4, E.six, E.cupne].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.dropL + 4, 8), shake(f, E.dropR + 4, 8), shake(f, E.cupL + 4, 7), shake(f, E.cupR + 4, 7)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: an amber square wipe; a crisp raw leaf and a cooked clump high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FFC94F'); gr.addColorStop(0.55, '#D9731C'); gr.addColorStop(1, '#3E1804'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,245,210,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1780, 1190, pop);
  leaf(g, lerp(330, 395, hi5), my - 50 + Math.sin(f * 0.13) * 8, 330, 0.12, { bend: 0.06, seed: 91, face: { look: [0.6, -0.2], mood: 1, blink: f % 89 > 84 ? 1 : 0 }, arms: [0.2, 0.7 + 0.5 * hi5] });
  clump(g, lerp(770, 700, hi5), my + 60 + Math.sin(f * 0.13 + 1) * 8, 310, 150, f, { seed: 12, face: { look: [-0.6, -0.2], mood: 1, blink: f % 97 > 92 ? 1 : 0 }, arms: [0.6 + 0.4 * hi5, 0.2] });
  if (hi5 > 0.9) burstFX(g, 545, my - 160, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, zoom-dive into the leaf, whip, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, scenePot, sceneCells, scenePerGram, scenePerCup, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive' }, { at: E.whipCD, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }, { at: E.whipEF, d: 12, type: 'whip' }];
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
      g.fillStyle = '#B7A6EE'; g.fillRect(0, 0, W, H); /* lilac behind the incoming cutaway, no dark border */
      g.save(); g.globalAlpha = 1; g.translate(540, 1000); g.scale(lerp(0.75, 1, e), lerp(0.75, 1, e)); g.translate(-540, -1000); g.drawImage(offB, 0, 0); g.restore();
      g.save(); g.globalAlpha = 1 - e; g.translate(540, 1010); g.scale(lerp(1, 2.6, e), lerp(1, 2.6, e)); g.translate(-540, -1010); g.drawImage(offA, 0, 0); g.restore(); g.globalAlpha = 1;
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
