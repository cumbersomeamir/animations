// "Along, Then Up!" (coordinates in the first quadrant: a position on a grid is a pair of numbers — the first number
// says how far ALONG, the second how far UP; order matters, so (4, 3) is not (3, 4). A lost little owl's home is the
// nest box at (4, 3) on the moonlit nest-box frame; she flies up 4 and along 3 and knocks at a grumpy squirrel's box,
// (3, 4). Four mice sew three stars each on a big kite and lead her "along the corridor, then up the stairs": 4 along,
// 3 up — home. England NC Y4 statutory "describe positions on a 2-D grid as coordinates in the first quadrant";
// non-statutory "read, write and use pairs of coordinates, for example (2, 5)"; CCSS 5.G.A.1 "the first number indicates
// how far to travel from the origin in the direction of one axis, and the second number … the second axis".)
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut lands on the beat grid.
// Frame 0 is the finished hook image (also the thumbnail): see scene.mjs (candidates A / B, winner in qa/QA.md).
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: the little owl, lost and teary, at the corner of the nest-box frame — "WHICH HOUSE?"' },
  { id: 'S2-setup', from: 54, to: 126, name: 'Full page: the moonlit nest-box frame, 20 dark boxes, numbers along the bottom and up the side; "Her home is at (4, 3)"' },
  { id: 'S3-mistake', from: 126, to: 252, name: 'The owl flies UP 4, then ALONG 3, knocks — a grumpy squirrel: "Oops! Wrong house!" — acorn, bonk, she tumbles down' },
  { id: 'S4-sew', from: 252, to: 396, name: 'Close: four mice sew three stars each on a big kite (4 panels × 3 stars); the kite lights up — "Along the corridor, then up the stairs!"' },
  { id: 'S5-along', from: 396, to: 504, name: 'The mice fly the star kite from the corner ALONG the bottom: 1, 2, 3, 4 — the owl one step behind' },
  { id: 'S6-up', from: 504, to: 594, name: 'The kite climbs UP: 1, 2, 3 — the box at (4, 3) lights; the owl makes the last step home' },
  { id: 'S7-home', from: 594, to: 684, name: 'Close: Mum pops out of the box — a big hug: "Four along, then three up. Home!"' },
  { id: 'S8-payoff', from: 684, to: 810, name: 'Full page: the path glows, the card (4, 3): "The first number goes along. The second goes up!"' },
  { id: 'S9-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the headline folds away
  { from: 0, to: 30, z: [2.7, 2.66], f: [[250, 1080], [250, 1076]] },
  { from: 30, to: 54, z: [2.66, 1.0], f: [[250, 1076], [540, 960]] },
  { from: 54, to: 126, z: [1.0, 1.02], f: [[540, 960], [540, 966]] },
  // the owl's wrong flight: follow her up the side, then along the top row; the knock; the tumble
  { from: 126, to: 176, z: [1.25, 1.25], f: [[462, 1150], [462, 780]], ease: 'inOutSine' },
  { from: 176, to: 206, z: [1.25, 1.27], f: [[462, 780], [560, 740]], ease: 'inOutSine' },
  { from: 206, to: 232, z: [1.27, 1.3], f: [[560, 740], [560, 744]] },
  { from: 232, to: 252, z: [1.3, 1.25], f: [[560, 744], [480, 900]], ease: 'inOutSine' },
  { from: 252, to: 396, z: [2.0, 2.05], f: [[540, 1222], [540, 1218]] },
  { from: 396, to: 504, z: [1.35, 1.38], f: [[440, 1100], [600, 1096]], ease: 'inOutSine' },
  { from: 504, to: 594, z: [1.25, 1.28], f: [[600, 1000], [600, 990]] },
  { from: 594, to: 684, z: [1.7, 1.76], f: [[732, 800], [726, 792]] },
  { from: 684, to: 810, z: [1.0, 1.04], f: [[540, 960], [540, 975]], ease: 'inOutSine' },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const HEADLINE_OUT = [26, 40];
export const HOME = [4, 3]; // the owl's nest box
export const WRONG = [3, 4]; // the squirrel's nest box
export const MISTAKE = { up: [134, 170], along: [176, 200], knock: [206, 212], squirrel: 216, throw: 224, bonk: 230, fall: [232, 252] };
export const SEW0 = 272; // mouse k sews star j at SEW0 + 18k + 6j (12 stars, 4 groups of 3)
export const SEW = [0, 1, 2, 3].map((k) => [0, 1, 2].map((j) => SEW0 + 18 * k + 6 * j));
export const KITE_GLOW = 336; // all 12 stars shine
export const LAUNCH = [398, 408]; // the kite lifts off to the origin (0, 0)
export const ALONG = [414, 432, 450, 468]; // "One! Two! Three! Four! Along!" — the kite steps one column along
export const UP = [510, 528, 546]; // "One! Two! Three up!" — the kite steps one row up
export const STEP = [-4, 4]; // one step of the kite runs t-4 … t+4 (it lands on the spoken number)
export const HOME_LIGHT = 562;
export const OWL_GO = [566, 576]; // the owl, one step behind the kite all the way, makes the last step up to (4, 3)
export const MUM = 604; // Mum pops out of the box
export const HUG = 610;
export const CARD = 700; // the payoff card (4, 3)
export const FIRST = 714, SECOND = 752; // "first number" / "second" — the 4 and the 3 light on the card
export const CHEER = [690, 806];
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

// ---- narration (frame where each clip starts; clips in audio/narration/, durations in narration.json)
export const VO = {
  v01: 2, v02: 64, v03: 132, v04: 218, v05: 258, v06: 340,
  a1: 414, a2: 432, a3: 450, a4: 468, u1: 510, u2: 528, u3: 546,
  v07: 612, v08: 704, v10: 838,
};
export const VO_CLIP = {};

// The headline carries the first line; captions start with the next line. A caption whose first line repeats the
// previous one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['Her home is at (4, 3).'], 64, 124],
  [['Up 4… along 3…'], 132, 178],
  [['Oops! Wrong house!'], 218, 250],
  [['4 mice sew 3 stars each', 'on a big kite!'], 258, 334],
  [['Along the corridor,', 'then up the stairs!'], 340, 396],
  [['1'], 414, 432],
  [['1, 2'], 432, 450],
  [['1, 2, 3'], 450, 468],
  [['1, 2, 3, 4 along!'], 468, 500],
  [['1'], 510, 528],
  [['1, 2'], 528, 546],
  [['1, 2, 3 up!'], 546, 590],
  [['4 along, then 3 up.', 'Home!'], 612, 676],
  [['The first number goes along.'], 704, 748],
  [['The first number goes along.', 'The second goes up!'], 748, 806],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

// ---- sound events [name, frame, params] (built by audio/build_audio.py)
export function sfxEvents() {
  const ev = [];
  ev.push(['crickets', 0, { dur: 806 }]); // a moonlit night: soft crickets and air
  ev.push(['hoot', 4, { pitch: 1.45 }], ['sniff', 22, { pitch: 1.2 }], ['flap', HEADLINE_OUT[0], { pitch: 1.0 }], ['whoosh', 54, {}]);
  ev.push(['hoot', 100, { pitch: 1.5 }]);
  // the wrong flight: four wing-beats up, three along, knock knock, the squirrel, the acorn, bonk, tumble
  for (let k = 0; k < 4; k++) ev.push(['flap', MISTAKE.up[0] + 9 * k, { pitch: 1.3 }], ['blip', MISTAKE.up[0] + 9 * k + 6, { pitch: 1 + 0.12 * k }]);
  for (let k = 0; k < 3; k++) ev.push(['flap', MISTAKE.along[0] + 8 * k, { pitch: 1.3 }], ['blip', MISTAKE.along[0] + 8 * k + 6, { pitch: 1.5 + 0.12 * k }]);
  ev.push(['tok', MISTAKE.knock[0], { pitch: 1.0 }], ['tok', MISTAKE.knock[1], { pitch: 1.05 }], ['pop', MISTAKE.squirrel, { pitch: 0.8 }]);
  ev.push(['nope', MISTAKE.squirrel + 4, { pitch: 0.9 }], ['whoosh', MISTAKE.throw, {}], ['bonk', MISTAKE.bonk, {}], ['slidedown', MISTAKE.fall[0] + 2, {}], ['thud', MISTAKE.fall[1] - 2, {}]);
  // sewing: a zip of thread and a sparkle for every star (four groups of three, rising per mouse)
  SEW.forEach((row, k) => row.forEach((t, j) => ev.push(['zip', t, { pitch: 1.0 + 0.1 * j }], ['sparkle', t + 3, {}])));
  ev.push(['glow', KITE_GLOW, { pitch: 1.0 }], ['jingle', KITE_GLOW + 2, { n: 4 }]);
  ev.push(['gust', LAUNCH[0], {}]);
  ALONG.forEach((t, k) => ev.push(['tick', t + STEP[0], { pitch: 1.0 }], ['chime', t + STEP[1], { step: k }], ['hop', t + STEP[0] + 1, { pitch: 1.0 + 0.1 * k }]));
  UP.forEach((t, k) => ev.push(['tick', t + STEP[0], { pitch: 1.1 }], ['chime', t + STEP[1], { step: 4 + k }]));
  ev.push(['ding', HOME_LIGHT, { pitch: 1.2 }], ['flutter', OWL_GO[0], { dur: 26 }]);
  ev.push(['pop', MUM, { pitch: 1.0 }], ['hoot', MUM + 4, { pitch: 1.05 }], ['sparkle', HUG, {}], ['jingle', HUG + 4, { n: 5 }]);
  ev.push(['giggle', 676, {}]); // after "…Home!" (v07 ends f670): at f650 it masked "Home" in the full-mix transcript
  ev.push(['pop', CARD, { pitch: 1.1 }], ['glow', FIRST, { pitch: 1.0 }], ['glow', SECOND, { pitch: 1.335 }]);
  ev.push(['confetti', CHEER[0] + 4, { dur: 60 }], ['jackpot', 788, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
