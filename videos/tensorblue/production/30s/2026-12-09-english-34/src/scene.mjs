// Tensorblue 30s english-34 · episode 01 — "Uploaded. Sideways?" (why a photo that is upright in the gallery can turn
// sideways after upload: an iPhone stores a portrait photo's pixels in the sensor's landscape orientation plus an EXIF
// Orientation tag (value 6, "rotate 90° clockwise to display"); software that reads the tag shows it upright, software
// that loses or ignores the tag shows it sideways; fix: rotate the pixels first, then remove the tag — Pillow's
// ImageOps.exif_transpose does exactly that)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// Every test fact on screen comes from demo/out/{make,pillow,browser}.json (our test); the proof card shows the
// Chromium screenshots the test saved, unedited. The lighthouse picture is our own drawing (demo/photo.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, hop, frame } from './toy3d.mjs';
import { drawPhoto } from './demo/photo.mjs';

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
const OUTD = path.resolve(HERE, 'demo/out');
const MAKE = JSON.parse(fs.readFileSync(path.join(OUTD, 'make.json'), 'utf8'));
const PIL = JSON.parse(fs.readFileSync(path.join(OUTD, 'pillow.json'), 'utf8'));
const BRW = JSON.parse(fs.readFileSync(path.join(OUTD, 'browser.json'), 'utf8'));
if (MAKE.orientation_tag.value !== 6 || MAKE.orientation_tag.id !== 274 || !MAKE.scan_data_identical) throw new Error('test file changed (narration: tag = turn 90°)');
if (PIL.tagged.orientation !== 6 || PIL.stripped.orientation !== null || PIL.fixed.orientation !== null) throw new Error('Pillow read-back changed');
if (PIL.tagged.size.join() !== '800,600' || PIL.after_exif_transpose.size.join() !== '600,800') throw new Error('exif_transpose result changed');
const BI = BRW.images;
if (!BI.tagged.upright || BI.stripped.upright || BI.stripped.lamp_side !== 'left' || !BI.fixed.upright) throw new Error('browser result changed (narration: upright / sideways)');
const SHOT = {}; for (const n of ['tagged', 'stripped', 'fixed']) SHOT[n] = await loadImage(fs.readFileSync(path.join(OUTD, `shot-${n}.png`)));
const BROWSER_NAME = BRW.browser.match(/^(Chromium \d+)/)[1];               // "Chromium 157"
const DIM = (s) => `${s[0]}×${s[1]}`;
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  paper: '#F4F7FC', amber: '#FFB900', amberDeep: '#A77A06', logo: '#0A6CFF' };
const T = {
  sideways1: VW('L1', 'sideways'), upload: VW('L1', 'upload'), upright1: VW('L1', 'upright'), gallery1: VW('L1', 'gallery'), why: VW('L1', 'why'),
  iphone: VW('L2', 'iphone'), saves: VW('L2', 'saves'), portrait: VW('L2', 'portrait'), sideways2: VW('L2', 'sideways'),
  tiny: VW('L3', 'tiny'), tag3: VW('L3', 'tag'), turn: VW('L3', 'turn'), ninety: VW('L3', 'ninety'),
  gallery4: VW('L4', 'gallery'), reads: VW('L4', 'reads'), tag4: VW('L4', 'tag'), turns: VW('L4', 'turns'), upright4: VW('L4', 'upright'),
  lose: VW('L5', 'lose'), tag5: VW('L5', 'tag'), sideways5: VW('L5', 'sideways'),
  test: VW('L6', 'test'), browser: VW('L6', 'browser'), showed: VW('L6', 'showed'), upright6: VW('L6', 'upright'), we: VW('L6', 'we'), stripped: VW('L6', 'stripped'),
  metadata: VW('L6', 'metadata'), sideways6: VW('L6', 'sideways'),
  fix: VW('L7', 'fix'), rotate: VW('L7', 'rotate'), pixels: VW('L7', 'pixels'), first: VW('L7', 'first'), then: VW('L7', 'then'), remove: VW('L7', 'remove'), tag7: VW('L7', 'tag'),
  pillow: VW('L8', "pillow's"), exif: VW('L8', 'exif'), transpose: VW('L8', 'transpose'), exactly: VW('L8', 'exactly'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, saved: 1, tag: 2, gallery: 3, lose: 4, proof: 5, pay: 6, cta: 7 };
const WIPES = [SHOTS[SH.saved], SHOTS[SH.proof], SHOTS[SH.pay]];          // new sets get the blue wipe; shots 1-4 are one continuous desk
export const CUES = { ...T, scenes: SHOTS, ctaAt: CTA_AT };
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++; return i; };
const wShot = (t) => Math.min(shotAt(t), SH.pay);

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
// the photo: upright (as intended) and as stored (rotated 90° counter-clockwise, the way the file holds its pixels)
const UP = createCanvas(600, 800); drawPhoto(UP.getContext('2d'), 600, 800);
const STORED = createCanvas(800, 600); { const g = STORED.getContext('2d'); g.translate(0, 600); g.rotate(-Math.PI / 2); g.drawImage(UP, 0, 0); }
const M = 26;                                                           // white print margin
const printTex = (src, key, pix = 0) => cached(`print|${key}|${pix}`, src.width + 2 * M, src.height + 2 * M, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h);
  if (pix) { const s = createCanvas(Math.round(src.width / pix), Math.round(src.height / pix)); const sg = s.getContext('2d'); sg.drawImage(src, 0, 0, s.width, s.height);
    g.imageSmoothingEnabled = false; g.drawImage(s, M, M, src.width, src.height);
    g.fillStyle = 'rgba(3,6,16,0.18)'; for (let x = 0; x <= src.width; x += pix) g.fillRect(M + x - 1, M, 2, src.height); for (let y = 0; y <= src.height; y += pix) g.fillRect(M, M + y - 1, src.width, 2);
  } else g.drawImage(src, M, M);
});
const PRINT_STORED = () => printTex(STORED, 'stored'), PRINT_UP = () => printTex(UP, 'up'), PRINT_PIX = () => printTex(STORED, 'stored', 40);
// a circular "turn" arrow, drawn (not a font glyph)
function turnArrow(g, cx, cy, r, col, lw) {
  g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round';
  g.beginPath(); g.arc(cx, cy, r, -Math.PI * 0.95, Math.PI * 0.42); g.stroke();
  const a = Math.PI * 0.42, ex = cx + r * Math.cos(a), ey = cy + r * Math.sin(a), tx = -Math.sin(a), ty = Math.cos(a), s = lw * 1.5;
  g.fillStyle = col; g.beginPath(); g.moveTo(ex + tx * s * 1.2, ey + ty * s * 1.2); g.lineTo(ex - ty * s, ey + tx * s); g.lineTo(ex + ty * s, ey - tx * s); g.closePath(); g.fill();
}
// the Orientation tag: "turn 90°" + the tag's real value from the test file
const tagTex = cached('tag', 700, 400, (g, w, h) => {
  g.fillStyle = K.amber; g.fillRect(0, 0, w, h);
  g.fillStyle = K.amberDeep; g.beginPath(); g.arc(70, 70, 26, 0, Math.PI * 2); g.fill();          // the tag's hole
  turnArrow(g, 185, 205, 82, K.ink, 26);
  g.fillStyle = K.ink; g.font = '190px IDXB'; g.textAlign = 'left'; g.fillText('90°', 300, 270);
  g.font = '48px JBM'; g.textAlign = 'center'; g.fillText(`Orientation = ${MAKE.orientation_tag.value}`, w / 2, 365);
});
// a screen card: header with an icon + a label, dark viewport below (the shown photo is a separate tile in front of it)
const SCR_TW = 900, SCR_TH = 1500, POST_TH = 1060;                      // gallery: a tall phone screen; uploaded post: a shorter card
const scrTH = (label) => label === 'Uploaded' ? POST_TH : SCR_TH;
function screenTex(label, icon) {
  return cached(`screen|${label}`, SCR_TW, scrTH(label), (g, w, h) => {
    g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
    g.fillStyle = K.ink; rr(g, 40, 200, w - 80, h - 250, 30); g.fill();
    g.fillStyle = K.pale; g.font = '86px IDXB'; g.textAlign = 'left'; g.fillText(label, 190, 135);
    if (icon === 'grid') { g.fillStyle = K.blue; for (let i = 0; i < 4; i++) { rr(g, 60 + (i % 2) * 52, 50 + Math.floor(i / 2) * 52, 44, 44, 9); g.fill(); } }
    if (icon === 'up') { g.fillStyle = K.blue; rr(g, 58, 48, 100, 100, 24); g.fill(); g.strokeStyle = K.white; g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(108, 128); g.lineTo(108, 72); g.moveTo(82, 96); g.lineTo(108, 70); g.lineTo(134, 96); g.stroke(); }
  });
}
// the phone's own screen: the camera viewfinder (upright, as the photographer holds it) + a shutter button
const phoneTex = cached('phone', 600, 1180, (g, w, h) => {
  g.fillStyle = K.ink; g.fillRect(0, 0, w, h);
  g.drawImage(UP, 30, 150, 540, 720);
  g.fillStyle = K.white; g.beginPath(); g.arc(w / 2, 1030, 72, 0, Math.PI * 2); g.fill();
  g.strokeStyle = K.ink; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, 1030, 58, 0, Math.PI * 2); g.stroke();
});
// the proof: the browser test window with the test's own screenshot (same pixel scale for both files)
const BR_W = 1400, BR_H = 1640;
function browserTex(name) {
  return cached(`br|${name}`, BR_W, BR_H, (g, w, h) => {
    g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) { g.fillStyle = K.grayDark; g.beginPath(); g.arc(70 + i * 56, 82, 18, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = K.gray; g.font = '64px InterSB'; g.textAlign = 'left'; g.fillText(`our test · ${BROWSER_NAME}`, 270, 104);
    g.fillStyle = K.ink; g.fillRect(40, 170, w - 80, 1240);
    const im = SHOT[name], s = 1.42, iw = im.width * s, ih = im.height * s;
    g.drawImage(im, (w - iw) / 2, 170 + (1240 - ih) / 2, iw, ih);
    const tagged = name === 'tagged';
    g.fillStyle = K.pale; g.font = '70px JBM'; g.textAlign = 'left'; g.fillText(`${name}.jpg`, 70, 1530);
    g.fillStyle = tagged ? K.amber : K.red; g.font = '64px InterSB'; g.textAlign = 'right';
    g.fillText(tagged ? `Orientation = ${PIL.tagged.orientation}` : 'no tag', w - 70, 1530);
  });
}
const chipTex = (str, bg, fg, w = 1200, size = 84, font = 'JBM') => labelTex(str, bg, fg, w, 200, size, font);
// Pillow, the documented fix
const codeTex = cached('code', 1500, 620, (g, w) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, 620); g.textAlign = 'left';
  g.fillStyle = K.gray; g.font = '64px InterSB'; g.fillText(`Pillow ${PIL.pillow}`, 80, 120);
  g.fillStyle = K.pale; g.font = '96px JBM'; g.fillText('ImageOps.', 80, 290);
  g.fillStyle = K.green; g.font = '112px JBM'; g.fillText('exif_transpose(im)', 80, 430);
  g.fillStyle = K.gray; g.font = '58px InterSB'; g.fillText(`→ ${DIM(PIL.fixed.size)}, no tag`, 80, 560);
});
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});
const crossTex = cached('cross', 300, 300, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.strokeStyle = K.white; g.lineWidth = 40; g.lineCap = 'round';
  g.beginPath(); g.moveTo(85, 85); g.lineTo(215, 215); g.moveTo(215, 85); g.lineTo(85, 215); g.stroke();
});

