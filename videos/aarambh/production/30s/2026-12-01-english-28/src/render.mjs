// Aarambh english-28 30 s #01 — Louis Pasteur and the swan-neck flask. Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules
// (context/25), the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (one idea per scene, 2–5 curiosity words, explanatory motion,
// a striking thumbnail). Replaces the brief's Percy Spencer microwave topic (already delivered as episode 11, english-09, including the candy-bar check;
// see context/42).
// Frame 0 = the real swan-neck flask Pasteur used (Wellcome Collection photograph, CC BY 4.0) with clear liquid and gold dust settling in its bend, his
// real portrait (Paul Nadar) + "WHY DID IT / STAY CLEAR?" (no fade/flicker/intro); narration from 0.05 s; thumbnail = frame 0.
// Story: boiled broth still spoiled; many said life simply arose in it -> Pasteur asked: is it the air, or the dust in it? -> he boiled broth in a flask
// with a long, bent neck (Paris, 1861 lecture) -> air could still get in, but dust settled in the bend (inside the neck) -> the broth stayed clear (the real
// flask); snap the neck off and in a day or two it spoiled -> lesson: to find a real cause, separate the suspects -> CTA.
// The flask drawings, the lamp, air wisps, dust specks, the neck interior and the suspect cards are original illustrations.
// Usage: node src/render.mjs --out build/video.mp4 | --stills build/st --times 1,5 | --cues | --capbounds | --thumb out.png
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 76 words, one per script word)
  [0, 3, ['Boiled broth', 'still spoiled.']],
  [4, 10, ['Many said life', 'simply arose in it.']],
  [11, 13, ['Louis Pasteur asked:']],
  [14, 22, ['is it the air,', 'or the dust in it?']],
  [23, 28, ['He boiled broth', 'in a flask']],
  [29, 33, ['with a long, bent neck.']],
  [34, 38, ['Air could still get in,']],
  [39, 44, ['but dust settled', 'in the bend.']],
  [45, 48, ['The broth stayed clear.']],
  [49, 52, ['Snap the neck off,']],
  [53, 60, ['and in a day or two,', 'it spoiled.']],
  [61, 66, ['Lesson: to find', 'a real cause,']],
  [67, 69, ['separate the suspects.']],
  [70, 75, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 11: SENT[1].start, 23: SENT[2].start, 34: SENT[3].start, 45: SENT[4].start, 61: SENT[5].start, 70: SENT[6].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  cut: SENT[1].start - 0.06,                          // hard cut on "Louis Pasteur asked: is it the air, or the dust in it?"
  push: [SENT[2].start - 0.3, SENT[2].start - 0.05],  // push to the boiling flask and the bending neck
  dive: [SENT[3].start - 0.35, SENT[3].start - 0.02], // dive into the neck: air passes, dust settles in the bend
  turn: [SENT[4].start - 0.35, SENT[4].start],        // page turn to the real flask: the broth stayed clear
  whip: [ws(49) - 0.45, ws(49) - 0.15],               // whip to the snapped neck: dust falls in, the broth spoils
  slide: [SENT[5].start - 0.35, SENT[5].start],       // slide to the lesson page
  cta: [SENT[6].start - 0.4, SENT[6].start],
};

// ---------- assets ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/louis-pasteur-nadar-pd.jpg'));                        // 1280x1765 standard-width copy (Paul Nadar, public domain)
const FLASK = await loadImage(path.join(ROOT, 'assets/pasteur-swan-neck-flask-wellcome-m0012521-ccby4.jpg')); // 1920x1380 copy (Wellcome Collection M0012521, CC BY 4.0)
const crop = (img, fx0, fy0, fx1, fy1) => { const w = Math.round(img.width * (fx1 - fx0)), h = Math.round(img.height * (fy1 - fy0)); const cv = createCanvas(w, h); cv.getContext('2d').drawImage(img, img.width * fx0, img.height * fy0, w, h, 0, 0, w, h); return cv; };
const PORC = crop(POR, 0.08, 0.04, 0.76, 0.52); // head and chest

