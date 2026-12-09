// Aarambh english-34 30 s #01 — Alexander Fleming and the mould that dissolved his germs: a chance observation he didn't ignore.
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. The briefed topic (Percy Spencer and microwave cooking, with the candy-bar check) was already episode 11 (context/22)
// and was suggested once before (episode 30, replaced by Pasteur), so this episode uses a substantially different, verified topic in the same genre,
// with the same "check the famous anecdote against the record" angle (context/48).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: something was dissolving the germs on Fleming's dish -> right around a stray mould the colonies had turned see-through (his 1929 Fig. 1)
// -> he later called it a chance observation, but he didn't ignore it (his 1929 paper) -> he grew the mould in broth, tested its juice on many germs
// (his Fig. 2) and named it penicillin (p. 227) -> in 1940 an Oxford team concentrated it into a medicine -> lesson: when something odd happens at
// work, don't ignore it; test it -> CTA.
// Pictures: Fleming's 1929 paper (British Journal of Experimental Pathology 10:226-236; Internet Archive scan) and two Imperial War Museums photos
// (TR 1468, 1943; D 17801); all public domain. The illustrated dish, flasks, vial, glow, rings and labels are original graphics.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 77 words: tiny.en splits "see-through" in two)
  [0, 4, ['Something was', 'dissolving the germs']],
  [5, 8, ['on Alexander', "Fleming's dish."]],
  [9, 13, ['Right around', 'a stray mould,']],
  [14, 19, ['the colonies had', 'turned see-through.']],
  [20, 26, ['Fleming later called it', 'a chance observation,']],
  [27, 31, ["but he didn't", 'ignore it.']],
  [32, 37, ['He grew the mould', 'in broth']],
  [38, 44, ['and tested its juice', 'on many germs.']],
  [45, 48, ['He named it', 'penicillin.']],
  [49, 53, ['In 1940,', 'an Oxford team']],
  [54, 58, ['concentrated it', 'into a medicine.']],
  [59, 65, ['Lesson: when something', 'odd happens at work,']],
  [66, 70, ["don't ignore it.", 'Test it.']],
  [71, 76, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 9: SENT[1].start, 20: SENT[2].start, 32: SENT[3].start, 49: SENT[4].start, 59: SENT[5].start, 71: SENT[6].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  dive: [SENT[1].start - 0.3, SENT[1].start + 0.12],    // dive into the dish, onto the mould
  slide: [SENT[2].start - 0.33, SENT[2].start - 0.02],  // slide to the scrapbook page: Fleming at his bench, his 1929 paper
  push: [SENT[3].start - 0.3, SENT[3].start - 0.03],    // push to the broth flask
  drop: [ws(39) - 0.3, ws(39) + 0.08],                   // a drop of the juice -> his Fig. 2 test plate
  turn: [SENT[4].start - 0.27, SENT[4].start + 0.03],   // page turn to 1940
  slide2: [SENT[5].start - 0.33, SENT[5].start],         // slide to the lesson page
  cta: [SENT[6].start - 0.4, SENT[6].start],
};

// ---------- assets (all public domain; see README) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/fleming-1943-iwm-tr1468-pd.jpg'));        // 1280x1818 (IWM TR 1468, 1943: Fleming holding a culture dish)
const LAB = await loadImage(path.join(ROOT, 'assets/fleming-lab-iwm-d17801-pd.jpg'));         // 1280x1332 (IWM D 17801: at his bench, St Mary's)
const P226 = await loadImage(path.join(ROOT, 'assets/fleming-1929-bjep-p226-title-pd.png'));  // 1900x985 (title, name, received date, opening paragraph)
const P227 = await loadImage(path.join(ROOT, 'assets/fleming-1929-bjep-p227-name-pd.png'));   // 1980x245 (the naming of "penicillin")
const FIGS = await loadImage(path.join(ROOT, 'assets/fleming-1929-bjep-plate-figs-pd.jpg'));  // 1770x2670 (plate page: Fig. 1 photo, Fig. 2 drawing)
const F1P = await loadImage(path.join(ROOT, 'assets/derived/fig1-plate-photo.png'));          // 978x989 (Fig. 1 photograph alone, levels stretched)
const PORC = [0.33, 0.265, 0.15]; // his face as fractions of TR 1468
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

