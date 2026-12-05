// "Escape the Croc!" (fractions of a set: 15 stones shared fairly between 3 frogs — one each, again and again — gives
// three equal shares of 5, so one third of 15 is 5; each frog lays its third as one row of the path: 3 rows of 5,
// 3 × 5 = 15. England NC Y2 "recognise, find, name and write fractions 1/3 … of a … set of objects", Y3 "fractions of a
// discrete set of objects"; CCSS 3.OA.A.2 "the number of objects in each share when … partitioned equally")
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut, every dealing round
// and every count lands on the 18-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): the leader frog, clutching a stone, with a goofy purple croc's
// jaws wide open right behind it; headline "ESCAPE THE CROC!". The jaws snap shut on "croc" and the frog leaps away.
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: the frog with a stone, the croc\'s open jaws right behind it — "ESCAPE THE CROC!"; snap, leap' },
  { id: 'S2-river', from: 54, to: 144, name: 'Wide: the river, the home log on the far bank, three frogs on a sandy island with a heap of 15 stones' },
  { id: 'S3-deal', from: 144, to: 288, name: 'Share them fairly: the leader deals one stone to each frog, five rounds — 1, 2, 3, 4, 5' },
  { id: 'S4-third', from: 288, to: 450, name: 'Three equal shares of 5; each share is one third — the sign "1/3 of 15 = 5"' },
  { id: 'S5-build', from: 450, to: 504, name: 'Each frog throws its 5 stones into the river: one row each' },
  { id: 'S6-rows', from: 504, to: 594, name: 'Three rows of five — the sign turns to 3 × 5 = 15' },
  { id: 'S7-cross', from: 594, to: 666, name: 'Jump! Jump! Jump! The frogs hop the 15 stones home; the croc lunges' },
  { id: 'S8-crunch', from: 666, to: 720, name: 'Crunch! The croc bites a stone — ouch, my teeth!' },
  { id: 'S9-laugh', from: 720, to: 810, name: 'The frogs laugh on the log; the dizzy croc grins and sinks — stones are not snacks' },
  { id: 'S10-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the frog leaps clear
  { from: 0, to: 30, z: [2.2, 2.17], f: [[345, 1068], [347, 1071]] },
  { from: 30, to: 54, z: [2.17, 1.6], f: [[347, 1071], [470, 1130]] },
  { from: 54, to: 144, z: [1.0, 1.03], f: [[540, 980], [540, 984]] },
  { from: 144, to: 216, z: [1.5, 1.54], f: [[500, 1150], [500, 1154]] },
  { from: 216, to: 288, z: [1.78, 1.84], f: [[560, 1172], [562, 1174]] },
  { from: 288, to: 378, z: [1.42, 1.46], f: [[540, 1160], [540, 1162]] },
  { from: 378, to: 450, z: [1.08, 1.11], f: [[540, 1010], [540, 1014]] },
  { from: 450, to: 504, z: [1.02, 1.05], f: [[540, 1000], [540, 1004]] },
  { from: 504, to: 594, z: [1.12, 1.16], f: [[540, 960], [540, 962]] },
  { from: 594, to: 666, z: [1.3, 1.36], f: [[560, 1150], [650, 900]], ease: 'inOutSine' }, // follows the frogs up the path
  { from: 666, to: 720, z: [1.9, 1.86], f: [[760, 800], [760, 803]] }, // punch in on the crunch
  { from: 720, to: 810, z: [1.45, 1.5], f: [[690, 820], [690, 822]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const SNAP = 16; // "Escape the croc!": the jaws snap shut on "croc"…
export const LEAP = [13, 31]; // …and the frog leaps clear, back to its place on the island
export const HEADLINE_OUT = [26, 40];
export const HOME_GLOW = 54; // "…a path home": the home log's door lights up
export const PATH_HINT = 58; // a dotted route from the island to the home log
export const HEAP_TAG = 64; // "fifteen stones": the heap's 15 tag
export const FROGS_WAVE = 134; // "three frogs": each frog pops up and waves (6 frames apart)
export const ROUNDS = [180, 198, 216, 234, 252]; // dealing: round k gives every frog one stone; stones land at R + 3j
export const DEAL_FLIGHT = 9;
export const SHARES = 292; // "Three equal shares": each share glows in turn (6 frames apart)
export const FIVE_EACH = 323; // "five each"
export const THIRD = 364; // "Each share is one third": a 1/3 tag pops above each share (4 frames apart)
export const SIGN = [386, 398]; // the sign "1/3 of 15 = 5" stands up on the far bank ("One third of fifteen…")
export const FIVE = 423; // "…is five!": share 1 and the sign glow
export const THROW0 = 452; // building: frog j throws stone k at THROW0 + 9k; it lands THROW_FLIGHT later
export const THROW_FLIGHT = 10;
export const ROWS_GLOW = 508; // "Three rows…": each row glows in turn (6 frames apart), a 5 tag on each row
export const FLIP = [538, 550]; // the sign flips to "3 × 5 = 15" ("three times five…")
export const FIFTEEN = 574; // "…is fifteen!"
export const CROSS0 = 596; // frog j starts hopping at CROSS0 + 6j; one hop every HOP frames
export const HOP = 3.5;
export const LUNGE = [650, 664]; // the croc rises at the far end of the top row and opens wide…
export const CHOMP = 668; // …and bites the stone the last frog has just left: CRUNCH
export const DIZZY = [676, 790];
export const LAUGH = 724; // "Stones are not snacks, Croc!"
export const SINK = [784, 806]; // the croc grins sheepishly and sinks: blub, blub
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = { v01: 2, v02: 40, v03: 104, c1: 179, c2: 197, c3: 215, c4: 233, c5: 251, v04: 290, v05: 348, v06: 506, v07: 598, v08: 671, v09: 724, v10: 838 };
export const VO_CLIP = {};

// The headline carries "Escape the croc!"; captions start with the next line. The dealing count grows in place.
export const CAPTIONS = [
  [['Build a path home', 'with 15 stones!'], 42, 100],
  [['Share them fairly', 'between 3 frogs!'], 104, 172],
  [['1'], 178, 196],
  [['1, 2'], 196, 214],
  [['1, 2, 3'], 214, 232],
  [['1, 2, 3, 4'], 232, 250],
  [['1, 2, 3, 4, 5!'], 250, 286],
  [['3 equal shares:', '5 each!'], 290, 344],
  [['Each share is', 'one third.'], 348, 384],
  [['One third of 15', 'is 5!'], 386, 446],
  [['3 rows of 5:', '3 × 5 = 15!'], 506, 594],
  [['Jump! Jump! Jump!', 'Home!'], 598, 652],
  [['Crunch!', 'Ouch, my teeth!'], 671, 716],
  [['Stones are not', 'snacks, Croc!'], 724, 806],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['river', 0, { dur: 812 }]); // the river babbles under the whole story
  ev.push(['splash', 0, { small: true }], ['chomp', SNAP, {}], ['boing', LEAP[0] + 2, { pitch: 1.5 }], ['flop', LEAP[1], {}]);
  ev.push(['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  ev.push(['ding', HOME_GLOW, { pitch: 1.2 }], ['pop', HEAP_TAG, { pitch: 1.0 }]);
  for (let j = 0; j < 3; j++) ev.push(['pop', FROGS_WAVE + 6 * j, { pitch: 1.1 + 0.12 * j }]);
  for (const R of ROUNDS) for (let j = 0; j < 3; j++) ev.push(['clack', R + 3 * j, { pitch: 0.9 + 0.1 * j }]);
  for (let j = 0; j < 3; j++) ev.push(['chime', SHARES + 6 * j, { step: j }]);
  ev.push(['sparkle', FIVE_EACH, {}]);
  for (let j = 0; j < 3; j++) ev.push(['pop', THIRD + 4 * j, { pitch: 1.3 }]);
  ev.push(['flap', SIGN[0], { pitch: 1.0 }], ['ding', FIVE, { pitch: 1.5 }]);
  for (let k = 0; k < 5; k++) ev.push(['plop', THROW0 + 9 * k + THROW_FLIGHT, { pitch: 0.9 + 0.08 * k }]);
  for (let j = 0; j < 3; j++) ev.push(['chime', ROWS_GLOW + 6 * j, { step: j + 1 }]);
  ev.push(['flap', FLIP[0], { pitch: 1.1 }], ['ding', FIFTEEN, { pitch: 1.5 }], ['sparkle', FIFTEEN + 3, {}]);
  ev.push(['patter', CROSS0, { dur: 64 }]);
  for (let j = 0; j < 3; j++) ev.push(['boing', CROSS0 + 6 * j + Math.round(16 * HOP), { pitch: 1.2 + 0.1 * j }]);
  ev.push(['splash', LUNGE[0], {}], ['chomp', CHOMP, { big: true }], ['crunch', CHOMP + 1, {}]);
  ev.push(['boing', DIZZY[0], { pitch: 0.8 }], ['sparkle', DIZZY[0] + 4, {}]);
  ev.push(['bubbles', SINK[0] + 4, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
