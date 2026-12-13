// "Drum It Around!" (quarter, half and whole turns: the duck boat of a river parade faces the wrong way; four otters grab
// three floating drums each, and every drum BOOM turns the boat a quarter turn clockwise. Two BOOMs = a half turn: it
// faces the parade; four BOOMs = a whole turn: back where it started. England NC Y1 "describe position, direction and
// movement, including whole, half, quarter and three-quarter turns"; Y2 "… rotation as a turn and in terms of right angles
// for quarter, half and three-quarter turns (clockwise and anti-clockwise)"; Y3 "… two right angles make a half-turn,
// three make three quarters of a turn and four a complete turn"; CCSS 4.MD.C.5a: an angle is measured "by considering the
// fraction of the circular arc".)
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut and every BOOM lands on
// the 18-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): see scene.mjs (candidates A / B, winner in qa/QA.md).
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: the duck boat\'s worried figurehead faces down the river — against the parade arrows; drums float by — "WRONG WAY!"' },
  { id: 'S2-drums', from: 54, to: 144, name: 'Full page: the parade waits by the bridge; four otters pop up and each grabs three floating drums' },
  { id: 'S3-boom1', from: 144, to: 234, name: '"Drum it around!" Pink BOOMs: the boat makes a quarter turn (the dial fills its first quarter)' },
  { id: 'S4-boom2', from: 234, to: 306, name: 'Orange BOOMs: a half turn — the duck faces the parade, everyone cheers' },
  { id: 'S5-boom34', from: 306, to: 360, name: 'Teal and purple are too excited: BOOM … "Stop!" … BOOM — a whole turn' },
  { id: 'S6-dizzy', from: 360, to: 432, name: 'Close: the dizzy duck, back where it started; the otters\' jaws drop' },
  { id: 'S7-whole', from: 432, to: 576, name: 'The turn dial: 1, 2, 3, 4 quarter turns — the pointer goes all the way round: a whole turn' },
  { id: 'S8-half', from: 576, to: 630, name: 'Half the dial: just two quarter turns — the pointer points at the parade' },
  { id: 'S9-fix', from: 630, to: 684, name: 'Pink and orange BOOM once each; teal and purple sit on their paws — the duck faces the parade' },
  { id: 'S10-parade', from: 684, to: 810, name: 'The parade sets off under the bridge, confetti; the payoff card: two quarters = a half turn, four = a whole turn' },
  { id: 'S11-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the headline folds away (fx stays 540)
  { from: 0, to: 30, z: [2.4, 2.37], f: [[540, 1150], [540, 1147]] },
  { from: 30, to: 54, z: [2.37, 1.0], f: [[540, 1147], [540, 960]] },
  { from: 54, to: 144, z: [1.0, 1.03], f: [[540, 960], [540, 966]] },
  { from: 144, to: 234, z: [1.3, 1.33], f: [[470, 1000], [470, 996]] },
  { from: 234, to: 306, z: [1.3, 1.33], f: [[610, 990], [610, 986]] },
  { from: 306, to: 360, z: [1.14, 1.17], f: [[540, 1060], [540, 1056]] },
  { from: 360, to: 432, z: [1.9, 1.96], f: [[540, 1120], [540, 1116]] },
  { from: 432, to: 576, z: [1.04, 1.07], f: [[540, 1000], [540, 996]] },
  { from: 576, to: 630, z: [1.26, 1.3], f: [[540, 930], [540, 926]] },
  { from: 630, to: 684, z: [1.12, 1.15], f: [[540, 1010], [540, 1006]] },
  { from: 684, to: 810, z: [1.12, 1.22], f: [[540, 1000], [540, 820]], ease: 'inOutSine' },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const HEADLINE_OUT = [26, 40];
export const LOOK = [6, 22]; // the worried duck looks left, then right
export const POP = [64, 72, 80, 88]; // the otters pop up out of the water (pink, orange, teal, purple)
export const GRAB0 = 8; // drum j of otter k lands on its tummy at POP[k] + GRAB0 + 6j (flight GRAB_LEN frames)
export const GRAB_LEN = 9;
export const BOOMS = [180, 234, 306, 342]; // pink, orange, teal (too excited), purple (too excited)
export const TURN_LEN = 14; // the boat turns a quarter turn in 14 frames after each BOOM
export const CHEER = [250, 300]; // a half turn: the duck faces the parade, cheers
export const DIZZY = [358, 428];
export const COUNTS = [432, 450, 468, 486]; // the dial's pointer jumps a quarter turn on each count
export const WHOLE = [504, 566]; // "Four quarter turns make a whole turn": the full circle glows
export const HALF = [586, 606]; // the dial resets, then two quarters: the pointer points at the parade (f598, f610)
export const FIX = [630, 648]; // pink and orange BOOM once each; teal and purple sit on their paws
export const HOORAY = 666;
export const PARADE = [690, 806]; // the parade sets off up the river, under the bridge
export const CARD = 716; // the payoff card pops (two dials: half and whole)
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = {
  v01: 2, v02: 62, v03: 144, v04: 198, v05: 244, v06: 312, v07: 356,
  q1: 432, q2: 450, q3: 468, q4: 486,
  v08: 504, v09: 570, v10: 666, v11: 712, v12: 838,
};
export const VO_CLIP = {};

// The headline carries the first line; captions start with the next line. A caption whose first line repeats the
// previous one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['4 otters grab 3', 'floating drums each.'], 62, 136],
  [['Drum it around!'], 144, 178],
  [['A quarter turn!'], 198, 232],
  [['A half turn!', 'It faces the parade!'], 244, 306],
  [['Stop!'], 312, 340],
  [['Oh no! A whole turn.', 'Back where we started!'], 356, 428],
  [['1'], 432, 450],
  [['1, 2'], 450, 468],
  [['1, 2, 3'], 468, 486],
  [['1, 2, 3, 4'], 486, 502],
  [['4 quarter turns make', 'a whole turn.'], 504, 566],
  [['A half turn is just', '2 quarter turns.'], 570, 630],
  [['Hooray! Off to', 'the parade!'], 666, 708],
  [['2 quarters make a half turn.', '4 make a whole turn!'], 712, 806],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['river', 0, { dur: 806 }], ['birds', 4, { dur: 300 }]); // the river bed (soft water + air) under the whole story
  ev.push(['horn', 8, { pitch: 1.0 }], ['flap', HEADLINE_OUT[0], { pitch: 1.0 }], ['whoosh', 54, {}]);
  POP.forEach((t, k) => {
    ev.push(['splash', t, { pitch: 1.0 + 0.08 * k }]);
    for (let j = 0; j < 3; j++) ev.push(['plop', t + GRAB0 + 6 * j + GRAB_LEN, { pitch: 1.0 + 0.1 * j + 0.05 * k }]);
  });
  BOOMS.forEach((t, k) => {
    ev.push(['bigdrum', t, { pitch: 1.0 - 0.05 * k }], ['whirl', t + 1, { dur: TURN_LEN + 4 }]);
  });
  ev.push(['jingle', CHEER[0] + 4, {}]);
  ev.push(['wahwah', BOOMS[3] + 16, {}]);
  COUNTS.forEach((t, k) => ev.push(['tick', t, { pitch: 1.0 }], ['chime', t + 1, { step: k }]));
  ev.push(['sparkle', WHOLE[0] + 2, {}]);
  ev.push(['page', HALF[0], { dur: 10 }], ['chime', HALF[0] + 12, { step: 0 }], ['chime', HALF[0] + 24, { step: 1 }], ['glint', HALF[0] + 26, {}]);
  FIX.forEach((t, k) => ev.push(['bigdrum', t, { pitch: 1.0 - 0.05 * k }], ['whirl', t + 1, { dur: TURN_LEN + 4 }]));
  ev.push(['ding', FIX[1] + TURN_LEN + 1, { pitch: 1.2 }]);
  ev.push(['jackpot', HOORAY, {}], ['confetti', HOORAY + 2, { dur: 60 }]);
  ev.push(['horn', PARADE[0] + 4, { pitch: 1.2 }], ['pop', CARD, { pitch: 1.0 }], ['sparkle', CARD + 6, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
