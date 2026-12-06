// Aarambh english-33 30 s #01 — Margaret Knight and her flat-bottomed paper-bag machine: a machinist claimed it; her records proved it was hers.
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. The briefed topic (Josephine Cochrane's dishwasher racks and water jets) was already episode 12 (context/23), so this
// episode uses a substantially different, verified topic in the same genre (context/47).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: a machinist claimed Margaret Knight's paper-bag machine as his own -> back then, paper bags folded like envelopes and couldn't stand up ->
// her machine cut, folded and glued flat bottoms from a paper tube (her 1871 patent's Figs. 10-12 and 9) -> to prove it was hers she brought
// drawings, models and witnesses (the pencil note on her drawing: "Interference declared with Chas. F. Annan, Sep. 13 1870") -> in 1871 she won and
// the patent was hers -> lesson: keep a record of your work; it can prove what's yours -> CTA.
// Pictures: her U.S. Patent 116,842 drawing sheets (National Archives), the printed specification (USPTO), the Boston Sunday Post photo (1912); all
// public domain. The kraft colouring of Fig. 9, the envelope-bag drawing, glow, rings, arrows and labels are original graphics.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 77 words: tiny.en splits "paper-bag" in two)
  [0, 4, ['A machinist claimed', "Margaret Knight's"]],
  [5, 10, ['paper-bag machine', 'as his own.']],
  [11, 17, ['Back then, paper bags', 'folded like envelopes']],
  [18, 21, ["and couldn't stand up."]],
  [22, 27, ['Her machine cut,', 'folded and glued']],
  [28, 33, ['flat bottoms from', 'a paper tube.']],
  [34, 38, ['To prove it was hers,']],
  [39, 43, ['she brought her', 'drawings, models']],
  [44, 49, ['and witnesses from', 'the machine shops.']],
  [50, 53, ['In 1871, she won,']],
  [54, 58, ['and the patent', 'was hers.']],
  [59, 65, ['Lesson: keep a record', 'of your work.']],
  [66, 70, ['It can prove', "what's yours."]],
  [71, 76, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 11: SENT[1].start, 22: SENT[2].start, 34: SENT[3].start, 50: SENT[4].start, 59: SENT[5].start, 71: SENT[6].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  cut: SENT[1].start - 0.06,                           // hard cut on "Back then"
  push: [SENT[2].start - 0.3, SENT[2].start - 0.05],   // push to her patent's folding figures
  slide: [SENT[3].start - 0.35, SENT[3].start - 0.03], // slide to the proof: her drawing sheet and the 1870 pencil note
  turn: [SENT[4].start - 0.28, SENT[4].start + 0.05],  // page turn to the printed 1871 patent
  slide2: [SENT[5].start - 0.35, SENT[5].start],       // slide to the lesson page
  cta: [SENT[6].start - 0.4, SENT[6].start],
};

// ---------- assets (all public domain; see README) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/knight-1912-boston-sunday-post-photo-pd.jpg'));           // 1220x1035 (Boston Sunday Post, 31 Mar 1912; headline cropped off)
const SH1 = await loadImage(path.join(ROOT, 'assets/knight-1871-patent-116842-sheet1-nara-pd.jpg'));          // 2000x3053 (NARA, drawing sheet 1)
const SH2 = await loadImage(path.join(ROOT, 'assets/knight-1871-patent-116842-sheet2-nara-pd.jpg'));          // 1600x2085 (sheet 2)
const SH3 = await loadImage(path.join(ROOT, 'assets/knight-1871-patent-116842-sheet3-nara-pd.jpg'));          // 1920x2886 (sheet 3: Figs. 6-12)
const SPEC = await loadImage(path.join(ROOT, 'assets/knight-1871-patent-116842-spec-header-uspto-pd.png'));    // 2100x620 (printed specification, header of p. 1, full resolution)
const MLN = await loadImage(path.join(ROOT, 'assets/derived/machine-fig1-lines.png'));                       // 1265x825 Fig. 1 line mask
const BAG = await loadImage(path.join(ROOT, 'assets/derived/bag-fig9-kraft.png'));                           // 640x510 Fig. 9, kraft-coloured
const PEN = await loadImage(path.join(ROOT, 'assets/derived/pencil-note-1870.png'));                         // 1110x100 the 1870 pencil note (contrast raised)
const tint = (img, col, mode = 'source-in', a = 1) => { const cv = createCanvas(img.width, img.height), x = cv.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = mode; x.globalAlpha = a; x.fillStyle = col; x.fillRect(0, 0, img.width, img.height); return cv; };
const MLNc = tint(MLN, '#F6EBD0'), MLNg = tint(MLN, '#F1B444');

// ---------- textures, backgrounds ----------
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

// ---------- her patent as graphics (prints are public-domain scans; glow, rings, arrows and labels are original) ----------
const GEARS = [[273, 424, 88], [407, 421, 84], [583, 397, 90], [757, 371, 90], [511, 536, 90], [693, 509, 86], [233, 309, 46]]; // Fig. 1 gear centres and radii (mask px)
function machine(c, x, y, w, a = 1, glow = 1, sweep = -1) { // Fig. 1 as light lines on dark; the gear train in gold
  if (a <= 0) return; const s = w / MLN.width, h = MLN.height * s, x0 = x - w / 2, y0 = y - h / 2;
  glowDot(c, x0 + 520 * s, y0 + 440 * s, 0.42 * glow * a, 520 * s * 1.15, [236, 150, 60]);
  c.save(); c.globalAlpha = a; c.drawImage(MLNc, x0, y0, w, h);
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.55 * a; c.drawImage(MLNc, x0 + 1.4, y0, w, h); c.drawImage(MLNc, x0, y0 + 1.4, w, h); c.restore(); // heavier engraved lines
  c.save(); c.beginPath(); GEARS.forEach(([gx, gy, r]) => { c.moveTo(x0 + (gx + r) * s, y0 + gy * s); c.arc(x0 + gx * s, y0 + gy * s, r * s, 0, 6.283); }); c.clip(); c.drawImage(MLNg, x0, y0, w, h);
  c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.6 * a; c.drawImage(MLNg, x0 + 1.4, y0, w, h); c.drawImage(MLNg, x0, y0 + 1.4, w, h); c.restore();
  if (sweep > 0 && sweep < 1) { c.save(); c.globalCompositeOperation = 'lighter'; c.beginPath(); const bx = x0 + lerp(w * 1.05, -w * 0.05, sweep); c.rect(bx - 90, y0, 180, h); c.clip(); c.globalAlpha = 0.9 * a; c.drawImage(MLNg, x0, y0, w, h); c.restore(); }
  c.restore(); }
function bag(c, x, y, w, rot = 0, a = 1, glow = 1, onPaper = false) { // Fig. 9, "the finished bag", kraft-coloured; centre of the bag's own bounding box
  if (a <= 0) return; const s = w / 556, bw = BAG.width * s, bh = BAG.height * s; // the bag spans crop x 47..603, y 147..467
  if (glow > 0) { if (onPaper) halo(c, x, y, w * 0.72, 0.8 * glow * a, true); else glowDot(c, x, y, 0.55 * glow * a, w * 0.68, [236, 150, 60]); }
  c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 22;
  c.drawImage(BAG, -(325 * s), -(307 * s), bw, bh); c.restore(); }
function clip_(c, img, src, x, y, w, rot = 0, a = 1, o = {}) { return print_(c, img, src, x, y, w, rot, a, o); }
const NAME = [690, 296, 640, 144];                       // "Margaret E. Knight" (inked title, sheet 1)
const ANNAN = [545, 8, 255, 86];                          // "Chas. F. Annan" (pencil note, derived px)
const PSTAMP = [1300, 380, 480, 66];                      // "PATENTED JUL 11 1871" (sheet 1)
function headline(c, l1, l2, a = 1) { fitLabel(c, l1, CX, 1478, 168, 860, C.cream, a); fitLabel(c, l2, CX, 1628, 168, 860, C.gold, a); }
const PORC = [0.766, 0.222, 0.088]; // her face (with hat) as fractions of the 1912 photo

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const MA = { x: CX + 139, y: 930, w: 1500 }; // a close-up on the gear train (centred near x 500, y 960)
function frame0A(c, t, o = {}) { // candidate A — "WHOSE MACHINE?": her 1871 machine (Fig. 1) as light lines, the gear train glowing gold
  c.drawImage(BG.a, 0, 0); machine(c, MA.x + (o.dx ?? 0), MA.y, MA.w, 1, o.glow ?? 1, o.sweep ?? -1);
  headline(c, 'WHOSE', 'MACHINE?', o.ha ?? 1); }
const BB = { x: CX + 10, y: 990, w: 900, rot: -0.07 };
function frame0B(c, t, o = {}) { // candidate B — "HER IDEA. HIS CLAIM.": the finished flat-bottomed bag of her patent (Fig. 9), lit
  c.drawImage(BG.a, 0, 0); bag(c, BB.x + (o.dx ?? 0), BB.y, BB.w, BB.rot, 1, o.glow ?? 1);
  headline(c, 'HER IDEA.', 'HIS CLAIM.', o.ha ?? 1); }
const F0_WINNER = 'B';
const PORPOS = F0_WINNER === 'A' ? [150, 560, 80] : [850, 620, 85];

// ---------- scenes (each draws the full frame; t is global time) ----------
const PORIN = 0.25, CLM = ws(2) - 0.1, KN = ws(3) - 0.1, HIS = ws(9) - 0.08, SWP = [0.4, T.cut];
function tag(c, img, src, x, y, w, rot, a, hl) { return print_(c, img, src, x, y + 40 * (1 - a), w, rot, a, { hl: hl ? [hl] : [] }); }
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail; two names arrive for one machine: the machinist's (pencil) and hers (ink)
  const ha = 1 - pr(t, CLM - 0.15, CLM + 0.15), dx = 36 * pr(t, HIS, HIS + 0.5) - 36 * pr(t, HIS + 0.5, HIS + 1.0);
  if (F0_WINNER === 'A') frame0A(c, t, { ha, dx, sweep: pr(t, SWP[0], SWP[1], lin), glow: 1 + 0.3 * Math.sin(t * 2.2) });
  else frame0B(c, t, { ha, dx, glow: 1 + 0.2 * Math.sin(t * 2.2) });
  const aa = pr(t, CLM, CLM + 0.3, eout), ka = pr(t, KN, KN + 0.3, eout);
  const hx = F0_WINNER === 'A' ? MA.x : BB.x, hy = F0_WINNER === 'A' ? MA.y + 300 : BB.y + 230;
  if (aa > 0) { dashTo(c, 690, 1500, hx + 140 + dx, hy, aa, 0.9); tag(c, PEN, ANNAN, 690, 1560, 470, 0.03, aa, [552, 795, 50, 62, pr(t, HIS, HIS + 0.5, lin)]); }
  if (ka > 0) { dashTo(c, 300, 1380, hx - 140, hy, ka, 0.9); tag(c, SH1, NAME, 300, 1420, 470, -0.03, ka); }
  circlePortrait(c, POR, ...PORC, ...PORPOS, pr(t, PORIN, PORIN + 0.35, eout)); }

