/* Courtlens · "Is this legal in India?" · Episode 40 (English, english-40, batch 40): "No cash, only UPI?" — dinner is
 * done, the bill is 640 rupees, and the cashier pushes your notes back. See notes/LEGAL-SOURCES.md.
 *   Reserve Bank of India Act, 1934 (RBI's official text):
 *   s.26(1) "Subject to the provisions of sub-section (2), every bank note shall be legal tender at any place in India in
 *     payment or on account for the amount expressed therein, and shall be guaranteed by the Central Government."
 *   RBI FAQ "Indian Currency" (updated 15 Apr 2025), Q2: "Legal Tender is a coin or a banknote that is legally tenderable
 *     for discharge of debt or obligation." Coinage Act, 2011 s.6 (as stated there): a coin of one rupee and above is
 *     legal tender "for any sum not exceeding one thousand rupee in any single transaction"; "anyone cannot be forced to
 *     accept coins beyond the limits".
 *   RBI press release 17 Jan 2018: all fourteen designs of the ₹10 coin "are legal tender and can be accepted for
 *     transactions" (not narrated).
 * Built on the english-37/38/39 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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
  let VAR = 'A';                                                      // frame-zero candidate: A = rupee notes under a big red no-cash sign; B = a cashier's hand pushing the notes back past a UPI ONLY stand
  function setVariant(v) { VAR = v === 'B' ? 'B' : 'A'; }

  // ---------- episode props ----------
  const NOTE = { 500: ['#C2C0AE', '#8C8A74'], 100: ['#C5B4E0', '#8A74B4'], 20: ['#D3DC92', '#97A24E'], 10: ['#D2AA80', '#8F6A45'] };
  function banknote(ctx, x, y, s, rot, d, o = {}) {                   // a stylised rupee note (not a replica), centre (x, y); 520 x 240 at s = 1
    if (s <= 0) return;
    const [c1, c2] = NOTE[d] || NOTE[500];
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    card(ctx, -260, -120, 520, 240, 16, c1, { blur: o.flat ? 8 : 24, oy: o.flat ? 3 : 10, shadow: 'rgba(2,25,59,0.28)' });
    ctx.strokeStyle = c2; ctx.lineWidth = 6; rr(ctx, -244, -104, 488, 208, 10); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-158, 4, 60, 72, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.38)'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(20, 30, 36 + i * 15, -1.25, 1.25); ctx.stroke(); }
    ctx.fillStyle = c2; ctx.fillRect(-72, -104, 9, 208);
    txt(ctx, '₹' + d, 226, -22, { f: '900 76px Inter', a: 'right', c: C.navy });
    ctx.fillStyle = 'rgba(2,25,59,0.22)'; ctx.fillRect(90, 40, 136, 10); ctx.fillRect(130, 62, 96, 10);
    if (o.glow > 0) { ctx.strokeStyle = `rgba(18,170,211,${0.9 * o.glow})`; ctx.lineWidth = 12; rr(ctx, -266, -126, 532, 252, 20); ctx.stroke(); }
    ctx.restore();
  }
  function noteFan(ctx, x, y, s, rot, list, spread = 1, o = {}) {      // notes fanned from a pivot below; the last note is on top
    const n = list.length;
    list.forEach((d, i) => {
      const f = i - (n - 1), a = rot + f * 0.13 * spread;
      banknote(ctx, x + Math.sin(a) * 60 * s + f * 26 * spread * s, y - Math.cos(a) * 60 * s + 60 * s + f * 6 * s, s, a, d, o);
    });
  }
  function coinFace(ctx, x, y, r, o = {}) {                            // a ₹10 bimetallic coin, face on
    if (r <= 0) return;
    ctx.save(); ctx.translate(x, y);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = r * 0.35; ctx.shadowOffsetY = r * 0.12;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = o.red ? C.red : C.gold; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2); ctx.fillStyle = o.red ? '#E8B7AA' : '#D5DAE1'; ctx.fill();
    ctx.strokeStyle = 'rgba(2,25,59,0.25)'; ctx.lineWidth = Math.max(2, r * 0.04); ctx.stroke();
    txt(ctx, '₹', 0, -r * 0.2, { f: `900 ${Math.round(r * 0.3)}px Inter`, a: 'center', c: C.navy });
    txt(ctx, '10', 0, r * 0.36, { f: `900 ${Math.round(r * 0.5)}px Inter`, a: 'center', c: C.navy });
    ctx.restore();
  }
  function coinSide(ctx, x, y, w, o = {}) {                            // one coin in a stack, seen from the side; (x, y) = centre of its top face
    const h = w * 0.3, th = w * 0.12;
    ctx.save(); ctx.translate(x, y);
    const body = o.red ? C.redDark : '#B07F2E', top = o.red ? C.red : C.gold;
    ctx.beginPath(); ctx.ellipse(0, th, w / 2, h / 2, 0, 0, Math.PI); ctx.lineTo(-w / 2, 0); ctx.ellipse(0, 0, w / 2, h / 2, 0, Math.PI, 0, true); ctx.closePath();
    ctx.fillStyle = body; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fillStyle = top; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, w * 0.34, h * 0.34, 0, 0, Math.PI * 2); ctx.fillStyle = o.red ? '#E8B7AA' : '#D5DAE1'; ctx.fill();
    ctx.restore();
  }
  function billSlip(ctx, x, y, s, rot, o = {}) {                       // the restaurant bill, top centre (x, y); 340 x 470 at s = 1
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.22)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12;
    ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(170, 0); ctx.lineTo(170, 450);
    for (let i = 0; i < 12; i++) ctx.lineTo(170 - (i + 0.5) * (340 / 12), i % 2 ? 450 : 470), ctx.lineTo(170 - (i + 1) * (340 / 12), 450);
    ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore();
    txt(ctx, 'BILL', 0, 70, { f: '900 52px Inter', a: 'center', c: C.navy, ls: 10 });
    ctx.fillStyle = C.navyFaint;
    for (const [yy, w] of [[118, 170], [158, 200], [198, 140], [238, 180]]) { ctx.fillRect(-130, yy, w, 13); ctx.fillRect(70, yy, 60, 13); }
    ctx.fillStyle = C.navy; ctx.fillRect(-130, 292, 260, 5);
    const tot = Math.round((o.total ?? 640) * clamp(o.k ?? 1));
    txt(ctx, '₹' + tot, 0, 390, { f: '900 92px Inter', a: 'center', c: C.navy });
    if (o.ok > 0) badge(ctx, 150, 20, o.ok, true, 46);
    ctx.restore();
  }
  function upiStand(ctx, x, y, s, o = {}) {                            // a table stand: UPI ONLY over a QR pattern; (x, y) = bottom centre
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    floorShadow(ctx, 0, 6, 170, 0.9);
    card(ctx, -136, -386, 272, 386, 22, '#FFFFFF', { blur: 30, oy: 14, shadow: 'rgba(2,25,59,0.25)' });
    rr(ctx, -136, -386, 272, 86, [22, 22, 0, 0]); ctx.fillStyle = C.red; ctx.fill();
    txt(ctx, 'UPI ONLY', 0, -326, { f: '900 46px Inter', a: 'center', c: '#FFF8EE', ls: 2, maxW: 240 });
    const n = 21, m = 10, ox = -105, oy = -280;
    let sd = 40; const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    ctx.fillStyle = C.navy;
    const finder = (fx, fy) => { ctx.fillRect(ox + fx * m, oy + fy * m, 7 * m, 7 * m); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(ox + (fx + 1) * m, oy + (fy + 1) * m, 5 * m, 5 * m); ctx.fillStyle = C.navy; ctx.fillRect(ox + (fx + 2) * m, oy + (fy + 2) * m, 3 * m, 3 * m); };
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const inF = (i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12);
      if (!inF && rnd() < 0.48) ctx.fillRect(ox + i * m, oy + j * m, m, m);
    }
    finder(0, 0); finder(14, 0); finder(0, 14);
    ctx.fillStyle = '#5B6573'; rr(ctx, -150, -8, 300, 18, 8); ctx.fill();
    ctx.restore();
  }
  function noCash(ctx, x, y, r, k = 1) {                                // a red prohibition sign
    if (r <= 0 || k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.save(); ctx.shadowColor = 'rgba(142,47,31,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.lineWidth = r * 0.17; ctx.strokeStyle = C.red; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke();
    ctx.restore(); ctx.restore();
  }
  function plate(ctx, x, y, s, o = {}) {                               // an empty dinner plate with crossed cutlery
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    floorShadow(ctx, 0, 70, 300, 0.8);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.22)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
    ctx.beginPath(); ctx.ellipse(0, 0, 280, 150, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, 0, 190, 98, 0, 0, Math.PI * 2); ctx.fillStyle = '#F3EFE8'; ctx.fill();
    ctx.fillStyle = 'rgba(181,120,60,0.55)';
    for (const [cx, cy, r] of [[-40, -10, 9], [30, 20, 7], [60, -30, 6], [-80, 30, 5], [10, -40, 5]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#9AA6B8'; ctx.lineCap = 'round';
    ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(150, 70); ctx.stroke();
    ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(150, -70); ctx.lineTo(-150, 70); ctx.stroke();
    ctx.restore();
  }
  function tray(ctx, x, y, w, h, s) {                                   // a dark bill tray
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    card(ctx, -w / 2, -h / 2, w, h, 30, '#2B2420', { blur: 40, oy: 18, shadow: 'rgba(2,25,59,0.35)' });
    ctx.setLineDash([12, 10]); ctx.strokeStyle = 'rgba(215,163,81,0.55)'; ctx.lineWidth = 4; rr(ctx, -w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 20); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }
  function pinMark(ctx, x, y, s, col = C.cyanDark) {                    // a location pin; tip at (x, y)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-20, -40, -56, -70, -56, -110); ctx.arc(0, -110, 56, Math.PI, 0); ctx.bezierCurveTo(56, -70, 20, -40, 0, 0); ctx.closePath();
    ctx.fillStyle = col; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, -110, 22, 0, Math.PI * 2); ctx.fillStyle = '#FFF8EE'; ctx.fill();
    ctx.restore();
  }
  function redGlow(ctx, x, y, a) {
    if (a <= 0) return;
    const g = ctx.createRadialGradient(x, y, 40, x, y, 660); g.addColorStop(0, `rgba(181,67,47,${0.34 * a})`); g.addColorStop(1, 'rgba(181,67,47,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1300);
  }
  function lawCard(ctx, cx, cy, k, titleK, kicker, title) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate(-0.035);
    card(ctx, -410, -170, 820, 340, 30, C.card, { blur: 46, oy: 22 });
    ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 8; rr(ctx, -380, -140, 760, 280, 22); ctx.stroke();
    txt(ctx, kicker, 0, -62, { f: '800 40px Inter', a: 'center', c: C.cyanDark, ls: 6, maxW: 690 });
    ctx.fillStyle = C.navyFaint; ctx.fillRect(-300, -30, 600, 6);
    if (titleK > 0) {
      ctx.save(); const s = lerp(1.5, 1, eob(clamp(titleK), 1.4)); ctx.globalAlpha *= clamp(titleK * 2); ctx.scale(s, s);
      txt(ctx, title, 0, 80, { f: '900 104px Inter', a: 'center', c: C.navy, maxW: 700 });
      ctx.restore();
    } else { ctx.fillStyle = C.navyFaint; rr(ctx, -240, 22, 480, 44, 22); ctx.fill(); rr(ctx, -180, 84, 360, 30, 15); ctx.fill(); }
    ctx.restore();
  }

  // ---------- scenes ----------
  const FAN = [20, 20, 100, 500];
  // V1/V2 (0–7.3 s): "No cash, only UPI? Dinner's done, the bill is 640 rupees, and the cashier pushes your notes back."
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    withScene(ctx, w, () => {
      const push = 0.035 * eio(P(t, 0, E.v2c));
      ctx.save(); ctx.translate(CX, 1150); ctx.scale(1 + push, 1 + push); ctx.translate(-CX, -1150);
      const pre = t < E.v2c, rw = eio(P(t, E.v2c, E.v2c + 0.45));
      const sh = t >= E.back && t < E.back + 0.35 ? 10 * Math.sin((t - E.back) * 70) * (1 - P(t, E.back, E.back + 0.35)) : 0;
      ctx.translate(sh, 0);
      // ---- frame zero ----
      if (t < E.v2c + 0.5) {
        const a0 = pre ? 1 : 1 - rw;
        ctx.save(); ctx.globalAlpha *= a0;
        if (VAR === 'B') {                                                             // B: the cashier's hand pushes the notes back past a UPI ONLY stand
          redGlow(ctx, CX, 1150, 1);
          upiStand(ctx, CX + 10, 1250, 1.25);
          noteFan(ctx, CX - 130, 1380, 0.66, -0.25, FAN, 1);
          pointer(ctx, CX + 10, 1300, 1.0, 2.5);
          badge(ctx, CX - 250, 1250, 1, false, 52);
        } else {                                                                       // A: rupee notes under a big red no-cash sign
          redGlow(ctx, CX, 1130, 1);
          floorShadow(ctx, CX, 1330, 380, 1.1);
          upiStand(ctx, CX + 330, 1660, 0.6);
          const z = pre ? 1 : lerp(1, 0.6, rw);
          noteFan(ctx, CX, lerp(1120, 1500, pre ? 0 : rw), 1.0 * z, 0.0, FAN, 1);
          noCash(ctx, CX, 1110, 330, pre ? 1 : 1 - rw);
        }
        ctx.restore();
      }
      if (pre) { ctx.restore(); return; }
      // ---- the story ----
      // the empty plate: dinner's done; it moves aside when the bill arrives
      const pk = clamp(spring(t - E.dinner + 0.1, 1.6, 0.6), 0, 1.05);
      const aside = eio(P(t, E.bill - 0.2, E.bill + 0.3));
      if (t >= E.dinner - 0.1) plate(ctx, lerp(CX, CX + 230, aside), lerp(1180, 1420, aside), pk * lerp(1.0, 0.5, aside));
      // the bill: slides in on "bill"; the total counts up on "640"
      if (t >= E.bill - 0.2) {
        const bk = clamp(spring(t - E.bill + 0.2, 1.6, 0.6), 0, 1.05);
        billSlip(ctx, lerp(CX - 140, CX - 165, bk), lerp(560, 680, Math.min(bk, 1)), 1.05 * bk, -0.04, { k: eio(P(t, E.n640 - 0.1, E.n640 + 0.6)) });
      }
      // your notes: slide up on "cashier"; the cashier's hand pushes them back on "pushes ... back"
      if (t >= E.cashier - 0.45) {
        const nk = eo(P(t, E.cashier - 0.45, E.cashier));
        const pb = eio(P(t, E.notes - 0.15, E.back + 0.25));
        const nx = lerp(CX + 160, CX + 120, pb), ny = lerp(1950, 1150, nk) + 260 * pb;
        noteFan(ctx, nx, ny, 0.62, lerp(0.06, -0.2, pb), FAN, 1);
        if (t >= E.pushes - 0.2 && t < E.back + 0.9) {
          const hin = eio(P(t, E.pushes - 0.2, E.notes - 0.15)), hout = eio(P(t, E.back + 0.35, E.back + 0.9));
          const tip = L2([CX + 800, 900], [nx + 40, ny - 70], hin * (1 - hout));   // enters from the right, below the caption band
          pointer(ctx, tip[0], tip[1], 0.95, 2.6);
        }
        if (t >= E.back) {                                                            // the no-cash sign slams over the notes
          const rk = clamp(spring(t - E.back, 2.2, 0.5), 0, 1.15);
          noCash(ctx, nx + 10, ny - 40, 200, lerp(1.5, 1, Math.min(1, rk)));
          redGlow(ctx, nx, ny, 1 - 0.5 * P(t, E.back, E.back + 0.8));
        }
      }
      // the UPI ONLY stand pops up on "pushes"
      if (t >= E.pushes - 0.1) upiStand(ctx, CX + 250, 1010, 0.7 * clamp(spring(t - E.pushes + 0.1, 1.8, 0.55), 0, 1.08));
      ctx.restore();
    }, 0, 0.94, 1.05);
  }
  // V3 (7.3–12.3 s): "Under the RBI Act, rupee notes are legal tender anywhere in India."
  function lawScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.8);
      const t0 = E.v3 + 0.3;                                                            // the card slams on as the line starts
      const k = t < t0 ? 1.6 : lerp(1.6, 1, eob(P(t, t0, t0 + 0.35), 1.2));
      const ka = t < t0 - 0.1 ? 0 : clamp((t - t0 + 0.1) / 0.2);
      const sh = t >= E.legal && t < E.legal + 0.3 ? 7 * Math.sin((t - E.legal) * 70) * (1 - P(t, E.legal, E.legal + 0.3)) : 0;
      if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; ctx.translate(sh, 0); lawCard(ctx, CX, 770, k, t >= E.legal ? P(t, E.legal, E.legal + 0.3) : 0, 'RESERVE BANK OF INDIA ACT', 'LEGAL TENDER'); ctx.restore(); }
      if (t >= E.rupee - 0.2) {                                                         // a rupee note
        const nk = clamp(spring(t - E.rupee + 0.2, 1.6, 0.6), 0, 1.06);
        const glow = t >= E.legal ? 0.5 + 0.5 * Math.sin((t - E.legal) * 5) : 0;
        halo(ctx, CX, 1190, 330, 0.5 * Math.min(1, nk));
        banknote(ctx, CX, 1190, 1.05 * nk, -0.05 + wobble(t - E.rupee - 0.2, 0.06), 500, { glow: glow * P(t, E.legal, E.legal + 0.3) });
      }
      if (t >= E.anywhere - 0.1) {                                                      // pins pop all round it: anywhere
        const PINS = [[CX - 360, 1310], [CX - 250, 1430], [CX - 80, 1470], [CX + 100, 1465], [CX + 270, 1425], [CX + 370, 1300]];
        PINS.forEach(([x, y], i) => pinMark(ctx, x, y, 0.62 * clamp(spring(t - E.anywhere + 0.1 - i * 0.1, 2, 0.5), 0, 1.12), i % 2 ? C.cyanDark : C.cyan));
      }
    }, 0, 0.94, 1.05);
  }
  // V4 (12.3–15.4 s): "That means they're valid by law to pay what you owe."
  function valueScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 1000, 760, 0.7);
      const bk = clamp(spring(t - E.v4 - 0.05, 1.6, 0.6), 0, 1.05);
      const merge = eio(P(t, E.pay - 0.1, E.pay + 0.45));
      billSlip(ctx, lerp(CX - 200, CX - 120, merge), 740, 0.9 * bk, -0.04, { ok: t >= E.owe ? clamp(spring(t - E.owe, 2, 0.5), 0, 1.1) : 0 });
      const ek = t >= E.valid - 0.15 ? clamp(spring(t - E.valid + 0.15, 2, 0.55), 0, 1.1) * (1 - merge) : 0;
      if (ek > 0) { ctx.save(); ctx.translate(CX + 10, 1000); ctx.scale(ek, ek); ctx.fillStyle = C.navy; rr(ctx, -46, -30, 92, 18, 9); ctx.fill(); rr(ctx, -46, 12, 92, 18, 9); ctx.fill(); ctx.restore(); }
      const nk = clamp(spring(t - E.v4 - 0.25, 1.6, 0.6), 0, 1.05);
      const nx = lerp(CX + 230, CX - 60, merge), ny = lerp(1010, 1170, merge);
      ctx.save(); ctx.globalAlpha *= clamp(nk * 3);                                     // fade in with the spring (no stray dot)
      noteFan(ctx, nx, ny, 0.46 * Math.max(nk, 0.35), lerp(0.05, -0.1, merge), FAN, 1, { glow: t >= E.law ? clamp((t - E.law) * 3) : 0 });
      ctx.restore();
      if (t >= E.valid && merge < 1) { const a = 1 - merge; ctx.save(); ctx.globalAlpha *= a * clamp((t - E.valid) * 4); txt(ctx, '₹640', CX + 230, 1210, { f: '900 54px Inter', a: 'center', c: C.cyanDark }); ctx.restore(); }
      if (t >= E.owe + 0.1) pill(ctx, 'VALID PAYMENT', CX, PILL_Y + 20, spring(t - E.owe - 0.1, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V5 (15.4–19.75 s): "Coins count too, but only up to a thousand rupees at once."
  function coinScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 1000, 760, 0.7);
      const BX = CX - 120, BASE = 1290, STEP = 34, N = 11;
      const LIM = BASE - N * STEP;
      floorShadow(ctx, BX, BASE + 40, 190, 1);
      const t0 = E.coins, t1 = E.thousand - 0.05, dt = (t1 - t0) / N;
      for (let i = 0; i < N; i++) {                                                     // coins drop onto the stack
        const ti = t0 + i * dt; if (t < ti - 0.25) break;
        const f = eio(P(t, ti - 0.25, ti)), yy = BASE - i * STEP;
        coinSide(ctx, BX + ((i * 37) % 9 - 4), lerp(yy - 500, yy, f), 210);
      }
      if (t >= E.thousand - 0.15) {                                                     // the limit line
        const lk = eo(P(t, E.thousand - 0.15, E.thousand + 0.35));
        ctx.save(); ctx.setLineDash([22, 16]); ctx.strokeStyle = C.cyanDark; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(BX - 190, LIM - 8); ctx.lineTo(lerp(BX - 190, CX + 360, lk), LIM - 8); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        txt(ctx, '₹1,000', CX + 360, LIM - 34, { f: '900 64px Inter', a: 'right', c: C.cyanDark, alpha: lk });
      }
      if (t >= E.once - 0.3) {                                                          // one coin too many: above the line, red
        const f = eio(P(t, E.once - 0.3, E.once)), red = t >= E.once;
        coinSide(ctx, BX + 6, lerp(LIM - 530, LIM - STEP - 6, f), 210, { red });
        if (red) badge(ctx, BX + 150, LIM - STEP - 10, clamp(spring(t - E.once, 2, 0.5), 0, 1.1), false, 46);
      }
      if (t >= E.count - 0.2) {                                                         // a face-on ₹10 coin: coins count ✓
        const ck = clamp(spring(t - E.count + 0.2, 1.8, 0.55), 0, 1.08), out = 1 - eio(P(t, E.only - 0.1, E.only + 0.3));
        if (out > 0) { ctx.save(); ctx.globalAlpha *= out; coinFace(ctx, CX + 240, 1130, 120 * ck); if (t >= E.count + 0.2) badge(ctx, CX + 330, 1040, clamp(spring(t - E.count - 0.2, 2, 0.5), 0, 1.1), true, 42); ctx.restore(); }
      }
      if (t >= E.once + 0.15) pill(ctx, 'COINS: UP TO ₹1,000', CX, PILL_Y + 30, spring(t - E.once - 0.15, 1.6, 0.6), { f: '900 58px Inter' });
    }, 0, 0.94, 1.05);
  }
  // V6 (19.75–26.75 s): "So once you've eaten, the exact amount in valid notes is a lawful way to pay."
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v9 + 0.3), () => {
      spotlight(ctx, CX, 1050, 760, 0.7);
      const pk = clamp(spring(t - E.v6 - 0.05, 1.6, 0.6), 0, 1.05), gone = eio(P(t, E.eaten - 0.1, E.eaten + 0.45));
      if (gone < 1) { ctx.save(); ctx.globalAlpha *= 1 - gone; plate(ctx, lerp(CX, CX - 700, gone), 1140, 0.95 * pk); ctx.restore(); }
      const tk = clamp(spring(t - E.eaten - 0.05, 1.6, 0.6), 0, 1.05);
      if (t >= E.eaten - 0.05) {
        tray(ctx, CX, 1150, 800, 470, tk);
        billSlip(ctx, CX - 190, 930, 0.66 * tk, -0.05);
      }
      const D = [[500, E.exact - 0.05], [100, E.amount], [20, E.amount + 0.35], [20, E.valid2]];
      let total = 0;
      D.forEach(([d, te], i) => {
        if (t < te - 0.2) return;
        const f = eob(P(t, te - 0.2, te + 0.15), 1.2);
        banknote(ctx, lerp(CX + 160, CX + 150 + i * 6, f), lerp(1900, 1040 + i * 50, clamp(f)), 0.5, lerp(0.3, -0.06 + i * 0.03, clamp(f)), d, { glow: t >= E.notes2 ? 0.5 + 0.5 * Math.sin((t - E.notes2) * 5) : 0 });
        if (t >= te) total += d;
      });
      if (total > 0) {                                                                // the running total above the notes
        const match = total === 640;
        txt(ctx, '₹' + total, CX + 160, 870, { f: '900 76px Inter', a: 'center', c: match ? C.cyanDark : C.navySoft });
        if (match && t >= E.notes2) badge(ctx, CX + 300, 846, clamp(spring(t - E.notes2, 2, 0.5), 0, 1.1), true, 44);
      }
      if (t >= E.lawful) pill(ctx, 'LAWFUL PAYMENT', CX, PILL_Y + 30, spring(t - E.lawful, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    lawScene(ctx, t); valueScene(ctx, t); coinScene(ctx, t); payoffScene(ctx, t);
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
