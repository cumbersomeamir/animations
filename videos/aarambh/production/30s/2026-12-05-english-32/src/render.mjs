// Aarambh english-32 30 s #01 — Mary Anning and the "bezoar stones" inside ichthyosaur skeletons (coprolites). Approved editorial ("Vox scrapbook")
// motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum. Mary Anning's first
// ichthyosaur was episode 21 (context/33), so this episode takes a materially different, verified angle: what the stones in its belly were (context/46).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: Mary Anning kept finding strange stones inside ichthyosaur skeletons -> collectors at Lyme called them bezoar stones -> she found them in the
// belly of almost every complete skeleton -> broken open, they held fish scales and bones -> some even held bones of smaller ichthyosaurs -> in 1829
// William Buckland named them coprolites, fossil dung, crediting her finds -> lesson: where a clue lies can tell you what it is -> CTA.
// Source: W. Buckland, "On the Discovery of Coprolites, or Fossil Faeces, in the Lias at Lyme Regis, and in other Formations" (read 6 Feb 1829),
// Transactions of the Geological Society of London, 2nd ser., vol. 3, pp. 223-236 and Pls. XXVIII-XXXI. All pictures are public-domain archival
// images (Buckland's pages and plates, Conybeare's 1824 restoration, the NHM portrait); the glow, rings, arrows and labels are original graphics.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 73 words: tiny.en splits "bezoar" and "coprolites" in two)
  [0, 5, ['Mary Anning kept', 'finding strange stones']],
  [6, 8, ['inside ichthyosaur', 'skeletons.']],
  [9, 13, ['Collectors at Lyme', 'called them']],
  [14, 16, ['bezoar stones.']],
  [17, 22, ['She found them', 'in the belly']],
  [23, 27, ['of almost every', 'complete skeleton.']],
  [28, 29, ['Broken open,']],
  [30, 35, ['they held fish', 'scales and bones.']],
  [36, 39, ['Some even', 'held bones']],
  [40, 42, ['of smaller', 'ichthyosaurs.']],
  [43, 46, ['In 1829,', 'William Buckland']],
  [47, 50, ['named them', 'coprolites,']],
  [51, 55, ['fossil dung,', 'crediting her finds.']],
  [56, 60, ['Lesson: where', 'a clue lies']],
  [61, 66, ['can tell you', 'what it is.']],
  [67, 72, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 9: SENT[1].start, 17: SENT[2].start, 28: SENT[3].start, 36: SENT[4].start, 43: SENT[5].start, 56: SENT[6].start, 67: SENT[7].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  cut: SENT[1].start - 0.06,                           // hard cut on "Collectors at Lyme"
  push: [SENT[2].start - 0.3, SENT[2].start - 0.05],   // push to the skeleton and her words
  dive: [SENT[3].start - 0.35, SENT[3].start - 0.03],  // dive into the stone in the belly
  push2: [SENT[4].start - 0.3, SENT[4].start - 0.05],  // push to the coprolite with ichthyosaur vertebrae
  turn: [SENT[5].start - 0.28, SENT[5].start + 0.05],  // page turn to Buckland's 1829 paper
  slide: [SENT[6].start - 0.35, SENT[6].start],        // slide to the lesson page
  cta: [SENT[7].start - 0.4, SENT[7].start],
};

