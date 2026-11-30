/* Courtlens · "Is this legal in India?" · Episode 27 (English, english-27, batch 27): a minimum-balance fine pushed your
 * savings account below zero — is that allowed? Basis: Reserve Bank of India (Commercial Banks – Responsible Business
 * Conduct) Directions, 2025 (RBI/2025-26/170, 28 Nov 2025, updated as on 1 Oct 2026), section A.1 / A.1.1:
 *   para 160(1) on a shortfall the bank shall notify the customer clearly by SMS / email / letter that penal charges
 *               apply if the minimum balance is not restored within a month of the notice
 *   para 160(2) penal charges only after a reasonable period, not less than one month from the notice
 *   para 160(4) penal charges directly proportionate to the shortfall (a fixed % of the difference; slabs allowed)
 *   para 160(6) the balance shall not turn negative solely on account of these charges
 *   (also para 159 disclosure; para 209 no such charges on inoperative accounts; BSBD accounts need no minimum balance)
 * Built on the english-26 engine (captions y≈280–460, chip y 478, pills y≈1418, crossfade windows). Frame zero = thumbnail.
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
  function hand(ctx, x, y, s, press) {                               // a simple pointing finger (your tap); fingertip at (x, y-10)
    ctx.save(); ctx.translate(x, y + press * 18); ctx.scale(s, s);
    rr(ctx, -26, -10, 52, 150, 26); ctx.fillStyle = '#F1C9A5'; ctx.fill();
    rr(ctx, -70, 90, 140, 150, 50); ctx.fill();
    ctx.strokeStyle = 'rgba(122,82,48,0.35)'; ctx.lineWidth = 4; rr(ctx, -26, -10, 52, 150, 26); ctx.stroke();
    ctx.restore();
  }
  const money = v => { const m = Math.round(Math.abs(v) / 10) * 10; return (v < 0 && m > 0 ? '−₹' : '₹') + m; };
  // the banking app on your phone: the one object that changes through the film
  function bankPhone(ctx, x, y, s, rot, o = {}) {
    const bal = o.bal ?? -500, neg = clamp(-bal / 500);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -250, -470, 500, 940, 64, C.navy, { blur: 60, oy: 28, shadow: 'rgba(2,25,59,0.38)' });
    ctx.save(); rr(ctx, -226, -444, 452, 888, 46); ctx.clip();
    ctx.fillStyle = '#FFFDF8'; ctx.fillRect(-226, -444, 452, 888);
    ctx.fillStyle = C.cyanDark; ctx.fillRect(-226, -444, 452, 150);
    txt(ctx, 'SAVINGS A/C', -186, -346, { f: '900 36px Inter', c: '#FFFDF8', ls: 3 });
    ctx.beginPath(); ctx.arc(170, -360, 26, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,253,248,0.25)'; ctx.fill();
    txt(ctx, 'BALANCE', 0, -226, { f: '800 32px Inter', a: 'center', c: C.navySoft, ls: 4 });
    const shake = o.shake ? Math.sin(o.shake * 60) * 10 * Math.exp(-o.shake * 6) : 0;
    if (neg > 0.02) { const g = ctx.createRadialGradient(0, -130, 20, 0, -130, 260); g.addColorStop(0, `rgba(181,67,47,${0.18 * neg})`); g.addColorStop(1, 'rgba(181,67,47,0)'); ctx.fillStyle = g; ctx.fillRect(-226, -300, 452, 330); }
    txt(ctx, money(bal), shake, -112, { f: '900 120px Inter', a: 'center', c: bal <= -5 ? C.red : C.navy, maxW: 400 });
    // the zero line: a marker slides left of 0 into the red when the balance is negative
    ctx.fillStyle = C.navyFaint; rr(ctx, -180, -48, 360, 14, 7); ctx.fill();
    ctx.save(); rr(ctx, -180, -48, 180, 14, 7); ctx.clip(); ctx.fillStyle = `rgba(181,67,47,${0.25 + 0.5 * neg})`; ctx.fillRect(-180, -48, 180 * neg, 14); ctx.restore();
    ctx.fillStyle = C.navy; ctx.fillRect(-3, -66, 6, 50);
    txt(ctx, '0', 0, -78, { f: '900 26px Inter', a: 'center', c: C.navy });
    const mx = bal < 0 ? -170 * neg : 170 * clamp(bal / 500);
    ctx.beginPath(); ctx.arc(mx, -41, 16, 0, Math.PI * 2); ctx.fillStyle = bal <= -5 ? C.red : C.cyan; ctx.fill(); ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 5; ctx.stroke();
    // transactions: the fine (highlighted), then two faint rows
    const rk = clamp(o.row ?? 1);
    if (rk > 0) {
      ctx.save(); ctx.globalAlpha *= rk; ctx.translate((1 - eo(rk)) * 300, 0);
      rr(ctx, -200, 30, 400, 104, 18); ctx.fillStyle = o.struck ? 'rgba(2,25,59,0.05)' : `rgba(181,67,47,${0.10 + 0.12 * (o.pulse || 0)})`; ctx.fill();
      txt(ctx, 'MIN BAL. FINE', -176, 94, { f: '900 30px Inter', c: o.struck ? C.navySoft : C.redDark, maxW: 220 });
      txt(ctx, '−₹500', 178, 94, { f: '900 34px Inter', a: 'right', c: o.struck ? C.navySoft : C.red });
      if (o.struck) { ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-180, 82); ctx.lineTo(lerp(-180, 180, eio(clamp(o.struck))), 82); ctx.stroke(); }
      ctx.restore();
    }
    for (let i = 0; i < 2; i++) { rr(ctx, -200, 162 + i * 96, 400, 76, 16); ctx.fillStyle = 'rgba(2,25,59,0.05)'; ctx.fill(); ctx.fillStyle = C.navyFaint; ctx.fillRect(-176, 192 + i * 96, 150 - i * 30, 14); ctx.fillRect(110, 192 + i * 96, 66, 14); }
    ctx.restore();
    rr(ctx, -70, -432, 140, 28, 14); ctx.fillStyle = C.navy; ctx.fill();
    ctx.restore();
  }
  function fineBrick(ctx, x, y, s, crack) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -130, -64, 260, 128, 22, C.red, { blur: 30, oy: 14, shadow: 'rgba(2,25,59,0.35)' });
    txt(ctx, 'FINE', 0, 18, { f: '900 54px Inter', a: 'center', c: '#FFF8EE', ls: 4 });
    if (crack > 0) {
      ctx.strokeStyle = '#FFF8EE'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.globalAlpha *= clamp(crack * 2);
      ctx.beginPath(); ctx.moveTo(40, 64); ctx.lineTo(56, 26); ctx.lineTo(34, 2); ctx.lineTo(62, -30); ctx.lineTo(48, -64); ctx.stroke();
    }
    ctx.restore();
  }
  function bubbleIcon(ctx, x, y, s) {                                  // SMS
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -110, -86, 220, 150, 40, C.cyan, { blur: 26, oy: 12 });
    poly(ctx, [[-60, 60], [-90, 108], [-14, 60]]); ctx.fillStyle = C.cyan; ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-50 + i * 50, -10, 14, 0, Math.PI * 2); ctx.fillStyle = '#FFFDF8'; ctx.fill(); }
    ctx.restore();
  }
  function mailIcon(ctx, x, y, s, at) {                                // email (@) or letter (stamp)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -120, -80, 240, 160, 18, C.card, { blur: 26, oy: 12, stroke: C.navy, lw: 5 });
    ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-112, -70); ctx.lineTo(0, 12); ctx.lineTo(112, -70); ctx.stroke();
    if (at) { ctx.beginPath(); ctx.arc(70, 40, 34, 0, Math.PI * 2); ctx.fillStyle = C.cyan; ctx.fill(); txt(ctx, '@', 70, 56, { f: '900 46px Inter', a: 'center', c: C.navy }); }
    else { rr(ctx, 44, 10, 56, 56, 6); ctx.fillStyle = C.gold; ctx.fill(); rr(ctx, 52, 18, 40, 40, 4); ctx.strokeStyle = '#FFF8EE'; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
  }
  function bell(ctx, x, y, s, swing) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(swing); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-34, 22); ctx.quadraticCurveTo(-34, -34, 0, -38); ctx.quadraticCurveTo(34, -34, 34, 22); ctx.lineTo(44, 34); ctx.lineTo(-44, 34); ctx.closePath();
    ctx.fillStyle = C.gold; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 42, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function coinR(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
    ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.strokeStyle = '#F6D9A0'; ctx.lineWidth = 6; ctx.stroke();
    txt(ctx, '₹', 0, 24, { f: '900 66px Inter', a: 'center', c: C.navy });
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

  // V1–V2: frame zero — your balance reads −₹500; then the replay: ₹0 → the fine lands → below zero
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1050); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1050);
    const rw = eio(P(t, E.rewind, E.rewind + 0.35)), dn = eio(P(t, E.drop, E.drop + 0.55));
    const bal = t < E.rewind ? -500 : lerp(lerp(-500, 0, rw), -500, dn);
    const row = t < E.rewind ? 1 : (t < E.fine ? 1 - rw : P(t, E.fine, E.fine + 0.35));
    const glow = clamp(-bal / 500);
    const g = ctx.createRadialGradient(CX, 1000, 80, CX, 1000, 640); g.addColorStop(0, `rgba(181,67,47,${0.34 * glow})`); g.addColorStop(1, 'rgba(181,67,47,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1100);
    floorShadow(ctx, CX, 1540, 330, 0.9);
    bankPhone(ctx, CX, 1040, 1.0, -0.035 + wobble(t - E.drop, 0.025, 1.4, 2.4), { bal, row, pulse: t < E.fine ? 1 : 0.5 + 0.5 * Math.cos((t - E.fine) * 7), shake: t > E.drop ? t - E.drop : 0 });
    if (glow > 0.05) {                                                                           // a red 'below zero' arrow badge
      const bp = 1 + 0.06 * Math.sin(t * 6);
      ctx.save(); ctx.globalAlpha *= glow; ctx.translate(CX + 262, 640 + 10 * Math.sin(t * 3)); ctx.scale(bp, bp);
      ctx.save(); ctx.shadowColor = 'rgba(181,67,47,0.5)'; ctx.shadowBlur = 26; ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
      ctx.strokeStyle = '#FFF8EE'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 28); ctx.moveTo(-24, 6); ctx.lineTo(0, 30); ctx.lineTo(24, 6); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'RBI', 'MINIMUM BALANCE'); ctx.restore();
    });
  }
  // V3: "that fine alone can't take your savings account below zero" — the fine presses the balance down to a hard floor at ₹0
  function floorScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 720, 0.7);
      const L = CX - 120, R = CX + 120, TOP = 620, FLOOR = 1190, BOT = 1330;
      floorShadow(ctx, CX, 1360, 260, 0.8);
      ctx.save(); rr(ctx, L - 14, TOP - 14, R - L + 28, BOT - TOP + 28, 40); ctx.fillStyle = 'rgba(255,253,248,0.7)'; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.setLineDash([14, 12]); rr(ctx, L, FLOOR + 16, R - L, BOT - FLOOR - 16, 18); ctx.fillStyle = 'rgba(181,67,47,0.10)'; ctx.fill(); ctx.strokeStyle = 'rgba(181,67,47,0.55)'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      txt(ctx, '−', CX, FLOOR + 92, { f: '900 64px Inter', a: 'center', c: 'rgba(181,67,47,0.6)' });
      // the balance (₹200, illustrative) is pushed down by the fine
      const push = eio(P(t, E.land, E.floor - 0.1));
      const level = lerp(FLOOR - 280, FLOOR, push);
      ctx.save(); rr(ctx, L, level, R - L, FLOOR - level, 12); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore();
      if (FLOOR - level > 40) txt(ctx, money(200 * (1 - push)), CX, Math.min(FLOOR - 26, level + 64), { f: '900 46px Inter', a: 'center', c: C.navy });
      const hit = t >= E.floor ? Math.exp(-(t - E.floor) * 3) : 0;
      ctx.save(); ctx.shadowColor = `rgba(18,170,211,${0.8 * hit})`; ctx.shadowBlur = 40 * hit;
      rr(ctx, L - 70, FLOOR, R - L + 140, 20, 10); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();          // the hard floor at ₹0
      txt(ctx, '₹0', L - 90, FLOOR + 18, { f: '900 52px Inter', a: 'right', c: C.navy });
      // the fine brick falls, lands, pushes, and stops at the floor
      const fall = eob(P(t, E.brick, E.land), 0.6);
      let by = lerp(380, level - 64, fall);
      if (t >= E.land) by = level - 64;
      const strain = t > E.floor - 0.5 && t < E.floor ? Math.sin(t * 80) * 4 : 0;
      if (t >= E.floor) by += -14 * Math.exp(-(t - E.floor) * 6) * Math.abs(Math.cos((t - E.floor) * 18));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.brick) * 5); fineBrick(ctx, CX + strain, by, 1.0, P(t, E.floor, E.floor + 0.25)); ctx.restore();
      pill(ctx, 'NEVER BELOW ₹0', CX, PILL_Y, spring(t - E.floorLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "first, they must warn you, by SMS, email or letter"
  function warnScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 960, 720, 0.7);
      const k = clamp(spring(t - E.v5 + 0.12, 1.5, 0.6), 0, 1.1);
      ctx.save(); ctx.translate(CX, lerp(640, 800, eo(clamp(k)))); ctx.globalAlpha *= clamp(k * 2);
      card(ctx, -330, -96, 660, 192, 40, C.card, { blur: 40, oy: 18 });
      bell(ctx, -262, -4, 1.1, wobble(t - E.alert, 0.35, 2.2, 2.0));
      txt(ctx, 'LOW BALANCE', 50, 22, { f: '900 60px Inter', a: 'center', c: C.navy, ls: 2, maxW: 440 });
      ctx.restore();
      bubbleIcon(ctx, CX - 250, 1150, clamp(spring(t - E.sms, 1.7, 0.55), 0, 1.1) * 0.9);
      mailIcon(ctx, CX, 1150, clamp(spring(t - E.email, 1.7, 0.55), 0, 1.1) * 0.85, true);
      mailIcon(ctx, CX + 250, 1150, clamp(spring(t - E.letter, 1.7, 0.55), 0, 1.1) * 0.85, false);
      pill(ctx, 'WARNED FIRST', CX, PILL_Y, spring(t - E.warnLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5: "and give you at least a month to top up" — a month of days ticks by, then your top-up drops in
  function monthScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v7), () => {
      spotlight(ctx, CX, 960, 720, 0.7);
      ctx.save(); ctx.translate(CX - 60, 960);
      card(ctx, -300, -270, 600, 540, 40, C.card, { blur: 40, oy: 18 });
      ctx.save(); rr(ctx, -300, -270, 600, 110, 40); ctx.clip(); ctx.fillStyle = C.cyan; ctx.fillRect(-300, -270, 600, 110); ctx.restore();
      [-150, 150].forEach(rx => { rr(ctx, rx - 12, -298, 24, 64, 12); ctx.fillStyle = C.navy; ctx.fill(); });
      txt(ctx, '1 MONTH', 0, -192, { f: '900 52px Inter', a: 'center', c: '#FFFDF8', ls: 3 });
      const n = Math.floor(30 * clamp(P(t, E.days, E.days + 1.0)));
      for (let i = 0; i < 30; i++) { const c = i % 6, r = Math.floor(i / 6); rr(ctx, -258 + c * 88, -128 + r * 76, 72, 60, 12); ctx.fillStyle = i < n ? C.cyanDark : C.navyFaint; ctx.fill(); }
      ctx.restore();
      if (t >= E.topup - 0.4) {
        const d = eob(P(t, E.topup - 0.4, E.topup), 0.8);
        coinR(ctx, CX + 250, lerp(520, 760, d), 0.9);
        if (t >= E.topup) badge(ctx, CX + 310, 690, spring(t - E.topup, 2, 0.5), true, 36);
      }
      pill(ctx, 'AT LEAST A MONTH', CX, PILL_Y, spring(t - E.monthLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V6: "the fine must be in proportion to the shortfall" — the fine bar follows the shortfall bar
  function propScene(ctx, t) {
    withScene(ctx, win(t, E.v7, E.v8), () => {
      spotlight(ctx, CX, 960, 720, 0.7);
      card(ctx, 110, 700, 780, 520, 40, C.card, { blur: 40, oy: 18 });
      const g1 = eio(P(t, E.grow, E.grow + 0.6)), g2 = eio(P(t, E.prop, E.prop + 0.7)), g3 = eio(P(t, E.prop + 0.9, E.prop + 1.5));
      const sf = 0.15 + 0.35 * g1 + 0.45 * g2 - 0.3 * g3;                                      // the shortfall grows, then shrinks
      const L0 = 170, MAXW = 660;
      txt(ctx, 'SHORTFALL', L0, 800, { f: '900 40px Inter', c: C.navySoft, ls: 2 });
      rr(ctx, L0, 830, MAXW * clamp(sf, 0.02, 1), 90, 16); ctx.fillStyle = '#B9C0C9'; ctx.fill();
      txt(ctx, 'FINE', L0, 1010, { f: '900 40px Inter', c: C.redDark, ls: 2 });
      rr(ctx, L0, 1040, MAXW * clamp(sf, 0.02, 1) * 0.5, 90, 16); ctx.fillStyle = C.red; ctx.fill();
      ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = C.navySoft; ctx.lineWidth = 4;             // linked ends
      ctx.beginPath(); ctx.moveTo(L0 + MAXW * sf, 930); ctx.lineTo(L0 + MAXW * sf * 0.5, 1036); ctx.stroke(); ctx.restore();
      pill(ctx, 'IN PROPORTION', CX, PILL_Y, spring(t - E.propLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V7: payoff — ask your bank to reverse it: −₹500 rolls back to ₹0
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v8, E.v9 + 0.3, 0.35, 0.5), () => {
      const rv = eio(P(t, E.reverse, E.reverse + 0.6));
      const g = ctx.createRadialGradient(CX, 960, 80, CX, 960, 640);
      g.addColorStop(0, `rgba(181,67,47,${0.18 * (1 - rv)})`); g.addColorStop(1, 'rgba(181,67,47,0)'); ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1100);
      spotlight(ctx, CX, 980, 760, 0.6 * rv);
      floorShadow(ctx, CX, 1330, 300, 0.8);
      bankPhone(ctx, CX, 950, 0.8, 0.03, { bal: lerp(-500, 0, rv), row: 1, struck: P(t, E.reverse, E.reverse + 0.4), pulse: 0 });
      if (t >= E.ask - 0.3 && t < E.reverse + 0.6) {                                              // you ask: a tap on the fine
        const hk = clamp(spring(t - E.ask + 0.3, 1.5, 0.7)) * (1 - P(t, E.reverse + 0.2, E.reverse + 0.6));
        const press = Math.max(0, 1 - Math.abs(t - E.ask - 0.15) / 0.15);
        ctx.save(); ctx.globalAlpha *= hk; hand(ctx, CX + 70, 1010 + (1 - hk) * 120, 0.9, press); ctx.restore();
      }
      if (rv > 0) {                                                                                 // the reverse arrow
        ctx.save(); ctx.globalAlpha *= clamp(rv * 2) * (1 - P(t, E.reverse + 0.9, E.reverse + 1.3)); ctx.strokeStyle = C.cyan; ctx.lineWidth = 14; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(CX, 900, 330, Math.PI * 1.12, Math.PI * (1.12 + 0.72 * rv)); ctx.stroke();
        const a = Math.PI * (1.12 + 0.72 * rv), ax = CX + 330 * Math.cos(a), ay = 900 + 330 * Math.sin(a);
        ctx.save(); ctx.translate(ax, ay); ctx.rotate(a + Math.PI / 2); poly(ctx, [[0, -26], [24, 10], [-24, 10]]); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore();
        ctx.restore();
      }
      if (t >= E.reverse + 0.3) badge(ctx, CX + 250, 840, spring(t - E.reverse - 0.3, 2, 0.5), true, 44);
      pill(ctx, 'ASK TO REVERSE', CX, PILL_Y, spring(t - E.revLab, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); floorScene(ctx, t); warnScene(ctx, t); monthScene(ctx, t); propScene(ctx, t); payoffScene(ctx, t);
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
    let size = cp.hook ? 90 : CAP.size, lines; const minS = cp.hook ? 64 : CAP.minSize;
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
      const y = lines.length === 1 ? CAP.y1 : (li === 0 ? (cp.hook ? 400 : 394) - gap / 2 : (cp.hook ? 400 : 394) + gap / 2);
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
    chip(ctx, 478, 1);
  }
  function init(tl, icon) { TL = tl; E = tl.events; ICON = icon; GRAIN = makeGrain(); }
  window.SCENE = { init, render, renderThumb };
})();
