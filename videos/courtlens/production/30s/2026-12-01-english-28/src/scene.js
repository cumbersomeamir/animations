/* Courtlens · "Is this legal in India?" · Episode 28 (English, english-28, batch 28): can an employer insist on paying
 * wages only in cash? Basis: the Code on Wages, 2019 (29 of 2019; sections 1–41 and 43–66 in force from 21 Nov 2025,
 * S.O. 5322(E)):
 *   s.15 wages "shall be paid in current coin or currency notes or by cheque or by crediting the wages in the bank
 *        account of the employee or by the electronic mode"; proviso: the appropriate Government may, by notification,
 *        specify establishments that must pay "only by cheque or by crediting the wages in his bank account"
 *   s.17(1)(iv) monthly wages "before the expiry of the seventh day of the succeeding month"
 *   s.50(3) "Every employer shall issue wage slips to the employees in such form and manner as may be prescribed"
 *        (s.50(4): not for employers of ≤ 5 persons for agriculture or domestic purposes)
 * Built on the english-27 engine (captions y≈280–460, chip y 478, pills y≈1418, crossfade windows). Frame zero = thumbnail.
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
  function notes(ctx, x, y, s, rot = 0) {                            // a stack of rupee notes
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    for (let i = 3; i >= 0; i--) { ctx.save(); ctx.translate(i * 5, -i * 14);
      ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.22)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
      rr(ctx, -150, -70, 300, 140, 12); ctx.fillStyle = i % 2 ? '#BFD6B0' : '#CFE0C2'; ctx.fill(); ctx.restore();
      rr(ctx, -136, -56, 272, 112, 8); ctx.strokeStyle = 'rgba(2,25,59,0.25)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
    txt(ctx, '₹', -76, 24, { f: '900 68px Inter', a: 'center', c: 'rgba(2,25,59,0.55)' });
    ctx.beginPath(); ctx.arc(64, 0, 38, 0, Math.PI * 2); ctx.fillStyle = 'rgba(2,25,59,0.12)'; ctx.fill();
    ctx.restore();
  }
  // the salary envelope: the one object that carries the story
  function payEnvelope(ctx, x, y, s, rot, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    // notes peeking out of the top
    const pk = o.peek ?? 1;
    if (pk > 0) for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(-120 + i * 110, -170 - pk * (40 + i * 18)); ctx.rotate(-0.12 + i * 0.12);
      rr(ctx, -70, -60, 140, 170, 10); ctx.fillStyle = i % 2 ? '#BFD6B0' : '#CFE0C2'; ctx.fill(); ctx.strokeStyle = 'rgba(2,25,59,0.25)'; ctx.lineWidth = 3; ctx.stroke();
      txt(ctx, '₹', 0, 12, { f: '900 54px Inter', a: 'center', c: 'rgba(2,25,59,0.45)' }); ctx.restore(); }
    // slip behind the envelope (slides up)
    if ((o.slip || 0) > 0) wageSlip(ctx, 60, lerp(40, -330, eio(clamp(o.slip))), 0.95, 0.04);
    card(ctx, -260, -180, 520, 360, 26, '#C9A26B', { blur: 44, oy: 20, shadow: 'rgba(2,25,59,0.32)' });
    poly(ctx, [[-260, -170], [0, 10], [260, -170]]); ctx.fillStyle = '#B98E57'; ctx.fill();
    ctx.strokeStyle = 'rgba(2,25,59,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-250, -165); ctx.lineTo(0, 10); ctx.lineTo(250, -165); ctx.stroke();
    txt(ctx, 'SALARY', 0, 142, { f: '900 54px Inter', a: 'center', c: C.navy, ls: 6 });
    if ((o.stamp || 0) > 0) {                                                                    // the red CASH ONLY stamp
      const k = o.stamp;
      ctx.save(); ctx.translate(0, -12); ctx.rotate(-0.12); ctx.scale(lerp(1.5, 1, eob(clamp(k), 1.2)), lerp(1.5, 1, eob(clamp(k), 1.2))); ctx.globalAlpha *= clamp(k * 3) * 0.95;
      rr(ctx, -196, -58, 392, 116, 16); ctx.strokeStyle = C.red; ctx.lineWidth = 11; ctx.stroke();
      txt(ctx, 'CASH ONLY', 0, 24, { f: '900 68px Inter', a: 'center', c: C.red, ls: 3, maxW: 350 });
      ctx.restore();
    }
    if ((o.clip || 0) > 0) paperclip(ctx, 150, -190, eob(clamp(o.clip), 1.4));
    ctx.restore();
  }
  function wageSlip(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -180, -210, 360, 420, 14, '#FFFFFF', { blur: 30, oy: 12 });
    ctx.fillStyle = C.cyan; ctx.fillRect(-180, -210, 360, 16);
    txt(ctx, 'WAGE SLIP', 0, -140, { f: '900 46px Inter', a: 'center', c: C.navy, ls: 3 });
    for (let i = 0; i < 3; i++) { ctx.fillStyle = C.navyFaint; ctx.fillRect(-140, -84 + i * 54, 150 - i * 20, 14); ctx.fillRect(70, -84 + i * 54, 70, 14); }
    ctx.fillStyle = C.navy; ctx.fillRect(-140, 86, 280, 4);
    txt(ctx, '₹', -132, 150, { f: '900 46px Inter', c: C.navy }); ctx.fillStyle = C.cyanDark; ctx.fillRect(40, 122, 100, 22);
    ctx.restore();
  }
  function paperclip(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.1);
    ctx.strokeStyle = '#8C98A8'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-14, 70); ctx.lineTo(-14, -60); ctx.arc(10, -60, 24, Math.PI, 0); ctx.lineTo(34, 90); ctx.arc(10, 90, 24, 0, Math.PI); ctx.lineTo(-14, -30); ctx.stroke();
    ctx.restore();
  }
  function bankIcon(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-80, -30); ctx.lineTo(0, -80); ctx.lineTo(80, -30); ctx.closePath(); ctx.fillStyle = C.navy; ctx.fill();
    for (let i = 0; i < 4; i++) { rr(ctx, -62 + i * 36, -20, 18, 80, 4); ctx.fillStyle = C.navy; ctx.fill(); }
    rr(ctx, -84, 66, 168, 14, 4); ctx.fill();
    ctx.restore();
  }
  function bankCard(ctx, x, y, s, rot) {                              // a bank card (transfer)
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -150, -95, 300, 190, 22, C.cyanDark, { blur: 30, oy: 12 });
    rr(ctx, -110, -40, 60, 46, 8); ctx.fillStyle = C.gold; ctx.fill();
    ctx.fillStyle = 'rgba(255,253,248,0.7)'; ctx.fillRect(-110, 34, 200, 14);
    bankIcon(ctx, 80, -24, 0.42);
    ctx.restore();
  }
  function chequeIcon(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -120, -64, 240, 128, 12); ctx.fillStyle = '#EAF4F7'; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = C.navyFaint; ctx.fillRect(-96, -36, 120, 12); ctx.fillRect(-96, -8, 180, 12);
    ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(10, 38); ctx.bezierCurveTo(30, 10, 46, 52, 64, 26); ctx.bezierCurveTo(76, 12, 86, 40, 98, 30); ctx.stroke();
    ctx.restore();
  }
  function phoneR(ctx, x, y, s) {                                     // digital payment
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -66, -110, 132, 220, 24); ctx.fillStyle = C.navy; ctx.fill();
    rr(ctx, -54, -94, 108, 188, 14); ctx.fillStyle = '#FFFDF8'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -4, 36, 0, Math.PI * 2); ctx.fillStyle = C.cyan; ctx.fill();
    txt(ctx, '₹', 0, 14, { f: '900 46px Inter', a: 'center', c: C.navy });
    ctx.restore();
  }
  function tile(ctx, x, y, k, draw, ok, glow) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    if (glow > 0) { ctx.save(); ctx.shadowColor = `rgba(18,170,211,${0.7 * glow})`; ctx.shadowBlur = 40 * glow; rr(ctx, -150, -125, 300, 250, 30); ctx.strokeStyle = C.cyan; ctx.lineWidth = 10 * glow; ctx.stroke(); ctx.restore(); }
    card(ctx, -150, -125, 300, 250, 30, C.card, { blur: 30, oy: 12 });
    draw();
    if (ok > 0) badge(ctx, 118, -96, ok, true, 30);
    ctx.restore();
  }
  function building(ctx, x, y, s, sign) {                             // a workplace with a notice board
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    ctx.beginPath(); ctx.moveTo(-200, 220); ctx.lineTo(-200, -60); ctx.lineTo(-120, -130); ctx.lineTo(-120, -60); ctx.lineTo(-40, -130); ctx.lineTo(-40, -60); ctx.lineTo(40, -130); ctx.lineTo(40, -60); ctx.lineTo(200, -60); ctx.lineTo(200, 220); ctx.closePath();
    ctx.fillStyle = '#3B4A66'; ctx.fill(); ctx.restore();
    rr(ctx, 120, -220, 46, 170, 8); ctx.fillStyle = '#3B4A66'; ctx.fill();
    for (let i = 0; i < 3; i++) { rr(ctx, -160 + i * 110, 10, 70, 56, 8); ctx.fillStyle = 'rgba(246,217,160,0.85)'; ctx.fill(); }
    rr(ctx, -50, 110, 100, 110, 10); ctx.fillStyle = C.warm; ctx.fill();
    if (sign > 0) {                                                                              // the notified rule: BANK ONLY
      ctx.save(); ctx.translate(0, -250 + (1 - eob(clamp(sign), 1.2)) * -60); ctx.globalAlpha *= clamp(sign * 3);
      card(ctx, -190, -64, 380, 128, 20, C.card, { blur: 24, oy: 10, stroke: C.navy, lw: 5 });
      txt(ctx, 'BANK ONLY', 0, 22, { f: '900 60px Inter', a: 'center', c: C.navy, ls: 2 });
      ctx.restore();
    }
    ctx.restore();
  }
  function hand(ctx, x, y, s, press) {                               // a simple pointing finger; fingertip at (x, y-10)
    ctx.save(); ctx.translate(x, y + press * 18); ctx.scale(s, s);
    rr(ctx, -26, -10, 52, 150, 26); ctx.fillStyle = '#F1C9A5'; ctx.fill();
    rr(ctx, -70, 90, 140, 150, 50); ctx.fill();
    ctx.strokeStyle = 'rgba(122,82,48,0.35)'; ctx.lineWidth = 4; rr(ctx, -26, -10, 52, 150, 26); ctx.stroke();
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
  function desk(ctx) {                                                // a desk top in perspective under the envelope
    const g = ctx.createLinearGradient(0, 1080, 0, 1600); g.addColorStop(0, '#B98E57'); g.addColorStop(1, '#8A5A2B');
    ctx.save(); poly(ctx, [[150, 1080], [850, 1080], [1040, 1600], [-40, 1600]]); ctx.fillStyle = g; ctx.globalAlpha *= 0.9; ctx.fill(); ctx.restore();
    ctx.fillStyle = 'rgba(2,25,59,0.25)'; ctx.fillRect(-40, 1600, 1080, 14);
  }

  // V1–V2: frame zero — a SALARY envelope stamped CASH ONLY on the desk; the boss rules out the bank
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1100); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1100);
    spotlight(ctx, CX, 1000, 760, 0.9);
    desk(ctx);
    const th = t >= E.thump ? Math.exp(-(t - E.thump) * 7) * Math.sin((t - E.thump) * 30) : 0;
    floorShadow(ctx, CX, 1330, 330, 1);
    payEnvelope(ctx, CX, 1060 - 30 * Math.max(0, th), 1.08 + 0.03 * Math.max(0, th), -0.05, { peek: 1, stamp: 1 });
    if (t >= E.bankIn - 0.1) {                                                                   // the bank card is pushed away: no transfer
      const bk = eo(P(t, E.bankIn - 0.1, E.bankIn + 0.4)), out = eio(P(t, E.bankX + 0.5, E.bankX + 1.1));
      ctx.save(); ctx.globalAlpha *= bk * (1 - out);
      bankCard(ctx, lerp(1000, 760, bk) + out * 260, 700 - out * 60, 0.85, 0.14 + out * 0.4);
      if (t >= E.bankX) badge(ctx, lerp(840, 1100, out), 630, spring(t - E.bankX, 2, 0.5), false, 44);
      ctx.restore();
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'INDIA', 'CODE ON WAGES'); ctx.restore();
    });
  }
  // V3: "cash is a legal way to pay wages" — four legal ways; cash lights up
  function modesScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 720, 0.7);
      const sp = (e) => clamp(spring(t - e, 1.7, 0.55), 0, 1.1);
      const g = eio(P(t, E.cashOK, E.cashOK + 0.4));
      tile(ctx, CX - 170, 830, sp(E.t1) * lerp(1, 1.08, g), () => notes(ctx, 0, 10, 0.62, -0.05), sp(E.cashOK), g);
      tile(ctx, CX + 170, 830, sp(E.t2) * lerp(1, 0.94, g), () => chequeIcon(ctx, 0, 0, 0.95), sp(E.t2 + 0.3) * 0.85, 0);
      tile(ctx, CX - 170, 1120, sp(E.t3) * lerp(1, 0.94, g), () => bankIcon(ctx, 0, 0, 0.95), sp(E.t3 + 0.3) * 0.85, 0);
      tile(ctx, CX + 170, 1120, sp(E.t4) * lerp(1, 0.94, g), () => phoneR(ctx, 0, 0, 0.85), sp(E.t4 + 0.3) * 0.85, 0);
      pill(ctx, 'CASH IS LEGAL', CX, PILL_Y, spring(t - E.legalLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "unless the government notifies your workplace for bank-only pay" — cash bounces off, the bank token goes in
  function notifiedScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 980, 720, 0.7);
      floorShadow(ctx, CX - 110, 1225, 300, 0.8);
      building(ctx, CX - 110, 1000, 1.0, P(t, E.notice, E.notice + 0.35));
      // tokens travel from the right towards the door
      const tk = eio(P(t, E.tokens, E.block));
      const bx = lerp(980, CX - 110, eio(P(t, E.tokens + 0.15, E.block + 0.35)));
      const bIn = P(t, E.block + 0.2, E.block + 0.45);
      if (t >= E.tokens - 0.2) {
        ctx.save(); ctx.globalAlpha *= clamp((t - E.tokens + 0.2) * 4) * (1 - bIn);
        ctx.beginPath(); ctx.arc(bx, 1170, 62, 0, Math.PI * 2); ctx.fillStyle = C.card; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.stroke();
        bankIcon(ctx, bx, 1166, 0.42); ctx.restore();
        let cx = lerp(1060, CX + 120, tk), cy = 1090;
        if (t > E.block) { const d = t - E.block; cx = CX + 120 + 170 * eo(clamp(d / 0.5)); cy = 1090 - 70 * Math.sin(clamp(d / 0.5) * Math.PI); }
        ctx.save(); ctx.globalAlpha *= clamp((t - E.tokens + 0.2) * 4); notes(ctx, cx, cy, 0.42, -0.1 + (t > E.block ? (t - E.block) * 0.6 : 0)); ctx.restore();
        if (t >= E.block) badge(ctx, CX + 300, 980, spring(t - E.block, 2, 0.5), false, 40);
        if (t >= E.block + 0.45) badge(ctx, CX - 110, 1060, spring(t - E.block - 0.45, 2, 0.5), true, 40);
      }
      pill(ctx, 'UNLESS NOTIFIED', CX, PILL_Y, spring(t - E.notifLab, 1.6, 0.6), {});
    }, 0, 0.94, 1.05);
  }
  // V5: "cash or not, they must give you a wage slip" — the slip rises out of the envelope and is clipped on
  function slipScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v7), () => {
      spotlight(ctx, CX, 980, 720, 0.7);
      floorShadow(ctx, CX, 1320, 320, 0.9);
      payEnvelope(ctx, CX, 1120, 0.92, -0.03, { peek: 1, slip: P(t, E.slip, E.slip + 0.7), clip: P(t, E.clip, E.clip + 0.35) });
      if (t >= E.clip + 0.2) badge(ctx, CX + 230, 720, spring(t - E.clip - 0.2, 2, 0.5), true, 42);
      pill(ctx, 'WAGE SLIP, ALWAYS', CX, PILL_Y, spring(t - E.slipLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V6: "monthly pay is due by the seventh of the next month" — the page flips; the 7th is circled
  function dueScene(ctx, t) {
    withScene(ctx, win(t, E.v7, E.v8), () => {
      spotlight(ctx, CX, 960, 720, 0.7);
      const fl = eio(P(t, E.flip, E.flip + 0.5)), next = t >= E.flip + 0.25;
      ctx.save(); ctx.translate(CX, 990); ctx.scale(1, fl < 0.5 ? 1 - fl * 2 : (fl - 0.5) * 2);
      card(ctx, -320, -290, 640, 580, 40, C.card, { blur: 40, oy: 18 });
      ctx.save(); rr(ctx, -320, -290, 640, 120, 40); ctx.clip(); ctx.fillStyle = next ? C.cyan : '#B9C0C9'; ctx.fillRect(-320, -290, 640, 120); ctx.restore();
      [-160, 160].forEach(rx => { rr(ctx, rx - 12, -318, 24, 64, 12); ctx.fillStyle = C.navy; ctx.fill(); });
      txt(ctx, next ? 'NEXT MONTH' : 'PAY MONTH', 0, -208, { f: '900 54px Inter', a: 'center', c: '#FFFDF8', ls: 3 });
      for (let i = 0; i < 28; i++) {
        const c = i % 7, r = Math.floor(i / 7), x0 = -280 + c * 80, y0 = -140 + r * 100;
        const hot = next && i === 6;
        rr(ctx, x0, y0, 66, 80, 12); ctx.fillStyle = hot ? C.warm : (next && i < 6 ? C.cyanTint : C.navyFaint); ctx.fill();
        if (next && i <= 6) txt(ctx, String(i + 1), x0 + 33, y0 + 54, { f: `900 ${hot ? 44 : 34}px Inter`, a: 'center', c: C.navy });
      }
      ctx.restore();
      if (next && t >= E.seven - 0.1) {                                                           // the ring drawn round the 7th
        const rk = eio(P(t, E.seven - 0.1, E.seven + 0.45));
        ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.ellipse(CX - 280 + 6 * 80 + 33, 990 - 140 + 40, 58, 64, -0.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rk); ctx.stroke(); ctx.restore();
      }
      pill(ctx, 'BY THE 7TH', CX, PILL_Y, spring(t - E.dueLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V7: payoff — every month: an envelope, and its slip
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v8, E.v9 + 0.3, 0.35, 0.5), () => {
      spotlight(ctx, CX, 1000, 780, 0.7);
      const xs = [CX - 255, CX, CX + 255], es = [E.env1, E.env2, E.env3];
      xs.forEach((x, i) => {
        const k = eob(P(t, es[i], es[i] + 0.45), 1.1);
        if (k <= 0) return;
        ctx.save(); ctx.globalAlpha *= clamp(k * 3);
        floorShadow(ctx, x, 1250, 160, 0.8);
        payEnvelope(ctx, x, lerp(1500, 1090, k), 0.46, -0.04 + i * 0.04, { peek: 0.6, slip: P(t, es[i] + 0.3, es[i] + 0.8), clip: P(t, es[i] + 0.7, es[i] + 0.95) });
        ctx.restore();
        if (t >= es[i] + 0.9) badge(ctx, x + 86, 815, spring(t - es[i] - 0.9, 2, 0.5), true, 32);
      });
      pill(ctx, 'ASK FOR THE SLIP', CX, PILL_Y, spring(t - E.askLab, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); modesScene(ctx, t); notifiedScene(ctx, t); slipScene(ctx, t); dueScene(ctx, t); payoffScene(ctx, t);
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
