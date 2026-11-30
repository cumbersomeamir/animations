// Aarambh english-27 30 s #01 — Benjamin Franklin and the lightning rod. Approved editorial ("Vox scrapbook") motion skill under the 2026-11-11 rules
// (context/25), the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (one idea per scene, 2–5 curiosity words, explanatory motion,
// a striking thumbnail). Replaces the brief's Emily Warren Roebling topic (already delivered as episode 16, english-14; see context/41).
// Frame 0 = real portrait of Franklin (Duplessis, c. 1785) beside a house at night whose pointed rod takes a lightning strike into the ground +
// "GIVE LIGHTNING / A PATH" (no fade/flicker/intro); narration from 0.05 s; thumbnail = frame 0.
// Story: lightning could burn a house down; Franklin had a plan -> was lightning a giant electric spark? (a bolt vs a tabletop spark) -> in 1752 French
// experimenters tried his test (his real 1751 book plate) and a tall iron rod drew sparks from a storm (Marly) -> so he published how (Poor Richard, 1753):
// a pointed rod above the roof, down into moist ground (a dimensioned diagram) -> lightning follows the metal into the earth, not the house -> lesson: when
// you can't stop a danger, give it a safe path (a gutter for rain, a rod for lightning) -> CTA.
// Houses, clouds, bolts, sparks, the Marly rig, the diagram and the lesson drawing are original illustrations.
// Portrait: Joseph Siffred Duplessis, c. 1785 (Wikimedia Commons, public domain). Plate: Experiments and Observations on Electricity (London, 1751),
// engraved by Thomas Jefferys (Smithsonian Libraries / Internet Archive via Commons, no known restrictions).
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
const CAPS = [ // [firstWord, lastWord, lines]; ASR word indices (qa/asr_words_narration.json; 75 words, one per script word)
  [0, 5, ['Lightning could burn', 'a house down.']],
  [6, 10, ['Benjamin Franklin', 'had a plan.']],
  [11, 16, ['Was lightning a giant', 'electric spark?']],
  [17, 20, ['In 1752, French', 'experimenters']],
  [21, 23, ['tried his test:']],
  [24, 32, ['a tall iron rod drew', 'sparks from a storm.']],
  [33, 39, ['So he published how:', 'a pointed rod']],
  [40, 46, ['above the roof,', 'down into moist ground.']],
  [47, 53, ['Lightning follows the', 'metal into the earth,']],
  [54, 56, ['not the house.']],
  [57, 63, ["Lesson: when you can't", 'stop a danger,']],
  [64, 68, ['give it a safe path.']],
  [69, 74, ['Download Aarambh to', 'support livelihood tools.']],
];
const SENT = JSON.parse(readFileSync(path.join(ROOT, 'audio/script.json'), 'utf8')).sentences;
const SENT_START = { 0: SENT[0].start, 11: SENT[1].start, 17: SENT[2].start, 33: SENT[3].start, 47: SENT[4].start, 57: SENT[5].start, 69: SENT[6].start };
const sStart = (a) => (SENT_START[a] !== undefined ? (Math.abs(ws(a) - SENT_START[a]) > 0.25 ? SENT_START[a] + 0.1 : Math.max(ws(a), SENT_START[a])) : (we(a - 1) + ws(a)) / 2); // fall back to the placed start when ASR mis-stamps a sentence's first word
const capWin = CAPS.map(([a, b, lines], i) => {
  const t0 = sStart(a) - 0.08, nxA = i + 1 < CAPS.length ? CAPS[i + 1][0] : null;
  const next = nxA === null ? 30 : sStart(nxA) - 0.08;
  return { t0: Math.max(0.22, t0), t1: Math.min(we(b) + 0.6, next - 0.06, 29.85), lines };
});
const T = {
  cut: SENT[1].start - 0.06,                          // hard cut on "Was lightning a giant electric spark?"
  push: [SENT[2].start - 0.3, SENT[2].start - 0.05],  // push to his real 1751 book plate
  whip: [ws(24) - 0.5, ws(24) - 0.2],                 // whip pan to the 1752 test in France: a tall iron rod draws sparks
  turn: [SENT[3].start - 0.35, SENT[3].start],        // page turn to the 1753 instructions (diagram)
  push2: [SENT[4].start - 0.3, SENT[4].start - 0.05], // push to the strike: the metal path into the earth
  slide: [SENT[5].start - 0.35, SENT[5].start],       // slide to the lesson page
  cta: [SENT[6].start - 0.4, SENT[6].start],
};

