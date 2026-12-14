// Aarambh english-38 30 s #01 — Elijah McCoy and the 1872 oil cup that let steam engines be oiled while they ran.
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. Replaces a third Garrett Morgan suggestion (episode 09; context/52).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: why did steam trains keep stopping? -> to be oiled -> Elijah McCoy trained as an engineer in Scotland, but discrimination kept him a
// railroad fireman, oiling engines -> his 1872 patent improved the oil cup -> steam pushes a piston, the valve lifts, and oil flows -> no
// steam? a spring shuts it -> engines could be oiled while they ran -> lesson: automate the chore that stops the work -> CTA.
// Pictures: portrait of Elijah McCoy, c. 1895 (cabinet card; scan from The Henry Ford via Wikimedia Commons; public domain in the US);
// U.S. Patent 129,843 (1872), page 1 (header and drawing) and a line from page 2 (U.S. government work). The locomotive, oil can, firebox,
// cut-away of the cup (after his patent drawing), steam, scenery, switch and labels are original illustrations.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 70 words, all heard as written except the app name)
  [0, 5, ['Why did steam trains', 'keep stopping?']],
  [6, 8, ['To be oiled.']],
  [9, 16, ['Elijah McCoy trained as', 'an engineer in Scotland,']],
  [17, 23, ['but discrimination kept', 'him a railroad fireman,']],
  [24, 25, ['oiling engines.']],
  [26, 32, ['His 1872 patent', 'improved the oil cup.']],
  [33, 36, ['Steam pushes a piston,']],
  [37, 42, ['the valve lifts,', 'and oil flows.']],
  [43, 48, ['No steam?', 'A spring shuts it.']],
  [49, 55, ['Engines could be oiled', 'while they ran.']],
  [56, 63, ['Lesson: automate the', 'chore that stops the work.']],
  [64, 69, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 6: SENT[1].start, 9: SENT[2].start, 26: SENT[3].start, 33: SENT[4].start, 43: SENT[5].start, 49: SENT[6].start, 56: SENT[7].start, 64: SENT[8].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  drip: [SENT[1].start - 0.36, SENT[1].start - 0.02],    // oil-drop match cut: his cup's drop fills the frame, shrinks onto the stopped engine's crank pin
  puff: [SENT[2].start - 0.4, SENT[2].start - 0.02],     // steam-cloud wipe to his portrait
  slide: [ws(17) - 0.36, ws(17) - 0.04],                // slide to the cab (fireman) on "but"
  turn: [SENT[3].start - 0.3, SENT[3].start],           // page turn to his 1872 patent
  dive: [ws(32) + 0.33, SENT[4].start - 0.02],          // dive into the drawn cup -> the cut-away
  whoosh: [SENT[6].start - 0.36, SENT[6].start - 0.02], // speed wipe to the running train
  slide2: [SENT[7].start - 0.34, SENT[7].start - 0.02], // slide to the lesson page
  cta: [SENT[8].start - 0.4, SENT[8].start],
};

// ---------- assets (see README for sources and licences) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/mccoy-portrait-c1895-pd.jpg'));            // 1080x1300 (c. 1895 cabinet card; PD-US)
const PAT = await loadImage(path.join(ROOT, 'assets/us129843-1872-p1-pd.png'));                // 1010x1010 (U.S. Patent 129,843, p. 1, toned)
const QUOTE = await loadImage(path.join(ROOT, 'assets/us129843-1872-p2-steam-quote-pd.png'));  // 1055x138 (p. 2, three lines, toned)
// highlight boxes [x0, x1, yc, h] in asset px, measured from ink row/column profiles (tools/cutouts.py output)
const PATP = { improvement: [150, 328, 94, 32], date: [626, 871, 154, 32], cup: [495, 560] };
const QP = { steam: [254, 841, 25, 36], valve: [5, 283, 64, 38], oil: [380, 629, 64, 38], out: [449, 690, 113, 40] };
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

// ---------- this episode's illustrations ----------
const OIL = ['#FFE9A8', '#F6C453', '#D9952A', '#8A5A12'];
function drop(c, x, y, r, a = 1, glow = 0.6) { if (a <= 0) return; if (glow > 0) glowDot(c, x, y, glow * a, r * 4.5);
  c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x - r * 0.3, y - r * 0.2, r * 0.1, x, y, r * 1.2); g.addColorStop(0, OIL[0]); g.addColorStop(0.45, OIL[1]); g.addColorStop(1, OIL[2]);
  c.fillStyle = g; c.beginPath(); c.moveTo(x, y - r * 2.1); c.bezierCurveTo(x + r * 0.35, y - r * 1.2, x + r, y - r * 0.6, x + r, y); c.arc(x, y, r, 0, Math.PI); c.bezierCurveTo(x - r, y - r * 0.6, x - r * 0.35, y - r * 1.2, x, y - r * 2.1); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.7)'; c.beginPath(); c.ellipse(x - r * 0.35, y - r * 0.2, r * 0.18, r * 0.32, -0.4, 0, 6.283); c.fill(); c.restore(); }
function wheel(c, x, y, r, th, o = {}) { // a locomotive wheel (original): dark tyre, brass rim, turning spokes, counterweight
  c.save(); c.translate(x, y);
  c.fillStyle = '#121A18'; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill();
  c.strokeStyle = o.rim ?? C.goldDeep; c.lineWidth = Math.max(2, r * 0.05); c.beginPath(); c.arc(0, 0, r * 0.9, 0, 6.283); c.stroke();
  c.rotate(th); const n = o.spokes ?? 12; c.strokeStyle = '#2E3B37'; c.lineWidth = Math.max(2, r * 0.065); c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const an = (i / n) * 6.283; c.beginPath(); c.moveTo(Math.cos(an) * r * 0.2, Math.sin(an) * r * 0.2); c.lineTo(Math.cos(an) * r * 0.86, Math.sin(an) * r * 0.86); c.stroke(); }
  if (o.cw) { c.fillStyle = '#25322E'; c.beginPath(); c.arc(0, 0, r * 0.84, Math.PI - 0.7, Math.PI + 0.7); c.arc(0, 0, r * 0.45, Math.PI + 0.7, Math.PI - 0.7, true); c.closePath(); c.fill(); }
  c.fillStyle = '#3A4A45'; c.beginPath(); c.arc(0, 0, r * 0.2, 0, 6.283); c.fill(); c.fillStyle = C.goldDeep; c.beginPath(); c.arc(0, 0, r * 0.08, 0, 6.283); c.fill();
  c.restore(); }
