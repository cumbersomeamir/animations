// Aarambh english-41 30 s #01 — Ellen Swallow Richards and the salt map of Massachusetts water (1887-1890).
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. Topic as briefed (no earlier episode covers Richards or the survey; context/55).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: how do you find sewage in clear water? measure its salt -> in 1887 Ellen Swallow Richards helped lead a water survey -> the lab
// measured the salt in over 20,000 samples -> sea salt blows inland, fading away from the coast -> they mapped that natural level, line by
// line -> water saltier than normal pointed to sewage -> it led to America's first state water standards -> lesson: learn what's normal, so
// problems stand out -> CTA.
// Pictures (public domain): her portrait and "The Water Laboratory, showing the famous chlorine map", from C. L. Hunt, The Life of Ellen H.
// Richards (1912; Science History Institute); the State Board of Health maps "showing Normal Chlorine" and "showing River Basins, and places
// at which samples of water were collected" (1890 report; Internet Archive b2499649x). The glass, the sea-salt and salt-gauge diagrams,
// stamps and labels are original illustrations.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 77 words; captions spell words as written)
  [0, 7, ['How do you find sewage', 'in clear water?']],
  [8, 10, ['Measure its salt.']],
  [11, 15, ['In 1887,', 'Ellen Swallow Richards']],
  [16, 20, ['helped lead', 'a water survey.']],
  [21, 30, ['The lab measured the salt', 'in over 20,000 samples.']],
  [31, 34, ['Sea salt blows inland,']],
  [35, 39, ['fading away', 'from the coast.']],
  [40, 47, ['They mapped that natural', 'level, line by line.']],
  [48, 54, ['Water saltier than normal', 'pointed to sewage.']],
  [55, 62, ["It led to America's first", 'state water standards.']],
  [63, 66, ['Lesson: learn', "what's normal,"]],
  [67, 70, ['so problems', 'stand out.']],
  [71, 76, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 11: SENT[1].start, 21: SENT[2].start, 31: SENT[3].start, 40: SENT[4].start, 48: SENT[5].start, 55: SENT[6].start, 63: SENT[7].start, 71: SENT[8].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  ripple: [SENT[1].start - 0.4, SENT[1].start - 0.02],   // a drop falls into the glass; its ripple opens onto her portrait page
  slide: [SENT[2].start - 0.38, SENT[2].start - 0.02],   // slide to the water laboratory photo
  tide: [SENT[3].start - 0.42, SENT[3].start - 0.02],    // a wave washes up and leaves the sea-salt diagram
  unfold: [SENT[4].start - 0.42, SENT[4].start - 0.02],  // the 1890 normal-chlorine map unfolds along its folds
  dive: [SENT[5].start - 0.4, SENT[5].start],            // dive into an inland town on the map -> the salt gauge
  turn: [SENT[6].start - 0.4, SENT[6].start],            // page turn to the 1890 sample-places map
  drop: [SENT[7].start - 0.4, SENT[7].start],            // the lesson page drops in
  cta: [SENT[8].start - 0.4, SENT[8].start],
};

// ---------- assets (see README for sources and licences) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/richards-portrait-1912-pd.jpg'));      // 900x1199, oval print on the book page (Hunt 1912)
const LAB = await loadImage(path.join(ROOT, 'assets/water-laboratory-1912-pd.jpg'));       // 1600x1087, "The Water Laboratory, showing the famous chlorine map"
const CHL = await loadImage(path.join(ROOT, 'assets/normal-chlorine-map-1890-pd.jpg'));    // 2400x1604, State Board of Health map "showing Normal Chlorine"
const BAS = await loadImage(path.join(ROOT, 'assets/sample-places-map-1890-pd.jpg'));      // 2400x1631, "... River Basins, and places at which samples of water were collected"
// highlight boxes [x0, x1, yc, h] in asset px, measured on gridded crops (see context/55)
const PP = { title: [293, 832, 1271, 52], west: [24, 58, 738, 26], nantucket: [2094, 2138, 1501, 28], cape: [2042, 2090, 840, 28] };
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

