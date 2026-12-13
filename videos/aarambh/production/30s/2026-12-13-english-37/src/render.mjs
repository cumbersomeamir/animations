// Aarambh english-37 30 s #01 — Chien-Shiung Wu and the cobalt-60 experiment that showed nature can tell left from right.
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. Topic as briefed (not previously delivered; context/51).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: does nature care about left and right? -> physicists assumed not: a mirror world would work the same -> in 1956, Chien-Shiung Wu and
// colleagues tested it -> they chilled cobalt-60 near absolute zero, lining up its spinning nuclei -> the rule said electrons should fly out
// equally both ways -> instead, more shot out opposite the spin -> the mirror rule, parity, was broken (Ambler's NBS notebook, Dec. 27, 1956)
// -> lesson: test the rules everyone trusts -> CTA.
// Pictures: portrait of Chien-Shiung Wu, AIP Emilio Segrè Visual Archives, Segrè Collection (CC BY 4.0, cropped); NBS photograph of the team
// assembling the apparatus and the NBS sketch of the apparatus (1957; U.S. government works, via NIST "The Fall of Parity"); page 90 of Ernest
// Ambler's NBS notebook, Dec. 27, 1956 (NIST SP 958, Fig. 1; U.S. government work). The mirror, nuclei, electrons, spinning tops, counters,
// cracks and labels are original illustrations; the 1957 paper's title and authors are typeset, not a scan.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 73 words: tiny.en hears the name as "Chen Xung -Wu" and "cobalt-60 near" as "cobalt 16 -year")
  [0, 6, ['Does nature care', 'about left and right?']],
  [7, 9, ['Physicists assumed not:']],
  [10, 16, ['a mirror world', 'would work the same.']],
  [17, 21, ['In 1956,', 'Chien-Shiung Wu']],
  [22, 25, ['and colleagues', 'tested it.']],
  [26, 32, ['They chilled cobalt-60', 'near absolute zero,']],
  [33, 37, ['lining up its', 'spinning nuclei.']],
  [38, 42, ['The rule said', 'electrons should']],
  [43, 47, ['fly out equally', 'both ways.']],
  [48, 54, ['Instead, more shot out', 'opposite the spin.']],
  [55, 60, ['The mirror rule,', 'parity, was broken.']],
  [61, 66, ['Lesson: test the', 'rules everyone trusts.']],
  [67, 72, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 7: SENT[1].start, 17: SENT[2].start, 26: SENT[3].start, 38: SENT[4].start, 48: SENT[5].start, 55: SENT[6].start, 61: SENT[7].start, 67: SENT[8].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  flip: [SENT[1].start - 0.34, SENT[1].start],          // mirror flip to the "mirror rule" page
  slide: [SENT[2].start - 0.33, SENT[2].start - 0.02],  // slide to her page (portrait, the paper, the NBS team)
  turn: [SENT[3].start - 0.3, SENT[3].start],           // page turn to the NBS sketch of the apparatus
  dive: [ws(32) + 0.45, ws(32) + 0.9],                  // dive into the specimen -> the nuclei
  shatter: [SENT[5].start + 2.4, SENT[6].start + 0.15], // the mirror cracks and falls away -> Ambler's notebook
  slide2: [SENT[7].start - 0.35, SENT[7].start - 0.02], // slide to the lesson page
  cta: [SENT[8].start - 0.4, SENT[8].start],
};

// ---------- assets (see README for sources and licences) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/wu-portrait-aip-esva-ccby.jpg'));          // 680x866 (AIP ESVA, Segrè Collection; CC BY 4.0)
const TEAM = await loadImage(path.join(ROOT, 'assets/nbs-1957-team-apparatus-pd.jpg'));        // 379x501 (NBS, 1957)
const SKETCH = await loadImage(path.join(ROOT, 'assets/nbs-1957-apparatus-sketch-pd.png'));    // 744x1052 (NBS sketch of the apparatus)
const NB = await loadImage(path.join(ROOT, 'assets/ambler-notebook-p90-1956-12-27-pd.jpg'));   // 928x1248 (Ambler's notebook p. 90)
const SKP = { specimen: [360, 628], counter: [356, 560] };                                     // sketch asset px (the hatched specimen in its holder; the anthracene counter just above), read off a 50 px grid
const NBP = { parity: [102, 371, 50, 24], date: [131, 332, 82, 38] };                          // notebook asset px [x0, x1, yc, h], measured from ink row/column profiles (ink x 108-365 y 42-59; x 137-326 y 64-102)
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
const BLUE = ['#F4F8FF', '#9FB6F2', '#4A64C8', '#1B2A72', '#0A1033'];
function arrowHead(c, x, y, an, s, col) { c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(x + Math.cos(an) * s, y + Math.sin(an) * s); c.lineTo(x + Math.cos(an + 2.4) * s, y + Math.sin(an + 2.4) * s); c.lineTo(x + Math.cos(an - 2.4) * s, y + Math.sin(an - 2.4) * s); c.closePath(); c.fill(); c.restore(); }
function nucleus(c, x, y, r, th, o = {}) { // a spinning cobalt-60 nucleus (original): blue sphere, equatorial spin ring whose front half moves along o.dir (+1 right = spin up),
  // surface marks turning with th, optional spin vector (o.sv alpha, o.svDir +1 up / -1 down); o.ax tilts the whole nucleus (0 = axis vertical)
  const dir = o.dir ?? 1, a = o.a ?? 1; if (a <= 0) return;
  if (o.glow) glowDot(c, x, y, o.glow, r * 3, [110, 150, 255]);
  c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(o.ax ?? 0);
  const rx = r * 1.6, ry = r * 0.42, rc = o.ringCol ?? C.gold, lw = Math.max(3, r * 0.085);
  if (o.sv > 0 && (o.svDir ?? 1) < 0) arrowAlong(c, [[0, r * 1.02], [0, r * 2.35]], o.sv * a, o.svCol ?? C.gold, Math.max(6, r * 0.11));
  c.strokeStyle = rc; c.lineWidth = lw; c.globalAlpha = a * 0.45; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, Math.PI, 2 * Math.PI); c.stroke(); c.globalAlpha = a;
  const g = c.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.08, 0, 0, r); BLUE.forEach((col, i) => g.addColorStop([0, 0.22, 0.55, 0.85, 1][i], col)); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill();
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.clip();
  for (let i = 0; i < 8; i++) { const ph = dir * th + i * 0.79, cz = Math.cos(ph); if (cz < 0.05) continue; const yy = (rnd(i, 3) - 0.5) * r * 1.4, half = Math.sqrt(Math.max(0, r * r - yy * yy));
    c.fillStyle = `rgba(232,242,255,${0.42 * cz})`; c.beginPath(); c.ellipse(Math.sin(ph) * half * 0.92, yy, r * 0.13 * cz + 1.5, r * 0.08, 0, 0, 6.283); c.fill(); }
  c.restore();
  c.strokeStyle = rc; c.lineWidth = lw; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0.12, Math.PI - 0.12); c.stroke();
  arrowHead(c, dir * rx * 0.08, ry + lw * 0.1, dir > 0 ? 0 : Math.PI, lw * 3.4, rc);
  if (o.sv > 0 && (o.svDir ?? 1) > 0) arrowAlong(c, [[0, -r * 1.02], [0, -r * 2.35]], o.sv * a, o.svCol ?? C.gold, Math.max(6, r * 0.11));
  c.restore(); }
