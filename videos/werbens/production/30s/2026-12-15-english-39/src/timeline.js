// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/55).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = the support station of a toy turntable — a fan's
// brick-built house glowing on a plinth, a crowd of small pawns round it and a signboard reading ♥ 10,000 — + "10,000 FANS / A NEW
// SET?" · hook 0–3.6 · super hook 3.6–10.2 · build 10.2–14.3 · proof 14.3–22.75 · payoff 22.75–26.55 · CTA 26.55–30.
// Camera grammar for this episode: the turntable — four dioramas on one round table (POST · SUPPORT · REVIEW · PRODUCTION); the
// table turns to bring each station of the programme to the camera (the camera mostly holds and pushes): hook at SUPPORT (the
// threshold) → a 270° spin through the whole pipeline to POST (fans put their own models on plinths) → SUPPORT (votes fly into the
// sign, 0 → 10,000) → REVIEW (75 qualified models on a desk, 3 pass) → PRODUCTION (team pawns finish the house, a box folds up round
// it, royalty coins fly to the fan) → crane up over the whole turning table for the payoff → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 3.6 }, { id: "super", t0: 3.6, t1: 10.2 }, { id: "build", t0: 10.2, t1: 14.3 }, { id: "proof", t0: 14.3, t1: 22.75 },
  { id: "payoff", t0: 22.75, t1: 26.55 }, { id: "cta", t0: 26.55, t1: 30 },
];
export const T = {
  // hook: frame 0 = SUPPORT with the sign at 10,000; the camera pulls back fast while the sign is folded (it would cross the caption
  // band) and the sign pops back at the end of "10,000"; hearts fly from the crowd into it; the crowd hops in a wave on "fans"; a dashed
  // ghost box pops round the house on "turn an idea" and a "?" pops beside it on "real set"
  headline: [0, 0.42], hookHearts: [0.5, 1.6], signPulse: 0.86, signBack: 7.86, crowdHop: 1.1, ghost: [1.69, 2.05], qmark: [2.93, 3.2], ghostOut: [3.15, 3.4],
  // the table spins 270° (through REVIEW and PRODUCTION) to POST
  spin: [3.25, 4.3],
  // super hook (POST): LEGO IDEAS chip on "LEGO"; four fan pawns and the hero fan pop up behind empty plinths on "fans"; their models
  // drop onto the plinths on "post" (staggered); the hero fan's house drops last on "own"; a sparkle on "designs"
  chipIdeas: 4.26, fans: [5.22, 5.5], post: [5.52, 6.1], heroDrop: [6.15, 6.45], designs: 6.49,
  // super hook 2 (SUPPORT): the table turns a quarter; the crowd pops up in a wave on "Other fans"; votes (hearts) fly into the sign
  // from "vote" and the counter climbs from 0
  toS1: [7.08, 7.85], crowd: [7.48, 8.15], votes: [8.0, 11.0],
  // build: the counter reaches 10,000 (burst, plinth glow) during "10,000"; on "goes to LEGO review" the table turns to REVIEW
  hit: 11.0, toS2: [12.9, 14.05],
  // proof 1 (REVIEW): a scan light sweeps the 75 models on "Few get picked"; THIRD 2025 REVIEW chip on "one recent round"; on "3" 72
  // models dim and sink while 3 rise; check badges pop on "3", "of", "75" (3 OF 75); the three glow on "passed"
  scan: [14.43, 15.6], chipRound: 15.8, pick: [16.92, 17.35], checks: [16.95, 17.2, 17.32], lab375: [16.92, 18.3], passed: 17.89,
  // proof 2 (PRODUCTION): the table turns; two team pawns hop on "designers"; bricks fly onto the house on "finish" (snap, snap); a
  // sparkle on "winners"; on "and the fan" the box panels fold up round the house and the lid drops; the fan pawn pops up on "fan";
  // royalty coins fly from the box to the fan on "earns a royalty" (ROYALTY)
  toS3: [18.4, 19.25], designers: 19.2, brick1: [19.62, 19.9], brick2: [19.95, 20.2], winners: 20.22, fold: [20.6, 21.1], lid: [21.0, 21.28],
  fanPop: [21.29, 21.55], coins: [21.52, 22.6], labRoyalty: [22.17, 22.95],
  // payoff: crane up over the whole table as it turns slowly; POST glows on "pitch" (PITCH); SUPPORT glows on "prove" (PROVE); REVIEW
  // glows and its team hops on "final call" (FINAL CALL)
  payCrane: [22.6, 23.7], pPitch: 23.61, labPitch: [23.61, 24.22], pProve: 24.28, labProve: [24.28, 25.25], pCall: 25.77, labCall: [25.77, 26.45],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.55, 26.85], tile: [26.7, 27.05], lockup: 27.55,
};
// the support counter (story numbers): 10,000 in frame 0 (the threshold); reset while SUPPORT is out of view; 0 → 10,000 from "vote"
export const THRESHOLD = 10000;
// the review desk: 75 models (one qualifying round, Brickset 14 Jul 2026), 3 pass
export const QUALIFIED = 75, PASSED = 3;
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 3, t0: 0.42 }, { line: "L1", from: 3, to: 10, br: 6 },
  { line: "L2", from: 0, to: 3 }, { line: "L2", from: 3, to: 9, br: 6 },
  { line: "L3", from: 0, to: 3 }, { line: "L3", from: 3, to: 9, br: 5 },
  { line: "L4", from: 0, to: 3 }, { line: "L4", from: 3, to: 9, br: 6 },
  { line: "L5", from: 0, to: 3 }, { line: "L5", from: 3, to: 7 }, { line: "L5", from: 7, to: 11 },
  { line: "L6", from: 0, to: 5, br: 3 }, { line: "L6", from: 5, to: 11, br: 8 },
  { line: "L7", from: 0, to: 6, br: 3 }, { line: "L7", from: 6, to: 11, br: 9 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["10000", "fans", "set", "lego", "ideas", "designs", "vote", "support", "supporters", "review", "few", "picked", "3", "75", "passed",
  "designers", "royalty", "pitch", "prove", "demand", "final", "call", "werbens", "sell"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  ...Array.from({ length: 6 }, (_, i) => ({ t: T.hookHearts[0] + 0.14 * i + 0.3, type: "plink", gain: 0.008, pan: -0.4 + 0.16 * i })),
  { t: T.signPulse + 0.05, type: "tick", freq: 1760, gain: 0.02 },
  ...Array.from({ length: 6 }, (_, i) => ({ t: T.crowdHop + 0.07 * i, type: "pop", gain: 0.007, pan: -0.5 + 0.2 * i })),
  { t: T.ghost[0] + 0.03, type: "zip", dur: 0.3, gain: 0.014 }, { t: T.qmark[0] + 0.03, type: "bloop", gain: 0.02 },
  { t: T.spin[0], type: "spinWhirl", dur: T.spin[1] - T.spin[0] + 0.15, gain: 0.03 }, { t: T.spin[1] - 0.04, type: "settle", gain: 0.03 },
  { t: T.chipIdeas + 0.04, type: "tag", gain: 0.035 },
  ...Array.from({ length: 5 }, (_, i) => ({ t: T.fans[0] + 0.06 * i + 0.02, type: "pop", gain: 0.016, pan: -0.5 + 0.25 * i })),
  ...Array.from({ length: 4 }, (_, i) => ({ t: T.post[0] + 0.14 * i + 0.16, type: "snap", gain: 0.012, pan: [-0.55, 0.55, -0.28, 0.28][i] })),
  { t: T.heroDrop[1] - 0.03, type: "snap", gain: 0.02 }, { t: T.designs + 0.06, type: "shimmer", dur: 0.5, gain: 0.014 },
  { t: T.toS1[0], type: "spinWhirl", dur: T.toS1[1] - T.toS1[0] + 0.1, gain: 0.022 }, { t: T.toS1[1] - 0.04, type: "settle", gain: 0.024 },
  ...Array.from({ length: 8 }, (_, i) => ({ t: T.crowd[0] + 0.08 * i, type: "pop", gain: 0.008, pan: -0.6 + (i % 5) * 0.3 })),
  ...Array.from({ length: 18 }, (_, i) => ({ t: 8.1 + i * 0.16 + (i % 3) * 0.02, type: "plink", gain: 0.005 + 0.0005 * i, pan: -0.5 + (i % 4) * 0.33 })),
  { t: T.hit - 0.5, type: "riser", dur: 0.55, gain: 0.02 }, { t: T.hit + 0.02, type: "shimmer", dur: 0.7, gain: 0.024 }, { t: T.hit + 0.03, type: "chime", gain: 0.014 },
  { t: T.toS2[0], type: "spinWhirl", dur: T.toS2[1] - T.toS2[0] + 0.1, gain: 0.024 }, { t: T.toS2[1] - 0.04, type: "settle", gain: 0.026 },
  { t: T.scan[0] + 0.32, type: "scan", dur: T.scan[1] - T.scan[0] - 0.3, gain: 0.014 }, { t: T.signBack + 0.05, type: "tick", freq: 1760, gain: 0.016 }, { t: T.chipRound + 0.04, type: "tag", gain: 0.035 },
  { t: T.pick[0] + 0.02, type: "sink", gain: 0.02 }, ...T.checks.map((c, i) => ({ t: c + 0.03, type: "stamp", gain: 0.026, pan: [-0.3, 0.3, 0][i] })),
  { t: T.passed + 0.04, type: "glow", gain: 0.016 },
  { t: T.toS3[0], type: "spinWhirl", dur: T.toS3[1] - T.toS3[0] + 0.1, gain: 0.022 }, { t: T.toS3[1] - 0.04, type: "settle", gain: 0.024 },
  { t: T.designers + 0.03, type: "pop", gain: 0.016, pan: -0.35 }, { t: T.designers + 0.1, type: "pop", gain: 0.016, pan: 0.35 },
  { t: T.brick1[0], type: "toss", gain: 0.014 }, { t: T.brick1[1] - 0.02, type: "snap", gain: 0.024, pan: -0.2 }, { t: T.brick2[1] - 0.02, type: "snap", gain: 0.024, pan: 0.2 },
  { t: T.winners + 0.05, type: "shimmer", dur: 0.5, gain: 0.014 },
  ...[0, 1, 2, 3].map((i) => ({ t: T.fold[0] + 0.1 * i + 0.25, type: "hollow", gain: 0.012, pan: [-0.3, 0.3, -0.1, 0.1][i] })), { t: T.lid[1] - 0.02, type: "thud", size: 0.9, gain: 0.026 },
  { t: T.fanPop[0] + 0.02, type: "pop", gain: 0.018, pan: 0.4 },
  ...[0, 1, 2, 3].map((i) => ({ t: T.coins[0] + 0.24 * i + 0.4, type: "coinDrop", gain: 0.009, pan: 0.35 })),
  { t: 22.55, type: "whoosh", dur: 1.0, gain: 0.016 }, { t: T.pPitch + 0.03, type: "glow", gain: 0.016 }, { t: T.pProve + 0.03, type: "tick", freq: 1760, gain: 0.016 },
  { t: T.pCall + 0.04, type: "stamp", gain: 0.024 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