// ---------- assets (all public domain; see README) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/mary-anning-portrait-before-1842-nhm-pd.jpg'));                 // 1920x2482 (NHM, before 1842)
const SKEL = await loadImage(path.join(ROOT, 'assets/conybeare-1824-ichthyosaurus-restoration-pl49-detail-pd.jpg')); // 1800x758 (Trans. Geol. Soc. 2nd ser. vol. 1, Pl. XLIX fig. 6, right half)
const SKL = await loadImage(path.join(ROOT, 'assets/derived/skeleton-lines-pl49.png'));                            // the same engraving as an alpha line mask
const P223 = await loadImage(path.join(ROOT, 'assets/buckland-1829-coprolites-p223-pd.jpg'));                       // 1600x952 (title, read date, "Bezoar stones")
const P224 = await loadImage(path.join(ROOT, 'assets/buckland-1829-coprolites-p224-anning-pd.jpg'));                // 1600x400 (Miss Mary Anning; within the ribs)
const PL28 = await loadImage(path.join(ROOT, 'assets/buckland-1829-coprolites-plate28-pd.jpg'));                    // 1600x2159
const PL29 = await loadImage(path.join(ROOT, 'assets/buckland-1829-coprolites-plate29-pd.jpg'));                    // 1600x2159
const STONE = await loadImage(path.join(ROOT, 'assets/derived/stone-pl29-fig1.png'));                              // 464x899 cut-out (Pl. XXIX fig. 1)
const SECT = await loadImage(path.join(ROOT, 'assets/derived/section-pl28-fig12.png'));                            // 356x455 cut-out (Pl. XXVIII fig. 12)
const tint = (img, col, mode = 'source-in', a = 1) => { const cv = createCanvas(img.width, img.height), x = cv.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = mode; x.globalAlpha = a; x.fillStyle = col; x.fillRect(0, 0, img.width, img.height); return cv; };
const SKLc = tint(SKL, '#F6EBD0'), SKLg = tint(SKL, '#F1B444');
const STONEg = tint(STONE, 'rgba(241,180,68,1)', 'source-atop', 0.5);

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

// ---------- archival prints and graphics (prints are public-domain images; glow, rings, arrows and labels are original) ----------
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
function stoneAt(c, x, y, len, rot, a = 1, glow = 1, onPaper = false, img = STONEg) { // Buckland's Pl. XXIX fig. 1 coprolite, long axis = len px
  if (a <= 0) return; halo(c, x, y, len * 1.35, 0.9 * glow * a, onPaper); const s = len / STONE.height; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot);
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 14; c.shadowOffsetY = 4; c.drawImage(img, -STONE.width * s / 2, -STONE.height * s / 2, STONE.width * s, STONE.height * s); c.restore(); }
const fadeLeft = (cv, x0, x1) => { const o = createCanvas(cv.width, cv.height), x = o.getContext('2d'); x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'destination-in';
  const g = x.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); x.fillStyle = g; x.fillRect(0, 0, o.width, o.height); return o; };
const SKLcF = fadeLeft(SKLc, 0, 300), SKLgF = fadeLeft(SKLg, 0, 300);
const SK_SRC = [0, 60, 1760, 650]; // the restoration's crop: ribs, shoulder girdle, fore-paddle and skull (asset px)
const BELLY = [330, 430];          // a point inside the rib cage (asset px), where Buckland says the stones lay ("within the ribs")
function skelLines(c, x, y, w, rot, a = 1, img = SKLcF, band = null) { // Conybeare's engraving drawn as light lines on dark; band = [x0, x1] gold sweep in asset px
  if (a <= 0) return; const [sx, sy, sw, sh] = SK_SRC, s = w / sw, h = sh * s; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.drawImage(img, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
  if (band) { c.beginPath(); c.rect(-w / 2 + (band[0] - sx) * s, -h / 2, (band[1] - band[0]) * s, h); c.clip(); c.globalCompositeOperation = 'lighter'; c.drawImage(SKLgF, sx, sy, sw, sh, -w / 2, -h / 2, w, h); }
  c.restore(); }
function headline(c, l1, l2) { fitLabel(c, l1, CX, 1478, 168, 860, C.cream); fitLabel(c, l2, CX, 1628, 168, 860, C.gold); }
const PORC = [0.37, 0.215, 0.085]; // face centre and radius as fractions of the portrait's width

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const CA = { x: 980, y: 860, w: 1672, rot: -0.15 };         // A: a close-up of the rib cage (skull running off the right edge); the belly lands near (470, 1000)
const BELLYA = mapper(SK_SRC, CA.x, CA.y, CA.w, CA.rot)(...BELLY);
const STA = { len: 215, rot: CA.rot - 1.57 };                // the stone lying along the body
function frame0A(c, t, o = {}) { // candidate A — "STONES IN ITS BELLY": the 1824 skeleton as light lines on dark; one gold stone glows inside the ribs
  c.drawImage(BG.a, 0, 0); const z = o.zoom ?? 1, [bx, by] = BELLYA;
  c.save(); c.translate(bx, by); c.scale(z, z); c.translate(-bx, -by);
  skelLines(c, CA.x, CA.y, CA.w, CA.rot, 0.92, SKLcF, o.band ?? null);
  stoneAt(c, bx, by, STA.len, STA.rot, 1, o.pulse ?? 1); ring(c, bx, by, 165, 1, 0.95, 10);
  c.restore(); headline(c, 'STONES IN', 'ITS BELLY'); }
const STB = { x: 575, y: 860, len: 900, rot: 0.38 };
const CRACKB = Array.from({ length: 9 }, (_, i) => [-224 + i * 56, (i % 2 ? 22 : -18) + (i === 4 ? 26 : 0)]); // jagged crack across the stone (stone-local px)
function frame0B(c, t, o = {}) { // candidate B — "WHAT'S INSIDE?": one giant archival coprolite, a glowing crack across it
  c.drawImage(BG.a, 0, 0); const into = o.into ?? 0;
  if (into > 0) skelLines(c, CA.x, CA.y, CA.w, CA.rot, 0.92 * into);
  const x = lerp(STB.x, BELLYA[0], into), y = lerp(STB.y, BELLYA[1], into), len = lerp(STB.len, STA.len, into), rot = lerp(STB.rot, STA.rot, into);
  halo(c, x, y, len * 0.75, 0.55); stoneAt(c, x, y, len, rot, 1, 0, false, into > 0.5 ? STONEg : STONE);
  const ca = 1 - into; if (ca > 0) { const k = len / STB.len; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); 
    for (const [lw, al] of [[34, 0.3], [16, 0.6], [6, 1]]) { c.strokeStyle = lw < 10 ? `rgba(255,246,214,${al * ca})` : `rgba(241,170,60,${al * ca})`; c.shadowColor = `rgba(241,160,50,${0.9 * ca})`; c.shadowBlur = lw; c.lineWidth = lw; c.lineJoin = 'round'; c.beginPath(); CRACKB.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.stroke(); }
    c.restore(); }
  if (into > 0.9) ring(c, BELLYA[0], BELLYA[1], 165, (into - 0.9) * 10, 0.95, 10);
  headline(c, "WHAT'S", 'INSIDE?'); }