function emission(c, x, y, t, o) { // electrons leaving a nucleus (illustrative): particle k is born at t0 + k*dt (jittered) and goes up if rnd < pUp(birth time)
  const { t0, t1 = 99, dt = 0.045, pUp, v = 800, len = 380, spread = 0.55, a = 1, sx = 1, r } = o; if (a <= 0 || t < t0) return;
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  const kmax = Math.floor((Math.min(t, t1) - t0) / dt), kmin = Math.max(0, Math.floor((t - t0 - len / v) / dt) - 2);
  for (let k = kmin; k <= kmax; k++) { const tb = t0 + k * dt + rnd(k, 11) * dt * 0.8, age = t - tb; if (age < 0) continue; const d = r + v * age; if (d > r + len) continue;
    const up = rnd(k, 7) < pUp(tb), an = (up ? -Math.PI / 2 : Math.PI / 2) + (rnd(k, 5) - 0.5) * spread, cx = Math.cos(an) * sx, cy = Math.sin(an), f = a * (1 - Math.pow((d - r) / len, 3));
    const d0 = Math.max(r, d - 70); c.strokeStyle = `rgba(140,200,255,${0.5 * f})`; c.lineWidth = 8; c.beginPath(); c.moveTo(x + cx * d0, y + cy * d0); c.lineTo(x + cx * d, y + cy * d); c.stroke();
    c.fillStyle = `rgba(225,245,255,${0.95 * f})`; c.beginPath(); c.arc(x + cx * d, y + cy * d, 9, 0, 6.283); c.fill(); }
  c.restore(); }
function arrivals(t, o) { // how many of emission(o)'s electrons have reached the counters (up, down) by time t
  const { t0, t1 = 99, dt = 0.045, pUp, v = 800, len = 380, from = t0 } = o; let up = 0, dn = 0; if (t < t0) return [0, 0];
  const kmax = Math.floor((Math.min(t, t1) - t0) / dt);
  for (let k = 0; k <= kmax; k++) { const tb = t0 + k * dt + rnd(k, 11) * dt * 0.8; if (tb < from || tb + len / v > t) continue; if (rnd(k, 7) < pUp(tb)) up++; else dn++; }
  return [up, dn]; }
function hitList(o, tEnd) { // arrival times of emission(o)'s electrons at the counters, [time, up] (for the counter clicks in the mix)
  const { t0, t1 = 99, dt = 0.045, pUp, v = 800, len = 380 } = o, out = [];
  for (let k = 0; t0 + k * dt <= Math.min(t1, tEnd); k++) { const tb = t0 + k * dt + rnd(k, 11) * dt * 0.8, ta = tb + len / v; if (ta < tEnd) out.push([+ta.toFixed(3), rnd(k, 7) < pUp(tb) ? 1 : 0]); } return out; }
function counter(c, x, y, facing, a, flash = 0) { // a detector (original drawing): dark box, window toward the nucleus
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  const g = c.createLinearGradient(-110, 0, 110, 0); g.addColorStop(0, '#2B3B36'); g.addColorStop(0.5, '#4E625B'); g.addColorStop(1, '#22302C'); c.fillStyle = g; rr(c, -110, -50, 220, 100, 16); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.fillStyle = `rgba(${lerp(120, 255, flash)},${lerp(190, 240, flash)},255,0.85)`; rr(c, -70, facing > 0 ? 34 : -50, 140, 16, 6); c.fill();
  c.fillStyle = C.gold; c.beginPath(); c.arc(78, facing > 0 ? -22 : 22, 7, 0, 6.283); c.fill(); c.restore(); }
function bar(c, x, y, len, a, col = C.gold, ghost = false) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,255,255,0.08)'; rr(c, x, y - 18, 250, 36, 18); c.fill();
  if (ghost) { c.setLineDash([10, 8]); c.strokeStyle = col; c.lineWidth = 4; rr(c, x, y - 18, Math.max(36, len), 36, 18); c.stroke(); } else { c.fillStyle = col; rr(c, x, y - 18, Math.max(36, len), 36, 18); c.fill(); } c.restore(); }
