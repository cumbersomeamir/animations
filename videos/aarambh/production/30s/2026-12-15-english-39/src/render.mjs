// Aarambh english-39 30 s #01 — Maria Telkes and the Dover Sun House, which stored the sun's heat in Glauber's salt.
// Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules (context/25), the 2026-11-15 first-frame addendum and the
// 2026-11-17 feedback addendum. Topic as briefed (no earlier episode covers Telkes, solar heating or heat storage; context/53).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt); narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: how do you heat a house with sunshine at night? -> store it in salt -> in 1948, Maria Telkes heated a Massachusetts house this way
// -> sunlit panels heated air, and fans blew it past drums of Glauber's salt -> the salt melted, soaking up heat -> at night, it
// crystallized again, giving the heat back -> it warmed a family for two and a half winters -> lesson: save what's plentiful for when
// it's scarce -> CTA.
// Pictures: portrait of Maria Telkes, Sept. 4, 1956 (New York World-Telegram & Sun staff photo, Library of Congress; no known copyright
// restrictions); her U.S. Patents 2,677,664 (drawing sheet) and 2,595,905 (a sentence from the text) (U.S. government works). The jar,
// house cut-away and exterior, drums, crystals, sun, moon, snow and labels are original illustrations.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 76 words; her name is heard as spoken, "Telkesh")
  [0, 9, ['How do you heat a house', 'with sunshine at night?']],
  [10, 13, ['Store it in salt.']],
  [14, 17, ['In 1948, Maria Telkes']],
  [18, 23, ['heated a Massachusetts', 'house this way.']],
  [24, 28, ['Sunlit panels heated air,']],
  [29, 36, ['and fans blew it past', "drums of Glauber's salt."]],
  [37, 42, ['The salt melted,', 'soaking up heat.']],
  [43, 47, ['At night, it', 'crystallized again,']],
  [48, 51, ['giving the heat back.']],
  [52, 61, ['It warmed a family for', 'two and a half winters.']],
  [62, 65, ['Lesson: save', "what's plentiful"]],
  [66, 69, ["for when it's scarce."]],
  [70, 75, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 10: SENT[1].start, 14: SENT[2].start, 24: SENT[3].start, 37: SENT[4].start, 43: SENT[5].start, 52: SENT[6].start, 62: SENT[7].start, 70: SENT[8].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  match: [SENT[1].start - 0.42, SENT[1].start - 0.02],   // match cut: the glowing jar becomes the salt container drawn in her patent
  slide: [SENT[2].start - 0.38, SENT[2].start - 0.02],   // slide to her portrait page
  rays: [SENT[3].start - 0.5, SENT[3].start - 0.02],     // sun-ray wipe (a disc of daylight opens from the sun) to the house cut-away
  sunset: [SENT[5].start - 0.6, SENT[5].start - 0.02],   // in-scene: the sun sets, the moon rises (same house, day -> night)
  snow: [SENT[6].start - 0.5, SENT[6].start - 0.02],     // snow white-out to the house in winter
  turn: [SENT[7].start - 0.4, SENT[7].start],            // page turn to the lesson page
  cta: [SENT[8].start - 0.4, SENT[8].start],
};

// ---------- assets (see README for sources and licences) ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/telkes-portrait-1956-loc-nywts.jpg'));       // 810x1013 (Sept. 4, 1956; LOC NYWT&S)
const SHEET = await loadImage(path.join(ROOT, 'assets/us2677664-1951-sheet-pd.png'));            // 790x1135 (U.S. 2,677,664 drawing sheet, toned)
const QUOTE = await loadImage(path.join(ROOT, 'assets/us2595905-1946-glauber-quote-pd.png'));    // 875x204 (U.S. 2,595,905 col. 2, five lines, toned)
// highlight boxes [x0, x1, yc, h] in asset px, measured from ink row/column profiles (tools/cutouts.py output)
const SP = { storage: [466, 621, 70, 24], fig3: [416, 623, 892, 1113] };  // title words "STORAGE OF HEAT"; Fig. 3 container (x0, x1, y0, y1)
const QP = { glauber: [686, 850, 22, 34], salt: [5, 79, 62, 34], houses: [526, 845, 102, 36], melting: [142, 566, 142, 36] };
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

