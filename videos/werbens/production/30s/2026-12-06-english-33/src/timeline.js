// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/49).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = scissors jammed in the sealed rim of a clear clamshell
// + "WRAP / RAGE?" · hook 0–3.9 · super hook 3.9–7.6 · build 7.6–15.4 · proof 15.4–22.95 · payoff 22.95–26.35 · CTA 26.35–30.
// Camera grammar for this episode: the packing bench — the clamshell pack and the scissors that cannot open it (close) → pull back as an
// open cardboard box rises beside it → crane up over 19 small boxes → push in: the clamshell splits off, the wire ties snap → the product
// lies down in the box, the lid closes, a tear strip and a recycling mark → a seal and a shipping label go straight on the box; an extra
// box drops, stops and folds flat → crane up over a wall of shipping boxes that collapses → close on your own taped package → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 3.9 }, { id: "super", t0: 3.9, t1: 7.6 }, { id: "build", t0: 7.6, t1: 15.4 }, { id: "proof", t0: 15.4, t1: 22.95 },
  { id: "payoff", t0: 22.95, t1: 26.35 }, { id: "cta", t0: 26.35, t1: 30 },
];
export const T = {
  // hook: frame 0 = the scissors jammed in the clamshell's sealed rim; on "Need scissors to open it?" the blades bite and slip three times;
  // pull back on "Amazon"; on "wrap rage" the scissors jump out and the pack shakes (burst lines)
  headline: [0, 0.42], snips: [0.5, 0.98, 1.4], back: [1.75, 2.7], jam: 3.03, rage: 3.29,
  // super hook: a 2008 chip on "2008"; the scissors drop away; an open cardboard box rises beside the pack on "launched"; it glows on
  // "Frustration-Free Packaging"
  chip08: 4.12, scOut: [4.3, 4.9], boxIn: [5.45, 5.95], boxGlow: 6.0,
  // build 1: crane up; 19 small boxes pop up behind in rows from "started" through "19 products" (19 PRODUCTS)
  minis: [8.0, 8.85], lab19: [8.6, 9.7], minisOut: [11.3, 11.8],
  // build 2: push in on the pack; the clamshell splits off on "clamshells"; the two wire ties snap on "wire" and "ties"
  split: [9.88, 10.3], ties: [10.64, 10.99],
  // build 3: the freed product lies down into the box on "Just"; the lid closes on "easy"; a tear strip zips on "open"; a recycling mark
  // stamps on "recyclable"; the box hops on "cardboard box"
  intoBox: [11.95, 12.5], lid: [12.52, 12.86], tear: [12.94, 13.3], recycle: 13.44, hop: [14.18, 14.68],
  // proof 1: a seal stamps on "Certified"; a shipping label slaps on "ship"; an extra box drops over it, stops on "No" and folds flat on
  // "extra box" (NO EXTRA BOX)
  seal: 15.58, label: 16.7, overIn: [16.95, 17.6], overNo: 17.65, overFold: [17.95, 18.35], overOut: [18.35, 18.8], labNo: [17.6, 19.05],
  // proof 2: crane back; a wall of shipping boxes rises behind from "Amazon" through "counted"; BY 2017 chip; 307 MILLION; the wall folds flat on "avoided"
  wall: [19.35, 21.2], chip17: 20.0, lab307: [20.45, 22.6], collapse: [22.1, 22.55],
  // payoff: the box slides out and your own taped package slides in on "Open your own package"; scissors arrive on "scissors"; on "fix it"
  // they fold and drop, the tape peels off, a tear strip with a pull tab opens the lid (NO SCISSORS)
  swap: [22.95, 23.5], scIn: [24.75, 25.1], fix: 25.62, tapeOff: [25.62, 25.85], pull: [25.78, 26.05], lidOpen: [25.95, 26.3], labSc: [24.95, 26.05],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.35, 26.7], tile: [26.48, 26.84], lockup: 27.55,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 5, br: 2, t0: 0.42 }, { line: "L1", from: 5, to: 10, br: 7 },
  { line: "L2", from: 0, to: 6, br: 4 },
  { line: "L3", from: 0, to: 5, br: 3 }, { line: "L3", from: 5, to: 10, br: 7 },
  { line: "L4", from: 0, to: 6, br: 3 },
  { line: "L5", from: 0, to: 6, br: 2 }, { line: "L5", from: 6, to: 9 },
  { line: "L6", from: 0, to: 6, br: 2 },
  { line: "L7", from: 0, to: 4, br: 2 }, { line: "L7", from: 4, to: 10, br: 8 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["scissors", "wrap", "rage", "2008", "frustrationfree", "19", "products", "clamshells", "wire", "ties", "easytoopen", "recyclable", "certified", "extra", "box", "307", "million", "boxes", "avoided", "fix", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  ...T.snips.map((s, i) => ({ t: s + 0.1, type: "clink", gain: 0.035, pan: 0.25 })), ...T.snips.map((s) => ({ t: s + 0.14, type: "creak", dur: 0.25, gain: 0.012, pan: 0.2 })),
  { t: T.back[0] + 0.05, type: "whoosh", dur: 0.7, gain: 0.02 }, { t: T.jam + 0.02, type: "snap", gain: 0.035, pan: 0.3 }, { t: T.rage + 0.05, type: "clatter", gain: 0.03 },
  { t: T.chip08 + 0.04, type: "tag", gain: 0.04 }, { t: T.scOut[0] + 0.35, type: "clank", gain: 0.03, pan: 0.4 }, { t: T.boxIn[0] + 0.05, type: "whoosh", dur: 0.45, gain: 0.025 },
  { t: T.boxIn[1] - 0.05, type: "hollow", gain: 0.04, pan: 0.25 }, { t: T.boxGlow + 0.05, type: "glow", gain: 0.035 },
  { t: 7.75, type: "whoosh", dur: 0.8, gain: 0.02 }, ...Array.from({ length: 19 }, (_, i) => ({ t: T.minis[0] + i * 0.044, type: "pop", gain: 0.012, pan: -0.6 + (i % 7) * 0.2 })),
  { t: T.split[0] + 0.02, type: "creak", dur: 0.3, gain: 0.03 }, { t: T.split[0] + 0.12, type: "snap", gain: 0.03, pan: -0.2 }, { t: T.split[1] - 0.05, type: "clatter", gain: 0.025, pan: 0.3 },
  ...T.ties.map((s, i) => ({ t: s + 0.04, type: "snap", gain: 0.04, pan: i ? 0.3 : -0.3 })),
  { t: T.minisOut[0], type: "sink", gain: 0.02 }, { t: T.intoBox[0] + 0.05, type: "whoosh", dur: 0.45, gain: 0.02 }, { t: T.intoBox[1] - 0.04, type: "thud", size: 1.1, gain: 0.04 },
  { t: T.lid[1] - 0.03, type: "flap", gain: 0.045 }, { t: T.tear[0] + 0.03, type: "zip", dur: 0.32, gain: 0.03 }, { t: T.recycle + 0.03, type: "stamp", gain: 0.04 },
  { t: T.hop[0] + 0.03, type: "toss", gain: 0.02 }, { t: T.hop[0] + 0.4, type: "hollow", gain: 0.035 },
  { t: T.seal + 0.03, type: "stamp", gain: 0.05 }, { t: T.label + 0.02, type: "peel", dur: 0.22, gain: 0.03 }, { t: T.label + 0.12, type: "card", gain: 0.04 },
  { t: T.overIn[0] + 0.05, type: "fallAir", dur: 0.5, gain: 0.02 }, { t: T.overNo, type: "hollow", gain: 0.03 }, { t: T.overFold[0] + 0.05, type: "flap", gain: 0.04 }, { t: T.overOut[0] + 0.05, type: "slide", dur: 0.35, gain: 0.025 },
  { t: 19.25, type: "whoosh", dur: 0.9, gain: 0.02 }, ...Array.from({ length: 12 }, (_, i) => ({ t: T.wall[0] + i * 0.12, type: "clack", gain: 0.016, pan: -0.55 + (i % 6) * 0.22 })),
  { t: T.chip17 + 0.04, type: "tag", gain: 0.035 }, ...[0, 1, 2, 3, 4].map((i) => ({ t: T.collapse[0] + 0.03 + i * 0.06, type: "flap", gain: 0.02, pan: -0.4 + i * 0.2 })), { t: T.collapse[1] + 0.05, type: "shimmer", dur: 0.6, gain: 0.025 },
  { t: T.swap[0], type: "slide", dur: 0.4, gain: 0.03 }, { t: T.swap[1] - 0.05, type: "thud", size: 1.2, gain: 0.035 }, { t: T.scIn[0] + 0.03, type: "whoosh", dur: 0.35, gain: 0.02 },
  { t: T.fix + 0.02, type: "clink", gain: 0.03 }, { t: T.tapeOff[0] + 0.03, type: "peel", dur: 0.25, gain: 0.035 }, { t: T.pull[0] + 0.02, type: "zip", dur: 0.25, gain: 0.03 }, { t: T.lidOpen[1] - 0.05, type: "flap", gain: 0.035 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