function pane(c, x, y0, y1, w, sk, o = {}) { // a standing mirror seen at an angle (original): glass slab, gold frame; returns the quad and a (u, v) -> screen map
  const P = [[x - w / 2, y0 + sk], [x + w / 2, y0 - sk], [x + w / 2, y1 - sk], [x - w / 2, y1 + sk]];
  const map = (u, v) => [lerp(lerp(P[0][0], P[1][0], u), lerp(P[3][0], P[2][0], u), v), lerp(lerp(P[0][1], P[1][1], u), lerp(P[3][1], P[2][1], u), v)];
  if ((o.a ?? 1) <= 0) return { P, map };
  c.save(); c.globalAlpha = o.a ?? 1; c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 40; c.shadowOffsetX = 14; c.beginPath(); P.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.closePath();
  const g = c.createLinearGradient(x - w / 2, y0, x + w / 2, y1); g.addColorStop(0, 'rgba(205,228,245,0.62)'); g.addColorStop(0.42, 'rgba(140,172,200,0.42)'); g.addColorStop(0.5, 'rgba(255,255,255,0.72)'); g.addColorStop(0.58, 'rgba(140,172,200,0.42)'); g.addColorStop(1, 'rgba(80,110,140,0.55)');
  c.fillStyle = g; c.fill(); c.shadowColor = 'rgba(0,0,0,0)'; c.strokeStyle = o.frame ?? C.gold; c.lineWidth = 12; c.lineJoin = 'round'; c.stroke();
  if (o.sweep > 0 && o.sweep < 1) { c.save(); c.clip(); const sy = lerp(y0 - 200, y1 + 200, o.sweep); const sg = c.createLinearGradient(0, sy - 90, 0, sy + 90); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.55)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sg; c.fillRect(x - w, y0 - 100, w * 2, y1 - y0 + 200); c.restore(); }
  c.restore(); return { P, map }; }
const CRACK = [[[0.08, 0.16], [0.3, 0.27], [0.42, 0.24], [0.55, 0.41], [0.47, 0.55], [0.66, 0.68], [0.6, 0.79], [0.9, 0.93]], [[0.42, 0.24], [0.7, 0.18], [0.92, 0.26]], [[0.47, 0.55], [0.22, 0.62], [0.12, 0.75]], [[0.66, 0.68], [0.88, 0.6]]];
function crackOn(c, map, p, glint = 0) { if (p <= 0) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  CRACK.forEach((line, li) => { const q = clamp(p * 1.6 - li * 0.25); if (q <= 0) return; const n = line.length - 1, upto = q * n;
    for (const [col, lw, dx] of [['rgba(10,20,30,0.7)', 9, 3], ['rgba(255,255,255,0.97)', 5.5, 0]]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath();
      for (let k = 0; k <= Math.ceil(upto); k++) { const kk = Math.min(k, upto), i0 = Math.floor(kk), f = kk - i0, A = line[i0], B = line[Math.min(n, i0 + 1)], [sx, sy] = map(lerp(A[0], B[0], f), lerp(A[1], B[1], f)); k ? c.lineTo(sx + dx, sy + dx) : c.moveTo(sx + dx, sy + dx); } c.stroke(); } });
  if (glint > 0) { const [gx, gy] = map(0.47, 0.55); glowDot(c, gx, gy, glint, 120, [200, 230, 255]); star(c, gx, gy, 30 * glint, glint, '#FFFFFF'); }
  c.restore(); }