// ---------- original illustrations: a glass of clear water, sea salt blowing inland, a salt gauge, water drops ----------
const GL = { tw: 230, bw: 175, top: -360, bot: 330, wl: -230 };   // glass half-widths, top, bottom, water level (local px)
function glass(c, x, y, s, o = {}) { // a tumbler of clear water; o.salt 0..1 shows salt as specks (a visual metaphor), o.rip = [age, a] surface ripple
  const { tw, bw, top, bot, wl } = GL, xa = (yy) => lerp(tw, bw, (yy - top) / (bot - top)), tt = o.t ?? 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,0.38)'; c.beginPath(); c.ellipse(0, bot + 34, bw + 80, 36, 0, 0, 6.283); c.fill();
  const body = () => { c.beginPath(); c.moveTo(-xa(wl), wl); c.lineTo(-bw, bot - 50); c.quadraticCurveTo(-bw, bot, -bw + 50, bot); c.lineTo(bw - 50, bot); c.quadraticCurveTo(bw, bot, bw, bot - 50); c.lineTo(xa(wl), wl); c.closePath(); };
  c.save(); body(); const g = c.createLinearGradient(-tw, 0, tw, 0); g.addColorStop(0, 'rgba(150,215,228,0.42)'); g.addColorStop(0.45, 'rgba(200,238,244,0.20)'); g.addColorStop(1, 'rgba(120,195,212,0.46)'); c.fillStyle = g; c.fill();
  const g2 = c.createLinearGradient(0, wl, 0, bot); g2.addColorStop(0, 'rgba(255,255,255,0.10)'); g2.addColorStop(1, 'rgba(60,140,160,0.25)'); c.fillStyle = g2; c.fill(); c.clip();
  for (let i = 0; i < 9; i++) { const bx = lerp(-bw + 30, bw - 30, rnd(i, 61)), by = lerp(bot - 30, wl + 40, (rnd(i, 62) + tt * 0.08) % 1); c.strokeStyle = 'rgba(235,250,255,0.55)'; c.lineWidth = 2.5; c.beginPath(); c.arc(bx, by, 4 + 6 * rnd(i, 63), 0, 6.283); c.stroke(); }
  if ((o.salt ?? 0) > 0) for (let i = 0; i < 120; i++) { const px = lerp(-bw - 10, bw + 10, rnd(i, 3)), py = lerp(wl + 14, bot - 14, rnd(i, 4)), tw_ = 0.5 + 0.5 * Math.sin(tt * 7 + i * 1.7);
    c.globalAlpha = clamp(o.salt * 1.4 - rnd(i, 5) * 0.4) * (0.45 + 0.55 * tw_); c.fillStyle = i % 4 ? '#FFFFFF' : C.gold; c.save(); c.translate(px, py); c.rotate(rnd(i, 6) * 3); c.fillRect(-4, -4, 8, 8); c.restore(); }
  c.restore();
  c.fillStyle = 'rgba(215,245,250,0.30)'; c.strokeStyle = 'rgba(230,252,255,0.8)'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, wl, xa(wl), 26, 0, 0, 6.283); c.fill(); c.stroke();
  if (o.rip) { const [age, ra] = o.rip; for (let k = 0; k < 3; k++) { const r = (age * 260 - k * 50); if (r <= 0) continue; c.globalAlpha = ra * clamp(1 - r / 260); c.strokeStyle = '#F4FCFF'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, wl, Math.min(r, xa(wl)), Math.min(r, xa(wl)) * 0.12, 0, 0, 6.283); c.stroke(); } c.globalAlpha = 1; }
  // walls, rim, thick base, glossy highlights
  c.strokeStyle = 'rgba(240,250,255,0.85)'; c.lineWidth = 6; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-tw, top); c.lineTo(-bw, bot - 50); c.quadraticCurveTo(-bw, bot, -bw + 50, bot); c.lineTo(bw - 50, bot); c.quadraticCurveTo(bw, bot, bw, bot - 50); c.lineTo(tw, top); c.stroke();
  c.beginPath(); c.ellipse(0, top, tw, 30, 0, 0, 6.283); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.05)'; c.fill();
  c.fillStyle = 'rgba(225,248,252,0.22)'; c.beginPath(); c.ellipse(0, bot - 26, bw - 18, 22, 0, 0, 6.283); c.fill(); c.strokeStyle = 'rgba(240,250,255,0.5)'; c.lineWidth = 3; c.stroke();
  const hl = (x0, x1, a) => { const gg = c.createLinearGradient(x0, 0, x1, 0); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(0.5, `rgba(255,255,255,${a})`); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; };
  c.beginPath(); c.moveTo(-tw + 26, top + 40); c.lineTo(-tw + 70, top + 40); c.lineTo(-bw + 60, bot - 70); c.lineTo(-bw + 22, bot - 70); c.closePath(); hl(-tw + 20, -tw + 75, 0.42); c.fill();
  c.beginPath(); c.moveTo(tw - 52, top + 60); c.lineTo(tw - 36, top + 60); c.lineTo(bw - 26, bot - 90); c.lineTo(bw - 40, bot - 90); c.closePath(); hl(tw - 60, tw - 30, 0.3); c.fill();
  c.restore(); }
