// Aarambh english-29 30 s #01 — the Wright brothers and wing warping. Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules
// (context/25), the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum. Replaces the brief's George de Mestral / Velcro topic (already
// delivered as episode 03; see context/43).
// Frame 0 = the art-directed thumbnail winner of two candidates (see --candidates and qa/thumbnail_candidates.txt): a dark glider silhouette with warped,
// gold-rimmed wingtips against a bright sky glow, a buzzard far behind, Wilbur Wright's real 1905 portrait + "THE TWIST / THAT FLEW" (no fade/flicker/intro);
// narration from 0.05 s; thumbnail = frame 0; the hook animates the same glider (a gust tips it, the twist levels it).
// Story: a gust can tip a glider; buzzards recover by twisting their wingtips (Wilbur to Chanute, 1900) -> how can a stiff wing twist? -> he pressed an
// empty box at two corners; the other two moved, one up, one down (Smithsonian; summer 1899) -> wings built like that box could warp; the side angled up
// lifts, leveling the machine (US patent 821,393) -> tested on a kite, then gliders at Kitty Hawk (real 1902 photograph) -> lesson: test big ideas on
// something small -> CTA. The glider, box, buzzard, kite and lesson drawings are original illustrations.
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 76 words, one per script word)
  [0, 5, ['A gust can tip a glider.']],
  [6, 11, ['Buzzards recover by', 'twisting their wingtips.']],
  [12, 14, ['Wilbur Wright asked:']],
  [15, 20, ['how can a stiff', 'wing twist?']],
  [21, 28, ['He pressed an empty box', 'at two corners.']],
  [29, 36, ['The other two moved:', 'one up, one down.']],
  [37, 43, ['Wings built like that box', 'could warp:']],
  [44, 51, ['the side angled up lifts,', 'leveling the machine.']],
  [52, 57, ['They tested it on a kite,']],
  [58, 62, ['then gliders at Kitty Hawk.']],
  [63, 69, ['Lesson: test big ideas', 'on something small.']],
  [70, 75, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 12: SENT[1].start, 21: SENT[2].start, 37: SENT[3].start, 52: SENT[4].start, 63: SENT[5].start, 70: SENT[6].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  cut: SENT[1].start - 0.06,                          // hard cut on "Wilbur Wright asked: how can a stiff wing twist?"
  push: [SENT[2].start - 0.3, SENT[2].start - 0.05],  // push to the box (cream page)
  turn: [SENT[3].start - 0.35, SENT[3].start],        // page turn: the box becomes a pair of wings (their patent behind)
  push2: [SENT[4].start - 0.3, SENT[4].start - 0.05], // push to the kite, then the real 1902 glider photograph
  slide: [SENT[5].start - 0.35, SENT[5].start],       // slide to the lesson page
  cta: [SENT[6].start - 0.4, SENT[6].start],
};

// ---------- assets ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/wilbur-wright-1905-loc-pd.jpg'));          // 1280 px standard-width copy (Library of Congress, 1905, public domain)
const GL02 = await loadImage(path.join(ROOT, 'assets/wright-glider-kitty-hawk-1902-pd.jpg'));  // 864x576 (gliding flight, Kitty Hawk, 1902; public domain)
const PAT = await loadImage(path.join(ROOT, 'assets/us821393-sheet1-fig1-pd.png'));           // 1702x2500 (US patent 821,393, sheet 1, Fig. 1; 220 dpi render)
const crop = (img, fx0, fy0, fx1, fy1) => { const w = Math.round(img.width * (fx1 - fx0)), h = Math.round(img.height * (fy1 - fy0)); const cv = createCanvas(w, h); cv.getContext('2d').drawImage(img, img.width * fx0, img.height * fy0, w, h, 0, 0, w, h); return cv; };
const PORC = crop(POR, 0.25, 0.25, 0.75, 0.62); // head and collar, tight enough to read at feed size
const PATR = (() => { const s = crop(PAT, 0.08, 0.09, 0.92, 0.84), cv = createCanvas(s.height, s.width), x = cv.getContext('2d'); x.translate(s.height, 0); x.rotate(Math.PI / 2); x.drawImage(s, 0, 0); return cv; })(); // Fig. 1 turned to landscape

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