function spinTop(c, x, y, s, th, dir, tilt, a = 1) { // a spinning wooden top (original): striped disk turning with th; o.dir +1 front moves right
  if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.save(); c.translate(x, y + 125 * s); c.scale(1, 0.25); const sg = c.createRadialGradient(0, 0, 0, 0, 0, 120 * s); sg.addColorStop(0, 'rgba(0,0,0,0.35)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = sg; c.beginPath(); c.arc(0, 0, 120 * s, 0, 6.283); c.fill(); c.restore();
  c.translate(x, y + 120 * s); c.rotate(tilt); c.translate(0, -120 * s); c.scale(s, s);
  let g = c.createLinearGradient(-110, 0, 110, 0); g.addColorStop(0, '#5A2E12'); g.addColorStop(0.45, '#C7783A'); g.addColorStop(0.6, '#E59A55'); g.addColorStop(1, '#4A240C');
  c.fillStyle = g; c.beginPath(); c.moveTo(-112, 4); c.quadraticCurveTo(-58, 78, 0, 120); c.quadraticCurveTo(58, 78, 112, 4); c.closePath(); c.fill();
  c.fillStyle = '#7A3E16'; c.beginPath(); c.ellipse(0, 2, 112, 34, 0, 0, Math.PI); c.fill();
  c.save(); c.beginPath(); c.ellipse(0, -8, 112, 34, 0, 0, 6.283); c.clip(); c.fillStyle = '#F3D9A6'; c.fillRect(-120, -50, 240, 90);
  for (let i = 0; i < 6; i++) { const a0 = dir * th + i * 1.047; c.fillStyle = i % 2 ? '#0E5A49' : C.gold; c.beginPath(); c.moveTo(0, -8); for (let k = 0; k <= 8; k++) { const an = a0 + (k / 8) * 0.52; c.lineTo(Math.cos(an) * 120, -8 + Math.sin(an) * 38); } c.closePath(); c.fill(); } c.restore();
  c.strokeStyle = 'rgba(60,30,10,0.5)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, -8, 112, 34, 0, 0, 6.283); c.stroke();
  g = c.createLinearGradient(-14, 0, 14, 0); g.addColorStop(0, '#4A240C'); g.addColorStop(0.5, '#D08A4A'); g.addColorStop(1, '#3A1C08'); c.fillStyle = g; rr(c, -13, -104, 26, 98, 10); c.fill();
  c.strokeStyle = C.gold; c.lineWidth = 7; c.beginPath(); c.ellipse(0, -8, 150, 50, 0, 0.25, Math.PI - 0.25); c.stroke(); arrowHead(c, dir * 14, 42, dir > 0 ? 0 : Math.PI, 22, C.gold);
  c.restore(); }
function check(c, x, y, s, p) { if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = C.gold; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 10;
  c.setLineDash([200 * clamp(p), 400]); c.beginPath(); c.moveTo(-40, 0); c.lineTo(-10, 32); c.lineTo(46, -36); c.stroke(); c.restore(); }
function hand(c, text, x, y, size, col, a = 1, rot = -0.05) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.font = `800 ${size}px Fraunces`; c.fillStyle = col; c.textAlign = 'center'; c.fillText(text, 0, 0); c.restore(); }
function paperClip(c, x, y, w, rot, hlWu, hlTeam) { // the 1957 paper's header, title and authors, typeset here (not a scan of the paper)
  const h = 270; c.save(); c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = '#FFFDF6'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'rgba(0,0,0,0)';
  c.textAlign = 'center'; c.fillStyle = '#5A5246'; c.font = '700 21px Mono'; c.fillText('PHYSICAL REVIEW 105, 1413 · FEB. 15, 1957', 0, -h / 2 + 46);
  c.fillStyle = '#1E1A14'; c.font = '800 38px Fraunces'; c.fillText('Experimental Test of Parity', 0, -h / 2 + 104); c.fillText('Conservation in Beta Decay', 0, -h / 2 + 148);
  c.font = '700 25px InterB'; const L1 = ['C. S. Wu', ', E. Ambler, R. W. Hayward,'], L2 = 'D. D. Hoppes, and R. P. Hudson';
  const w1 = c.measureText(L1[0]).width, w2 = c.measureText(L1[1]).width, x1 = -(w1 + w2) / 2, w3 = c.measureText(L2).width, y1 = -h / 2 + 200, y2 = -h / 2 + 236;
  const hl = (x0, ww, yy, p) => { if (p <= 0) return; c.save(); c.fillStyle = 'rgba(241,180,68,0.75)'; rr(c, x0 - 6, yy - 25, (ww + 12) * clamp(p), 34, 6); c.fill(); c.restore(); };
  hl(x1, w1, y1, hlWu); hl(x1 + w1 + 14, w2 - 26, y1, hlTeam); hl(-w3 / 2, w3, y2, hlTeam);
  c.fillStyle = '#2A2620'; c.textAlign = 'left'; c.fillText(L1[0], x1, y1); c.fillText(L1[1], x1 + w1, y1); c.textAlign = 'center'; c.fillText(L2, 0, y2); c.restore(); }
function tempBox(c, x, y, txt, a, cold = 0) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = '800 60px Mono'; const w = c.measureText(txt).width + 70; c.translate(x, y);
  c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = 'rgba(2,28,22,0.93)'; rr(c, -w / 2, -56, w, 92, 18); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.fillStyle = `rgb(${Math.round(lerp(251, 150, cold))},${Math.round(lerp(247, 215, cold))},${Math.round(lerp(238, 255, cold))})`; c.textAlign = 'center'; c.fillText(txt, 0, 12); c.restore(); }
const fmtK = (u) => { const T = Math.pow(10, lerp(Math.log10(300), Math.log10(0.003), u)); return T >= 10 ? `${Math.round(T)} K` : T >= 1 ? `${T.toFixed(1)} K` : T >= 0.1 ? `${T.toFixed(2)} K` : `${T.toFixed(3)} K`; };

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const F0 = { px: 548, y0: 540, y1: 1320, w: 150, sk: 40, rx: 262, ix: 828, ny: 930, r: 116 };
const DOWN = () => 0.22; // the measured preference, drawn illustratively: more electrons leave opposite the spin (spin up -> more down)
function frame0A(c, t, o = {}) { // candidate A — "MIRROR / BROKEN": a spinning cobalt-60 nucleus beside a standing mirror; in the reflection the spin flips but the electrons still go down; the mirror cracked
  c.drawImage(BG.a, 0, 0); glowDot(c, F0.rx, F0.ny, 0.36, 680, [110, 150, 255]); glowDot(c, F0.px + 40, 900, 0.16, 520, [236, 160, 60]);
  const th = (o.th ?? 0) + 0.6, E = { t0: -4, pUp: DOWN, len: 400, v: 650, dt: 0.032 };
  emission(c, F0.ix, F0.ny, t, { ...E, r: F0.r * 0.86, a: 0.5, sx: -1 }); nucleus(c, F0.ix, F0.ny, F0.r * 0.86, th, { dir: -1, a: 0.66, glow: 0.1, sv: 1, svDir: -1 });
  const pn = pane(c, F0.px, F0.y0, F0.y1, F0.w, F0.sk, { sweep: o.sweep }); crackOn(c, pn.map, o.crack ?? 1, o.glint ?? 0.6);
  emission(c, F0.rx, F0.ny, t, { ...E, r: F0.r }); nucleus(c, F0.rx, F0.ny, F0.r, th, { dir: 1, glow: 0.3, sv: 1 });
  headline(c, 'MIRROR', 'BROKEN', o.ha ?? 1); }
