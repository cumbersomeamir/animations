
// ---------------- frame-0 candidates: A = a big tofu block shrugging on a dark indigo stage with one short fibre rope, a soybean beside it holding three;
// B = a muslin bag of ground soybeans being wrung over a pot, soy milk pouring out, fibre ropes poking out of the bag (warm dark kitchen)
function stageA(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#4D3B91'); bg.addColorStop(0.55, '#251952'); bg.addColorStop(1, '#0D0723'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(220,210,255,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  g.fillStyle = '#17103A'; g.beginPath(); g.ellipse(540, 1680, 820, 190, 0, 0, 7); g.fill(); softGlow(g, 600, 1500, 460, '255,240,200', 0.28);
}
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stageA(g, ph);
  const bob = still ? 0 : Math.sin(f * 0.09) * 8, bob2 = still ? 0 : Math.sin(f * 0.11) * 6;
  // the soybean (left) proudly holds up three fibre ropes in one hand (illustrative 3 : 1, close to 3.4 g : 1.1 g)
  const wig = still ? 0 : 0.5 * Math.sin(Math.PI * seg(f, E.poke, E.poke + 14)), hop = still ? 0 : Math.sin(Math.PI * seg(f, E.drop - 2, E.drop + 10)) * 26;
  for (let i = 0; i < 3; i++) rope(g, 372, 1206 - bob2 - hop, 225, -Math.PI / 2 - 0.05 + (i - 1) * (0.26 + 0.08 * wig), ph, { w: 30, seed: i * 1.3, glow: still ? 0.35 : 0.35 + 0.5 * wig });
  soyM(g, 235, 1275 - bob2 - hop, 125, 0, ph, { look: [0.6, -0.3], mood: 1, arms: [0.35, 0.85], reach: 1.1, blink: !still && f % 89 > 84 ? 1 : 0 });
  // "Soybeans become tofu": small beans hop into the tofu, which pops
  if (!still) for (let i = 0; i < 4; i++) { const t = seg(f, E.drop + 6 + i * 6, E.drop + 22 + i * 6); if (t <= 0 || t >= 1) continue; const [x, y] = flight({ x: 300, y: 1100 }, { x: 590, y: 1300 }, eio(t), 300); soyM(g, x, y, 44, t * 7, f, { look: [0.7, 0.3], mood: 0.8 }); }
  const land = still ? 1 : 1 - 0.3 * Math.sin(Math.PI * seg(f, E.pop - 4, E.pop + 10)), [sx, sy] = squash(land);
  const look = still || f < E.drop + 6 ? [-0.75, -0.25] : (f < E.look ? [-0.3, -0.6] : [-0.8, -0.2]);
  const arm = still ? 0.72 : 0.72 + 0.12 * Math.sin(Math.PI * seg(f, E.look - 2, E.look + 10));
  g.save(); g.translate(600, 1560); g.scale(sx, sy); g.translate(-600, -1560);
  // tofu keeps just one short rope (held up in its right hand)
  rope(g, 912, 1245 + bob, 225, -Math.PI / 2 - 0.1, ph, { w: 28, seed: 2.2 });
  tofuM(g, 590, 1335 + bob, 350, -0.03, ph, { look, mood: 0.1, arms: [still ? 0.1 : 0.1, arm], blink: !still && f % 97 > 92 ? 1 : 0 }); g.restore();
  if (!still) burstFX(g, 630, 1300, seg(f, E.pop - 2, E.pop + 14), 200, 330, 16);
  const qs = still ? 1 : 1 + 0.25 * Math.sin(Math.PI * seg(f, E.look, E.look + 12));
  g.save(); g.translate(745, 1065 + bob); g.rotate(0.15); g.scale(qs, qs); g.lineJoin = 'round'; g.font = '900 200px NDisplay'; g.textAlign = 'center'; g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeText('?', 0, 0); text(g, '?', 0, 0, '900 200px NDisplay', '#FFFFFF', 'center', 0, 'deco'); g.restore();
  for (let i = 0; i < 5; i++) { const q = rng(330 + i); sparkle(g, 380 + q() * 520, 1000 + q() * 520, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i))); }
}
function stageB(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#8A4F2A'); bg.addColorStop(0.55, '#41200F'); bg.addColorStop(1, '#150803'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1200); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,220,170,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
}
function squeezeB(g, f, still = false) {
  const ph = still ? 0 : f; stageB(g, ph); softGlow(g, 540, 1250, 420, '255,230,180', 0.3);
  pot(g, 540, 1590, 560, ph, 0.7, true);
  stream(g, 540, 1460, 540, 1610, ph, 30, MILK, 1);
  const sq = still ? 0.6 : 0.6 + 0.2 * Math.sin(f * 0.2);
  bag(g, 540, 1010, 440, 420, ph, { sq, ropes: 1 });
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 9; g.lineCap = 'round'; for (const sd of [-1, 1]) { g.beginPath(); g.arc(540, 1020, 120, sd > 0 ? -0.6 : Math.PI - 0.1, sd > 0 ? 0.1 : Math.PI + 0.6); g.stroke(); } g.restore();
  pot(g, 540, 1590, 560, ph, 0.7, false);
  soyM(g, 850, 1560, 70, 0.2, ph, { look: [-0.6, -0.6], mood: 0.5, arms: [0.9, 0.2] });
}
function heroWords(g, a, big = false, which = 'A') { if (a <= 0) return; label(g, "WHERE'S THE", 540, big ? 560 : 600, big ? 160 : 132, WHITE, a, -0.03, big ? 800 : 700); label(g, 'FIBRE?', 540, big ? 790 : 770, big ? 240 : 180, YELLOW, a, -0.03, big ? 790 : 720); }
const WIN = 'A';
function sceneHook(g, f) { if (WIN === 'A') heroA(g, f); else squeezeB(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a); g.restore(); }

