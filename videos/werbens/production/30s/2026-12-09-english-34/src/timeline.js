// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/50).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = two pints of stout on a pub table, their speech bubbles
// clashing over them + "WHO'S / RIGHT?" · hook 0–2.6 · super hook 2.6–7.1 · build 7.1–14.5 · proof 14.5–22.9 · payoff 22.9–26.5 · CTA 26.5–30.
// Camera grammar for this episode: the pub table — the argument between two pints (close) → a thick book drops between them → the two
// birds race over the table → three reference books open blank and topple → crane up over a room of pub tables with a question over
// each; the questions fly into the open book → push in: two twin card boxes feed fact cards into the book; it shuts with a 1955 stamp →
// crane back as copies stack into a tower → back to the two pints: the book opens and the answer card pops up → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.6 }, { id: "super", t0: 2.6, t1: 7.1 }, { id: "build", t0: 7.1, t1: 14.5 }, { id: "proof", t0: 14.5, t1: 22.9 },
  { id: "payoff", t0: 22.9, t1: 26.5 }, { id: "cta", t0: 26.5, t1: 30 },
];
export const T = {
  // hook: frame 0 = the two bubbles pressed together over the pints; they butt on "Why", "brewery", "publish"; on "book" a thick book drops
  // between the glasses (lands 1.66); its cover glows on "records"
  headline: [0, 0.42], bumps: [0.15, 0.6, 1.11], drop: [1.36, 1.66], recGlow: 1.95,
  // super hook: EARLY 1950s chip on "managing director"; the bubbles butt on "argued"; on "Europe's" the bubbles fade and two game birds race
  // in over the table, swapping the lead on "fastest" and "bird" (FASTEST BIRD?)
  chip50: 3.1, bumps2: [3.82, 4.17], bubOut: [4.75, 5.05], birds: [4.85, 7.25], swaps: [5.46, 6.15], labBird: [5.45, 7.05],
  // build 1: three reference books pop up behind on "reference"; each opens on a blank page with a question mark on "book" / "had" /
  // "the"; NO ANSWER on "answer"; they close and topple
  refIn: [7.5, 7.84], refOpen: [7.84, 8.04, 8.17], labNo: [8.25, 9.25], refFall: [8.75, 9.25],
  // build 2: 1954 chip; crane up as pub tables pop in around the hero table; a question bubble over each on "he had a promotion"; the book
  // glows on "idea"; it opens on "book"; the questions fly into it on "settle pub arguments" (PUB ARGUMENTS once they are in)
  chip54: 9.33, tables: [9.55, 10.5], qs: [10.62, 11.3], idea: 11.5, open1: [12.58, 12.92], suck: [12.96, 13.95], labPub: [13.72, 14.55], tablesOut: [14.25, 14.65],
  // proof 1: push in on the open book; two twin card boxes slide in on "twins"; one lights on "Norris", the other on "Ross"; fact cards
  // fly from both into the book through "McWhirter compiled" (FACT-FINDERS); the book shuts on "it"; a 1955 stamp lands on the cover
  idxIn: [15.35, 15.72], idxN: 15.65, idxR: 16.45, cards: [16.62, 17.72], labTw: [15.5, 17.45], close1: [17.78, 18.08], stamp: 18.2, idxOut: [18.05, 18.45],
  // proof 2: BY 1974 chip; crane back as copies drop onto the book and stack into a tower from "1974" through "24 million" (23,950,000);
  // the tower clears as the payoff starts
  chip74: 18.68, tower: [18.95, 21.95], lab24: [21.16, 22.75], towerOut: [22.72, 23.12],
  // payoff: back to the two pints; their bubbles return on "Find" and butt on "argue" / "about"; the book opens on "Publish"; the answer card
  // pops up on "answer" and both bubbles turn to a check mark (THE ANSWER)
  bubIn: [23.15, 23.5], bumps3: [24.4, 24.67], open2: [25.37, 25.7], ans: [25.84, 26.12], calm: [25.9, 26.25], labAns: [25.45, 26.4],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.5, 26.85], tile: [26.62, 26.98], lockup: 27.53,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 5, br: 3, t0: 0.42 }, { line: "L1", from: 5, to: 9 },
  { line: "L2", from: 0, to: 4, br: 2 }, { line: "L2", from: 4, to: 9, br: 6 },
  { line: "L3", from: 0, to: 6, br: 3 },
  { line: "L4", from: 0, to: 7, br: 4 }, { line: "L4", from: 7, to: 13, br: 10 },
  { line: "L5", from: 0, to: 2 }, { line: "L5", from: 2, to: 8, br: 5 },
  { line: "L6", from: 0, to: 4, br: 2 }, { line: "L6", from: 4, to: 9, br: 6 },
  { line: "L7", from: 0, to: 6, br: 3 }, { line: "L7", from: 6, to: 9 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["brewery", "book", "records", "guinnesss", "fastest", "game", "bird", "reference", "answer", "1954", "promotion", "settle", "pub", "arguments", "twins", "norris", "ross", "mcwhirter", "compiled", "1974", "24", "million", "copies", "argue", "publish", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  ...T.bumps.map((s, i) => ({ t: s + 0.06, type: "clink", gain: 0.03, pan: i % 2 ? 0.25 : -0.25 })), { t: T.drop[0] + 0.02, type: "fallAir", dur: 0.3, gain: 0.025 }, { t: T.drop[1] - 0.02, type: "thud", size: 1.2, gain: 0.05 },
  { t: T.drop[1] + 0.02, type: "clink", gain: 0.02, pan: 0.3 }, { t: T.recGlow + 0.04, type: "glow", gain: 0.03 },
  { t: T.chip50 + 0.04, type: "tag", gain: 0.035 }, ...T.bumps2.map((s, i) => ({ t: s + 0.06, type: "clink", gain: 0.028, pan: i ? 0.25 : -0.25 })),
  { t: T.bubOut[0], type: "pop", gain: 0.02, pan: -0.2 }, { t: T.birds[0] + 0.05, type: "whoosh", dur: 0.9, gain: 0.025 }, ...T.swaps.map((s, i) => ({ t: s + 0.05, type: "flap", gain: 0.03, pan: i ? 0.3 : -0.3 })),
  { t: T.birds[1] - 0.6, type: "whoosh", dur: 0.6, gain: 0.02, pan: -0.4 },
  ...[0, 1, 2].map((i) => ({ t: T.refIn[0] + i * 0.08, type: "pop", gain: 0.02, pan: -0.3 + i * 0.3 })), ...T.refOpen.map((s, i) => ({ t: s + 0.04, type: "flap", gain: 0.028, pan: -0.3 + i * 0.3 })),
  ...[0, 1, 2].map((i) => ({ t: T.refFall[0] + 0.12 + i * 0.1, type: "clack", gain: 0.025, pan: -0.3 + i * 0.3 })),
  { t: T.chip54 + 0.04, type: "tag", gain: 0.035 }, { t: 9.25, type: "whoosh", dur: 0.9, gain: 0.02 }, ...Array.from({ length: 10 }, (_, i) => ({ t: T.tables[0] + i * 0.09, type: "clack", gain: 0.012, pan: -0.6 + (i % 5) * 0.3 })),
  ...Array.from({ length: 10 }, (_, i) => ({ t: T.qs[0] + i * 0.06, type: "pop", gain: 0.012, pan: -0.6 + (i % 6) * 0.24 })), { t: T.idea + 0.04, type: "glow", gain: 0.035 },
  { t: T.open1[0] + 0.05, type: "flap", gain: 0.04 }, ...Array.from({ length: 10 }, (_, i) => ({ t: T.suck[0] + 0.1 + i * 0.05, type: "zip", dur: 0.12, gain: 0.008, pan: -0.5 + (i % 5) * 0.25 })), { t: T.suck[1], type: "shimmer", dur: 0.5, gain: 0.02 },
  { t: T.tablesOut[0], type: "sink", gain: 0.02 }, { t: 14.45, type: "whoosh", dur: 0.7, gain: 0.018 },
  { t: T.idxIn[0] + 0.03, type: "slide", dur: 0.35, gain: 0.03 }, { t: T.idxIn[1] - 0.04, type: "hollow", gain: 0.03 }, { t: T.idxN + 0.05, type: "tag", gain: 0.025, pan: -0.35 }, { t: T.idxR + 0.05, type: "tag", gain: 0.025, pan: 0.35 },
  ...Array.from({ length: 8 }, (_, i) => ({ t: T.cards[0] + i * 0.14, type: "card", gain: 0.022, pan: i % 2 ? 0.3 : -0.3 })),
  { t: T.close1[1] - 0.03, type: "thud", size: 0.9, gain: 0.04 }, { t: T.stamp + 0.02, type: "stamp", gain: 0.045 }, { t: T.idxOut[0] + 0.05, type: "slide", dur: 0.35, gain: 0.02 },
  { t: T.chip74 + 0.04, type: "tag", gain: 0.035 }, { t: 18.45, type: "whoosh", dur: 1.0, gain: 0.02 },
  ...Array.from({ length: 23 }, (_, i) => ({ t: T.tower[0] + (T.tower[1] - T.tower[0]) * Math.pow((i + 1) / 23, 0.7) - 0.02, type: "clack", gain: 0.012, pan: -0.4 + (i % 5) * 0.2 })),
  { t: T.lab24[0] + 0.05, type: "shimmer", dur: 0.6, gain: 0.02 }, { t: T.towerOut[0] + 0.03, type: "clatter", gain: 0.025 },
  { t: T.bubIn[0] + 0.02, type: "pop", gain: 0.02, pan: -0.25 }, { t: T.bubIn[0] + 0.1, type: "pop", gain: 0.02, pan: 0.25 }, ...T.bumps3.map((s, i) => ({ t: s + 0.06, type: "clink", gain: 0.028, pan: i ? 0.25 : -0.25 })),
  { t: T.open2[0] + 0.05, type: "flap", gain: 0.04 }, { t: T.ans[0] + 0.03, type: "pop", gain: 0.035 }, { t: T.calm[0] + 0.1, type: "glow", gain: 0.03 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
