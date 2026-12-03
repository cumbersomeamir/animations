// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/46).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = an ordinary smartphone hanging over an open blender
// jar + "WILL IT / BLEND?" · hook 0–3.3 · super hook 3.3–7.9 · build 7.9–13.3 · proof 13.3–22.6 · payoff 22.6–26.25 · CTA 26.25–30.
// Camera grammar for this episode: the test bench — the phone over the jar → it drops and blends → the procession of odd things →
// pull back to the set (founder, clapperboard, camera) → the first five videos fly out of the lens → six days, views stream in →
// the format loop at the jar (same question, new object, verdict) → crane back to the wall of 120 videos → down to your demo.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 3.3 }, { id: "super", t0: 3.3, t1: 7.9 }, { id: "build", t0: 7.9, t1: 13.3 }, { id: "proof", t0: 13.3, t1: 22.6 },
  { id: "payoff", t0: 22.6, t1: 26.25 }, { id: "cta", t0: 26.25, t1: 30 },
];
export const T = {
  // hook: the phone drops on "blend?"; blades spin, it breaks into shards and grey dust puffs out of the jar; then the odd things
  // (golf ball, marbles, a can) arc in on "tried", "it", "everything"
  headline: [0, 0.42], drop: [0.42, 0.62], blend1: [0.62, 2.0], odd: [1.62, 1.93, 2.22],
  // super hook: pull back to the set; the clapperboard shows 2006 and claps; the founder (generic figure) rises behind the bench on
  // "founder"; the blender runs on "blending"; a rake handle sinks into the jar on "odd things"; the camera's REC light on "camera"
  year: 3.55, clap: 4.62, founder: 4.96, blend2: [5.47, 7.2], rake: [6.25, 7.15], rec: 7.03,
  // build: five video tiles fly out of the lens on "first five videos"; the $50 tag drops on "$50"; six day tiles light up on "six days
  // later"; views stream into the tiles on "six million views" (6M VIEWS)
  tiles: [8.15, 8.9], tag50: 9.38, days: [10.68, 11.4], views: [11.77, 12.9], lab6M: [11.85, 13.25],
  // proof 1: the format loop at the jar: the question card on "each episode", it pulses on "same question" (SAME QUESTION); the carousel
  // turns to a new object on "new object"; it drops on "a verdict" and the dust shows the result on "you can see"
  card: 13.55, sameQ: 14.56, labSame: [14.6, 16.05], newObj: [15.18, 15.7], verdict: 16.17, see: 16.97,
  // proof 2: crane back: the five tiles drop in ahead of the camera and lead it to the wall (render 2: no empty frames on the way), which
  // grows to 120 from "6" over "6 years on: over 120 videos" (inner ring first); it glows on "219 million views" (219M VIEWS)
  wallIn: [17.15, 17.9], wall: [17.6, 20.3], glow219: 20.72, lab219: [20.8, 22.45],
  // payoff: down to the bench: the blender sinks and your product rises on "turn your demo"; a WILL IT …? card drops on "question";
  // people gather on "people"; a loop arrow circles it on "answered again" (REPEATABLE)
  swap: [22.75, 23.45], qCard: 24.06, people: 24.74, loop: [25.32, 26.1], labRep: [24.8, 26.15],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.25, 26.6], tile: [26.38, 26.74], lockup: 27.55,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 8, br: 4, t0: 0.42 },
  { line: "L2", from: 0, to: 4, br: 2 }, { line: "L2", from: 4, to: 10, br: 6 },
  { line: "L3", from: 0, to: 6, br: 4 },
  { line: "L4", from: 0, to: 6, br: 3 },
  { line: "L5", from: 0, to: 4, br: 2 }, { line: "L5", from: 4, to: 11, br: 6 },
  { line: "L6", from: 0, to: 6, br: 3 }, { line: "L6", from: 6, to: 9 },
  { line: "L7", from: 0, to: 6, br: 4 }, { line: "L7", from: 6, to: 10, br: 8 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["blend", "everything", "2006", "founder", "odd", "camera", "five", "videos", "50", "six", "million", "views", "same", "question", "new", "object", "verdict", "see", "6", "120", "219", "demo", "again", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.drop[0] + 0.02, type: "fallAir", dur: 0.3, gain: 0.03 }, { t: T.drop[1], type: "clank", gain: 0.045 }, { t: T.blend1[0] + 0.02, type: "motor", dur: 1.35, gain: 0.05 },
  { t: T.blend1[0] + 0.05, type: "clatter", gain: 0.035 }, { t: T.blend1[0] + 0.55, type: "puff", gain: 0.035 },
  ...T.odd.map((t, i) => ({ t: t + 0.22, type: i === 1 ? "clink" : "clank", gain: 0.03, pan: -0.3 + i * 0.3 })), ...T.odd.map((t) => ({ t: t + 0.3, type: "puff", gain: 0.022 })),
  { t: T.year - 0.05, type: "slide", dur: 0.3, gain: 0.05 }, { t: T.clap + 0.02, type: "snap", gain: 0.05 }, { t: T.founder + 0.05, type: "whoosh", dur: 0.5, gain: 0.025 },
  { t: T.blend2[0] + 0.03, type: "motor", dur: 1.6, gain: 0.04 }, { t: T.rake[0] + 0.1, type: "creak", gain: 0.03 }, { t: T.rec + 0.03, type: "beep", gain: 0.03 },
  ...[0, 1, 2, 3, 4].map((i) => ({ t: T.tiles[0] + i * 0.1 + 0.05, type: "card", gain: 0.035, pan: -0.4 + i * 0.2 })), { t: T.tag50 + 0.1, type: "tag", gain: 0.045 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ t: T.days[0] + i * 0.12, type: "flip", gain: 0.03, pan: -0.35 + i * 0.14 })),
  { t: T.views[0], type: "riser", dur: 1.0, gain: 0.03 }, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ t: T.views[0] + 0.05 + i * 0.1, type: "plink", gain: 0.016, pan: -0.4 + (i % 5) * 0.2 })),
  { t: T.card, type: "whoosh", dur: 0.6, gain: 0.03 }, { t: T.sameQ + 0.05, type: "glow", gain: 0.03 }, { t: T.newObj[0] + 0.02, type: "roll", gain: 0.03 },
  { t: T.verdict + 0.12, type: "clank", gain: 0.035 }, { t: T.verdict + 0.15, type: "motor", dur: 0.9, gain: 0.04 }, { t: T.see + 0.02, type: "puff", gain: 0.035 },
  { t: T.wallIn[0] + 0.15, type: "whoosh", dur: 0.8, gain: 0.03 }, ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ({ t: T.wall[0] + 0.25 + i * 0.15, type: "plink", gain: 0.014, pan: -0.45 + (i % 10) * 0.1 })),
  { t: T.glow219, type: "shimmer", dur: 0.9, gain: 0.035 }, { t: T.lab219[0] + 0.1, type: "tag", gain: 0.04 },
  { t: T.swap[0], type: "sink", gain: 0.035 }, { t: T.swap[0] + 0.35, type: "pop", gain: 0.035 }, { t: T.qCard + 0.12, type: "tag", gain: 0.04 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ t: T.people + i * 0.05, type: "plop", gain: 0.02, pan: -0.5 + i * 0.2 })), { t: T.loop[0], type: "zip", dur: 0.6, gain: 0.03 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