// ---------- the dish: an original illustration of what his 1929 paper describes (golden staphylococcus colonies; a white, fluffy mould,
// dark green at the centre; the colonies around it becoming transparent) ----------
const DR = 420, MOULD = [-115, -140, 104], ZONE = 285; // dish radius, mould centre and radius, cleared-zone radius (dish-local px at cover scale)
const COL = (() => { const out = []; for (let i = 1; i < 4000 && out.length < 96; i++) { const a = rnd(i, 3) * 6.283, d = Math.sqrt(rnd(i, 4)) * (DR - 48), x = Math.cos(a) * d, y = Math.sin(a) * d;
  const dm = Math.hypot(x - MOULD[0], y - MOULD[1]); if (dm < MOULD[2] + 38 || out.some((o) => Math.hypot(o.x - x, o.y - y) < 36)) continue;
  out.push({ x, y, r: 8 + 8 * rnd(i, 5), dm, k: clamp((dm - MOULD[2] - 38) / (ZONE - MOULD[2] - 38)) }); } return out; })();
function colony(c, x, y, r, g) { // g: 0 = healthy (opaque, golden), 1 = dissolved (a transparent ghost)
  const a = 1 - g; if (a > 0.01) { c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(255,200,90,0.7)'; c.shadowBlur = 12; const cg = c.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
    cg.addColorStop(0, '#FFF6D6'); cg.addColorStop(0.55, '#F7C963'); cg.addColorStop(1, '#C98A22'); c.fillStyle = cg; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); c.restore(); }
  if (g > 0.01) { c.save(); c.globalAlpha = 0.7 * g; c.strokeStyle = '#F6E2B0'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, r * (1 + 0.12 * g), 0, 6.283); c.stroke(); c.globalAlpha = 0.1 * g; c.fillStyle = '#FFF4CF'; c.fill(); c.restore(); } }
function mould(c, x, y, r, t) {
  c.save(); c.shadowColor = 'rgba(255,255,255,0.45)'; c.shadowBlur = 34;
  for (let i = 0; i < 46; i++) { const a = i * 6.283 / 46 + 0.3 * Math.sin(i * 1.7), d = r * (0.78 + 0.22 * rnd(i, 9)) * 0.8 + 2.5 * Math.sin(t * 2 + i); c.fillStyle = `rgba(250,250,244,${0.55 + 0.4 * rnd(i, 10)})`;
    c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, r * 0.28, 0, 6.283); c.fill(); }
  c.shadowBlur = 0; const g = c.createRadialGradient(x, y, 0, x, y, r * 0.86); g.addColorStop(0, '#1D5A49'); g.addColorStop(0.42, '#3C8A71'); g.addColorStop(0.72, '#E6F0E8'); g.addColorStop(1, '#FFFFFF');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 0.86, 0, 6.283); c.fill();
  for (let i = 0; i < 70; i++) { const a = rnd(i, 11) * 6.283, d = r * 0.86 * Math.sqrt(rnd(i, 12)); c.fillStyle = `rgba(255,255,255,${0.28 * rnd(i, 13)})`; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 1.5 + 2 * rnd(i, 14), 0, 6.283); c.fill(); }
  c.restore(); }
