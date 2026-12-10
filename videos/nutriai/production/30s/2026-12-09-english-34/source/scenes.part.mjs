// ---------------- frame-0 candidates (same roast-house stage): A = one big roast breast lifting the corner of its golden skin, fat drips under it, "SKIN ON / OR OFF?";
// B = a skin-on and a skinless breast side by side under fat-cube stacks to scale per 100 g (7.8 vs 3.6 g, 1 cube = 1 g), "WHICH / BREAST?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#C2413F'); bg.addColorStop(0.55, '#6E1424'); bg.addColorStop(1, '#2A0610'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,225,200,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 7; i++) { const q = rng(940 + i); const x0 = 130 + q() * 820, y0 = ((q() * 1200 - ph * (1.2 + q())) % 900 + 900) % 900 + 620; g.strokeStyle = 'rgba(255,240,230,0.16)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 30, y0 - 40, x0 - 30, y0 - 80, x0 + Math.sin(ph * 0.05 + i) * 6, y0 - 120); g.stroke(); }
  g.fillStyle = '#3A0A16'; g.beginPath(); g.ellipse(540, 1700, 820, 190, 0, 0, 7); g.fill();
}
const HX = 540, HY = 1325, HW = 720;
function hookState(f, still) {
  /* skin choreography of the hook, anchored so frame 0 equals the thumbnail */
  if (still) return { peel: 0.25, hold: 1, drips: 1, fall: 0, lift: 0, wob: 0 };
  const settle = eio(seg(f, E.settle, E.letgo)), up = eo(seg(f, E.lift, E.lift + 12)), down = bounce(seg(f, E.back, E.back + 10));
  return { peel: 0.25 * (1 - settle), hold: 1 - seg(f, E.letgo, E.letgo + 8), drips: 1 - seg(f, 16, 24), fall: 150 * eio(seg(f, 4, 24)), lift: 165 * up * (1 - down), wob: up * (1 - down) };
}
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); plate(g, HX, 1585, 430); softGlow(g, HX, 1150, 420, '255,200,110', 0.4);
  const s = hookState(f, still), bob = still ? 0 : (Math.sin(f * 0.12 + 0.6) - Math.sin(0.6)) * 6, br = still ? 0 : Math.sin(f * 0.2) * 0.012;
  const surprise = still ? 0 : seg(f, E.lift, E.lift + 8) * (1 - seg(f, E.back + 4, E.back + 12));
  const look = surprise > 0.2 ? [0.1, -1] : still || f < E.settle ? [-0.75, -0.7] : [0.15 * Math.sin(f * 0.07), -0.2];
  const skinT = s.lift > 0 ? { dx: 0, dy: -s.lift, rot: Math.sin(f * 0.3) * 0.08 * s.wob } : null;
  garnish(g, 235, 1590, 130, 41);
  breastM(g, HX, HY - bob, HW, ph, { skin: true, peel: s.peel, skinT, hold: s.hold, drips: s.drips, dripFall: s.fall, arms: [0.2, 0.15 + 0.75 * surprise], look, mood: 0.6 - 0.6 * surprise, blink: !still && f % 89 > 84 ? 1 : 0, sx: 1 + br, sy: 1 - br });
  pickFlag(g, HX + 0.38 * HW, HY - bob - 0.2 * HW * 0.62, 105, 0.16);
  for (let i = 0; i < 5; i++) { const q = rng(340 + i); sparkle(g, HX - 300 + q() * 600, 980 + q() * 160, 9 + q() * 8, 0.55 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
}
const BX = [290, 790];
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); plate(g, 540, 1500, 470); softGlow(g, BX[0], 1080, 330, '255,200,110', 0.35);
  [[7.78, true], [3.57, false]].forEach(([n, sk], i) => {
    breastM(g, BX[i], 1335, 400, ph, { skin: sk, look: i ? [-0.4, -0.8] : [0.3, -0.9], mood: i ? 0.4 : 0.6 }); pickFlag(g, BX[i] + 150, 1335 - 50, 66, 0.16);
    fatStack2(g, BX[i], 1190, 60, n, () => 1, { x: BX[i], y: 1190 });
  });
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['SKIN ON', 'OR OFF?'] : ['WHICH', 'BREAST?'];
  label(g, l1, 540, big ? 616 : 600, big ? 168 : 136, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 800 : 770, big ? 222 : 184, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f) { if (WIN === 'A') heroA(g, f); else heroB(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 8, f0 + 10); return [lerp(-900, 0, bounce(t)), squash(t)]; };

