// "Come Back, Kite!" (repeating-pattern prediction with the 3 times table: a kite tail needs 20 paper bows in the
// pattern orange, purple, blue, again and again — every third bow is blue, so the blue bows sit at 3, 6, 9, 12, 15, 18:
// the 3 times table; 18 is blue, so 19 is orange and 20 is purple. The squirrel holding the tail end is number 21 =
// 3 × 7: blue! England NC Y2 "order and arrange combinations of mathematical objects in patterns and sequences" and
// "count in steps of 2, 3, and 5 from 0"; Y3 "recall and use multiplication … facts for the 3 … multiplication tables";
// CCSS 4.OA.C.5 "Generate a number or shape pattern that follows a given rule. Identify apparent features of the pattern
// that were not explicit in the rule itself.")
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut and every count lands on
// the 18-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): a squirrel yanked off its feet, clinging to the string of a
// grinning runaway kite; headline "COME BACK, KITE!". The squirrel yanks the kite back on "kite" and pegs it down.
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: a squirrel yanked off its feet by a grinning runaway kite — "COME BACK, KITE!"; yank, drop, peg' },
  { id: 'S2-tail', from: 54, to: 180, name: 'Wide: the pegged kite and its long tail on the meadow, knots 1–20; bows 1–6: orange, purple, blue, again' },
  { id: 'S3-question', from: 180, to: 252, name: 'The squirrel races down the tail to knot 20: orange, purple or blue? "?"' },
  { id: 'S4-every-third', from: 252, to: 414, name: 'Every third bow is blue: 3, 6 … 9, 12, 15, 18 — the squirrel hops the count, predicted blue bows pop up' },
  { id: 'S5-table', from: 414, to: 468, name: 'The sign: the 3 times table — 3 6 9 12 15 18' },
  { id: 'S6-predict', from: 468, to: 558, name: '18 is blue, so 19 is orange and 20 is purple (predicted bows)' },
  { id: 'S7-montage', from: 558, to: 612, name: 'Tie them all, quick! Bows 7–19 in a whirl' },
  { id: 'S8-twenty', from: 612, to: 684, name: 'Bow 20: purple — yes! The peg pops; the squirrel grabs the tail end' },
  { id: 'S9-launch', from: 684, to: 810, name: 'Up, up and away: the kite flies with 20 bows and the squirrel as number 21 — 3 × 7: a blue bow on its tail' },
  { id: 'S10-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the squirrel pegs the kite
  { from: 0, to: 30, z: [2.35, 2.32], f: [[527, 898], [529, 901]] },
  { from: 30, to: 54, z: [2.32, 1.5], f: [[529, 901], [600, 1010]] },
  { from: 54, to: 180, z: [1.12, 1.15], f: [[585, 1058], [588, 1062]] },
  { from: 180, to: 252, z: [1.42, 1.62], f: [[700, 1150], [367, 1228]], ease: 'inOutSine' }, // follows the squirrel down the tail
  { from: 252, to: 324, z: [1.6, 1.66], f: [[713, 1100], [713, 1102]] },
  { from: 324, to: 414, z: [1.42, 1.46], f: [[680, 1170], [430, 1186]], ease: 'inOutSine' }, // pans along the count
  { from: 414, to: 468, z: [1.08, 1.11], f: [[540, 1000], [540, 1004]] },
  { from: 468, to: 558, z: [2.15, 2.2], f: [[270, 1170], [270, 1172]] },
  { from: 558, to: 612, z: [1.12, 1.15], f: [[585, 1058], [588, 1062]] },
  { from: 612, to: 684, z: [1.95, 2.0], f: [[330, 1180], [332, 1182]] },
  { from: 684, to: 720, z: [1.0, 1.03], f: [[560, 950], [570, 935]], ease: 'outSine' },
  { from: 720, to: 810, z: [2.05, 2.1], f: [[345, 1050], [347, 1046]] }, // close on the squirrel: number 21
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const YANK = 17; // "Come back, kite!": the squirrel yanks the string on "kite"…
export const DROP = [20, 28]; // …drops back onto the grass…
export const PEG = 34; // …and thunks a tent peg in: the kite is tethered
export const HEADLINE_OUT = [26, 40];
export const TAGS = 61; // "…twenty bows": knot tags 1–20 pop along the tail (one per frame: 20 lands on "twenty")
export const TIES1 = [113, 131, 142, 150, 158, 166]; // bows 1–6: "orange, purple, blue, again and again"
export const RUN = [184, 234]; // the squirrel races down the tail to knot 20 holding a bow that changes colour…
export const SAY = [191, 212, 226]; // …on "orange", "purple", "blue"
export const QMARK = 239; // "…for bow twenty?": a big "?" over knot 20
export const RUN_BACK = [254, 302]; // the squirrel races back up the tail to bow 3
export const COUNTS = [306, 324, 342, 360, 378, 398]; // "Three! Six! Nine! Twelve! Fifteen! Eighteen!": bows 3, 6, … 18
export const SIGN = [420, 432]; // "The three times table!": the sign stands up on the hill
export const N19 = 474, G19 = 490, N20 = 519, G20 = 531; // "So nineteen is orange, and twenty is purple!"
export const ZIP = [558, 565]; // "Tie them all, quick!": the squirrel zips back to knot 7…
export const tie2 = (i) => 566 + (i - 7) * 3.5; // …and ties bows 7–19
export const TIE20 = 620; // "Twenty: purple!"
export const YES = 642;
export const PEG_POP = 660; // the kite tugs the peg out: twang!
export const GRAB = 666; // the squirrel grabs the tail end
export const LAUNCH = [684, 724]; // "Up, up and away!"
export const N21 = 728; // "Twenty-one…": a 21 tag at the squirrel (the tail's 21st place)
export const BLUE21 = 783; // "…blue!": a blue bow pops onto the squirrel's own tail
export const LAUGH = 788;
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = { v01: 2, v02: 58, v03: 190, v04: 258, c3: 306, c6: 324, c9: 342, c12: 360, c15: 378, c18: 398, v05: 418, v06: 470, v07: 562, v08: 616, v09: 690, v10: 724, v11: 838 };
export const VO_CLIP = {};

// The headline carries "Come back, kite!"; captions start with the next line. A caption whose first line repeats the
// previous one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['Its tail needs 20 bows:', ''], 60, 112],
  [['Its tail needs 20 bows:', 'orange,'], 112, 130],
  [['Its tail needs 20 bows:', 'orange, purple,'], 130, 141],
  [['Its tail needs 20 bows:', 'orange, purple, blue…'], 141, 150],
  [['…again and again!'], 150, 186],
  [['Orange, purple or blue', 'for bow 20?'], 192, 254],
  [['Every 3rd bow is blue:', ''], 260, 305],
  [['Every 3rd bow is blue:', '3'], 305, 323],
  [['Every 3rd bow is blue:', '3, 6'], 323, 341],
  [['Every 3rd bow is blue:', '3, 6, 9'], 341, 359],
  [['Every 3rd bow is blue:', '3, 6, 9, 12'], 359, 377],
  [['Every 3rd bow is blue:', '3, 6, 9, 12, 15'], 377, 396],
  [['Every 3rd bow is blue:', '3, 6, 9, 12, 15, 18!'], 396, 414],
  [['The 3 times table!'], 418, 462],
  [['So 19 is orange,', ''], 470, 516],
  [['So 19 is orange,', 'and 20 is purple!'], 516, 552],
  [['Tie them all, quick!'], 562, 606],
  [['20: purple! Yes!'], 616, 662],
  [['Up, up and away!'], 690, 720],
  [['21 is 3 × 7…', ''], 724, 782],
  [['21 is 3 × 7…', 'blue!'], 782, 808],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['wind', 0, { dur: 812 }]); // a breezy meadow under the whole story
  ev.push(['gust', 0, {}], ['flutter', 2, { dur: 30 }]);
  ev.push(['twang', YANK, { pitch: 0.9 }], ['whoosh', YANK + 1, {}], ['flop', DROP[1], {}], ['thunk', PEG, {}]);
  ev.push(['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  for (let i = 1; i <= 20; i += 1) if (i % 4 === 0 || i === 1) ev.push(['tick', TAGS + i - 1, { pitch: 0.9 + i * 0.02 }]);
  TIES1.forEach((t, k) => ev.push(['pop', t, { pitch: [1.0, 1.12, 1.26][k % 3] }], ['hop', t - 5, { pitch: 1.1 }]));
  ev.push(['patter', RUN[0], { dur: RUN[1] - RUN[0] }]);
  SAY.forEach((t, k) => ev.push(['blip', t, { pitch: [1.0, 1.12, 1.26][k] }]));
  ev.push(['boing', QMARK, { pitch: 1.4 }]);
  ev.push(['patter', RUN_BACK[0], { dur: RUN_BACK[1] - RUN_BACK[0] }]);
  COUNTS.forEach((t, k) => ev.push(['chime', t, { step: k }], ['hop', t - 1, { pitch: 1.0 + 0.05 * k }]));
  ev.push(['flap', SIGN[0], { pitch: 1.0 }], ['ding', SIGN[1] + 8, { pitch: 1.3 }]);
  ev.push(['hop', N19, { pitch: 1.2 }], ['blip', G19, { pitch: 1.0 }], ['hop', N20, { pitch: 1.25 }], ['blip', G20, { pitch: 1.12 }]);
  ev.push(['zip', ZIP[0], {}]);
  for (let i = 7; i <= 19; i++) ev.push(['pop', Math.round(tie2(i)), { pitch: 0.95 + (i - 7) * 0.04, quiet: true }]);
  ev.push(['pop', TIE20, { pitch: 1.12 }], ['ding', TIE20 + 4, { pitch: 1.5 }], ['sparkle', TIE20 + 6, {}]);
  ev.push(['boing', YES, { pitch: 1.3 }]);
  ev.push(['twang', PEG_POP, { pitch: 1.2 }], ['whoosh', PEG_POP + 2, {}], ['gust', GRAB, {}]);
  ev.push(['whoosh', LAUNCH[0] + 2, { long: true }], ['flutter', LAUNCH[0] + 4, { dur: 120 }]);
  ev.push(['pop', N21, { pitch: 1.3 }], ['pop', BLUE21, { pitch: 1.26 }], ['ding', BLUE21 + 2, { pitch: 1.5 }], ['sparkle', BLUE21 + 4, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
