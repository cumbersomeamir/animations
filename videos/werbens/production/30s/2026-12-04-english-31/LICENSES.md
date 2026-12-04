# English-31 30 s #01 — license and rights notes

| Item | Source | License / basis | Use |
|---|---|---|---|
| Original illustrative press table: a generic full-zip fleece on a wire hanger (app palette; no Patagonia logo, label, colours or R2 design), a generic newspaper page and stack (rules and grey text bars, no masthead or logo; the printed headline words are set in Inter Display, not the ad's typeface), SALE tags and bags, a date card, a water tank with a pipe, a balance with a basket of scraps, a five-row pledge card with REPAIR, a rip, a needle and thread, stitches, a patch, a price tag with a % OFF sticker, a rail of simplified copies, a lifespan bar, a generic product, a repair tag with a wrench, a SALE receipt | `src/scene_props.part.js`, `src/scene_frame.part.js` | Original work for Werbens | Illustration |
| Werbens logo | `videos/werbens/assets/brand/app-werbens-logo.svg` — verbatim copy of https://app.werbens.com/app/werbens-logo.svg (byte-identical on the 2026-12-04 re-check) | Werbens brand asset | CTA tile face + thumbnail (unchanged image) |
| Wordmark + label font | Space Grotesk 700 (latin) via `@fontsource/space-grotesk` 5.3.0 (`fonts/LICENSE-SpaceGrotesk-OFL.txt`) — as used by app.werbens.com | SIL OFL 1.1 | "Werbens" wordmark, frame-0 headline, big labels, thumbnail |
| Caption + prop fonts | Inter / Inter Display (`fonts/Inter*.otf`, `fonts/LICENSE-Inter-OFL.txt`) | SIL OFL 1.1 | English captions, the printed headline, tags and cards |
| Narration | Kokoro-82M v1.0 ONNX q8 (cached) via kokoro-js 1.2.1; original style blend of the bundled voices af_bella 0.7 + am_puck 0.3 (accepted Meshline/Recall voice) | Apache-2.0 | Local synthesis; no imitation of a person/character, no recycled audio |
| Word timing + QA speech recognition | Whisper base.en (onnx-community, cached) via @huggingface/transformers 3.7.6 | MIT / Apache-2.0 | Caption timing, intelligibility check |
| Research | Patagonia's own PDF of its Nov 25, 2011 New York Times ad; Patagonia's story page "Don't Buy This Jacket, Black Friday and the New York Times" (patagonia.com.au); Patagonia's Sept. 7, 2011 release on PR Newswire. www.patagonia.com served maintenance pages to automated fetches; no mirrors or archive copies were used — cited, short quotes, no Patagonia images, ad artwork or footage used | Citation / short quotation | Script facts |
| Score + foley | Synthesised in `src/audio.mjs` | Original; no samples | Soundtrack |
| 3D library | three 0.180.0 (npm) | MIT | Rendering (from `node_modules`, not committed) |
| Tools | System Playwright + Chromium (SwiftShader); FFmpeg 6.1.1; poppler `pdftotext` (research only) | Apache-2.0 / BSD; LGPL/GPL; GPL | Not redistributed |

"Don't Buy This Jacket" is the headline of Patagonia's 2011 advertisement; it is quoted here only to report on the ad. Werbens is not
affiliated with Patagonia or The New York Times. No Blender (3D software), paid APIs, subscriptions, secrets, stock media, voice cloning or
third-party scripts were used.
