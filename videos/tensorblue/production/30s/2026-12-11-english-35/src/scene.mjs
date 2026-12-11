// Tensorblue 30s english-35 · episode 01 — "Same page. No preview?" (why a shared link gets a gray bubble instead of a
// preview card: Apple's Messages builds the card from Open Graph tags in the page's HTML, and link previews do not run
// JavaScript, so tags an app adds with JavaScript never reach the preview; fix: put the tags in the HTML the server sends)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// Every test fact on screen comes from demo/out/preview-test.json (our test); the proof shows the Chromium
// screenshots the test saved, unedited. The preview picture is our own drawing (demo/ogimage.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, bubblePts, dropShadow, hop, frame } from './toy3d.mjs';
import { drawOgImage } from './demo/ogimage.mjs';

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
const TEST = JSON.parse(fs.readFileSync(path.join(OUTD, 'preview-test.json'), 'utf8'));
const NA = TEST.scraper.a.only_open_graph.og_fields.length, NB = TEST.scraper.b.only_open_graph.og_fields.length;
if (NA !== 6 || NB !== 0 || TEST.raw.a.og_tags_in_html !== 6 || TEST.raw.b.og_tags_in_html !== 0) throw new Error('tag counts changed (narration: six here, zero there)');
if (!TEST.browser.screenshots_identical || TEST.browser.a.og_tags_in_dom !== 6 || TEST.browser.b.og_tags_in_dom !== 6) throw new Error('browser result changed (narration: same pixels)');
if (TEST.requests.scraper.app_js_downloads !== 0 || !TEST.raw.b.has_script || TEST.raw.a.has_script) throw new Error('test pages changed');
const NOTE = TEST.note, LIB = TEST.scraper.version, BROWSER_NAME = TEST.browser.version.match(/^(Chromium \d+)/)[1];   // "Chromium 157"
const SHOT = { a: await loadImage(fs.readFileSync(path.join(OUTD, 'browser-a.png'))), b: await loadImage(fs.readFileSync(path.join(OUTD, 'browser-b.png'))) };
const DOMAIN = 'notes.example';                                         // illustrative (reserved .example name); the test ran on a local server
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  paper: '#F4F7FC', amber: '#FFB900', amberDeep: '#A77A06', logo: '#0A6CFF', slab: '#0C1834' };
const T = {
  same1: VW('L1', 'same'), links: VW('L1', 'links'), only: VW('L1', 'only'), preview1: VW('L1', 'preview'), why: VW('L1', 'why'),
  apples: VW('L2', "apple's"), builds: VW('L2', 'builds'), tags2: VW('L2', 'tags'), html2: VW('L2', 'html'), like: VW('L2', 'like'), og: VW('L2', 'og'), image: VW('L2', 'image'),
  but: VW('L3', 'but'), dont: VW('L3', "don't"), js3: VW('L3', 'javascript'),
  app: VW('L4', 'app'), adds: VW('L4', 'adds'), js4: VW('L4', 'javascript'), the4: VW('L4', 'the'), never: VW('L4', 'never'), them: VW('L4', 'them'),
  test: VW('L5', 'test'), same5: VW('L5', 'same'), pixels: VW('L5', 'pixels'), library: VW('L5', 'library'), a5: VW('L5', 'a', 2), six: VW('L5', 'six'), zero: VW('L5', 'zero'),
  fix: VW('L6', 'fix'), put: VW('L6', 'put'), html6: VW('L6', 'html'), server: VW('L6', 'server'), sends: VW('L6', 'sends'),
  then: VW('L7', 'then'), card: VW('L7', 'card'), shows: VW('L7', 'shows'), up: VW('L7', 'up'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, build: 1, nojs: 2, js: 3, proof: 4, pay: 5, cta: 6 };
const WIPES = [SHOTS[SH.build], SHOTS[SH.proof], SHOTS[SH.pay]];        // new sets get the blue wipe; build → nojs → js is one continuous bench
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
const OG = createCanvas(1200, 630); drawOgImage(OG.getContext('2d'), 1200, 630);
// the rich preview card: og:image on top, og:title + domain below (our own layout, not Apple's UI)
const CARD_TW = 1000, CARD_TH = 800;
const cardTex = cached('card', CARD_TW, CARD_TH, (g, w, h) => {
  g.fillStyle = K.pale; g.fillRect(0, 0, w, h);
  g.drawImage(OG, 0, 0, w, 525);
  g.fillStyle = K.ink; g.font = '60px IDB'; g.textAlign = 'left'; g.fillText(NOTE.title, 46, 625);
  g.fillStyle = K.grayDark; g.font = '46px InterSB'; g.fillText(DOMAIN, 46, 712);
});
// the plain bubble a preview falls back to: an icon, the page's <title>, the domain
const GRAY_TW = 1000, GRAY_TH = 300;
const grayTex = (title) => cached(`gray|${title}`, GRAY_TW, GRAY_TH, (g, w, h) => {
  g.fillStyle = K.gray; g.fillRect(0, 0, w, h);
  g.fillStyle = K.grayDark; rr(g, 46, 70, 160, 160, 30); g.fill();
  g.fillStyle = K.pale; for (let i = 0; i < 3; i++) { rr(g, 82, 112 + i * 34, i === 2 ? 60 : 88, 14, 7); g.fill(); }
  g.fillStyle = K.ink; g.font = '68px IDB'; g.textAlign = 'left'; g.fillText(title, 250, 140);
  g.fillStyle = K.surface; g.font = '46px InterSB'; g.fillText(DOMAIN, 250, 222);
});
// the pasted link, before any preview
const LINK_TH = 220;
const linkTex = cached('link', GRAY_TW, LINK_TH, (g, w, h) => {
  g.fillStyle = K.blue; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '64px JBM'; g.textAlign = 'center'; g.fillText(`${DOMAIN}/note`, w / 2, 134);
});
// a chat screen (no app's UI reproduced): header + message field
const chatTex = cached('chat', 800, 1640, (g, w, h) => {
  g.fillStyle = K.ink; g.fillRect(0, 0, w, h);
  g.fillStyle = K.blue; g.beginPath(); g.arc(w / 2, 120, 50, 0, Math.PI * 2); g.fill();
  g.fillStyle = K.white; g.font = '52px IDXB'; g.textAlign = 'center'; g.fillText('A', w / 2, 139);
  g.fillStyle = K.surface; rr(g, 40, h - 170, w - 80, 110, 55); g.fill();
  g.fillStyle = K.grayDark; g.font = '44px InterSB'; g.textAlign = 'left'; g.fillText('Message', 90, h - 100);
});
// the HTML the server sends, printed as a receipt. Two empty slots in <head> hold the tag tiles (separate 3D chips)
const RC_TW = 760, RC_TH = 1300, SLOT_Y = [330, 480];
const receiptTex = (kind) => cached(`rc|${kind}`, RC_TW, RC_TH, (g, w, h) => {
  g.fillStyle = K.paper; g.fillRect(0, 0, w, h);
  g.fillStyle = K.blue; g.fillRect(0, 0, w, 96);
  g.fillStyle = K.white; g.font = '50px InterSB'; g.textAlign = 'center'; g.fillText('HTML as sent', w / 2, 66);
  const ln = (s, y, col = K.ink, x = 50, size = 50) => { g.fillStyle = col; g.font = `${size}px JBM`; g.textAlign = 'left'; g.fillText(s, x, y); };
  ln('<head>', 180);
  ln(kind === 'a' ? '<title>Weekend…' : '<title>Notes', 252, K.ink, 80);
  g.fillStyle = K.pale; for (const y of SLOT_Y) { rr(g, 80, y - 64, 600, 128, 20); g.fill(); }
  if (kind === 'a') ln('+ 4 more og: tags', 600, K.grayDark, 80, 44);
  ln('</head>', 680);
  ln('<body>', 770);
  if (kind === 'a') { ln('<h1>Weekend…', 850, K.ink, 80); ln('<ul> 8 items', 930, K.ink, 80); }
  else { ln('<div id="root">', 850, K.ink, 80); g.fillStyle = K.amber; rr(g, 64, 890, 640, 74, 14); g.fill(); ln('<script app.js>', 945, K.ink, 80); }
  ln('</body>', 1030);
  g.fillStyle = K.pale; for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 20, h - 26); g.lineTo(x + 40, h); g.fill(); }
});
// a tag tile: one Open Graph <meta> tag as a physical chip
const TILE_TW = 600, TILE_TH = 128;
const tileTex = (name) => cached(`tile|${name}`, TILE_TW, TILE_TH, (g, w, h) => {
  g.fillStyle = K.blue; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '76px JBM'; g.textAlign = 'center'; g.fillText(name, w / 2, 91);
});
const serverTex = cached('server', 1000, 520, (g, w, h) => {
  g.fillStyle = K.slab; g.fillRect(0, 0, w, h);
  g.fillStyle = K.surface2; rr(g, 60, 60, w - 120, 120, 24); g.fill();
  for (let i = 0; i < 3; i++) { g.fillStyle = i === 0 ? K.green : K.blueDeep; g.beginPath(); g.arc(110 + i * 70, 300, 22, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = K.pale; g.font = '96px IDXB'; g.textAlign = 'right'; g.fillText('server', w - 70, 340);
});
const crateTex = cached('crate', 600, 600, (g, w, h) => {
  g.fillStyle = K.amber; g.fillRect(0, 0, w, h);
  g.fillStyle = K.amberDeep; g.font = '230px IDXB'; g.textAlign = 'center'; g.fillText('{ }', w / 2, 330);
  g.fillStyle = K.ink; g.font = '112px JBM'; g.fillText('app.js', w / 2, 500);
});
// the proof: a browser window holding the test's own screenshot (unedited)
const BR_TW = 840, BR_TH = 1640;
const browserTex = (k) => cached(`br|${k}`, BR_TW, BR_TH, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3; i++) { g.fillStyle = K.grayDark; g.beginPath(); g.arc(56 + i * 46, 70, 15, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = K.gray; g.font = '50px InterSB'; g.textAlign = 'right'; g.fillText(`${BROWSER_NAME} · page ${k.toUpperCase()}`, w - 40, 88);
  g.drawImage(SHOT[k], 30, 140, 780, 1280);
  g.fillStyle = k === 'a' ? K.blue : K.amber; rr(g, 30, 1460, w - 60, 140, 24); g.fill();
  g.fillStyle = k === 'a' ? K.white : K.ink; g.font = '62px IDB'; g.textAlign = 'center'; g.fillText(k === 'a' ? 'tags in the HTML' : 'tags added by JS', w / 2, 1552);
});
const countTex = (n, ok) => cached(`count|${n}`, 900, 220, (g, w, h) => {
  g.fillStyle = ok ? K.green : K.red; g.fillRect(0, 0, w, h);
  g.fillStyle = ok ? K.ink : K.white; g.font = '150px IDXB'; g.textAlign = 'center'; g.fillText(`${n} og tags`, w / 2, 164);
});
const libTex = cached('lib', 1600, 200, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h); g.fillStyle = K.pale; g.font = '64px InterSB'; g.textAlign = 'center';
  g.fillText(`preview library: ${LIB}`, w / 2, 124);
});
const eqTex = cached('eq', 300, 300, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h); g.fillStyle = K.ink; g.fillRect(70, 100, 160, 34); g.fillRect(70, 166, 160, 34);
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
const chip = (L, cam, p, ok, s, k, o = {}) => box(L, cam, p, { w: s, h: s, depth: 0.06, tex: ok ? tickTex : crossTex, color: ok ? K.green : K.red, side: ok ? K.greenDeep : K.redDeep,
  scale: k, shadowK: 0, layer: o.layer ?? 6, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0 });