// ---------- 3D glider and box (original illustration) ----------
PAGE.plate = makePaper(17, '#F4EEDD');
BG.sky = makeBg(CX, 860, '#1E6A57', '#010E0B');
function proj(p, cam) { // object roll about its forward (z) axis, then camera yaw and pitch, then perspective
  let [x, y, z] = p; const cr = Math.cos(cam.roll || 0), sr = Math.sin(cam.roll || 0); [x, y] = [x * cr - y * sr, x * sr + y * cr];
  const cyw = Math.cos(cam.yaw), syw = Math.sin(cam.yaw); [x, z] = [x * cyw + z * syw, -x * syw + z * cyw];
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch); [y, z] = [y * cp - z * sp, y * sp + z * cp];
  const d = cam.D - z, k = cam.f / d; return [cam.cx + x * k * cam.s, cam.cy - y * k * cam.s, d]; }
function drawPolys(c, polys) { polys.sort((a, b) => b.d - a.d); for (const p of polys) { c.beginPath(); p.pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath();
  if (p.fill) { c.fillStyle = p.fill; c.fill(); } if (p.stroke) { c.strokeStyle = p.stroke; c.lineWidth = p.lw || 2; c.stroke(); } } }
function glider(c, cam, o = {}) { // a biplane glider: two warping wings, struts, a front elevator and a rear rudder; o.warp = tip twist (rad), o.style 'sil' | 'cloth'
  const S = 300, C = 84, G = 72, N = 14, warp = o.warp || 0, sil = o.style !== 'cloth', polys = [];
  const wpt = (x, y0, zc) => { const th = warp * x / S; return [x, y0 + zc * Math.sin(th), zc * Math.cos(th)]; };
  const fillW = sil ? '#06140F' : 'rgba(251,247,238,0.97)', strokeW = sil ? 'rgba(241,180,68,0.85)' : 'rgba(18,59,49,0.8)';
  for (const y0 of [G / 2, -G / 2]) for (let i = 0; i < N; i++) { const x0 = -S + 2 * S * i / N, x1 = -S + 2 * S * (i + 1) / N;
    const q = [wpt(x0, y0, C / 2), wpt(x1, y0, C / 2), wpt(x1, y0, -C / 2), wpt(x0, y0, -C / 2)].map((p) => proj(p, cam));
    const tip = Math.abs(x0 + x1) / 2 / S, glow = sil && tip > 0.7 ? `rgba(241,180,68,${0.25 + 0.6 * clamp(Math.abs(warp) * 3) * (tip - 0.7) / 0.3})` : null;
    polys.push({ pts: q, d: q.reduce((s, p) => s + p[2], 0) / 4, fill: glow || fillW, stroke: strokeW, lw: sil ? 2.5 : 2 }); }
  for (const k of [-1, -2 / 3, -1 / 3, 0, 1 / 3, 2 / 3, 1]) for (const zc of [C / 2 - 6, -C / 2 + 6]) { const x = k * S * 0.98, a = proj(wpt(x, G / 2, zc), cam), b = proj(wpt(x, -G / 2, zc), cam);
    polys.push({ pts: [[a[0] - 1.5, a[1]], [a[0] + 1.5, a[1]], [b[0] + 1.5, b[1]], [b[0] - 1.5, b[1]]], d: (a[2] + b[2]) / 2 - 0.5, fill: sil ? '#06140F' : 'rgba(18,59,49,0.85)', stroke: sil ? 'rgba(241,180,68,0.5)' : null, lw: 1 }); }
  const el = [[-70, 0, 150], [70, 0, 150], [70, 0, 120], [-70, 0, 120]].map((p) => proj(p, cam)); polys.push({ pts: el, d: el.reduce((s, p) => s + p[2], 0) / 4, fill: fillW, stroke: strokeW });
  const ru = [[0, -36, -120], [0, 36, -120], [0, 36, -160], [0, -36, -160]].map((p) => proj(p, cam)); polys.push({ pts: ru, d: ru.reduce((s, p) => s + p[2], 0) / 4, fill: fillW, stroke: strokeW });
  for (const zc of [C / 2 - 4]) { const a = proj([0, -G / 2, zc], cam), b = proj([0, 0, 135], cam); polys.push({ pts: [[a[0] - 2, a[1]], [a[0] + 2, a[1]], [b[0] + 2, b[1]], [b[0] - 2, b[1]]], d: (a[2] + b[2]) / 2, fill: sil ? '#06140F' : 'rgba(18,59,49,0.85)' }); }
  c.save(); if (sil) { c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 30; } drawPolys(c, polys); c.restore();
  return { tipL: proj(wpt(-S, G / 2, 0), cam), tipR: proj(wpt(S, G / 2, 0), cam) }; }
