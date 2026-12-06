// Tensorblue 30s english-33 · episode 01 — "One emoji. 11 characters?" (why one family emoji counts as eleven characters
// in a chat app: it is four people joined by three zero width joiners = seven code points; JavaScript strings are UTF-16,
// so each person is two code units and String.length says 11; cut at 10 and the last person breaks; Telegram's Bot API
// measures formatting entities in the same UTF-16 units; count graphemes and never cut inside one)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// Every number on screen comes from demo/out/emoji-test.json (our Node test); the units, code points and the cut result
// drawn here are asserted against it. The family glyph is our own drawing, not a platform emoji font.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, hop } from './toy3d.mjs';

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
const TEST = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/emoji-test.json'), 'utf8'));
const CNT = TEST.counts;
if (CNT.length_utf16_code_units !== 11 || CNT.code_points !== 7 || CNT.graphemes !== 1) throw new Error('test counts changed (narration says eleven / seven / one)');
const UNITS = TEST.utf16_code_units, CPS = TEST.code_points;
if (UNITS.length !== 11 || CPS.length !== 7 || CPS.flatMap((c) => c.utf16).join() !== UNITS.join()) throw new Error('units do not match code points');
const KIND_OF = { MAN: 'man', WOMAN: 'woman', GIRL: 'girl', BOY: 'boy' };
CPS.forEach((c, i) => {                                                   // the shape the stage draws: person, ZWJ, person, ...
  const z = c.name === 'ZERO WIDTH JOINER';
  if (z !== (i % 2 === 1) || c.utf16.length !== (z ? 1 : 2) || (!z && !KIND_OF[c.name])) throw new Error('sequence shape changed');
});
const PEOPLE = CPS.filter((c, i) => i % 2 === 0).map((c) => ({ kind: KIND_OF[c.name], cp: c.cp, hi: c.utf16[0], lo: c.utf16[1] }));
const ZWJ = CPS[1];
const CUT = TEST.cut_at_10, RT = CUT.after_utf8_round_trip;
if (CUT.length !== 10 || CUT.well_formed || CUT.utf16_code_units.join() !== UNITS.slice(0, 10).join()) throw new Error('cut result changed');
if (CUT.graphemes.length !== 2 || CUT.graphemes[1].code_units.join() !== UNITS[9] || CUT.graphemes[1].well_formed) throw new Error('cut graphemes changed');
if (RT.slice(0, 6).join() !== CPS.slice(0, 6).map((c) => c.cp).join() || RT[6] !== 'U+FFFD' || RT.length !== 7) throw new Error('round trip changed (family of three + ZWJ + U+FFFD)');
if (!TEST.safe_cut_at_10.keeps_whole_emoji_or_nothing) throw new Error('safe cut changed');
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  paper: '#F4F7FC', amber: '#FFB900', amberDeep: '#A77A06', rack: '#0C1834', rackSide: '#07101F' };
const T = {
  one: VW('L1', 'one'), emoji1: VW('L1', 'emoji'), eleven1: VW('L1', 'eleven'), chars1: VW('L1', 'characters'), why: VW('L1', 'why'),
  family: VW('L2', 'family'), four: VW('L2', 'four'), people2: VW('L2', 'people'), joined: VW('L2', 'joined'), invisible: VW('L2', 'invisible'), glue: VW('L2', 'glue'),
  seven: VW('L3', 'seven'), points: VW('L3', 'points'), all: VW('L3', 'all'),
  js: VW('L4', 'javascript'), stores: VW('L4', 'stores'), each: VW('L4', 'each'), two: VW('L4', 'two'), halves: VW('L4', 'halves'), so: VW('L4', 'so'),
  length4: VW('L4', 'length'), eleven4: VW('L4', 'eleven'),
  test: VW('L5', 'test'), node: VW('L5', 'node'), length5: VW('L5', 'length'), one5: VW('L5', 'one'), screen: VW('L5', 'screen'), cut5: VW('L5', 'cut'),
  ten: VW('L5', 'ten'), breaks: VW('L5', 'breaks'),
  telegram: VW('L6', "telegram's"), api: VW('L6', 'api'), measures: VW('L6', 'measures'), formatting: VW('L6', 'formatting'), units: VW('L6', 'units'),
  building: VW('L7', 'building'), chat: VW('L7', 'chat'), count: VW('L7B', 'count'), see: VW('L7B', 'see'), never: VW('L7B', 'never'), cut7: VW('L7B', 'cut'),
  inside: VW('L7B', 'inside'), emoji7: VW('L7B', 'emoji'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, people: 1, points: 2, halves: 3, proof: 4, tg: 5, pay: 6, cta: 7 };
const WIPES = [SHOTS[SH.tg], SHOTS[SH.pay]];                             // new sets get the blue wipe; the rack shots are one continuous stage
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
// our own family pictograms (not an emoji font): amber figures with a navy outline so overlapping people separate
function person(g, kind, cx, base, hgt) {
  const kid = kind === 'girl' || kind === 'boy', r = hgt * (kid ? 0.215 : 0.19), hy = base - hgt + r;
  const bw = hgt * (kid ? 0.54 : 0.47), bt = hy + r + hgt * 0.05, o = Math.max(3, hgt * 0.04);
  const disc = (x, y, rad) => { g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill(); };
  const body = (pad) => { const x0 = cx - bw / 2 - pad, x1 = cx + bw / 2 + pad, y0 = bt - pad, rad = bw * 0.45 + pad;
    g.beginPath(); g.moveTo(x0, base); g.lineTo(x0, y0 + rad); g.quadraticCurveTo(x0, y0, x0 + rad, y0); g.lineTo(x1 - rad, y0); g.quadraticCurveTo(x1, y0, x1, y0 + rad); g.lineTo(x1, base); g.closePath(); g.fill(); };
  const hairBack = (pad) => {
    if (kind === 'woman') { rr(g, cx - r * 1.25 - pad, hy - r * 1.14 - pad, r * 2.5 + 2 * pad, r * 2.55 + 2 * pad, r * 1.15 + pad); g.fill(); }
    if (kind === 'girl') { disc(cx - r * 1.12, hy + r * 0.1, r * 0.5 + pad); disc(cx + r * 1.12, hy + r * 0.1, r * 0.5 + pad); }
  };
  g.fillStyle = K.navy; hairBack(o); body(o); disc(cx, hy, r + o);
  if (kind === 'boy') { g.beginPath(); g.moveTo(cx - r * 0.25 - o, hy - r * 0.85); g.lineTo(cx + r * 0.1, hy - r * 1.45 - o); g.lineTo(cx + r * 0.4 + o, hy - r * 0.85); g.fill(); }
  g.fillStyle = K.amberDeep; hairBack(0);
  if (kind === 'boy') { g.beginPath(); g.moveTo(cx - r * 0.25, hy - r * 0.8); g.lineTo(cx + r * 0.1, hy - r * 1.42); g.lineTo(cx + r * 0.4, hy - r * 0.8); g.fill(); }
  g.fillStyle = K.amber; body(0); disc(cx, hy, r);
  g.save(); g.beginPath(); g.arc(cx, hy, r, 0, Math.PI * 2); g.clip();            // hair cap
  g.fillStyle = K.amberDeep; const cap = { man: 0.32, woman: 0.2, girl: 0.28, boy: 0.3 }[kind];
  g.fillRect(cx - r, hy - r, 2 * r, r * (1 - cap));
  g.restore();
  g.fillStyle = K.navy; disc(cx - r * 0.36, hy + r * 0.18, r * 0.11); disc(cx + r * 0.36, hy + r * 0.18, r * 0.11);
}
// a family group inside a box: adults behind, children in front (the order the code points name them)
function family(g, kinds, x0, y0, w, h) {
  const at = { man: [0.3, 0.8, 0.58], woman: [0.7, 0.8, 0.58], girl: kinds.length === 3 ? [0.5, 0.9, 0.42] : [0.4, 0.9, 0.42], boy: [0.61, 0.9, 0.42] };
  for (const k of kinds) { const [cx, by, hh] = at[k]; person(g, k, x0 + cx * w, y0 + by * h, hh * h); }
}
const famTex = (kinds) => cached(`fam|${kinds}`, 640, 640, (g, w, h) => { g.fillStyle = K.navy; g.fillRect(0, 0, w, h); family(g, kinds, 0, 0, w, h); });
const FAM4 = PEOPLE.map((p) => p.kind), FAM3 = FAM4.slice(0, 3);
// one person per block: the figure, then the code point (shots 2-3) or its two UTF-16 code units (shot 4 on)
const figTex = (kind) => cached(`fig|${kind}`, 620, 640, (g, w) => { g.fillStyle = K.navy; g.fillRect(0, 0, w, 640); const kid = kind === 'girl' || kind === 'boy'; person(g, kind, w / 2, 618, kid ? 400 : 500); });
const band = (g, w, label, bg, fg, size = 70) => { g.fillStyle = bg; g.fillRect(0, 640, w, 160); g.fillStyle = fg; g.font = `${size}px JBM`; g.textAlign = 'center'; g.fillText(label, w / 2, 746); };
const personTex = (kind, label) => cached(`p|${kind}|${label}`, 620, 800, (g, w) => { g.drawImage(figTex(kind), 0, 0); band(g, w, label, K.surface2, K.amber); });
const halfTex = (kind, side, label, fg) => cached(`h|${kind}|${side}|${label}|${fg}`, 310, 800, (g, w) => {
  g.drawImage(figTex(kind), side === 'L' ? 0 : -310, 0); band(g, w, label, fg === K.red ? K.redDeep : K.surface2, fg === K.red ? K.white : fg);
});
const zwjTex = (label) => cached(`z|${label}`, 300, 800, (g, w) => {
  g.fillStyle = K.pale; g.fillRect(0, 0, w, 640); g.fillStyle = K.blueDeep; g.font = '120px IDXB'; g.textAlign = 'center';
  ['Z', 'W', 'J'].forEach((s, i) => g.fillText(s, w / 2, 230 + i * 140));
  band(g, w, label, K.gray, K.ink, label.length > 4 ? 56 : 70);
});
const numTex = (n, bg, fg) => labelTex(String(n), bg, fg, 300, 300, 180);
const counterTex = (label, n, bg, fg, sub) => cached(`ctr|${label}|${n}|${bg}`, 900, 560, (g, w) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, 560); g.textAlign = 'center';
  g.fillStyle = sub; g.font = '104px InterSB'; g.fillText(label, w / 2, 140);
  g.fillStyle = fg; g.font = '290px IDXB'; g.fillText(String(n), w / 2, 465);
});
// the Node test card: the test's own numbers
const CARD_H = 820;
const termTex = (stage) => cached(`term|${stage}`, 1500, CARD_H, (g, w) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, CARD_H); g.textAlign = 'left';
  g.fillStyle = K.gray; g.font = '66px InterSB'; g.fillText(`Node ${TEST.node.replace(/^v/, '').split('.')[0]} · our test`, 80, 115);
  g.fillStyle = K.pale; g.font = '100px JBM'; g.fillText('s =', 80, 268);                       // the input: the family emoji
  g.save(); rr(g, 330, 168, 130, 130, 26); g.clip(); g.fillStyle = K.navy; g.fillRect(330, 168, 130, 130); family(g, FAM4, 330, 168, 130, 130); g.restore();
  g.fillStyle = K.navy; g.fillRect(60, 335, w - 120, 6);
  const row = (label, val, col, y) => { g.textAlign = 'left'; g.fillStyle = K.pale; g.font = '100px JBM'; g.fillText(label, 80, y); g.textAlign = 'right'; g.fillStyle = col; g.font = '190px IDXB'; g.fillText(String(val), w - 90, y + 22); };
  if (stage >= 1) row('s.length', CNT.length_utf16_code_units, K.red, 505);
  if (stage >= 2) row('graphemes', CNT.graphemes, K.green, 710);
});
// a drawn replacement character (U+FFFD is a diamond with a question mark; red here for the error)
function replacement(g, cx, cy, s) {
  g.fillStyle = K.red; g.beginPath(); g.moveTo(cx, cy - s); g.lineTo(cx + s, cy); g.lineTo(cx, cy + s); g.lineTo(cx - s, cy); g.closePath(); g.fill();
  g.fillStyle = K.white; g.font = `${Math.round(s * 1.15)}px IDXB`; g.textAlign = 'center'; g.fillText('?', cx, cy + s * 0.4);
}
// what the cut leaves, as the test measured it: the family of three, a ZWJ, and a lone half that UTF-8 turns into U+FFFD
const resultTex = cached('result', 1500, CARD_H, (g, w) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, CARD_H); g.textAlign = 'left';
  g.fillStyle = K.gray; g.font = '84px JBM'; g.fillText('s.slice(0, 10)', 80, 130);
  g.save(); rr(g, 120, 200, 460, 460, 74); g.clip(); g.fillStyle = K.navy; g.fillRect(120, 200, 460, 460); family(g, FAM3, 120, 200, 460, 460); g.restore();
  replacement(g, 840, 430, 210);
  g.fillStyle = K.gray; g.font = '58px InterSB'; g.textAlign = 'left'; g.fillText(`lone half ${UNITS[9]} → ${RT[6]}`, 120, 765);
});
// Telegram Bot API, MessageEntity (verbatim field descriptions)
const SLIP = [['offset', 'Offset in ', 'UTF-16 code units', ''], ['', 'to the start of the entity', '', ''], ['length', 'Length of the entity in', '', ''], ['', '', 'UTF-16 code units', '']];
function slipTex(hl) {
  return cached(`slip|${hl}`, 1400, 900, (g, w, h) => {
    g.fillStyle = K.paper; g.fillRect(0, 0, w, h); g.textAlign = 'left';
    g.fillStyle = K.grayDark; g.font = '70px InterSB'; g.fillText('MessageEntity', 70, 120);
    const fld = (name, y) => { g.fillStyle = K.ink; g.font = '76px JBM'; g.fillText(name, 70, y); g.fillStyle = K.grayDark; g.font = '62px InterSB'; g.fillText('Integer', 420, y); };
    const ln = (pre, key, y) => { g.font = '78px InterSB'; const pw = pre ? g.measureText(pre).width : 0, kw = key ? g.measureText(key).width : 0;
      if (hl && key) { g.fillStyle = 'rgba(59,130,246,0.18)'; g.fillRect(70 + pw - 12, y - 70, kw + 24, 96); }
      if (pre) { g.fillStyle = K.ink; g.fillText(pre, 70, y); }
      if (key) { g.fillStyle = hl ? K.blue : K.ink; g.fillText(key, 70 + pw, y); } };
    fld('offset', 250); ln('Offset in ', 'UTF-16 code units', 355); ln('to the start of the entity', '', 455);
    fld('length', 610); ln('Length of the entity in', '', 715); ln('', 'UTF-16 code units', 815);
  });
}
// the chat composer: a message field with a caret and a send button
const composerTex = cached('composer', 1500, 380, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
  g.fillStyle = K.blue; g.fillRect(560, 105, 12, 170);
  g.fillStyle = K.grayDark; g.font = '76px InterSB'; g.textAlign = 'left'; g.fillText('Message', 620, 218);
  g.fillStyle = K.blue; g.beginPath(); g.arc(w - 170, h / 2, 110, 0, Math.PI * 2); g.fill();
  g.fillStyle = K.white; g.beginPath(); g.moveTo(w - 215, h / 2 - 60); g.lineTo(w - 100, h / 2); g.lineTo(w - 215, h / 2 + 60); g.lineTo(w - 195, h / 2); g.closePath(); g.fill();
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
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, texW, texH, layer = 0 } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, layer, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - p[1] / 3.4));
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