// ================================= world helpers =================================
function paintList(ctx, cam, L) { L.sort((a, b) => (a.layer || 0) - (b.layer || 0) || project(cam, b.p).z - project(cam, a.p).z); for (const d of L) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, texW, texH, layer = 0, shadowY } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, layer, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * Math.max(w * Math.abs(Math.cos(roll)), h * Math.abs(Math.sin(roll))) * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - (shadowY ?? p[1]) / 3.4));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.08, 3), depth, color, side, tex, texW: texW || w, texH: texH || h, gloss, alpha, edge, edgeW }); } });
}
// a world point that projects to screen (sx, sy) at distance z from a reference camera (cards stay in 3D and keep parallax)
const atScreen = (cam, sx, sy, z) => [0, 1, 2].map((i) => cam.eye[i] + cam.f[i] * z + cam.r[i] * ((sx - cam.cx) / cam.focal) * z + cam.u[i] * ((cam.cy - sy) / cam.focal) * z);
const facing = (cam) => ({ pitch: -Math.asin(clamp(-cam.f[1], -1, 1)), yaw: Math.atan2(-cam.f[0], -cam.f[2]) });
const refCam = (c) => camera(c.eye, c.at, 46, CX, c.cy);
// a camera-facing card sized in screen pixels at distance z from a reference camera
function card(L, cam, ref, sx, sy, z, pxW, tex, o = {}) {
  const k = o.scale ?? 1; if (k <= 0.01) return;
  const w = pxW * z / ref.focal, h = w * tex.height / tex.width, fc = facing(ref);
  box(L, cam, atScreen(ref, sx, sy, z), { w, h, depth: o.depth ?? 0.05, tex, color: o.color ?? K.surface, side: o.side ?? K.surface2, scale: k, shadowK: 0, gloss: o.gloss ?? 0.2,
    layer: o.layer ?? 8, pitch: fc.pitch, yaw: fc.yaw + (o.yaw || 0), roll: o.roll || 0, sx: o.sx ?? 1, edge: o.edge, edgeW: o.edgeW, alpha: o.alpha ?? 1 });
}

