// Aarambh english-30 30 s #01 — William Harvey and the one-way valves. Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules
// (context/25), the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum. Replaces the brief's Stephanie Kwolek / Kevlar topic (already
// delivered as episode 19, english-17, including the cloudy solution; see context/44).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt) + "ONE WAY ONLY"; narration from 0.05 s;
// thumbnail = frame 0; the hook animates the same subject.
// Story: Harvey pressed a vein in a bound arm; one stretch stayed empty -> why couldn't blood flow back in? -> his real 1628 figures (the knots are valves);
// tiny valves open one way only, toward the heart (a cutaway) -> he did the math: in half an hour the heart pumps more blood than the body holds -> so
// the same blood must travel in a circle -> lesson: trust what you can test, not just what is written (his "not from books but from dissections") -> CTA.
// Sources: W. Harvey, De Motu Cordis (1628), Willis translation, ch. IX, XIII, XIV and the dedication. The arm, valve, heart, jar and loop drawings are
// original illustrations.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 74 words, one per script word)
  [0, 8, ['William Harvey pressed', 'a vein in a bound arm.']],
  [9, 12, ['One stretch stayed empty.']],
  [13, 18, ["Why couldn't blood", 'flow back in?']],
  [19, 22, ['Tiny valves inside veins']],
  [23, 29, ['open one way only:', 'toward the heart.']],
  [30, 34, ['He also did the math:']],
  [35, 40, ['in half an hour,', 'the heart pumps']],
  [41, 47, ['more blood than', 'the body holds.']],
  [48, 56, ['So the same blood must', 'travel in a circle.']],
  [57, 62, ['Lesson: trust what', 'you can test,']],
  [63, 67, ['not just what is written.']],
  [68, 73, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 13: SENT[1].start, 19: SENT[2].start, 30: SENT[3].start, 48: SENT[4].start, 57: SENT[5].start, 68: SENT[6].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  cut: SENT[1].start - 0.06,                          // hard cut on "Why couldn't blood flow back in?"
  push: [SENT[2].start - 0.3, SENT[2].start - 0.05],  // push to his real 1628 figures
  dive: [ws(23) - 0.4, ws(23) - 0.08],                // dive into a valve knot: the cutaway
  turn: [SENT[3].start - 0.35, SENT[3].start],        // page turn to the math
  push2: [SENT[4].start - 0.3, SENT[4].start - 0.05], // push to the circle
  slide: [SENT[5].start - 0.35, SENT[5].start],       // slide to the lesson page
  cta: [SENT[6].start - 0.4, SENT[6].start],
};

// ---------- assets ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/william-harvey-after-mijtens-1627-npg-pd.jpg'));   // 646x762 (after Daniël Mijtens, 1627; NPG 5115; public domain)
const FIGS = await loadImage(path.join(ROOT, 'assets/harvey-1628-de-motu-cordis-figs1-2-pd.jpg'));     // 1293x901 (De Motu Cordis, 1628, Figurae 1 and 2; public domain)
const crop = (img, fx0, fy0, fx1, fy1) => { const w = Math.round(img.width * (fx1 - fx0)), h = Math.round(img.height * (fy1 - fy0)); const cv = createCanvas(w, h); cv.getContext('2d').drawImage(img, img.width * fx0, img.height * fy0, w, h, 0, 0, w, h); return cv; };
const PORC = crop(POR, 0.22, 0.06, 0.95, 0.78); // head, beard and ruff
// knots (valves) B, C, D on Figura 1, and H, O on Figura 2, in FIGS pixels (measured on the 1293x901 copy)
const KNOTS1 = [[340, 218], [424, 214], [537, 190], [663, 171]]; // B, C, D, D on Figura 1 (re-measured on a full-resolution still)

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