// ---------------- B/C: equal-calorie portions: 1/3 cup soybeans vs 1/2 cup firm tofu; protein towers (1 block = 1 g); fibre ropes (1 rope = 1 g)
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function sceneCups(g, f, jit, cam) {
  bgScene(g, '#FFEBD0', '#E59A55', f, 121, 540, 1000, cam);
  g.fillStyle = '#FFF4E4'; g.fillRect(-300, 1380, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, 1380); g.lineTo(W + 300, 1380); g.stroke();
  const C = [{ cx: 300, f0: E.cupL, frac: 1 / 3, kind: 'soy' }, { cx: 780, f0: E.cupR, frac: 1 / 2, kind: 'tofu' }];
  const out = seg(f, E.fib - 4, E.fib + 8);
  C.forEach((c, ci) => {
    const land = bounce(seg(f, c.f0 - 8, c.f0 + 10)); if (f < c.f0 - 8) return; const dy = lerp(-900, 0, land), base = 1372 + dy;
    mCup(g, c.cx, base, 330, 370, c.frac, (lvl) => {
      if (c.kind === 'soy') { g.fillStyle = '#E8C46A'; g.fillRect(c.cx - 200, lvl, 400, 400); for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) { const q = rng(800 + r * 10 + k); soyM(g, c.cx - 125 + k * 50 + (r % 2) * 25, base - 16 - r * 30, 26, q() * 1.2 - 0.6, f, { face: r === 0 && k === 2, look: [0.3, -0.5], mood: 0.9 }); } }
      else { g.fillStyle = '#F6EEDA'; g.fillRect(c.cx - 200, lvl, 400, 400); for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { const q = rng(900 + r * 10 + k); tofuM(g, c.cx - 96 + k * 62 + (r % 2) * 20, base - 34 - r * 50, 54, q() * 0.5 - 0.25, f, { face: r === 0 && k === 1, look: [-0.3, -0.5], mood: 0.9 }); } }
    });
    const lab = [[c.kind === 'soy' ? '1/3 CUP' : '1/2 CUP', OUTLINE, c.f0 + 4, E.prot - 2], [ci ? '11 g' : '10 g', PROT_D, ci ? E.t11 : E.t10, E.fib - 2], [ci ? '1 g' : '3.5 g', FIB_D, ci ? E.r1 : E.r35, E.dive]];
    for (const [s, col, a0, a1] of lab) chip(g, c.cx, base - 80, s, col, seg(f, a0, a0 + 6) * (1 - seg(f, a1 - 4, a1)));
    // calories: a flame badge counts up to the rounded USDA value (soybeans 98.6 -> 99, tofu 98.3 -> 98 kcal)
    const kb = seg(f, E.kcal - 4 + ci * 4, E.kcal + 8 + ci * 4) * (1 - seg(f, E.prot - 6, E.prot + 2)); if (kb > 0) { const n = Math.round(lerp(0, 99 - ci, eo(seg(f, E.kcal + ci * 4, E.kcal + 26 + ci * 4)))); g.save(); g.translate(c.cx, 870 + Math.sin(f * 0.12 + ci) * 6); g.scale(back(kb), back(kb)); g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke(); g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill(); text(g, String(n), 0, 62, '900 70px NDisplay', OUTLINE, 'center', 0, 'fig'); g.restore(); }
    // protein tower: blocks fly out of the cup and stack in three columns (10.4 vs 11.4; 1 block = 1 g)
    const nb = ci ? 11.4 : 10.4;
    for (let i = 0; i < Math.ceil(nb); i++) { const t = seg(f, E.prot + 4 + i * 2.2 + ci * 3, E.prot + 18 + i * 2.2 + ci * 3); if (t <= 0) continue; const col = i % 3, row = Math.floor(i / 3); const tx = c.cx - 60 + col * 60, ty = 960 - row * 58; const [x, y] = flight({ x: c.cx, y: base - 200 }, { x: tx, y: ty }, eio(t), 120);
      const fr = Math.min(1, nb - i), yo = (1 - out) * 0 + out * 700 * eo(out); g.save(); if (fr < 1 && t >= 1) { g.beginPath(); g.rect(tx - 60, ty + 26 - 52 * fr - 14, 140, 52 * fr + 20); g.clip(); } pBlock(g, x, y + yo, 50, t < 1 ? (1 - t) * 2 : 0, 1 - out); g.restore(); }
    // fibre ropes: 3.4 vs 1.1 ropes rise above the cups (1 rope = 1 g)
    const nr = ci ? 1.13 : 3.44; for (let i = 0; i < Math.ceil(nr); i++) { const t = seg(f, E.fib + 6 + i * 6 + ci * 4, E.fib + 22 + i * 6 + ci * 4); if (t <= 0) continue; const fr = Math.min(1, nr - i), L = 250 * fr; rope(g, c.cx - 125, lerp(base - 60, 990 - i * 66, eo(t)), L, 0, f, { w: 36, seed: i + ci * 3, fray: fr >= 1, glow: ci === 0 ? 0.6 * seg(f, E.r35, E.r35 + 8) : 0 }); }
  });
  kinetic(g, '100 kcal EACH', 540, 625, 120, YELLOW, seg(f, E.k100, E.k100 + 8) * (1 - seg(f, E.prot - 6, E.prot)), f, E.k100, -0.02, 680);
  label(g, 'PROTEIN', 540, 625, 130, '#E2D2FF', seg(f, E.prot, E.prot + 8) * (1 - seg(f, E.fib - 6, E.fib)), -0.02, 680);
  label(g, 'FIBRE', 540, 625, 140, '#9BEA6E', seg(f, E.fib, E.fib + 8) * (1 - seg(f, E.dive - 6, E.dive)), -0.02, 680);
}

