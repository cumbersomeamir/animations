# QA — `recall-30s-english38-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-14-english-38/recall-30s-english38-01.mp4`
- **sha256:** `00722f853e00c0f5a628086fe750ff7892aed873b6c9a27f035b904b2da5d05c`
- **Size:** 6,795,619 bytes (~1.8 Mb/s, x264 CRF 17 as in earlier episodes; mostly dark, low-detail cut-away)
- **Thumbnail:** `recall-30s-english38-01-thumbnail.png`, 1080x1920 PNG, sha256 `3341379b1cdf5aca69d2c205a4d0d6ce779f1cfa165dc50adb6376a52fc6635e`

**Topic note:** replaced. The requested retractable-ballpoint click with its rotating cam repeats E26 (2026-11-29, "One click out.
Next click in."). Substitute in the same genre (an everyday object that clicks between two positions, in a cut-away): why a wall light
switch snaps and won't stay halfway — an over-centre spring on a rocking contact bar. Nothing in F01–E37 covers switches, snap action or
over-centre springs (see `docs/SOURCES.md`).

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted preview stills, a decoded check of the
re-rendered frames, and two phone-grid thumbnail checks. Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`,
`caption_sync.json`, `audio_report.json`, `cue_table.json`, `frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`.
Caption area: ink inside x 100–900, y 230–1500, nothing in y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (after one 1-px label fix, below).

## Thumbnail / frame 0 (brief: two truthful 160 px concepts; the strongest used as frame zero)
| check | result |
|---|---|
| candidates | A — close cut-away: squeezed (lime-glowing) spring, plunger tip a hair short of the dashed lime middle line over the fulcrum, copper bar tipped OFF; B — the café wall switch held halfway by the performer's hand, close. Same hook "WHY WON'T IT / STAY HALFWAY?" |
| comparison | both at 160 px beside E35–E37 (`frame0_candidates_phone_grid.png`) |
| winner | **A**: one strong focal point with tension (the tip about to cross the middle) and it is the answer the title hints at. At 160 px B reads as an arm and a tiny switch, and "halfway" is invisible. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (as E29–E37); re-checked at 160 px beside E37/E36 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.53/255 (p99 7) — compression only |
| title | "WHY WON'T IT / STAY HALFWAY?" (= the spoken l01), Fredoka, lime second line; shown 0–1.95 s |
| opening | starts on exactly that frame; the tip creeps to the middle and snaps over at 1.62 s |

## Render history (honest)
| step | result | fix |
|---|---|---|
| research → script | the plunger-on-seesaw design is documented for rocker switches (Defond, Eaton); Leviton/Lutron wall switches use the same over-centre idea with a coil spring on a pivoted brush; many AC switches break slowly on purpose | narration says only "a spring presses down on a rocking metal bar"; payoff phrased generally ("a fast snap keeps the spark short"); "can't rest" → "won't rest" |
| narration | ASR heard "Past the middle" as "Pass the middle" | reworded to "Beyond the middle"; l02/l05 trimmed for timing |
| preview passes (stills) | a finger read as a wooden club; bulb halo rendered as a grey disc; the spark was nearly invisible; café head turned the wrong way and the lamp off-frame; the press arrow reached into the caption band | lime press arrow (shortened, hidden in the hook); radial-gradient glow sprites; bigger, longer spark; head-yaw sign fixed, lamp beside the head, camera retargeted; arrow shortened, camera targets raised |
| full render 1 (3 workers) | 24/25: `labels_in_central_region` failed — the "snap!" tag box top at y 559 (limit 560) in frames 413–432 | tag size 60 → 56 |
| partial re-render (frames 410–466) | determinism check: frames 410, 411, 465, 466 pixel-identical to render 1; frame 420 differs only at the tag. Frames and layout log merged, re-muxed | — |
| final | 25/25, narration sync and caption sync pass; WER 0.0 | (all QA below is from this file) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 39.7/74.9/171.6); longest static run 58 frames (1.93 s, under the 2 s limit); mean frame diff 1.87 |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "Why won't it stay halfway? Press a light switch slowly, and it still jumps with a click. Under the button, a spring presses down on a rocking metal bar. Press, and the spring tilts toward the middle and squeezes tighter. Beyond the middle, the spring snaps the bar over. The contacts touch, and the light comes on. So the middle is a tipping point, and the switch won't rest there. And a fast snap keeps the spark short, so the contacts wear less. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 2.1 LU, **0 clipped samples** |
| voice over bed | +15.8 … +17.7 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |
| foley (event log `audio_report.json`, 37 events) | hook tension tone, spring strain, snap click and tiny crackle; café creak, switch snap, lamp swell, blip; tag ticks/pings; press strain and rising tension; snap + crackle + contact tink + lamp swell + chime (timed from the renderer's snap events in `build/physics.json`); tipping-point strain, wavering tone, soft click; snap-off with a crackle burst and lamp-off; CTA pop/dings; original synthesised score (chord per story beat, no loop) |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.1 ms | hook_giant (frame 0 = thumbnail; tip crosses the middle, snap) |
| l02 | 2.15 | 2.150 | 0.0 ms | cafe_react (slow press, click, lamp on) |
| l03 | 5.60 | 5.600 | 0.0 ms | giant_parts ("spring", "rocking bar", "pivot") |
| l04 | 9.30 | 9.300 | 0.0 ms | giant_press ("middle", "squeezed") |
| l05 | 12.85 | 12.850 | 0.0 ms | giant_snap ("snap!", "contacts touch", "light on") |
| l06 | 18.40 | 18.400 | −0.2 ms | giant_tip ("tipping point", "falls back") |
| l07 | 21.90 | 21.900 | −0.1 ms | giant_off ("short spark", "less wear") |
| l08 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 14 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; caption ink x 212–868, y 342–550 (title included); y 0–230 clear; labels inside
  the central region (no violations after the fix); no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; colour code holds (lime = cut edges, spring glow, middle line and arrow; copper bar with
  a highlight when it moves; warm lamp/light; orange spark); the café performer presses slowly, the switch jumps and the globe lamp comes
  on; the parts tags appear as named; the arrow presses, the spring tilts and squeezes toward the dashed middle; past it the bar flips
  ("snap!", decoded frame at 14.0 s re-checked: tag below the caption, clear of the bar), the contacts touch with a spark and the lamp
  lights; the rocker is held on the middle ("tipping point") and falls back on release; a firm press snaps it off with a short spark and
  the lamp goes dark ("short spark", "less wear"); CTA in the café.
- Minor, accepted: in the CTA the Recall pill sits just above the performer's head (same camera and layout as E35–E37).

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- One rocker design is drawn (spring-biased plunger on a contact bar pivoting on a middle fulcrum, per Defond/Eaton); Leviton-type coil
  springs on a pivoted brush, cam actuators, leaf springs and electronic switches exist and are not claimed absent. Angles and spring
  squeeze are exaggerated (~19° rocker, ~11° bar); the spark lasts ~0.3 s on screen (a real break arc lasts milliseconds); many AC
  switches break slowly on purpose, so the payoff is phrased generally (see `docs/SOURCES.md`).