// ---------------- B: gram for gram (100 g each, roasted): fat 7.78 g with skin vs 3.57 g without (2.2x); 1 cube = 1 g fat
function sceneGram(g, f, jit, cam) {
  bgScene(g, '#FFF4E2', '#F2A65A', f, 171, 540, 1000, cam); counter(g, 1418, '#FBE6CC');
  const P = [{ x: 300, f0: E.dropL, sk: true, n: 7.78, c0: E.cubesL, gap: 4, chip: '7.8 g', ch: E.chipL }, { x: 780, f0: E.dropR, sk: false, n: 3.57, c0: E.cubesR, gap: 5, chip: '3.6 g', ch: E.chipR }];
  const two = seg(f, E.x2, E.x2 + 8);
  P.forEach((p, i) => {
    const land = seg(f, p.f0 - 8, p.f0 + 10), grams = f < p.f0 + 4 ? 0 : 100 * eo(seg(f, p.f0 + 4, p.f0 + 14));
    drawScale(g, p.x, 1270, 330, grams, jit, i === 0 ? 0.6 * two : 0);
    if (f < p.f0 - 8) return; const [dy, [sx, sy]] = landY(f, p.f0), br = Math.sin(f * 0.2 + i * 1.6) * 0.012;
    breastM(g, p.x, 1156 + dy, 340, f, { skin: p.sk, look: f < p.c0 ? [i ? -0.3 : 0.3, 0.1] : [0, -1], mood: i ? 0.5 : 0.5 - 0.4 * two, sx: sx + br, sy: sy - br, blink: f % (83 + i * 14) > 78 + i * 14 ? 1 : 0, arms: i ? [0.2, 0.2] : [0.2 + 0.6 * two, 0.2 + 0.6 * two] });
    fatStack2(g, p.x, 1022, 60, p.n, (k) => seg(f, p.c0 + k * p.gap, p.c0 + k * p.gap + 12), { x: p.x, y: 1140 });
    chip(g, p.x - 10, fatTop(1022, 60, p.n) - 56, p.chip, GOLD_D, seg(f, p.ch, p.ch + 6));
  });
  label(g, '100 g EACH', 540, 625, 112, WHITE, seg(f, E.each, E.each + 8) * (1 - seg(f, E.cubesL - 6, E.cubesL)), -0.02, 760);
  label(g, 'FAT', 540, 625, 150, '#FFE8A0', seg(f, E.cubesL, E.cubesL + 8) * (1 - seg(f, E.x2 - 6, E.x2)), -0.02, 700);
  kinetic(g, 'OVER 2× FAT', 540, 630, 144, YELLOW, two, f, E.x2, -0.03, 680);
}

