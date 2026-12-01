// Single source of timing for the scene (browser) and the audio mixer (Node). Narration word times: src/words.json
// (src/words.mjs Whisper base.en + WORD_FIX pins in narration.js). Beats sit on the measured English word onsets (context/44).
// Story structure (context/27 incl. §5 first frame, §6 caption band): frame 0 = a Black Friday shopping street at night, every store
// lit with SALE signs and queues except one shuttered store with a CLOSED sign + "CLOSED ON / BLACK FRIDAY?" · hook 0–2.5 · super
// hook 2.5–8.8 · build 8.8–11.6 · proof 11.6–22.5 · payoff 22.5–26.25 · CTA 26.25–30.
// Camera grammar for this episode: the street — low 3/4 on the shuttered store → rise for the 143-store panel → over the roof to the
// trail → down to the date rail on the road → lateral dolly along the busy shopfronts to the closed door → behind the press → up over
// the roof to the mountains → high overview.
export const FPS = 30;
export const DURATION = 30;
export const FRAMES = FPS * DURATION; // 900
export const SECTIONS = [
  { id: "hook", t0: 0, t1: 2.5 }, { id: "super", t0: 2.5, t1: 8.8 }, { id: "build", t0: 8.8, t1: 11.6 }, { id: "proof", t0: 11.6, t1: 22.5 },
  { id: "payoff", t0: 22.5, t1: 26.25 }, { id: "cta", t0: 26.25, t1: 30 },
];
export const T = {
  // frame 0: busy lit street + one shuttered store; the CLOSED sign swings on "close"; SALE signs blink on "Black Friday"
  headline: [0, 0.42], closeT: 0.92, blackFriday: 1.43,
  // super hook: the shutter clanks down a last bit on "shut"; a panel of 143 store icons grows up out of the shuttered store's roof as
  // the camera rises (no empty sky) and goes dark on "stores";
  // coins pop over the staff on "paid"; the staff leave by the back door and walk up the trail on "go outside"
  shut: 4.7, panel: [4.45, 5.15], panelOff: [6.28, 6.95], panelAway: [7.0, 7.4], paid: 6.87, walk: [7.0, 9.4],
  // build: a date rail draws on the road; OCT 26 pops on "said"; the rail runs to NOV 27 on "a month ahead" (A MONTH AHEAD)
  rail: [8.85, 9.5], oct: 9.17, month: [9.49, 10.2], nov: 10.0, monthLab: [9.55, 11.4], octGlow: 10.61,
  // proof 1: lateral dolly along the busy shopfronts: doors open, queues surge, SALE signs flash on "fought for shoppers"; the closed
  // store's door stays shut, a spotlight finds it on "closed"
  surge: [12.3, 13.3], spot: 14.12,
  // proof 2: the press gathers in front of the closed store on "national news"; flashes; news cards stack over OCT 27 on "picked it up"
  // (NEWS IN A DAY)
  press: [15.0, 16.0], flash: 16.28, cards: [16.69, 17.4], newsLab: [15.81, 17.75],
  // proof 3: up over the roof to the mountains; people appear along the trail on "people"; plan bubbles pop on "share their plans";
  // the #OptOutside trail sign lights on "#OptOutside"
  people: [18.52, 19.9], plans: [19.17, 20.2], tag: 20.84,
  // payoff: high overview; the CLOSED sign turns to show its mountain on "say why"; more people join the trail on "a way to join"
  // (DO THE OPPOSITE)
  opp: 23.28, why: 23.51, join: [24.59, 25.9], payLab: [23.2, 25.95],
  // CTA: the stage sinks; app.werbens.com logo tile pops up; wordmark on "Werbens"
  ctaClear: [26.25, 26.6], tile: [26.38, 26.74], lockup: 27.55,
};
// caption groups: word index ranges into each line (br = index of the first word of line 2); the first group waits for the headline
export const CAPTIONS = [
  { line: "L1", from: 0, to: 8, br: 4, t0: 0.42 },
  { line: "L2", from: 0, to: 7, br: 3 }, { line: "L2", from: 7, to: 13, br: 10 },
  { line: "L3", from: 0, to: 9, br: 6 },
  { line: "L4", from: 0, to: 5, br: 3 }, { line: "L4", from: 5, to: 9, br: 7 },
  { line: "L5", from: 0, to: 9, br: 5 },
  { line: "L6", from: 0, to: 4, br: 2 }, { line: "L6", from: 4, to: 9, br: 8 },
  { line: "L7", from: 0, to: 5, br: 3 }, { line: "L7", from: 5, to: 12, br: 8 },
  { line: "L8", from: 0, to: 7, br: 2 },
];
export const HIGHLIGHT = ["close", "black", "friday", "2015", "rei", "143", "stores", "paid", "outside", "month", "october", "shoppers", "doors", "closed", "day", "national", "news", "plans", "optoutside", "opposite", "why", "join", "werbens", "brands"];

