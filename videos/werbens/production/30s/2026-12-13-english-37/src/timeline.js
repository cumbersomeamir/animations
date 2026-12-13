// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/53).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = a sales chart of toy cars on columns — four grey cars
// sunk low, one mint car up high — + "HOW DID / IT RISE?" · hook 0–3.1 · super hook 3.1–8.9 · build 8.9–14.0 · proof 14.0–24.0 ·
// payoff 24.0–26.9 · CTA 26.9–30.
// Camera grammar for this episode: the showroom — close on the sales chart → pull back to the showroom floor: buyers walk up, a worry
// cloud (job loss) stops them and they walk away; the grey columns sink (−37%) → in on a mint car on a turntable: the promise seal;
// a buyer takes it, loses the job (briefcase drops), and the car comes back along a U-turn arrow → back to the chart: the mint column
// rises (+14%) → crane up over a car park: a few cars come back, the rest light up (435,000 sold) → down to a table: the fear is
// found and pushed off the table → CTA.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 3.1 }, { id: "super", t0: 3.1, t1: 8.9 }, { id: "build", t0: 8.9, t1: 14.0 }, { id: "proof", t0: 14.0, t1: 24.0 },
  { id: "payoff", t0: 24.0, t1: 26.9 }, { id: "cta", t0: 26.9, t1: 30 },
];
export const T = {
  // hook: frame 0 = the chart (four grey cars low, the mint car high); the grey columns drop again with a jolt on "crashed"; the mint
  // column climbs and an up-arrow glows on "rise?"
  headline: [0, 0.42], crash: [0.89, 1.3], rise: [2.42, 2.85],
  // super hook: on "In January" the chart resets to level columns as the camera pulls back over the showroom floor; U.S. · JANUARY 2009
  // chip; four buyers walk up to the cars; a worry cloud (briefcase, lightning) pops over them on "job fears"; they turn and walk away on
  // "sent"; the grey columns sink on "down" (−37%)
  reset: [3.2, 3.85], chipJan: 3.73, buyersIn: [3.85, 5.3], cloud: [5.34, 5.62], bolt: 5.72, buyersOut: [6.1, 7.3], sink: [7.32, 7.85],
  lab37: [7.62, 8.85], cloudOut: [8.55, 8.85],
  // build: a mint car on a turntable; the promise seal pops on "promise" (THE PROMISE); a buyer pops up on "Buy" and the car rolls to
  // them on "one"; the briefcase drops on "lose your job" and a worry cloud pops over the buyer; a 12-month ring fills on "within a
  // year"; the car rolls back along a U-turn arrow on "we'll take it back" (TAKE IT BACK); the cloud clears
  seal: [9.78, 10.08], labPromise: [9.78, 10.75], buyer: [10.48, 10.75], driveOut: [10.88, 11.45], drop: [11.3, 11.7], cloud2: [11.63, 11.9],
  year: [11.86, 12.5], arrow: [12.8, 13.05], driveBack: [12.95, 13.72], cloud2Out: [13.5, 13.8], relief: 13.62, labBack: [13.11, 13.95],
  // proof 1: back to the chart; HYUNDAI · FEB 2009 chip; the seal flies to the mint column on "credited it"; +14% on "14%"; the mint
  // column rises on "rise"; the mint car hops on "sales"
  chipFeb: 14.2, sealFly: [14.39, 14.9], lab14: [15.35, 16.95], heroRise: [16.2, 16.6], heroHop: 17.66,
  // proof 2: crane up over a car park of mint cars round the chart (HYUNDAI · 2009 chip on "By its count"); three cars glow and roll
  // back along U-turn arrows on "fewer than 100 came back" (FEWER THAN 100); a light wave runs through the lot on "435,000 sold" (count)
  chip09: 18.6, lot: [18.55, 19.5], few: [19.63, 19.9], labFew: [19.63, 21.3], comeBack: [20.64, 21.25], wave: [21.72, 23.3], lab435: [21.72, 23.95],
  count: [21.72, 22.55], lotOut: [23.8, 24.1],
  // payoff: a table pops up with three tokens (the buyer, the car, the worry cloud); a lens sweeps on "Find the buyer's" and stops on
  // the cloud on "fear"; the cloud is pushed off the table on "take it off the table" and bursts; the buyer hops (OFF THE TABLE)
  table: [24.0, 24.3], lens: [24.25, 25.3], push: [25.8, 26.15], fall: [26.15, 26.5], relief2: 26.4, labTable: [26.1, 26.85],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.85, 27.15], tile: [26.99, 27.35], lockup: 27.75,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 8, br: 3, t0: 0.42 },
  { line: "L2", from: 0, to: 3 }, { line: "L2", from: 3, to: 10, br: 6 },
  { line: "L3", from: 0, to: 4 },
  { line: "L4", from: 0, to: 8, br: 5 }, { line: "L4", from: 8, to: 13 },
  { line: "L5", from: 0, to: 10, br: 5 },
  { line: "L6", from: 0, to: 7, br: 3 }, { line: "L6", from: 7, to: 11 },
  { line: "L7", from: 0, to: 4 }, { line: "L7", from: 4, to: 10 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["crashed", "hyundais", "rise", "january", "2009", "job", "fears", "down", "37%", "promise", "buy", "lose", "year", "take", "back",
  "credited", "14%", "count", "fewer", "100", "came", "435000", "sold", "fear", "table", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.crash[0] + 0.02, type: "sink", gain: 0.022 }, { t: T.crash[0] + 0.2, type: "clank", gain: 0.016 }, { t: T.rise[0] + 0.02, type: "riser", dur: 0.45, gain: 0.016 },
  { t: T.reset[0], type: "rewind", dur: T.reset[1] - T.reset[0], gain: 0.026 }, { t: T.chipJan + 0.04, type: "tag", gain: 0.035 },
  ...Array.from({ length: 6 }, (_, i) => ({ t: T.buyersIn[0] + 0.12 + i * 0.26, type: "step", gain: 0.012, pan: -0.3 + (i % 3) * 0.3 })),
  { t: T.cloud[0] + 0.02, type: "pop", gain: 0.025 }, { t: T.bolt + 0.02, type: "zap", gain: 0.02 },
  { t: T.buyersOut[0] + 0.05, type: "slide", dur: 0.6, gain: 0.014 }, { t: T.sink[0] + 0.02, type: "sink", gain: 0.025 }, { t: T.lab37[0] + 0.05, type: "clank", gain: 0.016 },
  { t: T.cloudOut[0], type: "puff", gain: 0.018 }, { t: 8.95, type: "whoosh", dur: 0.6, gain: 0.016 },
  { t: T.seal[0] + 0.03, type: "chime", gain: 0.02 }, { t: T.buyer[0] + 0.02, type: "clack", gain: 0.02, pan: 0.3 },
  { t: T.driveOut[0], type: "drive", dur: T.driveOut[1] - T.driveOut[0], gain: 0.02, pan: 0.3 }, { t: T.drop[0] + 0.25, type: "clank", gain: 0.02, pan: 0.3 },
  { t: T.cloud2[0] + 0.02, type: "pop", gain: 0.022, pan: 0.3 }, ...Array.from({ length: 6 }, (_, i) => ({ t: T.year[0] + i * 0.1, type: "tick", freq: 1760, gain: 0.009 })),
  { t: T.arrow[0] + 0.02, type: "tag", gain: 0.02 }, { t: T.driveBack[0], type: "drive", dur: T.driveBack[1] - T.driveBack[0], gain: 0.022, pan: -0.2 },
  { t: T.cloud2Out[0], type: "puff", gain: 0.018, pan: 0.3 }, { t: T.relief + 0.02, type: "bloop", gain: 0.02, pan: 0.3 },
  { t: 14.0, type: "whoosh", dur: 0.6, gain: 0.016 }, { t: T.chipFeb + 0.04, type: "tag", gain: 0.035 }, { t: T.sealFly[1] - 0.03, type: "clack", gain: 0.02 },
  { t: T.heroRise[0] + 0.02, type: "riser", dur: 0.5, gain: 0.018 }, { t: T.heroRise[1], type: "chime", gain: 0.02 }, { t: T.heroHop + 0.02, type: "bloop", gain: 0.018 },
  { t: 18.4, type: "whoosh", dur: 1.0, gain: 0.02 }, { t: T.chip09 + 0.04, type: "tag", gain: 0.035 },
  ...Array.from({ length: 8 }, (_, i) => ({ t: T.lot[0] + 0.05 + i * 0.11, type: "clack", gain: 0.007, pan: -0.6 + (i % 5) * 0.3 })),
  { t: T.few[0] + 0.02, type: "pop", gain: 0.022 }, { t: T.comeBack[0], type: "drive", dur: 0.6, gain: 0.018 },
  { t: T.wave[0] + 0.02, type: "riser", dur: 1.4, gain: 0.018 }, { t: T.lab435[0] + 0.05, type: "shimmer", dur: 0.7, gain: 0.022 },
  { t: T.lotOut[0] + 0.02, type: "sink", gain: 0.02 }, { t: 24.05, type: "whoosh", dur: 0.5, gain: 0.016 }, { t: T.table[0] + 0.05, type: "clack", gain: 0.02 },
  { t: T.lens[0] + 0.05, type: "slide", dur: 0.9, gain: 0.012 }, { t: T.lens[1] - 0.05, type: "tag", gain: 0.022 },
  { t: T.push[0], type: "slide", dur: 0.35, gain: 0.02 }, { t: T.fall[1] - 0.06, type: "puff", gain: 0.025 }, { t: T.relief2 + 0.04, type: "bloop", gain: 0.018 },
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
