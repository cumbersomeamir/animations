// Aarambh english-36 30 s #01 — László Bíró and the rotating ball that made his ballpoint pen practical.
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. Topic as briefed (not previously delivered; context/50).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: why does your pen write with a tiny ball? -> journalist László Bíró saw newspaper ink dry fast, without smudging -> but it was too
// thick to flow through a fountain pen -> his 1938 patent: a tiny ball, free to turn in the tip -> rolling, it carries thick ink from inside
// onto the paper -> sealed behind the ball, the ink won't dry out (his own words: "hermetically closed ... it will not become dry") -> lesson:
// if a better material won't fit, redesign the tool (his pen on sale in a 1945 Birome ad) -> CTA.
// Pictures: GB 498,997 "Improved Fountain Pen" (applied 15 June 1938; DPMA copy of the 1939 print; Crown copyright expired); Revista Leoplán
// Birome advertisement, 1945 (Commons, PD-AR anonymous + PD-1996); portrait c. 1950s (Commons "Laszlo biro inventor.jpg", PD-AR-Photo +
// PD-1996), cropped above the mouth so the cigarette holder in the original is left out. The pen, ball, nib, newspaper, cut-away, air and labels
// are original illustrations.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 78 words: tiny.en hears the name as "Los Lo Biro")
  [0, 8, ['Why does your pen', 'write with a tiny ball?']],
  [9, 12, ['Journalist', 'László Bíró']],
  [13, 17, ['saw newspaper ink', 'dry fast,']],
  [18, 19, ['without smudging.']],
  [20, 24, ['But it was too thick']],
  [25, 30, ['to flow through', 'a fountain pen.']],
  [31, 33, ['His 1938 patent:']],
  [34, 42, ['a tiny ball, free', 'to turn in the tip.']],
  [43, 47, ['Rolling, it carries', 'thick ink']],
  [48, 52, ['from inside', 'onto the paper.']],
  [53, 56, ['Sealed behind', 'the ball,']],
  [57, 61, ["the ink won't dry out."]],
  [62, 68, ['Lesson: if a better', "material won't fit,"]],
  [69, 71, ['redesign the tool.']],
  [72, 77, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 9: SENT[1].start, 20: SENT[2].start, 31: SENT[3].start, 43: SENT[4].start, 53: SENT[5].start, 62: SENT[6].start, 72: SENT[7].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  push: [SENT[1].start - 0.32, SENT[1].start],          // push up to the newspaper page
  slide: [SENT[2].start - 0.33, SENT[2].start - 0.02],  // slide to the fountain-pen nib
  turn: [SENT[3].start - 0.3, SENT[3].start],           // page turn to his 1938 patent
  dive: [SENT[4].start - 0.35, SENT[4].start + 0.1],    // dive into the ball of his Fig. 2 -> the cut-away
  slide2: [SENT[6].start - 0.35, SENT[6].start - 0.02], // slide to the lesson page (the 1945 ad)
  cta: [SENT[7].start - 0.4, SENT[7].start],
};

// ---------- assets (see README for sources and licences) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/biro-portrait-c1950s-pd-ar.jpg'));    // 1100x1002 (c. 1950s; cropped above the mouth)
const GBH = await loadImage(path.join(ROOT, 'assets/gb498997-1938-p1-header-pd.jpg'));   // 1390x765 (header, date, opening statement)
const GBD = await loadImage(path.join(ROOT, 'assets/gb498997-1938-p1-dry-pd.jpg'));      // 610x114 ("hermetically closed ... not become dry")
const GBS = await loadImage(path.join(ROOT, 'assets/gb498997-1938-sheet-pd.jpg'));       // 1280x2060 (drawing sheet: Fig. 1 pen, Fig. 2 ball)
const AD = await loadImage(path.join(ROOT, 'assets/birome-1945-leoplan-ad-pd-ar.jpg'));  // 1280x1690 (Birome advertisement, 1945)
const GB = { date: [380, 795, 130, 42], journalist: [506, 660, 459, 32], ball2: [945, 1150, 50] }; // asset px: "Application Date: June 15, 1938."; "Journalist,"; Fig. 2 ball (x, y, r)
const ADP = { tip: [744, 1070], seca: [538, 846, 1325, 32] }; // ad px: the drawn pen's ball point; "Seca en el acto"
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
const PAGE = { doc: makePaper(5, '#FBF3E2'), news: makePaper(8, '#EEE8D9'), lesson: makePaper(11, '#FFFBF0') };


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