const GLX = CX, GLY = 900, SURF = [GLX, GLY + GL.wl];          // glass on the cover; its water surface on screen
function seaSalt(c, t, p) { // ILLUSTRATION: wind carries sea salt inland; specks thin out away from the coast. p = fade-in of the "inland fading" emphasis
  const X0 = 80, Y0 = 520, PW = 840, PH = 860, COAST = 730;
  c.save(); rr(c, X0, Y0, PW, PH, 30); c.clip();
  const sky = c.createLinearGradient(0, Y0, 0, Y0 + 520); sky.addColorStop(0, '#BFD9E6'); sky.addColorStop(1, '#EEF5F3'); c.fillStyle = sky; c.fillRect(X0, Y0, PW, PH);
  c.fillStyle = 'rgba(255,255,255,0.85)'; for (const [cx, cy, s] of [[300, 640, 1], [640, 600, 0.8]]) { c.beginPath(); for (const [dx, dy, r] of [[0, 0, 50], [50, -18, 42], [95, 4, 40], [-45, 8, 36]]) c.arc(cx + (dx + (t * 14) % 40) * s, cy + dy * s, r * s, 0, 6.283); c.fill(); }
  const land = c.createLinearGradient(0, 1020, 0, Y0 + PH); land.addColorStop(0, '#A8BE8C'); land.addColorStop(1, '#7F9B6A'); c.fillStyle = land;
  c.beginPath(); c.moveTo(X0, 1050); c.bezierCurveTo(250, 990, 380, 1060, 520, 1030); c.bezierCurveTo(620, 1010, 680, 1040, COAST, 1060); c.lineTo(COAST + 40, Y0 + PH); c.lineTo(X0, Y0 + PH); c.closePath(); c.fill();
  const sea = c.createLinearGradient(0, 1060, 0, Y0 + PH); sea.addColorStop(0, '#4D8FA5'); sea.addColorStop(1, '#2B6478'); c.fillStyle = sea;
  c.beginPath(); c.moveTo(COAST, 1060); c.bezierCurveTo(760, 1150, 720, 1260, COAST + 40, Y0 + PH); c.lineTo(X0 + PW, Y0 + PH); c.lineTo(X0 + PW, 1060); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 4; for (let k = 0; k < 6; k++) { const yy = 1100 + k * 45, ph = t * 2 + k; c.beginPath(); for (let x = COAST + 30 + (k % 2) * 20; x < X0 + PW; x += 6) c.lineTo(x, yy + Math.sin(x / 22 + ph) * 5); c.stroke(); }
  c.strokeStyle = 'rgba(70,120,150,0.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(150, 1100); c.bezierCurveTo(260, 1180, 330, 1150, 420, 1240); c.bezierCurveTo(500, 1310, 600, 1290, 700, 1370); c.stroke();
  for (const [hx, hy] of [[200, 1150], [360, 1110], [560, 1120], [470, 1250], [270, 1300]]) { c.fillStyle = '#5B4636'; c.fillRect(hx - 12, hy - 10, 24, 20); c.fillStyle = '#B8322A'; c.beginPath(); c.moveTo(hx - 16, hy - 10); c.lineTo(hx, hy - 24); c.lineTo(hx + 16, hy - 10); c.fill(); }
  // salt specks blown inland on the wind (no loop seam: each speck has its own speed and phase); density falls off from the coast
  for (let i = 0; i < 220; i++) { const sp = 120 + 90 * rnd(i, 21), L = PW + 200, x = X0 + PW + 60 - ((t * sp + rnd(i, 22) * L) % L), y = 700 + 600 * rnd(i, 23) + Math.sin(t * 2 + i) * 8;
    const inland = Math.max(0, COAST + 60 - x), keep = Math.exp(-inland / 170); if (rnd(i, 24) > keep) continue;
    c.save(); c.translate(x, y); c.rotate(rnd(i, 25) * 3 + t); c.fillStyle = '#FFFFFF'; c.strokeStyle = 'rgba(30,60,80,0.75)'; c.lineWidth = 2; c.fillRect(-6, -6, 12, 12); c.strokeRect(-6, -6, 12, 12); c.restore(); }
  for (let k = 0; k < 3; k++) { const yy = 760 + k * 120, x1 = X0 + PW - 40 - ((t * 160 + k * 230) % 300); arrowAlong(c, [[x1, yy], [x1 - 150, yy]], 0.8, C.goldDeep, 8); }
  c.restore(); c.strokeStyle = 'rgba(18,59,49,0.5)'; c.lineWidth = 4; rr(c, X0, Y0, PW, PH, 30); c.stroke();
  if (p > 0) { c.save(); c.globalAlpha = p; const x1 = COAST + 40, w = (x1 - X0) * eout(p), gb = c.createLinearGradient(X0, 0, x1, 0); gb.addColorStop(0, 'rgba(30,70,90,0.04)'); gb.addColorStop(1, 'rgba(30,70,90,0.95)');
    c.fillStyle = gb; rr(c, x1 - w, Y0 + PH + 34, w, 34, 17); c.fill(); c.strokeStyle = 'rgba(30,70,90,0.5)'; c.lineWidth = 3; rr(c, X0, Y0 + PH + 34, x1 - X0, 34, 17); c.stroke(); c.restore(); } }
