// cues.js — one timeline for picture, lip-sync and score (seconds). English narration placements from the ASR-measured
// clips (narration/words.json, faster-whisper base.en); action hits placed on those words.
// Pacing (2026-12-01 brief): 0–3.85 hook (the blue dot across the street, facing the wrong way) · 3.85–20.85 build + proof
// (GPS bounces off walls; metal skews the compass; the camera; ML matches building outlines to Street View, ignores trees and
// people; position + direction fixed) · 20.85–26.85 payoff (wide beam → tap the blue dot → Calibrate → aim at buildings) · CTA.
const CUES = {
  fps: 30, dur: 30,
  hits: {
    // A · hook: "blue dot" 0.76 → the dot pulses; "wrong way" 1.64–2.1 → the beam swings; "tall buildings" 2.38–3.02
    dot: 0.75, swing: [1.6, 2.2],
    // B · "GPS bounces off the walls" 3.9–5.54 → rays hit a facade and bounce; "metal throws off the compass" 6.18–7.42
    cut1: 3.85, rays: [4.1, 5.5], jitter: 5.0, car: 6.1, needle: [6.4, 7.6],
    // C · "So the map can look through your camera instead" 8.3–10.06 → DOCKET raises the phone; outlines light on "camera" 9.34
    cut2: 8.15, raise: [8.3, 8.9], edges: [9.35, 10.0],
    // D · card: "matches building outlines" 11.34–12.9 → links; "Street View images" 13.36–14.1 → lower panel; trees/people 15.38–16.5
    cut3: 10.6, links: [11.4, 12.9], sv: 13.35, ignore: [15.38, 16.2],
    // E · canyon: "fixes your position" 17.02–17.8 → dot slides home; "and direction" 18.14 → beam narrows
    cut4: 16.85, fixPos: [17.05, 17.75], fixDir: [18.1, 18.6],
    // F · DOCKET's phone: "beam is wide" 21.1–21.76 · "tap the blue dot" 22.28–23.14 · "Calibrate" 23.52 · "aim at buildings" 24.52–25.98
    cut5: 20.85, tapDot: 22.85, sheet: 23.0, tapCal: 23.6, camView: 23.8, done: 25.8,
    cta: 26.85,
  },
  narration: [
    { id: 's1', t: 0.2 }, { id: 's2', t: 3.9 }, { id: 's3', t: 8.3 }, { id: 's4', t: 10.8 }, { id: 's5', t: 15.0 }, { id: 's6', t: 20.9 }, { id: 's7', t: 27.2 },
  ],
  // caption band (2026-11-19 brief): pill y ≈ 282..458, x 100..900 (pill centred at x 500, max width 800)
  captions: [
    { t0: 0.15, t1: 1.44, lines: [[['Why does your', 0]], [['blue dot', 1], [' point', 0]]] },
    { t0: 1.44, t1: 3.8, lines: [[['the ', 0], ['wrong way', 2]], [['between tall buildings?', 0]]] },
    { t0: 3.85, t1: 5.9, lines: [[['GPS ', 0], ['bounces', 2]], [['off the walls,', 0]]] },
    { t0: 5.9, t1: 8.1, lines: [[['and ', 0], ['metal', 2], [' throws off', 0]], [['the compass.', 0]]] },
    { t0: 8.2, t1: 10.6, lines: [[['So the map can look', 0]], [['through your ', 0], ['camera', 1], [' instead.', 0]]] },
    { t0: 10.7, t1: 12.25, lines: [[['Machine learning', 1]], [['matches', 0]]] },
    { t0: 12.25, t1: 14.9, lines: [[['building outlines', 1]], [['to ', 0], ['Street View', 1], [' images.', 0]]] },
    { t0: 14.95, t1: 16.7, lines: [[['It ignores ', 0], ['trees', 2]], [['and ', 0], ['people,', 2]]] },
    { t0: 16.7, t1: 19.0, lines: [[['and fixes your', 0]], [['position', 1], [' and ', 0], ['direction.', 1]]] },
    { t0: 20.85, t1: 22.0, lines: [[['If your ', 0], ['beam', 1], [' is wide,', 0]]] },
    { t0: 22.0, t1: 23.25, lines: [[['tap the ', 0], ['blue dot,', 1]]] },
    { t0: 23.25, t1: 24.22, lines: [[['then ', 0], ['Calibrate,', 1]]] },
    { t0: 24.22, t1: 26.5, lines: [[['and aim at buildings', 0]], [['across the street.', 0]]] },
    { t0: 26.9, t1: 30.2, lines: [[['Download the', 0]], [['@icon', 0], ['Ideaverse app.', 1]]], cta: true },
  ],
};
export default CUES;
