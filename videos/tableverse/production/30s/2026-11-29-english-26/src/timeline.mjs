// "How Many Costumes?" (a penguin star has 4 hats and 5 scarves; a costume = one hat + one scarf. Not 4 + 5 = 9: each
// hat goes with every scarf, so each hat makes a row of 5 costumes and 4 hats make 4 rows of 5 = 20) — frames @ 30 fps;
// 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every counted snap, row fill and cut lands on the grid.
// Frame 0 is the finished hook image (also the thumbnail): the penguin star on its turntable under the costume board —
// four hats on pegs down the left, five scarves on hooks along the top, the board still empty; headline
// "HOW MANY COSTUMES?".
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Medium: the penguin star under the costume board; "HOW MANY COSTUMES?"' },
  { id: 'S2-theatre', from: 54, to: 108, name: 'Wide: the theatre; the 4 hats glow, then the 5 scarves' },
  { id: 'S3-nine', from: 108, to: 144, name: 'Close: the star guesses nine — no! (head shake)' },
  { id: 'S4-items', from: 144, to: 198, name: 'Board: the 9 items bounce one by one — that only counts the things' },
  { id: 'S5-tophat', from: 198, to: 360, name: 'Top hat on; the turntable spins 5 times, one scarf each; flash; 5 photos fill row 1' },
  { id: 'S6-row', from: 360, to: 432, name: 'Close: one hat makes a row of five costumes' },
  { id: 'S7-rows', from: 432, to: 558, name: 'Wide: every hat gets all five scarves — rows fill 5, 10, 15, 20' },
  { id: 'S8-payoff', from: 558, to: 666, name: 'Hats (4 rows) pulse, scarves (5 columns) pulse; placard 4 × 5 = 20' },
  { id: 'S9-showtime', from: 666, to: 810, name: 'Not nine — twenty! The 20 photo penguins wave; spotlight, confetti, bow' },
  { id: 'S10-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  { from: 0, to: 54, z: [1.15, 1.18], f: [[540, 1122], [540, 1126]] },
  { from: 54, to: 108, z: [1.05, 1.07], f: [[540, 1160], [540, 1164]] },
  { from: 108, to: 144, z: [1.8, 1.85], f: [[560, 1470], [560, 1474]] },
  { from: 144, to: 198, z: [1.12, 1.15], f: [[540, 1130], [540, 1134]] },
  { from: 198, to: 360, z: [1.1, 1.13], f: [[555, 1140], [555, 1144]] },
  { from: 360, to: 432, z: [1.3, 1.34], f: [[545, 920], [545, 924]] },
  { from: 432, to: 558, z: [1.05, 1.07], f: [[540, 1160], [540, 1164]] },
  { from: 558, to: 666, z: [1.08, 1.11], f: [[545, 1152], [545, 1156]] },
  { from: 666, to: 810, z: [1.05, 1.07], f: [[540, 1160], [540, 1164]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const HEADLINE_OUT = [32, 46]; // after "How many different costumes?"
export const HATS_GLOW = [50, 63]; // "four hats"
export const SCARVES_GLOW = [69, 94]; // "five scarves"
export const GUESS = 112; // "Nine?"
export const SHAKE = [130, 146]; // head shake + boing just after "No!" (a boing on the word masked it)
export const ITEM_BOUNCE0 = 146; // the 9 items bounce one by one (4 hats, then 5 scarves), 5 frames apart
export const ITEM_GAP = 5;
export const TOPHAT_ON = 222; // "top hat": the top hat pops onto the star
export const ROW1_SLOTS = 232; // dashed slots appear for row 1
export const SNAP = [270, 288, 306, 324, 342]; // the turntable completes a spin, flash: costume k = top hat + scarf k
export const SPIN = 12; // a spin takes the 12 frames before the snap
export const FLY = 10; // the photo flies from the camera to its slot in 10 frames
export const ROW1_PULSE = 381; // "five costumes"
export const ALL_SLOTS = 440; // dashed slots for rows 2–4 appear
export const ROWS = [486, 504, 522, 540]; // "Five! Ten! Fifteen! Twenty!": row 1 pulses, rows 2–4 fill
export const HATS_PULSE = 570; // "Four hats"
export const SCARVES_PULSE = 590; // "five scarves"
export const SIGN = [614, 628]; // placard 4 × 5 = 20 ("is twenty costumes")
export const NOT_NINE = 676; // "Not nine."
export const WAVE = 699; // "Twenty!": the 20 photo penguins wave
export const SHOWTIME = 712; // "Showtime!": spotlight, confetti, bow
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = {
  v01: 2, v02: 112, v03: 204,
  c1: SNAP[0], c2: SNAP[1], c3: SNAP[2], c4: SNAP[3], c5: SNAP[4],
  v04: 364, v05: 426,
  r1: ROWS[0], r2: ROWS[1], r3: ROWS[2], r4: ROWS[3] + 2, // "Fifteen" runs 19 frames: "Twenty" starts 2 frames after the beat (no overlap)
  v06: 570, v07: 676, v08: 838,
};
export const VO_CLIP = {};

// The headline carries "How many different costumes?"; the rest of v01 gets a caption once it folds away.
export const CAPTIONS = [
  [['4 hats and 5 scarves!'], 46, 104],
  [['9? No! That just counts', 'the hats and scarves.'], 112, 198],
  [['Try the top hat', 'with every scarf!'], 204, 264],
  [['1!'], SNAP[0], SNAP[1]],
  [['1, 2!'], SNAP[1], SNAP[2]],
  [['1, 2, 3!'], SNAP[2], SNAP[3]],
  [['1, 2, 3, 4!'], SNAP[3], SNAP[4]],
  [['1, 2, 3, 4, 5!'], SNAP[4], 358],
  [['One hat makes 5 costumes.'], 364, 426],
  [['Every hat gets all 5 scarves:'], 426, 484],
  [['5!'], ROWS[0], ROWS[1]],
  [['5, 10!'], ROWS[1], ROWS[2]],
  [['5, 10, 15!'], ROWS[2], ROWS[3]],
  [['5, 10, 15, 20!'], ROWS[3], 556],
  [['4 hats times 5 scarves', 'is 20 costumes!'], 570, 664],
  [['Not 9. 20! Showtime!'], 676, 770],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

// costume (row i = hat i, column j = scarf j), i in 0..3, j in 0..4: the frame its photo lands on the board
export function landAt(i, j) {
  if (i === 0) return SNAP[j] + FLY;
  return ROWS[i] - 6 + 2 * j; // rows 2–4 fill left to right, the last photo landing 2 frames after the count
}

export function sfxEvents() {
  const ev = [];
  ev.push(['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  for (let i = 0; i < 4; i++) ev.push(['tick', HATS_GLOW[0] + 3 * i, { pitch: 1 + 0.05 * i }]);
  for (let j = 0; j < 5; j++) ev.push(['tick', SCARVES_GLOW[0] + 4 * j, { pitch: 1.2 + 0.05 * j }]);
  ev.push(['boing', SHAKE[0], { pitch: 0.8 }]);
  for (let k = 0; k < 9; k++) ev.push(['plop', ITEM_BOUNCE0 + ITEM_GAP * k, { pitch: 0.9 + 0.06 * k }]);
  ev.push(['pop', TOPHAT_ON, { pitch: 1.1 }]);
  for (let j = 0; j < 5; j++) {
    ev.push(['whoosh', SNAP[j] - SPIN, { dur: SPIN }]); // the turntable spins
    ev.push(['shutter', SNAP[j], {}]); // flash
    ev.push(['flap', SNAP[j] + FLY, { pitch: 1.3 }]); // the photo lands on the board
  }
  ev.push(['light', ROW1_PULSE, { step: 1 }]);
  ev.push(['light', ROWS[0], { step: 1 }]);
  for (let i = 1; i < 4; i++) ev.push(['zip', ROWS[i] - 6, { pitch: 1 + 0.1 * i }]);
  ev.push(['light', HATS_PULSE, { step: 2 }], ['light', SCARVES_PULSE, { step: 3 }]);
  ev.push(['flap', SIGN[0], { pitch: 0.9 }], ['chime', SIGN[0] + 8, { step: 2 }]);
  ev.push(['tick', NOT_NINE, { pitch: 0.8 }]);
  for (let j = 0; j < 5; j++) ev.push(['plop', WAVE + 3 * j, { pitch: 1.0 + 0.08 * j }]);
  ev.push(['shutter', SHOWTIME, {}], ['sparkle', SHOWTIME + 2, {}], ['confetti', SHOWTIME + 4, { dur: 60 }]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
