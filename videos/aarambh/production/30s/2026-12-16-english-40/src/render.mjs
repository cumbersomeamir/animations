// Aarambh english-40 30 s #01 — Dorothy Vaughan: from human computer to FORTRAN programmer.
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. Topic replaced: the brief's Katherine Johnson / John Glenn hand-check is episode 05 (hindi-03, record 16),
// so a same-genre topic was chosen and verified on NASA's own pages (context/54).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: computers used to be people; what happened when machines arrived? -> Dorothy Vaughan learned to program them -> in 1949 she
// became the first Black supervisor of the segregated West Area Computers -> they did research math by hand, with calculating machines ->
// when that office closed in 1958, she moved to electronic computing, becoming an expert FORTRAN programmer -> lesson: when a new tool
// arrives, learn it -> CTA.
// Pictures (NASA / NACA, U.S. government works): her portrait (NASA biography page); "Computer at her work with microscope and the Friden
// calculating machine" (LRC-1952-B701_P-74753); "IBM 704 Computer Operations", Langley, 1957 (LRC-1957-B701_P-05391); NACA drawing
// LD-13899 sheet 42, West Area Cafeteria, 1944. The calculating machine, punched card, stamps and labels are original illustrations.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 70 words; captions spell "Vaughan" and "FORTRAN" as written)
  [0, 4, ['Computers used', 'to be people.']],
  [5, 9, ['What happened when', 'machines arrived?']],
  [10, 15, ['Dorothy Vaughan learned', 'to program them.']],
  [16, 23, ['In 1949, she became the', 'first Black supervisor']],
  [24, 29, ['of the segregated', 'West Area Computers.']],
  [30, 35, ['They did research math', 'by hand,']],
  [36, 38, ['with calculating machines.']],
  [39, 44, ['When that office', 'closed in 1958,']],
  [45, 49, ['she moved to', 'electronic computing,']],
  [50, 55, ['becoming an expert', 'FORTRAN programmer.']],
  [56, 63, ['Lesson: when a new', 'tool arrives, learn it.']],
  [64, 69, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 10: SENT[1].start, 16: SENT[2].start, 30: SENT[3].start, 39: SENT[4].start, 50: SENT[5].start, 56: SENT[6].start, 64: SENT[7].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  wipe: [ws(5) + 0.1, ws(8) - 0.08],                      // punched-card wipe: the human computer's photo gives way to the IBM 704 room
  slide: [SENT[1].start - 0.38, SENT[1].start - 0.02],    // slide to her portrait page
  turn: [ws(24) - 0.06, ws(26) - 0.12],                   // page turn to the 1944 West Area Cafeteria drawing
  rise: [SENT[3].start - 0.38, SENT[3].start - 0.02],     // the calculating-machine page rises in from below
  whip: [SENT[4].start - 0.38, SENT[4].start - 0.02],     // whip pan to 1958
  dive: [SENT[5].start - 0.4, SENT[5].start],             // dive into the punched card
  turn2: [SENT[6].start - 0.4, SENT[6].start],            // page turn to the lesson page
  cta: [SENT[7].start - 0.4, SENT[7].start],
};

// ---------- assets (see README for sources and licences) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/vaughan-portrait-nasa.jpg'));               // 800x1004 (NASA biography photo)
const FRID = await loadImage(path.join(ROOT, 'assets/computer-friden-1952-nasa.jpg'));           // 1536x1229 (LRC-1952-B701_P-74753)
const I704 = await loadImage(path.join(ROOT, 'assets/ibm704-langley-1957-nasa.jpg'));            // 1920x1224 (LRC-1957-B701_P-05391)
const PLAN = await loadImage(path.join(ROOT, 'assets/westarea-cafeteria-1944-plan-nasa.jpg'));   // 1968x1100 (NACA LD-13899 sheet 42, toned)
const TITLE = await loadImage(path.join(ROOT, 'assets/westarea-cafeteria-1944-title-nasa.jpg')); // 696x240 (its title block, toned)
// highlight boxes [x0, x1, yc, h] in asset px, measured from ink row/column profiles (see context/54)
const PP = { colored: [266, 440, 518, 36], diningC: [218, 454, 588, 36], white: [1583, 1716, 522, 36], diningW: [1510, 1784, 592, 36] };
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
const PAGE = { doc: makePaper(5, '#FBF3E2'), cool: makePaper(14, '#EEF1EC'), lab: makePaper(8, '#F3EEE2'), lesson: makePaper(11, '#FFFBF0') };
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