function dish(c, x, y, s, dv, t = 0) { // centre x, y; scale s (1 = cover size); dv 0..1 = how far the dissolving has spread
  c.save(); c.translate(x, y); c.scale(s, s);
  c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.shadowOffsetY = 26; c.fillStyle = '#2A1A08'; c.beginPath(); c.arc(0, 0, DR + 16, 0, 6.283); c.fill(); c.restore();
  const g = c.createRadialGradient(-60, -80, 40, 0, 0, DR); g.addColorStop(0, '#8E5E1E'); g.addColorStop(0.7, '#5F3B10'); g.addColorStop(1, '#3A2208'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, DR, 0, 6.283); c.fill();
  const zg = c.createRadialGradient(MOULD[0], MOULD[1], MOULD[2], MOULD[0], MOULD[1], ZONE + 20); zg.addColorStop(0, `rgba(14,6,0,${0.62 * clamp(dv)})`); zg.addColorStop(0.8, `rgba(14,6,0,${0.4 * clamp(dv)})`); zg.addColorStop(1, 'rgba(14,6,0,0)');
  c.fillStyle = zg; c.beginPath(); c.arc(MOULD[0], MOULD[1], ZONE + 20, 0, 6.283); c.fill();
  for (const q of COL) colony(c, q.x, q.y, q.r, q.dm < ZONE ? clamp((dv - 0.55 * q.k) / 0.45) : 0);
  mould(c, MOULD[0], MOULD[1], MOULD[2], t);
  c.lineWidth = 14; c.strokeStyle = 'rgba(235,245,240,0.35)'; c.beginPath(); c.arc(0, 0, DR + 4, 0, 6.283); c.stroke();
  c.lineWidth = 6; c.strokeStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.arc(0, 0, DR - 10, 3.55, 4.55); c.stroke();
  c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,0.3)'; c.beginPath(); c.arc(0, 0, DR - 20, 0.35, 0.95); c.stroke();
  c.restore(); }
function headline(c, l1, l2, a = 1) { fitLabel(c, l1, CX, 1478, 168, 860, C.cream, a); fitLabel(c, l2, CX, 1628, 168, 860, C.gold, a); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const DA = { x: CX + 20, y: 960 }, DV0 = 0.55; // at frame 0 the inner colonies are already fading
function frame0A(c, t, o = {}) { // candidate A — "WHAT KILLED THE GERMS?": the dish, lit; a fluffy mould with a ring of fading colonies around it
  c.drawImage(BG.a, 0, 0); glowDot(c, DA.x, DA.y, 0.42 * (o.glow ?? 1), 640, [236, 160, 60]);
  dish(c, DA.x, DA.y, o.zs ?? 1, o.dv ?? DV0, t); headline(c, 'WHAT KILLED', 'THE GERMS?', o.ha ?? 1); }
const F1W = (() => { const cv = createCanvas(F1P.width, F1P.height), x = cv.getContext('2d'); x.drawImage(F1P, 0, 0); // warm duotone of the real photograph
  x.globalCompositeOperation = 'multiply'; x.fillStyle = '#FFD98C'; x.fillRect(0, 0, cv.width, cv.height); x.globalCompositeOperation = 'screen'; x.fillStyle = '#0A2A22'; x.fillRect(0, 0, cv.width, cv.height); return cv; })();
function frame0B(c, t, o = {}) { // candidate B — "MOULD VS GERMS": his own 1929 photograph of the culture plate (Fig. 1), warm duotone, the mould lit
  c.drawImage(BG.a, 0, 0); const w = 940 * (o.zs ?? 1), s = w / F1P.width, x0 = DA.x - 489 * s, y0 = DA.y - 494 * s;
  glowDot(c, DA.x, DA.y, 0.4 * (o.glow ?? 1), 640, [236, 160, 60]);
  c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 50; c.shadowOffsetY = 20; c.fillStyle = '#000'; c.beginPath(); c.arc(DA.x, DA.y, 470 * s, 0, 6.283); c.fill(); c.restore();
  c.save(); c.beginPath(); c.arc(DA.x, DA.y, 470 * s, 0, 6.283); c.clip(); c.drawImage(F1W, x0, y0, w, w * F1P.height / F1P.width); c.restore();
  glowDot(c, x0 + 464 * s, y0 + 181 * s, 0.35 * (o.glow ?? 1), 230, [255, 220, 150]);
  headline(c, 'MOULD', 'VS GERMS', o.ha ?? 1); }
const F0_WINNER = 'A';
const PORPOS = [190, 1490, 100];

// ---------- scenes (each draws the full frame; t is global time) ----------
const DIS0 = ws(2) - 0.15, DIS1 = we(8), HA = ws(4) + 0.05, PORIN = ws(6) - 0.12;
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail; the colonies around the mould keep dissolving; his portrait arrives with his name
  const ha = 1 - pr(t, HA, HA + 0.3), zs = 1 + 0.04 * pr(t, 0, T.dive[0], lin), glow = 1 + 0.15 * Math.sin(t * 2.4);
  if (F0_WINNER === 'A') frame0A(c, t, { ha, zs, glow, dv: lerp(DV0, 1, pr(t, DIS0, DIS1, lin)) }); else frame0B(c, t, { ha, zs, glow });
  circlePortrait(c, POR, ...PORC, ...PORPOS, pr(t, PORIN, PORIN + 0.35, eout)); }