const F0_WINNER = 'B';

// ---------- scenes (each draws the full frame; t is global time) ----------
const PORIN = 0.25, PULSE = [ws(4) - 0.05, we(5)], SWEEP = [ws(6) - 0.05, we(8)], INTO = [ws(6) - 0.1, we(8) - 0.1];
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail; the stone pulses; a light runs along the skeleton; her portrait arrives
  if (F0_WINNER === 'A') { const pu = 1 + 0.45 * Math.sin(Math.PI * pr(t, PULSE[0], PULSE[1], lin)), sw = pr(t, SWEEP[0], SWEEP[1], lin);
    frame0A(c, t, { zoom: lerp(1, 1.06, pr(t, 0, T.cut, lin)), pulse: pu, band: sw > 0 && sw < 1 ? [lerp(-200, 1800, sw) - 180, lerp(-200, 1800, sw) + 180] : null }); }
  else frame0B(c, t, { into: pr(t, INTO[0], INTO[1]) });
  circlePortrait(c, POR, ...PORC, 160, 590, 80, pr(t, PORIN, PORIN + 0.35, eout)); }

const LYME = ws(9) - 0.05, LYST = ws(11) - 0.05, BEZ = ws(14) - 0.08;
function scene2(c, t) { // COLLECTORS AT LYME CALLED THEM BEZOAR STONES — Buckland's opening paragraph, highlighted; the stones themselves (Pl. XXVIII)
  c.drawImage(PAGE.doc, 0, 0); const dr = pr(t, T.cut, T.push[1], lin);
  print_(c, P223, [380, 702, 1020, 160], CX, 650 - 14 * dr, 900, -0.012, 1, { hl: [[630, 1306, 728, 42, pr(t, LYME, LYME + 0.7, lin)], [540, 796, 836, 42, pr(t, BEZ, BEZ + 0.45, lin)]] });
  tape(c, 130, 560, 150, -0.35); tape(c, 880, 712, 150, 0.32);
  print_(c, PL28, [128, 192, 1376, 800], CX, 1100 + 10 * dr, 800, 0.025, 1, { sweep: pr(t, BEZ, BEZ + 0.9, lin) });
  tape(c, 160, 875, 160, -0.4); tape(c, 850, 1330, 160, 0.35);
  stamp(c, ['LYME REGIS'], 740, 1475, pr(t, LYST, LYST + 0.25, eout), -0.07); }