const E60 = ws(11) - 0.05, ENV = ws(17) - 0.1, TIP = ws(19) - 0.08;
function envelopeBag(c, t, x, y, w, h, rot, a = 1, seam = 0) { // original drawing: a flat, envelope-style bag with a V-shaped glued bottom (pivot = bottom-right corner)
  c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.translate(-w, -h);
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.shadowOffsetY = 12; const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#D8B37A'); g.addColorStop(1, '#B98D55'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, 22); c.lineTo(w * 0.42, 22); c.quadraticCurveTo(w * 0.5, 52, w * 0.58, 22); c.lineTo(w, 22); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.fillStyle = 'rgba(120,80,40,0.25)'; c.beginPath(); c.moveTo(0, h); c.lineTo(w / 2, h - w * 0.55); c.lineTo(w, h); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(70,45,20,0.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, h); c.lineTo(w / 2, h - w * 0.55); c.lineTo(w, h); c.stroke();
  if (seam > 0) { c.strokeStyle = C.gold; c.lineWidth = 9; c.lineCap = 'round'; c.shadowColor = 'rgba(241,180,68,0.9)'; c.shadowBlur = 18; c.beginPath(); c.moveTo(0, h);
    const p = clamp(seam); if (p < 0.5) c.lineTo(lerp(0, w / 2, p * 2), lerp(h, h - w * 0.55, p * 2)); else { c.lineTo(w / 2, h - w * 0.55); c.lineTo(lerp(w / 2, w, (p - 0.5) * 2), lerp(h - w * 0.55, h, (p - 0.5) * 2)); } c.stroke(); }
  c.restore(); }