// ---------- assets ----------
const icon = await loadImage(path.join(ROOT, 'assets/aarambh-icon.png'));
const POR = await loadImage(path.join(ROOT, 'assets/benjamin-franklin-duplessis-c1785-pd.jpg'));        // 1280x1576 standard-width copy of the 3249x4000 scan
const PLATE = await loadImage(path.join(ROOT, 'assets/franklin-1751-experiments-plate-sentry-box-pd.jpg')); // 1280x2897 (1751 plate, Jefferys sculp.)
const crop = (img, fx0, fy0, fx1, fy1) => { const w = Math.round(img.width * (fx1 - fx0)), h = Math.round(img.height * (fy1 - fy0)); const cv = createCanvas(w, h); cv.getContext('2d').drawImage(img, img.width * fx0, img.height * fy0, w, h, 0, 0, w, h); return cv; };
const PORC = crop(POR, 0.12, 0.03, 0.9, 0.72); // head and shoulders
const PLC = (() => { const cv = createCanvas(820, 1200); cv.getContext('2d').drawImage(PLATE, 0, 300, 820, 1200, 0, 0, 820, 1200); return cv; })(); // the upper part of the plate: Figs. II-IV (jars) and Fig. IX (a man on an insulated stand in a sentry box)
const SBOX = [0.2, 0.79, 0.27]; // sentry-box figure centre (fractions of PLC) and radius fraction for the gold ring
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


// ---------- storm objects (original illustration) ----------
PAGE.plate = makePaper(17, '#F4EEDD');
BG.s = makeBg(CX, 760, '#123E3A', '#010806'); // storm night in the app's deep green
function boltPts(x0, y0, x1, y1, seed, rough = 0.22) { // jagged lightning path by midpoint displacement (deterministic per seed)
  let pts = [[x0, y0], [x1, y1]]; const L = Math.hypot(x1 - x0, y1 - y0);
  for (let it = 0, amp = L * rough; it < 6; it++, amp *= 0.55) { const np = [pts[0]];
    for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], mx = (ax + bx) / 2, my = (ay + by) / 2, dx = by - ay, dy = -(bx - ax), d = Math.hypot(dx, dy) || 1, o = (rnd(i * 13 + it * 101, seed) - 0.5) * amp;
      np.push([mx + dx / d * o, my + dy / d * o], [bx, by]); } pts = np; }
  return pts; }
function bolt(c, x0, y0, x1, y1, seed, a, w = 1, prog = 1) { if (a <= 0 || prog <= 0) return; const pts = boltPts(x0, y0, x1, y1, seed), n = Math.max(2, Math.ceil(pts.length * prog));
  const path = () => { c.beginPath(); pts.slice(0, n).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalCompositeOperation = 'lighter';
  c.strokeStyle = `rgba(190,215,255,${0.25 * a})`; c.lineWidth = 26 * w; c.shadowColor = 'rgba(200,225,255,0.9)'; c.shadowBlur = 40; path(); c.stroke();
  c.shadowBlur = 0; c.strokeStyle = `rgba(235,245,255,${0.9 * a})`; c.lineWidth = 7 * w; path(); c.stroke(); c.strokeStyle = `rgba(255,255,255,${a})`; c.lineWidth = 2.5 * w; path(); c.stroke();
  // two short branches
  [[0.3, 1], [0.55, -1]].forEach(([f, s], k) => { const i = Math.floor(pts.length * f); if (i >= n) return; const [bx, by] = pts[i], bp = boltPts(bx, by, bx + s * 90 * w, by + 120 * w, seed + 7 + k, 0.3);
    c.strokeStyle = `rgba(225,238,255,${0.55 * a})`; c.lineWidth = 2.5 * w; c.beginPath(); bp.forEach(([x, y], j) => (j ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); });
  c.restore(); }
const CLOUDS = Array.from({ length: 16 }, (_, i) => ({ x: rnd(i, 31) * 1300 - 110, y: rnd(i, 32) * 160, r: 120 + 120 * rnd(i, 33), l: 1 + Math.floor(rnd(i, 34) * 2) }));
function clouds(c, t, y0, a = 1, flash = 0) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  for (const cl of CLOUDS) { const x = ((cl.x + t * 10 * cl.l) % 1400) - 150, y = y0 + cl.y * (cl.l === 2 ? 1.2 : 0.8), g = c.createRadialGradient(x, y, 10, x, y, cl.r);
    const k = cl.l === 2 ? 34 : 22; g.addColorStop(0, `rgba(${k + 60 * flash},${k + 18 + 60 * flash},${k + 16 + 70 * flash},0.95)`); g.addColorStop(1, `rgba(${k},${k + 18},${k + 16},0)`); c.fillStyle = g; c.beginPath(); c.arc(x, y, cl.r, 0, 6.283); c.fill(); }
  c.restore(); }
function rain(c, t, a = 1, y0 = 500) { if (a <= 0) return; c.save(); c.strokeStyle = `rgba(200,225,230,${0.22 * a})`; c.lineWidth = 2; c.lineCap = 'round';
  for (let i = 0; i < 110; i++) { const x = (rnd(i, 41) * 1200 + t * 60) % 1200 - 60, y = y0 + ((rnd(i, 42) * 1500 + t * (900 + 300 * rnd(i, 43))) % 1500); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 10, y + 34); c.stroke(); }
  c.restore(); }
