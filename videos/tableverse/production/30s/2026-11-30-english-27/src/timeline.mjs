// "Can We Reach Pip?" (multiplicative comparison: one lantern chain of 7 reaches the first ledge; Pip is 3 times as far
// down, so the rescue line needs 3 chains of 7 — 3 times as many lanterns: 3 × 7 = 21) — frames @ 30 fps; 900 = 30.000 s.
// The music runs at 100 bpm: one beat = 18 frames; the chain clips, counts and cuts land on the beat grid.
// Frame 0 is the finished hook image (also the thumbnail): the cave cut-away — the bat family hanging under the rim, the
// short lantern chain, the first ledge, and Pip far below on the bottom ledge; headline "PIP IS STUCK!".
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Wide: the cave; the bats at the top, Pip far below; "PIP IS STUCK!"' },
  { id: 'S2-pip', from: 54, to: 90, name: 'Close: Pip waves from the bottom ledge (squeak)' },
  { id: 'S3-chain', from: 90, to: 198, name: 'Medium: the 7-lantern chain lowers — it only reaches the first ledge' },
  { id: 'S4-times', from: 198, to: 270, name: 'Wide: Pip is 3 times as far down — the first span copies down twice to Pip' },
  { id: 'S5-build', from: 270, to: 414, name: 'Wide: three bats fly in three chains of 7 — 7, 14, 21' },
  { id: 'S6-payoff', from: 414, to: 540, name: 'One chain vs three chains; sign 3 × 7 = 21' },
  { id: 'S7-grab', from: 540, to: 576, name: 'Close: Pip grabs the bottom lantern' },
  { id: 'S8-climb', from: 576, to: 666, name: 'Tracking up: Pip climbs the 21 lanterns to the top' },
  { id: 'S9-safe', from: 666, to: 810, name: 'Wide: hooray — the bat family hug and loop' },
  { id: 'S10-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  { from: 0, to: 54, z: [1.06, 1.08], f: [[540, 1002], [540, 1004]] },
  { from: 54, to: 90, z: [1.9, 1.95], f: [[730, 1250], [730, 1254]] },
  { from: 90, to: 198, z: [1.45, 1.5], f: [[400, 800], [400, 806]] },
  { from: 198, to: 270, z: [1.05, 1.07], f: [[540, 1000], [540, 1004]] },
  { from: 270, to: 414, z: [1.2, 1.23], f: [[600, 1010], [600, 1014]] },
  { from: 414, to: 540, z: [1.1, 1.13], f: [[530, 1010], [530, 1014]] },
  { from: 540, to: 576, z: [1.85, 1.9], f: [[720, 1250], [720, 1254]] },
  { from: 576, to: 666, z: [1.5, 1.5], f: [[690, 1240], [640, 800]], track: true },
  { from: 666, to: 810, z: [1.05, 1.07], f: [[540, 1000], [540, 1004]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const HEADLINE_OUT = [36, 50]; // after "Oh no! Pip is stuck"
export const SQUEAK = 64; // Pip squeaks and waves
export const TEST_DROP = [86, 160]; // the 7-lantern chain lowers from the left hook (lanterns light as they appear)
export const LEDGE_HIT = 160; // it reaches the first ledge — and stops
export const LEDGE_GLOW = 170; // "the first ledge"
export const SPAN1 = 206; // "Pip is three times…": the first span (hook → first ledge) glows
export const GHOSTS = [216, 234]; // copies 2 and 3 of the span slide down
export const PIP_LEVEL = 246; // the third copy ends exactly at Pip's ledge
export const GHOST_OUT = [300, 330];
export const CHAIN_CLIP = [324, 360, 396]; // rescue chains 1–3 clip on ("Seven! Fourteen! Twenty-one!")
export const FLY = 22; // a bat flies each chain in over the 22 frames before its clip
export const UNIT_PULSE = 434; // "three times as many": the single chain pulses…
export const SEG_PULSE = [446, 454, 462]; // …then the three chains of the rescue line
export const SIGN = [490, 504]; // "three times seven is twenty-one"
export const GRAB = 572; // "Grab on, Pip!"
export const CLIMB = [588, 654]; // "Up you come!": Pip climbs lantern by lantern to the top
export const HOORAY = 672; // "Hooray!": hug, then a loop of joy
export const LOOP = [700, 760];
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = {
  v01: 2, v02: 76, v03: 142, v04: 202, v05: 262,
  c1: CHAIN_CLIP[0], c2: CHAIN_CLIP[1], c3: CHAIN_CLIP[2],
  v06: 430, v07: 556, v09: 672, v08: 838,
};
export const VO_CLIP = {};

// The headline carries "Pip is stuck"; the rest of v01 gets a caption once it folds away.
export const CAPTIONS = [
  [['Way down there!'], 50, 72],
  [['Our lantern chain', 'has 7 lanterns,'], 76, 140],
  [['but it only reaches', 'the first ledge.'], 142, 198],
  [['Pip is 3 times as far down!'], 202, 258],
  [['So we need 3 chains of 7.'], 262, 318],
  [['7!'], CHAIN_CLIP[0], CHAIN_CLIP[1]],
  [['7, 14!'], CHAIN_CLIP[1], CHAIN_CLIP[2]],
  [['7, 14, 21!'], CHAIN_CLIP[2], 426],
  [['3 times as many lanterns:', '3 times 7 is 21!'], 430, 546],
  [['Grab on, Pip!', 'Up you come!'], 556, 664],
  [['Hooray! You are safe, Pip!'], 672, 760],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  ev.push(['squeak', SQUEAK, { pitch: 1.4 }], ['squeak', SQUEAK + 9, { pitch: 1.6 }]);
  for (let k = 0; k < 7; k++) ev.push(['clink', TEST_DROP[0] + 6 + k * 10, { pitch: 1 + 0.05 * k }]);
  ev.push(['thud', LEDGE_HIT, { soft: true }], ['ding', LEDGE_GLOW, { pitch: 0.9 }]);
  ev.push(['light', SPAN1, { step: 1 }]);
  for (const t of GHOSTS) ev.push(['whoosh', t - 2, { dur: 12 }], ['pop', t + 10, { pitch: 1.1 }]);
  ev.push(['ding', PIP_LEVEL, { pitch: 1.2 }]);
  for (let k = 0; k < 3; k++) {
    const t = CHAIN_CLIP[k];
    ev.push(['flutter', t - FLY, { dur: FLY + 12 }], ['click', t, {}], ['light', t + 2, { step: k + 1 }]);
  }
  ev.push(['tick', UNIT_PULSE, { pitch: 0.9 }]);
  for (const t of SEG_PULSE) ev.push(['tick', t, { pitch: 1.2 }]);
  ev.push(['flap', SIGN[0], { pitch: 0.9 }], ['chime', SIGN[0] + 8, { step: 2 }]);
  ev.push(['pop', GRAB, { pitch: 1.3 }]);
  for (let k = 0; k < 11; k++) ev.push(['hop', CLIMB[0] + k * 6, { pitch: 1 + 0.06 * k }]);
  ev.push(['boing', CLIMB[1] + 2, { pitch: 1.3, soft: true }]);
  ev.push(['sparkle', HOORAY + 4, {}], ['chime', HOORAY + 10, { step: 3 }], ['flutter', LOOP[0], { dur: LOOP[1] - LOOP[0] }]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
