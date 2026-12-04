// Aarambh english-31 30 s #01 — Janaki Ammal and the sugarcane x maize hybrid. Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11
// rules (context/25), the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum. Topic as briefed (not previously delivered; see context/45).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt) + "THE SECRET IN CANE"; narration from
// 0.05 s; thumbnail = frame 0; the hook animates the same subject.
// Story: Janaki Ammal counted the chromosomes inside sugarcane cells -> could sugarcane cross with maize? -> in 1938 she tried; one seedling survived ->
// it held 40 cane chromosomes, 10 from maize and two extras -> the count matched both parents: a true hybrid -> later she and colleagues found that uneven
// cell division likely held back its growth -> lesson: to explain the outside, count what's inside -> CTA.
// Sources: INSA Biographical Memoir of E. K. Janaki Ammal; Janaki Ammal, Jagathesan & Sreenivasan, "Further studies in Saccharum-Zea hybrid I. Mitotic
// studies", Heredity 29 (1972) 141-142. The cane, maize, cell, chromosome, pot and plant drawings are original illustrations.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 67 words, one per script word)
  [0, 4, ['Janaki Ammal counted', 'the chromosomes']],
  [5, 7, ['inside sugarcane cells.']],
  [8, 12, ['Could sugarcane', 'cross with maize?']],
  [13, 16, ['In 1938, she tried.']],
  [17, 19, ['One seedling survived.']],
  [20, 24, ['It held forty', 'cane chromosomes,']],
  [25, 30, ['ten from maize,', 'and two extras.']],
  [31, 35, ['The count matched', 'both parents:']],
  [36, 38, ['a true hybrid.']],
  [39, 44, ['Later, she and', 'colleagues found that']],
  [45, 47, ['uneven cell division']],
  [48, 52, ['likely held back', 'its growth.']],
  [53, 57, ['Lesson: to explain', 'the outside,']],
  [58, 60, ["count what's inside."]],
  [61, 66, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 8: SENT[1].start, 13: SENT[2].start, 20: SENT[3].start, 31: SENT[4].start, 39: SENT[5].start, 53: SENT[6].start, 61: SENT[7].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  cut: SENT[1].start - 0.06,                          // hard cut on "Could sugarcane cross with maize?"
  push: [SENT[2].start - 0.3, SENT[2].start - 0.05],  // push to the 1938 page
  dive: [SENT[3].start - 0.35, SENT[3].start - 0.03], // dive into the seedling: its cell
  turn: [SENT[4].start - 0.35, SENT[4].start],        // page turn to the parents
  push2: [SENT[5].start - 0.3, SENT[5].start - 0.05], // push to the dividing cell and the plant
  slide: [SENT[6].start - 0.35, SENT[6].start],       // slide to the lesson page
  cta: [SENT[7].start - 0.4, SENT[7].start],
};

// ---------- assets ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/janaki-ammal-modern-review-1938-pd.jpg'));          // 454x594 (The Modern Review, February 1938; PD-India)
const SIG = await loadImage(path.join(ROOT, 'assets/janaki-ammal-signature-john-innes-pd.png'));       // 212x48 (John Innes guest book; public domain)
const crop = (img, fx0, fy0, fx1, fy1) => { const w = Math.round(img.width * (fx1 - fx0)), h = Math.round(img.height * (fy1 - fy0)); const cv = createCanvas(w, h); cv.getContext('2d').drawImage(img, img.width * fx0, img.height * fy0, w, h, 0, 0, w, h); return cv; };
const PORC = crop(POR, 0.1, 0.02, 0.88, 0.62); // face and collar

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




// ---------- sugarcane, maize, cells and chromosomes (original illustrations) ----------
PAGE.plate = makePaper(17, '#F4EEDD');
const CANE = { rind: ['#3F6E1C', '#86B33A', '#C9DD73'], node: '#4B5E1A', pith: ['#FFF8DC', '#F4E6B0', '#D9C47E'] };
const COL = { cane: '#BFE07A', caneDk: '#4F7A1E', maize: '#F1B444', maizeDk: '#9A6512', extra: '#F0745E', extraDk: '#8E2A1E' };
function chromo(c, x, y, s, ang, col, dk, a = 1, glow = 0) { // an X-shaped chromosome: two sister chromatids pinched at the centromere
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(ang);
  if (glow > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, 0, 0, 0, 0, s * 1.1); g.addColorStop(0, `rgba(255,236,170,${0.55 * glow})`); g.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, s * 1.1, 0, 6.283); c.fill(); c.restore(); }
  const L = s * 0.5, w = s * 0.17; c.lineCap = 'round';
  [-0.42, 0.42].forEach((k) => { c.save(); c.rotate(k); c.strokeStyle = dk; c.lineWidth = w * 2 + 4; c.beginPath(); c.moveTo(-L, 0); c.quadraticCurveTo(0, k * w * 1.4, L, 0); c.stroke();
    c.strokeStyle = col; c.lineWidth = w * 2; c.beginPath(); c.moveTo(-L, 0); c.quadraticCurveTo(0, k * w * 1.4, L, 0); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = w * 0.5; c.beginPath(); c.moveTo(-L * 0.8, -w * 0.4); c.lineTo(-L * 0.3, -w * 0.4); c.stroke(); c.restore(); });
  c.fillStyle = dk; c.beginPath(); c.ellipse(0, 0, w * 0.75, w * 1.1, 0, 0, 6.283); c.fill(); c.restore(); }
