// ---------------- frame-0 candidates (raspberry stage): A = a broccoli bathing in a glass pot of boiling water, three vitamin C orbs already out in the water, "LOST IN / THE POT?";
// B = a steamer basket (orbs kept) next to a boiling pot (orbs swimming away), "STEAM / OR BOIL?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#FF9CCB'); bg.addColorStop(0.5, '#C92C74'); bg.addColorStop(1, '#33041D'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,228,240,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(960 + i); softGlow(g, 60 + q() * 960, ((q() * 1500 - ph * (0.6 + q())) % 1500 + 1500) % 1500 + 500, 20 + q() * 40, '255,222,238', 0.16); }
  const vg = g.createLinearGradient(0, 250, 0, 980); vg.addColorStop(0, 'rgba(42,2,22,0.66)'); vg.addColorStop(1, 'rgba(42,2,22,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1280); /* darker field behind the headline */
  g.fillStyle = '#3A0522'; g.beginPath(); g.ellipse(540, 1760, 860, 230, 0, 0, 7); g.fill();
}
// orb slots on the crown (units of s), arranged round the face; the first three are the "quarter" that leaves
const SLOTS = [[-0.42, -0.58], [0.43, -0.57], [0.0, -0.93], [-0.25, -0.88], [0.25, -0.87], [-0.3, -0.75], [0.31, -0.75], [-0.12, -0.84], [0.13, -0.84], [-0.24, -0.52], [0.25, -0.51], [0.0, -0.5]];
const FACE_Y = -0.665;
function crownOrbs(g, x, y, s, f, o = {}) {
  const r = s * (o.rs ?? 0.055), skip = o.skip ?? 0; for (let i = skip; i < (o.n ?? SLOTS.length); i++) { const [u, v] = SLOTS[i]; const bob = Math.sin(f * 0.16 + i * 1.7) * r * 0.08; /* a still passes f = 0, so the thumbnail matches video frame 0 */ orb(g, x + u * s, y + v * s + bob, r, { face: o.face ? { look: o.look ?? [0, 0], blink: !o.still && (f + i * 13) % 97 > 92 ? 1 : 0, mood: o.mood ?? 0.6 } : null, halo: o.halo ?? 0, wob: o.wob ? 0.06 * Math.sin(f * 0.4 + i) * o.wob : 0, t: f }); }
}
function broccoliFaced(g, x, y, s, f, o = {}) { const c = broccoli(g, x, y, s, o.rot ?? 0, { seed: o.seed ?? 2, boiled: o.boiled, sag: o.sag, arms: o.arms, sx: o.sx, sy: o.sy }); faceOn(g, x, y + FACE_Y * s, s * 0.04, o.face ?? {}); return c; }
const PX = 540, PB = 1400, PW = 640, PH = 400, PL = 0.62, BS = 460, BB = 1375;
const ESC = [[330, 1268, 0.9], [758, 1236, 2.1], [672, 1334, 4.0]]; /* the escaped quarter, swimming in the water */
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1150, 470, '255,220,150', 0.28);
  g.save(); g.translate(540, 1440); g.scale(1.1, 1.1); g.translate(-540, -1440);
  burner(g, PX, PB, PW, 1, ph); potBack(g, PX, PB, PW, PH, PL);
  const bob = Math.sin(ph * 0.12) * 5, bl = !still && f % 89 > 84 ? 1 : 0, worry = still ? 0 : seg(f, E.gone - 4, E.gone + 6);
  broccoliFaced(g, PX, BB + bob, BS, ph, { seed: 2, face: { look: still ? [0.45, 0.7] : [0.45 - 0.9 * seg(f, E.q, E.q + 10), 0.7], blink: bl, mood: 0.5 - 1.1 * worry } });
  crownOrbs(g, PX, BB + bob, BS, ph, { skip: 3, still });
  potFront(g, PX, PB, PW, PH, PL, ph, 1, 5);
  g.save(); g.beginPath(); g.roundRect(PX - PW / 2 + 4, PB - PH * PL, PW - 8, PH * PL - 4, [0, 0, PW * 0.12, PW * 0.12]); g.clip();
  ESC.forEach(([x, y, p], i) => { const dx = Math.sin(ph * 0.07 + p) * 28, dy = Math.cos(ph * 0.09 + p) * 16 - (still ? 0 : 30 * Math.sin(Math.PI * seg(f, E.gone + i * 3, E.gone + i * 3 + 12))); orb(g, x + dx, y + dy, 36, { face: { look: [i === 0 ? 0.7 : -0.7, -0.2], blink: !still && (f + i * 17) % 83 > 79 ? 1 : 0, mood: 0.8 }, halo: 0.55 }); if (!still) ringPulse(g, x + dx, y + dy, seg(f, E.ring + i * 4, E.ring + i * 4 + 18), 38, 92, '255,230,160'); });
  g.fillStyle = 'rgba(120,190,255,0.14)'; g.fillRect(PX - PW / 2, PB - PH * PL, PW, PH * PL); g.restore();
  steamPuffs(g, PX, PB - PH + 40, PW * 0.9, ph, 0.5, 7, 110);
  g.restore();
  for (let i = 0; i < 5; i++) { const q = rng(360 + i); sparkle(g, 140 + q() * 800, 860 + q() * 160, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
}
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1150, 470, '255,220,150', 0.25);
  // left: steamer (low water, basket above it): orbs stay; right: boiling pot: orbs swim away
  burner(g, 290, PB, 400, 1, ph); potBack(g, 290, PB, 400, 300, 0.28); basketBack(g, 290, PB - 290, 380);
  broccoliFaced(g, 290, PB - 200, 300, ph, { seed: 4, face: { look: [0.5, -0.4], mood: 0.9 } }); crownOrbs(g, 290, PB - 200, 300, ph, { still, rs: 0.07 });
  basketFront(g, 290, PB - 290, 380); potFront(g, 290, PB, 400, 300, 0.28, ph, 1, 6); steamPuffs(g, 290, PB - 330, 380, ph, 1, 4);
  burner(g, 790, PB, 400, 1, ph); potBack(g, 790, PB, 400, 300, 0.8);
  broccoliFaced(g, 790, PB - 30, 300, ph, { seed: 5, boiled: true, face: { look: [-0.4, 0.6], mood: -0.4 } }); crownOrbs(g, 790, PB - 30, 300, ph, { still, rs: 0.07, skip: 4 });
  [[700, 1290], [880, 1250], [820, 1340], [930, 1180]].forEach(([x, y], i) => orb(g, x, y, 24, { halo: 0.5, face: { look: [0, -0.5], mood: 0.6 } }));
  potFront(g, 790, PB, 400, 300, 0.8, ph, 1, 7);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['LOST IN', 'THE POT?'] : ['STEAM', 'OR BOIL?'];
  label(g, l1, 540, big ? 614 : 600, big ? 164 : 140, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 782 : 764, big ? 188 : 168, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  label(g, 'VITAMIN C', 540, 650, 150, WHITE, seg(f, E.vitL, E.vitL + 8) * (1 - seg(f, E.gone - 6, E.gone)), -0.02, 720);
  kinetic(g, '¼ GONE!', 540, 655, 170, YELLOW, seg(f, E.gone, E.gone + 8) * (1 - seg(f, E.q - 6, E.q)), f, E.gone, -0.04, 700);
  label(g, '?', 540, 705, 220, YELLOW, seg(f, E.q, E.q + 8) * (1 - seg(f, E.dive - 4, E.dive + 2)), 0.08, 400);
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 8, f0 + 10); return [lerp(-900, 0, bounce(t)), squash(t)]; };
function bubblesUp(g, f, n, seed, x0, x1, y0, y1, a = 1) { for (let i = 0; i < n; i++) { const q = rng(seed + i), t = (f * (0.006 + q() * 0.008) + q()) % 1, x = lerp(x0, x1, q()) + Math.sin(f * 0.05 + i) * 16, y = lerp(y0, y1, t), r = 6 + q() * 16; g.save(); g.globalAlpha *= a * Math.sin(Math.PI * t); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.2, 0, 7); g.fill(); g.restore(); } }