function gauge(c, x, y0, y1, lev, ex, a = 1) { // ILLUSTRATION: a sample's salt level against the town's normal (dashed); ex 0..1 marks the excess red
  const w = 170, h = y1 - y0, NORM = 0.42, yN = y1 - h * NORM, yL = y1 - h * lev;
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,255,255,0.6)'; rr(c, x - w / 2, y0, w, h, 40); c.fill();
  c.save(); rr(c, x - w / 2, y0, w, h, 40); c.clip(); const g = c.createLinearGradient(0, yL, 0, y1); g.addColorStop(0, '#7FC3D3'); g.addColorStop(1, '#3E8FA5'); c.fillStyle = g; c.fillRect(x - w / 2, yL, w, y1 - yL);
  if (ex > 0 && yL < yN) { c.fillStyle = `rgba(184,50,42,${0.8 * ex})`; c.fillRect(x - w / 2, yL, w, yN - yL); }
  for (let i = 0; i < 40; i++) { const py = lerp(y1 - 10, y0 + 10, rnd(i, 31)); if (py < yL) continue; c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(x - w / 2 + 14 + (w - 36) * rnd(i, 32), py, 7, 7); }
  c.restore(); c.strokeStyle = '#123B31'; c.lineWidth = 6; rr(c, x - w / 2, y0, w, h, 40); c.stroke();
  for (let k = 1; k < 10; k++) { const yy = y1 - h * k / 10; c.beginPath(); c.moveTo(x + w / 2 - 30, yy); c.lineTo(x + w / 2, yy); c.lineWidth = 3; c.stroke(); }
  c.setLineDash([18, 12]); c.strokeStyle = C.goldDeep; c.lineWidth = 6; c.beginPath(); c.moveTo(x - w / 2 - 180, yN); c.lineTo(x + w / 2 + 40, yN); c.stroke(); c.setLineDash([]);
  label(c, 'NORMAL', x - w / 2 - 110, yN - 22, 38, C.goldDeep, 'InterX'); c.restore(); return { yN, yL }; }
function drop(c, x, y, s, col = '#7FC3D3') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.moveTo(0, -42); c.bezierCurveTo(16, -16, 30, 2, 30, 18); c.arc(0, 18, 30, 0, Math.PI); c.bezierCurveTo(-30, 2, -16, -16, 0, -42); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(-10, 14, 6, 11, 0.3, 0, 6.283); c.fill(); c.restore(); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
function frame0A(c, t, o = {}) { // "SEWAGE IN / CLEAR WATER?": a glass of clear water, alone under a cool light (original illustration)
  c.drawImage(BG.b, 0, 0); glowDot(c, GLX, GLY - 60, 0.32, 560, [150, 215, 228]);
  glass(c, GLX, GLY, 1, { t, salt: o.salt ?? 0, rip: o.rip }); headline(c, 'SEWAGE IN', 'CLEAR WATER?', o.ha ?? 1); }
const CH_EAST = [1250, 60, 1150, 1180];   // the coastal side of the 1890 normal-chlorine map, where the red isochlors crowd together
function frame0B(c, t, o = {}) { // "A MAP / OF SALT": the 1890 State Board of Health normal-chlorine map, cropped to the crowded coastal isochlors
  c.drawImage(BG.b, 0, 0); print_(c, CHL, CH_EAST, CX, 800, 900, -0.02, 1); tape(c, CX - 330, 346, 150, -0.1); tape(c, CX + 330, 338, 150, 0.1);
  headline(c, 'A MAP', 'OF SALT', o.ha ?? 1); }