function qmark(c, x, y, s, p, a = 1, col = C.gold) { // a hand-drawn question mark, drawn stroke by stroke (p 0..1)
  if (p <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 26; c.lineCap = 'round'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(241,180,68,0.9)'; c.shadowBlur = 30; c.setLineDash([400 * clamp(p / 0.8), 2000]); c.beginPath(); c.arc(0, -80, 70, Math.PI * 1.08, Math.PI * 2.35); c.quadraticCurveTo(0, -10, 0, 32); c.stroke();
  c.setLineDash([]); const dp = clamp((p - 0.8) / 0.2); if (dp > 0) { c.fillStyle = col; c.beginPath(); c.arc(0, 96, 18 * eout(dp), 0, 6.283); c.fill(); } c.restore(); }
function headline(c, l1, l2, a = 1) { fitLabel(c, l1, CX, 1478, 168, 860, C.cream, a); fitLabel(c, l2, CX, 1628, 168, 860, C.gold, a); }
function tornPath(c, x0, y0, x1, y1, seed, jag) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); const n = 22;
  for (let k = 0; k <= n; k++) c.lineTo(lerp(x1, x0, k / n), y1 + (rnd(k, seed) - 0.5) * jag); c.closePath(); }
function tornPrint(c, img, x, y, w, rot = 0, a = 1, seed = 3) { // archival photo print, white border, torn bottom edge (his portrait stops above the mouth)
  if (a <= 0) return; const h = w * img.height / img.width, b = 12; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot);
  tornPath(c, -w / 2 - b, -h / 2 - b, w / 2 + b, h / 2 - 1, seed, 12); c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = '#FFFFFF'; c.fill(); c.restore();
  c.save(); tornPath(c, -w / 2, -h / 2, w / 2, h / 2 - 6, seed, 12); c.clip(); c.drawImage(img, -w / 2, -h / 2, w, h); c.restore(); c.restore(); }

// ---------- original illustrations: a desk calculating machine (generic), a worksheet, a punched card ----------
function calcMachine(c, x, y, s, o = {}) { // (x, y) = centre of the keyboard; o.press = {col: [digit, p]}, o.dials = string, o.roll 0..1, o.lit 0..1
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(0, 250, 420, 34, 0, 0, 6.283); c.fill();
  const g = c.createLinearGradient(0, -170, 0, 250); g.addColorStop(0, '#DCD6C8'); g.addColorStop(1, '#A9A291'); c.fillStyle = g; rr(c, -400, -170, 800, 420, 46); c.fill();
  c.strokeStyle = 'rgba(60,50,40,0.5)'; c.lineWidth = 3; rr(c, -400, -170, 800, 420, 46); c.stroke();
  // carriage with the result register
  const cg = c.createLinearGradient(0, -300, 0, -190); cg.addColorStop(0, '#55514A'); cg.addColorStop(1, '#2E2B27'); c.fillStyle = cg; rr(c, -380, -300, 760, 120, 22); c.fill();
  const D = (o.dials ?? '').padStart(13, ' '); c.font = '700 40px Mono'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i < 13; i++) { const dx = -330 + i * 55; c.fillStyle = '#F4EFE2'; rr(c, dx - 21, -266, 42, 52, 8); c.fill();
    const ch = D[i], roll = clamp((o.roll ?? 1) * 1.6 - (12 - i) * 0.05); if (ch === ' ') continue;
    c.save(); c.beginPath(); c.rect(dx - 21, -266, 42, 52); c.clip(); c.fillStyle = '#1C1A17';
    if (roll < 1 && /[0-9]/.test(ch)) { const v = (roll * (+ch + 10)) % 10, f = v % 1; c.fillText(String(Math.floor(v) % 10), dx, -240 - f * 52); c.fillText(String((Math.floor(v) + 1) % 10), dx, -240 + (1 - f) * 52); }
    else c.fillText(ch, dx, -240); c.restore(); }
  if ((o.lit ?? 0) > 0) { c.save(); c.globalAlpha = o.lit; c.strokeStyle = C.gold; c.lineWidth = 6; c.shadowColor = 'rgba(241,180,68,0.9)'; c.shadowBlur = 20; rr(c, -380, -300, 760, 120, 22); c.stroke(); c.restore(); }
  // keyboard: 10 columns x 9 keys (9 at the top), colour groups of three like the period machines
  c.font = '800 22px InterX';
  for (let col = 0; col < 10; col++) for (let k = 9; k >= 1; k--) {
    const kx = -330 + col * 58, ky = -140 + (9 - k) * 38; const pz = o.press?.[col]?.[0] === k ? o.press[col][1] : 0;
    const dark = Math.floor(col / 3) % 2 === 1; c.fillStyle = 'rgba(0,0,0,0.25)'; rr(c, kx - 22, ky - 13 + 4, 44, 30, 7); c.fill();
    c.fillStyle = pz > 0 ? `rgb(${Math.round(lerp(dark ? 70 : 246, 241, pz))},${Math.round(lerp(dark ? 66 : 241, 180, pz))},${Math.round(lerp(dark ? 60 : 230, 68, pz))})` : dark ? '#46423C' : '#F6F1E6';
    rr(c, kx - 22, ky - 15 + 3 * pz, 44, 30, 7); c.fill(); c.fillStyle = pz > 0.5 ? '#1C1A17' : dark ? '#F6F1E6' : '#2E2B27'; c.fillText(String(k), kx, ky + 1 + 3 * pz); }
  // operation bars on the right
  for (let i = 0; i < 3; i++) { c.fillStyle = ['#3E5A4E', '#8A3A2A', '#46423C'][i]; rr(c, 268 + i * 40, -130, 30, 300, 10); c.fill(); }
  c.restore(); }