// event-linked foley (synthesised in audio.mjs); kept off word onsets where possible
export const SFX = [
  { t: T.closeT + 0.06, type: "creak", dur: 0.5, gain: 0.03 }, ...[0, 1, 2].map((i) => ({ t: T.blackFriday + 0.08 + i * 0.12, type: "beep", gain: 0.018, pan: -0.4 + i * 0.4 })),
  { t: T.shut + 0.04, type: "clank", gain: 0.05 }, { t: T.panel[0] + 0.05, type: "riser", dur: 0.45, gain: 0.03 },
  ...[0, 1, 2, 3, 4].map((i) => ({ t: T.panelOff[0] + 0.05 + i * 0.13, type: "clack", gain: 0.025, pan: -0.3 + i * 0.15 })),
  ...[0, 1, 2, 3].map((i) => ({ t: T.paid + 0.05 + i * 0.07, type: "coinDrop", gain: 0.03, pan: -0.15 + i * 0.1 })), { t: T.walk[0] + 0.2, type: "slide", dur: 0.6, gain: 0.04 },
  { t: T.rail[0], type: "zip", dur: 0.6, gain: 0.03 }, { t: T.oct + 0.05, type: "flip", gain: 0.045, pan: -0.3 }, { t: T.month[0] + 0.05, type: "zip", dur: 0.7, gain: 0.03 }, { t: T.nov + 0.05, type: "flip", gain: 0.045, pan: 0.3 },
  { t: T.surge[0] + 0.05, type: "whoosh", dur: 0.9, gain: 0.035 }, ...[0, 1, 2].map((i) => ({ t: T.surge[0] + 0.15 + i * 0.25, type: "bloop", gain: 0.025, pan: -0.4 + i * 0.4 })), { t: T.spot + 0.05, type: "shimmer", dur: 0.6, gain: 0.04 },
  { t: T.press[0] + 0.1, type: "roll", dur: 0.9, gain: 0.025 }, ...[0, 1, 2, 3].map((i) => ({ t: T.flash + 0.05 + i * 0.11, type: "shutter", gain: 0.035, pan: -0.3 + i * 0.2 })),
  ...[0, 1, 2, 3, 4].map((i) => ({ t: T.cards[0] + 0.05 + i * 0.12, type: "card", gain: 0.035, pan: -0.2 })),
  { t: T.people[0] + 0.05, type: "riser", dur: 1.0, gain: 0.025 }, ...[0, 1, 2, 3].map((i) => ({ t: T.plans[0] + 0.1 + i * 0.22, type: "pop", gain: 0.03, pan: -0.3 + i * 0.2 })), { t: T.tag + 0.05, type: "chime", gain: 0.045 },
  { t: T.why + 0.08, type: "flip", gain: 0.04 }, { t: T.payLab[0] + 0.15, type: "tag", gain: 0.04 }, ...[0, 1, 2].map((i) => ({ t: T.join[0] + 0.1 + i * 0.3, type: "pop", gain: 0.028, pan: -0.2 + i * 0.2 })),
  { t: T.ctaClear[0], type: "slide", dur: 0.35, gain: 0.1 }, { t: T.tile[1], type: "tileLand", gain: 0.5 },
];