// ---------- illustrations (original) ----------
const hexRGB = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hexRGB(a), B = hexRGB(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`; };
function sky(c, k) { const g = c.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, mix('#4F8FC0', '#040C1E', k)); g.addColorStop(0.62, mix('#9CC9E3', '#0D2140', k)); g.addColorStop(1, mix('#EAF2EE', '#22405F', k)); c.fillStyle = g; c.fillRect(-W, -H, W * 3, H * 3); }
function stars(c, a, t, seed = 3, y0 = 480, y1 = 1250) { if (a <= 0) return; c.save(); c.fillStyle = '#FFF8E0';
  for (let i = 0; i < 70; i++) { const x = rnd(i, seed) * W, y = y0 + rnd(i, seed + 1) * (y1 - y0), r = 1.2 + 2.4 * rnd(i, seed + 2); c.globalAlpha = a * (0.35 + 0.65 * rnd(i, seed + 3)) * (0.75 + 0.25 * Math.sin(t * 2.3 + i)); c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }
  c.restore(); }
const MOON = (() => { const cv = createCanvas(240, 240), m = cv.getContext('2d'); const g = m.createRadialGradient(100, 110, 10, 120, 120, 100); g.addColorStop(0, '#FFF9E3'); g.addColorStop(1, '#E9DDB4');
  m.fillStyle = g; m.beginPath(); m.arc(120, 120, 100, 0, 6.283); m.fill(); m.globalCompositeOperation = 'destination-out'; m.beginPath(); m.arc(168, 92, 92, 0, 6.283); m.fill(); return cv; })();
function moon(c, x, y, r, a) { if (a <= 0) return; glowDot(c, x - r * 0.25, y + r * 0.1, 0.25 * a, r * 3.2, [180, 200, 255]); c.save(); c.globalAlpha = a; c.drawImage(MOON, x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); c.restore(); }
function sun(c, x, y, r, a, t) { if (a <= 0) return; glowDot(c, x, y, 0.75 * a, r * 4, [255, 196, 80]); c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(t * 0.25);
  c.strokeStyle = 'rgba(255,214,120,0.9)'; c.lineCap = 'round'; c.lineWidth = 10; for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; c.beginPath(); c.moveTo(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3); c.lineTo(Math.cos(an) * r * (1.62 + 0.1 * Math.sin(t * 3 + i)), Math.sin(an) * r * (1.62 + 0.1 * Math.sin(t * 3 + i))); c.stroke(); }
  const g = c.createRadialGradient(-r * 0.3, -r * 0.3, 4, 0, 0, r); g.addColorStop(0, '#FFF6CF'); g.addColorStop(1, '#F6B83E'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill(); c.restore(); }
function snowfall(c, t, n, a, seed = 5, speed = 120, y0 = 0) { if (a <= 0) return; c.save(); c.fillStyle = '#FFFFFF';
  for (let i = 0; i < n; i++) { const r = 2.5 + 6 * rnd(i, seed + 2), v = speed * (0.6 + 0.8 * rnd(i, seed + 3)), x = rnd(i, seed) * (W + 80) - 40 + Math.sin(t * 1.3 + i) * 18, y = y0 + ((rnd(i, seed + 1) * (H - y0) + t * v) % (H - y0));
    c.globalAlpha = a * (0.5 + 0.5 * rnd(i, seed + 4)); c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); } c.restore(); }
const CRY = []; for (let i = 0; i < 140; i++) CRY.push([rnd(i, 61), rnd(i, 63), 0.6 + 0.4 * rnd(i, 65), rnd(i, 67) * 6.283, rnd(i, 69)]);
function salt(c, x0, y0, w, h, o = {}) { // contents of a container in section: Glauber's salt as crystals (solid) or a warm clear liquid (melted)
  const melt = clamp(o.melt ?? 0), glow = o.glow ?? 0, t = o.t ?? 0, n = o.n ?? 40, sz = o.sz ?? 24, seed = o.seed ?? 0;
  c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip();
  c.fillStyle = 'rgba(40,62,84,0.55)'; c.fillRect(x0, y0, w, h);
  if (melt > 0) { const lv = y0 + h * (1 - 0.94 * eout(melt)); const g = c.createLinearGradient(0, lv, 0, y0 + h); g.addColorStop(0, `rgba(255,214,130,${0.85 * melt})`); g.addColorStop(1, `rgba(222,140,42,${0.9 * melt})`); c.fillStyle = g; c.fillRect(x0, lv, w, y0 + h - lv);
    c.fillStyle = `rgba(255,246,214,${0.7 * melt})`; c.fillRect(x0, lv, w, 3); }
  for (let i = 0; i < n; i++) { const [u, v, k, an, d] = CRY[(i + seed * 37) % CRY.length], cx = x0 + 6 + u * (w - 12), cy = y0 + 6 + v * (h - 12), sh = clamp(1 - melt * (1.25 - 0.5 * d)), r = sz * k * sh;
    if (r < 1.5) continue; c.save(); c.translate(cx, cy); c.rotate(an + 0.05 * Math.sin(t + i)); const wd = r * 0.34; c.beginPath(); c.moveTo(-r, 0); c.lineTo(-r * 0.72, -wd); c.lineTo(r * 0.72, -wd); c.lineTo(r, 0); c.lineTo(r * 0.72, wd); c.lineTo(-r * 0.72, wd); c.closePath(); // a prism (Glauber's salt grows long monoclinic prisms)
    c.fillStyle = `rgba(${Math.round(lerp(236, 255, glow))},${Math.round(lerp(244, 236, glow))},${Math.round(lerp(252, 200, glow))},0.92)`; c.fill(); c.strokeStyle = 'rgba(150,178,205,0.9)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.moveTo(-r, 0); c.lineTo(-r * 0.72, -wd); c.lineTo(r * 0.72, -wd); c.lineTo(r, 0); c.closePath(); c.fill(); c.restore(); }
  if (glow > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x0 + w / 2, y0 + h * 0.55, 4, x0 + w / 2, y0 + h * 0.55, Math.max(w, h) * 0.75);
    g.addColorStop(0, `rgba(255,196,90,${0.55 * glow})`); g.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = g; c.fillRect(x0, y0, w, h); c.restore(); }
  c.restore(); }
function jar(c, x, y, s, o = {}) { // a glass jar of Glauber's salt holding the sun's heat (original); (x, y) = centre of the body
  const a = o.a ?? 1, glow = o.glow ?? 1, t = o.t ?? 0; if (a <= 0) return;
  if (glow > 0) glowDot(c, x, y + 20 * s, 0.55 * glow * a * (0.92 + 0.08 * Math.sin(t * 2.4)), 460 * s, [255, 176, 64]);
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.ellipse(0, 236, 210, 26, 0, 0, 6.283); c.fill();
  const body = () => rr(c, -175, -190, 350, 420, 58);
  c.save(); body(); c.clip(); salt(c, -175, -190, 350, 420, { melt: o.melt ?? 0, glow: glow * (0.85 + 0.15 * Math.sin(t * 2.4)), t, n: 64, sz: 34, seed: 1 });
  const g = c.createRadialGradient(0, 40, 10, 0, 40, 230); g.addColorStop(0, `rgba(255,236,170,${0.7 * glow})`); g.addColorStop(0.45, `rgba(255,186,70,${0.35 * glow})`); g.addColorStop(1, 'rgba(255,160,50,0)');
  c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(-175, -190, 350, 420); c.restore();
  body(); c.strokeStyle = 'rgba(230,242,255,0.85)'; c.lineWidth = 7; c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.28)'; rr(c, -148, -160, 24, 330, 12); c.fill(); c.fillStyle = 'rgba(255,255,255,0.14)'; rr(c, 118, -140, 14, 250, 7); c.fill();
  c.fillStyle = 'rgba(205,228,244,0.5)'; rr(c, -134, -222, 268, 40, 12); c.fill(); c.strokeStyle = 'rgba(230,242,255,0.8)'; c.lineWidth = 5; rr(c, -134, -222, 268, 40, 12); c.stroke();
  const lg = c.createLinearGradient(-150, 0, 150, 0); lg.addColorStop(0, '#6E4510'); lg.addColorStop(0.35, '#E9BC62'); lg.addColorStop(0.65, '#C99030'); lg.addColorStop(1, '#5A380C'); c.fillStyle = lg; rr(c, -150, -268, 300, 54, 14); c.fill();
  c.fillStyle = 'rgba(255,240,190,0.35)'; c.fillRect(-140, -262, 280, 6); c.restore(); }

// the house: one section (side cut), south to the right. Upper south wall = glazed collector (glass + black absorber, air channel between);
// a duct carries the warm air past a bin of salt drums between the ground-floor rooms (illustration after published descriptions)
const HS = { L: 150, R: 880, G: 1500, F: 1190, roofL: 880, roofR: 742, bin: [436, 1206, 152, 282], col: [856, 892, 770, 1180] };
const roofY = (x) => lerp(HS.roofL, HS.roofR, (x - HS.L) / (HS.R - HS.L));
const DAYPATH = [[874, 1170], [874, 800], [874, 846], [520, 846], [520, 1206], [520, 1488], [874, 1488], [874, 1170]].filter((p, i) => i !== 1);
const NIGHTL = [[430, 1290], [330, 1290], [250, 1330]], NIGHTR = [[594, 1290], [690, 1290], [770, 1330]];
function pathPt(P, u) { const L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
  let s = (u % 1) * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i]) { const k = s / L[i]; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; } s -= L[i]; } return P[P.length - 1]; }
function flowDots(c, P, t, n, speed, a, col = [255, 150, 60], r = 9) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const [x, y] = pathPt(P, i / n + t * speed); const g = c.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, `rgba(255,235,190,${0.95 * a})`); g.addColorStop(0.4, `rgba(${col[0]},${col[1]},${col[2]},${0.7 * a})`); g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.4, 0, 6.283); c.fill(); } c.restore(); }
function fan(c, x, y, r, an, k) { c.save(); c.translate(x, y); c.fillStyle = mix('#E7ECEE', '#566477', k); c.beginPath(); c.arc(0, 0, r + 8, 0, 6.283); c.fill(); c.strokeStyle = mix('#7C8790', '#2A3444', k); c.lineWidth = 4; c.stroke();
  c.rotate(an); c.fillStyle = mix('#56616B', '#C8D2DE', k); for (let i = 0; i < 3; i++) { c.rotate(2.094); c.beginPath(); c.ellipse(r * 0.48, 0, r * 0.5, r * 0.2, 0.35, 0, 6.283); c.fill(); } c.beginPath(); c.arc(0, 0, 5, 0, 6.283); c.fill(); c.restore(); }
function person(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.arc(0, -96, 20, 0, 6.283); c.fill(); rr(c, -24, -72, 48, 74, 22); c.fill(); c.restore(); }
function house(c, t, o = {}) { // o: night 0..1, sunlit 0..1, flowDay, flowNight, fanAn, melt, rel (heat given back), ring (drums)
  const k = o.night ?? 0, rel = o.rel ?? 0, ink = mix('#4C433C', '#10151F', k);
  // snow-covered ground (winter) and house shadow
  c.fillStyle = mix('#EEF3F4', '#8EA3BA', k); c.fillRect(-W, HS.G, W * 3, H); c.fillStyle = mix('#DCE6EA', '#6F849C', k); c.fillRect(-W, HS.G, W * 3, 16);
  // rooms
  c.fillStyle = mix('#F7EFE1', '#27304A', k); c.beginPath(); c.moveTo(HS.L, HS.G); c.lineTo(HS.L, roofY(HS.L)); c.lineTo(HS.R, roofY(HS.R)); c.lineTo(HS.R, HS.G); c.closePath(); c.fill();
  if (rel > 0) { c.save(); c.beginPath(); c.rect(HS.L, HS.F, HS.R - HS.L, HS.G - HS.F); c.clip(); for (const [x] of [[290], [730]]) { const g = c.createRadialGradient(x, 1330, 10, x, 1330, 300); g.addColorStop(0, `rgba(255,170,80,${0.55 * rel})`); g.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = g; c.fillRect(HS.L, HS.F, HS.R - HS.L, 320); } c.restore(); }
  // furniture + (at night) the family
  const fur = mix('#D8C9AF', '#151B2B', k); c.fillStyle = fur;
  rr(c, 186, 1418, 200, 60, 16); c.fill(); rr(c, 176, 1392, 34, 90, 12); c.fill(); rr(c, 362, 1392, 34, 90, 12); c.fill(); c.fillRect(186, 1478, 10, 22); c.fillRect(376, 1478, 10, 22);
  c.fillRect(650, 1420, 170, 14); c.fillRect(660, 1434, 10, 66); c.fillRect(800, 1434, 10, 66); rr(c, 196, 1130, 210, 48, 12); c.fill(); rr(c, 188, 1096, 22, 84, 8); c.fill();
  if (k > 0.3) { const pc = mix('#151B2B', '#0B0F18', 0); const pa = clamp((k - 0.3) / 0.4); c.save(); c.globalAlpha = pa; person(c, 248, 1430, 1.0, pc); person(c, 318, 1430, 0.9, pc); person(c, 732, 1452, 0.72, pc); c.restore(); }
  // ducts (day loop) and night outlets
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = mix('#BAC3C8', '#46536A', k); c.lineWidth = 30; c.beginPath(); DAYPATH.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  c.strokeStyle = mix('#D4DADD', '#56647C', k); c.lineWidth = 18; c.beginPath(); DAYPATH.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  for (const P of [NIGHTL, NIGHTR]) { c.strokeStyle = mix('#C9D0D4', '#4E5B72', k); c.lineWidth = 22; c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); } c.restore();
  // structure in section: walls, floor, roof (dark poché)
  c.fillStyle = ink; c.fillRect(HS.L - 22, roofY(HS.L) - 4, 22, HS.G - roofY(HS.L) + 4); c.fillRect(HS.R, HS.F - 6, 24, HS.G - HS.F + 6); c.fillRect(HS.L, HS.F - 10, HS.R - HS.L, 20);
  c.beginPath(); c.moveTo(HS.L - 40, roofY(HS.L - 40)); c.lineTo(HS.R + 50, roofY(HS.R + 50)); c.lineTo(HS.R + 50, roofY(HS.R + 50) - 26); c.lineTo(HS.L - 40, roofY(HS.L - 40) - 26); c.closePath(); c.fill();
  c.fillStyle = mix('#FFFFFF', '#B9C9DA', k); c.beginPath(); c.moveTo(HS.L - 40, roofY(HS.L - 40) - 26); c.lineTo(HS.R + 50, roofY(HS.R + 50) - 26); c.lineTo(HS.R + 50, roofY(HS.R + 50) - 44); c.lineTo(HS.L - 40, roofY(HS.L - 40) - 40); c.closePath(); c.fill();
  // the collector: black absorber panel, air channel, glass
  const [ax0, gx, cy0, cy1] = HS.col, sl = o.sunlit ?? 0; c.fillStyle = '#121212'; c.fillRect(ax0, cy0, 12, cy1 - cy0);
  if (sl > 0) { const g = c.createLinearGradient(ax0, 0, gx, 0); g.addColorStop(0, `rgba(255,90,30,${0.75 * sl})`); g.addColorStop(1, `rgba(255,170,60,${0.25 * sl})`); c.fillStyle = g; c.fillRect(ax0, cy0, gx - ax0, cy1 - cy0); }
  c.fillStyle = mix('#BFE3F5', '#5F86A8', k); c.fillRect(gx, cy0 - 6, 8, cy1 - cy0 + 6); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(gx + 2, cy0, 2, cy1 - cy0);
  // bin of salt drums (2 x 3) between the ground-floor rooms
  const [bx, by, bw, bh] = HS.bin; c.fillStyle = mix('#8C8172', '#2C3446', k); c.fillRect(bx - 10, by - 10, bw + 20, bh + 20);
  for (let i = 0; i < 6; i++) { const cx = bx + 8 + (i % 2) * 72, cy = by + 6 + Math.floor(i / 2) * 92; c.fillStyle = mix('#5D6A75', '#3A4658', k); rr(c, cx - 4, cy - 4, 72, 88, 10); c.fill();
    salt(c, cx, cy, 64, 80, { melt: o.melt ?? 0, glow: (o.melt ?? 0) * 0.9 + rel * 0.3, t, n: 14, sz: 14, seed: i + 2 }); c.strokeStyle = mix('#C7CED3', '#7C8AA0', k); c.lineWidth = 3; rr(c, cx, cy, 64, 80, 8); c.stroke(); }
  ring(c, bx + bw / 2, by + bh / 2, 200, o.ring ?? 0, 1, 7);
  // fans, air
  fan(c, 690, 846, 26, o.fanAn ?? 0, k); fan(c, 340, 1290, 20, -(o.fanAn ?? 0), k);
  flowDots(c, DAYPATH, t, 16, 0.22, o.flowDay ?? 0); for (const P of [NIGHTL, NIGHTR]) flowDots(c, P, t, 4, 0.7, o.flowNight ?? 0, [255, 130, 50], 11);
}
function houseFront(c, t, o = {}) { // the south front in winter: 18 tall upper-storey panels (the collector glazing), lit ground-floor windows, snow
  const g0 = 1430, x0 = 130, x1 = 890, top = 930, fl = 1160;
  c.fillStyle = '#0A1426'; c.fillRect(x0, top, x1 - x0, g0 - top); c.fillStyle = '#C9C2B6'; c.fillRect(x0, fl, x1 - x0, g0 - fl); c.fillStyle = '#B2AA9C'; c.fillRect(x0, top, x1 - x0, 18);
  const pw = (x1 - x0 - 19 * 4) / 18; for (let i = 0; i < 18; i++) { const px = x0 + 4 + i * (pw + 4), g = c.createLinearGradient(px, top + 22, px + pw, fl - 10); g.addColorStop(0, '#2E4B70'); g.addColorStop(0.5, '#14243D'); g.addColorStop(1, '#0B1528'); c.fillStyle = g; c.fillRect(px, top + 22, pw, fl - top - 32);
    c.fillStyle = 'rgba(200,220,255,0.18)'; c.fillRect(px + 3, top + 26, 4, fl - top - 44); }
  c.fillStyle = '#9F978A'; c.fillRect(x0, fl - 10, x1 - x0, 12);
  for (const [wx, ww] of [[190, 150], [400, 150], [690, 150]]) { const lit = o.lit ?? 1, g = c.createLinearGradient(0, 1220, 0, 1370); g.addColorStop(0, mix('#3A3F4A', '#FFD38A', lit)); g.addColorStop(1, mix('#2A2E38', '#F3A24A', lit)); c.fillStyle = g; c.fillRect(wx, 1220, ww, 150);
    glowDot(c, wx + ww / 2, 1300, 0.35 * lit, 180, [255, 170, 80]); c.strokeStyle = '#6F675C'; c.lineWidth = 8; c.strokeRect(wx, 1220, ww, 150); c.beginPath(); c.moveTo(wx + ww / 2, 1220); c.lineTo(wx + ww / 2, 1370); c.stroke(); }
  c.fillStyle = '#5A3F2A'; c.fillRect(585, 1240, 70, 190); c.save(); c.globalAlpha = o.fam ?? 0; for (const [px, s] of [[432, 0.9], [516, 0.85], [474, 0.55]]) person(c, px, 1372, s, '#3B2A1E'); c.restore();
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(x0 - 30, top + 6); for (let x = x0 - 30; x <= x1 + 30; x += 30) c.lineTo(x, top - 18 - 8 * rnd(x, 9)); c.lineTo(x1 + 30, top + 6); c.closePath(); c.fill();
  c.fillStyle = '#E8EEF6'; c.fillRect(-20, g0, W + 40, H); c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(-20, g0 + 8); for (let x = -20; x <= W + 40; x += 40) c.lineTo(x, g0 - 10 + 12 * Math.sin(x / 70)); c.lineTo(W + 40, g0 + 30); c.lineTo(-20, g0 + 30); c.closePath(); c.fill();
  for (const [tx, ts] of [[60, 1.1], [985, 1.25], [1040, 0.8]]) { c.save(); c.translate(tx, g0 + 10); c.scale(ts, ts); c.fillStyle = '#10261F'; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(0, -330 + j * 90); c.lineTo(-90 + j * 4, -150 + j * 70); c.lineTo(90 - j * 4, -150 + j * 70); c.closePath(); c.fill(); } c.fillStyle = '#FFFFFF'; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(0, -330 + j * 90); c.lineTo(-28, -284 + j * 90); c.lineTo(28, -284 + j * 90); c.closePath(); c.fill(); } c.restore(); } }
function flake(c, x, y, r, fill, a = 1) { // a winter badge: circle, snowflake, filled by fraction `fill` (0..1) from the bottom
  c.save(); c.globalAlpha = a; c.translate(x, y); c.fillStyle = 'rgba(2,28,22,0.9)'; c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.fill();
  if (fill > 0) { c.save(); c.beginPath(); c.arc(0, 0, r - 6, 0, 6.283); c.clip(); c.fillStyle = C.gold; c.fillRect(-r, r - 2 * r * clamp(fill), 2 * r, 2 * r * clamp(fill)); c.restore(); }
  c.strokeStyle = fill > 0.5 ? '#022C24' : C.cream; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * Math.PI / 3); c.beginPath(); c.moveTo(0, -r * 0.6); c.lineTo(0, r * 0.6); c.moveTo(-r * 0.18, -r * 0.42); c.lineTo(0, -r * 0.26); c.lineTo(r * 0.18, -r * 0.42); c.moveTo(-r * 0.18, r * 0.42); c.lineTo(0, r * 0.26); c.lineTo(r * 0.18, r * 0.42); c.stroke(); c.restore(); }
  c.strokeStyle = C.gold; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r - 2, 0, 6.283); c.stroke(); c.restore(); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const JAR = { x: CX, y: 980, s: 1 };
function nightBg(c) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#030A18'); g.addColorStop(0.55, '#0C1E3A'); g.addColorStop(1, '#173353'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function frame0A(c, t, o = {}) { // "SUNSHINE / AT NIGHT?": a jar of salt glowing with stored sunlight, on snow, under a crescent moon
  nightBg(c); stars(c, 1, t, 3, 480, 1180); moon(c, 205, 640, 70, 1); snowfall(c, t, 46, 0.55, 5, 90, 470);
  const sg = c.createLinearGradient(0, 1215, 0, H); sg.addColorStop(0, '#9FB5CE'); sg.addColorStop(0.09, '#4F6886'); sg.addColorStop(0.35, '#1B2C46'); sg.addColorStop(1, '#0A1528'); c.fillStyle = sg; // moonlit snow, darkening under the headline
  c.beginPath(); c.moveTo(0, 1250); for (let x = 0; x <= W; x += 40) c.lineTo(x, 1222 + 14 * Math.sin(x / 90)); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  c.fillStyle = 'rgba(230,238,250,0.55)'; c.beginPath(); c.moveTo(0, 1250); for (let x = 0; x <= W; x += 40) c.lineTo(x, 1222 + 14 * Math.sin(x / 90)); for (let x = W; x >= 0; x -= 40) c.lineTo(x, 1234 + 14 * Math.sin(x / 90)); c.closePath(); c.fill();
  jar(c, JAR.x, JAR.y, JAR.s, { t, glow: 1, melt: 0.35, a: o.ja ?? 1 }); headline(c, 'SUNSHINE', 'AT NIGHT?', o.ha ?? 1); }
function frame0B(c, t, o = {}) { // "STORED / SUNSHINE": her 1956 portrait print beside the glowing jar
  c.drawImage(BG.b, 0, 0); glowDot(c, 700, 1000, 0.35, 520); photo(c, POR, 80, 560, 330, -0.05); tape(c, 245, 556, 140, -0.08);
  jar(c, 690, 1010, 0.78, { t, glow: 1, melt: 0.35 }); headline(c, 'STORED', 'SUNSHINE', o.ha ?? 1); }
const F0_WINNER = 'A';

// ---------- scenes ----------
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail (A); the jar glows, snow falls, a slow push-in; the headline gives way to the caption
  const z = 1 + 0.07 * pr(t, 0.25, T.match[1], lin); c.save(); c.translate(JAR.x, JAR.y); c.scale(z, z); c.translate(-JAR.x, -JAR.y); frame0A(c, t, { ha: 0 }); c.restore(); headline(c, 'SUNSHINE', 'AT NIGHT?', 1 - pr(t, 1.45, 1.8)); }
const P2 = { x: CX, y: 1020, w: 700 }, Z2 = 2.15;
function sheetMap() { return mapper([0, 0, SHEET.width, SHEET.height], P2.x, P2.y, P2.w, 0); }
function scene2(c, t) { // STORE IT IN SALT. — her patent's drawing sheet ("Composition of matter for the storage of heat"): a bin of containers, each a salt
  c.drawImage(PAGE.lab, 0, 0); const m = sheetMap(), [fx, fy] = m((SP.fig3[0] + SP.fig3[1]) / 2, (SP.fig3[2] + SP.fig3[3]) / 2), k = eio(pr(t, T.match[1] - 0.05, T.match[1] + 0.7)), z = lerp(Z2, 1, k);
  c.save(); c.translate(lerp(JAR.x, fx, k), lerp(JAR.y, fy, k)); c.scale(z, z); c.translate(-fx, -fy); c.drawImage(PAGE.lab, 0, 0);
  print_(c, SHEET, [0, 0, SHEET.width, SHEET.height], P2.x, P2.y, P2.w, 0, 1, { hl: [[...SP.storage, pr(t, ws(10) + 0.25, ws(10) + 0.65, eout)]] });
  tape(c, P2.x - 240, P2.y - 506, 130, -0.12); tape(c, P2.x + 250, P2.y - 506, 130, 0.12);
  const [x0, y0] = m(SP.fig3[0], SP.fig3[2]), [x1, y1] = m(SP.fig3[1], SP.fig3[3]); halo(c, (x0 + x1) / 2, (y0 + y1) / 2, 150, 0.6 * pr(t, ws(13) - 0.1, ws(13) + 0.3), true);
  ring(c, (x0 + x1) / 2, (y0 + y1) / 2, 128, pr(t, ws(13) - 0.1, ws(13) + 0.35)); c.restore();
  pill(c, "GLAUBER'S SALT", CX, 1614, 54, pr(t, ws(13) - 0.05, ws(13) + 0.25, eout)); }
const YR = ws(15) - 0.1, MAR = ws(16) - 0.1, MASS = ws(20) - 0.1;
function scene3(c, t) { // IN 1948, MARIA TELKES HEATED A MASSACHUSETTS HOUSE THIS WAY. — her portrait (1956)
  c.drawImage(PAGE.doc, 0, 0); const z = lerp(1, 1.05, pr(t, SENT[2].start, T.rays[1], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  photo(c, POR, 200, 530, 600, -0.025, 1, pr(t, MAR, MAR + 1.1, lin)); tape(c, 500, 522, 170, -0.04); c.restore();
  const p1 = pr(t, YR, YR + 0.3, eout) * (1 - pr(t, MASS - 0.12, MASS)); pill(c, '1948', CX, 1500, 60, p1); pill(c, 'DOVER, MASSACHUSETTS', CX, 1500, 52, pr(t, MASS, MASS + 0.3, eout)); }
const SUNL = ws(24) - 0.1, AIR = ws(27) - 0.1, FANS = ws(29) - 0.1, DRUMS = ws(33) - 0.1, GLAU = ws(35) - 0.1, MELT = ws(39) - 0.15, NIGHT = ws(44) - 0.1, CRYS = ws(46) - 0.1, GIVE = ws(48) - 0.1, BACK = ws(51) - 0.1;
const meltK = (t) => clamp(pr(t, MELT, ws(42) + 0.2, lin) - pr(t, CRYS, BACK + 0.2, lin));
function houseCam(t) { const zi = pr(t, SENT[4].start - 0.2, SENT[4].start + 0.55), zo = pr(t, T.sunset[0], T.sunset[0] + 0.7), k = zi * (1 - zo);
  const bx = HS.bin[0] + HS.bin[2] / 2, by = HS.bin[1] + HS.bin[3] / 2; return { z: lerp(1, 2.05, k), fx: lerp(CX, bx, k), fy: lerp(1140, by, k), tx: CX, ty: lerp(1140, 1050, k) }; }
function sceneHouse(c, t) { // SUNLIT PANELS HEATED AIR ... SALT MELTED ... AT NIGHT, IT CRYSTALLIZED AGAIN, GIVING THE HEAT BACK. — the cut-away, day -> night
  const k = pr(t, T.sunset[0], T.sunset[1]), q = houseCam(t);
  sky(c, k); stars(c, k, t, 7, 470, 1200);
  c.save(); c.translate(q.tx, q.ty); c.scale(q.z, q.z); c.translate(-q.fx, -q.fy);
  sun(c, lerp(930, 1010, k), lerp(600, 1700, eio(k)), 62, 1 - k, t); moon(c, 190, lerp(1600, 640, eout(k)), 58, k);
  const sl = pr(t, SUNL, SUNL + 0.5) * (1 - k); if (sl > 0) { c.save(); c.globalAlpha = 0.55 * sl; c.strokeStyle = '#FFD87A'; c.lineWidth = 6; c.setLineDash([22, 16]); c.lineDashOffset = -t * 80;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(930 - 10 * i, 640 + 30 * i); c.lineTo(900, 820 + 100 * i); c.stroke(); } c.restore(); }
  const fanAn = 9 * Math.max(0, t - FANS);
  house(c, t, { night: k, sunlit: sl, flowDay: pr(t, AIR, AIR + 0.4) * (1 - pr(t, T.sunset[0], T.sunset[0] + 0.3)), flowNight: pr(t, GIVE - 0.4, GIVE + 0.2), fanAn, melt: meltK(t), rel: pr(t, GIVE, BACK + 0.2), ring: pr(t, DRUMS, DRUMS + 0.4) * (1 - pr(t, SENT[4].start - 0.2, SENT[4].start + 0.1)) });
  c.restore();
  const qa = pr(t, SENT[4].start - 0.25, SENT[4].start + 0.15) * (1 - pr(t, T.sunset[0], T.sunset[0] + 0.35));
  print_(c, QUOTE, [0, 0, QUOTE.width, QUOTE.height], CX, 1612, 860, -0.008, qa, { hl: [[...QP.glauber, pr(t, ws(38) - 0.1, ws(38) + 0.3, eout)], [...QP.salt, pr(t, ws(38) + 0.15, ws(38) + 0.35, eout)], [...QP.melting, pr(t, MELT, MELT + 0.45, eout)], [...QP.houses, pr(t, ws(40) - 0.1, ws(40) + 0.4, eout)]] });
  label(c, 'HER 1946 PATENT APPLICATION', CX, 1756, 24, 'rgba(20,40,60,0.7)', 'Mono', qa);
  pill(c, "GLAUBER'S SALT", CX, 1640, 54, pr(t, GLAU, GLAU + 0.3, eout) * (1 - pr(t, SENT[4].start - 0.35, SENT[4].start - 0.1)));
  label(c, 'ILLUSTRATION', CX, 1756, 24, k > 0.5 ? 'rgba(251,247,238,0.6)' : 'rgba(20,40,60,0.6)', 'Mono', (1 - qa) * (1 - pr(t, GLAU - 0.2, GLAU)) + pr(t, T.sunset[1], T.sunset[1] + 0.3)); }
const FAM = ws(55) - 0.1, TWO = ws(57) - 0.1, HALF = ws(60) - 0.1, WINT = ws(61) - 0.1;
function sceneWinter(c, t) { // IT WARMED A FAMILY FOR TWO AND A HALF WINTERS. — the south front in snow at night, warm windows; three winter badges fill
  nightBg(c); stars(c, 0.8, t, 11, 470, 900); moon(c, 860, 600, 52, 1); const z = lerp(1.04, 1, pr(t, T.snow[0], SENT[6].start + 2.4, lin)); c.save(); c.translate(CX, 1200); c.scale(z, z); c.translate(-CX, -1200);
  houseFront(c, t, { lit: 1, fam: pr(t, FAM, FAM + 0.4) }); c.restore(); snowfall(c, t, 70, 0.85, 13, 110, 470);
  const f = [pr(t, ws(53) - 0.1, ws(53) + 0.3), pr(t, TWO, TWO + 0.3), 0.5 * pr(t, HALF, HALF + 0.3)]; const ba = pr(t, SENT[6].start - 0.1, SENT[6].start + 0.3, eout);
  f.forEach((v, i) => flake(c, CX - 170 + i * 170, 1640, 62, v, ba)); }
const LES = ws(62) - 0.1, SAVE = ws(63) - 0.1, SCAR = ws(69) - 0.15;
function scene7(c, t) { // LESSON: SAVE WHAT'S PLENTIFUL FOR WHEN IT'S SCARCE. — her portrait; the jar fills from the sun, then glows out toward the moon
  c.drawImage(PAGE.lesson, 0, 0); photo(c, POR, 310, 505, 380, 0.03, 1, pr(t, LES, LES + 1.0, lin)); tape(c, 500, 500, 140, 0.05);
  const fill = pr(t, SAVE, SAVE + 0.9), out = pr(t, SCAR, SCAR + 0.6);
  c.save(); c.fillStyle = '#0E2E27'; rr(c, 110, 1080, 780, 430, 36); c.fill(); c.strokeStyle = C.goldDeep; c.lineWidth = 6; rr(c, 110, 1080, 780, 430, 36); c.stroke(); c.restore();
  sun(c, 215, 1295, 50, 1 - 0.6 * out, t); moon(c, 790, 1295, 50, 0.4 + 0.6 * out);
  if (fill > 0 && fill < 1) flowDots(c, [[295, 1295], [385, 1295]], t, 4, 1.1, Math.sin(Math.PI * fill), [255, 190, 70], 10);
  if (out > 0) flowDots(c, [[615, 1295], [715, 1295]], t, 4, 1.1, out, [255, 150, 60], 10);
  jar(c, CX, 1300, 0.55, { t, glow: 0.15 + 0.85 * fill, melt: fill * (1 - 0.6 * out) }); }
function scene8(c, t) { // CTA (verified Aarambh listing line)
  c.drawImage(BG.a, 0, 0); const a = pr(t, T.cta[1], T.cta[1] + 0.5, eout);
  c.save(); c.globalAlpha = 0.5 + 0.5 * a; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.drawImage(icon, CX - 150, 600, 300, 300); c.restore();
  label(c, 'Download Aarambh', CX, 1060, 76, C.cream); label(c, 'to support livelihood tools', CX, 1134, 42, C.gold, 'InterX');
  label(c, 'Fund verified livelihood tools', CX, 1250, 32, 'rgba(251,247,238,0.85)', 'InterB'); label(c, 'and follow their impact.', CX, 1292, 32, 'rgba(251,247,238,0.85)', 'InterB');
  label(c, 'Get it on Google Play', CX, 1400, 28, 'rgba(251,247,238,0.65)', 'Mono');
}

// ---------- render: scenes + VOX-scrapbook transitions (match cut, slide, sun-ray reveal, snow white-out, page turn) ----------
const bufA = createCanvas(W, H), bufB = createCanvas(W, H);
const SUNPT = [930, 600]; // where the house scene's sun sits on screen at the start (camera at rest)
function render(c, t) {
  const at = (fn, buf) => { const x = buf.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; fn(x, t); return buf; };
  const match = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(b, 0, 0); c.save(); c.globalAlpha = 1 - e; const s = 1 + 0.12 * e; c.translate(JAR.x, JAR.y); c.scale(s, s); c.translate(-JAR.x, -JAR.y); c.drawImage(a, 0, 0); c.restore();
    glowDot(c, JAR.x, JAR.y, 0.6 * Math.sin(Math.PI * u), 420, [255, 200, 110]); };
  const slide = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.translate(-W * e, 0); c.drawImage(a, 0, 0); c.restore(); c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.drawImage(b, W * (1 - e), 0); c.restore(); };
  const rays = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB); const [sx, sy] = SUNPT, R = 2400 * e;
    c.drawImage(a, 0, 0); c.save(); c.beginPath(); c.arc(sx, sy, Math.max(1, R), 0, 6.283); c.clip(); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.globalAlpha = 0.7 * Math.sin(Math.PI * u); c.strokeStyle = '#FFE3A0'; c.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const an = i * Math.PI / 8 + 0.2, r0 = R * 0.9, r1 = R * 0.9 + 260; c.lineWidth = 10 + 8 * rnd(i, 71); c.beginPath(); c.moveTo(sx + Math.cos(an) * r0, sy + Math.sin(an) * r0); c.lineTo(sx + Math.cos(an) * r1, sy + Math.sin(an) * r1); c.stroke(); }
    c.lineWidth = 14; c.beginPath(); c.arc(sx, sy, Math.max(1, R), 0, 6.283); c.stroke(); c.restore(); };
  const whiteout = (fa, fb, T0, T1) => { const u = clamp((t - T0) / (T1 - T0)), first = u < 0.5, k = first ? eio(u / 0.5) : 1 - eio((u - 0.5) / 0.5);
    c.drawImage(first ? at(fa, bufA) : at(fb, bufB), 0, 0); snowfall(c, t * 3, 160, k, 17, 420, 0); c.save(); c.globalAlpha = 0.93 * k; c.fillStyle = '#F4F8FC'; c.fillRect(0, 0, W, H); c.restore(); };
  const turn = (fa, fb, T0, T1) => { const u = (t - T0) / (T1 - T0), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(b, 0, 0); const f = lerp(W, 0, e); c.save(); c.beginPath(); c.rect(0, 0, f, H); c.clip(); c.drawImage(a, 0, 0); c.restore();
    const sg = c.createLinearGradient(f, 0, f + 80, 0); sg.addColorStop(0, 'rgba(2,34,28,0.4)'); sg.addColorStop(1, 'rgba(2,34,28,0)'); c.fillStyle = sg; c.fillRect(f, 0, 80, H);
    const fw = W - f; if (fw > 1) { const lift = Math.sin(Math.PI * u) * 40; c.save(); c.globalAlpha = 1 - pr(u, 0.85, 1); c.beginPath(); c.moveTo(f, 0); c.lineTo(f - fw * 0.5, -lift); c.lineTo(f - fw * 0.5, H + lift); c.lineTo(f, H); c.closePath();
      const bg = c.createLinearGradient(f - fw * 0.5, 0, f, 0); bg.addColorStop(0, '#0E3F37'); bg.addColorStop(1, '#062A24'); c.fillStyle = bg; c.fill(); c.restore(); } };
  if (t < T.match[0]) return scene1(c, t);
  if (t < T.match[1]) return match(scene1, scene2, T.match[0], T.match[1]);
  if (t < T.slide[0]) return scene2(c, t);
  if (t < T.slide[1]) return slide(scene2, scene3, T.slide[0], T.slide[1]);
  if (t < T.rays[0]) return scene3(c, t);
  if (t < T.rays[1]) return rays(scene3, sceneHouse, T.rays[0], T.rays[1]);
  if (t < T.snow[0]) return sceneHouse(c, t);   // includes the in-scene sunset (T.sunset)
  if (t < T.snow[1]) return whiteout(sceneHouse, sceneWinter, T.snow[0], T.snow[1]);
  if (t < T.turn[0]) return sceneWinter(c, t);
  if (t < T.turn[1]) return turn(sceneWinter, scene7, T.turn[0], T.turn[1]);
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
  const cues = { T, store: ws(10) - 0.05, salt: ws(13) - 0.05, year: YR, maria: MAR, mass: MASS, sunlit: SUNL, air: AIR, fans: FANS, drums: DRUMS, glauber: GLAU, melted: MELT, heat: ws(42) - 0.1,
    night: NIGHT, crystallized: CRYS, giving: GIVE, back: BACK, warmed: ws(53) - 0.1, two: TWO, half: HALF, winters: WINT, lesson: LES, save: SAVE, scarce: SCAR };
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
  for (const tt of arg('--times', '0,1.0,1.7,2.5,2.9,3.4,3.8,4.1,5.0,6.4,7.8,9.3,9.5,10.3,11.0,11.8,12.6,13.3,14.0,14.9,15.6,16.3,16.7,17.3,18.0,18.8,19.6,20.2,20.7,21.4,22.0,22.6,23.2,23.8,24.6,25.6,26.8,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
