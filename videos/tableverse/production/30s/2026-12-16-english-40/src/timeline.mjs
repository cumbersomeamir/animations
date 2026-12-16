// "Colder Than Zero!" (negative numbers: counting back through zero. Numbers do not stop at 0: below zero they go on
// as minus 1, minus 2, minus 3 … and each one is colder. Six little penguins' ice stage is melting at 3 °C; they tickle
// a sleepy snow cloud and every sneeze makes it one degree colder: 2, 1, 0 — "Is zero the bottom?" — minus 1, minus 2,
// minus 3. Their slushy bricks freeze hard, and the six penguins carry two ice bricks each to rebuild the stage.
// England NC Y4 statutory "count backwards through zero to include negative numbers"; Y5 statutory "interpret negative
// numbers in context, count forwards and backwards with positive and negative whole numbers, including through zero";
// CCSS 6.NS.C.5 "positive and negative numbers are used together to describe quantities having opposite directions or
// values (e.g., temperature above/below zero …)".)
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut lands on the beat grid.
// Frame 0 is the finished hook image (also the thumbnail): see scene.mjs (candidates A / B, winner in qa/QA.md).
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: the sweating sun beside the big thermometer at 3 °C — "TOO WARM!"; pull back to the melting stage and a crying penguin' },
  { id: 'S2-setup', from: 54, to: 144, name: 'Full page: the sunny snow island, the sagging ice stage, six penguins with slushy bricks, the big thermometer at 3 °C — "It\'s three degrees. Too warm!"' },
  { id: 'S3-slush', from: 144, to: 198, name: 'Close: a penguin tries its brick — it flops over its face like jelly ("Ice melts above zero.")' },
  { id: 'S4-cloud', from: 198, to: 252, name: 'A sleepy snow cloud drifts over the sun; a penguin tickles it with a feather on a fishing rod — "ah… ah…"' },
  { id: 'S5-count', from: 252, to: 450, name: 'Close on the thermometer: every sneeze is one degree colder — 2, 1, 0; cheers; "Is zero the bottom?" — minus 1, minus 2, minus 3' },
  { id: 'S6-freeze', from: 450, to: 522, name: 'Frost spreads: the slushy bricks freeze hard and sparkle — "Brrr!"' },
  { id: 'S7-build', from: 522, to: 612, name: 'Six penguins carry two ice bricks each: six columns of two fill the wall, the stage lifts level' },
  { id: 'S8-show', from: 612, to: 666, name: 'Showtime: the penguins hop on stage under the spotlights' },
  { id: 'S9-payoff', from: 666, to: 810, name: 'The thermometer: 0 glows, then minus 1, minus 2, minus 3 pop out below zero' },
  { id: 'S10-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the headline folds away
  { from: 0, to: 30, z: [2.1, 2.07], f: [[330, 700], [330, 702]] },
  { from: 30, to: 54, z: [2.07, 1.0], f: [[330, 702], [540, 960]] },
  { from: 54, to: 144, z: [1.0, 1.03], f: [[540, 960], [540, 968]] },
  { from: 144, to: 198, z: [2.6, 2.66], f: [[650, 1200], [650, 1196]] },
  { from: 198, to: 252, z: [1.3, 1.33], f: [[600, 990], [590, 986]] },
  { from: 252, to: 450, z: [1.42, 1.5], f: [[420, 950], [420, 975]], ease: 'inOutSine' },
  { from: 450, to: 522, z: [1.7, 1.75], f: [[690, 1180], [690, 1176]] },
  { from: 522, to: 612, z: [1.3, 1.32], f: [[700, 1120], [700, 1116]] },
  { from: 612, to: 666, z: [1.4, 1.45], f: [[700, 1040], [700, 1030]] },
  // the payoff: wide on the stage and the thermometer ("Zero is not the bottom!"), then one continuous push in to the
  // thermometer for "minus one, minus two, minus three" (no cut at 702 or 750)
  { from: 666, to: 702, z: [1.12, 1.14], f: [[512, 960], [512, 966]] },
  { from: 702, to: 748, z: [1.14, 1.75], f: [[512, 966], [339, 1000]], ease: 'inOutSine' },
  { from: 748, to: 810, z: [1.75, 1.8], f: [[339, 1000], [330, 1004]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const HEADLINE_OUT = [26, 40];
export const TEMP0 = 3; // °C at the start
export const SLUSH = { droop: [150, 158], shake: [170, 190] }; // the hero's top brick flops over its face, then it shakes it off
export const CLOUD_IN = [150, 204]; // the snow cloud drifts in over the sun
export const ROD = [204, 214]; // the tickle rod rises
export const TICKLE = [214, 242]; // the feather tickles the cloud's nose
export const AH = [232, 252]; // "ah… ah…" — the cloud's face scrunches up
export const DOWN = [258, 276, 294]; // "Two!" "One!" "Zero!" — a sneeze at t-6, the liquid steps down t-6 … t
export const ZERO_CHEER = [298, 322];
export const PUZZLE = [322, 356]; // "Is zero the bottom?" — everyone looks at the thermometer
export const MINUS = [366, 393, 420]; // "Minus one!" "Minus two!" "Minus three!" — a sneeze at t-6, a step t-6 … t
export const STEP = 6;
export const FREEZE = [440, 500]; // frost spreads; the bricks set hard (penguin k sparkles at 452 + 6k)
export const PLACE = [540, 550, 560, 570, 580, 590]; // penguin k lifts its two bricks into column k (lands at P, P+4)
export const SLAB_POP = 600; // the slab springs level, the crack heals
export const HOP_ON = 614; // penguin k hops onto the stage at HOP_ON + 3k
export const SPOT = 630; // the spotlights snap on after the six hop-on pops (614–629), so "Showtime!" is not masked
export const ZERO_FLASH = 672; // "Zero is not the bottom!"
export const TILES = [750, 773, 789]; // the −1, −2, −3 tags pop with the spoken numbers (p2 words at 1.30 / 2.06 / 2.60 s)
export const CHEER = [700, 806];
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

// ---- narration (frame where each clip starts; clips in audio/narration/, durations in narration.json)
export const VO = {
  v01: 2, v02: 64, v03: 146, v04: 210,
  c1: 258, c2: 276, c3: 294, v05: 322, m1: 366, m2: 393, m3: 420,
  v06: 456, v07: 526, v08: 632, p1: 668, p2: 712, v10: 838,
};
export const VO_CLIP = {};

// The headline carries the first line; captions start with the next line. A caption whose first line repeats the
// previous one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['It’s 3 °C. Too warm!'], 64, 140],
  [['Ice melts above 0 °C.'], 146, 204],
  [['Tickle the snow cloud!'], 210, 252],
  [['2'], 258, 276],
  [['2, 1'], 276, 294],
  [['2, 1, 0!'], 294, 320],
  [['Is 0 the bottom?'], 322, 360],
  [['−1'], 366, 393],
  [['−1, −2'], 393, 420],
  [['−1, −2, −3!'], 420, 450],
  [['Brrr! The bricks freeze hard!'], 456, 522],
  [['6 penguins carry', '2 ice bricks each!'], 526, 606],
  [['Showtime!'], 632, 664],
  [['0 is not the bottom!'], 668, 712],
  [['0 is not the bottom!', 'Below 0: −1, −2, −3!'], 712, 806],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

// ---- sound events [name, frame, params] (built by audio/build_audio.py)
export function sfxEvents() {
  const ev = [];
  ev.push(['wind', 0, { dur: 806 }]); // a polar breeze over the snow island
  for (const f of [6, 31, 48, 84, 112, 132, 168, 186, 222]) ev.push(['drip', f, { pitch: 1 + 0.07 * ((f * 7) % 5) }]);
  ev.push(['sniff', 18, { pitch: 1.25 }], ['whoosh', 54, {}], ['glow', 72, { pitch: 0.9 }]);
  ev.push(['squish', SLUSH.droop[0] + 2, {}], ['wobble', SLUSH.shake[0], { dur: 20 }]);
  ev.push(['gust', CLOUD_IN[0] + 20, {}], ['snore', 196, { dur: 22 }]);
  ev.push(['whoosh', ROD[0], {}], ['tickle', TICKLE[0], { dur: TICKLE[1] - TICKLE[0] }], ['inhale', AH[0], { dur: AH[1] - AH[0] }]);
  // the count: a sneeze, a tick and a falling chime for every degree (3 → 2 → 1 → 0, then minus 1, minus 2, minus 3)
  [...DOWN, ...MINUS].forEach((t, k) => ev.push(['sneeze', t - STEP, { big: k === 0 ? 1 : 0, pitch: 1 + 0.04 * (k % 3) }], ['tick', t - 1, { pitch: 1.0 }], ['dchime', t, { step: k }]));
  ev.push(['horn', ZERO_CHEER[0], { pitch: 1.0 }], ['jingle', ZERO_CHEER[0] + 4, { n: 4 }], ['hmm', PUZZLE[0] + 31, { dur: 14 }]);
  ev.push(['frost', FREEZE[0], { dur: FREEZE[1] - FREEZE[0] }]);
  for (let k = 0; k < 6; k++) ev.push(['sparkle', 452 + 6 * k, {}]);
  // building: each penguin hops and lifts its two bricks into its column — two clinks per penguin, rising
  PLACE.forEach((t, k) => ev.push(['hop', t - 8, { pitch: 1.0 + 0.06 * k }], ['clink', t, { pitch: 0.8 + 0.08 * k }], ['clink', t + 4, { pitch: 0.84 + 0.08 * k }]));
  ev.push(['clunk', SLAB_POP, {}], ['sparkle', SLAB_POP + 2, {}], ['jingle', SLAB_POP + 4, { n: 5 }]);
  for (let k = 0; k < 6; k++) ev.push(['pop', HOP_ON + 3 * k, { pitch: 1.0 + 0.05 * k }]);
  ev.push(['spot', SPOT, {}]);
  ev.push(['ding', ZERO_FLASH, { pitch: 1.0 }]);
  TILES.forEach((t, k) => ev.push(['glow', t, { pitch: 1.0 / (1 + 0.12 * k) }]));
  ev.push(['confetti', CHEER[0] + 4, { dur: 60 }], ['jackpot', 801, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
