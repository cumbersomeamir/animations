// "Level the Feast!" (the meaning of the equals sign: the lantern-feast table hangs from an oak branch like a balance;
// three hedgehogs loaded identical berries — 5 + 3 on one tray, 4 on the other — so it tips toward the heavier side.
// Count each side: 8 and 4 are not the same. Sprout brings 4 more; every berry tips the table a step closer to level,
// and the fourth levels it: 5 + 3 = 4 + 4 — the equals sign means "the same on both sides". England NC Y1 statutory
// "read, write and interpret mathematical statements involving addition (+), subtraction (–) and equals (=) signs";
// Y5 statutory "… including understanding the meaning of the equals sign", non-statutory "use and explain the equals sign
// to indicate equivalence … (for example, 13 + 24 = 12 + 25 …)"; CCSS 1.OA.D.7 "Understand the meaning of the equal
// sign …"; CCSS Table 1 note: the = sign "always does mean is the same number as".)
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut lands on the beat grid.
// Frame 0 is the finished hook image (also the thumbnail): see scene.mjs (candidates A / B, winner in qa/QA.md).
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: the hanging feast table, tipped hard down on the left and bobbing — 5 + 3 berries one side, 4 the other — "IT\'S TIPPING!"' },
  { id: 'S2-setup', from: 54, to: 144, name: 'Full page: the lantern-feast clearing at dusk; three hedgehogs, their berries on the tilted table, unlit lanterns' },
  { id: 'S3-sprout', from: 144, to: 252, name: 'Sprout jumps and hangs on the high end: the table swings the other way … he lets go, it swings back' },
  { id: 'S4-count-left', from: 252, to: 360, name: 'Close on the left tray: "Count each side!" — five (a dice five) … six, seven, eight' },
  { id: 'S5-count-right', from: 360, to: 414, name: 'Close on the right tray: four (a square)' },
  { id: 'S6-not-same', from: 414, to: 504, name: 'Tags 8 and 4: not the same; Sprout curls into a ball and rolls off to the berry bush' },
  { id: 'S7-refill', from: 504, to: 594, name: 'Sprout rolls out with four berries stuck on his spines and flicks them onto the tray: every berry tips the table closer to level' },
  { id: 'S8-equal', from: 594, to: 684, name: 'Level! The tags turn into 5 + 3 and 4 + 4 and the = pops at the middle of the balance; the lanterns light' },
  { id: 'S9-feast', from: 684, to: 810, name: 'The lantern feast: "Equals means the same on both sides"' },
  { id: 'S10-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the headline folds away (fx stays 540)
  { from: 0, to: 30, z: [1.5, 1.49], f: [[540, 900], [540, 902]] },
  { from: 30, to: 54, z: [1.49, 1.0], f: [[540, 902], [540, 960]] },
  { from: 54, to: 144, z: [1.0, 1.03], f: [[540, 960], [540, 972]] },
  { from: 144, to: 252, z: [1.3, 1.34], f: [[700, 1080], [700, 1076]] },
  { from: 252, to: 360, z: [1.85, 1.9], f: [[300, 1180], [300, 1176]] },
  { from: 360, to: 414, z: [1.85, 1.9], f: [[780, 1060], [780, 1056]] },
  { from: 414, to: 504, z: [1.1, 1.13], f: [[540, 1060], [540, 1056]] },
  { from: 504, to: 594, z: [1.22, 1.25], f: [[600, 1120], [600, 1116]] },
  { from: 594, to: 684, z: [1.16, 1.2], f: [[540, 1060], [540, 1050]] },
  { from: 684, to: 810, z: [1.04, 1.12], f: [[540, 990], [540, 1010]], ease: 'inOutSine' },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const HEADLINE_OUT = [26, 40];
export const SPROUT = { crouch: 144, jump: 152, grab: 162, release: 198, land: 212 };
export const COUNT_L = [288, 306, 324, 342]; // "Five!" (the dice five lights at once), "Six!", "Seven!", "Eight!"
export const COUNT_R = 362; // "Four!" (the square lights at once)
export const TAG_L = 346, TAG_R = 366; // number tags pop above the trays
export const ROLL = { curl: 476, go: 482, bush: 504, out: 520, back: 536, uncurl: 538 };
export const FLICK = [546, 552, 558, 564]; // berry k leaves Sprout's spines; lands 8 frames later
export const FLICK_LEN = 8;
export const LEVEL = 572; // the fourth berry lands: 8 and 8
export const LIGHT = [620, 664]; // the lanterns light one by one on "Level!"
export const EQ_L = 632, EQ_MID = 672, EQ_R = 686; // the tags become "5 + 3", the "=" pops, "4 + 4"
export const CHEER = [690, 806];
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = {
  v01: 2, v02: 64, v03: 218, v04: 256,
  c5: 288, c6: 306, c7: 324, c8: 342, c4: 362,
  v05: 418, v06: 466, v07: 580, v08: 618, v09: 734, v10: 838,
};
export const VO_CLIP = {};

// The headline carries the first line; captions start with the next line. A caption whose first line repeats the
// previous one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['3 hedgehogs brought berries', 'for the lantern feast.'], 64, 142],
  [['Sprout, you\'re not a berry!'], 218, 252],
  [['Count each side!'], 256, 284],
  [['5'], 288, 306],
  [['5, 6'], 306, 324],
  [['5, 6, 7'], 324, 342],
  [['5, 6, 7, 8'], 342, 360],
  [['4'], 362, 410],
  [['8 and 4 are not the same!'], 418, 462],
  [['Sprout needs 4 more berries!'], 466, 514],
  [['4 and 4 make 8.'], 580, 616],
  [['Level! 5 plus 3 is the same', 'as 4 plus 4!'], 618, 716],
  [['Equals means the same', 'on both sides.'], 734, 806],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

// ---- sound events [name, frame, params] (built by audio/build_audio.py)
export function sfxEvents() {
  const ev = [];
  ev.push(['crickets', 0, { dur: 806 }], ['birds', 4, { dur: 260 }]); // a dusk clearing: soft crickets and air, a few birds
  ev.push(['creak', 0, {}], ['swing', 2, {}], ['flap', HEADLINE_OUT[0], { pitch: 1.0 }], ['whoosh', 54, {}]);
  // Sprout's ride: crouch, boing up, grab, the table swings over (creak), slide-whistle "whee", let go, bump, swing back
  ev.push(['squeak', SPROUT.crouch + 2, {}], ['boing', SPROUT.jump, {}], ['clack', SPROUT.grab, {}], ['creak', SPROUT.grab + 2, {}]);
  ev.push(['whistle', SPROUT.grab + 4, {}], ['swing', SPROUT.release, {}], ['creak', SPROUT.release + 2, {}], ['bonk', SPROUT.land, {}]);
  COUNT_L.forEach((t, k) => ev.push(['tick', t, { pitch: 1.0 }], ['chime', t + 1, { step: k }]));
  ev.push(['tick', COUNT_R, { pitch: 0.9 }], ['chime', COUNT_R + 1, { step: 0 }]);
  ev.push(['pop', TAG_L, { pitch: 1.1 }], ['pop', TAG_R, { pitch: 0.9 }]);
  ev.push(['wahwah', 444, {}]);
  ev.push(['squish', ROLL.curl, {}], ['roll', ROLL.go, { dur: 22 }], ['crunch', ROLL.bush, {}], ['crunch', ROLL.bush + 9, {}], ['roll', ROLL.out, { dur: 16 }], ['pop', ROLL.uncurl, { pitch: 1.3 }]);
  FLICK.forEach((t, k) => ev.push(['twang', t, {}], ['plop', t + FLICK_LEN, { pitch: 1.0 + 0.1 * k }], ['creak', t + FLICK_LEN + 1, {}]));
  ev.push(['ding', LEVEL + 10, { pitch: 1.2 }], ['sparkle', LEVEL + 12, {}]);
  for (let k = 0; k < 8; k++) ev.push(['glow', LIGHT[0] + k * 6, {}]);
  ev.push(['pop', EQ_L, { pitch: 1.0 }], ['jackpot', EQ_MID, {}], ['pop', EQ_R, { pitch: 1.0 }]);
  ev.push(['jingle', CHEER[0] + 4, { n: 7 }], ['confetti', CHEER[0] + 6, { dur: 60 }], ['giggle', 760, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
