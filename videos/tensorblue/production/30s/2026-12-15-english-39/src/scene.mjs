// Tensorblue 30s english-39 · episode 01 — "Nobody moved it. 1 hour early?" (how a calendar app expands a recurring
// event: it stores the rule plus the event's named time zone (RFC 5545 DTSTART;TZID + RRULE; Google Calendar API:
// "specifies the time zone in which the recurrence is expanded"), and works out each instance's UTC time from that
// zone's offset on that date. A weekly 9 AM New York meeting stays at 9 AM in New York across the 14 March 2027 clock
// change, so it lands at 1 PM, not 2 PM, in London until London's own change on 28 March. Storing one fixed UTC time
// instead would put New York at 10 AM.)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-38, unchanged).
// Every date, time and offset on screen comes from our own test (demo/tzrule.mjs, demo/out/tz-test.json).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, frame } from './toy3d.mjs';
import { wall, offsetMin, expandWeekly, fixedUtcWeekly, hhmm, isoZ } from './demo/tzrule.mjs';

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

// ---- the real test: recomputed here and compared with demo/out/tz-test.json; narration numbers asserted ----
const TEST = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/tz-test.json'), 'utf8'));
const NY = 'America/New_York', LON = 'Europe/London';
const RUN = expandWeekly(TEST.rule.dtstart, TEST.rule.rrule);
const FIX = fixedUtcWeekly(TEST.rule.dtstart, RUN.length);
const INST = RUN.map((r, j) => {
  const ny = wall(NY, r.utc), lo = wall(LON, r.utc), fx = wall(NY, FIX[j].utc);
  const o = { date: r.date, utc: isoZ(r.utc), newYork: hhmm(ny), london: hhmm(lo), offset: offsetMin(NY, r.utc), fixedNY: hhmm(fx), fixedUtc: isoZ(FIX[j].utc) };
  const t = TEST.instances[j];
  if (o.date !== t.date || o.utc !== t.utc || o.newYork !== t.newYork || o.london !== t.london || o.offset !== t.newYorkOffsetMin || o.fixedNY !== TEST.fixedUtcShortcut[j].newYork || o.fixedUtc !== TEST.fixedUtcShortcut[j].utc) throw new Error('recomputed instance differs from the test: ' + r.date);
  return o;
});
const same = (a, b) => a.join() === b.join();
if (!same(INST.map((r) => r.date), ['2027-03-08', '2027-03-15', '2027-03-22', '2027-03-29'])) throw new Error('dates changed');
if (!same(INST.map((r) => r.newYork), ['09:00', '09:00', '09:00', '09:00'])) throw new Error('narration: New York stays at nine a.m.');
if (!same(INST.map((r) => r.london), ['14:00', '13:00', '13:00', '14:00']) || TEST.londonMondaysAt1300 !== 2) throw new Error('narration: two Mondays at one p.m. in London, not two');
if (!same(INST.map((r) => r.fixedNY), ['09:00', '10:00', '10:00', '10:00'])) throw new Error('narration: fixed UTC gives New York ten a.m.');
if (!same(INST.map((r) => r.offset), [-300, -240, -240, -240])) throw new Error('offsets changed');
if (TEST.clockChanges.newYork !== '2027-03-14T07:00:00Z' || TEST.clockChanges.london !== '2027-03-28T01:00:00Z') throw new Error('narration: March fourteenth / twenty-eighth');
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const dayLabel = (d) => `MON ${MON[+d.slice(5, 7) - 1]} ${+d.slice(8, 10)}`;
const ampm = (s) => { const h = +s.slice(0, 2); if (s.slice(3) !== '00') throw new Error('whole hours only'); return `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`; };
const offLabel = (m) => `UTC−${-m / 60}`;
const NYT = INST.map((r) => ampm(r.newYork)), LOT = INST.map((r) => ampm(r.london)), FXT = INST.map((r) => ampm(r.fixedNY));
const DAYS = INST.map((r) => dayLabel(r.date));
const FIXED_UTC = INST[0].fixedUtc.slice(11, 16);                          // "14:00"
if (FIXED_UTC !== '14:00' || !same(LOT, ['2 PM', '1 PM', '1 PM', '2 PM']) || !same(FXT, ['9 AM', '10 AM', '10 AM', '10 AM'])) throw new Error('labels');
const EARLY = INST.map((r, j) => r.london === '13:00');                   // the two Mondays at 1 PM
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  amber: '#FFB900', amberDeep: '#A77A06', slab: '#0C1834', frame: '#1A2A4A', frameSide: '#101C33', mute: '#4E5868' };
const T = {
  nobody: VW('L1', 'nobody'), moved: VW('L1', 'moved'), meeting1: VW('L1', 'meeting'), why: VW('L1', 'why'), hour: VW('L1', 'hour'), early: VW('L1', 'early'),
  new2: VW('L2', 'new'), meeting2: VW('L2', 'meeting'), mondays2: VW('L2', 'mondays'), nine: VW('L2', 'nine'),
  app: VW('L3', 'app'), stores: VW('L3', 'stores'), rule: VW('L3', 'rule'), not3: VW('L3', 'not'), fixed3: VW('L3', 'fixed'), times: VW('L3', 'times'),
  each: VW('L4', 'each'), monday4: VW('L4', 'monday'), offset4: VW('L4', 'offset'), date: VW('L4', 'date'),
  clocks: VW('L5', 'clocks'), jump: VW('L5', 'jump'), march: VW('L5', 'march'), fourteenth: VW('L5', 'fourteenth'), londons: VW('L5', "london's"), twenty8: VW('L5', 'twenty-eighth'),
  so: VW('L6', 'so'), two6: VW('L6', 'two'), mondays6: VW('L6', 'mondays'), london6: VW('L6', 'london'), one: VW('L6', 'one'), not6: VW('L6', 'not'), two6b: VW('L6', 'two', 2),
  store: VW('L7', 'store'), fixed7: VW('L7', 'fixed'), utc: VW('L7', 'utc'), and7: VW('L7', 'and'), york7: VW('L7', 'york'), ten: VW('L7', 'ten'),
  building: VW('L8', 'building'), calendar: VW('L8', 'calendar'), store8: VW('L8', 'store'), zone: VW('L8', 'zone'), name: VW('L8', 'name'), not8: VW('L8', 'not'), offset8: VW('L8', 'offset'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, VL('L8').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, ny: 1, rule: 2, offset: 3, change: 4, london: 5, fixed: 6, pay: 7, cta: 8 };
const WIPES = [SHOTS[SH.ny], SHOTS[SH.pay]];                              // ny → … → fixed is one continuous stage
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
// a Monday tile: date band + a big time. band 'blue' (New York) | 'pale' (London); body 'white' | 'amber' | 'red'
const TW = 0.8, TH = 0.28, TD = 0.08, TEX_TW = 800, TEX_TH = 280;
const BODY = { white: [K.white, K.ink], amber: [K.amber, K.ink], red: [K.red, K.white], blank: [K.pale, K.grayDark] };
const tileTex = (day, time, band, body) => cached(`tile|${day}|${time}|${band}|${body}`, TEX_TW, TEX_TH, (g, w, h) => {
  const [bg, fg] = BODY[body];
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = band === 'blue' ? K.blue : K.pale; g.fillRect(0, 0, w, 92);
  if (band === 'pale' && body !== 'white') { g.fillStyle = 'rgba(3,6,16,0.12)'; g.fillRect(0, 90, w, 2); }
  g.textAlign = 'left'; g.fillStyle = band === 'blue' ? K.white : K.ink; g.font = '70px IDB'; g.fillText(day, 30, 72);
  g.textAlign = 'center'; g.fillStyle = fg; g.font = '146px IDXB'; g.fillText(time, w / 2, 242);
});
// a column header plate
const HEAD_W = 0.8, HEAD_H = 0.13;
const headTex = (s, band) => cached(`head|${s}`, 800, 130, (g, w, h) => {
  g.fillStyle = band === 'blue' ? K.blue : K.pale; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.fillStyle = band === 'blue' ? K.white : K.ink; g.font = '84px IDXB'; g.fillText(s, w / 2, 95);
});
// what the app keeps for each Monday: New York's offset (L4) or one fixed UTC time (L7)
const CHIP_W = 0.56, CHIP_H = 0.25;
const chipTex = (top, big, kind) => cached(`chip|${top}|${big}|${kind}`, 560, 250, (g, w, h) => {
  const bg = kind === 'red' ? K.red : kind === 'blue' ? K.blue : K.navy;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.fillStyle = kind === 'navy' ? K.gray : K.white; g.font = '54px InterSB'; g.fillText(top, w / 2, 66);
  g.fillStyle = K.white; g.font = '120px IDXB'; g.fillText(big, w / 2, 210);
});
// the clock-change strip in the gap between two Mondays
const STRIP_W = 0.76, STRIP_H = 0.1;
const stripTex = (s) => cached(`strip|${s}`, 760, 100, (g, w, h) => {
  g.fillStyle = K.amber; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.fillStyle = K.ink; g.font = '74px IDXB'; g.fillText(s, w / 2, 77);
});
const minusTex = cached('minus1h', 300, 160, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = K.white; g.font = '104px IDXB'; g.fillText('−1 h', w / 2, 116);
});
// the stored event (our own card design)
const RULE_TW = 900, RULE_TH = 640;
const ruleTex = (mode) => cached(`rule|${mode}`, RULE_TW, RULE_TH, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h); g.textAlign = 'left';
  g.fillStyle = K.grayDark; g.font = '44px InterSB'; g.fillText('Stored event: Standup', 56, 86);
  g.fillStyle = K.ink; g.font = '92px IDXB'; g.fillText('Every Monday', 56, 214); g.fillText('9:00 AM', 56, 318);
  if (mode === 'zone') { g.fillStyle = 'rgba(5,223,114,0.28)'; rr(g, 36, 360, w - 72, 110, 22); g.fill(); }
  g.fillStyle = mode === 'zone' ? K.greenDeep : K.blue; g.font = '72px JBM'; g.fillText('America/New_York', 56, 440);
  if (mode === 'offset') { g.fillStyle = K.red; g.font = '60px JBM'; g.fillText('not  UTC−05:00', 56, 560); g.fillRect(200, 538, 470, 8); }
  else { g.fillStyle = K.grayDark; g.font = '44px InterSB'; g.fillText('from Mon, Mar 8, 2027', 56, 560); }
});
// payoff: Google Calendar API reference, Events resource, start.timeZone (quoted verbatim)
const DOC_TW = 1000, DOC_TH = 600;
const docTex = cached('doc', DOC_TW, DOC_TH, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.textAlign = 'left';
  g.fillStyle = K.gray; g.font = '46px InterSB'; g.fillText('Google Calendar API docs', 56, 88);
  g.fillStyle = K.ink; rr(g, 40, 122, w - 80, 108, 24); g.fill();
  g.font = '56px JBM'; g.fillStyle = K.blue; g.fillText('start.timeZone', 76, 196);
  g.fillStyle = K.pale; g.font = '48px InterSB';
  ['“For recurring events this field', 'is required and specifies the time', 'zone in which the recurrence', 'is expanded.”'].forEach((s, i) => g.fillText(s, 56, 316 + i * 70));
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
  L.push({ p: sortP || p, layer, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * alpha * Math.max(0, 1 - (shadowY ?? p[1]) / 3.4));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.08, 3), depth, color, side, tex, texW: texW || w, texH: texH || h, gloss, alpha, edge, edgeW }); } });
}
const atScreen = (cam, sx, sy, z) => [0, 1, 2].map((i) => cam.eye[i] + cam.f[i] * z + cam.r[i] * ((sx - cam.cx) / cam.focal) * z + cam.u[i] * ((cam.cy - sy) / cam.focal) * z);
const facing = (cam) => ({ pitch: -Math.asin(clamp(-cam.f[1], -1, 1)), yaw: Math.atan2(-cam.f[0], -cam.f[2]) });
const refCam = (c) => camera(c.eye, c.at, 46, CX, c.cy);
const pulse = (t, t0, d = 0.6) => Math.sin(Math.PI * ev(t, t0, d));
const glowEdge = (k, rgb = '255,255,255') => (k > 0.04 ? `rgba(${rgb},${k.toFixed(3)})` : null);
// a flip around the board's horizontal axis: 0..1 → extra pitch, and which face shows
const flipOf = (f) => ({ dp: Math.PI * f - (f > 0.5 ? Math.PI : 0), second: f > 0.5 });

