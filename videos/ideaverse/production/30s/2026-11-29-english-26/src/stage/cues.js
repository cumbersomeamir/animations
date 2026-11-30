// cues.js — one timeline for picture, lip-sync and score (seconds). English narration placements from the ASR-measured
// clips (narration/words.json, faster-whisper base.en); action hits placed on those words.
// Pacing (2026-11-29 brief): 0–3.75 hook (a café name typed right becomes a common word) · 3.75–19.1 build + proof (every tap
// is a fuzzy guess · touch model weighs nearby keys · language model asks which word is likely · the café's name isn't in the
// dictionary, a common word is, so it wins) · 21.15–26.85 payoff (backspace right away to undo; add the word) · 26.85–30 CTA.
const CUES = {
  fps: 30, dur: 30,
  hits: {
    // A · hook: the fingertip hits space (frame 0 → 0.15), "Lumo" becomes "Lump" at 0.35; "autocorrect change it?" 1.94–3.0
    space: 0.12, swap: 0.35,
    // B · close-up, replay of the last tap: "every tap" 4.48–5.06 → the fingertip lands between O and P; "fuzzy guess" 5.4–5.96
    cut1: 3.75, tap: 4.8, cloud: [5.35, 5.95],
    // C · "weighs" 7.56 → columns rise on O and P; "the keys around your fingertip" 7.96–9.56 → smaller columns on L, I, K
    cols: [7.55, 8.2], near: [8.4, 9.4],
    // D · card: "language model" 10.58–11.34 → chip; "asks which word" 11.34–12.34 → LUMO / LUMP rows; "most likely" 12.54–13.0 → bars
    cut3: 10.25, lm: 10.1, rows: 11.4, likely: [12.5, 13.1],
    // E · the text field: "isn't in its dictionary" 15.02–16.26 → LUMO ✗; "A common word is" 16.88–17.72 → LUMP ✓; "wins" 18.12
    cut4: 14.05, notDict: 15.1, common: 16.9, wins: 18.1, reply: 19.3,
    // F · DOCKET's phone: "Backspace" 21.42 · "undo it" 22.8 → revert; "add the word to your dictionary" 23.86–24.92 → add
    cut5: 21.15, bsTap: 22.75, revert: 22.9, menu: 23.9, addTap: 24.5, added: 24.65,
    cta: 26.85,
  },
  narration: [
    { id: 's1', t: 0.2 }, { id: 's2', t: 3.9 }, { id: 's3', t: 7.0 }, { id: 's4', t: 10.4 }, { id: 's5', t: 14.2 }, { id: 's6', t: 21.3 }, { id: 's7', t: 27.2 },
  ],
  // caption band (2026-11-19 brief): pill y ≈ 282..458, x 100..900 (pill centred at x 500, max width 800)
  captions: [
    { t0: 0.15, t1: 1.1, lines: [[['You typed it ', 0], ['right,', 1]]] },
    { t0: 1.1, t1: 3.7, lines: [[['so why did', 0]], [['autocorrect', 2], [' change it?', 0]]] },
    { t0: 3.8, t1: 5.14, lines: [[['Your keyboard treats', 0]], [['every tap', 1]]] },
    { t0: 5.14, t1: 6.88, lines: [[['as a ', 0], ['fuzzy guess.', 2]]] },
    { t0: 6.88, t1: 8.0, lines: [[['A ', 0], ['touch model', 1], [' weighs', 0]]] },
    { t0: 8.0, t1: 10.2, lines: [[['the keys around', 0]], [['your fingertip.', 0]]] },
    { t0: 10.3, t1: 11.36, lines: [[['Then a ', 0], ['language model', 1]]] },
    { t0: 11.36, t1: 14.0, lines: [[['asks which word', 0]], [['is ', 0], ['most likely.', 1]]] },
    { t0: 14.1, t1: 16.75, lines: [[['Your café’s name isn’t', 0]], [['in its ', 0], ['dictionary.', 2]]] },
    { t0: 16.75, t1: 19.2, lines: [[['A ', 0], ['common word', 1], [' is,', 0]], [['so it ', 0], ['wins.', 2]]] },
    { t0: 21.2, t1: 22.45, lines: [[['Hit ', 0], ['backspace', 1]], [['right away', 0]]] },
    { t0: 22.45, t1: 23.6, lines: [[['to ', 0], ['undo it,', 1]]] },
    { t0: 23.6, t1: 25.6, lines: [[['then ', 0], ['add the word', 1]], [['to your dictionary.', 0]]] },
    { t0: 26.9, t1: 30.2, lines: [[['Download the', 0]], [['@icon', 0], ['Ideaverse app.', 1]]], cta: true },
  ],
};
export default CUES;
