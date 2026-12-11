// Aarambh english-35 30 s #01 — Charles Booth, the shipowner who doubted London's poverty claims and paid to count it himself, street by street.
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. The briefed topic (Florence Nightingale's polar-area chart) was already episode 18 (context/30), so this episode
// uses a fresh, verified subject in the same genre: a Victorian data picture that changed how people saw a problem (context/49).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: Charles Booth, a rich shipowner, doubted London's poverty claims -> so he paid for his own survey, street by street -> his teams
// coloured each street, black for the lowest class, yellow for the wealthy (his 1898-9 map and its key) -> his count: 30.7 per cent lived in
// poverty, nearly one in three (his 1891 table and bar chart) -> he used his data to argue for old-age pensions (his 1892 book), made law in
// 1908 -> lesson: doubt a number? Don't just argue. Count it yourself -> CTA.
// Pictures: LSE Library's scans of the Maps Descriptive of London Poverty 1898-9, sheets 1 and 7 (Public Domain Mark); Labour and Life of the
// People vol. II (1891) p. 21 (Internet Archive, Public Domain Mark); Pauperism ... and the Endowment of Old Age (1892) title page (Internet
// Archive, not in copyright); portrait by Russell & Sons, Wellcome Collection M0013547 (CC BY 4.0). Rings, figures, marks and labels are original.
// Usage: node src/render.mjs --out build/video.mp4 | --stills build/st --times 1,5 | --cues | --capbounds | --thumb out.png | --candidates
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FS = path.join(ROOT, 'node_modules/@fontsource');
GlobalFonts.registerFromPath(`${FS}/fraunces/files/fraunces-latin-800-normal.woff2`, 'Fraunces');
GlobalFonts.registerFromPath(`${FS}/inter/files/inter-latin-700-normal.woff2`, 'InterB');
GlobalFonts.registerFromPath(`${FS}/inter/files/inter-latin-800-normal.woff2`, 'InterX');
GlobalFonts.registerFromPath('/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf', 'Mono');

const W = 1080, H = 1920, FPS = 30, N = 900, CX = 500; // CX: visual and caption centre inside the x 100..900 safe area
const C = { green: '#05473A', deep: '#022C24', desk: '#011E18', cream: '#FBF7EE', gold: '#F1B444', goldDeep: '#C98A22', ink: '#123B31', paper: '#FFFDF6' };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const eout = (t) => 1 - Math.pow(1 - t, 3);
const lin = (u) => u;
const pr = (t, a, b, e = eio) => e(clamp((t - a) / (b - a)));
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const rnd = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };



// ---------- word timings and captions ----------
const WORDS = JSON.parse(readFileSync(path.join(ROOT, 'qa/asr_words_narration.json'), 'utf8')).words;
const ws = (i) => WORDS[i].start, we = (i) => WORDS[i].end;
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 76 words: tiny.en splits "shipowner", "30.7" and "old-age")
  [0, 5, ['Charles Booth,', 'a rich shipowner,']],
  [6, 9, ["doubted London's", 'poverty claims.']],
  [10, 16, ['So he paid for', 'his own survey,']],
  [17, 19, ['street by street.']],
  [20, 24, ['His teams coloured', 'each street,']],
  [25, 29, ['black for the', 'lowest class,']],
  [30, 33, ['yellow for', 'the wealthy.']],
  [34, 41, ['His count: 30.7%', 'lived in poverty.']],
  [42, 45, ['Nearly one in three.']],
  [46, 52, ['He used his data', 'to argue for']],
  [53, 59, ['old-age pensions,', 'made law in 1908.']],
  [60, 63, ['Lesson: doubt', 'a number?']],
  [64, 69, ["Don't just argue.", 'Count it yourself.']],
  [70, 75, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 10: SENT[1].start, 20: SENT[2].start, 34: SENT[3].start, 46: SENT[4].start, 60: SENT[5].start, 70: SENT[6].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  dive: [SENT[1].start - 0.3, SENT[1].start + 0.12],    // dive into the map, onto the poorest streets
  slide: [SENT[2].start - 0.33, SENT[2].start - 0.02],  // slide to the scrapbook page: the 1898-9 map, west of Westminster, and its key
  push: [SENT[3].start - 0.3, SENT[3].start - 0.03],    // push to his 1891 table and bar chart
  turn: [SENT[4].start - 0.27, SENT[4].start + 0.03],   // page turn to his 1892 book and 1908
  slide2: [SENT[5].start - 0.33, SENT[5].start],         // slide to the lesson page
  cta: [SENT[6].start - 0.4, SENT[6].start],
};