function worksheet(c, x, y, w, h, rows, p, a = 1) { // ruled computing sheet; rows written in pencil one by one (p = rows completed, float)
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(-0.02);
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = '#FFFEF8'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'rgba(0,0,0,0)';
  c.strokeStyle = 'rgba(90,130,170,0.35)'; c.lineWidth = 2; const lh = h / (rows.length + 1.5);
  for (let i = 1; i <= rows.length + 1; i++) { c.beginPath(); c.moveTo(-w / 2 + 16, -h / 2 + i * lh + 6); c.lineTo(w / 2 - 16, -h / 2 + i * lh + 6); c.stroke(); }
  c.strokeStyle = 'rgba(190,80,70,0.4)'; c.beginPath(); c.moveTo(-w / 2 + 70, -h / 2 + 10); c.lineTo(-w / 2 + 70, h / 2 - 10); c.stroke();
  c.font = '700 34px Mono'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = '#4A4F57';
  rows.forEach((r, i) => { const q = clamp(p - i); if (q <= 0) return; const n = Math.ceil(r.length * q); c.fillText(r.slice(0, n), -w / 2 + 86, -h / 2 + (i + 1) * lh); });
  c.restore(); }
// IBM 704 FORTRAN card codes (rows 12, 11, 0..9): letters A-I = 12 + 1..9, J-R = 11 + 1..9, S-Z = 0 + 2..9; '=' 3-8, '.' 12-3-8, '*' 11-4-8
const HOL = (() => { const m = { ' ': [], '=': [3, 8], '.': [12, 3, 8], '*': [11, 4, 8], '+': [12], '-': [11], '(': [0, 4, 8], ')': [12, 4, 8], ',': [0, 3, 8], '/': [0, 1] };
  for (let d = 0; d <= 9; d++) m[String(d)] = [d]; 'ABCDEFGHI'.split('').forEach((ch, i) => (m[ch] = [12, i + 1])); 'JKLMNOPQR'.split('').forEach((ch, i) => (m[ch] = [11, i + 1]));
  'STUVWXYZ'.split('').forEach((ch, i) => (m[ch] = [0, i + 2])); return m; })();
