// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/56).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = an original 1930s-style tabletop radio on a sideboard,
// its grille glowing, a white soap bar with bubbles rising + "SOAP / OPERA?" · hook 0–2.75 · super hook 2.75–10.3 · build 10.3–14.3 ·
// proof 14.3–21.4 · payoff 21.4–26.5 · CTA 26.5–30.
// Camera grammar for this episode: the set — one radio on one sideboard; the set itself changes (radio → TV in the hook, back to the
// radio for "the 1930s", radio → TV again in 1952) and everything else arrives round it: the sponsors' soap bars and coins (left), a
// show card on an easel (right), a weekday strip (front), the listeners (front corners). The camera stays on the set and moves only
// along the sideboard and in or out: frame 0 → pull back (TV) → back to the radio for the 1930s → truck right to the show card
// (OXYDOL'S OWN / MA PERKINS) → push in on the dial (an episode, the soap named over and over) → pull back to the listeners (TO BE
// CONTINUED, back each day) → the card flips to P&G'S / GUIDING LIGHT, 1937 → 2009 (the radio becomes a TV in 1952) → wide for the
// payoff (the soap stamps down on the set: SOAP OPERA; COME BACK; SIGN IT) → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.75 }, { id: "super", t0: 2.75, t1: 10.3 }, { id: "build", t0: 10.3, t1: 14.3 }, { id: "proof", t0: 14.3, t1: 21.4 },
  { id: "payoff", t0: 21.4, t1: 26.5 }, { id: "cta", t0: 26.5, t1: 30 },
];
export const T = {
  // hook: frame 0 = the radio with the soap bar (bubbles already rising); the camera pulls back; the radio turns into a TV on "TV"
  // and a drama (two figures, a heart) comes on the screen on "drama"; the soap bar hops onto the set on "soap"; "?" on "opera"
  headline: [0, 0.42], morph1: [0.74, 1.04], drama: 1.09, soapHop: [1.88, 2.2], qmark: [2.2, 2.45], qOut: [2.7, 2.9],
  // super hook 1: back to the radio on "the 1930s" (rewind) + 1930s chip; three soap bars slide in on "soap makers"; coins fly from
  // them into the radio on "paid"; the weekday strip lights M→F on "daily"; the grille pulses and rings come out on "radio dramas"
  morph2: [3.16, 3.46], chip1930: [3.31, 7.0], makers: [4.22, 4.75], paid: [5.13, 5.75], daily: [5.88, 6.3], rings: [6.03, 7.1],
  // super hook 2: truck right; the show card rises on its easel on "called"; the sponsor line OXYDOL'S OWN pops on "Oxydol's"; MA
  // PERKINS pops on "Ma" with a generic pawn; 1933–1960 chip
  cardUp: [7.82, 8.18], sponsor1: 8.27, chip1933: [8.3, 10.3], title1: 9.77, ma: [9.8, 10.1],
  // build: push in on the dial; an episode ring appears on "Each" and sweeps from "episode"; a bubble carrying the soap leaves the
  // grille for every time the soap is named — the count climbs to 24 and holds as "24+ TIMES" from "dozen"
  ring: [10.58, 11.05, 13.95], names: [11.1, 13.3], labCount: [11.1, 14.3], dozen: 13.34,
  // proof 1: pull back; TO BE CONTINUED… ribbon slides across on "never ended"; four listeners pop up on "listeners", slip out on
  // "came" and come back on "back"; the weekday strip lights again one day at a time on "each day" (a hop per day)
  ribbon: [14.98, 15.35, 17.5], listeners: [15.92, 16.22], leave: [16.27, 16.5], comeBack: [16.62, 16.9], days: [16.92, 17.45],
  // proof 2: the card flips to P&G'S on "P&G's"; GUIDING LIGHT pops on "Guiding"; the year chip counts 1937 → 2009 from "ran"; the
  // radio becomes a TV when the count passes 1952; 72 YEARS on "72"
  cardFlip: [17.8, 18.16], title2: 18.85, chipYear: [18.85, 21.45], count: [19.71, 20.75], morph3: [19.86, 20.16], lab72: [20.42, 21.4],
  // payoff: wide; the soap bar lifts and stamps down on the set on "stuck" (bubbles burst); SOAP OPERA on "soap opera"; the drama on
  // the screen beats on "story"; the listeners hop towards the set on "come back" (COME BACK); the sponsor line on the card and the
  // soap bar glow on "sign" (SIGN IT)
  payCrane: [21.3, 22.3], stuck: [21.82, 22.05], labSoap: [22.54, 23.6], story: 24.54, labBack: [24.93, 25.85], labSign: [25.96, 26.5],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.55, 26.85], tile: [26.7, 27.05], lockup: 27.5,
};
// the year chip: Guiding Light on radio from 1937, on TV from 1952, last episode 2009 (Wikipedia "Guiding Light")
export const YEARS = [1937, 1952, 2009];
// soap names per episode (story number: "at least two dozen times", St. James Encyclopedia of Popular Culture on Ma Perkins)
export const NAMES = 24;
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 5, t0: 0.42 }, { line: "L1", from: 5, to: 9 },
  { line: "L2", from: 0, to: 3 }, { line: "L2", from: 3, to: 10, br: 7 },
  { line: "L3", from: 0, to: 4 }, { line: "L3", from: 4, to: 8, br: 6 },
  { line: "L4", from: 0, to: 6, br: 3 }, { line: "L4", from: 6, to: 11 },
  { line: "L5", from: 0, to: 4 }, { line: "L5", from: 4, to: 10, br: 8 },
  { line: "L6", from: 0, to: 3 }, { line: "L6", from: 3, to: 7 },
  { line: "L7", from: 0, to: 3 }, { line: "L7", from: 3, to: 5 },
  { line: "L8", from: 0, to: 4 }, { line: "L8", from: 4, to: 8 }, { line: "L8", from: 8, to: 11 },
  { line: "L9", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["soap", "opera", "paid", "daily", "oxydols", "dozen", "ended", "back", "pgs", "72", "stuck", "story", "sign", "werbens", "sell"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
const NAME_T = Array.from({ length: NAMES }, (_, i) => T.names[0] + (T.names[1] - T.names[0]) * Math.pow(i / (NAMES - 1), 0.92));
export const NAME_TIMES = NAME_T;
export const SFX = [
  ...Array.from({ length: 5 }, (_, i) => ({ t: 0.3 + 0.38 * i, type: "bubble", gain: 0.006, pan: -0.3 + 0.15 * i, f: 1100 + 90 * i })),
  { t: T.morph1[0], type: "zip", dur: 0.3, gain: 0.012 }, { t: T.morph1[1] - 0.05, type: "tick", freq: 1760, gain: 0.016 }, { t: T.drama + 0.05, type: "glow", gain: 0.012 },
  { t: T.soapHop[0] + 0.02, type: "toss", gain: 0.01 }, { t: T.soapHop[1] - 0.02, type: "plop", gain: 0.022 }, { t: T.qmark[0] + 0.04, type: "bloop", gain: 0.018 },
  { t: T.morph2[0], type: "rewind", dur: 0.42, gain: 0.02 }, { t: T.morph2[1] - 0.04, type: "settle", gain: 0.024 }, { t: T.chip1930[0] + 0.05, type: "tag", gain: 0.03 },
  { t: T.makers[0], type: "slide", dur: 0.45, gain: 0.06 }, ...[0, 1, 2].map((i) => ({ t: T.makers[0] + 0.12 * i + 0.28, type: "clack", gain: 0.012, pan: -0.5 + 0.1 * i })),
  ...[0, 1, 2].map((i) => ({ t: T.paid[0] + 0.12 * i + 0.36, type: "clink", gain: 0.011, pan: -0.25 + 0.1 * i })),
  ...[0, 1, 2, 3, 4].map((i) => ({ t: T.daily[0] + 0.08 * i + 0.02, type: "tick", freq: [1568, 1760, 1976, 2093, 2349][i], gain: 0.008, pan: -0.3 + 0.15 * i })),
  { t: T.rings[0] + 0.12, type: "tune", dur: 0.75, gain: 0.012 },
  { t: 7.05, type: "whoosh", dur: 0.7, gain: 0.01 }, { t: T.cardUp[0], type: "card", gain: 0.03 }, { t: T.cardUp[1] - 0.04, type: "settle", gain: 0.02 },
  { t: T.sponsor1 + 0.04, type: "tag", gain: 0.03 }, { t: T.chip1933[0] + 0.06, type: "tag", gain: 0.02 }, { t: T.title1 + 0.04, type: "stamp", gain: 0.022 }, { t: T.ma[0] + 0.05, type: "pop", gain: 0.016, pan: 0.3 },
  { t: T.ring[0] + 0.03, type: "tick", freq: 1319, gain: 0.014 },
  ...NAME_T.map((t, i) => ({ t: t + 0.02, type: "bubble", gain: 0.0045 + 0.00012 * i, pan: (i % 2 ? 0.25 : -0.25), f: 1000 + 40 * (i % 7) })),
  { t: T.dozen + 0.08, type: "chime", gain: 0.012 },
  { t: 14.0, type: "whoosh", dur: 0.8, gain: 0.01 }, { t: T.ribbon[0], type: "peel", dur: 0.4, gain: 0.014 },
  ...[0, 1, 2, 3].map((i) => ({ t: T.listeners[0] + 0.06 * i + 0.03, type: "pop", gain: 0.012, pan: [-0.5, -0.25, 0.25, 0.5][i] })),
  { t: T.leave[0], type: "whoosh", dur: 0.3, gain: 0.008 }, ...[0, 1, 2, 3].map((i) => ({ t: T.comeBack[0] + 0.05 * i + 0.2, type: "step", gain: 0.012, pan: [-0.5, -0.25, 0.25, 0.5][i] })),
  ...[0, 1, 2, 3, 4].map((i) => ({ t: T.days[0] + 0.11 * i + 0.02, type: "tick", freq: [1568, 1760, 1976, 2093, 2349][i], gain: 0.008, pan: -0.3 + 0.15 * i })),
  { t: 17.55, type: "whoosh", dur: 0.6, gain: 0.008 }, { t: T.cardFlip[0], type: "flip", gain: 0.022 }, { t: T.title2 + 0.04, type: "stamp", gain: 0.022 },
  { t: T.chipYear[0] + 0.05, type: "tag", gain: 0.02 }, { t: T.count[0], type: "riser", dur: T.count[1] - T.count[0], gain: 0.014 },
  { t: T.morph3[0], type: "zip", dur: 0.3, gain: 0.012 }, { t: T.morph3[1] - 0.05, type: "shimmer", dur: 0.5, gain: 0.012 }, { t: T.lab72[0] + 0.05, type: "chime", gain: 0.012 },
  { t: 21.3, type: "whoosh", dur: 1.0, gain: 0.012 }, { t: T.stuck[0], type: "toss", gain: 0.01 }, { t: T.stuck[1] - 0.01, type: "stamp", gain: 0.03 },
  ...Array.from({ length: 6 }, (_, i) => ({ t: T.stuck[1] + 0.06 + 0.09 * i, type: "bubble", gain: 0.006, pan: -0.4 + 0.16 * i, f: 1200 + 70 * i })),
  { t: T.labSoap[0] + 0.05, type: "shimmer", dur: 0.6, gain: 0.012 }, { t: T.story + 0.05, type: "glow", gain: 0.012 },
  ...[0, 1, 2, 3].map((i) => ({ t: T.labBack[0] + 0.05 * i + 0.12, type: "step", gain: 0.012, pan: [-0.5, -0.25, 0.25, 0.5][i] })),
  { t: T.labSign[0] + 0.04, type: "glow", gain: 0.016 }, { t: T.labSign[0] + 0.08, type: "shimmer", dur: 0.5, gain: 0.012 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