// ---- the objects ----
// a chat bubble on a phone: 'link' (pasted URL), 'card' (rich preview), 'gray' (fallback). flip: 0..1 turns it over to the next look
const BUB_W = 1.0;
const bubH = (kind) => BUB_W * (kind === 'card' ? CARD_TH : kind === 'link' ? LINK_TH : GRAY_TH) / GRAY_TW;
function bubble(L, cam, p, kind, o = {}) {
  const k = o.scale ?? 1; if (k <= 0.01) return;
  const s = o.size ?? 1, w = BUB_W * s, h = bubH(kind) * s;
  const tex = kind === 'card' ? cardTex : kind === 'link' ? linkTex : grayTex(o.title || 'Notes');
  const col = kind === 'link' ? K.blue : kind === 'card' ? K.pale : K.gray;
  box(L, cam, p, { w, h, depth: 0.06, tex, color: col, side: kind === 'link' ? K.blueDeep : K.grayDark, scale: k, sx: o.sx ?? 1, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0,
    shadowK: 0, gloss: 0.22, layer: o.layer ?? 4, pts: bubblePts(w, h, Math.min(w, h) * 0.14, 1), texW: w, texH: h, edge: o.edge, edgeW: o.edgeW });
}
// the bubble that changes look: from → to with a card flip around its vertical axis
function flipBubble(L, cam, p, from, to, f, o = {}) {
  const sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * clamp(f))));
  const kind = f < 0.5 ? from : to;
  bubble(L, cam, p, kind.kind, { ...o, title: kind.title, sx });
}
const PHONE_TW = 800, PHONE_TH = 1640;
function phone(L, cam, p, o) {
  const k = o.scale ?? 1; if (k <= 0.01) return null;
  const w = o.w, h = w * PHONE_TH / PHONE_TW;
  box(L, cam, p, { w, h, depth: 0.1, tex: chatTex, color: K.ink, side: '#1A2A48', yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0, scale: k, shadowK: 0.45, gloss: 0.25,
    layer: o.layer ?? 2, edge: '#2A3A58', edgeW: 3, pts: rrectPts(w, h, w * 0.12, 5), texW: w * 0.92, texH: h * 0.95 });
  return frame({ p, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0, sx: k, sy: k });
}
const TILE_W = 0.72, TILE_H = TILE_W * TILE_TH / TILE_TW, TILES = ['og:title', 'og:image'];
function tile(L, cam, p, name, o = {}) {
  box(L, cam, p, { w: TILE_W * (o.size ?? 1), h: TILE_H * (o.size ?? 1), depth: 0.05, tex: tileTex(name), color: K.blue, side: K.blueDeep, scale: o.scale ?? 1, yaw: o.yaw || 0, pitch: o.pitch || 0,
    roll: o.roll || 0, shadowK: o.shadowK ?? 0.25, gloss: 0.35, layer: o.layer ?? 5, edge: o.edge, edgeW: o.edgeW ?? 6, alpha: o.alpha ?? 1, sx: o.sx ?? 1 });
}

