/* Courtlens · "Is this legal in India?" · Episode 30 (English, english-30, batch 30): money stolen in an online fraud —
 * is it your loss? Basis: Reserve Bank of India (Commercial Banks – Responsible Business Conduct) Directions, 2025
 * (RBI/2025-26/170, updated as on 1 Oct 2026), section D "Limiting Liability of Customers in Unauthorised Electronic
 * Banking Transactions":
 *   para 67(2) zero liability for a third-party breach (deficiency neither with the bank nor the customer) where the
 *              customer notifies the bank within three working days of receiving the bank's communication
 *   para 68(1) customer negligence, e.g. shared payment credentials: the customer bears the entire loss until reporting;
 *              losses after reporting are borne by the bank
 *   para 72    the bank credits (shadow reversal) the amount within 10 working days of the customer's notification
 *   para 75    the burden of proving customer liability lies on the bank
 * Built on the english-29 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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
  let VAR = 'A';                                                      // frame-zero candidate (A = debit alert phone, B = hooked note)
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }
  function hand(ctx, x, y, s, press) {                               // a simple pointing finger; fingertip at (x, y-10)
    ctx.save(); ctx.translate(x, y + press * 18); ctx.scale(s, s);
    rr(ctx, -26, -10, 52, 150, 26); ctx.fillStyle = '#F1C9A5'; ctx.fill();
    rr(ctx, -70, 90, 140, 150, 50); ctx.fill();
    ctx.strokeStyle = 'rgba(122,82,48,0.35)'; ctx.lineWidth = 4; rr(ctx, -26, -10, 52, 150, 26); ctx.stroke();
    ctx.restore();
  }
  const inr = v => { const n = Math.round(Math.abs(v) / 100) * 100; const s = n >= 1000 ? Math.floor(n / 1000) + ',' + String(n % 1000).padStart(3, '0') : String(n); return (v < -0.5 && n > 0 ? '−₹' : '₹') + s; };
  function phoneShell(ctx, x, y, s, rot, draw) {                       // a navy phone; draw() paints the screen (local coords)
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -260, -440, 520, 880, 70, C.navy, { blur: 70, oy: 34, shadow: 'rgba(2,25,59,0.42)' });
    ctx.save(); rr(ctx, -236, -414, 472, 828, 50); ctx.clip();
    const sg = ctx.createLinearGradient(0, -414, 0, 414); sg.addColorStop(0, '#FFFDF8'); sg.addColorStop(1, '#EFE6D6'); ctx.fillStyle = sg; ctx.fillRect(-236, -414, 472, 828);
    draw();
    ctx.restore();
    rr(ctx, -80, -400, 160, 30, 15); ctx.fillStyle = C.navy; ctx.fill();
    ctx.restore();
  }
  function debitAlert(ctx, y, k, amt) {                              // the red "DEBITED" alert card (screen coords)
    if (k <= 0) return;
    ctx.save(); ctx.translate(0, y); ctx.globalAlpha *= clamp(k * 2); ctx.scale(lerp(0.85, 1, eob(clamp(k), 1.2)), lerp(0.85, 1, eob(clamp(k), 1.2)));
    ctx.save(); ctx.shadowColor = 'rgba(181,67,47,0.5)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
    rr(ctx, -210, -120, 420, 240, 36); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
    txt(ctx, 'DEBITED', 0, -40, { f: '900 46px Inter', a: 'center', c: 'rgba(255,248,238,0.9)', ls: 6 });
    txt(ctx, amt, 0, 70, { f: '900 104px Inter', a: 'center', c: '#FFF8EE', maxW: 380 });
    ctx.restore();
  }
  function brokenLock(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
    ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.fillStyle = C.card; ctx.fill(); ctx.restore();
    ctx.strokeStyle = C.navy; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(-30, -34); ctx.arc(0, -34, 30, Math.PI, -0.25 * Math.PI); ctx.stroke();       // shackle sprung open
    rr(ctx, -46, -8, 92, 74, 14); ctx.fillStyle = C.red; ctx.fill();
    ctx.strokeStyle = '#FFF8EE'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-10, 4); ctx.lineTo(6, 26); ctx.lineTo(-6, 36); ctx.lineTo(10, 58); ctx.stroke();   // crack
    ctx.restore();
  }
  function noteR(ctx, x, y, s, rot) {                                  // a single big rupee note
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
    rr(ctx, -200, -100, 400, 200, 16); ctx.fillStyle = '#CFE0C2'; ctx.fill(); ctx.restore();
    rr(ctx, -184, -84, 368, 168, 10); ctx.strokeStyle = 'rgba(2,25,59,0.3)'; ctx.lineWidth = 4; ctx.stroke();
    txt(ctx, '₹', -96, 36, { f: '900 104px Inter', a: 'center', c: 'rgba(2,25,59,0.6)' });
    ctx.beginPath(); ctx.arc(90, 0, 56, 0, Math.PI * 2); ctx.fillStyle = 'rgba(2,25,59,0.12)'; ctx.fill();
    ctx.restore();
  }
  function fishHook(ctx, x, y, s) {                                    // hook tip region at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = C.navy; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(560, -330); ctx.lineTo(0, -40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.arc(-46, -40, 46, 0, Math.PI * 0.95); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-92, -36); ctx.lineTo(-74, -78); ctx.stroke();
    ctx.restore();
  }
  function personIcon(ctx, x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || C.navy;
    ctx.beginPath(); ctx.arc(0, -46, 44, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-86, 70); ctx.quadraticCurveTo(0, -20, 86, 70); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function bankIcon(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-80, -30); ctx.lineTo(0, -80); ctx.lineTo(80, -30); ctx.closePath(); ctx.fillStyle = C.navy; ctx.fill();
    for (let i = 0; i < 4; i++) { rr(ctx, -62 + i * 36, -20, 18, 80, 4); ctx.fillStyle = C.navy; ctx.fill(); }
    rr(ctx, -84, 66, 168, 14, 4); ctx.fill();
    ctx.restore();
  }
  function roundCard(ctx, x, y, s, draw) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -150, -150, 300, 300, 50, C.card, { blur: 36, oy: 16 });
    draw(); ctx.restore();
  }
  function shieldZero(ctx, x, y, s, flash) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (flash > 0) { const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 360); g.addColorStop(0, `rgba(18,170,211,${0.5 * flash})`); g.addColorStop(1, 'rgba(18,170,211,0)'); ctx.fillStyle = g; ctx.fillRect(-380, -380, 760, 760); }
    ctx.beginPath(); ctx.moveTo(0, -170); ctx.quadraticCurveTo(110, -130, 170, -140); ctx.quadraticCurveTo(180, 70, 0, 180); ctx.quadraticCurveTo(-180, 70, -170, -140); ctx.quadraticCurveTo(-110, -130, 0, -170); ctx.closePath();
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore();
    txt(ctx, '₹0', 0, 40, { f: '900 110px Inter', a: 'center', c: C.navy });
    ctx.restore();
  }
  function workingDays(ctx, x, y, s, n, tapDay) {                      // a strip of working days; the first 3 are the window
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const labs = ['DAY 1', 'DAY 2', 'DAY 3', 'DAY 4', 'DAY 5'];
    for (let i = 0; i < 5; i++) {
      const bx = -390 + i * 160, inWin = i < 3, on = i < n;
      rr(ctx, bx, -80, 140, 160, 22);
      ctx.fillStyle = inWin ? (on ? C.cyan : C.cyanTint) : (on ? '#B9C0C9' : C.paperDeep); ctx.fill();
      txt(ctx, labs[i].split(' ')[1], bx + 70, 30, { f: '900 72px Inter', a: 'center', c: inWin ? C.navy : C.navySoft });
    }
    ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 8; rr(ctx, -404, -96, 3 * 160 - 6, 192, 30); ctx.stroke();      // the window bracket
    txt(ctx, 'WORKING DAYS', -404 + 237, -120, { f: '900 36px Inter', a: 'center', c: C.cyanDark, ls: 4 });
    ctx.restore();
  }
  function progressBar(ctx, x, y, w, frac, label) {
    rr(ctx, x - w / 2, y - 30, w, 60, 30); ctx.fillStyle = C.cyanTint; ctx.fill();
    if (frac > 0) { rr(ctx, x - w / 2, y - 30, Math.max(60, w * clamp(frac)), 60, 30); ctx.fillStyle = C.cyan; ctx.fill(); }
    txt(ctx, label, x, y - 56, { f: '900 40px Inter', a: 'center', c: C.cyanDark, ls: 3 });
  }
  function proofDoc(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -120, -150, 240, 300, 14, '#FFFFFF', { blur: 26, oy: 12 });
    txt(ctx, 'PROOF', 0, -84, { f: '900 46px Inter', a: 'center', c: C.navy, ls: 4 });
    for (let i = 0; i < 4; i++) { ctx.fillStyle = C.navyFaint; ctx.fillRect(-84, -40 + i * 40, 168 - (i % 2) * 50, 14); }
    ctx.restore();
  }
  function otpBubble(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -190, -80, 380, 160, 40, C.card, { blur: 30, oy: 12, stroke: C.red, lw: 6 });
    poly(ctx, [[-120, 76], [-150, 130], [-70, 76]]); ctx.fillStyle = C.card; ctx.fill();
    txt(ctx, 'OTP 4829', 0, 26, { f: '900 66px Inter', a: 'center', c: C.red, ls: 4 });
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
  function stage(ctx, a, red) {                                       // tonal separation: a pool of light (red-tinted when money is lost)
    const g = ctx.createRadialGradient(CX, 1120, 120, CX, 1120, 1250);
    g.addColorStop(0, red ? `rgba(246,214,200,${0.9 * a})` : `rgba(255,250,238,${0.85 * a})`); g.addColorStop(0.45, red ? `rgba(181,67,47,${0.14 * a})` : `rgba(246,217,160,${0.22 * a})`); g.addColorStop(1, `rgba(2,25,59,${0.12 * a})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  // V1–V2: frame zero (thumbnail) and the opening payoff: a debit you never made
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1, true);
    if (VAR === 'B') {
      floorShadow(ctx, CX, 1610, 340, 1.0);
      const pull = eio(P(t, E.sms, E.drain + 0.6));
      phoneShell(ctx, CX, 1180, 0.92, 0.04, () => {
        txt(ctx, 'BALANCE', 0, 170, { f: '800 30px Inter', a: 'center', c: C.navySoft, ls: 4 });
        txt(ctx, '₹4,000', 0, 270, { f: '900 96px Inter', a: 'center', c: C.red });
      });
      const ny = lerp(880, 700, pull), sw = Math.sin(t * 2.2) * 0.04;
      noteR(ctx, CX + 10, ny, 1.25, -0.12 + sw);
      fishHook(ctx, CX + 60, ny - 60, 1.0);
    } else {
      floorShadow(ctx, CX, 1610, 340, 1.0);
      const pop = t < E.sms ? 1 : 1 + 0.08 * Math.max(0, 1 - Math.abs(t - E.sms - 0.15) / 0.25);
      phoneShell(ctx, CX - 20, 1170, 1.0, -0.05, () => {
        txt(ctx, 'SAVINGS A/C', 0, -300, { f: '900 34px Inter', a: 'center', c: C.navySoft, ls: 4 });
        ctx.save(); ctx.scale(pop, pop); debitAlert(ctx, -60, 1, '−₹20,000'); ctx.restore();
        txt(ctx, 'BALANCE', 0, 190, { f: '800 30px Inter', a: 'center', c: C.navySoft, ls: 4 });
        txt(ctx, '₹4,000', 0, 290, { f: '900 88px Inter', a: 'center', c: C.red });
      });
      if (t >= E.drain - 0.1 && t < E.drain + 1.6) {                   // the money leaves through the breach
        for (let i = 0; i < 4; i++) {
          const ph = clamp((t - E.drain - i * 0.18) / 0.9);
          if (ph <= 0 || ph >= 1) continue;
          ctx.save(); ctx.globalAlpha *= 1 - ph * ph; noteR(ctx, lerp(CX - 20, CX + 420, eo(ph)), lerp(1020, 640, eo(ph)) - Math.sin(ph * Math.PI) * 80, lerp(0.42, 0.3, ph), lerp(0, 0.7, ph)); ctx.restore();
        }
      }
      brokenLock(ctx, CX + 250, 760, 1.0 + 0.05 * Math.sin(t * 5) + 0.12 * Math.max(0, 1 - Math.abs(t - E.drain - 0.3) / 0.3));
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'RBI', 'ONLINE FRAUD'); ctx.restore();
    });
  }
  // V3: "if it's no fault of yours or the bank's, report within 3 working days, and you lose nothing"
  function windowScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const up = eio(P(t, E.v4b - 0.2, E.v4b + 0.4));                 // the fault check rises; the day strip arrives
      const fy = lerp(950, 700, up), fs = lerp(1, 0.62, up);
      roundCard(ctx, CX - 190, fy, clamp(spring(t - E.v4 + 0.3, 1.5, 0.6), 0, 1.1) * fs, () => personIcon(ctx, 0, 20, 1.0));
      roundCard(ctx, CX + 190, fy, clamp(spring(t - E.v4 + 0.15, 1.5, 0.6), 0, 1.1) * fs, () => bankIcon(ctx, 0, 0, 1.15));
      if (t >= E.youOk) badge(ctx, CX - 190 + 110 * fs, fy - 110 * fs, spring(t - E.youOk, 2, 0.5) * fs, true, 40);
      if (t >= E.bankOk) badge(ctx, CX + 190 + 110 * fs, fy - 110 * fs, spring(t - E.bankOk, 2, 0.5) * fs, true, 40);
      const sa = eio(P(t, E.v4b + 0.1, E.v4b + 0.45));                 // the strip arrives after the cards have risen
      if (sa > 0) {
        ctx.save(); ctx.globalAlpha *= sa;
        const n = Math.floor(clamp(P(t, E.days, E.days + 0.9)) * 3 + 0.0001) + (t >= E.days + 0.9 ? 0 : 0);
        workingDays(ctx, CX + 20, 1010, 0.98, n, 2);
        ctx.restore();
        if (t >= E.tap - 0.5 && t < E.zero + 0.3) {                      // you report on day 2
          const hk = clamp(spring(t - E.tap + 0.5, 1.4, 0.7)) * (1 - P(t, E.tap + 0.5, E.tap + 0.9));
          const press = Math.max(0, 1 - Math.abs(t - E.tap) / 0.15);
          ctx.save(); ctx.globalAlpha *= hk; hand(ctx, CX - 137, 1030 + (1 - hk) * 200, 0.9, press); ctx.restore();
        }
      }
      if (t >= E.zero - 0.1) shieldZero(ctx, CX, 1230, clamp(spring(t - E.zero + 0.1, 1.8, 0.55), 0, 1.1) * 0.62, Math.exp(-(t - E.zero) * 2.5));
      pill(ctx, 'YOU LOSE ₹0', CX, PILL_Y, spring(t - E.zeroLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "the bank must credit it back within 10 working days"
  function creditScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 980, 740, 0.7);
      const f = P(t, E.bar, E.back);
      progressBar(ctx, CX, 760, 680, f, '10 WORKING DAYS');
      phoneShell(ctx, CX, 1085, 0.6, -0.03, () => {
        txt(ctx, 'BALANCE', 0, -120, { f: '800 52px Inter', a: 'center', c: C.navySoft, ls: 4 });
        txt(ctx, inr(lerp(4000, 24000, eio(P(t, E.back - 0.1, E.back + 0.5)))), 0, 40, { f: '900 150px Inter', a: 'center', c: t > E.back + 0.25 ? C.cyanDark : C.red, maxW: 440 });
      });
      if (t >= E.back - 0.6 && t < E.back + 0.4) {                     // the money flies back into the account
        const k = eio(P(t, E.back - 0.6, E.back + 0.1));
        ctx.save(); ctx.globalAlpha *= 1 - P(t, E.back + 0.1, E.back + 0.4); noteR(ctx, lerp(CX + 360, CX, k), lerp(820, 1100, k), lerp(0.6, 0.3, k), lerp(0.4, 0, k)); ctx.restore();
      }
      if (t >= E.back + 0.2) badge(ctx, CX + 190, 880, spring(t - E.back - 0.2, 2, 0.5), true, 40);
      pill(ctx, 'CREDITED BACK', CX, PILL_Y, spring(t - E.backLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5: "and if it blames you, the bank has to prove it"
  function proofScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v7), () => {
      spotlight(ctx, CX, 980, 740, 0.7);
      roundCard(ctx, CX - 200, 1040, clamp(spring(t - E.v6 + 0.2, 1.5, 0.6), 0, 1.1), () => personIcon(ctx, 0, 20, 1.0));
      roundCard(ctx, CX + 200, 1040, clamp(spring(t - E.v6 + 0.05, 1.5, 0.6), 0, 1.1), () => bankIcon(ctx, 0, 0, 1.15));
      if (t >= E.blame - 0.1) {                                         // a "?" points at you…
        const bk = eio(P(t, E.blame - 0.1, E.blame + 0.4)), back = eio(P(t, E.proof - 0.3, E.proof + 0.2));
        ctx.save(); ctx.globalAlpha *= bk * (1 - back);
        txt(ctx, '?', lerp(CX + 40, CX - 200, bk), 820, { f: '900 150px Inter', a: 'center', c: C.red }); ctx.restore();
      }
      if (t >= E.proof - 0.3) {                                         // …and the PROOF folder lands on the bank's side
        const pk = eob(P(t, E.proof - 0.3, E.proof + 0.2), 1.0);
        ctx.save(); ctx.globalAlpha *= clamp(P(t, E.proof - 0.3, E.proof - 0.1) * 1.0); proofDoc(ctx, CX + 200, lerp(660, 760, pk), 0.8, lerp(-0.3, 0.08, pk)); ctx.restore();   // starts below the caption band
        if (t >= E.proof + 0.25) badge(ctx, CX + 290, 660, spring(t - E.proof - 0.25, 2, 0.5), true, 36);
      }
      pill(ctx, 'BANK MUST PROVE', CX, PILL_Y, spring(t - E.proofLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V6: "shared your OTP? then the loss is yours, until you report it"
  function otpScene(ctx, t) {
    withScene(ctx, win(t, E.v7, E.v8), () => {
      stage(ctx, 0.8, true);
      const stopped = t >= E.stop;
      phoneShell(ctx, CX - 120, 1100, 0.62, -0.04, () => {
        txt(ctx, 'BALANCE', 0, -120, { f: '800 46px Inter', a: 'center', c: C.navySoft, ls: 4 });
        const v = lerp(24000, 9000, eio(P(t, E.leak, Math.min(E.stop, E.leak + 4))));
        const vs = stopped ? lerp(24000, 9000, eio(P(E.stop, E.leak, E.leak + 4))) : v;
        txt(ctx, inr(vs), 0, 40, { f: '900 120px Inter', a: 'center', c: C.red, maxW: 420 });
        if (stopped) { rr(ctx, -170, 120, 340, 90, 45); ctx.fillStyle = C.cyan; ctx.fill(); txt(ctx, 'REPORTED', 0, 182, { f: '900 46px Inter', a: 'center', c: C.navy, ls: 2 }); }
      });
      otpBubble(ctx, CX + 210, 760, clamp(spring(t - E.otp, 1.6, 0.55), 0, 1.1));
      if (t >= E.leak && !stopped) {                                    // money keeps leaking out…
        for (let i = 0; i < 5; i++) {
          const ph = ((t - E.leak) * 0.9 + i / 5) % 1;
          ctx.save(); ctx.globalAlpha *= 1 - ph; noteR(ctx, CX + 140 + ph * 220, 1180 + ph * 160 + i * 6, 0.28, 0.3 + ph); ctx.restore();
        }
      }
      if (stopped) badge(ctx, CX + 110, 1180, spring(t - E.stop, 2, 0.5), true, 42);      // …until you report it
      pill(ctx, 'LOSS UNTIL REPORTED', CX, PILL_Y, spring(t - E.otpLab, 1.6, 0.6), { icon: 'no' });
    }, 0, 0.94, 1.05);
  }
  // V7: payoff — a strange debit? report it right away
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v8, E.v9 + 0.3, 0.35, 0.5), () => {
      stage(ctx, 0.9, false);
      const sk = clamp(spring(t - E.safe, 1.6, 0.55), 0, 1.1);
      phoneShell(ctx, CX, 1060, 0.66, 0.02, () => {
        debitAlert(ctx, -150, 1 - P(t, E.safe, E.safe + 0.4) * 0.6, '−₹20,000');
        const pr = Math.max(0, 1 - Math.abs(t - E.rtap) / 0.15);
        ctx.save(); ctx.translate(0, 170 + pr * 8);
        ctx.save(); ctx.shadowColor = 'rgba(18,170,211,0.5)'; ctx.shadowBlur = 40 * (1 - pr * 0.5); ctx.shadowOffsetY = 16 * (1 - pr);
        rr(ctx, -200, -76, 400, 152, 76); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore();
        txt(ctx, 'REPORT', 0, 24, { f: '900 72px Inter', a: 'center', c: C.navy, ls: 4 });
        ctx.restore();
      });
      if (t >= E.rtap - 0.6 && t < E.rtap + 0.7) {
        const hk = clamp(spring(t - E.rtap + 0.6, 1.4, 0.7)) * (1 - P(t, E.rtap + 0.3, E.rtap + 0.7));
        ctx.save(); ctx.globalAlpha *= hk; hand(ctx, CX + 30, 1190 + (1 - hk) * 240, 0.9, Math.max(0, 1 - Math.abs(t - E.rtap) / 0.15)); ctx.restore();
      }
      if (sk > 0) badge(ctx, CX + 220, 780, sk, true, 48);
      pill(ctx, 'REPORT IT TODAY', CX, PILL_Y, spring(t - E.repLab, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); windowScene(ctx, t); creditScene(ctx, t); proofScene(ctx, t); otpScene(ctx, t); payoffScene(ctx, t);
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
    let size = cp.hook ? (cp.big ? 150 : 90) : CAP.size, lines; const minS = cp.hook ? (cp.big ? 120 : 64) : CAP.minSize;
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