// ================================= the rack (the string, one tile per unit) =================================
const P_W = 0.62, U_W = 0.30, U_H = 0.80, U_D = 0.16, GAP = 0.08, SGAP = 0.04, RACK_TOP = 0.14, UY = RACK_TOP + U_H / 2, LEAN = -0.08;
function rowX(ws, gaps) { let x = -(ws.reduce((a, b) => a + b, 0) + gaps.reduce((a, b) => a + b, 0)) / 2; return ws.map((w, i) => { const c = x + w / 2; x += w + (gaps[i] || 0); return c; }); }
const X7 = rowX([P_W, U_W, P_W, U_W, P_W, U_W, P_W], Array(6).fill(GAP));                  // seven code points
const X11 = rowX(Array(11).fill(U_W), [SGAP, GAP, GAP, SGAP, GAP, GAP, SGAP, GAP, GAP, SGAP]);  // eleven UTF-16 code units
const CHIP_Y = UY + U_H / 2 + 0.2, CUT_X = (X11[9] + X11[10]) / 2;
const FALL_TO = [X11[10] + 0.32, U_D / 2 + 0.004, 0.62];                        // where the cut-off half lands on the desk
// family tile (the emoji as one glyph) — where it stands in each hook candidate
const TILE_A = { p: [0, 0.72, 1.3], w: 1.2 }, TILE_B = { p: [0, 1.72, 0.25], w: 1.0 };
const TILE = HOOK_VARIANT === 'B' ? TILE_B : TILE_A;
const TILE_REST = HOOK_VARIANT === 'B' ? TILE_B : { p: [-0.12, 1.3, 0.25], w: 0.95 };   // on "This family" the tile glides back above the rack, then pops into four
const FIG_OFF = { man: [-0.2, 0.06], woman: [0.2, 0.06], girl: [-0.1, -0.16], boy: [0.11, -0.16] };   // figure centres in the tile, in tile widths

