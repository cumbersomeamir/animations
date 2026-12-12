/* Courtlens · "Is this legal in India?" · Episode 36 (English, english-36, batch 36): your 12-year-old has a ticket to a
 * UA 16+ film and the cinema says no — can it? Replaces a repeat of episode 18 (cinema outside food); see
 * notes/LEGAL-SOURCES.md.
 *   Cinematograph Act, 1952 (37 of 1952), as amended by Act 12 of 2023 (w.e.f. 11 Aug 2023) and the Jan Vishwas
 *   (Amendment of Provisions) Act, 2023 (s.7(1) substituted w.e.f. 7 Sep 2023):
 *   s.4(2)(i) proviso: the Board may sanction a film for unrestricted public exhibition with an endorsement containing a
 *     UA marker where viewing by any child between seven to eighteen years of age is subject to guidance of parents.
 *   Explanation (b): "an endorsement by the Board shall enable the parents and lawful guardian of the child to consider
 *     whether such child should view such a film, and shall not be enforced by any person other than the parents or
 *     lawful guardian of the child".
 *   s.2(i) "UA marker" may be "UA 7+" or "UA 13+" or "UA 16+"; s.2(a) "adult" = a person who has completed eighteen years.
 *   s.7(1)(d): whoever exhibits an "A" film to any minor is liable to a penalty not exceeding ten thousand rupees per
 *     person for every such exhibition.
 * Built on the english-35 engine (large two-line hook, chip y 478 / thumbnail chip y 590, pills y≈1418, crossfades).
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

  let VAR = 'B';                                                      // frame-zero candidate (B, the winner = a velvet rope under a UA 16+ screen; A = the kid's UA 16+ ticket and the usher's stop hand)
  function setVariant(v) { VAR = v === 'A' ? 'A' : 'B'; }

  const RC = { ua7: '#12AAD3', ua13: '#D79A2E', ua16: '#D9672C', a: '#B5432F' };
  function ratingBadge(ctx, x, y, s, top, big, col, o = {}) {         // a film-rating badge, centre (x, y); 230 x 230 at s = 1
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    if (o.glow) { const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 250); g.addColorStop(0, `rgba(255,214,150,${0.55 * o.glow})`); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -260, 520, 520); }
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.30)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    if (o.round) { ctx.beginPath(); ctx.arc(0, 0, 118, 0, Math.PI * 2); } else rr(ctx, -115, -115, 230, 230, 40);
    ctx.fillStyle = col; ctx.fill(); ctx.restore();
    ctx.strokeStyle = 'rgba(255,248,238,0.85)'; ctx.lineWidth = 7;
    if (o.round) { ctx.beginPath(); ctx.arc(0, 0, 100, 0, Math.PI * 2); ctx.stroke(); } else { rr(ctx, -97, -97, 194, 194, 28); ctx.stroke(); }
    if (top) { txt(ctx, top, 0, -26, { f: '900 66px Inter', a: 'center', c: '#FFF8EE', ls: 2 }); txt(ctx, big, 2, 74, { f: '900 104px Inter', a: 'center', c: '#FFF8EE', maxW: 180 }); }
    else txt(ctx, big, 0, 52, { f: '900 150px Inter', a: 'center', c: '#FFF8EE' });
    ctx.restore();
  }
  function ticket(ctx, x, y, s, rot, o = {}) {                         // a cinema ticket, centre (x, y); 720 x 340 at s = 1; o.rate 0..1 stamps the UA 16+ badge
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const w = 720, h = 340, nr = 34;
    const shape = () => {
      ctx.beginPath(); ctx.moveTo(-w / 2 + 24, -h / 2); ctx.lineTo(w / 2 - 24, -h / 2); ctx.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 24);
      ctx.lineTo(w / 2, -nr); ctx.arc(w / 2, 0, nr, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(w / 2, h / 2 - 24); ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 24, h / 2);
      ctx.lineTo(-w / 2 + 24, h / 2); ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 24); ctx.lineTo(-w / 2, nr); ctx.arc(-w / 2, 0, nr, Math.PI / 2, -Math.PI / 2, true);
      ctx.lineTo(-w / 2, -h / 2 + 24); ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 24, -h / 2); ctx.closePath();
    };
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.30)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; shape(); ctx.fillStyle = '#FFF3DC'; ctx.fill(); ctx.restore();
    ctx.save(); shape(); ctx.clip();
    ctx.fillStyle = C.navy; ctx.fillRect(-w / 2, -h / 2, w, 70);                                           // header band
    for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(255,248,238,0.9)'; rr(ctx, -w / 2 + 26 + i * 34, -h / 2 + 22, 18, 26, 4); ctx.fill(); }   // film strip holes
    txt(ctx, 'ADMIT ONE', 40, -h / 2 + 50, { f: '900 34px Inter', c: '#FFF3DC', ls: 8, a: 'center' });
    ctx.restore();
    ctx.setLineDash([10, 12]); ctx.strokeStyle = 'rgba(2,25,59,0.35)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(w / 2 - 250, -h / 2 + 78); ctx.lineTo(w / 2 - 250, h / 2 - 14); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, 'SCREEN 2', -w / 2 + 46, 6, { f: '800 40px Inter', c: C.navy, ls: 3 });
    txt(ctx, 'ROW F · SEAT 12', -w / 2 + 46, 62, { f: '700 30px Inter', c: C.navySoft, ls: 2 });
    for (let i = 0; i < 4; i++) { rr(ctx, -w / 2 + 46 + i * 58, 96, 40, 40, 8); ctx.fillStyle = i === 2 ? C.cyan : 'rgba(2,25,59,0.14)'; ctx.fill(); }   // seat icons
    const rk = clamp(o.rate ?? 1);
    if (rk > 0.01) {                                                   // the rating stamp on the stub
      const k = o.rate === undefined || rk >= 1 ? 1 : eob(rk, 1.4);
      ctx.save(); ctx.globalAlpha *= clamp(rk * 3); ratingBadge(ctx, w / 2 - 128, 18, 0.88 * lerp(1.7, 1, k), 'UA', '16+', RC.ua16, { rot: 0.06 }); ctx.restore();
    }
    ctx.restore();
  }
  function hand(ctx, x, y, s, rot, o = {}) {                          // an open hand; (x, y) = wrist, fingers up; ≈ 360 tall at s = 1
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.28)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 12;
    ctx.beginPath();
    ctx.roundRect(-90, -200, 180, 210, 60);
    for (const [fx, fy, fw, fh] of [[-84, -300, 42, 150], [-38, -332, 42, 180], [8, -324, 42, 172], [52, -292, 40, 140]]) ctx.roundRect(fx, fy, fw, fh, 21);
    ctx.save(); ctx.translate(-78, -96); ctx.rotate(-0.75); ctx.roundRect(-22, -110, 44, 130, 22); ctx.restore();
    ctx.fillStyle = o.skin || '#D99E74'; ctx.fill(); ctx.restore();
    if (o.glove) { ctx.strokeStyle = 'rgba(2,25,59,0.12)'; ctx.lineWidth = 4; for (const fx of [-42, 4, 48]) { ctx.beginPath(); ctx.moveTo(fx + 2, -196); ctx.lineTo(fx + 2, -150); ctx.stroke(); } }
    rr(ctx, -96, -6, 192, 110, 26); ctx.fillStyle = o.cuff || C.navy; ctx.fill();                  // sleeve cuff
    if (o.stripe) { ctx.fillStyle = o.stripe; ctx.fillRect(-96, 18, 192, 14); ctx.fillRect(-96, 44, 192, 8); }
    ctx.restore();
  }
  const usherHand = (ctx, x, y, s, rot) => hand(ctx, x, y, s, rot, { skin: '#FFFDF8', glove: true, cuff: '#7A1F2B', stripe: C.gold });
  function kidHand(ctx, x, y, s, rot, front) {                         // a child's hand gripping a ticket edge: back = palm + sleeve, front = thumb
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (!front) {
      ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10;
      ctx.beginPath(); ctx.roundRect(-70, -150, 140, 160, 50);
      for (const [fx, fy, fw, fh] of [[-64, -230, 34, 110], [-28, -250, 34, 130], [8, -244, 34, 124], [42, -222, 30, 100]]) ctx.roundRect(fx, fy, fw, fh, 17);
      ctx.fillStyle = '#C98E62'; ctx.fill(); ctx.restore();
      rr(ctx, -78, -8, 156, 120, 24); ctx.fillStyle = '#2E86C1'; ctx.fill();                       // striped kid's sleeve
      ctx.fillStyle = '#FFF3DC'; for (let i = 0; i < 3; i++) ctx.fillRect(-78, 14 + i * 30, 156, 12);
    } else {
      ctx.save(); ctx.translate(-62, -150); ctx.rotate(-0.35); ctx.beginPath(); ctx.roundRect(-20, -62, 40, 86, 20);
      ctx.shadowColor = 'rgba(2,25,59,0.25)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; ctx.fillStyle = '#C98E62'; ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }
  function ageTag(ctx, x, y, s) {                                     // a round "12" sticker: the child's age
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.28)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8;
    ctx.beginPath(); ctx.arc(0, 0, 86, 0, Math.PI * 2); ctx.fillStyle = '#FFFDF8'; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.arc(0, 0, 72, 0, Math.PI * 2); ctx.strokeStyle = '#2E86C1'; ctx.lineWidth = 8; ctx.stroke();
    txt(ctx, 'AGE', 0, -22, { f: '800 30px Inter', a: 'center', c: '#2E86C1', ls: 4 });
    txt(ctx, '12', 0, 48, { f: '900 84px Inter', a: 'center', c: C.navy });
    ctx.restore();
  }
  function person(ctx, x, y, s, col, kid) {                          // a pictogram figure standing at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    const hr = kid ? 30 : 40, bw = kid ? 86 : 120, bh = kid ? 140 : 210;
    ctx.beginPath(); ctx.arc(0, -bh - hr - 14, hr, 0, Math.PI * 2); ctx.fill();
    rr(ctx, -bw / 2, -bh, bw, bh, bw * 0.42); ctx.fill();
    ctx.restore();
  }
  function family(ctx, x, y, s, o = {}) {                             // a parent holding a child's hand (ground at y)
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.halo) { const g = ctx.createRadialGradient(0, -170, 30, 0, -170, 300); g.addColorStop(0, `rgba(18,170,211,${0.35 * o.halo})`); g.addColorStop(1, 'rgba(18,170,211,0)'); ctx.fillStyle = g; ctx.fillRect(-320, -480, 640, 520); }
    floorShadow(ctx, 0, 0, 230, 1);
    ctx.strokeStyle = C.navy; ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-40, -120); ctx.quadraticCurveTo(10, -60, 60, -86); ctx.stroke();      // joined hands
    person(ctx, -80, 0, 1, C.navy, false); person(ctx, 90, 0, 1, '#2E86C1', true);
    ctx.restore();
  }
  function seats(ctx, y, a) {                                         // a row of cinema seat backs (silhouette)
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(2,25,59,0.18)';
    for (let i = -1; i < 9; i++) { const x = 40 + i * 132; rr(ctx, x, y, 112, 150, 34); ctx.fill(); rr(ctx, x - 6, y + 92, 124, 70, 18); ctx.fill(); }
    ctx.restore();
  }
  function screenGlow(ctx, a) {                                       // the cinema screen's light from above
    if (a <= 0) return;
    const g = ctx.createRadialGradient(CX, 640, 60, CX, 640, 900);
    g.addColorStop(0, `rgba(255,236,200,${0.55 * a})`); g.addColorStop(1, 'rgba(255,236,200,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  function ropeBarrier(ctx, y, s) {                                   // B: brass posts with a red velvet rope
    ctx.save();
    for (const x of [170, 830]) {
      floorShadow(ctx, x, y + 6, 90, 1);
      ctx.fillStyle = C.gold; rr(ctx, x - 52, y - 16, 104, 22, 10); ctx.fill(); rr(ctx, x - 14, y - 330, 28, 320, 12); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y - 346, 30, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#9E2232'; ctx.lineWidth = 34; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(170, y - 300); ctx.quadraticCurveTo(CX, y - 120, 830, y - 300); ctx.stroke();
    ctx.restore();
  }
  function screenCard(ctx, x, y, w, h, inner) {                       // B: the cinema screen with the rating card
    ctx.save();
    card(ctx, x - w / 2, y - h / 2, w, h, 18, C.navy, { blur: 50, oy: 20 });
    const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#1C3B66'); g.addColorStop(1, '#0B2547');
    rr(ctx, x - w / 2 + 20, y - h / 2 + 20, w - 40, h - 40, 10); ctx.fillStyle = g; ctx.fill();
    inner();
    ctx.restore();
  }
  function popcorn(ctx, x, y, s) {                                    // a popcorn tub (base at y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    floorShadow(ctx, 0, 0, 120, 1);
    for (const [px, py, pr] of [[-60, -230, 34], [-20, -250, 38], [24, -244, 36], [62, -226, 32], [-36, -206, 30], [36, -208, 30], [0, -220, 32]]) {
      ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fillStyle = '#FFF1C9'; ctx.fill();
    }
    ctx.beginPath(); ctx.moveTo(-96, -210); ctx.lineTo(96, -210); ctx.lineTo(72, 0); ctx.lineTo(-72, 0); ctx.closePath(); ctx.fillStyle = '#FFFDF8'; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = C.red; for (let i = -3; i <= 3; i += 2) ctx.fillRect(i * 28 - 14, -220, 28, 230); ctx.restore();
    ctx.restore();
  }
  function noticeCard(ctx, x, y, s, amount) {                         // the penalty notice: "PENALTY · UP TO" + a counting ₹ amount
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.03);
    card(ctx, -300, -140, 600, 280, 30, C.card, { blur: 40, oy: 18 });
    rr(ctx, -300, -140, 600, 72, [30, 30, 0, 0]); ctx.fillStyle = C.red; ctx.fill();
    txt(ctx, 'PENALTY · UP TO', 0, -92, { f: '900 38px Inter', a: 'center', c: '#FFF8EE', ls: 8 });
    txt(ctx, amount, 0, 74, { f: '900 120px Inter', a: 'center', c: C.navy, maxW: 540 });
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
  function lock18(ctx, x, y, s, swing) {                              // an "18+" padlock tag
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(swing || 0); ctx.scale(s, s);
    ctx.strokeStyle = C.navy; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(0, -60, 56, Math.PI, 0); ctx.lineTo(56, -20); ctx.moveTo(-56, -60); ctx.lineTo(-56, -20); ctx.stroke();
    ctx.save(); ctx.shadowColor = 'rgba(2,25,59,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8;
    rr(ctx, -96, -30, 192, 150, 30); ctx.fillStyle = C.navy; ctx.fill(); ctx.restore();
    txt(ctx, '18+', 0, 74, { f: '900 76px Inter', a: 'center', c: '#FFF8EE' });
    ctx.restore();
  }
  // ---------- scenes ----------
  const KID = [CX - 250, 1330], USH = [CX + 320, 1545], USH_OFF = [1320, 1760];
  // V1/V2: frame zero = the kid's UA 16+ ticket, the usher's stop hand; then the opening plays it out
  function hookScene(ctx, t) {
    const w = win(t, -1, E.v3 + 0.2, 0, 0.4);
    if (w.a <= 0) return;
    ctx.save(); ctx.globalAlpha = w.a;
    const push = 0.05 * eio(P(t, 0, E.v3));
    ctx.translate(500, 1120); ctx.scale(1 + push, 1 + push); ctx.translate(-500, -1120);
    stage(ctx, 1); screenGlow(ctx, 1);
    if (VAR === 'B') {
      const rw = P(t, E.v2c, E.v2c + 0.4);
      let kx = 0, ry = 0, ak = 0, hk = 0, ba = 1, bs = 1.2;
      if (t >= E.v2c) {                                               // rewind the frame-zero state, then play it out
        kx = t < E.kid ? -640 * eio(rw) : lerp(-640, 0, clamp(spring(t - E.kid, 1.2, 0.7), 0, 1.04));
        kx -= 26 * eo(P(t, E.no, E.no + 0.3));
        ry = t < E.usher ? 1000 * eio(rw) : lerp(1000, 0, clamp(spring(t - E.usher, 1.5, 0.6), 0, 1.05));
        ak = t >= E.age ? clamp(spring(t - E.age, 1.7, 0.55), 0, 1.1) : 0;
        hk = eo(P(t, E.no - 0.2, E.no + 0.3));
        if (t < E.rate) ba = 1 - rw; else { ba = clamp((t - E.rate + 0.1) * 6); bs = lerp(2.0, 1.2, eob(P(t, E.rate, E.rate + 0.35), 1.2)); }
      }
      const glow = t >= E.rate && t < E.rate + 0.8 ? 0.9 + 0.8 * (1 - P(t, E.rate, E.rate + 0.8)) : 0.9;
      screenCard(ctx, CX, 830, 780, 400, () => { ctx.save(); ctx.globalAlpha *= ba; ratingBadge(ctx, CX, 830, bs, 'UA', '16+', RC.ua16, { glow }); ctx.restore(); });
      ctx.save(); ctx.translate(0, ry); ropeBarrier(ctx, 1400, 1); ctx.restore();
      const bob = t >= E.kid && t < E.kid + 0.9 ? -14 * Math.abs(Math.sin((t - E.kid) * 10)) * (1 - P(t, E.kid, E.kid + 0.9)) : 0;
      person(ctx, CX + 70 + kx, 1600 + bob, 1.3, '#2E86C1', true);
      popcorn(ctx, CX - 130 + kx, 1612 + bob, 0.7);
      ageTag(ctx, CX + 250 + kx, 1330, 0.72 * ak);
      if (hk > 0) {                                                   // the usher's stop hand and a red "no" glow
        const p = L2([1280, 1880], [1010, 1700], hk);
        const g = ctx.createRadialGradient(p[0] - 40, p[1] - 200, 20, p[0] - 40, p[1] - 200, 300);
        g.addColorStop(0, `rgba(181,67,47,${0.4 * hk})`); g.addColorStop(1, 'rgba(181,67,47,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 360, p[1] - 520, 720, 700);
        usherHand(ctx, p[0], p[1], 0.95, -0.42 + wobble(t - E.no, 0.08, 3.2, 4));
      }
    } else {
      seats(ctx, 1650, 1);
      const rw = P(t, E.v2c, E.v2c + 0.4);
      // ticket + kid's hand: down and out on the rewind, back up on "your kid"
      let dy = 0, rot = -0.1;
      if (t >= E.v2c) {
        dy = t < E.kid ? lerp(0, 640, eio(rw)) : lerp(640, 0, clamp(spring(t - E.kid, 1.3, 0.62), 0, 1.06));
        if (t >= E.no) { const k = P(t, E.no, E.no + 0.25); rot = -0.1 - 0.06 * eo(k) + wobble(t - E.no, 0.03, 3, 4); dy -= 0; }
      }
      const rate = t < E.v2c ? 1 : (t < E.rate ? 1 - rw : P(t, E.rate, E.rate + 0.45));
      const tx = CX - (t >= E.no ? 30 * eo(P(t, E.no, E.no + 0.3)) : 0);
      kidHand(ctx, KID[0] + (tx - CX), KID[1] + dy, 0.95, 0.32, false);
      ticket(ctx, tx, 1040 + dy, 1.0, rot, { rate: t < E.v2c ? undefined : rate });
      kidHand(ctx, KID[0] + (tx - CX), KID[1] + dy, 0.95, 0.32, true);
      const ak = t < E.v2c ? 1 : (t < E.age ? 1 - eio(rw) : clamp(spring(t - E.age, 1.7, 0.55), 0, 1.1));
      ageTag(ctx, CX - 300, 1530 + (t < E.age && t >= E.v2c ? dy * 0.4 : 0), 0.78 * ak);
      // the usher's stop hand
      let up = USH, ur = -0.22;
      if (t >= E.v2c) {
        if (t < E.usher) up = L2(USH, USH_OFF, eio(rw));
        else { up = L2(USH_OFF, USH, eo(P(t, E.usher, E.usher + 0.45))); ur = -0.22 + wobble(t - E.no, 0.08, 3.2, 4); }
      }
      const nk = t < E.v2c ? 1 : (t < E.usher ? 1 - rw : P(t, E.no, E.no + 0.3));
      if (nk > 0) {                                                     // the red "no" glow behind the hand
        const g = ctx.createRadialGradient(up[0] - 20, up[1] - 190, 20, up[0] - 20, up[1] - 190, 300);
        g.addColorStop(0, `rgba(181,67,47,${0.38 * nk})`); g.addColorStop(1, 'rgba(181,67,47,0)'); ctx.fillStyle = g; ctx.fillRect(up[0] - 340, up[1] - 520, 680, 680);
      }
      usherHand(ctx, up[0], up[1], 1.18, ur);
    }
    ctx.restore();
  }
  function stampScene(ctx, t) {
    withScene(ctx, win(t, E.v3, E.v4), () => {
      spotlight(ctx, CX, 980, 700, 0.7);
      const k = t < E.stamp ? 1.6 : lerp(1.6, 1, eob(P(t, E.stamp, E.stamp + 0.35), 1.2));
      ctx.save(); ctx.globalAlpha *= clamp((t - E.stamp + 0.12) * 6); stampCard(ctx, CX, 960, k, 'CINEMATOGRAPH ACT', 'FILM RATINGS'); ctx.restore();
    });
  }
  // V3: "UA seven, thirteen and sixteen-plus are guidance for parents, and only parents or guardians can enforce it, not the cinema"
  function guidanceScene(ctx, t) {
    withScene(ctx, win(t, E.v4, E.v5), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const B = [[E.b7, '7+', RC.ua7, CX - 278], [E.b13, '13+', RC.ua13, CX], [E.b16, '16+', RC.ua16, CX + 278]];
      const gk = P(t, E.guide, E.guide + 0.6), fam = [CX - 120, 1320];
      B.forEach(([te, lab, col, x]) => {
        const k = clamp(spring(t - te, 1.7, 0.55), 0, 1.1);
        ratingBadge(ctx, x, 800, 1.06 * k, 'UA', lab, col);
        if (gk > 0) {                                                 // each label points to the parent
          const p0 = [x, 935], p1 = [fam[0] + (x - CX) * 0.25, 1010], e = eio(gk);
          ctx.save(); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(lerp(p0[0], p1[0], e), lerp(p0[1], p1[1], e)); ctx.stroke(); ctx.restore();
        }
      });
      const fk = clamp(spring(t - E.guide, 1.6, 0.55), 0, 1.1);
      family(ctx, fam[0], fam[1], 0.98 * fk, { halo: P(t, E.parents, E.parents + 0.4) });
      if (t >= E.parents + 0.2) badge(ctx, fam[0] + 175, 1060, spring(t - E.parents - 0.2, 2, 0.5), true, 44);
      const uk = eo(P(t, E.notcin - 0.25, E.notcin + 0.2));
      if (uk > 0) {
        const p = L2([1200, 1500], [CX + 285, 1270], uk);
        usherHand(ctx, p[0], p[1], 0.7, -0.18 + wobble(t - E.notcin - 0.2, 0.1, 3, 4));
        if (t >= E.notcin + 0.2) badge(ctx, CX + 285, 1080, spring(t - E.notcin - 0.2, 2, 0.5), false, 50);
      }
      pill(ctx, 'PARENTS DECIDE', CX, PILL_Y, spring(t - E.enforce, 1.6, 0.6), { icon: 'ok' });
    }, 0, 0.94, 1.05);
  }
  // V4: "But A-rated films are adults only, with penalties up to ten thousand rupees per child, per show"
  function adultScene(ctx, t) {
    withScene(ctx, win(t, E.v5, E.v6), () => {
      spotlight(ctx, CX, 980, 760, 0.7);
      const m = eio(P(t, E.pen, E.pen + 0.5));
      const ak = t < E.aBadge ? 0 : lerp(1.9, 1, eob(P(t, E.aBadge, E.aBadge + 0.35), 1.2));
      if (ak > 0) {
        if (t < E.aBadge + 0.6) {                                     // shockwave ring on the slam
          const r = P(t, E.aBadge + 0.1, E.aBadge + 0.6);
          ctx.beginPath(); ctx.arc(CX, 820, lerp(140, 330, eo(r)), 0, Math.PI * 2); ctx.strokeStyle = `rgba(181,67,47,${0.5 * (1 - r)})`; ctx.lineWidth = 10; ctx.stroke();
        }
        ctx.save(); ctx.globalAlpha *= clamp((t - E.aBadge + 0.1) * 6);
        ratingBadge(ctx, lerp(CX, CX - 250, m), lerp(820, 690, m), 1.15 * ak * lerp(1, 0.62, m), null, 'A', RC.a, { round: true });
        ctx.restore();
      }
      const lk = clamp(spring(t - E.adults, 1.6, 0.5), 0, 1.1);
      lock18(ctx, lerp(CX + 230, CX - 100, m), lerp(930, 760, m), 0.8 * lk * lerp(1, 0.62, m), wobble(t - E.adults, 0.22, 1.2, 1.6));
      if (t >= E.pen) {
        const nk = eo(P(t, E.pen, E.pen + 0.45)), cnt = Math.round(10000 * eio(P(t, E.tenk, E.tenk + 0.55)));
        ctx.save(); ctx.globalAlpha *= nk;
        noticeCard(ctx, CX + 40, 1000 + (1 - nk) * 120, 0.95, '₹' + cnt.toLocaleString('en-IN'));
        ctx.restore();
      }
      [[E.c1, CX - 230], [E.c2, CX], [E.c3, CX + 230]].forEach(([te, x]) => {
        const kk = clamp(spring(t - te + 0.25, 1.7, 0.55), 0, 1.1);
        if (kk > 0.01) { ctx.save(); ctx.translate(x, 1480); ctx.scale(kk, kk); person(ctx, 0, 0, 1.02, '#2E86C1', true); ctx.restore(); }
        if (t >= te) { const d = eo(P(t, te, te + 0.35)); coin(ctx, x, lerp(1110, 1200, d), 0.72 * clamp(d * 1.4)); }
      });
    }, 0, 0.94, 1.05);
  }
  // V5: payoff — "So UA is your call; A-rated means eighteen-plus"
  function payoffScene(ctx, t) {
    withScene(ctx, win(t, E.v6, E.v9 + 0.3, 0.35, 0.5), () => {
      stage(ctx, 0.9); screenGlow(ctx, 0.6);
      const lk = clamp(spring(t - E.v6 - 0.1, 1.6, 0.55), 0, 1.1), rk = clamp(spring(t - E.aMeans + 0.1, 1.6, 0.55), 0, 1.1);
      ratingBadge(ctx, CX - 200, 830, 1.15 * lk, 'UA', '16+', RC.ua16);
      family(ctx, CX - 200, 1310, 0.82 * clamp(spring(t - E.uaCall, 1.6, 0.55), 0, 1.1), { halo: P(t, E.uaCall + 0.2, E.uaCall + 0.6) });
      if (t >= E.uaCall + 0.35) badge(ctx, CX - 62, 708, spring(t - E.uaCall - 0.35, 2, 0.5), true, 48);
      ratingBadge(ctx, CX + 215, 830, 1.15 * rk, null, 'A', RC.a, { round: true });
      lock18(ctx, CX + 215, 1160, 0.92 * clamp(spring(t - E.aMeans - 0.25, 1.6, 0.5), 0, 1.1), wobble(t - E.aMeans - 0.25, 0.2, 1.2, 1.6));
      pill(ctx, 'CHECK THE LABEL', CX, PILL_Y, spring(t - E.label, 1.6, 0.6), { icon: 'ok' });
    });
  }

  // ---------- frame ----------
  function scene(ctx, t, thumb = false) {
    hookScene(ctx, t);
    if (thumb) return;
    stampScene(ctx, t); guidanceScene(ctx, t); adultScene(ctx, t); payoffScene(ctx, t);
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