function scene2(c, t) { // BACK THEN, PAPER BAGS FOLDED LIKE ENVELOPES AND COULDN'T STAND UP — a flat envelope bag wobbles and falls over
  c.drawImage(BG.b, 0, 0); const SH = 1250;
  c.save(); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(90, SH, 900, 18); c.fillStyle = "rgba(251,247,238,0.16)"; c.fillRect(90, SH, 900, 3); c.restore();
  const tp = pr(t, TIP, TIP + 0.42, (u) => u * u), bounce = Math.sin(Math.PI * pr(t, TIP + 0.42, TIP + 0.62, lin)) * 0.06;
  const wob = 0.035 * Math.sin((t - T.cut) * 5.2) * (1 - tp) * pr(t, T.cut, T.cut + 0.6, lin);
  const rot = wob + (Math.PI / 2) * tp - bounce;
  glowDot(c, 560, SH - 260, 0.25, 520, [241, 180, 68]);
  envelopeBag(c, t, 480, SH, 340, 570, rot, 1, pr(t, ENV, ENV + 0.6, lin)); // stands at x 140..480, falls to the right (lies at x 480..1050)
  stamp(c, ['1860s'], 760, 620, pr(t, E60, E60 + 0.25, eout), -0.08, C.gold); }

const F10 = [483, 1758, 860, 330], F11 = [485, 2097, 860, 330], F12 = [492, 2438, 860, 330]; // her Figs. 10-12, aligned on the tube (sheet 3 px)
const CUT = ws(24) - 0.1, FOLD = ws(25) - 0.1, GLUE = ws(27) - 0.1, FLAT = ws(28) - 0.1, TUBE = ws(32) - 0.1;
const FB = { x: CX, y: 850, w: 960 };
function scene3(c, t) { // HER MACHINE CUT, FOLDED AND GLUED FLAT BOTTOMS FROM A PAPER TUBE — the patent's successive folds, then the finished bag
  c.drawImage(PAGE.doc, 0, 0); const dr = pr(t, T.push[0], T.push[1] + 0.6, lin);
  const f11 = pr(t, FOLD, FOLD + 0.25), f12 = pr(t, GLUE, GLUE + 0.25);
  const m = print_(c, SH3, F10, FB.x, FB.y - 10 * dr, FB.w, -0.01, 1, { hl: [[520, 1180, 1936, 40, pr(t, TUBE, TUBE + 0.55, lin)]] });
  print_(c, SH3, F11, FB.x, FB.y - 10 * dr, FB.w, -0.01, f11 * (1 - f12), { hl: [[520, 1180, 2275, 40, pr(t, TUBE, TUBE + 0.55, lin)]] });
  print_(c, SH3, F12, FB.x, FB.y - 10 * dr, FB.w, -0.01, f12, { hl: [[525, 1180, 2620, 40, pr(t, TUBE, TUBE + 0.55, lin)]] });
  tape(c, 110, 650, 150, -0.35); tape(c, 890, 960, 150, 0.32);
  const ck = pr(t, CUT, CUT + 0.3, lin); if (ck > 0 && ck < 1) { const [kx, ky0] = m(560, 1830), [, ky1] = m(560, 2045); c.save(); c.strokeStyle = C.gold; c.lineWidth = 8; c.shadowColor = 'rgba(241,180,68,0.9)'; c.shadowBlur = 18; c.beginPath(); c.moveTo(kx, ky0); c.lineTo(kx, lerp(ky0, ky1, ck)); c.stroke(); c.restore(); }
  const [gx, gy] = m(1211, 1940); /* the fold end of Fig. 12, in Fig. 10 crop coordinates */ glowDot(c, gx, gy, pr(t, GLUE + 0.1, GLUE + 0.3) * (1 - pr(t, GLUE + 0.6, GLUE + 1.0)), 70);
  const ba = pr(t, FLAT, FLAT + 0.45, eout); bag(c, CX + 20, 1340 + 60 * (1 - ba), 640 * lerp(0.8, 1, ba), -0.05, ba, 1, true); }

