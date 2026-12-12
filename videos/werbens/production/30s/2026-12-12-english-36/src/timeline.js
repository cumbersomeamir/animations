// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/52).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = two finished pencil sketches of the same (generic,
// illustrated) woman side by side on two easels + "WHICH IS / HER?" · hook 0–2.9 · super hook 2.9–7.9 · build 7.9–14.3 ·
// proof 14.3–24.2 · payoff 24.2–26.8 · CTA 26.8–30.
// Camera grammar for this episode: the sketch studio — close on the two sketches → they rewind to blank paper and the camera pulls
// back to the studio: two easels in front of a curtain → the curtain opens on the woman behind it, a pencil arrives, the curtain
// closes ("he couldn't see") → in on easel 1 as her own description (a bubble over the curtain) is drawn → up over the curtain: she
// meets a stranger briefly; the stranger takes her seat and describes her → in on easel 2 as that sketch is drawn → the two sketches
// hung side by side → crane up as a field of screens lights up (views) → back down: a viewer compares the two → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.9 }, { id: "super", t0: 2.9, t1: 7.9 }, { id: "build", t0: 7.9, t1: 14.3 }, { id: "proof", t0: 14.3, t1: 24.2 },
  { id: "payoff", t0: 24.2, t1: 26.8 }, { id: "cta", t0: 26.8, t1: 30 },
];
export const T = {
  // hook: frame 0 = both finished sketches; number badges pop on "two" and "sketches"; a ≠ sign pops between them on "different?"
  headline: [0, 0.42], badge1: 0.9, badge2: 1.14, neq: [2.14, 2.42],
  // super hook: DOVE · 2013 chip on "Dove's"; the sketches rewind to blank paper and the easels part; the camera pulls back to the
  // studio; the curtain behind the easels opens on "a forensic" (the woman sits behind it); the pencil arrives on "artist" and taps on
  // "drew"; she hops on "women"; the curtain closes on "couldn't see" (UNSEEN)
  badgesOut: [3.05, 3.3], chip13: 3.38, rewind: [3.12, 3.95], part: [3.2, 3.9], curtainOpen: [5.0, 5.5], pencilIn: [5.86, 6.15], pencilTap: 6.37,
  womanHop: 6.62, curtainClose: [7.0, 7.45], labUnseen: [7.07, 7.95],
  // build 1: badge 1 on "Sketch one"; her description bubble rises over the curtain on "each woman"; the pencil draws sketch 1 (HERSELF)
  badge1b: [8.07, 8.35], bub1: [8.97, 9.27], draw1: [9.45, 10.95], labHerself: [9.87, 10.75], bub1Out: [11.0, 11.3],
  // build 2: badge 2 on "two"; up over the curtain: a stranger pops up beside her on "stranger" (A STRANGER); they meet on "met"; a quick
  // clock ring on "briefly"; she steps aside and the stranger takes the seat; the stranger's bubble on "described"; the pencil draws sketch 2
  badge2b: [11.17, 11.45], stranger: [11.97, 12.25], labStranger: [11.97, 13.05], meet: 12.82, clock: [12.85, 13.3], swap: [13.0, 13.3],
  bub2: [13.2, 13.48], draw2: [13.5, 14.8], bub2Out: [14.85, 15.15],
  // proof 1: the two sketches are hung side by side (the easels slide together) on "sketches"; sketch 2 sparkles on "more beautiful"
  // (MORE BEAUTIFUL); it hops on "happier"; the woman steps out in front and a check pops on sketch 2 on "accurate" (MORE ACCURATE)
  hang: [15.1, 15.5], sparkle: [16.2, 16.6], labBeaut: [16.2, 17.7], happy: 17.12, womanFront: [17.75, 18.05], check: [18.39, 18.64], labAcc: [18.11, 19.25],
  // proof 2: crane up; UNILEVER · MAY 2013 chip on "Unilever"; screens pop up round the easels from "reported"; a wave lights them
  // through "114 million views" (114,000,000+); the screens sink for the payoff
  chipMay: 20.65, screens: [21.45, 22.55], wave: [22.2, 23.55], lab114: [22.2, 23.95], count: [22.22, 23.0], screensOut: [23.8, 24.1],
  // payoff: a claim bubble pops on "claim" and bursts on "it"; a viewer pops up in front on "let"; looks from sketch 1 to sketch 2; compare
  // arrows on "compare" (COMPARE)
  claim: [25.01, 25.24], claimOut: [25.3, 25.48], viewer: [25.5, 25.78], look: [25.72, 26.5], arrows: [25.95, 26.2], labCompare: [25.95, 26.72],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.72, 27.02], tile: [26.86, 27.22], lockup: 27.62,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 7, br: 4, t0: 0.42 },
  { line: "L2", from: 0, to: 5, br: 2 }, { line: "L2", from: 5, to: 13, br: 9 },
  { line: "L3", from: 0, to: 6, br: 2 },
  { line: "L4", from: 0, to: 4, br: 2 }, { line: "L4", from: 4, to: 9, br: 7 },
  { line: "L5", from: 0, to: 3 }, { line: "L5", from: 3, to: 10, br: 7 },
  { line: "L6", from: 0, to: 4 }, { line: "L6", from: 4, to: 10, br: 6 },
  { line: "L7", from: 0, to: 4 }, { line: "L7", from: 4, to: 7 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["same", "two", "sketches", "different", "doves", "real", "beauty", "forensic", "artist", "couldnt", "see", "one", "herself",
  "stranger", "briefly", "beautiful", "happier", "accurate", "unilever", "114", "million", "views", "claim", "compare", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.badge1 + 0.02, type: "pop", gain: 0.025, pan: -0.3 }, { t: T.badge2 + 0.02, type: "pop", gain: 0.025, pan: 0.3 }, { t: T.neq[0] + 0.03, type: "tag", gain: 0.03 },
  { t: T.badgesOut[0], type: "sink", gain: 0.012 }, { t: T.rewind[0] + 0.02, type: "rewind", dur: T.rewind[1] - T.rewind[0], gain: 0.03 }, { t: T.chip13 + 0.04, type: "tag", gain: 0.035 },
  { t: T.part[0] + 0.05, type: "slide", dur: 0.5, gain: 0.02 }, { t: 3.95, type: "whoosh", dur: 0.9, gain: 0.018 },
  { t: T.curtainOpen[0], type: "curtain", dur: 0.55, gain: 0.03, pan: 0.3 }, { t: T.pencilIn[0], type: "slide", dur: 0.3, gain: 0.02, pan: -0.3 }, { t: T.pencilTap + 0.02, type: "clack", gain: 0.02, pan: -0.3 },
  { t: T.womanHop, type: "bloop", gain: 0.022 }, { t: T.curtainClose[0], type: "curtain", dur: 0.5, gain: 0.03, pan: -0.2 },
  { t: T.badge1b[0] + 0.02, type: "pop", gain: 0.025, pan: -0.3 }, { t: T.bub1[0] + 0.03, type: "pop", gain: 0.025 }, { t: T.draw1[0], type: "pencil", dur: T.draw1[1] - T.draw1[0], gain: 0.03, pan: -0.25 },
  { t: T.bub1Out[0], type: "sink", gain: 0.012 }, { t: 11.35, type: "whoosh", dur: 0.8, gain: 0.016 },
  { t: T.badge2b[0] + 0.02, type: "pop", gain: 0.025, pan: 0.3 }, { t: T.stranger[0] + 0.02, type: "clack", gain: 0.022, pan: 0.3 }, { t: T.meet + 0.03, type: "bloop", gain: 0.022 },
  { t: T.clock[0] + 0.02, type: "tick", freq: 1760, gain: 0.015 }, { t: T.clock[0] + 0.2, type: "tick", freq: 1760, gain: 0.012 }, { t: T.swap[0], type: "slide", dur: 0.35, gain: 0.015 },
  { t: T.bub2[0] + 0.03, type: "pop", gain: 0.025 }, { t: T.draw2[0], type: "pencil", dur: T.draw2[1] - T.draw2[0], gain: 0.03, pan: 0.25 }, { t: T.bub2Out[0], type: "sink", gain: 0.012 },
  { t: T.hang[0] + 0.02, type: "slide", dur: 0.4, gain: 0.02 }, { t: T.hang[1] - 0.03, type: "clank", gain: 0.015 },
  { t: T.sparkle[0] + 0.03, type: "shimmer", dur: 0.6, gain: 0.022 }, { t: T.happy + 0.03, type: "bloop", gain: 0.018, pan: 0.3 },
  { t: T.womanFront[0] + 0.02, type: "clack", gain: 0.02 }, { t: T.check[0] + 0.02, type: "chime", gain: 0.02, pan: 0.3 },
  { t: 19.3, type: "whoosh", dur: 1.1, gain: 0.02 }, { t: T.chipMay + 0.04, type: "tag", gain: 0.035 },
  ...Array.from({ length: 10 }, (_, i) => ({ t: T.screens[0] + 0.05 + i * 0.1, type: "clack", gain: 0.008, pan: -0.6 + (i % 5) * 0.3 })),
  { t: T.wave[0] + 0.02, type: "riser", dur: 1.4, gain: 0.018 }, { t: T.lab114[0] + 0.05, type: "shimmer", dur: 0.7, gain: 0.022 },
  { t: T.screensOut[0] + 0.02, type: "sink", gain: 0.02 }, { t: 24.15, type: "whoosh", dur: 0.6, gain: 0.016 },
  { t: T.claim[0] + 0.02, type: "pop", gain: 0.03 }, { t: T.claimOut[0] + 0.02, type: "puff", gain: 0.025 },
  { t: T.viewer[0] + 0.02, type: "clack", gain: 0.02 }, { t: T.arrows[0] + 0.03, type: "tag", gain: 0.025 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