// ---------- arm, vein and valve (original illustration) ----------
PAGE.plate = makePaper(17, '#F4EEDD');
const SKIN = ['#F0C9A0', '#D9A577', '#B9835A'], VEIN = '#3E3470', BLOOD = '#B3262E';
const ARM = { e: [150, 1290], w: [1150, 600], r0: 158, r1: 122 }; // elbow (bottom-left) and wrist (top-right) for the frame-0 arm
const armPt = (u, side = 0) => { const [x0, y0] = ARM.e, [x1, y1] = ARM.w, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, r = lerp(ARM.r0, ARM.r1, u) * (1 + 0.1 * Math.sin(u * Math.PI * 1.1) * (side > 0 ? 1.3 : 0.8)); return [x0 + dx * u + nx * r * side, y0 + dy * u + ny * r * side]; };
const VEINU = (u) => armPt(u, -0.28 + 0.1 * Math.sin(u * 5)); // the vein runs along the arm's upper face
const VALVES = [0.2, 0.37, 0.53], PRESSU = 0.73; // valve knots (u along the arm); the pressing finger near the wrist; blood flows toward the elbow (heart)
function arm(c, o = {}) { // a bound forearm with a swollen vein, valve knots, a pressing finger and an emptied stretch
  const empty = o.empty ?? 1, glow = o.glow ?? 0;
  c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 50; c.shadowOffsetY = 24;
  c.beginPath(); for (let k = 0; k <= 30; k++) { const [x, y] = armPt(k / 30, 1); k ? c.lineTo(x, y) : c.moveTo(x, y); } for (let k = 30; k >= 0; k--) { const [x, y] = armPt(k / 30, -1); c.lineTo(x, y); } c.closePath();
  const [ex, ey] = ARM.e, [wx, wy] = ARM.w, g = c.createLinearGradient(...armPt(0.5, -1), ...armPt(0.5, 1)); g.addColorStop(0, SKIN[0]); g.addColorStop(0.55, SKIN[1]); g.addColorStop(1, SKIN[2]); c.fillStyle = g; c.fill(); c.restore();
  c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,236,200,0.22)'; c.lineWidth = 10; c.beginPath(); for (let k = 0; k <= 30; k++) { const [x, y] = armPt(k / 30, -0.92); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore(); // rim light
  // the ligature (binding) above the elbow
  c.save(); c.fillStyle = '#F3E9D2'; c.strokeStyle = 'rgba(120,90,50,0.6)'; c.lineWidth = 3; const b0 = armPt(0.06, -1.15), b1 = armPt(0.06, 1.15), b2 = armPt(0.12, 1.15), b3 = armPt(0.12, -1.15);
  c.beginPath(); c.moveTo(...b0); c.lineTo(...b1); c.lineTo(...b2); c.lineTo(...b3); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#E9DCBC'; c.beginPath(); c.ellipse(b0[0] - 10, b0[1] - 20, 40, 22, -0.6, 0, 6.283); c.fill(); c.restore();
  // the vein: full (dark) toward the elbow, emptied (pale) between the pressing finger and the next valve
  const vU = VALVES[VALVES.length - 1], seg = (u0, u1, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); for (let k = 0; k <= 24; k++) { const [x, y] = VEINU(lerp(u0, u1, k / 24)); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); };
  c.save(); seg(0.12, vU, VEIN, 24); seg(vU, PRESSU, `rgba(${Math.round(lerp(62, 214, empty))},${Math.round(lerp(52, 170, empty))},${Math.round(lerp(112, 140, empty))},1)`, lerp(24, 10, empty)); seg(PRESSU, 1.0, VEIN, 22); c.restore();
  VALVES.forEach((u, i) => { const [x, y] = VEINU(u); glowDot(c, x, y, 0.5 + 0.5 * glow, 44, [241, 180, 68]); c.fillStyle = '#5B4C96'; c.beginPath(); c.arc(x, y, 17, 0, 6.283); c.fill(); c.strokeStyle = C.gold; c.lineWidth = 4; c.stroke(); });
  if (o.bracket > 0) { const [x0, y0] = VEINU(vU), [x1, y1] = VEINU(PRESSU); c.save(); c.globalAlpha = o.bracket; c.strokeStyle = C.gold; c.lineWidth = 6; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(x0 + 20, y0 - 50); c.lineTo(x1 + 20, y1 - 50); c.stroke(); c.restore(); }
  // the pressing finger (another hand) at PRESSU
  const [px, py] = VEINU(PRESSU); c.save(); c.translate(px + 4, py - 4); c.rotate(0.55 + (o.press ?? 0) * 0.04); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 26; c.shadowOffsetY = 10;
  const hg = c.createLinearGradient(-34, 0, 34, 0); hg.addColorStop(0, '#E9C29A'); hg.addColorStop(1, '#B98058'); c.fillStyle = hg; c.beginPath(); c.moveTo(-32, -420); c.lineTo(-30, -30); c.quadraticCurveTo(0, 18, 30, -30); c.lineTo(34, -420); c.closePath(); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.fillStyle = '#F7E2CC'; c.beginPath(); c.moveTo(-18, -70); c.quadraticCurveTo(0, -84, 18, -70); c.lineTo(16, -26); c.quadraticCurveTo(0, -12, -16, -26); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(110,60,30,0.45)'; c.lineWidth = 3; [-150, -165, -290, -302].forEach((yy) => { c.beginPath(); c.moveTo(-22, yy); c.quadraticCurveTo(0, yy + 6, 22, yy); c.stroke(); }); c.restore();
  return { vein: VEINU, valveXY: VALVES.map((u) => VEINU(u)), press: [px, py] }; }