const PROVE = ws(35) - 0.1, ANN = ws(37) - 0.1, DRAW = ws(42) - 0.1, MODELS = we(42) + 0.05, WIT = ws(45) - 0.1;
const SH1P = { x: CX, y: 880, w: 520, rot: -0.02 };
function scene4(c, t) { // TO PROVE IT WAS HERS, SHE BROUGHT HER DRAWINGS, MODELS AND WITNESSES — her drawing sheet with the 1870 interference note
  c.drawImage(BG.b, 0, 0); const fa = pr(t, DRAW, DRAW + 0.5);
  if (fa > 0) { photo(c, SH2, SH1P.x - SH1P.w / 2 - 170 * fa, SH1P.y - 410 + 20 * fa, SH1P.w * 0.98, -0.02 - 0.12 * fa, fa); photo(c, SH3, SH1P.x - SH1P.w / 2 + 170 * fa, SH1P.y - 400 + 30 * fa, SH1P.w * 0.98, -0.02 + 0.12 * fa, fa); }
  const m = print_(c, SH1, [0, 0, 2000, 3053], SH1P.x, SH1P.y, SH1P.w, SH1P.rot, 1, { sweep: pr(t, T.slide[1], T.slide[1] + 1.0, lin) });
  const [nx, ny] = m(660, 2890), pa = pr(t, PROVE, PROVE + 0.35);
  if (pa > 0) { c.save(); c.globalAlpha = pa; c.strokeStyle = C.gold; c.lineWidth = 6; c.shadowColor = 'rgba(241,180,68,0.8)'; c.shadowBlur = 14; c.beginPath(); c.ellipse(nx, ny, 200 * pa, 28, SH1P.rot, 0, 6.283); c.stroke(); c.restore(); }
  const ca = pr(t, PROVE + 0.2, PROVE + 0.6, eout);
  if (ca > 0) { dashTo(c, nx, ny + 30, CX, 1365, ca, 0.9); print_(c, PEN, [0, 10, 1110, 88], CX, 1420 + 40 * (1 - ca), 960, -0.012, ca, { hl: [[525, 800, 52, 64, pr(t, ANN, ANN + 0.5, lin)], [880, 1100, 50, 64, pr(t, ANN + 0.5, ANN + 0.9, lin)]] });
    stamp(c, ['1870'], 810, 1555, pr(t, ANN + 0.7, ANN + 0.95, eout), -0.1, C.gold); }
  const pills = [['drawings', DRAW, MODELS], ['models', MODELS, WIT], ['witnesses', WIT, 99]];
  pills.forEach(([s, a0, a1]) => pill(c, s, CX - 120, 1590, 50, pr(t, a0, a0 + 0.2, eout) * (1 - pr(t, a1, a1 + 0.15)))); }