// time plan for the continuous rack stage
const HOP0 = T.four - 0.12, HOPD = 0.62, HOPS = 0.15, TILE_MOVE = 0.85;                    // the four people jump out of the tile
const GLUE0 = T.invisible - 0.12, GLUES = 0.17, GLUED = 0.42;              // the three joiners drop in
const P7 = (k) => T.seven - 0.06 + k * 0.13;                                 // code point numbers 1..7
const SPLIT = [T.two - 0.1, T.halves + 0.3, T.halves + 0.43, T.halves + 0.56];   // the man splits in the close-up, the rest as the camera pulls back
const U11 = (k) => T.so + 0.02 + k * 0.064;                                  // code unit numbers 1..11
const BLADE_IN = T.cut5 - 0.12, BLADE_HIT = T.ten + 0.06, BREAK = T.breaks - 0.06;
function rackState(t) {
  const B = HOOK_VARIANT === 'B';
  if (t < SHOTS[SH.people]) return B ? { bar: 1, persons: [1, 1, 1, 1], glue: [1, 1, 1], split: [1, 1, 1, 1], c7: Array(7).fill(0), c11: Array(11).fill(1), pulse11: ev(t, T.eleven1 - 0.05, 0.12) * (1 - ev(t, T.eleven1 + 0.1, 0.4)) } : null;
  const hide = 1;
  return {
    bar: B ? 1 : easeOut(ev(t, SHOTS[SH.people] + 0.02, 0.45)),
    persons: PEOPLE.map((_, i) => ev(t, HOP0 + i * HOPS, HOPD)),
    glue: [0, 1, 2].map((j) => ev(t, GLUE0 + j * GLUES, GLUED)),
    split: SPLIT.map((s) => ease(ev(t, s, 0.34))),
    c7: X7.map((_, k) => back(ev(t, P7(k), 0.25)) * (1 - ev(t, SHOTS[SH.halves] + 0.05, 0.22))),
    c11: X11.map((_, k) => back(ev(t, U11(k), 0.25))),
    blade: t >= BLADE_IN ? { k: back(ev(t, BLADE_IN, 0.3)) * (1 - ev(t, BREAK + 0.55, 0.3)), drop: easeIn(ev(t, T.ten - 0.06, 0.12)), lift: ease(ev(t, BREAK + 0.25, 0.4)) } : null,
    broken: ev(t, BREAK, 0.12), fall: ev(t, BREAK, 0.55), hide,
  };
}
function rack(L, cam, st, t) {
  if (!st) return;
  if (st.bar > 0.01) box(L, cam, [0, RACK_TOP / 2, 0.03], { w: 4.45, h: RACK_TOP, depth: 0.5, color: K.rack, side: K.rackSide, sx: st.bar, shadowK: 0.3, gloss: 0.08, layer: 0 });
  const tileOf = (kind) => { const o = FIG_OFF[kind], R = TILE_REST; return [R.p[0] + o[0] * R.w, R.p[1] + o[1] * R.w, R.p[2] + 0.12]; };
  const split = st.split, mixX = (x7, x11, k) => lerp(x7, x11, k);
  const base = { depth: U_D, pitch: LEAN, shadowK: 0.25, gloss: 0.22, layer: 2 };
  PEOPLE.forEach((pp, i) => {
    const hk = st.persons[i]; if (hk <= 0) return;
    const sk = split[i], slot = [X7[2 * i], UY, 0];
    if (sk <= 0) {                                                          // one block per person: it hops out of the family tile into its slot
      const e = easeOut(hk), p = hk >= 1 ? slot : hop(tileOf(pp.kind), slot, 0.55, e);
      const land = ev(hk, 0.82, 0.18), sq = Math.sin(Math.PI * land) * 0.12;
      box(L, cam, p, { ...base, w: P_W, h: U_H, tex: personTex(pp.kind, pp.cp), color: K.navy, side: K.amberDeep, edge: K.amber, edgeW: 3, scale: lerp(0.42, 1, e), sx: 1 + sq, sy: 1 - sq, yaw: (1 - e) * (i % 2 ? -0.6 : 0.6), alpha: st.hide });
      return;
    }
    for (const [side, u] of [['L', 3 * i], ['R', 3 * i + 1]]) {             // two UTF-16 halves
      if (u === 10 && st.fall > 0) {                                       // the cut-off half falls to the desk, face up
        const f = st.fall, e = easeIn(f), x0 = X11[10];
        const p = [lerp(x0, FALL_TO[0], f), lerp(UY, FALL_TO[1], e) + 0.25 * Math.sin(Math.PI * Math.min(1, f * 1.4)) * (1 - f), lerp(0, FALL_TO[2], f)];
        const bounce = ev(f, 0.999, 0.001);
        box(L, cam, p, { ...base, w: U_W, h: U_H, tex: halfTex(pp.kind, side, pp.lo, K.white), color: K.navy, side: K.amberDeep, pitch: lerp(LEAN, -Math.PI / 2, ease(f)), roll: -0.5 * f, alpha: 1 - 0.35 * bounce, layer: 1 });
        continue;
      }
      const x7 = X7[2 * i] + (side === 'L' ? -1 : 1) * (U_W + 0.02) / 2, x = mixX(x7, X11[u], sk);
      const red = u === 9 ? st.broken : 0, shake = red > 0 ? Math.sin(t * 60) * 0.012 * (1 - ev(t, BREAK + 0.15, 0.3)) : 0;
      const label = side === 'L' ? pp.hi : pp.lo, fg = red > 0.5 ? K.red : side === 'L' ? K.blue : K.white;
      box(L, cam, [x + shake, UY + 0.13 * Math.sin(Math.PI * sk), 0], { ...base, w: U_W, h: U_H, tex: halfTex(pp.kind, side, label, fg), color: K.navy, side: red > 0.5 ? K.redDeep : K.amberDeep,
        edge: red > 0.5 ? K.red : K.amber, edgeW: red > 0.5 ? 6 : 3, alpha: st.hide });
    }
  });
  [0, 1, 2].forEach((j) => {                                                 // the joiners: invisible glue that becomes visible as it lands
    const g = st.glue[j]; if (g <= 0) return;
    const k = (split[j] + split[j + 1]) / 2, x = mixX(X7[2 * j + 1], X11[3 * j + 2], k), e = easeIn(g);
    const p = [x, lerp(UY + 0.75, UY, e), 0], land = ev(g, 0.85, 0.15), sq = Math.sin(Math.PI * land) * 0.1;
    box(L, cam, p, { ...base, w: U_W, h: U_H, tex: zwjTex(k > 0.5 ? ZWJ.utf16[0] : ZWJ.cp), color: K.pale, side: K.gray, alpha: clamp(g * 1.6) * 0.9 * st.hide, gloss: 0.5, sx: 1 + sq, sy: 1 - sq });
  });
  const fc = facing(cam), cw = 0.25;
  X7.forEach((x, k) => { const c = st.c7[k]; if (c > 0.01) box(L, cam, [x, CHIP_Y, 0.03], { w: cw, h: cw, depth: 0.04, tex: numTex(k + 1, K.blue, K.white), color: K.blue, side: K.blueDeep, scale: c, shadowK: 0, layer: 6, ...fc }); });
  X11.forEach((x, k) => {
    let c = st.c11[k]; if (k === 10) c *= 1 - ev(t, BREAK, 0.1);
    if (c <= 0.01) return;
    const red = k === 9 && st.broken > 0.5, pulse = st.pulse11 ? 1 + 0.18 * st.pulse11 * Math.sin(Math.PI * clamp((k + 1) / 11)) : 1;
    box(L, cam, [x, CHIP_Y, 0.03], { w: cw, h: cw, depth: 0.04, tex: numTex(k + 1, red ? K.red : K.navy, K.white), color: red ? K.red : K.navy, side: red ? K.redDeep : K.surface2, scale: c * pulse, shadowK: 0, layer: 6, edge: red ? null : K.blue, edgeW: 2, alpha: st.hide, ...fc });
  });
  if (st.blade && st.blade.k > 0.01) {                                      // the cut at 10: a blade drops into the gap between unit 10 and unit 11
    const b = st.blade, y = lerp(UY + 1.6, UY + 0.32, b.drop) + 1.2 * b.lift;
    blade(L, cam, [CUT_X, y, 0.0], b.k, 0, -Math.PI / 2, 1.2);
  }
}
// a guillotine blade: its flat face looks along the row (-x), toward the camera side; slanted cutting edge in red
const BLADE_PTS = [[0.31, 0.55], [-0.31, 0.55], [-0.31, -0.42], [0.31, -0.6]];
function blade(L, cam, p, k, roll, yaw = -Math.PI / 2, size = 1) {
  if (k <= 0.01) return;
  box(L, cam, p, { w: 0.62 * size, h: 1.15 * size, depth: 0.04, pts: BLADE_PTS.map(([x, y]) => [x * size, y * size]), color: K.pale, side: K.gray, scale: k, shadowK: 0, gloss: 0.7, layer: 4, edge: K.red, edgeW: 5, yaw, roll });
  const hy = (0.55 + 0.2) * size * k;                                     // the handle on top, so it reads as a cleaver
  box(L, cam, [p[0] - Math.sin(roll) * hy * Math.cos(yaw), p[1] + Math.cos(roll) * hy, p[2] + Math.sin(roll) * hy * Math.sin(yaw)], { w: 0.16 * size, h: 0.4 * size, depth: 0.12 * size, color: K.blueDeep, side: K.navy, scale: k, shadowK: 0, gloss: 0.3, layer: 4, yaw, roll });
}
function famTile(L, cam, p, w, o = {}) {
  box(L, cam, p, { w, h: w, depth: o.depth ?? 0.22, tex: famTex(o.kinds || FAM4), color: K.navy, side: K.surface2, scale: o.scale ?? 1, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0,
    shadowK: o.shadowK ?? 0.5, gloss: 0.3, layer: o.layer ?? 3, edge: o.edge ?? 'rgba(216,227,245,0.55)', edgeW: o.edgeW ?? 4, pts: rrectPts(w, w, w * 0.2, 5), alpha: o.alpha ?? 1 });
}

