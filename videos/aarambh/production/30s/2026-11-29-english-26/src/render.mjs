// Aarambh english-26 30 s #01 — Wilhelm Röntgen and the rays that passed through. Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11
// rules (context/25), the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (one idea per scene, 2–5 curiosity words, explanatory
// motion, a striking thumbnail). Replaces the brief's John Snow Broad Street map topic (already delivered as episode 20, english-18; see context/40).
// Frame 0 = real portrait of Röntgen beside the real 1895 radiograph of his wife's hand + "INVISIBLE RAYS / VISIBLE BONES" (no fade/flicker/intro);
// narration from 0.05 s; thumbnail = frame 0.
// Story: Röntgen saw a screen glow in a darkened lab (his real lab photo darkens) -> his tube was wrapped in black card; so what got through? -> paper, a
// thousand-page book, even thick wood let it through (his own 1895 sentence, highlighted) -> lead blocked it; bones cast shadows (the screen shows them)
// -> a photo plate caught his wife's hand: bones, and her ring (the real print) -> he named them X-rays (his real 1895 pamphlet) and won the first Nobel
// Prize in Physics (1901) -> lesson: when something surprises you, test one change at a time (a lab-notebook page) -> CTA.
// The tube, card sleeve, screen, beam, test objects, hand silhouette and notebook are original illustrations.
// Portrait: Erwin Hanfstaengl, 1888-1900 (Wikimedia Commons, public domain). Radiograph "Hand mit Ringen", 22 Dec 1895 (Commons, public domain).
// Pamphlet: "Eine neue Art von Strahlen", Würzburg, end of 1895 (Wellcome Library copy via Commons, public domain). Lab: Würzburg, 1895-1900 (Commons, PD).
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 80 ASR words: "thousand-page" = 23-24, "X-rays" = 53-54)
  [0, 5, ['Wilhelm Röntgen saw', 'a screen glow']],
  [6, 9, ['in a darkened lab.']],
  [10, 16, ['His tube was wrapped', 'in black card.']],
  [17, 20, ['So what got through?']],
  [21, 25, ['Paper,', 'a thousand-page book,']],
  [26, 31, ['even thick wood', 'let it through.']],
  [32, 34, ['Lead blocked it.']],
  [35, 37, ['Bones cast shadows.']],
  [38, 45, ['Then a photo plate', "caught his wife's hand:"]],
  [46, 49, ['bones, and her ring.']],
  [50, 54, ['He named them X-rays,']],
  [55, 62, ['and won the first', 'Nobel Prize in Physics.']],
  [63, 67, ['Lesson: when something', 'surprises you,']],
  [68, 73, ['test one change', 'at a time.']],
  [74, 79, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 10: SENT[1].start, 21: SENT[2].start, 32: SENT[3].start, 38: SENT[4].start, 50: SENT[5].start, 63: SENT[6].start, 74: SENT[7].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  cut: SENT[1].start - 0.06,                          // hard cut on "His tube was wrapped in black card" -> the darkened lab
  push: [SENT[2].start - 0.3, SENT[2].start - 0.05],  // push to the test rig: paper, book, wood, lead, a hand
  turn: [SENT[4].start - 0.35, SENT[4].start],        // page turn to the real photographic print
  push2: [SENT[5].start - 0.3, SENT[5].start - 0.05], // push to his pamphlet and the Nobel Prize
  slide: [SENT[6].start - 0.35, SENT[6].start],       // slide to the lesson page
  cta: [SENT[7].start - 0.4, SENT[7].start],
};