// ---- the board: a calendar leaning back on the desk; local u (right), v (up the board), n (out of the board) ----
const A = 0.34, BW = 1.78, BH = 1.85, BD = 0.08, BC = 0;
const BOARD_P = [0, 0.1 + (BH / 2 - BC) * Math.cos(A) + (BD / 2) * Math.sin(A), 0];
const BX = frame({ p: BOARD_P, pitch: -A });
const COL_U = [-0.43, 0.43];                                             // 0 New York, 1 London
const ROW_V = [0.505, 0.095, -0.315, -0.725];                                // Mondays, top to bottom
const HEAD_V = 0.8, GAP_V = [(ROW_V[0] + ROW_V[1]) / 2, (ROW_V[2] + ROW_V[3]) / 2];
const CHIP_U = 0.4;                                                     // chips stand in the London column's space (empty while they show)
const onBoard = (u, v, n = 0) => BX([u, v, BD / 2 + n]);
function board(L, cam) {
  box(L, cam, BX([0, BC, 0]), { w: BW, h: BH, depth: BD, pitch: -A, color: K.slab, side: K.frame, shadowK: 0, gloss: 0.08, layer: 1, pts: rrectPts(BW, BH, 0.05, 3) });
  const foot = BX([0, BC - BH / 2, BD / 2 + 0.16]);
  box(L, cam, [foot[0], 0.05, foot[2]], { w: BW + 0.24, h: 0.1, depth: 0.42, color: K.slab, side: K.surface2, pitch: 0, shadowK: 0.5, gloss: 0.1, layer: 1, sortP: [0, 0, foot[2] + 0.3] });
}
// a tile on the board; o: { col, row, tex, tex2 (after a flip), flip 0..1, pop (towards the camera), scale, alpha, edge }
function tileAt(L, cam, o) {
  const { dp, second } = flipOf(o.flip || 0);
  const p = onBoard(COL_U[o.col], ROW_V[o.row], TD / 2 + 0.005 + (o.pop || 0));
  box(L, cam, p, { w: TW, h: TH, depth: TD, tex: second ? o.tex2 : o.tex, color: K.white, side: K.gray, pitch: -A + dp, scale: o.scale ?? 1, alpha: o.alpha ?? 1, shadowK: 0, gloss: 0.18, layer: 3,
    edge: o.edge, edgeW: o.edgeW || 7, pts: rrectPts(TW, TH, 0.03, 3) });
}
function headAt(L, cam, col, k) {
  if (k <= 0.01) return;
  box(L, cam, onBoard(COL_U[col], HEAD_V, 0.03), { w: HEAD_W, h: HEAD_H, depth: 0.06, tex: headTex(col ? 'LONDON' : 'NEW YORK', col ? 'pale' : 'blue'), color: K.white, side: K.gray, pitch: -A, scale: k, shadowK: 0, gloss: 0.15, layer: 3,
    pts: rrectPts(HEAD_W, HEAD_H, 0.03, 3) });
}
function chipAt(L, cam, row, tex, o = {}) {
  const { dp, second } = flipOf(o.flip || 0);
  box(L, cam, onBoard(CHIP_U, ROW_V[row], 0.06), { w: CHIP_W, h: CHIP_H, depth: 0.06, tex: second ? o.tex2 : tex, color: K.navy, side: K.surface2, pitch: -A + dp, scale: o.scale ?? 1, shadowK: 0, gloss: 0.2, layer: 5,
    edge: o.edge, edgeW: 6, pts: rrectPts(CHIP_W, CHIP_H, 0.03, 3) });
}
function stripAt(L, cam, col, gap, label, k, edgeK = 0) {
  if (k <= 0.01) return;
  box(L, cam, onBoard(COL_U[col], GAP_V[gap], 0.03), { w: STRIP_W, h: STRIP_H, depth: 0.05, tex: stripTex(label), color: K.amber, side: K.amberDeep, pitch: -A, scale: k, shadowK: 0, gloss: 0.2, layer: 4,
    edge: glowEdge(edgeK), edgeW: 6, pts: rrectPts(STRIP_W, STRIP_H, 0.03, 3) });
}
const markAt = (L, cam, p, ok, s, k) => box(L, cam, p, { w: s, h: s, depth: 0.05, tex: ok ? tickTex : crossTex, color: ok ? K.green : K.red, side: ok ? K.greenDeep : K.redDeep, pitch: -A, scale: k, shadowK: 0, layer: 7 });
const US_LABEL = '+1 h · MAR 14', UK_LABEL = '+1 h · MAR 28';
const nyTex = (j, time = NYT[j], body = 'white') => tileTex(DAYS[j], time, 'blue', body);
const loTex = (j, body) => tileTex(DAYS[j], body === 'blank' ? '· · ·' : LOT[j], 'pale', body);
const offTex = (j) => chipTex('offset', offLabel(INST[j].offset), j === 0 ? 'navy' : 'blue');
const fixTex = chipTex('stored UTC', FIXED_UTC, 'red');

