/* Courtlens · "Is this legal in India?" · Episode 33 (English, english-33, batch 33): police say "not our area" — can
 * they refuse your complaint? (Replaces a repeat of episode 06's restaurant service charge.)
 *   BNSS 2023 s.173(1): "Every information relating to the commission of a cognizable offence, irrespective of the area
 *     where the offence is committed, may be given orally or by electronic communication to an officer in charge of a
 *     police station, and if given— (i) orally, it shall be reduced to writing by him or under his direction, and be
 *     read over to the informant; …"
 *   s.173(2): "A copy of the information as recorded under sub-section (1) shall be given forthwith, free of cost, to
 *     the informant or the victim."
 *   s.173(4): a person aggrieved by a refusal to record the information "may send the substance of such information,
 *     in writing and by post, to the Superintendent of Police concerned …"
 * Built on the english-32 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
 */
(function () {
  const W = 1080, H = 1920, CX = 500;            // visual centre follows the caption centre (x 100..900)
  const C = {
    paper: '#F4EEE2', paperDeep: '#E9E0CF', card: '#FFFDF8',
    navy: '#02193B', navySoft: 'rgba(2,25,59,0.62)', navyFaint: 'rgba(2,25,59,0.16)',
    cyan: '#12AAD3', cyanDark: '#0A7EA4', cyanMark: '#B4E3F1', cyanTint: '#D8EFF6',
    gold: '#D7A351', warm: '#F6D9A0',
    red: '#B5432F', redTint: '#F6DFD8', redDark: '#8E2F1F',
  };
  let TL, E, ICON, GRAIN;

  // ---------- math ----------
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const P = (t, a, b) => clamp((t - a) / (b - a));
  const eio = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = x => 1 - Math.pow(1 - x, 3);
  const eob = (x, s = 1.4) => { const c3 = s + 1; return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
  function spring(dt, f = 1.5, z = 0.55) {
    if (dt <= 0) return 0;
    const w = 2 * Math.PI * f, wd = w * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w * dt) * (Math.cos(wd * dt) + (z * w / wd) * Math.sin(wd * dt));
  }
  const wobble = (dt, amp, f = 1.1, decay = 2.2) => (dt <= 0 ? 0 : amp * Math.exp(-dt * decay) * Math.sin(2 * Math.PI * f * dt));
  const L2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

  // ---------- drawing helpers ----------
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  function poly(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); }
  function card(ctx, x, y, w, h, r, fill, o = {}) {
    ctx.save();
    ctx.shadowColor = o.shadow || 'rgba(2,25,59,0.16)';
    ctx.shadowBlur = o.blur ?? 40; ctx.shadowOffsetY = o.oy ?? 16;
    rr(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
    ctx.restore();
    if (o.stroke) { rr(ctx, x, y, w, h, r); ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw || 3; ctx.stroke(); }
  }
  function setFont(ctx, f, ls = 0) { ctx.font = f; ctx.letterSpacing = ls + 'px'; }
  function txt(ctx, s, x, y, o = {}) {
    ctx.save();
    setFont(ctx, o.f || '800 40px Inter', o.ls || 0);
    if (o.maxW) { let size = parseFloat(ctx.font.match(/(\d+(?:\.\d+)?)px/)[1]); while (ctx.measureText(s).width > o.maxW && size > 12) { size -= 1; setFont(ctx, (o.f || '800 40px Inter').replace(/\d+(?:\.\d+)?px/, size + 'px'), o.ls || 0); } }
    ctx.fillStyle = o.c || C.navy; ctx.textAlign = o.a || 'left'; ctx.textBaseline = 'alphabetic';
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillText(s, x, y);
    ctx.restore();
  }
  function check(ctx, x, y, s, color, lw = 6) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-3, 8); ctx.lineTo(11, -9);
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  }
  function cross(ctx, x, y, s, color, lw = 6) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-9, -9); ctx.lineTo(9, 9); ctx.moveTo(9, -9); ctx.lineTo(-9, 9);
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }
  function badge(ctx, x, y, k, ok, r = 34) {        // round tick / cross badge
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * r / 34, k * r / 34);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fillStyle = ok ? C.cyan : C.red; ctx.fill(); ctx.restore();
    if (ok) check(ctx, 0, 1, 1.6, C.navy, 6); else cross(ctx, 0, 0, 1.3, '#FFF8EE', 7);
    ctx.restore();
  }

  // ---------- background with soft lighting ----------
  function makeGrain() {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); const id = g.createImageData(W, H);
    let s = 20261117 >>> 0;
    const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
    for (let i = 0; i < W * H; i++) {
      const v = rnd(), dark = rnd() < 0.55;
      id.data[i * 4] = dark ? 70 : 255; id.data[i * 4 + 1] = dark ? 60 : 252; id.data[i * 4 + 2] = dark ? 45 : 244;
      id.data[i * 4 + 3] = Math.floor(v * v * 20);
    }
    g.putImageData(id, 0, 0);
    return c;
  }
  function background(ctx) {
    ctx.fillStyle = C.paper; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(CX, 1040, 200, CX, 1040, 1250);
    g.addColorStop(0, 'rgba(255,252,245,0.6)'); g.addColorStop(1, 'rgba(196,178,148,0.36)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  function grain(ctx) { ctx.drawImage(GRAIN, 0, 0); }
  function spotlight(ctx, cx, cy, r, a) {
    const g = ctx.createRadialGradient(cx, cy, 40, cx, cy, r);
    g.addColorStop(0, `rgba(246,217,160,${0.55 * a})`); g.addColorStop(1, 'rgba(246,217,160,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  function stampCard(ctx, cx, cy, k, kicker, title) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate(-0.04);
    card(ctx, -400, -150, 800, 300, 28, C.card, { blur: 46, oy: 22 });
    ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 8; rr(ctx, -370, -120, 740, 240, 20); ctx.stroke();
    txt(ctx, kicker, 0, -30, { f: '800 44px Inter', a: 'center', c: C.cyanDark, ls: 12 });
    txt(ctx, title, 0, 62, { f: '900 84px Inter', a: 'center', c: C.navy, ls: 2, maxW: 690 });
    ctx.restore();
  }
  function pill(ctx, s, x, y, k, o = {}) {                               // one short label per beat
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= clamp(k * 1.6); ctx.translate(x, y + (1 - eo(clamp(k))) * 30);
    const f = o.f || '900 66px Inter'; setFont(ctx, f, 2);
    const tw = ctx.measureText(s).width, w = tw + 80 + (o.icon ? 74 : 0), x0 = -w / 2;
    card(ctx, x0, -62, w, 98, 49, o.fill || C.card, { blur: 26, oy: 10, stroke: o.stroke, lw: 4 });
    txt(ctx, s, x0 + 40 + (o.icon ? 74 : 0), 12, { f, c: o.c || C.navy, ls: 2 });
    if (o.icon) badge(ctx, x0 + 64, -13, 1, o.icon === 'ok', 30);
    ctx.restore();
  }
  function chip(ctx, y, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    setFont(ctx, '800 28px Inter', 3);
    const lab = 'IS THIS LEGAL IN INDIA?', tw = ctx.measureText(lab).width, wch = tw + 92, x = CX - wch / 2;
    rr(ctx, x, y, wch, 58, 29); ctx.fillStyle = 'rgba(255,253,248,0.95)'; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 32, y + 29, 8, 0, Math.PI * 2); ctx.fillStyle = C.cyan; ctx.fill();
    ctx.fillStyle = C.navy; ctx.textAlign = 'left'; ctx.fillText(lab, x + 54, y + 39);
    ctx.restore();
  }

  function writtenNote(ctx, x, y, s, k, pen) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.03);
    card(ctx, -230, -150, 460, 300, 16, '#FFFFFF', { blur: 34, oy: 14 });
    for (let i = 0; i < 4; i++) { ctx.strokeStyle = C.cyanTint; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-190, -70 + i * 56); ctx.lineTo(190, -70 + i * 56); ctx.stroke(); }
    const segs = [[-180, -84, 260], [-180, -28, 330], [-180, 28, 220], [-180, 84, 150]];          // handwriting squiggles
    let total = k * segs.length, px = -180, py = -84;
    ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    segs.forEach(([x0, y0, len], i) => {
      const f = clamp(total - i); if (f <= 0) return;
      ctx.beginPath();
      for (let j = 0; j <= 40 * f; j++) { const xx = x0 + (len * j) / 40, yy = y0 + Math.sin(j * 1.3 + i) * 9 * Math.sin(j * 0.31 + i * 2); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); px = xx; py = yy; }
      ctx.stroke();
    });
    if (pen > 0) {                                                                                     // the pen follows the line
      ctx.save(); ctx.globalAlpha *= pen; ctx.translate(px, py); ctx.rotate(-0.6);
      rr(ctx, 0, -12, 170, 24, 10); ctx.fillStyle = C.cyanDark; ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(-24, 0); ctx.lineTo(0, 12); ctx.closePath(); ctx.fillStyle = '#F1DDB4'; ctx.fill();
      ctx.beginPath(); ctx.arc(-20, 0, 4, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  // ---------- props ----------
  function floorShadow(ctx, x, y, rx, a = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.17);
    const g = ctx.createRadialGradient(0, 0, 8, 0, 0, rx);
    g.addColorStop(0, `rgba(2,25,59,${0.26 * a})`); g.addColorStop(1, 'rgba(2,25,59,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  function halo(ctx, x, y, r, a = 1, rgb = '18,170,211') {
    const g = ctx.createRadialGradient(x, y, 30, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${0.32 * a})`); g.addColorStop(0.6, `rgba(${rgb},${0.10 * a})`); g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g; ctx.fillRect(0, 540, W, 1000);
  }
  // ---------- props ----------
  function priceTag(ctx, x, y, s, rot, label, o = {}) {              // a hanging price tag; (x, y) = the string's top
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const L = o.len ?? 120;
    ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, L); ctx.stroke();
    ctx.translate(0, L);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 16;
    poly(ctx, [[0, 0], [100, 64], [100, 300], [-100, 300], [-100, 64]]); ctx.fillStyle = '#FFF6E4'; ctx.fill(); ctx.restore();
    poly(ctx, [[0, 0], [100, 64], [100, 300], [-100, 300], [-100, 64]]); ctx.strokeStyle = C.navy; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 48, 13, 0, Math.PI * 2); ctx.fillStyle = C.paperDeep; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 4; ctx.stroke();
    txt(ctx, label, 0, 214, { f: '900 84px Inter', a: 'center', c: C.navy, maxW: 180 });
    ctx.restore();
  }
  function speech(ctx, x, y, s, text, col) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -250, -86, 500, 172, 60, '#FFFFFF', { blur: 30, oy: 12, stroke: col || C.cyan, lw: 7 });
    poly(ctx, [[-130, 82], [-170, 150], [-70, 82]]); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    txt(ctx, text, 0, 26, { f: '900 64px Inter', a: 'center', c: C.navy, maxW: 440 });
    ctx.restore();
  }
  let VAR = 'A';                                                      // frame-zero candidate (A = the station pushes your complaint back, B = the map pin outside the boundary)
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }

  function handLines(ctx, x0, y0, w, n, gap, k) {                     // handwriting squiggles; returns the pen position
    let px = x0, py = y0;
    ctx.save(); ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 0; i < n; i++) {
      const f = clamp(k * n - i); if (f <= 0) break;
      const len = w * (i % 3 === 2 ? 0.55 : (i % 2 ? 0.9 : 0.78)), y = y0 + i * gap;
      ctx.beginPath();
      for (let j = 0; j <= 40 * f; j++) { const xx = x0 + (len * j) / 40, yy = y + Math.sin(j * 1.3 + i) * 8 * Math.sin(j * 0.31 + i * 2); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); px = xx; py = yy; }
      ctx.stroke();
    }
    ctx.restore();
    return [px, py];
  }
  function docSheet(ctx, w, h, o = {}) {                              // a sheet of paper; local coords, top centre at (0, 0)
    card(ctx, -w / 2, 0, w, h, 10, '#FFFFFF', { blur: o.blur ?? 26, oy: o.oy ?? 12, stroke: C.navyFaint, lw: 3 });
    const hh = o.headH || 78;
    if (o.title) {
      rr(ctx, -w / 2, 0, w, hh, [10, 10, 0, 0]); ctx.fillStyle = o.headCol || C.navy; ctx.fill();
      txt(ctx, o.title, 0, hh * 0.68, { f: o.tf || '900 44px Inter', a: 'center', c: '#FFF8EE', ls: 6, maxW: w - 40 });
    }
    const n = o.lines ?? 5, top = (o.title ? hh : 0) + 54, gap = (h - top - 40) / n;
    if (o.hand) return handLines(ctx, -w / 2 + 40, top, w - 80, n, gap, o.k ?? 1);
    ctx.fillStyle = C.navyFaint;
    for (let i = 0; i < n; i++) ctx.fillRect(-w / 2 + 36, top + i * gap - 6, (w - 72) * (i % 3 === 2 ? 0.55 : 0.85), 12);
    return null;
  }
  function policeStation(ctx, x, y, s, o = {}) {                      // (x, y) = ground centre; ≈700 wide, ≈670 tall at s = 1
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const red = o.beacon === 'ok' ? false : (o.beacon === 'red' ? true : Math.floor((o.phase || 0) * 2) % 2 === 0);
    const rgb = red ? '181,67,47' : '18,170,211', ga = o.glow ?? 1;
    if (ga > 0) { const g = ctx.createRadialGradient(0, -640, 10, 0, -640, 320); g.addColorStop(0, `rgba(${rgb},${0.42 * ga})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(-340, -960, 680, 640); }
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.42)'; ctx.shadowBlur = 64; ctx.shadowOffsetY = 30;
    rr(ctx, -320, -560, 640, 560, [18, 18, 6, 6]); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    rr(ctx, -350, -604, 700, 58, 14); ctx.fillStyle = '#0B1A33'; ctx.fill();                       // roof slab
    rr(ctx, -50, -632, 100, 32, 8); ctx.fillStyle = '#0B1A33'; ctx.fill();                          // beacon
    ctx.beginPath(); ctx.arc(0, -632, 42, Math.PI, 0); ctx.closePath(); ctx.fillStyle = red ? C.red : C.cyan; ctx.fill();
    ctx.beginPath(); ctx.arc(-14, -648, 10, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill();
    rr(ctx, -240, -528, 480, 98, 14); ctx.fillStyle = '#FFF8EE'; ctx.fill();                       // sign
    txt(ctx, 'POLICE', 0, -454, { f: '900 74px Inter', a: 'center', c: C.navy, ls: 14 });
    rr(ctx, -240, -404, 480, 254, 18); ctx.fillStyle = '#2A3D5E'; ctx.fill();                      // counter window
    ctx.save(); rr(ctx, -240, -404, 480, 254, 18); ctx.clip();
    const ox = (o.officerX ?? 92);
    ctx.fillStyle = '#0B1A33';
    ctx.beginPath(); ctx.arc(ox, -262, 46, 0, Math.PI * 2); ctx.fill();                             // officer silhouette
    ctx.beginPath(); ctx.ellipse(ox, -300, 62, 15, 0, 0, Math.PI * 2); ctx.fill();
    rr(ctx, ox - 46, -338, 92, 38, 12); ctx.fill();
    ctx.beginPath(); ctx.arc(ox, -322, 9, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill(); ctx.fillStyle = '#0B1A33';
    rr(ctx, ox - 108, -208, 216, 140, 64); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.07)'; poly(ctx, [[-196, -404], [-110, -404], [-232, -150], [-318, -150]]); ctx.fill();
    ctx.restore();
    rr(ctx, -284, -150, 568, 42, 10); ctx.fillStyle = C.paperDeep; ctx.fill();                     // ledge
    rr(ctx, -150, -158, 300, 16, 6); ctx.fillStyle = '#0B1A33'; ctx.fill();                          // the slot
    for (let i = 0; i < 3; i++) { rr(ctx, -272 + i * 186, -92, 172, 82, 12); ctx.fillStyle = '#2A3D5E'; ctx.fill(); }
    // the complaint sheet in the slot: out = 0 (inside) … 1 (fully out, hanging) … >1 (shoved off the ledge)
    const out = o.out || 0;
    if (out > 0) {
      ctx.save();
      ctx.beginPath(); ctx.rect(-400, -150, 800, 900); ctx.clip();
      const sh = 330, top = -150 - sh + Math.min(out, 1) * sh + Math.max(0, out - 1) * 260;
      ctx.translate(Math.max(0, out - 1) * 60, top); ctx.rotate((o.rot || 0) * clamp(out));
      docSheet(ctx, 270, sh, { title: o.title || 'COMPLAINT', headCol: o.headCol, tf: '900 34px Inter', headH: 64, lines: 4 });
      ctx.restore();
    }
    ctx.restore();
  }
  function phone(ctx, x, y, s, rot, ghost = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (ghost) { ctx.setLineDash([14, 10]); rr(ctx, -70, -130, 140, 260, 26); ctx.strokeStyle = C.navySoft; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); return; }
    card(ctx, -70, -130, 140, 260, 26, C.navy, { blur: 24, oy: 10 });
    rr(ctx, -56, -112, 112, 212, 14); ctx.fillStyle = '#2A3D5E'; ctx.fill();
    rr(ctx, -20, 108, 40, 8, 4); ctx.fillStyle = '#2A3D5E'; ctx.fill();
    ctx.restore();
  }
  function mapPin(ctx, x, y, s, col, glyph) {                          // tip at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.38)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 14;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-26, -56, -90, -112, -90, -172); ctx.arc(0, -172, 90, Math.PI, 0); ctx.bezierCurveTo(90, -112, 26, -56, 0, 0); ctx.closePath();
    ctx.fillStyle = col; ctx.fill(); ctx.restore();
    if (glyph === 'phone') { rr(ctx, -32, -226, 64, 108, 12); ctx.fillStyle = '#FFF8EE'; ctx.fill(); rr(ctx, -22, -214, 44, 78, 6); ctx.fillStyle = col; ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(0, -172, 36, 0, Math.PI * 2); ctx.fillStyle = '#FFF8EE'; ctx.fill(); }
    ctx.restore();
  }
  function stationIcon(ctx, x, y, s, beaconRed = true) {             // a small upright station marker; base at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    floorShadow(ctx, 0, 0, 110, 0.8);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
    rr(ctx, -64, -104, 128, 104, 10); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    rr(ctx, -74, -118, 148, 20, 6); ctx.fillStyle = '#0B1A33'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -118, 15, Math.PI, 0); ctx.closePath(); ctx.fillStyle = beaconRed ? C.red : C.cyan; ctx.fill();
    rr(ctx, -40, -84, 80, 42, 6); ctx.fillStyle = '#2A3D5E'; ctx.fill();
    ctx.restore();
  }
  function envelope(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -110, -72, 220, 144, 10, '#FFFFFF', { blur: 18, oy: 8, stroke: C.navyFaint, lw: 3 });
    ctx.strokeStyle = C.navySoft; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-104, -66); ctx.lineTo(0, 12); ctx.lineTo(104, -66); ctx.stroke();
    ctx.restore();
  }
  function postBox(ctx, x, y, s) {                                    // an Indian red pillar box; base at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    floorShadow(ctx, 0, 0, 170, 1);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    rr(ctx, -100, -380, 200, 380, [0, 0, 12, 12]); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
    const g = ctx.createLinearGradient(-100, 0, 100, 0); g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(0.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.22)');
    rr(ctx, -100, -380, 200, 380, [0, 0, 12, 12]); ctx.fillStyle = g; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -392, 104, 78, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill();
    rr(ctx, -114, -400, 228, 28, 12); ctx.fillStyle = C.redDark; ctx.fill();
    rr(ctx, -64, -318, 128, 20, 6); ctx.fillStyle = '#3A120A'; ctx.fill();                          // the slot
    rr(ctx, -62, -256, 124, 70, 8); ctx.fillStyle = '#FFF8EE'; ctx.fill();
    txt(ctx, 'POST', 0, -209, { f: '900 34px Inter', a: 'center', c: C.redDark, ls: 4 });
    rr(ctx, -114, -34, 228, 34, 6); ctx.fillStyle = C.redDark; ctx.fill();
    ctx.restore();
  }
  function star(ctx, x, y, r, col) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  }
  function shield(ctx, x, y, s, label) {                              // the Superintendent of Police's badge
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const path = k => { ctx.beginPath(); ctx.moveTo(-140 * k, -150 * k); ctx.quadraticCurveTo(0, -205 * k, 140 * k, -150 * k); ctx.lineTo(140 * k, -10 * k); ctx.quadraticCurveTo(130 * k, 120 * k, 0, 185 * k); ctx.quadraticCurveTo(-130 * k, 120 * k, -140 * k, -10 * k); ctx.closePath(); };
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.38)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; path(1); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    path(0.84); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.stroke();
    star(ctx, 0, -66, 42, C.gold);
    txt(ctx, label, 0, 92, { f: '900 96px Inter', a: 'center', c: '#FFF8EE', ls: 4 });
    ctx.restore();
  }
  function motionLines(ctx, x, y, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.navySoft; ctx.lineWidth = 8; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - 20 * i, y + i * 46); ctx.lineTo(x - 70 - 20 * i, y + i * 46 - 30); ctx.stroke(); }
    ctx.restore();
  }

  // ---------- scene windows (crossfades) ----------
  function win(t, a, b, fin = 0.35, fout = 0.35) {
    const i = a <= 0 ? 1 : eo(P(t, a - 0.18, a + fin - 0.18)), o = 1 - eio(P(t, b - fout, b));
    return { a: Math.min(i, o), i, o };
  }
  function withScene(ctx, w, fn, push = 0, zoomIn = 0.94, zoomOut = 1.05) {
    if (w.a <= 0.001) return;
    const s = (w.i < 1 ? lerp(zoomIn, 1, w.i) : lerp(zoomOut, 1, w.o)) * (1 + push);
    ctx.save(); ctx.globalAlpha = w.a;
    ctx.translate(CX, 1000); ctx.scale(s, s); ctx.translate(-CX, -1000);
    fn(); ctx.restore();
  }
  const PILL_Y = 1418;
  function stage(ctx, a) {
    const g = ctx.createRadialGradient(CX, 1120, 120, CX, 1120, 1250);
    g.addColorStop(0, `rgba(255,250,238,${0.85 * a})`); g.addColorStop(0.45, `rgba(246,217,160,${0.22 * a})`); g.addColorStop(1, `rgba(2,25,59,${0.14 * a})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  // V1–V2: frame zero (thumbnail) — the station shoves your complaint back out; the opening tells how it got there
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1);
    if (VAR === 'B') {
      ctx.save(); ctx.globalAlpha *= 0.55; ctx.strokeStyle = '#E6DCC8'; ctx.lineWidth = 22;            // faint street grid on the floor
      [[60, 1240, 1020, 1180], [60, 1500, 1020, 1430], [330, 980, 250, 1800], [760, 980, 840, 1800]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); });
      ctx.restore();
      ctx.save(); ctx.setLineDash([40, 26]); ctx.strokeStyle = C.red; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(640, 760); ctx.bezierCurveTo(560, 1100, 700, 1400, 600, 1820); ctx.stroke(); ctx.restore();
      stationIcon(ctx, CX + 270, 1200, 1.6, true);
      floorShadow(ctx, CX - 130, 1560, 220, 1.1);
      mapPin(ctx, CX - 130, 1560, 2.0, C.navy, 'phone');
      badge(ctx, 625, 1080, 1, false, 58);
    } else {
      const reset = eio(P(t, E.v2c, E.v2c + 0.5));                    // the frame-zero state rewinds…
      const sub = 0.38, pushK = t < E.push ? 0 : spring(t - E.push, 1.3, 0.62);
      let out = lerp(1.12, sub, reset);
      if (t >= E.push) out = lerp(sub, 1.12, clamp(pushK, 0, 1.08));   // …then the station shoves it back out
      const xOn = t < E.v2c ? 1 : (t < E.push + 0.25 ? 1 - eio(P(t, E.v2c, E.v2c + 0.3)) : spring(t - E.push - 0.25, 2, 0.5));
      const lean = t >= E.push ? 26 * Math.exp(-(t - E.push) * 3) : 0;
      floorShadow(ctx, CX, 1560, 420, 1.1);
      policeStation(ctx, CX, 1560, 1.15, { phase: t * 1.25, out, rot: 0.07, officerX: 92 - lean });
      // the ✕ on the shoved-out complaint
      if (xOn > 0) badge(ctx, CX + 182, 1548, xOn, false, 58);
      motionLines(ctx, CX - 185, 1612, t < E.v2c ? 1 : (t >= E.push ? 1 - P(t, E.push + 0.4, E.push + 0.9) : 0));
      // the story: your phone, stolen across town
      const ph = t < E.v2c ? 0 : clamp(spring(t - E.v2c - 0.3, 1.6, 0.6), 0, 1.1) * (1 - P(t, E.push - 0.4, E.push));
      if (ph > 0) {
        const z = t < E.stolen ? 0 : eio(P(t, E.stolen, E.stolen + 0.45));
        ctx.save(); ctx.globalAlpha *= clamp(ph);
        phone(ctx, 190, 718, 0.72 * Math.min(ph, 1), -0.08, 1);                    // the empty outline stays
        if (z < 1) { ctx.save(); ctx.globalAlpha *= 1 - z; phone(ctx, lerp(190, -120, z), lerp(718, 640, z), 0.72 * Math.min(ph, 1), lerp(-0.08, -0.6, z)); ctx.restore(); }
        if (t >= E.stolen + 0.2) badge(ctx, 252, 628, spring(t - E.stolen - 0.2, 2, 0.5), false, 36);
        ctx.restore();
      }
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'INDIA · BNSS 2023', 'SECTION 173'); ctx.restore();
    });
  }
  // V3: "you can report a crime like theft at any police station, wherever it happened"
  const MAPR = -0.05, MAPS = 0.74, MCY = 1010;
  const mp = (u, v) => { const c = Math.cos(MAPR), s = Math.sin(MAPR); return [CX + u * c - v * s, MCY + (u * s + v * c) * MAPS]; };
  function mapScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 1000, 780, 0.7);
      const bnd = 1 - eio(P(t, E.free, E.free + 0.9));
      ctx.save(); ctx.translate(CX, MCY); ctx.scale(1, MAPS); ctx.rotate(MAPR);
      card(ctx, -400, -390, 800, 780, 36, '#FFFDF8', { blur: 50, oy: 30 });
      ctx.save(); rr(ctx, -400, -390, 800, 780, 36); ctx.clip();
      ctx.fillStyle = C.cyanTint; ctx.beginPath(); ctx.moveTo(-400, 300); ctx.bezierCurveTo(-150, 250, 100, 380, 400, 290); ctx.lineTo(400, 390); ctx.lineTo(-400, 390); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ECE3D1'; ctx.lineCap = 'round';
      ctx.lineWidth = 30; [[-400, -130, 400, -100], [-400, 140, 400, 170], [-150, -390, -120, 390], [190, -390, 170, 300]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); });
      ctx.lineWidth = 10; [[-400, -270, 400, -250], [-400, 20, 400, 40], [40, -390, 60, 300], [-300, -390, -280, 390]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); });
      if (bnd > 0) {                                                   // jurisdiction lines — they stop mattering
        ctx.save(); ctx.globalAlpha *= bnd; ctx.setLineDash([36, 24]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = C.red; ctx.lineWidth = 12;
        ctx.beginPath(); ctx.moveTo(-400, 70); ctx.bezierCurveTo(-200, 40, 0, 60, 120, 60); ctx.bezierCurveTo(240, 60, 320, 90, 400, 100); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-10, -390); ctx.bezierCurveTo(-40, -200, 20, -60, -10, 58); ctx.stroke();
        ctx.restore();
      }
      ctx.restore(); ctx.restore();
      const ST = [[40, 250], [-260, -250], [220, -220]];                 // nearest (where you are) first
      ST.forEach(([u, v], i) => {
        const [x, y] = mp(u, v);
        stationIcon(ctx, x, y, 0.95, true);
        const a0 = E.any + i * 0.24;
        if (t >= a0) { halo(ctx, x, y - 60, 170, 1 - P(t, a0 + 0.3, a0 + 1.2)); badge(ctx, x + 70, y - 130, spring(t - a0, 2, 0.5), true, 34); }
      });
      const [hx, hy] = mp(-90, -10);                                  // the theft, across town
      if (t >= E.theft - 0.25) { const d = clamp(spring(t - E.theft + 0.25, 1.6, 0.6), 0, 1.08); floorShadow(ctx, hx, hy, 80, d); mapPin(ctx, hx, lerp(hy - 260, hy, Math.min(d, 1)), 0.62, C.red, 'phone'); }
      pill(ctx, 'ANY STATION', CX, PILL_Y, spring(t - E.anyLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "they must write it down, and give you a free copy"
  function recordScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 1000, 760, 0.7);
      const wk = P(t, E.write, E.write + 1.3);
      const cp = eo(P(t, E.copy, E.copy + 0.6));
      ctx.save(); ctx.translate(CX - 60 - 40 * cp, 690); ctx.rotate(-0.03);
      const pen = docSheet(ctx, 500, 600, { title: 'FIR', lines: 6, hand: true, k: wk });
      if (pen && wk > 0 && wk < 1.0 + 0.001 && t < E.copy) {
        const [px, py] = pen;
        ctx.save(); ctx.globalAlpha *= 1 - P(t, E.write + 1.3, E.write + 1.6); ctx.translate(px, py); ctx.rotate(-0.6);
        rr(ctx, 0, -12, 170, 24, 10); ctx.fillStyle = C.cyanDark; ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(-24, 0); ctx.lineTo(0, 12); ctx.closePath(); ctx.fillStyle = '#F1DDB4'; ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      if (cp > 0) {                                                    // your copy peels off
        ctx.save(); ctx.translate(lerp(CX - 60, CX + 170, cp), lerp(690, 800, cp)); ctx.rotate(lerp(-0.03, 0.08, cp)); ctx.scale(lerp(1, 0.72, cp), lerp(1, 0.72, cp));
        docSheet(ctx, 500, 600, { title: 'YOUR COPY', headCol: C.cyanDark, lines: 6, blur: 40, oy: 20 });
        ctx.restore();
        if (t >= E.copy + 0.3) priceTag(ctx, CX + 330, 790, 0.62, -0.12 + wobble(t - E.copy - 0.3, 0.25, 1.1, 2.4), '₹0', { len: 70 });
      }
      pill(ctx, 'FREE COPY', CX, PILL_Y, spring(t - E.copyLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5: "still refused? send it in writing, by post, to the Superintendent of Police"
  function spScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v7), () => {
      spotlight(ctx, CX, 1000, 760, 0.7);
      const fold = eio(P(t, E.fold, E.fold + 0.35));
      const box = eo(P(t, E.fold - 0.2, E.fold + 0.5));
      if (box > 0) { ctx.save(); ctx.globalAlpha *= clamp(box * 1.5); postBox(ctx, 280, lerp(1500, 1330, box), 0.85); ctx.restore(); }
      if (fold < 1) {                                                  // the complaint, refused
        const sh = wobble(t - E.refused, 16, 3, 4);
        ctx.save(); ctx.globalAlpha *= 1 - fold; ctx.translate(CX + sh, 700); ctx.scale(0.8, 0.8 * (1 - fold)); ctx.rotate(0.02);
        docSheet(ctx, 500, 600, { title: 'COMPLAINT', lines: 6 }); ctx.restore();
        if (t >= E.refused) badge(ctx, CX + 190, 760, spring(t - E.refused, 2, 0.5) * (1 - fold), false, 54);
      }
      const slotX = 280, slotY = 1330 - 318 * 0.85;
      const mv = eio(P(t, E.post - 0.55, E.post)), drop = P(t, E.post, E.post + 0.18);
      if (fold > 0 && drop < 1) {
        const ex = lerp(CX, slotX, mv), ey = lerp(940, slotY - 40, mv);
        ctx.save(); ctx.globalAlpha *= 1 - drop; envelope(ctx, ex, ey + drop * 50, lerp(1.25, 0.62, mv) * Math.min(1, fold * 1.4), lerp(0, -0.1, mv)); ctx.restore();
      }
      const sk = t < E.sp ? 0 : clamp(spring(t - E.sp, 1.6, 0.55), 0, 1.1);
      if (sk > 0) shield(ctx, 730, 880, 0.82 * sk, 'SP');
      const fl = eio(P(t, E.fly, E.fly + 0.7));
      if (t >= E.fly && t < E.fly + 1.0) {                             // the letter travels to the SP
        const bx = lerp(slotX, 730, fl), by = lerp(slotY, 900, fl) - Math.sin(fl * Math.PI) * 220;
        ctx.save(); ctx.setLineDash([4, 18]); ctx.lineCap = 'round'; ctx.strokeStyle = C.navySoft; ctx.lineWidth = 8; ctx.beginPath();
        for (let j = 0; j <= 24 * fl; j++) { const f = j / 24, xx = lerp(slotX, 730, f), yy = lerp(slotY, 900, f) - Math.sin(f * Math.PI) * 220; if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
        ctx.stroke(); ctx.restore();
        ctx.save(); ctx.globalAlpha *= 1 - P(t, E.fly + 0.7, E.fly + 0.95); envelope(ctx, bx, by, 0.6, lerp(-0.2, 0.15, fl)); ctx.restore();
      }
      if (t >= E.spOk) badge(ctx, 840, 740, spring(t - E.spOk, 2, 0.5), true, 44);
      pill(ctx, 'POST TO THE SP', CX, PILL_Y, spring(t - E.spLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V6: payoff — turned away? ask for a zero FIR, right there
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v7, E.v9 + 0.3, 0.35, 0.5), () => {
      stage(ctx, 0.9);
      speech(ctx, CX - 130, 700, 0.88 * clamp(spring(t - E.say + 0.1, 1.6, 0.55), 0, 1.1), 'ZERO FIR, PLEASE.', C.cyan);
      const inn = eio(P(t, E.inS, E.inS + 0.4)), outk = t < E.outS ? 0 : eo(P(t, E.outS, E.outS + 0.5)), lift = eio(P(t, E.outS + 0.45, E.outS + 1.0));
      const ok = t >= E.okPay;
      floorShadow(ctx, CX, 1330, 330, 0.9);
      policeStation(ctx, CX, 1330, 0.82, { beacon: ok ? 'ok' : undefined, phase: t * 1.25, glow: 0.8, out: t < E.outS ? lerp(0.45, 0, inn) : 0 });
      if (outk > 0) {                                                  // it comes back out as an FIR, and lifts to you
        const x0 = CX, y0 = 1330 - 150 * 0.82;
        ctx.save(); ctx.translate(lerp(x0, CX + 230, lift), lerp(y0 - 40 + outk * 60, 1000, lift)); ctx.rotate(lerp(0, 0.08, lift)); ctx.scale(lerp(0.5, 0.62, lift), lerp(0.5, 0.62, lift));
        docSheet(ctx, 500, 600, { title: 'FIR', headCol: C.cyanDark, lines: 6, blur: 40, oy: 20 });
        ctx.restore();
      }
      if (ok) badge(ctx, CX + 360, 960, spring(t - E.okPay, 2, 0.5), true, 46);
      pill(ctx, 'RIGHT THERE', CX, PILL_Y, spring(t - E.payLab, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); mapScene(ctx, t); recordScene(ctx, t); spScene(ctx, t); payoffScene(ctx, t);
  }

  // ---------- CTA (unchanged from the approved episodes) ----------
  function drawCTA(ctx, t) {
    if (t < E.v9) return;
    const k = spring(t - E.v9, 1.6, 0.55);
    const ix = 170, iy = 975, is = 170;
    const ap = eio(P(t, E.v9 + 0.3, E.v9 + 1.3));
    if (ap > 0) {
      ctx.beginPath(); ctx.arc(ix + is / 2, iy + is / 2, 112, Math.PI * 1.05, Math.PI * (1.05 + 0.9 * ap));
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
    }
    ctx.save(); ctx.translate(ix + is / 2, iy + is / 2); ctx.scale(lerp(0.55, 1, k), lerp(0.55, 1, k)); ctx.globalAlpha = clamp(k * 1.6);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    rr(ctx, -is / 2, -is / 2, is, is, 40); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    ctx.save(); rr(ctx, -is / 2, -is / 2, is, is, 40); ctx.clip(); ctx.drawImage(ICON, -is / 2 - 8, -is / 2 - 8, is + 16, is + 16); ctx.restore();
    ctx.restore();
    const tp = eo(P(t, E.v9 + 0.15, E.v9 + 0.65));
    ctx.save(); ctx.globalAlpha = tp; ctx.translate((1 - tp) * 40, 0);
    txt(ctx, 'Follow Courtlens', 376, 1050, { f: '800 58px Inter', maxW: 520 });
    txt(ctx, 'Everyday Indian law, explained', 378, 1106, { f: '600 32px Inter', c: C.navySoft, maxW: 520 });
    ctx.restore();
  }

  // ---------- captions (x 100..900, centred on x=500; band y 340..540) ----------
  const CAP = { size: 64, minSize: 46, maxW: 800, y1: 396 };
  const capCache = new Map();
  function layoutCaption(ctx, cp) {
    const key0 = cp.text + (cp.hook ? '#h' : '');
    if (capCache.has(key0)) return capCache.get(key0);
    const words = cp.text.split(' ');
    let size = cp.hook ? (cp.big ? 150 : 90) : CAP.size, lines; const minS = cp.hook ? (cp.big ? 96 : 64) : CAP.minSize;
    for (; size >= minS; size -= 2) {
      setFont(ctx, `${cp.hook ? 900 : 800} ${size}px Inter`, 0);
      const sp = ctx.measureText(' ').width, ws = words.map(w => ctx.measureText(w).width);
      const width = (a, b) => ws.slice(a, b).reduce((s, v) => s + v, 0) + sp * (b - a - 1);
      if (!cp.hook && width(0, words.length) <= CAP.maxW) { lines = [[0, words.length]]; break; }
      let best = null;
      for (let k = 1; k < words.length; k++) {
        const m = Math.max(width(0, k), width(k, words.length));
        if (m <= CAP.maxW && (!best || m < best.m)) best = { k, m };
      }
      if (best) { lines = [[0, best.k], [best.k, words.length]]; break; }
    }
    if (!lines) { size = minS; const k = Math.ceil(words.length / 2); lines = [[0, k], [k, words.length]]; }   // fallback: never leave the layout empty
    setFont(ctx, `${cp.hook ? 900 : 800} ${size}px Inter`, 0);
    const sp = ctx.measureText(' ').width, hl = new Set(cp.hl || []);
    const gap = cp.hook ? size * 1.08 : 80;
    const out = lines.map(([a, b], li) => {
      const ws = words.slice(a, b);
      const total = ws.reduce((s, w) => s + ctx.measureText(w).width, 0) + sp * (ws.length - 1);
      let x = 500 - total / 2;
      const y = cp.big ? (lines.length === 1 ? 470 : (li === 0 ? 404 : 404 + size * 1.0)) : lines.length === 1 ? CAP.y1 : (li === 0 ? (cp.hook ? 400 : 394) - gap / 2 : (cp.hook ? 400 : 394) + gap / 2);
      return ws.map(w => {
        const ww = ctx.measureText(w).width, core = w.replace(/[.,;:?!”]+$/, '');
        const it = { w, x, y, ww, hw: ctx.measureText(core).width, hl: hl.has(w) }; x += ww + sp; return it;
      });
    });
    const res = { size, weight: cp.hook ? 900 : 800, lines: out };
    capCache.set(key0, res);
    return res;
  }
  function drawCaptions(ctx, t) {
    for (const cp of TL.captions) {
      if (t < cp.start || t >= cp.end) continue;
      const L = layoutCaption(ctx, cp);
      const inP = cp.start <= 0 ? 1 : eo(P(t, cp.start, cp.start + 0.2));
      const outP = cp.end >= TL.duration ? 0 : P(t, cp.end - 0.1, cp.end);
      const alpha = inP * (1 - outP), dy = (1 - inP) * 18;
      const hp = cp.start <= 0 ? 1 : eio(P(t, cp.start + 0.15, cp.start + 0.5));
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(0, dy);
      for (const items of L.lines) {
        let run = null; const runs = [];
        for (const it of items) {
          if (it.hl) { if (!run) { run = { x0: it.x, x1: it.x + it.hw, y: it.y }; runs.push(run); } else run.x1 = it.x + it.hw; }
          else run = null;
        }
        for (const r of runs) {
          const x0 = r.x0 - 8, w = (r.x1 - r.x0 + 16) * hp;
          if (w > 0) { rr(ctx, x0, r.y - L.size * 0.74, w, L.size * 0.92, 12); ctx.fillStyle = C.cyanMark; ctx.fill(); }
        }
        setFont(ctx, `${L.weight} ${L.size}px Inter`, 0); ctx.fillStyle = C.navy; ctx.textAlign = 'left';
        for (const it of items) ctx.fillText(it.w, it.x, it.y);
      }
      ctx.restore();
    }
  }

  function render(ctx, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
    background(ctx);
    scene(ctx, t);
    grain(ctx);
    chip(ctx, 478, Math.min(eo(P(t, E.v2c + 0.2, E.v2c + 0.5)), 1 - eio(P(t, E.v3 - 0.3, E.v3))));
    drawCTA(ctx, t);
    drawCaptions(ctx, t);
  }
  // ---------- thumbnail = the frame-zero composition, plus the series chip ----------
  function renderThumb(ctx) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
    background(ctx);
    scene(ctx, 0, true);
    grain(ctx);
    drawCaptions(ctx, 0);
    chip(ctx, 590, 1);                                                // below the large hook headline
  }
  function init(tl, icon) { TL = tl; E = tl.events; ICON = icon; GRAIN = makeGrain(); }
  window.SCENE = { init, render, renderThumb, setVariant };
})();