// ---------------- C: one half breast (USDA: 98 g with skin, 86 g after the skin is removed): 193 kcal -> peel -> 142 kcal
function scenePortion(g, f, jit, cam) {
  bgScene(g, '#EFFBF1', '#5FB88A', f, 181, 540, 1000, cam); counter(g, 1428, '#DFF3E5');
  const BW = 480, Y0 = 1210 - 0.56 * BW * 0.62, land = seg(f, E.half - 8, E.half + 10), [dy, [sx, sy]] = landY(f, E.half);
  const pl = eio(seg(f, E.peel, E.peel + 10)), fly = seg(f, E.peel + 10, E.peel + 28), gone = fly > 0;
  const grams = f < E.half + 4 ? 0 : f < E.g86 ? 98 * eo(seg(f, E.half + 4, E.half + 14)) : lerp(98, 86, eo(seg(f, E.g86, E.g86 + 10)));
  drawScale(g, 540, 1210, 500, grams, jit, seg(f, E.g86, E.g86 + 6) * (1 - seg(f, E.g86 + 20, E.g86 + 30)));
  if (f >= E.half - 8) {
    const fl = eio(fly), skinT = gone ? { dx: lerp(0, -335, fl), dy: lerp(0, 395, fl) - Math.sin(Math.PI * fly) * 260, rot: lerp(0, -0.5, fl), sc: lerp(1, 0.55, fl) } : null;
    const br = Math.sin(f * 0.2) * 0.012, tug = Math.sin(Math.PI * seg(f, E.peel, E.peel + 14)) * 0.05;
    breastM(g, 540 + (gone ? 0 : 0), Y0 + dy, BW, f, { skin: true, peel: gone ? 0.22 : 0.22 * pl, skinT, hold: f < E.peel + 12 ? seg(f, E.peel - 6, E.peel) : 1 - seg(f, E.peel + 12, E.peel + 20), arms: [0.2, 0.2 + 0.6 * seg(f, E.skinOff, E.skinOff + 8) * (1 - seg(f, E.kcalB + 20, E.kcalB + 30))], rot: -tug,
      look: f < E.peel - 6 ? [0.2 * Math.sin(f * 0.08), -0.7] : f < E.peel + 28 ? [-0.9, -0.4] : [0, -1], mood: f < E.peel ? 0.6 : 0.9, sx: sx + br, sy: sy - br, blink: f % 91 > 86 ? 1 : 0 });
  }
  const kA = seg(f, E.kcalA - 2, E.kcalA + 8) * (1 - seg(f, E.peel - 2, E.peel + 4)), kB = seg(f, E.kcalB - 2, E.kcalB + 8);
  flame(g, 540, 780 + Math.sin(f * 0.12) * 6, 0.85 * back(kA), Math.round(lerp(0, 193, eo(seg(f, E.kcalA - 2, E.kcalA + 14)))), kA);
  flame(g, 540, 780 + Math.sin(f * 0.12) * 6, 0.85 * back(kB), Math.round(lerp(193, 142, eo(seg(f, E.kcalB - 2, E.kcalB + 8)))), kB);
  label(g, '½ BREAST', 540, 625, 140, WHITE, seg(f, E.half + 2, E.half + 10) * (1 - seg(f, E.withSkin - 6, E.withSkin)), -0.02, 700);
  label(g, 'WITH SKIN', 540, 625, 136, '#FFE8A0', seg(f, E.withSkin, E.withSkin + 8) * (1 - seg(f, E.skinOff - 6, E.skinOff)), -0.02, 720);
  label(g, 'SKIN OFF', 540, 625, 150, WHITE, seg(f, E.skinOff, E.skinOff + 8), -0.02, 720);
}

// ---------------- D: the skin is 12 g of the 98 g (98 - 86) but carries 4.6 of the 7.6 g of fat (60 %); the meat keeps 3.1 g; 1 cube = 1 g fat
function sceneSkin(g, f, jit, cam) {
  bgScene(g, '#F3EEFF', '#8E7CE0', f, 191, 540, 1000, cam); counter(g, 1418, '#E6E0FA');
  const pop = back(seg(f, E.skinIn - 4, E.skinIn + 10)), g12 = seg(f, E.g12, E.g12 + 10), half = seg(f, E.halfFat, E.halfFat + 8);
  drawScale(g, 300, 1270, 330, 86, jit, 0);
  drawScale(g, 780, 1270, 330, 12 * eo(g12), jit, g12 * (1 - seg(f, E.g12 + 24, E.g12 + 34)), f < E.g12); /* blank until 'twelve grams' */
  const brM = Math.sin(f * 0.2) * 0.012, brS = Math.sin(f * 0.22 + 1.4) * 0.02, hopS = Math.sin(Math.PI * seg(f, E.halfFat, E.halfFat + 14)) * 30;
  breastM(g, 300, 1156, 340, f, { skin: false, look: f < E.cubesM ? [0.6, -0.2] : [0, -1], mood: 0.6, sx: 1 + brM, sy: 1 - brM, blink: f % 87 > 82 ? 1 : 0 });
  g.save(); g.translate(780, 1270); g.scale(pop, pop); g.translate(-780, -1270);
  skinM(g, 780, 1181 - hopS - Math.sin(f * 0.13) * 6, 320, f, { look: f < E.cubesS ? [-0.6, -0.1] : [0, -1], mood: 0.8, sx: 1 + brS, sy: 1 - brS, arms: [0.3 + 0.6 * half, 0.3 + 0.6 * half], blink: f % 79 > 74 ? 1 : 0, glow: 0.4 * half });
  g.restore();
  fatStack2(g, 300, 1022, 66, 3.07, (k) => seg(f, E.cubesM + k * 5, E.cubesM + k * 5 + 12), { x: 300, y: 1140 });
  fatStack2(g, 780, 1070, 66, 4.55, (k) => seg(f, E.cubesS + k * 4, E.cubesS + k * 4 + 12), { x: 780, y: 1170 });
  chip(g, 290, fatTop(1022, 66, 3.07) - 56, '3.1 g', GOLD_D, seg(f, E.chipsF, E.chipsF + 6));
  chip(g, 770, fatTop(1070, 66, 4.55) - 56, '4.6 g', GOLD_D, seg(f, E.chipsF + 3, E.chipsF + 9));
  label(g, 'THE SKIN', 540, 625, 150, WHITE, seg(f, E.theSkin, E.theSkin + 8) * (1 - seg(f, E.g12 - 6, E.g12)), -0.02, 720);
  kinetic(g, 'JUST 12 g', 540, 630, 150, '#FFE8A0', g12 * (1 - seg(f, E.halfFat - 6, E.halfFat)), f, E.g12, -0.03, 720);
  kinetic(g, 'OVER ½ THE FAT', 540, 630, 136, YELLOW, half, f, E.halfFat, -0.03, 680);
}

