/* Courtlens · "Is this legal in India?" · Episode 37 (English, english-37, batch 37): your free trial became a paid plan
 * and the cancel option is buried five screens deep — is that allowed? Replaces a repeat of episode 05 (a donation
 * added to the basket by default = basket sneaking); see notes/LEGAL-SOURCES.md.
 *   CCPA, Guidelines for Prevention and Regulation of Dark Patterns, 2023 (30 Nov 2023, CPA 2019 s.18):
 *   cl.4: "No person, including any platform, shall engage in any dark pattern practice."
 *   cl.5: engaging in any practice specified in Annexure 1 = engaging in a dark pattern practice.
 *   Annexure 1(5) "Subscription trap": (i) making cancellation of a paid subscription impossible or a complex and
 *     lengthy process; (ii) hiding the cancellation option; (iii) forcing a user to provide payment details or
 *     authorization for auto debits for availing a free subscription; (iv) ambiguous, latent, confusing, cumbersome
 *     cancellation instructions.
 *   RBI, Digital Payments – E-mandate Framework, 2026 (RBI/DPSS/2026-27/396, 21 Apr 2026; cards / PPI / UPI):
 *   para 6(a) pre-transaction notification at least 24 hours prior to the debit; 6(c) facility to opt out of any
 *     particular transaction or the e-mandate; 4(b) withdraw the e-mandate at any point of time.
 * Built on the english-36 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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

  let VAR = 'A';                                                      // frame-zero candidate (A, the winner = a phone with a giant KEEP PLAN button and a magnified tiny "cancel"; B = a snapping mousetrap with a card on the plate and a FREE TRIAL bait)
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }

  // ---------- props ----------
  const PH = { w: 500, h: 960 };                                       // phone body at s = 1 (screen 456 x 916)
  function phone(ctx, x, y, s, drawScreen, o = {}) {                   // a phone, centre (x, y); drawScreen(ctx) in screen-local coords (centre 0, 0)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    card(ctx, -PH.w / 2, -PH.h / 2, PH.w, PH.h, 72, C.navy, { blur: 60, oy: 26, shadow: 'rgba(2,25,59,0.32)' });
    rr(ctx, -228, -458, 456, 916, 54); ctx.fillStyle = '#FFFDF8'; ctx.fill();
    ctx.save(); rr(ctx, -228, -458, 456, 916, 54); ctx.clip(); drawScreen(ctx); ctx.restore();
    rr(ctx, -62, -446, 124, 28, 14); ctx.fillStyle = C.navy; ctx.fill();                                  // camera notch
    ctx.restore();
  }
  function bigButton(ctx, x, y, w, h, label, col, glow, tc) {
    ctx.save();
    if (glow > 0) { ctx.shadowColor = `rgba(18,170,211,${0.75 * glow})`; ctx.shadowBlur = 70 * glow; }
    rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = col; ctx.fill(); ctx.restore();
    txt(ctx, label, x, y + h * 0.17, { f: '900 54px Inter', a: 'center', c: tc || C.navy, ls: 2, maxW: w - 50 });
  }
  function tinyCancel(ctx, x, y, a = 1) { txt(ctx, 'cancel', x, y, { f: '600 21px Inter', a: 'center', c: `rgba(2,25,59,${0.3 * a})` }); }
  function screenTrial(ctx, pulse = 0) {                               // "7 DAYS FREE" + fine print + START
    rr(ctx, -120, -330, 240, 64, 32); ctx.fillStyle = C.cyanTint; ctx.fill();
    txt(ctx, 'FREE TRIAL', 0, -286, { f: '900 32px Inter', a: 'center', c: C.cyanDark, ls: 4 });
    ctx.save(); ctx.scale(1 + 0.06 * pulse, 1 + 0.06 * pulse);
    txt(ctx, '7 DAYS', 0, -110, { f: '900 120px Inter', a: 'center', c: C.navy });
    txt(ctx, 'FREE', 0, 20, { f: '900 120px Inter', a: 'center', c: C.cyan });
    ctx.restore();
    txt(ctx, 'then ₹499/month', 0, 92, { f: '600 24px Inter', a: 'center', c: 'rgba(2,25,59,0.4)' });
    bigButton(ctx, 0, 250, 360, 120, 'START', C.cyan, 0.4);
  }
  function screenPaid(ctx, glow = 0.8, banner = 1) {                   // "₹499 /month" + a giant KEEP PLAN + a tiny "cancel"
    if (banner > 0) {
      ctx.save(); ctx.globalAlpha *= banner; ctx.translate(0, (1 - banner) * -80);
      rr(ctx, -200, -396, 400, 84, 24); ctx.fillStyle = C.red; ctx.fill();
      txt(ctx, '₹499 DEBITED', 0, -340, { f: '900 36px Inter', a: 'center', c: '#FFF8EE', ls: 2 });
      ctx.restore();
    }
    txt(ctx, '₹499', 0, -96, { f: '900 150px Inter', a: 'center', c: C.navy });
    txt(ctx, '/ month', 0, -22, { f: '700 40px Inter', a: 'center', c: C.navySoft });
    bigButton(ctx, 0, 170, 380, 140, 'KEEP PLAN', C.cyan, glow);
    tinyCancel(ctx, 0, 412);
  }
  function creditCard(ctx, x, y, s, rot, o = {}) {                    // a bank card, centre (x, y); 300 x 190 at s = 1
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    card(ctx, -150, -95, 300, 190, 22, o.col || '#1C3D74', { blur: 24, oy: 10, shadow: 'rgba(2,25,59,0.35)' });
    const g = ctx.createLinearGradient(-150, -95, 150, 95); g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    rr(ctx, -150, -95, 300, 190, 22); ctx.fillStyle = g; ctx.fill();
    rr(ctx, -112, -42, 58, 44, 8); ctx.fillStyle = C.gold; ctx.fill();
    ctx.strokeStyle = 'rgba(2,25,59,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-112, -20); ctx.lineTo(-54, -20); ctx.moveTo(-83, -42); ctx.lineTo(-83, 2); ctx.stroke();
    txt(ctx, '•••• 4821', -112, 52, { f: '800 30px Inter', c: 'rgba(255,248,238,0.92)', ls: 3 });
    ctx.restore();
  }
  // a spring snap trap seen from the front and slightly above; theta = bar angle (PI = cocked, lying left; 0 = snapped, lying right)
  function mousetrap(ctx, x, y, s, theta, o = {}) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    floorShadow(ctx, 0, 132, 420, 1);
    // wooden base: top face + front edge
    rr(ctx, -360, 70, 720, 56, [0, 0, 22, 22]); ctx.fillStyle = '#A86A33'; ctx.fill();
    rr(ctx, -360, -110, 720, 200, 26); ctx.fillStyle = '#D9A066'; ctx.fill();
    ctx.strokeStyle = 'rgba(150,92,40,0.35)'; ctx.lineWidth = 4;
    for (const [yy, a, b] of [[-70, -330, -40], [-30, -120, 300], [14, -320, 80], [54, -200, 330]]) { ctx.beginPath(); ctx.moveTo(a, yy); ctx.bezierCurveTo(a + 90, yy - 8, b - 90, yy + 8, b, yy); ctx.stroke(); }
    // trigger plate and bait (right)
    rr(ctx, 130, -40, 170, 92, 14); ctx.fillStyle = '#C9CED8'; ctx.fill(); ctx.strokeStyle = '#8A94A6'; ctx.lineWidth = 4; ctx.stroke();
    if (o.bait !== 0) {                                                // a cheese wedge with a FREE TRIAL tag on a string
      ctx.save(); ctx.globalAlpha *= (o.bait ?? 1);
      poly(ctx, [[160, 10], [290, 10], [290, -56]]); ctx.fillStyle = '#F4C542'; ctx.fill();
      ctx.fillStyle = '#E0A92A'; for (const [cx, cy, r] of [[248, -14, 9], [272, -30, 6], [226, 2, 6]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); }
      const tg = o.tag ?? 1;
      ctx.strokeStyle = C.navySoft; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(262, -40); ctx.quadraticCurveTo(250, -130, 170, -196); ctx.stroke();
      ctx.save(); ctx.translate(170, -236); ctx.rotate(-0.08 + (o.tagSwing || 0)); ctx.scale(tg, tg);
      if (o.tagGlow) { ctx.shadowColor = `rgba(18,170,211,${0.8 * o.tagGlow})`; ctx.shadowBlur = 50 * o.tagGlow; }
      rr(ctx, -150, -54, 300, 108, 26); ctx.fillStyle = C.cyan; ctx.fill(); ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(-118, 0, 10, 0, Math.PI * 2); ctx.fillStyle = '#FFFDF8'; ctx.fill();
      txt(ctx, 'FREE', 14, -6, { f: '900 44px Inter', a: 'center', c: C.navy, ls: 2 });
      txt(ctx, 'TRIAL', 14, 38, { f: '900 36px Inter', a: 'center', c: C.navy, ls: 4 });
      ctx.restore();
      ctx.restore();
    }
    // the card on the plate (drawn under the bar)
    if (o.card) creditCard(ctx, o.card.x, o.card.y, o.card.s ?? 0.9, o.card.rot ?? -0.06);
    // spring coil along the pivot line
    for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(-60 + i * 20, -12, 14, 40, 0, 0, Math.PI * 2); ctx.strokeStyle = '#7C8698'; ctx.lineWidth = 7; ctx.stroke(); }
    // the kill bar: a U from the pivot line (x = 0), swinging over the base
    const L = 330, dx = L * Math.cos(theta), lift = L * Math.sin(theta) * 0.95;
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -84); ctx.lineTo(dx, -84 - lift); ctx.lineTo(dx, 84 - lift * 0.55 - 30); ctx.lineTo(0, 54);
    ctx.strokeStyle = 'rgba(2,25,59,0.25)'; ctx.lineWidth = 26; ctx.stroke();
    ctx.strokeStyle = '#B9C1CE'; ctx.lineWidth = 18; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; ctx.stroke();
    ctx.restore();
    rr(ctx, -16, -100, 32, 170, 12); ctx.fillStyle = '#8A94A6'; ctx.fill();                                   // staple
    ctx.restore();
  }
  function magnifier(ctx, x, y, s, inner) {                            // lens centre (x, y), r 130 at s = 1; inner(ctx) draws the enlarged content at (0, 0)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.translate(92, 92); ctx.rotate(-Math.PI / 4);
    rr(ctx, -26, 20, 52, 190, 24); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    ctx.beginPath(); ctx.arc(0, 0, 130, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,253,248,0.96)'; ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 124, 0, Math.PI * 2); ctx.clip(); inner(ctx);
    const g = ctx.createLinearGradient(-130, -130, 130, 130); g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(0.5, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(-130, -130, 260, 260); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 130, 0, Math.PI * 2); ctx.strokeStyle = C.navy; ctx.lineWidth = 18; ctx.stroke();
    ctx.restore();
  }
  const lensCancel = c => txt(c, 'cancel', 0, 20, { f: '700 64px Inter', a: 'center', c: C.red });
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
  function miniScreen(ctx, x, y, s, n, o = {}) {                        // one menu screen of the cancel hunt; 360 x 470 at s = 1; n = its number
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    card(ctx, -180, -235, 360, 470, 34, '#FFFDF8', { blur: 34, oy: 14, stroke: C.navy, lw: 6 });
    ctx.fillStyle = C.navyFaint;
    for (let i = 0; i < 4; i++) { rr(ctx, -130, -100 + i * 74, i % 2 ? 200 : 260, 36, 18); ctx.fill(); }
    ctx.save(); ctx.translate(-118, -170);
    ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fillStyle = n === 5 ? C.red : C.cyan; ctx.fill();
    txt(ctx, String(n), 0, 17, { f: '900 48px Inter', a: 'center', c: n === 5 ? '#FFF8EE' : C.navy });
    ctx.restore();
    rr(ctx, -10, -192, 150, 40, 20); ctx.fillStyle = C.navyFaint; ctx.fill();
    if (o.cancel) tinyCancel(ctx, 96, 206, o.cancel);
    ctx.restore();
  }
  function tile(ctx, x, y, w, h, k) {                                  // a rounded tile for one banned tactic
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    card(ctx, -w / 2, -h / 2, w, h, 34, C.card, { blur: 34, oy: 14 });
    ctx.restore();
  }
  function mazeIcon(ctx, x, y, s, prog) {                              // a 5 x 5 maze; prog 0..1 draws the long way through
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const c = 44, o = -110;
    ctx.strokeStyle = C.navy; ctx.lineWidth = 10; ctx.lineCap = 'round';
    const segs = [[0, 0, 5, 0], [0, 0, 0, 5], [5, 0, 5, 4], [0, 5, 5, 5], [1, 1, 4, 1], [1, 1, 1, 4], [2, 2, 2, 5], [3, 1, 3, 4], [4, 2, 4, 5], [1, 4, 2, 4]];
    ctx.beginPath(); for (const [a, b, cc, d] of segs) { ctx.moveTo(o + a * c, o + b * c); ctx.lineTo(o + cc * c, o + d * c); } ctx.stroke();
    const path = [[0.5, 0.5], [4.5, 0.5], [4.5, 4.5], [3.5, 4.5], [3.5, 1.5], [2.5, 1.5], [2.5, 4.5], [1.5, 4.5], [1.5, 1.5]].map(([a, b]) => [o + a * c, o + b * c]);
    if (prog > 0) {
      const n = path.length - 1, f = prog * n;
      ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]);
      for (let i = 1; i <= n; i++) { const k = clamp(f - (i - 1)); if (k <= 0) break; ctx.lineTo(lerp(path[i - 1][0], path[i][0], k), lerp(path[i - 1][1], path[i][1], k)); }
      ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.setLineDash([2, 16]); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.restore();
  }
  function hiddenCancel(ctx, x, y, s, k) {                              // a mini screen: a big KEEP button and a faded, crossed-eye "cancel"
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    bigButton(ctx, 0, -40, 230, 96, 'KEEP', C.cyan, 0.5);
    tinyCancel(ctx, 0, 70, 1.6);
    if (k > 0) {                                                       // an eye with a slash
      ctx.save(); ctx.translate(0, 120); ctx.globalAlpha *= k;
      ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(0, -42, 50, 0); ctx.quadraticCurveTo(0, 42, -50, 0); ctx.strokeStyle = C.navy; ctx.lineWidth = 7; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-46, 34); ctx.lineTo(46, -34); ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  function giftBox(ctx, x, y, s) {                                     // a "FREE" gift box with a card slot on top
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -120, -50, 240, 170, 16, C.cyan, { blur: 24, oy: 10 });
    rr(ctx, -136, -86, 272, 52, 12); ctx.fillStyle = C.cyanDark; ctx.fill();
    ctx.fillStyle = C.gold; ctx.fillRect(-18, -86, 36, 206);
    txt(ctx, 'FREE', 0, 74, { f: '900 56px Inter', a: 'center', c: C.navy, ls: 2 });
    rr(ctx, -80, -66, 160, 14, 7); ctx.fillStyle = C.navy; ctx.fill();                                     // the card slot
    ctx.restore();
  }
  function upiBadge(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -130, -78, 260, 156, 28, C.card, { blur: 26, oy: 10, stroke: C.navy, lw: 5 });
    txt(ctx, 'UPI', 0, 30, { f: '900 84px Inter', a: 'center', c: C.navy, ls: 4 });
    ctx.restore();
  }
  function autopayIcon(ctx, x, y, s, spin) {                           // two chasing arrows: a recurring payment
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(spin || 0);
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (const a0 of [0, Math.PI]) {
      ctx.beginPath(); ctx.arc(0, 0, 56, a0 + 0.35, a0 + Math.PI - 0.35); ctx.stroke();
      const ex = 56 * Math.cos(a0 + Math.PI - 0.35), ey = 56 * Math.sin(a0 + Math.PI - 0.35), ang = a0 + Math.PI - 0.35 + Math.PI / 2;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(ang); poly(ctx, [[18, 0], [-14, -16], [-14, 16]]); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore();
    }
    ctx.rotate(-(spin || 0));                                          // the ₹ stays upright while the arrows turn
    txt(ctx, '₹', 0, 22, { f: '900 60px Inter', a: 'center', c: C.navy });
    ctx.restore();
  }
  function alertCard(ctx, x, y, s, o = {}) {                           // the bank's pre-debit alert; 640 x 380 at s = 1; o.opted 0..1 flips the button
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -320, -190, 640, 380, 36, C.card, { blur: 46, oy: 20, stroke: C.navyFaint, lw: 3 });
    rr(ctx, -320, -190, 640, 84, [36, 36, 0, 0]); ctx.fillStyle = C.navy; ctx.fill();
    ctx.save(); ctx.translate(-262, -148);                             // a bell
    ctx.beginPath(); ctx.moveTo(-20, 14); ctx.quadraticCurveTo(-20, -22, 0, -24); ctx.quadraticCurveTo(20, -22, 20, 14); ctx.lineTo(26, 20); ctx.lineTo(-26, 20); ctx.closePath(); ctx.fillStyle = C.gold; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 26, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    txt(ctx, 'AUTOPAY ALERT', -214, -133, { f: '900 38px Inter', c: '#FFF8EE', ls: 5 });
    const op = o.opted || 0;
    txt(ctx, '₹499', -270, 10, { f: '900 104px Inter', c: op > 0.5 ? 'rgba(2,25,59,0.35)' : C.navy });
    if (op > 0.5) { ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-276, -24); ctx.lineTo(-276 + 262 * eo(P(op, 0.5, 1)), -24); ctx.stroke(); }
    txt(ctx, 'debit in 24 hrs', -268, 70, { f: '700 38px Inter', c: C.navySoft });
    const bx = 160, by = 110, glow = o.glow || 0;
    ctx.save();
    if (glow > 0) { ctx.shadowColor = `rgba(18,170,211,${0.9 * glow})`; ctx.shadowBlur = 60 * glow; }
    rr(ctx, bx - 140, by - 48, 280, 96, 48); ctx.fillStyle = op > 0.5 ? C.cyan : C.red; ctx.fill(); ctx.restore();
    if (op > 0.5) { check(ctx, bx - 92, by + 2, 1.8, C.navy, 6); txt(ctx, 'OPTED', bx + 22, by + 16, { f: '900 42px Inter', a: 'center', c: C.navy, ls: 2 }); }
    else txt(ctx, 'OPT OUT', bx, by + 15, { f: '900 44px Inter', a: 'center', c: '#FFF8EE', ls: 2 });
    ctx.restore();
  }
  function clock24(ctx, x, y, s, sweep) {                              // a 24-hour ring badge; sweep 0..1 fills the ring
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -110, -110, 220, 220, 110, C.card, { blur: 30, oy: 12 });
    ctx.beginPath(); ctx.arc(0, 0, 86, 0, Math.PI * 2); ctx.strokeStyle = C.cyanTint; ctx.lineWidth = 20; ctx.stroke();
    if (sweep > 0) { ctx.beginPath(); ctx.arc(0, 0, 86, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sweep); ctx.strokeStyle = C.cyan; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.stroke(); }
    txt(ctx, '24', 0, 16, { f: '900 76px Inter', a: 'center', c: C.navy });
    txt(ctx, 'HRS', 0, 56, { f: '900 26px Inter', a: 'center', c: C.cyanDark, ls: 4 });
    ctx.restore();
  }
  // ---------- scenes ----------
  const HUNT = [0, 1, 2, 3, 4].map(i => [CX - 170 + i * 85, 800 + i * 130, 1 - i * 0.05]);   // the five menu screens of the cancel hunt
  const CANCEL_AT = [HUNT[4][0] + 96 * HUNT[4][2], HUNT[4][1] + 206 * HUNT[4][2]];             // the tiny "cancel" on screen 5
  const TRAP = [CX - 30, 1190, 1.28], PHONE = [CX, 1124, 0.86];
  const A_CANCEL = [PHONE[0], PHONE[1] + 412 * PHONE[2]];                                  // the tiny "cancel" on the frame-zero phone
  function huntTimes() { return [E.s1, E.s2, E.s3, E.s4, E.s5]; }
  // V1/V2: frame zero (A: the phone; B: the trap); then free trial → paid → five screens deep → the magnified tiny cancel
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.04 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1);
    const rw = P(t, E.v2c, E.v2c + 0.4);
    const shake = t >= E.paid && t < E.paid + 0.35 ? 10 * Math.sin((t - E.paid) * 70) * (1 - P(t, E.paid, E.paid + 0.35)) : 0;
    const huntA = 1 - eio(P(t, E.cancel - 0.1, E.cancel + 0.35));                     // the opening object leaves as the hunt starts
    if (t >= E.paid && t < E.paid + 0.7) {                                            // a red flash on "paid"
      const fk = 1 - P(t, E.paid, E.paid + 0.7);
      const g = ctx.createRadialGradient(CX, 1050, 40, CX, 1050, 640); g.addColorStop(0, `rgba(181,67,47,${0.42 * fk})`); g.addColorStop(1, 'rgba(181,67,47,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1500);
    }
    ctx.save(); ctx.translate(shake, 0);
    if (VAR === 'B') {
      if (huntA > 0) {
        ctx.save(); ctx.globalAlpha *= huntA; ctx.translate(0, (1 - huntA) * 160);
        let theta = Math.PI * 0.6, cx = 215, cy = -24, ca = 1, tagGlow = 0.35, tagS = 1;
        if (t >= E.v2c) {
          theta = lerp(Math.PI * 0.6, Math.PI, eio(rw));
          if (t < E.trial) { cy -= 620 * eio(rw); cx += 260 * eio(rw); ca = 1 - rw; tagS = 1 - 0.12 * rw; }
          else { const d = clamp(spring(t - E.trial, 1.6, 0.6), 0, 1.06); cy = lerp(-644, -24, d); cx = lerp(475, 215, d); tagS = lerp(0.88, 1, eo(P(t, E.trial, E.trial + 0.3))); tagGlow = 0.35 + 0.65 * (1 - P(t, E.trial + 0.2, E.trial + 1.0)); }
          if (t >= E.paid) { const k = eio(P(t, E.paid, E.paid + 0.12)); theta = lerp(Math.PI, 0, k) + (k >= 1 ? wobble(t - E.paid - 0.12, 0.12, 3.2, 5) : 0); }
        }
        const bait = t >= E.paid ? 1 - P(t, E.paid, E.paid + 0.3) : 1;
        const danger = t < E.v2c ? 1 : (t < E.paid ? 1 - rw : 0);
        if (danger > 0) {                                                             // frame zero: a red glow and speed lines on the snapping bar
          const g = ctx.createRadialGradient(TRAP[0], TRAP[1] - 120, 40, TRAP[0], TRAP[1] - 120, 560); g.addColorStop(0, `rgba(181,67,47,${0.3 * danger})`); g.addColorStop(1, 'rgba(181,67,47,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1200);
          ctx.save(); ctx.translate(TRAP[0], TRAP[1]); ctx.scale(TRAP[2], TRAP[2]); ctx.strokeStyle = `rgba(2,25,59,${0.35 * danger})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
          for (let i = 0; i < 3; i++) { const a0 = Math.PI * (0.66 + i * 0.07), r = 300 + i * 26; ctx.beginPath(); ctx.arc(0, -10, r, -a0 - 0.32, -a0 + 0.02); ctx.stroke(); }
          ctx.restore();
        }
        mousetrap(ctx, TRAP[0], TRAP[1], TRAP[2], theta, { card: ca > 0 ? { x: cx, y: cy, s: 0.9, rot: -0.06 } : null, bait: 1, tag: tagS * bait, tagGlow });
        if (t >= E.paid) {                                                            // the price tag that replaces FREE TRIAL
          const pk = clamp(spring(t - E.paid - 0.05, 1.8, 0.5), 0, 1.1);
          ctx.save(); ctx.translate(TRAP[0] + 170 * TRAP[2], TRAP[1] - 250 * TRAP[2]); ctx.rotate(-0.08); ctx.scale(pk * 1.1, pk * 1.1);
          ctx.save(); ctx.shadowColor = 'rgba(181,67,47,0.55)'; ctx.shadowBlur = 40;
          rr(ctx, -170, -62, 340, 124, 28); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
          txt(ctx, '₹499/MO', 0, 22, { f: '900 64px Inter', a: 'center', c: '#FFF8EE', ls: 1, maxW: 300 });
          ctx.restore();
        }
        ctx.restore();
      }
    } else {
      if (huntA > 0) {
        ctx.save(); ctx.globalAlpha *= huntA; ctx.translate(0, (1 - huntA) * 160);
        // screen state: frame zero = paid; rewind flips to the trial; "paid" flips back
        let flip = 1, mode = 'paid', banner = 0, glow = 0.85, pulse = 0;
        if (t >= E.v2c) {
          if (t < E.paid) { flip = Math.abs(Math.cos(Math.PI * rw)); mode = rw < 0.5 ? 'paid' : 'trial'; pulse = t >= E.trial ? 1 - P(t, E.trial, E.trial + 0.5) : 0; }
          else { const k = P(t, E.paid - 0.05, E.paid + 0.25); flip = Math.abs(Math.cos(Math.PI * k)); mode = k < 0.5 ? 'trial' : 'paid'; banner = eo(P(t, E.paid + 0.1, E.paid + 0.4)); glow = 0.6; }
        }
        phone(ctx, PHONE[0], PHONE[1], PHONE[2], c => { c.save(); c.scale(Math.max(flip, 0.02), 1); if (mode === 'trial') screenTrial(c, pulse); else screenPaid(c, glow, banner); c.restore(); });
        // the magnifier on the tiny cancel (frame zero), away on the rewind
        const mk = t < E.v2c ? 1 : 1 - eio(rw);
        if (mk > 0) { const p = L2([A_CANCEL[0] + 520, A_CANCEL[1] + 420], [A_CANCEL[0] + 20, A_CANCEL[1] - 6], mk); ctx.save(); ctx.globalAlpha *= clamp(mk * 1.4); magnifier(ctx, p[0], p[1], 1.0, lensCancel); ctx.restore(); }
        ctx.restore();
      }
    }
    // the cancel hunt: five menu screens, each tapped, one level deeper
    const ht = huntTimes();
    HUNT.forEach(([x, y, s], i) => {
      const k = clamp(spring(t - ht[i], 1.8, 0.6), 0, 1.08);
      if (k > 0.01) miniScreen(ctx, x, y, s * k, i + 1, { rot: (i % 2 ? 0.03 : -0.03), cancel: i === 4 ? 1 : 0 });
    });
    if (t >= E.cancel - 0.2 && t < E.deep + 0.4) {                                    // the finger hops from screen to screen
      let p = [CX + 420, 1700], press = 0;
      const tg = HUNT.map(([x, y, s]) => [x + 40 * s, y - 20 * s]);
      if (t < ht[0]) p = L2([CX + 420, 1760], tg[0], eio(P(t, E.cancel - 0.2, ht[0])));
      else {
        let i = 0; while (i < 4 && t >= ht[i + 1] - 0.22) i++;
        p = i < 4 && t >= ht[i + 1] - 0.22 ? tg[i + 1] : tg[i];
        if (i < 4) p = L2(tg[i], tg[i + 1], eio(P(t, ht[i + 1] - 0.22, ht[i + 1])));
        press = 1 - P(t, ht[i], ht[i] + 0.3);
      }
      const pa = 1 - P(t, E.deep, E.deep + 0.35);
      ctx.save(); ctx.globalAlpha *= pa; pointer(ctx, p[0], p[1], 0.8, -0.3, press > 0 && press < 1 ? 1 - press : 0); ctx.restore();
    }
    if (t >= E.deep) {                                                                // the magnifier finds the tiny cancel
      const mk = clamp(spring(t - E.deep, 1.6, 0.6), 0, 1.06);
      const p = L2([CANCEL_AT[0] + 400, CANCEL_AT[1] + 300], [CANCEL_AT[0], CANCEL_AT[1] - 8], Math.min(mk, 1));
      magnifier(ctx, p[0], p[1], 0.86, lensCancel);
    }
    ctx.restore();
    ctx.restore();
  }
  // V3: "India's dark-pattern guidelines call it a subscription trap."
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6);
      ctx.save(); ctx.translate(CX, 860); ctx.scale(k, k); ctx.rotate(-0.04);
      card(ctx, -400, -150, 800, 300, 28, C.card, { blur: 46, oy: 22 });
      ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 8; rr(ctx, -370, -120, 740, 240, 20); ctx.stroke();
      txt(ctx, 'DARK PATTERN GUIDELINES', 0, -34, { f: '800 40px Inter', a: 'center', c: C.cyanDark, ls: 8, maxW: 690 });
      if (t >= E.title) {
        const tk = eob(P(t, E.title, E.title + 0.3), 1.4);
        ctx.save(); ctx.translate(0, 56); ctx.scale(lerp(1.5, 1, tk), lerp(1.5, 1, tk)); ctx.globalAlpha *= clamp((t - E.title) * 6);
        txt(ctx, 'SUBSCRIPTION TRAP', 0, 26, { f: '900 80px Inter', a: 'center', c: C.red, ls: 1, maxW: 700 });
        ctx.restore();
      }
      ctx.restore(); ctx.restore();
      if (t >= E.title) {                                                             // a small trap snaps on "trap"
        const mk = clamp(spring(t - E.title, 1.6, 0.6), 0, 1.06);
        const sk = eio(P(t, E.snap, E.snap + 0.12));
        const theta = lerp(Math.PI, 0, sk) + (sk >= 1 ? wobble(t - E.snap - 0.12, 0.12, 3.2, 5) : 0);
        const sh = t >= E.snap && t < E.snap + 0.3 ? 8 * Math.sin((t - E.snap) * 70) * (1 - P(t, E.snap, E.snap + 0.3)) : 0;
        if (t >= E.snap && t < E.snap + 0.6) {
          const fk = 1 - P(t, E.snap, E.snap + 0.6);
          const g = ctx.createRadialGradient(CX, 1300, 30, CX, 1300, 420); g.addColorStop(0, `rgba(181,67,47,${0.4 * fk})`); g.addColorStop(1, 'rgba(181,67,47,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 900, W, 800);
        }
        mousetrap(ctx, CX - 20 + sh, 1310, 0.82 * mk, theta, { card: { x: 215, y: -24, s: 0.9, rot: -0.06 }, bait: 1, tag: 1, tagGlow: 0.3 });
      }
    });
  }
  // V4/V5: "Hiding cancel, or making it complex and lengthy, is banned. Even forcing card details for free trials is banned."
  function bannedScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v6), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const T = [[CX - 205, 780, 390, 360, E.hide], [CX + 205, 780, 390, 360, E.maze], [CX, 1150, 440, 330, E.cardT]];
      T.forEach(([x, y, w, h, te], i) => {
        const k = clamp(spring(t - te, 1.7, 0.55), 0, 1.08);
        if (k <= 0.01) return;
        tile(ctx, x, y, w, h, k);
        ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
        if (i === 0) hiddenCancel(ctx, 0, -14, 1.38, eo(P(t, te + 0.3, te + 0.6)));
        if (i === 1) mazeIcon(ctx, 0, 0, 1.32, eio(P(t, E.lengthy - 0.2, E.lengthy + 0.8)));
        if (i === 2) {                                                                // a card forced into the FREE box
          ctx.scale(1.12, 1.12);
          const slotY = 52 - 66;
          const d = eio(P(t, te + 0.35, E.freeT + 0.3));
          ctx.save(); ctx.beginPath(); ctx.rect(-300, -400, 600, 400 + slotY); ctx.clip();
          creditCard(ctx, 0, lerp(-170, -10, d), 0.62, Math.PI / 2);
          ctx.restore();
          giftBox(ctx, 0, 66, 0.9);
          if (t >= te + 0.35 && t < E.freeT + 0.4) {                                   // push arrows
            ctx.save(); ctx.globalAlpha *= 0.8 * Math.sin(Math.PI * P(t, te + 0.35, E.freeT + 0.4));
            for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 120, -120 + 14 * Math.sin(t * 12)); poly(ctx, [[0, 30], [-22, -6], [22, -6]]); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
            ctx.restore();
          }
        }
        ctx.restore();
        const bt = i < 2 ? E.ban1 + i * 0.12 : E.ban2;
        if (t >= bt) badge(ctx, x + w / 2 - 46, y - h / 2 + 34, clamp(spring(t - bt, 2, 0.5), 0, 1.1), false, 46);
      });
      if (t >= E.ban1) {                                                              // one pill; it pulses again on the second "banned"
        const pk = spring(t - E.ban1, 1.6, 0.6);
        const pulse = t >= E.ban2 ? 1 + 0.12 * Math.sin(Math.PI * P(t, E.ban2, E.ban2 + 0.35)) : 1;
        ctx.save(); ctx.translate(CX, PILL_Y); ctx.scale(pulse, pulse); ctx.translate(-CX, -PILL_Y);
        pill(ctx, 'BANNED', CX, PILL_Y, pk, { icon: 'no', c: C.red }); ctx.restore();
      }
    }, 0, 0.94, 1.05);
  }
  // V6/V7: "And for card or UPI autopay, you must get an alert at least a day ahead, with an opt-out. So skip the maze: opt out from that alert."
  const AL_S = 1.14;
  function alertScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v9 + 0.3, 0.35, 0.5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const rowOut = 1 - eio(P(t, E.alert - 0.2, E.alert + 0.25));
      if (rowOut > 0) {
        ctx.save(); ctx.globalAlpha *= rowOut; ctx.translate(0, (1 - rowOut) * -80);
        creditCard(ctx, CX - 262, 930, 0.98 * clamp(spring(t - E.cardC, 1.7, 0.55), 0, 1.1), -0.08);
        upiBadge(ctx, CX + 15, 930, 1.12 * clamp(spring(t - E.upi, 1.7, 0.55), 0, 1.1));
        autopayIcon(ctx, CX + 290, 930, 1.32 * clamp(spring(t - E.autopay, 1.7, 0.55), 0, 1.1), t >= E.autopay ? (t - E.autopay) * 5 : 0);
        ctx.restore();
      }
      if (t >= E.alert - 0.05) {                                                       // the bank's alert drops in
        const ak = clamp(spring(t - E.alert + 0.05, 1.6, 0.6), 0, 1.06);
        const pulse = t >= E.opt && t < E.tap ? 0.6 + 0.4 * Math.sin((t - E.opt) * 9) : (t >= E.tap ? 0 : 0);
        alertCard(ctx, CX, lerp(760, 1060, Math.min(ak, 1)), AL_S, { opted: P(t, E.tap + 0.1, E.tap + 0.5), glow: pulse });
      }
      const ck = clamp(spring(t - E.day, 1.7, 0.55), 0, 1.08);
      if (ck > 0.01) clock24(ctx, CX + 300, 780, 0.9 * ck, eio(P(t, E.day, E.day + 0.9)));
      if (t >= E.v7 && t < E.skip + 1.2) {                                             // "skip the maze"
        const mk = clamp(spring(t - E.v7 + 0.05, 1.7, 0.55), 0, 1.08) * (1 - eio(P(t, E.skip + 0.6, E.skip + 1.1)));
        tile(ctx, CX - 250, 680, 260, 240, mk);
        ctx.save(); ctx.translate(CX - 250, 680); ctx.scale(mk, mk); mazeIcon(ctx, 0, 0, 0.78, 1); ctx.restore();
        if (t >= E.skip) badge(ctx, CX - 250 + 100, 680 - 90, clamp(spring(t - E.skip, 2, 0.5), 0, 1.1) * (1 - eio(P(t, E.skip + 0.6, E.skip + 1.1))), false, 42);
      }
      if (t >= E.tap - 0.6 && t < E.tap + 0.9) {                                       // the finger taps OPT OUT
        const btn = [CX + 160 * AL_S, 1060 + 110 * AL_S];
        const p = L2([btn[0] + 300, btn[1] + 520], [btn[0] + 10, btn[1] + 6], eio(P(t, E.tap - 0.6, E.tap)));
        const press = t >= E.tap ? P(t, E.tap, E.tap + 0.35) : 0;
        ctx.save(); ctx.globalAlpha *= 1 - P(t, E.tap + 0.5, E.tap + 0.9); pointer(ctx, p[0], p[1], 0.9, -0.3, press > 0 && press < 1 ? press : 0); ctx.restore();
      }
      const lp = t < E.v7 ? spring(t - E.day - 0.3, 1.6, 0.6) * (1 - P(t, E.v7 - 0.3, E.v7)) : 0;
      if (lp > 0) pill(ctx, 'AT LEAST 24 HRS', CX, PILL_Y, lp, {});
      if (t >= E.okpill) pill(ctx, 'OPT OUT', CX, PILL_Y, spring(t - E.okpill, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); bannedScene(ctx, t); alertScene(ctx, t);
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
