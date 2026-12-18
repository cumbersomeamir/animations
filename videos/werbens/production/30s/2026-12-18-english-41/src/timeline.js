// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/57).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = an original generic capsule high above a generic Earth,
// a suited figure (no face) on its step, a LIVE tag + "LIVE FROM / 39 KM UP" · hook 0–2.85 · super hook 2.85–9.3 · build 9.3–11.5 ·
// proof 11.5–23.0 · payoff 23.0–26.55 · CTA 26.55–30.
// Camera grammar for this episode: the column — one vertical line from the balloon down to a ground station; the camera only rides up
// and down that line (and in or out along it), never sideways: frame 0 at the capsule → pull back and tilt down to the Earth →
// the capsule and the balloon's lines (the name) → crane down to the station (the in-house broadcast, the weather delays) → crane back
// up to the capsule → fall with the jumper (faster than sound, the live streams) → cut down the column to the station's TV wall on
// "TV stations" (50 countries) → cut out to the whole column on "Be the event" for the payoff → CTA. The two cuts replace cranes that
// dragged the falling figure through the caption band.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.85 }, { id: "super", t0: 2.85, t1: 9.3 }, { id: "build", t0: 9.3, t1: 11.5 }, { id: "proof", t0: 11.5, t1: 23.0 },
  { id: "payoff", t0: 23.0, t1: 26.55 }, { id: "cta", t0: 26.55, t1: 30 },
];
export const T = {
  // hook: frame 0 = the capsule, the figure on the step, LIVE tag; the boom camera's tally blinks on "live", broadcast rings leave it on
  // "stream"; the camera pulls back and tilts down to the Earth; 39 KM UP chip on "39"
  headline: [0, 0.42], live: 0.49, rings: [0.67, 1.7], chip39: [1.16, 2.85],
  // super hook 1 (L2): the capsule and the balloon's lines; a generic drink can (no logo) pops beside the capsule on "drink";
  // RED BULL / STRATOS on "Red"
  can: [3.72, 4.05], nameLab: [5.02, 6.3], canOut: [6.12, 6.42],
  // super hook 2 (L3): crane down the column to the ground station; IN-HOUSE on "own"; the van's LIVE panel and the camera tally light on
  // "produced"; the signal runs down the column from the capsule to the dish on "live show"
  craneDown: [6.3, 7.2], house: [7.22, 9.15], produced: 7.91, beam1: [8.52, 9.45],
  // build (L4): three date tiles pop on "Weather" (a gust); OCT 9 and OCT 11 crossed on "delays"; chat bubbles pile up on "only built the
  // buzz"; OCT 14 ticked as the line ends
  tiles: [9.43, 9.75], gust: [9.43, 10.15], x9: 9.9, x11: 10.12, buzz: [10.29, 11.5], tick14: 11.3,
  // proof 1 (L5): crane up to the capsule; 14 OCT 2012 chip on "2012"; on "jumped" the figure leans out and dives; the camera falls with
  // him; the shock cone from "faster", a pulse on "sound"; 1,357.6 KM/H chip
  craneUp: [11.45, 12.45], chip2012: [12.02, 13.72], jump: 13.77, follow: [13.95, 20.1], mach: [14.8, 16.1], boom: 15.4,
  // proof 2 (L6): phones pop round the falling figure from "peak"; the count climbs 1M → 8M+ on "8 million"; YOUTUBE RECORD chip on "YouTube"
  phones: [16.38, 18.3], count: [16.94, 17.6], labStreams: [16.94, 18.72], chipYT: [18.82, 20.1],
  // proof 3 (L7): cut down to the station on "TV stations" (frame 610); the TV wall powers up on "TV stations"; screens light one by one on "50 countries" (count
  // 1 → 50); the dish beams the feed to the wall on "carried"
  cutTV: 20.333, wallOn: [20.43, 20.9], screens: [21.58, 22.42], lab50: [21.58, 23.0], carried: 22.42,
  // payoff (L8): every screen flips to AD on "ad break"; on "Be" the camera cuts out to the whole column (frame 742); on "event" the
  // screens flip back to the jump (a wave), the parachute opens and BE THE EVENT
  ads: [24.1, 24.32], event: [24.84, 25.14], chute: [24.84, 25.25], cutPay: 24.733, labEvent: [24.84, 26.5],
  // CTA: the column sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.55, 26.9], tile: [26.7, 27.05], lockup: 27.5,
};
// the TV wall: 10 × 5 screens = one per country (story number: "picked up by 80 TV outlets in 50 countries", Sports Video Group, 16 Oct 2012)
export const SCREENS = 50, WALL_COLS = 10;
// the phones round the falling figure (illustration only: the stream count itself is 8 million+, YouTube, 14 Oct 2012)
export const PHONES = 30;
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 4, t0: 0.42 }, { line: "L1", from: 4, to: 7 },
  { line: "L2", from: 0, to: 3 }, { line: "L2", from: 3, to: 7 }, { line: "L2", from: 7, to: 10 },
  { line: "L3", from: 0, to: 5, br: 3 }, { line: "L3", from: 5, to: 9 },
  { line: "L4", from: 0, to: 2 }, { line: "L4", from: 2, to: 6 },
  { line: "L5", from: 0, to: 2 }, { line: "L5", from: 2, to: 5, br: 4 }, { line: "L5", from: 5, to: 10, br: 7 },
  { line: "L6", from: 0, to: 7, br: 5 }, { line: "L6", from: 7, to: 11 },
  { line: "L7", from: 0, to: 3 }, { line: "L7", from: 3, to: 7, br: 5 },
  { line: "L8", from: 0, to: 6, br: 3 }, { line: "L8", from: 6, to: 9 },
  { line: "L9", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["live", "39", "drink", "stratos", "own", "delays", "buzz", "jumped", "sound", "8", "million", "record", "50", "countries", "event", "werbens", "sell"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: 0, type: "air", dur: 6.4, gain: 0.02 },
  { t: T.live, type: "beep", gain: 0.008 }, ...[0, 1, 2].map((i) => ({ t: T.rings[0] + 0.32 * i, type: "tick", freq: [1760, 2093, 2349][i], gain: 0.007, pan: 0.3 })),
  { t: 0.85, type: "whoosh", dur: 1.1, gain: 0.008 }, { t: T.chip39[0] + 0.05, type: "tag", gain: 0.03 },
  { t: T.can[0] + 0.02, type: "pop", gain: 0.018, pan: 0.3 }, { t: T.can[0] + 0.12, type: "shimmer", dur: 0.4, gain: 0.008 },
  { t: T.nameLab[0] + 0.04, type: "stamp", gain: 0.022 }, { t: T.canOut[0], type: "sink", gain: 0.008, pan: 0.3 },
  { t: T.craneDown[0], type: "whoosh", dur: 0.9, gain: 0.012 }, { t: T.craneDown[1] - 0.05, type: "settle", gain: 0.018 }, { t: T.house[0] + 0.04, type: "tag", gain: 0.03 },
  { t: T.produced + 0.03, type: "beep", gain: 0.01 }, { t: T.produced + 0.08, type: "tvOn", gain: 0.02, pan: -0.25 },
  ...[0, 1, 2, 3, 4].map((i) => ({ t: T.beam1[0] + 0.16 * i, type: "tick", freq: [2349, 2093, 1976, 1760, 1568][i], gain: 0.006 })),
  { t: T.gust[0], type: "gust", dur: 0.75, gain: 0.03 }, ...[0, 1, 2].map((i) => ({ t: T.tiles[0] + 0.07 * i + 0.02, type: "pop", gain: 0.012, pan: -0.3 + 0.3 * i })),
  { t: T.x9 + 0.01, type: "stamp", gain: 0.022, pan: -0.3 }, { t: T.x11 + 0.01, type: "stamp", gain: 0.022 },
  ...Array.from({ length: 12 }, (_, i) => ({ t: T.buzz[0] + 0.09 * i + 0.03, type: "pop", gain: 0.005 + 0.0004 * i, pan: (i % 2 ? 0.35 : -0.35) * (0.4 + 0.6 * ((i * 7) % 5) / 4) })),
  { t: T.tick14 + 0.03, type: "chime", gain: 0.012, pan: 0.3 },
  { t: T.craneUp[0], type: "whoosh", dur: 1.0, gain: 0.012 }, { t: T.craneUp[1] - 0.05, type: "settle", gain: 0.014 }, { t: T.chip2012[0] + 0.05, type: "tag", gain: 0.03 },
  { t: 12.5, type: "air", dur: 1.5, gain: 0.012 }, { t: T.jump - 0.02, type: "step", gain: 0.016 }, { t: T.jump + 0.12, type: "toss", gain: 0.008 },
  { t: 13.95, type: "fallAir", dur: 2.2, gain: 0.012 }, { t: T.mach[0], type: "riser", dur: 0.6, gain: 0.012 }, { t: T.boom, type: "boom", gain: 0.03 },
  { t: T.mach[0] + 0.05, type: "tag", gain: 0.02 }, { t: 16.0, type: "rush", dur: 4.2, gain: 0.012 },
  ...Array.from({ length: 10 }, (_, i) => ({ t: T.phones[0] + 0.19 * i + 0.02, type: "pop", gain: 0.006, pan: (i % 2 ? 0.4 : -0.4) })),
  ...Array.from({ length: 8 }, (_, i) => ({ t: T.count[0] + (T.count[1] - T.count[0]) * (i / 7) + 0.01, type: "tick", freq: 1319 * Math.pow(2, i / 12), gain: 0.006 })),
  { t: T.labStreams[0] + 0.05, type: "shimmer", dur: 0.5, gain: 0.01 }, { t: T.chipYT[0] + 0.05, type: "tag", gain: 0.03 },
  { t: T.cutTV - 0.28, type: "whoosh", dur: 0.32, gain: 0.012 }, { t: T.cutTV + 0.02, type: "settle", gain: 0.016 }, { t: T.wallOn[0] + 0.03, type: "tvOn", gain: 0.024 },
  ...Array.from({ length: 10 }, (_, i) => ({ t: T.screens[0] + 0.085 * i + 0.02, type: "tick", freq: 1568 * Math.pow(2, (i % 5) / 12), gain: 0.006, pan: -0.45 + 0.1 * i })),
  { t: T.carried + 0.03, type: "glow", gain: 0.016 }, ...[0, 1, 2].map((i) => ({ t: T.carried + 0.12 * i + 0.1, type: "tick", freq: [1760, 2093, 2637][i], gain: 0.006 })),
  { t: T.ads[0], type: "flip", gain: 0.02 }, { t: T.event[0] + 0.02, type: "flip", gain: 0.02 }, { t: T.chute[0] + 0.08, type: "flagSnap", gain: 0.022 },
  { t: T.cutPay - 0.28, type: "whoosh", dur: 0.32, gain: 0.012 }, { t: T.labEvent[0] + 0.06, type: "shimmer", dur: 0.6, gain: 0.012 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