// ---------- textures, backgrounds ----------
function noiseTile(s, seed, amp) {
  const c = createCanvas(s, s), x = c.getContext('2d'), im = x.createImageData(s, s);
  let a = seed >>> 0; const r = () => ((a = (a * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < s * s; i++) { const v = 128 + (r() - 0.5) * amp; im.data.set([v, v, v, 255], i * 4); }
  x.putImageData(im, 0, 0); return c;
}
const grainA = noiseTile(256, 7, 40), grainB = noiseTile(256, 99, 40), paperTex = noiseTile(256, 21, 14);
function makeBg(cx, cy, inner, outer) {
  const cv = createCanvas(W, H), c = cv.getContext('2d');
  c.fillStyle = outer; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(cx, cy, 60, cx, cy, 1150); g.addColorStop(0, inner); g.addColorStop(0.55, '#06392F'); g.addColorStop(1, outer);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.globalAlpha = 0.07; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(paperTex, 'repeat'); c.fillRect(0, 0, W, H);
  return cv;
}
const BG = { a: makeBg(640, 980, '#0E5A49', '#01130F'), b: makeBg(CX, 1040, '#0B5244', '#011410'), c: makeBg(CX, 980, '#2A0E1A', '#08030A') };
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
const PAGE = { recipe: makePaper(5, '#FBF3E2'), lesson: makePaper(11, '#FFFBF0') };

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



// ---------- flask objects (original illustration) ----------
PAGE.plate = makePaper(17, '#F4EEDD');
const BROTH = [217, 164, 65], MURK = [120, 98, 52];
const NECK_SWAN = [[0, -100], [0, -250], [-40, -340], [-150, -300], [-240, -200], [-320, -240], [-390, -340]];
const NECK_STRAIGHT = NECK_SWAN.map((_, i) => [0, -100 - i * 62]);
function crPts(P, n = 14) { // Catmull-Rom sampling through control points
  const out = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((j) => 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } }
  out.push(P[P.length - 1]); return out; }
const neckPts = (b) => crPts(NECK_SWAN.map((p, i) => [lerp(NECK_STRAIGHT[i][0], p[0], b), lerp(NECK_STRAIGHT[i][1], p[1], b)]));
function stroke(c, pts) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); }
function flaskSN(c, x, y, s, o = {}) { // a round flask whose neck can be straight (b = 0) or swan-curved (b = 1); o.cut: neck snapped at this fraction
  const b = o.bend ?? 1, cl = o.cloudy ?? 0, t = o.t ?? 0; c.save(); c.translate(x, y); c.scale(s, s);
  let pts = neckPts(b); if (o.cut !== undefined) pts = pts.slice(0, Math.max(2, Math.floor(pts.length * o.cut)));
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = o.dark ? 'rgba(225,242,236,0.55)' : 'rgba(18,59,49,0.75)'; c.lineWidth = 30; stroke(c, pts); c.strokeStyle = o.dark ? 'rgba(6,30,26,0.85)' : 'rgba(250,246,234,1)'; c.lineWidth = 22; stroke(c, pts);
  if (o.heat > 0) { c.save(); c.globalCompositeOperation = o.dark ? 'lighter' : 'source-over'; c.strokeStyle = `rgba(255,140,40,${0.55 * o.heat})`; c.lineWidth = 22; stroke(c, pts.slice(12, 60)); c.restore(); }
  c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 4; stroke(c, pts.map(([px, py]) => [px - 6, py]));
  // bulb with broth
  c.save(); c.beginPath(); c.arc(0, 0, 112, 0, 6.283); c.clip(); c.fillStyle = o.dark ? 'rgba(8,36,30,0.75)' : 'rgba(246,240,224,0.9)'; c.fillRect(-120, -120, 240, 240);
  const lv = -18, col = BROTH.map((v, i) => Math.round(lerp(v, MURK[i], cl))); const g = c.createLinearGradient(0, lv, 0, 112); g.addColorStop(0, `rgba(${col},${0.75 + 0.2 * cl})`); g.addColorStop(1, `rgba(${col.map((v) => v * 0.7)},0.95)`); c.fillStyle = g;
  c.beginPath(); c.moveTo(-120, lv + Math.sin(t * 3) * 3); for (let xx = -120; xx <= 120; xx += 10) c.lineTo(xx, lv + Math.sin(t * 3 + xx * 0.05) * 3); c.lineTo(120, 120); c.lineTo(-120, 120); c.closePath(); c.fill();
  if (cl > 0) { for (let i = 0; i < 46; i++) { const px = (rnd(i, 91) - 0.5) * 200, py = lv + 10 + rnd(i, 92) * 90; c.fillStyle = `rgba(70,90,50,${0.7 * clamp(cl * 1.6 - rnd(i, 93) * 0.6)})`; c.beginPath(); c.arc(px, py, 2 + 6 * rnd(i, 94), 0, 6.283); c.fill(); } }
  if (o.boil > 0) { for (let i = 0; i < 14; i++) { const ph = (t * (1.2 + rnd(i, 95)) + rnd(i, 96)) % 1, px = (rnd(i, 97) - 0.5) * 170, py = 100 - ph * (118 + lv); c.strokeStyle = `rgba(255,255,255,${0.7 * o.boil * (1 - ph)})`; c.lineWidth = 2; c.beginPath(); c.arc(px, py, 4 + 6 * rnd(i, 98), 0, 6.283); c.stroke(); } }
  c.restore();
  c.strokeStyle = o.dark ? 'rgba(225,242,236,0.9)' : 'rgba(18,59,49,0.8)'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 112, 0, 6.283); c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 5; c.beginPath(); c.arc(-30, -30, 70, 3.4, 4.3); c.stroke();
  if (o.cut !== undefined) { const [ex, ey] = pts[pts.length - 1]; c.strokeStyle = 'rgba(225,242,236,0.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(ex - 15, ey + 4); c.lineTo(ex - 5, ey - 8); c.lineTo(ex + 4, ey + 2); c.lineTo(ex + 15, ey - 6); c.stroke(); }
  c.restore(); return pts.map(([px, py]) => [x + px * s, y + py * s]); }