const LOCO = { dw: [[-40, -118], [230, -118]], lw: [[455, -52], [560, -52]], R: 118, rc: 60 };
function cupMini(c, x, y, s, a = 1, glow = 0) { // a small brass oil cup (as mounted on the engine; original drawing)
  if (a <= 0) return; if (glow > 0) glowDot(c, x, y - 30 * s, glow, 110 * s); c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, '#8A5A12'); g.addColorStop(0.45, '#F1C46A'); g.addColorStop(1, '#7A4C10'); c.fillStyle = g;
  rr(c, -30, -70, 60, 58, 8); c.fill(); c.fillRect(-9, -14, 18, 18); c.fillRect(-36, -76, 72, 10); c.fillRect(-4, -92, 8, 18); c.beginPath(); c.ellipse(0, -96, 14, 7, 0, 0, 6.283); c.fill(); c.restore(); }
function loco(c, x, y, s, th, o = {}) { // a 4-4-0 style steam locomotive, side view facing right (original illustration); (x, y) = rail level under local 0
  c.save(); c.translate(x, y); c.scale(s, s); const R = LOCO.R, rc = LOCO.rc, body = '#0E2A24', trim = C.gold;
  // cab
  c.fillStyle = '#123A31'; rr(c, -330, -560, 185, 336, 6); c.fill(); c.fillStyle = '#0A201B'; c.fillRect(-345, -590, 215, 30);
  c.fillStyle = 'rgba(241,180,68,0.18)'; rr(c, -300, -520, 110, 90, 8); c.fill(); c.strokeStyle = trim; c.lineWidth = 4; rr(c, -300, -520, 110, 90, 8); c.stroke();
  // boiler, bands, domes, smokebox, stack, lamp
  let g = c.createLinearGradient(0, -418, 0, -242); g.addColorStop(0, '#2C5A4E'); g.addColorStop(0.35, '#164036'); g.addColorStop(1, '#08201B');
  c.fillStyle = g; c.fillRect(-150, -418, 625, 176); c.strokeStyle = trim; c.lineWidth = 6; for (const bx of [-60, 120, 300]) { c.beginPath(); c.moveTo(bx, -418); c.lineTo(bx, -242); c.stroke(); }
  g = c.createLinearGradient(0, -470, 0, -418); g.addColorStop(0, '#F6D27A'); g.addColorStop(1, '#B07A1E'); c.fillStyle = g; c.beginPath(); c.moveTo(115, -418); c.quadraticCurveTo(118, -478, 160, -482); c.quadraticCurveTo(202, -478, 205, -418); c.closePath(); c.fill();
  c.fillStyle = '#163E34'; c.beginPath(); c.moveTo(295, -418); c.quadraticCurveTo(298, -462, 330, -465); c.quadraticCurveTo(362, -462, 365, -418); c.closePath(); c.fill(); c.strokeStyle = trim; c.lineWidth = 4; c.stroke();
  g = c.createLinearGradient(0, -426, 0, -234); g.addColorStop(0, '#2A3431'); g.addColorStop(1, '#0B1110'); c.fillStyle = g; c.fillRect(470, -426, 95, 192); c.fillStyle = '#1A2220'; c.beginPath(); c.ellipse(565, -330, 16, 96, 0, 0, 6.283); c.fill();
  c.fillStyle = '#151D1B'; c.beginPath(); c.moveTo(500, -426); c.lineTo(494, -520); c.lineTo(450, -615); c.lineTo(590, -615); c.lineTo(546, -520); c.lineTo(540, -426); c.closePath(); c.fill(); c.fillStyle = trim; c.fillRect(444, -628, 152, 14);
  c.fillStyle = '#1E2826'; c.fillRect(515, -486, 62, 58); c.fillStyle = trim; c.fillRect(509, -494, 74, 9);
  if (o.lamp) glowDot(c, 583, -458, o.lamp, 90, [255, 214, 140]); c.fillStyle = '#FFE7A8'; c.beginPath(); c.arc(578, -458, 16, 0, 6.283); c.fill();
  // running board, cylinder, pilot
  c.fillStyle = '#0B1815'; c.fillRect(-340, -250, 950, 26); c.fillStyle = trim; c.fillRect(-340, -252, 950, 5);
  c.fillStyle = '#1F2B28'; rr(c, 405, -224, 130, 82, 10); c.fill(); c.strokeStyle = trim; c.lineWidth = 4; rr(c, 405, -224, 130, 82, 10); c.stroke();
  c.strokeStyle = '#3A2E1C'; c.lineWidth = 7; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(610, -224 + k * 2); c.lineTo(610 + 22 + k * 16, -8); c.stroke(); }
  c.fillStyle = '#5A3D18'; c.beginPath(); c.moveTo(600, -230); c.lineTo(720, -6); c.lineTo(600, -6); c.closePath(); c.globalAlpha = 0.85; c.fill(); c.globalAlpha = 1;
  if (o.cup !== undefined) cupMini(c, 470, -252, 0.9, 1, o.cup);
  // wheels and motion
  for (const [wx, wy] of LOCO.lw) wheel(c, wx, wy, 52, th * (R / 52), { spokes: 8 });
  for (const [wx, wy] of LOCO.dw) wheel(c, wx, wy, R, th, { cw: true });
  const pins = LOCO.dw.map(([wx, wy]) => [wx + rc * Math.cos(th), wy + rc * Math.sin(th)]);
  c.strokeStyle = '#B9C2BE'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(...pins[0]); c.lineTo(...pins[1]); c.stroke();
  const cy = -183, L = 250, [px, py] = pins[1], cxh = px + Math.sqrt(L * L - (py - cy) ** 2);
  c.strokeStyle = '#D5DCD9'; c.lineWidth = 14; c.beginPath(); c.moveTo(px, py); c.lineTo(cxh, cy); c.stroke();
  c.strokeStyle = '#9AA4A0'; c.lineWidth = 9; c.beginPath(); c.moveTo(cxh, cy); c.lineTo(420, cy); c.stroke(); c.fillStyle = '#C7CFCB'; c.fillRect(cxh - 16, cy - 14, 32, 28);
  for (const [qx, qy] of pins) { c.fillStyle = C.gold; c.beginPath(); c.arc(qx, qy, 11, 0, 6.283); c.fill(); }
  c.restore(); return pins; }