function frame0B(c, t, o = {}) { // candidate B — "SHE TESTED / THE MIRROR": her portrait as the hero print; a mirror shard with the spinning nucleus over its corner
  c.drawImage(BG.a, 0, 0); glowDot(c, 760, 1080, 0.3, 560, [110, 150, 255]);
  photo(c, POR, 110, 520, 500, -0.04, 1); tape(c, 360, 516, 170, -0.08);
  const S = [[600, 820], [1010, 760], [985, 1330], [700, 1290], [640, 1120]]; c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.beginPath(); S.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
  const g = c.createLinearGradient(600, 760, 1010, 1330); g.addColorStop(0, 'rgba(200,225,245,0.85)'); g.addColorStop(0.5, 'rgba(120,150,180,0.85)'); g.addColorStop(1, 'rgba(60,85,110,0.9)'); c.fillStyle = g; c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.save(); c.clip(); emission(c, 815, 1010, t, { t0: -4, pUp: DOWN, r: 78, len: 300, v: 650 }); nucleus(c, 815, 1010, 78, (o.th ?? 0) + 0.6, { dir: 1, glow: 0.2 }); c.restore();
  c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 5; c.stroke(); c.restore();
  headline(c, 'SHE TESTED', 'THE MIRROR', o.ha ?? 1); }
const F0_WINNER = 'A'; // qa/thumbnail_candidates.txt

// ---------- scenes (each draws the full frame; t is global time) ----------
const HA = ws(6) + 0.05;
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail; the nucleus and its reflection spin, electrons stream, light runs down the cracked glass
  const o = { th: t * 6, ha: 1 - pr(t, HA, HA + 0.3), sweep: pr(t, 0.3, 1.6, lin), glint: 0.6 + 0.3 * Math.sin(t * 7) ** 2 };
  if (F0_WINNER === 'A') frame0A(c, t, o); else frame0B(c, t, o); dust(c, t, 3, 0.6); }

const MR = ws(8) - 0.1, SAME = ws(16) - 0.1, P2 = { px: 540, y0: 640, y1: 1390, w: 150, sk: 36 };
function scene2(c, t) { // PHYSICISTS ASSUMED NOT: A MIRROR WORLD WOULD WORK THE SAME — a top and its reflection, both perfectly possible
  c.drawImage(PAGE.cool, 0, 0); const th = t * 7, tl = 0.1 * Math.sin(t * 2.2);
  spinTop(c, 810, 980, 1.4, th, -1, -tl, 0.85); pane(c, P2.px, P2.y0, P2.y1, P2.w, P2.sk, { frame: C.goldDeep, sweep: pr(t, MR, MR + 1.4, lin) }); spinTop(c, 270, 980, 1.4, th, 1, tl);
  check(c, 270, 680, 1.4, pr(t, SAME, SAME + 0.35)); check(c, 810, 680, 1.4, pr(t, SAME + 0.15, SAME + 0.5));
  pill(c, 'MIRROR RULE', CX, 1570, 56, pr(t, MR, MR + 0.3, eout)); }

const YR = ws(18) - 0.1, NAME = ws(19) - 0.1, COL = ws(23) - 0.1;
function scene3(c, t) { // IN 1956, CHIEN-SHIUNG WU AND COLLEAGUES TESTED IT — her portrait; the 1957 paper's authors; the NBS team at the apparatus
  c.drawImage(PAGE.doc, 0, 0);
  photo(c, TEAM, 612, 690, 280, 0.05, pr(t, COL - 0.1, COL + 0.25)); tape(c, 752, 682, 120, 0.12, pr(t, COL - 0.1, COL + 0.25));
  photo(c, POR, 105, 520, 470, -0.035, 1, pr(t, NAME, NAME + 0.9, lin)); tape(c, 340, 516, 160, -0.06);
  hand(c, '1956', 755, 610, 96, C.goldDeep, pr(t, YR, YR + 0.3, eout), -0.06); dashTo(c, 645, 632, 865, 618, pr(t, YR + 0.1, YR + 0.5), 1, C.goldDeep, 6);
  paperClip(c, CX, 1310, 860, 0.012, pr(t, NAME, NAME + 0.45, eout), pr(t, COL, COL + 0.5, eout)); }

const CO = ws(28) - 0.1, COLD = ws(31) - 0.1, S4 = { x: CX, y: 1000, w: 680 };
function s4cam(t) { const m = mapper([0, 0, SKETCH.width, SKETCH.height], S4.x, S4.y, S4.w, 0.01), [sx, sy] = m(...SKP.specimen), k = pr(t, COLD - 0.2, COLD + 0.9);
  return { fx: lerp(CX, sx, k), fy: lerp(1000, sy, k), tx: CX, ty: 1000, z: lerp(1, 1.5, k), sx, sy }; }
function scene4(c, t) { // THEY CHILLED COBALT-60 NEAR ABSOLUTE ZERO — the NBS sketch of the apparatus; "Co-60" at the specimen; the temperature falls to about 0.003 K
  c.drawImage(PAGE.lab, 0, 0); const q = s4cam(t);
  c.save(); c.translate(q.tx, q.ty); c.scale(q.z, q.z); c.translate(-q.fx, -q.fy); c.drawImage(PAGE.lab, 0, 0);
  print_(c, SKETCH, [0, 0, SKETCH.width, SKETCH.height], S4.x, S4.y, S4.w, 0.01, 1, { sweep: pr(t, SENT[3].start, SENT[3].start + 1.0, lin) }); tape(c, S4.x - 230, S4.y - 485, 140, -0.15); tape(c, S4.x + 240, S4.y - 485, 140, 0.15);
  const cold = pr(t, COLD, COLD + 0.7, lin); glowDot(c, q.sx, q.sy, 0.55 * cold, 150 + 60 * cold, [120, 190, 255]); ring(c, q.sx, q.sy, 46, pr(t, CO, CO + 0.4), 1, 6);
  c.restore();
  pill(c, 'COBALT-60', CX, 1560, 54, pr(t, CO + 0.1, CO + 0.35, eout) * (1 - pr(t, COLD - 0.1, COLD + 0.1))); tempBox(c, CX, 1560, fmtK(cold), pr(t, COLD - 0.05, COLD + 0.15), cold); }