const F0_WINNER = 'A';

// ---------- scenes ----------
const MEAS = ws(8) - 0.1, SALT = ws(10) - 0.1;
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail (A); slow push-in on the water surface; "Measure its salt": a lens, and the salt shows
  const z = 1 + 0.08 * pr(t, 0.3, T.ripple[1], lin); c.save(); c.translate(SURF[0], SURF[1]); c.scale(z, z); c.translate(-SURF[0], -SURF[1]);
  const drp = pr(t, T.ripple[0] - 0.25, T.ripple[0]);
  frame0A(c, t, { ha: 0, salt: pr(t, SALT - 0.15, SALT + 0.45), rip: t > T.ripple[0] - 0.02 ? [t - T.ripple[0] + 0.02, 1] : null });
  if (drp > 0 && drp < 1) drop(c, SURF[0], lerp(SURF[1] - 520, SURF[1] - 30, drp * drp), 0.9, '#BFE6EF');
  c.restore(); headline(c, 'SEWAGE IN', 'CLEAR WATER?', 1 - pr(t, 1.45, 1.8));
  const la = pr(t, MEAS, MEAS + 0.35, eout) * (1 - pr(t, T.ripple[0] - 0.3, T.ripple[0])); lens(c, lerp(760, 610, la), lerp(1280, 1040, la), 130, la, 0.8); }
const NAME = ws(13) - 0.1, Y87 = ws(12) - 0.1, MASS = ws(16) - 0.1;
function scene2(c, t) { // IN 1887, ELLEN SWALLOW RICHARDS HELPED LEAD A WATER SURVEY. — her portrait (frontispiece, Hunt 1912)
  c.drawImage(PAGE.doc, 0, 0); const z = lerp(1, 1.05, pr(t, T.ripple[0], T.slide[1], lin)); c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  photo(c, POR, 220, 510, 560, -0.025, 1, pr(t, NAME, NAME + 1.1, lin)); tape(c, 500, 502, 170, -0.04); c.restore();
  pill(c, '1887', CX, 1500, 60, pr(t, Y87, Y87 + 0.3, eout) * (1 - pr(t, MASS - 0.12, MASS))); pill(c, 'MASSACHUSETTS', CX, 1500, 56, pr(t, MASS, MASS + 0.3, eout)); }
const OVER = ws(27) - 0.1, SAMP = ws(30) - 0.1;
function scene3(c, t) { // THE LAB MEASURED THE SALT IN OVER 20,000 SAMPLES. — "The Water Laboratory" (Hunt 1912): the tagged sample jugs
  c.drawImage(BG.a, 0, 0); const k = pr(t, T.slide[0], T.tide[1], lin), z = lerp(1.04, 1.16, k); c.save(); c.translate(320, 1000); c.scale(z, z); c.translate(-320, -1000);
  const m = print_(c, LAB, [0, 0, 1600, 1087], CX, 960, 940, -0.015, 1); const [jx, jy] = m(215, 690); halo(c, jx, jy, 230, 0.22 * pr(t, OVER, OVER + 0.4)); ring(c, jx, jy, 175, pr(t, OVER, OVER + 0.5)); c.restore();
  const n = Math.round(20000 * eout(pr(t, OVER, SAMP + 0.15))), cnt = pr(t, OVER - 0.12, OVER);
  pill(c, 'MIT WATER LAB', CX, 1500, 52, pr(t, T.slide[1] - 0.1, T.slide[1] + 0.25, eout) * (1 - cnt)); pill(c, `${n.toLocaleString('en-US')}${n >= 20000 ? '+' : ''} SAMPLES`, CX, 1500, 56, cnt); }
const FADE = ws(35) - 0.1;
function sceneSea(c, t) { // SEA SALT BLOWS INLAND, FADING AWAY FROM THE COAST. — illustration (wind, sea, towns, salt specks thinning inland)
  c.drawImage(PAGE.cool, 0, 0); seaSalt(c, t, pr(t, FADE, FADE + 0.7, eout)); label(c, 'ILLUSTRATION', CX, 1600, 24, 'rgba(18,59,49,0.6)', 'Mono'); }
