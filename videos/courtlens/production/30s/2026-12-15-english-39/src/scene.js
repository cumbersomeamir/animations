/* Courtlens · "Is this legal in India?" · Episode 39 (English, english-39, batch 39): "No refund, ever?" — a gym member
 * prepaid a year, moved cities in month two, and the contract says no refunds. The brief asked whether a gym can refuse a
 * copy of the membership agreement; no primary provision on a right to a copy was found, so the episode uses the closely
 * related, clearly supported unfair-contract angle and ends on "get the full terms in writing". See notes/LEGAL-SOURCES.md.
 *   Consumer Protection Act, 2019 (Act 35 of 2019; DoCA official PDF):
 *   s.2(46) "unfair contract" means a contract between a manufacturer or trader or service provider on one hand, and a
 *     consumer on the other, having such terms which cause significant change in the rights of such consumer, including—
 *     (ii) imposing any penalty on the consumer, for the breach of contract thereof which is wholly disproportionate to
 *     the loss occurred due to such breach to the other party to the contract; ...
 *     (vi) imposing on the consumer any unreasonable charge, obligation or condition which puts such consumer to
 *     disadvantage;
 *   s.47(1)(a)(ii) the State Commission has jurisdiction to entertain complaints against unfair contracts, where the value
 *     of goods or services paid as consideration does not exceed ten crore rupees (s.58(1)(a)(ii): National Commission above);
 *   s.49(2) the State Commission may also declare any terms of contract, which is unfair to any consumer, to be null and void.
 * Built on the english-37/38 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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

  let VAR = 'A';                                                      // frame-zero candidate: A = a red NO REFUND stamp slammed onto a ₹18,000 gym membership card; B = a dumbbell pinning the ₹18,000 receipt
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }

  // ---------- episode props ----------
  function dumbbell(ctx, x, y, s, rot = 0, o = {}) {                   // centre (x, y); ~580 wide at s = 1
    if (s <= 0) return;
    const plate = o.plate || C.navy, plate2 = o.plate2 || '#12325E', bar = o.bar || '#9AA6B8';
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = o.flat ? 0 : 30; ctx.shadowOffsetY = o.flat ? 0 : 14;
    rr(ctx, -290, -17, 580, 34, 17); ctx.fillStyle = bar; ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(2,25,59,0.25)'; for (let i = -5; i <= 5; i++) ctx.fillRect(i * 14 - 2, -17, 4, 34);
    for (const sx of [-1, 1]) {
      rr(ctx, sx * 168 - 36, -155, 72, 310, 24); ctx.fillStyle = plate; ctx.fill();
      rr(ctx, sx * 230 - 26, -112, 52, 224, 18); ctx.fillStyle = plate2; ctx.fill();
      rr(ctx, sx * 168 - 24, -140, 12, 280, 6); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
      rr(ctx, sx * 118 - 11, -36, 22, 72, 7); ctx.fillStyle = '#C3CDD9'; ctx.fill();
    }
    ctx.restore();
  }
  function gymCard(ctx, x, y, s, rot = 0, o = {}) {                   // the membership card, centre (x, y); 640 x 440 at s = 1; the lower half is left clear for the stamp
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -320, -220, 640, 440, 40, C.card, { blur: 54, oy: 24, shadow: 'rgba(2,25,59,0.32)' });
    ctx.save(); rr(ctx, -320, -220, 640, 440, 40); ctx.clip();
    ctx.fillStyle = C.navy; ctx.fillRect(-320, -220, 640, 118);
    ctx.fillStyle = C.cyan; ctx.fillRect(-320, -102, 640, 10);
    ctx.restore();
    dumbbell(ctx, -232, -161, 0.2, 0, { plate: C.cyan, plate2: '#7FDDF2', bar: '#FFF8EE', flat: true });
    txt(ctx, 'GYM MEMBERSHIP', -150, -146, { f: '800 38px Inter', c: '#FFF8EE', ls: 4, maxW: 440 });
    txt(ctx, '12 MONTHS', -276, -18, { f: '900 54px Inter', c: C.navy, maxW: 270 });
    txt(ctx, '₹18,000', 276, -18, { f: '900 54px Inter', c: C.cyanDark, a: 'right', maxW: 240 });
    ctx.fillStyle = C.navyFaint; ctx.fillRect(-276, 16, 552, 4);
    ctx.fillStyle = 'rgba(2,25,59,0.22)';                                // the fine print (where the stamp lands)
    for (const [yy, w] of [[60, 552], [98, 470], [136, 520], [174, 300]]) ctx.fillRect(-276, yy, w, 10);
    if (o.fine > 0) { rr(ctx, -290, 44, 580 * o.fine, 152, 14); ctx.fillStyle = 'rgba(181,67,47,0.24)'; ctx.fill(); }
    ctx.restore();
    if (o.paid > 0) badge(ctx, x + s * (290 * Math.cos(rot) + 200 * Math.sin(rot)), y + s * (290 * Math.sin(rot) - 200 * Math.cos(rot)), o.paid, true, 46);
  }
  function stampMark(ctx, x, y, s, rot, label, col, k = 1, back = null) {           // an inked stamp impression
    if (s <= 0 || k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= clamp(k);
    setFont(ctx, '900 96px Inter', 4); const tw = ctx.measureText(label).width, w = tw + 96, h = 156;
    if (back) { rr(ctx, -w / 2, -h / 2, w, h, 20); ctx.fillStyle = back; ctx.fill(); }
    rr(ctx, -w / 2, -h / 2, w, h, 20); ctx.fillStyle = col === C.red ? 'rgba(181,67,47,0.1)' : 'rgba(2,25,59,0.08)'; ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 13; rr(ctx, -w / 2, -h / 2, w, h, 20); ctx.stroke();
    ctx.lineWidth = 5; rr(ctx, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 10); ctx.stroke();
    txt(ctx, label, 0, 35, { f: '900 96px Inter', a: 'center', c: col, ls: 4 });
    let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    ctx.fillStyle = 'rgba(255,253,248,0.55)';                            // worn-ink speckles
    for (let i = 0; i < 46; i++) { ctx.beginPath(); ctx.arc((rnd() - 0.5) * w, (rnd() - 0.5) * h, 2 + rnd() * 5, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  function stamper(ctx, x, y, s, rot = 0, col = C.red) {              // the rubber-stamp tool; (x, y) = centre of its rubber face
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 16;
    rr(ctx, -190, -86, 380, 70, 16); ctx.fillStyle = '#7C4B26'; ctx.fill(); ctx.restore();
    rr(ctx, -180, -18, 360, 18, 6); ctx.fillStyle = col; ctx.fill();
    rr(ctx, -30, -240, 60, 160, 18); ctx.fillStyle = '#8F5A2E'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -262, 86, 60, 0, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
    ctx.beginPath(); ctx.ellipse(-26, -282, 30, 16, -0.4, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fill();
    ctx.restore();
  }
  function monthGrid(ctx, x, y, s, used, grey = 0, pulse = -1) {        // 12 month tiles; used = months used (fractional = popping in); grey dims the rest
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -310, -240, 620, 480, 32, C.card, { blur: 34, oy: 14 });
    rr(ctx, -310, -240, 620, 76, [32, 32, 0, 0]); ctx.fillStyle = C.navy; ctx.fill();
    for (const bx of [-170, 170]) { rr(ctx, bx - 12, -262, 24, 50, 12); ctx.fillStyle = '#9AA6B8'; ctx.fill(); }
    for (let i = 0; i < 12; i++) {
      const c = i % 4, r = (i / 4) | 0, tx = -218 + c * 145, ty = -104 + r * 116;
      const u = clamp(used - i), pk = i === pulse ? 1.12 : 1;
      ctx.save(); ctx.translate(tx, ty); ctx.scale(pk * (u > 0 && u < 1 ? lerp(0.7, 1, eob(u)) : 1), pk * (u > 0 && u < 1 ? lerp(0.7, 1, eob(u)) : 1));
      rr(ctx, -60, -46, 120, 92, 18);
      if (u > 0) { ctx.fillStyle = C.cyan; ctx.fill(); check(ctx, 0, 0, 2.0, C.navy, 6); }
      else {
        ctx.fillStyle = grey > 0 ? `rgba(2,25,59,${0.06 + 0.12 * grey})` : C.cyanTint; ctx.fill();
        txt(ctx, String(i + 1), 0, 14, { f: '800 40px Inter', a: 'center', c: grey > 0 ? `rgba(2,25,59,${0.55 - 0.3 * grey})` : C.navySoft });
        if (grey > 0) { ctx.save(); ctx.globalAlpha *= grey; ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, 30); ctx.lineTo(40, -30); ctx.stroke(); ctx.restore(); }
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function pin(ctx, x, y, s, col = C.red) {                             // a location pin; tip at (x, y)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-20, -40, -56, -70, -56, -110); ctx.arc(0, -110, 56, Math.PI, 0); ctx.bezierCurveTo(56, -70, 20, -40, 0, 0); ctx.closePath();
    ctx.fillStyle = col; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, -110, 22, 0, Math.PI * 2); ctx.fillStyle = '#FFF8EE'; ctx.fill();
    ctx.restore();
  }
  function scaleBalance(ctx, x, y, s, tilt) {                           // a balance; pivot at (x, y); tilt > 0 drops the right pan
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -14, 0, 28, 330, 10); ctx.fillStyle = C.navy; ctx.fill();
    rr(ctx, -120, 316, 240, 34, 14); ctx.fill();
    ctx.save(); ctx.rotate(tilt);
    rr(ctx, -290, -12, 580, 24, 12); ctx.fillStyle = C.navy; ctx.fill();
    ctx.restore();
    for (const sx of [-1, 1]) {
      const ex = sx * 278 * Math.cos(tilt), ey = sx * 278 * Math.sin(tilt);
      ctx.strokeStyle = C.navy; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 80, ey + 150); ctx.moveTo(ex, ey); ctx.lineTo(ex + 80, ey + 150); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ex - 110, ey + 150); ctx.quadraticCurveTo(ex, ey + 210, ex + 110, ey + 150); ctx.closePath();
      ctx.fillStyle = sx > 0 ? C.red : C.cyan; ctx.fill();
      if (sx > 0) { dumbbell(ctx, ex, ey + 118, 0.3, 0); }                 // the gym's side
      else { ctx.beginPath(); ctx.arc(ex, ey + 118, 30, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill(); txt(ctx, '₹', ex, ey + 132, { f: '900 38px Inter', a: 'center', c: C.navy }); }
    }
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill();
    ctx.restore();
  }
  function receiptSlip(ctx, x, y, s, rot, o = {}) {                    // a paper receipt, top centre (x, y); 300 x 420 at s = 1
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.22)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12;
    ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(150, 0); ctx.lineTo(150, 400);
    for (let i = 0; i < 10; i++) ctx.lineTo(150 - (i + 0.5) * 30, i % 2 ? 400 : 420), ctx.lineTo(150 - (i + 1) * 30, 400);
    ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore();
    txt(ctx, 'RECEIPT', 0, 62, { f: '900 40px Inter', a: 'center', c: C.navy, ls: 6 });
    ctx.fillStyle = C.navyFaint; for (const yy of [104, 140, 176, 212]) ctx.fillRect(-110, yy, yy === 176 ? 140 : 220, 12);
    ctx.fillStyle = C.navy; ctx.fillRect(-110, 262, 220, 4);
    txt(ctx, '₹18,000', 0, 334, { f: '900 56px Inter', a: 'center', c: C.navy });
    ctx.restore();
  }
  function termsSheet(ctx, x, y, s, rot, o = {}) {                     // the membership terms, top centre (x, y); 420 x 560 at s = 1
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    docSheet(ctx, 420, 560, { title: 'TERMS', headH: 84, tf: '900 44px Inter', lines: 0 });
    ctx.fillStyle = C.navyFaint;
    for (let i = 0; i < 9; i++) { if (i === (o.clauseRow ?? 4)) continue; ctx.fillRect(-170, 132 + i * 44, i % 3 === 2 ? 210 : 330, 11); }
    const cy = 132 + (o.clauseRow ?? 4) * 44;
    if (o.mark > 0) { rr(ctx, -184, cy - 22, 368 * o.mark, 34, 10); ctx.fillStyle = o.markCol || 'rgba(181,67,47,0.3)'; ctx.fill(); }
    ctx.fillStyle = o.clauseCol || 'rgba(181,67,47,0.75)'; ctx.fillRect(-170, cy - 6, 300, 13);
    if (o.squiggle > 0) {                                                // red underline
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
      for (let j = 0; j <= 40 * o.squiggle; j++) { const xx = -176 + j * 9, yy = cy + 22 + Math.sin(j * 1.4) * 6; if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  // ---------- scenes ----------
  const CARD = [CX, 1150, 1.1], CROT = -0.05, UP = [CX, 770, 0.64];
  const stampAt = (x, y, s) => [x - s * 110 * Math.sin(CROT), y + s * 110 * Math.cos(CROT)];   // the clear lower half of the card
  function redGlow(ctx, x, y, a) {
    if (a <= 0) return;
    const g = ctx.createRadialGradient(x, y, 40, x, y, 660); g.addColorStop(0, `rgba(181,67,47,${0.36 * a})`); g.addColorStop(1, 'rgba(181,67,47,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1300);
  }
  function impactLines(ctx, x, y, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (const [dx, dy, ex, ey] of [[-360, -40, -410, -80], [-360, 40, -410, 80], [360, -40, 410, -80], [360, 40, 410, 80], [-250, 120, -280, 180], [250, 120, 280, 180]]) {
      ctx.beginPath(); ctx.moveTo(x + dx, y + dy); ctx.lineTo(x + ex, y + ey); ctx.stroke();
    }
    ctx.restore();
  }
  // V1/V2 (0–6.75 s): "No refund, ever? You prepaid a year of gym, moved cities in month two, and the contract says no refunds."
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    withScene(ctx, w, () => {
      const push = 0.035 * eio(P(t, 0, E.v2c));
      ctx.save(); ctx.translate(CX, 1150); ctx.scale(1 + push, 1 + push); ctx.translate(-CX, -1150);
      const pre = t < E.v2c, rw = eio(P(t, E.v2c, E.v2c + 0.4));
      const sh = t >= E.norefund && t < E.norefund + 0.35 ? 10 * Math.sin((t - E.norefund) * 70) * (1 - P(t, E.norefund, E.norefund + 0.35)) : 0;
      ctx.translate(sh, 0);
      if (VAR === 'B' && t < E.v2c + 0.45) {                                          // candidate B: a dumbbell pinning the ₹18,000 receipt
        ctx.save(); ctx.globalAlpha *= pre ? 1 : 1 - rw;
        redGlow(ctx, CX, 1200, 1);
        floorShadow(ctx, CX, 1450, 440, 1.2);
        receiptSlip(ctx, CX + 30, 820, 1.3, 0.1);
        dumbbell(ctx, CX - 10, 1320, 1.18, -0.12);
        ctx.restore();
      }
      const aA = VAR === 'B' ? (pre ? 0 : rw) : 1;                                     // candidate A's elements (the whole story after the rewind)
      if (aA > 0) {
        ctx.save(); ctx.globalAlpha *= aA;
        const slamK = t >= E.norefund ? 1 - 0.55 * P(t, E.norefund, E.norefund + 1.2) : 0;
        redGlow(ctx, CX, 1180, pre ? (VAR === 'B' ? 0 : 1) : Math.max(1 - rw, slamK));
        // the card: centred at frame zero; up above the month grid during the backstory; back down on "contract"
        const back = eio(P(t, E.contract - 0.15, E.contract + 0.35));
        const up = pre ? 0 : rw * (1 - back);
        const cx = lerp(CARD[0], UP[0], up), cy = lerp(CARD[1], UP[1], up), cs = lerp(CARD[2], UP[2], up);
        const dbA = pre ? 1 : (t < E.contract ? 1 - rw : eo(P(t, E.contract, E.contract + 0.4)));
        if (dbA > 0) { ctx.save(); ctx.globalAlpha *= dbA; floorShadow(ctx, CX + 170, 1560, 330, 1); dumbbell(ctx, CX + 170, 1478, 0.72, -0.2); ctx.restore(); }
        const fine = pre ? 0 : eio(P(t, E.contract + 0.1, E.contract + 0.5)) * (1 - P(t, E.norefund, E.norefund + 0.3));
        const paid = pre ? 0 : clamp(spring(t - E.prepaid, 2, 0.5), 0, 1.1) * (1 - eio(P(t, E.contract - 0.2, E.contract + 0.1)));
        gymCard(ctx, cx, cy, cs, CROT, { fine, paid });
        // the month grid: 2 months used, the other 10 greyed out once you move
        if (!pre && t < E.contract + 0.4 && t >= E.year - 0.2) {
          const gk = clamp(spring(t - E.year + 0.15, 1.6, 0.6), 0, 1.05) * (1 - eio(P(t, E.contract - 0.15, E.contract + 0.3)));
          const used = clamp((t - E.gym + 0.1) / 0.25) + clamp((t - E.gym - 0.2) / 0.25);
          const grey = eio(P(t, E.month - 0.1, E.two + 0.4));
          monthGrid(ctx, CX, 1340, 0.86 * gk, used, grey, t >= E.two && t < E.two + 0.4 ? 1 : -1);
          if (t >= E.moved - 0.1) {                                                     // the move: a pin hops to another city
            const hk = eio(P(t, E.moved - 0.1, E.moved + 0.55)), out = 1 - eio(P(t, E.contract - 0.25, E.contract + 0.05));
            ctx.save(); ctx.globalAlpha *= out;
            ctx.setLineDash([16, 14]); ctx.strokeStyle = C.navySoft; ctx.lineWidth = 6; ctx.beginPath();
            for (let j = 0; j <= 30 * hk; j++) { const f = j / 30, xx = lerp(190, 810, f), yy = 1080 - 60 * Math.sin(Math.PI * f); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
            ctx.stroke(); ctx.setLineDash([]);
            pin(ctx, 190, 1080, 0.55, C.navySoft);
            pin(ctx, lerp(190, 810, hk), 1080 - 60 * Math.sin(Math.PI * hk), 0.6, C.red);
            ctx.restore();
          }
        }
        // the stamp: on the card at frame zero; fades on the rewind; slams back on "no refunds"
        const [sx, sy] = stampAt(cx, cy, cs);
        const mk = pre ? 1 : (t < E.norefund ? 1 - rw : 1);
        if (mk > 0.01) stampMark(ctx, sx, sy, 0.9 * cs, -0.14, 'NO REFUND', C.red, mk);
        if (t >= E.norefund && t < E.norefund + 0.5) impactLines(ctx, sx, sy, 1 - P(t, E.norefund, E.norefund + 0.5));
        if (!pre && t >= E.contract + 0.3 && t < E.norefund + 1.0) {                   // the stamper: in from above, hover, slam, lift away
          let ty, ta = 1;
          if (t < E.norefund - 0.15) { ty = lerp(sy - 330, sy - 210, eo(P(t, E.contract + 0.3, E.norefund - 0.3))); ta = eo(P(t, E.contract + 0.3, E.contract + 0.6)); }
          else if (t < E.norefund) ty = lerp(sy - 210, sy + 6, Math.pow(P(t, E.norefund - 0.15, E.norefund), 2));
          else { const u = eio(P(t, E.norefund + 0.12, E.norefund + 0.7)); ty = lerp(sy + 6, sy - 300, u); ta = 1 - P(t, E.norefund + 0.45, E.norefund + 0.85); }
          if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; stamper(ctx, sx, ty, 0.72 * cs, -0.14); ctx.restore(); }
        }
        ctx.restore();
      }
      ctx.restore();
    }, 0, 0.94, 1.05);
  }
  // V3 (6.75–11.95 s): "India's Consumer Protection Act calls one-sided terms an unfair contract."
  function lawCard(ctx, cx, cy, k, titleK) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate(-0.035);
    card(ctx, -410, -200, 820, 400, 30, C.card, { blur: 46, oy: 22 });
    ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 8; rr(ctx, -380, -170, 760, 340, 22); ctx.stroke();
    txt(ctx, 'CONSUMER PROTECTION ACT', 0, -82, { f: '800 42px Inter', a: 'center', c: C.cyanDark, ls: 8, maxW: 690 });
    ctx.fillStyle = C.navyFaint; ctx.fillRect(-300, -46, 600, 6);
    if (titleK > 0) {
      ctx.save(); const s = lerp(1.5, 1, eob(clamp(titleK), 1.4)); ctx.globalAlpha *= clamp(titleK * 2); ctx.scale(s, s);
      txt(ctx, 'UNFAIR', 0, 50, { f: '900 104px Inter', a: 'center', c: C.red, maxW: 700 });
      txt(ctx, 'CONTRACT', 0, 136, { f: '900 76px Inter', a: 'center', c: C.red, ls: 4, maxW: 700 });
      ctx.restore();
    } else {
      ctx.fillStyle = C.navyFaint; rr(ctx, -240, 12, 480, 44, 22); ctx.fill(); rr(ctx, -180, 86, 360, 36, 18); ctx.fill();
    }
    ctx.restore();
  }
  function lawScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.8);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      const ka = t < E.stamp - 0.1 ? 0 : clamp((t - E.stamp + 0.1) / 0.2);
      const sh = t >= E.title && t < E.title + 0.3 ? 7 * Math.sin((t - E.title) * 70) * (1 - P(t, E.title, E.title + 0.3)) : 0;
      if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; ctx.translate(sh, 0); lawCard(ctx, CX, 790, k, t >= E.title ? P(t, E.title, E.title + 0.3) : 0); ctx.restore(); }
      const bk = clamp(spring(t - (E.stamp + 0.45), 1.6, 0.6), 0, 1.06);       // the balance: level, then one-sided
      if (t >= E.stamp + 0.45) {
        const tilt = (t < E.tilt ? 0 : 0.34 * eob(P(t, E.tilt, E.tilt + 0.45), 1.6)) + wobble(t - E.tilt - 0.45, 0.04, 1.2, 3);
        scaleBalance(ctx, CX, 1170, 0.92 * bk, tilt);
      }
    }, 0, 0.94, 1.05);
  }
  // V4 (11.95–16.95 s): "Like a penalty far bigger than the gym's loss, or an unreasonable condition."
  function termsScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const slide = eio(P(t, E.cond - 0.55, E.cond - 0.15));
      const T = [[lerp(CX, CX - 205, slide), 960, E.penalty - 0.3], [CX + 205, 960, E.cond - 0.3]];
      T.forEach(([x, y, te], i) => {
        const k = clamp(spring(t - te, 1.7, 0.55), 0, 1.08);
        if (k <= 0.01) return;
        tile(ctx, x, y, 380, 560, k);
        ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
        if (i === 0) {                                                              // penalty vs loss
          ctx.fillStyle = C.navy; ctx.fillRect(-140, 200, 280, 6);
          const lossH = 46 * clamp(spring(t - E.loss, 2, 0.55), 0, 1.1);
          const penH = 380 * eob(P(t, E.penalty, E.bigger + 0.35), 1.2);
          rr(ctx, -135, 200 - lossH, 90, lossH, [14, 14, 0, 0]); ctx.fillStyle = C.cyan; ctx.fill();
          rr(ctx, 35, 200 - penH, 100, penH, [14, 14, 0, 0]); ctx.fillStyle = C.red; ctx.fill();
          txt(ctx, 'LOSS', -90, 250, { f: '800 34px Inter', a: 'center', c: C.cyanDark, ls: 1 });
          txt(ctx, 'PENALTY', 85, 250, { f: '800 32px Inter', a: 'center', c: C.red, ls: 1 });
        } else {                                                                    // an unreasonable condition
          termsSheet(ctx, 0, -250, 0.78, 0.02, { squiggle: eio(P(t, E.cond, E.cond + 0.6)), clauseRow: 5 });
        }
        ctx.restore();
        if (i === 1 && t >= E.cond + 0.3) badge(ctx, x + 140, y - 234, clamp(spring(t - E.cond - 0.3, 2, 0.5), 0, 1.1), false, 46);
      });
      if (t >= E.cond + 0.45) pill(ctx, 'ONE-SIDED', CX, PILL_Y, spring(t - E.cond - 0.45, 1.6, 0.6), { icon: 'no', c: C.red });
    }, 0, 0.94, 1.05);
  }
  // V5 (16.95–20.75 s): "A State Consumer Commission can declare such terms void."
  function voidScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6 + 0.15), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const hk = clamp(spring(t - E.comm + 0.25, 1.5, 0.6), 0, 1.05);
      if (t >= E.comm - 0.25) { halo(ctx, CX, 740, 280, 0.45 * Math.min(1, hk)); courtHouse(ctx, CX, lerp(880, 850, Math.min(1, hk)), 0.56 * hk); }
      const ck = clamp(spring(t - E.v5 - 0.05, 1.6, 0.6), 0, 1.05);
      const cx = CX, cy = 1150, cs = 0.9 * ck;
      gymCard(ctx, cx, cy, cs, CROT);
      const [sx, sy] = stampAt(cx, cy, cs);
      const hit = t >= E.void;
      stampMark(ctx, sx, sy, 0.9 * cs, -0.14, 'NO REFUND', C.red, ck * (hit ? 1 - 0.45 * P(t, E.void, E.void + 0.3) : 1));
      if (hit) {                                                                    // struck through, and VOID on top
        const sk = eio(P(t, E.void, E.void + 0.22));
        ctx.save(); ctx.strokeStyle = C.navy; ctx.lineWidth = 16; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sx - 300 * cs, sy + 30); ctx.lineTo(lerp(sx - 300 * cs, sx + 300 * cs, sk), lerp(sy + 30, sy - 60, sk)); ctx.stroke(); ctx.restore();
        const vk = clamp(spring(t - E.void, 2.2, 0.5), 0, 1.15);
        stampMark(ctx, cx + 30, cy - 40, 1.05 * lerp(1.4, 1, Math.min(1, vk)), 0.1, 'VOID', C.navy, Math.min(1, vk * 3), 'rgba(255,253,248,0.9)');
        if (t < E.void + 0.5) { const r = P(t, E.void, E.void + 0.5); ctx.beginPath(); ctx.arc(cx + 30, cy - 40, 150 + 230 * r, 0, Math.PI * 2); ctx.strokeStyle = `rgba(18,170,211,${0.8 * (1 - r)})`; ctx.lineWidth = 14; ctx.stroke(); }
      }
      if (t >= E.declare - 0.1 && t < E.void + 0.8) {                               // the stamper swings in from the right, then strikes
        let tx, ty, tr, ta = 1;
        if (!hit) {
          const u = eo(P(t, E.declare - 0.1, E.void - 0.25));
          tx = lerp(cx + 600, cx + 30, u); ty = lerp(cy - 40, cy - 190, u); tr = lerp(0.6, 0.1, u);
          if (t > E.void - 0.15) ty += 150 * Math.pow(P(t, E.void - 0.15, E.void), 2);
        } else { tx = cx + 30; tr = 0.1; ty = lerp(cy - 40, cy - 260, eio(P(t, E.void + 0.12, E.void + 0.6))); ta = 1 - P(t, E.void + 0.4, E.void + 0.8); }
        if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; stamper(ctx, tx, ty, 0.62, tr, C.navy); ctx.restore(); }
      }
      if (t >= E.void + 0.1) pill(ctx, 'NULL AND VOID', CX, PILL_Y + 20, spring(t - E.void - 0.1, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V6 (20.75–26.75 s): "So before you pay, ask for the full terms in writing, and keep every receipt."
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v9 + 0.3), () => {
      spotlight(ctx, CX, 1000, 760, 0.7);
      // the phone: PAY ₹18,000 ... the finger holds off; then the camera photographs the terms
      const pk = clamp(spring(t - E.v6 - 0.05, 1.6, 0.6), 0, 1.05);
      const shift = eio(P(t, E.ask - 0.1, E.ask + 0.45));
      const px = lerp(CX, CX + 215, shift), py = lerp(1080, 1150, shift), ps = lerp(0.78, 0.56, shift);
      const cam = t >= E.writing - 0.4 ? eio(P(t, E.writing - 0.4, E.writing - 0.1)) : 0;
      phoneScreen(ctx, px, py, ps * pk, cam);
      if (t >= E.pay - 0.6 && t < E.ask + 0.5) {                                    // the finger hovers over PAY... and backs off
        const inK = eio(P(t, E.pay - 0.6, E.pay - 0.05)), back = eio(P(t, E.ask - 0.25, E.ask + 0.4));
        const bx = px, by = py + 170 * ps;
        const tip = L2([CX + 560, 2300], [bx + 20, by + 40], inK * (1 - back));
        if (t >= E.pay && t < E.ask) {
          const rk = Math.min(1, (t - E.pay) * 5) * (1 - P(t, E.ask - 0.25, E.ask));
          ctx.save(); ctx.globalAlpha *= rk; ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(bx, by, 150 * ps / 0.78, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
        pointer(ctx, tip[0], tip[1], 0.95, -0.45);
      }
      if (t >= E.writing - 0.05 && t < E.writing + 0.45) {                         // the shutter flash, on the phone
        const f = 1 - P(t, E.writing - 0.05, E.writing + 0.45);
        const g = ctx.createRadialGradient(px, py, 20, px, py, 420); g.addColorStop(0, `rgba(255,255,255,${0.85 * f})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.fillRect(px - 440, py - 440, 880, 880);
      }
      // the full terms: slide in on "ask"; ✓ once photographed
      if (t >= E.ask - 0.15) {
        const sk = clamp(spring(t - E.ask + 0.15, 1.6, 0.6), 0, 1.05);
        const tx = lerp(-260, CX - 175, Math.min(sk, 1));
        termsSheet(ctx, tx, 690, 0.92, -0.04, { mark: t >= E.writing ? eio(P(t, E.writing, E.writing + 0.4)) : 0, markCol: 'rgba(180,227,241,0.9)', clauseCol: 'rgba(2,25,59,0.45)' });
        if (t >= E.writing + 0.15) badge(ctx, tx + 175, 700, clamp(spring(t - E.writing - 0.15, 2, 0.5), 0, 1.1), true, 50);
      }
      // the receipt: slides up on "keep"; ✓ on "receipt"
      if (t >= E.keep - 0.1) {
        const rk = clamp(spring(t - E.keep + 0.1, 1.6, 0.6), 0, 1.05);
        const rx = CX - 120, ry = lerp(1950, 1110, Math.min(rk, 1));
        receiptSlip(ctx, rx, ry, 0.8, 0.07);
        if (t >= E.receipt) badge(ctx, rx + 120, ry + 10, clamp(spring(t - E.receipt, 2, 0.5), 0, 1.1), true, 50);
      }
    }, 0, 0.94, 1.05);
  }
  function phoneScreen(ctx, x, y, s, cam) {                               // the buyer's phone: PAY ₹18,000, then the camera viewfinder
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -250, -480, 500, 960, 72, C.navy, { blur: 60, oy: 26, shadow: 'rgba(2,25,59,0.34)' });
    ctx.save(); rr(ctx, -228, -458, 456, 916, 54); ctx.clip();
    ctx.fillStyle = '#FFFDF8'; ctx.fillRect(-228, -458, 456, 916);
    if (cam < 1) {
      ctx.save(); ctx.globalAlpha *= 1 - cam;
      gymCard(ctx, 0, -150, 0.62, 0);
      rr(ctx, -180, 120, 360, 110, 55); ctx.fillStyle = C.cyan; ctx.fill();
      txt(ctx, 'PAY ₹18,000', 0, 191, { f: '900 48px Inter', a: 'center', c: C.navy, maxW: 310 });
      ctx.restore();
    }
    if (cam > 0) {
      ctx.save(); ctx.globalAlpha *= cam;
      ctx.fillStyle = '#26313F'; ctx.fillRect(-228, -458, 456, 916);
      termsSheet(ctx, 0, -340, 0.9, -0.04, { clauseCol: 'rgba(2,25,59,0.45)' });
      ctx.strokeStyle = '#FFF8EE'; ctx.lineWidth = 6;
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.beginPath(); ctx.moveTo(sx * 196, sy * 290 - sy * 50); ctx.lineTo(sx * 196, sy * 290); ctx.lineTo(sx * 196 - sx * 50, sy * 290); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(0, 380, 50, 0, Math.PI * 2); ctx.fillStyle = '#FFF8EE'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 380, 38, 0, Math.PI * 2); ctx.strokeStyle = '#26313F'; ctx.lineWidth = 5; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    rr(ctx, -62, -446, 124, 28, 14); ctx.fillStyle = C.navy; ctx.fill();
    ctx.restore();
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    lawScene(ctx, t); termsScene(ctx, t); voidScene(ctx, t); payoffScene(ctx, t);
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