// ---- the objects ----
const PR_W = 1.6, PR_H = PR_W * (600 + 2 * M) / (800 + 2 * M);             // the photo file as a thick print (stored: landscape)
// the photo file. turn: 0 = as stored (sideways), 1 = displayed upright (rolled 90° clockwise). baked: pixels already rotated
function photo(L, cam, p, o = {}) {
  const k = o.scale ?? 1, turn = o.turn ?? 0, w = o.w ?? PR_W;
  const baked = o.baked, tex = baked ? PRINT_UP() : o.pix ? PRINT_PIX() : PRINT_STORED();
  const pw = baked ? w * PR_H / PR_W : w, ph = baked ? w : w * PR_H / PR_W;
  box(L, cam, p, { w: pw, h: ph, depth: o.depth ?? 0.09, tex, color: K.white, side: K.gray, scale: k, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: (o.roll || 0) - turn * Math.PI / 2,
    shadowK: o.shadowK ?? 0.45, gloss: 0.25, layer: o.layer ?? 3, edge: o.edge, edgeW: o.edgeW, alpha: o.alpha ?? 1, shadowY: o.shadowY, sx: o.sx ?? 1, sortP: o.sortP });
}
const TAG_W = 0.7, TAG_H = TAG_W * 400 / 700;
function tag(L, cam, p, o = {}) {
  box(L, cam, p, { w: TAG_W * (o.size ?? 1), h: TAG_H * (o.size ?? 1), depth: 0.05, tex: tagTex, color: K.amber, side: K.amberDeep, scale: o.scale ?? 1, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll ?? -0.12,
    shadowK: o.shadowK ?? 0.3, gloss: 0.35, layer: o.layer ?? 5, edge: o.edge, edgeW: o.edgeW ?? 6, alpha: o.alpha ?? 1 });
}
const SCR_W = 1.2, VIEW_W = SCR_W * (SCR_TW - 80) / SCR_TW;
const scrH = (label) => SCR_W * scrTH(label) / SCR_TW, viewY = (label) => -(200 + (scrTH(label) - 250) / 2 - scrTH(label) / 2) / scrTH(label) * scrH(label);
// a screen card + the photo it shows (turn 0 = sideways, 1 = upright, filling the viewport)
function screen(L, cam, p, o) {
  const k = o.scale ?? 1; if (k <= 0.01) return;
  const yaw = o.yaw || 0, pitch = o.pitch || 0, s = o.size ?? 1, SCR_H = scrH(o.label), VIEW_Y = viewY(o.label);
  const fx = o.sx ?? 1;
  box(L, cam, p, { w: SCR_W * s, h: SCR_H * s, depth: 0.1, tex: screenTex(o.label, o.icon), color: K.surface, side: K.surface2, scale: k, sx: fx, yaw, pitch, roll: o.roll || 0, shadowK: 0.45, gloss: 0.18, layer: o.layer ?? 2,
    edge: o.edge, edgeW: o.edgeW });
  const X = frame({ p, yaw, pitch, roll: o.roll || 0, sx: k * fx, sy: k });
  if (fx < 0.3) return;
  const turn = o.turn ?? 0, fill = lerp(VIEW_W * 0.94, VIEW_W * 0.94 * PR_W / PR_H, Math.min(1, Math.abs(turn))) * s;   // upright: the print's short side fills the width
  photo(L, cam, X([0, VIEW_Y * s, 0.1]), { w: fill, scale: k, sx: fx, turn, yaw, pitch, roll: (o.roll || 0) + (o.wob || 0), shadowK: 0, depth: 0.04, layer: o.layer ?? 2 });
  if (o.badge && o.badge.k > 0.01) { const b = o.badge;                         // ✓ / ✗ chip on the screen's top-right corner
    box(L, cam, X([SCR_W * s * 0.36, SCR_H * s * 0.38, 0.12]), { w: 0.34 * s, h: 0.34 * s, depth: 0.06, tex: b.ok ? tickTex : crossTex, color: b.ok ? K.green : K.red, side: b.ok ? K.greenDeep : K.redDeep,
      scale: b.k * k, yaw, pitch, shadowK: 0, layer: (o.layer ?? 2) + 1 }); }
}