// ---------- this episode's illustrations ----------
const INK = '#1C2A6E', INK2 = '#3550C0', BRASS = ['#6B4712', '#C98A22', '#FFE7A8', '#D9A441', '#5E3E0F'];
function brassGrad(c, x0, y0, x1, y1) { const g = c.createLinearGradient(x0, y0, x1, y1); BRASS.forEach((col, i) => g.addColorStop(i / 4, col)); return g; }
function tornPath(c, x0, y0, x1, y1, seed, jag) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); const n = 22;
  for (let k = 0; k <= n; k++) c.lineTo(lerp(x1, x0, k / n), y1 + (rnd(k, seed) - 0.5) * jag); c.closePath(); }
function tornPrint(c, img, x, y, w, rot = 0, a = 1, seed = 3) { // archival photo print, white border, torn bottom edge (his portrait stops above the mouth)
  if (a <= 0) return; const h = w * img.height / img.width, b = 12; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot);
  tornPath(c, -w / 2 - b, -h / 2 - b, w / 2 + b, h / 2 - 1, seed, 12); c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = '#FFFFFF'; c.fill(); c.restore();
  c.save(); tornPath(c, -w / 2, -h / 2, w / 2, h / 2 - 6, seed, 12); c.clip(); c.drawImage(img, -w / 2, -h / 2, w, h); c.restore(); c.restore(); }
