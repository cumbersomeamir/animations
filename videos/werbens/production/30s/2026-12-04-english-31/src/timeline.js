// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/47).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = one jacket on a hanger + "DON'T BUY / THIS?" ·
// hook 0–3.5 · super hook 3.5–7.0 · build 7.0–13.4 · proof 13.4–22.1 · payoff 22.1–26.25 · CTA 26.25–30.
// Camera grammar for this episode: the press — the jacket on its hanger → laid on a newspaper page and the headline printed over it
// (top-down) → pull back over the newspaper stack in a Black Friday storm of sale tags → back to eye level: the jacket and a water
// tank → it hangs from a balance against its waste → close on a rip being repaired → the rack thins to one → your product gets a
// repair tag → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 3.5 }, { id: "super", t0: 3.5, t1: 7.0 }, { id: "build", t0: 7.0, t1: 13.4 }, { id: "proof", t0: 13.4, t1: 22.1 },
  { id: "payoff", t0: 22.1, t1: 26.25 }, { id: "cta", t0: 26.25, t1: 30 },
];
export const T = {
  // hook: frame 0 = the jacket lying on a newspaper page (candidate B); the camera rises to top-down while the jacket hops and lands on
  // "jacket"; on "printed" the headline DON'T / BUY / THIS / JACKET is stamped onto the page word by word
  headline: [0, 0.42], fall: [0.42, 0.85], page: [0.3, 0.8], print: [2.43, 2.95],
  // super hook: pull back — the page is the top sheet of a newspaper stack; Black Friday sale tags storm past ("Black Friday");
  // a date ribbon NOV 25 · 2011 pops on "2011"; the stack settles on "The New York Times"
  storm: [3.85, 5.3], date: 4.8, times: 5.72,
  // build: the jacket rises back onto its hanger ("Making it"); a water tank fills on "135 liters" (135 LITERS); the tank slides away;
  // a balance beam takes the hanger; scraps fall into its basket on "two-thirds" and the beam settles: jacket 1, waste 2/3 (2/3 ITS WEIGHT)
  rise: [6.9, 7.6], fill: [7.92, 9.95], lab135: [8.0, 10.55], tankOut: [10.6, 11.0], beamIn: [10.85, 11.3], scraps: [11.76, 12.75], lab23: [11.85, 13.3],
  // proof 1: the pledge — four tiles REDUCE / REPAIR / REUSE / RECYCLE on "pledge"; a rip opens on the jacket; REPAIR lifts on "repair";
  // a needle stitches the rip ("repair your gear"); a patch presses on "fix"; it seals on "broken"
  beamOut: [13.3, 13.7], tiles: 13.96, rip: 14.48, repair: 14.88, tilesOut: [15.12, 15.42], stitch: [14.95, 15.95], patch: 16.15, seal: 16.75,
  // proof 2: a Black Friday price tag pops on "listed"; its "$" is struck on "no price"; its "% OFF" sticker drops on "no discount"
  // (NO DISCOUNT); it flips away; a rack of copies appears on "It asked" and thins to one on "buy less"; a lifespan bar grows on "keep it longer"
  chart: 18.0, strike: 18.37, drop: 18.8, labNo: [19.0, 20.15], chartOut: [19.85, 20.15], rack: [19.95, 20.45], less: [20.68, 21.2], longer: [21.34, 22.0],
  // payoff: your product takes the jacket's place ("your product lasts"); a repair tag swings on at "promise the repair"
  // (PROMISE THE REPAIR); a small SALE receipt on "not just the sale"
  swap: [22.4, 22.95], repTag: 23.72, labPro: [23.8, 25.95], receipt: [24.96, 25.5],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.2, 26.55], tile: [26.33, 26.69], lockup: 27.55,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 4, br: 2, t0: 0.42 }, { line: "L1", from: 4, to: 8, br: 6 },
  { line: "L2", from: 0, to: 8, br: 3 },
  { line: "L3", from: 0, to: 7, br: 3 },
  { line: "L4", from: 0, to: 8, br: 4 },
  { line: "L5", from: 0, to: 8, br: 4 }, { line: "L5", from: 8, to: 12, br: 10 },
  { line: "L6", from: 0, to: 6, br: 2 }, { line: "L6", from: 6, to: 13, br: 10 },
  { line: "L7", from: 0, to: 7, br: 4 }, { line: "L7", from: 7, to: 11, br: 9 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["jacket", "printed", "black", "friday", "2011", "times", "135", "water", "twothirds", "waste", "pledge", "repair", "fix", "broken", "no", "price", "discount", "less", "longer", "lasts", "promise", "sale", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.fall[0] + 0.03, type: "whoosh", dur: 0.9, gain: 0.025 }, { t: T.fall[0] + 0.12, type: "fallAir", dur: 0.3, gain: 0.025 }, { t: T.fall[1], type: "flap", gain: 0.045 },
  ...[0, 1, 2, 3].map((i) => ({ t: T.print[0] + i * 0.13, type: "stamp", gain: 0.05, pan: -0.3 + i * 0.2 })),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ t: T.storm[0] + 0.05 + i * 0.16, type: "flap", gain: 0.02, pan: -0.6 + (i % 4) * 0.4 })), { t: T.storm[0], type: "whoosh", dur: 0.9, gain: 0.03 },
  { t: T.date + 0.05, type: "tag", gain: 0.04 }, { t: T.times + 0.1, type: "thud", size: 1.3, gain: 0.035 },
  { t: T.rise[0], type: "whoosh", dur: 0.6, gain: 0.025 }, { t: T.fill[0] + 0.02, type: "pour", dur: 1.9, gain: 0.04 }, { t: T.fill[1] - 0.1, type: "bloop", gain: 0.03 },
  { t: T.tankOut[0], type: "slide", dur: 0.35, gain: 0.035 }, { t: T.beamIn[0] + 0.25, type: "clank", gain: 0.035 },
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ t: T.scraps[0] + 0.05 + i * 0.1, type: "plop", gain: 0.018, pan: 0.2 + (i % 3) * 0.1 })), { t: T.scraps[1] + 0.05, type: "creak", dur: 0.6, gain: 0.03 },
  { t: T.beamOut[0], type: "slide", dur: 0.35, gain: 0.03 }, ...[0, 1, 2, 3].map((i) => ({ t: T.tiles + 0.05 + i * 0.08, type: "card", gain: 0.03, pan: 0.2 + i * 0.05 })),
  { t: T.rip + 0.02, type: "slice", dur: 0.22, gain: 0.04 }, { t: T.repair + 0.05, type: "glow", gain: 0.03 }, ...[0, 1, 2, 3, 4, 5].map((i) => ({ t: T.stitch[0] + 0.08 + i * 0.16, type: "tick", freq: 1900 + i * 110, gain: 0.022 })),
  { t: T.patch + 0.03, type: "squash", gain: 0.04 }, { t: T.seal + 0.05, type: "shimmer", dur: 0.7, gain: 0.03 }, { t: T.tilesOut[0], type: "whoosh", dur: 0.5, gain: 0.02 },
  { t: T.chart + 0.05, type: "card", gain: 0.035 }, { t: T.strike + 0.06, type: "stamp", gain: 0.05 }, { t: T.drop + 0.04, type: "peel", gain: 0.03 }, { t: T.drop + 0.42, type: "plop", gain: 0.02 }, { t: T.chartOut[0], type: "flip", gain: 0.03 },
  ...[0, 1, 2, 3].map((i) => ({ t: T.rack[0] + i * 0.08, type: "pop", gain: 0.022, pan: -0.4 + i * 0.27 })), ...[0, 1, 2, 3].map((i) => ({ t: T.less[0] + 0.05 + i * 0.07, type: "sink", gain: 0.018 })),
  ...[0, 1].map((i) => ({ t: T.longer[0] + 0.15 + i * 0.3, type: "squash", gain: 0.025 })),
  { t: T.swap[0], type: "sink", gain: 0.035 }, { t: T.swap[0] + 0.35, type: "pop", gain: 0.035 }, { t: T.repTag + 0.12, type: "tag", gain: 0.045 }, { t: T.receipt[0] + 0.02, type: "shutter", gain: 0.03 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