const ROWY = (r) => (r === 12 ? 0 : r === 11 ? 1 : r + 2); // row slot from the top
const STMT = 'Q = 0.5*RHO*V**2', STMT_COL = 7;               // an illustrative statement (dynamic pressure), columns 7-22
function punchCard(c, x, y, w, o = {}) { // an 80-column card (7 3/8 x 3 1/4 in) centred at (x, y); o.n = characters punched so far (float); o.flash
  const u = w / 7.375, h = 3.25 * u, x0 = x - w / 2, y0 = y - h / 2, cx = (col) => x0 + (0.267 + (col - 1) * 0.087) * u, ry = (slot) => y0 + (0.25 + slot * 0.25) * u;
  c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.fillStyle = '#F3E9C8';
  c.beginPath(); c.moveTo(x0 + 0.25 * u, y0); c.lineTo(x0 + w, y0); c.lineTo(x0 + w, y0 + h); c.lineTo(x0, y0 + h); c.lineTo(x0, y0 + 0.25 * u * 1.6); c.closePath(); c.fill(); c.restore(); // corner cut
  c.save(); c.fillStyle = 'rgba(120,96,50,0.55)'; c.font = `600 ${Math.max(6, 0.075 * u)}px Mono`; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let col = 1; col <= 80; col++) for (let d = 0; d <= 9; d++) c.fillText(String(d), cx(col), ry(d + 2));
  c.font = `700 ${0.07 * u}px Mono`; c.fillStyle = 'rgba(120,96,50,0.75)'; c.fillText('STATEMENT', (cx(1) + cx(5)) / 2, y0 + 3.17 * u); c.fillText('FORTRAN STATEMENT', (cx(7) + cx(72)) / 2, y0 + 3.17 * u); c.fillText('IDENT.', (cx(73) + cx(80)) / 2, y0 + 3.17 * u);
  c.strokeStyle = 'rgba(120,96,50,0.45)'; c.lineWidth = Math.max(1, 0.012 * u); for (const col of [5.5, 6.5, 72.5]) { c.beginPath(); c.moveTo((cx(Math.floor(col)) + cx(Math.ceil(col))) / 2, y0 + 0.6 * u); c.lineTo((cx(Math.floor(col)) + cx(Math.ceil(col))) / 2, y0 + 3.05 * u); c.stroke(); }
  const n = o.n ?? 0, hw = 0.055 * u, hh = 0.125 * u;
  for (let i = 0; i < STMT.length; i++) { const q = clamp(n - i); if (q <= 0) continue; const ch = STMT[i], col = STMT_COL + i;
    c.fillStyle = '#1F2A33'; c.font = `800 ${0.13 * u}px Mono`; c.fillText(ch, cx(col), y0 + 0.11 * u); // the keypunch prints each character along the top edge
    for (const r of HOL[ch]) { const yy = ry(ROWY(r)); c.fillStyle = '#0B1F1A'; c.fillRect(cx(col) - hw / 2, yy - hh / 2, hw, hh); }
    if (q < 1) { c.save(); c.globalAlpha = 0.55 * (1 - q); c.fillStyle = C.gold; c.fillRect(cx(col) - hw * 0.8, y0 + 0.2 * u, hw * 1.6, h - 0.45 * u); c.restore(); } }
  c.restore(); return { cx, ry, u, h }; }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const FR_SRC = [160, 80, 1300, 1149];   // the human computer and her Friden, cropped from the 1952 NASA photo
function frame0A(c, t, o = {}) { // "COMPUTERS / WERE PEOPLE": the 1952 photo of a Langley computer at her Friden calculating machine
  c.drawImage(BG.b, 0, 0); glowDot(c, CX, 960, 0.25, 600);
  print_(c, FRID, FR_SRC, CX, 880, 900, -0.02, 1, { sweep: o.sweep }); tape(c, CX - 300, 494, 150, -0.1); tape(c, CX + 300, 486, 150, 0.1);
  headline(c, 'COMPUTERS', 'WERE PEOPLE', o.ha ?? 1); }
function frame0B(c, t, o = {}) { // "SHE WAS / THE COMPUTER": her portrait in front of the 1957 IBM 704 room
  c.drawImage(BG.b, 0, 0); print_(c, I704, [0, 0, 1920, 1224], CX, 760, 1000, 0.05, 0.5);
  photo(c, POR, 230, 560, 540, -0.03); tape(c, 500, 556, 150, -0.05); headline(c, 'SHE WAS', 'THE COMPUTER', o.ha ?? 1); }
const F0_WINNER = 'A';

// ---------- scenes ----------
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail (A); a slow push-in and a light sweep; the headline gives way to the caption
  const z = 1 + 0.12 * pr(t, 0.25, T.wipe[1], lin); c.save(); c.translate(CX, 880); c.scale(z, z); c.translate(-CX, -880);
  frame0A(c, t, { ha: 0, sweep: pr(t, 0.6, 1.9, lin) }); c.restore(); headline(c, 'COMPUTERS', 'WERE PEOPLE', 1 - pr(t, 1.3, 1.65)); }