function steelBall(c, x, y, r, th = 0, o = {}) { // a polished steel ball; th = rotation (marks turn with it); o.glow gold glow; o.gold gold tint
  if (o.glow) glowDot(c, x, y, o.glow, r * 2.8);
  c.save(); const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.25, '#E4EAEE'); g.addColorStop(0.72, '#8C99A3'); g.addColorStop(1, '#36414A');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 6.283); c.clip();
  for (let i = 0; i < 18; i++) { const q = r * Math.sqrt(rnd(i, 5)) * 0.9, an = rnd(i, 9) * 6.283 + th;
    c.fillStyle = `rgba(30,40,52,${0.16 + 0.14 * rnd(i, 2)})`; c.beginPath(); c.arc(x + Math.cos(an) * q, y + Math.sin(an) * q, r * (0.025 + 0.03 * rnd(i, 4)), 0, 6.283); c.fill(); }
  c.strokeStyle = 'rgba(40,50,62,0.12)'; c.lineWidth = Math.max(1.5, r * 0.03); for (let k = 0; k < 3; k++) { c.beginPath(); c.ellipse(x, y, r * 0.97, r * 0.32, th + k * 2.094, 0, 6.283); c.stroke(); }
  if (o.gold) { c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(241,180,68,${0.75 * o.gold})`; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = 'source-over'; }
  c.restore();
  const sg = c.createRadialGradient(x - r * 0.38, y - r * 0.42, 0, x - r * 0.38, y - r * 0.42, r * 0.36); sg.addColorStop(0, 'rgba(255,255,255,0.95)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = sg; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); c.restore(); }
function scriptPt(u, x0, y0, len, amp) { // a looping handwritten line, u 0..1
  const k = 6.283 * 4.5 * u; return [x0 + len * u - amp * 0.95 * Math.sin(k), y0 - amp * (0.5 - 0.5 * Math.cos(k)) - amp * 0.2 * Math.sin(6.283 * 1.3 * u)]; }
function inkLine(c, x0, y0, len, amp, u0, u1, col = INK, lw = 9, a = 1) { if (u1 <= u0 || a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); const n = Math.max(2, Math.ceil((u1 - u0) * 300)); for (let k = 0; k <= n; k++) { const [x, y] = scriptPt(lerp(u0, u1, k / n), x0, y0, len, amp); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore(); }
const PEN_U = [0.62 / Math.hypot(0.62, 0.785), -0.785 / Math.hypot(0.62, 0.785)];
function heroPen(c, bx, by, r, th, glow) { // the ballpoint as a hero object: brass cone, lacquered barrel, gold ring; the ball at (bx, by)
  const [ux, uy] = PEN_U, nx = -uy, ny = ux, P = (d, s) => [bx + ux * d + nx * s, by + uy * d + ny * s];
  const quad = (d0, d1, s0, s1) => { c.beginPath(); c.moveTo(...P(d0, -s0)); c.lineTo(...P(d1, -s1)); c.lineTo(...P(d1, s1)); c.lineTo(...P(d0, s0)); c.closePath(); };
  c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 60; c.shadowOffsetY = 30;
  let g = c.createLinearGradient(...P(0, -96), ...P(0, 96)); g.addColorStop(0, '#04100C'); g.addColorStop(0.3, '#2F5146'); g.addColorStop(0.5, '#0E211B'); g.addColorStop(1, '#020806');
  c.fillStyle = g; quad(340, 1600, 96, 96); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.fillStyle = brassGrad(c, ...P(0, -100), ...P(0, 100)); quad(318, 368, 100, 100); c.fill();
  c.fillStyle = brassGrad(c, ...P(0, -84), ...P(0, 84)); quad(r * 0.5, 320, r * 0.9, 84); c.fill();
  c.strokeStyle = 'rgba(255,240,200,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(...P(r * 0.6, -r * 0.55)); c.lineTo(...P(316, -50)); c.stroke(); c.restore();
  steelBall(c, bx, by, r, th, { glow }); }
function paperStrip(c, y, a = 1) { c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 50; c.shadowOffsetY = 20; c.fillStyle = '#FBF5E6';
  c.beginPath(); c.moveTo(-20, y - 120); c.lineTo(W + 20, y - 150); c.lineTo(W + 20, y + 130); c.lineTo(-20, y + 160); c.closePath(); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.save(); c.clip(); c.globalAlpha = 0.2 * a; c.globalCompositeOperation = 'multiply'; c.fillStyle = c.createPattern(paperTex, 'repeat'); c.fillRect(0, y - 160, W, 330); c.restore();
  c.strokeStyle = 'rgba(70,110,160,0.28)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { const yy = y - 70 + k * 80; c.beginPath(); c.moveTo(-20, yy + 10); c.lineTo(W + 20, yy - 18); c.stroke(); } c.restore(); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const PA = { x0: 100, y0: 1150, len: 520, amp: 42, r: 74 }; // the hero ball writes this looping line
const PORA = { x: 270, y: 665, w: 380, rot: -0.055 };
function frame0A(c, t, o = {}) { // candidate A — "WHY A / BALL?": a lit macro ballpoint tip writing on paper; his portrait
  c.drawImage(BG.a, 0, 0); const u = o.u ?? 0.62, [ex, ey] = scriptPt(u, PA.x0, PA.y0, PA.len, PA.amp), bx = ex, by = ey - PA.r * 0.92;
  glowDot(c, bx + 80, by - 140, 0.42, 820, [236, 160, 60]);
  tornPrint(c, POR, PORA.x, PORA.y, PORA.w, PORA.rot, 1, 4); tape(c, PORA.x - 20, PORA.y - 175, 150, -0.12);
  paperStrip(c, 1150); inkLine(c, PA.x0, PA.y0, PA.len, PA.amp, 0, u, INK, 12);
  heroPen(c, bx, by, PA.r, (u - 0.62) * PA.len / PA.r, o.glow ?? 0.55);
  headline(c, 'WHY A', 'BALL?', o.ha ?? 1); }
const FB = { x: 650, y: 1010, w: 640, rot: 0.03, src: [770, 1010, 380, 400] }; // Fig. 2 of his 1938 drawing sheet (asset px)
function frame0B(c, t, o = {}) { // candidate B — "THE BALL / THAT WRITES": his own 1938 Fig. 2 (the ball in the point), lit, the ball gold; his portrait
  c.drawImage(BG.a, 0, 0); glowDot(c, FB.x, FB.y, 0.4, 720, [236, 160, 60]);
  const m = print_(c, GBS, FB.src, FB.x, FB.y, FB.w * (o.zs ?? 1), FB.rot, 1), [bx, by] = m(GB.ball2[0], GB.ball2[1]), br = GB.ball2[2] * FB.w * (o.zs ?? 1) / FB.src[2];
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(241,180,68,0.85)'; c.beginPath(); c.arc(bx, by, br * 0.97, 0, 6.283); c.fill(); c.restore(); glowDot(c, bx, by, o.glow ?? 0.55, br * 3);
  tornPrint(c, POR, 250, 690, 360, -0.06, 1, 4); tape(c, 240, 528, 140, -0.1);
  headline(c, 'THE BALL', 'THAT WRITES', o.ha ?? 1); }
const F0_WINNER = 'A'; // qa/thumbnail_candidates.txt

// ---------- scenes (each draws the full frame; t is global time) ----------
const HA = we(8) - 0.3, WR = ws(4) - 0.1, TB = ws(7) - 0.1;
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail; the ball writes on; it glows on "tiny ball"
  const o = { ha: 1 - pr(t, HA, HA + 0.3), u: lerp(0.62, 1, pr(t, WR, T.push[1], lin)), glow: 0.55 + 0.4 * pr(t, TB, TB + 0.3) * (1 - 0.3 * Math.sin(t * 9) ** 2), zs: 1 + 0.03 * pr(t, 0, T.push[0], lin) };
  if (F0_WINNER === 'A') frame0A(c, t, o); else frame0B(c, t, o); dust(c, t, 3, 0.6); }

const JN = ws(9) - 0.1, NP = ws(14) - 0.1, DRY = ws(16) - 0.1, SMG = ws(18) - 0.1, NEWS = { x: CX, y: 1250, w: 820, h: 520 };
function newspaper(c, x, y, w, h) { // an original newsprint page: rules, a bold headline, columns of type, a photo block (no masthead, no readable text)
  c.save(); c.translate(x, y); c.rotate(0.012); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = '#F1ECDF'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'rgba(0,0,0,0)';
  c.fillStyle = '#1A1A1A'; c.fillRect(-w / 2 + 30, -h / 2 + 96, w - 60, 5); c.fillRect(-w / 2 + 30, -h / 2 + 106, w - 60, 2);
  [[-w / 2 + 34, 210], [-w / 2 + 268, 170], [-w / 2 + 462, 250]].forEach(([x0, ww]) => { rr(c, x0, -h / 2 + 130, ww, 54, 6); c.fill(); });
  const cw = (w - 60 - 40) / 3; for (let col = 0; col < 3; col++) { const x0 = -w / 2 + 30 + col * (cw + 20);
    for (let k = 0; k < 15; k++) { const yy = -h / 2 + 216 + k * 19; if (col === 1 && k > 2 && k < 9) continue; const ww = cw * (k % 5 === 4 ? 0.6 : 0.92 + 0.08 * rnd(k, col));
      c.fillStyle = 'rgba(30,30,30,0.6)'; c.fillRect(x0, yy, ww, 8); } }
  c.fillStyle = 'rgba(30,30,30,0.28)'; c.fillRect(-w / 2 + 30 + cw + 20, -h / 2 + 270, cw, 112); c.restore(); }
function finger(c, x, y, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(0.32); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 30; c.shadowOffsetY = 14;
  const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#A8714F'); g.addColorStop(0.5, '#E4B08C'); g.addColorStop(1, '#A06A48'); c.fillStyle = g; rr(c, -58, -44, 116, 640, 58); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.fillStyle = 'rgba(255,226,206,0.85)'; rr(c, -38, -30, 76, 86, 32); c.fill(); c.strokeStyle = 'rgba(120,70,40,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-30, 150); c.quadraticCurveTo(0, 162, 30, 150); c.stroke(); c.restore(); }
function scene2(c, t) { // JOURNALIST LÁSZLÓ BÍRÓ SAW NEWSPAPER INK DRY FAST, WITHOUT SMUDGING — his patent names him "Journalist"; a swipe test: print stays crisp, wet pen ink smears
  c.drawImage(PAGE.news, 0, 0);
  const k = pr(t, NP, NP + 0.65), z = lerp(1, 1.14, k); // a gentle push onto the page, anchored at y 600 so his portrait stays below the caption band
  c.save(); c.translate(CX, 600); c.scale(z, z); c.translate(-CX, -600); c.drawImage(PAGE.news, 0, 0);
  newspaper(c, NEWS.x, NEWS.y, NEWS.w, NEWS.h);
  const nx0 = NEWS.x - 330, ny0 = NEWS.y + 40, fxp = lerp(NEWS.x - NEWS.w / 2 - 80, NEWS.x + NEWS.w / 2 + 80, pr(t, DRY, SMG + 0.45, eio)); // the wet fountain-pen note in the top margin; the swipe
  c.save(); c.beginPath(); c.rect(fxp, 0, W, H); c.clip(); inkLine(c, nx0, ny0, 600, 34, 0, 1, INK2, 10); c.restore();
  c.save(); c.beginPath(); c.rect(0, 0, fxp, H); c.clip(); for (let s = 0; s < 8; s++) inkLine(c, nx0 + s * 11, ny0 + s * 2, 600, 34, 0, 1, INK2, 11 + 2 * s, 0.17); c.restore();
  print_(c, GBH, [60, 404, 640, 72], CX + 30, 860, 860, -0.02, 1, { hl: [[GB.journalist[0], GB.journalist[1], GB.journalist[2], GB.journalist[3], pr(t, JN + 0.15, JN + 0.6, eout)]] });
  tornPrint(c, POR, 250, 640, 330, -0.05, 1, 6); tape(c, 250, 500, 130, 0.08);
  finger(c, fxp, ny0 - 20, pr(t, DRY - 0.15, DRY + 0.1) * (1 - pr(t, SMG + 0.35, SMG + 0.6)));
  c.restore();
  pill(c, 'DRIES FAST', CX, 1700, 56, pr(t, DRY + 0.35, DRY + 0.6, eout)); }

const DROP = SENT[2].start + 0.02, THK = ws(23) - 0.1, FLW = ws(26) - 0.1, NB = { x: CX, y: 640, s: 1.9 };
function nib(c, x, y, s) { // a gold fountain-pen nib, front view, tip down at (x, y + 380 s); the grip section above
  c.save(); c.translate(x, y); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 16;
  let g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#030806'); g.addColorStop(0.35, '#2F5146'); g.addColorStop(0.55, '#0E211B'); g.addColorStop(1, '#020604');
  c.fillStyle = g; rr(c, -150, -420, 300, 410, 26); c.fill();
  c.fillStyle = brassGrad(c, -132, 0, 132, 0); c.beginPath(); c.moveTo(-132, -10); c.bezierCurveTo(-132, 120, -92, 240, 0, 380); c.bezierCurveTo(92, 240, 132, 120, 132, -10); c.closePath(); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.strokeStyle = 'rgba(90,60,15,0.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-100, 40); c.bezierCurveTo(-90, 150, -50, 250, 0, 330); c.moveTo(100, 40); c.bezierCurveTo(90, 150, 50, 250, 0, 330); c.stroke();
  c.fillStyle = '#1B1206'; c.beginPath(); c.arc(0, 120, 15, 0, 6.283); c.fill(); c.strokeStyle = '#1B1206'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 135); c.lineTo(0, 380); c.stroke(); c.restore(); }
function blob(c, x, y, r, t, sq = 0, tongue = 0) { // a glossy drop of thick ink; sq squash on landing; tongue = how far it pushes into the slit
  c.save(); c.translate(x, y); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = INK; c.beginPath();
  for (let i = 0; i <= 48; i++) { const an = i / 48 * 6.283, w = 1 + 0.06 * Math.sin(an * 3 + t * 5) + 0.04 * Math.sin(an * 5 - t * 3); c.lineTo(Math.cos(an) * r * w * (1 + 0.35 * sq), Math.sin(an) * r * w * (1 - 0.3 * sq) + (Math.sin(an) > 0.95 ? tongue * Math.pow((Math.sin(an) - 0.95) / 0.05, 2) : 0)); }
  c.closePath(); c.fill(); c.shadowColor = 'rgba(0,0,0,0)'; const hg = c.createRadialGradient(-r * 0.35, -r * 0.4, 0, -r * 0.35, -r * 0.4, r * 0.5); hg.addColorStop(0, 'rgba(200,215,255,0.75)'); hg.addColorStop(1, 'rgba(200,215,255,0)');
  c.fillStyle = hg; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill(); c.restore(); }
function scene3(c, t) { // BUT IT WAS TOO THICK TO FLOW THROUGH A FOUNTAIN PEN — a drop of thick ink lands on the nib and sits; it can't run down the slit
  c.drawImage(BG.b, 0, 0); glowDot(c, CX, 1000, 0.35, 650, [236, 160, 60]);
  nib(c, NB.x, NB.y, NB.s); const hy = NB.y + 120 * NB.s;
  const f = pr(t, DROP, DROP + 0.42, (u) => u * u), land = pr(t, DROP + 0.42, DROP + 0.75), by = lerp(330, hy - 30, f), sq = f >= 1 ? Math.sin(Math.PI * land) * 0.7 * (1 - land) + 0.25 : 0;
  const push = pr(t, FLW, FLW + 0.35) * (1 - pr(t, FLW + 0.55, FLW + 1.0)); glowDot(c, CX, hy + 60, 0.25 * push, 160, [120, 150, 255]);
  blob(c, CX, by, 96, t, sq, 80 * push);
  c.save(); c.globalAlpha = 0.55 * pr(t, THK, THK + 0.3); c.setLineDash([10, 10]); c.strokeStyle = C.cream; c.lineWidth = 4; c.beginPath(); c.moveTo(CX + 24, hy + 120); c.lineTo(CX + 24, NB.y + 360 * NB.s); c.stroke(); c.restore();
  pill(c, 'TOO THICK', CX, 1590, 56, pr(t, THK, THK + 0.25, eout)); }

const DATE = ws(32) - 0.1, BALL4 = ws(34) - 0.1, TURN4 = ws(39) - 0.15, S4 = { hx: CX, hy: 770, hw: 900, hr: -0.012, sx: 600, sy: 1330, sw: 640, sr: 0.025 };
function s4cam(t) { const ms = mapper([0, 0, GBS.width, GBS.height], S4.sx, S4.sy, S4.sw, S4.sr), [bx, by] = ms(GB.ball2[0], GB.ball2[1]), k = pr(t, BALL4 - 0.15, BALL4 + 0.6);
  const mh = mapper([0, 0, GBH.width, GBH.height], S4.hx, S4.hy, S4.hw, S4.hr), [dx, dy] = mh((GB.date[0] + GB.date[1]) / 2, GB.date[2]), kd = pr(t, DATE + 0.05, DATE + 0.6);
  const fx0 = lerp(CX, dx, kd), fy0 = lerp(980, dy, kd), z0 = lerp(1, 2.6, kd), ty0 = lerp(980, 860, kd);
  return { fx: lerp(fx0, bx, k), fy: lerp(fy0, by, k), tx: CX, ty: lerp(ty0, 1010, k), z: lerp(z0, 2.4, k), bx, by }; }
function spinArrows(c, x, y, r, p, th) { if (p <= 0) return; for (let k = 0; k < 2; k++) { const a0 = th + k * Math.PI, P = []; for (let i = 0; i <= 10; i++) { const an = a0 + i / 10 * 1.6; P.push([x + Math.cos(an) * r, y + Math.sin(an) * r]); } arrowAlong(c, P, p, C.gold, 8); } }
function scene4(c, t) { // HIS 1938 PATENT: A TINY BALL, FREE TO TURN IN THE TIP — GB 498,997: the date, then down and in on his Fig. 2; the ball turns
  c.drawImage(PAGE.doc, 0, 0); const q = s4cam(t);
  c.save(); c.translate(q.tx, q.ty); c.scale(q.z, q.z); c.translate(-q.fx, -q.fy); c.drawImage(PAGE.doc, 0, 0);
  const ms = print_(c, GBS, [0, 0, GBS.width, GBS.height], S4.sx, S4.sy, S4.sw, S4.sr, 1); tape(c, S4.sx + 230, S4.sy - 470, 150, 0.3);
  const [bx, by] = ms(GB.ball2[0], GB.ball2[1]), br = GB.ball2[2] * S4.sw / GBS.width, tb = pr(t, TURN4, TURN4 + 0.35);
  if (tb > 0) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(241,180,68,${0.85 * tb})`; c.beginPath(); c.arc(bx, by, br * 0.97, 0, 6.283); c.fill(); c.restore(); glowDot(c, bx, by, 0.5 * tb, br * 3);
    spinArrows(c, bx, by, br * 1.55, tb, -2.2 + 3.2 * (t - TURN4)); }
  ring(c, bx, by, br * 1.25, pr(t, BALL4 + 0.3, BALL4 + 0.8), 1 - tb, 3);
  print_(c, GBH, [0, 0, GBH.width, GBH.height], S4.hx, S4.hy, S4.hw, S4.hr, 1, { hl: [[...GB.date, pr(t, DATE, DATE + 0.45, eout)]], sweep: pr(t, SENT[3].start + 0.05, SENT[3].start + 1.0, lin) });
  tape(c, S4.hx - 330, S4.hy - 255, 150, -0.2); tape(c, S4.hx + 340, S4.hy - 250, 150, 0.22);
  c.restore(); }

