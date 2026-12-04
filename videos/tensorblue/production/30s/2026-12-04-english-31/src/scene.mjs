// Tensorblue 30s english-31 · episode 01 — "Blur first?" (how a photo app shows a blurry preview before the photo:
// the post arrives with a BlurHash, a ~28-character string that encodes a few cosine "colour waves" of the photo; the
// app decodes it into a blur at once and fades the real photo in when it has downloaded)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// Every photo is our own procedural drawing (demo/photos.mjs). Every hash, size and blur comes from
// demo/out/blurhash-test.json (official npm `blurhash` 2.0.5); the per-wave tiles use demo/bh.mjs, which the test asserts
// equals the official decoder pixel for pixel. Mastodon's hash is the documented MediaAttachment example.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { decode } from 'blurhash';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, lightPool } from './toy3d.mjs';
import { makePhoto } from './demo/photos.mjs';
import { parse, decodeOwn, linearTosRGB } from './demo/bh.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
GlobalFonts.registerFromPath(path.resolve(HERE, '../../../../assets/fonts/jetbrains-mono/JetBrainsMono-Bold.ttf'), 'JBM');
const TIMING = JSON.parse(fs.readFileSync(path.resolve(HERE, '../audio/voice-timing.json'), 'utf8'));
const LINE = Object.fromEntries(TIMING.lines.map((l) => [l.id, l]));
function VW(id, word, n = 1) {
  let k = 0;
  for (const w of LINE[id].words) if (w.w.toLowerCase().replace(/[^a-z0-9'-]/g, '') === word) { k++; if (k === n) return w.t0; }
  throw new Error(`cue word not found: ${id}/${word}`);
}
const VL = (id) => LINE[id];

// ---- the real test ------------------------------------------------------------------------------------
const DEMO = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/blurhash-test.json'), 'utf8'));
const NAMES = ['lake', 'city', 'beach'];
for (const n of NAMES) { const p = DEMO.photos[n]; if (p.blurhash_length !== 28 || p.blurhash_bytes !== 28 || !p.own_decode_equals_official) throw new Error(`demo changed: ${n}`); }
const LAKE = DEMO.photos.lake;
if (DEMO.components[0] !== 4 || DEMO.components[1] !== 3 || LAKE.jpeg_bytes <= 200000 || LAKE.jpeg_bytes >= 300000) throw new Error('lake test changed (narration says "over two hundred kilobytes")');
const MASTO = DEMO.mastodon_example;
if (MASTO.hash !== 'UFBWY:8_0Jxv4mx]t8t64.%M-:IUWGWAt6M}' || !MASTO.own_decode_equals_official) throw new Error('mastodon example changed');
const LP = parse(LAKE.blurhash);
if (LP.comps.length !== 12) throw new Error('expected 12 components');
// the 28 characters, grouped as the format documents them: 1 size digit + 1 max-AC digit, 4 average-colour digits, 11 x 2 AC digits
const GROUPS = [LAKE.blurhash.slice(0, 2), ...LP.comps.map((c) => c.chars)];
if (GROUPS.join('') !== LAKE.blurhash) throw new Error('hash grouping');
const fmt = (n) => Number(n).toLocaleString('en-US');
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', deep: '#050816', blue: '#3B82F6', blueDeep: '#2757A6', logo: '#0A6CFF', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E', paper: '#F4F7FC' };
const T = {
  blur1: VW('L1', 'blur'), showed: VW('L1', 'showed'), before: VW('L1', 'before'), photo1: VW('L1', 'photo'), how: VW('L1', 'how'),
  post: VW('L2', 'post'), tiny: VW('L2', 'tiny'), code: VW('L2', 'code'), called: VW('L2', 'called'), blurhash: VW('L2', 'blurhash'),
  shrinks: VW('L3', 'shrinks'), few: VW('L3', 'few'), waves: VW('L3', 'waves'),
  twenty8: VW('L4', 'twenty-eight'), characters: VW('L4', 'characters'), text4: VW('L4', 'text'),
  app: VW('L5', 'app'), paints: VW('L5', 'paints'), first5: VW('L5', 'first'), fades: VW('L5', 'fades'), photo5: VW('L5', 'photo'),
  test: VW('L6', 'test'), photo6: VW('L6', 'photo'), kilobytes: VW('L6', 'kilobytes'), its: VW('L6', 'its'), blur6: VW('L6', 'blur'), bytes: VW('L6', 'bytes'),
  mastodon: VW('L7', "mastodon's"), api: VW('L7', 'api'), images: VW('L7', 'images'),
  building: VW('L8', 'building'), send: VW('L8B', 'send'), post8: VW('L8B', 'post'), photo8: VW('L8B', 'photo'), later: VW('L8B', 'later'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, VL('L8').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, code: 1, waves: 2, chars: 3, paint: 4, proof: 5, api: 6, payoff: 7, cta: 8 };
export const CUES = { ...T, scenes: SHOTS, ctaAt: CTA_AT };
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++; return i; };
const wShot = (t) => Math.min(shotAt(t), SH.payoff);

// ================================= textures =================================
const TEXC = new Map();
function cached(key, w, h, draw) {
  if (TEXC.has(key)) return TEXC.get(key);
  const cv = createCanvas(w, h), g = cv.getContext('2d');
  const ft = g.fillText.bind(g);                                         // every texture line must fit its face
  g.fillText = (str, x, y) => { const m = g.measureText(str), a = g.textAlign; const x0 = a === 'center' ? x - m.width / 2 : a === 'right' ? x - m.width : x;
    if (x0 < 6 || x0 + m.width > w - 6) throw new Error(`texture text overflows ${key}: "${str}"`); ft(str, x, y); };
  draw(g, w, h); TEXC.set(key, cv); return cv;
}
const labelTex = (str, bg, fg, w = 900, h = 220, size = 110, font = 'IDXB') => cached(`lab|${str}|${bg}|${fg}|${w}x${h}|${size}|${font}`, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `${size}px ${font}`; g.textAlign = 'center'; g.fillText(str, w / 2, h / 2 + size * 0.36);
});
const PW = 540, PH = 675;                                                // photo textures (4:5)
const PHOTO = Object.fromEntries(NAMES.map((n) => { const cv = createCanvas(PW, PH), g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(makePhoto(n), 0, 0, PW, PH); return [n, cv]; }));
function upscale(px, w, h, W2 = PW, H2 = PH) {                         // decode small, let the UI scale it up (as the README describes)
  const s = createCanvas(w, h), sg = s.getContext('2d'), id = sg.createImageData(w, h); id.data.set(px); sg.putImageData(id, 0, 0);
  const cv = createCanvas(W2, H2), g = cv.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, W2, H2); return cv;
}
const BLUR = Object.fromEntries(NAMES.map((n) => [n, upscale(decode(DEMO.photos[n].blurhash, 32, 40), 32, 40)]));       // the official decoder
const MASTO_BLUR = upscale(decode(MASTO.hash, 32, 24), 32, 24, 640, 480);
// partial sums for the "paint" shot: the average colour, then each wave added in turn (our decoder = official, asserted by the test)
const PARTIAL = LP.comps.map((_, k) => upscale(decodeOwn(LAKE.blurhash, 32, 40, [...Array(k + 1).keys()]), 32, 40));
// one tile per wave: the average colour plus that one component (amplified so its shape shows)
const WAVE = LP.comps.map((c, k) => {
  const px = new Uint8ClampedArray(32 * 40 * 4), dc = LP.comps[0].rgb, gain = k === 0 ? 0 : 4.5;
  for (let y = 0; y < 40; y++) for (let x = 0; x < 32; x++) {
    const f = Math.cos(Math.PI * x * c.i / 32) * Math.cos(Math.PI * y * c.j / 40), o = 4 * (x + y * 32);
    for (let ch = 0; ch < 3; ch++) px[o + ch] = linearTosRGB(dc[ch] + gain * c.rgb[ch] * f);
    px[o + 3] = 255;
  }
  return upscale(px, 32, 40, 320, 400);
});
// the hook tile: blur on the left of the seam, the sharp photo on the right (s = blurred fraction from the left)
const HERO = createCanvas(PW, PH), HG = HERO.getContext('2d');
function heroTex(name, s) {
  HG.drawImage(BLUR[name], 0, 0);
  const x = Math.round(s * PW);
  if (x < PW) { HG.save(); HG.beginPath(); HG.rect(x, 0, PW - x, PH); HG.clip(); HG.drawImage(PHOTO[name], 0, 0); HG.restore(); }
  if (x > 0 && x < PW) { const g = HG.createLinearGradient(x - 18, 0, x + 18, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); HG.fillStyle = g; HG.fillRect(x - 18, 0, 36, PH); }
  return HERO;
}
// a feed image slot: blur with the photo faded in on top (k = photo opacity); one canvas per slot
const SLOT = {};
function slotTex(id, name, k, base = null) {
  const cv = SLOT[id] || (SLOT[id] = createCanvas(PW, PH)), g = cv.getContext('2d');
  g.globalAlpha = 1; g.drawImage(base || BLUR[name], 0, 0);
  if (k > 0.001) { g.globalAlpha = clamp(k); g.drawImage(PHOTO[name], 0, 0); g.globalAlpha = 1; }
  return cv;
}
// a post card around the image: header with a plain avatar dot and the file name (no app branding)
const postTex = (name) => cached(`post|${name}`, 600, 820, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h);
  g.fillStyle = K.blue; g.beginPath(); g.arc(62, 62, 34, 0, Math.PI * 2); g.fill();
  g.fillStyle = K.ink; g.font = '44px IDXB'; g.textAlign = 'left'; g.fillText(`${name}.jpg`, 116, 78);
  g.fillStyle = '#E3E9F3'; g.fillRect(24, 124, w - 48, h - 148);
});
const POST_W = 1.2, POST_H = 1.64, IMG_W = 1.104, IMG_H = 1.38, IMG_DY = -0.1;   // image area inside the post texture
// a JSON slip (receipt paper, mono): lines of [key, value]; `hl` highlights one line in blue
// a JSON slip (receipt paper, mono). lines: [key, value] on one line, or [key, value, true] = value on its own line below.
// `hl` highlights one entry in blue. Returns { tex, aspect }.
function slipTex(key, lines, hl = -1, w = 1340, size = 68) {
  const LH = size * 1.42, rows = lines.reduce((n, l) => n + (l[2] ? 2 : 1), 0), h = Math.round(40 + (rows + 2) * LH);
  const tex = cached(`slip|${key}|${hl}`, w, h, (g, W2, H2) => {
    g.fillStyle = K.paper; g.fillRect(0, 0, W2, H2); g.font = `${size}px JBM`; g.textAlign = 'left';
    let y = 20 + LH * 0.8; g.fillStyle = K.grayDark; g.fillText('{', 36, y);
    lines.forEach(([k, v, own], i) => {
      const y0 = y + LH;
      if (i === hl) { g.fillStyle = 'rgba(59,130,246,0.16)'; g.fillRect(20, y0 - LH * 0.78, W2 - 40, LH * (own ? 2 : 1) + 4); }
      g.fillStyle = K.blueDeep; g.fillText(`"${k}":`, 76, y0);
      g.fillStyle = i === hl ? K.blue : K.ink;
      if (own) { y = y0 + LH; g.fillText(`"${v}"`, 76, y); } else { y = y0; g.fillText(`"${v}"`, 76 + g.measureText(`"${k}": `).width, y0); }
    });
    g.fillStyle = K.grayDark; g.fillText('}', 36, y + LH);
  });
  return { tex, aspect: h / w };
}
const charTex = (s, hi = false) => cached(`ch|${s}|${hi}`, 120 * s.length + 60, 220, (g, w, h) => {
  g.fillStyle = hi ? K.blue : K.paper; g.fillRect(0, 0, w, h); g.fillStyle = hi ? K.white : K.ink; g.font = '150px JBM'; g.textAlign = 'center';
  [...s].forEach((c, i) => g.fillText(c, 30 + 60 + i * 120, 165));
});
// the JPEG's real first bytes as receipt rows (8 bytes per row), scrolled by `off` rows
const HEXROWS = LAKE.jpeg_head_hex.match(/.{16}/g).map((r) => r.match(/../g).join(' '));
const RECEIPT = createCanvas(700, 1400), RG = RECEIPT.getContext('2d');
function receiptTex(off) {
  RG.fillStyle = K.paper; RG.fillRect(0, 0, 700, 1400); RG.font = '46px JBM'; RG.textAlign = 'left'; RG.fillStyle = '#2A3550';
  const rowH = 64, first = Math.floor(off), frac = off - first;
  for (let r = -1; r < 1400 / rowH + 1; r++) { const idx = (first + r + HEXROWS.length * 10) % HEXROWS.length; RG.fillText(HEXROWS[idx], 40, (r + 1 - frac) * rowH + 30); }
  return RECEIPT;
}
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});