const MACH = ws(8) - 0.1;
function sceneMachine(c, t) { // WHAT HAPPENED WHEN MACHINES ARRIVED? — the IBM 704 room at Langley, 1957
  c.drawImage(BG.a, 0, 0); const k = pr(t, T.wipe[0], T.slide[1], lin), z = lerp(1.12, 1.2, k);
  c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX + lerp(40, -40, k), -1000);
  const m = print_(c, I704, [0, 0, 1920, 1224], CX, 1000, 900, -0.012); const [rx, ry_] = m(893, 525); ring(c, rx, ry_, 80, pr(t, MACH, MACH + 0.35)); c.restore();
  pill(c, 'IBM 704', CX, 1500, 56, pr(t, MACH, MACH + 0.3, eout)); label(c, 'LANGLEY, 1957 (NASA PHOTO)', CX, 1590, 24, 'rgba(251,247,238,0.7)', 'Mono', pr(t, MACH, MACH + 0.3)); }
const NAME = ws(10) - 0.1, Y49 = ws(17) - 0.1, FIRST = ws(21) - 0.1;
function scene2(c, t) { // DOROTHY VAUGHAN LEARNED TO PROGRAM THEM. IN 1949, SHE BECAME THE FIRST BLACK SUPERVISOR — her portrait (NASA)
  c.drawImage(PAGE.doc, 0, 0); const z = lerp(1, 1.05, pr(t, T.slide[0], T.turn[1], lin)); c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  photo(c, POR, 220, 520, 560, -0.025, 1, pr(t, NAME, NAME + 1.1, lin)); tape(c, 500, 512, 170, -0.04); c.restore();
  pill(c, '1949', CX, 1490, 60, pr(t, Y49, Y49 + 0.3, eout) * (1 - pr(t, FIRST - 0.12, FIRST))); pill(c, 'FIRST BLACK SUPERVISOR', CX, 1490, 50, pr(t, FIRST, FIRST + 0.3, eout)); }
const SEG = ws(26) - 0.08, WHT = ws(28) - 0.1;
function scenePlan(c, t) { // OF THE SEGREGATED WEST AREA COMPUTERS. — NACA drawing LD-13899 (1944): COLORED and WHITE dining rooms
  c.drawImage(PAGE.lab, 0, 0); const s = 1040 / PLAN.width, X = (ax) => CX + (ax - PLAN.width / 2) * s, z = 1.55;
  const fx = lerp(303, 646, eio(pr(t, SEG + 0.2, WHT + 0.15))); // the print always covers the frame width
  c.save(); c.translate(CX, 930); c.scale(z, z); c.translate(-fx, -930);
  print_(c, PLAN, [0, 0, PLAN.width, PLAN.height], CX, 930, 1040, -0.006, 1, { hl: [[...PP.colored, pr(t, SEG, SEG + 0.35, eout)], [...PP.diningC, pr(t, SEG + 0.15, SEG + 0.5, eout)],
    [...PP.white, pr(t, WHT, WHT + 0.35, eout)], [...PP.diningW, pr(t, WHT + 0.15, WHT + 0.5, eout)]] }); c.restore();
  print_(c, TITLE, [0, 0, TITLE.width, TITLE.height], CX, 1470, 600, 0.015, 1); tape(c, CX - 230, 1394, 110, -0.1);
  label(c, 'NACA DRAWING, 1944 (NASA)', CX, 1606, 24, 'rgba(18,59,49,0.7)', 'Mono'); }
const RES = ws(32) - 0.1, HAND = ws(35) - 0.1, CALC = ws(37) - 0.1;
const SHEET = ['  2.175', 'x 2.175', '= 4.730625', '  1.08', 'x 4.730625'];
function sceneCalc(c, t) { // THEY DID RESEARCH MATH BY HAND, WITH CALCULATING MACHINES. — a computing sheet and a desk calculating machine (illustration)
  c.drawImage(PAGE.cool, 0, 0);
  worksheet(c, CX, 720, 700, 380, SHEET, pr(t, RES - 0.1, HAND + 0.8, lin) * SHEET.length);
  const ent = [2, 1, 7, 5], kp = (i) => { const t0 = CALC - 0.9 + i * 0.16; return Math.sin(Math.PI * clamp((t - t0) / 0.22)); };
  const press = {}; ent.forEach((d, i) => (press[3 + i] = [d, kp(i)]));
  calcMachine(c, CX, 1230, 0.98, { press, dials: t < CALC + 0.05 ? '0' : '4730625', roll: pr(t, CALC + 0.05, CALC + 0.75, lin), lit: pr(t, CALC + 0.6, CALC + 0.9) * (1 - pr(t, T.whip[0] - 0.2, T.whip[0])) });
  label(c, 'ILLUSTRATION', CX, 1600, 24, 'rgba(18,59,49,0.6)', 'Mono'); }