const MS = 1.75, MC = [CX, 960]; // close-up: dish scale and where the mould sits
const AR = ws(10) - 0.1, MLB = ws(13) - 0.1, F1IN = ws(15) - 0.2, LYS = ws(18) - 0.1;
const FIG1 = [180, 60, 1460, 1150]; // Fig. 1 with its printed labels and caption (plate-figs px)
function scene2(c, t) { // RIGHT AROUND A STRAY MOULD, THE COLONIES HAD TURNED SEE-THROUGH — close-up, the cleared ring; then his own photograph (Fig. 1)
  c.drawImage(BG.b, 0, 0); const s = MS * (1 + 0.05 * pr(t, T.dive[0], T.slide[0], lin));
  glowDot(c, MC[0], MC[1], 0.35, 700, [236, 160, 60]);
  dish(c, MC[0] - MOULD[0] * s, MC[1] - MOULD[1] * s, s, 1, t);
  ring(c, MC[0], MC[1], ZONE * s, pr(t, AR, AR + 0.6, eout), 1 - pr(t, F1IN, F1IN + 0.3), 8);
  pill(c, 'mould', MC[0], MC[1] + MOULD[2] * s + 80, 50, pr(t, MLB, MLB + 0.2, eout) * (1 - pr(t, F1IN, F1IN + 0.2)));
  const fa = pr(t, F1IN, F1IN + 0.4, eout);
  if (fa > 0) { c.fillStyle = `rgba(1,20,16,${0.55 * fa})`; c.fillRect(0, 0, W, H);
    print_(c, FIGS, FIG1, CX, 1010 + 60 * (1 - fa), 960, -0.015, fa, { hl: [[1186, 1600, 414, 40, pr(t, LYS, LYS + 0.4, lin)], [1222, 1430, 448, 38, pr(t, LYS + 0.35, LYS + 0.6, lin)]] }); } }

const CH = ws(25) - 0.1, TTL = ws(27) - 0.12, AUT = ws(30) - 0.1;
function scene3(c, t) { // FLEMING LATER CALLED IT A CHANCE OBSERVATION, BUT HE DIDN'T IGNORE IT — at his bench; his 1929 paper lands on top
  c.drawImage(PAGE.doc, 0, 0); const sw = pr(t, T.slide[1], T.slide[1] + 1.1, lin);
  photo(c, LAB, CX - 380, 520, 760, -0.025, 1, sw); tape(c, CX - 300, 520, 170, -0.3); tape(c, CX + 330, 540, 170, 0.28);
  pill(c, '"a chance observation"', CX, 1420, 46, pr(t, CH, CH + 0.25, eout) * (1 - pr(t, TTL, TTL + 0.2)));
  const ta = pr(t, TTL, TTL + 0.4, eout);
  print_(c, P226, [100, 40, 1700, 400], CX, 1330 + 50 * (1 - ta), 940, 0.012, ta, { hl: [[602, 1195, 361, 52, pr(t, AUT, AUT + 0.45, lin)]] }); }