const ALIGN = ws(33) - 0.1, GRID = []; for (let r_ = 0; r_ < 3; r_++) for (let k = 0; k < 4; k++) GRID.push([215 + k * 190, 810 + r_ * 200, (rnd(k + r_ * 4, 13) - 0.5) * 5.5]);
const FOC = SENT[4].start - 0.3, EMIT = ws(41) - 0.1, EQ = ws(45) - 0.1, INS = ws(48) - 0.1, OPP = ws(52) - 0.1, CRK = SENT[5].start + 1.95, HN = { x: CX, y: 1000, r: 92 };
const RUN1 = { t0: EMIT, t1: INS, pUp: () => 0.5, r: HN.r, len: 190, v: 640 }, RUN2 = { t0: INS + 0.15, pUp: DOWN, r: HN.r, len: 190, v: 640, dt: 0.04 };
function scene5(c, t) { // LINING UP ITS SPINNING NUCLEI -> THE RULE SAID ELECTRONS SHOULD FLY OUT EQUALLY BOTH WAYS -> INSTEAD, MORE SHOT OUT OPPOSITE THE SPIN
  c.drawImage(BG.b, 0, 0); const al = pr(t, ALIGN, ALIGN + 0.8), fz = pr(t, FOC, FOC + 0.6), th = t * 6;
  for (const side of [100, 900]) arrowAlong(c, [[side, 1300], [side, 700]], 0.55 * al * (1 - fz), C.gold, 7); // the polarizing field (up)
  if (fz < 1) { c.save(); const s = lerp(1, 2.4, eio(fz)); c.translate(CX, 1010); c.scale(s, s); c.translate(-CX, -1010); const ga = 1 - clamp(fz / 0.45);
    GRID.forEach(([x, y, a0], i) => nucleus(c, x, y, 52, th + i, { ax: lerp(a0 + 0.35 * Math.sin(t * 3 + i * 1.7), 0.04 * Math.sin(t * 2 + i), eio(al)), dir: 1, sv: 0.9 * al, glow: 0.08 * ga, a: ga })); c.restore(); }
  tempBox(c, CX, 1560, '0.003 K', (1 - pr(t, ALIGN + 0.3, ALIGN + 0.6)) * (t < FOC ? 1 : 0), 1);
  if (fz <= 0) return; const fzo = fz; { const fz = clamp((fzo - 0.35) / 0.65); if (fz <= 0) return;
  const r2 = INS + 0.05, reset = pr(t, r2, r2 + 0.2);
  emission(c, HN.x, HN.y, t, RUN1); emission(c, HN.x, HN.y, t, RUN2);
  counter(c, HN.x, HN.y - 330, 1, fz, 0); counter(c, HN.x, HN.y + 330, -1, fz, 0);
  nucleus(c, HN.x, HN.y, HN.r, th, { dir: 1, a: fz, sv: fz, glow: 0.22 + 0.25 * pr(t, OPP, OPP + 0.3) * (1 - pr(t, OPP + 0.6, OPP + 1.0)) });
  const [u1, d1] = arrivals(t, RUN1), [u2, d2] = arrivals(t, RUN2), K = 5.5, bx = HN.x + 140;
  bar(c, bx, HN.y - 330, u1 * K * (1 - reset), fz * (1 - reset), 'rgba(160,210,255,0.9)'); bar(c, bx, HN.y + 330, d1 * K * (1 - reset), fz * (1 - reset), 'rgba(160,210,255,0.9)');
  bar(c, bx, HN.y - 330, u2 * K, reset, C.gold); bar(c, bx, HN.y + 330, d2 * K, reset, C.gold);
  if (t > r2) { bar(c, bx, HN.y - 330, u1 * K, 0.6 * reset, 'rgba(160,210,255,0.9)', true); bar(c, bx, HN.y + 330, d1 * K, 0.6 * reset, 'rgba(160,210,255,0.9)', true); } // the prediction stays as a dashed outline
  label(c, 'UP', HN.x - 200, HN.y - 315, 40, 'rgba(251,247,238,0.8)', 'Mono', fz, 'right'); label(c, 'DOWN', HN.x - 200, HN.y + 345, 40, 'rgba(251,247,238,0.8)', 'Mono', fz, 'right');
  arrowAlong(c, [[HN.x - 150, HN.y + 60], [HN.x - 150, HN.y + 250]], pr(t, OPP, OPP + 0.3) , C.gold, 10);
  pill(c, 'PREDICTED: EQUAL', CX, 1560, 52, pr(t, EQ, EQ + 0.3, eout) * (1 - pr(t, INS, INS + 0.25)), 'rgba(170,215,255,1)');
  pill(c, 'OPPOSITE THE SPIN', CX, 1560, 54, pr(t, OPP, OPP + 0.3, eout));
  const ck = pr(t, CRK, T.shatter[0], lin); if (ck > 0) { c.save(); c.fillStyle = `rgba(200,225,245,${0.12 * ck})`; c.fillRect(0, 0, W, H); c.restore(); crackScreen(c, ck); } } }
