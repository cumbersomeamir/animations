// "Only 7 Guests?" (reading a pictogram key: the party chart shows 7 balloons, but the key says each balloon means 5
// guests, so 7 balloons stand for 7 × 5 = 35 guests) — frames @ 30 fps; 900 = 30.000 s.
// The music runs at 75 bpm: one beat = 24 frames (the counted words "Fifteen", "Twenty-five", "Thirty-five" each take
// 19–22 frames, too long for an 18-frame beat); every balloon pop, count and cut lands on the 24-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): Rocco the raccoon chef proudly holding up a tiny cake, big
// and close; headline "ONLY 7 GUESTS?". The shot pulls back to reveal the party chart with its 7 balloons.
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 24;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 48, name: 'Close: Rocco and his tiny cake — "ONLY 7 GUESTS?"; pull back to the chart' },
  { id: 'S2-chart', from: 48, to: 96, name: 'Medium: the party chart — 7 balloons; Rocco counts them' },
  { id: 'S3-key', from: 96, to: 168, name: 'Close on the key: each balloon means 5 guests' },
  { id: 'S4-plan', from: 168, to: 240, name: 'Wide: the party room — pop the balloons and count by fives' },
  { id: 'S5-pop', from: 240, to: 408, name: 'Wide: each balloon pops on the beat and 5 guests tumble into its column — 5 … 35' },
  { id: 'S6-payoff', from: 408, to: 504, name: 'Chart, key and crowd; sign 7 × 5 = 35' },
  { id: 'S7-gulp', from: 504, to: 552, name: 'Close: Rocco and the tiny cake under 35 hungry stares' },
  { id: 'S8-cake', from: 552, to: 624, name: 'Wide: the giant cake rolls in on its trolley' },
  { id: 'S9-party', from: 624, to: 816, name: 'Happy birthday: candles, confetti, the guests cheer' },
  { id: 'S10-cta', from: 816, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  { from: 0, to: 48, z: [2.75, 1.5], f: [[262, 1300], [430, 940]], ease: 'inOutCubic' },
  { from: 48, to: 96, z: [1.18, 1.21], f: [[540, 860], [540, 864]] },
  { from: 96, to: 168, z: [2.1, 2.16], f: [[760, 830], [760, 832]] },
  { from: 168, to: 240, z: [1.0, 1.02], f: [[540, 1030], [540, 1032]] },
  { from: 240, to: 408, z: [1.03, 1.05], f: [[540, 1010], [540, 1012]] },
  { from: 408, to: 504, z: [1.12, 1.15], f: [[540, 980], [540, 984]] },
  { from: 504, to: 552, z: [2.0, 2.06], f: [[300, 1260], [300, 1264]] },
  { from: 552, to: 624, z: [1.0, 1.02], f: [[540, 1030], [540, 1032]] },
  { from: 624, to: 816, z: [1.06, 1.09], f: [[540, 1020], [540, 1024]] },
  { from: 816, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const HEADLINE_OUT = [30, 44]; // after "Rocco baked a cake"
export const COUNT7 = [52, 4]; // Rocco counts the 7 balloons: balloon k glows at 52 + 4k
export const KEY_GLOW = 100; // "the key"
export const KEY_HEADS = 139; // "five guests": the 5 heads of the key pop in, 3 frames apart
export const POPS = [240, 264, 288, 312, 336, 360, 384]; // balloon k pops on "Five! Ten! … Thirty-five!"
export const DROP = 12; // its 5 guests tumble into the column below over 12 frames
export const SIGN = [444, 458]; // "is thirty-five guests"
export const STARE = 512; // "That tiny cake…": all 35 guests turn to stare at it
export const ROLL = [566, 606]; // "Roll in the giant cake!"
export const CANDLES = 628;
export const CHEER = 652; // "Happy birthday, Rocco!"
export const PAGE_TURN = [816, 840];
export const CTA_POP = 836;

export const VO = {
  v01: 2, v02: 76, v03: 172,
  c1: POPS[0], c2: POPS[1], c3: POPS[2], c4: POPS[3], c5: POPS[4], c6: POPS[5], c7: POPS[6],
  v04: 412, v05: 508, v06: 556, v07: 640, v08: 838,
};
export const VO_CLIP = {};

// The headline carries the hook; the narration's first line gets a caption once it folds away.
export const CAPTIONS = [
  [['Rocco baked a cake', 'for 7 guests.'], 44, 72],
  [['But wait! The key says', 'each balloon means 5 guests!'], 76, 168],
  [['Pop the balloons', 'and count by 5s!'], 172, 236],
  [['5!'], POPS[0], POPS[1]],
  [['5, 10!'], POPS[1], POPS[2]],
  [['5, 10, 15!'], POPS[2], POPS[3]],
  [['5, 10, 15, 20!'], POPS[3], POPS[4]],
  [['5, 10, 15, 20, 25!'], POPS[4], POPS[5]],
  [['5, 10, 15, 20, 25, 30!'], POPS[5], POPS[6]],
  [['5, 10, 15, 20, 25, 30, 35!'], POPS[6], 408],
  [['7 balloons times 5', 'is 35 guests!'], 412, 502],
  [["That tiny cake won't do!"], 508, 552],
  [['Roll in the giant cake!'], 556, 604],
  [['Happy birthday, Rocco!'], 640, 724],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

/** guest r (0..4) of balloon k lands in its column at this frame */
export function landAt(k, r) { return POPS[k] + 3 + 2 * r; }

export function sfxEvents() {
  const ev = [];
  ev.push(['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  for (let k = 0; k < 7; k++) ev.push(['tick', COUNT7[0] + COUNT7[1] * k, { pitch: 1 + 0.05 * k }]);
  ev.push(['ding', KEY_GLOW, { pitch: 1.1 }]);
  for (let r = 0; r < 5; r++) ev.push(['plop', KEY_HEADS + 3 * r, { pitch: 1.1 + 0.06 * r }]);
  for (let k = 0; k < 7; k++) ev.push(['pop', POPS[k], { pitch: 1.0 + 0.04 * k }], ['zip', POPS[k] + 2, { pitch: 1.1 + 0.05 * k }]);
  ev.push(['flap', SIGN[0], { pitch: 0.9 }], ['chime', SIGN[0] + 8, { step: 2 }]);
  ev.push(['hmm', STARE, {}]);
  ev.push(['roll', ROLL[0], { dur: ROLL[1] - ROLL[0] }], ['thud', ROLL[1], { soft: true }], ['boing', ROLL[1] + 2, { pitch: 1.2, soft: true }]);
  ev.push(['light', CANDLES, { step: 2 }], ['horn', CHEER - 4, {}], ['confetti', CHEER, { dur: 70 }], ['chime', CHEER + 10, { step: 3 }]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 10, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 14, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