const MAPD = ws(41) - 0.1, NAT = ws(43) - 0.1, LINE = ws(45) - 0.1;
const CHX = (ax) => CX + (ax - 1200) * (1000 / 2400), CHY = (ay) => 940 + (ay - 802) * (1000 / 2400);
function sceneMap(c, t) { // THEY MAPPED THAT NATURAL LEVEL, LINE BY LINE. — the 1890 normal-chlorine map: title; 2.16 at Nantucket; east -> west to .10
  c.drawImage(BG.a, 0, 0); const k1 = eio(pr(t, NAT - 0.1, NAT + 0.55)), k2 = eio(pr(t, LINE, LINE + 0.85)), z = lerp(1, 2, k1);
  const fx = lerp(lerp(CX, CHX(1750), k1), CHX(520), k2), fy = lerp(lerp(940, CHY(1150), k1), CHY(745), k2);
  c.save(); c.translate(CX, 960); c.scale(z, z); c.translate(-fx, -fy);
  print_(c, CHL, [0, 0, 2400, 1604], CX, 940, 1000, 0, 1, { hl: [[...PP.title, pr(t, MAPD, MAPD + 0.4, eout)], [...PP.nantucket, pr(t, NAT + 0.3, NAT + 0.6, eout)], [...PP.cape, pr(t, NAT + 0.45, NAT + 0.75, eout)], [...PP.west, pr(t, LINE + 0.6, LINE + 0.85, eout)]] }); const mm = mapper([0, 0, 2400, 1604], CX, 940, 1000, 0);
  const [nx, ny] = mm(2116, 1501), [wx, wy] = mm(41, 738); ring(c, nx, ny, 26, pr(t, NAT + 0.3, NAT + 0.7), 1, 4); ring(c, wx, wy, 26, pr(t, LINE + 0.6, LINE + 1.0), 1, 4);
  c.restore(); }
const SALTR = ws(49) - 0.1, NORM = ws(51) - 0.1, SEW = ws(52) - 0.1;
function sceneGauge(c, t) { // WATER SALTIER THAN NORMAL POINTED TO SEWAGE. — illustration: a sample above the town's normal; the excess turns red; SEWAGE
  c.drawImage(PAGE.lab, 0, 0); const lev = lerp(0.04, 0.42, eout(pr(t, T.dive[0], T.dive[1] + 0.25))) + 0.36 * eout(pr(t, SALTR, SALTR + 0.7));
  gauge(c, 600, 600, 1340, lev, pr(t, NORM, NORM + 0.35)); stamp(c, ['SEWAGE'], 600, 1470, pr(t, SEW, SEW + 0.25), -0.07, '#B8322A');
  label(c, 'ILLUSTRATION', CX, 1600, 24, 'rgba(18,59,49,0.6)', 'Mono'); }
const FIRST = ws(59) - 0.1;
function sceneFirst(c, t) { // IT LED TO AMERICA'S FIRST STATE WATER STANDARDS. — the 1890 sample-places map; stamp FIRST IN THE NATION
  c.drawImage(BG.b, 0, 0); const z = lerp(1.0, 1.06, pr(t, T.turn[0], T.drop[1], lin)); c.save(); c.translate(CX, 930); c.scale(z, z); c.translate(-CX, -930);
  print_(c, BAS, [0, 0, 2400, 1631], CX, 930, 1000, 0.015, 1); tape(c, CX - 380, 592, 140, -0.12); tape(c, CX + 380, 600, 140, 0.1); c.restore();
  stamp(c, ['FIRST IN', 'THE NATION'], 690, 1380, pr(t, FIRST, FIRST + 0.25), -0.08, C.gold); label(c, 'SURVEY MAP, 1890', CX, 1600, 24, 'rgba(251,247,238,0.7)', 'Mono'); }
const LES = ws(63) - 0.1, PROB = ws(68) - 0.1, OUT = ws(69) - 0.1;
const DROPS = [180, 290, 400, 510, 620, 730, 830];
function scene7(c, t) { // LESSON: LEARN WHAT'S NORMAL, SO PROBLEMS STAND OUT. — her portrait; a row of drops on the normal line; one rises, red
  c.drawImage(PAGE.lesson, 0, 0); photo(c, POR, 330, 500, 340, 0.03, 1, pr(t, LES, LES + 1.0, lin)); tape(c, 500, 494, 130, 0.05);
  c.save(); c.fillStyle = '#0E2E27'; rr(c, 100, 1060, 800, 420, 36); c.fill(); c.strokeStyle = C.goldDeep; c.lineWidth = 6; rr(c, 100, 1060, 800, 420, 36); c.stroke(); c.restore();
  const up = eout(pr(t, PROB, PROB + 0.45)), Y = 1330; c.save(); c.setLineDash([16, 12]); c.strokeStyle = C.gold; c.lineWidth = 5; c.beginPath(); c.moveTo(140, Y + 48); c.lineTo(860, Y + 48); c.stroke(); c.restore();
  DROPS.forEach((dx, i) => { const odd = i === 4; drop(c, dx, Y - (odd ? 150 * up : 0) + Math.sin(t * 2 + i) * 3, 1, odd && up > 0 ? `rgb(${Math.round(lerp(127, 184, up))},${Math.round(lerp(195, 50, up))},${Math.round(lerp(211, 42, up))})` : '#7FC3D3'); });
  ring(c, DROPS[4], Y - 150 + 10, 70, pr(t, OUT, OUT + 0.4), 1, 6); label(c, 'NORMAL', 230, 1440, 28, 'rgba(241,180,68,0.85)', 'InterX'); }