// ================================= shots =================================
// 0 hook (frame 0 = the thumbnail). A: London, close up: last Monday 2 PM, this Monday 1 PM (amber, popped, −1 h).
// B: the whole board as it ends up in shot 5 (New York 9 AM four times; London 2/1/1/2 PM).
function buildHook(L, cam, t) {
  board(L, cam);
  if (HOOK_VARIANT === 'B') {
    headAt(L, cam, 0, 1); headAt(L, cam, 1, 1);
    for (let j = 0; j < 4; j++) { tileAt(L, cam, { col: 0, row: j, tex: nyTex(j) }); tileAt(L, cam, { col: 1, row: j, tex: loTex(j, EARLY[j] ? 'amber' : 'white'), pop: EARLY[j] ? 0.1 : 0 }); }
    return;
  }
  headAt(L, cam, 1, 1);
  tileAt(L, cam, { col: 1, row: 0, tex: loTex(0, 'white') });
  const hopK = pulse(t, T.moved - 0.05, 0.45);
  tileAt(L, cam, { col: 1, row: 1, tex: loTex(1, 'amber'), pop: 0.1 + 0.05 * hopK, edge: glowEdge(0.35 + 0.65 * pulse(t, T.hour - 0.06, 0.7), '255,185,0') });
  const ck = 1 + 0.12 * pulse(t, T.hour - 0.06, 0.4);
  box(L, cam, onBoard(COL_U[1] + TW / 2 - 0.02, ROW_V[1] + TH / 2 + 0.01, TD + 0.16 + 0.05 * hopK), { w: 0.3, h: 0.16, depth: 0.05, tex: minusTex, color: K.red, side: K.redDeep, pitch: -A, roll: -0.12, scale: ck, shadowK: 0, gloss: 0.2, layer: 6 });
}
// 1-6: one continuous stage
const RULE_W = 1.1, RULE_P = [-0.02, 1.5, 0.95], RULE_PITCH = -0.25, RULE_YAW = 0.08;
function buildStage(L, cam, t, i) {
  board(L, cam);
  // New York column
  headAt(L, cam, 0, back(ev(t, T.new2 - 0.12, 0.35)));
  const fixedFlip = (j) => ev(t, T.york7 - 0.12 + j * 0.13, 0.3);             // shot 6: tiles turn to the fixed-UTC times on "New York gets ten"
  for (let j = 0; j < 4; j++) {
    const k = j === 0 ? back(ev(t, T.new2 - 0.05, 0.4)) : back(ev(t, T.each - 0.05 + (j - 1) * 0.13, 0.38));
    if (k <= 0.01) continue;
    const f = i === SH.fixed ? fixedFlip(j) : 0;
    const wrong = j > 0 ? pulse(t, T.ten - 0.05, 0.9) : 0;
    tileAt(L, cam, { col: 0, row: j, tex: nyTex(j), tex2: nyTex(j, FXT[j], j > 0 ? 'red' : 'white'), flip: f, scale: k,
      edge: i === SH.ny && j === 0 ? glowEdge(pulse(t, T.nine - 0.05, 0.8), '59,130,246') : (i === SH.fixed && f >= 1 ? glowEdge(wrong) : null) });
  }
  // shot 4: offsets beside each New York Monday; shot 6: one fixed UTC time beside each
  const offK = (j) => back(ev(t, T.offset4 - 0.05 + j * 0.13, 0.35)) * (1 - easeIn(ev(t, T.londons - 0.32 + j * 0.03, 0.25)));
  for (let j = 0; j < 4; j++) {
    if (i === SH.offset || i === SH.change) { const k = offK(j); if (k > 0.01) chipAt(L, cam, j, offTex(j), { scale: k, edge: j > 0 ? glowEdge(pulse(t, T.fourteenth - 0.05, 0.8)) : null }); }
    if (i === SH.fixed) { const k = back(ev(t, T.store + 0.1 + j * 0.1, 0.35)); if (k > 0.01) chipAt(L, cam, j, fixTex, { scale: k, edge: glowEdge(pulse(t, T.utc - 0.05, 0.7)) }); }
  }
  // clock changes: New York's (between March 8 and 15) and London's (between March 22 and 29)
  if (i >= SH.change) {
    stripAt(L, cam, 0, 0, US_LABEL, back(ev(t, T.jump - 0.06, 0.35)), pulse(t, T.fourteenth - 0.05, 0.8));
    if (i <= SH.london || t < T.store) stripAt(L, cam, 1, 1, UK_LABEL, back(ev(t, T.twenty8 - 0.06, 0.35)) * (i === SH.fixed ? 1 - easeIn(ev(t, T.store - 0.25, 0.22)) : 1), pulse(t, T.twenty8 - 0.05, 0.8));
  }
  // London column: drops in on "London's" (blank), turns to its times from "So", the two early Mondays pop on "one p.m."
  if (i >= SH.change) {
    const out = i === SH.fixed ? easeIn(ev(t, T.store - 0.25 + 0.0, 0.25)) : 0;
    headAt(L, cam, 1, back(ev(t, T.londons - 0.1, 0.35)) * (1 - out));
    for (let j = 0; j < 4; j++) {
      const k = back(ev(t, T.londons - 0.05 + j * 0.1, 0.36)) * (1 - out);
      if (k <= 0.01) continue;
      const f = ev(t, T.so + j * 0.16, 0.3);
      const early = EARLY[j] && t >= T.one - 0.05;
      const popK = EARLY[j] ? back(ev(t, T.one - 0.05, 0.35)) : 0;
      const edge = early ? glowEdge(0.4 + 0.6 * pulse(t, T.one - 0.05, 0.8), '255,185,0') : (!EARLY[j] ? glowEdge(pulse(t, T.two6b - 0.05, 0.7)) : null);
      tileAt(L, cam, { col: 1, row: j, tex: loTex(j, 'blank'), tex2: loTex(j, early ? 'amber' : 'white'), flip: f, scale: k * (1 + 0.06 * (early ? pulse(t, T.one - 0.05, 0.3) : 0)), pop: 0.1 * popK, edge });
    }
  }
  // shot 2: the stored rule, in front of the board
  if (i === SH.rule || (i === SH.offset && t < SHOTS[SH.offset] + 0.4)) {
    const k = back(ev(t, T.stores - 0.08, 0.42)) * (1 - easeIn(ev(t, SHOTS[SH.offset] + 0.02, 0.3)));   // pops once the camera has pulled back
    box(L, cam, RULE_P, { w: RULE_W, h: RULE_W * RULE_TH / RULE_TW, depth: 0.05, tex: ruleTex('plain'), color: K.white, side: K.pale, pitch: RULE_PITCH, yaw: RULE_YAW, scale: k, shadowK: 0.3, gloss: 0.2, layer: 6,
      edge: glowEdge(pulse(t, T.rule - 0.05, 0.8), '59,130,246'), edgeW: 8 });
  }
  // shot 6: New York at 10 AM is wrong
  if (i === SH.fixed) { const k = back(ev(t, T.ten - 0.04, 0.3)); if (k > 0.01) markAt(L, cam, onBoard(COL_U[0] - TW / 2 + 0.08, ROW_V[1] + TH / 2 - 0.02, TD + 0.08), false, 0.15, k); }
}
// 7 payoff: the stored rule, its zone name highlighted; Google Calendar's documented field
const PAY_RULE_P = [-0.02, 0.62, 0];
function buildPay(L, cam, t) {
  const ref = refCam(CAM.pay);
  const inK = back(ev(t, SHOTS[SH.pay] + 0.1, 0.42));
  const mode = t >= T.offset8 - 0.06 ? 'offset' : t >= T.zone - 0.06 ? 'zone' : 'plain';
  box(L, cam, PAY_RULE_P, { w: RULE_W, h: RULE_W * RULE_TH / RULE_TW, depth: 0.06, tex: ruleTex(mode), color: K.white, side: K.pale, pitch: -0.12, yaw: 0.06, scale: inK * (1 + 0.04 * pulse(t, T.zone - 0.06, 0.3)), shadowK: 0.45, gloss: 0.2, layer: 5,
    edge: glowEdge(pulse(t, T.zone - 0.06, 0.9), '5,223,114'), edgeW: 8 });
  const X = frame({ p: PAY_RULE_P, pitch: -0.12, yaw: 0.06 }), sc = RULE_W / RULE_TW;
  const tk = back(ev(t, T.zone - 0.04, 0.3));
  if (tk > 0.01) box(L, cam, X([RULE_W / 2 - 0.06, (RULE_TH / 2 - 415) * sc, 0.06]), { w: 0.15, h: 0.15, depth: 0.05, tex: tickTex, color: K.green, side: K.greenDeep, pitch: -0.12, yaw: 0.06, scale: tk, shadowK: 0, layer: 7 });
  const xk = back(ev(t, T.offset8 - 0.04, 0.3));
  if (xk > 0.01) box(L, cam, X([RULE_W / 2 - 0.06, (RULE_TH / 2 - 540) * sc, 0.06]), { w: 0.15, h: 0.15, depth: 0.05, tex: crossTex, color: K.red, side: K.redDeep, pitch: -0.12, yaw: 0.06, scale: xk, shadowK: 0, layer: 7 });
  const dk = back(ev(t, T.calendar - 0.1, 0.4));
  if (dk > 0.01) {
    const z = 2.6, pxW = 640, w = pxW * z / ref.focal, fc = facing(ref);
    box(L, cam, atScreen(ref, 560, 1300, z), { w, h: w * DOC_TH / DOC_TW, depth: 0.05, tex: docTex, color: K.surface, side: K.slab, scale: dk, shadowK: 0, gloss: 0.2, layer: 8,
      pitch: fc.pitch, yaw: fc.yaw - 0.18, edge: glowEdge(pulse(t, T.zone - 0.05, 0.9), '59,130,246'), edgeW: 7 });
  }
}