function valveTube(c, x, y, s, t, o = {}) { // a vertical vein cut open: two gold flaps pointing up (toward the heart); cells flow up; o.close: flaps shut against backflow
  const close = o.close ?? 0, flow = o.flow ?? 1; c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#5E1218'); g.addColorStop(0.15, '#8E2028'); g.addColorStop(0.5, 'rgba(200,70,70,0.25)'); g.addColorStop(0.85, '#8E2028'); g.addColorStop(1, '#5E1218');
  c.fillStyle = g; c.fillRect(-150, -380, 300, 760); c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(-120, -380, 18, 760);
  for (let i = 0; i < 26; i++) { const ph = ((t * 0.32 * flow + i / 26) % 1), yy = 380 - ph * 760, xx = Math.sin(i * 2.3) * 70 * (Math.abs(yy) < 60 ? 0.35 : 1); if (close > 0.5 && yy < 0) continue;
    c.save(); c.translate(xx, yy); c.rotate(i); c.fillStyle = BLOOD; c.beginPath(); c.ellipse(0, 0, 26, 14, 0, 0, 6.283); c.fill(); c.fillStyle = 'rgba(80,10,14,0.5)'; c.beginPath(); c.ellipse(0, 0, 11, 5, 0, 0, 6.283); c.fill(); c.restore(); }
  const op = 1 - close; c.fillStyle = C.gold; c.strokeStyle = '#8A5A12'; c.lineWidth = 4;
  [-1, 1].forEach((sd) => { c.beginPath(); c.moveTo(sd * 150, 60); c.quadraticCurveTo(sd * 120, -20, sd * lerp(4, 46, op), lerp(-30, -110, op)); c.lineTo(sd * lerp(4, 46, op) + sd * 10, lerp(-30, -110, op) + 10); c.quadraticCurveTo(sd * 130, 0, sd * 150, 90); c.closePath(); c.fill(); c.stroke(); });
  c.restore(); }
function heartIcon(c, x, y, s, beat = 0, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); const k = s * (1 + 0.08 * beat); c.scale(k, k); c.fillStyle = BLOOD; c.shadowColor = 'rgba(179,38,46,0.6)'; c.shadowBlur = 30;
  c.beginPath(); c.moveTo(0, 60); c.bezierCurveTo(-110, -10, -60, -110, 0, -50); c.bezierCurveTo(60, -110, 110, -10, 0, 60); c.fill(); c.restore(); }
