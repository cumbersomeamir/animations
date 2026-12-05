/* Courtlens · "Is this legal in India?" · Episode 32 (English, english-32, batch 32): the shop says ₹150 is "too small
 * for a bill" — can it refuse? Angle (materially different from episode 10's no-phone-no-bill / CPA s.2(47)(vii)):
 * the GST small-sale exception.
 *   CGST Act 2017 s.31(3)(b): "a registered person may not issue a tax invoice if the value of the goods or services or
 *     both supplied is less than two hundred rupees subject to such conditions and in such manner as may be prescribed"
 *   CGST Rules 2017 r.46, proviso (current consolidated text): a registered person [other than multiplex cinema
 *     admission] "may not issue a tax invoice in accordance with the provisions of clause (b) of sub-section (3) of
 *     section 31 subject to the following conditions, namely,- (a) the recipient is not a registered person; and
 *     (b) the recipient does not require such invoice, and shall issue a consolidated tax invoice for such supplies at
 *     the close of each day in respect of all such supplies."
 * Built on the english-31 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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
  let VAR = 'A';                                                      // frame-zero candidate (A = stalled receipt printer, B = the ₹200 line); A won the 160 px test
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }
  function hand(ctx, x, y, s, press) {                               // a simple pointing finger; fingertip at (x, y-10)
    ctx.save(); ctx.translate(x, y + press * 18); ctx.scale(s, s);
    rr(ctx, -26, -10, 52, 150, 26); ctx.fillStyle = '#F1C9A5'; ctx.fill();
    rr(ctx, -70, 90, 140, 150, 50); ctx.fill();
    ctx.strokeStyle = 'rgba(122,82,48,0.35)'; ctx.lineWidth = 4; rr(ctx, -26, -10, 52, 150, 26); ctx.stroke();
    ctx.restore();
  }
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
  function receiptPaper(ctx, w, h, k, torn) {                         // printed receipt lines (local coords, top at 0)
    ctx.save();
    if (torn) { ctx.beginPath(); ctx.moveTo(-w / 2, h); ctx.lineTo(-w / 2, 14); for (let i = 0; i <= 10; i++) ctx.lineTo(-w / 2 + (w * i) / 10, i % 2 ? 0 : 18); ctx.lineTo(w / 2, h); ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.strokeStyle = C.navyFaint; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); return; }
    rr(ctx, -w / 2, 0, w, h, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.strokeStyle = C.navyFaint; ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, 'BILL', 0, 56, { f: '900 40px Inter', a: 'center', c: C.navy, ls: 6, alpha: clamp(h / 90) });
    ctx.fillStyle = C.navyFaint;
    for (let i = 0; i < 6; i++) { const y = 90 + i * 34; if (y + 10 < h) ctx.fillRect(-w / 2 + 26, y, (w - 52) * (i % 2 ? 0.6 : 0.85), 10); }
    if (h > 320) txt(ctx, '₹150', 0, Math.min(h - 26, 330), { f: '900 50px Inter', a: 'center', c: C.navy });
    ctx.restore();
  }
  function printer(ctx, x, y, s, o = {}) {                            // a counter receipt printer; paper comes out of the top slot
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const ph = o.paper || 0;
    if (ph > 0) { ctx.save(); ctx.translate(0, -150 - ph); ctx.rotate(o.tilt || 0); receiptPaper(ctx, 250, ph, 1, o.torn && ph < 120); ctx.restore(); }
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.4)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 30;
    rr(ctx, -230, -170, 460, 340, 46); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    rr(ctx, -150, -186, 300, 30, 12); ctx.fillStyle = '#0B1A33'; ctx.fill();                       // the paper slot
    rr(ctx, -200, -110, 400, 120, 22); ctx.fillStyle = '#2A3D5E'; ctx.fill();                      // display panel
    txt(ctx, o.screen || '₹150', -40, -28, { f: '900 66px Inter', a: 'center', c: o.screenCol || '#FFF8EE' });
    ctx.beginPath(); ctx.arc(130, -50, 26, 0, Math.PI * 2); ctx.fillStyle = o.led === 'ok' ? C.cyan : C.red; ctx.fill();
    if (o.led !== 'ok') cross(ctx, 130, -50, 0.95, '#FFF8EE', 6); else check(ctx, 130, -48, 1.1, C.navy, 6);
    for (let i = 0; i < 3; i++) { rr(ctx, -170 + i * 120, 50, 100, 70, 14); ctx.fillStyle = '#2A3D5E'; ctx.fill(); }
    ctx.restore();
  }
  function shopBag(ctx, x, y, s, rot) {                               // a small kraft shopping bag (base at y)
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.strokeStyle = '#8A5A2B'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, -250, 70, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 16;
    poly(ctx, [[-140, -250], [140, -250], [160, 0], [-160, 0]]); ctx.fillStyle = '#C9A26B'; ctx.fill(); ctx.restore();
    poly(ctx, [[-140, -250], [140, -250], [146, -212], [-146, -212]]); ctx.fillStyle = '#B98E57'; ctx.fill();
    ctx.restore();
  }
  function thresholdLine(ctx, y, k, label) {                          // the red dashed ₹200 line
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.setLineDash([34, 22]); ctx.lineDashOffset = -k * 60;
    ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(110, y); ctx.lineTo(110 + 780 * clamp(k), y); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha *= clamp(k * 2);
    rr(ctx, 120, y - 92, 230, 76, 38); ctx.fillStyle = C.red; ctx.fill();
    txt(ctx, label, 235, y - 38, { f: '900 52px Inter', a: 'center', c: '#FFF8EE' }); ctx.restore();
  }
  function speech(ctx, x, y, s, text, col) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -250, -86, 500, 172, 60, '#FFFFFF', { blur: 30, oy: 12, stroke: col || C.cyan, lw: 7 });
    poly(ctx, [[-130, 82], [-170, 150], [-70, 82]]); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    txt(ctx, text, 0, 26, { f: '900 64px Inter', a: 'center', c: C.navy, maxW: 440 });
    ctx.restore();
  }
  function miniSlip(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -60, -80, 120, 160, 6, '#FFFFFF', { blur: 12, oy: 6, stroke: C.navyFaint, lw: 3 });
    ctx.fillStyle = C.navyFaint; for (let i = 0; i < 4; i++) ctx.fillRect(-40, -54 + i * 28, 80 - (i % 2) * 26, 10);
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

  // V1–V2: frame zero (thumbnail) — no bill comes out; the opening shows the receipt start, then get torn back
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1);
    const up = t < E.start ? 0 : (t < E.tear ? eo(P(t, E.start, E.start + 1.4)) : 1 - eio(P(t, E.tear, E.tear + 0.35)));
    if (VAR === 'B') {
      floorShadow(ctx, CX - 60, 1450, 260, 1.0);
      shopBag(ctx, CX - 60, 1440, 1.1, -0.03);
      priceTag(ctx, CX + 110, 1150, 0.82, 0.18 + Math.sin(t * 2) * 0.03, '₹150', { len: 50 });
      thresholdLine(ctx, 960, 1, '₹200');
      const fl = t < E.tear ? 0 : eio(P(t, E.tear, E.tear + 0.8));
      ctx.save(); ctx.globalAlpha *= 1 - 0.75 * fl; ctx.translate(lerp(CX + 150, CX + 330, fl), lerp(800, 700, fl)); ctx.rotate(0.22 + fl * 0.4); ctx.scale(0.62, 0.62); receiptPaper(ctx, 250, 360, 1); ctx.restore();
      badge(ctx, CX + 300, 760, 1, false, 46);
    } else {
      floorShadow(ctx, CX, 1560, 380, 1.1);
      printer(ctx, CX, 1300, 1.5, { paper: lerp(70, 220, up), led: 'no', screen: '₹150', torn: t < E.start + 0.05 || t > E.tear + 0.3 });
      if (t < E.start || t > E.tear + 0.3) badge(ctx, CX + 250, 940, t < E.start ? 1 : spring(t - E.tear - 0.3, 2, 0.5), false, 58);   // no bill
      if (t >= E.tear - 0.3 && t < E.tear + 0.5) {                     // the cashier's hand tears it off
        const hk = clamp(spring(t - E.tear + 0.3, 1.5, 0.7)) * (1 - P(t, E.tear + 0.25, E.tear + 0.5));
        ctx.save(); ctx.globalAlpha *= hk; ctx.translate(CX + 260, 940); ctx.rotate(-1.2); hand(ctx, 0, 0, 1.0, 0); ctx.restore();
      }
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'INDIA · GST', 'SMALL-SALE INVOICE'); ctx.restore();
    });
  }
  // V3: "can skip the invoice under ₹200, only if you don't ask. Ask, and they must give it to you"
  function ruleScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 1000, 780, 0.7);
      const asked = t >= E.ask;
      const pr = asked ? eo(P(t, E.print, E.print + 0.9)) : 0;
      const ghost = t >= E.skip && !asked ? 0.35 + 0.15 * Math.sin(t * 4) : 0;
      thresholdLine(ctx, 760, eio(P(t, E.v4, E.v4 + 0.7)) + 0.12 * Math.max(0, 1 - Math.abs(t - E.line - 0.2) / 0.3), '₹200');
      floorShadow(ctx, CX + 110, 1340, 300, 0.9);
      printer(ctx, CX + 110, 1180, 1.0, { paper: asked ? lerp(10, 330, pr) : 10, led: asked && pr > 0.6 ? 'ok' : 'no', screen: '₹150' });
      if (ghost > 0) { ctx.save(); ctx.globalAlpha *= ghost; ctx.setLineDash([12, 10]); rr(ctx, CX + 110 - 125, 1180 - 150 - 330, 250, 320, 8); ctx.strokeStyle = C.navySoft; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
      if (t >= E.askQ - 0.2) speech(ctx, CX - 215, 900, clamp(spring(t - E.askQ + 0.2, 1.6, 0.55), 0, 1.1) * 0.8, 'BILL, PLEASE?', C.cyan);
      if (t >= E.gotIt) badge(ctx, CX + 300, 700, spring(t - E.gotIt, 2, 0.5), true, 44);
      pill(ctx, 'ASK, AND GET IT', CX, PILL_Y, spring(t - E.askLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "and the skipped sales still go on one combined invoice at the end of the day"
  function dayScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const cl = eio(P(t, E.close, E.close + 0.8));                   // shutter down: close of day
      ctx.save(); rr(ctx, 160, 640, 680, 120, 20); ctx.fillStyle = C.navy; ctx.fill();
      txt(ctx, 'CLOSING TIME', CX, 720, { f: '900 52px Inter', a: 'center', c: '#FFF8EE', ls: 4 }); ctx.restore();
      const mk = eio(P(t, E.merge, E.merge + 0.7));
      const big = clamp(spring(t - E.merge, 1.4, 0.6), 0, 1.1);
      for (let i = 0; i < 6; i++) {                                    // the day's small sales fly in…
        const a0 = E.fly + i * 0.22, f = eio(P(t, a0, a0 + 0.6));
        if (f <= 0) continue;
        const sx = 180 + (i % 3) * 320, sy = 900 + Math.floor(i / 3) * 220;
        const x = lerp(sx, CX, mk), y = lerp(sy, 1060, mk);
        ctx.save(); ctx.globalAlpha *= clamp(f * 2) * (1 - mk); miniSlip(ctx, x, lerp(y + 200, y, f), 0.9, (i - 2.5) * 0.08); ctx.restore();
      }
      if (big > 0) {                                                   // …into ONE combined invoice
        ctx.save(); ctx.translate(CX, 1080); ctx.scale(big, big);
        card(ctx, -220, -260, 440, 520, 14, '#FFFFFF', { blur: 40, oy: 18 });
        ctx.fillStyle = C.cyan; ctx.fillRect(-220, -260, 440, 18);
        txt(ctx, 'DAY INVOICE', 0, -180, { f: '900 48px Inter', a: 'center', c: C.navy, ls: 3 });
        ctx.fillStyle = C.navyFaint; for (let i = 0; i < 7; i++) ctx.fillRect(-170, -120 + i * 46, 340 - (i % 3) * 60, 14);
        ctx.restore();
        if (t >= E.merge + 0.4) badge(ctx, CX + 210, 850, spring(t - E.merge - 0.4, 2, 0.5), true, 40);
      }
      void cl;
      pill(ctx, 'ONE INVOICE, DAY END', CX, PILL_Y, spring(t - E.dayLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5: payoff — just say "bill, please"
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v9 + 0.3, 0.35, 0.5), () => {
      stage(ctx, 0.9);
      const hk = eo(P(t, E.hand, E.hand + 0.6));
      speech(ctx, CX - 150, 690, 0.9 * clamp(spring(t - E.say + 0.1, 1.6, 0.55), 0, 1.1), 'BILL, PLEASE.', C.cyan);
      floorShadow(ctx, CX, 1360, 280, 0.9);
      printer(ctx, CX + 60, 1230, 0.85, { paper: lerp(10, 320, eo(P(t, E.say + 0.2, E.say + 1.1))), led: t > E.say + 0.9 ? 'ok' : 'no', screen: '₹150' });
      if (t >= E.okPay) badge(ctx, CX + 250, 880, spring(t - E.okPay, 2, 0.5), true, 46);
      void hk;
      pill(ctx, 'JUST ASK', CX, PILL_Y, spring(t - E.payLab, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); ruleScene(ctx, t); dayScene(ctx, t); payoffScene(ctx, t);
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
