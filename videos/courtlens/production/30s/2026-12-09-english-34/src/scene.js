/* Courtlens · "Is this legal in India?" · Episode 34 (English, english-34, batch 34): the doctor says go home, but the
 * insurer hasn't approved the bill — how long can they keep you waiting? Replaces a repeat of episode 02 (packaged
 * water above MRP); see notes/LEGAL-SOURCES.md.
 *   IRDAI Master Circular on Health Insurance Business, IRDAI/HLT/CIR/PRO/84/5/2024 (29.05.2024):
 *   15(b) "Insurer shall decide on the request for cashless authorization immediately but not more than one hour of
 *     receipt of request."
 *   16(a) "Insurer shall grant final authorization within three hours of the receipt of discharge authorization request
 *     from the hospital. In no case, the policyholder shall be made to wait to be discharged from the Hospital."
 *   16(b) "If there is any delay beyond three hours, the additional amount if any charged by the hospital shall be borne
 *     by the insurer from shareholder's fund."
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
  function bubble2(ctx, x, y, s, l1, l2, col, tr = 1) {               // a two-line speech bubble; tail at bottom-right (tr = -1: left)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -210, -115, 420, 230, 56, '#FFFFFF', { blur: 30, oy: 12, stroke: col || C.cyan, lw: 7 });
    poly(ctx, [[110 * tr, 111], [160 * tr, 180], [40 * tr, 111]]); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    txt(ctx, l1, 0, -14, { f: '900 66px Inter', a: 'center', c: C.navy, maxW: 370 });
    txt(ctx, l2, 0, 68, { f: '900 66px Inter', a: 'center', c: C.navy, maxW: 370 });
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

  let VAR = 'A';                                                      // frame-zero candidate (A = the barred hospital exit, B = the waiting clock); A won the 160 px test
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }

  function hourglass(ctx, x, y, s, k) {                               // k: 0 full top → 1 empty top
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -120, -200, 240, 26, 10); ctx.fillStyle = C.navy; ctx.fill(); rr(ctx, -120, 174, 240, 26, 10); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-96, -174); ctx.lineTo(96, -174); ctx.lineTo(14, 0); ctx.lineTo(96, 174); ctx.lineTo(-96, 174); ctx.lineTo(-14, 0); ctx.closePath();
    ctx.fillStyle = 'rgba(216,239,246,0.6)'; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 8; ctx.stroke();
    const top = 1 - clamp(k), ht = 150 * top, hb = 150 * clamp(k);
    if (top > 0.01) { ctx.beginPath(); ctx.moveTo(-14 - 82 * (ht / 150), -ht); ctx.lineTo(14 + 82 * (ht / 150), -ht); ctx.lineTo(10, -6); ctx.lineTo(-10, -6); ctx.closePath(); ctx.fillStyle = C.gold; ctx.fill(); }
    if (hb > 0.01) { ctx.beginPath(); ctx.moveTo(-96 + 82 * (1 - hb / 150), 170 - hb); ctx.lineTo(96 - 82 * (1 - hb / 150), 170 - hb); ctx.lineTo(96, 170); ctx.lineTo(-96, 170); ctx.closePath(); ctx.fillStyle = C.gold; ctx.fill(); }
    ctx.restore();
  }
  function hospitalDoor(ctx, x, y, s, o = {}) {                       // (x, y) = ground centre; ≈700 wide, ≈850 tall at s = 1
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const ga = o.glow ?? 1;
    if (ga > 0) { const g = ctx.createRadialGradient(0, -780, 10, 0, -780, 300); g.addColorStop(0, `rgba(18,170,211,${0.38 * ga})`); g.addColorStop(1, 'rgba(18,170,211,0)'); ctx.fillStyle = g; ctx.fillRect(-340, -1080, 680, 600); }
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.42)'; ctx.shadowBlur = 64; ctx.shadowOffsetY = 30;
    rr(ctx, -320, -720, 640, 720, [22, 22, 6, 6]); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    rr(ctx, -350, -742, 700, 46, 12); ctx.fillStyle = '#0B1A33'; ctx.fill();                       // canopy
    rr(ctx, -62, -862, 124, 124, 26); ctx.fillStyle = C.cyan; ctx.fill();                           // the hospital cross
    rr(ctx, -15, -838, 30, 76, 7); ctx.fillStyle = '#FFF8EE'; ctx.fill(); rr(ctx, -38, -815, 76, 30, 7); ctx.fill();
    const op = clamp(o.open || 0);
    rr(ctx, -236, -610, 472, 610, [16, 16, 0, 0]); ctx.fillStyle = '#0B1A33'; ctx.fill();          // doorway
    if (op > 0) {                                                      // daylight outside
      ctx.save(); rr(ctx, -236, -610, 472, 610, [16, 16, 0, 0]); ctx.clip();
      const g = ctx.createRadialGradient(0, -300, 20, 0, -300, 420); g.addColorStop(0, `rgba(255,248,226,${op})`); g.addColorStop(1, `rgba(246,217,160,${0.7 * op})`);
      ctx.fillStyle = g; ctx.fillRect(-236, -610, 472, 610); ctx.restore();
    }
    for (const side of [-1, 1]) {                                      // two door leaves slide apart
      const w = 228, xo = side < 0 ? -232 - op * 190 : 4 + op * 190;
      ctx.save(); rr(ctx, -236, -610, 472, 610, [16, 16, 0, 0]); ctx.clip();
      rr(ctx, xo, -606, w, 606, 10); ctx.fillStyle = '#2A3D5E'; ctx.fill();
      ctx.beginPath(); ctx.arc(xo + w / 2, -440, 50, 0, Math.PI * 2); ctx.fillStyle = 'rgba(216,239,246,0.35)'; ctx.fill();
      rr(ctx, xo + 40, -300, w - 80, 22, 11); ctx.fillStyle = '#4A5F80'; ctx.fill();
      ctx.restore();
    }
    rr(ctx, -270, -14, 540, 14, 4); ctx.fillStyle = C.paperDeep; ctx.fill();
    // the red-and-white barrier across the doors (pivot at the left post); up = lifted
    const up = clamp(o.barUp || 0), rot = -1.25 * eio(up) + (o.rattle || 0);
    rr(ctx, -312, -390, 44, 390, 10); ctx.fillStyle = '#0B1A33'; ctx.fill();
    ctx.save(); ctx.translate(-290, -350); ctx.rotate(rot);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.35)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10;
    rr(ctx, 0, -26, 600, 52, 26); ctx.fillStyle = '#FFF8EE'; ctx.fill(); ctx.restore();
    ctx.save(); rr(ctx, 0, -26, 600, 52, 26); ctx.clip(); ctx.fillStyle = C.red;
    for (let i = -1; i < 10; i++) { poly(ctx, [[i * 70, 26], [i * 70 + 34, 26], [i * 70 + 64, -26], [i * 70 + 30, -26]]); ctx.fill(); }
    ctx.restore();
    if (o.tag !== false && up < 0.5) {                                 // the waiting tag: an hourglass
      const sw = (o.swing || 0);
      ctx.save(); ctx.globalAlpha *= 1 - up * 2; ctx.translate(330, 20); ctx.rotate(-rot + sw); ctx.scale(o.tagS || 1, o.tagS || 1);
      ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.stroke();
      card(ctx, -74, 50, 148, 170, 20, '#FFF8EE', { blur: 20, oy: 8, stroke: C.navy, lw: 5 });
      hourglass(ctx, 0, 135, 0.3, o.sand ?? 0.35);
      ctx.restore();
    }
    ctx.restore();
    ctx.restore();
  }
  function suitcase(ctx, x, y, s) {                                   // base at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    floorShadow(ctx, 0, 0, 140, 0.9);
    ctx.strokeStyle = '#6B4A2A'; ctx.lineWidth = 12; rr(ctx, -40, -232, 80, 50, 16); ctx.stroke();
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
    rr(ctx, -110, -196, 220, 190, 24); ctx.fillStyle = '#C9A26B'; ctx.fill(); ctx.restore();
    ctx.fillStyle = '#B08752'; rr(ctx, -110, -120, 220, 16, 4); ctx.fill();
    rr(ctx, -70, -196, 18, 190, 4); ctx.fill(); rr(ctx, 52, -196, 18, 190, 4); ctx.fill();
    ctx.restore();
  }
  function stampMark(ctx, x, y, s, rot, text, col, k = 1) {           // a rubber-stamp impression
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * lerp(1.5, 1, eob(clamp(k), 1.2)), s * lerp(1.5, 1, eob(clamp(k), 1.2))); ctx.globalAlpha *= clamp(k * 3) * 0.92;
    setFont(ctx, '900 64px Inter', 6); const w = ctx.measureText(text).width + 60;
    rr(ctx, -w / 2, -52, w, 104, 16); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke();
    txt(ctx, text, 0, 23, { f: '900 64px Inter', a: 'center', c: col, ls: 6 });
    ctx.restore();
  }
  function wallClock(ctx, x, y, r, o = {}) {                          // hours: 0 at 12 o'clock; arcs = [[from, to, colour]]
    ctx.save(); ctx.translate(x, y);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 36; ctx.shadowOffsetY = 16;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = C.card; ctx.fill(); ctx.restore();
    const A = h => -Math.PI / 2 + (h / 12) * Math.PI * 2;
    for (const [a, b, col] of (o.arcs || [])) {
      if (b <= a) continue;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.84, A(a), A(b)); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    }
    ctx.lineWidth = r * 0.09; ctx.strokeStyle = C.navy; ctx.beginPath(); ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) { const a = A(i), l = i % 3 === 0 ? 0.16 : 0.08; ctx.lineWidth = i % 3 === 0 ? r * 0.04 : r * 0.022; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82); ctx.lineTo(Math.cos(a) * r * (0.82 - l), Math.sin(a) * r * (0.82 - l)); ctx.stroke(); }
    const hand = (ang, len, wd) => { ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len); ctx.stroke(); };
    ctx.strokeStyle = C.navy; hand(A(o.h ?? 0), r * 0.48, r * 0.07); hand(-Math.PI / 2 + (o.m ?? 0) * Math.PI * 2, r * 0.7, r * 0.045);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.07, 0, Math.PI * 2); ctx.fillStyle = C.red; ctx.fill();
    ctx.restore();
  }
  function ring(ctx, x, y, s, frac, label, col, sub) {                // a time ring (as in the approved RTI episode)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    ctx.beginPath(); ctx.arc(0, 0, 170, 0, Math.PI * 2); ctx.fillStyle = C.card; ctx.fill(); ctx.restore();
    ctx.lineWidth = 28; ctx.strokeStyle = C.cyanTint; ctx.beginPath(); ctx.arc(0, 0, 136, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 136, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(frac)); ctx.stroke();
    txt(ctx, label, 0, 30, { f: '900 96px Inter', a: 'center', c: C.navy });
    if (sub) txt(ctx, sub, 0, 248, { f: '900 44px Inter', a: 'center', c: C.cyanDark, ls: 4 });
    ctx.restore();
  }
  function iconCard(ctx, x, y, s, kind, label) {                      // INSURER (umbrella) / YOU (wallet)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -90, -90, 180, 180, 32, kind === 'ins' ? C.navy : C.card, { blur: 30, oy: 12, stroke: kind === 'ins' ? null : C.navyFaint, lw: 4 });
    if (kind === 'ins') {
      ctx.beginPath(); ctx.arc(0, -4, 58, Math.PI, 0); for (let i = 3; i >= 0; i--) ctx.arc(-43.5 + i * 29, -4, 14.5, 0, Math.PI, true); ctx.closePath(); ctx.fillStyle = '#FFF8EE'; ctx.fill();
      ctx.strokeStyle = '#FFF8EE'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, 46); ctx.arc(-14, 46, 14, 0, Math.PI); ctx.stroke();
    } else {
      rr(ctx, -62, -40, 124, 92, 16); ctx.fillStyle = '#8A5A2B'; ctx.fill();
      rr(ctx, 10, -10, 52, 34, 10); ctx.fillStyle = '#6B4A2A'; ctx.fill();
      ctx.beginPath(); ctx.arc(30, 7, 6, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill();
    }
    txt(ctx, label, 0, 140, { f: '900 40px Inter', a: 'center', c: C.navy, ls: 4 });
    ctx.restore();
  }
  function coin(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
    ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,248,238,0.5)'; ctx.lineWidth = 4; ctx.stroke();
    txt(ctx, '₹', 0, 22, { f: '900 62px Inter', a: 'center', c: '#FFF8EE' });
    ctx.restore();
  }

  // V1–V2: frame zero (thumbnail) — the hospital exit is barred, an hourglass hangs on the bar; the opening tells why
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1);
    if (VAR === 'B') {
      wallClock(ctx, CX, 1010, 290, { arcs: [[0, 4.5, 'rgba(181,67,47,0.85)']], h: 4.5, m: 0.5 });
      ctx.save(); ctx.translate(CX + 110, 1290); ctx.rotate(0.06); docSheet(ctx, 380, 420, { title: 'HOSPITAL BILL', lines: 5 }); ctx.restore();
      stampMark(ctx, CX + 125, 1520, 0.95, -0.14, 'PENDING', C.red, 1);
    } else {
      const rattle = t >= E.pending ? wobble(t - E.pending, 0.05, 4, 3.5) : 0;
      floorShadow(ctx, CX, 1600, 420, 1.1);
      hospitalDoor(ctx, CX, 1600, 1.1, { tagS: 1.3, rattle, swing: Math.sin(t * 2.2) * 0.05 + wobble(t - E.pending, 0.35, 2.4, 2.2), sand: 0.35 + 0.15 * P(t, 0, E.v3) });
      suitcase(ctx, CX - 250, 1650, 0.85);
      // the story: the doctor's OK… but the bill is still pending
      const nk = t < E.note ? 0 : clamp(spring(t - E.note, 1.6, 0.6), 0, 1.1);
      if (nk > 0) {
        ctx.save(); ctx.translate(205, 610 + (1 - Math.min(nk, 1)) * 40); ctx.rotate(-0.06); ctx.scale(0.58 * nk, 0.58 * nk);
        docSheet(ctx, 380, 360, { title: 'DISCHARGE', headCol: C.cyanDark, lines: 4 }); ctx.restore();
        if (t >= E.note + 0.3) badge(ctx, 300, 812, spring(t - E.note - 0.3, 2, 0.5), true, 36);
      }
      const bk = t < E.bill ? 0 : clamp(spring(t - E.bill, 1.6, 0.6), 0, 1.1);
      if (bk > 0) {
        ctx.save(); ctx.translate(795, 610 + (1 - Math.min(bk, 1)) * 40); ctx.rotate(0.06); ctx.scale(0.58 * bk, 0.58 * bk);
        docSheet(ctx, 380, 360, { title: 'BILL', lines: 4 }); ctx.restore();
        stampMark(ctx, 800, 740, 0.56, -0.14, 'PENDING', C.red, P(t, E.pending, E.pending + 0.25));
      }
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'INDIA · IRDAI', 'HEALTH INSURANCE'); ctx.restore();
    });
  }
  // V3: "insurers must decide a cashless request within one hour, and give final approval within three hours…"
  function ringScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const mv = eio(P(t, E.r3 - 0.3, E.r3 + 0.3));
      const k1 = clamp(spring(t - E.v4 + 0.25, 1.5, 0.6), 0, 1.1) * lerp(1.05, 0.78, mv), x1 = lerp(CX, CX - 200, mv);
      ring(ctx, x1, 960, k1, P(t, E.ring1, E.ring1 + 1.4), '1h', C.cyan, 'CASHLESS');
      if (t >= E.ok1) badge(ctx, x1 + 122 * k1, 960 - 122 * k1, spring(t - E.ok1, 2, 0.5), true, 36);
      if (t >= E.r3 - 0.1) {
        const k3 = clamp(spring(t - E.r3 + 0.1, 1.7, 0.55), 0, 1.1) * 0.78;
        ring(ctx, CX + 200, 960, k3, P(t, E.fill3, E.fill3 + 1.7), '3h', C.cyanDark, 'DISCHARGE');
        if (t >= E.ok3) badge(ctx, CX + 200 + 122 * 0.78, 960 - 122 * 0.78, spring(t - E.ok3, 2, 0.5), true, 36);
      }
      pill(ctx, '1 HOUR', CX, PILL_Y, spring(t - E.lab1, 1.6, 0.6) * (1 - P(t, E.r3, E.r3 + 0.3)), { icon: 'ok' });
      pill(ctx, '3 HOURS', CX, PILL_Y, spring(t - E.lab3, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "after that, delay charges are the insurer's, not yours"
  function delayScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const hh = lerp(2.4, 3, eio(P(t, E.v5, E.over))) + (t > E.over ? 1.5 * eio(P(t, E.over, E.over + 1.6)) : 0);
      wallClock(ctx, CX, 870, 230, { arcs: [[0, Math.min(hh, 3), 'rgba(18,170,211,0.5)'], [3, hh, 'rgba(181,67,47,0.82)']], h: hh, m: hh % 1 });
      txt(ctx, '3h', CX + 300, 890, { f: '900 60px Inter', a: 'center', c: C.cyanDark });
      const ins = [CX + 230, 1185], you = [CX - 230, 1185];
      const insPulse = t >= E.toIns + 0.5 ? 1 + 0.12 * Math.exp(-(t - E.toIns - 0.5) * 5) * Math.sin((t - E.toIns - 0.5) * 30) : 1;
      iconCard(ctx, you[0], you[1], 0.8, 'you', 'YOU'); iconCard(ctx, ins[0], ins[1], 0.8 * insPulse, 'ins', 'INSURER');
      if (t >= E.extra) {                                              // the delay charge goes to the insurer
        const pk = clamp(spring(t - E.extra, 1.8, 0.5), 0, 1.15), fl = eio(P(t, E.toIns, E.toIns + 0.55));
        const sx = CX + 131, sy = 920, x = lerp(sx, ins[0], fl), y = lerp(sy, ins[1] - 20, fl) - Math.sin(fl * Math.PI) * 120;
        ctx.save(); ctx.globalAlpha *= 1 - P(t, E.toIns + 0.5, E.toIns + 0.7); coin(ctx, x, y, pk * lerp(1, 0.7, fl)); ctx.restore();
      }
      if (t >= E.notYou) badge(ctx, you[0] + 70, you[1] - 70, spring(t - E.notYou, 2, 0.5), true, 32);   // nothing extra for you
      pill(ctx, 'INSURER PAYS', CX, PILL_Y, spring(t - E.insLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5: payoff — ask when the request went in, and watch the clock
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v9 + 0.3, 0.35, 0.5), () => {
      stage(ctx, 0.9);
      const ck = clamp(spring(t - E.v6 - 0.1, 1.6, 0.6), 0, 1.1), run = P(t, E.clock, E.clock + 2.5);
      if (ck > 0.01) wallClock(ctx, CX - 290, 600, 95 * ck, { arcs: [[0, 3 * run, 'rgba(18,170,211,0.6)']], h: 3 * run, m: (3 * run) % 1 });
      floorShadow(ctx, CX, 1345, 320, 0.9);
      hospitalDoor(ctx, CX, 1345, 0.76, { barUp: P(t, E.open, E.open + 0.6), open: eio(P(t, E.open + 0.3, E.open + 1.1)), glow: 0.8, sand: 0.5 });
      bubble2(ctx, CX + 205, 594, 0.86 * clamp(spring(t - E.ask + 0.1, 1.6, 0.55), 0, 1.1), 'WHEN WAS', 'IT SENT?', C.cyan);
      if (t >= E.okPay) badge(ctx, CX + 238, 832, spring(t - E.okPay, 2, 0.5), true, 46);
      pill(ctx, 'WATCH THE CLOCK', CX, PILL_Y, spring(t - E.payLab, 1.6, 0.6), { icon: 'ok', f: '900 58px Inter' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); ringScene(ctx, t); delayScene(ctx, t); payoffScene(ctx, t);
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
