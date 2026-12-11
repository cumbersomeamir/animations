// "Who Can Pay 40?" (the value of coins: four coins each are not the same money. Moss pays with four 2-coins:
// 2, 4, 6, 8 (4 × 2 = 8); Sky with four 5-coins: 5, 10, 15, 20 (4 × 5 = 20); Ruby with four tiny 10-coins: 10, 20, 30,
// 40 (4 × 10 = 40) — enough for the 40 glowstone that launches the parade float. England NC Y1 "recognise and know the
// value of different denominations of coins and notes", "count … in multiples of twos, fives and tens"; Y2 "combine
// amounts to make a particular value", "recall and use multiplication and division facts for the 2, 5 and 10
// multiplication tables"; CCSS 2.MD.C.8 "Solve word problems involving dollar bills, quarters, dimes, nickels, and
// pennies…")
// — frames @ 30 fps; 900 = 30.000 s. The music runs at 100 bpm: one beat = 18 frames; every cut and every count lands on
// the 18-frame beat grid.
// Frame 0 is the finished hook image (also the thumbnail): see scene.mjs (candidates A / B, winner in qa/QA.md).
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const FRAMES = 900;
export const BEAT = 18;

export const SCENES = [
  { id: 'S1-hook', from: 0, to: 54, name: 'Close: three tiny dragons hold up four coins each under the glowstone machine\'s "40" — "WHO CAN PAY 40?"' },
  { id: 'S2-wide', from: 54, to: 126, name: 'Wide: the sunset parade meadow — the dark float with its empty glass socket, the glowstone machine' },
  { id: 'S3-coins', from: 126, to: 216, name: 'The queue: four coins each ("Easy!"); Moss puffs up: the biggest coins' },
  { id: 'S4-moss', from: 216, to: 360, name: 'Moss flies to the slot: 2, 4, 6, 8 — BZZT, only 8; the coins spit back and bonk him' },
  { id: 'S5-sky', from: 360, to: 486, name: 'Sky\'s turn: 5, 10, 15, 20 — BZZT, only 20; Sky dodges, the coins bonk Moss again' },
  { id: 'S6-ruby', from: 486, to: 630, name: 'Ruby\'s tiny coins (giggles): 10, 20, 30, 40 — the bar fills, jackpot!' },
  { id: 'S7-stone', from: 630, to: 666, name: 'Wide: the glowstone flies from the machine into the float; the dragons hop aboard' },
  { id: 'S8-liftoff', from: 666, to: 702, name: 'Close: the float glows and lifts off' },
  { id: 'S9-card', from: 702, to: 810, name: 'Full page: the float in the sky; summary card 4 × 2 = 8, 4 × 5 = 20, 4 × 10 = 40' },
  { id: 'S10-cta', from: 810, to: 900, name: 'Page turns to the TableVerse card' },
];

