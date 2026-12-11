// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/51).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = close three-quarter on a ceramic bust with a big
// moustache + "WHY GROW / THIS?" · hook 0–2.1 · super hook 2.1–7.2 · build 7.2–13.2 · proof 13.2–22.9 · payoff 22.9–26.5 · CTA 26.5–30.
// Camera grammar for this episode: the walking billboard — close on the bust and its moustache (a jar beside it) → a desk calendar
// flips to NOV 1 and a razor shaves the moustache off → the calendar runs to 30 as it grows back → pull back as people gather with
// questions → each answer turns a question into a health heart; coins fly into the jar → the bust walks towards us along a path of
// day tiles, two questions per day → crane up over a crowd that lights up in a wave → back down to the bust in a spotlight; one more
// person asks → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.1 }, { id: "super", t0: 2.1, t1: 7.2 }, { id: "build", t0: 7.2, t1: 13.2 }, { id: "proof", t0: 13.2, t1: 22.9 },
  { id: "payoff", t0: 22.9, t1: 26.5 }, { id: "cta", t0: 26.5, t1: 30 },
];
export const T = {
  // hook: frame 0 = close on the bust and its moustache; the camera pulls back to the donation jar beside it and a coin drops in
  // after "charity"; the moustache twitches on "moustache"
  headline: [0, 0.42], coin0: [0.74, 1.08], jarHop: 1.08, twitch: 1.58,
  // super hook: a desk calendar pops up on "rule" showing OCT 31; it flips to NOV 1 on "November"; a razor sweeps the moustache off on
  // "clean-shaven" (CLEAN-SHAVEN); on "grow it all month" the calendar runs 1 → 30 while the moustache grows back
  cal: [2.88, 3.2], nov1: [3.52, 3.78], razorIn: [4.12, 4.36], shave: [4.4, 4.92], razorOut: [4.95, 5.3], labClean: [4.38, 5.62],
  grow: [5.86, 7.32],
  // build 1: pull back; four people pop up around the bust on "new moustache"; their question bubbles pop on "gets questions"
  people: [7.55, 8.05], qs: [8.2, 8.62], calOut: [7.3, 7.6],
  // build 2: the bust answers on "answer" (mint speech rings open out from the moustache); the four questions turn to hearts (a heart
  // with a pulse line) through "talk about men's health" (MEN'S HEALTH); on "reason to donate" a coin arcs from each person into the jar; the jar glows
  answer: [9.4, 9.7], hearts: [10.29, 10.47, 10.75, 11.05], labHealth: [10.62, 11.9], coins: [12.0, 12.95], jarGlow: 12.98,
  peopleOut: [13.05, 13.45],
  // proof 1: 2006 REPORT chip on "report"; the path of day tiles slides in; the bust walks towards us along it (a walking billboard);
  // two people per day tile, one either side, ask as it passes and each question turns to a heart (TWICE A DAY)
  chip06: 14.08, tilesIn: [14.3, 14.85], walk: [14.9, 18.85], labTwice: [17.86, 18.95],
  // proof 2: crane up over a crowd that pops up around the path; BY MOVEMBER'S COUNT chip on "By its count"; a wave of light spreads
  // through the crowd from "over" through "first hand" (3,000,000+); everything clears for the payoff
  crowd: [19.05, 20.25], chipCount: 19.32, wave: [20.05, 22.6], lab3m: [20.22, 22.75], crowdOut: [22.72, 23.15],
  // payoff: back to the bust; a spotlight and a glow ring switch on on "visible" (MAKE IT VISIBLE); a person pops up on "Give people",
  // a question bubble on "reason", and it turns to a heart on "ask"
  spot: [24.06, 24.4], labVis: [23.95, 26.4], asker: [24.9, 25.2], q2: [25.36, 25.6], heart2: [26.08, 26.3],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.45, 26.76], tile: [26.62, 26.98], lockup: 27.53,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 7, br: 4, t0: 0.42 },
  { line: "L2", from: 0, to: 5, br: 3 }, { line: "L2", from: 5, to: 12, br: 7 },
  { line: "L3", from: 0, to: 5, br: 3 },
  { line: "L4", from: 0, to: 8, br: 5 }, { line: "L4", from: 8, to: 13 },
  { line: "L5", from: 0, to: 4, br: 2 }, { line: "L5", from: 4, to: 13, br: 9 },
  { line: "L6", from: 0, to: 7, br: 4 }, { line: "L6", from: 7, to: 12, br: 10 },
  { line: "L7", from: 0, to: 4, br: 2 }, { line: "L7", from: 4, to: 10, br: 7 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["charity", "moustache", "movembers", "rule", "november", "first", "cleanshaven", "grow", "month", "questions", "answer", "talk", "mens", "health",
  "donate", "report", "2006", "growers", "explain", "twice", "day", "3", "million", "message", "hand", "visible", "ask", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
const DAYS = 7, dayT = (i) => T.walk[0] + 0.35 + i * 0.5; // a day tile (0.36 long) passes the bust every 0.5 s
const W_DX = [-0.07, 0.09], passT = (i, s) => dayT(i) + W_DX[s] / 0.72; // two people per tile (behind / in front of the path): when each passes the bust
export const WALK = { DAYS, dayT, W_DX, passT };
export const SFX = [
  { t: T.coin0[0] + 0.02, type: "toss", gain: 0.02, pan: 0.3 }, { t: T.coin0[1] - 0.02, type: "coinDrop", gain: 0.035, pan: 0.3 }, { t: T.twitch, type: "bloop", gain: 0.03 },
  { t: T.cal[0] + 0.02, type: "pop", gain: 0.03, pan: -0.3 }, { t: T.nov1[0] + 0.03, type: "flip", gain: 0.04, pan: -0.3 },
  { t: T.razorIn[0], type: "slide", dur: 0.3, gain: 0.025, pan: 0.2 }, { t: T.shave[0] + 0.02, type: "zip", dur: 0.5, gain: 0.03 }, { t: T.shave[1] - 0.04, type: "chime", gain: 0.02 },
  { t: T.razorOut[0] + 0.02, type: "slide", dur: 0.3, gain: 0.02, pan: 0.3 },
  ...Array.from({ length: 12 }, (_, i) => ({ t: T.grow[0] + 0.04 + (T.grow[1] - T.grow[0] - 0.2) * Math.pow(i / 11, 1.3), type: "flip", gain: 0.012, pan: -0.3 })),
  { t: T.grow[1] - 0.05, type: "plink", gain: 0.025 }, { t: T.calOut[0], type: "sink", gain: 0.015, pan: -0.3 },
  ...[0, 1, 2, 3].map((i) => ({ t: T.people[0] + i * 0.12, type: "clack", gain: 0.02, pan: [-0.5, 0.5, -0.25, 0.25][i] })),
  ...[0, 1, 2, 3].map((i) => ({ t: T.qs[0] + i * 0.11 + 0.02, type: "pop", gain: 0.022, pan: [-0.5, 0.5, -0.25, 0.25][i] })),
  { t: T.answer[0] + 0.03, type: "glow", gain: 0.03 }, ...T.hearts.map((s, i) => ({ t: s + 0.04, type: "flip", gain: 0.022, pan: [-0.5, 0.5, -0.25, 0.25][i] })),
  ...[0, 1, 2, 3].map((i) => ({ t: T.coins[0] + i * 0.12 + 0.05, type: "toss", gain: 0.012, pan: [-0.5, 0.5, -0.25, 0.25][i] })),
  ...[0, 1, 2, 3].map((i) => ({ t: T.coins[0] + i * 0.12 + 0.5, type: "coinDrop", gain: 0.02, pan: 0.3 })), { t: T.jarGlow + 0.03, type: "shimmer", dur: 0.5, gain: 0.02 },
  { t: T.peopleOut[0], type: "sink", gain: 0.02 }, { t: 13.45, type: "whoosh", dur: 0.9, gain: 0.02 },
  { t: T.chip06 + 0.04, type: "tag", gain: 0.035 }, ...Array.from({ length: 6 }, (_, i) => ({ t: T.tilesIn[0] + i * 0.08, type: "clack", gain: 0.012, pan: -0.5 + i * 0.2 })),
  { t: T.walk[0], type: "roll", dur: T.walk[1] - T.walk[0], gain: 0.012 },
  ...Array.from({ length: DAYS * 2 }, (_, j) => [{ t: passT(j >> 1, j % 2) - 0.33, type: "pop", gain: 0.014, pan: j % 2 ? 0.3 : -0.3 }, { t: passT(j >> 1, j % 2) + 0.04, type: "flip", gain: 0.01, pan: j % 2 ? 0.2 : -0.2 }]).flat(),
  { t: T.labTwice[0] + 0.05, type: "tick", freq: 1760, gain: 0.02 },
  { t: 18.9, type: "whoosh", dur: 1.1, gain: 0.02 }, { t: T.chipCount + 0.04, type: "tag", gain: 0.035 },
  ...Array.from({ length: 10 }, (_, i) => ({ t: T.crowd[0] + 0.1 + i * 0.1, type: "clack", gain: 0.008, pan: -0.6 + (i % 5) * 0.3 })),
  { t: T.wave[0] + 0.02, type: "riser", dur: 1.6, gain: 0.018 }, { t: T.lab3m[0] + 0.05, type: "shimmer", dur: 0.7, gain: 0.022 },
  { t: T.crowdOut[0] + 0.02, type: "sink", gain: 0.02 }, { t: 23.05, type: "whoosh", dur: 0.7, gain: 0.018 },
  { t: T.spot[0] + 0.02, type: "clank", gain: 0.02 }, { t: T.spot[0] + 0.08, type: "glow", gain: 0.03 },
  { t: T.asker[0] + 0.02, type: "clack", gain: 0.02, pan: -0.4 }, { t: T.q2[0] + 0.03, type: "pop", gain: 0.025, pan: -0.4 }, { t: T.heart2[0] + 0.03, type: "flip", gain: 0.025, pan: -0.4 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
