/* Courtlens · "Is this legal in India?" · Episode 38 (English, english-38, batch 38): "No cover, no phone?" — a shop
 * sells a phone only with its own 999-rupee cover. Replaces a repeat of episodes 01 and 04 (a "no refunds" notice for
 * defective goods); see notes/LEGAL-SOURCES.md.
 *   Consumer Protection Act, 2019 (Act 35 of 2019; DoCA official PDF):
 *   s.2(41) "restrictive trade practice" means a trade practice which tends to bring about manipulation of price or its
 *     conditions of delivery ... so as to impose on the consumers unjustified costs or restrictions and shall include—
 *     (ii) any trade practice which requires a consumer to buy, hire or avail of any goods or, as the case may be,
 *     services as condition precedent for buying, hiring or availing of other goods or services;
 *   s.2(6)(i) a complaint may allege that a restrictive trade practice has been adopted by any trader;
 *   s.2(9)(v) the right to seek redressal against restrictive trade practices;
 *   s.39(1)(g) the District Commission may order the opposite party to discontinue the restrictive trade practice and
 *     not to repeat it.
 *   National Consumer Helpline (DoCA): toll free 1915 (consumerhelpline.gov.in/public/contact).
 * Built on the english-37 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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
    txt(ctx, kicker, 0, -30, { f: '800 44px Inter', a: 'center', c: C.cyanDark, ls: 12, maxW: 690 });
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
  // ---------- shared props (from the english-37 engine) ----------
  function pointer(ctx, x, y, s, rot, press = 0) {                     // a pointing hand; fingertip at (x, y)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * (1 - 0.06 * press), s * (1 - 0.06 * press));
    if (press > 0) { ctx.beginPath(); ctx.arc(0, 0, 34 + 40 * press, 0, Math.PI * 2); ctx.strokeStyle = `rgba(18,170,211,${0.7 * (1 - press)})`; ctx.lineWidth = 8; ctx.stroke(); }
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.28)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10;
    ctx.beginPath();
    ctx.roundRect(-24, -6, 48, 170, 24);                               // index finger
    ctx.roundRect(-70, 110, 150, 170, 52);                             // palm + folded fingers
    ctx.save(); ctx.translate(-66, 170); ctx.rotate(0.5); ctx.roundRect(-22, -60, 44, 110, 22); ctx.restore();   // thumb
    ctx.fillStyle = '#D99E74'; ctx.fill(); ctx.restore();
    ctx.strokeStyle = 'rgba(120,70,40,0.25)'; ctx.lineWidth = 4;
    for (const yy of [150, 190, 230]) { ctx.beginPath(); ctx.moveTo(26, yy); ctx.lineTo(72, yy); ctx.stroke(); }
    rr(ctx, -74, 268, 158, 70, 18); ctx.fillStyle = C.navy; ctx.fill();                                     // sleeve
    ctx.restore();
  }
  function tile(ctx, x, y, w, h, k) {                                  // a rounded tile for one banned tactic
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    card(ctx, -w / 2, -h / 2, w, h, 34, C.card, { blur: 34, oy: 14 });
    ctx.restore();
  }

  let VAR = 'A';                                                      // frame-zero candidate: A = phone chained to a ₹999 cover with a padlock; B = the cover slammed in front of the phone with a ₹999 tag, a hand reaching
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }

  // ---------- props ----------
  function phoneBody(ctx, x, y, s, rot, o = {}) {                      // the product phone, centre (x, y); 500 x 960 at s = 1
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    if (o.glow > 0) { ctx.save(); ctx.shadowColor = `rgba(18,170,211,${0.8 * o.glow})`; ctx.shadowBlur = 120 * o.glow; rr(ctx, -250, -480, 500, 960, 72); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore(); }
    card(ctx, -250, -480, 500, 960, 72, C.navy, { blur: 60, oy: 26, shadow: 'rgba(2,25,59,0.34)' });
    ctx.save(); rr(ctx, -228, -458, 456, 916, 54); ctx.clip();
    const g = ctx.createLinearGradient(-228, -458, 228, 458);
    g.addColorStop(0, '#7FDDF2'); g.addColorStop(0.5, C.cyan); g.addColorStop(1, '#0B4A80');
    ctx.fillStyle = g; ctx.fillRect(-228, -458, 456, 916);
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.arc(-150, -230, 250, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(2,25,59,0.22)'; ctx.beginPath(); ctx.arc(190, 330, 300, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; poly(ctx, [[-228, 120], [228, -260], [228, -120], [-228, 260]]); ctx.fill();
    if (o.dim) { ctx.fillStyle = `rgba(2,25,59,${0.45 * o.dim})`; ctx.fillRect(-228, -458, 456, 916); }
    ctx.restore();
    rr(ctx, -62, -446, 124, 28, 14); ctx.fillStyle = C.navy; ctx.fill();
    rr(ctx, 248, -230, 10, 120, 5); ctx.fillStyle = '#12325E'; ctx.fill();
    ctx.restore();
  }
  function coverCase(ctx, x, y, s, rot, o = {}) {                      // a phone back cover (case), same footprint as the phone
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    card(ctx, -236, -462, 500, 960, 80, '#7E2818', { blur: 54, oy: 24, shadow: 'rgba(2,25,59,0.32)' });   // the case's thickness
    const g = ctx.createLinearGradient(-250, -480, 250, 480);
    g.addColorStop(0, '#EE7A4A'); g.addColorStop(0.55, '#D45A36'); g.addColorStop(1, C.red);
    rr(ctx, -250, -480, 500, 960, 80); ctx.fillStyle = g; ctx.fill();
    rr(ctx, -228, -458, 456, 916, 64); ctx.strokeStyle = 'rgba(255,236,214,0.4)'; ctx.lineWidth = 7; ctx.stroke();
    rr(ctx, -206, -430, 196, 236, 52); ctx.fillStyle = '#7E2818'; ctx.fill();                            // camera cut-out
    for (const [cx, cy] of [[-150, -372], [-66, -372], [-150, -262]]) {
      ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.fillStyle = '#2B4A78'; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0, 90, 62, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,236,214,0.38)'; ctx.lineWidth = 10; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.14)'; poly(ctx, [[-250, 200], [250, -150], [250, -30], [-250, 320]]); ctx.fill();
    if (o.dashed) {                                                    // optional add-on: a dashed outline
      ctx.save(); ctx.setLineDash([34, 22]); rr(ctx, -290, -520, 580, 1040, 100); ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 12; ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  function chain(ctx, x0, y0, x1, y1, prog = 1, o = {}) {              // links from (x0, y0) toward (x1, y1); prog draws them in; burst 0..1 scatters them
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ang = Math.atan2(dy, dx), sz = o.size || 1;
    const n = Math.max(1, Math.round(L / (58 * sz))), m = Math.ceil(n * clamp(prog)), b = o.burst || 0;
    for (let i = 0; i < m; i++) {
      const f = (i + 0.5) / n; let px = x0 + dx * f, py = y0 + dy * f, ra = ang;
      if (b > 0) {
        const r1 = ((i * 7919 + 13) % 17) / 17 - 0.5, dir = (i + 0.5) / n - 0.5;
        px += (dir * 520 + r1 * 160) * b; py += (r1 * 220 - 140) * b + 700 * b * b; ra += r1 * 7 * b;
      }
      ctx.save(); ctx.translate(px, py); ctx.rotate(ra); ctx.scale(sz, sz);
      if (b > 0) ctx.globalAlpha *= 1 - clamp(b * 1.4 - 0.4);
      if (i % 2 === 0) {
        rr(ctx, -37, -21, 74, 42, 21); ctx.strokeStyle = '#3F4B5E'; ctx.lineWidth = 14; ctx.stroke();
        rr(ctx, -37, -21, 74, 42, 21); ctx.strokeStyle = '#C3CDD9'; ctx.lineWidth = 5; ctx.stroke();
      } else {
        rr(ctx, -38, -8, 76, 16, 8); ctx.fillStyle = '#4C596D'; ctx.fill();
        rr(ctx, -30, -5, 60, 5, 2.5); ctx.fillStyle = '#D3DBE5'; ctx.fill();
      }
      ctx.restore();
    }
  }
  function padlock(ctx, x, y, s, open = 0, o = {}) {                   // body centre (x, y); 240 x 200 at s = 1; open 0..1 lifts and swings the shackle
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.save(); ctx.translate(66, -84 - 60 * open); ctx.rotate(-0.9 * open); ctx.translate(-66, 84);
    ctx.beginPath(); ctx.moveTo(-66, -84); ctx.lineTo(-66, -142); ctx.arc(0, -142, 66, Math.PI, 0); ctx.lineTo(66, -84);
    ctx.lineCap = 'butt'; ctx.strokeStyle = '#46536A'; ctx.lineWidth = 34; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-74, -90); ctx.lineTo(-74, -142); ctx.arc(0, -142, 74, Math.PI, Math.PI * 1.45); ctx.strokeStyle = '#D3DBE5'; ctx.lineWidth = 7; ctx.stroke();
    ctx.restore();
    card(ctx, -120, -96, 240, 200, 38, C.gold, { blur: 34, oy: 16, shadow: 'rgba(2,25,59,0.4)' });
    const g = ctx.createLinearGradient(0, -96, 0, 104); g.addColorStop(0, 'rgba(255,240,200,0.55)'); g.addColorStop(0.45, 'rgba(255,240,200,0)'); g.addColorStop(1, 'rgba(120,70,20,0.35)');
    rr(ctx, -120, -96, 240, 200, 38); ctx.fillStyle = g; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -6, 26, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
    poly(ctx, [[-12, 6], [12, 6], [18, 56], [-18, 56]]); ctx.fill();
    ctx.restore();
  }
  function priceTag(ctx, x, y, s, rot, label) {                        // hangs from (x, y) on a string; a red tag with the price
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-14, 44, 0, 84); ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.stroke();
    ctx.translate(0, 84);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 10;
    ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(128, 56); ctx.lineTo(128, 172); ctx.quadraticCurveTo(128, 190, 110, 190);
    ctx.lineTo(-110, 190); ctx.quadraticCurveTo(-128, 190, -128, 172); ctx.lineTo(-128, 56); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 30, 13, 0, Math.PI * 2); ctx.fillStyle = C.paper; ctx.fill();
    txt(ctx, label, 0, 146, { f: '900 84px Inter', a: 'center', c: '#FFF8EE', maxW: 230 });
    ctx.restore();
  }
  function counter(ctx, y, a = 1) {                                     // the shop counter: top edge at y
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#C99A62'); g.addColorStop(1, '#8F6236');
    ctx.fillStyle = g; ctx.fillRect(0, y + 22, W, H - y);
    ctx.fillStyle = '#E8CFA6'; ctx.fillRect(0, y, W, 24);
    ctx.fillStyle = 'rgba(2,25,59,0.18)'; ctx.fillRect(0, y + 22, W, 10);
    ctx.restore();
  }
  function awning(ctx, y, a = 1) {                                      // a striped shop awning; bottom edge scallops at y
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    const x0 = 110, x1 = 890, n = 8, sw = (x1 - x0) / n;
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
    ctx.beginPath(); ctx.moveTo(x0 - 20, y - 120); ctx.lineTo(x1 + 20, y - 120); ctx.lineTo(x1, y);
    for (let i = n - 1; i >= 0; i--) ctx.arc(x0 + sw * (i + 0.5), y, sw / 2, 0, Math.PI);
    ctx.closePath(); ctx.fillStyle = '#FFF8EE'; ctx.fill(); ctx.restore();
    for (let i = 0; i < n; i += 2) {
      ctx.beginPath(); const a0 = x0 + sw * i, a1 = a0 + sw, t0 = lerp(x0 - 20, x1 + 20, i / n), t1 = lerp(x0 - 20, x1 + 20, (i + 1) / n);
      ctx.moveTo(t0, y - 120); ctx.lineTo(t1, y - 120); ctx.lineTo(a1, y); ctx.arc(a0 + sw / 2, y, sw / 2, 0, Math.PI); ctx.closePath();
      ctx.fillStyle = C.red; ctx.fill();
    }
    ctx.fillStyle = C.navy; ctx.fillRect(x0 - 30, y - 136, x1 - x0 + 60, 20);
    ctx.restore();
  }
  function gavel(ctx, x, y, s, rot) {                                   // pivot at the handle end (x, y); rot 0 = head pointing left, horizontal handle
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
    rr(ctx, -300, -16, 300, 32, 16); ctx.fillStyle = '#8F5A2E'; ctx.fill();
    rr(ctx, -400, -78, 120, 156, 26); ctx.fillStyle = '#6E4220'; ctx.fill(); ctx.restore();
    rr(ctx, -400, -78, 120, 156, 26); ctx.fillStyle = '#7C4B26'; ctx.fill();
    ctx.fillStyle = C.gold; ctx.fillRect(-392, -50, 104, 14); ctx.fillRect(-392, 36, 104, 14);
    ctx.restore();
  }
  function courtHouse(ctx, x, y, s) {                                   // a consumer-commission building; centre of the base at (x, y)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.22)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
    poly(ctx, [[-290, -330], [0, -460], [290, -330]]); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    ctx.fillStyle = C.navy; ctx.fillRect(-270, -320, 540, 34);
    for (let i = 0; i < 4; i++) { rr(ctx, -232 + i * 144, -276, 52, 226, 8); ctx.fillStyle = '#FFFDF8'; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 8; ctx.stroke(); }
    ctx.fillStyle = C.navy; ctx.fillRect(-290, -50, 580, 26); ctx.fillRect(-320, -18, 640, 26);
    ctx.save(); ctx.translate(0, -380); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.lineCap = 'round';   // scales of justice on the pediment
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 30); ctx.moveTo(-56, -22); ctx.lineTo(56, -22); ctx.stroke();
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 56, 6, 22, 0, Math.PI); ctx.stroke(); }
    ctx.restore();
    ctx.restore();
  }
  function handset(ctx, x, y, s, rot = -0.75) {                         // a classic phone receiver (the helpline call)
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = C.navy;
    rr(ctx, -30, -96, 60, 192, 26); ctx.fill();
    rr(ctx, -70, -132, 104, 70, 30); ctx.fill();
    rr(ctx, -70, 62, 104, 70, 30); ctx.fill();
    ctx.restore();
  }
  // a phone chained to its cover with a padlock (the forced bundle); centre (x, y), s = 1 at full size
  function bundle(ctx, x, y, s, o = {}) {
    if (s <= 0) return;
    const sep = o.sep || 0, burst = o.burst || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    coverCase(ctx, 140 + 260 * sep, 6, 0.64, 0.07 + 0.2 * sep);
    phoneBody(ctx, -120 - 260 * sep, 0, 0.66, -0.06 - 0.2 * sep, { glow: o.glow || 0 });
    const cp = o.chain ?? 1;
    if (cp > 0 || burst > 0) {
      chain(ctx, -350, -150, 350, -110, cp, { burst });
      chain(ctx, -350, 170, 350, 130, cp, { burst: burst * 0.9 });
    }
    const lk = o.lock ?? 1;
    if (lk > 0) {
      const ly = 10 + (burst > 0 ? 900 * burst * burst : 0);
      ctx.save(); if (burst > 0) ctx.globalAlpha *= 1 - clamp(burst * 1.3 - 0.3);
      padlock(ctx, 0, ly, lk, o.open || 0, { rot: burst * 0.8 });
      if (o.tag > 0) priceTag(ctx, 70, ly + 92, 0.86 * o.tag, o.tagRot || 0.1, '₹999');
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- scenes ----------
  const COUNTER_Y = 1490;
  const BUNDLE = [CX, 1170];
  // V1/V2 (0–6.45 s): "No cover, no phone? The shop says the phone is sold only with their 999-rupee cover."
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    withScene(ctx, w, () => {
      const push = 0.035 * eio(P(t, 0, E.v2c));
      ctx.save(); ctx.translate(CX, 1170); ctx.scale(1 + push, 1 + push); ctx.translate(-CX, -1170);
      const shake = t >= E.lock && t < E.lock + 0.35 ? 9 * Math.sin((t - E.lock) * 70) * (1 - P(t, E.lock, E.lock + 0.35)) : 0;
      ctx.translate(shake, 0);
      const rw = eio(P(t, E.v2c, E.v2c + 0.45));                                   // rewind: the bundle comes apart
      if (VAR === 'B' && t < E.v2c + 0.5) {                                        // candidate B: the cover slammed in front of the phone, a hand reaching
        const a = t < E.v2c ? 1 : 1 - rw;
        ctx.save(); ctx.globalAlpha *= a;
        const g = ctx.createRadialGradient(CX, 1180, 40, CX, 1180, 620); g.addColorStop(0, 'rgba(181,67,47,0.34)'); g.addColorStop(1, 'rgba(181,67,47,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1300);
        counter(ctx, COUNTER_Y, 1);
        floorShadow(ctx, CX, COUNTER_Y + 6, 360, 1);
        phoneBody(ctx, CX + 110, 1110, 0.66, 0.05, { glow: 0.5 });
        ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round';
        for (const [x, y, l] of [[CX - 190, 760, 90], [CX - 60, 720, 110], [CX + 70, 760, 90]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + l); ctx.stroke(); }
        coverCase(ctx, CX - 70, 1240, 0.56, -0.1);
        priceTag(ctx, CX - 210, 1010, 1.05, 0.16, '₹999');
        pointer(ctx, 290, 1300, 1.0, 0.95);
        ctx.restore();
      }
      if (VAR !== 'B' || t >= E.v2c) {
        const pre = t < E.v2c;                                                     // frame zero = the finished bundle
        counter(ctx, COUNTER_Y, 1);
        // red danger glow: frame zero, and again when the padlock clicks
        const lockK = t >= E.lock ? 1 - P(t, E.lock, E.lock + 0.9) : 0;
        const glowA = VAR === 'B' ? lockK : (pre ? 1 : Math.max(1 - rw, lockK));
        if (glowA > 0) {
          const g = ctx.createRadialGradient(CX, 1170, 40, CX, 1170, 640); g.addColorStop(0, `rgba(181,67,47,${0.36 * glowA})`); g.addColorStop(1, 'rgba(181,67,47,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1300);
        }
        const awn = t < E.shop ? 0 : clamp(spring(t - E.shop, 1.6, 0.6), 0, 1.06);
        if (awn > 0) awning(ctx, lerp(560, 720, awn), clamp(awn * 1.5));
        floorShadow(ctx, CX, COUNTER_Y + 6, 380, 1);
        // the cover: in the bundle at frame zero, slides out on the rewind, slams back in on "only"
        let cx = BUNDLE[0] + 140, cy = BUNDLE[1] + 6, crot = 0.07, ca = 1;
        if (!pre && t < E.only) { cx = lerp(cx, cx + 560, rw); crot = lerp(0.07, 0.4, rw); ca = 1 - rw; }
        else if (!pre) { const k = clamp(spring(t - E.only, 2.2, 0.5), 0, 1.15); cx = lerp(cx + 560, cx, k); cy = cy - 40 * Math.sin(Math.PI * clamp(k)); crot = lerp(0.4, 0.07, clamp(k)); ca = clamp(k * 3); }
        // the phone: in the bundle at frame zero; centred alone after the rewind; nudged left when the cover lands
        let px = BUNDLE[0] - 120, prot = -0.06;
        if (!pre) {
          const toC = rw * (1 - eio(P(t, E.only, E.only + 0.3)));
          px = lerp(BUNDLE[0] - 120, CX, toC); prot = lerp(-0.06, 0, toC);
        }
        const pg = t >= E.phone && t < E.only + 0.2 ? Math.sin(Math.PI * P(t, E.phone, E.only + 0.2)) : 0;
        ctx.save(); ctx.translate(BUNDLE[0], BUNDLE[1]);
        if (ca > 0) { ctx.save(); ctx.globalAlpha *= ca; coverCase(ctx, cx - BUNDLE[0], cy - BUNDLE[1], 0.64, crot); ctx.restore(); }
        phoneBody(ctx, px - BUNDLE[0], 0, 0.66, prot, { glow: pg });
        // chains: drawn at frame zero, pulled away on the rewind, whipped back on "with"
        const chainP = pre ? 1 : (t < E.chain ? 1 - rw : eio(P(t, E.chain, E.chain + 0.42)));
        if (chainP > 0) { chain(ctx, -350, -150, 350, -110, chainP); chain(ctx, 350, 130, -350, 170, chainP); }
        // the padlock + ₹999 tag
        let lk = 1, ly = 10, ty = 1;
        if (!pre) {
          if (t < E.lock) { lk = 1 - rw; ly = 10 - 500 * rw; ty = 1 - rw; }
          else { const k = clamp(spring(t - E.lock, 2.0, 0.5), 0, 1.1); lk = lerp(1.7, 1, clamp(k)); ly = 10; ty = 1; }
        }
        const tagIn = pre ? 1 : (t < E.lock ? ty : clamp(spring(t - E.lock - 0.22, 1.5, 0.5), 0, 1.08));
        const tagRot = 0.1 + (pre ? 0 : wobble(t - E.lock - 0.22, 0.32, 1.1, 1.6)) + (t >= E.cover ? wobble(t - E.cover, 0.14, 1.4, 2.5) : 0);
        if (lk > 0 && (pre || t >= E.lock || rw < 1)) {
          ctx.save(); if (!pre && t < E.lock) ctx.globalAlpha *= 1 - rw;
          padlock(ctx, 0, ly, lk, 0);
          if (tagIn > 0.02) priceTag(ctx, 70, ly + 92, 0.86 * tagIn, tagRot, '₹999');
          if (t >= E.lock && t < E.lock + 0.6) {                                   // click ring
            const r = P(t, E.lock, E.lock + 0.6); ctx.beginPath(); ctx.arc(0, ly, 140 + 160 * r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(181,67,47,${0.7 * (1 - r)})`; ctx.lineWidth = 12; ctx.stroke();
          }
          ctx.restore();
        }
        ctx.restore();
        // the customer's hand reaches for the phone on "sold" and pulls back when the cover lands
        if (!pre && t >= E.sold - 0.3 && t < E.v3) {
          const inK = eio(P(t, E.sold - 0.3, E.sold + 0.2)), back = eio(P(t, E.only + 0.05, E.only + 0.4));
          const tip = L2([-60, 1900], [CX - 210, 1260], inK * (1 - back));
          pointer(ctx, tip[0], tip[1], 1.0, 1.0);
        }
      }
      ctx.restore();
    }, 0, 0.94, 1.05);
  }
  // V3 (6.45–11.0 s): "India's Consumer Protection Act calls that a restrictive trade practice."
  function lawCard(ctx, cx, cy, k, titleK) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate(-0.035);
    card(ctx, -410, -230, 820, 460, 30, C.card, { blur: 46, oy: 22 });
    ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 8; rr(ctx, -380, -200, 760, 400, 22); ctx.stroke();
    txt(ctx, 'CONSUMER PROTECTION ACT', 0, -110, { f: '800 42px Inter', a: 'center', c: C.cyanDark, ls: 8, maxW: 690 });
    ctx.fillStyle = C.navyFaint; ctx.fillRect(-300, -70, 600, 6);
    if (titleK > 0) {
      ctx.save(); const s = lerp(1.5, 1, eob(clamp(titleK), 1.4)); ctx.globalAlpha *= clamp(titleK * 2); ctx.scale(s, s);
      txt(ctx, 'RESTRICTIVE', 0, 30, { f: '900 100px Inter', a: 'center', c: C.red, maxW: 700 });
      txt(ctx, 'TRADE PRACTICE', 0, 136, { f: '900 76px Inter', a: 'center', c: C.red, ls: 2, maxW: 700 });
      ctx.restore();
    } else {
      ctx.fillStyle = C.navyFaint; rr(ctx, -260, -10, 520, 44, 22); ctx.fill(); rr(ctx, -200, 72, 400, 36, 18); ctx.fill();
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.8);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      const ka = t < E.stamp - 0.1 ? 0 : clamp((t - E.stamp + 0.1) / 0.2);
      const sh = t >= E.title && t < E.title + 0.3 ? 7 * Math.sin((t - E.title) * 70) * (1 - P(t, E.title, E.title + 0.3)) : 0;
      if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; ctx.translate(sh, 0); lawCard(ctx, CX, 900, k, t >= E.title ? P(t, E.title, E.title + 0.3) : 0); ctx.restore(); }
      const bk = clamp(spring(t - (E.title - 0.25), 1.6, 0.6), 0, 1.06);           // the mini bundle under the card
      if (t >= E.title - 0.25) {
        const lockS = t >= E.snap ? lerp(1.5, 1, eob(P(t, E.snap, E.snap + 0.3), 1.3)) : 0;
        bundle(ctx, CX, 1330, 0.42 * bk, { chain: t >= E.snap ? eio(P(t, E.snap - 0.25, E.snap + 0.1)) : 0, lock: lockS, tag: 0 });
        if (t >= E.snap && t < E.snap + 0.6) { const r = P(t, E.snap, E.snap + 0.6); ctx.beginPath(); ctx.arc(CX, 1334, 60 + 140 * r, 0, Math.PI * 2); ctx.strokeStyle = `rgba(181,67,47,${0.7 * (1 - r)})`; ctx.lineWidth = 10; ctx.stroke(); }
      }
    }, 0, 0.94, 1.05);
  }
  // V4 (11.0–14.8 s): "Making you buy one thing to get another is listed in the Act."
  function clauseScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const dk = clamp(spring(t - E.v4 + 0.1, 1.5, 0.62), 0, 1.04);
      ctx.save(); ctx.translate(CX, lerp(760, 620, dk)); ctx.globalAlpha *= clamp(dk * 2); ctx.rotate(-0.02);
      docSheet(ctx, 720, 700, { title: 'CONSUMER PROTECTION ACT', tf: '900 38px Inter', headH: 86, lines: 0 });
      ctx.fillStyle = C.navyFaint;
      for (const [y, f] of [[130, 0.85], [166, 0.6], [560, 0.85], [596, 0.7], [632, 0.5]]) ctx.fillRect(-324, y, 648 * f, 12);
      txt(ctx, '2(41)(ii)', -324, 222, { f: '800 34px Inter', c: C.cyanDark });
      const hl = eio(P(t, E.listed, E.listed + 0.5));                              // the highlighter sweeps the clause
      if (hl > 0) { rr(ctx, -330, 250, 660 * hl, 270, 26); ctx.fillStyle = 'rgba(180,227,241,0.75)'; ctx.fill(); }
      const ck = clamp(spring(t - E.buy, 1.8, 0.55), 0, 1.1);                     // buy one thing (the cover)...
      if (t >= E.buy) coverCase(ctx, -220, 385, 0.24 * ck, -0.06);
      const ak = eio(P(t, E.get - 0.2, E.get + 0.15)), lk = clamp(spring(t - E.get, 1.8, 0.55), 0, 1.1);
      if (ak > 0) for (const [a, b] of [[-150, -78], [78, 150]]) {
        const e = lerp(a, b, ak); ctx.strokeStyle = C.navy; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(a, 385); ctx.lineTo(e, 385); ctx.stroke();
        if (ak > 0.9) { poly(ctx, [[e + 14, 385], [e - 8, 369], [e - 8, 401]]); ctx.fillStyle = C.navy; ctx.fill(); }
      }
      if (t >= E.get) padlock(ctx, 0, 400, 0.42 * lk, 0);                          // ...as a lock on...
      const pk = clamp(spring(t - E.another, 1.8, 0.55), 0, 1.1);
      if (t >= E.another) phoneBody(ctx, 225, 385, 0.24 * pk, 0.06);              // ...another (the phone)
      ctx.restore();
      if (t >= E.listed) pill(ctx, 'SECTION 2(41)', CX, PILL_Y, spring(t - E.listed - 0.15, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5 (14.8–18.2 s): "An optional combo is fine. A forced one is not."
  function comboScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const slide = eio(P(t, E.forced - 0.5, E.forced - 0.1));                     // the first tile starts centred and makes room
      const T = [[lerp(CX, CX - 205, slide), 930, E.opt - 0.25], [CX + 205, 930, E.forced - 0.25]];
      T.forEach(([x, y, te], i) => {
        const k = clamp(spring(t - te, 1.7, 0.55), 0, 1.08);
        if (k <= 0.01) return;
        tile(ctx, x, y, 380, 560, k);
        ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
        if (i === 0) {                                                               // optional: loose items, the cover dashed
          phoneBody(ctx, -88, 24, 0.34, -0.05);
          coverCase(ctx, 96, 40, 0.28, 0.08, { dashed: true });
          ctx.strokeStyle = C.navy; ctx.lineWidth = 12; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(4, -246); ctx.lineTo(4, -190); ctx.moveTo(-24, -218); ctx.lineTo(32, -218); ctx.stroke();
        } else {                                                                     // forced: chained with a padlock
          const cp = eio(P(t, te + 0.2, te + 0.55));
          bundle(ctx, 0, 0, 0.5, { chain: cp, lock: t >= te + 0.5 ? clamp(spring(t - te - 0.5, 2, 0.5), 0, 1.08) : 0, tag: 0 });
        }
        ctx.restore();
        const bt = i === 0 ? E.fine : E.no;
        if (t >= bt) badge(ctx, x + 190 - 50, y - 280 + 46, clamp(spring(t - bt, 2, 0.5), 0, 1.1), i === 0, 50);
      });
      if (t >= E.no) pill(ctx, 'FORCED COMBO', CX, PILL_Y, spring(t - E.no - 0.1, 1.6, 0.6), { icon: 'no', c: C.red });
    }, 0, 0.94, 1.05);
  }
  // V6 (18.2–21.2 s): "A consumer commission can order the shop to stop."
  function orderScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v7), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const hk = clamp(spring(t - E.v6 - 0.25, 1.5, 0.6), 0, 1.05);
      courtHouse(ctx, CX, lerp(950, 900, hk), 0.78 * hk);
      const burst = t >= E.stop ? eo(P(t, E.stop, E.stop + 0.9)) : 0;
      const sep = t >= E.stop ? eo(P(t, E.stop + 0.05, E.stop + 0.6)) : 0;
      const bk = clamp(spring(t - E.v6, 1.6, 0.6), 0, 1.05);
      bundle(ctx, CX, 1190, 0.4 * bk, { burst, sep, tag: 0, open: t >= E.stop ? clamp(P(t, E.stop, E.stop + 0.25) * 1.2) : 0 });
      if (t >= E.stop && t < E.stop + 0.7) { const r = P(t, E.stop, E.stop + 0.7); ctx.beginPath(); ctx.arc(CX, 1194, 70 + 260 * r, 0, Math.PI * 2); ctx.strokeStyle = `rgba(18,170,211,${0.8 * (1 - r)})`; ctx.lineWidth = 14; ctx.stroke(); }
      if (t >= E.order - 0.3) {                                                      // the gavel: raised on "order", strikes on "stop"
        const ink = eio(P(t, E.order - 0.3, E.order + 0.2));
        const strike = eio(P(t, E.stop - 0.14, E.stop));
        const lift = t >= E.stop ? 0.25 * Math.sin(Math.PI * P(t, E.stop, E.stop + 0.5)) : 0;
        const rot = lerp(0.7, 0.0, strike) + lift;                                // + = head raised up-left
        ctx.save(); ctx.globalAlpha *= ink * (1 - P(t, E.v7 - 0.4, E.v7));
        gavel(ctx, lerp(1200, CX + 306, ink), 1195, 0.9, rot);
        ctx.restore();
      }
      if (t >= E.order) pill(ctx, 'ORDER TO STOP', CX, PILL_Y, spring(t - E.order - 0.1, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V7 (21.2–26.75 s): "Ask for the phone alone. If they refuse, call 1 9 1 5."
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v7, E.v9 + 0.3), () => {
      const out1 = eio(P(t, E.call - 0.15, E.call + 0.25));
      if (out1 < 1) {                                                                // the counter: the phone alone
        ctx.save(); ctx.globalAlpha *= 1 - out1; ctx.translate(0, -60 * out1);
        counter(ctx, COUNTER_Y, 1);
        floorShadow(ctx, CX - 40, COUNTER_Y + 6, 300, 1);
        const away = eio(P(t, E.alone - 0.1, E.alone + 0.45));
        coverCase(ctx, lerp(CX + 230, CX + 860, away), 1250, 0.46, 0.06 + 0.4 * away);
        const ok = t >= E.alone ? clamp(spring(t - E.alone, 1.8, 0.55), 0, 1.08) : 0;
        const dim = t >= E.refuse ? 0.5 * eio(P(t, E.refuse, E.refuse + 0.3)) : 0;
        phoneBody(ctx, lerp(CX - 70, CX - 40, away), 1252, 0.5, -0.03, { glow: 0.9 * ok * (1 - dim * 2), dim });
        if (ok > 0) badge(ctx, CX + 70, 1010, ok, true, 50);
        const tapK = eio(P(t, E.v7 + 0.1, E.v7 + 0.6)), back = eio(P(t, E.alone + 0.4, E.alone + 0.9));
        if (tapK > 0 && back < 1) { const tip = L2([-60, 1900], [CX - 190, 1330], tapK * (1 - back)); pointer(ctx, tip[0], tip[1], 1.0, 1.0, t >= E.alone - 0.25 ? P(t, E.alone - 0.25, E.alone + 0.1) : 0); }
        if (t >= E.refuse) {                                                         // the shop says no
          const bk = clamp(spring(t - E.refuse, 1.8, 0.55), 0, 1.08);
          ctx.save(); ctx.translate(CX + 190, 820); ctx.scale(bk, bk);
          card(ctx, -150, -100, 300, 200, 60, '#FFFFFF', { blur: 30, oy: 12, stroke: C.red, lw: 8 });
          poly(ctx, [[60, 96], [110, 160], [0, 96]]); ctx.fillStyle = '#FFFFFF'; ctx.fill();
          txt(ctx, 'NO', 0, 36, { f: '900 104px Inter', a: 'center', c: C.red });
          ctx.restore();
        }
        ctx.restore();
      }
      if (t >= E.call - 0.1) {                                                      // the helpline call
        const hk = clamp(spring(t - E.call + 0.1, 1.6, 0.58), 0, 1.06);
        ctx.save(); ctx.translate(CX, 930); ctx.scale(hk, hk);
        ctx.save(); ctx.shadowColor = 'rgba(18,170,211,0.6)'; ctx.shadowBlur = 60; ctx.beginPath(); ctx.arc(0, 0, 160, 0, Math.PI * 2); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore();
        const ring = Math.sin((t - E.call) * 26) * 0.12 * (1 - P(t, E.call, E.call + 1.6));
        handset(ctx, 0, 0, 1.05, -0.75 + ring);
        for (let i = 0; i < 3; i++) {
          const r = ((t - E.call) * 0.9 + i / 3) % 1;
          ctx.beginPath(); ctx.arc(0, 0, 175 + 130 * r, -Math.PI * 0.42, -Math.PI * 0.08); ctx.strokeStyle = `rgba(10,126,164,${0.75 * (1 - r)})`; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke();
          ctx.beginPath(); ctx.arc(0, 0, 175 + 130 * r, Math.PI * 0.58, Math.PI * 0.92); ctx.stroke();
        }
        ctx.restore();
        const dg = ['1', '9', '1', '5'];
        setFont(ctx, '900 210px Inter', 0); const dw = dg.map(d => ctx.measureText(d).width), tot = dw.reduce((a, b) => a + b, 0) + 3 * 14;
        let x = CX - tot / 2;
        dg.forEach((d, i) => {
          const te = E.digits + i * 0.22, k = clamp(spring(t - te, 2, 0.5), 0, 1.12);
          if (k > 0) { ctx.save(); ctx.translate(x + dw[i] / 2, 1330); ctx.scale(k, k); txt(ctx, d, 0, 0, { f: '900 210px Inter', a: 'center', c: C.navy }); ctx.restore(); }
          x += dw[i] + 14;
        });
        const lk = eo(P(t, E.digits + 0.9, E.digits + 1.3));
        if (lk > 0) txt(ctx, 'NATIONAL CONSUMER HELPLINE', CX, 1412, { f: '800 34px Inter', a: 'center', c: C.cyanDark, ls: 4, alpha: lk });
      }
    }, 0, 0.94, 1.05);
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); clauseScene(ctx, t); comboScene(ctx, t); orderScene(ctx, t); payoffScene(ctx, t);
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
    let size = cp.hook ? (cp.big ? 150 : 90) : CAP.size, lines; const minS = cp.hook ? (cp.big ? (cp.minSize || 96) : 64) : CAP.minSize;   // a long hook may set its own floor so it stays inside x 100..900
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