const GROW = ws(33) - 0.1, BROTH = ws(37) - 0.15;
function flask(c, x, y, sc, o = {}) { // original drawing: a conical (Erlenmeyer) flask; o.level 0..1, o.col broth colour, o.mat 0..1 mould mat, o.green 0..1
  c.save(); c.translate(x, y); c.scale(sc, sc);
  const body = () => { c.beginPath(); c.moveTo(-52, -330); c.lineTo(-52, -170); c.lineTo(-270, 250); c.quadraticCurveTo(-285, 290, -240, 292); c.lineTo(240, 292); c.quadraticCurveTo(285, 290, 270, 250); c.lineTo(52, -170); c.lineTo(52, -330); c.closePath(); };
  c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 50; c.shadowOffsetY = 24; body(); c.fillStyle = 'rgba(210,235,228,0.10)'; c.fill(); c.restore();
  const lv = o.level ?? 0.45, ly = lerp(292, -170, lv), hw = lerp(258, 52, (292 - ly) / 462);
  c.save(); body(); c.clip(); const g = c.createLinearGradient(0, ly, 0, 292); g.addColorStop(0, o.col ?? '#E8DBA6'); g.addColorStop(1, o.col2 ?? '#C9A64E'); c.fillStyle = g; c.fillRect(-300, ly, 600, 300);
  if ((o.mat ?? 0) > 0) { const th = 52 * o.mat; c.save(); c.shadowColor = 'rgba(255,255,255,0.4)'; c.shadowBlur = 16; for (let k = 0; k <= 30; k++) { const xx = -hw + (2 * hw * k) / 30; c.fillStyle = `rgba(248,248,242,${0.75 + 0.25 * rnd(k, 19)})`; c.beginPath(); c.arc(xx, ly - th * 0.35, th * (0.45 + 0.25 * rnd(k, 20)) + 4, 0, 6.283); c.fill(); } c.restore();
    if ((o.green ?? 0) > 0) for (let k = 0; k < 14; k++) { const xx = -hw * 0.85 + (1.7 * hw * k) / 13; c.fillStyle = `rgba(42,104,84,${0.85 * clamp(o.green * 1.4 - 0.3 * rnd(k, 17))})`; c.beginPath(); c.ellipse(xx, ly - th * 0.45, 20 + 12 * rnd(k, 18), 13 * o.mat + 3, 0, 0, 6.283); c.fill(); } }
  c.restore();
  body(); c.lineWidth = 7; c.strokeStyle = 'rgba(235,248,242,0.75)'; c.stroke();
  c.lineWidth = 10; c.strokeStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(-200, 200); c.lineTo(-70, -60); c.stroke();
  c.fillStyle = 'rgba(235,248,242,0.8)'; rr(c, -66, -350, 132, 26, 10); c.fill();
  c.restore(); }
function scene4a(c, t) { // HE GREW THE MOULD IN BROTH — the mould spreads over the broth as a white felt, turning dark green; the broth turns bright yellow
  c.drawImage(BG.b, 0, 0); glowDot(c, CX, 1010, 0.3, 620, [236, 180, 80]);
  const m = pr(t, GROW, GROW + 1.0, eout), gr = pr(t, GROW + 0.6, BROTH + 0.5, lin), yl = pr(t, BROTH - 0.2, BROTH + 0.6, lin);
  const col = `rgb(${Math.round(lerp(232, 246, yl))},${Math.round(lerp(219, 196, yl))},${Math.round(lerp(166, 52, yl))})`;
  flask(c, CX, 1040, 1.25 + 0.04 * pr(t, T.push[0], T.drop[0], lin), { level: 0.42, col, col2: yl > 0.5 ? '#D9A21E' : '#C9A64E', mat: m, green: gr }); }