// ---------------- E: protein per 100 g (roasted): 29.8 g with skin vs 31.0 g without: almost the same
function sceneProtein(g, f, jit, cam) {
  bgScene(g, '#FFF0F4', '#EE89A9', f, 201, 540, 1000, cam); counter(g, 1440, '#FBE1EA');
  const PPG = 11.5, rise = (d) => eio(seg(f, E.bars + d, E.bars + d + 18)), same = seg(f, E.same, E.same + 8);
  [[300, true, 29.8, '30 g'], [780, false, 31.0, '31 g']].forEach(([x, sk, v, s], i) => {
    const br = Math.sin(f * 0.2 + i * 1.5) * 0.012, nod = Math.sin(Math.PI * seg(f, E.same, E.same + 14)) * 0.08 * (i ? -1 : 1);
    proBar(g, x, 1225, 130, v * PPG * rise(i * 3), PPG);
    breastM(g, x, 1335, 300, f, { skin: sk, look: [i ? -0.5 : 0.5, -0.6 - 0.3 * same], mood: 0.5 + 0.4 * same, sx: 1 + br, sy: 1 - br, rot: nod, arms: [0.2 + 0.5 * same, 0.2 + 0.5 * same], blink: f % (85 + i * 10) > 80 + i * 10 ? 1 : 0 });
    chip(g, x, 1225 - v * PPG - 60, s, '#2A5CC0', seg(f, E.bars + 18 + i * 3, E.bars + 24 + i * 3));
  });
  label(g, 'PROTEIN / 100 g', 540, 625, 112, WHITE, seg(f, E.prot, E.prot + 8) * (1 - seg(f, E.same - 6, E.same)), -0.02, 680);
  kinetic(g, '≈ SAME', 540, 638, 146, YELLOW, same, f, E.same, -0.03, 680);
}