const SH = (() => { const P = [], n = 16; for (let i = 0; i < n; i++) { const an = (i / n) * 6.283 + (rnd(i, 21) - 0.5) * 0.25; P.push([CX + Math.cos(an) * 1600, 1000 + Math.sin(an) * 1600]); } return P; })();
function crackScreen(c, p) { c.save(); c.lineCap = 'round'; for (let i = 0; i < SH.length; i++) { const q = clamp(p * 1.4 - (i % 4) * 0.1); if (q <= 0) continue; const [x1, y1] = SH[i]; const L = 1600 * q, segs = 7;
    for (const [col, lw, dx] of [['rgba(10,20,30,0.65)', 6, 2.5], ['rgba(255,255,255,0.92)', 3.5, 0]]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(CX + dx, 1000 + dx);
      for (let k = 1; k <= segs; k++) { const f = (k / segs) * (L / 1600), jx = (rnd(i * 9 + k, 4) - 0.5) * 50, jy = (rnd(i * 9 + k, 6) - 0.5) * 50; c.lineTo(lerp(CX, x1, f) + jx + dx, lerp(1000, y1, f) + jy + dx); } c.stroke(); } }
  glowDot(c, CX, 1000, 0.5 * p, 160, [200, 230, 255]); c.restore(); }

const DT7 = SENT[6].start + 0.35, PAR = ws(58) - 0.1, NBC = { x: CX, y: 1010, w: 720 };
function scene7(c, t) { // THE MIRROR RULE, PARITY, WAS BROKEN — Ernest Ambler's NBS notebook, p. 90: "Dec 27. 1956." and "PARITY NOT CONSERVED!"
  c.drawImage(PAGE.doc, 0, 0); const m = mapper([0, 0, NB.width, NB.height], NBC.x, NBC.y, NBC.w, -0.015), [fx, fy] = m(240, 70), k = pr(t, DT7 - 0.15, DT7 + 0.55);
  c.save(); c.translate(CX, lerp(1010, 820, k)); c.scale(lerp(1, 3.2, k), lerp(1, 3.2, k)); c.translate(-lerp(CX, fx, k), -lerp(1010, fy, k)); c.drawImage(PAGE.doc, 0, 0);
  print_(c, NB, [0, 0, NB.width, NB.height], NBC.x, NBC.y, NBC.w, -0.015, 1, { hl: [[...NBP.date, pr(t, DT7 + 0.3, DT7 + 0.7, eout)], [...NBP.parity, pr(t, PAR, PAR + 0.45, eout)]] });
  tape(c, NBC.x - 250, NBC.y - 520, 150, -0.2); tape(c, NBC.x + 250, NBC.y - 520, 150, 0.2); c.restore(); }

const LES = ws(61) - 0.1, TST = ws(62) - 0.1, TRU = ws(66) - 0.1;
function scene8L(c, t) { // LESSON: TEST THE RULES EVERYONE TRUSTS — her portrait; "TRUSTED" struck through, "TESTED" stamped
  c.drawImage(PAGE.lesson, 0, 0); photo(c, POR, 280, 520, 440, 0.03, 1, pr(t, LES, LES + 1.0, lin)); tape(c, 500, 516, 160, 0.05);
  c.save(); c.translate(CX, 1330); c.rotate(-0.02); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 26; c.shadowOffsetY = 10; c.fillStyle = 'rgba(2,28,22,0.95)'; rr(c, -330, -80, 660, 160, 22); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.font = '800 84px Mono'; c.textAlign = 'center'; c.fillStyle = C.cream; c.fillText('TRUSTED', 0, 30); const sp = pr(t, TST, TST + 0.35);
  if (sp > 0) { c.strokeStyle = C.gold; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-210, 2); c.lineTo(lerp(-210, 210, sp), 2); c.stroke(); } c.restore();
  c.save(); c.translate(CX + 110, 1515); c.scale(1.7, 1.7); stamp(c, ['TESTED'], 0, 0, pr(t, TRU - 0.25, TRU + 0.1, eout), -0.08, C.goldDeep, 'rgba(255,251,240,0.95)'); c.restore(); }
function scene8(c, t) { // CTA (verified Aarambh listing line)
  c.drawImage(BG.a, 0, 0); const a = pr(t, T.cta[1], T.cta[1] + 0.5, eout);
  c.save(); c.globalAlpha = 0.5 + 0.5 * a; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.drawImage(icon, CX - 150, 600, 300, 300); c.restore();
  label(c, 'Download Aarambh', CX, 1060, 76, C.cream); label(c, 'to support livelihood tools', CX, 1134, 42, C.gold, 'InterX');
  label(c, 'Fund verified livelihood tools', CX, 1250, 32, 'rgba(251,247,238,0.85)', 'InterB'); label(c, 'and follow their impact.', CX, 1292, 32, 'rgba(251,247,238,0.85)', 'InterB');
  label(c, 'Get it on Google Play', CX, 1400, 28, 'rgba(251,247,238,0.65)', 'Mono');
}

