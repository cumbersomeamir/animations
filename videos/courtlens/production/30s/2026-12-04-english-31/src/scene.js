/* Courtlens · "Is this legal in India?" · Episode 31 (English, english-31, batch 31): you file an RTI request and the
 * office asks why — must you say? Basis: the Right to Information Act, 2005 (22 of 2005):
 *   s.6(2) "An applicant making request for information shall not be required to give any reason for requesting the
 *          information or any other personal details except those that may be necessary for contacting him."
 *   s.7(1) decide within thirty days of receipt; proviso: within forty-eight hours where the information concerns the
 *          life or liberty of a person
 *   s.7(2) failure to decide within the period → the PIO is "deemed to have refused the request"
 *   s.19(1) first appeal to the senior officer within thirty days from the expiry of that period or the decision
 * Built on the english-30 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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
  let VAR = 'B';                                                      // frame-zero candidate (A = RTI form with a WHY? stamp, B = counter window); B won the 160 px test
  function setVariant(v) { VAR = v === 'A' ? 'A' : 'B'; }
  function hand(ctx, x, y, s, press) {                               // a simple pointing finger; fingertip at (x, y-10)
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
  function whyStamp(ctx, x, y, s, rot) {                              // the red WHY? rubber stamp
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.ellipse(0, 0, 190, 118, 0, 0, Math.PI * 2); ctx.strokeStyle = C.red; ctx.lineWidth = 16; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 166, 96, 0, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(181,67,47,0.55)'; ctx.lineWidth = 5; ctx.stroke();
    txt(ctx, 'WHY?', 0, 40, { f: '900 118px Inter', a: 'center', c: C.red, ls: 2 });
    ctx.restore();
  }
  // the RTI application: the one object that changes through the film
  function rtiForm(ctx, x, y, s, rot, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -300, -400, 600, 800, 22, '#FFFFFF', { blur: 60, oy: 26, shadow: 'rgba(2,25,59,0.35)' });
    ctx.fillStyle = C.navy; ctx.fillRect(-300, -400, 600, 120);
    ctx.save(); rr(ctx, -300, -400, 600, 800, 22); ctx.clip(); ctx.fillStyle = C.navy; ctx.fillRect(-300, -400, 600, 120); ctx.restore();
    txt(ctx, 'RTI APPLICATION', 0, -326, { f: '900 50px Inter', a: 'center', c: '#FFFDF8', ls: 3, maxW: 540 });
    const rows = o.rows || [['INFORMATION', -200, 0], ['REASON', -60, 1]];
    rows.forEach(([lab, ry, kind]) => {
      txt(ctx, lab, -250, ry, { f: '900 36px Inter', c: C.navySoft, ls: 2 });
      ctx.strokeStyle = C.navyFaint; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-250, ry + 50); ctx.lineTo(250, ry + 50); ctx.stroke();
      if (kind === 0) { ctx.fillStyle = 'rgba(2,25,59,0.35)'; ctx.fillRect(-250, ry + 22, 380, 14); }        // your question, written in
    });
    if (o.draw) o.draw();
    ctx.restore();
  }
  function strike(ctx, x0, x1, y, k, col) {
    if (k <= 0) return;
    ctx.save(); ctx.strokeStyle = col || C.red; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, eio(clamp(k))), y); ctx.stroke(); ctx.restore();
  }
  function counterWindow(ctx, t, o = {}) {                            // candidate B: a government counter window
    const L = 110, R = 890, T = 690, B = 1410;
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.35)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 26;
    rr(ctx, L, T, R - L, B - T, 30); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    rr(ctx, L + 36, T + 36, R - L - 72, B - T - 200, 18); ctx.fillStyle = 'rgba(180,227,241,0.30)'; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(L + 80, T + 60, 26, B - T - 260);
    rr(ctx, L + 36, B - 140, R - L - 72, 100, 14); ctx.fillStyle = '#2A3D5E'; ctx.fill();         // the counter slot
    // speech bubble behind the glass
    const bp = (o.punch || 0) * 0.14 + 0.025 * Math.sin(t * 4);
    ctx.save(); ctx.translate(CX + 10, T + 300); ctx.scale(1 + bp, 1 + bp);
    card(ctx, -230, -150, 460, 300, 70, '#FFFFFF', { blur: 30, oy: 12 });
    poly(ctx, [[-40, 140], [20, 230], [60, 140]]); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    txt(ctx, 'WHY?', 0, 46, { f: '900 132px Inter', a: 'center', c: C.red, maxW: 390 });
    ctx.restore();
    // your application slid under the glass
    ctx.save(); ctx.translate(CX + 40 + (o.slide || 0) * 0, B - 70 + (o.slide || 0) * 260); ctx.rotate(-0.04 + (o.slide || 0) * 0.1); ctx.globalAlpha *= 1 - 0.6 * (o.slide || 0);
    card(ctx, -190, -60, 380, 120, 10, '#FFFFFF', { blur: 20, oy: 8 });
    txt(ctx, 'RTI', -120, 18, { f: '900 52px Inter', a: 'center', c: C.navy, ls: 3 });
    ctx.fillStyle = C.navyFaint; ctx.fillRect(-40, -14, 190, 12); ctx.fillRect(-40, 14, 140, 12);
    ctx.restore();
  }
  function ring(ctx, x, y, s, frac, label, col, icon) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    ctx.beginPath(); ctx.arc(0, 0, 170, 0, Math.PI * 2); ctx.fillStyle = C.card; ctx.fill(); ctx.restore();
    ctx.lineWidth = 28; ctx.strokeStyle = C.cyanTint; ctx.beginPath(); ctx.arc(0, 0, 136, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 136, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(frac)); ctx.stroke();
    txt(ctx, label, 0, icon ? 6 : 30, { f: '900 84px Inter', a: 'center', c: C.navy });
    if (icon) { ctx.save(); ctx.translate(0, 64); ctx.scale(0.9, 0.9); heart(ctx, 0, 0, 1); ctx.restore(); }
    ctx.restore();
  }
  function heart(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(0, 22); ctx.bezierCurveTo(-46, -6, -30, -46, 0, -24); ctx.bezierCurveTo(30, -46, 46, -6, 0, 22); ctx.closePath();
    ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  }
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
  function stairsUp(ctx, x, y, s, k) {                                // an appeal climbing to a senior officer
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (let i = 0; i < 3; i++) { rr(ctx, -260 + i * 150, 120 - i * 90, 170, 90 + i * 90, 10); ctx.fillStyle = i === 2 ? C.cyanDark : 'rgba(2,25,59,0.18)'; ctx.fill(); }
    // senior officer badge on the top step
    ctx.save(); ctx.translate(120, -170); card(ctx, -110, -100, 220, 180, 28, C.card, { blur: 26, oy: 10 });
    ctx.beginPath(); ctx.arc(0, -36, 34, 0, Math.PI * 2); ctx.fillStyle = C.navy; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-64, 40); ctx.quadraticCurveTo(0, -20, 64, 40); ctx.closePath(); ctx.fill();
    txt(ctx, 'SENIOR OFFICER', 0, 70, { f: '900 22px Inter', a: 'center', c: C.cyanDark, ls: 2 }); ctx.restore();
    // the appeal (a small sheet) hops up the steps
    const st = clamp(k) * 2.999, i = Math.floor(st), f = st - i;
    const px = -175 + (i + f) * 150, py = 60 - i * 90 - Math.sin(f * Math.PI) * 60 - f * 90;
    ctx.save(); ctx.globalAlpha *= clamp(k * 6) * (1 - P(k, 0.95, 1)); ctx.translate(px, py); ctx.rotate(-0.1);
    card(ctx, -46, -60, 92, 120, 8, '#FFFFFF', { blur: 14, oy: 6, stroke: C.navy, lw: 4 });
    txt(ctx, 'APPEAL', 0, 8, { f: '900 18px Inter', a: 'center', c: C.navy }); ctx.restore();
    ctx.restore();
  }
  function receiptSlip(ctx, x, y, s, k) {                             // a dated filing receipt printing out
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); rr(ctx, -150, -10, 300, 320 * clamp(k), 6); ctx.clip();
    card(ctx, -150, -10, 300, 320, 6, '#FFFDF8', { blur: 18, oy: 8, stroke: C.navyFaint, lw: 3 });
    txt(ctx, 'FILED', 0, 64, { f: '900 52px Inter', a: 'center', c: C.cyanDark, ls: 6 });
    ctx.fillStyle = C.navyFaint; for (let i = 0; i < 3; i++) ctx.fillRect(-110, 110 + i * 40, 220 - i * 50, 14);
    txt(ctx, 'DATE ✓', 0, 280, { f: '900 36px Inter', a: 'center', c: C.navy, ls: 2 });
    ctx.restore(); ctx.restore();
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
    g.addColorStop(0, `rgba(255,250,238,${0.85 * a})`); g.addColorStop(0.45, `rgba(246,217,160,${0.22 * a})`); g.addColorStop(1, `rgba(2,25,59,${0.14 * a})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  // V1–V2: frame zero (thumbnail) — the office stamps WHY? on your RTI application; the opening re-stamps it as they ask
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1);
    if (VAR === 'B') {
      floorShadow(ctx, CX, 1490, 420, 1.0);
      const slide = t < E.pen ? 0 : 1 - eio(P(t, E.pen, E.pen + 0.9));      // you slide the application back under the glass…
      const sl = t < E.pen - 0.4 ? 0 : (t < E.pen ? eio(P(t, E.pen - 0.4, E.pen)) : slide);
      counterWindow(ctx, t, { slide: sl, punch: Math.max(0, 1 - Math.abs(t - E.whyHit - 0.08) / 0.22) });   // …and they ask WHY?
    } else {
      floorShadow(ctx, CX, 1610, 360, 1.0);
      const hit = t < E.whyHit - 0.25 ? 1 : (t < E.whyHit ? lerp(1, 1.5, P(t, E.whyHit - 0.25, E.whyHit - 0.1)) * (1 - P(t, E.whyHit - 0.1, E.whyHit)) + P(t, E.whyHit - 0.1, E.whyHit) * 1.0 : 1);
      const lift = t >= E.whyHit - 0.25 && t < E.whyHit ? 1 - P(t, E.whyHit - 0.1, E.whyHit) : 0;
      rtiForm(ctx, CX - 10, 1180, 1.02, -0.04 + wobble(t - E.whyHit, 0.02, 1.4, 2.4), { draw: () => {
        ctx.save(); ctx.globalAlpha *= 1 - lift * 0.8; whyStamp(ctx, 20, -20, 1.0 * hit, -0.12); ctx.restore();
        const pk = eio(P(t, E.pen - 0.2, E.pen + 0.5)), hov = Math.sin(t * 5) * 6;
        if (t >= E.pen - 0.2) { ctx.save(); ctx.globalAlpha *= clamp((t - E.pen + 0.2) * 3); pen(ctx, lerp(320, 60, pk), lerp(-40, 20, pk) + hov, 1.2, -0.7); ctx.restore(); }
      } });
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'INDIA · RTI ACT 2005', 'RIGHT TO INFORMATION'); ctx.restore();
    });
  }
  // V3: "you don't have to give any reason, or personal details other than how to contact you"
  function formScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const k = clamp(spring(t - E.v4 + 0.25, 1.4, 0.62), 0, 1.1);
      const rows = [['REASON', -230, 1], ['AGE', -90, 1], ['JOB', 50, 1], ['ADDRESS', 190, 1]];
      rtiForm(ctx, CX, 960, 0.9 * k, -0.02, { rows, draw: () => {
        strike(ctx, -260, 260, -244, P(t, E.strikeReason, E.strikeReason + 0.35));
        strike(ctx, -260, 260, -104, P(t, E.strikeAge, E.strikeAge + 0.3));
        strike(ctx, -260, 260, 36, P(t, E.strikeJob, E.strikeJob + 0.3));
        if (t >= E.strikeReason + 0.2) badge(ctx, 250, -260, spring(t - E.strikeReason - 0.2, 2, 0.5), false, 34);
        if (t >= E.keepAddr) { rr(ctx, -270, 150, 540, 90, 16); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8 * clamp((t - E.keepAddr) * 4); ctx.stroke(); badge(ctx, 250, 176, spring(t - E.keepAddr, 2, 0.5), true, 34); }
      } });
      pill(ctx, 'NO REASON NEEDED', CX, PILL_Y, spring(t - E.reasonLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "they must decide within 30 days, or 48 hours if a life or liberty is at stake"
  function timeScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const mv = eio(P(t, E.fast - 0.3, E.fast + 0.3));
      ring(ctx, lerp(CX, CX - 190, mv), 980, clamp(spring(t - E.v5 + 0.25, 1.5, 0.6), 0, 1.1) * lerp(1.05, 0.8, mv), P(t, E.ring30, E.lab30 + 0.3), '30', C.cyan, false);
      txt(ctx, 'DAYS', lerp(CX, CX - 190, mv), 980 + lerp(1.05, 0.8, mv) * 240, { f: '900 46px Inter', a: 'center', c: C.cyanDark, ls: 4, alpha: clamp((t - E.v5) * 3) });
      if (t >= E.fast - 0.1) {
        const fk = clamp(spring(t - E.fast + 0.1, 1.7, 0.55), 0, 1.1);
        ring(ctx, CX + 200, 980, fk * 0.8, P(t, E.fast + 0.2, E.fast + 1.0), '48h', C.red, true);
        txt(ctx, 'LIFE OR LIBERTY', CX + 200, 980 + 0.8 * 240, { f: '900 34px Inter', a: 'center', c: C.redDark, ls: 2, alpha: clamp(fk) });
      }
      pill(ctx, '30 DAYS', CX, PILL_Y, spring(t - E.lab30, 1.6, 0.6) * (1 - P(t, E.fast, E.fast + 0.3)), { icon: 'ok' });
      pill(ctx, '48 HOURS', CX, PILL_Y, spring(t - E.lab48, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5: "no answer in time is a refusal. appeal within 30 days"
  function silenceScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v7), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const go = eio(P(t, E.climb - 0.3, E.climb + 0.2));
      const hs = clamp(spring(t - E.v6 + 0.25, 1.5, 0.6), 0, 1.1) * lerp(1, 0.6, go);
      hourglass(ctx, lerp(CX, CX - 250, go), lerp(980, 900, go), hs, P(t, E.sand, E.refused - 0.1));
      if (t >= E.refused - 0.05) {                                      // deemed refusal: a stamp across the hourglass
        const rk = t < E.refused ? 1.6 : lerp(1.6, 1, eob(P(t, E.refused, E.refused + 0.3), 1.2));
        ctx.save(); ctx.globalAlpha *= clamp((t - E.refused + 0.05) * 8); ctx.translate(lerp(CX, CX - 250, go), lerp(980, 900, go)); ctx.rotate(-0.2); ctx.scale(rk * lerp(1, 0.6, go), rk * lerp(1, 0.6, go));
        rr(ctx, -210, -60, 420, 120, 14); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.stroke();
        txt(ctx, 'REFUSED', 0, 26, { f: '900 76px Inter', a: 'center', c: C.red, ls: 4 }); ctx.restore();
      }
      if (go > 0) { ctx.save(); ctx.globalAlpha *= go; stairsUp(ctx, CX + 120, 1060, 1.0, P(t, E.climb, E.climb + 1.2)); ctx.restore(); }
      pill(ctx, 'APPEAL IN 30 DAYS', CX, PILL_Y, spring(t - E.appealLab, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V6: payoff — leave the reason blank, keep your filing receipt
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v7, E.v9 + 0.3, 0.35, 0.5), () => {
      stage(ctx, 0.9);
      const k = clamp(spring(t - E.v7 + 0.25, 1.4, 0.62), 0, 1.1);
      rtiForm(ctx, CX - 110, 1010, 0.78 * k, -0.04, { rows: [['INFORMATION', -200, 0], ['REASON', -60, 2]], draw: () => {
        if (t >= E.blank) { ctx.save(); ctx.globalAlpha *= clamp((t - E.blank) * 3); txt(ctx, '— not required —', 0, 30, { f: 'italic 500 40px Inter', a: 'center', c: C.cyanDark }); ctx.restore(); }
      } });
      receiptSlip(ctx, CX + 230, 860, 0.95, eio(P(t, E.receipt, E.receipt + 0.7)));
      if (t >= E.rcptOk) badge(ctx, CX + 360, 870, spring(t - E.rcptOk, 2, 0.5), true, 40);
      pill(ctx, 'KEEP THE RECEIPT', CX, PILL_Y, spring(t - E.rcptLab, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); formScene(ctx, t); timeScene(ctx, t); silenceScene(ctx, t); payoffScene(ctx, t);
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