// ---------- assets ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/wilhelm-rontgen-hanfstaengl-c1890s-pd.jpg'));   // 1280x1648 standard-width copy of the 4222x5435 scan
const HAND = await loadImage(path.join(ROOT, 'assets/hand-mit-ringen-1895-12-22-pd.jpg'));          // 1280x1841 ("Hand mit Ringen", 22 Dec 1895)
const TITLE = await loadImage(path.join(ROOT, 'assets/rontgen-1895-pamphlet-title-pd.jpg'));        // 1280x2077 (title page, "Ende 1895")
const PG1 = await loadImage(path.join(ROOT, 'assets/rontgen-1895-pamphlet-p1-text-pd.jpg'));        // 1280x2077 (first text page)
const LAB = await loadImage(path.join(ROOT, 'assets/rontgen-lab-wurzburg-1895-1900-pd.jpg'));       // 1280x987 (his Würzburg laboratory)
const crop = (img, fx0, fy0, fx1, fy1) => { const w = Math.round(img.width * (fx1 - fx0)), h = Math.round(img.height * (fy1 - fy0)); const cv = createCanvas(w, h); cv.getContext('2d').drawImage(img, img.width * fx0, img.height * fy0, w, h, 0, 0, w, h); return cv; };
const PORC = crop(POR, 0.06, 0.07, 0.94, 0.75); // head and chest
const CLIP = (() => { const cv = createCanvas(600, 126); cv.getContext('2d').drawImage(PG1, 60, 1566, 600, 126, 0, 0, 600, 126); return cv; })(); // his lines on paper and the 1000-page book
const HL_PAPER = [158, 6, 440, 28], HL_BOOK = [124, 48, 426, 28]; // highlight boxes in CLIP pixels: "Papier ist sehr durchlässig", "Buch von ca. 1000 Seiten"
const RING = [0.325, 0.412]; // the ring on the radiograph (fractions of the 1280x1841 image)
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


// ---------- lab objects (original illustration) ----------
PAGE.plate = makePaper(17, '#F4EEDD');
const SCR = [196, 244, 126]; // barium platinocyanide screen glow (yellow-green)
const flick = (t) => 0.78 + 0.22 * ((Math.sin(t * 41) + Math.sin(t * 67 + 1)) > 0 ? 1 : 0.45); // induction-coil discharges
function tube(c, x, y, s, card, glow, t) { // a discharge tube (Hittorf/Crookes type) and the black card sleeve that slides over it
  c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round';
  c.strokeStyle = '#8FA39B'; c.lineWidth = 7; c.beginPath(); c.moveTo(-190, 0); c.lineTo(-118, 0); c.moveTo(118, 0); c.lineTo(190, 0); c.stroke();
  c.strokeStyle = '#C98A22'; c.lineWidth = 5; c.beginPath(); c.moveTo(-205, -30); c.lineTo(-190, 0); c.lineTo(-205, 30); c.moveTo(205, -30); c.lineTo(190, 0); c.lineTo(205, 30); c.stroke();
  if (glow > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(10, 0, 5, 10, 0, 150); const fl = flick(t) * glow;
    g.addColorStop(0, `rgba(225,255,200,${0.75 * fl})`); g.addColorStop(0.5, `rgba(170,230,150,${0.3 * fl})`); g.addColorStop(1, 'rgba(170,230,150,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 170, 95, 0, 0, 6.283); c.fill(); c.restore(); }
  c.fillStyle = 'rgba(220,240,235,0.08)'; c.strokeStyle = 'rgba(225,242,236,0.85)'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 125, 56, 0, 0, 6.283); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 3; c.beginPath(); c.ellipse(-20, -28, 70, 12, -0.05, 3.5, 5.9); c.stroke();
  c.fillStyle = '#B8C6C0'; c.beginPath(); c.ellipse(-92, 0, 10, 26, 0, 0, 6.283); c.fill(); c.fillRect(86, -18, 10, 36);
  if (card > 0) { const L = -158, w = 316 * card; c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 20; c.fillStyle = '#0A0B0B'; rr(c, L, -74, w, 148, 14); c.fill(); c.restore();
    c.strokeStyle = 'rgba(241,180,68,0.28)'; c.lineWidth = 2; rr(c, L, -74, w, 148, 14); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(L + 10, -66, Math.max(0, w - 20), 10); }
  c.restore(); }
function screenBoard(c, x, y, w, h, b, shadow = null, skew = 0) { // a paper screen painted with barium platinocyanide; b = glow 0..1; shadow(c, w, h) draws shadows on it
  c.save(); c.translate(x, y); if (skew) c.transform(1, skew, 0, 1, 0, 0);
  if (b > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const R = Math.max(w, h) * 0.95, g = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, R); g.addColorStop(0, `rgba(${SCR},${0.32 * b})`); g.addColorStop(1, `rgba(${SCR},0)`); c.fillStyle = g; c.fillRect(w / 2 - R, h / 2 - R, 2 * R, 2 * R); c.restore(); }
  c.fillStyle = '#2B2418'; rr(c, -14, -14, w + 28, h + 28, 10); c.fill();
  c.fillStyle = '#18211A'; c.fillRect(0, 0, w, h);
  const g2 = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.7); g2.addColorStop(0, `rgba(222,255,170,${0.2 + 0.78 * b})`); g2.addColorStop(1, `rgba(${SCR},${0.15 + 0.6 * b})`); c.fillStyle = g2; c.fillRect(0, 0, w, h);
  if (shadow) { c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); shadow(c, w, h); c.restore(); }
  c.restore(); }
