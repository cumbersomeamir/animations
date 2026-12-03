// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/45).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = a sheet of ice water frozen a split second before it
// hits one person, three people waiting in the dark behind + "WHO'S / NEXT?" · hook 0–3.1 · super hook 3.1–7.5 · build 7.5–11.3 ·
// proof 11.3–21.7 · payoff 21.7–26.25 · CTA 26.25–30.
// Camera grammar for this episode: the splash — the frozen moment → impact → pull back to the nominees → in on one nominee (clock and
// choice) → the named tag and the clock → the wall of public videos → the donation columns → crane over the nomination tree.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 3.1 }, { id: "super", t0: 3.1, t1: 7.5 }, { id: "build", t0: 7.5, t1: 11.3 }, { id: "proof", t0: 11.3, t1: 21.7 },
  { id: "payoff", t0: 21.7, t1: 26.25 }, { id: "cta", t0: 26.25, t1: 30 },
];
export const T = {
  // hook: the frozen sheet releases and lands on "bucket"; splash, droplets; they scatter outward on "spread to millions"
  headline: [0, 0.42], fall: [0.42, 1.0], impact: 1.0, scatter: [1.97, 2.9],
  // super hook: pull back to the three waiting people; the hero shakes off on "soaked"; name tags fly to them on "named"; their ?
  // marks light and a bucket appears over each on "who was next"
  shake: 5.49, named: 6.02, whoNext: 6.49, nomBuckets: 6.84,
  // build: in on one nominee: the 24-hour ring starts on "24 hours" (24 HOURS); the bucket pedestal lights on "take the bucket", the
  // jar takes a coin on "donate"
  ring: 8.42, ringEnd: 14.6, choice: 9.3, takeB: 9.85, donate: 10.62, hoursLab: [8.5, 11.2],
  // proof 1: the tag glows on "name … personal"; the ring tightens and brightens on "deadline … urgent" (NAMED + TIMED)
  nameGlow: 11.93, personal: 12.47, deadline: 13.18, urgent: 14.21, namedLab: [12.3, 14.75],
  // proof 2: public video tiles rise into a wall on "public video"; the next names pop under each on "next names"
  vids: [14.85, 15.55], nextNames: [16.81, 17.45],
  // proof 3: the same four weeks, a year apart: the 2013 column on "donations", the 2014 column grows on "34 times" (34×)
  weeks: 18.21, colA: 18.82, colB: [19.73, 20.7], timesLab: [19.73, 21.65],
  // payoff: crane over the nomination tree; it grows on "build the next invitation"; links pulse on "every share"; a tag on "a name",
  // a clock on "a deadline" (BUILT-IN NEXT)
  tree: [22.15, 23.7], share: 23.71, tagT: 24.83, clockT: 25.62, payLab: [22.4, 26.1],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.25, 26.6], tile: [26.38, 26.74], lockup: 27.55,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 10, br: 5, t0: 0.42 },
  { line: "L2", from: 0, to: 6, br: 2 }, { line: "L2", from: 6, to: 11, br: 8 },
  { line: "L3", from: 0, to: 5, br: 3 }, { line: "L3", from: 5, to: 9, br: 8 },
  { line: "L4", from: 0, to: 5, br: 3 }, { line: "L4", from: 5, to: 10, br: 7 },
  { line: "L5", from: 0, to: 8, br: 4 },
  { line: "L6", from: 0, to: 6, br: 3 }, { line: "L6", from: 6, to: 10, br: 8 },
  { line: "L7", from: 0, to: 8, br: 4 }, { line: "L7", from: 8, to: 13, br: 10 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["bucket", "ice", "water", "millions", "2014", "soaked", "named", "next", "24", "hours", "donate", "name", "personal", "deadline", "urgent", "public", "video", "names", "weeks", "34", "times", "invitation", "share", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.fall[0] + 0.05, type: "fallAir", dur: 0.6, gain: 0.03 }, { t: T.impact, type: "pour", dur: 0.9, gain: 0.07 }, { t: T.impact + 0.02, type: "thud", size: 1.2, gain: 0.04 },
  ...[0, 1, 2, 3, 4].map((i) => ({ t: T.impact + 0.12 + i * 0.09, type: "plop", gain: 0.022, pan: -0.4 + i * 0.2 })), { t: T.scatter[0] + 0.05, type: "shimmer", dur: 0.8, gain: 0.03 },
  { t: T.shake + 0.05, type: "puff", gain: 0.03 }, ...[0, 1, 2].map((i) => ({ t: T.named + 0.08 + i * 0.15, type: "card", gain: 0.045, pan: -0.35 + i * 0.35 })),
  ...[0, 1, 2].map((i) => ({ t: T.whoNext + 0.05 + i * 0.1, type: "glow", gain: 0.025, pan: -0.35 + i * 0.35 })), ...[0, 1, 2].map((i) => ({ t: T.nomBuckets + i * 0.1, type: "clank", gain: 0.03, pan: -0.35 + i * 0.35 })),
  { t: T.ring + 0.03, type: "zip", dur: 0.6, gain: 0.03 }, ...[0, 1, 2, 3, 4, 5].map((i) => ({ t: T.ring + 0.6 + i * 0.45, type: "tick", freq: 2200, gain: 0.022 })),
  { t: T.takeB + 0.05, type: "clank", gain: 0.035, pan: -0.3 }, { t: T.donate + 0.12, type: "coinDrop", gain: 0.04, pan: 0.3 },
  { t: T.nameGlow + 0.05, type: "glow", gain: 0.03 }, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ t: T.deadline + 0.1 + i * 0.16, type: "tick", freq: 2600, gain: 0.024 })), { t: T.namedLab[0] + 0.1, type: "tag", gain: 0.04 },
  { t: T.vids[0], type: "whoosh", dur: 0.8, gain: 0.035 }, ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ t: T.nextNames[0] + i * 0.06, type: "plink", gain: 0.018, pan: -0.3 + (i % 3) * 0.3 })),
  { t: T.colA + 0.05, type: "clack", gain: 0.03, pan: -0.2 }, { t: T.colB[0], type: "riser", dur: 0.9, gain: 0.03 }, { t: T.colB[1] - 0.05, type: "thud", size: 1.0, gain: 0.04, pan: 0.2 }, { t: T.timesLab[0] + 0.1, type: "tag", gain: 0.04 },
  { t: T.tree[0], type: "riser", dur: 1.2, gain: 0.028 }, { t: T.share + 0.05, type: "shimmer", dur: 0.6, gain: 0.03 }, { t: T.tagT + 0.05, type: "card", gain: 0.04 }, { t: T.clockT + 0.05, type: "tick", freq: 3000, gain: 0.03 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
