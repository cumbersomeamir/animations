// cues.js — one timeline for picture, lip-sync and score (seconds). English narration placements from the ASR-measured
// clips (narration/words.json, faster-whisper base.en); action hits placed on those words.
// Pacing (2026-11-30 brief): 0–3.85 hook (same film, two phones, two posters) · 3.85–20.95 build + proof (artwork picked from
// viewing habits · comedy fan vs romance fan · learns from plays · Netflix: artwork the biggest influence) · 20.95–26.85 payoff
// (the poster is a pitch; read the description) · 26.85–30 CTA.
const CUES = {
  fps: 30, dur: 30,
  hits: {
    // A · hook: "two phones" 1.06 · "two different posters" 1.7–2.26 → each poster pulses; "How come?" 3.08
    p1: 1.1, p2: 1.75,
    // B · "Netflix picks the image" 4.24–5.14 → four candidate images fan out; "from your viewing habits" 6.02–6.84 → history lights
    cut1: 3.85, cands: [3.9, 4.65], hist: 6.2,
    // C · "Comedy fans" 7.6 → right phone; "its funniest scene" 8.86–9.6 → funny poster lands; "Romance fans … the couple" 10.4–11.8
    cut2: 7.45, funny: 8.95, pan: [9.8, 10.5], couple: 11.55,
    // D · card: "It keeps learning which picture" 12.6–13.72 → play bars grow; "press play" 14.68–15.16 → the leader ✓
    cut3: 12.4, bars: [12.9, 14.6], best: 14.8,
    // E · card: "artwork" 16.66 → ARTWORK; "biggest influence" 17.62–18.3 → #1; "what members chose to watch" 18.92–20.22 → 82%
    cut4: 15.75, art: 15.8, top: 17.65, pct: [18.9, 19.6], src: 19.8,
    // F · DOCKET's phone: "the poster is a pitch" 21.42–22.48; "Read the description" 23.02–23.56 → tap → details open
    cut5: 20.95, tap: 23.0, open: 23.15, lines: [23.3, 24.6],
    cta: 26.85,
  },
  narration: [
    { id: 's1', t: 0.2 }, { id: 's2', t: 4.0 }, { id: 's3', t: 7.6 }, { id: 's4', t: 12.6 }, { id: 's5', t: 16.0 }, { id: 's6', t: 21.3 }, { id: 's7', t: 27.2 },
  ],
  // caption band (2026-11-19 brief): pill y ≈ 282..458, x 100..900 (pill centred at x 500, max width 800)
  captions: [
    { t0: 0.15, t1: 1.55, lines: [[['Same movie,', 0]], [['two phones,', 0]]] },
    { t0: 1.55, t1: 3.8, lines: [[['two ', 0], ['different posters.', 2]], [['How come?', 1]]] },
    { t0: 3.9, t1: 6.0, lines: [[['Netflix picks', 0]], [['the image', 1], [' it shows you', 0]]] },
    { t0: 6.0, t1: 7.4, lines: [[['from your', 0]], [['viewing habits.', 1]]] },
    { t0: 7.5, t1: 10.1, lines: [[['Comedy fans', 1], [' may see', 0]], [['its funniest scene.', 0]]] },
    { t0: 10.1, t1: 12.4, lines: [[['Romance fans', 2], [' may see', 0]], [['the couple.', 0]]] },
    { t0: 12.5, t1: 13.12, lines: [[['It keeps learning', 0]]] },
    { t0: 13.12, t1: 15.7, lines: [[['which picture gets', 0]], [['people to ', 0], ['press play.', 1]]] },
    { t0: 15.85, t1: 18.6, lines: [[['Netflix found ', 0], ['artwork', 1]], [['was the ', 0], ['biggest influence', 2]]] },
    { t0: 18.6, t1: 20.9, lines: [[['on what members', 0]], [['chose to watch.', 0]]] },
    { t0: 21.0, t1: 22.85, lines: [[['So the poster', 0]], [['is a ', 0], ['pitch.', 2]]] },
    { t0: 22.85, t1: 25.6, lines: [[['Read the ', 0], ['description', 1]], [['before you press play.', 0]]] },
    { t0: 26.9, t1: 30.2, lines: [[['Download the', 0]], [['@icon', 0], ['Ideaverse app.', 1]]], cta: true },
  ],
};
export default CUES;