const ROLL = ws(43) - 0.1, THI = ws(46) - 0.1, ONTO = ws(50) - 0.1, SEAL = ws(53) - 0.1, DRYO = ws(59) - 0.1, CB = { x: CX, y: 1120, r: 150 };
function rollDist(t) { const v = 300, u = clamp(t, 0, SEAL + 0.3) - ROLL; return u <= 0 ? 0 : u < 0.5 ? v * u * u : v * (u - 0.25); }
function hatch(c, path, x0, y0, x1, y1) { c.save(); path(); c.fillStyle = brassGrad(c, x0, 0, x1, 0); c.fill(); path(); c.clip(); c.strokeStyle = 'rgba(70,45,10,0.45)'; c.lineWidth = 4;
  for (let k = x0 - (y1 - y0); k < x1; k += 22) { c.beginPath(); c.moveTo(k, y1); c.lineTo(k + (y1 - y0), y0); c.stroke(); } c.restore(); }
function cutaway(c, t, lift = 0) { // the tip in section (after his Figs.): ink in the channel, the ball in its socket, the paper below; the ball rolls ink out
  const { x, y, r } = CB, d = rollDist(t), th = d / r, py = y + r + lift, gap = 9, R2 = r + gap, A = (deg) => deg * Math.PI / 180;
  // paper (in section) moving left; the written ink layer on it
  c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.fillStyle = '#FBF5E6'; c.fillRect(-300, py, 1700, 64); c.restore();
  c.fillStyle = 'rgba(150,130,100,0.35)'; for (let k = 0; k < 40; k++) { const xx = ((k * 61 - d) % 1700 + 1700) % 1700 - 300; c.fillRect(xx, py + 18 + (k % 3) * 14, 26, 3); }
  if (d > 0 && lift < 400) { c.fillStyle = INK; c.fillRect(x - d, py - 3, d, 8); glowDot(c, x, py, 0.6 * pr(t, ONTO, ONTO + 0.3) * (1 - pr(t, ONTO + 0.9, ONTO + 1.4)), 90); }
  // the ink: reservoir channel and the cavity behind the ball
  const chg = 0.35 * pr(t, THI, THI + 0.3) * (1 - pr(t, THI + 1.0, THI + 1.5));
  c.fillStyle = INK; c.fillRect(x - 42, 200, 84, y - r - 200 + 20); c.save(); c.beginPath(); c.arc(x, y, R2, A(-160), A(-20)); c.lineTo(x, y); c.closePath(); c.fill(); c.restore();
  if (chg > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = chg; c.fillStyle = INK2; c.fillRect(x - 42, 200, 84, y - r - 180); c.restore(); }
  c.fillStyle = 'rgba(200,215,255,0.25)'; c.fillRect(x - 30, 200, 10, y - r - 210);
  // the ball, with the ink film it carries clockwise from the top round to the paper
  steelBall(c, x, y, r, th, {});
  c.save(); c.beginPath(); c.arc(x, y, r, 0, 6.283); c.clip(); c.strokeStyle = INK; c.lineWidth = 16; c.globalAlpha = 0.92; c.beginPath(); c.arc(x, y, r - 4, A(-160), A(-20)); c.stroke();
  if (d > 0) { c.beginPath(); c.arc(x, y, r - 4, A(-20), A(92)); c.stroke(); c.setLineDash([18, 22]); c.lineDashOffset = -th * (r - 4); c.strokeStyle = INK2; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r - 4, A(-150), A(92)); c.stroke(); }
  c.restore();
  // the socket walls (hatched, as in his drawings): the lip curls past the middle of the ball
  const wall = (s) => () => { c.beginPath(); c.moveTo(x + s * 42, 200); c.lineTo(x + s * 330, 200); c.lineTo(x + s * (r + 34), y + r * 0.42); c.lineTo(x + s * R2 * Math.cos(A(24)), y + R2 * Math.sin(A(24)));
    if (s > 0) c.arc(x, y, R2, A(24), A(-70), true); else c.arc(x, y, R2, A(156), A(250), false); c.lineTo(x + s * 42, y - R2 * 0.94); c.closePath(); };
  hatch(c, wall(-1), x - 340, 200, x, y + r); hatch(c, wall(1), x, 200, x + 340, y + r);
  return { d, th, py }; }