function scene8(c, t) { // CTA (verified Aarambh listing line)
  c.drawImage(BG.a, 0, 0); const a = pr(t, T.cta[1], T.cta[1] + 0.5, eout);
  c.save(); c.globalAlpha = 0.5 + 0.5 * a; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.drawImage(icon, CX - 150, 600, 300, 300); c.restore();
  label(c, 'Download Aarambh', CX, 1060, 76, C.cream); label(c, 'to support livelihood tools', CX, 1134, 42, C.gold, 'InterX');
  label(c, 'Fund verified livelihood tools', CX, 1250, 32, 'rgba(251,247,238,0.85)', 'InterB'); label(c, 'and follow their impact.', CX, 1292, 32, 'rgba(251,247,238,0.85)', 'InterB');
  label(c, 'Get it on Google Play', CX, 1400, 28, 'rgba(251,247,238,0.65)', 'Mono');
}
// ---------- render: scenes + VOX-scrapbook transitions (ripple, slide, tide, unfold, dive, page turn, page drop, CTA slide) ----------
const bufA = createCanvas(W, H), bufB = createCanvas(W, H);
function render(c, t) {
  const at = (fn, buf) => { const x = buf.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; fn(x, t); return buf; };
  const ripple = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB); const [sx, sy] = SURF, R = 2300 * e;
    c.drawImage(a, 0, 0); c.save(); c.beginPath(); c.arc(sx, sy, Math.max(1, R), 0, 6.283); c.clip(); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.strokeStyle = '#E8F8FC'; for (let k = 0; k < 4; k++) { const r = R - k * 70; if (r <= 0) continue; c.globalAlpha = (0.85 - k * 0.2) * Math.sin(Math.PI * u); c.lineWidth = 16 - k * 3; c.beginPath(); c.arc(sx, sy, r, 0, 6.283); c.stroke(); } c.restore(); };
  const slide = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.translate(-W * e, 0); c.drawImage(a, 0, 0); c.restore(); c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.drawImage(b, W * (1 - e), 0); c.restore(); };
  const tide = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB); const ye = lerp(H + 160, -300, e);
    const edge = (off) => { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, ye + off + Math.sin(x / 90 + t * 9) * 26 + Math.sin(x / 37 + t * 5) * 9); c.lineTo(W, H); c.closePath(); };
    c.drawImage(a, 0, 0); c.save(); edge(240); c.clip(); c.drawImage(b, 0, 0); c.restore();
    c.save(); edge(0); c.clip(); const g = c.createLinearGradient(0, ye - 40, 0, ye + 260); g.addColorStop(0, 'rgba(232,248,252,0.95)'); g.addColorStop(0.18, 'rgba(110,180,200,0.92)'); g.addColorStop(1, 'rgba(43,100,120,0)');
    c.fillStyle = g; c.fillRect(0, ye - 60, W, 340); c.restore(); };
  const unfold = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(a, 0, 0); c.fillStyle = `rgba(1,20,16,${0.55 * e})`; c.fillRect(0, 0, W, H); const sy = lerp(0.82, 1, e), n = 4;
    for (let i = 0; i < n; i++) { const sx = i * W / n, dx = CX + (sx - CX) * e, dw = (W / n) * e; if (dw < 1) continue;
      c.save(); c.translate(0, H / 2); c.scale(1, sy); c.drawImage(b, sx, 0, W / n, H, dx, -H / 2, dw, H); c.fillStyle = i % 2 ? `rgba(0,0,0,${0.4 * (1 - e)})` : `rgba(255,255,255,${0.18 * (1 - e)})`; c.fillRect(dx, -H / 2, dw, H); c.restore(); } };
  const dive = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB), [px, py] = [CX, 960];
    const sb = lerp(0.55, 1, eout(pr(u, 0.35, 1))); c.drawImage(BG.b, 0, 0); c.save(); c.translate(CX, 1000); c.scale(sb, sb); c.translate(-CX, -1000); c.drawImage(b, 0, 0); c.restore();
    const s = 1 + 5 * u * u * u; c.save(); c.globalAlpha = 1 - pr(u, 0.4, 0.85); c.translate(px, py); c.scale(s, s); c.translate(-px, -py); c.drawImage(a, 0, 0); c.restore();
    glowDot(c, lerp(px, CX, pr(u, 0.3, 0.8)), lerp(py, 1000, pr(u, 0.3, 0.8)), 0.8 * Math.sin(Math.PI * u), 500); };
  const turn = (fa, fb, T0, T1) => { const u = (t - T0) / (T1 - T0), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(b, 0, 0); const f = lerp(W, 0, e); c.save(); c.beginPath(); c.rect(0, 0, f, H); c.clip(); c.drawImage(a, 0, 0); c.restore();
    const sg = c.createLinearGradient(f, 0, f + 80, 0); sg.addColorStop(0, 'rgba(2,34,28,0.4)'); sg.addColorStop(1, 'rgba(2,34,28,0)'); c.fillStyle = sg; c.fillRect(f, 0, 80, H);
    const fw = W - f; if (fw > 1) { const lift = Math.sin(Math.PI * u) * 40; c.save(); c.globalAlpha = 1 - pr(u, 0.85, 1); c.beginPath(); c.moveTo(f, 0); c.lineTo(f - fw * 0.5, -lift); c.lineTo(f - fw * 0.5, H + lift); c.lineTo(f, H); c.closePath();
      const bg = c.createLinearGradient(f - fw * 0.5, 0, f, 0); bg.addColorStop(0, '#E9E1CC'); bg.addColorStop(1, '#CFC5AC'); c.fillStyle = bg; c.fill(); c.restore(); } };
  const drop_ = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eout(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(a, 0, 0); c.fillStyle = `rgba(1,20,16,${0.45 * u})`; c.fillRect(0, 0, W, H);
    c.save(); c.translate(CX, H / 2 + lerp(-H * 1.05, 0, e)); c.rotate(lerp(-0.1, 0, e)); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 70; c.shadowOffsetY = 24; c.drawImage(b, -CX, -H / 2); c.restore(); };
  if (t < T.ripple[0]) return scene1(c, t);
  if (t < T.ripple[1]) return ripple(scene1, scene2, T.ripple[0], T.ripple[1]);
  if (t < T.slide[0]) return scene2(c, t);
  if (t < T.slide[1]) return slide(scene2, scene3, T.slide[0], T.slide[1]);
  if (t < T.tide[0]) return scene3(c, t);
  if (t < T.tide[1]) return tide(scene3, sceneSea, T.tide[0], T.tide[1]);
  if (t < T.unfold[0]) return sceneSea(c, t);
  if (t < T.unfold[1]) return unfold(sceneSea, sceneMap, T.unfold[0], T.unfold[1]);
  if (t < T.dive[0]) return sceneMap(c, t);
  if (t < T.dive[1]) return dive(sceneMap, sceneGauge, T.dive[0], T.dive[1]);
  if (t < T.turn[0]) return sceneGauge(c, t);
  if (t < T.turn[1]) return turn(sceneGauge, sceneFirst, T.turn[0], T.turn[1]);
  if (t < T.drop[0]) return sceneFirst(c, t);
  if (t < T.drop[1]) return drop_(sceneFirst, scene7, T.drop[0], T.drop[1]);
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
  const cues = { T, sewage: ws(4) - 0.05, measure: MEAS, salt: SALT, year: Y87, name: NAME, mass: MASS, lab: ws(21) - 0.1, over: OVER, samples: SAMP, wind: ws(31) - 0.1, fading: FADE,
    mapped: MAPD, natural: NAT, line: LINE, saltier: SALTR, normal: NORM, sewer: SEW, first: FIRST, lesson: LES, problems: PROB, standout: OUT };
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
  for (const tt of arg('--times', '0,0.9,1.7,2.4,2.9,3.1,3.35,3.5,4.2,5.6,7.0,8.1,8.6,9.6,10.4,11.0,11.4,11.9,12.8,13.9,14.6,14.8,15.3,15.9,16.6,17.2,17.6,17.8,18.4,19.3,19.8,20.4,20.7,21.4,22.3,23.1,23.5,24.4,25.9,26.5,26.8,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