// ================================= shots =================================
// 1 hook (frame 0 = the thumbnail) + 2 people + 3 points + 4 halves + 5 proof: one continuous stage
function buildRackStage(L, cam, t) {
  const st = rackState(t);
  // the family tile: one glyph; it pops as the four people jump out of it
  const out = ev(t, HOP0 - 0.05, 0.3);
  if (out < 1) {
    const wob = Math.sin(clamp((t - T.why + 0.05) / 0.5) * Math.PI * 3) * 0.08 * (1 - ev(t, T.why + 0.1, 0.5)) * (t > T.why - 0.05 ? 1 : 0);
    const k = (1 + 0.1 * Math.sin(Math.PI * out)) * (1 - easeIn(out));
    const mv = ease(ev(t, SHOTS[SH.people], TILE_MOVE));
    famTile(L, cam, mix3(TILE.p, TILE_REST.p, mv), lerp(TILE.w, TILE_REST.w, mv), { scale: k, yaw: HOOK_VARIANT === 'A' ? lerp(lerp(-0.2, -0.3, ease(ev(t, 0, SHOTS[1]))), -0.45, mv) : 0, roll: wob, layer: 3 });
    if (HOOK_VARIANT === 'A') {                                            // the counter: what String.length says
      const ref = refCam(CAM.hookA[0]), pulse = ev(t, T.eleven1 - 0.05, 0.12) * (1 - ev(t, T.eleven1 + 0.1, 0.4));
      card(L, cam, ref, 725, 905, 2.2, 260, counterTex('length', CNT.length_utf16_code_units, K.red, K.white, 'rgba(255,255,255,0.86)'),
        { color: K.red, side: K.redDeep, scale: (1 + 0.08 * pulse) * (1 - easeIn(ev(t, SHOTS[SH.people] - 0.05, 0.25))), yaw: 0.1, layer: 9 });
    }
  }
  rack(L, cam, st, t);
  if (t >= SHOTS[SH.halves] - 0.5 && t < T.eleven4 + 0.3) {               // "JavaScript": the string type card above the man
    const ref = refCam(CAM.close), k = back(ev(t, T.js - 0.08, 0.35)) * (1 - easeIn(ev(t, T.so - 0.15, 0.25)));
    card(L, cam, ref, 520, 805, 2.4, 640, labelTex('JavaScript · UTF-16', K.blue, K.white, 1900, 260, 130), { color: K.blue, side: K.blueDeep, scale: k });
  }
  if (t >= T.eleven4 - 0.2 && t < SHOTS[SH.proof] + 0.6) {                // "length says eleven"
    const ref = refCam(CAM.rack2), k = back(ev(t, T.eleven4 - 0.05, 0.35)) * (1 - easeIn(ev(t, SHOTS[SH.proof] - 0.12, 0.24)));
    card(L, cam, ref, 510, 900, 3.4, 330, counterTex('length', CNT.length_utf16_code_units, K.red, K.white, 'rgba(255,255,255,0.86)'), { color: K.red, side: K.redDeep, scale: k });
  }
  if (t >= SHOTS[SH.proof]) {                                              // the Node test card, then what the cut leaves
    const ref = refCam(CAM.proof), k = back(ev(t, SHOTS[SH.proof] + 0.3, 0.4));
    const stage = t >= T.one5 - 0.05 ? 2 : t >= T.length5 - 0.05 ? 1 : 0, sw = ev(t, BREAK, 0.3);
    const flip = Math.abs(Math.cos(Math.PI * sw));
    card(L, cam, ref, 510, 872, 3.0, 700, sw < 0.5 ? termTex(stage) : resultTex, { scale: k, sx: Math.max(0.02, flip), edge: sw >= 0.5 ? K.red : null, edgeW: 5 });
  }
}
// 6 Telegram: the Bot API's MessageEntity offsets and lengths are in UTF-16 code units
function buildTelegram(L, cam, t) {
  const a = easeOut(ev(t, SHOTS[SH.tg] + 0.02, 0.45));
  box(L, cam, [0, 1.16, 0.2], { w: 2.1, h: 2.1 * 900 / 1400, depth: 0.03, tex: slipTex(t >= T.measures - 0.1), color: K.paper, side: K.gray, scale: a, shadowK: 0.35, gloss: 0.15, yaw: -0.06 });
  const ck = back(ev(t, T.telegram - 0.05, 0.35));
  if (ck > 0.01) box(L, cam, [-0.15, 1.98, 0.32], { w: 1.5, h: 0.24, depth: 0.05, tex: labelTex('Telegram Bot API', K.blue, K.white, 1700, 272, 130), color: K.blue, side: K.blueDeep, scale: ck, shadowK: 0, layer: 8 });
  // the eleven units, small, in front of the slip: "these units"
  const uk = ev(t, T.units - 0.25, 0.4);
  X11.forEach((x, k) => { const c = back(clamp(uk * 1.6 - k * 0.055)); if (c <= 0.01) return;
    const u = UNITS[k], isZ = u === ZWJ.utf16[0];
    box(L, cam, [x * 0.5, 0.42, 0.95], { w: U_W * 0.5, h: U_H * 0.5, depth: 0.06, tex: labelTex(u, isZ ? K.pale : K.navy, isZ ? K.ink : k % 3 === 0 ? K.blue : K.white, 310, 800, 70, 'JBM'),
      color: isZ ? K.pale : K.navy, side: isZ ? K.gray : K.amberDeep, scale: c, shadowK: 0.2, layer: 9, pitch: -0.25, edge: isZ ? null : K.amber, edgeW: 2 }); });
}
// 7 payoff: the chat composer counts what people see; a cut inside the emoji bounces off
const COMP = { p: [0, 0.62, 0.55], w: 2.3, pitch: -0.42 };
const compPt = (u, v, h) => { const cp = Math.cos(COMP.pitch), sp = Math.sin(COMP.pitch); return [COMP.p[0] + u, COMP.p[1] + v * cp - h * sp, COMP.p[2] + v * sp + h * cp]; };
const PAY_BLADE = T.never - 0.12, PAY_HIT = T.cut7 + 0.02;
function buildPayoff(L, cam, t) {
  const a = easeOut(ev(t, SHOTS[SH.pay] + 0.05, 0.5)), dy = (1 - a) * -0.6;
  const ch = COMP.w * 380 / 1500;
  box(L, cam, [COMP.p[0], COMP.p[1] + dy, COMP.p[2]], { w: COMP.w, h: ch, depth: 0.1, tex: composerTex, color: K.surface, side: K.surface2, pitch: COMP.pitch, scale: a, shadowK: 0.3, gloss: 0.15, layer: 1 });
  // the emoji typed into the field: one glyph tile standing on the composer
  const tp = compPt(-0.74, 0.0, 0.2).map((v, i) => v + (i === 1 ? dy : 0)), hit = ev(t, PAY_HIT, 0.08) * (1 - ev(t, PAY_HIT + 0.25, 0.35)), safe = ev(t, PAY_HIT, 0.1);
  const tk = back(ev(t, SHOTS[SH.pay] + 0.25, 0.4));
  famTile(L, cam, tp, 0.56, { scale: tk * (1 - 0.06 * hit), pitch: COMP.pitch * 0.4, layer: 3, edge: safe > 0 ? `rgba(5,223,114,${0.4 + 0.6 * safe})` : 'rgba(216,227,245,0.55)', edgeW: lerp(4, 9, safe), shadowK: 0.3 });
  // the counter: length 11 (red) flips to graphemes 1 (green) on "count what people see"
  const ref = refCam(CAM.pay0), ck = back(ev(t, T.chat - 0.1, 0.35)), fl = ev(t, T.count - 0.05, 0.3), flip = Math.abs(Math.cos(Math.PI * fl));
  const green = fl >= 0.5;
  card(L, cam, ref, 640, 860, 3.0, 330, green ? counterTex('graphemes', CNT.graphemes, K.green, K.ink, 'rgba(3,6,16,0.75)') : counterTex('length', CNT.length_utf16_code_units, K.red, K.white, 'rgba(255,255,255,0.86)'),
    { color: green ? K.green : K.red, side: green ? K.greenDeep : K.redDeep, scale: ck * (1 + 0.08 * Math.sin(Math.PI * ev(t, T.count + 0.1, 0.3))), sx: Math.max(0.02, flip), yaw: -0.1 });
  // a blade comes down inside the emoji and bounces off its boundary
  if (t >= PAY_BLADE - 0.1) {
    const bk = back(ev(t, PAY_BLADE, 0.25)) * (1 - ev(t, T.emoji7 + 0.15, 0.3));
    const fall = easeIn(ev(t, PAY_BLADE + 0.2, PAY_HIT - PAY_BLADE - 0.2)), up = ev(t, PAY_HIT, 0.5);
    const top = tp[1] + 0.28, y = t < PAY_HIT ? lerp(top + 0.3, top, fall) : top + 0.5 * Math.sin(Math.PI * Math.min(1, up * 1.15)) * Math.exp(-1.6 * up) + 0.2 * ease(ev(t, PAY_HIT + 0.45, 0.4));
    blade(L, cam, [tp[0] + 0.03, y + 0.33, tp[2] + 0.05], bk, 0.25 * up * Math.exp(-2 * up), -0.25, 0.55);
    const xk = back(ev(t, PAY_HIT, 0.2)) * (1 - ev(t, PAY_HIT + 0.45, 0.2));
    card(L, cam, ref, 470, 1035, 2.6, 110, crossTex, { color: K.red, side: K.redDeep, scale: xk, layer: 9 });
  }
  const gk = back(ev(t, T.emoji7 - 0.05, 0.35));
  card(L, cam, ref, 300, 1000, 2.6, 120, tickTex, { color: K.green, side: K.greenDeep, scale: gk, layer: 9 });
}

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
const look = (at, dir, d, cy) => { const l = Math.hypot(...dir); return { eye: at.map((v, i) => v + dir[i] / l * d), at, cy }; };
const CAM = {
  hookA: [look([0, 0.8, 1.3], [-0.42, 0.3, 1], 3.05, 1180), look([0, 0.8, 1.3], [-0.36, 0.28, 1], 2.92, 1180)],
  hookB: [look([0, 1.0, 0.1], [0.12, 0.3, 1], 5.5, 1150), look([0, 1.0, 0.1], [0.06, 0.28, 1], 5.3, 1150)],
  rack: { eye: [-3.541, 2.07, 2.989], at: [-0.357, 0.478, -0.195], cy: 1150 },         // fitcam.mjs: seven blocks + numbers inside x 135-880, y 887-1413
  close: { eye: [-3.123, 0.924, 1.26], at: [-1.442, 0.454, -0.084], cy: 1190 },         // the man and the first joiner; the row recedes behind them
  rack2: { eye: [-3.446, 2.348, 3.508], at: [-0.34, 0.521, -0.147], cy: 1255 },         // eleven units + numbers, y 1010-1500
  proof: { eye: [-3.711, 3.356, 5.203], at: [0.083, 0.574, 0.145], cy: 1285 },          // eleven units + where the cut half lands, y 1100-1470
  tg: look([0, 1.1, 0.3], [0, 0.1, 1], 3.9, 1110),
  pay0: look([-0.05, 0.85, 0.55], [0.1, 0.42, 1], 4.0, 1120), pay1: look([-0.05, 0.85, 0.55], [0.02, 0.38, 1], 3.75, 1120),
};
function camAt(t, i) {
  let c; const hk = HOOK_VARIANT === 'B' ? CAM.hookB : CAM.hookA, span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = mixCam(hk[0], hk[1], ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.people) c = mixCam(hk[1], orbit(CAM.rack, lerp(0.05, 0.015, ev(t, ...span(i)))), ease(ev(t, SHOTS[i], 0.95)));
  else if (i === SH.points) c = orbit(CAM.rack, lerp(0.015, -0.03, ease(ev(t, ...span(i)))));
  else if (i === SH.halves) c = mixCam(mixCam(orbit(CAM.rack, -0.03), CAM.close, ease(ev(t, SHOTS[i], 0.75))), CAM.rack2, ease(ev(t, T.halves + 0.15, 1.0)));
  else if (i === SH.proof) c = mixCam(CAM.rack2, orbit(CAM.proof, lerp(0.025, -0.025, ev(t, ...span(i)))), ease(ev(t, SHOTS[i], 0.6)));
  else if (i === SH.tg) c = orbit(CAM.tg, lerp(0.07, -0.07, ease(ev(t, ...span(i)))));
  else c = mixCam(CAM.pay0, CAM.pay1, ease(ev(t, SHOTS[i], CTA_AT - SHOTS[i])));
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
  floor(ctx, cam, FLOOR, { at: i === SH.tg ? [0, 0, 0.2] : i === SH.pay ? [0, 0, 0.5] : [0, 0, 0.3], radius: 6, strength: 0.2 });
  horizonFog(ctx, cam);
  const L = [];
  if (i <= SH.proof) buildRackStage(L, cam, t);
  else if (i === SH.tg) buildTelegram(L, cam, t);
  else buildPayoff(L, cam, t);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
const HOOK_MAXW = 800;
export const HOOK_LINES = ['ONE EMOJI.', '11 CHARACTERS?'];
function headlines(ctx, t) {
  if (t < SHOTS[SH.people] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.people] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit(HOOK_LINES[0], 150), fit(HOOK_LINES[1], 150));
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.red, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('4 PEOPLE + GLUE', 620, 120, T.four - 0.06, { t1: SHOTS[SH.points] - HEAD_OUT, color: K.amber });
  hl(`${CNT.code_points} CODE POINTS`, 620, 120, T.seven - 0.06, { t1: SHOTS[SH.halves] - HEAD_OUT, color: K.blue });
  hl('2 HALVES EACH', 620, 120, T.two - 0.06, { t1: T.length4 - 0.4, color: K.blue });
  hl(`LENGTH: ${CNT.length_utf16_code_units}`, 620, 124, T.length4 - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.red });
  hl(`LENGTH ${CNT.length_utf16_code_units}, ${CNT.graphemes} EMOJI`, 620, 116, T.length5 - 0.06, { t1: T.cut5 - 0.4, color: K.white });
  hl('CUT AT 10: BROKEN', 620, 116, T.cut5 - 0.06, { t1: SHOTS[SH.tg] - HEAD_OUT, color: K.red });
  hl('UTF-16 UNITS', 620, 124, T.measures - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.blue });
  hl('COUNT WHAT PEOPLE SEE', 620, 116, T.count - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['One emoji.'] },
  { t0: T.eleven1, lines: ['Eleven characters?'] },
  { t0: T.why, lines: ['Why?'] },
  { t0: VL('L2').t0, lines: ['This family is four people,'] },
  { t0: T.joined, lines: ['joined by invisible', 'glue characters.'] },
  { t0: VL('L3').t0, lines: ['Seven code points in all.'] },
  { t0: VL('L4').t0, lines: ['JavaScript stores each', 'person in two halves,'] },
  { t0: T.so, lines: ['so length says eleven.'] },
  { t0: VL('L5').t0, lines: ['Our test in Node:'] },
  { t0: T.length5, lines: ['length eleven,', 'one emoji on screen.'] },
  { t0: T.cut5, lines: ['Cut at ten,', 'and it breaks.'] },
  { t0: VL('L6').t0, lines: ['Telegram’s bot API measures', 'formatting in these units.'] },
  { t0: VL('L7').t0, lines: ['Building chat?'] },
  { t0: VL('L7B').t0, lines: ['Count what people see,'] },
  { t0: T.never, lines: ['and never cut', 'inside an emoji.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(SHOTS[SH.points], 'swish2', { soft: true }); add(SHOTS[SH.halves], 'swish2', { soft: true }); add(SHOTS[SH.proof], 'swish2', { soft: true });
  if (HOOK_VARIANT === 'A') add(T.eleven1 - 0.05, 'pop');
  add(T.why - 0.05, 'tap');
  add(HOP0 - 0.05, 'unpop');
  PEOPLE.forEach((_, i) => { add(HOP0 + i * HOPS, 'hop', { hi: i >= 2 }); add(HOP0 + i * HOPS + HOPD * 0.85, 'tap'); });
  [0, 1, 2].forEach((j) => add(GLUE0 + j * GLUES + GLUED * 0.8, 'slot'));
  X7.forEach((_, k) => add(P7(k), 'tick'));
  add(T.js - 0.08, 'pop');
  SPLIT.forEach((s) => add(s + 0.02, 'carve'));
  X11.forEach((_, k) => add(U11(k), 'tick'));
  add(T.eleven4 - 0.05, 'stamp');
  add(SHOTS[SH.proof] + 0.3, 'slide', { soft: true }); add(T.length5 - 0.05, 'type', { soft: true }); add(T.one5 - 0.05, 'type', { soft: true });
  add(BLADE_IN, 'swish2'); add(T.ten + 0.02, 'strike'); add(BREAK + 0.05, 'fall'); add(BREAK + 0.1, 'reject');
  add(SHOTS[SH.tg] + 0.05, 'paper'); add(T.telegram - 0.05, 'pop'); add(T.measures - 0.1, 'tap'); add(T.units - 0.2, 'tick');
  add(SHOTS[SH.pay] + 0.05, 'slide', { soft: true }); add(SHOTS[SH.pay] + 0.25, 'pop'); add(T.count - 0.05, 'swish2'); add(T.count + 0.12, 'confirm');
  add(PAY_BLADE, 'swish2', { soft: true }); add(PAY_HIT, 'reject'); add(T.emoji7 - 0.05, 'chime');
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
export const DEV = { X7, X11, UY, U_H, CHIP_Y, TILE, CAM, camAt, SHOTS, SH, T, FALL_TO };