const CLOSED = ws(42) - 0.1, Y58 = ws(44) - 0.1, MOVED = ws(45) - 0.1, ELEC = ws(48) - 0.1;
function scene1958(c, t) { // WHEN THAT OFFICE CLOSED IN 1958, SHE MOVED TO ELECTRONIC COMPUTING, — segregation abolished; the IBM 704 room
  c.drawImage(BG.a, 0, 0); const mv = pr(t, MOVED, MOVED + 0.55), dz = pr(t, T.dive[0] - 0.6, T.dive[1], lin);
  print_(c, PLAN, [0, 0, PLAN.width, PLAN.height], CX, 880, 880, -0.03, 1 - 0.5 * mv); tape(c, CX - 300, 640, 130, -0.12);
  stamp(c, ['ABOLISHED', '1958'], CX, 880, pr(t, CLOSED, CLOSED + 0.25) * (1 - 0.5 * mv), -0.1, '#B8322A');
  if (mv > 0) { c.save(); c.translate(lerp(W + 600, 0, eout(mv)), 0); const z = 1 + 0.25 * dz * dz; c.translate(CX, 1150); c.scale(z, z); c.translate(-CX, -1150);
    const m = print_(c, I704, [0, 0, 1920, 1224], CX, 1150, 900, 0.02); const [rx, ry_] = m(893, 525); ring(c, rx, ry_, 70, pr(t, ELEC, ELEC + 0.4));
    photo(c, POR, 70, 900, 220, -0.08, pr(t, MOVED + 0.3, MOVED + 0.6)); c.restore(); }
  }
const FORT = ws(53) - 0.1;
const CARD = { x: CX, y: 1010, w: 900 };
function sceneCard(c, t) { // BECOMING AN EXPERT FORTRAN PROGRAMMER. — a FORTRAN statement keypunched into a card (illustration)
  c.drawImage(BG.b, 0, 0); const n = pr(t, T.dive[1] - 0.05, FORT + 0.2, lin) * STMT.length, k = eio(pr(t, FORT + 0.25, FORT + 1.0)), Z0 = 3.0, z = lerp(Z0, 1.15, k);
  const u = CARD.w / 7.375, fx = CARD.x - CARD.w / 2 + (0.267 + (STMT_COL + 7.5 - 1) * 0.087) * u, fy = CARD.y - 1.625 * u + 440 / Z0; // card top edge lands at y ~560, below the caption plate
  c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-lerp(fx, CARD.x, k), -lerp(fy, CARD.y, k)); punchCard(c, CARD.x, CARD.y, CARD.w, { n }); c.restore();
  pill(c, 'FORTRAN', CX, 1500, 60, pr(t, FORT, FORT + 0.3, eout)); label(c, 'ILLUSTRATION', CX, 1590, 24, 'rgba(251,247,238,0.65)', 'Mono'); }
const LES = ws(56) - 0.1, ARR = ws(61) - 0.12, LEARN = ws(62) - 0.1;
function scene7(c, t) { // LESSON: WHEN A NEW TOOL ARRIVES, LEARN IT. — her portrait; the old tool and the new one
  c.drawImage(PAGE.lesson, 0, 0); photo(c, POR, 330, 505, 340, 0.03, 1, pr(t, LES, LES + 1.0, lin)); tape(c, 500, 498, 130, 0.05);
  c.save(); c.fillStyle = '#0E2E27'; rr(c, 100, 1000, 800, 500, 36); c.fill(); c.strokeStyle = C.goldDeep; c.lineWidth = 6; rr(c, 100, 1000, 800, 500, 36); c.stroke(); c.restore();
  const arr = pr(t, ARR, ARR + 0.45), lrn = pr(t, LEARN, LEARN + 0.4);
  calcMachine(c, 290, 1270, 0.36, {});
  arrowAlong(c, [[445, 1250], [lerp(445, 545, arr), 1250]], arr, C.gold, 10);
  if (arr > 0) { c.save(); c.globalAlpha = arr; const s = lerp(0.7, 1, eout(arr)); c.translate(720, 1250); c.scale(s, s); c.translate(-720, -1250); punchCard(c, 720, 1250, 300, { n: STMT.length }); c.restore(); }
  ring(c, 720, 1250, 190, lrn, 1, 7);
  label(c, 'NEW TOOL', 720, 1440, 30, C.gold, 'InterX', arr); }