function house(c, x, y, s, lit = 1, a = 1) { // a small colonial house; (x, y) = ground centre
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#1C2A27'; c.fillRect(-150, -210, 300, 210); c.beginPath(); c.moveTo(-172, -205); c.lineTo(0, -330); c.lineTo(172, -205); c.closePath(); c.fillStyle = '#122220'; c.fill();
  c.fillStyle = '#1C2A27'; c.fillRect(60, -330, 36, 80);
  c.strokeStyle = 'rgba(241,180,68,0.25)'; c.lineWidth = 2; c.strokeRect(-150, -210, 300, 210);
  [[-100, -160], [40, -160], [-100, -80], [40, -80]].forEach(([wx, wy]) => { c.fillStyle = `rgba(255,196,110,${0.25 + 0.65 * lit})`; c.shadowColor = `rgba(255,190,100,${0.6 * lit})`; c.shadowBlur = 24 * lit; c.fillRect(wx, wy, 60, 50); });
  c.shadowBlur = 0; c.strokeStyle = '#0D1715'; c.lineWidth = 4; [[-100, -160], [40, -160], [-100, -80], [40, -80]].forEach(([wx, wy]) => { c.beginPath(); c.moveTo(wx + 30, wy); c.lineTo(wx + 30, wy + 50); c.moveTo(wx, wy + 25); c.lineTo(wx + 60, wy + 25); c.stroke(); });
  c.fillStyle = '#3A2414'; c.fillRect(-25, -90, 50, 90);
  c.restore(); }
function rod(c, x, yTop, yGnd, yBot, s = 1, glow = 0, prog = 1, a = 1) { // the iron rod up the side of the house; brass point on top; the lower end in the ground
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.lineCap = 'round';
  c.strokeStyle = '#59626A'; c.lineWidth = 7 * s; c.beginPath(); c.moveTo(x, yTop + 30 * s); c.lineTo(x, yBot); c.stroke();
  c.strokeStyle = '#E3B34A'; c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x, yTop + 32 * s); c.lineTo(x, yTop); c.stroke(); // brass wire point
  if (glow > 0) { const yy = lerp(yTop, yBot, prog); c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(255,214,120,${glow})`; c.lineWidth = 12 * s; c.shadowColor = 'rgba(255,200,90,0.95)'; c.shadowBlur = 30; c.beginPath(); c.moveTo(x, yTop); c.lineTo(x, yy); c.stroke(); c.restore(); }
  c.restore(); }
function ground(c, y, a = 1, moist = 0) { c.save(); c.globalAlpha = a; const g = c.createLinearGradient(0, y, 0, y + 400); g.addColorStop(0, '#0F1D17'); g.addColorStop(1, '#050B08'); c.fillStyle = g; c.fillRect(0, y, W, H - y);
  c.strokeStyle = 'rgba(241,180,68,0.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
  if (moist > 0) { c.fillStyle = `rgba(90,140,160,${0.12 * moist})`; for (let i = 0; i < 40; i++) { c.beginPath(); c.ellipse(rnd(i, 51) * W, y + 40 + rnd(i, 52) * 240, 20 + 30 * rnd(i, 53), 5, 0, 0, 6.283); c.fill(); } } c.restore(); }
function earthGlow(c, x, y, u, a = 1) { if (u <= 0 || a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; // the charge spreading into the moist earth
  for (let k = 0; k < 3; k++) { const v = clamp(u * 1.4 - k * 0.2), r = 30 + 260 * eout(v); c.strokeStyle = `rgba(255,205,110,${0.5 * a * (1 - v)})`; c.lineWidth = 6; c.beginPath(); c.ellipse(x, y, r, r * 0.3, 0, 0, 6.283); c.stroke(); }
  const g = c.createRadialGradient(x, y, 5, x, y, 160); g.addColorStop(0, `rgba(255,214,120,${0.6 * a * (1 - u * 0.6)})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 160, 60, 0, 0, 6.283); c.fill(); c.restore(); }