// ================================= shots =================================
// 0 hook (frame 0 = the thumbnail): an uploaded post shows the photo sideways; the gallery shows it upright
const UPL_A = { p: [0.05, 1.12, 0.6], size: 1.3, yaw: -0.2 }, UPL_B = { p: [0.55, 1.08, 0.5], size: 1.12, yaw: -0.26 };
const GAL_A = { p: [-1.0, 1.02, -0.5], size: 1.0, yaw: 0.34 }, GAL_B = { p: [-0.72, 1.02, -0.3], size: 1.0, yaw: 0.26 };
function buildHook(L, cam, t) {
  const B = HOOK_VARIANT === 'B';
  const wob = Math.sin(clamp((t - T.why + 0.05) / 0.6) * Math.PI * 3) * 0.07 * (1 - ev(t, T.why + 0.15, 0.5)) * (t > T.why - 0.05 ? 1 : 0);
  const gk = B ? 1 : easeOut(ev(t, T.upright1 - 0.12, 0.5)), shift = B ? 1 : ease(ev(t, T.upright1 - 0.12, 0.6));
  if (gk > 0.01) {                                                        // the gallery: upright
    const g = B ? GAL_B : GAL_A;
    screen(L, cam, [g.p[0] - (1 - gk) * 0.9, g.p[1], g.p[2]], { label: 'Gallery', icon: 'grid', size: g.size, yaw: g.yaw, turn: 1, scale: lerp(0.6, 1, gk), layer: 1,
      badge: { ok: true, k: B ? 1 : back(ev(t, T.gallery1, 0.3)) } });
  }
  const u = B ? UPL_B : { p: mix3(UPL_A.p, [UPL_A.p[0] + 0.32, UPL_A.p[1] - 0.04, UPL_A.p[2] + 0.05], shift), size: lerp(UPL_A.size, 1.1, shift), yaw: UPL_A.yaw };
  screen(L, cam, u.p, { label: 'Uploaded', icon: 'up', size: u.size, yaw: u.yaw, turn: 0, wob, layer: 3, badge: { ok: false, k: 1 }, edge: K.red, edgeW: 4 });
}
// 1-4 the desk: the phone saves the photo sideways + a tag; the gallery reads the tag; lose the tag -> sideways
const FILE_P = [0.5, 0.86, -0.45];
const TAG_ON = (fp) => [fp[0] + PR_W * 0.36, fp[1] + PR_H * 0.44, fp[2] + 0.08];
const GSCR = { p: [-0.48, 1.12, 0.7], size: 0.9, yaw: 0.3 };              // the phone: its camera, then its gallery (same body)
const PHONE = { p: GSCR.p, w: SCR_W * GSCR.size, h: SCR_W * GSCR.size * SCR_TH / SCR_TW, yaw: GSCR.yaw };
const EJECT = T.saves - 0.05, EJECT_D = 0.75;
function buildDesk(L, cam, t) {
  // the phone: shoots (flash on "saves"); at the gallery shot it flips round to show its Gallery app
  const FLIP0 = SHOTS[SH.gallery] + 0.3, flipK = ev(t, FLIP0, 0.5), pin = easeOut(ev(t, SHOTS[SH.saved] + 0.05, 0.45));
  if (flipK < 0.5) {
    const flash = ev(t, EJECT - 0.08, 0.06) * (1 - ev(t, EJECT, 0.25));
    box(L, cam, [PHONE.p[0], PHONE.p[1] - (1 - pin) * 0.5, PHONE.p[2]], { w: PHONE.w, h: PHONE.h, depth: 0.1, tex: phoneTex, color: K.ink, side: '#1A2A48', yaw: PHONE.yaw,
      scale: lerp(0.7, 1, pin), sx: Math.max(0.02, Math.cos(Math.PI * flipK)), shadowK: 0.45, gloss: 0.3, layer: 2, edge: flash > 0.02 ? `rgba(255,255,255,${flash})` : '#2A3A58', edgeW: lerp(3, 14, flash),
      pts: rrectPts(PHONE.w, PHONE.h, 0.12, 5), texW: PHONE.w * 0.92, texH: PHONE.h * 0.94 });
  }
  // the photo file: leaves the phone upright (as framed), lands on the desk as stored: sideways
  const e = ev(t, EJECT, EJECT_D);
  if (e > 0) {
    const ee = easeOut(e), src = [PHONE.p[0] + 0.05, PHONE.p[1] + 0.05, PHONE.p[2] + 0.1];
    const p = e >= 1 ? FILE_P : hop(src, FILE_P, 0.5, ee), land = ev(e, 0.85, 0.15), sq = Math.sin(Math.PI * land) * 0.08;
    photo(L, cam, p, { scale: lerp(0.38, 1, ee), turn: 1 - ease(ev(e, 0.15, 0.7)), yaw: lerp(0.32, -0.12, ee), sx: 1 + sq, layer: 2 });
  }
  // the tag drops onto the file's corner; on "reads" it pulses; on "lose" it is peeled off and flies away
  const tin = ev(t, T.tag3 - 0.3, 0.42), off = ev(t, T.lose - 0.04, 0.6);
  if (tin > 0 && off < 1) {
    const at = TAG_ON(FILE_P), drop = easeIn(tin), land = ev(tin, 0.88, 0.12), sq = Math.sin(Math.PI * land) * 0.12;
    const pulse = ev(t, T.reads - 0.05, 0.15) * (1 - ev(t, T.reads + 0.25, 0.4)) + ev(t, T.turns - 0.12, 0.1) * (1 - ev(t, T.turns + 0.1, 0.3));
    const fo = easeIn(off), p = [at[0] + fo * 1.9, at[1] + 0.3 * Math.sin(Math.PI * off) - 0.5 * fo + (1 - drop) * 0.45, at[2] + 0.4 * off];
    tag(L, cam, p, { scale: (1 + sq) * (1 + 0.14 * pulse) * (1 - 0.3 * fo), roll: -0.12 - off * 2.6, yaw: -0.12 + off * 0.8, edge: pulse > 0.05 ? `rgba(255,255,255,${0.9 * pulse})` : null, layer: 5 });
  }
  // the gallery screen rises where the phone was; it reads the tag and shows the photo upright; without the tag it falls sideways
  if (flipK >= 0.5) {
    const gs = Math.max(0.02, -Math.cos(Math.PI * flipK));
    const up = ease(ev(t, T.turns - 0.04, 0.5)), down = ev(t, T.sideways5 - 0.12, 0.42);
    const fall = 1 - easeIn(down);
    const bounce = down >= 1 ? 0.08 * Math.sin(Math.PI * Math.min(1, (t - (T.sideways5 + 0.3)) / 0.25)) * (t < T.sideways5 + 0.55 ? 1 : 0) : 0;
    const turn = up * fall + bounce * up;
    screen(L, cam, GSCR.p, { label: 'Gallery', icon: 'grid', size: GSCR.size, yaw: GSCR.yaw, turn, sx: gs, layer: 2,
      badge: down > 0.5 ? { ok: false, k: back(ev(t, T.sideways5 + 0.2, 0.3)) } : { ok: true, k: back(ev(t, T.upright4 - 0.02, 0.3)) * (1 - ev(t, T.lose, 0.25)) } });
  }
}
// 5 proof: our test in Chromium — tagged.jpg upright; the metadata stripped (36 bytes, the Exif segment): sideways
function buildProof(L, cam, t) {
  const ref = refCam(CAM.proof), k = back(ev(t, SHOTS[SH.proof] + 0.15, 0.45));
  const sw = ev(t, T.sideways6 - 0.2, 0.3), flip = Math.abs(Math.cos(Math.PI * sw)), stripped = sw >= 0.5;
  card(L, cam, ref, 510, 1052, 3.0, 600, browserTex(stripped ? 'stripped' : 'tagged'), { scale: k, sx: Math.max(0.02, flip), edge: stripped ? K.red : null, edgeW: 6, layer: 4, yaw: -0.08 });
  // the tag on the window's corner gets torn off on "stripped"
  const tear = ev(t, T.stripped - 0.06, 0.65);
  if (tear < 1) {
    const base = atScreen(ref, 770, 790, 2.9), fo = easeIn(tear);
    tag(L, cam, [base[0] + fo * 1.8, base[1] - 0.6 * fo, base[2] + 0.4 * tear], { scale: back(ev(t, SHOTS[SH.proof] + 0.35, 0.35)) * 0.7 * (1 - 0.3 * fo),
      roll: 0.18 - tear * 2.4, yaw: facing(ref).yaw + tear * 0.9, pitch: facing(ref).pitch, layer: 9, shadowK: 0 });
  }
  const ok = back(ev(t, T.upright6 - 0.02, 0.3)) * (1 - easeIn(ev(t, T.sideways6 - 0.25, 0.15)));
  card(L, cam, ref, 262, 830, 2.7, 120, tickTex, { color: K.green, side: K.greenDeep, scale: ok, layer: 9 });
  const no = back(ev(t, T.sideways6 + 0.05, 0.3));
  card(L, cam, ref, 262, 830, 2.7, 120, crossTex, { color: K.red, side: K.redDeep, scale: no, layer: 9 });
  const ck = back(ev(t, T.metadata - 0.05, 0.35));                        // what the strip removed: only the tag's segment; same pixel data
  card(L, cam, ref, 510, 1438, 2.8, 560, chipTex(`−${MAKE.stripped.removed_bytes} bytes · same pixels`, K.navy, K.pale, 1500, 84), { color: K.navy, side: K.surface2, scale: ck, layer: 9, edge: K.blue, edgeW: 3 });
}
// 6 payoff: rotate the pixels first (the file itself turns: 800×600 -> 600×800), then remove the tag; Pillow does both
const PAY_P = [0.05, 0.92, 0.3];
const ROT0 = T.rotate - 0.05, ROT_D = T.first + 0.35 - ROT0;
function buildPayoff(L, cam, t) {
  const a = easeOut(ev(t, SHOTS[SH.pay] + 0.05, 0.5));
  const r = ease(ev(t, ROT0, ROT_D)), baked = r >= 1;
  const tick = back(ev(t, T.tag7 + 0.05, 0.3));
  const lift = 0.04 * Math.sin(Math.PI * ev(t, ROT0, ROT_D)), dip = 1 - 0.13 * Math.sin(Math.PI * ev(t, ROT0, ROT_D));   // shrink a little mid-turn: the diagonal stays clear of the headline
  photo(L, cam, [PAY_P[0], PAY_P[1] + (1 - a) * -0.5 + lift, PAY_P[2]], { scale: a * dip, turn: baked ? 0 : r, baked, pix: !baked && r > 0.02 && r < 0.98, yaw: -0.08, layer: 3,
    w: PR_W, edge: tick > 0.02 ? K.green : null, edgeW: 8 });
  // the tag: on the file's corner (follows the turn), then removed on "remove"
  const off = ev(t, T.remove - 0.05, 0.55);
  if (off < 1) {
    const ang = -r * Math.PI / 2, cx = PR_W * 0.36, cy = PR_H * 0.44, fo = easeIn(off);   // the tag stays clipped to the file's corner as it turns
    const at = [PAY_P[0] + dip * (cx * Math.cos(ang) - cy * Math.sin(ang)), PAY_P[1] + dip * (cx * Math.sin(ang) + cy * Math.cos(ang)) + lift, PAY_P[2] + 0.08];
    tag(L, cam, [at[0] + fo * 1.8, at[1] + 0.3 * Math.sin(Math.PI * off) - 0.5 * fo, at[2] + 0.4 * off], { scale: back(ev(t, SHOTS[SH.pay] + 0.3, 0.35)) * (1 - 0.3 * fo), roll: -0.12 - off * 2.6, yaw: -0.1 + off * 0.8, layer: 5 });
  }
  // the dimensions, from Pillow's read-back
  const ref = refCam(CAM.pay0);
  const dk = back(ev(t, T.pixels - 0.05, 0.3)), d1 = r >= 0.5;
  card(L, cam, ref, 510, 1452, 2.8, 430, chipTex(d1 ? DIM(PIL.after_exif_transpose.size) : DIM(PIL.tagged.size), K.navy, d1 ? K.green : K.pale, 900, 96), { color: K.navy, side: K.surface2,
    scale: dk * (1 + 0.1 * Math.sin(Math.PI * ev(t, ROT0 + ROT_D * 0.5, 0.25))) * (1 - easeIn(ev(t, T.pillow - 0.3, 0.3))), layer: 9, edge: d1 ? K.green : K.blue, edgeW: 3 });
  const fc = facing(cam);                                                // the check sits on the upright print's top-right corner
  box(L, cam, [PAY_P[0] + PR_H * 0.5 + 0.02, PAY_P[1] + PR_W * 0.42, PAY_P[2] + 0.12], { w: 0.3, h: 0.3, depth: 0.06, tex: tickTex, color: K.green, side: K.greenDeep, scale: tick, shadowK: 0, layer: 9, ...fc });
  // Pillow's one call
  const ck = back(ev(t, T.pillow - 0.08, 0.4));
  card(L, cam, cam, 510, 832, 3.0, 780, codeTex, { scale: ck, layer: 8, edge: ev(t, T.exactly, 0.2) > 0 ? K.green : null, edgeW: 5 });
}

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
const look = (at, dir, d, cy) => { const l = Math.hypot(...dir); return { eye: at.map((v, i) => v + dir[i] / l * d), at, cy }; };
const CAM = {                                                           // fitcam.mjs (key points inside the boxes noted there)
  hookA: [{ eye: [-0.817, 1.991, 4.078], at: [0.021, 1.153, 0.585], cy: 1175 }, { eye: [-0.906, 2.14, 4.852], at: [-0.191, 1.091, 0.085], cy: 1175 }],
  hookB: [{ eye: [-0.922, 2.158, 4.658], at: [-0.013, 1.067, 0.11], cy: 1175 }, { eye: [-0.822, 2.158, 4.658], at: [-0.013, 1.067, 0.11], cy: 1175 }],
  savedClose: look([-0.48, 1.12, 0.7], [0.12, 0.3, 1], 3.3, 1130),
  saved: { eye: [0.446, 2.251, 4.318], at: [-0.057, 0.995, 0.131], cy: 1120 },
  tag: { eye: [1.57, 1.672, 2.197], at: [0.692, 0.919, -0.313], cy: 1135 },
  gallery: { eye: [0.087, 2.251, 4.403], at: [-0.001, 0.937, 0.024], cy: 1120 },
  lose: { eye: [0.357, 2.239, 4.294], at: [-0.059, 0.99, 0.132], cy: 1120 },
  proof: look([0, 1.0, 0], [-0.12, 0.2, 1], 4.0, 1110),
  pay0: { eye: [-1.048, 1.733, 3.298], at: [0.072, 0.862, 0.187], cy: 1110 }, pay1: { eye: [-1.078, 2.084, 4.95], at: [0.039, 0.92, 0.297], cy: 1248 },
};
function camAt(t, i) {
  let c; const hk = HOOK_VARIANT === 'B' ? CAM.hookB : CAM.hookA, span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = mixCam(hk[0], hk[1], ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.saved) c = orbit(mixCam(CAM.savedClose, CAM.saved, ease(ev(t, EJECT - 0.25, 0.9))), lerp(0.06, -0.02, ease(ev(t, ...span(i)))));
  else if (i === SH.tag) c = mixCam(orbit(CAM.saved, -0.02), CAM.tag, ease(ev(t, SHOTS[i], 0.8)));
  else if (i === SH.gallery) c = mixCam(CAM.tag, CAM.gallery, ease(ev(t, SHOTS[i], 0.9)));
  else if (i === SH.lose) c = mixCam(CAM.gallery, CAM.lose, ease(ev(t, ...span(i))));
  else if (i === SH.proof) c = orbit(CAM.proof, lerp(0.06, -0.04, ease(ev(t, ...span(i)))));
  else c = mixCam(orbit(CAM.pay0, lerp(0.04, 0, ease(ev(t, SHOTS[i], 2.5)))), CAM.pay1, ease(ev(t, T.pillow - 0.25, 0.9)));
  return camera(c.eye, c.at, 46, CX, c.cy);
}
const FLOOR = { x: 0, y: -0.6, z: -2.5, w: 40, h: 0.6, d: 40, colors: { top: K.desk, front: K.surface2, left: K.surface2, right: K.surface2 }, color: K.surface2 };
function horizonFog(ctx, cam) {
  const far = project(cam, [cam.eye[0] + cam.f[0] * 18, 0, cam.eye[2] + cam.f[2] * 18]), mid = project(cam, [cam.eye[0] + cam.f[0] * 9, 0, cam.eye[2] + cam.f[2] * 9]);
  if (far.z < 0.2 || mid.z < 0.2) return;
  const g = ctx.createLinearGradient(0, far.y - 60, 0, mid.y); g.addColorStop(0, 'rgba(3,6,16,1)'); g.addColorStop(1, 'rgba(3,6,16,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, mid.y));
}
function world(ctx, t, i) {
  const cam = camAt(t, i);
  floor(ctx, cam, FLOOR, { at: i === SH.proof ? [0, 0, 0] : [0, 0, 0.3], radius: 6, strength: 0.2 });
  horizonFog(ctx, cam);
  const L = [];
  if (i === SH.hook) buildHook(L, cam, t);
  else if (i <= SH.lose) buildDesk(L, cam, t);
  else if (i === SH.proof) buildProof(L, cam, t);
  else buildPayoff(L, cam, t);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
const HOOK_MAXW = 800;
export const HOOK_LINES = HOOK_VARIANT === 'B' ? ['SAME PHOTO.', 'SIDEWAYS?'] : ['UPLOADED.', 'SIDEWAYS?'];
function headlines(ctx, t) {
  if (t < SHOTS[SH.saved] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.saved] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit(HOOK_LINES[0], 150), fit(HOOK_LINES[1], 150));
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.red, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('SAVED SIDEWAYS', 620, 120, T.saves - 0.06, { t1: SHOTS[SH.tag] - HEAD_OUT, color: K.amber });
  hl('+ TAG: TURN 90°', 620, 120, T.tag3 - 0.06, { t1: SHOTS[SH.gallery] - HEAD_OUT, color: K.amber });
  hl('GALLERY READS IT', 620, 120, T.reads - 0.06, { t1: SHOTS[SH.lose] - HEAD_OUT, color: K.green });
  hl('NO TAG = SIDEWAYS', 620, 116, T.lose - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.red });
  hl(`OUR TEST · ${BROWSER_NAME.toUpperCase()}`, 620, 110, T.test - 0.06, { t1: T.stripped - 0.4, color: K.white });
  hl('TAG STRIPPED', 620, 124, T.stripped - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.red });
  hl('ROTATE PIXELS FIRST', 620, 116, T.rotate - 0.06, { t1: T.then - 0.4, color: K.blue });
  hl('THEN DROP THE TAG', 620, 116, T.then - 0.06, { t1: T.pillow - 0.4, color: K.amber });
  hl('PILLOW DOES BOTH', 620, 120, T.pillow - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['Sideways after upload.'] },
  { t0: T.upright1, lines: ['Upright in your gallery.'] },
  { t0: T.why, lines: ['Why?'] },
  { t0: VL('L2').t0, lines: ['An iPhone camera saves a', 'portrait photo sideways,'] },
  { t0: VL('L3').t0, lines: ['plus a tiny tag:', 'turn it ninety degrees.'] },
  { t0: VL('L4').t0, lines: ['Your gallery reads the tag', 'and turns it upright.'] },
  { t0: VL('L5').t0, lines: ['Lose the tag,', 'and it’s sideways again.'] },
  { t0: VL('L6').t0, lines: ['Our test: a browser', 'showed it upright.'] },
  { t0: T.we, lines: ['We stripped the metadata.'] },
  { t0: T.sideways6, lines: ['Sideways.'] },
  { t0: VL('L7').t0, lines: ['The fix: rotate', 'the pixels first,'] },
  { t0: T.then, lines: ['then remove the tag.'] },
  { t0: VL('L8').t0, lines: ['Pillow’s exif_transpose', 'does exactly that.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(0.0, 'blip', { hi: true });
  for (const tw of WIPES) add(tw - 0.12, 'wipe');
  add(SHOTS[SH.tag], 'swish2', { soft: true }); add(SHOTS[SH.gallery], 'swish2', { soft: true }); add(SHOTS[SH.lose], 'swish2', { soft: true });
  if (HOOK_VARIANT === 'A') add(T.upright1 - 0.12, 'slide', { soft: true });
  add(T.gallery1, 'pop'); add(T.why - 0.05, 'tap');
  add(SHOTS[SH.saved] + 0.05, 'clack', { soft: true }); add(EJECT - 0.08, 'blip', { hi: true }); add(EJECT, 'hop'); add(EJECT + EJECT_D * 0.85, 'tap');
  add(T.tag3 - 0.3 + 0.42 * 0.88, 'slot');
  add(SHOTS[SH.gallery] + 0.12, 'pop'); add(T.reads - 0.05, 'tick'); add(T.turns - 0.04, 'swish2'); add(T.upright4 - 0.02, 'confirm');
  add(T.lose - 0.04, 'paper'); add(T.sideways5 - 0.12, 'swish2', { soft: true }); add(T.sideways5 + 0.3, 'drop'); add(T.sideways5 + 0.2, 'reject');
  add(SHOTS[SH.proof] + 0.15, 'slide', { soft: true }); add(T.upright6 - 0.02, 'confirm'); add(T.stripped - 0.06, 'paper'); add(T.metadata - 0.05, 'type', { soft: true });
  add(T.sideways6 - 0.2, 'swish2'); add(T.sideways6 + 0.05, 'reject');
  add(SHOTS[SH.pay] + 0.05, 'slide', { soft: true }); add(ROT0, 'swish2'); add(T.pixels - 0.05, 'tick'); add(ROT0 + ROT_D * 0.5, 'tick');
  add(T.remove - 0.05, 'paper'); add(T.tag7 + 0.05, 'confirm'); add(T.pillow - 0.08, 'pop'); add(T.exactly, 'chime');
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
  const e = ease(k), bandH = 220, edge = lerp(H + bandH, STAGE_TOP - bandH, e);
  ctx.save(); ctx.beginPath(); ctx.rect(0, STAGE_TOP, W, Math.max(0, edge - STAGE_TOP)); ctx.clip(); drawA(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, edge + bandH, W, H); ctx.clip(); drawB(); ctx.restore();
  ctx.fillStyle = C.blue; ctx.fillRect(0, edge, W, bandH);
}
function scene(ctx, t, i) { const info = world(ctx, t, i); if (!process.env.NO_HEADLINE) headlines(ctx, t, info); }
export function drawFrame(ctx, f) {
  const t = f / FPS;
  S.alpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.drawImage(bg, 0, 0);
  if (process.env.ONLY_BG) return;
  ctx.save(); ctx.beginPath(); ctx.rect(0, STAGE_TOP, W, H - STAGE_TOP); ctx.clip();
  const tw = WIPES.find((w) => t >= w - WIPE / 2 && t < w + WIPE / 2);
  if (t >= CTA_AT - WIPE / 2) wipeBetween(ctx, t, CTA_AT, () => scene(ctx, t, SH.pay), () => cta(ctx, t));
  else if (tw !== undefined) { const j = SHOTS.indexOf(tw); wipeBetween(ctx, t, tw, () => scene(ctx, t, j - 1), () => scene(ctx, t, j)); }
  else scene(ctx, t, wShot(t));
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

// dev: geometry for fitting cameras
export const DEV = { CAM, camAt, SHOTS, SH, T, PHONE, FILE_P, GSCR, PR_W, PR_H, TAG_ON, TAG_W, TAG_H, SCR_W, scrH, PAY_P, UPL_A, UPL_B, GAL_A, GAL_B };
