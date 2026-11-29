/* Courtlens · "Is this legal in India?" · Episode 26 (English, english-26, batch 26): you take a road-accident victim to
 * hospital — can they make you pay, or force your name? Basis:
 *   Central Motor Vehicles Rules 1989, Chapter IX (inserted by the Central Motor Vehicles (Twelfth Amendment) Rules
 *   2020, G.S.R. 594(E), 29 Sep 2020, made under s.134A of the Motor Vehicles Act 1988):
 *     r.168(2) a Good Samaritan who informed the police or took the victim to hospital "shall not be subjected to any
 *              further requirements by the police or the hospital, and shall be permitted to leave immediately"
 *     r.168(3) no police officer or other person shall compel disclosure of name, identity, address or other personal
 *              details (voluntary disclosure allowed); becoming an eye-witness is solely the Good Samaritan's choice
 *     r.168(4) the hospital shall not force them to (a) disclose personal information incl. for the MLC form,
 *              (b) fulfil admission procedure, (c) bear medical expenses of the victim
 *     r.169(2) a volunteering witness is examined at a time and place of their convenience
 *   MV Act s.134A(1) (as quoted by PIB, 1 Oct 2020): no civil or criminal liability for injury to or death of the victim
 *     resulting from the Good Samaritan's negligence in acting or failing to act while rendering emergency care
 * Built on the english-25 engine (captions y≈280–460, chip y 478, pills y≈1418, crossfade windows). Frame zero = thumbnail.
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
  function cash(ctx, x, y, s, rot = 0) {                           // your money (a stack of notes)
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    for (let i = 3; i >= 0; i--) { ctx.save(); ctx.translate(i * 5, -i * 14);
      ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.22)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
      rr(ctx, -150, -70, 300, 140, 12); ctx.fillStyle = i % 2 ? '#BFD6B0' : '#CFE0C2'; ctx.fill(); ctx.restore();
      rr(ctx, -136, -56, 272, 112, 8); ctx.strokeStyle = 'rgba(2,25,59,0.25)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
    txt(ctx, '₹', -76, 24, { f: '900 68px Inter', a: 'center', c: 'rgba(2,25,59,0.55)' });
    ctx.beginPath(); ctx.arc(64, 0, 38, 0, Math.PI * 2); ctx.fillStyle = 'rgba(2,25,59,0.12)'; ctx.fill();
    ctx.restore();
  }
  function hand(ctx, x, y, s, press) {                               // a simple pointing finger (your tap); fingertip at (x, y-10)
    ctx.save(); ctx.translate(x, y + press * 18); ctx.scale(s, s);
    rr(ctx, -26, -10, 52, 150, 26); ctx.fillStyle = '#F1C9A5'; ctx.fill();
    rr(ctx, -70, 90, 140, 150, 50); ctx.fill();
    ctx.strokeStyle = 'rgba(122,82,48,0.35)'; ctx.lineWidth = 4; rr(ctx, -26, -10, 52, 150, 26); ctx.stroke();
    ctx.restore();
  }
  function pen(ctx, x, y, s, rot) {                                  // tip at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 8;
    rr(ctx, 24, -12, 180, 24, 10); ctx.fillStyle = C.cyanDark; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(24, -12); ctx.lineTo(0, 0); ctx.lineTo(24, 12); ctx.closePath(); ctx.fillStyle = '#F1DDB4'; ctx.fill();
    ctx.beginPath(); ctx.arc(4, 0, 4, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
    ctx.restore();
  }
  function padlock(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = C.navy; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-22, -20); ctx.arc(0, -20, 22, Math.PI, 0); ctx.lineTo(22, 0); ctx.stroke();
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
    rr(ctx, -36, -6, 72, 58, 12); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 16, 8, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill(); ctx.fillRect(-3.5, 18, 7, 16);
    ctx.restore();
  }
  // the hospital admission form on a clipboard: the one object that changes through the film
  function clipForm(ctx, x, y, s, rot, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -220, -260, 440, 520, 26, '#B98633', { blur: 44, oy: 20, shadow: 'rgba(2,25,59,0.32)' });
    card(ctx, -196, -222, 392, 462, 10, '#FFFDF8', { blur: 8, oy: 3 });
    rr(ctx, -92, -284, 184, 66, 16); ctx.fillStyle = C.navy; ctx.fill();
    rr(ctx, -46, -302, 92, 34, 14); ctx.fillStyle = '#3A4A66'; ctx.fill();
    txt(ctx, 'ADMISSION', 0, -150, { f: '900 42px Inter', a: 'center', c: C.navy, ls: 4 });
    ctx.fillStyle = C.navyFaint; ctx.fillRect(-160, -126, 320, 4);
    const rows = [['NAME', -56, o.name || 0], ['PHONE', 26, o.phone || 0], ['DEPOSIT ₹', 108, 0]];
    rows.forEach(([lab, ry, lock], i) => {
      if (i === 2 && (o.depGlow || 0) > 0) { rr(ctx, -178, ry - 48, 356, 68, 12); ctx.fillStyle = `rgba(181,67,47,${0.24 * o.depGlow})`; ctx.fill(); }
      txt(ctx, lab, -160, ry, { f: '900 34px Inter', c: i === 2 ? C.redDark : C.navy, ls: 1 });
      const lx0 = i === 2 ? 50 : -10;
      ctx.strokeStyle = C.navySoft; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx0, ry + 4); ctx.lineTo(160, ry + 4); ctx.stroke();
      if (i < 2 && lock > 0) padlock(ctx, 112, ry - 22, eob(clamp(lock), 1.6) * 0.78);
    });
    if ((o.dep || 0) > 0) {                                                                      // the deposit demand struck out
      ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-172, 96); ctx.lineTo(lerp(-172, 172, eio(clamp(o.dep))), 96); ctx.stroke();
    }
    ctx.fillStyle = C.navyFaint; for (let i = 0; i < 2; i++) ctx.fillRect(-160, 168 + i * 32, 320 - i * 130, 8);
    ctx.restore();
  }
  function stretcher(ctx, x, y, s) {                                   // side view, floor line at y
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = '#AEB8C6'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-96, -76); ctx.lineTo(-66, -18); ctx.moveTo(96, -76); ctx.lineTo(66, -18); ctx.moveTo(-66, -18); ctx.lineTo(66, -18); ctx.stroke();
    [-74, 74].forEach(wx => { ctx.beginPath(); ctx.arc(wx, -10, 10, 0, Math.PI * 2); ctx.fillStyle = '#0B1A33'; ctx.fill(); });
    rr(ctx, -132, -88, 264, 14, 6); ctx.fillStyle = '#C9D1DC'; ctx.fill();
    rr(ctx, -128, -110, 256, 26, 12); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-126, -104); ctx.quadraticCurveTo(-40, -132, 60, -122); ctx.lineTo(72, -122); ctx.arc(96, -122, 22, Math.PI, 0); ctx.lineTo(126, -104); ctx.closePath();
    ctx.fillStyle = C.cyanTint; ctx.fill();
    ctx.restore();
  }
  // the hook: a hospital emergency entrance at night
  function facade(ctx, t) {
    const L = 90, R = 910, T = 590, B = 1200;
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
    rr(ctx, L, T, R - L, B - T, 34); ctx.fillStyle = '#1A2846'; ctx.fill(); ctx.restore();
    ctx.save(); rr(ctx, L + 18, T + 18, R - L - 36, B - T - 36, 22); ctx.clip();
    const sky = ctx.createLinearGradient(0, T, 0, 760); sky.addColorStop(0, '#081429'); sky.addColorStop(1, '#16264A');
    ctx.fillStyle = sky; ctx.fillRect(L, T, R - L, B - T);
    const bg = ctx.createLinearGradient(0, 690, 0, B); bg.addColorStop(0, '#34435F'); bg.addColorStop(1, '#4E5B75');
    ctx.fillStyle = bg; ctx.fillRect(L, 690, R - L, B - 690);
    for (let i = 0; i < 6; i++) { rr(ctx, 142 + i * 126, 712, 80, 44, 6); ctx.fillStyle = (i === 1 || i === 4) ? 'rgba(246,217,160,0.9)' : 'rgba(246,217,160,0.3)'; ctx.fill(); }
    const op = eio(P(t, E.doors, E.doors + 0.75));                                             // the sliding doors open
    const dl = ctx.createLinearGradient(0, 900, 0, 1150); dl.addColorStop(0, '#FFF6E4'); dl.addColorStop(1, '#F6D9A0');
    ctx.fillStyle = dl; ctx.fillRect(320, 900, 360, 250);
    const sp = ctx.createRadialGradient(500, 1170, 20, 500, 1170, 420);                         // warm light spills onto the forecourt
    sp.addColorStop(0, `rgba(246,217,160,${0.35 + 0.35 * op})`); sp.addColorStop(1, 'rgba(246,217,160,0)');
    ctx.fillStyle = '#26324C'; ctx.fillRect(L, 1150, R - L, 60); ctx.fillStyle = sp; ctx.fillRect(L, 1000, R - L, 220);
    const sx = t < E.doors ? 150 : lerp(150, 500, eio(P(t, E.doors + 0.15, E.doors + 1.9)));     // a stretcher is wheeled in
    const ss = lerp(1.0, 0.62, eio(P(t, E.doors + 0.9, E.doors + 1.9)));
    const sa = 1 - P(t, E.doors + 1.7, E.doors + 2.3);
    if (sa > 0) { ctx.save(); ctx.globalAlpha *= sa; stretcher(ctx, sx, 1162 - (1 - ss) * 30, ss); ctx.restore(); }
    ctx.save(); rr(ctx, 160, 896, 680, 258, 4); ctx.clip();
    [[320 - op * 150], [500 + op * 150]].forEach(([x0]) => {
      ctx.fillStyle = 'rgba(180,227,241,0.40)'; ctx.fillRect(x0, 900, 180, 250);
      ctx.strokeStyle = 'rgba(2,25,59,0.6)'; ctx.lineWidth = 6; ctx.strokeRect(x0 + 3, 903, 174, 244);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x0 + 24, 920, 10, 200);
    });
    ctx.restore();
    ctx.fillStyle = C.navy; ctx.fillRect(240, 866, 520, 30);                                   // canopy
    const gl = 0.8 + 0.2 * Math.cos(t * 3.2);
    const hg = ctx.createRadialGradient(500, 815, 40, 500, 815, 360);                           // the sign's red glow
    hg.addColorStop(0, `rgba(181,67,47,${0.45 * gl})`); hg.addColorStop(1, 'rgba(181,67,47,0)');
    ctx.fillStyle = hg; ctx.fillRect(L, T, R - L, 560);
    ctx.save(); ctx.shadowColor = 'rgba(255,120,90,0.7)'; ctx.shadowBlur = 30 * gl;
    rr(ctx, 262, 772, 476, 86, 14); ctx.fillStyle = '#C24A33'; ctx.fill(); ctx.restore();
    ctx.fillStyle = '#FFF8EE'; ctx.fillRect(296, 809, 46, 13); ctx.fillRect(312.5, 792, 13, 46);
    txt(ctx, 'EMERGENCY', 532, 834, { f: '900 50px Inter', a: 'center', c: '#FFF8EE', ls: 2, maxW: 350 });
    ctx.restore();
  }
  function calendarIcon(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -110, -100, 220, 210, 26, C.card, { blur: 30, oy: 12 });
    ctx.save(); rr(ctx, -110, -100, 220, 64, 26); ctx.clip(); ctx.fillStyle = C.cyan; ctx.fillRect(-110, -100, 220, 64); ctx.restore();
    [-50, 50].forEach(rx => { rr(ctx, rx - 9, -122, 18, 46, 9); ctx.fillStyle = C.navy; ctx.fill(); });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { rr(ctx, -84 + c * 44, -20 + r * 40, 32, 28, 6); ctx.fillStyle = (r === 1 && c === 2) ? C.gold : C.navyFaint; ctx.fill(); }
    ctx.restore();
  }
  function houseIcon(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.22)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    rr(ctx, -96, -20, 192, 130, 14); ctx.fillStyle = C.card; ctx.fill(); ctx.restore();
    poly(ctx, [[-128, -10], [0, -122], [128, -10]]); ctx.fillStyle = C.navy; ctx.fill();
    rr(ctx, -26, 30, 52, 80, 8); ctx.fillStyle = C.cyan; ctx.fill();
    rr(ctx, 44, 18, 36, 36, 6); ctx.fillStyle = C.warm; ctx.fill();
    ctx.restore();
  }
  function gavel(ctx, px, py, s, ang) {                                // pivot at the handle end; the head strikes downwards
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.scale(s, s);
    rr(ctx, -340, -16, 340, 32, 16); ctx.fillStyle = '#8A5A2B'; ctx.fill();
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.32)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
    rr(ctx, -420, -84, 150, 168, 24); ctx.fillStyle = '#6E4521'; ctx.fill(); ctx.restore();
    ctx.fillStyle = C.gold; ctx.fillRect(-420, -54, 150, 14); ctx.fillRect(-420, 40, 150, 14);
    ctx.restore();
  }
  function firstAid(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -40, -112, 80, 30, 12); ctx.strokeStyle = C.navy; ctx.lineWidth = 10; ctx.stroke();
    card(ctx, -130, -92, 260, 184, 28, C.card, { blur: 26, oy: 12 });
    ctx.fillStyle = C.red; ctx.fillRect(-16, -54, 32, 108); ctx.fillRect(-54, -16, 108, 32);
    ctx.restore();
  }
  function shield(ctx, x, y, s, flash) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (flash > 0) { const g = ctx.createRadialGradient(0, -120, 20, 0, -120, 360); g.addColorStop(0, `rgba(18,170,211,${0.55 * flash})`); g.addColorStop(1, 'rgba(18,170,211,0)'); ctx.fillStyle = g; ctx.fillRect(-380, -480, 760, 760); }
    ctx.beginPath(); ctx.moveTo(0, -170); ctx.quadraticCurveTo(110, -130, 190, -140); ctx.quadraticCurveTo(200, 70, 0, 190); ctx.quadraticCurveTo(-200, 70, -190, -140); ctx.quadraticCurveTo(-110, -130, 0, -170); ctx.closePath();
    ctx.fillStyle = 'rgba(18,170,211,0.28)'; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 12; ctx.stroke();
    ctx.restore();
  }
  // payoff map
  const MAP = [[205, 1185], [600, 1250], [330, 780], [745, 735]];
  function bez(u) {
    const [a, b, c, d] = MAP, m = 1 - u;
    const x = m * m * m * a[0] + 3 * m * m * u * b[0] + 3 * m * u * u * c[0] + u * u * u * d[0];
    const y = m * m * m * a[1] + 3 * m * m * u * b[1] + 3 * m * u * u * c[1] + u * u * u * d[1];
    const dx = 3 * m * m * (b[0] - a[0]) + 6 * m * u * (c[0] - b[0]) + 3 * u * u * (d[0] - c[0]);
    const dy = 3 * m * m * (b[1] - a[1]) + 6 * m * u * (c[1] - b[1]) + 3 * u * u * (d[1] - c[1]);
    return [x, y, Math.atan2(dy, dx)];
  }
  function scooter(ctx, x, y, s, rot) {                                // a scooter lying on its side
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    [-62, 62].forEach(wx => { ctx.beginPath(); ctx.arc(wx, 30, 26, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill(); ctx.beginPath(); ctx.arc(wx, 30, 9, 0, Math.PI * 2); ctx.fillStyle = '#AEB8C6'; ctx.fill(); });
    ctx.beginPath(); ctx.moveTo(-86, 18); ctx.lineTo(-40, -22); ctx.lineTo(40, -22); ctx.lineTo(70, -60); ctx.lineTo(86, -56); ctx.lineTo(70, 18); ctx.closePath(); ctx.fillStyle = C.gold; ctx.fill();
    rr(ctx, -46, -40, 70, 20, 8); ctx.fillStyle = C.navy; ctx.fill();
    ctx.restore();
  }
  function hospitalIcon(ctx, x, y, s, k) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -100, -90, 200, 180, 22, C.card, { blur: 30, oy: 12, stroke: C.navyFaint, lw: 3 });
    rr(ctx, -34, 30, 68, 60, 8); ctx.fillStyle = k > 0 ? C.warm : C.cyanTint; ctx.fill();
    ctx.fillStyle = C.red; ctx.fillRect(-14, -66, 28, 74); ctx.fillRect(-37, -43, 74, 28);
    ctx.restore();
  }
  function carTop(ctx, x, y, ang, s) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6;
    rr(ctx, -46, -24, 92, 48, 14); ctx.fillStyle = C.cyanDark; ctx.fill(); ctx.restore();
    rr(ctx, 6, -18, 24, 36, 6); ctx.fillStyle = C.cyanTint; ctx.fill();
    rr(ctx, -34, -18, 18, 36, 5); ctx.fillStyle = 'rgba(216,239,246,0.6)'; ctx.fill();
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

  // V1–V2: frame zero — the emergency entrance; the desk pushes an admission form with a DEPOSIT line at you
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1100); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1100);
    facade(ctx, t);
    floorShadow(ctx, 640, 1640, 300, 0.9);
    const dk = eio(P(t, E.deposit - 0.3, E.deposit + 0.45));
    const pulse = t < E.deposit ? 1 : 0.75 + 0.25 * Math.cos((t - E.deposit) * 8);
    clipForm(ctx, lerp(640, 590, dk), lerp(1350, 1300, dk), lerp(0.92, 1.0, dk), lerp(0.07, 0.025, dk) + wobble(t - E.deposit, 0.03, 1.2, 2.4), { depGlow: pulse });
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'INDIA', 'GOOD SAMARITAN'); ctx.restore();
    });
  }
  // V3: "you can't be made to pay" — the deposit line is struck, your money comes back
  function payScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 720, 0.7);
      floorShadow(ctx, CX, 1330, 330, 0.8);
      clipForm(ctx, CX, 950, 1.15, -0.03, { depGlow: 1 - P(t, E.billX, E.billX + 0.4), dep: P(t, E.billX, E.billX + 0.35) });
      const inK = eo(P(t, E.bill, E.bill + 0.55)), back = eio(P(t, E.billX + 0.15, E.billX + 0.7));
      if (inK > 0 && back < 1) { ctx.save(); ctx.globalAlpha *= 1 - back; cash(ctx, CX + 150, lerp(1600, 1190, inK) + back * 380, 0.95, -0.08 + back * 0.25); ctx.restore(); }
      if (t >= E.billX) badge(ctx, CX + 238, 1018, spring(t - E.billX, 2, 0.5), false, 44);
      pill(ctx, 'NOT YOUR BILL', CX, PILL_Y, spring(t - E.payLab, 1.6, 0.6), { icon: 'no' });
    }, 0, 0.94, 1.05);
  }
  // V4: "or give your name and phone number" — the pen backs off, the fields lock
  function nameScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 960, 720, 0.7);
      const pan = eio(P(t, E.v5 - 0.2, E.v5 + 0.6));
      const s = lerp(1.15, 1.28, pan), y = lerp(950, 985, pan), rot = -0.03 + 0.01 * pan;
      floorShadow(ctx, CX, 1380, 340, 0.6);
      clipForm(ctx, CX, y, s, rot, { dep: 1, name: P(t, E.nameLock, E.nameLock + 0.45), phone: P(t, E.phoneLock, E.phoneLock + 0.45) });
      const pl = eio(P(t, E.nameLock - 0.15, E.nameLock + 0.55));
      const hov = Math.sin(t * 5) * 6 * (1 - pl);
      ctx.save(); ctx.globalAlpha *= 1 - P(t, E.nameLock + 0.3, E.nameLock + 0.6);
      pen(ctx, lerp(CX + 40, CX + 330, pl), lerp(y - 56 * s - 4, y - 56 * s - 240, pl) + hov, 1.15, lerp(-0.55, -0.9, pl));
      ctx.restore();
      pill(ctx, 'NAME? OPTIONAL', CX, PILL_Y, spring(t - E.nameLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5: "be a witness only if you choose, when and where it suits you"
  function witnessScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v7), () => {
      spotlight(ctx, CX, 960, 720, 0.7);
      const up = eio(P(t, E.place - 0.1, E.place + 0.5));
      const k = clamp(spring(t - E.v6 + 0.32, 1.4, 0.62), 0, 1.1) * lerp(1, 0.82, up);
      const cy = lerp(930, 760, up);
      const ch = P(t, E.choose, E.choose + 0.25);
      ctx.save(); ctx.translate(CX, cy); ctx.scale(k, k);
      card(ctx, -320, -180, 640, 360, 32, C.card, { blur: 40, oy: 18 });
      txt(ctx, 'WITNESS?', 0, -64, { f: '900 80px Inter', a: 'center', c: C.navy, ls: 3 });
      [['YES', -140], ['NO', 140]].forEach(([lab, bx], i) => {
        const on = i === 0 ? ch : 0;
        ctx.save(); if (on > 0) { ctx.shadowColor = 'rgba(18,170,211,0.6)'; ctx.shadowBlur = 30 * on; }
        rr(ctx, bx - 110, 30, 220, 96, 48); ctx.fillStyle = on > 0.5 ? C.cyan : C.paperDeep; ctx.fill(); ctx.restore();
        rr(ctx, bx - 110, 30, 220, 96, 48); ctx.strokeStyle = C.navy; ctx.lineWidth = 4; ctx.stroke();
        txt(ctx, lab, bx, 96, { f: '900 48px Inter', a: 'center', c: C.navy, ls: 2 });
      });
      ctx.restore();
      if (up < 1) {                                                                                   // your finger hovers: both are open, you decide
        const hx = t < E.choose - 0.5 ? CX + 140 * Math.cos((t - E.v6) * 2.4) : lerp(CX + 140 * Math.cos((E.choose - 0.5 - E.v6) * 2.4), CX - 140, eio(P(t, E.choose - 0.5, E.choose - 0.1)));
        const press = Math.max(0, 1 - Math.abs(t - E.choose) / 0.15);
        const ho = eio(P(t, E.choose + 0.25, E.place - 0.05));                                       // the finger withdraws before the icons arrive
        ctx.save(); ctx.globalAlpha *= clamp(spring(t - E.v6 - 0.2, 1.4, 0.7)) * (1 - ho);
        hand(ctx, hx, cy + 112 + ho * 160, 1.0, press); ctx.restore();
      }
      calendarIcon(ctx, CX - 170, 1150, clamp(spring(t - E.place, 1.6, 0.55), 0, 1.1));
      houseIcon(ctx, CX + 170, 1160, clamp(spring(t - E.house, 1.6, 0.55), 0, 1.1));
      pill(ctx, 'YOUR CHOICE', CX, PILL_Y, spring(t - E.witLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V6: "made a mistake while helping? you're not liable" — the gavel bounces off the shield
  function liableScene(ctx, t) {
    withScene(ctx, win(t, E.v7, E.v8), () => {
      spotlight(ctx, CX, 1000, 740, 0.7);
      const px = CX + 345, py = 830;
      floorShadow(ctx, CX, 1300, 260, 0.9);
      firstAid(ctx, CX, 1170, 1.0);
      let ang;
      if (t < E.strike - 0.14) ang = lerp(-0.12, -0.78, eio(P(t, E.raise, E.raise + 0.9)));
      else if (t < E.strike) { const u = P(t, E.strike - 0.14, E.strike); ang = lerp(-0.78, 0, u * u); }
      else { const d = t - E.strike; ang = -0.24 + 0.24 * Math.exp(-d * 4.5) * Math.cos(2 * Math.PI * 1.5 * d); }
      const sk = clamp(spring(t - E.shield, 2.0, 0.5), 0, 1.15), fl = t >= E.strike ? Math.exp(-(t - E.strike) * 3) : 0;
      shield(ctx, CX, 1120, sk, fl);
      gavel(ctx, px, py, 1.0, ang);
      pill(ctx, 'NOT LIABLE', CX, PILL_Y, spring(t - E.liaLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V7: payoff — get them to hospital, then you're free to go
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v8, E.v9 + 0.3, 0.35, 0.5), () => {
      spotlight(ctx, CX, 1000, 780, 0.7);
      card(ctx, 120, 610, 760, 700, 40, C.card, { blur: 40, oy: 18 });
      ctx.save(); rr(ctx, 120, 610, 760, 700, 40); ctx.clip();
      ctx.fillStyle = '#EFE8D9'; ctx.fillRect(120, 610, 760, 700);
      ctx.strokeStyle = '#D9D0BE'; ctx.lineWidth = 64; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(MAP[0][0], MAP[0][1]); ctx.bezierCurveTo(MAP[1][0], MAP[1][1], MAP[2][0], MAP[2][1], MAP[3][0], MAP[3][1]); ctx.stroke();
      ctx.setLineDash([22, 22]); ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(MAP[0][0], MAP[0][1]); ctx.bezierCurveTo(MAP[1][0], MAP[1][1], MAP[2][0], MAP[2][1], MAP[3][0], MAP[3][1]); ctx.stroke(); ctx.setLineDash([]);
      const u = eio(P(t, E.route, E.arrive));
      if (u > 0) {                                                                                   // the route you drive, drawn as you go
        ctx.strokeStyle = C.cyan; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath();
        for (let i = 0; i <= 60; i++) { const [x, y] = bez(u * i / 60); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.restore();
      scooter(ctx, 250, 1110, 0.85, -0.35 + Math.PI * 0.0);
      hospitalIcon(ctx, 760, 720, 0.95, P(t, E.arrive, E.arrive + 0.3));
      const [cx, cy, ca] = bez(u);
      if (t < E.arrive + 0.35) { ctx.save(); ctx.globalAlpha *= clamp((t - E.route + 0.3) * 3) * (1 - P(t, E.arrive, E.arrive + 0.35)); carTop(ctx, cx, cy, ca, 1.0); ctx.restore(); }
      if (t >= E.arrive) badge(ctx, 850, 640, spring(t - E.arrive, 2, 0.5), true, 40);
      const lv = eio(P(t, E.leave, E.leave + 0.8));                                                  // you walk back out
      if (lv > 0) {
        ctx.save(); ctx.setLineDash([4, 26]); ctx.strokeStyle = C.navy; ctx.lineWidth = 12; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(760, 810); ctx.quadraticCurveTo(800, 960, lerp(760, 680, lv) + 0 * lv, lerp(810, 1060, lv)); ctx.stroke(); ctx.restore();
        const ex = lerp(760, 680, lv), ey = lerp(810, 1060, lv);
        ctx.beginPath(); ctx.arc(ex, ey, 26, 0, Math.PI * 2); ctx.fillStyle = C.cyan; ctx.fill(); ctx.strokeStyle = C.card; ctx.lineWidth = 6; ctx.stroke();
      }
      pill(ctx, 'FREE TO LEAVE', CX, PILL_Y, spring(t - E.leaveLab, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); payScene(ctx, t); nameScene(ctx, t); witnessScene(ctx, t); liableScene(ctx, t); payoffScene(ctx, t);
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
