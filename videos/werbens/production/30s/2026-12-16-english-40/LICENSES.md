# English-40 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative "set": a sideboard and a striped wall, a 1930s-style tabletop radio (rounded-shoulder cabinet, slatted grille, amber dial with a needle, two knobs) that turns into a 1950s-style TV (screen with a two-figure drama and a heart, rabbit-ear antenna), a plain white soap bar marked SOAP, three plain sponsor soap bars, coins, a weekday strip M T W T F, a show card on an easel (OXYDOL'S OWN / MA PERKINS, then P&G'S / GUIDING LIGHT — text only), listener pawns and a generic radio-mother pawn, bubbles (some carrying a small soap bar), sound rings, an episode ring, a TO BE CONTINUED… ribbon, sparks, a "?" and one chip (1930s · 1933–1960 · the year count) | Modelled procedurally in `src/scene_props.part.js` (Three.js geometry + canvas textures) | Original work | Illustration only; no Oxydol, Procter & Gamble or other logo, wordmark, box or packaging; no real radio or TV model; no real actor, person or likeness; show titles appear as plain text to report the history; the 24 bubbles stand for "at least two dozen" mentions, the year count is a story number |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-14 re-check; the live site returned HTTP 402 on 2026-12-15 and 2026-12-16) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption, card + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips, show card, soap bar, weekday tiles, ribbon |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Wikipedia "Soap opera", "Ma Perkins", "Guiding Light", "Oxydol", "Procter & Gamble Productions"; St. James Encyclopedia of Popular Culture "Ma Perkins" (encyclopedia.com); URLs in `english40-30s-01.md` §4; read 2026-12-16 | Quoted briefly for reporting | Facts only; nothing redistributed |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Oxydol", "Procter & Gamble" / "P&G", "Ma Perkins" and "Guiding Light" are named here only to report on the history of the term
"soap opera". Werbens is not affiliated with, sponsored or endorsed by Procter & Gamble or any brand named here. No logo, box,
packaging or advertising artwork appears in the video; the radio, TV and soap bars are generic, original shapes, and no real actor or
person is depicted or named. No Blender (3D software), paid APIs, subscriptions, secrets, stock media, voice cloning or third-party
scripts were used.