// ---- key points for fitting the cameras (fitcam.mjs) ----
const boxPts = (p, w, h, d, o = {}) => { const X = frame({ p, pitch: o.pitch || 0, yaw: o.yaw || 0 }); const P = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) P.push(X([sx * w / 2, sy * h / 2, sz * d / 2])); return P; };
const tilePts = (col, row, pop = 0) => boxPts(onBoard(COL_U[col], ROW_V[row], TD / 2 + pop), TW, TH, TD, { pitch: -A });
const headPts = (col) => boxPts(onBoard(COL_U[col], HEAD_V, 0.03), HEAD_W, HEAD_H, 0.06, { pitch: -A });
const chipPts = (row) => boxPts(onBoard(CHIP_U, ROW_V[row], 0.06), CHIP_W, CHIP_H, 0.06, { pitch: -A });
const boardPts = () => [...boxPts(BX([0, BC, 0]), BW, BH, BD, { pitch: -A })];
export const KEYS = {
  hookA: [...tilePts(1, 0), ...tilePts(1, 1, 0.16), ...headPts(1), ...boxPts(onBoard(COL_U[1] + TW / 2 - 0.02, ROW_V[1] + TH / 2 + 0.01, TD + 0.16), 0.3, 0.16, 0.05, { pitch: -A })],
  hookB: boardPts(),
  ny: [...tilePts(0, 0), ...headPts(0), ...tilePts(0, 1)],
  rule: [...boxPts(RULE_P, RULE_W, RULE_W * RULE_TH / RULE_TW, 0.05, { pitch: RULE_PITCH, yaw: RULE_YAW }), ...boxPts(BX([0, BC + BH / 2, 0]), BW, 0.01, BD, { pitch: -A })],
  column: [...[0, 1, 2, 3].flatMap((j) => [...tilePts(0, j), ...chipPts(j)]), ...headPts(0)],
  board: boardPts(),
  pay: boxPts(PAY_RULE_P, RULE_W, RULE_W * RULE_TH / RULE_TW, 0.06, { pitch: -0.12, yaw: 0.06 }),
};

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
const pushCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, ease(k)), at: mix3(a.at, b.at, ease(clamp(k * 1.7))), cy: lerp(a.cy, b.cy, ease(k)) });   // the aim leads the dolly
const CAM = {                                                           // fitted with fitcam.mjs (key points fill the stage box below the headline)
  hookA: [{ eye: [1.083,2.056,1.64], at: [0.48,1.39,0.054], cy: 1150 }, { eye: [0.987,2.038,1.628], at: [0.482,1.391,0.05], cy: 1150 }],
  hookB: [{ eye: [0.346,2.361,3.065], at: [0.039,0.981,-0.002], cy: 1135 }, { eye: [0.48,2.367,3.097], at: [0.047,0.973,-0.001], cy: 1135 }],
  ny: { eye: [-0.856,2.061,1.568], at: [-0.45,1.379,-0.058], cy: 1140 },
  rule: { eye: [0.441,2.213,3.137], at: [0.031,1.392,0.401], cy: 1120 },
  column: { eye: [-0.447,2.204,2.959], at: [-0.102,0.997,0.085], cy: 1135 },
  board: { eye: [0.28,2.358,3.047], at: [0.036,0.985,-0.003], cy: 1135 },
  boardL: { eye: [0.684,2.37,3.132], at: [0.057,0.961,0], cy: 1135 },
  pay: { eye: [0.26,1.169,2.748], at: [-0.015,0.619,0], cy: 900 },
};
function camAt(t, i) {
  let c; const span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = mixCam(...(HOOK_VARIANT === 'B' ? CAM.hookB : CAM.hookA), ease(ev(t, ...span(i))));
  else if (i === SH.ny) c = orbit(CAM.ny, lerp(-0.04, 0.03, ease(ev(t, ...span(i)))));
  else if (i === SH.rule) c = pushCam(orbit(CAM.ny, 0.03), CAM.rule, ev(t, SHOTS[i], 0.8));
  else if (i === SH.offset) c = pushCam(CAM.rule, CAM.column, ev(t, SHOTS[i], 0.9));
  else if (i === SH.change) c = t < T.londons - 0.4 ? CAM.column : pushCam(CAM.column, CAM.board, ev(t, T.londons - 0.4, 1.0));
  else if (i === SH.london) c = pushCam(CAM.board, CAM.boardL, ev(t, SHOTS[i], 1.2));
  else if (i === SH.fixed) c = pushCam(CAM.boardL, CAM.column, ev(t, T.store - 0.2, 1.0));
  else c = orbit(CAM.pay, lerp(0.05, -0.03, ease(ev(t, ...span(i)))));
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
  else if (i === SH.pay) buildPay(L, cam, t);
  else buildStage(L, cam, t, i);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;
const WIPE_END = (j) => SHOTS[j] + 0.25 + 0.02;                        // a headline never rises while the blue wipe band crosses it
const HOOK_MAXW = 800;
export const HOOK_LINES = HOOK_VARIANT === 'B' ? ['SAME MEETING', '1 PM, NOT 2?'] : ['NOBODY MOVED IT', '1 HOUR EARLY?'];
function headlines(ctx, t) {
  if (t < SHOTS[SH.ny] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.ny] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit(HOOK_LINES[0], 150), fit(HOOK_LINES[1], 150));
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.amber, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('SET IN NEW YORK', 620, 118, Math.max(T.new2 - 0.06, WIPE_END(SH.ny)), { t1: SHOTS[SH.rule] - HEAD_OUT, color: K.white });
  hl('A RULE, NOT TIMES', 620, 116, T.app - 0.06, { t1: SHOTS[SH.offset] - HEAD_OUT, color: K.blue });
  hl('OFFSET PER DATE', 620, 118, T.monday4 - 0.06, { t1: SHOTS[SH.change] - HEAD_OUT, color: K.white });
  hl('NEW YORK: MAR 14', 620, 112, T.jump - 0.06, { t1: T.londons - 0.4, color: K.amber });
  hl('LONDON: MAR 28', 620, 116, T.londons - 0.06, { t1: SHOTS[SH.london] - HEAD_OUT, color: K.amber });
  hl('TWO MONDAYS', 620, 122, T.two6 - 0.06, { t1: T.one - 0.4, color: K.white });
  hl('1 PM, NOT 2', 620, 124, T.one - 0.06, { t1: SHOTS[SH.fixed] - HEAD_OUT, color: K.amber });
  hl('FIXED UTC', 620, 124, T.fixed7 - 0.06, { t1: T.ten - 0.4, color: K.red });
  hl('NEW YORK: 10 AM', 620, 112, T.ten - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.red });
  hl('BUILDING A CALENDAR?', 620, 104, Math.max(T.building - 0.06, WIPE_END(SH.pay)), { t1: T.store8 - 0.4, color: K.white });
  hl('STORE THE ZONE NAME', 620, 108, T.store8 - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['Nobody moved this meeting.'] },
  { t0: T.why, lines: ['Why is it an hour early?'] },
  { t0: VL('L2').t0, lines: ["It's a New York meeting:"] },
  { t0: T.mondays2, lines: ['Mondays, 9 a.m.'] },
  { t0: VL('L3').t0, lines: ['The app stores that rule,'] },
  { t0: T.not3, lines: ['not fixed times.'] },
  { t0: VL('L4').t0, lines: ['Each Monday gets', "New York's offset"] },
  { t0: VW('L4', 'for'), lines: ['for that date.'] },
  { t0: VL('L5').t0, lines: ["New York's clocks jump", 'March 14;'] },
  { t0: T.londons, lines: ["London's, the 28th."] },
  { t0: VL('L6').t0, lines: ['So for two Mondays,'] },
  { t0: T.london6, lines: ['London gets 1 p.m., not 2.'] },
  { t0: VL('L7').t0, lines: ['Store fixed UTC instead,'] },
  { t0: T.and7, lines: ['and New York gets 10 a.m.'] },
  { t0: VL('L8').t0, lines: ['Building a calendar?'] },
  { t0: T.store8, lines: ['Store the time zone name,', 'not the offset.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(T.moved - 0.05, 'pop'); add(T.hour - 0.06, 'reject');
  add(T.new2 - 0.12, 'clack', { soft: true }); add(T.nine - 0.05, 'blip', { hi: true });
  add(T.stores - 0.08, 'paper'); add(T.rule - 0.05, 'confirm');
  add(SHOTS[SH.offset] + 0.02, 'unpop');
  for (let j = 1; j < 4; j++) add(T.each - 0.05 + (j - 1) * 0.13, 'clack', { soft: true });
  for (let j = 0; j < 4; j++) add(T.offset4 - 0.05 + j * 0.13, 'tick');
  add(T.jump - 0.06, 'slot'); add(T.fourteenth - 0.05, 'blip');
  for (let j = 0; j < 4; j++) add(T.londons - 0.05 + j * 0.1, 'clack', { soft: true });
  add(T.twenty8 - 0.06, 'slot');
  for (let j = 0; j < 4; j++) add(T.so + j * 0.16, 'swish2', { soft: true });
  add(T.one - 0.05, 'pop'); add(T.one + 0.05, 'blip', { hi: true }); add(T.two6b - 0.05, 'tick');
  add(T.store - 0.25, 'unpop'); for (let j = 0; j < 4; j++) add(T.store + 0.1 + j * 0.1, 'tick');
  for (let j = 0; j < 4; j++) add(T.york7 - 0.12 + j * 0.13, 'swish2', { soft: true });
  add(T.ten - 0.04, 'reject');
  add(SHOTS[SH.pay] + 0.1, 'slide', { soft: true }); add(T.calendar - 0.1, 'type', { soft: true }); add(T.zone - 0.04, 'confirm'); add(T.offset8 - 0.04, 'reject');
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
export const DEV = { CAM, camAt, SHOTS, SH, T, KEYS, refCam, atScreen, A, BX, COL_U, ROW_V };