function airDots(c, t, a) { if (a <= 0) return; const { x, y, r } = CB; // air knocks at the tip but can't get past the ball
  for (let i = 0; i < 16; i++) { const an = (0.08 + 0.84 * rnd(i, 21)) * Math.PI, dist = r + 22 + 30 * rnd(i, 22) + 170 * Math.abs(Math.sin(t * (1.1 + 0.6 * rnd(i, 23)) + 6 * rnd(i, 24)));
    const px = x + Math.cos(an) * dist, py = y + Math.sin(an) * dist; c.save(); c.globalAlpha = a * 0.75; c.fillStyle = C.cream; c.beginPath(); c.arc(px, py, 7 + 5 * rnd(i, 25), 0, 6.283); c.fill(); c.restore(); } }
function scene5(c, t) { // ROLLING, IT CARRIES THICK INK FROM INSIDE ONTO THE PAPER -> SEALED BEHIND THE BALL, THE INK WON'T DRY OUT — the cut-away
  c.drawImage(BG.b, 0, 0); glowDot(c, CX, 1050, 0.3, 700, [236, 160, 60]);
  const pull = pr(t, SEAL - 0.35, SEAL + 0.7), z = lerp(1.04, 0.86, pull) + 0.04 * pr(t, T.dive[1], SEAL, lin), lift = 420 * pull;
  c.save(); c.translate(CX, lerp(1010, 990, pull)); c.scale(z, z); c.translate(-CX, -lerp(1010, 1080, pull));
  const q = cutaway(c, t, lift); const { x, y, r } = CB;
  const ap = pr(t, THI + 0.1, THI + 0.55), bp = pr(t, THI + 0.5, ONTO + 0.2);
  arrowAlong(c, [[x, 420], [x, y - r - 40]], ap * (1 - pr(t, SEAL - 0.4, SEAL)), C.gold, 9);
  const P = []; for (let i = 0; i <= 14; i++) { const an = (-40 + i / 14 * 125) * Math.PI / 180; P.push([x + Math.cos(an) * (r + 60), y + Math.sin(an) * (r + 60)]); } if (bp > 0) arrowAlong(c, P.slice(0, 2 + Math.round(bp * 13)), 1 - pr(t, SEAL - 0.4, SEAL), C.gold, 9);
  airDots(c, t, pr(t, SEAL - 0.1, SEAL + 0.4));
  ring(c, x, y, r + 14, pr(t, SEAL + 0.05, SEAL + 0.7), 1, 9); glowDot(c, x, y + r, 0.5 * pr(t, SEAL + 0.3, SEAL + 0.7), 140);
  c.restore();
  const ca = pr(t, DRYO - 0.1, DRYO + 0.3, eout); if (ca > 0) { c.save(); c.translate(0, 60 * (1 - ca));
    print_(c, GBD, [0, 0, GBD.width, GBD.height], CX, 1560, 800, -0.015, ca, { hl: [[0, 255, 54, 30, pr(t, DRYO + 0.1, DRYO + 0.45)], [0, 222, 84, 30, pr(t, DRYO + 0.4, DRYO + 0.8)]] }); c.restore(); } }