// ================================= world helpers =================================
function paint(ctx, cam, L) { for (const d of L) if (d.base) d.f(ctx); const R = L.filter((d) => !d.base); R.sort((a, b) => project(cam, b.p).z - project(cam, a.p).z); for (const d of R) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, texW, texH } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - p[1] / 3.4));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.08, 3), depth, color, side, tex, texW: texW || w, texH: texH || h, gloss, alpha, edge, edgeW }); } });
}
// a post: card + its image slab just in front; `img` is the image texture
function post(L, cam, p, name, img, o = {}) {
  const { scale = 1, yaw = 0, pitch = 0, glow = 0, edge = null } = o;
  if (scale <= 0.01) return;
  box(L, cam, p, { w: POST_W, h: POST_H, depth: 0.08, tex: postTex(name), color: K.white, side: K.gray, scale, yaw, pitch, shadowK: 0.45, gloss: 0.2 });
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const ip = [p[0] + IMG_DY * 0 + sy * 0.05 * scale, p[1] + IMG_DY * scale, p[2] + cy * 0.05 * scale];
  box(L, cam, ip, { w: IMG_W, h: IMG_H, depth: 0.02, tex: img, color: '#22304A', side: '#22304A', scale, yaw, pitch, shadowK: 0, gloss: 0.12, sortP: [ip[0], ip[1], ip[2] + 0.02], edge, edgeW: 5 });
  if (glow > 0.01) L.push({ p: [p[0], 0.01, p[2]], base: true, f: (ctx) => lightPool(ctx, cam, [p[0], 0.01, p[2] + 0.3], 1.0 * scale, '59,130,246', 0.32 * glow) });
}

