# Progress — NutriAI (com.nutriaimobile)

Session: Claude Code "NutriAI — Production Video" · branch `claude-video/nutriai` · workspace `videos/nutriai/` only.

## 1. Verified facts (evidence only)
Source: `videos/nutriai/assets/listing.json` (public Google Play snapshot, Oct 2026) and `context/01-product-facts.json`.
- Listing name: "NutriAI: Calorie Tracker". Package `com.nutriaimobile`. Category HEALTH_AND_FITNESS. Rated 3+. Developer "Tensorblue AI".
- Listing description (only feature claim used): "Track meals, water, weight and fasting privately on your Android device."
- Approved assets: `assets/icon.png` (512×512 RGBA; leaf inside a plate ring with fork; charcoal + greens), `assets/listing.json`.
- Unknown / not claimed: health, weight-loss or medical outcomes; pricing, in-app purchases, ratings, user counts, endorsements; AI photo or food recognition; real app screen layouts. Fasting is presented as optional.

## 2. Context acknowledgement (before coding)
Read in order: CLAUDE.md → START_HERE.md → 00-scope → 01-product-facts → 02-creative-brief → 03-assets → 04-deliverables-and-qa → 05-progress → `.claude/skills/animation-direction/SKILL.md`.
App NutriAI, package com.nutriaimobile, context branch claude-video/nutriai, output `videos/nutriai/output/nutriai-30s.mp4`. No other app branches, folders or outputs were read.

## 3. Creative decisions (proposals, not facts)
- Format: editorial paper-cutout world + an original stickman ("leaf-sprout" stickman whose sprout echoes the icon leaf). 1080×1920, 30 fps, 30.0 s.
- Story: "a day, caught". Hook: a plate, glass, scale and alarm clock rain on the stickman, who catches them in a wobbling tower ("Your day moves fast"). The tower topples, and a giant phone rises and catches each object; each object becomes a tracker card. Then morning → night: meals (bite, then flick into the phone; ring fills), water (gulp, then taps fill glass icons), weight (crouch, jump, land, needle settles, dot flies to chart), optional fasting (he drags the clock hand and the fasting ring sweeps in sync), privacy (the phone shrinks into his hand, padlock clicks), then the CTA end card with the approved icon and "Explore on Google Play".
- Palette: paper cream #F5EEDF, ink #1C2620, leaf greens #4FAE2E / #7ACC3E / #C6EA9C, honey #EBB66D (earlier brief colour), water blue #3FA7E0 used only for water, night #22303C.
- Type: Inter Display / Inter (OFL), vendored in `source/fonts/`.
- The phone screens are a stylized illustration, labelled on screen as "Stylized illustration".
- Narration: Piper TTS 1.8.0 with the `en_US-ljspeech-high` voice (LJ Speech dataset is public domain; piper-voices repo MIT). Lines are split at natural pauses and placed on action frames.
- Music and all SFX: synthesized from scratch in numpy (original; no samples).
- Renderer: self-contained Node canvas renderer (`@napi-rs/canvas` 1.1.0, pinned) piping raw frames to FFmpeg (libx264 + AAC).

## 4. Completed milestones
- M1 (context + toolchain): context read; npm `@napi-rs/canvas@1.1.0` installed; Python venv (scratchpad, not committed) with `piper-tts==1.8.0`, `numpy`, `scipy`, `faster-whisper==1.2.1` (ASR used only for QA). Voice model downloaded from huggingface.co/rhasspy/piper-voices (sha256 recorded in `source/audio/VOICE.md`).
- Narration wording probed with ASR: "Log breakfast…" was heard as "Law…", so the line was changed to "Log your breakfast, lunch, and dinner." (transcribed correctly).

## 5. Verification results
(pending; see QA.md once rendered)

## 6. Unresolved issues
- None yet.

## 7. Next step
PAUSED (2026-11-02). Status: 30 s campaign source in progress (rig, props, phone illustration, timeline, canvas renderer; 8 hook stills rendered); no audio, no final MP4. Committed as WIP (d79dede). Superseded in priority by the 15 s style test (06/07) and the educational direction (08–10). Do not relabel as finished.

## 8. Production 30 s #03, pomegranate (2026-11-03; public app name CalMeter)
- Facts: USDA FDC 169134 "Pomegranates, raw" per 100 g arils: 83 kcal, 4.0 g fibre, 16.4 µg vitamin K; SR28 refuse "Skin and membrane" 44 %; FDC 167787 bottled juice 0.1 g fibre; MedlinePlus fibre / vitamin K functions. Details: `context/14-production-30s-pomegranate.md`, `production/30s/2026-11-03/SOURCES.md`.
- Decisions: batch-02 renderer and mix reused with food geometry swapped (no redesign); 68-word script; CalMeter phoneme override; the cancelled oats round is not used.
- Commands (from `production/30s/2026-11-03/source/`): `python audio/voice_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin> script.json audio/voice-takes` → `node render.mjs` → `python audio/mix.py` → two-pass FFmpeg loudnorm (I −15, TP −1.5, linear) → mux AAC 192k 48 kHz `-t 30` to `../calMeter-30s-pomegranate-01.mp4`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.3 dBTP; captions 0 outside the safe band; one sync fix (vitamin K line). See `production/30s/2026-11-03/QA.md`.
- Unresolved: none blocking (limits listed in QA.md). Next step: none requested.