function rails(c, y, x0, x1, off, s = 1, col = '#3A2A18') { c.save(); c.fillStyle = col; for (let x = x0 - ((off % (70 * s)) + 70 * s) % (70 * s); x < x1; x += 70 * s) c.fillRect(x, y + 4 * s, 40 * s, 14 * s); c.fillStyle = '#9AA0A0'; c.fillRect(x0, y - 2 * s, x1 - x0, 8 * s); c.restore(); }
function oilCan(c, x, y, s, rot, a = 1, sp = 210) { // a long-spouted oil can (original); (x, y) = spout tip; body behind it along rot
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.strokeStyle = '#B8862C'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(sp, -40 * sp / 210); c.stroke();
  c.save(); c.translate(sp + 40, -40 * sp / 210); c.rotate(-0.25);
  const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#7A4C10'); g.addColorStop(0.4, '#F1C46A'); g.addColorStop(0.75, '#C98A22'); g.addColorStop(1, '#5A380C');
  c.fillStyle = g; c.beginPath(); c.moveTo(-18, -10); c.lineTo(18, -10); c.lineTo(70, 110); c.quadraticCurveTo(0, 128, -70, 110); c.closePath(); c.fill();
  c.fillStyle = '#5A380C'; c.beginPath(); c.ellipse(0, 112, 70, 16, 0, 0, 6.283); c.fill(); c.fillStyle = '#E7B85A'; c.beginPath(); c.ellipse(0, -10, 18, 6, 0, 0, 6.283); c.fill();
  c.strokeStyle = '#6A4410'; c.lineWidth = 10; c.beginPath(); c.arc(78, 50, 40, -1.2, 1.4); c.stroke(); c.restore(); c.restore(); }