const sunflower = (n, R) => Array.from({ length: n }, (_, i) => { const r = R * Math.sqrt((i + 0.5) / n), th = i * 2.39996; return [r * Math.cos(th), r * Math.sin(th)]; });
function cellDisc(c, x, y, r, a = 1, o = {}) { // a cell nucleus: soft membrane, dark inside, faint texture
  if (a <= 0) return; c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x - r * 0.25, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, o.inner ?? '#1D5B48'); g.addColorStop(1, o.outer ?? '#0A2F26');
  c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 40; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); c.shadowColor = 'rgba(0,0,0,0)';
  c.strokeStyle = o.ring ?? 'rgba(241,180,68,0.85)'; c.lineWidth = o.lw ?? 6; c.stroke(); c.restore(); }
function countCell(c, x, y, r, n, total, a = 1, glow = 0) { // n of `total` chromosomes revealed inside a cell of radius r (sunflower layout)
  const P = sunflower(total, r * 0.8), s = r * 1.55 / Math.sqrt(total) * 0.95; for (let i = 0; i < Math.min(n, total); i++) chromo(c, x + P[i][0], y + P[i][1], s, rnd(i, 5) * 3.14, COL.cane, COL.caneDk, a, glow); }
// a stalk seen in perspective: near end centre N (radius R), far end F (radius Rf); face = the cut at the near end
function caneStalk(c, N, F, R, Rf, k = 0.82, o = {}) {
  const dx = F[0] - N[0], dy = F[1] - N[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux, ang = Math.atan2(dy, dx);
  c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 60; c.shadowOffsetY = 26;
  c.beginPath(); c.moveTo(N[0] + px * R, N[1] + py * R); c.lineTo(F[0] + px * Rf, F[1] + py * Rf); c.lineTo(F[0] - px * Rf, F[1] - py * Rf); c.lineTo(N[0] - px * R, N[1] - py * R); c.closePath();
  const g = c.createLinearGradient(N[0] + px * R, N[1] + py * R, N[0] - px * R, N[1] - py * R); g.addColorStop(0, '#24470F'); g.addColorStop(0.22, CANE.rind[1]); g.addColorStop(0.42, CANE.rind[2]); g.addColorStop(0.58, CANE.rind[1]); g.addColorStop(1, '#1E3D0C'); c.fillStyle = g; c.fill(); c.restore();
  // waxy streaks along the stalk
  c.save(); c.globalAlpha = 0.18; c.strokeStyle = '#FFFFFF'; c.lineWidth = 3; for (let j = -3; j <= 3; j++) { const f = j / 4; c.beginPath(); c.moveTo(N[0] + px * R * f, N[1] + py * R * f); c.lineTo(F[0] + px * Rf * f, F[1] + py * Rf * f); c.stroke(); } c.restore();
  // nodes (rings) at fractions along the stalk, drawn far to near
  (o.nodes ?? [0.42, 0.78]).slice().reverse().forEach((u) => { const cx = lerp(N[0], F[0], u), cy = lerp(N[1], F[1], u), r = lerp(R, Rf, u);
    c.save(); c.translate(cx, cy); c.rotate(ang); c.scale(k, 1); c.strokeStyle = CANE.node; c.lineWidth = r * 0.2; c.beginPath(); c.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, true); c.stroke();
    c.strokeStyle = 'rgba(236,232,190,0.8)'; c.lineWidth = r * 0.05; c.beginPath(); c.arc(-r * 0.14, 0, r, -Math.PI / 2, Math.PI / 2, true); c.stroke(); c.restore();
    c.save(); c.fillStyle = 'rgba(60,80,20,0.55)'; c.beginPath(); c.ellipse(cx - px * r * 0.35, cy - py * r * 0.35, r * 0.07, r * 0.05, ang, 0, 6.283); c.fill(); c.restore(); });
  return { ang, k }; }
const BUNDLES = Array.from({ length: 170 }, (_, i) => { const u = rnd(i, 41), r = 0.12 + 0.8 * Math.pow(u, 0.55), th = rnd(i, 42) * 6.283; return [r * Math.cos(th), r * Math.sin(th), 0.6 + 0.8 * rnd(i, 43)]; });
function caneFace(c, x, y, R, ang, k, glow = 1, o = {}) { // the cut face: rind ring, juicy pith, vascular bundles; glowing from within
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, 1);
  if (glow > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const gg = c.createRadialGradient(0, 0, R * 0.6, 0, 0, R * 2.1); gg.addColorStop(0, `rgba(255,214,120,${0.5 * glow})`); gg.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = gg; c.beginPath(); c.arc(0, 0, R * 2.1, 0, 6.283); c.fill(); c.restore(); }
  const rg = c.createRadialGradient(0, 0, R * 0.8, 0, 0, R); rg.addColorStop(0, '#9CC24A'); rg.addColorStop(1, '#3E6A18'); c.fillStyle = rg; c.beginPath(); c.arc(0, 0, R, 0, 6.283); c.fill();
  const pg = c.createRadialGradient(0, 0, 0, 0, 0, R * 0.9); pg.addColorStop(0, glow > 0 ? '#FFFFF2' : CANE.pith[0]); pg.addColorStop(0.55, CANE.pith[1]); pg.addColorStop(1, CANE.pith[2]); c.fillStyle = pg; c.beginPath(); c.arc(0, 0, R * 0.9, 0, 6.283); c.fill();
  BUNDLES.forEach(([bx, by, s]) => { c.fillStyle = `rgba(150,140,60,${0.35 + 0.35 * Math.hypot(bx, by)})`; c.beginPath(); c.arc(bx * R * 0.86, by * R * 0.86, R * 0.018 * s, 0, 6.283); c.fill(); });
  if (glow > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const cg = c.createRadialGradient(0, 0, 0, 0, 0, R * 0.75); cg.addColorStop(0, `rgba(255,226,140,${0.85 * glow})`); cg.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = cg; c.beginPath(); c.arc(0, 0, R * 0.8, 0, 6.283); c.fill(); c.restore(); }
  c.strokeStyle = 'rgba(255,250,220,0.6)'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, R * 0.9, 0, 6.283); c.stroke(); c.restore(); }