function handPath(c, s) { // a left hand seen from above, fingers pointing left (local origin = palm centre)
  c.beginPath(); c.ellipse(20 * s, 0, 62 * s, 52 * s, 0, 0, 6.283);
  [[-44, -38, 64, 13], [-52, -12, 78, 14], [-50, 14, 74, 14], [-40, 38, 58, 12]].forEach(([fx, fy, L, r]) => { c.moveTo(fx * s, fy * s - r * s); c.lineTo((fx - L) * s, fy * s - r * s * 0.8); c.arc((fx - L) * s, fy * s, r * s * 0.8, -Math.PI / 2, Math.PI / 2, true); c.lineTo(fx * s, fy * s + r * s); });
  c.moveTo(40 * s, -46 * s); c.quadraticCurveTo(10 * s, -100 * s, -20 * s, -96 * s); c.arc(-20 * s, -84 * s, 12 * s, -Math.PI / 2, Math.PI / 2, true); c.quadraticCurveTo(10 * s, -70 * s, 20 * s, -40 * s); }
function handBones(c, s, lw) { // the finger bones and metacarpals (schematic)
  c.lineCap = 'round'; c.lineWidth = lw;
  [[-44, -38, 64], [-52, -12, 78], [-50, 14, 74], [-40, 38, 58]].forEach(([fx, fy, L], i) => { const mx = 50; c.beginPath(); c.moveTo(mx * s, (fy * 0.45) * s); c.lineTo(fx * s, fy * s); c.stroke();
    for (let k = 0; k < 3; k++) { const a = fx - L * (k / 3) - 4, b = fx - L * ((k + 1) / 3) + 4; c.beginPath(); c.moveTo(a * s, fy * s); c.lineTo(b * s, fy * s); c.stroke(); } });
  c.beginPath(); c.moveTo(48 * s, -22 * s); c.quadraticCurveTo(10 * s, -70 * s, -14 * s, -84 * s); c.stroke(); }
function testObj(c, k, x, y, s, a = 1) { // the things he put between the tube and the screen
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 20; c.shadowOffsetY = 10;
  if (k === 'paper') { c.fillStyle = '#FBF7EE'; c.beginPath(); c.moveTo(-95, -6); c.lineTo(85, -12); c.lineTo(95, 6); c.lineTo(-85, 12); c.closePath(); c.fill(); }
  if (k === 'book') { c.fillStyle = '#8E2A22'; rr(c, -95, -52, 190, 104, 8); c.fill(); c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = '#F3EAD2'; c.fillRect(-82, -40, 172, 80);
    c.strokeStyle = 'rgba(120,90,50,0.45)'; c.lineWidth = 1.5; for (let i = -36; i <= 36; i += 5) { c.beginPath(); c.moveTo(-82, i); c.lineTo(90, i); c.stroke(); } c.fillStyle = '#6E1F19'; c.fillRect(-95, -52, 13, 104); }
  if (k === 'wood') { c.fillStyle = '#A9743E'; rr(c, -95, -62, 190, 124, 6); c.fill(); c.shadowColor = 'rgba(0,0,0,0)'; c.strokeStyle = 'rgba(90,55,25,0.55)'; c.lineWidth = 3;
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-90, -48 + i * 20); c.bezierCurveTo(-30, -60 + i * 20 + 8 * Math.sin(i), 30, -36 + i * 20, 90, -48 + i * 20); c.stroke(); } }
  if (k === 'lead') { const g = c.createLinearGradient(0, -45, 0, 45); g.addColorStop(0, '#9AA3A8'); g.addColorStop(0.5, '#5E676C'); g.addColorStop(1, '#3B4246'); c.fillStyle = g; rr(c, -70, -45, 140, 90, 6); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(-60, -38, 120, 6); }
  if (k === 'hand') { c.fillStyle = '#E2B58E'; handPath(c, 1); c.fill(); c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = '#E2B58E'; rr(c, 50, -40, 270, 80, 36); c.fill(); }
  c.restore(); }
