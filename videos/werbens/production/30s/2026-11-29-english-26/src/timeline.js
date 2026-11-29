// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/42).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = a big tyre and a small closed guidebook on a map
// table + "WHY GIVE / IT AWAY?" · hook 0–2.9 · super hook 2.9–7.5 · build 7.5–12.4 · proof 12.4–21.9 · payoff 21.9–26.2 · CTA
// 26.2–30. Camera grammar for this episode: map-table macro — close on the cover, pull back as the map unfolds, low 3/4 along the
// road, top-down laps, a tread macro, an overview to the far star, a payoff pull-back.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.9 }, { id: "super", t0: 2.9, t1: 7.5 }, { id: "build", t0: 7.5, t1: 12.4 }, { id: "proof", t0: 12.4, t1: 21.9 },
  { id: "payoff", t0: 21.9, t1: 26.2 }, { id: "cta", t0: 26.2, t1: 30 },
];
export const T = {
  // frame 0: tyre + closed guide; the tyre nudges on "tyre company", the guide hops on "guidebook"
  headline: [0, 0.42], tyreNudge: 0.75, guideHop: 1.91,
  // super hook: close on the cover; "1900" glows on "1900"; a FREE tag pops on "free"; the cover opens and the map unfolds on
  // "for motorists" (the folded map starts small inside the guide and grows as it opens); the toy car appears at the start of the road
  year: 3.03, free: 5.96, open: [6.3, 6.9], unfold: [6.75, 7.75], carIn: 7.45,
  // build: the road draws itself on "Roads were rough and unsigned" (blank posts rise); posts flip to icons as the car passes on
  // "fuel" "garages" "food" "beds"
  road: [7.6, 8.9], posts: [8.6, 9.3], lap1: [9.6, 11.9], fuel: 10.05, garage: 10.64, food: 10.94, beds: 11.5,
  // proof 1: top-down; more cars lap the loop on "more trips", trails brighten (MORE TRIPS)
  laps: [12.4, 14.3], carsMore: [12.9, 13.6], tripsLab: [13.6, 14.6],
  // proof 2: tread macro; the tyre spins, tread wears on "more miles … wearing out"; the worn tyre rolls out, a new one drops in
  // (TYRES WEAR OUT)
  spin: [14.6, 18.1], wear: [16.0, 17.75], swap: [17.75, 18.2], wearLab: [16.4, 18.15],
  // proof 3: overview; a star pops over a far restaurant on "stars"; the road extends off the map to it on "special journey" and
  // a car drives it (WORTH A TRIP)
  star: 19.28, ext: [20.1, 21.0], drive: [20.9, 21.85], journeyLab: [20.4, 22.0],
  // payoff: the product alone on "Don't just sell the product" (the rest dims); "Give people a reason to use it" brings the guide,
  // map, road, cars and star back around it (SELL A REASON)
  alone: [22.23, 23.6], reason: 23.82, reasonLab: [23.82, 25.4],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.25, 26.6], tile: [26.38, 26.74], lockup: 27.55,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 9, br: 5, t0: 0.42 },
  { line: "L2", from: 0, to: 10, br: 5 },
  { line: "L3", from: 0, to: 5, br: 3 }, { line: "L3", from: 5, to: 13, br: 9 },
  { line: "L4", from: 0, to: 5 },
  { line: "L5", from: 0, to: 4, br: 2 }, { line: "L5", from: 4, to: 11, br: 7 },
  { line: "L6", from: 0, to: 8, br: 4 },
  { line: "L7", from: 0, to: 5, br: 2 }, { line: "L7", from: 5, to: 12, br: 8 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["tyre", "guidebook", "1900", "michelin", "free", "fuel", "garages", "food", "beds", "trips", "miles", "tyres", "stars", "journey", "product", "reason", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.tyreNudge + 0.05, type: "thud", size: 1.4, gain: 0.04 }, { t: T.guideHop + 0.1, type: "card", gain: 0.05 },
  { t: T.year + 0.25, type: "glow", gain: 0.04 }, { t: T.free + 0.05, type: "tag", gain: 0.05 },
  { t: T.open[0], type: "flap", gain: 0.05 }, ...[0, 1, 2].map((i) => ({ t: T.unfold[0] + 0.15 + i * 0.32, type: "card", gain: 0.045, pan: -0.2 + i * 0.2 })),
  { t: T.carIn + 0.02, type: "pop", gain: 0.04 },
  { t: T.road[0], type: "zip", dur: 1.1, gain: 0.035 }, ...[0, 1, 2, 3].map((i) => ({ t: T.posts[0] + i * 0.15, type: "clack", gain: 0.03, pan: -0.3 + i * 0.2 })),
  { t: T.lap1[0], type: "roll", dur: 2.2, gain: 0.025 }, ...["fuel", "garage", "food", "beds"].map((k, i) => ({ t: T[k] + 0.03, type: "flip", gain: 0.045, pan: -0.3 + i * 0.2 })),
  { t: T.laps[0], type: "whoosh", dur: 0.7, gain: 0.04 }, ...[0, 1].map((i) => ({ t: T.carsMore[0] + i * 0.35, type: "pop", gain: 0.04, pan: i ? 0.25 : -0.25 })), { t: T.tripsLab[0] + 0.05, type: "tag", gain: 0.045 },
  { t: T.spin[0], type: "roll", dur: 3.1, gain: 0.03 }, { t: T.wearLab[0] + 0.05, type: "tag", gain: 0.045 }, { t: T.swap[0] + 0.05, type: "toss", gain: 0.04 }, { t: T.swap[1], type: "thud", size: 1.3, gain: 0.05 },
  { t: T.star + 0.05, type: "chime", gain: 0.05 }, { t: T.ext[0], type: "zip", dur: 0.8, gain: 0.035 }, { t: T.journeyLab[0] + 0.05, type: "tag", gain: 0.045 },
  { t: T.alone[0] + 0.05, type: "sink", gain: 0.04 }, { t: T.reason + 0.05, type: "shimmer", dur: 0.7, gain: 0.05 }, { t: T.reasonLab[0] + 0.15, type: "tag", gain: 0.045 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
