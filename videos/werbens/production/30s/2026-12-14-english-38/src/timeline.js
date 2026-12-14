// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/54).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = the goal meter — a tall glass tube with an 18M flag on
// top, its mint fill stopped at the record line low down, a nugget carton at its foot — + "18 MILLION / RETWEETS?" · hook 0–2.45 ·
// super hook 2.45–9.2 · build 9.2–15.8 · proof 15.8–22.3 · payoff 22.3–26.55 · CTA 26.55–30.
// Camera grammar for this episode: the goal meter — the fill drains to zero (rewind) as the camera comes down to the foot of the meter:
// a teen pawn asks (bubble), the brand pawn replies 18M → crane up the empty tube to the 18M flag → down to the record line (3.4M) → pull
// back: the brand cheers through a megaphone, a crowd and four generic brand pawns throw retweet tokens, the fill climbs → in on the
// record line: the fill passes it, the crown jumps to the teen → crane up again: the flag is far out of reach → down: the brand hands
// the carton over anyway → wide on the whole meter: number, cheer, reward → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.45 }, { id: "super", t0: 2.45, t1: 9.2 }, { id: "build", t0: 9.2, t1: 15.8 }, { id: "proof", t0: 15.8, t1: 22.3 },
  { id: "payoff", t0: 22.3, t1: 26.55 }, { id: "cta", t0: 26.55, t1: 30 },
];
export const T = {
  // hook: frame 0 = the meter with its fill at the record line; on "How many retweets" the fill drains back to zero (rewind) and a few
  // tokens flick out of the tube; on "a year of free nuggets" the carton lid flips open and the nuggets hop
  headline: [0, 0.42], drain: [0.62, 1.45], lid: [1.5, 1.8], nugHop: 1.98, flagOut: [1.05, 1.6],
  // super hook: TWITTER · APRIL 2017 chip on "2017"; the teen pawn pops up on "a teen"; a question bubble (retweet token ? carton) on
  // "asked"; the brand pawn pops up on "Wendy's" and a ping flies to it; the brand's reply bubble (18M) on "replied"; on "18 million" the
  // camera cranes up the empty tube (crane1) and the 18M flag pops back up and waves on "million" (18 MILLION). The flag folds away
  // as the fill rewinds in the hook (flagOut: the goal is not set yet) and each time the camera leaves it (flagFold, flagOut2), and
  // pops again on "18" in the second crane (flag2), so it never passes behind the caption pill on a camera move (render 1 review)
  chipApr: 3.19, fan: [4.29, 4.55], ask: [4.61, 4.9], brand: [5.11, 5.38], ping: [5.15, 5.6], reply: [7.13, 7.42], crane1: 7.45, flag: [8.1, 8.42], flagFold: [9.1, 9.34],
  lab18: [7.98, 9.3],
  // build: back down to the foot; the record line (a dashed ring with a crown on a bracket) slides round the tube on "record"; RECORD
  // SINCE 2014 chip on "then"; the ring glows on "3.4 million" (RECORD: 3.4M)
  recRing: [9.68, 10.05], chipRec: 9.87, recGlow: 11.03, labRec: [11.03, 12.5],
  // build 2: pull back; the brand hops and cheers through a megaphone on "cheered him on" (sound rings); the crowd pops up in a wave and
  // starts throwing retweet tokens into the tube; four generic brand pawns pop up on "other brands" and hop on "joined in"; the fill climbs
  cheer: [13.06, 13.74], crowd: [13.1, 13.9], tokens: [13.3, 17.15], brands: [14.21, 14.62], joined: 14.63,
  // proof 1: in on the record line; MAY 2017 chip on "May"; the fill passes the line on "took"; a burst, and the crown jumps onto the
  // teen (NEW RECORD)
  chipMay: 16.39, pass: 17.09, crown: [17.15, 17.7], labNew: [17.12, 18.45],
  // proof 2: crane up the empty tube to the flag on "missed 18 million" (the gap glows); back down; the brand hands the carton to the
  // teen on "gave him the nuggets" (it hops across), lands; the nuggets pop on "anyway" (NUGGETS ANYWAY)
  gap: [18.77, 19.9], flag2: [19.0, 19.3], flagOut2: [19.72, 19.94], give: [20.66, 21.3], anyway: 21.49, labAnyway: [21.49, 22.45],
  // payoff: wide on the whole meter; the flag glows on "number" (A NUMBER); the megaphone rings and the crowd hops on "cheer" (CHEER);
  // the carton glows and the nuggets hop on "reward" (REWARD)
  pNumber: 23.36, labNumber: [23.36, 24.12], pCheer: 24.18, labCheer: [24.18, 24.9], pReward: 24.95, labReward: [24.95, 26.45],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.55, 26.85], tile: [26.7, 27.05], lockup: 27.55,
};
// fill of the meter in millions of retweets (story time): frame 0 shows the final count; it drains for the hook, then climbs as the
// crowd and the brands throw tokens and passes the record (3,430,249) on "took". The meter is drawn to scale (18M = the full tube);
// the final level is drawn a hair above the record line so the pass can be seen (real margin: a few hundred retweets).
export const REC_M = 3.430249, FINAL_M = 3.43, PASS_DRAW = 0.09; // PASS_DRAW: extra millions drawn above the line at the end
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 9, br: 3, t0: 0.42 },
  { line: "L2", from: 0, to: 3 }, { line: "L2", from: 3, to: 9, br: 6 },
  { line: "L3", from: 0, to: 4, br: 2 },
  { line: "L4", from: 0, to: 7, br: 3 },
  { line: "L5", from: 0, to: 4 }, { line: "L5", from: 4, to: 9 },
  { line: "L6", from: 0, to: 7, br: 2 },
  { line: "L7", from: 0, to: 4 }, { line: "L7", from: 4, to: 11, br: 7 },
  { line: "L8", from: 0, to: 6, br: 3 }, { line: "L8", from: 6, to: 13, br: 9 },
  { line: "L9", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["retweets", "nuggets", "april", "2017", "teen", "replied", "18", "million", "record", "34", "cheered", "brands", "may", "took",
  "missed", "anyway", "number", "chase", "cheer", "reward", "effort", "werbens", "sell"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.drain[0], type: "rewind", dur: T.drain[1] - T.drain[0], gain: 0.026 }, { t: T.lid[0] + 0.05, type: "flap", gain: 0.02 },
  ...[0, 1, 2].map((i) => ({ t: T.nugHop - 0.05 + i * 0.07, type: "plop", gain: 0.012, pan: -0.2 + i * 0.2 })),
  { t: 2.45, type: "whoosh", dur: 0.6, gain: 0.014 }, { t: T.chipApr + 0.04, type: "tag", gain: 0.035 },
  { t: T.fan[0] + 0.02, type: "pop", gain: 0.022, pan: -0.35 }, { t: T.ask[0] + 0.03, type: "card", gain: 0.03, pan: -0.35 },
  { t: T.brand[0] + 0.02, type: "pop", gain: 0.022, pan: 0.35 }, { t: T.ping[0], type: "zip", dur: T.ping[1] - T.ping[0], gain: 0.012 },
  { t: T.reply[0] + 0.03, type: "card", gain: 0.03, pan: 0.35 }, { t: T.crane1, type: "riser", dur: 0.75, gain: 0.02 },
  { t: T.flag[0] + 0.04, type: "flagSnap", gain: 0.022 }, { t: T.flag2[0] + 0.04, type: "flagSnap", gain: 0.018 }, { t: T.lab18[0] + 0.3, type: "chime", gain: 0.016 },
  { t: 9.05, type: "whoosh", dur: 0.7, gain: 0.016 }, { t: T.recRing[0] + 0.02, type: "zip", dur: 0.35, gain: 0.016 }, { t: T.chipRec + 0.04, type: "tag", gain: 0.035 },
  { t: T.recGlow + 0.03, type: "clink", gain: 0.014 },
  { t: 12.45, type: "whoosh", dur: 0.8, gain: 0.016 }, { t: T.cheer[0] + 0.02, type: "horn", gain: 0.022, pan: 0.35 },
  ...Array.from({ length: 8 }, (_, i) => ({ t: T.crowd[0] + 0.1 * i, type: "pop", gain: 0.008, pan: -0.6 + (i % 5) * 0.3 })),
  ...Array.from({ length: 16 }, (_, i) => ({ t: 13.45 + i * 0.22 + (i % 3) * 0.03, type: "plink", gain: 0.006 + 0.0006 * i, pan: -0.5 + (i % 4) * 0.33 })),
  ...[0, 1, 2, 3].map((i) => ({ t: T.brands[0] + 0.1 * i + 0.02, type: "clack", gain: 0.016, pan: [-0.6, -0.3, 0.3, 0.6][i] })),
  { t: 15.65, type: "whoosh", dur: 0.6, gain: 0.014 }, { t: T.chipMay + 0.04, type: "tag", gain: 0.035 },
  { t: T.pass - 0.55, type: "riser", dur: 0.6, gain: 0.02 }, { t: T.pass + 0.02, type: "shimmer", dur: 0.7, gain: 0.024 }, { t: T.crown[1] - 0.04, type: "clink", gain: 0.02, pan: -0.3 },
  { t: 18.4, type: "whoosh", dur: 1.0, gain: 0.018 }, { t: 19.75, type: "whoosh", dur: 0.7, gain: 0.014 },
  { t: T.give[0] + 0.02, type: "toss", gain: 0.02 }, { t: T.give[1] - 0.02, type: "thud", size: 0.8, gain: 0.03, pan: -0.25 },
  { t: T.anyway + 0.03, type: "shimmer", dur: 0.6, gain: 0.02 }, ...[0, 1, 2].map((i) => ({ t: T.anyway + 0.04 + i * 0.07, type: "plop", gain: 0.012, pan: -0.3 + i * 0.1 })),
  { t: 22.1, type: "whoosh", dur: 0.9, gain: 0.016 }, { t: T.pNumber + 0.03, type: "glow", gain: 0.016 }, { t: T.pCheer + 0.03, type: "horn", gain: 0.016 },
  { t: T.pReward + 0.03, type: "chime", gain: 0.018 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