function fitLabel(c, text, x, y, maxSize, maxW, col, a = 1) { c.save(); c.font = `800 ${maxSize}px InterX`; const w = c.measureText(text).width; c.restore(); const sz = Math.min(maxSize, Math.floor(maxSize * maxW / w)); label(c, text, x, y, sz, col, 'InterX', a); return sz; }

// ---------- scenes (each draws the full frame; t is global time) ----------
const F0 = { por: [34, 598, 430, -0.05], hx: 532, hy: 566, hw: 462 }; F0.hh = F0.hw * HAND.height / HAND.width; // frame-0 composition (also the thumbnail)
const GLOW = ws(5) - 0.1;
function scene1(c, t) { // HOOK — frame 0 is complete: real portrait + the real 1895 radiograph of a hand, glowing + "INVISIBLE RAYS / VISIBLE BONES"
  c.drawImage(BG.a, 0, 0);
  const z = lerp(1.0, 1.03, pr(t, 0, T.cut, lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  const fl = pr(t, GLOW, GLOW + 0.15, eout) * (1 - pr(t, GLOW + 0.15, GLOW + 0.9)), gb = 0.6 + 0.12 * Math.sin(t * 3) + 0.5 * fl;
  c.save(); c.globalCompositeOperation = 'lighter'; const gx = F0.hx + F0.hw / 2, gy = F0.hy + F0.hh / 2, g = c.createRadialGradient(gx, gy, 40, gx, gy, 560);
  g.addColorStop(0, `rgba(${SCR},${0.42 * gb})`); g.addColorStop(1, `rgba(${SCR},0)`); c.fillStyle = g; c.fillRect(gx - 560, gy - 560, 1120, 1120); c.restore();
  photo(c, HAND, F0.hx, F0.hy, F0.hw, 0.035, 1, t > GLOW - 0.2 ? pr(t, GLOW - 0.2, GLOW + 0.9, lin) : -1);
  tape(c, F0.hx + F0.hw - 70, F0.hy - 2, 150, 0.3);
  photo(c, PORC, ...F0.por, 1, t > ws(0) + 0.1 ? pr(t, ws(0) + 0.1, ws(1) + 0.9, lin) : -1);
  tape(c, F0.por[0] + 100, F0.por[1] - 6, 170, -0.35);
  c.restore();
  dust(c, t, 1, 0.5);
  fitLabel(c, 'INVISIBLE RAYS', CX, 1452, 118, 820, C.cream); fitLabel(c, 'VISIBLE BONES', CX, 1566, 112, 800, C.gold);
}
const WRAP = ws(13) - 0.15, QMARK = ws(18) - 0.15, LABDIM = [T.cut, T.cut + 0.8];
function scene2(c, t) { // THE DARKENED LAB: his real laboratory fades to dark; the tube is wrapped in black card; across the room the screen still glows
  c.fillStyle = '#010A08'; c.fillRect(0, 0, W, H);
  const dk = pr(t, LABDIM[0], LABDIM[1], eio), z = lerp(1, 1.06, pr(t, T.cut, T.push[0], lin));
  c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  c.save(); c.globalAlpha = lerp(0.9, 0.16, dk); const lw = 1180, lh = lw * LAB.height / LAB.width; c.drawImage(LAB, CX - lw / 2 + 40, 1000 - lh / 2, lw, lh); c.restore();
  const vg = c.createRadialGradient(560, 1000, 200, 560, 1000, 1100); vg.addColorStop(0, 'rgba(1,10,8,0)'); vg.addColorStop(1, 'rgba(1,10,8,0.85)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
  c.save(); c.strokeStyle = `rgba(241,180,68,${0.12 * dk})`; c.lineWidth = 2; // a floor in perspective
  for (let k = 1; k <= 8; k++) { const y = 900 + (1900 - 900) * Math.pow(k / 8, 2); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(640, 900); c.lineTo(640 + k * 240, 1920); c.stroke(); } c.restore();
  const on = pr(t, T.cut, T.cut + 0.25, lin), card = pr(t, WRAP, WRAP + 0.5, eio);
  screenBoard(c, 690, 760, 230, 290, on * flick(t + 0.3) * 0.95, null, -0.1);
  tube(c, 330, 1300, 1.3, card, on * (1 - 0.95 * card), t);
  const q = pr(t, QMARK, QMARK + 0.35, eout);
  if (q > 0) { c.save(); c.globalAlpha = q; c.setLineDash([14, 16]); c.lineDashOffset = -t * 60; c.strokeStyle = 'rgba(251,247,238,0.55)'; c.lineWidth = 4; c.beginPath(); c.moveTo(500, 1250); c.quadraticCurveTo(640, 1080, 760, 1000); c.stroke(); c.restore();
    label(c, '?', 560, 1150, 190 * (0.8 + 0.2 * q), C.gold, 'Fraunces', q); }
  c.restore();
}
const TB = [CX, 790], SY = 1300, SW = 560, SH = 290, OY = 1038; // rig: tube centre, screen top, size, object row
const OBJ = [['paper', ws(21) - 0.15], ['book', ws(23) - 0.15], ['wood', ws(27) - 0.15], ['lead', sStart(32) - 0.05], ['hand', ws(35) - 0.25]];
const CLIPIN = ws(21) - 0.2, CLIPOUT = sStart(32) - 0.35, HLP = [ws(21) + 0.05, ws(21) + 0.45], HLB = [ws(23) + 0.05, ws(25) + 0.2];
const TRANS = { paper: 0.95, book: 0.78, wood: 0.64, lead: 1, hand: 0.92 }, MAG = (SY - TB[1]) / (OY - TB[1]);
function scene3(c, t) { // THE TEST RIG: paper, a thousand-page book, thick wood let it through; lead blocks it; bones cast shadows
  c.drawImage(BG.b, 0, 0);
  const zr = lerp(1, 1.04, pr(t, T.push[1], T.turn[0], lin)); c.save(); c.translate(CX, 1150); c.scale(zr, zr); c.translate(-CX, -1150);
  let cur = -1; OBJ.forEach(([, t0], i) => { if (t >= t0) cur = i; });
  const ent = cur >= 0 ? pr(t, OBJ[cur][1], OBJ[cur][1] + 0.32, eout) : 0;
  // the invisible rays, drawn as a faint cone with travelling dashes
  c.save(); c.globalCompositeOperation = 'lighter'; const cg = c.createLinearGradient(0, TB[1], 0, SY); cg.addColorStop(0, 'rgba(251,247,238,0.1)'); cg.addColorStop(1, 'rgba(251,247,238,0.03)');
  c.fillStyle = cg; c.beginPath(); c.moveTo(TB[0] - 40, TB[1] + 60); c.lineTo(TB[0] + 40, TB[1] + 60); c.lineTo(TB[0] + SW / 2, SY); c.lineTo(TB[0] - SW / 2, SY); c.closePath(); c.fill();
  c.setLineDash([10, 26]); c.lineDashOffset = -t * 160; c.strokeStyle = 'rgba(251,247,238,0.22)'; c.lineWidth = 3;
  for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(TB[0] + k * 10, TB[1] + 60); c.lineTo(TB[0] + k * SW / 7, SY); c.stroke(); } c.restore();
  const k = cur >= 0 ? OBJ[cur][0] : null, prevB = cur > 0 ? TRANS[OBJ[cur - 1][0]] : 1, b = k ? lerp(prevB, TRANS[k], ent) : 1;
  const shadowFn = (cc, w, h) => { if (!k) return; const sx = w / 2, sy = h / 2 + (OY - TB[1]) * 0;
    if (k === 'lead') { cc.fillStyle = `rgba(10,16,12,${0.92 * ent})`; rr(cc, sx - 70 * MAG * 0.95, sy - 45 * MAG * 0.75, 140 * MAG * 0.95, 90 * MAG * 0.75, 8); cc.fill(); }
    if (k === 'hand') { cc.save(); cc.translate(sx - 10, sy); cc.globalAlpha = ent; cc.fillStyle = 'rgba(40,70,30,0.28)'; handPath(cc, 1.45); cc.fill(); cc.fillRect(70 * 1.45, -42 * 1.45, 300, 84 * 1.45); cc.strokeStyle = 'rgba(12,22,12,0.78)'; handBones(cc, 1.45, 9); cc.restore(); } };
  screenBoard(c, TB[0] - SW / 2, SY, SW, SH, b * flick(t + 0.2), shadowFn);
  tube(c, TB[0], TB[1], 0.82, 1, 0, t);
  if (cur >= 0) { const x = lerp(1250, TB[0], ent); testObj(c, k, x, OY, k === 'hand' ? 1.2 : 1.15);
    if (cur > 0) { const out = pr(t, OBJ[cur][1], OBJ[cur][1] + 0.3, eio); testObj(c, OBJ[cur - 1][0], lerp(TB[0], -300, out), OY, OBJ[cur - 1][0] === 'hand' ? 1.2 : 1.15, 1 - out); } }
  c.restore();
  // his own sentence (first page of the 1895 paper): paper is very transparent; behind a book of about 1000 pages the screen still glowed
  const ca = pr(t, CLIPIN, CLIPIN + 0.3, eout) * (1 - pr(t, CLIPOUT, CLIPOUT + 0.3));
  if (ca > 0) { const s = 1.35, cw = 600 * s, x0 = CX - cw / 2, y0 = 498; photo(c, CLIP, x0, y0, cw, 0, ca);
    [[HL_PAPER, HLP], [HL_BOOK, HLB]].forEach(([hl, [a0, a1]]) => { const u = pr(t, a0, a1, eio); if (u <= 0) return; c.save(); c.globalAlpha = 0.55 * ca; c.globalCompositeOperation = 'multiply'; c.fillStyle = C.gold; c.fillRect(x0 + hl[0] * s, y0 + hl[1] * s, hl[2] * s * u, hl[3] * s); c.restore(); }); }
}
const DEV = [T.turn[1] + 0.1, T.turn[1] + 0.9], ST95 = ws(42) - 0.1, BONE = [ws(46) - 0.15, ws(46) + 0.7], RINGT = ws(49) - 0.15;
const PR = { x: 288, y: 556, w: 504 }; PR.h = PR.w * HAND.height / HAND.width;
function scene4(c, t) { // THE PHOTOGRAPHIC PLATE: a dark plate develops into the real print of his wife's hand (22 Dec 1895); bones, and her ring
  c.drawImage(PAGE.plate, 0, 0);
  const z = lerp(1, 1.05, pr(t, T.turn[1], T.push2[0], lin)); c.save(); c.translate(CX, 940); c.scale(z, z); c.translate(-CX, -940);
  const dev = pr(t, DEV[0], DEV[1], eio), sw = t > BONE[0] ? pr(t, BONE[0], BONE[1], lin) : -1;
  photo(c, HAND, PR.x, PR.y, PR.w, 0, 1, sw);
  if (dev < 1) { c.save(); c.fillStyle = `rgba(22,24,22,${1 - dev})`; c.fillRect(PR.x, PR.y, PR.w, PR.h); c.restore(); }
  const fl = pr(t, DEV[0] - 0.12, DEV[0], lin) * (1 - pr(t, DEV[0], DEV[0] + 0.25)); if (fl > 0) { c.fillStyle = `rgba(255,253,246,${0.5 * fl})`; c.fillRect(PR.x - 14, PR.y - 14, PR.w + 28, PR.h + 28); }
  tape(c, PR.x + 80, PR.y - 6, 160, -0.3); tape(c, PR.x + PR.w - 70, PR.y + PR.h + 8, 160, -0.22);
  const rg = pr(t, RINGT, RINGT + 0.35, eout); if (rg > 0) { const rx = PR.x + PR.w * RING[0], ry = PR.y + PR.h * RING[1]; c.save(); c.globalAlpha = rg; c.strokeStyle = C.gold; c.lineWidth = 7; c.shadowColor = 'rgba(201,138,34,0.6)'; c.shadowBlur = 14;
    c.beginPath(); c.arc(rx, ry, 52 * (1.3 - 0.3 * rg), -1.2, -1.2 + 6.283 * rg); c.stroke(); c.restore(); }
  c.restore();
  stamp(c, ['1895', '22 DEC'], 812, 1350, pr(t, ST95, ST95 + 0.25, eout), -0.08, C.goldDeep, 'rgba(255,253,246,0.92)');
}
const XNAME = ws(53) - 0.15, NOB = ws(59) - 0.2, TP = { x: 64, y: 590, w: 440 };
function scene5(c, t) { // HE NAMED THEM X-RAYS: his real pamphlet ("A new kind of rays", end of 1895); then the first Nobel Prize in Physics (1901)
  c.drawImage(BG.a, 0, 0);
  const z = lerp(1, 1.04, pr(t, T.push2[1], T.slide[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  photo(c, TITLE, TP.x, TP.y, TP.w, -0.035, 1); tape(c, TP.x + 90, TP.y - 6, 160, -0.32);
  label(c, '“A new kind of rays”', TP.x + TP.w / 2 + 10, TP.y + TP.w * TITLE.height / TITLE.width + 70, 36, 'rgba(251,247,238,0.88)', 'InterB');
  const xa = pr(t, XNAME, XNAME + 0.35, eout), xo = pr(t, NOB - 0.1, NOB + 0.25, eio), nb = pr(t, NOB, NOB + 0.35, eout);
  if (xa > 0) { c.save(); c.globalAlpha = xa * (1 - xo); c.translate(735, 900); const s = lerp(1.6, 1, xa); c.scale(s, s); glowDot(c, 0, 0, 0.9, 260); label(c, 'X', 0, 95, 300, C.gold, 'Fraunces', 1); c.restore();
    pill(c, 'X-RAYS', 735, 1120, 58, xa * (1 - xo)); }
  if (nb > 0) { circlePortrait(c, POR, 0.42, 0.3, 0.27, 735, 830, 130, nb); stamp(c, ['1901', 'NOBEL · PHYSICS'], 735, 1110, pr(t, NOB + 0.15, NOB + 0.4, eout), -0.06, C.gold, 'rgba(2,28,22,0.92)');
    label(c, 'the first one', 735, 1270, 38, 'rgba(251,247,238,0.88)', 'InterB', pr(t, ws(58) - 0.1, ws(58) + 0.2) * nb); }
  c.restore();
}
const LROWS = ['paper', 'book', 'wood', 'lead', 'hand'], SURP = ws(66) - 0.15, ROWT = ws(68) - 0.15, OKT = ws(73) - 0.05, CARD6 = OKT + 0.3;
function scene6(c, t) { // LESSON: a lab-notebook page — one change per row, each result recorded; "one change at a time"
  c.drawImage(PAGE.lesson, 0, 0);
  const sp = pr(t, SURP, SURP + 0.3, eout);
  screenBoard(c, 420, 560, 160, 100, 0.85 * (0.4 + 0.6 * sp));
  if (sp > 0) label(c, '!', 500, 650, 110 * (0.7 + 0.3 * sp), C.goldDeep, 'Fraunces', sp);
  const tx = 190, tw = 620, ty = 740, rh = 118;
  c.save(); c.strokeStyle = 'rgba(18,59,49,0.55)'; c.lineWidth = 3; c.strokeRect(tx, ty, tw, rh * 5);
  for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(tx, ty + i * rh); c.lineTo(tx + tw, ty + i * rh); c.stroke(); } c.beginPath(); c.moveTo(tx + 300, ty); c.lineTo(tx + 300, ty + rh * 5); c.stroke(); c.restore();
  LROWS.forEach((k, i) => { const cy = ty + rh * i + rh / 2, ia = pr(t, T.slide[0] + 0.05 + i * 0.06, T.slide[0] + 0.35 + i * 0.06, eout);
    testObj(c, k, tx + 150, cy, k === 'hand' ? 0.42 : 0.5, ia);
    const ra = pr(t, ROWT + i * 0.2, ROWT + i * 0.2 + 0.2, eout);
    if (ra > 0) { const bx = tx + 360, bw = 200, bh = 76; screenBoard(c, bx, cy - bh / 2, bw, bh, TRANS[k] * 0.9, (cc, w, h) => { if (k === 'lead') { cc.fillStyle = 'rgba(10,16,12,0.92)'; cc.fillRect(w / 2 - 34, h / 2 - 22, 68, 44); }
        if (k === 'hand') { cc.save(); cc.translate(w / 2 + 8, h / 2); cc.fillStyle = 'rgba(40,70,30,0.3)'; handPath(cc, 0.42); cc.fill(); cc.strokeStyle = 'rgba(12,22,12,0.8)'; handBones(cc, 0.42, 3.5); cc.restore(); } });
      c.save(); c.globalAlpha = 1 - ra; c.fillStyle = PAGE.lesson ? '#FFFBF0' : '#FFF'; c.fillRect(bx - 16, cy - bh / 2 - 16, bw + 32, bh + 32); c.restore(); }
    const mk = pr(t, ROWT + i * 0.2 - 0.1, ROWT + i * 0.2 + 0.1) * (1 - pr(t, ROWT + i * 0.2 + 0.15, ROWT + i * 0.2 + 0.3)); if (mk > 0) { c.save(); c.globalAlpha = 0.35 * mk; c.fillStyle = C.gold; c.fillRect(tx + 4, cy - rh / 2 + 4, tw - 8, rh - 8); c.restore(); } });
  const ok = pr(t, OKT, OKT + 0.3, eout); if (ok > 0) { c.save(); c.globalAlpha = ok; c.translate(855, ty + rh * 5 - 20); c.scale(0.7 + 0.3 * ok, 0.7 + 0.3 * ok); c.fillStyle = C.gold; c.beginPath(); c.arc(0, 0, 50, 0, 6.283); c.fill();
    c.strokeStyle = C.ink; c.lineWidth = 10; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-22, 2); c.lineTo(-6, 20); c.lineTo(24, -16); c.stroke(); c.restore(); }
  const cd = pr(t, CARD6, CARD6 + 0.3, eout);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1470); c.scale(0.9 + 0.1 * cd, 0.9 + 0.1 * cd); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -320, -58, 640, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText('one change at a time', 0, 14); c.restore(); }
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 820, 1590, 180, 0.25, 1);
}
function scene7(c, t) { // CTA (verified Aarambh listing line)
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
  if (t < T.cut) return scene1(c, t);
  if (t < T.push[0]) return scene2(c, t);
  if (t < T.push[1]) return push(scene2, scene3, T.push[0], T.push[1]);
  if (t < T.turn[0]) return scene3(c, t);
  if (t < T.turn[1]) return turn(scene3, scene4, T.turn[0], T.turn[1]);
  if (t < T.push2[0]) return scene4(c, t);
  if (t < T.push2[1]) return push(scene4, scene5, T.push2[0], T.push2[1]);
  if (t < T.slide[0]) return scene5(c, t);
  if (t < T.slide[1]) return slide(scene5, scene6, T.slide[0], T.slide[1]);
  if (t < T.cta[0]) return scene6(c, t);
  if (t < T.cta[1]) return slide(scene6, scene7, T.cta[0], T.cta[1]);
  return scene7(c, t);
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
  const cues = { T, sweep: ws(0) + 0.1, glow: GLOW, labDim: LABDIM, wrap: WRAP, qmark: QMARK, objs: Object.fromEntries(OBJ.map(([k, t0]) => [k, +t0.toFixed(3)])),
    clipIn: CLIPIN, clipOut: CLIPOUT, hlPaper: HLP, hlBook: HLB, dev: DEV, st95: ST95, bone: BONE, ring: RINGT, xname: XNAME, nobel: NOB, first: ws(58) - 0.1,
    surp: SURP, rows: LROWS.map((_, i) => +(ROWT + i * 0.2).toFixed(3)), ok: OKT, card: CARD6 };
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
  for (const tt of arg('--times', '0,2.2,3.8,4.8,6.2,7.5,8.6,9.8,11.3,12.6,13.8,14.6,15.4,16.9,18.3,19.3,20.6,22.3,23.4,24.6,25.9,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