function rays(c, x, y, r0, r1, a, t = 0) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const an = i * 0.4488 + 0.08 * Math.sin(t * 0.8 + i), w = 0.07 + 0.05 * rnd(i, 9);
  const g = c.createRadialGradient(x, y, r0, x, y, r1); g.addColorStop(0, `rgba(255,220,140,${0.22 * a})`); g.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r1, an - w, an + w); c.closePath(); c.fill(); } c.restore(); }
function leaf(c, x, y, len, ang, wid, col = '#4E8A2A', curl = 0.35) { c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -wid - len * curl * 0.3, len, len * curl); c.quadraticCurveTo(len * 0.5, wid - len * curl * 0.1, 0, 0); c.fill();
  c.strokeStyle = 'rgba(230,240,190,0.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * curl * 0.15, len, len * curl); c.stroke(); c.restore(); }
function canePlant(c, x, base, h, s = 1, o = {}) { // an upright cane: jointed stalk, arching leaves at the top, optional silky plume (the cane's flower, "arrow")
  const sw = 34 * s, nodes = 7, top = base - h, sway = o.sway ?? 0; c.save();
  for (let i = 0; i < nodes; i++) { const y0 = lerp(base, top, i / nodes), y1 = lerp(base, top, (i + 1) / nodes), xo = sway * (i / nodes) ** 2, xo1 = sway * ((i + 1) / nodes) ** 2;
    const g = c.createLinearGradient(x - sw, 0, x + sw, 0); g.addColorStop(0, CANE.rind[0]); g.addColorStop(0.45, CANE.rind[2]); g.addColorStop(1, CANE.rind[0]); c.fillStyle = g;
    c.beginPath(); c.moveTo(x + xo - sw * 0.95, y0); c.lineTo(x + xo1 - sw * 0.9, y1 + 4); c.lineTo(x + xo1 + sw * 0.9, y1 + 4); c.lineTo(x + xo + sw * 0.95, y0); c.closePath(); c.fill();
    c.fillStyle = CANE.node; c.fillRect(x + xo1 - sw, y1 - 3, sw * 2, 9); }
  const tx = x + sway; [[-2.4, 1], [-0.7, 1], [-2.9, 0.8], [-0.25, 0.85], [-1.9, 0.9], [-1.2, 0.7]].forEach(([an, l], i) => leaf(c, tx, top + 10, 300 * s * l, an + 0.08 * Math.sin((o.t ?? 0) * 1.3 + i), 22 * s, i % 2 ? '#4E8A2A' : '#3C7424'));
  if (o.plume) { c.save(); c.globalAlpha = o.plume; for (let i = 0; i < 26; i++) { const an = -Math.PI / 2 + (rnd(i, 3) - 0.5) * 0.9, l = (120 + 90 * rnd(i, 4)) * s; c.strokeStyle = 'rgba(244,238,220,0.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx, top - 40 * s); c.quadraticCurveTo(tx + Math.cos(an) * l * 0.5, top - 40 * s + Math.sin(an) * l * 0.6, tx + Math.cos(an) * l, top - 40 * s + Math.sin(an) * l); c.stroke(); }
    c.strokeStyle = '#C9B98A'; c.lineWidth = 6; c.beginPath(); c.moveTo(tx, top + 10); c.lineTo(tx, top - 60 * s); c.stroke(); c.restore(); }
  c.restore(); return [tx, top]; }
function maizePlant(c, x, base, h, s = 1, o = {}) { // maize: green stalk, strap leaves, a golden tassel and one ear with husk
  const top = base - h, sway = o.sway ?? 0; c.save(); c.strokeStyle = '#5F9A2E'; c.lineWidth = 24 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, base); c.quadraticCurveTo(x, lerp(base, top, 0.5), x + sway, top); c.stroke();
  for (let i = 0; i < 6; i++) { const y = lerp(base - 80 * s, top + 120 * s, i / 5), sd = i % 2 ? 1 : -1; leaf(c, x + sway * (i / 6), y, (260 - i * 18) * s, sd > 0 ? -0.55 : -2.6, 20 * s, i % 2 ? '#5C9A30' : '#4A8526', 0.45); }
  const tx = x + sway, ty = top; c.strokeStyle = '#D9A93A'; c.lineWidth = 6 * s; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + i * 18 * s, ty - 50 * s, tx + i * 34 * s, ty - 20 * s + Math.abs(i) * 10 * s); c.stroke(); }
  c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx, ty - 90 * s); c.stroke();
  const ex = x + 26 * s, ey = lerp(base, top, 0.45); c.save(); c.translate(ex, ey); c.rotate(0.45); c.fillStyle = '#7FAE3C'; c.beginPath(); c.ellipse(0, 0, 40 * s, 120 * s, 0, 0, 6.283); c.fill();
  c.fillStyle = COL.maize; c.beginPath(); c.ellipse(10 * s, -20 * s, 26 * s, 92 * s, 0, 0, 6.283); c.fill(); c.fillStyle = 'rgba(160,100,20,0.35)'; for (let r = 0; r < 9; r++) for (let q = 0; q < 3; q++) { c.beginPath(); c.arc(-2 * s + q * 12 * s, -95 * s + r * 19 * s, 4 * s, 0, 6.283); c.fill(); }
  c.fillStyle = '#6E9F34'; c.beginPath(); c.moveTo(-40 * s, 0); c.quadraticCurveTo(-10 * s, -60 * s, 4 * s, -110 * s); c.quadraticCurveTo(-20 * s, -30 * s, -12 * s, 110 * s); c.closePath(); c.fill(); c.restore();
  c.restore(); return [tx, ty - 40 * s]; }