const SKP = { x: CX, y: 700, w: 900 }, BELLY3 = mapper(SK_SRC, SKP.x, SKP.y, SKP.w, 0)(...BELLY);
const SHE = ws(17) - 0.05, BELT = ws(22) - 0.12, EVERY = ws(24) - 0.1;
const Q3 = [{ src: [438, 208, 450, 50], x: 300, y: 1060, rot: -0.025 }, { src: [530, 262, 970, 50], x: CX, y: 1148, rot: 0.012 }, { src: [95, 316, 635, 50], x: 370, y: 1236, rot: -0.015 }]; // her words, as Buckland printed them (asset px)
function scene3(c, t) { // SHE FOUND THEM IN THE BELLY OF ALMOST EVERY COMPLETE SKELETON — the 1824 skeleton; a stone in its ribs; Buckland quoting her
  c.drawImage(BG.b, 0, 0);
  print_(c, SKEL, SK_SRC, SKP.x, SKP.y, SKP.w, 0, 1); tape(c, 140, 548, 160, -0.35); tape(c, 870, 860, 160, 0.3);
  const [bx, by] = BELLY3, sa = pr(t, BELT, BELT + 0.35, eout);
  stoneAt(c, bx, by, 128 * (0.6 + 0.4 * sa), -1.57, sa, 1, true); ring(c, bx, by, 82, pr(t, BELT + 0.15, BELT + 0.55), 1, 6, C.goldDeep);
  const qa = pr(t, SHE - 0.1, SHE + 0.3, eout);
  const HL3 = [[448, 880, 233, 40, pr(t, SHE + 0.2, SHE + 0.75, lin)], [900, 1485, 287, 40, pr(t, BELT, BELT + 0.5, lin)], [105, 724, 341, 40, pr(t, EVERY, EVERY + 0.6, lin)]];
  const ms = Q3.map((q, i) => { const a = pr(t, SHE - 0.1 + 0.08 * i, SHE + 0.25 + 0.08 * i, eout); return print_(c, P224, q.src, q.x, q.y + 50 * (1 - a), q.src[2] * 0.9, q.rot, a, { hl: [HL3[i]] }); });
  label(c, 'W. Buckland, 1829, reporting what she told him', CX, 1318, 26, 'rgba(251,247,238,0.7)', 'InterB', qa);
  const [qx, qy] = ms[1](900, 262); dashTo(c, bx, by + 84, qx, qy - 6, pr(t, BELT + 0.3, BELT + 0.8), 1); }

