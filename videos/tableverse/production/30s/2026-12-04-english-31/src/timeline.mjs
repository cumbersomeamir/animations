// "Seven Crabs Save the Castle" (prime numbers: 7 crabs cannot stand in equal rows of 2, 3, 4, 5 or 6 — only one long
// row of 7 works, so 7 = 1 × 7 is a prime number; England NC Y5 "establish whether a number up to 100 is prime",
// CCSS 4.OA.B.4 "Determine whether a given whole number in the range 1–100 is prime or composite")
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut and every formation
// change lands on the 18-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): a determined little captain crab, claws up, in front of a
// looming wave; headline "SAVE THE CASTLE!". The wave keeps rising behind the crab in the opening shot.
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 72, name: 'Close: the captain crab, claws up, in front of the looming wave — "SAVE THE CASTLE!"' },
  { id: 'S2-crew', from: 72, to: 162, name: 'Wide: the beach, the castle and the wave; six more crabs pop out of the sand (seven in all) and scurry about' },
  { id: 'S3-twos', from: 162, to: 252, name: 'Medium: two in each row — 2, 2, 2 and one crab left over' },
  { id: 'S4-threes', from: 252, to: 324, name: 'Medium: three in each row — 3, 3 and one left over again (a rain cloud of gloom)' },
  { id: 'S5-nope', from: 324, to: 432, name: 'Three quick cuts: four, five, six in each row — a gap every time: nope, nope, nope' },
  { id: 'S6-row', from: 432, to: 522, name: 'Wide: one long row of seven works' },
  { id: 'S7-prime', from: 522, to: 612, name: 'The sign 7 = 1 × 7 and a PRIME! stamp' },
  { id: 'S8-wall', from: 612, to: 666, name: 'Wide: the wave towers over the row; the crabs lock claws — a crab wall' },
  { id: 'S9-crash', from: 666, to: 720, name: 'The wave crashes on the crab wall; the foam stops at their feet' },
  { id: 'S10-saved', from: 720, to: 810, name: 'Castle saved! A fish lands on the captain\'s head — nice hat, Captain' },
  { id: 'S11-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back that brings the castle into view
  { from: 0, to: 34, z: [2.3, 2.27], f: [[448, 725], [448, 729]] },
  { from: 34, to: 72, z: [2.27, 1.7], f: [[448, 729], [560, 880]] },
  { from: 72, to: 162, z: [1.0, 1.03], f: [[540, 1010], [540, 1014]] },
  { from: 162, to: 252, z: [1.6, 1.64], f: [[390, 1200], [390, 1204]] },
  { from: 252, to: 324, z: [1.82, 1.86], f: [[380, 1172], [382, 1174]] },
  { from: 324, to: 360, z: [1.8, 1.84], f: [[392, 1120], [394, 1120]] },
  { from: 360, to: 396, z: [1.6, 1.63], f: [[430, 1150], [428, 1150]] },
  { from: 396, to: 432, z: [1.48, 1.5], f: [[392, 1116], [394, 1116]] },
  { from: 432, to: 522, z: [1.05, 1.08], f: [[540, 1000], [540, 1004]] },
  { from: 522, to: 612, z: [1.3, 1.34], f: [[540, 1120], [540, 1124]] },
  { from: 612, to: 666, z: [1.12, 1.18], f: [[540, 890], [540, 900]] },
  { from: 666, to: 720, z: [1.46, 1.38], f: [[540, 990], [540, 996]] }, // punch in on the impact
  { from: 720, to: 756, z: [1.2, 1.24], f: [[640, 1110], [640, 1112]] },
  { from: 756, to: 810, z: [2.9, 3.0], f: [[540, 950], [540, 954]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const SNAPS = [4, 12]; // "Save the castle!": the captain snaps both pincers
export const LOOK_BACK = 36; // "A big wave is coming!": the captain looks back up at the wave
export const HEADLINE_OUT = [30, 44];
export const WHISTLE = 70; // the captain blows the whistle ("Quick!")
export const POP = 86; // "Seven crabs": six more crabs pop out of the sand, 3 frames apart (the captain makes seven)
export const CHAOS = [112, 150]; // "make equal rows!": everyone scurries about
export const FORM = { 2: [168, 186], 3: [258, 276], 4: [324, 338], 5: [360, 374], 6: [396, 410], 7: [440, 470] };
export const LEFT1 = 200; // "One crab is left over!"
export const LEFT2 = 290; // "Left over again!" (the rain cloud)
export const NOPE = { 4: 340, 5: 376, 6: 410 }; // the X on the gap + buzzer ("Nope!")
export const WORKS = 477; // "…of seven works!"
export const SIGN = [526, 540]; // the sign 7 = 1 × 7 ("Seven is a prime number")
export const STAMP = 541; // PRIME! stamp ("prime")
export const ONE_TIMES = 569; // "just one times… seven!": 1 × 7 glows on "one" and again on "seven" (REVEAL)
export const REVEAL = 601;
export const LINK = 625; // "Crab wall!": the crabs reach out on "wall" and lock claws at LINK + 10 (between "wall" and "Hold")
export const HOLD = 641; // "Hold on tight!"
export const TOPPLE = [646, 666]; // the wave's lip falls…
export const CRASH = 666; // …and crashes on the crab wall
export const RECEDE = [690, 720];
export const SAVED = 725; // "Castle saved!"
export const FISH = [730, 752]; // a fish leaps out of the foam and lands on the captain's head
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = { v01: 2, v02: 76, v03: 166, v04: 256, v05a: 326, v05b: 362, v05c: 398, v06: 436, v07: 524, v08: 620, v09: 724, v10: 838 };
export const VO_CLIP = {};

// The headline carries "Save the castle!"; captions start with the rest of the first line.
export const CAPTIONS = [
  [['A big wave is coming!'], 44, 72],
  [['Quick! 7 crabs,', 'make equal rows!'], 76, 160],
  [['Two in each row?', 'One crab is left over!'], 166, 250],
  [['Three in each row?', 'Left over again!'], 256, 322],
  [['Four? Nope!'], 326, 358],
  [['Five? Nope!'], 362, 394],
  [['Six? Nope!'], 398, 430],
  [['Only one long row', 'of 7 works!'], 436, 518],
  [['7 is a prime number:', 'just 1 × 7!'], 524, 616],
  [['Crab wall!', 'Hold on tight!'], 620, 664],
  [['Castle saved!'], 724, 756],
  [['Nice hat, Captain!'], 756, 806],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['surf', 0, { dur: TOPPLE[1] }]); // the wave's rumble grows until the crash
  for (const t of SNAPS) ev.push(['snap', t, {}]);
  ev.push(['whoosh', LOOK_BACK, { dur: 14 }], ['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  ev.push(['whistle', WHISTLE, {}]);
  for (let k = 0; k < 6; k++) ev.push(['pop', POP + 3 * k, { pitch: 1.1 + 0.06 * k }]);
  ev.push(['scuttle', CHAOS[0], { dur: CHAOS[1] - CHAOS[0], soft: true }]); // soft: it runs under "make equal rows"
  for (const k of [2, 3, 4, 5, 6, 7]) ev.push(['scuttle', FORM[k][0], { dur: FORM[k][1] - FORM[k][0] }]);
  ev.push(['buzz', LEFT1 + 14, {}], ['buzz', LEFT2 + 1, {}], ['plop', LEFT2 + 4, { pitch: 0.8 }]);
  for (const k of [4, 5, 6]) ev.push(['thud', NOPE[k], {}], ['buzz', NOPE[k] + 2, { short: true }]);
  ev.push(['ding', WORKS, { pitch: 1.5 }], ['sparkle', WORKS + 4, {}]);
  ev.push(['flap', SIGN[0], { pitch: 1.0 }], ['thud', STAMP, {}], ['chime', STAMP + 6, { step: 1 }]);
  // the clacks and the drum roll start after "wall", so they never cover the word
  ev.push(['snap', LINK + 10, {}], ['snap', LINK + 13, { pitch: 0.9 }], ['drumroll', LINK + 10, { dur: TOPPLE[1] - LINK - 14 }]);
  ev.push(['crash', CRASH, {}], ['splash', CRASH + 4, {}]);
  ev.push(['confetti', SAVED, {}], ['whoosh', FISH[0], { dur: FISH[1] - FISH[0] }], ['boing', FISH[1], { pitch: 1.2 }]);
  ev.push(['flop', 764, {}], ['flop', 782, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