// ---------- render: scenes + VOX-scrapbook transitions (mirror flip, slide, page turn, dive, shatter) ----------
const bufA = createCanvas(W, H), bufB = createCanvas(W, H);
function render(c, t) {
  const at = (fn, buf) => { const x = buf.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; fn(x, t); return buf; };
  const flip = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eio(u), first = e < 0.5, img = first ? at(fa, bufA) : at(fb, bufB), sx = Math.max(0.004, Math.abs(Math.cos(Math.PI * e)));
    c.fillStyle = C.desk; c.fillRect(0, 0, W, H); c.save(); c.translate(CX, 0); c.scale(sx, 1); c.translate(-CX, 0); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 50; c.drawImage(img, 0, 0); c.restore();
    const g = c.createLinearGradient(CX - W * sx / 2, 0, CX + W * sx / 2, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(first ? 0.75 : 0.25, `rgba(255,255,255,${0.35 * (1 - sx)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(CX - W * sx / 2, 0, W * sx, H); };
  const slide = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.translate(-W * e, 0); c.drawImage(a, 0, 0); c.restore(); c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.drawImage(b, W * (1 - e), 0); c.restore(); };
  const turn = (fa, fb, T0, T1) => { const u = (t - T0) / (T1 - T0), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(b, 0, 0); const f = lerp(W, 0, e); c.save(); c.beginPath(); c.rect(0, 0, f, H); c.clip(); c.drawImage(a, 0, 0); c.restore();
    const sg = c.createLinearGradient(f, 0, f + 80, 0); sg.addColorStop(0, 'rgba(2,34,28,0.4)'); sg.addColorStop(1, 'rgba(2,34,28,0)'); c.fillStyle = sg; c.fillRect(f, 0, 80, H);
    const fw = W - f; if (fw > 1) { const lift = Math.sin(Math.PI * u) * 40; c.save(); c.globalAlpha = 1 - pr(u, 0.85, 1); c.beginPath(); c.moveTo(f, 0); c.lineTo(f - fw * 0.5, -lift); c.lineTo(f - fw * 0.5, H + lift); c.lineTo(f, H); c.closePath();
      const bg = c.createLinearGradient(f - fw * 0.5, 0, f, 0); bg.addColorStop(0, '#0E3F37'); bg.addColorStop(1, '#062A24'); c.fillStyle = bg; c.fill(); c.restore(); } };
  const dive = (fa, fb, T0, T1, cx, cy) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.fillStyle = C.desk; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = e; const sb = lerp(0.82, 1, e); c.translate(CX, 1000); c.scale(sb, sb); c.translate(-CX, -1000); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.globalAlpha = 1 - e; const sa = 1 + 2.6 * e; c.translate(cx, cy); c.scale(sa, sa); c.translate(-cx, -cy); c.drawImage(a, 0, 0); c.restore(); c.globalAlpha = 1; };
  const shatter = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB); c.drawImage(b, 0, 0);
    for (let i = 0; i < SH.length; i++) { const P1 = SH[i], P2 = SH[(i + 1) % SH.length], mx = (CX + P1[0] + P2[0]) / 3, my = (1000 + P1[1] + P2[1]) / 3, d = Math.hypot(mx - CX, my - 1000) || 1;
      const k = clamp((u - rnd(i, 31) * 0.25) / 0.75), kk = k * k, ox = (mx - CX) / d * 520 * kk + (rnd(i, 33) - 0.5) * 200 * kk, oy = (my - 1000) / d * 360 * kk + 1500 * kk, rot = (rnd(i, 35) - 0.5) * 1.6 * kk;
      if (k >= 1) continue; c.save(); c.globalAlpha = 1 - pr(k, 0.7, 1); c.translate(mx + ox, my + oy); c.rotate(rot); c.translate(-mx, -my);
      c.beginPath(); c.moveTo(CX, 1000); c.lineTo(P1[0], P1[1]); c.lineTo(P2[0], P2[1]); c.closePath(); c.save(); c.clip(); c.drawImage(a, 0, 0); c.restore();
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 3; c.stroke(); c.restore(); } };
  const q = s4cam(T.dive[0]), dx = q.tx + (q.sx - q.fx) * q.z, dy = q.ty + (q.sy - q.fy) * q.z; // where the cobalt specimen sits on screen when the dive starts
  if (t < T.flip[0]) return scene1(c, t);
  if (t < T.flip[1]) return flip(scene1, scene2, T.flip[0], T.flip[1]);
  if (t < T.slide[0]) return scene2(c, t);
  if (t < T.slide[1]) return slide(scene2, scene3, T.slide[0], T.slide[1]);
  if (t < T.turn[0]) return scene3(c, t);
  if (t < T.turn[1]) return turn(scene3, scene4, T.turn[0], T.turn[1]);
  if (t < T.dive[0]) return scene4(c, t);
  if (t < T.dive[1]) return dive(scene4, scene5, T.dive[0], T.dive[1], dx, dy);
  if (t < T.shatter[0]) return scene5(c, t);
  if (t < T.shatter[1]) return shatter(scene5, scene7, T.shatter[0], T.shatter[1]);
  if (t < T.slide2[0]) return scene7(c, t);
  if (t < T.slide2[1]) return slide(scene7, scene8L, T.slide2[0], T.slide2[1]);
  if (t < T.cta[0]) return scene8L(c, t);
  if (t < T.cta[1]) return slide(scene8L, scene8, T.cta[0], T.cta[1]);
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
  const cues = { T, headlineFade: HA, mirrorRule: MR, same: SAME, year: YR, name: NAME, colleagues: COL, cobalt: CO, cold: COLD, align: ALIGN, focus: FOC, emit: EMIT,
    equal: EQ, instead: INS, opposite: OPP, crack: CRK, date: DT7, parity: PAR, lesson: LES, test: TST, trusts: TRU,
    hits: [...hitList(RUN1, T.shatter[0]), ...hitList(RUN2, T.shatter[0])] };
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
  for (const tt of arg('--times', '0,1.5,2.05,3.0,4.6,5.6,5.95,6.6,8.1,9.0,9.85,10.7,11.9,12.8,13.6,14.6,15.7,16.8,18.2,19.6,20.4,21.0,21.4,21.75,22.4,23.3,23.9,24.9,25.9,26.85,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
