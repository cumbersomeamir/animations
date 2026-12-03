// "Sixty Bells for Grandpa Giant" (multiplying three numbers: 6 mice × 2 sticks × 5 bells — pair the friendly numbers
// first, 2 × 5 = 10, then 6 × 10 = 60; England NC Y4 "multiplying together three numbers", e.g. 2 × 6 × 5 = 10 × 6 = 60)
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 90 bpm: one beat = 20 frames (the longest counted word,
// "Twenty", takes 19 frames); every count, pairing and cut lands on the 20-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): a mouse balancing on the sleeping giant's nose, one bell stick
// tipping towards the nose; headline "DON'T DROP IT!". The mouse catches it within the first second.
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 20;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 60, name: 'Close: a mouse on the giant\'s nose, a bell stick tipping — caught! "DON\'T DROP IT!"' },
  { id: 'S2-giant', from: 60, to: 180, name: 'Wide: Grandpa Giant asleep (snore bubble); the mouse orchestra on the headboard' },
  { id: 'S3-groups', from: 180, to: 280, name: 'Medium on the mice: 6 mice, 2 sticks each, 5 bells on every stick' },
  { id: 'S4-pair', from: 280, to: 360, name: 'Close: counting one by one makes a mouse dizzy — pair the sticks!' },
  { id: 'S5-ten', from: 360, to: 420, name: 'Close on one mouse: two fives make a ten-block; sign 2 × 5 = 10' },
  { id: 'S6-tens', from: 420, to: 540, name: 'Wide: the ten-blocks ring in turn — 10, 20, 30, 40, 50, 60' },
  { id: 'S7-sixty', from: 540, to: 620, name: 'Six tens; the sign turns to 6 × 10 = 60' },
  { id: 'S8-smile', from: 620, to: 720, name: 'Close: all sixty bells ring — the bubble pops, the giant wakes and smiles' },
  { id: 'S9-party', from: 720, to: 800, name: 'Wide: happy birthday — the mice dance, the giant beams' },
  { id: 'S10-cta', from: 800, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  { from: 0, to: 60, z: [3.0, 2.85], f: [[548, 1000], [548, 996]] },
  { from: 60, to: 180, z: [1.0, 1.03], f: [[540, 1030], [540, 1034]] },
  { from: 180, to: 280, z: [1.35, 1.4], f: [[540, 860], [540, 862]] },
  { from: 280, to: 360, z: [2.2, 2.26], f: [[460, 790], [460, 792]] },
  { from: 360, to: 420, z: [2.0, 2.05], f: [[262, 800], [264, 800]] },
  { from: 420, to: 540, z: [1.15, 1.17], f: [[540, 980], [540, 982]] },
  { from: 540, to: 620, z: [1.05, 1.08], f: [[540, 1010], [540, 1014]] },
  { from: 620, to: 720, z: [1.7, 1.72], f: [[540, 1150], [540, 1152]] },
  { from: 720, to: 800, z: [1.0, 1.03], f: [[540, 1030], [540, 1034]] },
  { from: 800, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const TIP = [4, 26]; // the bell stick tips towards the nose…
export const CATCH = 28; // …and the mouse catches it ("drop")
export const HEADLINE_OUT = [40, 54]; // after "Shh! Don't drop it!"
export const HOP_BACK = [66, 96]; // the nose mouse hops back up to the headboard
export const SIX_MICE = 188; // "Six mice": each mouse pops up, 3 frames apart
export const STICKS_UP = 209; // "two sticks each": all sticks go up
export const FIVE_BELLS = 240; // "five bells on every stick": mouse 0's right stick lights bell by bell, 6 frames apart
export const DIZZY = [296, 332]; // "Too many to count one by one?": a counting spark races over the bells; mouse 2 gets dizzy
export const PAIR = 352; // "Pair up the sticks!": every mouse claps its two sticks into a ten-block
export const TEN_GLOW = 372; // "Two fives make ten": mouse 0's ten-block glows
export const SIGN1 = [380, 394]; // sign 2 × 5 = 10
export const COUNTS = [420, 440, 460, 480, 500, 520]; // "Ten! … Sixty!": ten-block k rings
export const SIGN2 = [566, 580]; // the sign turns to 6 × 10 = 60 ("ten bells is sixty")
export const RING = 628; // "Ring!": all 60 bells ring, the snore bubble pops
export const WAKE = [640, 652]; // the giant opens his eyes…
export const SMILE = [652, 668]; // …and smiles
export const PAGE_TURN = [800, 824];
export const CTA_POP = 820;

export const VO = {
  v01: 2, v02: 62, v03: 188, v04: 290, v05: 370,
  c1: COUNTS[0], c2: COUNTS[1], c3: COUNTS[2], c4: COUNTS[3], c5: COUNTS[4], c6: COUNTS[5],
  v06: 548, v07: 628, v08: 838,
};
export const VO_CLIP = {};

// The headline carries "Shh! Don't drop it!"; captions start with the next line.
export const CAPTIONS = [
  [['Grandpa Giant turns 60!', 'The mice need 60 bells!'], 62, 186],
  [['6 mice, 2 sticks each,', '5 bells on every stick.'], 188, 286],
  [['Too many to count?', 'Pair up the sticks!'], 290, 368],
  [['Two fives make 10.'], 370, 416],
  [['10!'], COUNTS[0], COUNTS[1]],
  [['10, 20!'], COUNTS[1], COUNTS[2]],
  [['10, 20, 30!'], COUNTS[2], COUNTS[3]],
  [['10, 20, 30, 40!'], COUNTS[3], COUNTS[4]],
  [['10, 20, 30, 40, 50!'], COUNTS[4], COUNTS[5]],
  [['10, 20, 30, 40, 50, 60!'], COUNTS[5], 544],
  [['6 mice times 10 bells', 'is 60!'], 548, 622],
  [['Ring! Happy birthday,', 'Grandpa!'], 628, 712],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['whoosh', TIP[0], { dur: TIP[1] - TIP[0] }], ['jingle', TIP[1] - 4, { n: 3, soft: true }], ['boing', CATCH, { pitch: 1.4, soft: true }], ['puff', CATCH + 6, {}]);
  ev.push(['flap', HEADLINE_OUT[0], { pitch: 1.0 }]);
  for (const t of [70, 160, 250]) ev.push(['snore', t, {}]); // the giant snores on, quietly, under the narration
  ev.push(['hop', HOP_BACK[0], { pitch: 1.1 }], ['plop', HOP_BACK[1], { pitch: 1.2 }]);
  for (let k = 0; k < 6; k++) ev.push(['tick', SIX_MICE + 3 * k, { pitch: 1 + 0.05 * k }]);
  ev.push(['whoosh', STICKS_UP, { dur: 10 }], ['jingle', STICKS_UP + 6, { n: 6, soft: true }]);
  for (let i = 0; i < 5; i++) ev.push(['ding', FIVE_BELLS + 6 * i, { pitch: 1.4 + 0.08 * i }]);
  for (let i = 0; i < 12; i++) ev.push(['tick', DIZZY[0] + 3 * i, { pitch: 1.6 + 0.04 * i }]);
  ev.push(['boing', DIZZY[1] - 6, { pitch: 0.8, soft: true }]);
  ev.push(['clunk', PAIR, {}], ['jingle', PAIR + 2, { n: 8 }]);
  ev.push(['light', TEN_GLOW, { step: 1 }], ['flap', SIGN1[0], { pitch: 1.0 }], ['chime', SIGN1[0] + 8, { step: 1 }]);
  for (let k = 0; k < 6; k++) ev.push(['jingle', COUNTS[k], { n: 10, pitch: 1 + 0.06 * k }]);
  ev.push(['flap', SIGN2[0], { pitch: 0.9 }], ['chime', SIGN2[0] + 8, { step: 2 }]);
  ev.push(['jingle', RING, { n: 30, big: true }], ['pop', RING + 2, { pitch: 1.2 }], ['yawn', WAKE[0] - 4, {}], ['sparkle', SMILE[0], {}], ['chime', SMILE[0] + 8, { step: 3 }]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
