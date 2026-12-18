// "Not Ivy, IV!" (Roman numerals: reading IV and VI. I means 1 and V means 5; when the smaller numeral comes BEFORE
// the bigger one it is taken away — IV is 5 − 1 = 4 — and when it comes AFTER it is added — VI is 5 + 1 = 6. Three
// raccoons must light the night train before it leaves; every carriage's brass plaque asks for IV lanterns. One fetches
// ivy, one reads it as VI and hangs six (the rail snaps); then the letters come alive on a pop-up card: V is five, the I
// in front takes one away — 1, 2, 3, 4 — IV is four. Three raccoons hang four lanterns each; all aboard!
// England NC Y4 statutory "read Roman numerals to 100 (I to C) …"; Y3 statutory "tell and write the time from an
// analogue clock, including using Roman numerals from I to XII …".)
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut lands on the beat grid.
// Frame 0 is the finished hook image (also the thumbnail): see scene.mjs (candidates A / B, winner in qa/QA.md).
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: a raccoon scratches its head at a brass carriage plaque that says IV — "WHAT\'S IV?"; pull back to the dark night train' },
  { id: 'S2-setup', from: 54, to: 126, name: 'The moonlit station: the night train with three dark carriages, an IV plaque on each, three raccoons with crates of lanterns' },
  { id: 'S3-ivy', from: 126, to: 216, name: 'Close: the red raccoon reads "Ivy?", fetches an armful of ivy and stuffs it in — leaves everywhere' },
  { id: 'S4-six', from: 216, to: 306, name: 'Medium: the teal raccoon sees VI, hangs six lanterns — the rail snaps, a lantern bonks him' },
  { id: 'S5-proof', from: 306, to: 522, name: 'A pop-up card: V is five (five lanterns); the I hops in front and takes one away; 1, 2, 3, 4 — IV is four' },
  { id: 'S6-load', from: 522, to: 612, name: 'Three raccoons hang four lanterns each: three carriages, three groups of four, the windows glow' },
  { id: 'S7-depart', from: 612, to: 666, name: 'All aboard: the raccoons hop in and wave from the windows, the engine toots and starts to roll' },
  { id: 'S8-payoff', from: 666, to: 810, name: 'Two cards: IV (I before V: one less, four lanterns) and VI (I after V: one more, six lanterns), over the lit train as it rolls away' },
  { id: 'S9-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the headline folds away
  { from: 0, to: 30, z: [2.35, 2.32], f: [[255, 1190], [255, 1188]] },
  { from: 30, to: 54, z: [2.32, 1.15], f: [[255, 1188], [500, 1060]] },
  { from: 54, to: 126, z: [1.15, 1.18], f: [[500, 1060], [500, 1066]] },
  { from: 126, to: 216, z: [2.0, 2.06], f: [[230, 1170], [226, 1166]] },
  { from: 216, to: 306, z: [1.9, 1.95], f: [[430, 1150], [430, 1146]] },
  { from: 306, to: 522, z: [1.42, 1.46], f: [[540, 920], [540, 924]] },
  { from: 522, to: 612, z: [1.3, 1.33], f: [[430, 1070], [430, 1066]] },
  { from: 612, to: 666, z: [1.15, 1.18], f: [[500, 1060], [520, 1056]] },
  { from: 666, to: 810, z: [1.08, 1.12], f: [[540, 880], [540, 872]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames). Sound effects sit in the gaps between narration lines, never on the one-word lines (english-40
// lesson: a cluster of pops masked "Showtime!").
export const HEADLINE_OUT = [40, 52];
export const PLAQUE_GLOW = 88; // "… eye vee lanterns": the three plaques glow (silent)
// the ivy gag (red raccoon, carriage 0): a light-bulb idea on "Ivy?", a scamper to the planter, a tug, back, stuff, burst
export const IVY = { idea: 128, run: [146, 154], back: [160, 172], stuff: [172, 180], burst: 180, laugh: [186, 214] };
// the six gag (teal raccoon, carriage 1): the letters swap in his thought bubble, he hangs six, the rail snaps
export const SIX = { think: [218, 240], swap: [222, 230], hang: [248, 252, 256, 260, 264, 268], snap: 270, bonk: 276 };
// the proof card
export const CARD_IN = [306, 318];
export const FIVE = [334, 338, 342, 346, 350]; // five lanterns pop under the V (after "V is five.")
export const I_HOP = [348, 360]; // the I hops in and lands in front of the V
export const TAKE = 388; // "… take one away!": the I knocks the fifth lantern off; it flies to the teal raccoon
export const COUNT = [422, 439, 456, 473]; // "One!" "Two!" "Three!" "Four!" — each lantern glows
export const FOUR_TAG = 504; // "IV is four!" ("four" at +0.38 s)
// loading: raccoon k hangs lantern j at HANG[k] + 5j
export const LOAD_CUT = 522; // the cut from the proof card to the loading scene
export const HANG = [536, 556, 576];
export const HEADLAMP = 600;
export const BOARD = [636, 660]; // after "All aboard!": the raccoons hop aboard and pop up at the windows
export const WHISTLE = 654;
export const ROLL = 662; // the train starts to roll (slowly, then away under the payoff cards)
export const TRAIN_GONE = 800;
// the payoff cards
export const CARD_IV = 670, IV_LESS = 699, IV_TAG = 712; // p1 at 674: "one less" at +0.84 s, "four" at +1.28 s
export const CARD_VI = 737, VI_MORE = 766, VI_TAG = 775; // p2 at 741: "one more" at +0.82 s, "six" at +1.14 s
export const CHEER = [712, 806];
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

// ---- narration (frame where each clip starts; clips in audio/narration/, durations in narration.json)
export const VO = {
  v01: 2, v02: 60, v03: 130, v04: 188, v05: 232, v06: 281,
  v07: 310, v08: 368, c1: 422, c2: 439, c3: 456, c4: 473, v09: 492,
  v10: 524, v11: 614, p1: 674, p2: 741, v12: 838,
};
export const VO_CLIP = {};

// The headline carries the first line; captions start with the next line. A caption whose first line repeats the
// previous one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['Each carriage needs', 'IV lanterns.'], 60, 122],
  [['Ivy?'], 130, 182],
  [['Not ivy, silly!'], 188, 216],
  [['6?'], 232, 270],
  [['Oops! Too many!'], 281, 306],
  [['V is 5.'], 310, 364],
  [['I before V?', 'Take 1 away!'], 368, 420],
  [['1'], 422, 439],
  [['1, 2'], 439, 456],
  [['1, 2, 3'], 456, 473],
  [['1, 2, 3, 4!'], 473, 490],
  [['IV is 4!'], 492, 522],
  [['3 raccoons hang', '4 lanterns each!'], 524, 606],
  [['All aboard!'], 614, 662],
  [['I before V: 4!'], 674, 741],
  [['I before V: 4!', 'I after V: 6!'], 741, 806],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

// ---- sound events [name, frame, params] (built by audio/build_audio.py)
export function sfxEvents() {
  const ev = [];
  ev.push(['crickets', 0, { dur: 806 }]); // a quiet night at the station
  ev.push(['whoosh', 46, {}], ['steam', 118, { short: 1 }]); // the headline folds away; the engine sighs
  // ivy: a light-bulb click, a scamper off and back, a tug, rustling leaves, a puff of leaves
  ev.push(['click', IVY.idea - 1, {}], ['patter', IVY.run[0], { dur: 8 }], ['rustle', IVY.run[1], { dur: 6 }]);
  ev.push(['patter', IVY.back[0], { dur: 12 }], ['rustle', IVY.stuff[0], { dur: 8 }], ['leafburst', IVY.burst, {}]);
  // six: a thinking hum, the letters swap (a swish), six clinks rising, the rail snaps, a bonk
  ev.push(['hmm', SIX.think[0], { dur: 12 }], ['swish', SIX.swap[0], {}]);
  SIX.hang.forEach((t, k) => ev.push(['clink', t, { pitch: 0.9 + 0.07 * k }]));
  ev.push(['crack', SIX.snap, {}], ['bonk', SIX.bonk, { quiet: 1 }]);
  // the proof card
  ev.push(['pop', CARD_IN[0], { pitch: 0.8 }]);
  FIVE.forEach((t, k) => ev.push(['pop', t, { pitch: 1.0 + 0.06 * k, quiet: 1 }]));
  ev.push(['boing', I_HOP[0] + 1, {}], ['thud', I_HOP[1], {}], ['flick', TAKE - 1, {}]);
  COUNT.forEach((t, k) => ev.push(['tick', t - 1, { pitch: 1.0 }], ['chime', t, { step: k }]));
  ev.push(['ding', 519, { pitch: 1.0 }]);
  // loading: three raccoons hang four lanterns each — four soft clinks per carriage, the windows light; the headlamp
  HANG.forEach((h, k) => { for (let j = 0; j < 4; j++) ev.push(['clink', h + 5 * j, { pitch: 1.0 + 0.1 * k + 0.03 * j, quiet: 1 }]); });
  ev.push(['glow', 596, { pitch: 1.2 }], ['click', HEADLAMP, {}]);
  // all aboard (after the line): three hops, a toot, a hiss, and the train chugs off
  for (let k = 0; k < 3; k++) ev.push(['hop', BOARD[0] + 5 * k, { pitch: 1.0 + 0.08 * k }]);
  ev.push(['toot', WHISTLE, {}], ['steam', WHISTLE + 4, { short: 1 }], ['chug', ROLL, { dur: 12, quiet: 1 }]);
  // payoff: each card rises in before its line; a ding after each line (the lanterns leaving / arriving are silent: no
  // sound on "less" or "more")
  ev.push(['rise', 664, { dur: 6 }], ['ding', 730, { pitch: 1.0 }]);
  ev.push(['rise', 731, { dur: 6 }], ['ding', 794, { pitch: 1.12 }]);
  ev.push(['confetti', 796, { dur: 14 }], ['toot', 799, { far: 1 }]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
