// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/48).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = a raw-data sheet with one card cut out of it +
// "WHO POSTS / RAW DATA?" · hook 0–4.0 · super hook 4.0–7.6 · build 7.6–14.6 · proof 14.6–21.9 · payoff 21.9–26.2 · CTA 26.2–30.
// Camera grammar for this episode: the card table — the data sheet and its cut-out card (frontal) → the sheet deals a fan of cards →
// a phone rises and the cards fly into the app as stories → each story pops back out as its own card → crane up over towers of pre-made
// cards → close on one card: mood orbs merge into a colour aura → it flips into a trading card → a report splits into cards → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 4.0 }, { id: "super", t0: 4.0, t1: 7.6 }, { id: "build", t0: 7.6, t1: 14.6 }, { id: "proof", t0: 14.6, t1: 21.9 },
  { id: "payoff", t0: 21.9, t1: 26.2 }, { id: "cta", t0: 26.2, t1: 30 },
];
export const T = {
  // hook: frame 0 = the raw-data sheet with one card cut out of it; the card comes forward; it glows on "Spotify Wrapped"; on "turns it
  // into cards" four more cards are dealt out of the sheet into a fan (complete on "cards"); the sheet sinks
  headline: [0, 0.42], lift: [0.42, 1.4], glow: 1.55, deal: [2.5, 3.12], sheetOut: [3.35, 4.0], fanUp: [3.45, 4.15],
  // super hook: a phone rises on "In"; a 2019 chip on "2019"; the cards fly into the app on "moved into the app"; the story bar on "stories"
  phoneIn: [4.05, 4.6], chip19: 4.36, intoApp: [5.6, 6.5], bar: 6.8,
  // build 1: each story pops out of the phone as its own card ("story", "its", "shareable", "card"); share badges pulse on "shareable"
  // and "card" (1 STORY, 1 CARD)
  pops: [7.9, 8.38, 8.63, 9.33], share: 8.63, labStory: [8.0, 10.25],
  // build 2: crane up; towers of pre-made cards rise behind the phone from "pre-made" to "million"; mini cards stream into them (535 MILLION)
  towers: [11.15, 13.4], stream: [11.2, 14.05], lab535: [12.1, 14.45], towersOut: [14.25, 14.75],
  // proof 1: one card rises ("In 2021"); a 2021 chip; six mood orbs on "your top"; two grow on "two moods"; they fly in on "became"; the face
  // blooms into a two-colour aura on "color aura" (TOP 2 MOODS)
  heroIn: [14.55, 15.1], chip21: 15.08, orbs: 16.25, two: 16.72, merge: [17.25, 17.62], bloom: [17.68, 18.25], labMood: [16.45, 18.7],
  // proof 2: a 2026 chip on "this year"; the card flips into a trading card on "top artists"; two more trading cards fan out on "trading
  // cards"; a holo sheen
  chip26: 19.15, flip: [19.75, 20.25], fanT: [20.85, 21.3], sheen: [21.2, 21.85],
  // payoff: the trading cards clear on "Don't"; a thick report drops on "report"; on "Give each fact its own card" its pages peel off one
  // by one and turn into cards with share badges (1 FACT, 1 CARD)
  tradeOut: [21.95, 22.4], report: 23.3, peel: [24.15, 24.4, 24.62, 24.88], fanDone: 25.19, labPro: [24.3, 26.05], reportOut: [25.25, 25.75],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.2, 26.55], tile: [26.33, 26.69], lockup: 27.55,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 4, br: 2, t0: 0.42 }, { line: "L1", from: 4, to: 10, br: 6 },
  { line: "L2", from: 0, to: 9, br: 4 },
  { line: "L3", from: 0, to: 7, br: 3 },
  { line: "L4", from: 0, to: 6, br: 3 },
  { line: "L5", from: 0, to: 10, br: 5 },
  { line: "L6", from: 0, to: 9, br: 5 },
  { line: "L7", from: 0, to: 5, br: 3 }, { line: "L7", from: 5, to: 11, br: 8 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["raw", "data", "wrapped", "cards", "2019", "app", "stories", "shareable", "card", "535", "million", "2021", "two", "moods", "aura", "year", "trading", "report", "fact", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.lift[0] + 0.05, type: "slide", dur: 0.5, gain: 0.03 }, { t: T.glow + 0.02, type: "glow", gain: 0.035 },
  ...[0, 1, 2, 3].map((i) => ({ t: T.deal[0] + 0.04 + i * 0.13, type: "card", gain: 0.04, pan: -0.45 + i * 0.3 })), { t: T.sheetOut[0], type: "sink", gain: 0.03 },
  { t: T.phoneIn[0] + 0.05, type: "whoosh", dur: 0.5, gain: 0.025 }, { t: T.chip19 + 0.04, type: "tag", gain: 0.04 },
  ...[0, 1, 2, 3, 4].map((i) => ({ t: T.intoApp[0] + 0.12 + i * 0.15, type: "pop", gain: 0.022, pan: -0.4 + i * 0.2 })), { t: T.bar + 0.03, type: "tick", freq: 2100, gain: 0.03 },
  ...T.pops.map((p, i) => ({ t: p + 0.03, type: "card", gain: 0.04, pan: i % 2 ? 0.35 : -0.35 })), { t: T.share + 0.05, type: "glow", gain: 0.03 }, { t: T.pops[3] + 0.12, type: "shimmer", dur: 0.6, gain: 0.025 },
  { t: 10.35, type: "whoosh", dur: 0.9, gain: 0.025 }, ...Array.from({ length: 9 }, (_, i) => ({ t: T.towers[0] + i * 0.25, type: "clack", gain: 0.02, pan: -0.6 + i * 0.15 })),
  ...Array.from({ length: 10 }, (_, i) => ({ t: T.stream[0] + 0.2 + i * 0.27, type: "tick", freq: 1700 + (i % 4) * 160, gain: 0.012, pan: (i % 2 ? 0.3 : -0.3) })),
  { t: T.towersOut[0], type: "sink", gain: 0.03 }, { t: T.heroIn[0] + 0.05, type: "whoosh", dur: 0.5, gain: 0.025 }, { t: T.chip21 + 0.04, type: "tag", gain: 0.04 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ t: T.orbs + i * 0.05, type: "pop", gain: 0.018, pan: -0.5 + i * 0.2 })), { t: T.two + 0.03, type: "glow", gain: 0.035 },
  { t: T.merge[0] + 0.05, type: "whoosh", dur: 0.4, gain: 0.025 }, { t: T.bloom[0], type: "shimmer", dur: 0.9, gain: 0.035 },
  { t: T.chip26 + 0.04, type: "tag", gain: 0.04 }, { t: T.flip[0] + 0.05, type: "flip", gain: 0.04 }, ...[0, 1].map((i) => ({ t: T.fanT[0] + 0.05 + i * 0.12, type: "card", gain: 0.035, pan: i ? 0.4 : -0.4 })), { t: T.sheen[0] + 0.1, type: "shimmer", dur: 0.6, gain: 0.025 },
  { t: T.tradeOut[0], type: "slide", dur: 0.35, gain: 0.03 }, { t: T.report - 0.25, type: "fallAir", dur: 0.25, gain: 0.025 }, { t: T.report, type: "thud", size: 1.4, gain: 0.05 },
  ...T.peel.map((p, i) => ({ t: p + 0.03, type: "peel", dur: 0.3, gain: 0.03, pan: -0.45 + i * 0.3 })), { t: T.fanDone + 0.05, type: "glow", gain: 0.03 }, { t: T.reportOut[0], type: "sink", gain: 0.025 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