const LES = ws(62) - 0.1, MAT = ws(66) - 0.1, RED = ws(69) - 0.1, AP = { x: 590, y: 1000, w: 640, r: 0.028 };
function scene7(c, t) { // LESSON: IF A BETTER MATERIAL WON'T FIT, REDESIGN THE TOOL — his pen on sale in 1945: "Seca en el acto" (dries on the spot)
  c.drawImage(PAGE.lesson, 0, 0); const z = 1 + 0.05 * pr(t, T.slide2[0], T.cta[0], lin);
  c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000); c.drawImage(PAGE.lesson, 0, 0);
  const ma = print_(c, AD, [0, 0, AD.width, AD.height], AP.x, AP.y, AP.w, AP.r, 1, { sweep: pr(t, LES, LES + 1.2, lin), hl: [[...ADP.seca, pr(t, MAT, MAT + 0.4)]] });
  tape(c, AP.x + 250, AP.y - 430, 150, 0.25); tornPrint(c, POR, 235, 660, 330, -0.07, 1, 7); tape(c, 235, 518, 130, -0.15);
  const [px, py] = ma(...ADP.tip); ring(c, px, py, 64, pr(t, RED, RED + 0.5), 1, 7); c.restore();
  pill(c, '"dries on the spot"', CX, 1590, 48, pr(t, MAT + 0.2, MAT + 0.45, eout) * (1 - pr(t, RED - 0.2, RED)));
  stamp(c, ['REDESIGN', 'THE TOOL'], CX, 1560, pr(t, RED + 0.1, RED + 0.45, eout), -0.05, C.goldDeep, 'rgba(255,251,240,0.94)'); }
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
  const dive = (fa, fb, T0, T1, cx, cy) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.fillStyle = C.desk; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = e; const sb = lerp(0.82, 1, e); c.translate(CX, 900); c.scale(sb, sb); c.translate(-CX, -900); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.globalAlpha = 1 - e; const sa = 1 + 2.6 * e; c.translate(cx, cy); c.scale(sa, sa); c.translate(-cx, -cy); c.drawImage(a, 0, 0); c.restore(); c.globalAlpha = 1; };
  const q = s4cam(T.dive[0]), dx = q.tx + (q.bx - q.fx) * q.z, dy = q.ty + (q.by - q.fy) * q.z; // where his Fig. 2 ball sits on screen when the dive starts
  if (t < T.push[0]) return scene1(c, t);
  if (t < T.push[1]) return push(scene1, scene2, T.push[0], T.push[1]);
  if (t < T.slide[0]) return scene2(c, t);
  if (t < T.slide[1]) return slide(scene2, scene3, T.slide[0], T.slide[1]);
  if (t < T.turn[0]) return scene3(c, t);
  if (t < T.turn[1]) return turn(scene3, scene4, T.turn[0], T.turn[1]);
  if (t < T.dive[0]) return scene4(c, t);
  if (t < T.dive[1]) return dive(scene4, scene5, T.dive[0], T.dive[1], dx, dy);
  if (t < T.slide2[0]) return scene5(c, t);
  if (t < T.slide2[1]) return slide(scene5, scene7, T.slide2[0], T.slide2[1]);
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
  const cues = { T, headlineFade: HA, write: WR, tinyBall: TB, journalist: JN, newspaper: NP, dry: DRY, smudge: SMG, drop: DROP, thick: THK, flow: FLW,
    date: DATE, ball: BALL4, turn: TURN4, roll: ROLL, thickInk: THI, onto: ONTO, seal: SEAL, dryOut: DRYO, lesson: LES, material: MAT, redesign: RED };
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
  for (const tt of arg('--times', '0,1.5,2.55,3.4,4.9,5.9,6.9,7.62,8.6,9.4,10.45,11.4,12.9,13.9,14.95,15.9,17.0,17.9,19.2,20.6,21.5,22.1,23.0,24.0,25.4,26.4,26.85,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
