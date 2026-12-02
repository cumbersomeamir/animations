/* Courtlens · "Is this legal in India?" · Episode 29 (English, english-29, batch 29): an app charges you ₹99 for
 * cancelling an online order — is that allowed? Basis: Consumer Protection (E-Commerce) Rules, 2020 (G.S.R. 462(E),
 * 23 Jul 2020; amended by G.S.R. 328(E), 17 May 2021 [rule 4(1) only]; the 2026 amendment (notified 9 Sep 2026, in force
 * 1 Jan 2027) does not touch rule 4(8)):
 *   r.4(8) "No e-commerce entity shall impose cancellation charges on consumers cancelling after confirming purchase
 *          unless similar charges are also borne by the e-commerce entity, if they cancel the purchase order
 *          unilaterally for any reason."
 *   r.4(4) a grievance officer must be appointed and displayed; r.4(5) acknowledge a complaint within 48 hours and
 *          redress it within one month
 *   r.3(1)(b) "e-commerce entity" = the platform operator (not a seller on a marketplace)
 * Built on the english-28 engine (captions y≈280–460, chip y 478, pills y≈1418, crossfade windows). Frame zero =
 * thumbnail; this episode's hook headline is set extra large (2 lines, ≈150 px) for phone-grid legibility.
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
  let VAR = 'A';                                                      // frame-zero candidate (A = cancel button, B = parcel); A won the phone-grid test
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
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.35)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 18;
    poly(ctx, [[0, 0], [110, 70], [110, 330], [-110, 330], [-110, 70]]); ctx.fillStyle = o.fill || '#FFF6E4'; ctx.fill(); ctx.restore();
    poly(ctx, [[0, 0], [110, 70], [110, 330], [-110, 330], [-110, 70]]); ctx.strokeStyle = o.edge || C.red; ctx.lineWidth = 8; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 52, 14, 0, Math.PI * 2); ctx.fillStyle = C.paperDeep; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 4; ctx.stroke();
    txt(ctx, label, 0, 236, { f: '900 96px Inter', a: 'center', c: o.c || C.red, maxW: 196 });
    ctx.restore();
  }
  // candidate A — the dominant subject: a giant red CANCEL ORDER button on your phone, with the ₹99 tag hanging off it
  function cancelPhone(ctx, x, y, s, rot, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -270, -440, 540, 880, 70, C.navy, { blur: 70, oy: 34, shadow: 'rgba(2,25,59,0.42)' });
    ctx.save(); rr(ctx, -244, -414, 488, 828, 50); ctx.clip();
    const sg = ctx.createLinearGradient(0, -414, 0, 414); sg.addColorStop(0, '#FFFDF8'); sg.addColorStop(1, '#EFE6D6'); ctx.fillStyle = sg; ctx.fillRect(-244, -414, 488, 828);
    // the order you placed (a parcel thumbnail + two faint lines)
    rr(ctx, -200, -330, 400, 170, 24); ctx.fillStyle = 'rgba(2,25,59,0.05)'; ctx.fill();
    ctx.save(); ctx.translate(-120, -245); box3d(ctx, 0, 0, 0.42); ctx.restore();
    ctx.fillStyle = C.navyFaint; ctx.fillRect(-40, -282, 200, 18); ctx.fillRect(-40, -238, 130, 18);
    // a FEE toast drops in after you tap
    if ((o.toast || 0) > 0) {
      const k = o.toast;
      ctx.save(); ctx.translate(0, lerp(-520, -110, eob(clamp(k), 1.1))); ctx.globalAlpha *= clamp(k * 3);
      card(ctx, -200, -56, 400, 112, 28, C.red, { blur: 30, oy: 12 });
      txt(ctx, 'FEE ₹99', 0, 24, { f: '900 66px Inter', a: 'center', c: '#FFF8EE', ls: 2 });
      ctx.restore();
    }
    // the button
    const pr = o.press || 0;
    ctx.save(); ctx.translate(0, 120 + pr * 10); ctx.scale(1 - pr * 0.04, 1 - pr * 0.04);
    ctx.save(); ctx.shadowColor = 'rgba(181,67,47,0.55)'; ctx.shadowBlur = 50 * (1 - pr * 0.6); ctx.shadowOffsetY = 22 * (1 - pr);
    rr(ctx, -220, -84, 440, 168, 84); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
    rr(ctx, -206, -74, 412, 70, 60); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill();
    txt(ctx, 'CANCEL', 0, -2, { f: '900 76px Inter', a: 'center', c: '#FFF8EE', ls: 4 });
    txt(ctx, 'ORDER', 0, 56, { f: '800 40px Inter', a: 'center', c: 'rgba(255,248,238,0.85)', ls: 10 });
    ctx.restore();
    ctx.restore();
    rr(ctx, -80, -400, 160, 30, 15); ctx.fillStyle = C.navy; ctx.fill();
    ctx.restore();
  }
  function box3d(ctx, x, y, s, o = {}) {                              // an isometric parcel
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    poly(ctx, [[-170, -40], [0, -120], [170, -40], [0, 40]]); ctx.fillStyle = '#D9B583'; ctx.fill();
    poly(ctx, [[-170, -40], [0, 40], [0, 240], [-170, 160]]); ctx.fillStyle = '#C9A26B'; ctx.fill();
    poly(ctx, [[170, -40], [0, 40], [0, 240], [170, 160]]); ctx.fillStyle = '#B48A52'; ctx.fill();
    poly(ctx, [[-95, -75], [75, -155], [95, -146], [-75, -66]]); ctx.fillStyle = 'rgba(2,25,59,0.10)'; ctx.fill();
    if (o.tape) {                                                     // CANCELLED tape across the front
      ctx.save(); ctx.translate(-85, 100); ctx.rotate(0.44); rr(ctx, -150, -34, 300, 68, 6); ctx.fillStyle = C.red; ctx.fill();
      txt(ctx, 'CANCELLED', 0, 16, { f: '900 40px Inter', a: 'center', c: '#FFF8EE', ls: 2, maxW: 280 }); ctx.restore();
    }
    ctx.restore();
  }
  function balanceScale(ctx, cx, py, ang, o = {}) {                   // pivot at (cx, py); left = YOU, right = APP
    const arm = 270;
    ctx.save();
    rr(ctx, cx - 14, py, 28, 470, 10); ctx.fillStyle = C.navy; ctx.fill();
    rr(ctx, cx - 140, py + 456, 280, 30, 14); ctx.fill();
    const ends = [-1, 1].map(sg => [cx + sg * arm * Math.cos(ang), py + sg * arm * Math.sin(ang)]);
    ctx.save(); ctx.translate(cx, py); ctx.rotate(ang); rr(ctx, -arm - 20, -12, 2 * arm + 40, 24, 12); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(cx, py, 26, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill();
    ends.forEach(([ex, ey], i) => {
      ctx.strokeStyle = C.navySoft; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 110, ey + 200); ctx.moveTo(ex, ey); ctx.lineTo(ex + 110, ey + 200); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(ex, ey + 205, 140, 34, 0, 0, Math.PI); ctx.fillStyle = i === 0 ? C.navy : C.cyanDark; ctx.fill();
      ctx.beginPath(); ctx.ellipse(ex, ey + 205, 140, 18, 0, 0, Math.PI * 2); ctx.fillStyle = i === 0 ? '#2A3D5E' : C.cyan; ctx.fill();
      txt(ctx, i === 0 ? 'YOU' : 'APP', ex, ey + 300, { f: '900 52px Inter', a: 'center', c: i === 0 ? C.navy : C.cyanDark, ls: 3 });
      if (i === 0 && o.left) o.left(ex, ey + 190);
      if (i === 1 && o.right) o.right(ex, ey + 190);
    });
    ctx.restore();
  }
  function miniTag(ctx, x, y, s, alpha) {                             // a ₹99 weight sitting in a pan (bottom at y)
    if (s <= 0 || alpha <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -86, -150, 172, 150, 22, '#FFF6E4', { blur: 20, oy: 8, stroke: C.red, lw: 7 });
    txt(ctx, '₹99', 0, -50, { f: '900 66px Inter', a: 'center', c: C.red });
    ctx.restore();
  }
  function policyCard(ctx, x, y, s, hot) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -330, -260, 660, 520, 36, C.card, { blur: 44, oy: 20 });
    ctx.save(); rr(ctx, -330, -260, 660, 116, 36); ctx.clip(); ctx.fillStyle = C.navy; ctx.fillRect(-330, -260, 660, 116); ctx.restore();
    txt(ctx, 'CANCELLATION POLICY', 0, -184, { f: '900 44px Inter', a: 'center', c: '#FFFDF8', ls: 2, maxW: 600 });
    const rows = [['YOU CANCEL', '₹99', C.red], ['APP CANCELS', '₹0', C.navy]];
    rows.forEach(([a, b, col], i) => {
      const ry = -60 + i * 150;
      if (i === 1 && hot > 0) { rr(ctx, -300, ry - 70, 600, 120, 20); ctx.fillStyle = `rgba(181,67,47,${0.16 * hot})`; ctx.fill(); }
      txt(ctx, a, -270, ry + 14, { f: '900 48px Inter', c: C.navy, ls: 1 });
      txt(ctx, b, 270, ry + 16, { f: '900 64px Inter', a: 'right', c: col });
      if (i === 0) { ctx.fillStyle = C.navyFaint; ctx.fillRect(-270, ry + 62, 540, 4); }
    });
    ctx.restore();
  }
  function magnifier(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.rotate(0.7); rr(ctx, 70, -18, 150, 36, 18); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.fillStyle = 'rgba(216,239,246,0.35)'; ctx.fill(); ctx.strokeStyle = C.navy; ctx.lineWidth = 16; ctx.stroke();
    ctx.restore();
  }
  function envelopeIcon(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -130, -86, 260, 172, 16, '#FFFFFF', { blur: 26, oy: 12, stroke: C.navy, lw: 6 });
    ctx.strokeStyle = C.navy; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-124, -80); ctx.lineTo(0, 14); ctx.lineTo(124, -80); ctx.stroke();
    ctx.restore();
  }
  function officer(ctx, x, y, s, glow) {                              // the grievance officer's desk badge
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (glow > 0) { const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 320); g.addColorStop(0, `rgba(18,170,211,${0.35 * glow})`); g.addColorStop(1, 'rgba(18,170,211,0)'); ctx.fillStyle = g; ctx.fillRect(-340, -340, 680, 680); }
    card(ctx, -230, -200, 460, 400, 40, C.card, { blur: 40, oy: 18 });
    ctx.beginPath(); ctx.arc(0, -70, 62, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-120, 70); ctx.quadraticCurveTo(0, -40, 120, 70); ctx.lineTo(120, 90); ctx.lineTo(-120, 90); ctx.closePath(); ctx.fill();
    txt(ctx, 'GRIEVANCE', 0, 140, { f: '900 40px Inter', a: 'center', c: C.cyanDark, ls: 3 });
    txt(ctx, 'OFFICER', 0, 180, { f: '800 30px Inter', a: 'center', c: C.navySoft, ls: 6 });
    ctx.restore();
  }
  function clock48(ctx, x, y, s, frac) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.arc(0, 0, 150, 0, Math.PI * 2); ctx.fillStyle = C.card; ctx.fill();
    ctx.lineWidth = 26; ctx.strokeStyle = C.cyanTint; ctx.beginPath(); ctx.arc(0, 0, 120, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = C.cyan; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(frac)); ctx.stroke();
    txt(ctx, '48h', 0, 26, { f: '900 76px Inter', a: 'center', c: C.navy });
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
  function stage(ctx, a) {                                            // tonal separation: a warm pool of light, darker edges
    const g = ctx.createRadialGradient(CX, 1120, 120, CX, 1120, 1250);
    g.addColorStop(0, `rgba(255,250,238,${0.85 * a})`); g.addColorStop(0.45, `rgba(246,217,160,${0.22 * a})`); g.addColorStop(1, `rgba(2,25,59,${0.12 * a})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);                       // full-frame (no hard edge)
  }

  // V1–V2: frame zero (thumbnail) — the ₹99 tag hangs off the CANCEL ORDER button; you tap, the fee drops in
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1);
    if (VAR === 'B') {
      floorShadow(ctx, CX, 1500, 360, 1.1);
      box3d(ctx, CX - 20, 1110, 1.55, { tape: true });
      priceTag(ctx, CX + 210, 960, 1.05, 0.22 + Math.sin(t * 2) * 0.03, '₹99', { len: 70 });
    } else {
      floorShadow(ctx, CX, 1610, 360, 1.1);
      const pr = Math.max(0, 1 - Math.abs(t - E.tap - 0.15) / 0.15);
      const sw = 0.16 + Math.sin(t * 2.1) * 0.03 + wobble(t - E.tap - 0.15, 0.22, 1.3, 1.8);
      cancelPhone(ctx, CX - 40, 1150, 1.0, -0.05, { press: pr, toast: P(t, E.fee, E.fee + 0.4) });
      priceTag(ctx, CX + 168, 1255, 1.12 + 0.06 * eio(P(t, E.fee, E.fee + 0.4)), sw, '₹99', { len: 60 });   // in front of the phone: depth
      if (t >= E.tap - 0.5) {
        const hk = clamp(spring(t - E.tap + 0.5, 1.4, 0.7)) * (1 - P(t, E.tap + 0.6, E.tap + 1.0));
        ctx.save(); ctx.globalAlpha *= hk; hand(ctx, CX - 110, 1300 + (1 - hk) * 260, 1.0, pr); ctx.restore();
      }
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'INDIA', 'E-COMMERCE RULES'); ctx.restore();
    });
  }
  // V3: "an app can't charge you to cancel, unless it bears similar charges when it cancels" — a balance that must level
  function scaleScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const dk = spring(t - E.drop, 1.2, 0.45);                        // the APP pan gets its own ₹99 → the beam levels
      const tilt = lerp(0, -0.24, eio(P(t, E.v4 - 0.1, E.v4 + 0.6)));
      const ang = t < E.drop ? tilt : lerp(tilt, 0, clamp(dk, 0, 1.2));
      const fade = t < E.drop ? 1 - 0.65 * eio(P(t, E.oneX, E.oneX + 0.3)) : lerp(0.35, 1, clamp(dk));
      balanceScale(ctx, CX, 760, ang, {
        left: (x, y) => { miniTag(ctx, x, y, 1, fade); if (t >= E.oneX && t < E.drop + 0.3) badge(ctx, x + 80, y - 150, spring(t - E.oneX, 2, 0.5) * (1 - P(t, E.drop, E.drop + 0.3)), false, 36); if (t >= E.okLeft) badge(ctx, x + 80, y - 150, spring(t - E.okLeft, 2, 0.5), true, 36); },
        right: (x, y) => { if (t >= E.drop - 0.35) { const f = eob(P(t, E.drop - 0.35, E.drop), 0.8); miniTag(ctx, x, lerp(y - 420, y, f), 1, clamp(f * 3)); } },
      });
      if (t >= E.ways) {                                                // same rule, both ways ⇄
        const wk = clamp(spring(t - E.ways, 1.6, 0.6), 0, 1.1);
        ctx.save(); ctx.globalAlpha *= clamp(wk); ctx.strokeStyle = C.cyan; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const yA = 650, yB = 700, xL = CX - 150 * wk, xR = CX + 150 * wk;
        ctx.beginPath(); ctx.moveTo(xL, yA); ctx.lineTo(xR, yA); ctx.lineTo(xR - 30, yA - 26); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(xR, yB); ctx.lineTo(xL, yB); ctx.lineTo(xL + 30, yB + 26); ctx.stroke(); ctx.restore();
      }
      pill(ctx, 'ONE-WAY FEE', CX, PILL_Y, spring(t - E.oneLab, 1.6, 0.6) * (1 - P(t, E.oneOut, E.oneOut + 0.3)), { icon: 'no' });
      pill(ctx, 'SAME BOTH WAYS', CX, PILL_Y, spring(t - E.waysLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "got that fee? ask if the app pays when it cancels" — the policy, under a magnifier
  function policyScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 980, 740, 0.7);
      const k = clamp(spring(t - E.v5 + 0.25, 1.4, 0.62), 0, 1.1);
      policyCard(ctx, CX, 990, k, eio(P(t, E.weRow, E.weRow + 0.3)));
      const mk = eio(P(t, E.mag, E.weRow));
      if (t >= E.mag - 0.3) { ctx.save(); ctx.globalAlpha *= clamp((t - E.mag + 0.3) * 3); magnifier(ctx, lerp(CX + 360, CX + 190, mk), lerp(860, 1080, mk), 1.0); ctx.restore(); }
      if (t >= E.weRow + 0.2) badge(ctx, CX + 300, 1000, spring(t - E.weRow - 0.2, 2, 0.5), false, 40);
      pill(ctx, 'CHECK BOTH WAYS', CX, PILL_Y, spring(t - E.checkLab, 1.6, 0.6), {});
    }, 0, 0.94, 1.05);
  }
  // V5: "if not, complain to its grievance officer — acknowledged within 48 hours"
  function complaintScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v9 + 0.3, 0.35, 0.5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const ok = clamp(spring(t - E.v6 + 0.25, 1.4, 0.62), 0, 1.1), arrived = P(t, E.officer, E.officer + 0.3);
      const up = eio(P(t, E.clock - 0.4, E.clock + 0.2));
      officer(ctx, CX, lerp(1040, 900, up), ok * lerp(1, 0.82, up), arrived * (1 - up * 0.5));
      if (t >= E.env - 0.2 && t < E.officer + 0.35) {                   // your complaint flies in
        const f = eio(P(t, E.env - 0.2, E.officer));
        ctx.save(); ctx.globalAlpha *= clamp((t - E.env + 0.2) * 4) * (1 - P(t, E.officer, E.officer + 0.35));
        envelopeIcon(ctx, lerp(-60, CX, f), lerp(1350, 1040, f) - Math.sin(f * Math.PI) * 160, lerp(0.9, 0.4, f), lerp(-0.3, 0, f)); ctx.restore();
      }
      clock48(ctx, CX, 1205, 0.9 * clamp(spring(t - E.clock, 1.5, 0.6), 0, 1.1), P(t, E.clock + 0.2, E.ack - 0.1));
      if (t >= E.ack) badge(ctx, CX + 118, 1100, spring(t - E.ack, 2, 0.5), true, 40);
      pill(ctx, 'WITHIN 48 HOURS', CX, PILL_Y, spring(t - E.hrsLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); scaleScene(ctx, t); policyScene(ctx, t); complaintScene(ctx, t);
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
    if (cp.hook && VAR === 'B') cp = Object.assign({}, cp, { text: 'PAY TO CANCEL?', hl: ['CANCEL?'] });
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