function pot(c, x, y, s, grow, t = 0) { // a clay pot with one seedling growing
  c.save(); c.translate(x, y); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, '#9A4E2C'); g.addColorStop(0.5, '#C9744A'); g.addColorStop(1, '#8A4424'); c.fillStyle = g; c.beginPath(); c.moveTo(-120, -40); c.lineTo(120, -40); c.lineTo(90, 150); c.lineTo(-90, 150); c.closePath(); c.fill();
  c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = '#B4623A'; rr(c, -134, -64, 268, 40, 10); c.fill(); c.fillStyle = '#4A2E1E'; c.beginPath(); c.ellipse(0, -50, 116, 14, 0, 0, 6.283); c.fill();
  if (grow > 0) { const hh = 190 * grow; c.strokeStyle = '#5E9A2E'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -50); c.quadraticCurveTo(6 + 4 * Math.sin(t * 2), -50 - hh * 0.5, 4 * Math.sin(t * 2), -50 - hh); c.stroke();
    const lg = clamp(grow * 1.4 - 0.3); if (lg > 0) { leaf(c, 2, -50 - hh * 0.7, 120 * lg, -0.5, 16 * lg, '#6CB23A', 0.4); leaf(c, -2, -50 - hh * 0.55, 110 * lg, -2.7, 15 * lg, '#5CA233', 0.4); leaf(c, 0, -50 - hh, 90 * lg, -1.25, 13 * lg, '#7CC046', 0.3); } }
  c.restore(); }
function clump(c, x, base, s, t = 0) { // the hybrid: a short clump of many shoots (abundant tillering)
  c.save(); for (let i = 0; i < 11; i++) { const dx = (i - 5) * 24 * s, h = (190 + 70 * rnd(i, 7)) * s, an = (i - 5) * 0.07 + 0.03 * Math.sin(t * 1.4 + i);
    c.save(); c.translate(x + dx, base); c.rotate(an); c.strokeStyle = i % 2 ? '#5C9A30' : '#4C8A28'; c.lineWidth = 14 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -h); c.stroke();
    leaf(c, 0, -h * 0.75, 110 * s, i < 5 ? -2.5 : -0.6, 12 * s, '#5FA334', 0.45); leaf(c, 0, -h, 80 * s, -1.4 + (i - 5) * 0.12, 10 * s, '#72B640', 0.3); c.restore(); }
  c.fillStyle = '#5A3A22'; c.beginPath(); c.ellipse(x, base + 6, 170 * s, 26 * s, 0, 0, 6.283); c.fill(); c.restore(); }
function lens(c, x, y, r, a = 1, handle = 2.35) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#7A5418'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + Math.cos(handle) * (r + 20), y + Math.sin(handle) * (r + 20)); c.lineTo(x + Math.cos(handle) * (r + 190), y + Math.sin(handle) * (r + 190)); c.stroke();
  c.strokeStyle = C.gold; c.lineWidth = 26; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.stroke(); c.strokeStyle = 'rgba(255,250,225,0.7)'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r - 9, 3.6, 4.6); c.stroke(); c.restore(); }