// ================================= shots =================================
// 0 hook (frame 0 = the thumbnail). A: one phone, two links to the same page: a preview card and the plain gray bubble
// (Apple: by default Messages shows "gray bubbles with the page title, domain, and small icon").
// B: the page in a browser (real screenshot) next to the gray bubble.
const HOOK_PH = { p: [0.0, 1.12, 0.0], w: 1.3, yaw: -0.22 }, HB = 1.2;
function buildHook(L, cam, t) {
  const wob = Math.sin(clamp((t - T.why + 0.05) / 0.6) * Math.PI * 3) * 0.06 * (1 - ev(t, T.why + 0.15, 0.5)) * (t > T.why - 0.05 ? 1 : 0);
  const pulse = Math.sin(Math.PI * ev(t, T.preview1 - 0.05, 0.4));
  if (HOOK_VARIANT === 'B') {
    const ref = refCam(CAM.hookB[0]);
    card(L, cam, ref, 350, 1150, 3.4, 380, browserTex('b'), { layer: 3, yaw: 0.35 });
    chip(L, cam, atScreen(ref, 205, 880, 3.2), true, 0.3, 1, { ...facing(ref), layer: 7 });
    bubble(L, cam, atScreen(ref, 680, 1260, 2.9), 'gray', { title: TEST.raw.b.title_tag, size: 1.05, ...facing(ref), yaw: facing(ref).yaw - 0.25, roll: wob, layer: 5, edge: K.red, edgeW: 5 });
    chip(L, cam, atScreen(ref, 835, 1150, 2.8), false, 0.3, 1, { ...facing(ref), layer: 7 });
    return;
  }
  const X = phone(L, cam, HOOK_PH.p, { w: HOOK_PH.w, yaw: HOOK_PH.yaw });
  const fy = { yaw: HOOK_PH.yaw };
  bubble(L, cam, X([0.1, 0.46, 0.14]), 'card', { ...fy, size: HB * (1 + 0.05 * pulse), layer: 4 });
  bubble(L, cam, X([0.1, -0.5, 0.14]), 'gray', { ...fy, title: TEST.raw.b.title_tag, size: HB, roll: wob, layer: 4, edge: K.red, edgeW: 5 });
  chip(L, cam, X([-0.52, 0.94, 0.22]), true, 0.32, 1 + 0.25 * pulse, { ...fy, layer: 6 });
  chip(L, cam, X([-0.52, -0.42, 0.22]), false, 0.32, 1, { ...fy, layer: 6, roll: wob * 1.5 });
}
// 1-3 + payoff: the bench. A server prints the page's HTML; a phone shows the link; app.js is a crate
const SV = { p: [-0.62, 0.33, -0.25], w: 1.25, h: 0.66, d: 0.9, yaw: 0.28 };
const RC = { p: [-0.62, 1.5, -0.33], w: 0.98, yaw: 0.28, pitch: -0.07 };
const RC_H = RC.w * RC_TH / RC_TW, RC_PX = RC.w / RC_TW;
const rcX = (lift = 0) => frame({ p: [RC.p[0], RC.p[1] + lift, RC.p[2]], yaw: RC.yaw, pitch: RC.pitch });
const slotLocal = (i) => [-RC.w / 2 + (80 + 300) * RC_PX, (RC_TH / 2 - SLOT_Y[i]) * RC_PX, 0.04];
const PH = { p: [0.78, 1.02, 0.32], w: 0.92, yaw: -0.34 };
const PH_H = PH.w * PHONE_TH / PHONE_TW;
const phX = frame({ p: PH.p, yaw: PH.yaw });
const BUB_AT = phX([0.03, 0.22, 0.09]), BUB_SIZE = 0.82;
const CR = { p: [0.08, 0.27, 0.98], s: 0.54, yaw: 0.36 };
const CR_TOP = [CR.p[0], CR.p[1] + CR.s / 2 + 0.03, CR.p[2]];
function server(L, cam, t, pulse = 0) {
  box(L, cam, SV.p, { w: SV.w, h: SV.h, depth: SV.d, tex: serverTex, color: K.slab, side: K.surface2, yaw: SV.yaw, shadowK: 0.5, gloss: 0.2, layer: 1,
    edge: pulse > 0.02 ? `rgba(5,223,114,${pulse})` : '#1F3050', edgeW: lerp(3, 10, pulse), texW: SV.w * 0.96, texH: SV.h * 0.9 });
}
function receipt(L, cam, kind, o = {}) {
  const lift = o.lift ?? 0;
  box(L, cam, [RC.p[0], RC.p[1] + lift, RC.p[2]], { w: RC.w, h: RC_H, depth: 0.02, tex: receiptTex(kind), color: K.paper, side: K.pale, yaw: RC.yaw, pitch: RC.pitch, sx: o.sx ?? 1,
    shadowK: 0, gloss: 0.12, layer: 2, edge: o.edge, edgeW: o.edgeW, sortP: [RC.p[0], RC.p[1], RC.p[2] - 0.2] });
}
function crate(L, cam, p, o = {}) {
  const s = CR.s;
  box(L, cam, p, { w: s, h: s, depth: s, tex: crateTex, color: K.amber, side: K.amberDeep, yaw: CR.yaw + (o.yaw || 0), roll: o.roll || 0, scale: o.scale ?? 1, sx: o.sx ?? 1, sy: o.sy ?? 1,
    shadowK: 0.5, gloss: 0.3, layer: 3, shadowY: p[1] - s / 2 });
}
// where each tile is at time t (on the receipt, flying, in the crate)
function tilesOnBench(L, cam, t, state) {
  const X = rcX(state.lift ?? 0);
  for (let i = 0; i < 2; i++) {
    const onRc = X(slotLocal(i)), inCr = [CR_TOP[0] + (i - 0.5) * 0.05, CR_TOP[1] + 0.04 + i * 0.07, CR_TOP[2]];
    let p = onRc, k = 1, roll = 0, glow = state.glow ?? 0;
    if (state.toCrate !== undefined) {                                   // receipt → crate, then sink into it
      const u = ev(t, state.toCrate + i * 0.12, 0.55), sink = ev(t, state.toCrate + 0.9 + i * 0.1, 0.35);
      p = hop(onRc, inCr, 0.45, easeOut(u)); p = [p[0], p[1] - 0.35 * easeIn(sink), p[2]]; k = 1 - easeIn(sink); roll = 0.4 * Math.sin(Math.PI * u);
    }
    if (state.fromCrate !== undefined) {                                  // crate → receipt (the fix)
      const rise = ev(t, state.fromCrate + i * 0.12, 0.3), u = ev(t, state.fromCrate + 0.25 + i * 0.12, 0.55);
      if (rise <= 0) continue;
      const start = [inCr[0], inCr[1] - 0.35 * (1 - easeOut(rise)), inCr[2]];
      p = u > 0 ? hop(start, onRc, 0.5, easeOut(u)) : start; k = easeOut(rise); roll = -0.4 * Math.sin(Math.PI * u);
    }
    if (k <= 0.01) continue;
    tile(L, cam, p, TILES[i], { yaw: RC.yaw, pitch: RC.pitch, scale: k * (1 + 0.1 * glow), roll, layer: 5, edge: glow > 0.05 ? `rgba(255,255,255,${glow})` : null, shadowK: 0 });
  }
}
// copies of the tiles hop from the receipt into the bubble (reading copies the tags)
function copiesToBubble(L, cam, t, t0, lift = 0) {
  const X = rcX(lift);
  for (let i = 0; i < 2; i++) {
    const u = ev(t, t0 + i * 0.28, 0.55); if (u <= 0 || u >= 1) continue;
    const p = hop(X(slotLocal(i)), BUB_AT, 0.55, ease(u));
    tile(L, cam, p, TILES[i], { yaw: lerp(RC.yaw, PH.yaw, u), scale: lerp(1, 0.55, easeIn(u)), roll: 0.3 * Math.sin(Math.PI * u), layer: 7, shadowK: 0 });
  }
}
const FLIP_D = 0.32;
function buildBench(L, cam, t, i) {
  const enter = i === SH.build ? easeOut(ev(t, SHOTS[SH.build] + 0.05, 0.5)) : 1;
  server(L, cam, t, i === SH.pay ? Math.sin(Math.PI * ev(t, T.server - 0.05, 0.6)) : 0);
  // the receipt: page A (tags in the HTML) until the app moves its tags into JavaScript; then page B
  const toB = i === SH.js ? ev(t, T.adds + 0.35, FLIP_D) : (i === SH.pay ? 1 : 0);
  const sends = i === SH.pay ? easeOut(ev(t, T.server - 0.05, 0.45)) * 0.08 - 0.08 * easeIn(ev(t, T.sends + 0.3, 0.4)) : 0;
  receipt(L, cam, toB < 0.5 ? 'a' : 'b', { sx: Math.max(0.02, Math.abs(Math.cos(Math.PI * toB))), lift: (enter - 1) * 1.2 + sends });
  // tiles
  if (i === SH.build) tilesOnBench(L, cam, t, { glow: Math.sin(Math.PI * ev(t, T.builds - 0.05, 0.6)) + Math.sin(Math.PI * ev(t, T.og - 0.05, 0.5)) * 0.8, lift: (enter - 1) * 1.2 });
  else if (i === SH.nojs) tilesOnBench(L, cam, t, {});
  else if (i === SH.js) tilesOnBench(L, cam, t, { toCrate: T.adds - 0.05 });
  else if (i === SH.pay) tilesOnBench(L, cam, t, { fromCrate: T.put - 0.05, lift: sends });
  if (i === SH.build) copiesToBubble(L, cam, t, T.like - 0.15);
  if (i === SH.pay) copiesToBubble(L, cam, t, T.then - 0.3, sends);
  // the phone and its bubble
  const pin = i === SH.build ? back(ev(t, T.apples - 0.08, 0.45)) : 1;
  phone(L, cam, PH.p, { w: PH.w, yaw: PH.yaw, scale: pin });
  if (pin > 0.05) {
    let from, to, f, badge = null;
    if (i === SH.build) { from = { kind: 'link' }; to = { kind: 'card' }; f = ev(t, T.image, FLIP_D); badge = { ok: true, k: back(ev(t, T.image + 0.3, 0.3)) }; }
    else if (i === SH.nojs) { from = to = { kind: 'card' }; f = 0; badge = { ok: true, k: 1 }; }
    else if (i === SH.js) { from = { kind: 'card' }; to = { kind: 'gray', title: TEST.raw.b.title_tag }; f = ev(t, T.never - 0.05, FLIP_D);
      badge = f < 0.5 ? { ok: true, k: 1 - ev(t, T.never - 0.2, 0.15) } : { ok: false, k: back(ev(t, T.them, 0.3)) }; }
    else { from = { kind: 'gray', title: TEST.raw.b.title_tag }; to = { kind: 'card' }; f = ev(t, T.shows - 0.05, FLIP_D);
      badge = f < 0.5 ? { ok: false, k: 1 - ev(t, T.shows - 0.2, 0.15) } : { ok: true, k: back(ev(t, T.up, 0.3)) }; }
    flipBubble(L, cam, BUB_AT, from, to, f, { yaw: PH.yaw, size: BUB_SIZE * pin, layer: 4 });
    const kind = (f < 0.5 ? from : to).kind, bh = bubH(kind) * BUB_SIZE;
    if (badge && badge.k > 0.01) chip(L, cam, phX([-0.38, 0.22 + bh / 2 + 0.02, 0.16]), badge.ok, 0.24, badge.k * pin, { yaw: PH.yaw, layer: 6 });
  }
  // app.js: drops in on "But"; a red ✗ on "don't run" (link previews do not run it); the tags go into it; the fix takes them out
  if (i >= SH.nojs) {
    const drop = i === SH.nojs ? ev(t, T.but - 0.05, 0.42) : 1, land = ev(drop, 0.85, 0.15), sq = Math.sin(Math.PI * land) * 0.14;
    const shake = i === SH.nojs ? Math.sin(clamp((t - T.js3) / 0.5) * Math.PI * 4) * 0.08 * (1 - ev(t, T.js3 + 0.2, 0.4)) * (t > T.js3 ? 1 : 0) : 0;
    const gulp = i === SH.js ? Math.sin(Math.PI * ev(t, T.adds + 0.9, 0.4)) * 0.1 : 0;
    const p = [CR.p[0], CR.p[1] + (1 - easeIn(drop)) * 1.3, CR.p[2]];
    crate(L, cam, p, { roll: shake, sx: 1 + sq + gulp, sy: 1 - sq + gulp });
    if (i === SH.nojs || i === SH.js) {
      const xk = i === SH.nojs ? back(ev(t, T.dont - 0.05, 0.3)) : 1 - ev(t, T.adds - 0.2, 0.2);
      if (xk > 0.01) chip(L, cam, frame({ p, yaw: CR.yaw })([CR.s * 0.32, CR.s * 0.38, CR.s / 2 + 0.04]), false, 0.26, xk, { yaw: CR.yaw, layer: 6 });
    }
  }
}
// 4 proof: our test. Chromium: both pages identical (the test's own screenshots). The preview library: 6 tags vs 0
function buildProof(L, cam, t) {
  const ref = refCam(CAM.proof), ka = back(ev(t, SHOTS[SH.proof] + 0.12, 0.45)), kb = back(ev(t, SHOTS[SH.proof] + 0.3, 0.45));
  card(L, cam, ref, 305, 1010, 3.0, 320, browserTex('a'), { scale: ka, yaw: 0.3, layer: 3 });
  card(L, cam, ref, 715, 1010, 3.0, 320, browserTex('b'), { scale: kb, yaw: -0.3, layer: 3 });
  const eq = back(ev(t, T.pixels - 0.05, 0.3));
  card(L, cam, ref, 510, 980, 2.7, 86, eqTex, { scale: eq, color: K.white, side: K.gray, layer: 7 });
  const lk = back(ev(t, T.library - 0.35, 0.35));
  card(L, cam, ref, 510, 1368, 2.8, 640, libTex, { scale: lk, color: K.navy, side: K.surface2, layer: 7, edge: K.blue, edgeW: 3 });
  const c6 = back(ev(t, T.six - 0.05, 0.3)), c0 = back(ev(t, T.zero - 0.05, 0.3));
  card(L, cam, ref, 305, 1462, 2.7, 320, countTex(NA, true), { scale: c6, color: K.green, side: K.greenDeep, layer: 8 });
  card(L, cam, ref, 715, 1462, 2.7, 320, countTex(NB, false), { scale: c0, color: K.red, side: K.redDeep, layer: 8 });
}

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
// push-in: the aim leads the dolly, so the bench pans out sideways before the camera closes in (keeps props off the headline)
const pushCam = (a, b, u) => ({ eye: mix3(a.eye, b.eye, ease(u)), at: mix3(a.at, b.at, ease(clamp(u * 1.7))), cy: lerp(a.cy, b.cy, ease(u)) });
const look = (at, dir, d, cy) => { const l = Math.hypot(...dir); return { eye: at.map((v, i) => v + dir[i] / l * d), at, cy }; };
const CAM = {                                                           // fitcam.mjs (key points inside the boxes noted there)
  hookA: [{ eye: [-0.777, 2.354, 3.726], at: [-0.063, 1.497, 0.154], cy: 1123 }, { eye: [-0.414, 2.19, 3.739], at: [-0.055, 1.472, 0.148], cy: 1128 }],   // fitcam, then lifted 42 px so the gray bubble clears y 1525
  hookB: [look([0, 1.0, 0], [0, 0.2, 1], 4.0, 1110), look([0, 1.0, 0], [0.03, 0.2, 1], 3.85, 1110)],
  build0: { eye: [0.96, 2.613, 3.53], at: [0.175, 1.542, -0.04], cy: 1100 },
  build1: { eye: [0.665, 2.486, 4.723], at: [0.111, 0.917, 0.109], cy: 1110 },
  nojs: { eye: [0.097, 2.777, 4.776], at: [0.097, 0.933, 0.166], cy: 1110 },
  js: { eye: [0.665, 2.486, 4.723], at: [0.111, 0.917, 0.109], cy: 1110 },
  proof: look([0, 1.0, 0], [0, 0.2, 1], 4.0, 1110),
  pay: { eye: [0.391, 2.494, 4.766], at: [0.112, 0.915, 0.122], cy: 1110 },
  phone: { eye: [-0.054, 1.928, 2.09], at: [0.738, 1.436, 0.33], cy: 1110 },
};
function camAt(t, i) {
  let c; const span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = HOOK_VARIANT === 'B' ? mixCam(CAM.hookB[0], CAM.hookB[1], ease(ev(t, ...span(i)))) : mixCam(CAM.hookA[0], CAM.hookA[1], ease(ev(t, ...span(i))));
  else if (i === SH.build) c = mixCam(CAM.build0, CAM.build1, ease(ev(t, T.like - 0.6, 1.0)));
  else if (i === SH.nojs) c = mixCam(CAM.build1, CAM.nojs, ease(ev(t, SHOTS[i], 0.9)));
  else if (i === SH.js) c = pushCam(mixCam(CAM.nojs, CAM.js, ease(ev(t, SHOTS[i], 0.9))), CAM.phone, ev(t, T.the4 - 0.35, 1.05));
  else if (i === SH.proof) c = orbit(CAM.proof, lerp(0.05, -0.04, ease(ev(t, ...span(i)))));
  else c = pushCam(orbit(CAM.pay, lerp(0.05, -0.03, ease(ev(t, ...span(i))))), CAM.phone, ev(t, T.then - 0.55, 1.05));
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
  floor(ctx, cam, FLOOR, { at: [0, 0, 0.2], radius: 6, strength: 0.2 });
  horizonFog(ctx, cam);
  const L = [];
  if (i === SH.hook) buildHook(L, cam, t);
  else if (i === SH.proof) buildProof(L, cam, t);
  else buildBench(L, cam, t, i);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
const HOOK_MAXW = 800;
export const HOOK_LINES = HOOK_VARIANT === 'B' ? ['LOOKS PERFECT.', 'NO CARD?'] : ['SAME PAGE.', 'NO CARD?'];
function headlines(ctx, t) {
  if (t < SHOTS[SH.build] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.build] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit(HOOK_LINES[0], 150), fit(HOOK_LINES[1], 150));
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.red, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('TAGS IN THE HTML', 620, 120, T.tags2 - 0.06, { t1: SHOTS[SH.nojs] - HEAD_OUT, color: K.blue });
  hl('NO JAVASCRIPT', 620, 124, T.dont - 0.06, { t1: SHOTS[SH.js] - HEAD_OUT, color: K.red });
  hl('TAGS ADDED BY JS', 620, 120, T.adds - 0.06, { t1: T.the4 - 0.4, color: K.amber });
  hl('NEVER SEEN', 620, 124, T.the4 - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.red });
  hl('SAME PIXELS', 620, 124, T.same5 - 0.06, { t1: T.six - 0.4, color: K.white });
  hl(`${NA} TAGS vs ${NB}`, 620, 124, T.six - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.amber });
  hl('TAGS IN SERVER HTML', 620, 116, T.put - 0.06, { t1: T.then - 0.4, color: K.blue });
  hl('CARD SHOWS UP', 620, 124, T.then - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['Same page, two links.'] },
  { t0: T.only, lines: ['Only one gets', 'a preview card.'] },
  { t0: T.why, lines: ['Why?'] },
  { t0: VL('L2').t0, lines: ['Apple’s Messages builds it', 'from tags in the HTML,'] },
  { t0: T.like, lines: ['like og:image.'] },
  { t0: VL('L3').t0, lines: ['But link previews', 'don’t run JavaScript.'] },
  { t0: VL('L4').t0, lines: ['This app adds its tags', 'with JavaScript.'] },
  { t0: T.the4, lines: ['The preview', 'never sees them.'] },
  { t0: VL('L5').t0, lines: ['Our test: same pixels', 'in a browser.'] },
  { t0: T.a5, lines: ['A preview library:', 'six tags here, zero there.'] },
  { t0: VL('L6').t0, lines: ['The fix: put the tags in', 'the HTML your server sends.'] },
  { t0: VL('L7').t0, lines: ['Then the card shows up.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(T.preview1 - 0.05, 'pop'); add(T.why - 0.05, 'tap');
  add(T.apples - 0.08, 'slide', { soft: true }); add(T.builds - 0.05, 'tick'); add(T.og - 0.05, 'tick');
  add(T.like - 0.15, 'hop'); add(T.like + 0.13, 'hop'); add(T.image, 'swish2'); add(T.image + 0.3, 'confirm');
  add(T.but - 0.05 + 0.42 * 0.88, 'drop'); add(T.dont - 0.05, 'reject');
  add(T.adds - 0.05, 'hop'); add(T.adds + 0.35, 'paper'); add(T.adds + 0.9, 'slot'); add(T.never - 0.05, 'swish2'); add(T.them, 'reject');
  add(SHOTS[SH.proof] + 0.12, 'slide', { soft: true }); add(T.pixels - 0.05, 'tick'); add(T.library - 0.35, 'pop'); add(T.six - 0.05, 'confirm'); add(T.zero - 0.05, 'reject');
  add(T.put - 0.05, 'hop'); add(T.put + 0.7, 'slot'); add(T.server - 0.05, 'clack', { soft: true }); add(T.then - 0.3, 'hop'); add(T.shows - 0.05, 'swish2'); add(T.up, 'chime');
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
export const DEV = { CAM, camAt, SHOTS, SH, T, SV, RC, RC_H, PH, PH_H, CR, BUB_AT, BUB_SIZE, HOOK_PH, HB, rcX, slotLocal, phX };