function lamp(c, x, y, s, f, t) { // a spirit lamp with a flame of strength f
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6E5A3A'; rr(c, -70, 0, 140, 70, 14); c.fill(); c.fillStyle = '#4A3A22'; c.fillRect(-12, -18, 24, 20);
  if (f > 0) { const fl = 1 + 0.08 * Math.sin(t * 30) + 0.05 * Math.sin(t * 47); c.save(); c.globalCompositeOperation = 'lighter'; c.scale(fl, fl); const g = c.createRadialGradient(0, -60 * f, 4, 0, -50 * f, 70 * f); g.addColorStop(0, 'rgba(255,240,190,0.95)'); g.addColorStop(0.5, 'rgba(255,150,50,0.7)'); g.addColorStop(1, 'rgba(255,120,30,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(-26 * f, -18); c.quadraticCurveTo(-30 * f, -80 * f, 0, -120 * f); c.quadraticCurveTo(30 * f, -80 * f, 26 * f, -18); c.closePath(); c.fill(); c.restore(); }
  c.restore(); }
function alongPath(pts, u) { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let d = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const f = L[i] ? d / L[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } d -= L[i]; } return pts[pts.length - 1]; }
function speck(c, x, y, r, a, col = [241, 180, 68]) { if (a <= 0) return; glowDot(c, x, y, 0.55 * a, r * 3.2, col); c.save(); c.globalAlpha = a; c.fillStyle = `rgb(${col})`; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); c.restore(); }
function wisp(c, pts, u, a, w = 4) { if (a <= 0) return; const seg = []; for (let k = 0; k <= 12; k++) seg.push(alongPath(pts, u - 0.08 + 0.08 * k / 12)); c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(251,247,238,0.75)'; c.lineWidth = w; c.lineCap = 'round'; stroke(c, seg); c.restore(); }
function fitLabel(c, text, x, y, maxSize, maxW, col, a = 1) { c.save(); c.font = `800 ${maxSize}px InterX`; const w = c.measureText(text).width; c.restore(); const sz = Math.min(maxSize, Math.floor(maxSize * maxW / w)); label(c, text, x, y, sz, col, 'InterX', a); return sz; }

// ---------- scenes (each draws the full frame; t is global time) ----------
// the real flask photo: neck path in image pixels (1920x1380 copy): open tip -> low bend -> peak -> down into the bulb
const PHOTO_NECK = [[290, 146], [420, 380], [560, 590], [650, 655], [780, 610], [1060, 380], [1290, 250], [1420, 235], [1452, 330], [1452, 520]], PHOTO_BEND = 0.33; // fraction of the path at the low bend
const F0 = { fx: 214, fy: 560, fw: 772, por: [40, 890, 330, -0.06] }; F0.fh = F0.fw * FLASK.height / FLASK.width;
const photoPath = (x, y, w) => PHOTO_NECK.map(([ix, iy]) => [x + w * ix / FLASK.width, y + w * FLASK.height / FLASK.width * iy / FLASK.height]);
function dustInPhoto(c, x, y, w, t, n = 14, a = 1) { // dust specks drift in at the open tip and stop in the low bend (on the real flask)
  const P = photoPath(x, y, w);
  for (let i = 0; i < n; i++) { const t0 = -2 + i * 0.42, u = clamp((t - t0) / 1.6) * PHOTO_BEND, settled = u >= PHOTO_BEND - 1e-3; let [px, py] = alongPath(P, u); if (settled) { px += (rnd(i, 61) - 0.5) * 22; py += 6 + rnd(i, 62) * 6; }
    speck(c, px, py, 3.2, a * (settled ? 0.9 : 0.8)); } }
const SWEEP0 = ws(4) - 0.3; // light sweep over his portrait while "Many said life simply arose in it" is spoken
function scene1(c, t) { // HOOK — frame 0 is complete: the real swan-neck flask Pasteur used (clear liquid), gold dust caught in its bend, his portrait + "WHY DID IT / STAY CLEAR?"
  c.drawImage(BG.a, 0, 0);
  const z = lerp(1.0, 1.03, pr(t, 0, T.cut, lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  photo(c, FLASK, F0.fx, F0.fy, F0.fw, 0, 1);
  const bx = F0.fx + F0.fw * 1440 / FLASK.width, by = F0.fy + F0.fh * 1020 / FLASK.height; glowDot(c, bx, by, 0.35 + 0.1 * Math.sin(t * 2.5), 150, [251, 230, 170]);
  dustInPhoto(c, F0.fx, F0.fy, F0.fw, t);
  tape(c, F0.fx + 110, F0.fy - 6, 170, -0.3); tape(c, F0.fx + F0.fw - 90, F0.fy - 4, 170, 0.28);
  photo(c, PORC, ...F0.por, 1, t > SWEEP0 ? pr(t, SWEEP0, SWEEP0 + 1.1, lin) : -1); tape(c, F0.por[0] + 90, F0.por[1] - 4, 150, -0.35);
  c.restore();
  dust(c, t, 1, 0.45);
  fitLabel(c, 'WHY DID IT', CX, 1462, 124, 800, C.cream); fitLabel(c, 'STAY CLEAR?', CX, 1580, 124, 800, C.gold);
}
const AIRQ = ws(17) - 0.15, DUSTQ = ws(20) - 0.15, NAME = ws(11) - 0.15;
function scene2(c, t) { // IS IT THE AIR, OR THE DUST IN IT? an open flask; air wisps and gold dust drift down toward its mouth
  c.drawImage(BG.b, 0, 0); const z = lerp(1, 1.05, pr(t, T.cut, T.push[0], lin)); c.save(); c.translate(CX, 1050); c.scale(z, z); c.translate(-CX, -1050);
  const fx = CX, fy = 1350, s = 1.25, pts = flaskSN(c, fx, fy, s, { bend: 0, t, dark: true }), mouth = pts[pts.length - 1];
  for (let i = 0; i < 7; i++) { const u = ((t * 0.35 + i / 7) % 1); const P = [[mouth[0] - 260 + i * 70, 560], [mouth[0] - 80 + i * 25, 700], [mouth[0], mouth[1] - 10]]; wisp(c, crPts(P), u, 0.45 * (1 - u * 0.4), 3); }
  for (let i = 0; i < 16; i++) { const u = ((t * 0.22 + rnd(i, 71)) % 1), x = lerp(mouth[0] - 300 + rnd(i, 72) * 600, mouth[0] + (rnd(i, 73) - 0.5) * 20, u * u), y = lerp(560, mouth[1], u); speck(c, x, y, 3.5, 0.9 * pr(t, DUSTQ - 0.2, DUSTQ + 0.2) + 0.35); }
  c.restore();
  circlePortrait(c, POR, 0.42, 0.22, 0.2, 190, 640, 90, pr(t, NAME, NAME + 0.3, eout));
  pill(c, 'AIR?', 300, 1060, 56, pr(t, AIRQ, AIRQ + 0.3, eout)); pill(c, 'DUST?', 700, 1060, 56, pr(t, DUSTQ, DUSTQ + 0.3, eout));
}
const BOIL = ws(24) - 0.15, BEND = [ws(31) - 0.25, ws(33) + 0.25], ST61 = ws(28) - 0.15;
function scene3(c, t) { // HE BOILED BROTH IN A FLASK WITH A LONG, BENT NECK: the broth boils; the neck is heated and bent into an S
  c.drawImage(PAGE.lesson, 0, 0); const z = lerp(1, 1.05, pr(t, T.push[1], T.dive[0], lin)); c.save(); c.translate(CX, 1050); c.scale(z, z); c.translate(-CX, -1050);
  const bd = pr(t, BEND[0], BEND[1], eio), heat = pr(t, BEND[0] - 0.4, BEND[0]) * (1 - pr(t, BEND[1], BEND[1] + 0.5));
  lamp(c, 600, 1440, 1.2, 0.5 + 0.5 * pr(t, BOIL - 0.3, BOIL), t);
  flaskSN(c, 600, 1300, 1.25, { bend: bd, boil: pr(t, BOIL, BOIL + 0.4), heat, t });
  c.restore();
  stamp(c, ['1861', 'PARIS'], 230, 1340, pr(t, ST61, ST61 + 0.25, eout), -0.08, C.goldDeep, 'rgba(255,253,246,0.92)');
  label(c, 'bent neck', 330, 820, 46, C.ink, 'InterB', pr(t, BEND[1] - 0.1, BEND[1] + 0.25, eout));
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 820, 1590, 180, 0.25, 1);
}
const MACRO = crPts([[100, 640], [250, 900], [470, 1210], [690, 1040], [830, 780], [930, 900], [950, 1580]], 18), MBEND = 0.36, AIRIN = sStart(34) - 0.05, DSET = ws(40) - 0.2;
function scene4(c, t) { // INSIDE THE NECK: air flows all the way through; dust falls out of the slow air and settles in the low bend
  c.drawImage(BG.b, 0, 0); const z = lerp(1.06, 1, pr(t, T.dive[1], T.turn[0], lin)); c.save(); c.translate(CX, 1100); c.scale(z, z); c.translate(-CX, -1100);
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.strokeStyle = 'rgba(200,236,228,0.38)'; c.lineWidth = 132; stroke(c, MACRO); c.shadowBlur = 0;
  c.strokeStyle = 'rgba(12,64,56,0.92)'; c.lineWidth = 108; stroke(c, MACRO); c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 10; stroke(c, MACRO.map(([x, y]) => [x - 40, y - 18])); c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 26; stroke(c, MACRO.map(([x, y]) => [x + 30, y + 14])); c.restore();
  const aa = pr(t, AIRIN - 0.2, AIRIN + 0.2);
  c.save(); c.shadowColor = 'rgba(251,247,238,0.8)'; c.shadowBlur = 18; for (let i = 0; i < 6; i++) wisp(c, MACRO.map(([x, y]) => [x + 18 * Math.sin(i * 2.1), y + 12 * Math.cos(i * 1.7)]), ((t - AIRIN) * 0.3 + i / 6) % 1, 0.4 * aa, 12); c.restore();
  const da = pr(t, DSET - 0.9, DSET - 0.5);
  for (let i = 0; i < 22; i++) { const t0 = DSET - 0.9 + i * 0.07, u = clamp((t - t0) / 1.3) * MBEND, settled = u >= MBEND - 1e-3; let [px, py] = alongPath(MACRO, u);
    if (settled) { px += (rnd(i, 81) - 0.5) * 70; py += 26 + rnd(i, 82) * 14 - Math.abs(rnd(i, 81) - 0.5) * 16; } else py += Math.sin(t * 4 + i) * 6; speck(c, px, py, 6, da); }
  c.restore();
  label(c, 'air', 820, 640, 52, 'rgba(251,247,238,0.9)', 'InterB', pr(t, AIRIN + 0.3, AIRIN + 0.6, eout));
  pill(c, 'DUST STOPS HERE', 470, 1420, 50, pr(t, ws(44) - 0.3, ws(44), eout));
}
const CLEAR = ws(48) - 0.2, PH = { x: 110, y: 640, w: 860 }; PH.h = PH.w * FLASK.height / FLASK.width;
function scene5(c, t) { // THE BROTH STAYED CLEAR: the real flask (Wellcome Collection), its liquid clear
  c.drawImage(PAGE.plate, 0, 0); const z = lerp(1, 1.05, pr(t, T.turn[1], T.whip[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  photo(c, FLASK, PH.x, PH.y, PH.w, 0, 1); tape(c, PH.x + 110, PH.y - 6, 170, -0.3); tape(c, PH.x + PH.w - 100, PH.y + PH.h + 6, 170, -0.25);
  dustInPhoto(c, PH.x, PH.y, PH.w, t, 14, 0.9);
  const bx = PH.x + PH.w * 1440 / FLASK.width, by = PH.y + PH.h * 1020 / FLASK.height, cg = pr(t, CLEAR, CLEAR + 0.4, eout); glowDot(c, bx, by, 0.5 * cg, 190, [251, 236, 190]);
  c.restore();
  label(c, 'a flask Pasteur used', CX, 1360, 40, C.ink, 'InterB', 0.9); label(c, 'Wellcome Collection, CC BY 4.0', CX, 1410, 28, 'rgba(18,59,49,0.65)', 'InterB', 0.9);
  pill(c, 'CLEAR', 770, 1260, 56, cg);
}
const SNAP = ws(49) - 0.15, DAY1 = ws(56) - 0.15, DAY2 = ws(58) - 0.1, SPOIL = ws(60) - 0.15;
function scene6(c, t) { // SNAP THE NECK OFF: dust falls straight in; a day or two later the broth spoils
  c.drawImage(BG.b, 0, 0); const z = lerp(1, 1.04, pr(t, T.whip[1], T.slide[0], lin)); c.save(); c.translate(CX, 1100); c.scale(z, z); c.translate(-CX, -1100);
  const snapped = t >= SNAP, fall = pr(t, SNAP, SNAP + 0.8, lin), cl = pr(t, DAY1, SPOIL + 0.3, eio);
  const fx = 620, fy = 1380, s = 1.3, pts = flaskSN(c, fx, fy, s, { bend: 1, cut: snapped ? 0.22 : undefined, cloudy: cl, t, dark: true });
  if (snapped && fall < 1) { const full = neckPts(1).map(([x, y]) => [fx + x * s, fy + y * s]), piece = full.slice(Math.floor(full.length * 0.22)); c.save(); c.globalAlpha = 1 - fall; c.translate(0, 900 * fall * fall); c.rotate(-0.15 * fall);
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(225,242,236,0.55)'; c.lineWidth = 30 * s; stroke(c, piece); c.strokeStyle = 'rgba(6,30,26,0.85)'; c.lineWidth = 20 * s; stroke(c, piece); c.restore(); }
  if (snapped) { const top = pts[pts.length - 1]; for (let i = 0; i < 18; i++) { const u = ((t - SNAP) * 0.45 + rnd(i, 75)) % 1; if (t - SNAP < rnd(i, 75) * 1.5) continue; const x = lerp(top[0] + (rnd(i, 76) - 0.5) * 300, top[0] + (rnd(i, 77) - 0.5) * 16, u), y = lerp(560, top[1] + 260, u); speck(c, x, y, 3.5, 0.85 * (1 - u * 0.3)); } }
  c.restore();
  const d1 = pr(t, DAY1, DAY1 + 0.2, eout), d2 = pr(t, DAY2, DAY2 + 0.2, eout);
  pill(c, d2 > 0 ? 'DAY 2' : 'DAY 1', 790, 700, 50, Math.max(d1, d2) * (1 - pr(t, SPOIL, SPOIL + 0.3)));
  pill(c, 'SPOILED', 620, 1640, 58, pr(t, SPOIL, SPOIL + 0.3, eout), '#E36A55');
}
const MIX = ws(65) - 0.2, SEP = ws(67) - 0.15, VERD = ws(69) - 0.1, CARD7 = VERD + 0.45;
function suspectCard(c, x, y, k, rot_, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot_); c.shadowColor = 'rgba(0,0,0,0.28)'; c.shadowBlur = 22; c.shadowOffsetY = 8; c.fillStyle = '#FFFDF6'; c.fillRect(-130, -160, 260, 320); c.shadowColor = 'rgba(0,0,0,0)';
  c.strokeStyle = 'rgba(18,59,49,0.3)'; c.lineWidth = 2; c.strokeRect(-118, -148, 236, 296);
  if (k === 'air') { c.strokeStyle = C.ink; c.lineWidth = 6; c.lineCap = 'round'; for (let j = 0; j < 3; j++) { c.beginPath(); c.moveTo(-70, -60 + j * 40); c.bezierCurveTo(-30, -90 + j * 40, 20, -30 + j * 40, 70, -60 + j * 40); c.stroke(); } }
  else { for (let j = 0; j < 22; j++) { c.fillStyle = C.goldDeep; c.beginPath(); c.arc((rnd(j, 66) - 0.5) * 160, -40 + (rnd(j, 67) - 0.5) * 120, 4 + 5 * rnd(j, 68), 0, 6.283); c.fill(); } }
  c.fillStyle = C.ink; c.font = '800 46px InterX'; c.textAlign = 'center'; c.fillText(k === 'air' ? 'AIR' : 'DUST', 0, 118); c.restore(); }
function scene7(c, t) { // LESSON: separate the suspects — air and dust pinned together; the bend splits them; dust is the cause
  c.drawImage(PAGE.lesson, 0, 0);
  const sp = pr(t, SEP, SEP + 0.6, eio), v = pr(t, VERD, VERD + 0.3, eout), pin = pr(t, T.slide[0] + 0.05, T.slide[0] + 0.4, eout);
  const ax = lerp(430, 270, sp), dx = lerp(570, 730, sp);
  suspectCard(c, ax, 960, 'air', lerp(-0.08, -0.04, sp), pin); suspectCard(c, dx, 990, 'dust', lerp(0.1, 0.05, sp), pin);
  const q = pr(t, MIX, MIX + 0.3, eout) * (1 - sp); if (q > 0) label(c, '?', CX, 760, 140, C.goldDeep, 'Fraunces', q);
  if (sp > 0) { c.save(); c.globalAlpha = sp; c.strokeStyle = C.ink; c.lineWidth = 14; c.lineCap = 'round'; const P = crPts([[CX - 10, 760], [CX + 30, 860], [CX - 30, 980], [CX + 10, 1100], [CX, 1220]]); stroke(c, P); c.strokeStyle = '#FFFBF0'; c.lineWidth = 6; stroke(c, P); c.restore(); }
  if (v > 0) { c.save(); c.globalAlpha = v; c.strokeStyle = '#C0392B'; c.lineWidth = 8; c.beginPath(); c.arc(dx, 990, 190 * (1.2 - 0.2 * v), -1.3, -1.3 + 6.283 * v); c.stroke(); c.restore(); pill(c, 'CAUSE', dx, 1240, 50, v, '#E36A55'); label(c, 'cleared', ax, 1220, 44, C.ink, 'InterB', v); }
  const cd = pr(t, CARD7, CARD7 + 0.3, eout);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1460); c.scale(0.9 + 0.1 * cd, 0.9 + 0.1 * cd); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -340, -58, 680, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText('separate the suspects', 0, 14); c.restore(); }
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 820, 1590, 180, 0.25, 1);
}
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
  const dive = (fa, fb, T0, T1, cx, cy) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.globalAlpha = e; const sb = lerp(0.82, 1, e); c.translate(CX, 900); c.scale(sb, sb); c.translate(-CX, -900); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.globalAlpha = 1 - e; const sa = 1 + 2.6 * e; c.translate(cx, cy); c.scale(sa, sa); c.translate(-cx, -cy); c.drawImage(a, 0, 0); c.restore(); c.globalAlpha = 1; };
  const turn = (fa, fb, T0, T1) => { const u = (t - T0) / (T1 - T0), e = eio(u); const a = at(fa, bufA), b = at(fb, bufB);
    c.drawImage(b, 0, 0); const f = lerp(W, 0, e); c.save(); c.beginPath(); c.rect(0, 0, f, H); c.clip(); c.drawImage(a, 0, 0); c.restore();
    const sg = c.createLinearGradient(f, 0, f + 80, 0); sg.addColorStop(0, 'rgba(2,34,28,0.4)'); sg.addColorStop(1, 'rgba(2,34,28,0)'); c.fillStyle = sg; c.fillRect(f, 0, 80, H);
    const fw = W - f; if (fw > 1) { const lift = Math.sin(Math.PI * u) * 40; c.save(); c.globalAlpha = 1 - pr(u, 0.85, 1); c.beginPath(); c.moveTo(f, 0); c.lineTo(f - fw * 0.5, -lift); c.lineTo(f - fw * 0.5, H + lift); c.lineTo(f, H); c.closePath();
      const bg = c.createLinearGradient(f - fw * 0.5, 0, f, 0); bg.addColorStop(0, '#0E3F37'); bg.addColorStop(1, '#062A24'); c.fillStyle = bg; c.fill(); c.restore(); } };
  const whip = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    for (let k = 0; k < 3; k++) { c.globalAlpha = k ? 0.25 : 1; c.drawImage(a, -W * e - k * 40 * Math.sin(Math.PI * e), 0); } c.globalAlpha = 1;
    for (let k = 0; k < 3; k++) { c.globalAlpha = k ? 0.25 : 1; c.drawImage(b, W * (1 - e) + k * 40 * Math.sin(Math.PI * e), 0); } c.globalAlpha = 1; };
  if (t < T.cut) return scene1(c, t);
  if (t < T.push[0]) return scene2(c, t);
  if (t < T.push[1]) return push(scene2, scene3, T.push[0], T.push[1]);
  if (t < T.dive[0]) return scene3(c, t);
  if (t < T.dive[1]) return dive(scene3, scene4, T.dive[0], T.dive[1], 330, 840);
  if (t < T.turn[0]) return scene4(c, t);
  if (t < T.turn[1]) return turn(scene4, scene5, T.turn[0], T.turn[1]);
  if (t < T.whip[0]) return scene5(c, t);
  if (t < T.whip[1]) return whip(scene5, scene6, T.whip[0], T.whip[1]);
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
  const cues = { T, sweep: SWEEP0, name: NAME, airQ: AIRQ, dustQ: DUSTQ, boil: BOIL, bend: BEND, st61: ST61, airIn: AIRIN, dustSet: DSET, dustPill: ws(44) - 0.3,
    clear: CLEAR, snap: SNAP, day1: DAY1, day2: DAY2, spoil: SPOIL, mix: MIX, sep: SEP, verdict: VERD, card: CARD7 };
  writeFileSync(path.join(ROOT, 'src/cues.json'), JSON.stringify(cues, null, 1)); console.log(JSON.stringify(cues));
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
  for (const tt of arg('--times', '0,1.6,3.2,5.2,6.6,7.6,8.8,10.2,11.2,12.4,13.6,14.4,15.4,16.0,17.0,18.0,19.0,21.2,22.6,23.4,24.6,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