export const SHOTS = [
  // the opening shot: the cover framing (frame 0), then a pull back as the headline folds away
  { from: 0, to: 30, z: [2.55, 2.5], f: [[545, 1110], [545, 1108]] },
  { from: 30, to: 54, z: [2.5, 1.6], f: [[545, 1108], [580, 960]] },
  { from: 54, to: 126, z: [1.08, 1.11], f: [[540, 1000], [540, 1004]] },
  { from: 126, to: 216, z: [2.15, 2.2], f: [[500, 1024], [502, 1022]] },
  { from: 216, to: 360, z: [2.08, 2.12], f: [[728, 1006], [730, 1006]] },
  { from: 360, to: 486, z: [1.88, 1.92], f: [[700, 972], [702, 974]] },
  { from: 486, to: 540, z: [1.75, 1.79], f: [[590, 948], [593, 950]] },
  { from: 540, to: 630, z: [2.16, 2.24], f: [[734, 1000], [740, 1002]] }, // punch in on the beat as Ruby flies up
  { from: 630, to: 666, z: [1.06, 1.04], f: [[540, 1000], [540, 998]] }, // fx stays 540 (page clamp at z 1.06)
  { from: 666, to: 702, z: [1.6, 1.66], f: [[367, 960], [367, 940]] }, // close on the float: lift off
  { from: 702, to: 810, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
  { from: 810, to: 900, z: [1.0, 1.0], f: [[540, 960], [540, 960]] },
];

// ---- events (frames)
export const PRICE_PULSE = [14, 104]; // "…forty?" (hook) and the wide shot's price reminder
export const HEADLINE_OUT = [26, 40];
export const SOCKET_HINT = 108; // "…for their float": the empty socket's "?" pulses
export const FANS = 135; // "four coins each": the fans lift, one dragon every 4 frames (Moss, Sky, Ruby)
export const FOUR_TAGS = 146; // a "4" tag pops over each fan (every 4 frames)
export const EASY = 170; // "Easy!": hop
export const PUFF = [200, 226]; // "…the biggest coins!": Moss puffs his chest
export const FLY = { moss: [226, 246], sky: [362, 388], ruby: [526, 552] }; // up to the slot
export const PAY = { moss: [252, 270, 288, 306], sky: [396, 414, 432, 450], ruby: [558, 576, 594, 612] }; // coins land in the slot on the count
export const VAL = { moss: 2, sky: 5, ruby: 10 };
export const TOSS = 8; // flight frames of a coin into the slot
export const BUZZ = { moss: 310, sky: 454 };
export const SPIT = { moss: 320, sky: 464 }; // coins spit back (every 3 frames)
export const SPIT_HIT = 8, SPIT_RET = 9;
export const RESET = { moss: 344, sky: 488 }; // the display drops back to 0 after "Only …!"
export const FALL = [338, 350]; // Moss, dizzy, drops back to the ground
export const DODGE = [462, 478]; // Sky flips up; the coins ricochet off Moss
export const BACK = { sky: [470, 486] }; // Sky flies back to the queue
export const GIGGLE = [518, 546]; // "…the tiniest": Moss and Sky giggle
export const JACKPOT = 614;
export const HATCH = [630, 636];
export const STONE = [636, 662]; // the glowstone flies from the window to the float's socket
export const ABOARD = [640, 664]; // the dragons flutter onto the float
export const LIFT = [662, 762];
export const CARD = 704; // summary card pops; rows every 6 frames
export const TOTALS = 726; // "…not the same money": the totals 8, 20, 40 pulse
export const WORTH = 790; // "…is worth": the coin values glow
export const PAGE_TURN = [810, 834];
export const CTA_POP = 830;

export const VO = {
  v01: 2, v02: 36, v03: 128, v04: 190,
  m2: 252, m4: 270, m6: 288, m8: 306, v05: 321,
  v06: 362, s5: 396, s10: 414, s15: 432, s20: 452, v07: 472,
  v08: 496, r10: 558, r20: 576, r30: 596, r40: 612,
  v09: 662, v10: 690, v11: 762, v12: 838,
};
export const VO_CLIP = {};

// The headline carries "Who can pay 40?"; captions start with the next line. A caption whose first line repeats the
// previous one continues in place (line 2 grows with the speech).
export const CAPTIONS = [
  [['3 tiny dragons need a', 'glowstone for their float.'], 40, 126],
  [['4 coins each.', ''], 128, 168],
  [['4 coins each.', 'Easy!'], 168, 188],
  [['Moss has the', 'biggest coins!'], 190, 248],
  [['2'], 252, 270],
  [['2, 4'], 270, 288],
  [['2, 4, 6'], 288, 306],
  [['2, 4, 6, 8'], 306, 316],
  [['Only 8!'], 320, 358],
  [["Sky's turn!"], 362, 394],
  [['5'], 396, 414],
  [['5, 10'], 414, 432],
  [['5, 10, 15'], 432, 450],
  [['5, 10, 15, 20'], 450, 460],
  [['Only 20!'], 470, 494],
  [["Ruby's coins are", 'the tiniest.'], 496, 556],
  [['10'], 558, 576],
  [['10, 20'], 576, 594],
  [['10, 20, 30'], 594, 612],
  [['10, 20, 30, 40!'], 612, 640],
  [['Lift off!'], 662, 688],
  [['4 coins each,', ''], 690, 722],
  [['4 coins each,', 'but not the same money!'], 722, 760],
  [['Count what each', 'coin is worth!'], 762, 808],
  [['Play and learn tables', 'with TableVerse.'], 838, 900],
];

export function sfxEvents() {
  const ev = [];
  ev.push(['birds', 0, { dur: 806 }]); // the dusk meadow bed (soft evening birds + air), under the whole story
  ev.push(['pop', PRICE_PULSE[0], { pitch: 1.3 }], ['flap', HEADLINE_OUT[0], { pitch: 1.0 }], ['whoosh', 54, {}]);
  ev.push(['pop', PRICE_PULSE[1], { pitch: 1.2, quiet: true }], ['glint', SOCKET_HINT, {}]);
  [0.75, 1.0, 1.3].forEach((p, k) => ev.push(['clink', FANS + 4 * k, { pitch: p }]));
  for (let k = 0; k < 3; k++) ev.push(['blip', FOUR_TAGS + 4 * k, { pitch: 1.0 + 0.08 * k }]);
  ev.push(['hop', EASY, { pitch: 1.1 }], ['hop', EASY + 3, { pitch: 1.25 }], ['hop', EASY + 6, { pitch: 1.4 }]);
  ev.push(['puff', PUFF[0] + 2, {}], ['horn', PUFF[0] + 6, { pitch: 0.8 }]);
  for (const d of ['moss', 'sky', 'ruby']) {
    ev.push(['flutter', FLY[d][0], { dur: FLY[d][1] - FLY[d][0] + 6 }]);
    PAY[d].forEach((t, k) => ev.push(['coin', t, { value: VAL[d], k }], ['blip', t + 1, { pitch: 0.9 + 0.12 * k + (d === 'ruby' ? 0.3 : 0) }]));
  }
  for (const d of ['moss', 'sky']) {
    ev.push(['buzz', BUZZ[d], { short: true }]);
    // Sky's ricochet bonks are lighter + higher (they fall under "Only twenty!")
    for (let k = 0; k < 4; k++) ev.push(['spit', SPIT[d] + 3 * k, { pitch: 1.0 + 0.1 * k }], ['bonk', SPIT[d] + 3 * k + SPIT_HIT, d === 'moss' ? { pitch: 1.0 + 0.15 * k } : { pitch: 1.6 + 0.1 * k, quiet: true }]);
  }
  ev.push(['wahwah', 343, {}]); // after "Only eight!", before "Sky's turn!"
  ev.push(['slidedown', FALL[0], {}], ['thud', FALL[1], {}], ['zip', DODGE[0], {}], ['flutter', BACK.sky[0], { dur: 16 }]);
  ev.push(['giggle', GIGGLE[0] + 4, {}]);
  ev.push(['jackpot', JACKPOT, {}], ['sparkle', JACKPOT + 4, {}]);
  ev.push(['slide', HATCH[0], {}], ['whoosh', STONE[0], { long: true }], ['clink', STONE[1], { pitch: 0.8 }], ['glow', STONE[1] + 1, { pitch: 1.0 }]);
  ev.push(['flutter', ABOARD[0], { dur: ABOARD[1] - ABOARD[0] }], ['rise', LIFT[0], {}]);
  for (const [t, p] of [[684, 1.0], [700, 1.3], [716, 0.85], [744, 1.15]]) ev.push(['firework', t, { pitch: p }]);
  ev.push(['pop', CARD, { pitch: 0.9 }]);
  for (let k = 0; k < 3; k++) ev.push(['tick', CARD + 6 + 6 * k, { pitch: 1.0 + 0.1 * k }]);
  ev.push(['ding', TOTALS, { pitch: 1.2 }], ['sparkle', WORTH, {}]);
  // page rustle and end-card pop finish before "Play" (approved english-17 correction)
  ev.push(['page', PAGE_TURN[0], { dur: 18 }], ['pop', PAGE_TURN[0] + 12, { pitch: 0.75 }], ['sparkle', PAGE_TURN[0] + 16, {}]);
  return ev;
}

export function timelineJSON() {
  return { fps: FPS, frames: FRAMES, width: W, height: H, scenes: SCENES, vo: VO, vo_clip: VO_CLIP, captions: CAPTIONS, sfx: sfxEvents(), pause: [0, 0] };
}