// ---------- assets (see README for sources and licences) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/booth-russell-wellcome-m0013547-ccby.jpg'));        // 1280x1772 (Russell & Sons; Wellcome M0013547)
const MAPE = await loadImage(path.join(ROOT, 'assets/booth-map-1898-9-sheet1-east-lse-pdm.jpg'));       // 1350x1500 (sheet 1: Stepney, Limehouse, Bow Common)
const MAPW = await loadImage(path.join(ROOT, 'assets/booth-map-1898-9-sheet7-westminster-lse-pdm.jpg')); // 1300x1511 (sheet 7: Belgravia, Westminster, Pimlico)
const LEG = await loadImage(path.join(ROOT, 'assets/booth-map-1898-9-sheet7-legend-lse-pdm.png'));      // 2680x80 (the printed colour key, 7 classes)
const P21 = await loadImage(path.join(ROOT, 'assets/booth-1891-labour-life-v2-p21-pdm.jpg'));          // 1344x1332 (his table for all London + bar chart)
const TTLP = await loadImage(path.join(ROOT, 'assets/booth-1892-pauperism-title-pd.jpg'));             // 1084x510 (title: ... Endowment of Old Age)
const PORC = [0.503, 0.335, 0.2]; // his face as fractions of the portrait
const LEGI = { black: [26, 402], yellow: [2258, 2656] }; // legend items (swatch + printed words), legend px
// ---------- textures, backgrounds ----------
function noiseTile(s, seed, amp) {
  const c = createCanvas(s, s), x = c.getContext('2d'), im = x.createImageData(s, s);
  let a = seed >>> 0; const r = () => ((a = (a * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < s * s; i++) { const v = 128 + (r() - 0.5) * amp; im.data.set([v, v, v, 255], i * 4); }
  x.putImageData(im, 0, 0); return c;
}
const grainA = noiseTile(256, 7, 40), grainB = noiseTile(256, 99, 40), paperTex = noiseTile(256, 21, 14);
function makeBg(cx, cy, inner, outer, mid = '#06392F') {
  const cv = createCanvas(W, H), c = cv.getContext('2d');
  c.fillStyle = outer; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(cx, cy, 60, cx, cy, 1150); g.addColorStop(0, inner); g.addColorStop(0.55, mid); g.addColorStop(1, outer);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.globalAlpha = 0.07; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(paperTex, 'repeat'); c.fillRect(0, 0, W, H);
  return cv;
}
const BG = { a: makeBg(640, 980, '#0E5A49', '#01130F'), b: makeBg(CX, 1040, '#0B5244', '#011410'), c: makeBg(CX, 1000, '#5A4018', '#0A0703', '#2A1C0A') };
function makePaper(seed, tint) { // a scrapbook page: cream paper, warm vignette, torn top and bottom edges
  const cv = createCanvas(W, H), c = cv.getContext('2d');
  c.fillStyle = '#0B2A23'; c.fillRect(0, 0, W, H);
  const top = 250, bot = 1640; c.beginPath(); c.moveTo(-10, top);
  for (let x = 0; x <= W + 20; x += 18) c.lineTo(x, top + (rnd(x, seed) - 0.5) * 16);
  c.lineTo(W + 10, bot); for (let x = W + 20; x >= -20; x -= 18) c.lineTo(x, bot + (rnd(x, seed + 3) - 0.5) * 16); c.closePath();
  c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 50; c.shadowOffsetY = 16; c.fillStyle = tint; c.fill(); c.restore();
  c.save(); c.clip(); c.globalAlpha = 0.22; c.globalCompositeOperation = 'multiply'; c.fillStyle = c.createPattern(paperTex, 'repeat'); c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; const g = c.createRadialGradient(CX, 950, 250, CX, 950, 1100); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(201,138,34,0.28)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
  return cv;
}
const PAGE = { doc: makePaper(5, '#FBF3E2'), lesson: makePaper(11, '#FFFBF0') };

// ---------- primitives ----------
function label(c, text, x, y, size, col = C.cream, font = 'Fraunces', a = 1, align = 'center') { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = `800 ${size}px ${font}`; c.textAlign = align; c.fillStyle = col;
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 18; c.shadowOffsetY = 4; c.fillText(text, x, y); c.restore(); }
function pill(c, text, x, y, size, a, col = C.gold) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = `800 ${size}px InterX`; const w = c.measureText(text).width + 56;
  c.translate(x, y); const s = 0.9 + 0.1 * a; c.scale(s, s); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = 'rgba(2,28,22,0.92)'; rr(c, -w / 2, -size * 0.95, w, size * 1.5, 18); c.fill();
  c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = col; c.textAlign = 'center'; c.fillText(text, 0, size * 0.12); c.restore(); }
function photo(c, img, x, y, w, rot_ = 0, a = 1, sweep = -1) { // archival print: white border, deep soft shadow, optional light sweep
  if (a <= 0) return; const h = w * img.height / img.width; c.save(); c.globalAlpha = a; c.translate(x + w / 2, y + h / 2); c.rotate(rot_);
  c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = '#FFFFFF'; c.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28); c.shadowColor = 'rgba(0,0,0,0)';
  c.drawImage(img, -w / 2, -h / 2, w, h);
  if (sweep >= 0 && sweep <= 1) { c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); const sx = lerp(-w, w, sweep); const g = c.createLinearGradient(sx - 120, 0, sx + 120, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.32)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.rotate(-0.3); c.fillRect(-w * 1.5, -h * 1.5, w * 3, h * 3); c.restore(); }
  c.restore(); return { x, y, w, h };
}
function tape(c, x, y, w, rot_, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = 0.78 * a; c.translate(x, y); c.rotate(rot_); c.fillStyle = '#EFE4C2'; c.beginPath();
  c.moveTo(-w / 2, -22); for (let k = 0; k <= 6; k++) c.lineTo(-w / 2 + (w * k) / 6, -22 + (k % 2 ? 3 : 0)); c.lineTo(w / 2, 22); for (let k = 6; k >= 0; k--) c.lineTo(-w / 2 + (w * k) / 6, 22 - (k % 2 ? 3 : 0)); c.closePath(); c.fill();
  c.globalAlpha = 0.18 * a; c.fillStyle = '#FFFFFF'; c.fillRect(-w / 2, -22, w, 12); c.restore(); }
