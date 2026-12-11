/* Courtlens · "Is this legal in India?" · Episode 35 (English, english-35, batch 35): a new power bank overheats and
 * burns your hand, and the seller only offers a refund — is that enough? Replaces a repeat of episode 01 (online seller
 * refusing returns of a defective item); see notes/LEGAL-SOURCES.md.
 *   Consumer Protection Act, 2019 (35 of 2019), Chapter VI (in force 20 Jul 2020, S.O. 2351(E)):
 *   s.84(1) "A product manufacturer shall be liable in a product liability action, if— (a) the product contains a
 *     manufacturing defect; or (b) the product is defective in design; … (e) the product fails to contain adequate
 *     instructions of correct usage to prevent any harm or any warning regarding improper or incorrect usage."
 *   s.2(22) "harm" includes (i) damage to any property, other than the product itself; (ii) personal injury, illness or
 *     death; … but shall not include any harm caused to a product itself …
 *   s.2(35) product liability action = a complaint before a District, State or National Commission.
 *   s.69(1) a complaint must be filed within two years from the date on which the cause of action has arisen.
 * Built on the english-34 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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

  let VAR = 'A';                                                      // frame-zero candidate (A = the burnt power bank and bandaged hand, B = refund vs harm on a scale)
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }

  function powerBank(ctx, x, y, s, rot, o = {}) {                     // centre (x, y); 300 x 520 at s = 1; heat 0..1 swells and reddens it
    const h = clamp(o.heat || 0), sw = (o.swell ?? h) * 26, W2 = 150, H2 = 260, r = 46;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (h > 0) { const g = ctx.createRadialGradient(0, 0, 60, 0, 0, 430); g.addColorStop(0, `rgba(232,120,58,${0.6 * h})`); g.addColorStop(1, 'rgba(232,120,58,0)'); ctx.fillStyle = g; ctx.fillRect(-450, -450, 900, 900); }
    if (o.cable !== false) {
      ctx.strokeStyle = '#1B2A44'; ctx.lineWidth = 18; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-60, -262); ctx.bezierCurveTo(-60, -360, -200, -330, -240, -430); ctx.stroke();
    }
    const body = () => {
      ctx.beginPath(); ctx.moveTo(-W2 + r, -H2);
      ctx.quadraticCurveTo(0, -H2 - sw * 0.5, W2 - r, -H2); ctx.quadraticCurveTo(W2, -H2, W2, -H2 + r);
      ctx.quadraticCurveTo(W2 + sw, 0, W2, H2 - r); ctx.quadraticCurveTo(W2, H2, W2 - r, H2);
      ctx.quadraticCurveTo(0, H2 + sw * 0.5, -W2 + r, H2); ctx.quadraticCurveTo(-W2, H2, -W2, H2 - r);
      ctx.quadraticCurveTo(-W2 - sw, 0, -W2, -H2 + r); ctx.quadraticCurveTo(-W2, -H2, -W2 + r, -H2); ctx.closePath();
    };
    rr(ctx, -84, -276, 48, 22, 6); ctx.fillStyle = '#0B1A33'; ctx.fill();                         // port
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.4)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    body(); ctx.fillStyle = '#22324F'; ctx.fill(); ctx.restore();
    if (h > 0) {                                                      // heat creeping up from the bottom
      ctx.save(); body(); ctx.clip();
      const g = ctx.createLinearGradient(0, H2, 0, -H2); g.addColorStop(0, `rgba(214,86,46,${0.95 * h})`); g.addColorStop(0.55 * h + 0.05, `rgba(181,67,47,${0.55 * h})`); g.addColorStop(1, 'rgba(181,67,47,0)');
      ctx.fillStyle = g; ctx.fillRect(-W2 - 40, -H2 - 20, 2 * W2 + 80, 2 * H2 + 40); ctx.restore();
    }
    rr(ctx, -104, -206, 208, 330, 30); ctx.fillStyle = 'rgba(255,248,238,0.10)'; ctx.fill();      // face panel
    poly(ctx, [[22, -150], [-46, -24], [-4, -24], [-24, 96], [50, -46], [8, -46], [32, -150]]);    // the bolt
    ctx.fillStyle = h > 0.5 ? '#F6D9A0' : '#FFF8EE'; ctx.fill();
    for (let i = 0; i < 4; i++) {                                     // charge LEDs: cyan → blinking red
      const on = h < 0.5 ? 1 : (Math.sin((o.time || 0) * 14 + i) > 0 ? 1 : 0.35);
      ctx.beginPath(); ctx.arc(-54 + i * 36, 186, 11, 0, Math.PI * 2); ctx.fillStyle = h < 0.5 ? C.cyan : `rgba(255,90,60,${on})`; ctx.fill();
    }
    if (h > 0.6) {                                                    // a split seam
      ctx.save(); ctx.globalAlpha *= P(h, 0.6, 0.9); ctx.strokeStyle = '#F6D9A0'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(W2 + sw * 0.6, -30); ctx.lineTo(W2 - 34, -4); ctx.lineTo(W2 - 12, 22); ctx.lineTo(W2 - 46, 52); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  function smoke(ctx, x, y, k, t) {                                    // rising puffs above (x, y)
    if (k <= 0) return;
    ctx.save(); ctx.filter = 'blur(7px)';
    for (let i = 0; i < 7; i++) {
      const ph = (t * 0.45 + i / 7) % 1, px = x + Math.sin(ph * 5 + i * 1.7) * 40 * (0.4 + ph), py = y - ph * 290, r = 26 + ph * 66;
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fillStyle = `rgba(112,118,130,${k * (1 - ph) * 0.5 * Math.min(1, ph * 6)})`; ctx.fill();
    }
    ctx.restore();
  }
  function palm(ctx, x, y, s, rot, o = {}) {                          // an open hand; (x, y) = wrist, fingers up; ≈ 360 tall at s = 1
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.28)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12;
    ctx.beginPath();
    ctx.roundRect(-90, -200, 180, 210, 60);
    for (const [fx, fy, fw, fh] of [[-84, -300, 42, 150], [-38, -332, 42, 180], [8, -324, 42, 172], [52, -292, 40, 140]]) ctx.roundRect(fx, fy, fw, fh, 21);
    ctx.save(); ctx.translate(-78, -96); ctx.rotate(-0.75); ctx.roundRect(-22, -110, 44, 130, 22); ctx.restore();
    ctx.fillStyle = '#D99E74'; ctx.fill(); ctx.restore();
    rr(ctx, -96, -6, 192, 110, 26); ctx.fillStyle = C.navy; ctx.fill();                            // sleeve cuff
    const bu = clamp(o.burn || 0);
    if (bu > 0) { const g = ctx.createRadialGradient(-6, -112, 6, -6, -112, 80); g.addColorStop(0, `rgba(196,52,36,${0.9 * bu})`); g.addColorStop(1, 'rgba(196,52,36,0)'); ctx.fillStyle = g; ctx.fillRect(-100, -200, 200, 180); }
    const bd = clamp(o.bandage || 0);
    if (bd > 0) {
      ctx.save(); ctx.globalAlpha *= bd;
      rr(ctx, -98, -150, 196, 80, 18); ctx.fillStyle = '#FFF8EE'; ctx.fill(); ctx.strokeStyle = 'rgba(2,25,59,0.18)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = 'rgba(2,25,59,0.10)'; ctx.lineWidth = 4;
      for (let i = -70; i <= 70; i += 28) { ctx.beginPath(); ctx.moveTo(i, -146); ctx.lineTo(i + 14, -74); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(-6, -110, 13, 0, Math.PI * 2); ctx.fillStyle = 'rgba(196,52,36,0.55)'; ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  function cushion(ctx, x, y, s, scorch) {                            // a sofa cushion (base at y) with a scorch mark
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    floorShadow(ctx, 0, 0, 360, 1);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.beginPath(); ctx.moveTo(-300, -10); ctx.quadraticCurveTo(-330, -95, -280, -150); ctx.quadraticCurveTo(0, -185, 280, -150); ctx.quadraticCurveTo(330, -95, 300, -10); ctx.quadraticCurveTo(0, 12, -300, -10); ctx.closePath();
    ctx.fillStyle = '#7F9CB0'; ctx.fill(); ctx.restore();
    ctx.strokeStyle = 'rgba(2,25,59,0.16)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-250, -80); ctx.quadraticCurveTo(0, -100, 250, -80); ctx.stroke();
    const sc = clamp(scorch || 0);
    if (sc > 0) {
      ctx.save(); ctx.globalAlpha *= sc;
      for (const [bx, by, br] of [[-20, -92, 92], [60, -80, 62], [-90, -76, 54], [20, -120, 48]]) {
        const g = ctx.createRadialGradient(bx, by, 4, bx, by, br); g.addColorStop(0, 'rgba(40,24,16,0.85)'); g.addColorStop(0.6, 'rgba(70,40,22,0.55)'); g.addColorStop(1, 'rgba(90,52,26,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(bx, by, br * 1.3, br * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function coin(ctx, x, y, s, col) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
    ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.fillStyle = col || C.gold; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,248,238,0.55)'; ctx.lineWidth = 4; ctx.stroke();
    txt(ctx, '₹', 0, 22, { f: '900 62px Inter', a: 'center', c: col ? '#FFF8EE' : C.navy });
    ctx.restore();
  }
  function factory(ctx, x, y, s) {                                    // the maker (ground at y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.35)'; ctx.shadowBlur = 44; ctx.shadowOffsetY = 18;
    ctx.fillStyle = C.navy; ctx.beginPath(); ctx.rect(-240, -210, 480, 210);
    for (let i = 0; i < 4; i++) { const x0 = -240 + i * 120; ctx.moveTo(x0, -209); ctx.lineTo(x0, -320); ctx.lineTo(x0 + 120, -209); ctx.closePath(); }
    ctx.rect(130, -400, 60, 200); ctx.fill(); ctx.restore();
    for (let i = 0; i < 4; i++) { rr(ctx, -200 + i * 110, -160, 70, 56, 8); ctx.fillStyle = i === 1 ? C.gold : '#F6D9A0'; ctx.fill(); }
    rr(ctx, -46, -90, 92, 90, [12, 12, 0, 0]); ctx.fillStyle = C.cyanDark; ctx.fill();
    ctx.restore();
  }
  function defectTile(ctx, x, y, s, kind) {                           // manufacturing / design / missing warning
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -110, -110, 220, 220, 32, C.card, { blur: 30, oy: 12 });
    if (kind === 'build') {                                           // a cracked gear
      ctx.fillStyle = C.navy;
      for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate(i * Math.PI / 4); rr(ctx, -15, -74, 30, 30, 5); ctx.fill(); ctx.restore(); }
      ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fillStyle = C.card; ctx.fill();
      ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(30, -70); ctx.lineTo(8, -34); ctx.lineTo(26, -14); ctx.lineTo(0, 22); ctx.lineTo(14, 44); ctx.stroke();
    } else if (kind === 'design') {                                   // a blueprint with a red flaw
      rr(ctx, -74, -66, 148, 132, 12); ctx.fillStyle = C.cyanDark; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2;
      for (let g = -52; g <= 52; g += 26) { ctx.beginPath(); ctx.moveTo(g, -66); ctx.lineTo(g, 66); ctx.moveTo(-74, g); ctx.lineTo(74, g); ctx.stroke(); }
      ctx.strokeStyle = '#FFF8EE'; ctx.lineWidth = 6; rr(ctx, -30, -46, 60, 92, 14); ctx.stroke();
      ctx.strokeStyle = C.red; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(30, -10, 24, 0, Math.PI * 2); ctx.stroke();
    } else {                                                          // the missing warning: a crossed-out sign
      poly(ctx, [[0, -76], [78, 62], [-78, 62]]); ctx.fillStyle = C.gold; ctx.fill();
      txt(ctx, '!', 0, 46, { f: '900 96px Inter', a: 'center', c: C.navy });
      ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-74, -64); ctx.lineTo(74, 74); ctx.stroke();
    }
    ctx.restore();
  }
  function zipBag(ctx, x, y, s) {                                     // the product, kept in a bag
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    powerBank(ctx, 0, 30, 0.5, 0.08, { heat: 0.55, swell: 0.8, cable: false });
    rr(ctx, -150, -200, 300, 400, 26); ctx.fillStyle = 'rgba(216,239,246,0.45)'; ctx.fill(); ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 6; ctx.stroke();
    rr(ctx, -150, -200, 300, 34, [26, 26, 0, 0]); ctx.fillStyle = C.cyan; ctx.fill();
    ctx.restore();
  }
  function photoCard(ctx, x, y, s, rot) {                             // a photo of the damage
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    card(ctx, -130, -150, 260, 300, 14, '#FFFFFF', { blur: 28, oy: 12, stroke: C.navyFaint, lw: 3 });
    ctx.save(); rr(ctx, -108, -128, 216, 210, 8); ctx.clip(); ctx.fillStyle = '#3B4F70'; ctx.fillRect(-108, -128, 216, 210);
    cushion(ctx, 0, 90, 0.36, 1); powerBank(ctx, -8, 8, 0.25, -0.12, { heat: 1, cable: false }); ctx.restore();
    ctx.restore();
  }
  function folder(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -150, -120, 120, 40, 10); ctx.fillStyle = '#E6D3AC'; ctx.fill();
    card(ctx, -150, -100, 300, 210, 16, '#F2E3C2', { blur: 24, oy: 10 });
    ctx.restore();
  }
  function commission(ctx, cx, cy, s, glow) {                         // a civic building: the consumer commission
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    if (glow > 0) { const g = ctx.createRadialGradient(0, -40, 20, 0, -40, 360); g.addColorStop(0, `rgba(246,217,160,${0.75 * glow})`); g.addColorStop(1, 'rgba(246,217,160,0)'); ctx.fillStyle = g; ctx.fillRect(-380, -420, 760, 760); }
    ctx.beginPath(); ctx.moveTo(-230, -130); ctx.lineTo(0, -250); ctx.lineTo(230, -130); ctx.closePath(); ctx.fillStyle = C.navy; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -168, 34, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill();
    rr(ctx, -240, -130, 480, 28, 6); ctx.fillStyle = C.navy; ctx.fill();
    for (let i = 0; i < 5; i++) { rr(ctx, -196 + i * 90, -90, 42, 210, 8); ctx.fill(); }
    rr(ctx, -260, 124, 520, 34, 8); ctx.fill(); rr(ctx, -290, 160, 580, 30, 8); ctx.fill();
    ctx.restore();
  }
  function scaleB(ctx, cx, py, ang, left, right) {                    // a balance; pivot at (cx, py); pans hang 205 below the arm ends
    const arm = 270;
    rr(ctx, cx - 14, py, 28, 470, 10); ctx.fillStyle = C.navy; ctx.fill();
    rr(ctx, cx - 140, py + 456, 280, 30, 14); ctx.fill();
    const ends = [-1, 1].map(sg => [cx + sg * arm * Math.cos(ang), py + sg * arm * Math.sin(ang)]);
    ctx.save(); ctx.translate(cx, py); ctx.rotate(ang); rr(ctx, -arm - 20, -12, 2 * arm + 40, 24, 12); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(cx, py, 26, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill();
    ends.forEach(([ex, ey], i) => {
      ctx.strokeStyle = C.navySoft; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 110, ey + 200); ctx.moveTo(ex, ey); ctx.lineTo(ex + 110, ey + 200); ctx.stroke();
      (i === 0 ? left : right)(ex, ey + 200);
      ctx.beginPath(); ctx.ellipse(ex, ey + 205, 140, 34, 0, 0, Math.PI); ctx.fillStyle = C.navy; ctx.fill();
      ctx.beginPath(); ctx.ellipse(ex, ey + 205, 140, 18, 0, 0, Math.PI * 2); ctx.fillStyle = '#2A3D5E'; ctx.fill();
    });
  }
  function calendarIcon(ctx, x, y, s) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -110, -100, 220, 210, 26, C.card, { blur: 30, oy: 12 });
    ctx.save(); rr(ctx, -110, -100, 220, 64, 26); ctx.clip(); ctx.fillStyle = C.cyan; ctx.fillRect(-110, -100, 220, 64); ctx.restore();
    [-50, 50].forEach(rx => { rr(ctx, rx - 9, -122, 18, 46, 9); ctx.fillStyle = C.navy; ctx.fill(); });
    txt(ctx, '2', 0, 88, { f: '900 120px Inter', a: 'center', c: C.navy });
    ctx.restore();
  }

  // V1–V2: frame zero (thumbnail) — the burnt power bank and the bandaged hand; the opening tells how it happened
  const TOUCH = [786, 1442], REST = [815, 1475], OFF = [1280, 1600];
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1);
    if (VAR === 'B') {
      const ang = 0.26;
      scaleB(ctx, CX, 800, ang,
        (x, y) => coin(ctx, x, y - 50, 0.8),
        (x, y) => { palm(ctx, x + 40, y + 10, 0.55, 0.1, { bandage: 1 }); powerBank(ctx, x - 70, y - 70, 0.3, -0.1, { heat: 1, cable: false }); });
    } else {
      const rw = P(t, E.v2c, E.v2c + 0.4);                             // the opening rewinds the frame-zero state, then plays it out
      const heat = t < E.v2c ? 1 : Math.max(1 - eio(rw), eio(P(t, E.heat, E.heat + 0.9)));
      const scorch = t < E.v2c ? 1 : Math.max(1 - rw, P(t, E.burn, E.burn + 0.9));
      cushion(ctx, CX - 40, 1510, 1.0, scorch);
      powerBank(ctx, CX - 70, 1147, 1.05, -0.1, { heat, time: t });
      smoke(ctx, CX - 90, 880, heat, t);
      // the hand: at rest (bandaged) → out → reaches in → touches → recoils
      let p = REST, rot = -0.2, band = 1, burn = 0;
      if (t >= E.v2c) {
        band = 1 - rw;
        if (t < E.heat) p = L2(REST, OFF, eio(rw));
        else if (t < E.burn) { const k = eo(P(t, E.touch - 0.35, E.touch + 0.2)); p = L2(OFF, TOUCH, k); rot = lerp(-0.2, -0.6, k); }
        else { const k = eio(P(t, E.burn, E.burn + 0.35)); p = L2(TOUCH, REST, k); rot = lerp(-0.6, -0.2, k) + wobble(t - E.burn, 0.12, 3, 4); band = clamp(spring(t - E.bandage, 1.8, 0.6), 0, 1); }
        burn = t >= E.burn ? 1 : 0;
      } else burn = 1;
      palm(ctx, p[0], p[1], 1.0, rot, { bandage: band, burn: burn * (1 - band * 0.3) });
      if (t >= E.burn && t < E.burn + 0.7) {                          // the burn flash
        const fa = 1 - P(t, E.burn, E.burn + 0.7), g = ctx.createRadialGradient(600, 1170, 10, 600, 1170, 220);
        g.addColorStop(0, `rgba(255,120,60,${0.8 * fa})`); g.addColorStop(1, 'rgba(255,120,60,0)'); ctx.fillStyle = g; ctx.fillRect(380, 950, 440, 440);
      }
      const ck = t < E.v2c ? 1 : (t < E.refund ? 1 - rw : clamp(spring(t - E.refund, 1.6, 0.55), 0, 1.1));   // the seller's refund
      if (ck > 0.01) { const sx = t >= E.refund ? lerp(-80, 190, eo(P(t, E.refund, E.refund + 0.5))) : 190; coin(ctx, sx, 1236, 0.85 * ck); }
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'INDIA · CPA 2019', 'PRODUCT LIABILITY'); ctx.restore();
    });
  }
  // V3: "the maker is liable for harm from a manufacturing or design defect, or missing warnings"
  function makerScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const fk = clamp(spring(t - E.factory, 1.5, 0.6), 0, 1.1);
      if (fk > 0.01) { floorShadow(ctx, CX, 1010, 320, fk); factory(ctx, CX, 1010, 1.1 * fk); }
      [[E.t1, 'build'], [E.t2, 'design'], [E.t3, 'warn']].forEach(([te, kind], i) => {
        const kk = clamp(spring(t - te, 1.7, 0.55), 0, 1.1);
        if (kk > 0.01) defectTile(ctx, CX - 265 + i * 265, 1215, 1.0 * kk, kind);
      });
      pill(ctx, 'MAKER IS LIABLE', CX, PILL_Y, spring(t - E.liable, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "harm means your injury, or damage to your other things, not just the product"
  function harmScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 1000, 760, 0.7);
      const dim = 1 - 0.55 * P(t, E.notjust, E.notjust + 0.4);
      ctx.save(); ctx.globalAlpha *= dim;
      powerBank(ctx, CX - 40, 760, 0.55, -0.08, { heat: 1, cable: false, time: t });
      coin(ctx, CX + 115, 850, 0.65 * clamp(spring(t - E.v5 - 0.2, 1.6, 0.55), 0, 1.1));
      ctx.restore();
      const hk = clamp(spring(t - E.injury, 1.6, 0.55), 0, 1.1), ck = clamp(spring(t - E.things, 1.6, 0.55), 0, 1.1);
      if (hk > 0.01) palm(ctx, CX - 200, 1250, 0.85 * hk, -0.08, { bandage: 1, burn: 0.7 });
      if (ck > 0.01) { ctx.save(); ctx.translate(CX + 180, 1290); ctx.scale(ck, ck); cushion(ctx, 0, 0, 0.62, 1); ctx.restore(); }
      const bk = P(t, E.notjust, E.notjust + 0.5);
      if (bk > 0) {                                                   // the harm bracket: compensation covers it
        ctx.save(); ctx.globalAlpha *= eo(bk); ctx.setLineDash([26, 18]); ctx.lineDashOffset = -t * 40;
        rr(ctx, lerp(300, 110, eo(bk)), 945, lerp(400, 780, eo(bk)), 405, 44); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
        coin(ctx, 835, 945, 0.95 * clamp(spring(t - E.notjust - 0.2, 1.8, 0.5), 0, 1.15));
      }
      pill(ctx, 'COVERS THE HARM', CX, PILL_Y, spring(t - E.comp, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5: payoff — keep the product and photos, file at the consumer commission within two years
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v9 + 0.3, 0.35, 0.5), () => {
      stage(ctx, 0.9);
      const into = eio(P(t, E.file, E.file + 0.5)), F = [CX - 110, 1180];
      const fly = eio(P(t, E.send, E.send + 0.6)), B = [CX + 180, 1170];
      const bk = clamp(spring(t - E.comm, 1.5, 0.6), 0, 1.1);
      if (bk > 0.01) commission(ctx, CX + 180, 1130, 0.72 * bk, P(t, E.send + 0.5, E.send + 1.0));
      if (t < E.file + 0.5) {
        const zk = clamp(spring(t - E.keep, 1.6, 0.55), 0, 1.1), pk = clamp(spring(t - E.photo, 1.6, 0.55), 0, 1.1);
        ctx.save(); ctx.globalAlpha *= 1 - P(t, E.file + 0.3, E.file + 0.5);
        const zp = L2([CX - 170, 1000], F, into), pp = L2([CX + 150, 980], F, into);
        zipBag(ctx, zp[0], zp[1], 0.9 * zk * lerp(1, 0.3, into));
        photoCard(ctx, pp[0], pp[1], 0.9 * pk * lerp(1, 0.3, into), 0.08);
        ctx.restore();
      }
      if (t >= E.file - 0.1) {
        const fk = clamp(spring(t - E.file + 0.1, 1.6, 0.6), 0, 1.1), p = L2(F, B, fly);
        ctx.save(); ctx.globalAlpha *= 1 - P(t, E.send + 0.45, E.send + 0.6);
        folder(ctx, p[0], p[1] - Math.sin(fly * Math.PI) * 120, 1.0 * fk * lerp(1, 0.4, fly)); ctx.restore();
      }
      calendarIcon(ctx, CX - 200, 1110, 1.0 * clamp(spring(t - E.cal, 1.6, 0.55), 0, 1.1));
      if (t >= E.okPay) badge(ctx, CX + 330, 965, spring(t - E.okPay, 2, 0.5), true, 46);
      pill(ctx, 'WITHIN 2 YEARS', CX, PILL_Y, spring(t - E.twoLab, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); makerScene(ctx, t); harmScene(ctx, t); payoffScene(ctx, t);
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