// ================================= shots =================================
// 1 hook: one big half-sharp photo tile. Frame 0 = the thumbnail. The tile rewinds to all-blur ("the blur showed up"),
//   then the photo sweeps in over it ("before the photo").
const HERO_P = [0.05, 0.98, 0.15];
function seamAt(t) {
  if (t < 0.25) return 0.5;
  const rew = ease(ev(t, 0.25, Math.max(0.3, T.before - 0.35)));          // back to all blur
  const fill = ease(ev(t, T.photo1 - 0.25, 0.7));                          // the photo sweeps in from the right
  return clamp(lerp(0.5, 1, rew) * (1 - fill));
}
function buildHook(L, cam, t) {
  if (HOOK_VARIANT === 'B') {                                            // candidate B: a flat feed of three posts, mid-load
    const st = [['city', 0], ['lake', 0.5], ['beach', 1]];
    st.forEach(([n, s], k) => { const tex = createCanvas(PW, PH), g = tex.getContext('2d'); g.drawImage(BLUR[n], 0, 0); const x = Math.round(s * PW); g.save(); g.beginPath(); g.rect(x, 0, PW - x, PH); g.clip(); g.drawImage(PHOTO[n], 0, 0); g.restore();
      post(L, cam, [-1.32 + k * 1.32, 0.95, 0.2], n, tex, { scale: 1 }); });
    return;
  }
  const s = seamAt(t), pulse = ev(t, T.how - 0.05, 0.08) * (1 - ev(t, T.how + 0.05, 0.3));
  box(L, cam, HERO_P, { w: 1.76, h: 2.2, depth: 0.12, tex: heroTex('lake', s), color: '#2A2350', side: '#3A2F5E', yaw: -0.3, pitch: -0.06, scale: 1 + 0.05 * pulse, shadowK: 0.6, gloss: 0.18, edge: 'rgba(216,227,245,0.55)', edgeW: 4 });
  L.push({ p: [0, 0.01, 0], base: true, f: (ctx) => lightPool(ctx, cam, [0.1, 0.01, 0.6], 1.6, '59,130,246', 0.3) });
}
// 2 code: the hero shrinks into a post whose image is still only the blur; a JSON slip slides out with the hash
const SLIP_LINES = [['image', 'lake.jpg'], ['blurhash', LAKE.blurhash, true]];
function buildCode(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.code] + 0.02, 0.45));
  post(L, cam, [-0.45, 1.25, -0.3], 'lake', slotTex('code', 'lake', 0), { scale: a * 1.1, yaw: 0.1 });
  const sk = ease(ev(t, T.tiny - 0.2, 0.5)), sl = slipTex('lake', SLIP_LINES, t >= T.blurhash - 0.08 ? 1 : -1);
  if (sk > 0.01) box(L, cam, [lerp(-0.45, 0.05, sk), lerp(1.0, 0.3, sk), 0.95], { w: 2.4, h: 2.4 * sl.aspect, depth: 0.03, tex: sl.tex, color: K.paper, side: K.gray, scale: lerp(0.3, 1, sk), yaw: -0.04, shadowK: 0.35, gloss: 0.15 });
  const tg = back(ev(t, T.blurhash - 0.05, 0.35));
  if (tg > 0) box(L, cam, [0.62, 1.86, 0.2], { w: 1.25, h: 0.27, depth: 0.05, tex: labelTex('BlurHash · by Wolt', K.blue, K.white, 1100, 230, 112), color: K.blue, side: K.blueDeep, scale: tg, shadowK: 0 });
}
// 3 waves: the photo shrinks and splits into its 12 real components (4 across x 3 down)
const WT = { w: 0.6, h: 0.75, dx: 0.7, dy: 0.84 };
const WAVE_P = (k) => { const c = LP.comps[k]; return [-1.5 * WT.dx + c.i * WT.dx, 1.88 - c.j * WT.dy, 0.1]; };
function buildWaves(L, cam, t) {
  const sh = ease(ev(t, T.shrinks - 0.1, 0.55));
  if (sh < 1) box(L, cam, [0, 1.0, 0.1], { w: 1.76, h: 2.2, depth: 0.1, tex: PHOTO.lake, color: '#2A2350', side: '#3A2F5E', scale: lerp(1, 0.35, sh), alpha: 1 - ev(t, T.shrinks + 0.3, 0.2), shadowK: 0.5, gloss: 0.15 });
  LP.comps.forEach((c, k) => {
    const kk = back(ev(t, T.shrinks + 0.25 + k * 0.045, 0.4)); if (kk <= 0.01) return;
    const p = WAVE_P(k), from = [0, 1.0, 0.1], q = mix3(from, p, easeOut(clamp(kk)));
    box(L, cam, q, { w: WT.w, h: WT.h, depth: 0.06, tex: WAVE[k], color: '#2A2350', side: '#3A2F5E', scale: kk, shadowK: 0.3, gloss: 0.2, edge: k === 0 ? 'rgba(255,255,255,0.8)' : 'rgba(216,227,245,0.35)', edgeW: k === 0 ? 4 : 2 });
  });
}
// 4 characters: each wave flips to show its real characters, then all 28 line up as the string
// two rows of 14 characters: [L6 EKHM 5T 0f ^g }d] and [bJ sp ad 01 -U ^Q NL]
const CW = 0.18, CGAP = 0.05, ROW_OF = (g) => (g < 6 ? 0 : 1);
const ROWS = [GROUPS.slice(0, 6), GROUPS.slice(6)];
if (ROWS[0].join('').length !== 14 || ROWS[1].join('').length !== 14) throw new Error('char rows');
const rowW = (r) => ROWS[r].join('').length * CW + (ROWS[r].length - 1) * CGAP;
function charPos(g) {
  const r = ROW_OF(g), list = ROWS[r], j = r === 0 ? g : g - 6;
  let x = -rowW(r) / 2; for (let k = 0; k < j; k++) x += list[k].length * CW + CGAP;
  return [x + list[j].length * CW / 2, r === 0 ? 1.45 : 1.08, 0.6];
}
function buildChars(L, cam, t) {
  GROUPS.forEach((s, g) => {
    const flip = ease(ev(t, SHOTS[SH.chars] + 0.08 + g * 0.05, 0.4)), line = ease(ev(t, T.characters - 0.2 + g * 0.03, 0.5));
    const waveK = g === 0 ? null : g - 1, hi = g === 1;                // group 1 = the average-colour digits
    const p0 = waveK === null ? [-1.5 * WT.dx, 2.3, 0.1] : WAVE_P(waveK), p1 = charPos(g);
    if (waveK !== null && flip < 0.5) {                                  // the wave tile turns away...
      box(L, cam, p0, { w: WT.w, h: WT.h, depth: 0.06, tex: WAVE[waveK], color: '#2A2350', side: '#3A2F5E', yaw: flip * Math.PI, shadowK: 0.3, gloss: 0.2 });
      return;
    }
    const turn = waveK === null ? 1 : clamp((flip - 0.5) * 2);           // ...and its characters turn to face us, then fly to their row
    const big = lerp(1.7, 1, line), p = mix3(p0, p1, line);
    box(L, cam, p, { w: s.length * CW, h: 0.29, depth: 0.05, tex: charTex(s, hi), color: hi ? K.blue : K.paper, side: hi ? K.blueDeep : K.gray,
      yaw: (1 - turn) * -Math.PI / 2, scale: big * (waveK === null ? back(flip) : 1), shadowK: 0.25, gloss: 0.2 });
  });
  const cnt = back(ev(t, T.text4 - 0.15, 0.35));                        // once the rows have formed
  if (cnt > 0) box(L, cam, [0, 0.6, 0.7], { w: 1.1, h: 0.27, depth: 0.05, tex: labelTex(`${LAKE.blurhash_length} characters`, K.blue, K.white, 1100, 230, 112), color: K.blue, side: K.blueDeep, scale: cnt, shadowK: 0 });
}
// 5 paint: the string drops into a feed post; the blur builds up wave by wave (real partial sums), then the photo fades in
function buildPaint(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.paint] + 0.02, 0.45));
  const tk = ease(ev(t, T.app - 0.1, 0.5));
  if (tk < 1) box(L, cam, mix3([0, 2.0, 0.7], [0, 1.1, 0.5], tk), { w: 2.3, h: 0.24, depth: 0.04, tex: charTex(LAKE.blurhash), color: K.paper, side: K.gray, scale: 1 - 0.6 * tk, alpha: 1 - ev(t, T.app + 0.25, 0.2), shadowK: 0 });
  const nb = Math.round(clamp((t - (T.paints - 0.1)) / 0.7) * 11);       // waves added one by one
  const blurOn = t >= T.app + 0.25, photoK = ease(ev(t, T.fades - 0.05, 0.9));
  const empty = cached('empty', 8, 10, (g) => { g.fillStyle = '#E3E9F3'; g.fillRect(0, 0, 8, 10); });
  const img = !blurOn ? empty : slotTex('paint', 'lake', photoK, PARTIAL[nb]);
  post(L, cam, [0, 1.0, 0.25], 'lake', img, { scale: a * 1.38, glow: blurOn ? 1 : 0, edge: photoK > 0.98 ? 'rgba(5,223,114,0.9)' : null });
  const ck = back(ev(t, T.photo5 + 0.25, 0.3));
  if (ck > 0) box(L, cam, [0.72, 2.0, 0.5], { w: 0.3, h: 0.3, depth: 0.06, tex: tickTex, color: K.green, side: K.greenDeep, scale: ck, shadowK: 0 });
}
// 6 proof: the JPEG prints as an endless receipt of its real bytes; the BlurHash is a one-line ticket
function buildProof(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.proof] + 0.02, 0.45)), t0 = SHOTS[SH.proof];
  box(L, cam, [-0.55, 1.86, 0], { w: 1.55, h: 0.36, depth: 0.55, color: '#1A2740', side: '#111C30', scale: a, shadowK: 0.3, gloss: 0.2, edge: 'rgba(216,227,245,0.35)' });
  const pr = ease(ev(t, t0 + 0.3, 0.6)), off = Math.max(0, t - t0 - 0.3) * 9;
  if (pr > 0.01) {
    const len = 2.5 * pr;
    box(L, cam, [-0.55, 1.68 - len / 2, 0.36], { w: 1.3, h: len, depth: 0.012, tex: receiptTex(off), texH: len, color: K.paper, side: K.gray, scale: 1, shadowK: 0, gloss: 0.1, pts: rrectPts(1.0, len, 0.01, 1) });
  }
  const bk = ease(ev(t, T.kilobytes - 0.3, 0.5));
  if (bk > 0) box(L, cam, [-0.55, 2.2, 0.3], { w: 1.4, h: 0.3, depth: 0.05, tex: labelTex(`lake.jpg · ${fmt(LAKE.jpeg_bytes)} bytes`, K.surface, K.pale, 1300, 230, 92), color: K.surface, side: K.surface2, scale: back(bk), shadowK: 0 });
  const tk = back(ev(t, T.blur6 - 0.1, 0.4));
  if (tk > 0) box(L, cam, [0.66, 1.0, 0.55], { w: 1.3, h: 0.16, depth: 0.03, tex: charTex(LAKE.blurhash), color: K.paper, side: K.gray, scale: tk, yaw: -0.12, shadowK: 0.3, gloss: 0.2, edge: 'rgba(5,223,114,0.9)', edgeW: 3 });
  const bb = back(ev(t, T.bytes - 0.25, 0.35));
  if (bb > 0) box(L, cam, [0.66, 1.34, 0.55], { w: 0.92, h: 0.3, depth: 0.05, tex: labelTex(`${LAKE.blurhash_bytes} bytes`, K.green, K.ink, 900, 230, 130), color: K.green, side: K.greenDeep, scale: bb, shadowK: 0 });
}
// 7 api: Mastodon's documented MediaAttachment example and the blur its hash decodes to (official decoder)
const API_LINES = [['type', 'image'], ['url', '…/57859aede991da25.jpeg'], ['blurhash', MASTO.hash, true]];
function buildApi(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.api] + 0.02, 0.45));
  const sl = slipTex('masto', API_LINES, t >= T.api - 0.1 ? 2 : -1, 1460, 58);
  box(L, cam, [0, 1.62, 0.1], { w: 2.8, h: 2.8 * sl.aspect, depth: 0.03, tex: sl.tex, color: K.paper, side: K.gray, scale: a, shadowK: 0.3, gloss: 0.15 });
  const tg = back(ev(t, T.mastodon - 0.05, 0.35));
  if (tg > 0) box(L, cam, [-0.45, 2.34, 0.2], { w: 1.86, h: 0.25, depth: 0.05, tex: labelTex('Mastodon API · MediaAttachment', K.blue, K.white, 1860, 250, 100), color: K.blue, side: K.blueDeep, scale: tg, shadowK: 0 });
  const bk = back(ev(t, T.images - 0.25, 0.45));
  if (bk > 0) box(L, cam, [0.0, 0.42, 0.55], { w: 1.4, h: 1.05, depth: 0.06, tex: MASTO_BLUR, color: '#3A3A40', side: '#2A2A30', scale: bk, yaw: -0.1, shadowK: 0.45, gloss: 0.15, edge: 'rgba(216,227,245,0.5)', edgeW: 3 });
  const dk = back(ev(t, T.images + 0.1, 0.35));
  if (dk > 0) box(L, cam, [0.0, -0.3, 0.85], { w: 1.75, h: 0.25, depth: 0.04, tex: labelTex('its documented example, decoded', K.surface, K.pale, 1600, 230, 96), color: K.surface, side: K.surface2, scale: dk, shadowK: 0 });
}
// 8 payoff: a feed of three posts; each arrives with its blur at once, the photos follow one by one
function buildPayoff(L, cam, t) {
  const t0 = SHOTS[SH.payoff];
  NAMES.forEach((n, k) => {
    const arr = back(ev(t, t0 + 0.1 + k * 0.18, 0.45)); if (arr <= 0.01) return;
    const pk = ease(ev(t, T.photo8 - 0.1 + k * 0.32, 0.6));
    const x = -0.08 - 1.14 + k * 1.14, y = 1.0 + 0.5 * (1 - easeOut(clamp(arr))), z = k === 1 ? 0.3 : 0.05;
    post(L, cam, [x, y, z], n, slotTex(`pay${k}`, n, pk), { scale: arr * 0.86, yaw: (k - 1) * -0.16, glow: 1 - pk, edge: pk > 0.98 ? 'rgba(5,223,114,0.9)' : null });
  });
}