function box3d(c, cam, tw, o = {}) { // a long, open-ended cardboard box twisted about its long axis by tw (rad at each end, opposite senses)
  const L = 200, h = 62, N = 10, polys = [], sh = o.alpha ?? 1;
  const bp = (x, y, z) => { const th = tw * x / L; return [x, y * Math.cos(th) - z * Math.sin(th), y * Math.sin(th) + z * Math.cos(th)]; };
  const faces = [{ f: (x, u) => [x, h, u], col: '#E2BC84' }, { f: (x, u) => [x, -h, u], col: '#8A6438' }, { f: (x, u) => [x, u, h], col: '#C79A5E' }, { f: (x, u) => [x, u, -h], col: '#A57A45' }];
  for (const F of faces) for (let i = 0; i < N; i++) { const x0 = -L + 2 * L * i / N, x1 = -L + 2 * L * (i + 1) / N;
    const q = [F.f(x0, -h), F.f(x1, -h), F.f(x1, h), F.f(x0, h)].map(([x, y, z]) => proj(bp(x, y, z), cam));
    polys.push({ pts: q, d: q.reduce((s, p) => s + p[2], 0) / 4, fill: F.col, stroke: 'rgba(60,40,15,0.55)', lw: 1.5 }); }
  for (const xe of [-L, L]) { const q = [[xe, -h, -h], [xe, h, -h], [xe, h, h], [xe, -h, h]].map(([x, y, z]) => proj(bp(x, y, z), cam)); polys.push({ pts: q, d: q.reduce((s, p) => s + p[2], 0) / 4 + 1, fill: '#2A1C0C', stroke: '#6B4A22', lw: 3 }); }
  c.save(); c.globalAlpha = sh; c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 40; c.shadowOffsetY = 20; drawPolys(c, polys); c.restore();
  const corner = (x, y, z) => proj(bp(x, y, z), cam); return { pressA: corner(-L, h, h), pressB: corner(L, h, -h), upC: corner(L, h, h), downC: corner(-L, h, -h) }; }
function arrowV(c, x, y, dir, len, a, col = C.gold) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 10; c.lineCap = 'round';
  const y1 = y + dir * len; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y1); c.stroke(); c.beginPath(); c.moveTo(x - 22, y1 - dir * 6); c.lineTo(x + 22, y1 - dir * 6); c.lineTo(x, y1 + dir * 24); c.closePath(); c.fill(); c.restore(); }
function buzzard(c, x, y, s, flex, a = 1) { // a soaring bird in silhouette; flex twists the wingtips
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#04110D';
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-60, -18, -120, -10 - 14 * flex); c.lineTo(-150, -4 - 26 * flex); c.quadraticCurveTo(-80, 6, -10, 10);
  c.quadraticCurveTo(0, 24, 10, 10); c.quadraticCurveTo(80, 6, 150, -4 + 26 * flex); c.lineTo(120, -10 + 14 * flex); c.quadraticCurveTo(60, -18, 0, 0); c.fill(); c.restore(); }
