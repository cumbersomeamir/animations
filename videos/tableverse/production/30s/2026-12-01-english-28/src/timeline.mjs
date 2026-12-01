// "Stop That Train!" (area of a rectangle by tiling: the crash frame is 6 cushions long and 5 rows tall; square cushions
// cover it with no gaps or overlaps, so its area is 5 rows of 6 = 5 × 6 = 30 squares) — frames @ 30 fps; 900 = 30.000 s.
// The music runs at 100 bpm: one beat = 18 frames; the row counts and the cuts land on the beat grid.
// Frame 0 is the finished hook image (also the thumbnail): a runaway toy train chugging out of the tunnel with the robot
// driver panicking, the empty crash frame at the end of the lower track, the mouse crew on the shelf with the cushion
// box; headline "STOP THAT TRAIN!".
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Wide: the runaway train leaves the tunnel; the empty frame; "STOP THAT TRAIN!"' },
  { id: 'S2-driver', from: 54, to: 108, name: 'Close: the robot driver pulls the brake — it snaps' },
  { id: 'S3-plan', from: 108, to: 216, name: 'Medium: the mouse crew, the empty frame — how many square cushions?' },
  { id: 'S4-row', from: 216, to: 324, name: 'Close on the frame: one row fits 6; the frame is 5 rows tall' },
  { id: 'S5-rows', from: 324, to: 414, name: 'Wide: rows of 6 fly in — 6, 12, 18, 24, 30 — while the train nears the top' },
  { id: 'S6-area', from: 414, to: 576, name: 'Medium on the wall: 5 rows of 6, sign 5 × 6 = 30; the area glows square by square' },
  { id: 'S7-summit', from: 576, to: 612, name: 'Close: the train tips over the top' },
  { id: 'S8-bonk', from: 612, to: 666, name: 'Wide: the train races down and bonks into the cushion wall' },
  { id: 'S9-saved', from: 666, to: 810, name: 'Medium: saved — the crew cheers, the driver is dizzy and happy' },
  { id: 'S10-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  { from: 0, to: 54, z: [1.6, 1.63], f: [[330, 940], [334, 940]] },
  { from: 54, to: 108, z: [2.3, 2.35], f: [[330, 706], [338, 702]] },
  { from: 108, to: 216, z: [1.3, 1.33], f: [[520, 1170], [520, 1174]] },
  { from: 216, to: 324, z: [1.55, 1.6], f: [[330, 1200], [330, 1204]] },
  { from: 324, to: 414, z: [1.05, 1.07], f: [[540, 1000], [540, 1004]] },
  { from: 414, to: 576, z: [1.35, 1.4], f: [[370, 1150], [370, 1154]] },
  { from: 576, to: 612, z: [1.7, 1.75], f: [[800, 750], [806, 750]] },
  { from: 612, to: 666, z: [1.05, 1.07], f: [[540, 1000], [540, 1004]] },
  { from: 666, to: 810, z: [1.25, 1.28], f: [[500, 1150], [500, 1154]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const HEADLINE_OUT = [30, 44]; // after "Stop that train!"
export const BRAKE_SNAP = 82; // "its brakes are broken": the lever snaps off
export const FRAME_GLOW = 104; // "this frame"
export const ROW0 = 222; // bottom-row cushions land 5 frames apart from here ("One row fits six")
export const ROW0_GAP = 5;
export const SIDE_TICKS = 270; // "five rows tall": side ticks 1–5, 5 frames apart
export const ROWS = [324, 342, 360, 378, 396]; // "Six! Twelve! Eighteen! Twenty-four! Thirty!": row 1 pulses, rows 2–5 fly in
export const ROW_PULSES = 426; // "Five rows of six": the rows pulse bottom to top, 6 frames apart
export const SIGN = [470, 484]; // "five times six is thirty"
export const UNIT = 520; // "The wall's area…": one cushion = one square
export const SWEEP = [528, 558]; // …the 30 squares light one by one; then the whole area glows
export const SUMMIT = [576, 596]; // the train tips over the top and disappears behind the block tower
export const RACE = [612, 648]; // it reappears on the lower track and races to the wall
export const BONK = 648;
export const CHEER = 672;
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = {
  v01: 2, v02: 76, v03: 140, v04: 216, v05: 258,
  r1: ROWS[0], r2: ROWS[1], r3: ROWS[2], r4: ROWS[3], r5: ROWS[4] + 4, // "Twenty-four" runs 22 frames: "Thirty" 4 frames after its beat
  v06: 424, v07: 520, v09: 654, v08: 838,
};
export const VO_CLIP = {};

// The headline carries "Stop that train!"; the rest of v01 gets a caption once it folds away.
export const CAPTIONS = [
  [['Its brakes are broken!'], 44, 72],
  [['Quick, build a cushion wall', 'in this frame!'], 76, 136],
  [['How many square cushions', 'will fill it?'], 140, 210],
  [['One row fits 6.'], 216, 254],
  [['The frame is 5 rows tall.'], 258, 318],
  [['6!'], ROWS[0], ROWS[1]],
  [['6, 12!'], ROWS[1], ROWS[2]],
  [['6, 12, 18!'], ROWS[2], ROWS[3]],
  [['6, 12, 18, 24!'], ROWS[3], ROWS[4]],
  [['6, 12, 18, 24, 30!'], ROWS[4], 418],
  [['5 rows of 6:', '5 times 6 is 30!'], 424, 516],
  [["The wall's area", 'is 30 squares.'], 520, 576],
  [['Bonk! Saved', 'by the cushions!'], 654, 730],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

/** cushion (row i from the bottom 0..4, column j 0..5): the frame it lands in the frame */
export function landAt(i, j) {
  if (i === 0) return ROW0 + ROW0_GAP * j;
  return ROWS[i] - 10 + 2 * j; // rows 2–5 fly in left to right, the last landing on the count
}

export function sfxEvents() {
  const ev = [];
  ev.push(['uphill', 4, { dur: SUMMIT[0] - 4 }]); // slow steam puffs while the train labours up the hill (picture puffs every 15 frames)
  ev.push(['whistle', 8, { short: true }], ['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  ev.push(['crack', BRAKE_SNAP, {}], ['boing', BRAKE_SNAP + 6, { pitch: 0.7, soft: true }]);
  ev.push(['light', FRAME_GLOW, { step: 1 }]);
  for (let j = 0; j < 6; j++) ev.push(['plop', landAt(0, j), { pitch: 0.9 + 0.05 * j }]);
  for (let k = 0; k < 5; k++) ev.push(['tick', SIDE_TICKS + 5 * k, { pitch: 1 + 0.06 * k }]);
  ev.push(['light', ROWS[0], { step: 1 }]);
  for (let i = 1; i < 5; i++) ev.push(['zip', ROWS[i] - 10, { pitch: 0.9 + 0.08 * i }], ['plop', ROWS[i], { pitch: 0.8 }]);
  for (let i = 0; i < 5; i++) ev.push(['tick', ROW_PULSES + 6 * i, { pitch: 0.9 + 0.05 * i }]);
  ev.push(['flap', SIGN[0], { pitch: 0.9 }], ['chime', SIGN[0] + 8, { step: 2 }]);
  ev.push(['ding', UNIT, { pitch: 1.1 }], ['sparkle', SWEEP[0] + 4, {}], ['light', SWEEP[1], { step: 3 }]);
  ev.push(['whistle', SUMMIT[0] - 4, { short: true }], ['whoosh', SUMMIT[1] - 6, { dur: 18 }]);
  ev.push(['zoom', RACE[0], { dur: RACE[1] - RACE[0] }], ['chug', RACE[0], { dur: RACE[1] - RACE[0] }]);
  ev.push(['boing', BONK, { pitch: 0.75 }], ['thud', BONK, {}], ['squish', BONK + 2, {}]);
  ev.push(['sparkle', CHEER, {}], ['chime', CHEER + 8, { step: 3 }], ['whistle', CHEER + 30, { short: true }]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