function arrowAlong(c, P, a, col = C.gold, w = 8) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  const [x1, y1] = P[P.length - 1], [x0, y0] = P[P.length - 2], an = Math.atan2(y1 - y0, x1 - x0), hs = w * 3; c.beginPath(); c.moveTo(x1 + Math.cos(an) * hs * 0.6, y1 + Math.sin(an) * hs * 0.6); c.lineTo(x1 + Math.cos(an + 2.5) * hs, y1 + Math.sin(an + 2.5) * hs); c.lineTo(x1 + Math.cos(an - 2.5) * hs, y1 + Math.sin(an - 2.5) * hs); c.closePath(); c.fill(); c.restore(); }
function fitLabel(c, text, x, y, maxSize, maxW, col, a = 1) { c.save(); c.font = `800 ${maxSize}px InterX`; const w = c.measureText(text).width; c.restore(); const sz = Math.min(maxSize, Math.floor(maxSize * maxW / w)); label(c, text, x, y, sz, col, 'InterX', a); return sz; }
function headline(c) { fitLabel(c, 'THE SECRET', CX, 1478, 168, 860, C.cream); fitLabel(c, 'IN CANE', CX, 1628, 168, 860, C.gold); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both rendered by --candidates; only the winner is used) ----------
const PORT_A = [60, 960, 310, -0.05], PORT_B = [40, 980, 300, -0.06];
const FACE_A = { N: [640, 820], F: [-140, 210], R: 300, Rf: 150 }; // near (cut) end and far end of the stalk
function frame0A(c, t, o = {}) { // candidate A — "CUT CANE": a giant cane stalk comes at the viewer; its cut face glows from within (dark, dramatic)
  c.drawImage(BG.a, 0, 0); const z = o.zoom ?? 1;
  c.save(); c.translate(FACE_A.N[0], FACE_A.N[1]); c.scale(z, z); c.translate(-FACE_A.N[0], -FACE_A.N[1]);
  rays(c, FACE_A.N[0], FACE_A.N[1], 120, 900, 0.9, t);
  const { ang, k } = caneStalk(c, FACE_A.N, FACE_A.F, FACE_A.R, FACE_A.Rf, 0.8, { nodes: [0.36, 0.74] });
  caneFace(c, FACE_A.N[0], FACE_A.N[1], FACE_A.R, ang, 0.8, 1);
  if (o.cell > 0) { const r = 205 * o.cell; c.save(); c.beginPath(); c.arc(FACE_A.N[0], FACE_A.N[1], r, 0, 6.283); c.clip(); cellDisc(c, FACE_A.N[0], FACE_A.N[1], r + 2, 1, { ring: 'rgba(0,0,0,0)' }); countCell(c, FACE_A.N[0], FACE_A.N[1], 205, o.n ?? 0, 80, 1, 0.6); c.restore(); cellDisc(c, FACE_A.N[0], FACE_A.N[1], r, 0, {}); c.save(); c.strokeStyle = C.gold; c.lineWidth = 7; c.beginPath(); c.arc(FACE_A.N[0], FACE_A.N[1], r, 0, 6.283); c.stroke(); c.restore(); }
  else { for (let i = 0; i < 5; i++) { const an = i * 1.256 + 0.3, rr_ = 95; chromo(c, FACE_A.N[0] + Math.cos(an) * rr_ * 0.8, FACE_A.N[1] + Math.sin(an) * rr_, 74, an + 0.6, '#FFD978', '#A8681A', 1, 1); } }
  c.restore();
  photo(c, PORC, ...PORT_A, 1); tape(c, PORT_A[0] + 170, PORT_A[1] - 4, 150, -0.3); headline(c); }
const FACE_B = { x: 600, y: 830, R: 330 };
function frame0B(c, t, o = {}) { // candidate B — "LENS": a flat, face-on cross-section on a bright field; a gold lens reveals glowing chromosomes inside (bright, graphic)
  c.drawImage(BG.a, 0, 0); c.save(); const bg = c.createRadialGradient(FACE_B.x, FACE_B.y, 60, FACE_B.x, FACE_B.y, 640); bg.addColorStop(0, 'rgba(255,246,222,0.97)'); bg.addColorStop(0.7, 'rgba(244,224,180,0.8)'); bg.addColorStop(1, 'rgba(244,224,180,0)'); c.fillStyle = bg; c.fillRect(0, 250, W, 1250); c.restore();
  c.save(); c.shadowColor = 'rgba(40,30,0,0.45)'; c.shadowBlur = 50; c.shadowOffsetY = 20; c.fillStyle = '#3E6A18'; c.beginPath(); c.arc(FACE_B.x, FACE_B.y, FACE_B.R, 0, 6.283); c.fill(); c.restore();
  caneFace(c, FACE_B.x, FACE_B.y, FACE_B.R, 0, 1, 0);
  const lx = FACE_B.x + 40, ly = FACE_B.y - 20, lr = 175; c.save(); c.beginPath(); c.arc(lx, ly, lr, 0, 6.283); c.clip(); cellDisc(c, lx, ly, lr + 4, 1, { ring: 'rgba(0,0,0,0)' }); countCell(c, lx, ly, lr, o.n ?? 12, o.n ? 80 : 12, 1, 0.8); c.restore();
  lens(c, lx, ly, lr, 1, 0.75);
  photo(c, PORC, ...PORT_B, 1); tape(c, PORT_B[0] + 130, PORT_B[1] - 4, 150, -0.32); headline(c); }
const F0_WINNER = 'A';

// ---------- scenes (each draws the full frame; t is global time) ----------
const OPENH = ws(2) - 0.05, COUNTH = [ws(2) + 0.1, ws(7) + 0.2];
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail; the glowing face opens into a cell; its chromosomes are counted up to 80
  const n = Math.round(80 * pr(t, COUNTH[0], COUNTH[1], lin)), op = pr(t, OPENH, OPENH + 0.6, eout);
  if (F0_WINNER === 'A') frame0A(c, t, { zoom: lerp(1, 1.05, pr(t, 0, T.cut, lin)), cell: op, n });
  else frame0B(c, t, { n: Math.max(26, n) });
  const ca = pr(t, COUNTH[0], COUNTH[0] + 0.3, eout); if (ca > 0) { pill(c, `${n}`, 260, 640, 70, ca); label(c, 'chromosomes', 260, 730, 36, C.cream, 'InterB', ca); } }