// ---------------- F: payoff: keep it for flavour, or peel it: 193 vs 142 kcal per half breast, save about 50 (51)
function scenePay(g, f, jit, cam) {
  bgScene(g, '#EAF6FF', '#5AA9E6', f, 211, 540, 1050, cam); plate(g, 540, 1500, 470); garnish(g, 540, 1560, 80, 43);
  const pa = back(seg(f, E.pay - 4, E.pay + 10)), flav = seg(f, E.flav, E.flav + 8), pl = eio(seg(f, E.peelP, E.peelP + 8)), fly = seg(f, E.peelP + 8, E.peelP + 24), sv = seg(f, E.save, E.save + 8);
  g.save(); g.translate(540, 1500); g.scale(pa, pa); g.translate(-540, -1500);
  const wig = Math.sin(f * 0.5) * 0.05 * flav * (1 - seg(f, E.peelP - 4, E.peelP + 4)), brL = Math.sin(f * 0.2) * 0.012, brR = Math.sin(f * 0.2 + 1.7) * 0.012;
  breastM(g, 300, 1335, 340, f, { skin: true, glow: 0.5 * flav, rot: wig, look: f < E.flav ? [0.4, -0.5] : [0.2, -0.9], mood: 0.6 + 0.4 * flav, arms: [0.2 + 0.6 * flav, 0.2 + 0.6 * flav], sx: 1 + brL, sy: 1 - brL, blink: f % 93 > 88 ? 1 : 0 });
  const fl = eio(fly), skinT = fly > 0 ? { dx: lerp(0, 330, fl), dy: lerp(0, -520, fl), rot: lerp(0, 1.6, fl), sc: lerp(1, 0.4, fl) } : null;
  if (fly < 1) breastM(g, 780, 1335, 340, f, { skin: true, peel: 0.3 * pl, skinT, hold: f < E.peelP + 10 ? seg(f, E.peelP - 6, E.peelP) : 1 - seg(f, E.peelP + 10, E.peelP + 18), look: f < E.peelP ? [-0.4, -0.5] : [-0.6, -0.8], mood: 0.7, sx: 1 + brR, sy: 1 - brR });
  else breastM(g, 780, 1335, 340, f, { skin: false, look: [-0.3, -0.9], mood: 0.6 + 0.4 * sv, arms: [0.2, 0.2 + 0.7 * sv], sx: 1 + brR, sy: 1 - brR, blink: f % 97 > 92 ? 1 : 0 });
  g.restore();
  for (let i = 0; i < 6; i++) { const q = rng(660 + i); sparkle(g, 300 - 170 + q() * 340, 1160 + q() * 200, 9 + q() * 8, flav * Math.abs(Math.sin(f * 0.18 + i))); }
  const kb = seg(f, E.kcal - 4, E.kcal + 8) * (1 - seg(f, E.cta - 4, E.cta + 2));
  [[300, 193], [780, 142]].forEach(([cx, v], ci) => { const n = Math.round(lerp(0, v, eo(seg(f, E.kcal - 4 + ci * 3, E.kcal + 12 + ci * 3)))); flame(g, cx, 880 + Math.sin(f * 0.12 + ci) * 6, 0.78 * back(kb), n, kb); });
  label(g, 'FOR FLAVOUR', 540, 625, 140, '#FFE8A0', flav * (1 - seg(f, E.peelP - 6, E.peelP)), -0.02, 720);
  label(g, 'OR PEEL IT', 540, 625, 140, WHITE, seg(f, E.peelP, E.peelP + 8) * (1 - seg(f, E.save - 6, E.save)), -0.02, 720);
  kinetic(g, 'SAVE ≈ 50 kcal', 540, 630, 140, YELLOW, sv * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.save, -0.02, 680);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, E.whipEF + 12], [E.whipEF, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.lift + 4, E.x2, E.kcalA + 14, E.peel + 12, E.g12, E.halfFat, E.same, E.save].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.dropL + 4, 8), shake(f, E.dropR + 4, 8), shake(f, E.half + 4, 9)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: a roast-house square wipe; the skin-on and skinless breasts high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#C2413F'); gr.addColorStop(0.6, '#6E1424'); gr.addColorStop(1, '#2A0610'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,225,200,0.07)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1760, 1130, pop);
  breastM(g, lerp(310, 380, hi5), my + Math.sin(f * 0.13) * 8, 300, f, { skin: true, arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1 });
  breastM(g, lerp(770, 700, hi5), my + Math.sin(f * 0.13 + 1) * 8, 300, f, { skin: false, arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1 });
  if (hi5 > 0.9) burstFX(g, 540, my - 150, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, vertical whip, whip, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneGram, scenePortion, sceneSkin, sceneProtein, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'whipV' }, { at: E.whipCD, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }, { at: E.whipEF, d: 12, type: 'whip' }];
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
    const e = eio(p), v = Math.sin(Math.PI * p), V = t.type === 'whipV'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    for (const [src, o0] of [[offA, -(V ? H : W) * e], [offB, (V ? H : W) * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, V ? 0 : o0, V ? o0 : 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, V ? 0 : o0 + k * 34 * v, V ? o0 + k * 34 * v : 0); } }
    g.globalAlpha = 1; speedLines(g, v, 900 + ti, V);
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