function glowDot(c, x, y, a, r = 30, col = [241, 180, 68]) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(255,240,190,${a})`); g.addColorStop(0.4, `rgba(${col[0]},${col[1]},${col[2]},${0.7 * a})`); g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); c.restore(); }
function stamp(c, lines, x, y, a, rot_ = -0.06, col = C.goldDeep, bg = null) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot_); const s = 1.3 - 0.3 * a; c.scale(s, s);
  const w = Math.max(...lines.map((l, i) => { c.font = i === 0 ? '800 54px Mono' : '700 32px Mono'; return c.measureText(l).width; })) + 56, h = 40 + lines.length * 62;
  if (bg) { c.fillStyle = bg; rr(c, -w / 2, -h / 2, w, h, 12); c.fill(); } c.strokeStyle = col; c.lineWidth = 7; rr(c, -w / 2, -h / 2, w, h, 12); c.stroke(); c.fillStyle = col; c.textAlign = 'center';
  lines.forEach((l, i) => { c.font = i === 0 ? '800 54px Mono' : '700 32px Mono'; c.fillText(l, 0, -h / 2 + 76 + i * 58); }); c.restore(); }
function circlePortrait(c, img, fx, fy, fr, x, y, r, a = 1, ring = C.gold) { if (a <= 0) return; const sw = img.width * fr * 2, sx = img.width * fx - sw / 2, sy = img.height * fy - sw / 2; c.save(); c.globalAlpha = a;
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(x, y, r + 10, 0, 6.283); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 6.283); c.clip(); c.drawImage(img, sx, sy, sw, sw, x - r, y - r, 2 * r, 2 * r); c.restore();
  c.strokeStyle = ring; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r + 10, 0, 6.283); c.stroke(); c.restore(); }
function star(c, x, y, r, a, col = C.gold) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = col; c.beginPath(); for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4 - Math.PI / 2, rr_ = i % 2 ? r * 0.32 : r; c.lineTo(x + Math.cos(an) * rr_, y + Math.sin(an) * rr_); } c.fill(); c.restore(); }
function dust(c, t, seed, a = 1) { // foreground depth: large soft out-of-focus motes drifting in front of the subject
  if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) { const x = ((rnd(i, seed) * 1300 + t * (14 + 22 * rnd(i, seed + 1))) % 1300) - 110, y = 520 + rnd(i, seed + 2) * 1100 + Math.sin(t * 0.7 + i) * 30, r = 26 + 60 * rnd(i, seed + 3);
    const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,214,140,${0.16 * a})`); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }
  c.restore(); }



function lens(c, x, y, r, a = 1, handle = 2.35) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#7A5418'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + Math.cos(handle) * (r + 20), y + Math.sin(handle) * (r + 20)); c.lineTo(x + Math.cos(handle) * (r + 190), y + Math.sin(handle) * (r + 190)); c.stroke();
  c.strokeStyle = C.gold; c.lineWidth = 26; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.strokeStyle = 'rgba(255,250,225,0.7)'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r - 9, 3.6, 4.6); c.stroke(); c.restore(); }
function arrowAlong(c, P, a, col = C.gold, w = 8) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  const [x1, y1] = P[P.length - 1], [x0, y0] = P[P.length - 2], an = Math.atan2(y1 - y0, x1 - x0), hs = w * 3; c.beginPath(); c.moveTo(x1 + Math.cos(an) * hs * 0.6, y1 + Math.sin(an) * hs * 0.6); c.lineTo(x1 + Math.cos(an + 2.5) * hs, y1 + Math.sin(an + 2.5) * hs); c.lineTo(x1 + Math.cos(an - 2.5) * hs, y1 + Math.sin(an - 2.5) * hs); c.closePath(); c.fill(); c.restore(); }
function fitLabel(c, text, x, y, maxSize, maxW, col, a = 1) { c.save(); c.font = `800 ${maxSize}px InterX`; const w = c.measureText(text).width; c.restore(); const sz = Math.min(maxSize, Math.floor(maxSize * maxW / w)); label(c, text, x, y, sz, col, 'InterX', a); return sz; }

const mapper = (src, x, y, w, rot = 0) => { const s = w / src[2], h = src[3] * s, co = Math.cos(rot), si = Math.sin(rot);
  return (px, py) => { const lx = -w / 2 + (px - src[0]) * s, ly = -h / 2 + (py - src[1]) * s; return [x + co * lx - si * ly, y + si * lx + co * ly]; }; };
function print_(c, img, src, x, y, w, rot = 0, a = 1, o = {}) { // a crop src = [sx, sy, sw, sh] of an archival image as a print centred at x, y; o.hl = [[x0, x1, yc, h, p]] gold highlighter (asset px)
  const m = mapper(src, x, y, w, rot); if (a <= 0) return m; const [sx, sy, sw, sh] = src, s = w / sw, h = sh * s;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot);
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 36; c.shadowOffsetY = 16; c.fillStyle = '#FFFFFF'; c.fillRect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24); c.shadowColor = 'rgba(0,0,0,0)';
  c.drawImage(img, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
  for (const [x0, x1, yc, hh, p] of o.hl ?? []) { if (p <= 0) continue; c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(241,180,68,0.8)';
    rr(c, -w / 2 + (x0 - sx) * s - 5, -h / 2 + (yc - sy - hh / 2) * s, (x1 - x0) * s * clamp(p) + 10, hh * s, 6); c.fill(); c.restore(); }
  if (o.sweep !== undefined && o.sweep > 0 && o.sweep < 1) { c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); const sx_ = lerp(-w, w, o.sweep); const g = c.createLinearGradient(sx_ - 140, 0, sx_ + 140, 0);
    g.addColorStop(0, 'rgba(255,236,180,0)'); g.addColorStop(0.5, 'rgba(255,236,180,0.35)'); g.addColorStop(1, 'rgba(255,236,180,0)'); c.fillStyle = g; c.fillRect(-w, -h, w * 2, h * 2); c.restore(); }
  c.restore(); return m; }