const STRIP = ws(41) - 0.12, TEST = ws(42) - 0.1, NAMED = ws(46) - 0.15, PENH = ws(48) - 0.05;
const FIG2 = [100, 1380, 1220, 1220]; // Fig. 2 (plate-figs px)
const STREAKS = [[492, 1060, 1436, 1566], [772, 1140, 1596, 1694], [822, 1160, 1716, 1806], [842, 1218, 1862, 1946], [852, 1208, 2036, 2136], [762, 1198, 2196, 2296], [492, 1125, 2360, 2492]];
function scene4b(c, t) { // ...AND TESTED ITS JUICE ON MANY GERMS. HE NAMED IT PENICILLIN. — his Fig. 2: the germs grow toward the penicillin strip; many stop short
  c.drawImage(PAGE.doc, 0, 0);
  const m = print_(c, FIGS, FIG2, CX, 900, 800, 0, 1);
  const s2 = 800 / FIG2[2]; c.save(); c.translate(CX - 400 - FIG2[0] * s2, 900 - 400 - FIG2[1] * s2); c.scale(s2, s2); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(241,180,68,0.75)';
  STREAKS.forEach(([x0, x1, y0, y1], i) => { const p = pr(t, TEST + 0.13 * i, TEST + 0.13 * i + 0.55, eout), xe = lerp(x1, x0, p); if (x1 - xe > 1) { rr(c, xe, y0 + 6, x1 - xe, y1 - y0 - 12, 14); c.fill(); } }); // each germ streak, swept from the plate's edge toward the strip: many stop short
  c.restore();
  const sa = pr(t, STRIP, STRIP + 0.35) * (1 - 0.6 * pr(t, NAMED, NAMED + 0.3)); if (sa > 0) { const [ax, ay] = m(428, 1420), [bx, by] = m(494, 2492); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(241,180,68,${0.85 * sa})`; c.fillRect(ax - 8, ay, bx - ax + 16, by - ay); c.restore(); }
  const na = pr(t, NAMED, NAMED + 0.35, eout);
  print_(c, P227, [30, 181, 800, 57], CX, 1450 + 40 * (1 - na), 820, -0.01, na, { hl: [[226, 440, 210, 50, pr(t, PENH, PENH + 0.45, lin)]] }); }

const Y40 = ws(50) - 0.1, OXF = ws(52) - 0.1, CON = ws(54) - 0.1, MED = ws(58) - 0.1;
function vial(c, x, y, f, glow) { // original drawing: a small glass vial filling with the concentrate
  if (glow > 0) glowDot(c, x, y + 40, 0.6 * glow, 260, [241, 180, 68]);
  c.save(); c.translate(x, y); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; c.shadowOffsetY = 14; rr(c, -62, -110, 124, 250, 26); c.fillStyle = 'rgba(220,240,235,0.14)'; c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.save(); rr(c, -62, -110, 124, 250, 26); c.clip(); const ly = lerp(140, -80, clamp(f)); const g = c.createLinearGradient(0, ly, 0, 140); g.addColorStop(0, '#FFD45A'); g.addColorStop(1, '#E59A12'); c.fillStyle = g; c.fillRect(-70, ly, 140, 260); c.restore();
  rr(c, -62, -110, 124, 250, 26); c.lineWidth = 6; c.strokeStyle = 'rgba(235,248,242,0.8)'; c.stroke(); c.fillStyle = '#C98A22'; rr(c, -48, -150, 96, 44, 8); c.fill();
  c.lineWidth = 7; c.strokeStyle = 'rgba(255,255,255,0.4)'; c.beginPath(); c.moveTo(-38, -70); c.lineTo(-38, 90); c.stroke(); c.restore(); }
function scene5(c, t) { // IN 1940, AN OXFORD TEAM CONCENTRATED IT INTO A MEDICINE — 1940 / OXFORD; the broth shrinks into a small, glowing vial
  c.drawImage(BG.c, 0, 0); const cp = pr(t, CON, CON + 1.3, eio);
  flask(c, 330, 1080, 0.95, { level: lerp(0.42, 0.1, cp), col: `rgb(246,${Math.round(lerp(196, 160, cp))},${Math.round(lerp(52, 20, cp))})`, col2: '#D9901A' });
  if (cp > 0 && cp < 1) { c.save(); c.fillStyle = '#FFD45A'; c.shadowColor = 'rgba(255,200,90,0.9)'; c.shadowBlur = 14; for (let k = 0; k < 9; k++) { const u = (k / 9 + t * 1.6) % 1; const px = lerp(350, 760, u), py = lerp(735, 990, u) - Math.sin(Math.PI * u) * 110; c.globalAlpha = Math.sin(Math.PI * cp); c.beginPath(); c.arc(px, py, 11, 0, 6.283); c.fill(); } c.restore(); }
  vial(c, 760, 1150, cp, 0.4 * cp + 0.6 * pr(t, MED, MED + 0.3, eout) * (1 - 0.3 * pr(t, MED + 0.3, MED + 1.0)));
  if (pr(t, MED, MED + 0.3) > 0) star(c, 815, 1000, 30 * pr(t, MED, MED + 0.3, eout), pr(t, MED, MED + 0.2) * (1 - pr(t, MED + 0.6, MED + 0.9)));
  stamp(c, ['1940', 'OXFORD'], CX + 40, 575, pr(t, Y40, Y40 + 0.25, eout), -0.06, C.gold); }

const ODD = ws(62) - 0.1, IGN = ws(66) - 0.1, TST = ws(69) - 0.08;
const PP = { x: 200, y: 520, w: 600 }, DISHP = [840, 1075]; // his photo on the lesson page; the dish in his hand (TR 1468 px)
function scene6(c, t) { // LESSON: when something odd happens at work, don't ignore it. Test it. — Fleming holding a culture dish (1943)
  c.drawImage(PAGE.lesson, 0, 0); const sa = pr(t, T.slide2[0], T.slide2[1] + 0.2, eout), s = PP.w / POR.width;
  photo(c, POR, PP.x, PP.y, PP.w, 0, sa); tape(c, PP.x + 80, PP.y, 160, -0.3, sa);
  const dx = PP.x + DISHP[0] * s, dy = PP.y + DISHP[1] * s, oa = pr(t, ODD, ODD + 0.4);
  halo(c, dx, dy, 170, 0.45 * oa, true); ring(c, dx, dy, 95, pr(t, ODD, ODD + 0.5), 1, 7, C.goldDeep);
  const cd = pr(t, IGN, IGN + 0.3, eout), sw = pr(t, TST - 0.05, TST + 0.2);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1500); const sy = 1 - Math.sin(Math.PI * sw) * 0.85; c.scale(0.9 + 0.1 * cd, (0.9 + 0.1 * cd) * sy);
    c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -320, -58, 640, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText(sw < 0.5 ? "don't ignore it" : 'test it', 0, 14); c.restore(); } }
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
  const [mx, my] = [DA.x + MOULD[0], DA.y + MOULD[1]];
  if (t < T.dive[0]) return scene1(c, t);
  if (t < T.dive[1]) return dive(scene1, scene2, T.dive[0], T.dive[1], mx, my);
  if (t < T.slide[0]) return scene2(c, t);
  if (t < T.slide[1]) return slide(scene2, scene3, T.slide[0], T.slide[1]);
  if (t < T.push[0]) return scene3(c, t);
  if (t < T.push[1]) return push(scene3, scene4a, T.push[0], T.push[1]);
  if (t < T.drop[0]) return scene4a(c, t);
  if (t < T.drop[1]) return dive(scene4a, scene4b, T.drop[0], T.drop[1], CX, 1000);
  if (t < T.turn[0]) return scene4b(c, t);
  if (t < T.turn[1]) return turn(scene4b, scene5, T.turn[0], T.turn[1]);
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
  const cues = { T, dissolve: DIS0, dissolveEnd: DIS1, portrait: PORIN, around: AR, mouldLabel: MLB, fig1: F1IN, lysis: LYS, chance: CH, title: TTL, author: AUT,
    grow: GROW, broth: BROTH, strip: STRIP, test: TEST, named: NAMED, pen: PENH, y1940: Y40, oxford: OXF, concentrate: CON, medicine: MED, odd: ODD, ignore: IGN, testit: TST };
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
  for (const tt of arg('--times', '0,1.0,2.6,3.8,4.8,6.2,7.2,8.0,9.4,11.0,12.4,13.3,14.4,15.3,16.9,18.2,19.6,20.8,21.6,22.6,23.6,24.8,26.0,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