const Y71 = ws(51) - 0.1, WON = ws(53) - 0.12, HERS = ws(56) - 0.15, KNM = ws(57) - 0.05;
function scene5(c, t) { // IN 1871, SHE WON, AND THE PATENT WAS HERS — the printed patent's date line, the PATENTED stamp, her name and portrait
  c.drawImage(PAGE.doc, 0, 0);
  const da = pr(t, T.turn[0] - 0.05, T.turn[0] + 0.3, eout);
  print_(c, SPEC, [1206, 503, 694, 84], CX, 620 + 30 * (1 - da), 860, -0.012, da, { hl: [[1596, 1884, 545, 52, pr(t, Y71, Y71 + 0.5, lin)]] }); // "No. 116,842, dated July 11, 1871." (word extents measured)
  const wa = pr(t, WON, WON + 0.25, eout);
  if (wa > 0) { glowDot(c, CX, 830, 0.45 * wa, 380); c.save(); const s = lerp(1.5, 1, wa); c.translate(CX, 830); c.scale(s, s); c.translate(-CX, -830); print_(c, SH1, PSTAMP, CX, 830, 820, -0.06, wa); c.restore(); }
  const na = pr(t, HERS, HERS + 0.3, eout);
  print_(c, SPEC, [188, 75, 800, 90], CX, 1075 + 30 * (1 - na), 860, 0.01, na, { hl: [[198, 952, 120, 58, pr(t, KNM, KNM + 0.5, lin)]] }); // "MARGARETT E. KNIGHT," (word extents measured)
  circlePortrait(c, POR, ...PORC, CX, 1330, 125, pr(t, HERS + 0.2, HERS + 0.55, eout)); }