function ring(c, x, y, r, p, a = 1, lw = 7, col = C.gold) { if (p <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.shadowColor = 'rgba(241,180,68,0.8)'; c.shadowBlur = 16;
  c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + 6.283 * clamp(p)); c.stroke(); c.restore(); }
function dashTo(c, x0, y0, x1, y1, p, a = 1, col = C.gold, lw = 5) { if (p <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = lw; c.setLineDash([14, 10]); c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, p), lerp(y0, y1, p)); c.stroke(); c.restore(); }
function halo(c, x, y, r, a, onPaper = false) { if (a <= 0) return; if (!onPaper) return glowDot(c, x, y, a, r); c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(241,180,68,${0.75 * a})`); g.addColorStop(0.5, `rgba(241,180,68,${0.3 * a})`); g.addColorStop(1, 'rgba(241,180,68,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); c.restore(); }


// ---------- the east map: colour, a faded grey copy, and a street-by-street colour reveal ----------
const MW = MAPE.width, MH = MAPE.height;
const MAPE_G = (() => { const cv = createCanvas(MW, MH), x = cv.getContext('2d'); x.drawImage(MAPE, 0, 0); const d = x.getImageData(0, 0, MW, MH), p = d.data;
  for (let i = 0; i < p.length; i += 4) { const l = 0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2]; p[i] = Math.min(255, l * 1.03); p[i + 1] = l * 0.98; p[i + 2] = l * 0.88; } x.putImageData(d, 0, 0); return cv; })();
const RV_START = [905, 1090]; // the reveal starts on the Limehouse streets marked black (map px)
const HW = MW >> 1, HH = MH >> 1, THR = new Float32Array(HW * HH); // reveal order (half-res): distance from the start, broken up block by block
(() => { const dmax = Math.hypot(RV_START[0], RV_START[1]); for (let y = 0; y < HH; y++) for (let x = 0; x < HW; x++) { const bx = Math.floor(x / 11), by = Math.floor(y / 5);
  THR[y * HW + x] = 0.78 * Math.hypot(2 * x - RV_START[0], 2 * y - RV_START[1]) / dmax + 0.22 * rnd(bx * 131 + by, 41); } })();
const rvMask = createCanvas(HW, HH), rvMx = rvMask.getContext('2d'), rvImg = rvMx.createImageData(HW, HH), rvCol = createCanvas(MW, MH), rvCx = rvCol.getContext('2d');
function reveal(p) { // the map in colour where the survey has reached (p 0..1), transparent elsewhere
  const d = rvImg.data; for (let i = 0; i < THR.length; i++) { d[i * 4 + 3] = 255 * clamp((p * 1.08 - THR[i]) * 14); } rvMx.putImageData(rvImg, 0, 0);
  rvCx.globalCompositeOperation = 'source-over'; rvCx.clearRect(0, 0, MW, MH); rvCx.drawImage(MAPE, 0, 0); rvCx.globalCompositeOperation = 'destination-in'; rvCx.drawImage(rvMask, 0, 0, MW, MH); rvCx.globalCompositeOperation = 'source-over'; return rvCol; }
function mapE(c, x, y, w, rot = 0, o = {}) { // the east map as a print; o.g 0..1 fades it to grey; o.rv 0..1 colours it back street by street
  const a = o.a ?? 1, m = print_(c, (o.rv ?? null) !== null ? MAPE_G : MAPE, [0, 0, MW, MH], x, y, w, rot, a, { sweep: o.sweep }); if (a <= 0) return m; const h = MH * w / MW;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot);
  if ((o.rv ?? null) !== null) c.drawImage(reveal(o.rv), -w / 2, -h / 2, w, h); else if ((o.g ?? 0) > 0) { c.globalAlpha = a * o.g; c.drawImage(MAPE_G, -w / 2, -h / 2, w, h); }
  c.restore(); return m; }
function qmark(c, x, y, s, p, a = 1, col = C.gold) { // a hand-drawn question mark, drawn stroke by stroke (p 0..1)
  if (p <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 26; c.lineCap = 'round'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(241,180,68,0.9)'; c.shadowBlur = 30; c.setLineDash([400 * clamp(p / 0.8), 2000]); c.beginPath(); c.arc(0, -80, 70, Math.PI * 1.08, Math.PI * 2.35); c.quadraticCurveTo(0, -10, 0, 32); c.stroke();
  c.setLineDash([]); const dp = clamp((p - 0.8) / 0.2); if (dp > 0) { c.fillStyle = col; c.beginPath(); c.arc(0, 96, 18 * eout(dp), 0, 6.283); c.fill(); } c.restore(); }
function headline(c, l1, l2, a = 1) { fitLabel(c, l1, CX, 1478, 168, 860, C.cream, a); fitLabel(c, l2, CX, 1628, 168, 860, C.gold, a); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const MA = { x: CX, y: 905, w: 800, rot: -0.025 }, PORA = [228, 1218, 128], MB = { x: 690, y: 890, w: 640, rot: 0.06 };
function frame0A(c, t, o = {}) { // candidate A — "HE DOUBTED. / HE COUNTED.": his hand-coloured poverty map, lit, the poorest streets ringed; his portrait
  c.drawImage(BG.a, 0, 0); glowDot(c, MA.x, MA.y, 0.4 * (o.glow ?? 1), 700, [236, 160, 60]);
  const zs = o.zs ?? 1, m = mapE(c, MA.x, MA.y, MA.w * zs, MA.rot, { g: o.g ?? 0, sweep: o.sweep });
  const [bx, by] = m(900, 1095), ra = 1 - (o.g ?? 0); halo(c, bx, by, 190, 0.5 * ra); ring(c, bx, by, 118 * zs, 1, ra, 8);
  qmark(c, MA.x + 150, MA.y - 120, 1.55, o.q ?? 0);
  circlePortrait(c, POR, ...PORC, ...PORA, 1); headline(c, 'HE DOUBTED.', 'HE COUNTED.', o.ha ?? 1); }
function frame0B(c, t, o = {}) { // candidate B — "1 IN 3 / POOR?": his portrait as the hero, the map behind
  c.drawImage(BG.a, 0, 0); glowDot(c, CX, 900, 0.4 * (o.glow ?? 1), 700, [236, 160, 60]);
  const m = mapE(c, MB.x, MB.y, MB.w * (o.zs ?? 1), MB.rot, { g: o.g ?? 0 }), [bx, by] = m(...RV_START); halo(c, bx, by, 150, 0.45 * (1 - (o.g ?? 0)));
  photo(c, POR, 130, 520, 520 * (o.zs ?? 1), -0.035, 1);
  qmark(c, 760, 760, 1.2, o.q ?? 0); headline(c, '1 IN 3', 'POOR?', o.ha ?? 1); }
const F0_WINNER = 'B'; // qa/thumbnail_candidates.txt

// ---------- scenes (each draws the full frame; t is global time) ----------
const HA = we(5) + 0.05, Q0 = ws(6) - 0.05, GR0 = ws(7), GR1 = we(9) - 0.2;
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail; on "doubted" a question mark is drawn and the map fades to grey
  const o = { ha: 1 - pr(t, HA, HA + 0.3), zs: 1 + 0.035 * pr(t, 0, T.dive[0], lin), glow: 1 + 0.15 * Math.sin(t * 2.4), q: pr(t, Q0, Q0 + 0.75, lin), g: pr(t, GR0, GR1), sweep: pr(t, 0.25, 1.75, lin) };
  if (F0_WINNER === 'A') frame0A(c, t, o); else frame0B(c, t, o); dust(c, t, 3, 0.7); }

const RV0 = ws(12) - 0.1, RV1 = we(19) + 0.1, SBS = ws(17) - 0.1, M2 = { x: CX + 10, y: 1010, w: 1060 };
function scene2(c, t) { // SO HE PAID FOR HIS OWN SURVEY, STREET BY STREET — the grey map takes its colours back, street by street, from Limehouse outward
  c.drawImage(BG.b, 0, 0); glowDot(c, CX, 1000, 0.3, 700, [236, 160, 60]);
  const zs = 1 + 0.06 * pr(t, T.dive[0], T.slide[1], lin), w = M2.w * zs, s = w / MW;
  mapE(c, M2.x - (RV_START[0] - MW / 2) * s * 0.35, M2.y - (RV_START[1] - MH / 2) * s * 0.35, w, 0, { rv: pr(t, RV0, RV1, lin) });
  pill(c, 'street by street', CX, 1545, 52, pr(t, SBS, SBS + 0.25, eout)); }

const COLR = ws(22) - 0.1, BLK = ws(25) - 0.1, YEL = ws(30) - 0.1, M3 = { x: CX, y: 880, w: 800 };
const SPOT = { black: [1030, 556], yellow: [212, 430] }; // the black streets by Great Peter Street, Westminster; yellow Belgravia (map W px)
function scene3(c, t) { // HIS TEAMS COLOURED EACH STREET, BLACK FOR THE LOWEST CLASS, YELLOW FOR THE WEALTHY — the 1898-9 map and its printed key
  c.drawImage(PAGE.doc, 0, 0);
  const bA = pr(t, BLK, BLK + 0.35, eout), mv = pr(t, YEL - 0.05, YEL + 0.5), k = pr(t, BLK - 0.15, BLK + 0.5); // camera: in on the black streets, then across to yellow Belgravia
  const fm = mapper([0, 0, MAPW.width, MAPW.height], M3.x, M3.y, M3.w, 0.012), [bx, by] = fm(...SPOT.black), [yx, yy] = fm(...SPOT.yellow), fx = lerp(bx, yx, mv), fy = lerp(by, yy, mv), z = 1 + 0.7 * k;
  c.save(); c.translate(lerp(fx, lerp(560, 400, mv), k), lerp(fy, 830, k)); c.scale(z, z); c.translate(-fx, -fy); c.drawImage(PAGE.doc, 0, 0);
  print_(c, MAPW, [0, 0, MAPW.width, MAPW.height], M3.x, M3.y, M3.w, 0.012, 1, { sweep: pr(t, COLR, COLR + 1.1, lin) });
  tape(c, M3.x - 300, M3.y - 470, 170, -0.25); tape(c, M3.x + 320, M3.y - 465, 170, 0.3);
  halo(c, fx, fy, 130, 0.28 * bA, true); ring(c, fx, fy, lerp(52, 100, mv), pr(t, BLK, BLK + 0.45, eout), 1, 6, C.goldDeep); c.restore();
  const card = (k_, x, a, rot) => { const [l, r] = LEGI[k_]; print_(c, LEG, [l, 0, r - l, 80], x, 1495 + 40 * (1 - a), 2 * (r - l), rot, a); };
  card('black', CX - W * pr(t, YEL, YEL + 0.35), bA, -0.02); card('yellow', CX + W * (1 - pr(t, YEL, YEL + 0.35, eout)), pr(t, YEL, YEL + 0.2), 0.015); }

const CNT = ws(36) - 0.12, POV = ws(39) - 0.1, ONE3 = ws(42) - 0.12, P21C = [0, 24, 1344, 1258], F21 = [1072, 176]; // F21: his bracket "In poverty, 30·7 per cent." (page px)
const BARS = [[45, 202, 1218, 1238], [284, 433, 1152, 1233], [520, 677, 1007, 1233]]; // bars A, B, C & D in his chart (page px)
function figure(c, x, y, s, fill, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = fill;
  c.beginPath(); c.arc(0, -150, 52, 0, 6.283); c.fill(); rr(c, -78, -84, 156, 230, 60); c.fill(); c.restore(); }
function scene4(c, t) { // HIS COUNT: 30.7 PERCENT LIVED IN POVERTY. NEARLY ONE IN THREE. — his 1891 table for all London and his own bar chart
  const dim = pr(t, ONE3, ONE3 + 0.35), k = pr(t, CNT - 0.25, CNT + 0.35) * (1 - pr(t, POV - 0.35, POV + 0.15)), z = 1 + 1.7 * k; // camera: in to his 30.7, back out to the chart
  const fm = mapper(P21C, CX, 930, 900, -0.01), [fx, fy] = fm(...F21);
  c.save(); c.translate(lerp(fx, CX + 40, k), lerp(fy, 900, k)); c.scale(z, z); c.translate(-fx, -fy); c.drawImage(PAGE.doc, 0, 0);
  const m = print_(c, P21, P21C, CX, 930, 900, -0.01, 1, { hl: [[980, 1162, 143, 34, pr(t, CNT, CNT + 0.3, lin)], [994, 1158, 176, 34, pr(t, CNT + 0.25, CNT + 0.55, lin)]] });
  BARS.forEach(([x0, x1, y0, y1], i) => { const p = pr(t, POV + 0.15 * i, POV + 0.15 * i + 0.4, eout); if (p <= 0) return; const [ax, ay] = m(x0, y1 - (y1 - y0) * p), [bx, by] = m(x1, y1);
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(241,180,68,0.85)'; c.fillRect(ax - 3, ay, bx - ax + 6, by - ay); c.restore(); });
  const [hx, hy] = m(...F21); halo(c, hx, hy, 130, 0.55 * pr(t, CNT, CNT + 0.3) * (1 - dim), true); c.restore();
  if (dim > 0) { c.fillStyle = `rgba(2,28,22,${0.82 * dim})`; c.fillRect(0, 0, W, H);
    [CX - 250, CX, CX + 250].forEach((x, i) => figure(c, x, 1000, 1.25, i === 0 ? '#3D6F8C' : C.cream, pr(t, ONE3 + 0.1 * i, ONE3 + 0.1 * i + 0.3, eout)));
    ring(c, CX - 250, 960, 175, pr(t, ONE3 + 0.45, ONE3 + 0.95, eout), 1, 8);
    label(c, 'NEARLY 1 IN 3', CX, 1330, 104, C.gold, 'Fraunces', pr(t, ONE3 + 0.5, ONE3 + 0.8, eout)); } }

const DATA = ws(49) - 0.1, OLD = ws(53) - 0.1, LAW = ws(56) - 0.1;
function scene5(c, t) { // HE USED HIS DATA TO ARGUE FOR OLD-AGE PENSIONS, MADE LAW IN 1908. — his 1892 book; 1908
  c.drawImage(BG.c, 0, 0); glowDot(c, CX, 800, 0.35, 620, [236, 170, 70]);
  const la = pr(t, T.turn[1], T.turn[1] + 0.4, eout);
  print_(c, TTLP, [0, 0, TTLP.width, TTLP.height], CX, 790 - 40 * (1 - la), 880, -0.015, 1, { hl: [[22, 1060, 450, 62, pr(t, OLD, OLD + 0.55, lin)]], sweep: pr(t, DATA, DATA + 1.0, lin) });
  const sa = pr(t, LAW, LAW + 0.25, eout); if (sa > 0 && sa < 1) glowDot(c, CX + 20, 1280, 0.6 * Math.sin(Math.PI * sa), 420);
  c.save(); c.translate(CX + 20, 1280); c.scale(1.75, 1.75); stamp(c, ['1908', 'PENSION LAW'], 0, 0, sa, -0.06, C.gold, 'rgba(2,28,22,0.8)'); c.restore(); }

const DBT = ws(61) - 0.1, ARG = ws(64) - 0.1, CNTY = ws(67) - 0.08, PP = { x: 120, y: 560, w: 440 };
function bubble(c, x, y, s, a, wob) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(0.06 * Math.sin(wob * 40) * (wob > 0 && wob < 1 ? 1 : 0)); c.scale(s, s);
  c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -150, -120, 300, 210, 40); c.fill(); c.beginPath(); c.moveTo(-110, 80); c.lineTo(-170, 160); c.lineTo(-40, 88); c.closePath(); c.fill();
  c.shadowColor = 'rgba(0,0,0,0)'; c.restore(); qmark(c, x, y - 2, 0.82 * s, 1, a); }
function tally(c, x, y, p) { // four groups of five tally marks, drawn one by one
  c.save(); c.strokeStyle = C.ink; c.lineWidth = 13; c.lineCap = 'round'; const n = 20 * clamp(p);
  for (let k = 0; k < 20; k++) { const q = clamp(n - k); if (q <= 0) break; const g = Math.floor(k / 5), j = k % 5, gx = x + g * 190 - 380;
    c.beginPath(); if (j < 4) { const sx = gx + j * 34; c.moveTo(sx, y - 70); c.lineTo(sx + 2, lerp(y - 70, y + 70, q)); } else { c.moveTo(gx - 22, y + 40); c.lineTo(lerp(gx - 22, gx + 128, q), lerp(y + 40, y - 40, q)); } c.stroke(); }
  c.restore(); }
function scene6(c, t) { // LESSON: DOUBT A NUMBER? DON'T JUST ARGUE. COUNT IT YOURSELF. — his portrait; a doubting speech bubble gives way to tally marks
  c.drawImage(PAGE.lesson, 0, 0); const sa = pr(t, T.slide2[0], T.slide2[1] + 0.2, eout);
  photo(c, POR, PP.x, PP.y, PP.w, -0.03, sa); tape(c, PP.x + 90, PP.y, 160, -0.3, sa);
  const ba = pr(t, DBT, DBT + 0.3, eout) * (1 - pr(t, CNTY, CNTY + 0.25)); bubble(c, 760, 830, 0.85 + 0.15 * ba, ba, pr(t, ARG, ARG + 0.5, lin));
  tally(c, CX, 1330, pr(t, CNTY, CNTY + 0.9, lin));
  label(c, 'COUNT IT', CX, 1530, 96, C.ink, 'Fraunces', pr(t, CNTY + 0.5, CNTY + 0.8, eout)); }
function scene8(c, t) { // CTA (verified Aarambh listing line)
  c.drawImage(BG.a, 0, 0); const a = pr(t, T.cta[1], T.cta[1] + 0.5, eout);
  c.save(); c.globalAlpha = 0.5 + 0.5 * a; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.drawImage(icon, CX - 150, 600, 300, 300); c.restore();
  label(c, 'Download Aarambh', CX, 1060, 76, C.cream); label(c, 'to support livelihood tools', CX, 1134, 42, C.gold, 'InterX');
  label(c, 'Fund verified livelihood tools', CX, 1250, 32, 'rgba(251,247,238,0.85)', 'InterB'); label(c, 'and follow their impact.', CX, 1292, 32, 'rgba(251,247,238,0.85)', 'InterB');
  label(c, 'Get it on Google Play', CX, 1400, 28, 'rgba(251,247,238,0.65)', 'Mono');
}
const bufA = createCanvas(W, H), bufB = createCanvas(W, H);
function render(c, t) {
  const at = (fn, buf) => { const x = buf.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; fn(x, t); return buf; };
  const push = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.translate(0, -H * 0.25 * e); c.drawImage(a, 0, 0); c.fillStyle = `rgba(0,0,0,${0.5 * e})`; c.fillRect(0, 0, W, H); c.restore();
    c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.drawImage(b, 0, H * (1 - e)); c.restore(); };
  const slide = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.translate(-W * e, 0); c.drawImage(a, 0, 0); c.restore(); c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.drawImage(b, W * (1 - e), 0); c.restore(); };
  const turn = (fa, fb, T0, T1) => { const u = (t - T0) / (T1 - T0), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(b, 0, 0); const f = lerp(W, 0, e); c.save(); c.beginPath(); c.rect(0, 0, f, H); c.clip(); c.drawImage(a, 0, 0); c.restore();
    const sg = c.createLinearGradient(f, 0, f + 80, 0); sg.addColorStop(0, 'rgba(2,34,28,0.4)'); sg.addColorStop(1, 'rgba(2,34,28,0)'); c.fillStyle = sg; c.fillRect(f, 0, 80, H);
    const fw = W - f; if (fw > 1) { const lift = Math.sin(Math.PI * u) * 40; c.save(); c.globalAlpha = 1 - pr(u, 0.85, 1); c.beginPath(); c.moveTo(f, 0); c.lineTo(f - fw * 0.5, -lift); c.lineTo(f - fw * 0.5, H + lift); c.lineTo(f, H); c.closePath();
      const bg = c.createLinearGradient(f - fw * 0.5, 0, f, 0); bg.addColorStop(0, '#0E3F37'); bg.addColorStop(1, '#062A24'); c.fillStyle = bg; c.fill(); c.restore(); } };
  const whip = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    for (let k = 0; k < 3; k++) { c.globalAlpha = k ? 0.25 : 1; c.drawImage(a, -W * e - k * 40 * Math.sin(Math.PI * e), 0); } c.globalAlpha = 1;
    for (let k = 0; k < 3; k++) { c.globalAlpha = k ? 0.25 : 1; c.drawImage(b, W * (1 - e) + k * 40 * Math.sin(Math.PI * e), 0); } c.globalAlpha = 1; };
  const dive = (fa, fb, T0, T1, cx, cy) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.fillStyle = C.desk; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = e; const sb = lerp(0.82, 1, e); c.translate(CX, 900); c.scale(sb, sb); c.translate(-CX, -900); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.globalAlpha = 1 - e; const sa = 1 + 2.6 * e; c.translate(cx, cy); c.scale(sa, sa); c.translate(-cx, -cy); c.drawImage(a, 0, 0); c.restore(); c.globalAlpha = 1; };
  const F = F0_WINNER === 'A' ? MA : MB, m0 = mapper([0, 0, MW, MH], F.x, F.y, F.w * 1.035, F.rot), [mx, my] = m0(...RV_START);
  if (t < T.dive[0]) return scene1(c, t);
  if (t < T.dive[1]) return dive(scene1, scene2, T.dive[0], T.dive[1], mx, my);
  if (t < T.slide[0]) return scene2(c, t);
  if (t < T.slide[1]) return slide(scene2, scene3, T.slide[0], T.slide[1]);
  if (t < T.push[0]) return scene3(c, t);
  if (t < T.push[1]) return push(scene3, scene4, T.push[0], T.push[1]);
  if (t < T.turn[0]) return scene4(c, t);
  if (t < T.turn[1]) return turn(scene4, scene5, T.turn[0], T.turn[1]);
  if (t < T.slide2[0]) return scene5(c, t);
  if (t < T.slide2[1]) return slide(scene5, scene6, T.slide2[0], T.slide2[1]);
  if (t < T.cta[0]) return scene6(c, t);
  if (t < T.cta[1]) return slide(scene6, scene8, T.cta[0], T.cta[1]);
  return scene8(c, t);
}

const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
function drawFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; render(ctx, t); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  // no opening flicker or fade: frame 0 is the finished composition (first-frame rule)
  // captions: plate centred at x = 500, <= 800 px wide (x 100..900), y 300..460 (brief: captions roughly y 280-460); Inter 800 54 px
  for (const cw of capWin) {
    if (t < cw.t0 || t >= cw.t1) continue;
    const al = clamp(Math.min((t - cw.t0) / 0.1, (cw.t1 - t) / 0.1));
    ctx.save(); ctx.globalAlpha = al; ctx.font = '800 54px InterX';
    const bw = Math.min(800, Math.max(...cw.lines.map((l) => ctx.measureText(l).width)) + 60);
    rr(ctx, CX - bw / 2, 300, bw, 160, 18); ctx.fillStyle = 'rgba(2,28,22,0.9)'; ctx.fill();
    ctx.fillStyle = C.gold; ctx.fillRect(CX - bw / 2 + 18, 456, bw - 36, 3);
    ctx.fillStyle = C.cream; ctx.textAlign = 'center';
    cw.lines.forEach((l, i) => ctx.fillText(l, CX, (cw.lines.length === 1 ? 400 : 368) + i * 62));
    ctx.restore();
  }
  ctx.save(); ctx.font = '800 28px Fraunces'; ctx.fillStyle = 'rgba(251,247,238,0.75)'; ctx.textAlign = 'right'; ctx.fillText('Aarambh', 1000, 1866);
  const sx = 1000 - ctx.measureText('Aarambh').width - 18; ctx.fillStyle = C.gold; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, r = i % 2 ? 3.5 : 11; ctx.lineTo(sx + Math.cos(a) * r, 1857 + Math.sin(a) * r); } ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.18; ctx.fillStyle = ctx.createPattern(Math.floor(t * 12) % 2 ? grainA : grainB, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.restore();
}
function drawThumb(c) { drawFrame(0); c.drawImage(canvas, 0, 0); } // the thumbnail IS frame 0 (first-frame rule, context/25 addendum 2026-11-15)


const args = process.argv.slice(2), arg = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
if (args.includes('--cues')) {
  const cues = { T, headlineFade: HA, question: Q0, grey: GR0, greyEnd: GR1, reveal: RV0, revealEnd: RV1, streetByStreet: SBS, coloured: COLR, black: BLK, yellow: YEL,
    count: CNT, poverty: POV, oneInThree: ONE3, data: DATA, oldAge: OLD, law: LAW, doubt: DBT, argue: ARG, countIt: CNTY };
  writeFileSync(path.join(ROOT, 'src/cues.json'), JSON.stringify(cues, null, 1)); console.log(JSON.stringify(cues));
} else if (args.includes('--candidates')) { // render both frame-0 candidates for the thumbnail comparison (qa/thumbnail_candidates.*); the portrait arrives later, so frame 0 has none
  mkdirSync(path.join(ROOT, 'build/cand'), { recursive: true });
  for (const [n, fn] of [['A', frame0A], ['B', frame0B]]) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; fn(ctx, 0);
    writeFileSync(path.join(ROOT, `build/cand/frame0_${n}.png`), canvas.toBuffer('image/png')); console.log('candidate', n); }
} else if (args.includes('--capbounds')) { // caption QA: widest line, plate bounds, timings
  const m = createCanvas(10, 10).getContext('2d'); m.font = '800 54px InterX'; let widest = 0, wl = '';
  const rows = capWin.map((cw) => { cw.lines.forEach((l) => { const w = m.measureText(l).width; if (w > widest) { widest = w; wl = l; } }); return `  ${cw.t0.toFixed(2)}-${cw.t1.toFixed(2)} | ${cw.lines.join(' / ')}`; });
  const bw = Math.min(800, widest + 60);
  const txt = `widest caption line ${widest.toFixed(0)} px ("${wl}"); plate ${bw.toFixed(0)} px centred at x 500 -> x ${(CX - bw / 2).toFixed(0)} to ${(CX + bw / 2).toFixed(0)} (rule: inside 100..900); plate y 300-460 (brief: upper safe area, below the account UI); Inter 800 54 px; ${capWin.length} groups, max 2 lines; padding >= 30 px: ${widest + 60 <= 800}; first caption appears at ${capWin[0].t0.toFixed(2)} s (frame 0 has no caption)\n${rows.join('\n')}\n`;
  writeFileSync(path.join(ROOT, 'qa/caption_bounds.txt'), txt); console.log(txt);
} else if (arg('--thumb')) {
  const cv = createCanvas(W, H); drawThumb(cv.getContext('2d')); writeFileSync(path.resolve(ROOT, arg('--thumb')), cv.toBuffer('image/png')); console.log('thumb written');
} else if (arg('--stills')) {
  const dir = path.resolve(ROOT, arg('--stills')); mkdirSync(dir, { recursive: true });
  for (const tt of arg('--times', '0,1.2,2.6,3.6,4.3,5.0,5.8,6.6,7.6,8.6,9.6,10.4,11.3,12.3,13.3,14.8,15.4,16.4,17.2,18.0,19.6,21.0,22.5,23.6,24.5,25.6,26.4,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