const XQ = ws(10) - 0.1, QM = ws(12) - 0.1;
function scene2(c, t) { // COULD SUGARCANE CROSS WITH MAIZE? cane left, maize right, a pulsing cross between them
  c.drawImage(BG.b, 0, 0); const sw = 10 * Math.sin(t * 1.3);
  canePlant(c, 250, 1560, 900, 1.05, { sway: sw, t }); maizePlant(c, 780, 1560, 820, 1.1, { sway: -sw, t });
  label(c, 'sugarcane', 250, 1640, 44, C.cream, 'InterB'); label(c, 'maize', 780, 1640, 44, C.gold, 'InterB');
  const xa = pr(t, XQ, XQ + 0.3, eout), xs = 1 + 0.12 * Math.sin(Math.PI * clamp((t - XQ) / 0.5)); label(c, '×', 515, 1100, 220 * xs, C.gold, 'Fraunces', 0.35 + 0.65 * xa);
  const q = pr(t, QM, QM + 0.3, eout); label(c, '?', 515, 860, 180 * (0.8 + 0.2 * q), C.cream, 'Fraunces', q); }
const ST38 = ws(14) - 0.1, POLL = [ws(15) - 0.1, ws(16) + 0.55], SEED = ws(17) - 0.1;
function scene3(c, t) { // IN 1938, SHE TRIED. ONE SEEDLING SURVIVED. her portrait, the 1938 stamp, maize pollen onto a cane flower, one seedling
  c.drawImage(PAGE.plate, 0, 0); const z = lerp(1, 1.04, pr(t, T.push[1], T.dive[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  photo(c, PORC, 110, 540, 300, -0.04, 1, pr(t, T.push[1], T.push[1] + 1.2, lin)); tape(c, 260, 540, 160, -0.25); c.save(); c.globalAlpha = 0.85; c.drawImage(SIG, 120, 900, 280, 280 * SIG.height / SIG.width); c.restore();
  stamp(c, ['1938', 'COIMBATORE'], 720, 660, pr(t, ST38, ST38 + 0.25, eout), -0.06, C.goldDeep, 'rgba(255,253,246,0.92)');
  // pollen from a maize tassel (right) to a cane flower (left)
  const [cx, cy] = [330, 1150], [mx, my] = [800, 1010]; c.save(); c.translate(cx, cy); c.scale(0.72, 0.72); c.translate(-cx, -cy); canePlant(c, cx, cy + 520, 480, 0.9, { plume: 1, t }); c.restore();
  c.save(); c.translate(mx, my); c.scale(0.66, 0.66); c.translate(-mx, -my); maizePlant(c, mx, my + 600, 560, 1, { t }); c.restore();
  const pp = pr(t, POLL[0], POLL[1], lin); for (let i = 0; i < 14; i++) { const u = clamp(pp * 1.4 - i * 0.03); if (u <= 0 || u >= 1) continue; const x = lerp(mx, cx + 10, u), y = lerp(my - 30, cy - 10, u) - Math.sin(Math.PI * u) * 160 + (rnd(i, 2) - 0.5) * 30;
    glowDot(c, x, y, 0.9, 16); c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 6, 0, 6.283); c.fill(); }
  label(c, 'maize pollen', 800, 870, 36, C.goldDeep, 'InterB', pr(t, POLL[0], POLL[0] + 0.3, eout) * (1 - pr(t, SEED, SEED + 0.3)));
  const gr = pr(t, SEED, SEED + 0.9, eout); pot(c, 560, 1440, 0.8, gr, t); label(c, '1 seedling', 560, 1596, 46, C.ink, 'InterX', pr(t, SEED + 0.3, SEED + 0.6, eout));
  c.restore(); }
const SEEDXY = [560, 1440 - 0.8 * (50 + 190)];
const G40 = ws(22) - 0.15, G10 = ws(25) - 0.15, G2 = ws(29) - 0.15, SUM = ws(30) + 0.2;
const NUC = { x: CX, y: 960, r: 370 };
const SLOTS = (() => { const P = sunflower(52, NUC.r * 0.82), idx = P.map((_, i) => i).sort((a, b) => rnd(a, 77) - rnd(b, 77)); return idx.map((i) => P[i]); })(); // shuffled: groups interleave
function hybridCell(c, t, o = {}) { // the seedling's cell: 40 cane (green), 10 maize (gold), 2 extras (coral)
  cellDisc(c, NUC.x, NUC.y, NUC.r, 1); const s = 64;
  const show = (i0, n, t0, col, dk, sc) => { for (let i = 0; i < n; i++) { const a = o.all ? 1 : pr(t, t0 + i * 0.012, t0 + i * 0.012 + 0.25, eout); if (a <= 0) continue; const [px, py] = SLOTS[i0 + i]; chromo(c, NUC.x + px, NUC.y + py, s * sc * (0.85 + 0.3 * a - 0.15), rnd(i0 + i, 6) * 3.14, col, dk, a, o.glow?.[i0] ?? 0); } };
  show(0, 40, G40, COL.cane, COL.caneDk, 1); show(40, 10, G10, COL.maize, COL.maizeDk, 1.05); show(50, 2, G2, COL.extra, COL.extraDk, 0.75); }
function scene4(c, t) { // IT HELD 40 CANE CHROMOSOMES, 10 FROM MAIZE AND TWO EXTRAS
  c.drawImage(BG.b, 0, 0); const z = lerp(1.04, 1, pr(t, T.dive[1], T.turn[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000); hybridCell(c, t); c.restore();
  c.save(); c.font = '800 92px Mono'; c.textAlign = 'center'; const parts = [['40', COL.cane, G40], ['+ 10', COL.maize, G10], ['+ 2', COL.extra, G2], ['= 52', C.cream, SUM]];
  const widths = parts.map(([s]) => c.measureText(s).width + 26), tot = widths.reduce((a, b) => a + b, 0); let x = CX - tot / 2;
  parts.forEach(([s, col, t0], i) => { const a = pr(t, t0, t0 + 0.3, eout); c.globalAlpha = a; c.fillStyle = col; c.fillText(s, x + widths[i] / 2, 1490 - 20 * (1 - a)); x += widths[i]; }); c.restore();
  const la = (t0) => pr(t, t0 + 0.2, t0 + 0.5, eout); label(c, 'cane', CX - 250, 1580, 40, COL.cane, 'InterB', la(G40)); label(c, 'maize', CX + 20, 1580, 40, COL.maize, 'InterB', la(G10)); label(c, 'extras', CX + 220, 1580, 40, COL.extra, 'InterB', la(G2)); }
const PAR1 = ws(33) - 0.15, PAR2 = ws(34) - 0.15, HYB = ws(37) - 0.15;
function parentCell(c, x, y, r, n, col, dk, a, extra = 0) { cellDisc(c, x, y, r, a, { lw: 5 }); const P = sunflower(n + extra, r * 0.8), s = r * 1.55 / Math.sqrt(n + extra);
  for (let i = 0; i < n + extra; i++) chromo(c, x + P[i][0], y + P[i][1], s * (i >= n ? 0.75 : 1), rnd(i, 8) * 3.14, i >= n ? COL.extra : col, i >= n ? COL.extraDk : dk, a); }
function scene5(c, t) { // THE COUNT MATCHED BOTH PARENTS: A TRUE HYBRID — cane 80 gives half (40); maize 20 gives half (10) plus its two extras
  c.drawImage(BG.a, 0, 0); const a1 = pr(t, PAR1, PAR1 + 0.35, eout), a2 = pr(t, PAR2, PAR2 + 0.35, eout);
  parentCell(c, 260, 700, 170, 80, COL.cane, COL.caneDk, 1); label(c, 'cane: 80', 260, 930, 46, COL.cane, 'InterX');
  parentCell(c, 760, 700, 130, 20, COL.maize, COL.maizeDk, 1, 2); label(c, 'maize: 20 + 2', 760, 930, 46, COL.maize, 'InterX');
  arrowAlong(c, [[300, 990], [430, 1150]], a1, COL.cane, 10); label(c, 'half: 40', 250, 1100, 40, COL.cane, 'InterB', a1);
  arrowAlong(c, [[720, 990], [590, 1150]], a2, COL.maize, 10); label(c, 'half: 10 + 2', 800, 1100, 40, COL.maize, 'InterB', a2);
  const hy = pr(t, PAR2 + 0.25, PAR2 + 0.6, eout); if (hy > 0) { c.save(); c.globalAlpha = hy; c.translate(CX, 1350); const hs = 0.5 * (0.85 + 0.15 * hy); c.scale(hs, hs); c.translate(-NUC.x, -NUC.y); hybridCell(c, t, { all: true }); c.restore(); } pill(c, '52 = 40 + 10 + 2', CX, 1600, 50, hy, C.cream);
  stamp(c, ['TRUE', 'HYBRID'], 830, 1360, pr(t, HYB, HYB + 0.25, eout), 0.08, C.gold, 'rgba(2,28,22,0.9)'); }
const Y72 = ws(39) - 0.1, UNEVEN = ws(45) - 0.15, SPLIT = [ws(43) - 0.2, ws(46) + 0.4], LIKELY = ws(48) - 0.1, HELD = ws(49) - 0.15;
function scene6(c, t) { // LATER: UNEVEN CELL DIVISION LIKELY HELD BACK ITS GROWTH — a dividing cell with a lagging chromosome; the short, many-shooted hybrid
  c.drawImage(BG.b, 0, 0); const cx = CX, cy = 760, sp = pr(t, SPLIT[0], SPLIT[1]), ua = pr(t, UNEVEN, UNEVEN + 0.3, eout);
  c.save(); c.fillStyle = 'rgba(29,91,72,0.9)'; c.strokeStyle = 'rgba(241,180,68,0.85)'; c.lineWidth = 6; c.beginPath(); c.ellipse(cx, cy, 300 + 50 * sp, 200 - 18 * sp, 0, 0, 6.283); c.fill(); c.stroke(); c.restore();
  c.save(); c.strokeStyle = 'rgba(251,247,238,0.25)'; c.lineWidth = 2; for (let k = -4; k <= 4; k++) { c.beginPath(); c.moveTo(cx - 300 - 40 * sp, cy); c.quadraticCurveTo(cx, cy + k * 34, cx + 300 + 40 * sp, cy); c.stroke(); } c.restore();
  for (let i = 0; i < 9; i++) { const yy = cy + (i - 4) * 36, dx = lerp(30, 220, sp); chromo(c, cx - dx - 20 * (i % 2), yy, 46, Math.PI / 2, COL.cane, COL.caneDk, 1); chromo(c, cx + dx + 20 * (i % 2), yy, 46, Math.PI / 2, COL.cane, COL.caneDk, 1); }
  const lagX = cx + lerp(0, 40, sp); chromo(c, lagX, cy + 20, 50, 0.3, ua > 0 ? '#F0745E' : COL.cane, ua > 0 ? COL.extraDk : COL.caneDk, 1, ua);
  if (ua > 0) { c.save(); c.globalAlpha = ua; c.strokeStyle = '#F0745E'; c.lineWidth = 5; c.setLineDash([10, 8]); c.beginPath(); c.arc(lagX, cy + 20, 48, 0, 6.283); c.stroke(); c.restore(); }
  pill(c, 'UNEVEN DIVISION', CX, 1020, 46, ua, '#F0745E'); label(c, 'their 1972 study', CX, 548, 36, 'rgba(251,247,238,0.8)', 'InterB', pr(t, Y72, Y72 + 0.3, eout));
  // the plant: a full-height cane outline vs the short hybrid clump
  const ha = pr(t, HELD, HELD + 0.35, eout);
  clump(c, 470, 1580, 1.1, t); arrowAlong(c, [[820, 1180], [820, 1400]], ha, '#F0745E', 12); label(c, 'held back', 820, 1460, 42, '#F0745E', 'InterX', ha); label(c, 'likely', 820, 1150, 34, C.cream, 'InterB', pr(t, LIKELY, LIKELY + 0.3, eout)); }
const OUTS = ws(57) - 0.15, INS = ws(58) - 0.15, CARD7 = ws(60) - 0.05;
function scene7(c, t) { // LESSON: to explain the outside, count what's inside — a cane plant (outside) and a lens over its stalk (inside)
  c.drawImage(PAGE.lesson, 0, 0); const aa = pr(t, T.slide[0] + 0.02, T.slide[0] + 0.3, eout), oa = pr(t, OUTS, OUTS + 0.35, eout), ia = pr(t, INS, INS + 0.35, eout);
  c.save(); c.globalAlpha = aa; canePlant(c, 300, 1290, 700, 0.95, { t }); c.restore(); label(c, 'outside', 300, 1370, 44, C.ink, 'InterX', oa);
  const lx = 690, ly = 900, lr = 165; if (ia > 0) { c.save(); c.globalAlpha = ia; c.strokeStyle = 'rgba(201,138,34,0.6)'; c.lineWidth = 4; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(330, 980); c.lineTo(lx - lr, ly); c.stroke(); c.restore();
    c.save(); c.globalAlpha = ia; c.beginPath(); c.arc(lx, ly, lr, 0, 6.283); c.clip(); cellDisc(c, lx, ly, lr + 4, 1, { ring: 'rgba(0,0,0,0)' }); countCell(c, lx, ly, lr, 80, 80, 1, 0.5); c.restore(); lens(c, lx, ly, lr, ia, 0.8); }
  label(c, 'inside', lx, ly + lr + 80, 44, C.ink, 'InterX', ia);
  const cd = pr(t, CARD7, CARD7 + 0.3, eout);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1530); c.scale(0.9 + 0.1 * cd, 0.9 + 0.1 * cd); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -330, -58, 660, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText('count what\'s inside', 0, 14); c.restore(); }
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 840, 1600, 180, 0.25, 1); }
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
    c.fillStyle = C.desk; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = e; const sb = lerp(0.82, 1, e); c.translate(CX, 900); c.scale(sb, sb); c.translate(-CX, -900); c.drawImage(b, 0, 0); c.restore();
    c.save(); c.globalAlpha = 1 - e; const sa = 1 + 2.6 * e; c.translate(cx, cy); c.scale(sa, sa); c.translate(-cx, -cy); c.drawImage(a, 0, 0); c.restore(); c.globalAlpha = 1; };
  if (t < T.cut) return scene1(c, t);
  if (t < T.push[0]) return scene2(c, t);
  if (t < T.push[1]) return push(scene2, scene3, T.push[0], T.push[1]);
  if (t < T.dive[0]) return scene3(c, t);
  if (t < T.dive[1]) return dive(scene3, scene4, T.dive[0], T.dive[1], SEEDXY[0], SEEDXY[1]);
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
  const cues = { T, openCell: OPENH, countHook: COUNTH, cross: XQ, qmark: QM, st38: ST38, pollen: POLL, seed: SEED, g40: G40, g10: G10, g2: G2, sum: SUM,
    parent1: PAR1, parent2: PAR2, hybrid: HYB, y72: Y72, split: SPLIT, uneven: UNEVEN, likely: LIKELY, held: HELD, outside: OUTS, inside: INS, card: CARD7 };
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
  for (const tt of arg('--times', '0,1.5,3.6,4.5,5.6,6.6,7.9,9.4,10.6,12.8,14.2,15.6,17.0,18.5,20.2,21.9,24.0,25.8,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