// ---------------- B: in the water (illustrative): the orbs dissolve (halos), then seep out of the florets into the water
function sceneInside(g, f, jit, cam) {
  bgScene(g, '#D8F1FF', '#2B78D4', f, 181, 540, 1000, cam);
  for (let i = 0; i < 7; i++) { g.strokeStyle = `rgba(255,255,255,${0.1 + 0.06 * Math.sin(f * 0.1 + i)})`; g.lineWidth = 10; g.beginPath(); for (let k = 0; k <= 20; k++) { const x = -40 + k * 60, y = 520 + i * 26 + Math.sin(k * 0.8 + f * 0.08 + i) * 12; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  softGlow(g, 540, 1700, 700, '255,150,60', 0.5);
  bubblesUp(g, f, 22, 3100, 40, 1040, 1600, 480, 0.9); bubblesUp(g, f * 1.8, 16, 3300, 60, 1020, 1500, 700, seg(f, E.pot, E.pot + 10));
  const flow = seg(f, E.dis, E.dis + 16); for (let i = 0; i < 10; i++) { const q = rng(3500 + i), t = (f * 0.02 + q()) % 1, sd = i % 2 ? 1 : -1, y0 = 760 + q() * 520; g.save(); g.globalAlpha = flow * 0.5 * Math.sin(Math.PI * t); g.strokeStyle = '#FFFFFF'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 12; k++) { const u = t * 0.6 + k * 0.03, xx = 540 + sd * (120 + u * 620), yy = y0 - u * 160 + Math.sin(u * 12 + i) * 18; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.restore(); }
  const s = 820, bx = 540, by = 1650, dis = seg(f, E.dis, E.dis + 20), seep = (i) => eio(seg(f, E.seep + i * 4, E.seep + i * 4 + 28)), alarm = seg(f, E.seep, E.seep + 10);
  broccoliFaced(g, bx, by + Math.sin(f * 0.1) * 6, s, f, { seed: 2, face: { look: [alarm * 0.8 * Math.sin(f * 0.15), -0.3 - 0.4 * alarm], blink: f % 91 > 86 ? 1 : 0, mood: 0.4 - 1.0 * alarm } });
  const out = [[0, 120, 1080], [1, 960, 1040], [3, 140, 820], [4, 950, 800]]; const leaving = new Set(out.map((o) => o[0]));
  SLOTS.forEach(([u, v], i) => {
    const r = s * 0.055, sx0 = bx + u * s, sy0 = by + Math.sin(f * 0.1) * 6 + v * s + Math.sin(f * 0.16 + i * 1.7) * 3;
    let x = sx0, y = sy0, a = 1; if (leaving.has(i)) { const [, tx, ty] = out.find((o) => o[0] === i), p = seep(out.findIndex((o) => o[0] === i)); x = lerp(sx0, tx, p) + Math.sin(p * 9 + i) * 26 * p; y = lerp(sy0, ty, p) - 40 * Math.sin(Math.PI * p); a = 1 - 0.35 * p;
      if (p > 0.05) for (let k = 1; k < 6; k++) { const pp = Math.max(0, p - k * 0.05); g.fillStyle = `rgba(255,190,90,${0.35 - k * 0.05})`; g.beginPath(); g.arc(lerp(sx0, tx, pp) + Math.sin(pp * 9 + i) * 26 * pp, lerp(sy0, ty, pp) - 40 * Math.sin(Math.PI * pp), r * (0.5 - k * 0.06), 0, 7); g.fill(); } }
    orb(g, x, y, r, { face: { look: leaving.has(i) ? [Math.sign(x - bx) * 0.7, -0.5] : [0, 0.2], blink: (f + i * 11) % 97 > 92 ? 1 : 0, mood: 0.7 }, halo: dis, wob: dis * (0.5 + 0.5 * Math.sin(f * 0.4 + i)) * 0.1, a, t: f });
  });
  label(g, 'DISSOLVES', 540, 650, 150, WHITE, seg(f, E.disL, E.disL + 8) * (1 - seg(f, E.seepL - 6, E.seepL)), -0.02, 720);
  kinetic(g, 'SEEPS OUT!', 540, 655, 160, YELLOW, seg(f, E.seepL, E.seepL + 8) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.seepL, -0.04, 700);
}
// ---------------- C: USDA per 100 g: raw 89 mg vs boiled 65 mg vitamin C (tubes), then calories 34 vs 35 (flames)
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#FFF8E6', '#F2B84B', f, 201, 540, 1000, cam); counter(g, 1418, '#FBE9C4');
  const tubesOut = seg(f, E.cal - 4, E.cal + 8), k = seg(f, E.k35 - 2, E.k35 + 8), same = seg(f, E.k35, E.k35 + 8);
  [[290, E.dropL, false, E.k89, 89.2], [790, E.dropR, true, E.k65, 64.9]].forEach(([x, f0, boiled, fk, v], i) => {
    const grams = f < f0 + 4 ? 0 : 100 * eo(seg(f, f0 + 4, f0 + 14)); drawScale(g, x, 1296, 310, grams, jit, same * (1 - seg(f, E.whipCD - 10, E.whipCD)));
    if (f >= f0 - 8) { const [dy, [sx, sy]] = landY(f, f0), br = Math.sin(f * 0.2 + i * 1.6) * 0.015, hop = Math.sin(Math.PI * seg(f, E.k35, E.k35 + 14)) * 22 + Math.sin(Math.PI * seg(f, fk + 2, fk + 14)) * 26;
      g.save(); g.translate(x, 1288 + dy - hop); g.scale(sx + br, sy - br); broccoliFaced(g, 0, 0, 290, f, { seed: 7 + i, boiled, face: { look: [i ? -0.5 : 0.5, -0.6], blink: (f + i * 30) % 87 > 82 ? 1 : 0, mood: i ? 0.6 - 1.1 * seg(f, E.gap, E.gap + 8) * (1 - seg(f, E.cal, E.cal + 8)) + 0.4 * same : 0.6 + 0.4 * same } }); g.restore(); }
    const fill = eo(seg(f, fk, fk + 16)), ta = (f >= f0 ? 1 : 0) * (1 - tubesOut);
    if (ta > 0) { g.save(); g.globalAlpha *= ta; const ty = lerp(750, 712, eo(seg(f, f0, f0 + 10))); testTube(g, x, ty, 116, 262, v * fill, f, { seed: i * 10, ghost: i ? 89.2 : null, ghostA: i ? seg(f, E.gap - 2, E.gap + 6) : 0, gapA: seg(f, E.gap, E.gap + 8) }); g.restore();
      chip(g, x, 652, i ? '65 mg' : '89 mg', '#C2410C', seg(f, fk, fk + 8) * (1 - tubesOut)); }
    const qa = seg(f, E.cal + 6 + i * 4, E.cal + 14 + i * 4) * (1 - seg(f, E.k35 - 2 + i * 3, E.k35 + 1 + i * 3)), a = seg(f, E.k35 - 2 + i * 3, E.k35 + 8 + i * 3);
    flame(g, x, 850 + Math.sin(f * 0.12 + i) * 6 + Math.sin(f * 0.5 + i) * 4 * qa, 0.8 * back(qa), '?', qa); flame(g, x, 850 + Math.sin(f * 0.12 + i) * 6, 0.8 * back(a), i ? 35 : 34, a);
  });
  kinetic(g, '≈ −¼', 540, 890, 116, '#FF5A4E', seg(f, E.gap + 4, E.gap + 12) * (1 - tubesOut), f, E.gap + 4, 0, 300);
  label(g, 'PER 100 g', 540, 650, 150, WHITE, seg(f, E.perG, E.perG + 8) * (1 - seg(f, E.usda - 6, E.usda)), -0.02, 720);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.k89 - 6, E.k89)), -0.02, 720);
  label(g, 'CALORIES?', 540, 650, 140, WHITE, seg(f, E.cal, E.cal + 8) * (1 - seg(f, E.k35 - 6, E.k35)), -0.02, 720);
  kinetic(g, '≈ SAME', 540, 655, 160, YELLOW, same * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.k35, -0.03, 680);
}
// ---------------- D: one lab test (Yuan et al. 2009, 5 min): boiling -33 % vitamin C; steaming: no significant loss
function sceneLab(g, f, jit, cam) {
  bgScene(g, '#E8FFF5', '#2FAE85', f, 221, 540, 1000, cam); counter(g, 1362, '#D3F5E6');
  g.save(); g.translate(540, 1362); g.scale(0.86, 0.86); g.translate(-540, -1430); /* both pots inside x 100-940 */
  const cut = (i) => eio(seg(f, E.cut + i * 5, E.cut + i * 5 + 36)), kept = seg(f, E.kept, E.kept + 8), steamA = seg(f, E.steamL - 10, E.steamL + 10);
  // left: boiling pot (broccoli half under water)
  { const [dy, [sx, sy]] = landY(f, E.potL); g.save(); g.translate(290, 1400 + dy); g.scale(sx, sy); g.translate(-290, -1400);
    burner(g, 290, 1400, 400, 1, f); potBack(g, 290, 1400, 400, 300, 0.92); broccoliFaced(g, 290, 1385, 280, f, { seed: 9, boiled: true, face: { look: [0.3, 0.6], blink: f % 93 > 88 ? 1 : 0, mood: 0.3 - 0.9 * cut(0) } });
    potFront(g, 290, 1400, 400, 300, 0.92, f, 1, 8);
    g.save(); g.beginPath(); g.roundRect(94, 1400 - 276, 392, 272, [0, 0, 48, 48]); g.clip();
    const s = 280, r = s * 0.07; [5, 6, 7, 8, 9, 10].forEach((i) => { const [u, v] = SLOTS[i]; orb(g, 290 + u * s, 1385 + v * s + Math.sin(f * 0.16 + i) * 2, r, {}); });
    [[2, 140, 1290], [3, 440, 1250], [4, 330, 1350]].forEach(([i, tx, ty], k) => { const [u, v] = SLOTS[i], p = cut(k); orb(g, lerp(290 + u * s, tx, p) + Math.sin(p * 8 + k) * 18 * p, lerp(1385 + v * s, ty, p), r * (1 + 0.35 * p), { halo: 0.7 * p, a: 1 - 0.15 * p }); });
    g.fillStyle = 'rgba(120,190,255,0.16)'; g.fillRect(90, 1124, 400, 280); g.restore(); g.restore(); }
  // right: steamer (basket above a little water), lid-less view; all orbs stay
  { const [dy, [sx, sy]] = landY(f, E.potR); g.save(); g.translate(790, 1400 + dy); g.scale(sx, sy); g.translate(-790, -1400);
    burner(g, 790, 1400, 400, 1, f); potBack(g, 790, 1400, 400, 300, 0.28); basketBack(g, 790, 1110, 380);
    broccoliFaced(g, 790, 1150, 280, f, { seed: 10, face: { look: [-0.3, -0.5], blink: f % 89 > 84 ? 1 : 0, mood: 0.5 + 0.5 * kept }, arms: [0.3 + 0.7 * kept, 0.3 + 0.7 * kept] });
    crownOrbs(g, 790, 1150, 280, f, { rs: 0.07, n: 11 });
    basketFront(g, 790, 1110, 380); potFront(g, 790, 1400, 400, 300, 0.28, f, 1, 9); g.restore();
    steamPuffs(g, 790, 1080, 380, f, 0.4 + 0.6 * steamA, 5); }
  g.restore();
  chip(g, 322, 840, '−33%', '#D92D20', seg(f, E.cut, E.cut + 8)); chip(g, 752, 782, 'KEPT ✓', '#1F7A2C', kept);
  for (let i = 0; i < 6; i++) { const q = rng(620 + i); sparkle(g, 755 - 150 + q() * 300, 840 + q() * 160, 9 + q() * 8, kept * Math.abs(Math.sin(f * 0.18 + i))); }
  const lx = cam ? cam.x : 540; /* scene labels stay centred on screen while the camera leans */
  label(g, 'LAB TEST', lx, 650, 150, WHITE, seg(f, E.labL, E.labL + 8) * (1 - seg(f, E.steamL - 6, E.steamL)), -0.02, 720);
  label(g, 'STEAM?', lx, 650, 150, WHITE, seg(f, E.steamL, E.steamL + 8) * (1 - seg(f, E.kept - 6, E.kept)), -0.02, 720);
  kinetic(g, 'STEAM WINS', lx, 655, 150, YELLOW, kept * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), f, E.kept, -0.03, 700);
}
// ---------------- E: payoff: a big steamer; the broccoli hugs its orbs: steam it, keep more vitamin C
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1150, 480, '255,230,170', 0.3);
  const yb = 1400, w = 620, h = 330, hug = seg(f, E.keepL, E.keepL + 12);
  burner(g, 540, yb, w, 1, f); potBack(g, 540, yb, w, h, 0.3); basketBack(g, 540, yb - h + 30, w * 0.94);
  const s = 420, by = yb - h + 80;
  broccoliFaced(g, 540, by + Math.sin(f * 0.12) * 4, s, f, { seed: 12, face: { look: [0, -0.4], blink: f % 89 > 84 ? 1 : 0, mood: 1 }, arms: [0.4 + 0.6 * hug, 0.4 + 0.6 * hug] });
  crownOrbs(g, 540, by + Math.sin(f * 0.12) * 4, s, f, { rs: 0.062, face: true, look: [0, -0.6], mood: 0.9 });
  basketFront(g, 540, yb - h + 30, w * 0.94); potFront(g, 540, yb, w, h, 0.3, f, 1, 10); steamPuffs(g, 540, yb - h - 10, w, f, 1, 6);
  for (let i = 0; i < 6; i++) { const q = rng(640 + i); sparkle(g, 150 + q() * 780, 760 + q() * 200, 9 + q() * 8, hug * Math.abs(Math.sin(f * 0.18 + i))); }
  kinetic(g, 'STEAM IT!', 540, 655, 170, YELLOW, seg(f, E.st, E.st + 8) * (1 - seg(f, E.keepL - 6, E.keepL)), f, E.st, -0.04, 700);
  kinetic(g, 'KEEP MORE C', 540, 655, 140, YELLOW, hug * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.keepL, -0.03, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const d = eio(seg(f, E.dive, E.whipAB + 12)); z *= 1 + 1.4 * d; cy = lerp(1010, 1300, d); }
  if (i === 3) { const l = eio(seg(f, E.cut - 4, E.cut + 14)) * (1 - eio(seg(f, E.steamL - 8, E.steamL + 10))), r = eio(seg(f, E.steamL - 8, E.steamL + 10)) * (1 - eio(seg(f, E.kept + 4, E.kept + 24))); cx = 540 - 45 * l + 45 * r; z *= 1 + 0.03 * (l + r); }
  const kicks = [E.gone + 2, E.seepL, E.k89 + 2, E.k65 + 2, E.k35, E.cut + 2, E.kept, E.st, E.keepL].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.dropL + 4, 8), shake(f, E.dropR + 4, 8), shake(f, E.potL + 4, 7), shake(f, E.potR + 4, 7)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: a raspberry square wipe; the broccoli and a vitamin C orb high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FF9CCB'); gr.addColorStop(0.55, '#C92C74'); gr.addColorStop(1, '#33041D'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,228,240,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1780, 1200, pop);
  broccoliFaced(g, lerp(360, 410, hi5), my + 20 + Math.sin(f * 0.13) * 8, 360, f, { seed: 14, face: { look: [0.6, -0.2], mood: 1, blink: f % 89 > 84 ? 1 : 0 }, arms: [0.2, 0.7 + 0.5 * hi5] });
  orb(g, lerp(760, 690, hi5), my - 120 + Math.sin(f * 0.13 + 1) * 8, 96, { face: { look: [-0.6, -0.2], mood: 1, blink: f % 97 > 92 ? 1 : 0 } });
  if (hi5 > 0.9) burstFX(g, 560, my - 200, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: zoom-dive into the water, whip, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneInside, sceneUSDA, sceneLab, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'dive' }, { at: E.whipBC, d: 12, type: 'whip' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.whipDE, d: 12, type: 'whip' }];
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
      g.fillStyle = '#5FA8EC'; g.fillRect(0, 0, W, H); /* water blue behind the incoming close-up, no dark border */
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
