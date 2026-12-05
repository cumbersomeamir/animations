# English-32 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative card table: a generic raw-data sheet (row numbers, grey bars, invented durations and counts; one card-shaped cut), five generic story cards (record, ranked dots, ring, genre bars, globe icons in the app palette), a generic phone with a segmented story bar, towers of pre-made cards, mood orbs and a two-colour "aura" in app-palette tints (amber + mint, not Spotify's six aura colours), generic trading cards (silhouette, star, bars), a report with peeling pages, share badges and 2019 / 2021 / 2026 chips | Built in this project (`src/scene_props.part.js`, `src/scene_frame.part.js`) | Original work | All scenes |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-05 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, chips, thumbnail |
| Caption + prop fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, the sheet's numbers |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Spotify Engineering, "Spotify Unwrapped 2019: How We Built an In-App Experience Just for You" (Sep 21, 2020) and "The Audio Aura Story: Mystical to Mathematical" (Dec 17, 2021); Spotify Newsroom posts of Dec 1, 2021 (2021 Wrapped; Audio Aura), Dec 4, 2024 (a decade of Wrapped) and Dec 2, 2026 ("2026 Wrapped Explained") | Quoted briefly for reporting | Facts only (context/48 §4) |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Spotify" and "Spotify Wrapped" are named here only to report on the feature. Werbens is not affiliated with Spotify. No Spotify logo,
app screens, Wrapped artwork, artist images or real user data appear in the video. No Blender (3D software), paid APIs,
subscriptions, secrets, stock media, voice cloning or third-party scripts were used.
