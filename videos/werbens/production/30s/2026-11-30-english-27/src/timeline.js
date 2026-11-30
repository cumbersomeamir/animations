// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/43).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = a comment card, an arrow and a reply video tile on a
// plinth + "THE AD / REPLIED?" · hook 0–2.25 · super hook 2.25–6.6 · build 6.6–11.5 · proof 11.5–21.9 · payoff 21.9–26.2 · CTA 26.2–30.
// Camera grammar for this episode: follow one comment — hero pair → reveal the reply studio → rewind into the comment wall → follow
// the picked comment to the writers' desk, the teleprompter and the stage → the stopwatch and the reply's flight back → the wall and
// its crowd → the wall of posted replies → a high overview of the loop.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.25 }, { id: "super", t0: 2.25, t1: 6.6 }, { id: "build", t0: 6.6, t1: 11.5 }, { id: "proof", t0: 11.5, t1: 21.9 },
  { id: "payoff", t0: 21.9, t1: 26.2 }, { id: "cta", t0: 26.2, t1: 30 },
];
export const T = {
  // frame 0: hero comment card + reply tile; the arrow draws on "answered", the card bounces on "comment"
  headline: [0, 0.42], arrow: [0.89, 1.35], comment: 1.4,
  // super hook: pull back to reveal the studio; the card's avatar and the tile's badge glow together on "personal"; the tile's play
  // icon pulses on "video"; then a rewind: the card flies into the comment wall, the tile back into the camera lens
  reveal: [2.4, 5.2], personal: 4.58, video: 4.89, rewind: [5.75, 6.5],
  // build: the card is picked on "picked", flies to the writers' desk; screens light and a script card rises on "wrote answers"; the
  // card returns to the wall, the script flies into the teleprompter; spotlight on "star"; the host reads, REC on "camera"
  pick: 7.13, toDesk: [7.36, 8.0], write: [8.05, 8.6], cardBack: [8.6, 9.15], toPrompter: [9.0, 9.55], star: 9.62, read: [10.05, 11.1], rec: 10.65,
  // proof 1: a 20-minute stopwatch; the hand reaches 10 on "10" and 15 on "15" (the 10–15 band fills); the reply tile pops out of the
  // lens on "start" and lands on the commenter's card on "finish" (10–15 MIN)
  watch: 11.4, w10: 12.09, w15: 12.51, timerLab: [12.2, 14.25], tileOut: 13.39, tileDock: [13.71, 14.25],
  // proof 2: star-badge cards glow on "Big names"; their replies arrive first on "came first"; the word spreads through a crowd of
  // avatar dots on "spread the word"; new comment cards rise into the wall on "invite comments" (BIG NAMES FIRST)
  big: 14.48, bigDock: [14.96, 15.7], bigLab: [14.9, 17.75], spread: [16.19, 17.15], invite: [17.34, 17.97],
  // proof 3: the wall of posted replies fills to 186 from "186"; day markers light on "two" and half of the third on "half"
  // (186 REPLIES)
  fill: [18.85, 21.35], day1: 20.71, day2: 20.85, dayHalf: 21.16, countLab: [19.94, 21.9],
  // payoff: high overview; the loop path draws on "Answer"; the posted wall glows and the crowd turns to it on "public"; on "every
  // reply invites more" replies run the loop and new comments rise (REPLY IN PUBLIC)
  loop: [22.18, 23.0], publicT: 23.38, run: [24.11, 25.6], more: [24.76, 25.45], payLab: [23.38, 25.75],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.25, 26.6], tile: [26.38, 26.74], lockup: 27.55,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 7, br: 4, t0: 0.42 },
  { line: "L2", from: 0, to: 9, br: 5 },
  { line: "L3", from: 0, to: 5, br: 3 }, { line: "L3", from: 5, to: 13, br: 9 },
  { line: "L4", from: 0, to: 9, br: 6 },
  { line: "L5", from: 0, to: 4, br: 2 }, { line: "L5", from: 4, to: 11, br: 8 },
  { line: "L6", from: 0, to: 10, br: 4 },
  { line: "L7", from: 0, to: 9, br: 4 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["ad", "comment", "2010", "personal", "replies", "writers", "answers", "camera", "10", "15", "minutes", "big", "names", "spread", "invite", "comments", "186", "half", "days", "fast", "public", "reply", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.arrow[0] + 0.05, type: "zip", dur: 0.45, gain: 0.03 }, { t: T.comment + 0.08, type: "card", gain: 0.05 },
  { t: T.reveal[0] + 0.2, type: "whoosh", dur: 1.0, gain: 0.03 }, { t: T.reveal[0] + 0.75, type: "pop", gain: 0.035, pan: 0.1 }, { t: T.reveal[0] + 0.3, type: "slide", dur: 0.7, gain: 0.05, pan: -0.3 }, { t: T.reveal[0] + 0.5, type: "slide", dur: 0.7, gain: 0.04, pan: 0.3 }, { t: T.personal + 0.1, type: "glow", gain: 0.04 }, { t: T.video + 0.12, type: "bloop", gain: 0.04 },
  { t: T.rewind[0], type: "whoosh", dur: 0.7, gain: 0.04, pan: -0.2 }, { t: T.rewind[1] - 0.05, type: "clack", gain: 0.035, pan: -0.3 },
  { t: T.pick + 0.05, type: "tag", gain: 0.045, pan: -0.3 }, { t: T.toDesk[1], type: "card", gain: 0.045, pan: -0.3 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ t: T.write[0] + 0.06 + i * 0.09, type: "tick", freq: 3200 + (i % 3) * 240, gain: 0.02, pan: -0.3 + (i % 3) * 0.1 })),
  { t: T.toPrompter[0] + 0.05, type: "toss", gain: 0.035, pan: 0.1 }, { t: T.star + 0.04, type: "shimmer", dur: 0.6, gain: 0.04 }, { t: T.rec + 0.08, type: "beep", gain: 0.035, pan: 0.2 },
  { t: T.watch, type: "pop", gain: 0.04, pan: 0.3 }, ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ t: 11.62 + i * 0.13, type: "tick", freq: 2200, gain: 0.028, pan: 0.3 })), { t: T.w15 + 0.05, type: "plink", gain: 0.04, pan: 0.3 },
  { t: T.tileOut + 0.04, type: "shutter", gain: 0.045, pan: 0.2 }, { t: T.tileDock[1] - 0.05, type: "clack", gain: 0.04, pan: -0.2 },
  { t: T.big + 0.1, type: "chime", gain: 0.035, pan: -0.2 }, { t: T.bigDock[0] + 0.45, type: "clack", gain: 0.035, pan: -0.25 }, { t: T.bigDock[1] - 0.05, type: "clack", gain: 0.035, pan: -0.15 },
  { t: T.spread[0] + 0.05, type: "riser", dur: 0.9, gain: 0.03 }, ...[0, 1].map((i) => ({ t: T.invite[0] + 0.1 + i * 0.22, type: "pop", gain: 0.035, pan: -0.3 })),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ t: T.fill[0] + 2.5 * Math.sqrt(i / 8) + 0.02, type: "plink", gain: 0.022, pan: 0.15 + (i % 3) * 0.08 })),
  { t: T.day1 + 0.05, type: "glow", gain: 0.03 }, { t: T.dayHalf + 0.05, type: "glow", gain: 0.03 },
  { t: T.loop[0] + 0.05, type: "zip", dur: 0.8, gain: 0.03 }, { t: T.publicT + 0.05, type: "shimmer", dur: 0.7, gain: 0.04 }, { t: T.payLab[0] + 0.15, type: "tag", gain: 0.04 },
  ...[0, 1, 2].map((i) => ({ t: T.more[0] + 0.05 + i * 0.2, type: "pop", gain: 0.03, pan: -0.25 + i * 0.1 })),
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