const REC = ws(62) - 0.1, PRV6 = ws(68) - 0.12, CARD = ws(70) - 0.05;
function scene6(c, t) { // LESSON: keep a record of your work; it can prove what's yours — her drawing -> PATENTED
  c.drawImage(PAGE.lesson, 0, 0);
  const sa = pr(t, T.slide2[0], T.slide2[1] + 0.2, eout);
  photo(c, SH2, 90, 560, 430, -0.05, sa); halo(c, 305, 840, 330, 0.35 * pr(t, REC, REC + 0.4), true);
  ring(c, 305, 840, 300, pr(t, REC, REC + 0.5), 1, 7, C.goldDeep);
  const pa = pr(t, PRV6, PRV6 + 0.35, eout);
  if (pa > 0) { arrowAlong(c, [[555, 860], [640, 900], [690, 1010]], pa, C.goldDeep, 8); print_(c, SH1, PSTAMP, 640, 1110, 560, 0.05, pa); }
  const cd = pr(t, CARD, CARD + 0.3, eout);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1450); c.scale(0.9 + 0.1 * cd, 0.9 + 0.1 * cd); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -310, -58, 620, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText('keep a record', 0, 14); c.restore(); } }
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
  if (t < T.slide[0]) return scene3(c, t);
  if (t < T.slide[1]) return slide(scene3, scene4, T.slide[0], T.slide[1]);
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
  const cues = { T, portrait: PORIN, claimed: CLM, knight: KN, his: HIS, e60: E60, envelope: ENV, tip: TIP, cut3: CUT, fold: FOLD, glue: GLUE, flat: FLAT, tube: TUBE,
    prove: PROVE, annan: ANN, drawings: DRAW, models: MODELS, witnesses: WIT, y1871: Y71, won: WON, hers: HERS, record: REC, prove6: PRV6, card: CARD };
  writeFileSync(path.join(ROOT, 'src/cues.json'), JSON.stringify(cues, null, 1)); console.log(JSON.stringify(cues));
} else if (args.includes('--candidates')) { // render both frame-0 candidates for the thumbnail comparison (qa/thumbnail_candidates.*)
  mkdirSync(path.join(ROOT, 'build/cand'), { recursive: true });
  for (const [n, fn] of [['A', frame0A], ['B', frame0B]]) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; fn(ctx, 0);
    const pp = n === 'A' ? [150, 560, 80] : [850, 620, 85]; circlePortrait(ctx, POR, ...PORC, ...pp, 0); // the portrait arrives at 0.25 s, so frame 0 has none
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
  for (const tt of arg('--times', '0,1.0,2.4,3.8,4.6,6.8,7.9,9.3,10.2,11.2,12.4,13.6,14.6,15.4,16.6,17.8,19.2,20.4,21.6,23.0,24.4,25.6,26.5,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