## 9. Round 02 #01, papaya (2026-11-03; CalMeter)
- Pre-check: no active generation; papaya not covered before. Facts: USDA FDC 169926 "Papayas, raw" per 100 g: 43 kcal, 1.7 g fibre, 60.9 mg vitamin C, 88.1 g water; refuse "Seeds and skin" 38 %; portion 1 cup 1" pieces = 145 g; MedlinePlus fibre / vitamin C (iron absorption). Details: `context/15-production-30s-round02-papaya.md`.
- Decisions: pomegranate renderer + mix reused (food geometry swapped); sheet feedback applied (no generic disclaimers, one basis line, spoken + visible CTA via in-plate CalMeter seal, no bottom signature).
- Commands: as in section 8, from `production/30s/2026-11-03-round-02/source/`, output `../nutriai-30s-round02-01.mp4`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.1 LUFS, −1.5 dBTP; captions 0 outside x 90–990 / y 350–470; freeze defect fixed (0 events). See `production/30s/2026-11-03-round-02/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 10. Hindi #03, orange (2026-11-03; CalMeter; Hindi narration and captions)
- Pre-check: no active generation. Proposed guava topic was already covered by #02, so orange (same genre and nutrients) was used; reason recorded in `context/16-production-30s-hindi03-orange.md`.
- Facts: USDA FDC 169097 "Oranges, raw, all commercial varieties" per 100 g: 47 kcal, 2.4 g fibre, 53.2 mg vitamin C, 86.8 g water; refuse "Peel and seeds" 27 %; portion fruit (2-5/8" dia) = 131 g edible; MedlinePlus fibre / vitamin C (wound healing).
- Decisions: Kokoro's own Hindi voice hf_beta (lang hi, speed 1.0), not the English blend; Noto Sans Devanagari (OFL) vendored in the episode; papaya renderer + mix reused with orange geometry.
- Commands (from `production/30s/2026-11-03-hindi-03/source/`): `python audio/voice_kokoro_hi.py <onnx> <voices.bin> script.json audio/voice-takes` → `python audio/asr_hi.py medium audio/voice-takes/*.wav` → `node render.mjs` → `python audio/mix.py` → two-pass loudnorm → mux to `../nutriai-30s-hindi03-01.mp4`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.4 dBTP; captions 0 outside x 90–990 / y 340–520 (ink-measured); Hindi ASR recovers every number; sync ±0.3 s; freeze defect fixed. See `production/30s/2026-11-03-hindi-03/QA.md`.
- Unresolved: Hindi intelligibility judged by ASR, not a native listener. Next step: none requested.

## 11. Hindi #04, cooked chickpeas / chana (2026-11-04; CalMeter; Hindi narration and captions)
- Pre-check: no active generation; chana not covered before. Facts: USDA FDC 173757 cooked, boiled, without salt, per 100 g: 164 kcal, 8.86 g protein, 7.6 g fibre; 1 cup = 164 g (≈ 270 kcal, 14.5 g protein per cup); MedlinePlus protein (repair cells) and fibre. Details: `context/17-production-30s-hindi04-chana.md`.
- Decisions: Hindi #03 renderer, voice (Kokoro hf_beta) and mix reused; chickpea geometry, protein "repair" motif and a cup-vs-weights balance (100 g, then + 64 g) added; cutaway contrast raised.
- Commands: as in section 10, from `production/30s/2026-11-04-hindi-04/source/`, output `../nutriai-30s-hindi04-01.mp4`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.4 dBTP; captions 0 outside x 90–990 / y 340–520 (ink-measured); Hindi ASR recovers every number (ASR-only, no listening); CTA freeze fixed. See `production/30s/2026-11-04-hindi-04/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 12. Batch 2026-11-05-feedback-05, plain paneer (CalMeter; Hindi narration and captions)
- Pre-check: repo/branch confirmed, origin at a728357, no active job; paneer not covered before.
- Facts: reference food Matvaretabellen "Cheese, paneer" 01.301 (values from UK CoFID via FDNC 2021): 325 kcal, 26 g protein, 24.5 g fat per 100 g, 67 % of energy from fat; FAO FNP 77 Atwater factors (fat 9, protein 4 kcal/g). USDA FNDDS paneer (FDC 2705740) checked and not used (recipe-derived, implausible 22.5 g carbohydrate). Details: `context/18-production-30s-feedback05-paneer.md`.
- Decisions: performance snapshot treated as a controlled topic/opening test (knife cuts the block within ~1.3 s); approved style, renderer, Hindi voice (Kokoro hf_beta; the Meshline blend is English-only), mix, captions and CTA unchanged; no invented brand values (qualitative comparison; read your pack's per-100 g label).
- Commands: as in section 10, from `production/30s/2026-11-05-feedback-05/source/`, output `../nutriai-30s-feedback05-01.mp4`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events; captions 0 outside x 90–990 / y 340–520 (ink-measured); Hindi ASR recovers every number (ASR-only, no listening); one note moved inside x 950. See `production/30s/2026-11-05-feedback-05/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 13. Batch 2026-11-06-english-06, peanuts vs peanut butter (CalMeter; English narration and captions)
- Pre-check: repo/branch confirmed, origin at 46a58de, no active job; topic not covered before.
- Facts: USDA FDC 173806 dry-roasted unsalted peanuts (587 kcal, 49.7 g fat, 6 mg sodium per 100 g); real label USDA FDC 2674433 SKIPPY Creamy (Hormel; 32 g: 190 kcal, 16 g fat, 3 g sugars, 150 mg sodium; ingredients peanuts, sugar, hydrogenated vegetable oil, salt); SR28 "2 tbsp = 32 g". Per 30 g: 176 vs 178 kcal; sodium 2 vs ~141 mg. Details: `context/19-production-30s-english06-peanuts.md`.
- Decisions: English papaya renderer + Meshline voice (af_bella 0.7 + am_puck 0.3, en-us, 0.98) + accepted mix reused; balance hook within 0.5 s; brand named in repo notes only (label text shown, no logo).
- Commands: as in section 9, from `production/30s/2026-11-06-english-06/source/`, output `../nutriai-30s-english06-01.mp4`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events after two motion fixes; captions 0 outside x 90–990 / y 340–520; ASR verbatim. See `production/30s/2026-11-06-english-06/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 14. Batch 2026-11-06-english-07, boiled egg + a measured teaspoon of oil (CalMeter; English)
- Pre-check: repo/branch confirmed, origin at 5c71dff, no active job; egg/oil not covered before.
- Facts: USDA FDC 173424 hard-boiled egg (155 kcal, 12.58 g protein / 100 g; 1 large = 50 g → ≈ 78 kcal, 6.3 g protein); FDC 171411 soybean oil 884 kcal / 100 g, 1 tsp = 4.5 g → ≈ 40 kcal, 0 g protein; FDC 173423 fried large egg also 6.3 g protein. Details: `context/20-production-30s-english07-egg.md`.
- Decisions: english-06 renderer + Meshline voice + accepted mix reused; oil shown as an extra ingredient ("up to 40 kcal"), no preparation judged; generic ledger, not an app screen.
- Commands: as in section 9, from `production/30s/2026-11-06-english-07/source/`, output `../nutriai-30s-english07-01.mp4`; ASR on the final mix needs `vad_filter=True` (scratchpad asr_vad.py) because of a faster-whisper alignment edge case.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events; captions 0 outside x 90–990 / y 340–520; plate text inside x 950; ASR verbatim. See `production/30s/2026-11-06-english-07/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 15. Batch 2026-11-07-english-08, raisins vs grapes, the same 30 g (CalMeter; English)
- Pre-check: repo/branch confirmed, origin in sync after english-07, no active job; grapes/raisins not covered before.
- Facts: USDA FDC 174683 grapes (69 kcal, 80.5 g water, 15.5 g sugars / 100 g) and FDC 168165 raisins, seedless (299 kcal, 15.5 g water, 65.2 g sugars / 100 g); per 30 g 20.7 vs 89.7 kcal, sugar 4.65 vs 19.56 g (4.2×); 30 g raisins ← ≈ 130 g grapes (dry-matter balance), same ≈ 20 g sugar and ≈ 90 kcal; SR28 "10 grapes = 49 g", "1 oz (60 raisins)". Details: `context/21-production-30s-english08-raisins.md`.
- Decisions: english-07 renderer + Meshline voice + accepted mix reused; a takeaway line (T3b "Same sugar, just far less water.") added after the still review to fill a 2.6 s silent gap; sugar granules keep their count as the grape dries (concentrated, not created).
- Commands: as in section 9, from `production/30s/2026-11-07-english-08/source/`, output `../nutriai-30s-english08-01.mp4`; ASR on the final mix with `vad_filter=True`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.4 dBTP; 0 freeze events after two motion fixes; captions 0 outside x 90–990 / y 340–520; plate text inside x 90–950; ASR verbatim except the brand on base.en ("cow meter"; small.en "Cal Meter"; same CTA take as english-06/07). See `production/30s/2026-11-07-english-08/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 16. Batch 2026-11-08-english-09, avocado vs cucumber, 100 g edible portion each (CalMeter; English)
- Pre-check: repo/branch confirmed, origin at 4d458c9, no active job; avocado/cucumber only listed as ideas in 08, never produced. The Instagram performance sheet is not in the repo/chat; its approved direction (fast hook, concrete payoff, short CTA) applied as stated, no causal claims.
- Facts: USDA FDC 171705 avocado (160 kcal, 14.7 g fat, 6.7 g fibre, 73.2 g water / 100 g flesh) and FDC 168409 cucumber with peel (15 kcal, 0.11 g fat, 0.5 g fibre, 95.2 g water); FAO FNP 77 fat 9 kcal/g (USDA factor 8.37 → fat ≈ 123 of 160 kcal); 160 kcal ≈ 1 067 g cucumber ≈ 3½ × 301 g. Details: `context/22-production-30s-english09-avocado.md`.
- Decisions: english-08 renderer parts + Meshline voice + accepted mix reused; CTA = cached accepted take; 100 g jars that turn from grams into kcal explain energy density; calorie balance for the portion takeaway; first voice pass (28.9 s) tightened to 24.8 s.
- Commands: as in section 9, from `production/30s/2026-11-08-english-09/source/`, output `../nutriai-30s-english09-01.mp4`; ASR on the final mix with `vad_filter=True`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events; captions 0 outside x 90–990 / y 340–520; plate text inside x 90–950; ASR verbatim except the brand on base.en ("cow meter"; small.en "Cal Meter"; cached CTA take). See `production/30s/2026-11-08-english-09/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 17. Batch 2026-11-09-english-10, cooked vs dry-roasted chickpeas (CalMeter; English)
- Pre-check: repo/branch confirmed, origin at 0cb1b29, no active or unfinished job. Hindi #04 covered cooked chickpeas alone; roasting/water removal/snack portions were new, so the requested topic was used. Performance sheet not in repo/chat; its approved direction applied as stated, no analytics quoted.
- Facts: USDA FDC 173757 cooked, boiled, no salt (164 kcal, 8.86 g protein, 60.2 g water / 100 g); no USDA entry for home dry-roasted chickpeas, so roasted values come from cooked dry matter (cross-checked with dried FDC 173756 and Foundation FDC 2644282): ≈ 380 kcal, ≈ 20 g protein / 100 g at ≈ 8 % water (ranges for 3–10 %); 100 g cooked → ≈ 42 g; 30 g roasted ≈ 70 g cooked ≈ 115 kcal; 28–30 g label servings from USDA Branded Foods. Details: `context/23-production-30s-english10-chickpeas.md`.
- Decisions: english-09 renderer parts + Meshline voice + accepted mix reused; CTA = cached accepted take; roasting shown on a kitchen scale; roasted bars built from copies of the cooked bar; snack dishes pair the same chickpeas; preparation labelled everywhere.
- Commands: as in section 9, from `production/30s/2026-11-09-english-10/source/`, output `../nutriai-30s-english10-01.mp4`; ASR on the final mix with `vad_filter=True`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.4 dBTP; 0 freeze events; captions 0 outside x 90–990 / y 340–520; plate text inside x 90–950; ASR verbatim except the brand on base.en ("cow meter"; small.en "Cal Meter"); a masking page sound before "Per" fixed. See `production/30s/2026-11-09-english-10/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 18. Batch 2026-11-09-english-11, a medium baked potato with skin, then butter (CalMeter; English)
- Pre-check: repo/branch confirmed, origin at 2beaad2, no active or unfinished job; potato only an idea in 08, never produced. Performance sheet not in repo/chat; its approved direction applied as stated, no analytics quoted.
- Facts: USDA FDC 170093 potato, baked, flesh and skin, no salt (93 kcal, 21.15 g carbohydrate, 2.2 g fibre, 535 mg potassium / 100 g; medium = 173 g → ≈ 161 kcal, 37 g, 3.8 g, 926 mg); FDC 173410 butter, salted (717 kcal, 81.1 g fat / 100 g; pat 5 g ≈ 36 kcal, tbsp 14.2 g ≈ 102 kcal, 2 tbsp ≈ 204 kcal). Details: `context/24-production-30s-english11-potato.md`.
- Decisions: english-10 renderer parts + Meshline voice + accepted mix reused; CTA = cached accepted take; hook = potato splitting open + a tablespoon of butter melting in; a potato-vs-butter ledger with per-row bars; stacked bars for three butter portions on the same potato; no good/bad framing.
- Commands: as in section 9, from `production/30s/2026-11-09-english-11/source/`, output `../nutriai-30s-english11-01.mp4`; ASR on the final mix with `vad_filter=True`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events; captions 0 outside x 90–990 / y 340–520; plate text inside x 90–950; ASR verbatim except the brand on base.en ("cow meter"; small.en "Cal Meter"). See `production/30s/2026-11-09-english-11/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 19. 2026-11-11: approved feedback rules persisted + english-12 popcorn (CalMeter; English)
- Rules: the user's approved feedback (Published apps, Satisfied? column, read 2026-11-11) saved as `context/25-feedback-rules-2026-11-11.md` and linked from `11-production-format.md` (story structure thumbnail → hook → super hook → build-up + proof → payoff → CTA; captions inside x 100–900 / y 230–1500; large brief labels, one visual idea at a time; separate thumbnail with 2–4 words; return to egg/avocado-era composition; verified facts with sources in notes; honest QA reporting).
- Pre-check: repo/branch confirmed, origin at 78bec1c, no active or unfinished job; popcorn never covered. Inspected the actual egg (english-07) and avocado (english-09) sheets; no dragonfruit episode exists in this app.
- Facts: USDA FNDDS 2708219 air-popped (1 cup 8 g, 385 kcal/100 g) and 2708221 oil-popped (1 cup 11 g, 498 kcal/100 g); SR 173410 butter (1 tbsp 14.2 g, 717 kcal/100 g); SR 169655 sugar (1 tbsp ≈ 12.5 g, 387 kcal/100 g); Virot & Ponomarenko 2015 (≈ 180 °C, pressure vessel, 8× less dense). Details: `context/26-production-30s-english12-popcorn.md`.
- Commands: as in section 9, from `production/30s/2026-11-11-english-12/source/`, output `../nutriai-30s-english12-01.mp4`; thumbnail `node render.mjs --thumb` → `../nutriai-30s-english12-thumbnail.png`; ASR on the final mix with `vad_filter=True`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events; captions 0 outside x 100–900 / y 230–1500; labels inside x 100–980; ASR verbatim (base.en "calmetre", small.en "Cal Meter"). Machine checks only; no human watch/listen. See `production/30s/2026-11-11-english-12/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 20. Batch 2026-11-13, english-13 rice: water changed the number (CalMeter; English)
- Pre-check: repo/branch confirmed, origin at 0718e07, no active or unfinished job; rice only an idea in 08, never produced (related water-removal episodes english-08/10 noted; this is water added by cooking). Latest approved feedback (context/25) applied; prior popcorn subject and narration discarded.
- Facts: USDA SR Legacy FDC 169756 raw long-grain white rice (365 kcal, 11.6 g water / 100 g) and FDC 169757 cooked without salt (130 kcal, 68.4 g water); calculated 50 g dry → ≈ 140 g cooked, ≈ 182 kcal both, dry label on cooked ≈ 511 kcal (2.8×). Details: `context/27-production-30s-english13-rice.md`.
- Commands: as in section 9, from `production/30s/2026-11-13-english-13/source/`, output `../nutriai-30s-english13-01.mp4`; thumbnail `node render.mjs --thumb` → `../nutriai-30s-english13-thumbnail.png`; ASR on the final mix with `vad_filter=True`.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events (also at the stricter scan); captions 0 outside x 100–900 / y 230–1500; labels inside x 100–980; ASR verbatim apart from the "weigh"/"way" homophone. Machine checks only; no human watch/listen. See `production/30s/2026-11-13-english-13/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 21. Batch 2026-11-14, english-14 edamame vs green peas (CalMeter; English)
- Pre-check: repo/branch confirmed, origin at 57c1084, no running or unfinished job. Requested "peanuts vs green peas" overlapped english-06 (peanuts, "about half fat") → per the overlap rule, edamame replaced peanuts with the same brief criteria; neither edamame nor peas covered before.
- Facts: USDA SR Legacy FDC 168411 edamame, frozen, prepared (121 kcal, 11.9 g protein, 5.2 g fat, 72.8 g water / 100 g; cup 155 g) and FDC 170017 green peas, frozen, boiled, no salt (78 kcal, 5.15 g protein, 0.27 g fat, 79.5 g water; 1/2 cup 80 g); mature seeds FDC 174270 / 172428; edamame = immature soybeans (SDSU Extension, ATTRA). Details: `context/28-production-30s-english14-edamame.md`.
- Decisions: latest approved composition (english-12/13); "edamame" phoneme override /ˌɛdəmˈɑːmeɪ/; masking page sound before "Per" moved and softened.
- Commands: as in section 9, from `production/30s/2026-11-14-english-14/source/`, output `../nutriai-30s-english14-01.mp4`; thumbnail `node render.mjs --thumb` → `../nutriai-30s-english14-thumbnail.png`; ASR on the final mix with base.en (VAD) and small.en.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events (also strict); captions 0 outside x 100–900 / y 230–1500; labels inside x 100–980 and above y 1500; small.en verbatim on the full mix. Machine checks only; no human watch/listen. See `production/30s/2026-11-14-english-14/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 22. Batch 2026-11-15, english-15 honey vs sugar by the tablespoon (CalMeter; English)
- Pre-check: repo/branch confirmed, origin at a659dcc, no running or unfinished job. Requested avocado vs apple overlapped english-09 (avocado, fat ≈ 9 kcal/g, "neither is bad") → honey vs sugar chosen (never covered). New "first frame is critical" feedback persisted as an addendum in `context/25-feedback-rules-2026-11-11.md`.
- Facts: USDA SR Legacy FDC 169640 honey (304 kcal, 17.1 g water / 100 g; tbsp 21 g; cup 339 g) and FDC 169655 granulated sugar (387 kcal / 100 g; tsp 4.2 g; cup 200 g → tbsp 12.5 g); per tablespoon ≈ 64 vs ≈ 48 kcal. Details: `context/29-production-30s-english15-honey.md`.
- Decisions: frame 0 = thumbnail composition with "WHICH SPOON?"; mirrored spoons; T1 reworded ("Gram for gram") for intelligibility; T3–T5 spaced so "But" is heard.
- Commands: as in section 9, from `production/30s/2026-11-15-english-15/source/`, output `../nutriai-30s-english15-01.mp4`; thumbnail `node render.mjs --thumb` → `../nutriai-30s-english15-thumbnail.png`; ASR base.en (VAD) + small.en text-only (word-timestamp alignment crashed on this file).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 freeze events (also strict); captions 0 outside x 100–900 / y 230–1500; labels inside x 100–980 and above y 1500; small.en verbatim. Machine checks only; no human watch/listen. See `production/30s/2026-11-15-english-15/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 23. Batch 16 (2026-11-15), english-16 dark vs milk chocolate (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; repo/branch confirmed, origin at 0afca7a (batch 15), no running or unfinished job; batch 15 not repeated. Requested grapes vs raisins was english-08 (and water removal also carried english-10/13) → dark vs milk chocolate chosen (never covered). Egg (english-07) and avocado (english-09) contact sheets re-inspected for the approved fun/varied direction.
- Facts: USDA SR Legacy FDC 170273 dark chocolate 70–85 % (598 kcal, 42.6 g fat, 24.0 g sugars / 100 g) and FDC 167587 milk chocolate (535 kcal, 29.7 g fat, 51.5 g sugars); 21 CFR 163.111 (chocolate liquor 50–60 % cacao fat); FAO FNP 77 factors (fat 9, carbohydrate 4 kcal/g); 30 g ≈ 179 vs ≈ 161 kcal. Details: `context/30-production-30s-english16-chocolate.md`.
- Decisions: frame 0 = thumbnail composition with "MORE CALORIES?"; story reordered so the takes fit (answer first, sugar as the open question, cocoa butter + 9 vs 4 as proof); new hero assets in code (bars with sleeves, sugar cubes, cacao pod, cocoa-butter blocks, energy coins); sugar cubes retimed onto "less than half the sugar" after the contact-sheet review.
- Commands: from `production/30s/2026-11-15-english-16/source/`: `python audio/voice_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin> script.json audio/voice-takes` (T6 = cached CTA take) → `python audio/mix.py` → `node render.mjs` → two-pass loudnorm (I −15, TP −1.5, linear) → mux AAC 192k 48 kHz `-t 30` to `../nutriai-30s-english16-01.mp4`; thumbnail `node render.mjs --thumb` → RGB PNG `../nutriai-30s-english16-thumbnail.png`; ASR base.en (VAD) + small.en (word timestamps).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.1 LUFS, −1.5 dBTP; 0 black, 0 freeze events (also strict); captions 0 outside x 100–900 / y 230–1500; labels inside x 100–980 / y 480–1500; small.en verbatim incl. "CalMeter". Machine checks only; no human watch/listen. See `production/30s/2026-11-15-english-16/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 24. Batch 17 (2026-11-15), english-17 watermelon wedge vs raisins, "SIZE LIES" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; repo/branch confirmed, origin at 6338780 (batch 16), no running or unfinished job; batch 16 not repeated. Watermelon never covered → requested topic used (raisins in english-08 and "water has no calories" in english-09 noted and kept distinct).
- Facts: USDA SR Legacy FDC 167765 watermelon (30 kcal, 91.4 g water / 100 g; wedge 286 g edible flesh, refuse 48 %) and FDC 168165 raisins, dark, seedless (299 kcal / 100 g; 1 oz = 28.35 g = 60 raisins); SR28 doc: household weights are edible portions; FAO FNP 77 energy components. Wedge ≈ 86 kcal, ounce ≈ 85 kcal. Details: `context/31-production-30s-english17-watermelon.md`.
- Decisions: frame 0 = thumbnail composition with "SIZE LIES"; brighter card + colour glows; wedge weight voiced and labelled as flesh after the SR28 edible-portion check (line 2 re-voiced, later lines moved); ghost wedge rendered off-screen to avoid muddy translucency.
- Commands: from `production/30s/2026-11-15-english-17/source/`: `python audio/voice_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin> script.json audio/voice-takes` (T6 = cached CTA take) → `python audio/mix.py` → `node render.mjs` → two-pass loudnorm (I −15, TP −1.5, linear) → mux AAC 192k 48 kHz `-t 30` to `../nutriai-30s-english17-01.mp4`; thumbnail `node render.mjs --thumb` → RGB PNG `../nutriai-30s-english17-thumbnail.png`; ASR base.en (VAD) + small.en (word timestamps).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.4 dBTP; 0 black, 0 freeze events (also strict); captions 0 outside x 100–900 / y 230–1500; labels inside x 100–980 / y 480–1500; all captions within ±0.21 s; small.en verbatim. Machine checks only; no human watch/listen. See `production/30s/2026-11-15-english-17/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 25. Batch 18 (2026-11-15), english-18 passion fruit, "JEWELS YOU CAN EAT" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; repo/branch confirmed, origin at 7c1c0a9 (batch 17), no running or unfinished job; batch 17 not repeated. Requested pomegranate was production #03 → purple passion fruit chosen (never covered; fibre angle). Egg episode source and egg/avocado sheets re-opened; no dragonfruit episode exists in this app.
- New approved feedback persisted: `context/25-feedback-rules-2026-11-11.md` addendum "full-frame, no cream card" (no cream chart-only layouts or rigid boxed cards; full-bleed bright scenes; outlined bright type; white outlined captions; white CTA wordmark).
- Facts: USDA SR Legacy FDC 169108 passion fruit, purple, raw (97 kcal, 10.4 g fibre / 100 g; shell 48 % refuse; 1 fruit = 18 g edible) and FDC 171688 apple with skin (2.4 g fibre / 100 g); one fruit ≈ 17 kcal, ≈ 1.9 g fibre. Details: `context/32-production-30s-english18-passionfruit.md`.
- Commands: from `production/30s/2026-11-15-english-18/source/`: `python audio/voice_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin> script.json audio/voice-takes` (T6 = cached CTA take) → `python audio/mix.py` → `node render.mjs` → two-pass loudnorm (I −15, TP −1.5, linear) → mux AAC 192k 48 kHz `-t 30` to `../nutriai-30s-english18-01.mp4`; thumbnail `node render.mjs --thumb` → RGB PNG; ASR base.en (VAD, word timestamps) + small.en (text only; its word alignment crashes on this file).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 black, 0 freeze events (also strict); captions 0 outside x 100–900 / y 230–1500; labels inside x 100–980 / y 480–1500; small.en verbatim (plus a hallucinated line over the closing music, not in the audio). Machine checks only; no human watch/listen. See `production/30s/2026-11-15-english-18/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 26. Batch 19 (2026-11-17), english-19 kiwi, "WHAT'S INSIDE?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; repo/branch confirmed, origin at 08c1b89 (batch 18), no running or unfinished job; batch 18 not repeated. Requested guava was production #02 → green kiwi chosen (never covered; same genre).
- Facts: USDA SR Legacy FDC 168153 kiwifruit, green, raw (61 kcal, 3.0 g fibre, 92.7 mg vitamin C / 100 g; skin 24 % refuse; 1 fruit = 69 g edible), FDC 169097 orange (53.2 mg vitamin C / 100 g), 21 CFR 101.9(c)(8)(iv) vitamin C DV 90 mg; one kiwi ≈ 42 kcal, 64 mg = 71 % DV. Details: `context/33-production-30s-english19-kiwi.md`.
- Decisions: full-frame bright scenes (approved 2026-11-15 addendum); ring label "≈ 70%" to match the narration; on-screen "US DAILY VALUE" for accuracy.
- Commands: from `production/30s/2026-11-17-english-19/source/`: `python audio/voice_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin> script.json audio/voice-takes` (T6 = cached CTA take) → `python audio/mix.py` → `node render.mjs` → two-pass loudnorm (I −15, TP −1.5, linear) → mux AAC 192k 48 kHz `-t 30` to `../nutriai-30s-english19-01.mp4`; thumbnail `node render.mjs --thumb` → RGB PNG; ASR base.en (VAD, word timestamps) + small.en (text only; its word alignment crashes on this file).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.1 LUFS, −1.4 dBTP; 0 black, 0 freeze events (also strict); captions 0 outside x 100–900 / y 230–1500; labels inside x 100–980 / y 480–1500; small.en verbatim. Machine checks only; no human watch/listen. See `production/30s/2026-11-17-english-19/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 27. Continuation 2026-11-18 (new isolated session; account load-balancing expressly authorised) + batch 20, english-20 pistachios, "HALF IS SHELL?" (CalMeter; English)
- Pre-check: CLAUDE.md, START_HERE, context 00–33, the skill and english-19 source reread; origin `claude-video/nutriai` at `46e4873` (english-19); no english-20/21 anywhere → nothing duplicated. Toolchain restored (npm canvas 1.1.0, scratchpad venv kokoro-onnx + faster-whisper 1.2.1, Kokoro model-files-v1.0, USDA bulk files hash-verified). Continuation note: `context/34-continuation-2026-11-18.md` (also records the 2026-11-18 live feedback and how it is applied).
- Facts: USDA SR Legacy FDC 170185 pistachios, dry roasted, no salt (572 kcal, 45.8 g fat, 21.0 g protein, 10.3 g fibre / 100 g kernels; raw 170184 cross-check), SR28 refuse "Shells" 47 %, "1 oz (49 kernels) = 28.35 g"; 100 g in shell = 53 g kernels ≈ 303 kcal; 49 kernels ≈ 162 kcal. Details: `context/35-production-30s-english20-pistachios.md`.
- Decisions: captions 84 px (≥ 66), numbers 136–190 px; whip-pan transitions with motion blur + speed lines; rays/bokeh parallax; squash-and-stretch; playful pistachio and kernel characters with eyes; motion drawn at 30 fps (line boil stays 15 drawings/s); T2 rephrased for intelligibility; CTA = cached accepted take (stored here as T9.wav).
- Commands: from `production/30s/2026-11-17-english-20/source/`: `python audio/voice_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin> script.json audio/voice-takes` → `python audio/mix.py` → `node render.mjs` (≈ 45 s) → `./master.sh` (two-pass loudnorm I −15, TP −1.5, linear; AAC 192k 48 kHz; `-t 30`) → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py > ../qa/sync.txt`; thumbnail `node render.mjs --thumb` → RGB PNG. ASR: the venv's PyAV 19 is incompatible with faster-whisper 1.2.1's decoder, so the scratchpad `asr_takes.py` decodes with FFmpeg to a 16 kHz array (same models).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.4 dBTP; 0 black, 0 freeze (also strict); captions 0 outside x 100–900 / y 230–1500; labels 0 outside x 100–980 / y 480–1500; 25/25 caption lines within ±0.25 s; base.en and small.en verbatim. Machine checks only; no human watch/listen. See `production/30s/2026-11-17-english-20/QA.md`.
- Unresolved: none blocking. Next step: batch 21 (requested roasted vs cooked chickpeas = english-10 → replacement topic, see context/36).

## 28. Batch 21 (2026-11-18), english-21 one coconut, two foods: coconut water vs coconut meat, "WATER OR MEAT?" (CalMeter; English)
- Pre-check: batch 20 finished, pushed (`8f755ff`) and attached first; origin in sync; no running or unfinished job; nothing duplicated. Requested "roasted vs cooked chickpeas: same food, water changes calories per gram" = english-10 (also water-per-gram in english-08/13/17) → coconut water vs coconut meat chosen (never covered; same idea of one food with very different calories per gram; reason in `context/36-production-30s-english21-coconut.md`).
- Facts: USDA SR Legacy FDC 170174 coconut water (19 kcal, 95.0 g water / 100 g; cup 240 g; coconut yields 206 g) and FDC 170169 coconut meat, raw (354 kcal, 47.0 g water, 33.5 g fat / 100 g; medium 397 g; piece 45 g); per coconut ≈ 39 vs ≈ 1 405 kcal; piece ≈ 159 kcal = 3.49 glasses.
- Decisions: english-20 engine reused unchanged (84 px captions, whip-pans, parallax, kinetic numbers, CTA); new heroes: cracked coconut character, glass with a face, meat chunk with a face, beakers, calorie balance (pivot "kcal"), palm fronds; bed transposed down a whole step; foley kept off spoken numbers; CTA = cached accepted take (T9.wav).
- Commands: from `production/30s/2026-11-18-english-21/source/`: `python audio/voice_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin> script.json audio/voice-takes` → `python audio/mix.py` → `node render.mjs` (≈ 40 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py > ../qa/sync.txt` (+ stem-onset check appended for 3 lines); thumbnail `node render.mjs --thumb` → RGB PNG.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 black, 0 freeze (also strict); captions 0 outside x 100–900 / y 230–1500; labels 0 outside x 100–980 / y 480–1500; 26/26 caption lines within ±0.25 s (23 by base.en word timestamps, 3 by voice-stem/take onset); small.en verbatim apart from "Its/It's". Machine checks only; no human watch/listen. See `production/30s/2026-11-18-english-21/QA.md`.
- Unresolved: none blocking. Next step: none requested (batch 21 was the single requested episode).

## 29. Batch 22 (2026-11-19), english-22 what's really inside a pineapple, "MORE THAN SWEET" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; origin `claude-video/nutriai` at `9d8a3ae` (english-21); batches 20/21 complete; nothing pending. Requested "What is really inside a mango?" = production #01 (also pilot 01, 10 s test) → pineapple (never covered; same brief structure). Details: `context/37-production-30s-english22-pineapple.md`. Durable brief decisions saved as the 2026-11-19 addendum in `context/25-feedback-rules-2026-11-11.md` (new CTA wording, caption band y 280–460, one headline at a time, controls-safe zone).
- Facts: USDA SR Legacy FDC 169124 (1.4 g fibre, 47.8 mg vitamin C / 100 g; refuse 49 %; cup chunks 165 g → 78.9 mg = 88 % of the 90 mg US DV); variety records 168193/168194; MedlinePlus vitamin C and fibre pages verified live 2026-11-19.
- Commands: from `production/30s/2026-11-19-english-22/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` → `python audio/mix.py` → `node render.mjs` (≈ 40 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` (+ stem notes) → audio-balance script (inline in QA notes) → `node render.mjs --thumb` → RGB PNG.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.4 dBTP; 0 black, 0 freeze (also strict) after an end-card motion fix; captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 23/23 caption lines within ±0.25 s (20 base.en + 3 voice-stem); small.en verbatim; voice-to-background 15.9 dB median; dense frame review (every 6th frame) on sheets. Machine checks only; no human watch/listen. See `production/30s/2026-11-19-english-22/QA.md`.
- Unresolved: none blocking. Next step: batch 23 (requested popcorn = english-12 → replacement, see context/38).

## 30. Batch 23 (2026-11-21), english-23 does skim milk lose its calcium? "LESS CALCIUM?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 22 was checkpointed (rendered, not committed) → finished first and pushed at `a50ed37`. All topic records read, incl. batch 22's actual subject (pineapple). Requested popcorn = english-12 → milk calcium, whole vs skim (never covered; different question, setting and mechanism from popcorn and pineapple). Details: `context/38-production-30s-english23-milk-calcium.md`.
- Facts: USDA SR Legacy FDC 171265 whole milk (113 mg Ca / 100 g; cup 244 g → 276 mg), FDC 171269 skim (122 mg; cup 245 g → 299 mg), FDC 170859 heavy cream (66 mg / 100 g); US DV 1,300 mg → 21–23 %; MedlinePlus calcium verified live 2026-11-21.
- Commands: from `production/30s/2026-11-21-english-23/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached english-22 CTA take) → `python audio/mix.py` → `node render.mjs` (≈ 36 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` (+ stem note) → audio-balance script → `node render.mjs --thumb` → RGB PNG.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.1 LUFS, −1.4 dBTP; 0 black, 0 freeze (also strict); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 22/22 caption lines within ±0.25 s (21 base.en + 1 voice-stem); small.en verbatim; voice-to-background 15.3 dB median; dense frame review (every 6th frame). Machine checks only; no human watch/listen. See `production/30s/2026-11-21-english-23/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 31. Batch 24 (2026-11-23), english-24 carrots: what does the orange turn into? "ORANGE INTO WHAT?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; remote at `6149353` (english-23 complete); nothing pending. All topic records read, incl. batch 23's actual subject (milk calcium). Requested "same potato: boiled, baked and fried" overlaps english-11 (potato) and the water-loss/added-oil mechanisms (english-07/08/10/11/12/13/17) → carrots and vitamin A (never covered; different question, setting and mechanism from milk). Details: `context/39-production-30s-english24-carrot-vitamin-a.md`.
- Facts: USDA SR Legacy FDC 170393 raw carrots (835 µg RAE vitamin A, 8,280 µg beta-carotene / 100 g; medium 61 g → 509 µg); US DV 900 µg RAE → 92.8 % / 56.6 %; MedlinePlus vitamin A verified live 2026-11-23.
- Commands: from `production/30s/2026-11-23-english-24/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached english-22 CTA take) → `python audio/mix.py` → `node render.mjs` (≈ 30 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` (+ stem notes) → audio-balance script → `node render.mjs --thumb` → RGB PNG.
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 black, 0 freeze (also strict); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 25/25 caption lines within ±0.25 s (20 base.en + 5 voice-stem/word-list), one 0.5 s early caption found and fixed; small.en verbatim; voice-to-background 15.1 dB median; dense frame review (every 6th frame). Machine checks only; no human watch/listen. See `production/30s/2026-11-23-english-24/QA.md`.
- Unresolved: none blocking. Next step: none requested.

## 32. Batch 25 (2026-11-27), english-25 apples: what's in the peel? "WHAT'S IN THE PEEL?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; remote at `d4cf872` (english-24 complete); working tree clean; disk 22 GB free (no cleanup needed). All topic records read, incl. batch 24's actual subject (carrot vitamin A). Requested tahini (spoon serving vs energy density) overlaps english-06 (peanut butter spoon) and the fat-density episodes (english-09/16/20/21) → apple peel fibre (never covered; different question, setting and mechanism). Details: `context/40-production-30s-english25-apple-peel-fibre.md`.
- Facts: USDA SR Legacy FDC 171688 (with skin, 2.4 g fibre / 100 g; medium 182 g → 4.4 g) and FDC 171689 (without skin, 1.3 g; medium 161 g → 2.1 g; 52 % removed); MedlinePlus Fiber verified live 2026-11-27 (review 7/22/2026).
- Commands: from `production/30s/2026-11-27-english-25/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take) → `python audio/mix.py` → `node render.mjs` (≈ 40 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` → `python qa_stem.py "<line>=<s>" …` → `python qa_audio.py` → `node render.mjs --thumb` (thumbnail saved as RGB PNG).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBTP; 0 black, 0 freeze (also strict); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 26/26 caption lines within ±0.25 s (21 base.en + 5 voice-stem); small.en verbatim; voice-to-background median 17.8 dB; dense review every 6th frame + changed spans. No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 33. Batch 26 (2026-11-29), english-26 mushrooms and UV light, "MUSHROOMS SUNBATHE?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; remote at `1ab1cc4` (english-25 complete and pushed; nothing unfinished); no batch-26 folder locally or on the remote; disk 22 GB free (no cleanup needed). All topic records read, incl. batch 25's actual subject (apple peel fibre). Requested raisins vs grapes = english-08 (raisins again in english-17) → mushrooms and UV light / vitamin D (never covered; different question, setting and mechanism). Details: `context/41-production-30s-english26-mushroom-vitamin-d.md`.
- Facts: USDA SR Legacy FDC 169255 (portabella raw, 0.3 µg vitamin D / 100 g) and FDC 170143 (exposed to UV, 28.4 µg; cap 84 g → 23.9 µg = 119 % of the 20 µg DV, eCFR 2026-11-25); MedlinePlus Vitamin D verified live 2026-11-29; NIH ODS blocked (Cloudflare), not used.
- Commands: from `production/30s/2026-11-29-english-26/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T2/T6 carry a one-word phoneme override; T9 = cached CTA take) → `python audio/mix.py` → `node render.mjs` (≈ 36 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` → `python qa_stem.py "<line>=<s>" …` → `python qa_audio.py` → `node render.mjs --thumb` (saved as RGB PNG).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.3 dBFS true peak (ebur128 on the AAC encode); 0 black, 0 freeze (also strict); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 22/22 caption lines within ±0.25 s (14 base.en + 8 voice-stem/energy; one 0.43 s early line found and fixed); small.en verbatim; voice-to-background median 18.2 dB; dense review every 6th frame + changed spans. No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 34. Batch 27 (2026-11-30), english-27 bread vs potato chips sodium, "WHICH IS SALTIER?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 26 complete and pushed (`09d2c49`; MP4 + thumbnail on the remote), so nothing to finish; no batch-27 folder; disk 22 GB free (no cleanup needed). All topic records read, incl. batch 26's actual subject (mushrooms + UV vitamin D). Requested dry vs cooked lentils repeats english-13 (rice) → bread vs chips sodium (never covered as a subject; different question, setting and mechanism). Details: `context/42-production-30s-english27-bread-sodium.md`.
- Facts: USDA SR Legacy FDC 169677 (salted potato chips, 527 mg sodium / 100 g; 28 g → 148 mg) and FDC 174924 (white bread, 490 mg; 29 g slice → 142 mg); FDA "Sodium in Your Diet" and MedlinePlus "Sodium in diet" verified live 2026-11-30; CDC pages unavailable, not used.
- Commands: from `production/30s/2026-11-30-english-27/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take) → `python audio/mix.py` → `node render.mjs` (≈ 35 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` → `python qa_stem.py "<line>=<s>" …` → `python qa_audio.py` → `node render.mjs --thumb` (saved as RGB PNG).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; decode clean; −15.0 LUFS, −1.5 dBFS true peak; 0 black, 0 freeze (default and strict, after a fix); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 23/23 caption lines within ±0.25 s (20 base.en + 3 voice-stem/word list); small.en and base.en verbatim; voice-to-background median 17.2 dB; dense review every 6th frame + the changed span. No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 35. Batch 28 (2026-12-01), english-28 egg white vs yolk protein, "WHITE OR YOLK?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; no render/FFmpeg/TTS/ASR process running; batch 27 complete and pushed (`1a5fd90`); no batch-28 folder; disk 21–22 GB free (no cleanup needed). All topic records read, incl. batch 27's actual subject (bread vs chips sodium). Requested Greek yogurt (strained whey concentrating protein) repeats english-08/10/17 and feedback-05 (paneer) → egg white vs yolk protein (white/yolk split never covered; different question, setting and mechanism; peppers and tofu considered and rejected for data quality). Details: `context/43-production-30s-english28-egg-white-yolk.md`.
- Facts: USDA SR Legacy FDC 172184 (yolk, 15.86 g protein / 100 g) and FDC 172183 (white, 10.90 g); large egg 33 g white → 3.60 g vs 17 g yolk → 2.70 g; cross-check FDC 171287 whole egg 6.28 g.
- Commands: from `production/30s/2026-12-01-english-28/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take) → `python audio/mix.py` → `node render.mjs` (≈ 25 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` → `python qa_stem.py "<line>=<s>" …` → `python qa_audio.py` → `node render.mjs --thumb` (saved as RGB PNG).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean; −15.0 LUFS, −1.4 dBFS true peak; 0 black, 0 freeze (default and strict, after a fix); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 21/21 caption lines within ±0.25 s (19 base.en + 2 voice-stem); small.en and base.en verbatim; voice-to-background median 17.9 dB; dense review every 6th frame + changed spans; frame 0 checked at full size. No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 36. Batch 29 (2026-12-02), english-29 why frozen peas can stay sweet, "FROZEN BUT SWEET?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; no active render; batch 28 complete and pushed (`6bd11b0`); no batch-29 folder; disk 21 GB free. Topic history checked: peas only in english-14 (edamame vs peas); sugar→starch, blanching/freezing and taste vs nutrition never covered → requested topic kept. Details: `context/44-production-30s-english29-frozen-peas.md`.
- Facts: Illinois Extension (Peas: up to 40 % of sugar converts in a few hours, even refrigerated), NCHFP (Blanching Vegetables: stops enzyme actions; peas 1 1/2 min), Rickman et al. 2007 (processing arrests respiration), USDA FDC 170419 / 170016 (81 vs 77 kcal / 100 g). UC Davis Postharvest blocked (Cloudflare), not used.
- Thumbnail: two frame-zero candidates (`node render.mjs --thumb`, `--thumb --candB`) compared on a phone-grid sheet; A (one dominant iced pod on navy) won and is the only export; evidence in `qa/thumbnail-candidates/`.
- Commands: from `production/30s/2026-12-02-english-29/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` → `python audio/mix.py` → `node render.mjs` (≈ 4 min, canvas blur) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` → `python qa_stem.py "<line>=<s>" …` → `python qa_audio.py` → `node render.mjs --thumb` (saved as RGB PNG).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean; −15.1 LUFS, −1.5 dBFS true peak; 0 black, 0 freeze (default and strict); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 24/24 caption lines within ±0.25 s (22 base.en + 2 voice-stem); small.en and base.en verbatim; voice-to-background median 18.3 dB; dense review every 6th frame + changed spans. No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 37. Batch 30 (2026-12-03), english-30 iceberg vs romaine, "JUST WATER?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; no active render; batch 29 complete and pushed (`a0c2ae4`); no batch-30 folder; disk 21 GB free. Requested toasted bread (water loss lowers weight, energy unchanged) repeats english-08/10/13/17 and bread was english-27 → iceberg vs romaine folate (never covered; different from batch 29's frozen peas). Details: `context/45-production-30s-english30-lettuce-folate.md`.
- Facts: USDA SR Legacy FDC 169247 (romaine: 94.6 g water, 136 µg DFE folate / 100 g) and FDC 169248 (iceberg: 95.6 g, 29 µg); DV 400 µg DFE (eCFR 2026-11-30) → 34 % vs 7 %; MedlinePlus Folic Acid verified live 2026-12-03.
- Thumbnail: two frame-zero candidates (`--thumb`, `--thumb --candB`) compared at 160 px and in a phone grid; A (iceberg lettuce at sea) won and is the only export; evidence in `qa/thumbnail-candidates/`.
- Commands: from `production/30s/2026-12-03-english-30/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T3–T5 carry a one-word phoneme override; T9 = cached CTA) → `python audio/mix.py` → `node render.mjs` (≈ 30 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` → `python qa_stem.py "<line>=<s>" …` → `python qa_audio.py` → `node render.mjs --thumb` (saved as RGB PNG).
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean; −15.0 LUFS, −1.2 dBFS true peak (ebur128 on the AAC encode); 0 black, 0 freeze (default and strict); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 22/22 caption lines within ±0.25 s (15 base.en + 7 voice-stem); small.en and base.en verbatim; voice-to-background median 19.4 dB; dense review every 6th frame + changed spans. No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 38. Batch 31 (2026-12-04), english-31 lentils + lemon, plant iron and vitamin C, "ADD A SQUEEZE?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; no active render; batch 30 complete and pushed (`d523969`); no batch-31 folder; disk 21 GB free. Requested whole orange vs juice repeats Hindi-03 (orange) and production #03 pomegranate (whole vs bottled juice fibre) → lentils + lemon (iron never a subject; the vitamin-C/iron link was only a one-line aside in papaya and pineapple, disclosed). Details: `context/46-production-30s-english31-lentils-iron.md`.
- Facts: USDA SR Legacy FDC 172421 (boiled lentils, 3.33 mg iron / 100 g; 1 cup 198 g → 6.59 mg), US DV 18 mg (eCFR 2026-11-30) → 36.6 %; MedlinePlus Iron and Iron in diet verified live 2026-12-04 (hemoglobin carries oxygen; plant iron harder to absorb; vitamin C foods incl. citrus and tomatoes increase absorption).
- Thumbnail: two frame-zero candidates (`--thumb`, `--thumb --candB`) compared at 160 px and in a phone grid; A (lemon squeeze over a lentil bowl on dark teal) won and is the only export; evidence in `qa/thumbnail-candidates/`.
- Commands: from `production/30s/2026-12-04-english-31/source/`: `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take) → `python audio/mix.py` → `node render.mjs` (≈ 35 s) → `./master.sh` → `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` → `python3 qa_sync.py` → `python qa_stem.py "<line>=<s>" …` → `python qa_audio.py` → `node render.mjs --thumb` (saved as RGB PNG).
- Fixes: 27 headline runs past x 940 → eight labels narrowed to 680 px; absorption nuggets enlarged (6 × 64 px); stale pixels in the zoom-dive margins (frames 316–323) → incoming-scene gradient painted under the dive; CTA boing moved off the end of "CalMeter".
- Verification: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean; −15.0 LUFS, −1.5 dBFS true peak; 0 black, 0 freeze (default and strict); captions 0 outside x 100–900 / y 280–460; labels/CTA 0 outside x 100–940 / y 480–1450; 25/25 caption lines within ±0.25 s (20 base.en + 5 voice-stem); small.en and base.en verbatim; voice-to-background median 19.3 dB; dense review every 6th frame + changed spans. No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 39. Batch 32 (2026-12-05), english-32 soybeans → tofu, where the protein and fibre go, "WHERE'S THE FIBRE?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 31 complete and pushed (`d0e2b13`); no batch-32 folder.
- Topic: the request was kept. Tofu, okara and soy milk were never delivered, and processing keep-vs-remove was never covered. Angle: equal-calorie household portions plus the okara straining mechanism. Partial overlaps disclosed: english-14 edamame, the pomegranate juice line, feedback-05 paneer, english-28's rejected tofu-calcium idea. Details: `context/47-production-30s-english32-soy-tofu.md`.
- Facts: USDA SR Legacy FDC 174271 (boiled soybeans; 1 cup 172 g) and FDC 172448 (firm tofu, nigari; 1/2 cup 126 g). 1/3 cup soybeans = 98.6 kcal, 10.4 g protein, 3.44 g fibre; 1/2 cup tofu = 98.3 kcal, 11.4 g protein, 1.13 g fibre. Process from Joo et al. 2023 (*Foods* 12:3004) and IFT *Food Technology* 2016. Excerpts hashed in `research/`.
- Thumbnail: two frame-zero candidates (`--thumb`, `--thumb --candB`) compared at 160 px and in a phone grid. A won (tofu shrugging with one fibre rope beside a soybean with three, dark indigo) and is the only export. B (okara bundle over a pot) read as an onion. Evidence in `qa/thumbnail-candidates/`.
- Commands, from `production/30s/2026-12-05-english-32/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 37 s)
  - `./master.sh`
  - `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
  - `python3 qa_sync.py`
  - `python qa_stem.py "<line>=<s>" …`
  - `python qa_audio.py`
  - `node render.mjs --thumb` (saved as an RGB PNG)
- Fixes:
  - Okara phoneme override; T5 reworded for ASR clarity.
  - Thumbnail and payoff redrawn away from onion-like shapes; payoff mirrors the hook with block pedestals.
  - Jug redrawn as glass; the strainer lifts out during the pan.
  - The "PRESSED" overlap cleared.
  - 151 out-of-zone label runs → 0 (headlines moved down 25–30 px, cups moved inward, three-column towers).
  - Calorie badges corrected to 99 (soybeans) and 98 (tofu).
  - Bed −1.3 dB and quieter transition foley.
- Verification:
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.5 dBFS true peak.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 outside x 100–900 / y 280–460; labels and CTA 0 outside x 100–940 / y 480–1450.
  - Sync: 28/28 caption lines within ±0.25 s (27 base.en + 1 voice-stem).
  - ASR: small.en (cut at 29.2 s) and base.en verbatim. small.en on the full file hallucinates a sentence over the music-only tail; the voice stem is silent there.
  - Audio balance: voice-to-background median 18.7 dB; 1 word-edge window under 6 dB.
  - Visual: dense review of every 6th frame plus the badge span on the final encode.
  - No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 40. Batch 33 (2026-12-06), english-33 canned pink salmon vs light tuna, omega-3s per the same 3 oz, "WHICH CAN?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 32 complete and pushed (`71de0d90`); no batch-33 folder.
- Topic: the requested plain vs strained yogurt was **replaced as a repeat**. english-28 (`43`) had rejected the same whey-straining idea, and batch 32 showed straining and pressed curds. Replacement: canned pink salmon vs light tuna in water, omega-3s (EPA + DHA) in the same 3 oz serving. A word-boundary search found no earlier fish, salmon, tuna or omega-3. Details: `context/48-production-30s-english33-salmon-tuna-omega3.md`.
- Facts:
  - USDA SR Legacy FDC 175175 (canned pink salmon, drained) and FDC 173709 (light tuna in water, drained); SR28 rows for nutrients 629/621/631/851.
  - Per 85 g: salmon EPA + DHA 915 mg, fat 4.27 g, 117 kcal; tuna 190 mg, 0.82 g, 73 kcal. Ratio 4.8×; +44 kcal.
  - MedlinePlus "Omega-3 fats - Good for your heart" (reviewed 4/30/2026) for type of fat, brain cells and "from your diet". NIH ODS blocked automated access and is not cited.
- Thumbnail: two frame-zero candidates (`--thumb`, `--thumb --candB`) compared at 160 px and in a 3×3 feed of this app's earlier thumbnails (`source/qa_thumbs.py`).
  - A won: drop cluster over the salmon can, "WHICH CAN?"; subject spread 0.230 vs 0.218.
  - B (gauge tubes, "SAME 3 OZ?") read as a bar chart.
  - Frame 0 equals the thumbnail below the headline (pre-encode diff 0.0).
- Commands, from `production/30s/2026-12-06-english-33/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 28 s)
  - `./master.sh`
  - `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
  - `python3 qa_sync.py`
  - `python qa_stem.py "Why? Omega-3s=10.6" "to build=19.66" "Track your nutrition=26.0"`
  - `python qa_audio.py`
  - `node render.mjs --thumb [--candB]`
  - `python3 qa_thumbs.py`
- Fixes:
  - T2 comma ("Light tuna, in water") for ASR; T6 re-voiced "forty-four" to match the badges.
  - Gauge drops two per row (r ≈ 23 px); fork enlarged.
  - "200 mg" chip moved 24 px left (13 out-of-zone runs → 0).
  - Breathing, bob and blinks after the dive (strict freeze at 11.9 s → 0).
  - Hook drop bob anchored to frame 0; thumbnail subjects enlarged; big headline lowered 18 px.
- Verification:
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.5 dBFS true peak.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 outside x 100–900 / y 280–460; labels and CTA 0 outside x 100–940 / y 480–1450.
  - Sync: 24/24 caption lines within ±0.25 s (21 base.en + 3 voice-stem).
  - ASR: small.en verbatim (29.2 s cut and full file, no tail hallucination); base.en verbatim except the brand ("cow meter").
  - Audio balance: voice-to-background median 20.8 dB; 1 word-edge window under 6 dB.
  - Visual: dense review of every 6th frame on the final encode.
  - No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 41. Batch 34 (2026-12-09), english-34 roasted chicken breast, skin on vs skin off, "SKIN ON / OR OFF?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 33 complete and pushed (`0e556fc3`); no batch-34 folder.
- Topic (creative decision): the requested fresh grapes vs raisins was **replaced as a repeat** of english-08 (`21`); its water-leaving mechanism also drove english-10 and english-17, and english-26 had already refused the same request. Replacement: roasted chicken breast, skin on vs skin off, per 100 g and per USDA half breast. A search of every context note and production folder found no chicken, poultry or turkey. Partial overlap with english-25 (peel removal, for fibre) disclosed. Details: `context/49-production-30s-english34-chicken-skin.md`.
- Facts:
  - USDA SR Legacy FDC 171075 (meat and skin, roasted) and FDC 171477 (meat only, roasted); SR28 rows, household weights (98 g and 86 g per ½ breast) and refuse (19 % bone, 9 % skin). Cross-check FDC 171055 (skin only).
  - Per 100 g fat 7.78 vs 3.57 g (2.18×); per half breast 193.1 vs 141.9 kcal (−51.2); skin 12 g carrying 4.55 of 7.62 g fat (59.7 %); protein 29.80 vs 31.02 g per 100 g.
  - MedlinePlus "Facts about saturated fats" (reviewed 4/30/2026), context only. No health claim spoken.
- Thumbnail: two frame-zero candidates compared at 160 px and in a 3×3 feed of english-26..33.
  - A won: one breast lifting its skin, "SKIN ON / OR OFF?"; tonal spread 0.303 vs 0.289; burgundy distinct from navy neighbours.
  - B (side-by-side fat stacks, "WHICH / BREAST?") read as a small bar chart.
  - Frame 0 equals the thumbnail below the headline (pre-encode rows 900–1920 diff 0.0).
- Commands, from `production/30s/2026-12-09-english-34/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 35 s)
  - `./master.sh`
  - `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
  - `python3 qa_sync.py > ../qa/sync.txt`
  - `python qa_stem.py "Gram for gram,=3.6" "Protein?=19.0" "Track your nutrition=26.0" > ../qa/sync-stem.txt`
  - `python qa_audio.py > ../qa/audio-balance.txt`
  - `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
  - `python qa_thumbs.py`
- Fixes:
  - T2 "Half a breast" → "A half breast" (ASR heard "abreast").
  - Breast redrawn (it read as a bread bun): teardrop fillet, bumpy glossy skin with fat layer, pick flag, garnish, outward-bent holding arm.
  - Hook skin lift 250 → 165 px and hero moved down 35 px (skin touched the headline).
  - Skin scale blank until "twelve grams"; flame counts start on their first visible frame.
  - Bounds: 156 label runs out → kinetic maxW 680, "OVER ½ THE FAT", scales/characters raised 30–40 px; then "PROTEIN / 100 g" and "≈ SAME" tightened → 0.
  - Caption "the fat." 5 frames earlier; thumbnail headline lowered (ink y 482–814); `qa_thumbs.py` excludes its own episode.
- Verification:
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.5 dBFS true peak, LRA 3.4.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 of 1 144 runs outside x 100–900 / y 280–460; labels 0 of 2 269 and CTA 0 of 106 outside x 100–940 / y 480–1450.
  - Sync: 28/28 caption lines within ±0.25 s (25 base.en + 3 voice-stem).
  - ASR: small.en verbatim (29.2 s cut and full file) apart from "flavor"/"Cal Meter"; base.en verbatim except the brand ("cow meter").
  - Audio balance: voice-to-background median 20.6 dB; 0 windows under 6 dB; no foley on spoken numbers.
  - Visual: dense review of every 6th frame on the final encode, plus contact sheet and transition strips.
  - No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 42. Batch 35 (2026-12-11), english-35 spinach raw vs cooked, volume per gram, "6 CUPS / = 1 CUP?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 34 complete and pushed (`ea685873`); no batch-35 folder.
- Topic (creative decision):
  - The requested popcorn volume per gram was **replaced as a repeat** of english-12 (`26`: kernel to bowl, steam and starch foam, "count the grams, not the size"). Batch 23 (`38`) had already refused a popcorn request.
  - Replacement: spinach, raw vs cooked (boiled, drained), volume per gram. Same genre with the opposite direction (shrinking) and a new mechanism (turgor loss and trapped air).
  - Spinach was only idea 8 in `08`, never produced. Overlaps disclosed: english-12's lesson, english-30 (lettuce, a leafy green), english-13 (rice, cooked vs dry).
  - Details: `context/50-production-30s-english35-spinach-volume.md`.
- Facts:
  - USDA SR Legacy FDC 168462 (raw, 1 cup = 30 g) and FDC 168463 (cooked, boiled, drained, 1 cup = 180 g). SR28 rows saved.
  - 23 kcal per 100 g for both; per cup 6.9 vs 41.4 kcal (6.0×); 6 × 30 g = 180 g.
  - Mechanism: Gonzalez & Barrett 2010 (PMC2995313): heat alters cell membranes, tissue softens through loss of turgor pressure and purging of occluded air. General plant tissue.
  - Not claimed: a cooking yield, vitamin/mineral changes, health effects.
- Thumbnail: two frame-zero candidates compared at 160 px and in a 3×3 feed of english-27..34.
  - A won: level balance, six raw cups vs one cooked cup, "6 CUPS / = 1 CUP?"; tonal spread 0.249 vs 0.242, subject band 0.253 vs 0.241.
  - B (two cups with flames 7/41, "SAME / CUP?") gave the answer away.
  - A top vignette took the headline background from 0.444 to 0.268. Frame 0 equals the thumbnail below the headline (pre-encode rows 900–1920 diff 0.0).
- Commands, from `production/30s/2026-12-11-english-35/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 45 s)
  - `./master.sh`
  - `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
  - `python3 qa_sync.py > ../qa/sync.txt`
  - `python qa_stem.py "weigh the same as=1.6" "raw or cooked.=15.95" "Track your nutrition=27.0"`
  - `python qa_audio.py > ../qa/audio-balance.txt`
  - `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
  - `python qa_thumbs.py`
- Fixes:
  - T6 "a cup isn't a cup" → "a cup is not a cup" (both ASR models heard "is in"; 4 variants tested).
  - Bounds: 65 runs out ("?" at y 450) → "?" at y 705; then 43 runs out (HEAT / AIR OUT / LIMP! under pops) → labels at y 650/655; after the 6 % hero scale the "180 g" chip reached x 957 → chips moved inward → 0.
  - Hook chips moved from y 1460 onto the balance base.
  - Dive transition: HEAT fades before the zoom, centred on the leaves, lilac fill instead of a dark border.
  - Air bubbles enlarged; CTA leaf raised off the seal; per-gram raw mound 300 → 250.
  - SOURCES/calculations: an unverified cooking-yield remark removed.
- Verification:
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.5 dBFS true peak, LRA 2.6.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 of 1 235 runs outside x 100–900 / y 280–460; labels 0 of 1 577 and CTA 0 of 106 outside x 100–940 / y 480–1450; thumbnail candidates 0 out.
  - Sync: 29/29 caption lines within ±0.25 s (25 base.en + 4 voice-stem).
  - ASR: small.en verbatim on the 29.2 s cut apart from "cal meter"; base.en verbatim except "calmetre". small.en on the full file appends an invented closing phrase over the silent tail (voice stem silent there).
  - Audio balance: voice-to-background median 19.7 dB; tightest window 4.7 dB at 14.5 s (onset of "twenty-three"); no clipping.
  - Visual: dense review of every 6th frame on the final encode, plus contact sheet and transition strips.
  - No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 43. Batch 36 (2026-12-12), english-36 broccoli boiled vs steamed, vitamin C seeping into the cooking water, "LOST IN / THE POT?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 35 complete and pushed (`53f2008d`); no batch-36 folder.
- Decision (topic): the requested dry vs cooked pasta (water uptake, portion weight) repeats english-13 (rice, dry vs cooked, 50 g → ≈ 140 g), and batch 27 already refused dry vs cooked lentils for that reason. Replaced by broccoli, boiled vs steamed (vitamin C dissolves into the cooking water), never a subject; cooking losses of a vitamin never covered. Overlaps disclosed: english-13, english-30, english-35.
  - Details: `context/51-production-30s-english36-broccoli-vitamin-c.md`.
- Facts:
  - USDA SR Legacy FDC 170379 (raw: vitamin C 89.2 mg / 100 g, n 19; 34 kcal) and FDC 169967 (boiled, drained: 64.9 mg, n 2; 35 kcal); 27.2 % lower; water 89.30 vs 89.25 g. SR28 rows saved.
  - Yuan et al. 2009 (PMC2722699): 5 min boiling −33 % vitamin C; steaming no significant loss; leaching into the water. MedlinePlus Vitamin C: water-soluble; cooking can reduce it (and steaming may, so the claim says "in one lab test").
  - NIH ODS 403 (not cited); USDA retention table not extractable (not used).
  - Not claimed: health effects, other vegetables or methods, that steaming keeps all of it.
- Thumbnail: two frame-zero candidates compared at 160 px and in a 3×3 feed of english-28..35.
  - A won: one broccoli in a glass pot with vitamin C beads loose in the water, "LOST IN / THE POT?", raspberry stage.
  - B (steamer vs boiling pot, "STEAM / OR BOIL?") measured slightly higher (spread 0.256 vs 0.245; subject band 0.249 vs 0.232) but splits the frame into two small competing subjects.
  - The first A (violet, "WHERE'S / THE C?") echoed english-32's violet "WHERE'S THE FIBRE?", so stage and headline changed. Frame 0 equals the thumbnail below the headline (rows 900–1920 diff 0.000).
- Commands, from `production/30s/2026-12-12-english-36/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 40 s)
  - `./master.sh`
  - `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
  - `python3 qa_sync.py > ../qa/sync.txt`
  - `python qa_stem.py "and about a quarter=1.1" "Per 100 grams,=10.2" "Calories?=16.1" "and keep more=24.9" "Track your nutrition=27.0"`
  - `python qa_audio.py > ../qa/audio-balance.txt`
  - `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
  - `python qa_thumbs.py`
- Fixes:
  - Voice: "leaches" → "seeps" (heard "leeches"); "keep more of the C" → "keep more vitamin C" (heard "the sea"); T2/T5 shortened.
  - Render: missing `flame()` added; underwater and lab-pot beads drawn over the water veil; dissolve wobble reduced; seeping beads aimed at the sides; USDA scene enlarged; hook scaled 1.1; motion added to static stretches.
  - Bounds: "KEPT ✓" inward; labels follow the camera x with lean ±45; "STEAM?" 150 px; lab group 0.86 at counter 1362; big thumbnail lines +10 px → 0 out.
  - Frame 0 vs thumbnail: still pose now uses the frame-0 bead bob (0.33 → 0.000).
  - Test tubes lost their outline and showed a black dot once filled (stroke hit the last bubble path) → tube path rebuilt before the stroke; found in the dense review of the final encode, video re-rendered.
  - Steam hiss 0.8 → 0.55 s so it ends before "no".
- Verification:
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.5 dBFS true peak, LRA 3.1.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 of 1 205 runs outside x 100–900 / y 280–460; labels 0 of 1 742 and CTA 0 of 106 outside x 100–940 / y 480–1450; thumbnail candidates 0 out.
  - Sync: 28/28 caption lines within ±0.25 s (22 base.en + 6 voice-stem).
  - ASR: small.en verbatim on the full file, including "CalMeter", with no invented tail; 29.2 s cut verbatim ("calmeter"); base.en verbatim except "florids", "For", "cow meter".
  - Audio balance: voice-to-background median 19.2 dB; tightest window 5.5 dB at 22.35 s (onset of "no", chord bed); no clipping.
  - Visual: dense review of every 6th frame on the final encode, the USDA stretch again after the tube fix, plus contact sheet and transition strips.
  - No human watch/listen.
- Unresolved: none blocking. Next step: none requested.

## 44. Batch 37 (2026-12-13), english-37 oats, rolled vs plain instant, about the same protein and fibre per 40 g dry; the sugar in a flavoured packet, "SAME / OAT?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 36 complete and pushed (`3064e8e0`); no batch-37 folder.
- Decision (topic): the requested frozen vs fresh peas (similar protein and fibre) repeats english-29 (frozen peas: "Nutrition barely changes … frozen or fresh") and english-14 (peas vs edamame, protein). Replaced by oats, rolled vs plain instant, never delivered: only idea 6 in `08` and the cancelled, unpublished 2026-11-02 oats round, from which nothing is used. Overlaps disclosed: english-13, english-14, english-15, english-29.
  - Details: `context/52-production-30s-english37-oats-rolled-instant.md`.
- Facts:
  - USDA SR Legacy FDC 173904 (rolled: protein 13.15, fibre 10.1, sugars 0.99 g / 100 g) and FDC 171661 (plain instant, fortified: 11.92, 10.0, 1.50 g). Per 40 g dry: protein 5.26 vs 4.77 g, fibre 4.04 vs 4.00 g. SR28 rows and FDC JSON saved.
  - FDC 173907 (maple and brown sugar instant, 43 g packet): sugars 30.02 g / 100 g → 12.9 g. Plain: 0.40 g (rolled 40 g), 0.42 g (28 g packet).
  - Harvard Nutrition Source "Oats": instant is steamed longer and rolled thinner; 1–2 min; many instant brands are sweetened or flavoured (9 sentences verified as exact substrings).
  - Whole Grains Council page 404 (not used).
  - Not claimed: identical in every way (fortification, sodium, blood sugar), health effects, brands, steel-cut, calories.
- Thumbnail: two frame-zero candidates compared at 160 px and in a 3×3 feed of english-29..36.
  - A won: one oat flake pressed flat under a steel roller, "SAME / OAT?", leaf-green stage.
  - B (thick vs thin flakes, "THICK / OR THIN?") measured slightly higher (spread 0.285 vs 0.269; subject band 0.286 vs 0.258) but has two subjects, and its thickness difference does not read at 160 px.
  - Frame 0 equals the thumbnail below the headline (rows 900–1920 diff 0.000).
- Commands, from `production/30s/2026-12-13-english-37/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take, byte-identical to english-36's)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 40 s)
  - `./master.sh`
  - `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh`
  - `python3 qa_sync.py > ../qa/sync.txt`
  - `python qa_stem.py "Rolled oats=0.0" "and 4 of fibre=9.66" "Instant is=13.3" "flavoured packets.=18.85" "Under one.=24.15"`
  - `python qa_audio.py > ../qa/audio-balance.txt`
  - `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
  - `python qa_thumbs.py` (decision appended to measures.txt)
- Fixes:
  - Bowl mounds no longer stack into towers (dome scatter).
  - USDA, mill and catch scenes enlarged.
  - Hook: rollers rest on the flake and lift fully out; the slam accelerates; the INSTANT chip waits for the roller to leave; drops land on their sound frame.
  - Hook foley: ticks removed, drop and slam moved into the pause after "instant", creak and hop at −40 dB.
  - Whooshes moved off "The catch" and "Pick your speed" (0 tight windows).
  - Kinetic labels moved onto their words (tie 130, roll 452, k13 645); bowl thuds before "Per 40"; ding after "two".
  - The packet pours over the bowl, and its torn strip flies sideways.
  - Bounds: names and chips at x 760, USDA scales raised to y 1290, wide headlines capped at 720 → 0 out (from 1 185).
  - Dense review: the "13 g" chip waits for the packet to leave, and the USDA names moved up 12 px; video re-rendered.
- Verification:
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC LC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.5 dBFS true peak, LRA 3.5.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 of 1 130 runs outside x 100–900 / y 280–460; labels 0 of 2 746 and CTA 0 of 106 outside x 100–940 / y 480–1450; thumbnail candidates 0 out.
  - Sync: 28/28 caption lines within ±0.25 s (25 base.en + 3 voice-stem; 2 more stem-confirmed).
  - ASR:
    - base.en verbatim on the full file.
    - small.en hears "or" as "are" in the full-file pass (verbatim on the 3.6 s hook excerpt), and in 2 of 3 runs invents a tail sentence over the music.
    - The 29.2 s cut is otherwise verbatim.
    - Takes verbatim on both models.
  - Audio balance: voice-to-background median 19.6 dB; 0 tight windows; spoken numbers median 13.8–24.8 dB; no clipping.
  - Visual: dense review of every 6th frame on the final encode (5 sheets), changed frames re-inspected, plus contact sheet and transition strips.
  - No human watch/listen.
- Output: `production/30s/2026-12-13-english-37/nutriai-30s-english37-01.mp4` (sha256 8b3af86c…, 18467348 bytes) and `nutriai-30s-english37-thumbnail.png` (sha256 1edffde3…).
- Unresolved: none blocking. Next step: none requested.

## 45. Batch 38 (2026-12-14), english-38 canned red kidney beans, whole can vs drained vs rinsed; nearly half the sodium pours away with the liquid, "DRAIN / THE SALT?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 37 complete and pushed (`a4baf145`); no batch-38 folder.
- Decision (topic): the requested whole oats vs cooked oatmeal by dry-equivalent portion repeats english-13 (dry vs cooked rice by the same original portion, "water changed the number"), the lentils and pasta requests replaced in batches 27 and 36, and english-37 (oats). Replaced by canned red kidney beans, whole can vs drained vs rinsed: no kidney-bean, pinto-bean or rinsing topic in the history (`git grep`). Overlaps disclosed: english-27 (sodium), english-33 (canned fish), english-10 / Hindi #04 (chickpeas), english-13 (water and portion), english-35/36 (boiled, drained foods).
  - Details: `context/53-production-30s-english38-kidney-beans-sodium.md`.
- Facts:
  - USDA SR Legacy FDC 175195 / NDB 16034 (solids and liquids: sodium 256 mg, protein 5.22 g / 100 g; can 436 g), FDC 174285 / 16145 (drained: 231 mg, 7.98 g; can drained 266 g), FDC 175243 / 16335 (rinsed: 208 mg, 8.12 g). SR28 rows and FDC JSON saved; values match.
  - Per can: 1116 mg with liquid vs 614 mg drained → 45 % leaves with the liquid ("nearly half"). Rinse 231 → 208 mg per 100 g (−10 %, within the rows' SE 28.3 / 26.5) → spoken "a little more", no percentage. Protein 22.76 → 21.23 g (93 %).
  - AHA "How to Reduce Sodium" ("Drain and rinse canned beans and vegetables. This can help cut the sodium by up to 40%.") and FDA "Sodium in Your Diet" ("… This removes some of the sodium."): exact substrings, page hashes saved; cross-checks only.
  - Taylor & Francis and CDC 403, MyPlate no connection (not used).
  - Not claimed: rinse %, all brands (low-sodium 117 mg / 100 g), health effects, fibre, liquid useless, other beans, calories.
- Thumbnail: two frame-zero candidates compared at 160 px and in a 3×3 feed of english-30..37.
  - A won: a tipped can pouring brine through a yellow colander, salt cubes riding the stream, "DRAIN / THE SALT?", cobalt stage.
  - B ("RINSE / IT OFF?", beans under a tap) measured almost the same (spread 0.263 vs 0.259; subject band 0.227 vs 0.228) but would lead with the small rinse effect.
  - Feed check: "WHERE'S / THE SALT?" echoed english-32's cover and was changed to "DRAIN / THE SALT?"; colander instead of bowl.
  - Frame 0 equals the thumbnail below the headline (rows 900–1920 diff 0.000).
- Commands, from `production/30s/2026-12-14-english-38/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take, byte-identical to english-37's)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 38 s)
  - `./master.sh`
  - `PY=<venv python> ASR=<asr_takes.py> ./qa_run.sh` (set both as shell variables)
  - `python3 qa_sync.py > ../qa/sync.txt`
  - `python qa_stem.py "Nearly half=14.5" "Track your nutrition=26.0"`
  - `python qa_audio.py > ../qa/audio-balance.txt`
  - `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
  - `python qa_thumbs.py` (feed check and decision appended to measures.txt)
- Fixes:
  - Cover: bean faces enlarged, stream widened with 3 cubes; headline changed after the feed check.
  - Scenes enlarged; "PER 100 g" moved off the tap.
  - Bounds: 285 runs out on the first render (legend, scale readout, bar names and values) → scale at y 1270, bars at x 620/800, names at y 1408, legend capped → 0 out. After the hook push-in, "IN THE LIQUID!" moved to y 705.
  - Sync: "Nearly half" and "less salt." were early (take timestamps wrong); retimed to frames 445 and 748 from the voice stem and excerpt ASR.
  - Dense review: hook push-in; USDA can hop, bean pop and splash; drain bowl fills from empty; rinse number counts down; payoff bowl enlarged.
- Verification:
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC LC 48 kHz stereo; full decode clean.
  - Loudness: −15.1 LUFS, −1.4 dBFS true peak (0.1 dB above the −1.5 target), LRA 2.8.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 of 1 028 runs outside x 100–900 / y 280–460; labels 0 of 1 574 and CTA 0 of 130 outside x 100–940 / y 480–1450; thumbnail candidates 0 out.
  - Sync: 29/29 caption lines within ±0.25 s (28 base.en + "Track your nutrition" by voice stem, −0.04 s).
  - ASR: small.en verbatim on the full file including "CalMeter", no tail hallucination; base.en verbatim apart from "calmetre"; the 29.2 s cut, the hook excerpt and the "same beans, less salt" excerpt verbatim; takes verbatim on both models.
  - Audio balance: voice-to-background median 20.6 dB; 0 tight windows; spoken numbers median 16.7–27.2 dB (min 12.9 dB); no clipping.
  - Visual: every 6th frame reviewed (5 sheets) on the pre-refinement encode; changed frames re-checked as stills; contact sheet and transition strip on the final encode.
  - No human watch/listen.
- Output: `production/30s/2026-12-14-english-38/nutriai-30s-english38-01.mp4` (sha256 fe93ab81…, 17785141 bytes) and `nutriai-30s-english38-thumbnail.png` (sha256 30cadc68…).
- Unresolved: none blocking. Next step: none requested.

## 46. Batch 39 (2026-12-15), english-39 ground beef 85/15, a quarter pound raw cooks into an 83 g patty; per 100 g the calories rise, per patty they fall, "BURGER / SHRANK?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 38 complete and pushed (`2e707a23`); no batch-39 folder.
- Decision (topic): the requested lentils absorbing water by dry-equivalent portion repeats english-13 (dry vs cooked rice, "water changed the number"). The same lentils request was refused in batch 27, the same request type for pasta and oats in batches 36 and 38, and lentils were english-31. Water leaving (grapes → raisins) is english-08.
  - Replaced by ground beef 85/15: a quarter pound raw (113 g) vs the pan-broiled patty it becomes (83 g, USDA "yield from 1/4 lb raw meat", the raw-weight analogue of a dry-equivalent portion).
  - No beef, burger, patty, pork, lamb or drippings topic in the history (`git grep`). Overlaps disclosed: english-34 (chicken skin), english-13 (raw vs cooked weight).
  - Turkey, lamb and chicken were rejected (generic portion and no fat loss; n = 0 rows; already english-34).
  - Audience caveat (beef; the app also has Hindi episodes) flagged to the user.
  - Details: `context/54-production-30s-english39-ground-beef-patty.md`.
- Facts:
  - USDA SR Legacy FDC 171796 / NDB 23567 (raw 85/15: 215 kcal, fat 15.00 g, protein 18.59 g, water 65.66 g / 100 g). FDC 174033 / 23569 (pan-broiled patty: 232 kcal, fat 14.02 g, protein 24.62 g, water 60.61 g; 1 patty from 1/4 lb raw = 83 g, n 18, SD 4.3). Cross-check FDC 174032 / 23568 (broiled: 77 g, 192.5 kcal). SR28 rows and FDC JSON saved; values match.
  - Per quarter pound: water 74.2 → 50.3 g (≈ 24 g out), fat 16.9 → 11.6 g (31 %, "about a third"), protein 21.0 → 20.4 g (97 %), energy 242.9 → 192.6 kcal (≈ 240 → ≈ 190); per 100 g 215 → 232 kcal; difference 50.4 kcal = fat 5.3 g × 9.02 + protein 0.6 g × 4.27 ("≈ 50 kcal left in the pan").
  - USDA ARS "Table of Cooking Yields for Meat and Poultry" (2012): medium-fat pan-broiled patty yield 73 % (n 4, 71–76), moisture −20.8 %, fat −6.2 % of raw weight; PDF sha256 saved. SR28 documentation on the ground beef study saved.
  - Not claimed: all pans, times or brands; drippings being only fat; health effects; food-safety temperature; saturated fat; other lean ratios.
- Thumbnail: two frame-zero candidates compared at 160 px and in a 3×3 feed of english-31..38.
  - A won: a worried browned patty sizzling in a skillet inside a dashed outline of its raw size, fat drops sliding into the drippings, "BURGER / SHRANK?", new ember-charcoal stage.
  - B ("¼ lb IN / 83 g OUT?", two scales at 113 g and 83 g) measured higher on spread (0.256 vs 0.223) and subject band (0.244 vs 0.147), but splits focus and its readouts are barely legible at 130 px.
  - Feed check: "WHO SHRANK / MY BURGER?" was the smallest headline in the feed and was shortened.
  - Frame 0 equals the thumbnail below the headline (rows 900–1920 diff 0.000).
- Commands, from `production/30s/2026-12-15-english-39/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take, byte-identical to english-38's)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 37 s)
  - `./master.sh`
  - `PY=<venv python>; ASR=<asr_takes.py>; export PY ASR; ./qa_run.sh`
  - `python3 qa_sync.py > ../qa/sync.txt`
  - `python qa_stem.py "to about 190.=18.62" "and you also count=24.0" "Track your nutrition=27.0" "Nearly all=20.2" "and about a third=10.3"`
  - `python qa_audio.py > ../qa/audio-balance.txt`
  - `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
  - `python qa_thumbs.py` (feed check and decision appended to measures.txt)
- Fixes:
  - Patty thinned, face enlarged to straddle the front edge.
  - Cover headline shortened.
  - USDA and per-100 g props enlarged 1.22×.
  - Bounds: 285 runs out on the first render (chips at x 979, a sliding panel below 1450, a hanging tray sticker, the hook text under push-in) → chips moved, panel fades in place, tray starts off-screen, hook text capped → 0 out.
  - Strict freeze at 13.33 s (0.53 s) → idle motion → 0.
  - Patty alpha bug (texture drawn at absolute alpha while fading) → inherited alpha.
  - Frame-0 / thumbnail mismatch (3.8) → shared f = 0 prop positions → 0.000.
- Verification:
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC LC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.4 dBFS true peak (0.1 dB above the −1.5 target), LRA 2.8.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 of 1 105 runs outside x 100–900 / y 280–460; labels 0 of 3 489 and CTA 0 of 91 outside x 100–940 / y 480–1450; thumbnail candidates 0 out.
  - Sync: 25/25 caption lines within ±0.25 s (22 by base.en; "to about 190.", "and you also count" and "Track your nutrition" by voice stem, −0.01/−0.01/−0.04 s).
  - ASR: small.en verbatim on the full file, no tail hallucination; base.en verbatim apart from "calmetre" and punctuation; the 29.2 s cut and the hook excerpt verbatim; takes verbatim on both models.
  - Audio balance: voice-to-background median 19.9 dB; 0 tight windows; spoken numbers 15.6–25.7 dB; no foley on numbers; no clipping.
  - Visual: every 6th frame reviewed (5 sheets) before the last two fixes; changed frames re-checked as stills; contact sheet and transition strip on the final encode.
  - No human watch/listen.
- Output: `production/30s/2026-12-15-english-39/nutriai-30s-english39-01.mp4` (sha256 dc6893a0…, 16046635 bytes) and `nutriai-30s-english39-thumbnail.png` (sha256 6985b615…).
- Unresolved: none blocking. Beef audience caveat raised with the user. Next step: none requested.

## 47. Batch 40 (2026-12-16), english-40 banana, sliced vs mashed: one medium banana is about 105 kcal either way, but a cup of mash holds 225 g vs 150 g for a cup of slices (about 200 vs 135 kcal), "MASHING / ADDS kcal?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 39 complete and pushed (`1e39252e`); no batch-40 folder.
- Decision (topic): the requested plain mashed vs whole chickpeas by equal weight repeats delivered work.
  - Chickpeas were english-10 (`23`) and Hindi #04 (`17`), and a chickpeas request was already refused in batch 21 (`36`).
  - Whole vs ground at equal weight was english-06 (`19`, peanuts, "Almost a tie").
  - Same food in two forms with the same nutrition was english-37 (oats) and english-29 (peas).
  - Replaced by banana, sliced vs mashed, from one USDA row (SR28 09040). It keeps the brief's mashed vs whole by equal amount and texture vs nutrition, then adds where texture does matter: the cup. `git grep -i banana` finds only an unproduced idea in `08`.
  - Overlaps disclosed: english-06, english-35 / english-12 / Hindi #04 (cup vs grams), english-37.
  - Details: `context/55-production-30s-english40-banana-sliced-mashed.md`.
- Facts:
  - USDA SR Legacy FDC 173944 / NDB 09040 "Bananas, raw": 89 kcal, sugars 12.23 g, fibre 2.6 g, potassium 358 mg / 100 g.
  - Measures: medium 118 g, cup sliced 150 g, cup mashed 225 g. SR28 rows and FDC JSON saved; values match.
  - Medium banana: 105.0 kcal, sugar 14.4 g, fibre 3.07 g, potassium 422 mg.
  - Cup sliced 133.5 kcal (1.27 bananas); cup mashed 200.25 kcal (1.91 bananas); ratio 1.50.
  - Not claimed: health effects, glycaemic / satiety differences, ripeness or browning, every cup or packing.
- Thumbnail: two frame-zero candidates compared at 160 px and in a 3×3 feed of english-32..39.
  - A won: a worried banana slice in a coral bowl under a fork, "MASHING / ADDS kcal?", new turquoise lagoon stage.
  - B ("SLICED OR / MASHED?", two bowls on 118 g scales) measured the same (spread 0.276 vs 0.272) but splits focus and its readouts are small at 130 px.
  - Frame 0 equals the thumbnail below the headline (rows 900–1920 diff 0.000).
- Commands, from `production/30s/2026-12-16-english-40/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take, byte-identical to english-39's)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 40 s)
  - `./master.sh`
  - `PY=<venv python>; ASR=<asr_takes.py>; export PY ASR; ./qa_run.sh`
  - `python3 qa_sync.py > ../qa/sync.txt` (base.en reference only)
  - `python qa_cuts.py > ../qa/sync-cuts.txt` (new: voice-stem sync check)
  - `python qa_audio.py > ../qa/audio-balance.txt`
  - `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
  - `python qa_thumbs.py` (feed check and decision appended to measures.txt)
- Fixes:
  - Bowl front rim stroked across the contents → back / front rim halves.
  - Fork crowding the headline "?" → moved, with a thicker handle.
  - Texture rows small → centred 60 px chips.
  - Bounds: 402 runs out on the first render (chips at x 977–981, kick-widened labels, cup mark at x 946, falling payoff text at y −877, readout at y 1480) → chips moved, labels capped, text hidden until landing, payoff raised → 0 out.
  - Audio: 1 tight window at 22.5 s from the bed's chord-crossfade swell → crossfade normalisation and a duck hold → 0.
  - Label hand-offs: "×1.5" / "PER CUP" and "WEIGH IT" / "OR LOG THE CUP" overlapped → fade windows retimed → 0 overlaps.
  - **Caption sync:** while writing QA.md, the stem showed "versus" at 20.0 s, not the 19.32 s taken from a take timestamp. A new stem check (`qa_cuts.py`) found four cup-scene lines early by 0.18–0.67 s ("packs about half again", "as much banana:", "versus 135", "for a cup of slices."); the base.en table had shown them in sync. The captions and the "packs", "banana" and "versus" events and the "≈ 135 kcal" pop were retimed to measured onsets.
  - Chime on "five": the corrected windows put "a hundred five" at 8.35–9.12 s, under the chime at 8.8 s → chime removed; number windows remeasured.
- Verification (final MP4):
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p / AAC LC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.4 dBFS true peak (0.1 dB above the −1.5 target), LRA 3.1.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 of 1 093 runs outside x 100–900 / y 280–460; labels 0 of 3 994 and CTA 0 of 91 outside x 100–940 / y 480–1450; thumbnail candidates 0 out.
  - Sync: 22/22 caption lines within ±0.25 s on the voice stem. 18 by gap onset or the bracket test; "change", "sliced", "the" and "with" by fine cut scans (+0.07 / +0.04 / −0.07 / +0.02 s).
  - ASR: small.en verbatim on the full file apart from "fiber" and the brand spelling ("Calmetre"), no tail hallucination; base.en the same with "calmetre"; the 29.2 s cut ("calmeter") and the hook excerpt verbatim; takes verbatim apart from small.en "Graham for Graham" on take T1 (the mix transcribes "Gram for gram").
  - Audio balance: voice-to-background median 22.7 dB; 0 tight windows; spoken numbers 24.2–28.3 dB; no foley on numbers; no clipping.
  - Visual: every 6th frame reviewed (5 sheets) before the last two fixes; retimed frames (`qa/retimed-frames.png`) and label hand-offs (`qa/label-handoffs.png`) checked on the final MP4; contact sheet and transition strip on the final encode.
  - No human watch/listen.
- Output: `production/30s/2026-12-16-english-40/nutriai-30s-english40-01.mp4` (sha256 c8b9eaf9…, 16451749 bytes) and `nutriai-30s-english40-thumbnail.png` (sha256 c1147f6d…).
- Unresolved: none blocking. Next step: none requested. Re-check earlier episodes' mid-sentence caption lines with `qa_cuts.py` only if asked; they were timed with the same base.en method.

## 48. Batch 41 (2026-12-18), english-41 canned peach halves, water pack vs heavy syrup: one half with its liquid is about 24 vs about 73 kcal; draining pours off about 20 kcal, but the drained half is still about 53, "SAME PEACH / 3× kcal?" (CalMeter; English)
- Pre-check: CLAUDE.md and this file reread; batch 40 complete and pushed (`62dd6ecc`); no batch-41 folder.
- Decision (topic): the requested cooked rice by dry-equivalent portion repeats english-13 exactly (`27`: 50 g dry → ≈ 140 g cooked, "dry with dry, cooked with cooked").
  - This request type was already replaced in batches 27, 36, 38 and 39, and the "water changes the weight" angle is used up (english-08, 13, 39, 36, 38, 35, 40, 07).
  - Rejected alternatives: juice from concentrate, bread → toast, baked sweet potato, frying (reasons in `56` and `SOURCES.md`).
  - Replaced by canned peach halves, water pack vs heavy syrup (same genre: a liquid, not the food, changes the logged number). `git grep -i "peach\|syrup"` finds no such episode.
  - Overlaps disclosed: english-38 (canned beans, draining, strainer), english-13, english-08.
  - Details: `context/56-production-30s-english41-peach-syrup.md`.
- Facts:
  - USDA SR Legacy, every pack "1 half, with liquid" = 98 g: water pack 24 kcal/100 g (NDB 09237), juice 44 (09238), light syrup 54 (09240), heavy syrup 74 (09241); drained heavy-syrup fruit 72 kcal/100 g, "1 half" = 73 g (09370); fresh yellow peach sugars 8.39 g/100 g (09236). SR28 rows and FDC JSON saved; values match.
  - Per half with liquid: 23.52 / 43.12 / 52.92 / 72.52 kcal; heavy / water 3.08. Drained half 52.56 kcal; poured off 25 g = 19.96 kcal.
  - 21 CFR 145.170(a)(3)(ii) Brix ranges and 145.3(m) saved verbatim (eCFR); the sugar-movement inference is labelled as our reading.
  - Not claimed: health effects, sugar lost from water-pack fruit, rinsing, every can or brand.
- Creative decisions:
  - Thumbnail: two frame-zero candidates compared at 160 px and in a 3×3 feed of english-33..40. A won (a syrup-coated peach half lifting out of an open can, "SAME PEACH / 3× kcal?"); B ("WATER / OR SYRUP?", two bowls) measured similarly but splits focus. Frame 0 equals the thumbnail below the headline (rows 900–1920 diff 0.000).
  - New lime stage (periwinkle read as blue in the feed; lime vs orchid tested, lime chosen).
  - Five scenes: hook (THE LIQUID), USDA bowls on 98 g scales (≈ 24 vs ≈ 73, ×3), drain (POURED OFF ≈ 20, 73 g, SOAKED UP SUGAR, STILL ≈ 53), payoff (CHECK THE PACK, four-row ladder, LOG THE MATCH ✓), CTA high-five. Whip, zoom-dive into the syrup bowl, vertical whip, square wipe.
  - Audio: english-40 bed transposed down a minor third, foley seed 41, foley synth unchanged.
- Commands, from `production/30s/2026-12-18-english-41/source/`:
  - `python audio/voice_kokoro.py <onnx> <voices.bin> script.json audio/voice-takes` (T9 = cached CTA take, byte-identical to english-40's)
  - `python3 assemble.py`
  - `python audio/mix.py`
  - `node render.mjs` (≈ 30–36 s)
  - `./master.sh`
  - `PY=<venv python>; ASR=<asr_takes.py>; export PY ASR; ./qa_run.sh`
  - `python3 qa_sync.py > ../qa/sync.txt` (base.en reference only)
  - `python qa_cuts.py > ../qa/sync-cuts.txt`, then `python qa_finescan.py` (new; appended to sync-cuts.txt)
  - `python qa_audio.py > ../qa/audio-balance.txt`; `python qa_numbers.py > ../qa/spoken-numbers-balance.txt` (new)
  - `node render.mjs --thumb [--candB]`, then `python3 qa_bounds.py textlog-thumb.json`
  - `python qa_thumbs.py` (feed check and decision appended to measures.txt)
- Fixes:
  - "Three times the calories?" overflowed the caption box → split at the measured "the" (1.77 s).
  - Syrup threads read as legs → four thin, lightly outlined threads, shorter drips.
  - Props small and bottom-heavy → USDA ×1.4, drain ×1.2 about the counter, bigger ladder and can.
  - Periwinkle stage → lime everywhere, CTA included.
  - Peach hop crossed "≈ 20 kcal" → lift 160 → 40 px, labels fade out first (frames 462–468).
  - Bounds: 820 runs out on the first render → repositioned chips/kinetics, narrower caps, ladder values right-aligned at x 895, falling can text hidden until landing → 0 out.
  - Strict freeze 0.63 s at 18.47 s → idle breathing and arm motion → 0.
  - Drain whoosh (12.20 s) on the tail of "seventy-three" → 12.30 s → no foley on any number.
  - Fine-scan and number-window scripts fixed (empty cuts, first new cut; RMS onset after a pause).
  - SOURCES.md wording on 145.3(m) corrected to what the regulation says, with the inference labelled.
- Verification (final MP4):
  - Streams and decode: 900 frames / 30.000 s / H.264 High yuv420p 1080×1920 / AAC LC 48 kHz stereo; full decode clean.
  - Loudness: −15.0 LUFS, −1.5 dBFS true peak, LRA 3.0.
  - Black/freeze: 0 black; 0 freeze (default and strict).
  - Bounds: captions 0 of 1 157 runs outside x 100–900 / y 280–460; labels 0 of 4 077 and CTA 0 of 91 outside x 100–940 / y 480–1450; both thumbnail candidates 0 out.
  - Sync: 26/26 caption lines within ±0.25 s on the voice stem (15 by gap onset or the bracket test; 11 by fine scans, −0.02 to +0.04 s). base.en full-mix table 24/26 (its two outliers start words over silence; stem onsets match).
  - ASR: small.en verbatim on the full file apart from punctuation, digits and "Cal Meter"; base.en the same with "calmetre"; the 2.7 s hook verbatim; the 29.2 s cut hears the CTA's "Track" as "Check"; takes verbatim on small.en (base.en: "and heavy syrup", "sear up").
  - Audio balance: voice-to-background median 23.1 dB; 0 tight windows; spoken numbers 18.5–26.3 dB; no foley on numbers; no clipping.
  - Visual: every 6th frame reviewed (5 sheets) on the final render; label hand-offs (`qa/label-handoffs.png`), contact sheet and transition strip from the final MP4.
  - No human watch/listen.
- Output: `production/30s/2026-12-18-english-41/nutriai-30s-english41-01.mp4` (sha256 45db795a…, 15710206 bytes) and `nutriai-30s-english41-thumbnail.png` (sha256 23fc1864…).
- Unresolved: none blocking. Accepted limits: bowls pass behind the caption box at ~frame 162; a short sparse stretch at frames 588–600 before the payoff can drops; spoken-number ratios lower than english-40's. Next step: none requested.