function puffs(c, t, x, y, s, a, o = {}) { // drifting steam/smoke puffs from a point (original)
  if (a <= 0) return; c.save(); const n = o.n ?? 7, life = o.life ?? 1.6, dx = o.dx ?? -260, dy = o.dy ?? -220, col = o.col ?? [236, 234, 226];
  for (let i = 0; i < n; i++) { const ph = ((t / life + i / n) % 1), r = (24 + 90 * ph) * s, px = x + dx * ph * s + Math.sin(i * 2.1 + t) * 10 * s, py = y + dy * ph * s;
    const g = c.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${0.55 * a * (1 - ph)})`); g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, 6.283); c.fill(); }
  c.restore(); }

// the cut-away of his oil cup (original drawing after his patent figure): A cup, B cover, E thumb-screw, D tube, a rod, b valve, d piston, e spring, C stem, G faucet
function cutaway(c, x, y, s, L, o = {}) { // L = rod lift 0..1 (valve open), o.steam 0..1, o.flow 0..1, o.t time, o.letters alpha
  const lift = 22 * L, steam = o.steam ?? 0, t = o.t ?? 0; c.save(); c.translate(x, y); c.scale(s, s);
  // steam chest below (the engine side)
  const sg = c.createLinearGradient(0, 330, 0, 440); sg.addColorStop(0, '#1D2C29'); sg.addColorStop(1, '#0C1513'); c.fillStyle = sg; rr(c, -280, 330, 560, 110, 22); c.fill();
  c.strokeStyle = 'rgba(241,180,68,0.5)'; c.lineWidth = 3; rr(c, -280, 330, 560, 110, 22); c.stroke();
  if (steam > 0) { c.save(); c.beginPath(); rr(c, -280, 330, 560, 110, 22); c.clip(); c.fillStyle = `rgba(214,228,242,${0.16 * steam})`; c.fillRect(-280, 330, 560, 110);
    for (let i = 0; i < 6; i++) { const px = -250 + ((i * 92 + t * 150) % 520), py = 388 + Math.sin(t * 3 + i * 1.7) * 10, k = 0.85 + (i % 3) * 0.12;
      c.fillStyle = `rgba(236,243,252,${0.6 * steam * clamp(Math.min(px + 270, 270 - px) / 60)})`; c.beginPath();
      for (const [dx, dy, r] of [[-20, 8, 17], [0, -6, 23], [21, 6, 17], [6, 14, 15]]) { c.moveTo(px + dx * k + r * k, py + dy * k); c.arc(px + dx * k, py + dy * k, r * k, 0, 6.283); } c.fill(); } c.restore(); }
  const brass = (x0, x1) => { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#6E4510'); g.addColorStop(0.35, '#E9BC62'); g.addColorStop(0.6, '#C99030'); g.addColorStop(1, '#5A380C'); return g; };
  // stem C (section: two walls) and its bore
  c.fillStyle = '#20140A'; c.fillRect(-26, 60, 52, 272); c.fillStyle = brass(-40, 40); c.fillRect(-40, 60, 14, 272); c.fillRect(26, 60, 14, 272);
  if (steam > 0) { const g = c.createLinearGradient(0, 330, 0, 300 - lift); g.addColorStop(0, `rgba(235,242,255,${0.85 * steam})`); g.addColorStop(1, `rgba(235,242,255,${0.35 * steam})`); c.fillStyle = g; c.fillRect(-26, 306 - lift, 52, 26 + lift); }
  // cup A (section)
  c.fillStyle = '#1C120A'; c.beginPath(); c.moveTo(-152, -228); c.lineTo(152, -228); c.lineTo(152, 30); c.quadraticCurveTo(150, 52, 40, 60); c.lineTo(-40, 60); c.quadraticCurveTo(-150, 52, -152, 30); c.closePath(); c.fill();
  const lvl = -150 + 30 * (o.used ?? 0); c.save(); c.clip(); const og = c.createLinearGradient(0, lvl, 0, 60); og.addColorStop(0, '#F6C453'); og.addColorStop(1, '#B9781C'); c.fillStyle = og; c.fillRect(-160, lvl, 320, 240);
  c.fillStyle = 'rgba(255,240,190,0.5)'; c.fillRect(-152, lvl, 304, 4); c.restore();
  c.fillStyle = brass(-176, 176); c.beginPath(); c.moveTo(-176, -240); c.lineTo(-152, -240); c.lineTo(-152, 30); c.quadraticCurveTo(-150, 52, -40, 60); c.lineTo(-40, 84); c.quadraticCurveTo(-172, 76, -176, 34); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(176, -240); c.lineTo(152, -240); c.lineTo(152, 30); c.quadraticCurveTo(150, 52, 40, 60); c.lineTo(40, 84); c.quadraticCurveTo(172, 76, 176, 34); c.closePath(); c.fill();
  c.fillRect(-188, -262, 376, 24); c.fillStyle = 'rgba(255,240,190,0.35)'; c.fillRect(-188, -262, 376, 5);
  // faucet G
  c.fillStyle = brass(176, 250); c.fillRect(176, 8, 64, 20); c.fillRect(226, 28, 14, 30); c.fillRect(210, -8, 12, 18);
  // thumb-screw E
  c.fillStyle = '#8D9692'; c.fillRect(-7, -330, 14, 70); c.fillStyle = '#B9C0BC'; for (let k = 0; k < 8; k++) c.fillRect(-9, -326 + k * 8, 18, 3);
  c.fillStyle = brass(-38, 38); c.beginPath(); c.ellipse(0, -342, 38, 20, 0, 0, 6.283); c.fill();
  // tube D (through the cup), oil inside it when the valve is open
  c.fillStyle = '#3C3A36'; c.fillRect(-14, -205, 28, 405); c.fillStyle = '#20140A'; c.fillRect(-9, -205, 18, 405);
  const flow = o.flow ?? 0; if (flow > 0) { c.fillStyle = `rgba(246,196,83,${0.95 * flow})`; c.fillRect(-9, -205, 18, 405 * clamp(flow * 1.2)); }
  // rod a, valve b, piston d, spring e
  c.fillStyle = '#C9D0CC'; c.fillRect(-4, -222 - lift, 8, 522); c.fillStyle = '#E6EBE8'; rr(c, -22, -222 - lift, 44, 16, 6); c.fill(); c.fillStyle = '#9AA39F'; c.fillRect(-22, -210 - lift, 44, 4);
  c.fillStyle = '#AEB6B2'; rr(c, -25, 290 - lift, 50, 16, 4); c.fill();
  c.strokeStyle = '#D8C49A'; c.lineWidth = 5; c.beginPath(); const sy0 = 204, sy1 = 288 - lift, turns = 7; c.moveTo(0, sy0);
  for (let k = 0; k <= turns * 2; k++) c.lineTo(k % 2 ? 18 : -18, sy0 + (sy1 - sy0) * (k / (turns * 2))); c.lineTo(0, sy1); c.stroke();
  // drops leaving the stem into the engine
  if (flow > 0.2) for (let i = 0; i < 3; i++) { const ph = ((t * 1.6 + i / 3) % 1); drop(c, 0, 334 + ph * 80, 9, flow * (1 - ph * 0.6), 0.3); }
  // letters (as in his drawing)
  const la = o.letters ?? 0; if (la > 0) { c.globalAlpha = la; c.font = 'italic 700 30px Fraunces'; c.fillStyle = 'rgba(251,247,238,0.8)'; c.textAlign = 'center';
    for (const [tx, tx_, ty] of [['A', -205, -80], ['B', 215, -248], ['E', 60, -340], ['D', -42, -110], ['b', 42, -214 - lift], ['d', 62, 302 - lift], ['e', -48, 252], ['C', -70, 150], ['G', 268, 50]]) c.fillText(tx, tx_, ty); c.globalAlpha = 1; }
  c.restore(); }
function firebox(c, t, a = 1) { // the cab of a steam engine: the firebox door glowing, coal going in (original illustration)
  c.save(); c.globalAlpha = a; const g = c.createLinearGradient(0, 500, 0, 1640); g.addColorStop(0, '#1B2A26'); g.addColorStop(1, '#0A1210'); c.fillStyle = g; c.fillRect(0, 250, W, 1390);
  c.fillStyle = '#26352F'; rr(c, 140, 560, 720, 980, 40); c.fill(); c.strokeStyle = 'rgba(241,180,68,0.35)'; c.lineWidth = 6; rr(c, 140, 560, 720, 980, 40); c.stroke();
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) { c.fillStyle = '#3B4C45'; c.beginPath(); c.arc(190 + i * 103, 600 + j * 900, 9, 0, 6.283); c.fill(); }
  const fl = 0.8 + 0.2 * Math.sin(t * 13) * Math.sin(t * 7.3); glowDot(c, CX, 1130, 0.55 * fl, 520, [255, 140, 40]);
  const fg = c.createRadialGradient(CX, 1180, 20, CX, 1130, 260); fg.addColorStop(0, '#FFF1B8'); fg.addColorStop(0.35, '#FFB13B'); fg.addColorStop(0.75, '#D2561A'); fg.addColorStop(1, '#5A1A08');
  c.fillStyle = fg; rr(c, CX - 230, 950, 460, 330, 60); c.fill();
  for (let i = 0; i < 10; i++) { const fx = CX - 200 + i * 44, fh = 60 + 50 * Math.abs(Math.sin(t * 6 + i * 1.7)); c.fillStyle = `rgba(255,${200 + (i % 3) * 15},120,0.55)`; c.beginPath(); c.moveTo(fx - 22, 1280); c.quadraticCurveTo(fx, 1280 - fh * 2, fx + 22, 1280); c.fill(); }
  c.strokeStyle = '#4A5A54'; c.lineWidth = 20; rr(c, CX - 240, 940, 480, 350, 64); c.stroke();
  // shovel loop: in from lower left, tips coal into the door, back out
  const ph = (t * 0.75) % 1, sw = Math.sin(ph * Math.PI), sx = lerp(80, 330, sw), sy = lerp(1580, 1260, sw);
  c.save(); c.translate(sx, sy); c.rotate(lerp(-0.2, -0.75, sw)); c.fillStyle = '#5A4630'; c.fillRect(-300, -10, 300, 20); c.fillStyle = '#8E979A'; rr(c, 0, -46, 150, 92, 18); c.fill();
  if (ph < 0.55) for (let k = 0; k < 7; k++) { c.fillStyle = '#16161A'; c.beginPath(); c.arc(40 + (k % 4) * 26, -18 - Math.floor(k / 4) * 22, 15, 0, 6.283); c.fill(); }
  c.restore(); c.restore(); }
function toggle(c, x, y, p, a = 1) { // a MANUAL / AUTO switch plate (original); p 0 = MANUAL, 1 = AUTO
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = '#0E2E27'; rr(c, -340, -150, 680, 300, 34); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.strokeStyle = C.goldDeep; c.lineWidth = 6; rr(c, -340, -150, 680, 300, 34); c.stroke();
  c.font = '800 52px Mono'; c.textAlign = 'center'; c.fillStyle = `rgba(251,247,238,${lerp(0.95, 0.4, p)})`; c.fillText('MANUAL', -190, 112); c.fillStyle = p > 0.5 ? C.gold : 'rgba(251,247,238,0.4)'; c.fillText('AUTO', 205, 112);
  glowDot(c, 205, -95, 0.7 * clamp((p - 0.6) / 0.4), 90); c.fillStyle = p > 0.6 ? '#FFE7A8' : '#3E4B46'; c.beginPath(); c.arc(205, -95, 16, 0, 6.283); c.fill();
  c.fillStyle = '#081F1A'; rr(c, -110, -40, 220, 60, 30); c.fill(); const an = lerp(-0.75, 0.75, eio(p)); c.save(); c.translate(0, -10); c.rotate(an);
  c.fillStyle = '#C9D0CC'; rr(c, -12, -120, 24, 120, 12); c.fill(); c.fillStyle = C.gold; c.beginPath(); c.arc(0, -124, 26, 0, 6.283); c.fill(); c.restore();
  c.fillStyle = '#5E6A66'; c.beginPath(); c.arc(0, -10, 22, 0, 6.283); c.fill(); c.restore(); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const F0 = { s: 2.1, wx: 470, wy: 1060, th: -0.75 }; // close-up: the front driving wheel centred at (wx, wy)
const f0org = (s) => [F0.wx - LOCO.dw[1][0] * s, F0.wy - LOCO.dw[1][1] * s];
function hookCan(c, ox, oy, s, t, k = 1) { // the can over the front crank pin, a drop falling onto it (loco space)
  const pin = [LOCO.dw[1][0] + LOCO.rc * Math.cos(F0.th), LOCO.dw[1][1] + LOCO.rc * Math.sin(F0.th)], tip = [pin[0] + 22, pin[1] - 70];
  const sx = ox + tip[0] * s, sy = oy + tip[1] * s; oilCan(c, sx, sy, s * 0.95, -0.72 + 0.04 * Math.sin(t * 2.2), 1, 105);
  const per = 1.3, ph = ((t + 0.95) / per) % 1, fall = clamp((ph - 0.35) / 0.4), py = lerp(sy + 14 * s, oy + pin[1] * s - 14 * s, fall * fall);
  glowDot(c, sx, sy, 0.45 * k, 120 * s / 2.1 * 2.1); if (ph < 0.35) drop(c, sx - 2 * s, sy + 10 * s + 6 * s * (ph / 0.35), 8 * s * (0.5 + 0.5 * ph / 0.35), k, 0.8); else if (fall < 1) drop(c, sx - 2 * s + (pin[0] - tip[0]) * s * fall * 0.15, py, 8 * s, k, 1);
  else { const sp = clamp((ph - 0.75) / 0.25); glowDot(c, ox + pin[0] * s, oy + pin[1] * s, 0.7 * (1 - sp) * k, 60 * s); }
  return [ox + pin[0] * s, oy + pin[1] * s]; }
function frame0A(c, t, o = {}) { // candidate A — "STOPPED / TO OIL?": the front driving wheel of a stopped engine, an oil can dripping onto its crank pin
  c.drawImage(BG.c, 0, 0); const s = o.s ?? F0.s, [ox, oy] = o.org ?? f0org(s);
  glowDot(c, F0.wx + 30, F0.wy - 60, 0.22, 640, [236, 160, 60]);
  rails(c, oy, -50, W + 50, 0, s * 0.6, '#2A1E10'); loco(c, ox, oy, s, F0.th, { lamp: 0.6 }); puffs(c, t, ox + 470 * s, oy - 150 * s, s * 0.6, 0.55, { dx: 120, dy: -60, life: 2.2 });
  const pin = [ox + (LOCO.dw[1][0] + LOCO.rc * Math.cos(F0.th)) * s, oy + (LOCO.dw[1][1] + LOCO.rc * Math.sin(F0.th)) * s], vg = c.createRadialGradient(pin[0] + 90, pin[1] - 150, 90, pin[0] + 90, pin[1] - 150, 520);
  vg.addColorStop(0, 'rgba(8,6,3,0)'); vg.addColorStop(1, `rgba(8,6,3,${0.72 * (o.vig ?? 1)})`); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  hookCan(c, ox, oy, s, t, o.canA ?? 1); headline(c, 'STOPPED', 'TO OIL?', o.ha ?? 1); }
function frame0B(c, t, o = {}) { // candidate B — "OIL WHILE / IT RUNS": the cut-away of his cup glowing, oil dripping; his portrait as a small print
  c.drawImage(BG.b, 0, 0); glowDot(c, 600, 900, 0.3, 560, [236, 170, 60]);
  photo(c, POR, 90, 520, 300, -0.05, 1); tape(c, 240, 516, 130, -0.08);
  cutaway(c, 650, 860, 0.95, 1, { steam: 1, flow: 1, t }); headline(c, 'OIL WHILE', 'IT RUNS', o.ha ?? 1); }
const F0_WINNER = 'B'; // qa/thumbnail_candidates.txt

// ---------- scenes (each draws the full frame; t is global time) ----------
const B0 = { x: 650, y: 860, s: 0.95 }, DROPB = [B0.x, B0.y + 400 * B0.s]; // where B's drops fall (the stem's outlet)
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail (B): his cup glowing, steam below, oil dripping
  frame0B(c, t); dust(c, t, 5, 0.5); }
const PB0 = ws(8) + 0.05, PB1 = T.puff[0] + 0.15, FULL = { s: 0.8, ox: 350, oy: 1180 };
function scene2(c, t) { // TO BE OILED. — the problem: a stopped engine, an oil can dripping onto its crank pin; the camera pulls back to the whole engine
  const k = eio(pr(t, PB0, PB1)), s = lerp(F0.s, FULL.s, k), [ax, ay] = f0org(F0.s);
  frame0A(c, t, { s, org: [lerp(ax, FULL.ox, k), lerp(ay, FULL.oy, k)], ha: 0, vig: 1 - k });
  pill(c, 'STOPPED', CX, 1560, 58, pr(t, ws(8) - 0.05, ws(8) + 0.25, eout)); }

const ENG = ws(14) - 0.1;
function scene3(c, t) { // ELIJAH McCOY TRAINED AS AN ENGINEER IN SCOTLAND — his portrait (c. 1895)
  c.drawImage(PAGE.doc, 0, 0); const z = lerp(1, 1.05, pr(t, SENT[2].start, T.slide[1], lin));
  c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  photo(c, POR, 215, 530, 570, -0.025, 1, pr(t, ws(9), ws(9) + 1.1, lin)); tape(c, 500, 524, 170, -0.04); c.restore();
  pill(c, 'TRAINED ENGINEER', CX, 1440, 56, pr(t, ENG, ENG + 0.3, eout)); }

const DIS = ws(18) - 0.1, KEPT = ws(19), FIRE = ws(23) - 0.1, OILG = ws(24) - 0.1;
function scene3b(c, t) { // BUT DISCRIMINATION KEPT HIM A RAILROAD FIREMAN, OILING ENGINES — the cab: firebox, shovel, oil can
  c.drawImage(BG.b, 0, 0); firebox(c, t);
  const ca = pr(t, OILG - 0.2, OILG + 0.3); if (ca > 0) { const tip = [760, 830]; oilCan(c, tip[0], tip[1] + 60 * (1 - ca), 0.9, -0.5 + 0.1 * Math.sin(t * 2), ca); const ph = ((t - OILG) / 0.9) % 1; if (t > OILG + 0.2) drop(c, tip[0] - 3, tip[1] + 18 + ph * 160, 9, 1 - ph, 0.7); }
  const p1 = pr(t, DIS, DIS + 0.3, eout) * (1 - pr(t, FIRE - 0.05, FIRE + 0.1)), st = pr(t, KEPT, KEPT + 0.35);
  pill(c, 'ENGINEER', CX, 1560, 58, p1, 'rgba(251,247,238,0.9)');
  if (st > 0 && p1 > 0) { c.save(); c.globalAlpha = p1; c.strokeStyle = C.gold; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(CX - 150, 1555); c.lineTo(CX - 150 + 300 * st, 1555); c.stroke(); c.restore(); }
  pill(c, 'FIREMAN', CX, 1560, 58, pr(t, FIRE, FIRE + 0.3, eout)); }

const YR = ws(27) - 0.1, IMP = ws(29) - 0.1, CUPT = ws(31) - 0.15, P4 = { x: CX, y: 1010, w: 780 };
function s4cam(t) { const m = mapper([0, 0, PAT.width, PAT.height], P4.x, P4.y, P4.w, 0.008), [cx, cy] = m(...PATP.cup), k = pr(t, CUPT, T.dive[0] + 0.05);
  return { fx: lerp(CX, cx, k), fy: lerp(1010, cy, k), tx: CX, ty: lerp(1010, 1000, k), z: lerp(1, 1.75, k), cx, cy }; }
function scene4(c, t) { // HIS 1872 PATENT IMPROVED THE OIL CUP — U.S. Patent 129,843: date and "Improvement" highlighted; camera onto the cup
  c.drawImage(PAGE.lab, 0, 0); const q = s4cam(t);
  c.save(); c.translate(q.tx, q.ty); c.scale(q.z, q.z); c.translate(-q.fx, -q.fy); c.drawImage(PAGE.lab, 0, 0);
  print_(c, PAT, [0, 0, PAT.width, PAT.height], P4.x, P4.y, P4.w, 0.008, 1, { hl: [[...PATP.date, pr(t, YR, YR + 0.45, eout)], [...PATP.improvement, pr(t, IMP, IMP + 0.4, eout)]], sweep: pr(t, SENT[3].start, SENT[3].start + 1.0, lin) });
  tape(c, P4.x - 250, P4.y - 400, 150, -0.15); tape(c, P4.x + 260, P4.y - 400, 150, 0.15); c.restore(); }

const PUSH = ws(33) - 0.1, LIFT = ws(38) - 0.15, FLOW = ws(41) - 0.15, NOST = ws(43) - 0.05, SPR = ws(46) - 0.1, CW = { x: CX + 10, y: 960, s: 1.3 };
const lift = (t) => clamp(pr(t, LIFT - 0.15, LIFT + 0.35) - pr(t, SPR, SPR + 0.45));
const steamOn = (t) => clamp(pr(t, PUSH, PUSH + 0.4) - pr(t, NOST, NOST + 0.45));
function scene5(c, t) { // STEAM PUSHES A PISTON, THE VALVE LIFTS, AND OIL FLOWS. NO STEAM? A SPRING SHUTS IT. — the cut-away (after his drawing) + his own words
  c.drawImage(BG.b, 0, 0); const L = lift(t), st = steamOn(t), fl = clamp(pr(t, FLOW - 0.2, FLOW + 0.4, lin) * (L > 0.5 ? 1 : L * 2) - pr(t, SPR, SPR + 0.3));
  glowDot(c, CW.x, CW.y + 385 * CW.s, 0.35 * st, 420, [200, 220, 255]);
  cutaway(c, CW.x, CW.y, CW.s, L, { steam: st, flow: fl, t, letters: 0.9, used: pr(t, FLOW, SPR, lin) * 0.4 });
  if (st > 0.05) arrowAlong(c, [[CW.x, CW.y + 428 * CW.s], [CW.x, CW.y + 338 * CW.s]], 0.9 * st * (1 - pr(t, LIFT + 0.3, LIFT + 0.7)), '#E6EEFF', 9);
  const qa = pr(t, PUSH - 0.2, PUSH + 0.2) * (1 - pr(t, NOST - 0.1, NOST + 0.2));
  print_(c, QUOTE, [0, 0, QUOTE.width, QUOTE.height], CX, 1632, 860, -0.01, qa, { hl: [[...QP.steam, pr(t, PUSH, PUSH + 0.6, eout)], [...QP.valve, pr(t, LIFT, LIFT + 0.4, eout)], [...QP.oil, pr(t, FLOW, FLOW + 0.35, eout)], [...QP.out, pr(t, FLOW + 0.3, FLOW + 0.7, eout)]] });
  label(c, 'HIS 1872 PATENT, P. 2', CX, 1738, 26, 'rgba(251,247,238,0.6)', 'Mono', qa);
  pill(c, 'SPRING SHUTS IT', CX, 1625, 56, pr(t, SPR, SPR + 0.3, eout));
  label(c, 'ILLUSTRATION · AFTER HIS 1872 DRAWING', CX, 1738, 24, 'rgba(251,247,238,0.5)', 'Mono', pr(t, SENT[4].start, SENT[4].start + 0.4) * (1 - qa)); }

const RAN = ws(52) - 0.1;
function scene6(c, t) { // ENGINES COULD BE OILED WHILE THEY RAN — the engine running, its oil cup glowing
  const sky = c.createLinearGradient(0, 250, 0, 1500); sky.addColorStop(0, '#0B2A24'); sky.addColorStop(0.55, '#1E4A3C'); sky.addColorStop(1, '#C9832E'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  const v = t * 600; c.fillStyle = '#123329'; c.beginPath(); c.moveTo(0, 1250); for (let x = 0; x <= W + 40; x += 40) c.lineTo(x, 1130 + 60 * Math.sin((x + v * 0.15) / 170) + 30 * Math.sin((x + v * 0.15) / 61)); c.lineTo(W, 1250); c.closePath(); c.fill();
  c.fillStyle = '#0A1F19'; c.fillRect(0, 1250, W, 700);
  for (let i = 0; i < 4; i++) { const px = W + 200 - ((v * 0.9 + i * 380) % (W + 400)); c.fillStyle = '#081812'; c.fillRect(px, 760, 12, 500); c.fillRect(px - 40, 790, 92, 9); }
  const s = 0.74, ox = 120, oy = 1290; rails(c, oy, -50, W + 50, v, s * 0.9, '#2A1E10');
  puffs(c, t, ox + 520 * s, oy - 620 * s, 1.3, 0.85, { dx: -520, dy: -90, life: 1.1, n: 9 });
  loco(c, ox, oy, s, t * 9, { lamp: 0.8, cup: 0.6 + 0.4 * pr(t, RAN, RAN + 0.3) });
  ring(c, ox + 470 * s, oy - 290 * s, 62, pr(t, RAN, RAN + 0.45), 1, 6);
  c.save(); c.globalAlpha = 0.25; c.strokeStyle = '#FFF4D8'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const yy = 600 + i * 95, xx = W - ((v * 2.2 + i * 230) % (W + 300)); c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 180, yy); c.stroke(); } c.restore();
  pill(c, 'OILED WHILE RUNNING', CX, 1560, 54, pr(t, RAN, RAN + 0.3, eout)); }

const LES = ws(56) - 0.1, AUT = ws(57) - 0.1, STP = ws(61) - 0.1;
function scene7(c, t) { // LESSON: AUTOMATE THE CHORE THAT STOPS THE WORK — his portrait; a MANUAL / AUTO switch flips
  c.drawImage(PAGE.lesson, 0, 0); photo(c, POR, 330, 510, 340, 0.03, 1, pr(t, LES, LES + 1.0, lin)); tape(c, 500, 506, 140, 0.05);
  toggle(c, CX, 1290, pr(t, AUT, AUT + 0.3)); }
function scene8(c, t) { // CTA (verified Aarambh listing line)
  c.drawImage(BG.a, 0, 0); const a = pr(t, T.cta[1], T.cta[1] + 0.5, eout);
  c.save(); c.globalAlpha = 0.5 + 0.5 * a; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.drawImage(icon, CX - 150, 600, 300, 300); c.restore();
  label(c, 'Download Aarambh', CX, 1060, 76, C.cream); label(c, 'to support livelihood tools', CX, 1134, 42, C.gold, 'InterX');
  label(c, 'Fund verified livelihood tools', CX, 1250, 32, 'rgba(251,247,238,0.85)', 'InterB'); label(c, 'and follow their impact.', CX, 1292, 32, 'rgba(251,247,238,0.85)', 'InterB');
  label(c, 'Get it on Google Play', CX, 1400, 28, 'rgba(251,247,238,0.65)', 'Mono');
}

// ---------- render: scenes + VOX-scrapbook transitions (steam-cloud wipe, slide, page turn, dive, speed whoosh) ----------
const bufA = createCanvas(W, H), bufB = createCanvas(W, H);
const CLOUD = []; for (let i = 0; i < 26; i++) CLOUD.push([(i % 5) * 260 - 40 + rnd(i, 41) * 120, Math.floor(i / 5) * 400 + 60 + rnd(i, 43) * 160, 0.75 + 0.5 * rnd(i, 45), rnd(i, 47)]);
function clouds(c, cov) { if (cov <= 0) return; c.save(); for (const [x, y, s, d] of CLOUD) { const k = clamp(cov * 1.35 - d * 0.35), r = 330 * s * eout(k); if (r <= 1) continue;
    const g = c.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, 'rgba(240,238,230,1)'); g.addColorStop(0.7, 'rgba(232,230,222,0.97)'); g.addColorStop(1, 'rgba(232,230,222,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }
  c.restore(); }
function render(c, t) {
  const at = (fn, buf) => { const x = buf.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; fn(x, t); return buf; };
  const drip = (fa, fb, T0, T1, p0, p1) => { const u = clamp((t - T0) / (T1 - T0)); const first = u < 0.5, k = first ? eio(u / 0.5) : 1 - eio((u - 0.5) / 0.5), [px, py] = first ? p0 : p1, R = 2300 * k;
    c.drawImage(first ? at(fa, bufA) : at(fb, bufB), 0, 0); if (R < 1) return; const g = c.createRadialGradient(px - R * 0.2, py - R * 0.2, R * 0.05, px, py, R); g.addColorStop(0, OIL[0]); g.addColorStop(0.5, OIL[1]); g.addColorStop(1, OIL[2]);
    c.save(); c.fillStyle = g; c.beginPath(); c.arc(px, py, R, 0, 6.283); c.fill(); c.restore(); };
  const puff = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)); if (u < 0.5) { c.drawImage(at(fa, bufA), 0, 0); clouds(c, eio(u / 0.5)); } else { c.drawImage(at(fb, bufB), 0, 0); clouds(c, 1 - eio((u - 0.5) / 0.5)); } };
  const slide = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.translate(-W * e, 0); c.drawImage(a, 0, 0); c.restore(); c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.drawImage(b, W * (1 - e), 0); c.restore(); };
  const turn = (fa, fb, T0, T1) => { const u = (t - T0) / (T1 - T0), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(b, 0, 0); const f = lerp(W, 0, e); c.save(); c.beginPath(); c.rect(0, 0, f, H); c.clip(); c.drawImage(a, 0, 0); c.restore();
    const sg = c.createLinearGradient(f, 0, f + 80, 0); sg.addColorStop(0, 'rgba(2,34,28,0.4)'); sg.addColorStop(1, 'rgba(2,34,28,0)'); c.fillStyle = sg; c.fillRect(f, 0, 80, H);
    const fw = W - f; if (fw > 1) { const lift = Math.sin(Math.PI * u) * 40; c.save(); c.globalAlpha = 1 - pr(u, 0.85, 1); c.beginPath(); c.moveTo(f, 0); c.lineTo(f - fw * 0.5, -lift); c.lineTo(f - fw * 0.5, H + lift); c.lineTo(f, H); c.closePath();
      const bg = c.createLinearGradient(f - fw * 0.5, 0, f, 0); bg.addColorStop(0, '#0E3F37'); bg.addColorStop(1, '#062A24'); c.fillStyle = bg; c.fill(); c.restore(); } };
  const dive = (fa, fb, T0, T1, cx, cy) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.fillStyle = C.desk; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = e; const sb = lerp(0.82, 1, e); c.translate(CW.x, CW.y); c.scale(sb, sb); c.translate(-CW.x, -CW.y); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.globalAlpha = 1 - e; const sa = 1 + 2.6 * e; c.translate(cx, cy); c.scale(sa, sa); c.translate(-cx, -cy); c.drawImage(a, 0, 0); c.restore(); c.globalAlpha = 1; };
  const whoosh = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    for (const [img, x0] of [[a, -W * e], [b, W * (1 - e)]]) { c.drawImage(img, x0, 0); c.save(); for (let k = 1; k <= 3; k++) { c.globalAlpha = 0.16 * Math.sin(Math.PI * u); c.drawImage(img, x0 + k * 46, 0); } c.restore(); }
    c.save(); c.globalAlpha = 0.55 * Math.sin(Math.PI * u); c.strokeStyle = '#FFF4D8'; c.lineCap = 'round'; for (let i = 0; i < 18; i++) { const yy = 120 + i * 100 + rnd(i, 51) * 50, xx = W * (1 - e) - 200 + rnd(i, 53) * 500; c.lineWidth = 3 + 5 * rnd(i, 55); c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 260 + 200 * rnd(i, 57), yy); c.stroke(); } c.restore(); };
  const q = s4cam(T.dive[0]), dx = q.tx + (q.cx - q.fx) * q.z, dy = q.ty + (q.cy - q.fy) * q.z; // where the drawn cup sits on screen when the dive starts
  const [ax, ay] = f0org(F0.s), pinA = [ax + (LOCO.dw[1][0] + LOCO.rc * Math.cos(F0.th)) * F0.s, ay + (LOCO.dw[1][1] + LOCO.rc * Math.sin(F0.th)) * F0.s];
  if (t < T.drip[0]) return scene1(c, t);
  if (t < T.drip[1]) return drip(scene1, scene2, T.drip[0], T.drip[1], DROPB, pinA);
  if (t < T.puff[0]) return scene2(c, t);
  if (t < T.puff[1]) return puff(scene2, scene3, T.puff[0], T.puff[1]);
  if (t < T.slide[0]) return scene3(c, t);
  if (t < T.slide[1]) return slide(scene3, scene3b, T.slide[0], T.slide[1]);
  if (t < T.turn[0]) return scene3b(c, t);
  if (t < T.turn[1]) return turn(scene3b, scene4, T.turn[0], T.turn[1]);
  if (t < T.dive[0]) return scene4(c, t);
  if (t < T.dive[1]) return dive(scene4, scene5, T.dive[0], T.dive[1], dx, dy);
  if (t < T.whoosh[0]) return scene5(c, t);
  if (t < T.whoosh[1]) return whoosh(scene5, scene6, T.whoosh[0], T.whoosh[1]);
  if (t < T.slide2[0]) return scene6(c, t);
  if (t < T.slide2[1]) return slide(scene6, scene7, T.slide2[0], T.slide2[1]);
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
  const cues = { T, pullBack: PB0, engineer: ENG, discrimination: DIS, kept: KEPT, fireman: FIRE, oiling: OILG, year: YR, improved: IMP, cup: CUPT,
    push: PUSH, lift: LIFT, flow: FLOW, noSteam: NOST, spring: SPR, ran: RAN, lesson: LES, automate: AUT };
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
  for (const tt of arg('--times', '0,1.2,2.0,2.7,3.1,3.4,4.0,5.6,6.5,6.9,7.6,8.3,9.5,10.6,11.4,11.7,12.4,13.8,14.6,15.1,15.6,16.4,17.3,18.2,19.0,19.8,20.5,21.25,21.8,22.6,23.6,24.2,25.2,26.4,26.85,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