function scene8(c, t) { // CTA (verified Aarambh listing line)
  c.drawImage(BG.a, 0, 0); const a = pr(t, T.cta[1], T.cta[1] + 0.5, eout);
  c.save(); c.globalAlpha = 0.5 + 0.5 * a; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.drawImage(icon, CX - 150, 600, 300, 300); c.restore();
  label(c, 'Download Aarambh', CX, 1060, 76, C.cream); label(c, 'to support livelihood tools', CX, 1134, 42, C.gold, 'InterX');
  label(c, 'Fund verified livelihood tools', CX, 1250, 32, 'rgba(251,247,238,0.85)', 'InterB'); label(c, 'and follow their impact.', CX, 1292, 32, 'rgba(251,247,238,0.85)', 'InterB');
  label(c, 'Get it on Google Play', CX, 1400, 28, 'rgba(251,247,238,0.65)', 'Mono');
}
// ---------- render: scenes + VOX-scrapbook transitions (punched-card wipe, slide, page turn, rise, whip, dive, page drop, CTA slide) ----------
const bufA = createCanvas(W, H), bufB = createCanvas(W, H);
const DIVEPT = (() => { const [x, y] = mapper([0, 0, 1920, 1224], CX, 1150, 900, 0.02)(893, 525); return [CX + (x - CX) * 1.25, 1150 + (y - 1150) * 1.25]; })(); // the IBM 704 console, as scene1958 ends
function render(c, t) {
  const at = (fn, buf) => { const x = buf.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; fn(x, t); return buf; };
  const cardwipe = (fa, fb, T0, T1) => { const e = eio(clamp((t - T0) / (T1 - T0))); const a = at(fa, bufA), b = at(fb, bufB); const bw = 300, x = lerp(-bw - 40, W + 40, e);
    c.drawImage(a, 0, 0); c.save(); c.beginPath(); c.rect(0, 0, x, H); c.clip(); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 50; c.fillStyle = '#F3E9C8'; c.fillRect(x, -20, bw, H + 40); c.shadowColor = 'rgba(0,0,0,0)';
    c.fillStyle = 'rgba(120,96,50,0.5)'; c.font = '600 13px Mono'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let r = 0; r < 70; r++) for (let k = 0; k < 10; k++) c.fillText(String(k), x + 52 + k * 22, 24 + r * 27.5);
    c.fillStyle = '#0B1F1A'; for (let r = 0; r < 70; r++) for (let k = 0; k < 12; k++) if (rnd(r * 12 + k, 9) < 0.11) c.fillRect(x + 8 + k * 22 + 3, 17 + r * 27.5, 8, 15);
    c.restore(); };
  const slide = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.translate(-W * e, 0); c.drawImage(a, 0, 0); c.restore(); c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.drawImage(b, W * (1 - e), 0); c.restore(); };
  const turn = (fa, fb, T0, T1) => { const u = (t - T0) / (T1 - T0), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(b, 0, 0); const f = lerp(W, 0, e); c.save(); c.beginPath(); c.rect(0, 0, f, H); c.clip(); c.drawImage(a, 0, 0); c.restore();
    const sg = c.createLinearGradient(f, 0, f + 80, 0); sg.addColorStop(0, 'rgba(2,34,28,0.4)'); sg.addColorStop(1, 'rgba(2,34,28,0)'); c.fillStyle = sg; c.fillRect(f, 0, 80, H);
    const fw = W - f; if (fw > 1) { const lift = Math.sin(Math.PI * u) * 40; c.save(); c.globalAlpha = 1 - pr(u, 0.85, 1); c.beginPath(); c.moveTo(f, 0); c.lineTo(f - fw * 0.5, -lift); c.lineTo(f - fw * 0.5, H + lift); c.lineTo(f, H); c.closePath();
      const bg = c.createLinearGradient(f - fw * 0.5, 0, f, 0); bg.addColorStop(0, '#E9E1CC'); bg.addColorStop(1, '#CFC5AC'); c.fillStyle = bg; c.fill(); c.restore(); } };
  const rise = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.translate(0, -0.35 * H * e); c.drawImage(a, 0, 0); c.fillStyle = `rgba(1,20,16,${0.5 * e})`; c.fillRect(0, 0, W, H); c.restore();
    c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 70; c.drawImage(b, 0, H * (1 - e)); c.restore(); };
  const whip = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB), bl = 160 * Math.sin(Math.PI * u);
    for (let k = 0; k < 6; k++) { const o = (k / 5 - 0.5) * bl; c.globalAlpha = k ? 0.3 : 1; c.drawImage(a, W * e + o, 0); c.drawImage(b, -W * (1 - e) + o, 0); } c.globalAlpha = 1; };
  const dive = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB), [px, py] = DIVEPT;
    const sb = lerp(0.55, 1, eout(pr(u, 0.35, 1))); c.drawImage(BG.b, 0, 0); c.save(); c.translate(CX, 1000); c.scale(sb, sb); c.translate(-CX, -1000); c.drawImage(b, 0, 0); c.restore();
    const s = 1 + 5 * u * u * u; c.save(); c.globalAlpha = 1 - pr(u, 0.4, 0.85); c.translate(px, py); c.scale(s, s); c.translate(-px, -py); c.drawImage(a, 0, 0); c.restore();
    glowDot(c, lerp(px, CX, pr(u, 0.3, 0.8)), lerp(py, 1000, pr(u, 0.3, 0.8)), 0.8 * Math.sin(Math.PI * u), 500); };
  const drop = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eout(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(a, 0, 0); c.fillStyle = `rgba(1,20,16,${0.45 * u})`; c.fillRect(0, 0, W, H);
    c.save(); c.translate(CX, H / 2 + lerp(-H * 1.05, 0, e)); c.rotate(lerp(-0.1, 0, e)); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 70; c.shadowOffsetY = 24; c.drawImage(b, -CX, -H / 2); c.restore(); };
  if (t < T.wipe[0]) return scene1(c, t);
  if (t < T.wipe[1]) return cardwipe(scene1, sceneMachine, T.wipe[0], T.wipe[1]);
  if (t < T.slide[0]) return sceneMachine(c, t);
  if (t < T.slide[1]) return slide(sceneMachine, scene2, T.slide[0], T.slide[1]);
  if (t < T.turn[0]) return scene2(c, t);
  if (t < T.turn[1]) return turn(scene2, scenePlan, T.turn[0], T.turn[1]);
  if (t < T.rise[0]) return scenePlan(c, t);
  if (t < T.rise[1]) return rise(scenePlan, sceneCalc, T.rise[0], T.rise[1]);
  if (t < T.whip[0]) return sceneCalc(c, t);
  if (t < T.whip[1]) return whip(sceneCalc, scene1958, T.whip[0], T.whip[1]);
  if (t < T.dive[0]) return scene1958(c, t);
  if (t < T.dive[1]) return dive(scene1958, sceneCard, T.dive[0], T.dive[1]);
  if (t < T.turn2[0]) return sceneCard(c, t);
  if (t < T.turn2[1]) return drop(sceneCard, scene7, T.turn2[0], T.turn2[1]);
  if (t < T.cta[0]) return scene7(c, t);
  if (t < T.cta[1]) return slide(scene7, scene8, T.cta[0], T.cta[1]);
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
  const cues = { T, people: ws(4) - 0.05, machines: ws(8) - 0.05, mach: MACH, dorothy: NAME, year: Y49, first: FIRST, segregated: SEG, white: WHT, research: RES, hand: HAND, calc: CALC,
    closed: CLOSED, y1958: Y58, moved: MOVED, electronic: ELEC, punch0: T.dive[1] - 0.05, fortran: FORT, lesson: LES, tool: ARR, learn: LEARN, nchars: STMT.length };
  writeFileSync(path.join(ROOT, 'src/cues.json'), JSON.stringify(cues, null, 1)); console.log(JSON.stringify(cues));
} else if (args.includes('--candidates')) { // render both frame-0 candidates for the thumbnail comparison (qa/thumbnail_candidates.*)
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
  for (const tt of arg('--times', '0,0.8,1.6,2.2,2.8,3.3,3.75,4.5,6.0,7.2,8.5,9.6,10.3,10.9,11.6,12.3,12.7,13.4,14.4,15.4,16.2,16.65,17.4,18.3,19.2,20.2,21.0,21.45,21.9,22.5,23.2,23.9,24.6,25.5,26.4,26.8,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
