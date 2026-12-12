// "The Mirror Path" (line symmetry: five fireflies bring two lanterns each to light a path for a lost moth; the path only
// works when every lantern has a mirror twin across the middle line — same height, same distance from the line — which
// the pop-up page proves by folding on that line. Five pairs, ten lanterns: 5 × 2 = 10. England NC Y2 "identify and
// describe the properties of 2-D shapes, including … line symmetry in a vertical line"; Y4 "complete a simple symmetric
// figure with respect to a specific line of symmetry"; CCSS 4.G.A.3 "Recognize a line of symmetry for a two-dimensional
// figure as a line across the figure such that the figure can be folded along the line into matching parts.")
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut and every count lands on
// the 18-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): see scene.mjs (candidates A / B, winner in qa/QA.md).
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: a little moth sits alone on a leaf in the dark night meadow, a tear on its cheek — "LOST MOTH!"' },
  { id: 'S2-wide', from: 54, to: 144, name: 'Wide: the moon festival glows far up the dark path; five fireflies fly in, two unlit lanterns each' },
  { id: 'S3-toss', from: 144, to: 198, name: 'The fireflies toss their lanterns in a hurry: each lands on a stake and lights up — all over the place' },
  { id: 'S4-wobble', from: 198, to: 252, name: 'The moth follows the lights: zig, zag … BONK into a lantern on the path; it tumbles back to its leaf, dizzy' },
  { id: 'S5-fold1', from: 252, to: 360, name: 'Yellow draws the middle line; the page folds on it: only the lilac pair matches (4 crosses, 1 tick)' },
  { id: 'S6-twin', from: 360, to: 486, name: 'Close on the pink pair: the mirror twin spot — same height (dashed line), same distance from the line (equal arrows)' },
  { id: 'S7-count', from: 486, to: 594, name: 'Each firefly moves its stray lantern to the mirror spot: 2, 4, 6, 8, 10' },
  { id: 'S8-fold2', from: 594, to: 684, name: 'Fold again: every lantern lands on its twin — five ticks; unfold' },
  { id: 'S9-flight', from: 684, to: 756, name: 'The moth flies straight up the mirror path, the fireflies escorting it in mirror pairs' },
  { id: 'S10-festival', from: 756, to: 810, name: 'Close: the moon gate — banner 5 × 2 = 10, fireworks, the moth dances with the fireflies' },
  { id: 'S11-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the headline folds away (fx stays 540)
  { from: 0, to: 30, z: [2.45, 2.42], f: [[540, 1250], [540, 1247]] },
  { from: 30, to: 54, z: [2.42, 1.0], f: [[540, 1247], [540, 960]] },
  { from: 54, to: 144, z: [1.0, 1.03], f: [[540, 960], [540, 966]] },
  { from: 144, to: 198, z: [1.34, 1.38], f: [[540, 1090], [540, 1092]] },
  { from: 198, to: 252, z: [1.22, 1.25], f: [[540, 1120], [540, 1110]] },
  { from: 252, to: 360, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
  { from: 360, to: 486, z: [1.34, 1.38], f: [[560, 1180], [560, 1176]] },
  { from: 486, to: 594, z: [1.16, 1.2], f: [[540, 1088], [540, 930]], ease: 'inOutSine' },
  { from: 594, to: 684, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
  { from: 684, to: 756, z: [1.4, 1.48], f: [[540, 1228], [540, 830]] },
  { from: 756, to: 810, z: [1.72, 1.78], f: [[540, 746], [540, 742]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const SNIFF = [10, 40]; // the hook: sniffles
export const HEADLINE_OUT = [26, 40];
export const ARRIVE = [30, 96]; // the fireflies fly in (staggered 5 frames each), two lanterns each
export const SHOWOFF = [100, 108, 116, 124, 132]; // "…two lanterns each": each firefly lifts its two lanterns (a bob)
export const ARROW = [138, 170]; // "Light a path…": a dashed arrow from the moth up the path to the moon gate
export const TOSS = [150, 158, 166, 174, 182]; // each firefly tosses its two lanterns (anchor + stray)
export const TOSS_LEN = 12; // flight frames; the lantern lands on its stake and lights up
export const TAKEOFF = 200;
export const BONK = 236; // the moth flies into the mint lantern standing on the path
export const FALL = [238, 258]; // it tumbles back down to its leaf
export const DIZZY = [258, 302];
export const LINE = [284, 300]; // yellow flies down the middle, drawing the dashed middle line with its tail
export const FOLD1 = [304, 322];
export const MARKS = 324; // crosses / one tick, every 3 frames
export const UNFOLD1 = [344, 358];
export const PLUCK = 382; // pink pulls up its stray lantern
export const GHOST = 400; // the mirror twin spot appears (dashed lantern)
export const HEIGHT = [428, 442]; // "same height": a dashed level line from the anchor to the twin spot
export const DIST = [452, 470]; // "same distance from the line": two equal arrows
export const LINE_PULSE = 476;
export const COUNT = [504, 522, 540, 558, 576]; // each stray lantern lands on its twin spot (lilac just bows)
export const CARRY = 14;
export const TAGS_OUT = [598, 608];
export const FOLD2 = [614, 632];
export const CHECKS = 634; // five ticks, every 3 frames
export const UNFOLD2 = [654, 672];
export const FLY_UP = [688, 752]; // the moth flies straight up the middle to the moon gate
export const BANNER = 748;
export const FIREWORKS = [766, 780, 794];
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = {
  v01: 2, v02: 62, v03: 132, v04: 214, v05: 262, v06: 326, v07: 370, v08: 424,
  c2: 504, c4: 522, c6: 540, c8: 558, c10: 576,
  v09: 612, v10: 686, v11: 838,
};
export const VO_CLIP = {};

// The headline carries "Lost moth!"; captions start with the next line. A caption whose first line repeats the
// previous one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['5 fireflies bring', '2 lanterns each.'], 62, 128],
  [['Light a path to the', 'moon festival!'], 132, 196],
  [['Whoa! A wobbly path!'], 214, 256],
  [['Fold the page on', 'the middle line.'], 262, 322],
  [['Only 1 pair matches!'], 326, 364],
  [['Each lantern needs', 'a mirror twin:'], 370, 422],
  [['Same height, same', 'distance from the line.'], 424, 496],
  [['2'], 504, 522],
  [['2, 4'], 522, 540],
  [['2, 4, 6'], 540, 558],
  [['2, 4, 6, 8'], 558, 576],
  [['2, 4, 6, 8, 10!'], 576, 606],
  [['Fold again.', ''], 612, 634],
  [['Fold again.', 'A perfect match!'], 634, 678],
  [['5 pairs, 10 lanterns:', 'a mirror path!'], 686, 766],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['crickets', 0, { dur: 806 }]); // the night meadow bed (soft crickets + air), under the whole story
  ev.push(['sniff', SNIFF[0], {}], ['sniff', SNIFF[0] + 22, { pitch: 1.1 }], ['flap', HEADLINE_OUT[0], { pitch: 1.0 }], ['whoosh', 54, {}]);
  for (let k = 0; k < 5; k++) ev.push(['flutter', ARRIVE[0] + 5 * k + 14, { dur: 22 }]);
  SHOWOFF.forEach((t, k) => ev.push(['blip', t, { pitch: 0.9 + 0.1 * k }]));
  ev.push(['glint', ARROW[0] + 4, {}]);
  TOSS.forEach((t, k) => {
    ev.push(['whoosh', t, { short: true }]);
    ev.push(['thunk', t + TOSS_LEN, { pitch: 1.0 + 0.06 * k }], ['glow', t + TOSS_LEN + 1, { pitch: 0.9 + 0.08 * k }]);
  });
  ev.push(['flutter', TAKEOFF, { dur: 36 }], ['wobble', TAKEOFF + 4, { dur: BONK - TAKEOFF - 4 }]);
  ev.push(['bonk', BONK, { pitch: 1.0 }], ['swing', BONK + 2, {}], ['slidedown', FALL[0], {}], ['thud', FALL[1], {}]);
  ev.push(['score', LINE[0], { dur: LINE[1] - LINE[0] + 2 }]);
  ev.push(['page', FOLD1[0], { dur: FOLD1[1] - FOLD1[0] + 4 }]);
  for (let k = 0; k < 5; k++) ev.push(k === 3 ? ['ding', MARKS + 3 * k, { pitch: 1.2 }] : ['nope', MARKS + 3 * k, { pitch: 1.0 - 0.05 * k }]);
  ev.push(['page', UNFOLD1[0], { dur: UNFOLD1[1] - UNFOLD1[0] + 4 }]);
  ev.push(['pop', PLUCK, { pitch: 1.2 }], ['glint', GHOST, {}], ['score', HEIGHT[0], { dur: 14 }], ['tick', DIST[0], { pitch: 1.0 }], ['tick', DIST[0] + 9, { pitch: 1.0 }]);
  ev.push(['sparkle', LINE_PULSE, {}]);
  COUNT.forEach((t, k) => {
    if (k !== 3) ev.push(['pop', t - CARRY - 4, { pitch: 1.1 + 0.05 * k, quiet: true }], ['thunk', t, { pitch: 1.0 + 0.05 * k }]);
    ev.push(['chime', t + 1, { step: k }]);
  });
  ev.push(['page', FOLD2[0], { dur: FOLD2[1] - FOLD2[0] + 4 }]);
  for (let k = 0; k < 5; k++) ev.push(['ding', CHECKS + 3 * k, { pitch: 1.0 + 0.1 * k }]);
  ev.push(['page', UNFOLD2[0], { dur: UNFOLD2[1] - UNFOLD2[0] + 4 }]);
  ev.push(['flutter', FLY_UP[0], { dur: FLY_UP[1] - FLY_UP[0] }], ['rise', FLY_UP[0] + 4, { dur: FLY_UP[1] - FLY_UP[0] - 6 }]);
  ev.push(['jackpot', BANNER, {}], ['sparkle', BANNER + 4, {}]);
  FIREWORKS.forEach((t, k) => ev.push(['firework', t, { pitch: [1.0, 1.3, 0.85][k] }]));
  ev.push(['confetti', FIREWORKS[0] + 2, { dur: 40 }]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