function skyGlow(c, x, y, r, a = 1) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(255,236,190,${0.62 * a})`); g.addColorStop(0.35, `rgba(241,180,68,${0.28 * a})`); g.addColorStop(1, 'rgba(241,180,68,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
const CLOUDS = Array.from({ length: 10 }, (_, i) => ({ x: rnd(i, 31) * 1300 - 110, y: 560 + rnd(i, 32) * 700, r: 90 + 110 * rnd(i, 33), l: 1 + Math.floor(rnd(i, 34) * 2) }));
function clouds(c, t, a = 1) { c.save(); for (const cl of CLOUDS) { const x = ((cl.x + t * 18 * cl.l) % 1400) - 150, g = c.createRadialGradient(x, cl.y, 10, x, cl.y, cl.r); g.addColorStop(0, `rgba(200,230,215,${0.08 * a * cl.l})`); g.addColorStop(1, 'rgba(200,230,215,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, cl.y, cl.r, 0, 6.283); c.fill(); } c.restore(); }
function gustLines(c, t, a) { if (a <= 0) return; c.save(); c.strokeStyle = `rgba(251,247,238,${0.5 * a})`; c.lineWidth = 4; c.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const y = 620 + i * 70, x = ((t * 900 + i * 230) % 1500) - 300; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 120, y - 18, x + 260, y); c.stroke(); } c.restore(); }
function fitLabel(c, text, x, y, maxSize, maxW, col, a = 1) { c.save(); c.font = `800 ${maxSize}px InterX`; const w = c.measureText(text).width; c.restore(); const sz = Math.min(maxSize, Math.floor(maxSize * maxW / w)); label(c, text, x, y, sz, col, 'InterX', a); return sz; }
function headline(c) { fitLabel(c, 'THE TWIST', CX, 1468, 150, 860, C.cream); fitLabel(c, 'THAT FLEW', CX, 1610, 150, 860, C.gold); }

// ---------- frame-0 candidates (the thumbnail IS frame 0; both are rendered by --candidates, only the winner is used) ----------
function skyField(c, a = 1) { // a bright, warm sky field behind the subject: the dark silhouette reads against it at feed size
  const g = c.createRadialGradient(CX, 840, 40, CX, 840, 760); g.addColorStop(0, `rgba(255,244,214,${0.98 * a})`); g.addColorStop(0.45, `rgba(244,214,150,${0.72 * a})`); g.addColorStop(0.8, `rgba(60,120,100,${0.25 * a})`); g.addColorStop(1, 'rgba(2,20,16,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H); }
function nearCloud(c, t, a = 1) { c.save(); for (let i = 0; i < 4; i++) { const x = ((80 + i * 330 + t * 40) % 1400) - 160, y = 1150 + 40 * Math.sin(i * 1.7), r = 210; const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(230,240,232,${0.32 * a})`); g.addColorStop(1, 'rgba(230,240,232,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); } c.restore(); }
const PORT0 = [40, 1010, 300, -0.06];
function frame0A(c, t) { // candidate A — "BOX": a giant twisted cardboard box as the single dominant subject
  c.drawImage(BG.sky, 0, 0); skyGlow(c, CX, 860, 640, 0.9); clouds(c, t, 0.8);
  const k = box3d(c, { yaw: -0.55, pitch: 0.55, D: 1500, f: 1300, cx: CX + 10, cy: 830, s: 2.05 }, 0.7);
  arrowV(c, k.pressA[0], k.pressA[1] - 170, 1, 120, 1); arrowV(c, k.pressB[0], k.pressB[1] - 170, 1, 120, 1);
  arrowV(c, k.upC[0], k.upC[1] - 30, -1, 110, 1, C.cream); arrowV(c, k.downC[0], k.downC[1] + 30, 1, 110, 1, C.cream);
  photo(c, PORC, ...PORT0, 1); tape(c, PORT0[0] + 110, PORT0[1] - 4, 140, -0.35); headline(c); }
const F0B_ROLL = -0.2, F0B_WARP = 0.42;
const GCAM0 = (roll) => ({ roll, yaw: -0.38, pitch: -0.42, D: 1500, f: 1300, cx: CX + 30, cy: 820, s: 1.82 }); // seen from below: the wing surfaces show as a big dark silhouette
function frame0B(c, t, roll = F0B_ROLL, warp = F0B_WARP, flex = 0.6, gust = 0) { // candidate B — "WING": a dark glider silhouette, warped wingtips rimmed gold, against a bright sky field
  c.drawImage(BG.sky, 0, 0); skyField(c, 1); clouds(c, t, 0.9); buzzard(c, 850, 560, 0.75, flex, 0.7); gustLines(c, t, gust);
  glider(c, GCAM0(roll), { warp, style: 'sil' });
  nearCloud(c, t, 0.9);
  photo(c, PORC, ...PORT0, 1); tape(c, PORT0[0] + 110, PORT0[1] - 4, 140, -0.35); headline(c); }
const F0_WINNER = 'B';

// ---------- scenes (each draws the full frame; t is global time) ----------
const GUST = [0.25, 1.35], TWIST = ws(9) - 0.2, LEVEL = [TWIST, TWIST + 1.0];
function scene1(c, t) { // HOOK — frame 0 = the winning thumbnail; a gust tips the glider further, then the wingtips twist and it rolls level (buzzard twists too)
  const g = pr(t, GUST[0], GUST[1], eio), lv = pr(t, LEVEL[0], LEVEL[1], eio);
  const roll = lerp(lerp(F0B_ROLL, -0.34, g), 0, lv), warp = lerp(lerp(F0B_WARP, 0.3, g), 0.55, pr(t, TWIST - 0.3, TWIST + 0.2)) * (1 - pr(t, LEVEL[1] - 0.2, LEVEL[1] + 0.4));
  const z = lerp(1.0, 1.04, pr(t, 0, T.cut, lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  frame0B(c, t, roll, warp, 0.6 * Math.cos(t * 2.2) + 0.4 * pr(t, TWIST - 0.2, TWIST + 0.4), Math.sin(Math.PI * g) * 0.9);
  c.restore(); }
const STIFF = ws(18) - 0.15;
function stiffWing(c, x, y, s, jit) { c.save(); c.translate(x, y); c.rotate(jit); c.scale(s, s); c.strokeStyle = '#C9A06A'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-300, -40); c.lineTo(300, -40); c.moveTo(-300, 40); c.lineTo(300, 40); c.stroke(); c.lineWidth = 7; for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(i * 50, -40); c.lineTo(i * 50, 40); c.stroke(); } c.restore(); }
function scene2(c, t) { // HOW CAN A STIFF WING TWIST? his real portrait; a rigid wing frame that will not twist; "?"
  c.drawImage(BG.b, 0, 0); const z = lerp(1, 1.05, pr(t, T.cut, T.push[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  photo(c, PORC, 70, 560, 360, -0.04, 1, t > ws(12) - 0.1 ? pr(t, ws(12) - 0.1, ws(13) + 0.7, lin) : -1); tape(c, 180, 556, 160, -0.32);
  const jt = t > STIFF ? Math.sin((t - STIFF) * 40) * 0.02 * (1 - pr(t, STIFF + 0.2, STIFF + 0.7)) : 0; stiffWing(c, 540, 1240, 1.2, jt);
  const q = pr(t, ws(20) - 0.1, ws(20) + 0.25, eout); label(c, '?', 760, 980, 220 * (0.8 + 0.2 * q), C.gold, 'Fraunces', q);
  c.restore(); pill(c, 'STIFF', 540, 1420, 52, pr(t, STIFF, STIFF + 0.3, eout)); }
const PRESS = ws(22) - 0.15, MOVE = [ws(29) - 0.1, ws(36) + 0.2], UPA = ws(34) - 0.15, DNA = ws(36) - 0.15, S99 = ws(25) - 0.1;
function scene3(c, t) { // HE PRESSED AN EMPTY BOX AT TWO CORNERS: the box twists, one free corner rises, the other falls (summer 1899)
  c.drawImage(PAGE.lesson, 0, 0); const z = lerp(1, 1.05, pr(t, T.push[1], T.turn[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  const tw = 0.7 * pr(t, MOVE[0], MOVE[1], eio), k = box3d(c, { yaw: -0.55, pitch: 0.55, D: 1500, f: 1300, cx: CX, cy: 1060, s: 1.9 }, tw);
  const pa = pr(t, PRESS, PRESS + 0.3, eout); arrowV(c, k.pressA[0], k.pressA[1] - 170, 1, 120, pa, C.goldDeep); arrowV(c, k.pressB[0], k.pressB[1] - 170, 1, 120, pa, C.goldDeep);
  arrowV(c, k.upC[0] + 40, k.upC[1] - 30, -1, 110, pr(t, UPA, UPA + 0.3, eout), C.ink); arrowV(c, k.downC[0] - 40, k.downC[1] + 30, 1, 110, pr(t, DNA, DNA + 0.3, eout), C.ink);
  c.restore();
  stamp(c, ['1899', 'SUMMER'], 790, 1460, pr(t, S99, S99 + 0.25, eout), -0.07, C.goldDeep, 'rgba(255,253,246,0.92)');
  label(c, 'an empty box', CX, 640, 44, C.ink, 'InterB', pr(t, ws(24) - 0.1, ws(24) + 0.2, eout));
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 820, 1590, 180, 0.25, 1); }
const MORPH = [ws(37) - 0.1, ws(43) + 0.1], LIFT = ws(45) - 0.15, LEVEL4 = [ws(49) - 0.35, ws(51) + 0.3];
function scene4(c, t) { // WINGS BUILT LIKE THAT BOX COULD WARP: their real patent drawing; the box opens into two wings; the side angled up lifts and the machine levels
  c.drawImage(BG.sky, 0, 0); clouds(c, t, 0.6);
  photo(c, PATR, 190, 520, 620, -0.02, 0.92 * (1 - pr(t, LIFT - 0.3, LIFT + 0.2))); label(c, 'their patent, 1906', CX, 1060, 36, 'rgba(251,247,238,0.85)', 'InterB', pr(t, T.turn[1], T.turn[1] + 0.4) * (1 - pr(t, LIFT - 0.3, LIFT + 0.2)));
  const m = pr(t, MORPH[0], MORPH[1], eio), lv = pr(t, LEVEL4[0], LEVEL4[1], eio), roll = lerp(-0.24, 0, lv), warp = lerp(0.26, 0.0, lv), cy = lerp(1330, 1150, pr(t, LIFT - 0.3, LIFT + 0.3, eio));
  if (m < 1) box3d(c, { yaw: -0.55, pitch: 0.55, D: 1500, f: 1300, cx: CX, cy: 1330, s: 1.3 }, 0.7, { alpha: 1 - m });
  if (m > 0) { c.save(); c.globalAlpha = m; const k = glider(c, { roll, yaw: -0.28, pitch: 0.3, D: 1500, f: 1300, cx: CX + 20, cy, s: lerp(0.9, 1.3, m) }, { warp: warp * m, style: 'cloth' }); c.restore();
    const la = pr(t, LIFT, LIFT + 0.3, eout) * (1 - pr(t, LEVEL4[1], LEVEL4[1] + 0.4)); if (la > 0) { const tp = k.tipL; arrowV(c, tp[0] + 20, tp[1] - 30, -1, 140, la); label(c, 'lifts', tp[0] + 20, tp[1] - 210, 46, C.gold, 'InterX', la); } }
  pill(c, 'LEVEL', CX, 1560, 52, pr(t, LEVEL4[1] - 0.1, LEVEL4[1] + 0.2, eout)); }
const KITE = T.push2[0] + 0.05, KH = ws(59) - 0.15, PH5 = { x: 150, y: 820, w: 780 };
function scene5(c, t) { // TESTED ON A KITE, THEN GLIDERS AT KITTY HAWK: a biplane kite on a string; the real 1902 glider photograph
  c.drawImage(PAGE.plate, 0, 0);
  const ka = pr(t, KITE, KITE + 0.35, eout) * (1 - pr(t, KH + 0.1, KH + 0.5)), sw = Math.sin(t * 2.4) * 0.12;
  if (ka > 0) { c.save(); c.globalAlpha = ka; c.strokeStyle = 'rgba(18,59,49,0.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(170, 1580); c.quadraticCurveTo(420, 1280, 580, 960); c.stroke();
    glider(c, { roll: sw, yaw: -0.25, pitch: 0.35, D: 1500, f: 1300, cx: 600, cy: 900, s: 1.25 }, { warp: -sw * 1.2, style: 'cloth' }); c.restore();
    stamp(c, ['1899', 'KITE'], 300, 720, ka, -0.07, C.goldDeep, 'rgba(255,253,246,0.92)'); }
  const pa = pr(t, KH, KH + 0.4, eout); if (pa > 0) { const y = lerp(1400, PH5.y, pa); photo(c, GL02, PH5.x, y, PH5.w, 0.02, pa); tape(c, PH5.x + 120, y - 6, 170, -0.3, pa);
    stamp(c, ['1902', 'KITTY HAWK'], 760, y + PH5.w * GL02.height / GL02.width + 40, pr(t, KH + 0.3, KH + 0.55, eout), -0.06, C.goldDeep, 'rgba(255,253,246,0.92)'); }
  tape(c, 210, 520, 180, -0.3, 1); }
const SMALL = ws(69) - 0.2, BIG = ws(65) - 0.15, CARD6 = SMALL + 0.4;
function scene6(c, t) { // LESSON: test big ideas on something small — a box in the hand, a glider in the sky; card "test it small first"
  c.drawImage(PAGE.lesson, 0, 0);
  const tw = 0.5 * Math.sin(t * 2.2), ba = pr(t, T.slide[0] + 0.05, T.slide[0] + 0.4, eout), ga = pr(t, BIG, BIG + 0.4, eout);
  c.save(); c.globalAlpha = ba; c.fillStyle = '#E8C39A'; c.beginPath(); c.ellipse(300, 1270, 150, 60, -0.1, 0, 6.283); c.fill(); c.restore();
  if (ba > 0) box3d(c, { yaw: -0.55, pitch: 0.55, D: 1500, f: 1300, cx: 300, cy: 1180, s: 0.55 }, tw, { alpha: ba });
  if (ga > 0) { c.save(); c.globalAlpha = ga; glider(c, { roll: -tw * 0.4, yaw: -0.38, pitch: -0.3, D: 1500, f: 1300, cx: 640, cy: 760, s: 1.0 }, { warp: tw * 0.8, style: 'sil' }); c.restore();
    c.save(); c.globalAlpha = ga; c.setLineDash([12, 12]); c.strokeStyle = C.goldDeep; c.lineWidth = 5; c.beginPath(); c.moveTo(360, 1110); c.quadraticCurveTo(420, 900, 560, 860); c.stroke(); c.restore(); }
  label(c, 'small', 300, 1400, 46, C.ink, 'InterB', ba); label(c, 'big', 700, 980, 46, C.ink, 'InterB', ga);
  const cd = pr(t, CARD6, CARD6 + 0.3, eout);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1520); c.scale(0.9 + 0.1 * cd, 0.9 + 0.1 * cd); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -300, -58, 600, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText('test it small first', 0, 14); c.restore(); }
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 820, 1590, 180, 0.25, 1); }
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
  const whip = (fa, fb, T0, T1) => { const e = eio((t - T0) / (T1 - T0)); const a = at(fa, bufA), b = at(fb, bufB);
    for (let k = 0; k < 3; k++) { c.globalAlpha = k ? 0.25 : 1; c.drawImage(a, -W * e - k * 40 * Math.sin(Math.PI * e), 0); } c.globalAlpha = 1;
    for (let k = 0; k < 3; k++) { c.globalAlpha = k ? 0.25 : 1; c.drawImage(b, W * (1 - e) + k * 40 * Math.sin(Math.PI * e), 0); } c.globalAlpha = 1; };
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
  const cues = { T, gust: GUST, twist: TWIST, level: LEVEL, sweep: ws(12) - 0.1, stiff: STIFF, qmark: ws(20) - 0.1, press: PRESS, move: MOVE, up: UPA, down: DNA, s99: S99,
    morph: MORPH, lift: LIFT, level4: LEVEL4, kite: KITE, kittyHawk: KH, big: BIG, small: SMALL, card: CARD6 };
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
  for (const tt of arg('--times', '0,1.2,2.6,3.8,5.4,6.8,8.4,10.4,11.9,13.5,14.8,16.2,17.6,19.4,20.8,22.4,23.8,25.2,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
