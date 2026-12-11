# English-35 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative "walking billboard": a white ceramic bust on a ringed dais with an ink-navy handlebar moustache, a generic razor, a desk calendar (OCT 31, NOV 1–30), a donation jar with a heart label and heart coins, four generic faceless people with question bubbles that flip to hearts, speech rings, seven DAY tiles with two askers per day, an instanced faceless crowd with a wave of light, a spotlight, "2006 REPORT" / "MOVEMBER'S COUNT" chips | Modelled procedurally in `src/scene_props.part.js` (Three.js geometry + canvas textures) | Original work | Illustration only; no Movember logo, wordmark, "Mo" artwork or campaign imagery; no real person; the crowd is illustrative, not one figure per person |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-11 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + chip fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, chips, bubble glyphs, calendar and tile text |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Movember "Our history" (https://movember.com/about/history), "Raise funds, save lives" (https://movember.com/articles/raise-funds-save-lives), FAQ (https://us.movember.com/faq) and Annual Report FY2006-2007 (https://cdn.movember.com/uploads/files/Annual%20Reports/Annual%20Report%20FY2006-2007.pdf), read 2026-12-11 | Quoted briefly for reporting | Facts only (context/51 §4); the PDF was read as text and not redistributed |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1 | Apache-2.0 / BSD; LGPL/GPL | Not redistributed |

"Movember" is named here only to report on how its campaign works. Werbens is not affiliated with the Movember Foundation. No
Movember logo, wordmark, "Mo" artwork or campaign imagery appears in the video, and no real person is depicted. No Blender (3D
software), paid APIs, subscriptions, secrets, stock media, voice cloning or third-party scripts were used.