// ================================= cameras =================================
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k) });
const CAM = {
  hookA0: { eye: [-0.75, 0.8, 3.55], at: [0.05, 1.08, 0.0] }, hookA1: { eye: [-0.55, 0.92, 3.8], at: [0.05, 1.08, 0.0] },
  hookB0: { eye: [0.0, 1.3, 5.2], at: [0.0, 1.0, 0.2] }, hookB1: { eye: [0.0, 1.3, 5.0], at: [0.0, 1.0, 0.2] },
  code: { eye: [0.13, 1.35, 4.6], at: [0.13, 1.05, 0.2] },
  waves: { eye: [0.12, 1.35, 5.0], at: [0.12, 1.12, 0.1] },
  chars: { eye: [0.12, 1.35, 5.0], at: [0.12, 1.12, 0.1] },
  paint: { eye: [0.0, 1.3, 4.3], at: [0.0, 1.1, 0.2] },
  proof0: { eye: [0.17, 1.4, 4.6], at: [0.17, 1.15, 0.1] }, proof1: { eye: [0.27, 1.35, 4.4], at: [0.17, 1.12, 0.1] },   // composition left of the right-side controls
  api: { eye: [0.13, 1.3, 4.25], at: [0.13, 1.05, 0.2] },   // slip centred near x 500, hash line clear of the right-side controls
  pay0: { eye: [-0.08, 1.3, 4.95], at: [-0.08, 1.05, 0.2] }, pay1: { eye: [-0.08, 1.3, 4.75], at: [-0.08, 1.05, 0.2] },
};
const CAM_CY = 1250;                                                    // content sits in the lower stage, under the headline
function camAt(t) {
  const i = wShot(t); let c; const fov = 46;
  const h0 = HOOK_VARIANT === 'A' ? CAM.hookA0 : CAM.hookB0, h1 = HOOK_VARIANT === 'A' ? CAM.hookA1 : CAM.hookB1;
  if (i === SH.hook) c = mixCam(h0, h1, ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.code) c = mixCam(h1, CAM.code, ease(ev(t, SHOTS[i], 0.7)));
  else if (i === SH.waves) c = mixCam(CAM.code, CAM.waves, ease(ev(t, SHOTS[i], 0.7)));
  else if (i === SH.chars) c = CAM.chars;
  else if (i === SH.paint) c = mixCam(CAM.chars, CAM.paint, ease(ev(t, SHOTS[i], 0.7)));
  else if (i === SH.proof) c = mixCam(CAM.proof0, CAM.proof1, ease(ev(t, SHOTS[i], SHOTS[i + 1] - SHOTS[i])));
  else if (i === SH.api) c = CAM.api;
  else c = mixCam(CAM.pay0, CAM.pay1, ease(ev(t, SHOTS[i], CTA_AT - SHOTS[i])));
  return camera(c.eye, c.at, fov, 540, CAM_CY);
}
const FLOOR = { x: 0, y: -0.6, z: -2.5, w: 40, h: 0.6, d: 40, colors: { top: K.desk, front: K.surface2, left: K.surface2, right: K.surface2 }, color: K.surface2 };
function horizonFog(ctx, cam) {
  const far = project(cam, [cam.eye[0] + cam.f[0] * 18, 0, cam.eye[2] + cam.f[2] * 18]), mid = project(cam, [cam.eye[0] + cam.f[0] * 9, 0, cam.eye[2] + cam.f[2] * 9]);
  if (far.z < 0.2 || mid.z < 0.2) return;
  const g = ctx.createLinearGradient(0, far.y - 60, 0, mid.y); g.addColorStop(0, 'rgba(3,6,16,1)'); g.addColorStop(1, 'rgba(3,6,16,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, mid.y));
}
function world(ctx, t) {
  const i = wShot(t), cam = camAt(t);
  floor(ctx, cam, FLOOR, { at: [0, 0, 0], radius: 7, strength: 0.2 });
  horizonFog(ctx, cam);
  const L = [];
  if (i === SH.hook) buildHook(L, cam, t);
  else if (i === SH.code) buildCode(L, cam, t);
  else if (i === SH.waves) buildWaves(L, cam, t);
  else if (i === SH.chars) buildChars(L, cam, t);
  else if (i === SH.paint) buildPaint(L, cam, t);
  else if (i === SH.proof) buildProof(L, cam, t);
  else if (i === SH.api) buildApi(L, cam, t);
  else buildPayoff(L, cam, t);
  paint(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
const HOOK_MAXW = 800;
function headlines(ctx, t) {
  if (t < SHOTS[SH.code] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.code] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit('BLUR', 190), fit('FIRST?', 190));
    text(ctx, 'BLUR', HEAD_CX, 640, { size: z, font: 'IDXB', color: K.blue, alpha: k });
    text(ctx, 'FIRST?', HEAD_CX, 640 + z * 1.0, { size: z, font: 'IDXB', alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('A TINY CODE', 620, 120, T.tiny - 0.06, { t1: SHOTS[SH.waves] - HEAD_OUT, color: K.blue });
  hl('12 COLOUR WAVES', 620, 108, T.shrinks - 0.06, { t1: SHOTS[SH.chars] - HEAD_OUT, color: K.blue });
  hl(`${LAKE.blurhash_length} CHARACTERS`, 620, 112, T.twenty8 - 0.06, { t1: SHOTS[SH.paint] - HEAD_OUT, color: K.blue });
  hl('BLUR, THEN PHOTO', 620, 104, T.paints - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.green });
  hl(`${LAKE.blurhash_bytes} B VS ${Math.round(LAKE.jpeg_bytes / 1000)} KB`, 620, 116, T.kilobytes - 0.06, { t1: SHOTS[SH.api] - HEAD_OUT, color: K.green });
  hl('IN THE API', 620, 120, T.api - 0.06, { t1: SHOTS[SH.payoff] - HEAD_OUT, color: K.blue });
  hl('BLUR FIRST', 620, 124, T.send - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['The blur showed up', 'before the photo.'] },
  { t0: T.how, lines: ['How?'] },
  { t0: VL('L2').t0, lines: ['The post came with', 'a tiny code,'] },
  { t0: T.called, lines: ['called a BlurHash.'] },
  { t0: VL('L3').t0, lines: ['It shrinks the photo', 'to a few colour waves.'] },
  { t0: VL('L4').t0, lines: ['Just twenty-eight', 'characters of text.'] },
  { t0: VL('L5').t0, lines: ['The app paints', 'the blur first,'] },
  { t0: VW('L5', 'then'), lines: ['then fades the photo in.'] },
  { t0: VL('L6').t0, lines: ['Our test: the photo,', 'over two hundred kilobytes.'] },
  { t0: T.its, lines: ['Its blur,', 'twenty-eight bytes.'] },
  { t0: VL('L7').t0, lines: ['Mastodon’s API includes', 'one for images.'] },
  { t0: VL('L8').t0, lines: ['Building a feed?'] },
  { t0: VL('L8B').t0, lines: ['Send the blur with the post.', 'The photo comes later.'], tEnd: VL('L9').t0 - 0.05 },
  { t0: VL('L9').t0, lines: ['Follow Tensorblue for', 'software explained simply.'], tEnd: 29.7 },
];
for (const c of CAPS) c.t0 -= 0.06;
for (let i = 0; i < CAPS.length; i++) if (!CAPS[i].tEnd) CAPS[i].tEnd = CAPS[i + 1].t0;
export const CAPTIONS = CAPS;
export const CAPTION_SIZE = 54, CAPTION_LH = 64, CAPTION_TOP = 284, CAPTION_BOTTOM = 456, CAPTION_MAXW = 760, CAPTION_CX = 500;
const CAPTION_PAD = 8;
export function captionLayout(ctx, cap) {
  ctx.save(); ctx.font = `${CAPTION_SIZE}px InterSB`; const ms = cap.lines.map((s) => ctx.measureText(s)); ctx.restore();
  for (let i = 0; i < ms.length; i++) if (ms[i].width > CAPTION_MAXW) throw new Error('caption too wide: ' + cap.lines[i]);
  const asc = Math.max(...ms.map((m) => m.actualBoundingBoxAscent)), desc = Math.max(...ms.map((m) => m.actualBoundingBoxDescent));
  const blockH = asc + (cap.lines.length - 1) * CAPTION_LH + desc;
  const top = CAPTION_TOP + CAPTION_PAD + (CAPTION_BOTTOM - CAPTION_TOP - 2 * CAPTION_PAD - blockH) / 2;
  return cap.lines.map((s, i) => ({ text: s, baseline: top + asc + i * CAPTION_LH }));
}
function drawCaption(ctx, t) {
  const cap = CAPS.find((c) => t >= c.t0 && t < c.tEnd); if (!cap) return;
  const a = clamp((t - cap.t0) / 0.1) * clamp((cap.tEnd - t) / 0.12);
  for (const L of captionLayout(ctx, cap)) text(ctx, L.text, CAPTION_CX, L.baseline, { size: CAPTION_SIZE, font: 'InterSB', alpha: a });
}

// ---- CTA — the accepted English end card, unchanged ----
function cta(ctx, t) {
  const lk = back(ev(t, CTA_AT + 0.05, 0.5));
  if (lk > 0) {
    const h = 300 * lk, w = h * 200 / 260;
    shadow(ctx, 540, 1020, 120 * lk, 18, 0.5);
    ctx.save(); ctx.globalAlpha = clamp(lk); ctx.drawImage(LOGO, 540 - w / 2, 690 + (300 - h), w, h); ctx.restore();
  }
  const size = 128, w1 = textW(ctx, 'Tensor', size, 'IDXB', -2), w2 = textW(ctx, 'blue', size, 'IDXB', -2);
  const x0 = 540 - (w1 + w2) / 2;
  kword(ctx, 'Tensor', x0, 1160, size, t, T.tb - 0.1, { align: 'left' });
  kword(ctx, 'blue', x0 + w1, 1160, size, t, T.tb - 0.02, { align: 'left', color: C.blue });
  kword(ctx, 'software explained simply', 540, 1250, 50, t, T.tb + 0.5, { font: 'IDB', color: C.gray });
  const fk = back(ev(t, T.follow - 0.05, 0.35));
  if (fk > 0) {
    ctx.save(); ctx.translate(540, 1370); ctx.scale(fk, fk); ctx.translate(-540, -1370);
    ctx.fillStyle = C.blue; rr(ctx, 540 - 150, 1370 - 50, 300, 100, 50); ctx.fill();
    text(ctx, 'Follow', 540, 1388, { size: 50, font: 'IDXB' });
    ctx.restore();
  }
}

// ---- SFX (impacts kept off the tails of words) ----
export function sfxEvents() {
  const e = []; const add = (t, type, o = {}) => e.push({ t: +t.toFixed(3), type, ...o });
  add(0.0, 'blip', { hi: true }); add(0.3, 'rewind'); add(T.photo1 - 0.25, 'swish2'); add(T.how - 0.05, 'pop');
  for (let i = 1; i < SHOTS.length - 1; i++) add(SHOTS[i], 'wipe');
  add(T.tiny - 0.2, 'slide'); add(T.blurhash - 0.05, 'pop');
  add(T.shrinks - 0.1, 'swish2', { soft: true }); for (let k = 0; k < 12; k += 2) add(T.shrinks + 0.25 + k * 0.045, 'tick');
  for (let g = 0; g < GROUPS.length; g += 3) add(SHOTS[SH.chars] + 0.08 + g * 0.05, 'tick'); add(T.characters - 0.15, 'slot'); add(T.twenty8 - 0.05, 'pop');
  add(T.app - 0.1, 'drop'); add(T.paints - 0.1, 'swish2', { soft: true }); add(T.paints + 0.65, 'chime'); add(T.fades - 0.05, 'swish2', { soft: true }); add(T.photo5 + 0.25, 'confirm');
  add(SHOTS[SH.proof] + 0.3, 'paper'); add(T.kilobytes - 0.3, 'clack', { soft: true }); add(T.blur6 - 0.1, 'pop'); add(T.bytes - 0.25, 'stamp');
  add(T.mastodon - 0.05, 'pop'); add(T.api - 0.1, 'tap'); add(T.images - 0.25, 'slide', { soft: true });
  NAMES.forEach((_, k) => add(SHOTS[SH.payoff] + 0.1 + k * 0.18, 'drop'));
  NAMES.forEach((_, k) => add(T.photo8 - 0.1 + k * 0.32, 'swish2', { soft: true }));
  add(VL('L8B').t1 + 0.08, 'chime');
  add(CTA_AT + 0.05, 'clack', { soft: true }); add(T.tb - 0.1, 'type', { soft: true }); add(T.follow - 0.05, 'tap');
  return e.filter((x) => x.t >= 0).sort((a, b) => a.t - b.t);
}

// ---- frame ----
const STAGE_TOP = 480, WIPE = 0.5;
const bg = makeBackground();
function wipeBetween(ctx, t, tw, drawA, drawB) {
  const k = (t - (tw - WIPE / 2)) / WIPE;
  if (k < 0) { drawA(); return; }
  if (k >= 1) { drawB(); return; }
  const e = ease(k), band = 220, edge = lerp(H + band, STAGE_TOP - band, e);
  ctx.save(); ctx.beginPath(); ctx.rect(0, STAGE_TOP, W, Math.max(0, edge - STAGE_TOP)); ctx.clip(); drawA(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, edge + band, W, H); ctx.clip(); drawB(); ctx.restore();
  ctx.fillStyle = C.blue; ctx.fillRect(0, edge, W, band);
}
function scene(ctx, t) { const info = world(ctx, t); if (!process.env.NO_HEADLINE) headlines(ctx, t, info); }
export function drawFrame(ctx, f) {
  const t = f / FPS;
  S.alpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.drawImage(bg, 0, 0);
  if (process.env.ONLY_BG) return;
  ctx.save(); ctx.beginPath(); ctx.rect(0, STAGE_TOP, W, H - STAGE_TOP); ctx.clip();
  if (t < CTA_AT - WIPE / 2) scene(ctx, t);
  else wipeBetween(ctx, t, CTA_AT, () => scene(ctx, t), () => cta(ctx, t));
  ctx.restore();
  if (!process.env.NO_CAPTION) drawCaption(ctx, t);
}

// ---- thumbnail: frame zero + the wordmark ----
export function drawThumbnail(ctx) {
  const prev = process.env.NO_CAPTION; process.env.NO_CAPTION = '1';
  drawFrame(ctx, 0);
  if (prev === undefined) delete process.env.NO_CAPTION; else process.env.NO_CAPTION = prev;
  const wT = textW(ctx, 'Tensor', 48, 'IDXB'), wB = textW(ctx, 'blue', 48, 'IDXB'), x0 = 540 - (54 + 16 + wT + wB) / 2;
  ctx.drawImage(LOGO, x0, 330, 54, 70);
  text(ctx, 'Tensor', x0 + 70, 382, { size: 48, font: 'IDXB', align: 'left' });
  text(ctx, 'blue', x0 + 70 + wT, 382, { size: 48, font: 'IDXB', color: C.blue, align: 'left' });
}