const CRACK = ws(28) - 0.1, SPLIT = [ws(29) - 0.06, ws(29) + 0.45], FISH = ws(32) - 0.1, BONES = ws(35) - 0.1;
const ST4 = { x: CX, y: 1000, len: 880, rot: -1.45 }, SEC4 = { x: CX, y: 990, w: 440 };
const CRACK4 = Array.from({ length: 9 }, (_, i) => [-260 + i * 65, (i % 2 ? 16 : -14)]); // across the stone's long axis (stone-local px)
const SCALES = [[182, 110], [220, 250], [30, 310], [190, 318], [125, 388]]; // dark fish-scale sections in Pl. XXVIII fig. 12 (cut-out px)
function stoneHalf(c, side, dx, dy, dr, a) { // one half of the stone, clipped along the crack
  const s = ST4.len / STONE.height; c.save(); c.globalAlpha = a; c.translate(ST4.x + dx, ST4.y + dy); c.rotate(ST4.rot + dr); c.beginPath(); c.moveTo(-400, 0); CRACK4.forEach(([px, py]) => c.lineTo(px, py)); c.lineTo(400, 0);
  c.lineTo(400, side * 600); c.lineTo(-400, side * 600); c.closePath(); c.clip(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  c.drawImage(STONE, -STONE.width * s / 2, -STONE.height * s / 2, STONE.width * s, STONE.height * s); c.restore(); }
function scene4(c, t) { // BROKEN OPEN, THEY HELD FISH SCALES AND BONES — the stone cracks, the halves part, Buckland's cut section with fish scales
  c.drawImage(BG.c, 0, 0); const sp = pr(t, SPLIT[0], SPLIT[1]), ck = pr(t, CRACK, CRACK + 0.18, lin);
  glowDot(c, ST4.x, ST4.y, 0.35 + 0.4 * sp, 620, [241, 160, 60]);
  stoneHalf(c, -1, -270 * sp, -30 * sp, -0.14 * sp, 1 - 0.45 * sp); stoneHalf(c, 1, 270 * sp, 40 * sp, 0.12 * sp, 1 - 0.45 * sp);
  if (ck > 0 && sp < 1) { const s = 1; c.save(); c.translate(ST4.x, ST4.y); c.rotate(ST4.rot); c.globalCompositeOperation = 'lighter';
    for (const [lw, al] of [[30, 0.2], [12, 0.55], [5, 1]]) { c.strokeStyle = `rgba(255,220,140,${al * (1 - sp)})`; c.lineWidth = lw * s; c.lineJoin = 'round'; c.beginPath(); CRACK4.slice(0, Math.max(2, Math.round(CRACK4.length * ck))).forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.stroke(); }
    c.restore(); }
  const sa = pr(t, SPLIT[0] + 0.15, SPLIT[1] + 0.15, eout);
  if (sa > 0) { const k = (SEC4.w / SECT.width) * lerp(0.6, 1, sa), w = SECT.width * k, h = SECT.height * k; glowDot(c, SEC4.x, SEC4.y, 0.55 * sa, 420);
    c.save(); c.globalAlpha = sa; c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.drawImage(SECT, SEC4.x - w / 2, SEC4.y - h / 2, w, h); c.restore();
    SCALES.forEach(([px, py], i) => ring(c, SEC4.x - w / 2 + px * k, SEC4.y - h / 2 + py * k, 30, pr(t, FISH + 0.07 * i, FISH + 0.07 * i + 0.3), 1, 6)); }
  pill(c, 'fish scales', CX - 170, 1440, 50, pr(t, FISH, FISH + 0.3, eout)); pill(c, 'bones', CX + 200, 1440, 50, pr(t, BONES, BONES + 0.3, eout)); }

const VERT = [[1018, 1480], [1020, 1595], [785, 1625]]; // Pl. XXIX figs 4-5: ichthyosaur vertebrae in the largest coprolite (asset px)
const P29 = { src: [30, 1220, 1380, 670], x: CX, y: 850, w: 940, rot: -0.015 };
const V5 = ws(39) - 0.1, SMALL = ws(41) - 0.1;
function scene5(c, t) { // SOME EVEN HELD BONES OF SMALLER ICHTHYOSAURS — Buckland's largest coprolite with vertebrae; a smaller ichthyosaur
  c.drawImage(BG.b, 0, 0);
  const m = print_(c, PL29, P29.src, P29.x, P29.y, P29.w, P29.rot, 1, { sweep: pr(t, T.push2[1], T.push2[1] + 1.0, lin) }); tape(c, 120, 640, 150, -0.35); tape(c, 880, 1070, 150, 0.3);
  VERT.forEach(([px, py], i) => { const [x, y] = m(px, py); ring(c, x, y, 46, pr(t, V5 + 0.12 * i, V5 + 0.12 * i + 0.35), 1, 7); });
  pill(c, 'ichthyosaur backbone', CX, 1172, 46, pr(t, V5 + 0.3, V5 + 0.6, eout));
  const sa = pr(t, SMALL, SMALL + 0.45, eout), [vx, vy] = m(...VERT[1]);
  if (sa > 0) { skelLines(c, CX + 60, 1420 + 30 * (1 - sa), 760, 0, sa, SKLcF); dashTo(c, CX, 1212, CX + 10, 1330, pr(t, SMALL + 0.1, SMALL + 0.5), 1); } }

const Y29 = ws(44) - 0.12, BUCK = ws(45) - 0.06, COP = ws(49) - 0.1, DUNG = ws(51) - 0.1, CRED = ws(53) - 0.1;
const C6 = { date: [490, 512, 390, 50], by: [50, 276, 780, 48], title: [250, 114, 870, 50], credit: [626, 102, 810, 50] }; // clippings of his pages (asset px)
function scene6(c, t) { // IN 1829, WILLIAM BUCKLAND NAMED THEM COPROLITES, FOSSIL DUNG, CREDITING HER FINDS — his paper; her name in it
  c.drawImage(PAGE.doc, 0, 0);
  const da = pr(t, T.turn[0] - 0.05, T.turn[0] + 0.3, eout), ba = pr(t, BUCK - 0.25, BUCK + 0.1, eout), ta = pr(t, COP - 0.45, COP - 0.1, eout);
  print_(c, P223, C6.date, 330, 572 + 30 * (1 - da), 440, -0.02, da, { hl: [[505, 862, 537, 42, pr(t, Y29, Y29 + 0.5, lin)]] });
  stamp(c, ['1829'], 730, 578, pr(t, Y29 + 0.15, Y29 + 0.4, eout), -0.1);
  print_(c, P223, C6.by, CX, 688 + 30 * (1 - ba), 720, 0.012, ba, { hl: [[345, 690, 300, 44, pr(t, BUCK, BUCK + 0.45, lin)]] });
  print_(c, P223, C6.title, CX, 808 + 30 * (1 - ta), 900, -0.01, ta, { hl: [[540, 750, 137, 46, pr(t, COP, COP + 0.4, lin)], [835, 1100, 137, 46, pr(t, DUNG, DUNG + 0.4, lin)]] });
  pill(c, 'COPROLITES', CX, 962, 64, pr(t, COP + 0.1, COP + 0.4, eout)); label(c, '= fossil dung', CX, 1062, 54, C.goldDeep, 'InterX', pr(t, DUNG, DUNG + 0.3, eout));
  const ka = pr(t, CRED, CRED + 0.35, eout);
  print_(c, P224, C6.credit, CX, 1190 + 40 * (1 - ka), 860, 0.012, ka, { hl: [[685, 1420, 126, 42, pr(t, CRED + 0.25, CRED + 0.85, lin)]] });
  circlePortrait(c, POR, ...PORC, CX, 1400, 112, pr(t, CRED + 0.15, CRED + 0.5, eout)); }

const WHERE = ws(57) - 0.1, WHAT = ws(64) - 0.12, CARD7 = ws(66) - 0.05, STW = [700, 1235];
function scene7(c, t) { // LESSON: where a clue lies can tell you what it is — in the belly -> fossil dung
  c.drawImage(PAGE.lesson, 0, 0);
  print_(c, SKEL, SK_SRC, SKP.x, SKP.y, SKP.w, 0, 1); tape(c, 140, 548, 160, -0.35); tape(c, 870, 860, 160, 0.3);
  const [bx, by] = BELLY3; stoneAt(c, bx, by, 128, -1.57, 1, 1, true); ring(c, bx, by, 82, pr(t, WHERE, WHERE + 0.4), 1, 6, C.goldDeep);
  label(c, 'in the belly', bx + 70, 1000, 46, C.ink, 'InterX', pr(t, WHERE + 0.25, WHERE + 0.55, eout), 'left');
  const wa = pr(t, WHAT, WHAT + 0.35, eout); if (wa > 0) { arrowAlong(c, [[bx + 40, 1030], [bx + 120, 1180], [STW[0] - 230, STW[1]]].slice(0, 3), wa, C.goldDeep, 7); stoneAt(c, STW[0], STW[1], 330, -1.35, wa, 0.8, true, STONE); }
  label(c, 'fossil dung', STW[0], 1395, 50, C.ink, 'InterX', pr(t, WHAT + 0.2, WHAT + 0.5, eout));
  const cd = pr(t, CARD7, CARD7 + 0.3, eout);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1545); c.scale(0.9 + 0.1 * cd, 0.9 + 0.1 * cd); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -330, -58, 660, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText('check where it lies', 0, 14); c.restore(); } }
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
  if (t < T.cut) return scene1(c, t);
  if (t < T.push[0]) return scene2(c, t);
  if (t < T.push[1]) return push(scene2, scene3, T.push[0], T.push[1]);
  if (t < T.dive[0]) return scene3(c, t);
  if (t < T.dive[1]) return dive(scene3, scene4, T.dive[0], T.dive[1], BELLY3[0], BELLY3[1]);
  if (t < T.push2[0]) return scene4(c, t);
  if (t < T.push2[1]) return push(scene4, scene5, T.push2[0], T.push2[1]);
  if (t < T.turn[0]) return scene5(c, t);
  if (t < T.turn[1]) return turn(scene5, scene6, T.turn[0], T.turn[1]);
  if (t < T.slide[0]) return scene6(c, t);
  if (t < T.slide[1]) return slide(scene6, scene7, T.slide[0], T.slide[1]);
  if (t < T.cta[0]) return scene7(c, t);
  if (t < T.cta[1]) return slide(scene7, scene8, T.cta[0], T.cta[1]);
  return scene8(c, t);
}
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
function drawFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; render(ctx, t); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  // no opening flicker or fade: frame 0 is the finished composition (first-frame rule)
  if (t >= T.cut && t < T.cut + 0.1) { ctx.fillStyle = `rgba(255,253,246,${0.4 * (1 - (t - T.cut) / 0.1)})`; ctx.fillRect(0, 0, W, H); }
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
  const cues = { T, portrait: PORIN, pulse: PULSE, sweep: SWEEP, into: INTO, lyme: LYME, lymeStamp: LYST, bezoar: BEZ, she: SHE, belly: BELT, every: EVERY,
    crack: CRACK, split: SPLIT, fish: FISH, bones: BONES, vert: V5, small: SMALL, y1829: Y29, buckland: BUCK, coprolites: COP, dung: DUNG, credit: CRED, where: WHERE, what: WHAT, card: CARD7 };
  writeFileSync(path.join(ROOT, 'src/cues.json'), JSON.stringify(cues, null, 1)); console.log(JSON.stringify(cues));
} else if (args.includes('--candidates')) { // render both frame-0 candidates for the thumbnail comparison (qa/thumbnail_candidates.*)
  mkdirSync(path.join(ROOT, 'build/cand'), { recursive: true });
  for (const [n, fn] of [['A', frame0A], ['B', frame0B]]) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; fn(ctx, 0); writeFileSync(path.join(ROOT, `build/cand/frame0_${n}.png`), canvas.toBuffer('image/png')); console.log('candidate', n); }
} else if (args.includes('--capbounds')) { // caption QA: widest line, plate bounds, timings
  const m = createCanvas(10, 10).getContext('2d'); m.font = '800 54px InterX'; let widest = 0, wl = '';
  const rows = capWin.map((cw) => { cw.lines.forEach((l) => { const w = m.measureText(l).width; if (w > widest) { widest = w; wl = l; } }); return `  ${cw.t0.toFixed(2)}-${cw.t1.toFixed(2)} | ${cw.lines.join(' / ')}`; });
  const bw = Math.min(800, widest + 60);
  const txt = `widest caption line ${widest.toFixed(0)} px ("${wl}"); plate ${bw.toFixed(0)} px centred at x 500 -> x ${(CX - bw / 2).toFixed(0)} to ${(CX + bw / 2).toFixed(0)} (rule: inside 100..900); plate y 300-460 (brief: roughly y 280-460, below the account UI); Inter 800 54 px; ${capWin.length} groups, max 2 lines; padding >= 30 px: ${widest + 60 <= 800}; first caption appears at ${capWin[0].t0.toFixed(2)} s (frame 0 has no caption)\n${rows.join('\n')}\n`;
  writeFileSync(path.join(ROOT, 'qa/caption_bounds.txt'), txt); console.log(txt);
} else if (arg('--thumb')) {
  const cv = createCanvas(W, H); drawThumb(cv.getContext('2d')); writeFileSync(path.resolve(ROOT, arg('--thumb')), cv.toBuffer('image/png')); console.log('thumb written');
} else if (arg('--stills')) {
  const dir = path.resolve(ROOT, arg('--stills')); mkdirSync(dir, { recursive: true });
  for (const tt of arg('--times', '0,1.0,2.6,4.2,5.2,6.9,7.9,9.3,10.4,11.6,12.7,13.5,14.9,16.2,17.6,19.0,20.4,21.3,22.7,24.2,25.7,26.5,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