// ---------------- D: how tofu is made: slurry strained through muslin (okara stays), soy milk curdled, curds pressed (camera pans down)
function strainer(g, cx, rim, w, f, fill, lift) {
  /* a muslin-lined strainer basket; fill 0..1 = slurry level; lift 0..1 gathers the cloth corners up around the okara */
  const rx = w / 2, d = w * 0.42; g.save(); g.beginPath(); g.ellipse(cx, rim, rx, d, 0, 0, Math.PI); g.closePath(); g.fillStyle = '#C9D2DA'; g.fill(); g.clip();
  g.strokeStyle = 'rgba(70,80,90,0.35)'; g.lineWidth = 2; for (let x = cx - rx; x < cx + rx; x += 16) { g.beginPath(); g.moveTo(x, rim); g.lineTo(x, rim + d); g.stroke(); } for (let y = rim; y < rim + d; y += 16) { g.beginPath(); g.moveTo(cx - rx, y); g.lineTo(cx + rx, y); g.stroke(); }
  g.fillStyle = 'rgba(243,236,218,0.92)'; g.beginPath(); g.ellipse(cx, rim, rx - 14, d - 16, 0, 0, Math.PI); g.fill(); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.ellipse(cx, rim, rx, d, 0, 0, Math.PI); g.stroke();
  g.fillStyle = '#4F5D6B'; g.beginPath(); g.ellipse(cx, rim, rx, 30, 0, 0, 7); g.fill(); g.stroke();
  if (fill > 0) { g.fillStyle = mix('#E7D6A8', '#EBDDB5', 0.5); g.beginPath(); g.ellipse(cx, rim + 6, (rx - 18) * Math.min(1, 0.6 + fill * 0.4), 24 * fill + 4, 0, 0, 7); g.fill(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - rx, rim); g.lineTo(cx - rx - 160, rim - 40); g.stroke(); g.strokeStyle = '#6E7B89'; g.lineWidth = 8; g.stroke();
  // cloth edges draping over the rim (lifting into a bundle)
  g.fillStyle = CLOTH; g.strokeStyle = OUTLINE; g.lineWidth = 5; for (const sd of [-1, 1]) { const x0 = cx + sd * (rx - 10), ty = rim - 10 - lift * 170; g.beginPath(); g.moveTo(x0, rim - 6); g.quadraticCurveTo(x0 + sd * 40, rim + 30 - lift * 60, x0 + sd * 30 - sd * lift * 120, rim + 70 - lift * 250); g.quadraticCurveTo(x0 - sd * 30 - sd * lift * 60, ty, x0 - sd * 60, rim - 4); g.closePath(); g.fill(); g.stroke(); }
}
function glassBowl(g, cx, rim, w, f, level, front) {
  const rx = w / 2, d = w * 0.5, ry = w * 0.1;
  if (!front) { g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(cx, rim, rx, d, 0, 0, Math.PI); g.fill(); g.fillStyle = 'rgba(210,235,250,0.35)'; g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, 7); g.fill();
    if (level > 0) { const ly = rim + d * (1 - level); g.save(); g.beginPath(); g.ellipse(cx, rim, rx - 6, d - 6, 0, 0, Math.PI); g.clip(); g.fillStyle = MILK; g.fillRect(cx - rx, ly, w, d + 10); g.restore(); const lw = Math.sqrt(Math.max(0, 1 - ((ly - rim) / d) ** 2)) * (rx - 6); g.fillStyle = '#FFFDF6'; g.beginPath(); g.ellipse(cx, ly, lw, ry * lw / rx, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(190,170,130,0.6)'; g.lineWidth = 3; g.stroke(); } return; }
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.ellipse(cx, rim, rx, d, 0, 0, Math.PI); g.stroke(); g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.ellipse(cx, rim, rx * 0.86, d * 0.84, 0, 2.2, 2.75); g.stroke();
}
function sceneStrain(g, f, jit, cam) {
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FBE6C6'); bg.addColorStop(1, '#D99A5B'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1000); g.rotate(f * 0.002); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1800, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  const pan = 600 * eio(seg(f, E.pan, E.pan + 26)), exitS = 520 * eio(seg(f, E.pan - 4, E.pan + 22)); g.save(); g.translate(0, -pan);
  const bowlRim = 1330, drain = seg(f, E.drain, E.pan + 10);
  glassBowl(g, 540, bowlRim, 640, f, 0.1 + 0.55 * drain, false);
  // curds: protein blocks drift together and clump into white curds (after the coagulant drops)
  const cd = seg(f, E.curd, E.curd + 34), pr = seg(f, E.press - 10, E.press + 4), gone = seg(f, E.block - 2, E.block + 4);
  if (f > E.drops - 10 && gone < 1) for (let i = 0; i < 12; i++) { const q = rng(1200 + i); const x0 = 540 + (q() - 0.5) * 460, y0 = bowlRim + 90 + q() * 150, xc = 540 + (q() - 0.5) * 150, yc = bowlRim + 170 + (q() - 0.5) * 60; const x = lerp(x0, xc, eio(cd)) + Math.sin(f * 0.1 + i) * 6 * (1 - cd), y = lerp(y0, yc, eio(cd));
      g.save(); g.globalAlpha = 1 - gone; g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(120,100,80,0.7)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 30 + 16 * cd, 22 + 10 * cd, q() * 2, 0, 7); g.fill(); g.stroke(); pBlock(g, x, y, 22, q() * 0.6, 1); g.restore(); }
  glassBowl(g, 540, bowlRim, 640, f, 0, true);
  // the strainer above the bowl; slurry poured in from a jug; soy milk drains through
  if (exitS < 515) { g.save(); g.globalAlpha *= 1 - seg(exitS, 300, 515); g.translate(0, -exitS);
    const sRim = 960, fill = seg(f, E.pour + 4, E.drain + 10) * (1 - 0.5 * seg(f, E.drain, E.okara));
    const ja = seg(f, E.pour - 8, E.pour + 4) * (1 - seg(f, E.drain + 16, E.drain + 26)); if (ja > 0) { g.save(); g.translate(lerp(-200, 250, eo(ja)), 700); g.rotate(lerp(0, 1.0, seg(f, E.pour - 2, E.pour + 8))); g.lineJoin = 'round'; const jb = () => { g.beginPath(); g.moveTo(-70, -110); g.lineTo(70, -110); g.lineTo(98, -128); g.lineTo(90, -96); g.lineTo(90, 110); g.lineTo(-90, 110); g.closePath(); }; g.strokeStyle = OUTLINE; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-82, -70); g.bezierCurveTo(-150, -60, -150, 50, -88, 60); g.stroke(); jb(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fill(); g.save(); jb(); g.clip(); g.fillStyle = '#E7D3A2'; g.fillRect(-120, -40 + 60 * seg(f, E.pour + 4, E.drain + 10), 240, 200); g.restore(); g.strokeStyle = OUTLINE; g.lineWidth = 7; jb(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 9; g.beginPath(); g.moveTo(-58, -80); g.lineTo(-72, 80); g.stroke(); g.restore(); }
    if (ja > 0.6 && f < E.drain + 18) stream(g, 360, 760, 520, sRim - 10, f, 34, '#E7D3A2', 1);
    if (f > E.drain - 4 && f < E.pan + 16) for (let k = 0; k < 3; k++) stream(g, 500 + k * 40, sRim + 230, 505 + k * 38, bowlRim - 10 + exitS, f + k * 7, 12, MILK, seg(f, E.drain - 4, E.drain + 6) * (1 - seg(f, E.pan + 4, E.pan + 16)));
    const lift = eio(seg(f, E.okara - 6, E.okara + 10)); strainer(g, 540, sRim, 640, f, fill, lift * 0.3);
    if (f > E.drain + 8) { const s = seg(f, E.drain + 8, E.okara); g.save(); g.translate(0, -lift * 70); okaraHeap(g, 540, sRim + 10, 420 * (0.6 + 0.4 * s), f, seg(f, E.rich, E.rich + 8) * (1 - seg(f, E.pan - 4, E.pan + 4))); g.restore(); }
  g.restore(); }
  // coagulant drops from a spoon, then the mould + press, then the tofu block
  const sp = seg(f, E.drops - 10, E.drops) * (1 - seg(f, E.curd + 20, E.curd + 30)); if (sp > 0) { g.save(); g.translate(lerp(1250, 700, eo(sp)), bowlRim - 160); g.rotate(-0.5); g.strokeStyle = OUTLINE; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(220, -60); g.stroke(); g.strokeStyle = '#C9D2DA'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#C9D2DA'; g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(-30, 8, 46, 26, 0.2, 0, 7); g.fill(); g.stroke(); g.restore();
    for (let i = 0; i < 4; i++) { const t = ((f - E.drops) * 0.05 + i / 4) % 1; if (f < E.drops) continue; g.fillStyle = '#FFFFFF'; g.strokeStyle = OUTLINE; g.lineWidth = 3; g.beginPath(); g.arc(660 + i * 8, lerp(bowlRim - 130, bowlRim + 40, t), 9, 0, 7); g.fill(); g.stroke(); } }
  if (pr > 0 && gone < 1) { const my = lerp(bowlRim - 700, bowlRim + 60, bounce(pr)); g.save(); g.globalAlpha = 1 - gone; g.fillStyle = '#C98A4E'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.fillRect(400, my, 280, 210); g.strokeRect(400, my, 280, 210); g.fillStyle = '#A86A33'; for (let k = 0; k < 4; k++) g.fillRect(412 + k * 68, my + 14, 12, 182); const py = my - 90 + 70 * seg(f, E.press, E.press + 10); g.fillStyle = '#8A5426'; g.fillRect(420, py, 240, 40); g.strokeRect(420, py, 240, 40); g.fillRect(525, py - 90, 30, 90); g.strokeRect(525, py - 90, 30, 90); g.restore();
    for (let i = 0; i < 6; i++) { const t = seg(f, E.press + 4 + i, E.press + 16 + i); if (t <= 0 || t >= 1) continue; g.fillStyle = 'rgba(255,248,215,0.95)'; g.strokeStyle = OUTLINE; g.lineWidth = 2; const sd = i % 2 ? 1 : -1; g.beginPath(); g.arc(540 + sd * (150 + 120 * t), my + 120 - 80 * Math.sin(Math.PI * t), 10, 0, 7); g.fill(); g.stroke(); } }
  const tb = seg(f, E.block, E.block + 12); if (tb > 0) { const [sx, sy] = squash(0.62 + 0.38 * tb); g.save(); g.translate(540, bowlRim + 180); g.scale(sx * back(tb), sy * back(tb)); tofuM(g, 0, -90, 280, -0.03, f, { look: [0, -0.4], mood: 0.9, arms: [0.8, 0.8], glow: 1 - tb * 0.5 }); g.restore(); burstFX(g, 560, bowlRim + 20, seg(f, E.block, E.block + 14), 120, 300, 16); }
  g.restore();
  label(g, 'OKARA', 540, 630, 150, YELLOW, seg(f, E.okara, E.okara + 8) * (1 - seg(f, E.rich - 6, E.rich)), -0.02, 680);
  label(g, 'FIBRE-RICH PULP', 540, 630, 110, '#9BEA6E', seg(f, E.rich, E.rich + 8) * (1 - seg(f, E.pan - 4, E.pan + 2)), -0.02, 680);
  label(g, 'PROTEIN CURDS', 540, 630, 116, '#E2D2FF', seg(f, E.curds, E.curds + 8) * (1 - seg(f, E.press - 6, E.press)), -0.02, 680);
  kinetic(g, 'PRESSED', 540, 630, 140, WHITE, seg(f, E.press + 2, E.press + 10) * (1 - seg(f, E.whipDE - 6, E.whipDE)), f, E.press + 2, -0.02, 680);
}

// ---------------- E: the payoff: tofu hugs its protein blocks; the whole soybean holds its fibre ropes
function scenePayoff(g, f, jit, cam) {
  bgScene(g, '#E8FFF3', '#5FC79F', f, 131, 540, 1050, cam);
  g.fillStyle = '#2F8F6E'; g.beginPath(); g.ellipse(540, 1590, 760, 170, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(540, 1560, 640, 110, 0, 0, 7); g.fill();
  const tp = back(seg(f, E.tofuHero - 6, E.tofuHero + 8)), bp2 = back(seg(f, E.beanHero - 6, E.beanHero + 8)), bob = Math.sin(f * 0.1) * 6, BASE = 1440, B = 58;
  const ped = (cx, n, t0) => { let hgt = 0; for (let i = 0; i < n; i++) { const r = Math.floor(i / 4), c = i % 4, inRow = Math.min(4, n - r * 4), x = cx + (c - (inRow - 1) / 2) * B, y = BASE - B / 2 - r * B; const t = t0 === null ? 1 : back(seg(f, t0 + r * 5 + c * 1.2, t0 + r * 5 + c * 1.2 + 7)); if (t <= 0) continue; g.save(); g.translate(x, y + B / 2); g.scale(t, t); g.translate(-x, -y - B / 2); pBlock(g, x, y, B - 4, 0, 1); g.restore(); } for (let r = 0; r * 4 < n; r++) hgt += B * (t0 === null ? 1 : eo(seg(f, t0 + r * 5, t0 + r * 5 + 6))); return hgt; };
  // tofu (right, as in the hook) rises on its 11 protein blocks and keeps one short fibre rope
  g.save(); g.translate(640, BASE); g.scale(tp, tp); g.translate(-640, -BASE);
  const th = ped(640, 11, E.tProt - 4), ty = BASE - th - 116 + bob * 0.5;
  rope(g, 910, ty - 71, 210, -Math.PI / 2 - 0.1, f, { w: 26, seed: 2.2, t: seg(f, E.tFib + 6, E.tFib + 16) });
  tofuM(g, 640, ty, 290, -0.03, f, { look: f < E.beanHero ? [0.3, -0.4] : [-0.7, -0.2], mood: 1, arms: [0.1, 0.72], glow: 0.6 * seg(f, E.tProt, E.tProt + 8) * (1 - seg(f, E.tFib - 6, E.tFib + 6)) }); g.restore();
  // soybean (left, as in the hook) on its 10 protein blocks, holding up three fibre ropes
  g.save(); g.translate(260, BASE); g.scale(bp2, bp2); g.translate(-260, -BASE);
  const bh = ped(260, 10, null), by = BASE - bh - 120 - bob * 0.5, rg = seg(f, E.tFib, E.tFib + 8);
  for (let i = 0; i < 3; i++) rope(g, 395, by - 75, 210, -Math.PI / 2 - 0.05 + (i - 1) * 0.26, f, { w: 30, seed: i * 1.3, t: seg(f, E.tFib - 4 + i * 3, E.tFib + 10 + i * 3), glow: 0.5 * rg });
  soyM(g, 260, by, 135, 0, f, { look: [0.5, -0.3], mood: 1, arms: [0.35, lerp(0.3, 0.85, rg)], reach: 1.0 }); g.restore();
  label(g, 'TOFU: PROTEIN', 540, 640, 116, '#E2D2FF', seg(f, E.tProt, E.tProt + 8) * (1 - seg(f, E.tFib - 6, E.tFib)), -0.02, 680);
  label(g, 'BEAN: FIBRE', 540, 640, 124, '#9BEA6E', seg(f, E.tFib, E.tFib + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), -0.02, 680);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.dive + 18], [E.dive, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.pop, E.k100, E.t11, E.r1, E.okara, E.curds, E.block, E.tProt, E.tFib].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.cupL + 2, 8), shake(f, E.cupR + 2, 8), shake(f, E.block + 2, 7)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
GRAIN_PLACEHOLDER
// ---------------- CTA: a tofu-white square wipe; tofu and soybean high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c); g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.restore(); g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.restore();
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#4D3B91'); gr.addColorStop(0.6, '#251952'); gr.addColorStop(1, '#0D0723'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(230,220,255,0.07)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1700, 1020, pop);
  tofuM(g, lerp(350, 410, hi5), my + Math.sin(f * 0.13) * 8, 200, -0.05, f, { arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1 });
  soyM(g, lerp(760, 690, hi5), my + 10 + Math.sin(f * 0.13 + 1) * 8, 100, 0.05, f, { arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1 });
  if (hi5 > 0.9) burstFX(g, 560, my - 100, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, dive into the soybean cup, vertical whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneCups, sceneStrain, scenePayoff];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.dive, d: 18, type: 'dive', cx: 300, cy: 1180 }, { at: E.whipDE, d: 12, type: 'whipV' }];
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
    else { const e = eio(p); { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FBE6C6'); bg.addColorStop(1, '#D99A5B'); g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, W, H); } /* the incoming scene's background under the dive, so the margins never show stale pixels */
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
  if (which === 'A') heroA(g, 0, true); else squeezeB(g, 0, true);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  heroWords(g, 1, true, which);
}