function sparkGap(c, x, y, s, sp, t) { // a tabletop electrical spark between two brass knobs
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#6E5A3A'; c.lineWidth = 10; c.beginPath(); c.moveTo(-90, 0); c.lineTo(-90, 120); c.moveTo(90, 0); c.lineTo(90, 120); c.stroke(); c.fillStyle = '#3A2A18'; c.fillRect(-150, 120, 300, 24);
  [-90, 90].forEach((bx) => { const g = c.createRadialGradient(bx - 10, -10, 4, bx, 0, 34); g.addColorStop(0, '#FFE9A8'); g.addColorStop(1, '#B07A1E'); c.fillStyle = g; c.beginPath(); c.arc(bx, 0, 30, 0, 6.283); c.fill(); });
  c.restore(); if (sp > 0) bolt(c, x - 60 * s, y, x + 60 * s, y, 77 + Math.floor(t * 20), sp, 0.45); }

// ---------- scenes (each draws the full frame; t is global time) ----------
const F0 = { por: [34, 590, 424, -0.05], hx: 728, gy: 1236, rx: 890 }; // frame-0 composition (also the thumbnail)
const STRIKE0 = 0, RESTRIKE = ws(2) - 0.15;
function hookStrike(t) { const u1 = 1 - pr(t, 0.35, 0.9), u2 = t > RESTRIKE ? (1 - pr(t, RESTRIKE + 0.25, RESTRIKE + 0.8)) * pr(t, RESTRIKE, RESTRIKE + 0.06, lin) : 0; return Math.max(u1, u2); } // frame 0 shows the strike
function scene1(c, t) { // HOOK — frame 0 is complete: real portrait + a house at night whose pointed rod takes a strike to the ground + "GIVE LIGHTNING / A PATH"
  c.drawImage(BG.s, 0, 0);
  const st = hookStrike(t), z = lerp(1.0, 1.03, pr(t, 0, T.cut, lin));
  c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  clouds(c, t, 520, 1, st * 0.6); rain(c, t, 0.7, 520);
  c.save(); c.beginPath(); c.rect(0, 0, W, F0.gy); c.clip(); c.fillStyle = `rgba(200,220,255,${0.08 * st})`; c.fillRect(0, 0, W, F0.gy); c.restore();
  ground(c, F0.gy, 1, 1);
  house(c, F0.hx, F0.gy, 1.0, 1);
  const tip = F0.gy - 330 - 80; rod(c, F0.rx, tip, F0.gy, F0.gy + 70, 1, st, 1);
  bolt(c, 640, 570, F0.rx, tip, 11, st, 1.1); earthGlow(c, F0.rx, F0.gy + 70, st > 0 ? 0.35 - st * 0.2 : 0, st * 0.8);
  photo(c, PORC, ...F0.por, 1, t > ws(6) - 0.1 ? pr(t, ws(6) - 0.1, ws(7) + 0.9, lin) : -1);
  tape(c, F0.por[0] + 100, F0.por[1] - 6, 170, -0.35);
  c.restore();
  fitLabel(c, 'GIVE LIGHTNING', CX, 1462, 118, 820, C.cream); fitLabel(c, 'A PATH', CX, 1580, 120, 800, C.gold);
}
const GIANT = ws(14) - 0.15, SPARK = ws(16) - 0.2, QM = ws(16) + 0.15;
function scene2(c, t) { // WAS LIGHTNING A GIANT ELECTRIC SPARK? a bolt in the sky beside a tabletop spark; "?"
  c.drawImage(BG.s, 0, 0); const z = lerp(1, 1.05, pr(t, T.cut, T.push[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  const fb = Math.max(1 - pr(t, T.cut, T.cut + 0.5), t > GIANT ? (1 - pr(t, GIANT + 0.2, GIANT + 0.8)) : 0);
  clouds(c, t, 560, 1, fb * 0.5); rain(c, t, 0.4, 560);
  bolt(c, 300, 600, 250, 1500, 23, Math.max(0.15, fb), 1.3);
  const sp = t > SPARK ? (Math.sin((t - SPARK) * 40) > -0.2 ? 1 : 0.3) * (1 - pr(t, SPARK + 0.6, SPARK + 1.0)) : 0;
  c.save(); c.fillStyle = 'rgba(251,247,238,0.06)'; rr(c, 560, 1080, 380, 300, 24); c.fill(); c.restore();
  sparkGap(c, 750, 1230, 1.1, Math.max(sp, 0.2), t);
  const q = pr(t, QM, QM + 0.35, eout); label(c, '=', 470, 1170, 140, C.cream, 'Fraunces', 0.85); if (q > 0) label(c, '?', 470, 1050, 150 * (0.8 + 0.2 * q), C.gold, 'Fraunces', q);
  c.restore();
}
const PLW = 560, PLX = CX - PLW / 2 + 40, PLY = 520, Y52 = ws(18) - 0.15;
function scene3(c, t) { // HIS TEST: the real 1751 plate; Fig. 9, a man on an insulated stand in a sentry box; "1752 · FRANCE" as French experimenters try it
  c.drawImage(PAGE.plate, 0, 0);
  const z = lerp(1, 1.06, pr(t, T.push[1], T.whip[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  photo(c, PLC, PLX, PLY, PLW, -0.02, 1); tape(c, PLX + 90, PLY - 6, 160, -0.3); tape(c, PLX + PLW - 80, PLY + PLW * 1200 / 820 + 6, 160, -0.25);
  label(c, 'his 1751 book', PLX + PLW / 2, PLY + PLW * 1200 / 820 + 70, 38, C.ink, 'InterB', 0.85);
  c.restore();
  // a gold ring around Fig. 9 (the sentry box) and a gold rod rising from it (his proposal: an iron rod 20 or 30 feet up, pointed very sharp)
  const ph = PLW * 1200 / 820, fx = PLX + PLW * SBOX[0], fy = PLY + ph * SBOX[1], fr = PLW * SBOX[2], ring = pr(t, ws(17) - 0.1, ws(17) + 0.35, eout);
  if (ring > 0) { c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000); c.strokeStyle = C.goldDeep; c.lineWidth = 7; c.beginPath(); c.arc(fx, fy, fr, -1.4, -1.4 + 6.283 * ring); c.stroke(); c.restore(); }
  stamp(c, ['1752', 'FRANCE'], 770, 1430, pr(t, Y52, Y52 + 0.25, eout), -0.08, C.goldDeep, 'rgba(255,253,246,0.92)');
}
const SPK = ws(28) - 0.15, M52 = [CX + 120, 560, 1440];
function scene4(c, t) { // MARLY, 1752: a tall iron rod on an insulated stand under the storm; a man brings a wire close; sparks jump
  c.drawImage(BG.s, 0, 0); const z = lerp(1.04, 1, pr(t, T.whip[1], T.turn[0], lin)); c.save(); c.translate(CX, 1100); c.scale(z, z); c.translate(-CX, -1100);
  const fl = t > SPK ? (Math.sin((t - SPK) * 33) > 0 ? 1 : 0.35) * (1 - pr(t, SPK + 1.1, SPK + 1.5)) : 0;
  clouds(c, t, 520, 1, 0.3 * fl); rain(c, t, 0.6, 520);
  ground(c, 1500, 1, 0);
  const [rx, rTop, rBot] = M52; // the rod: an iron bar, pointed, standing on a wooden base insulated by glass bottles
  c.save(); c.strokeStyle = '#59626A'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(rx, rTop); c.lineTo(rx, rBot); c.stroke();
  c.fillStyle = '#E3B34A'; c.beginPath(); c.moveTo(rx - 5, rTop + 6); c.lineTo(rx, rTop - 26); c.lineTo(rx + 5, rTop + 6); c.fill();
  c.fillStyle = 'rgba(170,220,210,0.55)'; [-40, 40].forEach((dx) => { rr(c, rx + dx - 16, rBot, 32, 56, 8); c.fill(); }); c.fillStyle = '#5A3C22'; c.fillRect(rx - 70, rBot - 6, 140, 14); c.fillRect(rx - 70, rBot + 54, 140, 14); c.restore();
  // the man (silhouette) with a brass wire on an insulating handle
  c.save(); c.fillStyle = '#0B1512'; c.translate(rx - 230, 1500); c.beginPath(); c.arc(0, -330, 30, 0, 6.283); c.fill(); rr(c, -38, -298, 76, 170, 20); c.fill(); c.fillRect(-32, -140, 26, 140); c.fillRect(6, -140, 26, 140);
  c.strokeStyle = '#0B1512'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(20, -270); c.lineTo(110, -230); c.stroke(); c.strokeStyle = '#E3B34A'; c.lineWidth = 6; c.beginPath(); c.moveTo(110, -230); c.lineTo(200, -235); c.stroke(); c.restore();
  const gx = rx - 30, gy = 1265; if (fl > 0) { bolt(c, gx - 6, gy, rx - 4, gy - 4, 90 + Math.floor(t * 25), fl, 0.4); glowDot(c, rx - 4, gy - 4, fl, 50, [190, 215, 255]); }
  c.restore();
  pill(c, 'SPARKS', 330, 1050, 52, pr(t, SPK + 0.15, SPK + 0.45, eout));
}
const PT = ws(38) - 0.15, ABV = ws(40) - 0.15, DWN = ws(43) - 0.15, MST = ws(45) - 0.1, DG = { hx: 470, gy: 1220, rx: 650 };
function scene5(c, t) { // HE PUBLISHED HOW (Poor Richard, 1753): a dimensioned diagram — a pointed rod 6-8 ft above the roof, 3-4 ft down in moist ground
  c.drawImage(PAGE.lesson, 0, 0);
  const z = lerp(1, 1.04, pr(t, T.turn[1], T.push2[0], lin)); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
  const s = 0.95, roofTop = DG.gy - 330 * s, top = roofTop - 150, bot = DG.gy + 150;
  c.save(); c.strokeStyle = C.ink; c.lineWidth = 4; c.lineJoin = 'round'; c.translate(DG.hx, DG.gy); c.scale(s, s); c.strokeRect(-150, -210, 300, 210); c.beginPath(); c.moveTo(-172, -205); c.lineTo(0, -330); c.lineTo(172, -205); c.stroke(); c.strokeRect(60, -330, 36, 80); c.strokeRect(-25, -90, 50, 90); c.restore();
  c.save(); c.fillStyle = 'rgba(80,120,140,0.16)'; c.fillRect(140, DG.gy, 720, 230); c.strokeStyle = 'rgba(18,59,49,0.5)'; c.lineWidth = 2; for (let x = 150; x < 860; x += 22) { c.beginPath(); c.moveTo(x, DG.gy + 8); c.lineTo(x - 14, DG.gy + 30); c.stroke(); } c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(140, DG.gy); c.lineTo(860, DG.gy); c.stroke(); c.restore();
  const up = pr(t, PT - 0.3, ABV + 0.3, eio), dn = pr(t, DWN, DWN + 0.6, eio);
  const yA = lerp(DG.gy, top, up), yB = lerp(DG.gy, bot, dn);
  c.save(); c.strokeStyle = '#4A535A'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(DG.rx, yA + 30); c.lineTo(DG.rx, Math.max(yB, DG.gy)); c.stroke(); c.restore();
  if (up > 0.95) { c.save(); c.strokeStyle = C.goldDeep; c.lineWidth = 5; c.beginPath(); c.moveTo(DG.rx, top + 32); c.lineTo(DG.rx, top - 6); c.stroke(); c.restore(); glowDot(c, DG.rx, top - 6, 0.6 * pr(t, PT, PT + 0.3), 30); }
  for (let k = 0; k < 4; k++) { const yy = DG.gy - 40 - k * 60; if (yy > yA + 30) { c.fillStyle = C.ink; c.fillRect(DG.rx - 9, yy, 18, 6); } }
  const dim = (y0, y1, text, a) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = C.goldDeep; c.lineWidth = 4; const x = DG.rx + 70; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.moveTo(x - 14, y0); c.lineTo(x + 14, y0); c.moveTo(x - 14, y1); c.lineTo(x + 14, y1); c.stroke(); c.restore(); label(c, text, x + 120, (y0 + y1) / 2 + 16, 50, C.goldDeep, 'InterX', a); };
  dim(top, roofTop, '6–8 ft', pr(t, ABV + 0.1, ABV + 0.4, eout)); dim(DG.gy, bot, '3–4 ft', pr(t, MST, MST + 0.3, eout));
  label(c, 'pointed', DG.rx - 150, top + 10, 40, C.ink, 'InterB', pr(t, PT, PT + 0.3, eout)); label(c, 'moist ground', DG.rx - 230, DG.gy + 120, 40, C.ink, 'InterB', pr(t, MST, MST + 0.3, eout));
  c.restore();
  label(c, 'Poor Richard Improved, 1753', CX, 1520, 36, 'rgba(18,59,49,0.8)', 'InterB', pr(t, T.turn[1], T.turn[1] + 0.4));
  stamp(c, ['1753', 'PRINTED'], 805, 640, pr(t, ws(35) - 0.15, ws(35) + 0.1, eout), 0.06, C.goldDeep, 'rgba(255,253,246,0.92)');
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 820, 1590, 180, 0.25, 1);
}
const HIT = sStart(47) - 0.05, FLOW = [ws(48) - 0.1, ws(50) + 0.2], EARTH = [ws(51) - 0.1, ws(53) + 0.5], SAFE = ws(55) - 0.1, H5 = { hx: 470, gy: 1330, rx: 650, s: 1.25 };
function scene6(c, t) { // LIGHTNING FOLLOWS THE METAL INTO THE EARTH, NOT THE HOUSE: closer, with depth; the strike, the gold path down the rod, rings in the ground
  c.drawImage(BG.s, 0, 0); const z = lerp(1, 1.06, pr(t, T.push2[1], T.slide[0], lin)); c.save(); c.translate(CX, 1200); c.scale(z, z); c.translate(-CX, -1200);
  const st = t > HIT ? 1 - pr(t, HIT + 0.5, HIT + 1.6) : 0, flash = t > HIT ? 1 - pr(t, HIT, HIT + 0.35) : 0;
  clouds(c, t * 1.3, 500, 1, flash * 0.7); rain(c, t, 0.8, 500);
  c.save(); c.globalAlpha = 0.5; house(c, 920, 1180, 0.45, 0.8); house(c, 140, 1200, 0.5, 0.6); c.restore(); // houses farther back (depth)
  ground(c, H5.gy, 1, 1);
  house(c, H5.hx, H5.gy, H5.s, 1);
  const tip = H5.gy - H5.s * 330 - 120, flow = pr(t, FLOW[0], FLOW[1], eio);
  rod(c, H5.rx, tip, H5.gy, H5.gy + 170, 1.3, Math.max(st, flow > 0 && flow < 1 ? 1 : 0.35 * flow), Math.max(flow, t > HIT ? 0.05 : 0));
  bolt(c, 380, 520, H5.rx, tip, 41, st, 1.25, pr(t, HIT, HIT + 0.08, lin));
  if (flash > 0) { c.fillStyle = `rgba(220,235,255,${0.25 * flash})`; c.fillRect(0, 0, W, H); }
  earthGlow(c, H5.rx, H5.gy + 170, pr(t, EARTH[0], EARTH[1], lin), 1);
  c.restore();
  pill(c, 'SAFE', H5.hx, 1440, 56, pr(t, SAFE, SAFE + 0.3, eout), C.gold);
}
const STOP = ws(61) - 0.15, PATH = ws(64) - 0.15, CARD7 = ws(68) + 0.05, L7 = { hx: CX, gy: 1180, s: 1.0 };
function scene7(c, t) { // LESSON: give it a safe path — rain runs into the gutter and downpipe; lightning runs down the rod (Kinnersley's 1761 comparison, unvoiced)
  c.drawImage(PAGE.lesson, 0, 0);
  const sp = pr(t, STOP, STOP + 0.35, eout), pa = pr(t, PATH, PATH + 0.9, eio);
  // a storm cloud over a house (ink)
  c.save(); c.fillStyle = 'rgba(18,59,49,0.85)'; [[-110, 0, 70], [-30, -30, 90], [70, -10, 80], [140, 10, 60]].forEach(([dx, dy, r]) => { c.beginPath(); c.arc(CX + dx, 640 + dy, r * (0.9 + 0.1 * sp), 0, 6.283); c.fill(); }); c.restore();
  c.save(); c.strokeStyle = 'rgba(18,59,49,0.5)'; c.lineWidth = 3; for (let i = 0; i < 14; i++) { const x = 380 + i * 18, y = 720 + ((t * 300 + i * 37) % 160); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 22); c.stroke(); } c.restore();
  c.save(); c.translate(L7.hx, L7.gy); c.strokeStyle = C.ink; c.lineWidth = 4; c.lineJoin = 'round'; c.fillStyle = '#FFFBF0'; c.fillRect(-150, -210, 300, 210); c.strokeRect(-150, -210, 300, 210); c.beginPath(); c.moveTo(-172, -205); c.lineTo(0, -330); c.lineTo(172, -205); c.closePath(); c.fill(); c.stroke(); c.strokeRect(-25, -90, 50, 90); c.restore();
  c.save(); c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(150, L7.gy); c.lineTo(850, L7.gy); c.stroke(); c.restore();
  // left: gutter and downpipe (blue path); right: rod (gold path)
  const gutX = L7.hx - 172, rodX = L7.hx + 190, roofY = L7.gy - 205;
  c.save(); c.strokeStyle = C.ink; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(gutX + 40, roofY + 6); c.lineTo(gutX - 10, roofY + 6); c.lineTo(gutX - 10, L7.gy + 10); c.lineTo(gutX - 60, L7.gy + 10); c.stroke(); c.beginPath(); c.moveTo(rodX, L7.gy - 400); c.lineTo(rodX, L7.gy + 90); c.stroke(); c.restore();
  if (pa > 0) { c.save(); c.lineCap = 'round'; c.lineWidth = 12; c.strokeStyle = 'rgba(70,140,190,0.85)'; const wl = pa * (660); c.setLineDash([wl, 2000]); c.beginPath(); c.moveTo(gutX + 40, roofY + 6); c.lineTo(gutX - 10, roofY + 6); c.lineTo(gutX - 10, L7.gy + 10); c.lineTo(gutX - 60, L7.gy + 10); c.stroke();
    c.strokeStyle = 'rgba(241,180,68,0.95)'; c.setLineDash([pa * 490, 2000]); c.beginPath(); c.moveTo(rodX, L7.gy - 400); c.lineTo(rodX, L7.gy + 90); c.stroke(); c.restore();
    if (pa > 0.6) { bolt(c, rodX - 120, 600, rodX, L7.gy - 400, 61, (1 - pr(t, PATH + 0.9, PATH + 1.5)) * 0.9, 0.7); } }
  label(c, 'rain', gutX - 40, L7.gy + 80, 40, 'rgba(70,140,190,1)', 'InterB', pa); label(c, 'lightning', rodX, L7.gy + 150, 40, C.goldDeep, 'InterB', pa);
  const cd = pr(t, CARD7, CARD7 + 0.3, eout);
  if (cd > 0) { c.save(); c.globalAlpha = cd; c.translate(CX, 1470); c.scale(0.9 + 0.1 * cd, 0.9 + 0.1 * cd); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.ink; rr(c, -320, -58, 640, 104, 20); c.fill();
    c.shadowColor = 'rgba(0,0,0,0)'; c.fillStyle = C.gold; c.font = '800 56px InterX'; c.textAlign = 'center'; c.fillText('give it a safe path', 0, 14); c.restore(); }
  tape(c, 210, 520, 180, -0.3, 1); tape(c, 820, 1590, 180, 0.25, 1);
}
function fitLabel(c, text, x, y, maxSize, maxW, col, a = 1) { c.save(); c.font = `800 ${maxSize}px InterX`; const w = c.measureText(text).width; c.restore(); const sz = Math.min(maxSize, Math.floor(maxSize * maxW / w)); label(c, text, x, y, sz, col, 'InterX', a); return sz; }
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
  if (t < T.cut) return scene1(c, t);
  if (t < T.push[0]) return scene2(c, t);
  if (t < T.push[1]) return push(scene2, scene3, T.push[0], T.push[1]);
  if (t < T.whip[0]) return scene3(c, t);
  if (t < T.whip[1]) return whip(scene3, scene4, T.whip[0], T.whip[1]);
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
  const cues = { T, restrike: RESTRIKE, sweep: ws(6) - 0.1, giant: GIANT, spark: SPARK, qm: QM, ring: ws(17) - 0.1, y52: Y52, sparks52: SPK, pointed: PT, above: ABV, down: DWN, moist: MST, printed: ws(35) - 0.15,
    hit: HIT, flow: FLOW, earth: EARTH, safe: SAFE, stop: STOP, path: PATH, card: CARD7 };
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
  for (const tt of arg('--times', '0,1.2,2.6,4.6,5.6,7.4,9,10.3,11.6,12.8,14.4,16.2,17.4,18.4,19.2,20,21,21.8,23,24.4,25.6,28').split(',').map(Number)) { const t0 = Date.now(); drawFrame(tt); writeFileSync(path.join(dir, `t${tt.toFixed(2).padStart(5, '0')}.png`), canvas.toBuffer('image/png')); console.log(tt, Date.now() - t0, 'ms'); }
} else {
  const out = path.resolve(ROOT, arg('--out', 'build/video.mp4')); mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) { drawFrame(f / FPS); if (!ff.stdin.write(Buffer.from(ctx.getImageData(0, 0, W, H).data.buffer))) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('wrote', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