function arrowAlong(c, P, a, col = C.gold, w = 8) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  const [x1, y1] = P[P.length - 1], [x0, y0] = P[P.length - 2], an = Math.atan2(y1 - y0, x1 - x0), hs = w * 3; c.beginPath(); c.moveTo(x1 + Math.cos(an) * hs * 0.6, y1 + Math.sin(an) * hs * 0.6); c.lineTo(x1 + Math.cos(an + 2.5) * hs, y1 + Math.sin(an + 2.5) * hs); c.lineTo(x1 + Math.cos(an - 2.5) * hs, y1 + Math.sin(an - 2.5) * hs); c.closePath(); c.fill(); c.restore(); }
function fitLabel(c, text, x, y, maxSize, maxW, col, a = 1) { c.save(); c.font = `800 ${maxSize}px InterX`; const w = c.measureText(text).width; c.restore(); const sz = Math.min(maxSize, Math.floor(maxSize * maxW / w)); label(c, text, x, y, sz, col, 'InterX', a); return sz; }
function headline(c) { fitLabel(c, 'ONE WAY', CX, 1478, 168, 860, C.cream); fitLabel(c, 'ONLY', CX, 1628, 168, 860, C.gold); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const PORT_A = [736, 1040, 250, 0.05], PORT_B = [40, 1040, 250, -0.06];
function frame0A(c, t, o = {}) { // candidate A — "ARM": a giant bound forearm; a finger presses a vein; one stretch stays empty; valve knots glow gold
  c.drawImage(BG.a, 0, 0); const k = arm(c, { empty: o.empty ?? 1, glow: o.glow ?? 0.4, bracket: o.bracket ?? 0, press: o.press ?? 0 });
  if (o.arrow !== 0) arrowAlong(c, [0.62, 0.48, 0.34].map((u) => { const [x, y] = VEINU(u); return [x - 40, y - 70]; }), o.arrow ?? 1, C.gold, 9);
  photo(c, PORC, ...PORT_A, 1); tape(c, PORT_A[0] + 120, PORT_A[1] - 4, 140, 0.32); headline(c); return k; }
function frame0B(c, t, o = {}) { // candidate B — "VALVE": a giant vein cut open; gold flaps let cells pass upward; a downward arrow is blocked
  c.drawImage(BG.a, 0, 0); c.save(); const bg = c.createRadialGradient(560, 860, 40, 560, 860, 520); bg.addColorStop(0, 'rgba(255,246,222,0.95)'); bg.addColorStop(0.7, 'rgba(244,224,180,0.75)'); bg.addColorStop(1, 'rgba(244,224,180,0)'); c.fillStyle = bg; c.fillRect(0, 300, W, 1200); c.restore(); valveTube(c, 560, 860, 1.12, t, { close: o.close ?? 0 });
  arrowAlong(c, [[860, 1080], [860, 860]], 1, C.gold, 12); c.save(); c.strokeStyle = '#E36A55'; c.lineWidth = 12; c.lineCap = 'round'; arrowAlong(c, [[260, 720], [260, 960]], 0.9, C.cream, 10);
  c.beginPath(); c.moveTo(215, 790); c.lineTo(305, 890); c.moveTo(305, 790); c.lineTo(215, 890); c.stroke(); c.restore();
  photo(c, PORC, ...PORT_B, 1); tape(c, PORT_B[0] + 120, PORT_B[1] - 4, 140, -0.35); headline(c); }
const F0_WINNER = 'A';

// ---------- scenes (each draws the full frame; t is global time) ----------
const PRESS = ws(2) - 0.1, FLOWA = [1.2, 2.5], EMPTY = ws(10) - 0.15;
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail (candidate A); the finger presses, a gold pulse runs toward the heart, the empty stretch is bracketed
  const z = lerp(1.0, 1.04, pr(t, 0, T.cut, lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  const pulse = t > FLOWA[0] && t < FLOWA[1] + 0.6 ? 0.55 + 0.45 * Math.sin((t - FLOWA[0]) * 9) : 1;
  frame0A(c, t, { press: Math.sin(Math.PI * pr(t, PRESS, PRESS + 0.4, lin)), arrow: pulse, glow: 0.4 + 0.6 * pr(t, EMPTY, EMPTY + 0.3) * (0.7 + 0.3 * Math.sin(t * 6)), bracket: pr(t, EMPTY, EMPTY + 0.35, eout) });
  c.restore(); }
const BACK = ws(17) - 0.25;
function scene2(c, t) { // WHY COULDN'T BLOOD FLOW BACK IN? close on the top valve: a red bead pushes back toward the empty stretch and is stopped
  c.drawImage(BG.a, 0, 0); const [vx, vy] = VEINU(VALVES[2]), z = lerp(2.3, 2.45, pr(t, T.cut, T.push[0], lin));
  c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-vx, -vy); arm(c, { empty: 1, glow: 0.8, bracket: 0 });
  const u = VALVES[2] - 0.09 + 0.075 * Math.abs(Math.sin(Math.PI * clamp((t - BACK) / 0.55))) * (t > BACK ? 1 : 0), [bx, by] = VEINU(u);
  c.fillStyle = BLOOD; c.beginPath(); c.arc(bx, by, 12, 0, 6.283); c.fill(); c.restore();
  const q = pr(t, ws(18) - 0.15, ws(18) + 0.2, eout); label(c, '?', 820, 760, 220 * (0.8 + 0.2 * q), C.gold, 'Fraunces', q);
  pill(c, 'EMPTY', 760, 1300, 52, pr(t, T.cut + 0.2, T.cut + 0.5, eout)); }
const FX = { x: 80, y: 610, w: 920 }; FX.h = FX.w * FIGS.height / FIGS.width; const fsx = (px) => FX.x + FX.w * px / FIGS.width, fsy = (py) => FX.y + FX.h * py / FIGS.height;
const VLAB = ws(20) - 0.15, ST28 = ws(19) - 0.1;
function scene3(c, t) { // HIS REAL 1628 FIGURES: the knots on the bound arm are valves (Figura 1); the pressing finger (Figura 2)
  c.drawImage(PAGE.plate, 0, 0); const z = lerp(1, 1.05, pr(t, T.push[1], T.dive[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  photo(c, FIGS, FX.x, FX.y, FX.w, 0, 1); tape(c, FX.x + 120, FX.y - 6, 170, -0.3); tape(c, FX.x + FX.w - 100, FX.y + FX.h + 6, 170, -0.25);
  KNOTS1.forEach(([px, py], i) => { const a = pr(t, VLAB + i * 0.12, VLAB + i * 0.12 + 0.3, eout); if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = C.goldDeep; c.lineWidth = 5; c.beginPath(); c.arc(fsx(px), fsy(py), 26 * (1.4 - 0.4 * a), 0, 6.283); c.stroke(); c.restore(); });
  c.restore();
  label(c, 'valves', fsx(500), FX.y - 34, 54, C.goldDeep, 'InterX', pr(t, VLAB + 0.2, VLAB + 0.5, eout));
  label(c, 'his 1628 figures', CX, FX.y + FX.h + 70, 38, C.ink, 'InterB', 0.85);
  stamp(c, ['1628', 'DE MOTU CORDIS'], 760, 1450, pr(t, ST28, ST28 + 0.25, eout), -0.06, C.goldDeep, 'rgba(255,253,246,0.92)'); }
const OPEN = ws(23) - 0.1, SHUT = ws(26) + 0.15, HEART = ws(27) - 0.15;
function scene4(c, t) { // ONE WAY ONLY, TOWARD THE HEART: a valve cut open; cells pass upward; a push back down shuts the flaps
  c.drawImage(BG.b, 0, 0); const z = lerp(1.04, 1, pr(t, T.dive[1], T.turn[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  const sh = pr(t, SHUT, SHUT + 0.2) * (1 - pr(t, SHUT + 0.9, SHUT + 1.2)); valveTube(c, CX, 1080, 1.05, t, { close: sh, flow: 1 - 0.8 * sh });
  heartIcon(c, CX, 600, 0.9, Math.max(0, Math.sin(t * 7)), pr(t, HEART, HEART + 0.3, eout)); c.restore();
  arrowAlong(c, [[860, 1300], [860, 900]], pr(t, OPEN, OPEN + 0.3, eout), C.gold, 12); label(c, 'OPEN', 860, 1370, 44, C.gold, 'InterX', pr(t, OPEN, OPEN + 0.3, eout));
  const xa = pr(t, SHUT, SHUT + 0.25, eout) * (1 - pr(t, SHUT + 1.0, SHUT + 1.3)); arrowAlong(c, [[200, 880], [200, 1180]], xa, C.cream, 10);
  if (xa > 0) { c.save(); c.globalAlpha = xa; c.strokeStyle = '#E36A55'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(155, 980); c.lineTo(245, 1080); c.moveTo(245, 980); c.lineTo(155, 1080); c.stroke(); c.restore(); label(c, 'SHUT', 200, 1250, 44, '#E36A55', 'InterX', xa); }
  label(c, 'toward the heart', CX + 260, 615, 44, C.cream, 'InterB', pr(t, HEART, HEART + 0.3, eout)); }
const HALF = ws(36) - 0.15, COUNT = [ws(36) - 0.1, ws(41)], OVER = ws(42) - 0.15, BODYL = ws(46) - 0.2;
function scene5(c, t) { // HE DID THE MATH: over 1,000 beats in half an hour; the pumped blood outgrows a whole body's worth
  c.drawImage(BG.a, 0, 0); const beat = Math.max(0, Math.sin(t * 8)); heartIcon(c, 330, 720, 1.0, beat, 1);
  const n = Math.round(1000 * pr(t, COUNT[0], COUNT[1], lin)); c.save(); c.fillStyle = C.cream; c.font = '800 120px InterX'; c.textAlign = 'center'; c.fillText(n >= 1000 ? '1,000+' : String(n), 700, 740); c.font = '700 40px InterB'; c.fillStyle = 'rgba(251,247,238,0.8)'; c.fillText('beats', 700, 800); c.restore();
  pill(c, 'HALF AN HOUR', 700, 900, 46, pr(t, HALF, HALF + 0.3, eout));
  const jx = 300, jy = 1060, jw = 480, jh = 500, lv = clamp(0.15 + 0.95 * pr(t, COUNT[0] - 0.2, BODYL + 0.6, lin), 0, 1.06), line = 0.62;
  c.save(); c.strokeStyle = 'rgba(251,247,238,0.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(jx, jy); c.lineTo(jx, jy + jh); c.lineTo(jx + jw, jy + jh); c.lineTo(jx + jw, jy); c.stroke();
  const fh = jh * Math.min(lv, 1); const g = c.createLinearGradient(0, jy + jh - fh, 0, jy + jh); g.addColorStop(0, '#C9353D'); g.addColorStop(1, '#7E151B'); c.fillStyle = g; c.fillRect(jx + 4, jy + jh - fh, jw - 8, fh);
  if (lv > 1) { c.fillStyle = '#B3262E'; c.beginPath(); c.ellipse(jx + jw + 30, jy + 40 + 200 * (lv - 1) * 10, 26, 40, 0, 0, 6.283); c.fill(); c.fillRect(jx + jw - 4, jy - 4, 40, 18); }
  c.setLineDash([16, 12]); c.strokeStyle = C.gold; c.lineWidth = 5; const ly = jy + jh * (1 - line); c.beginPath(); c.moveTo(jx - 40, ly); c.lineTo(jx + jw + 40, ly); c.stroke(); c.restore();
  label(c, 'a whole body\'s blood', jx + jw / 2, ly - 22, 38, C.gold, 'InterB', pr(t, BODYL - 0.4, BODYL, eout));
  for (let i = 0; i < 6; i++) { const ph = (t * 1.6 + i / 6) % 1; c.fillStyle = BLOOD; c.beginPath(); c.arc(lerp(360, jx + jw / 2, ph), lerp(800, jy + jh - fh, ph * ph), 9, 0, 6.283); c.fill(); }
  pill(c, 'MORE', jx + jw / 2, jy - 60, 52, pr(t, OVER + 0.6, OVER + 0.9, eout) * (lv > line ? 1 : 0), '#E36A55'); }
const CIRC = ws(56) - 0.2;
function scene6(c, t) { // SO THE SAME BLOOD MUST TRAVEL IN A CIRCLE: out from the heart, back through the veins (with valves), round again
  c.drawImage(BG.b, 0, 0); const cx = CX, cy = 1040, rx = 330, ry = 420;
  c.save(); c.lineWidth = 40; c.lineCap = 'round'; c.strokeStyle = 'rgba(179,38,46,0.85)'; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, Math.PI * 0.55, Math.PI * 1.45, true); c.stroke();
  c.strokeStyle = 'rgba(80,70,150,0.9)'; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, Math.PI * 1.45, Math.PI * 0.55, true); c.stroke(); c.restore();
  for (let k = 0; k < 3; k++) { const an = Math.PI * (0.75 + k * 0.25), x = cx + Math.cos(an) * rx, y = cy + Math.sin(an) * ry; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 14, 0, 6.283); c.fill(); }
  for (let i = 0; i < 22; i++) { const an = -Math.PI / 2 + ((t * 0.35 + i / 22) % 1) * 6.283, x = cx + Math.cos(an) * rx, y = cy + Math.sin(an) * ry; c.fillStyle = Math.sin(an) > 0.2 ? '#6C5FB0' : '#E0474F'; c.beginPath(); c.ellipse(x, y, 16, 10, an, 0, 6.283); c.fill(); }
  heartIcon(c, cx, cy - ry, 0.9, Math.max(0, Math.sin(t * 7)), 1);
  pill(c, 'A CIRCLE', cx, cy + 40, 56, pr(t, CIRC, CIRC + 0.3, eout)); }
const TRUST = ws(58) - 0.15, WRIT = ws(63) - 0.15, CARD7 = WRIT + 0.9;
function bookIcon(c, x, y, s, a) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#7A2E22'; rr(c, -110, -150, 220, 300, 10); c.fill(); c.fillStyle = '#F3E9D2'; c.fillRect(-96, 132, 196, 14); c.strokeStyle = C.gold; c.lineWidth = 4; c.strokeRect(-80, -110, 160, 60); c.restore(); }
function scene7(c, t) { // LESSON: trust what you can test, not just what is written — a test with a tick beside a book with a question mark
  c.drawImage(PAGE.lesson, 0, 0); const aa = pr(t, T.slide[0] + 0.02, T.slide[0] + 0.3, eout), ta = pr(t, TRUST, TRUST + 0.4, eout), wa = pr(t, WRIT, WRIT + 0.4, eout);
  c.save(); c.globalAlpha = aa; c.translate(560, 1010); c.scale(0.55, 0.55); c.translate(-560, -1000); arm(c, { empty: 1, glow: 0.6, bracket: 0 }); c.restore();
  if (ta > 0) { c.save(); c.globalAlpha = ta; c.translate(760, 760); c.fillStyle = C.gold; c.beginPath(); c.arc(0, 0, 54, 0, 6.283); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 11; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-24, 2); c.lineTo(-6, 22); c.lineTo(26, -18); c.stroke(); c.restore(); label(c, 'tested', 760, 860, 42, C.ink, 'InterB', ta); }
  bookIcon(c, 250, 1140, 0.75, wa); label(c, '?', 250, 1010, 120, C.goldDeep, 'Fraunces', wa); label(c, 'written', 250, 1300, 42, C.ink, 'InterB', wa);
  const cd = pr(t, CARD7, CARD7 + 0.3, eout);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1490); c.scale(0.9 + 0.1 * cd, 0.9 + 0.1 * cd); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -310, -58, 620, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText('test what\'s written', 0, 14); c.restore(); }
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 820, 1590, 180, 0.25, 1); }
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
  const dive_unused = (fa, fb, T0, T1, cx, cy) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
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
  const dive = (fa, fb, T0, T1, cx, cy) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    c.save(); c.globalAlpha = e; const sb = lerp(0.82, 1, e); c.translate(CX, 900); c.scale(sb, sb); c.translate(-CX, -900); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.globalAlpha = 1 - e; const sa = 1 + 2.6 * e; c.translate(cx, cy); c.scale(sa, sa); c.translate(-cx, -cy); c.drawImage(a, 0, 0); c.restore(); c.globalAlpha = 1; };
  if (t < T.cut) return scene1(c, t);
  if (t < T.push[0]) return scene2(c, t);
  if (t < T.push[1]) return push(scene2, scene3, T.push[0], T.push[1]);
  if (t < T.dive[0]) return scene3(c, t);
  if (t < T.dive[1]) return dive(scene3, scene4, T.dive[0], T.dive[1], fsx(KNOTS1[1][0]), fsy(KNOTS1[1][1]));
  if (t < T.turn[0]) return scene4(c, t);
  if (t < T.turn[1]) return turn(scene4, scene5, T.turn[0], T.turn[1]);
  if (t < T.push2[0]) return scene5(c, t);
  if (t < T.push2[1]) return push(scene5, scene6, T.push2[0], T.push2[1]);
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
  const cues = { T, press: PRESS, flow: FLOWA, empty: EMPTY, back: BACK, qmark: ws(18) - 0.15, valves: VLAB, st28: ST28, open: OPEN, shut: SHUT, heart: HEART,
    half: HALF, count: COUNT, over: OVER, bodyLine: BODYL, circle: CIRC, trust: TRUST, written: WRIT, card: CARD7 };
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
  for (const tt of arg('--times', '0,1.6,3.4,4.9,5.8,7.3,8.1,9.0,10.3,12.2,13.8,15.6,17.6,18.9,20.9,22.4,24.2,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
