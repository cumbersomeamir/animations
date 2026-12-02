# 42: Production 30s, batch 2026-12-02-english-29 (English): "How phones measure distance by timing radio"

## Status: COMPLETE
- Output: `videos/meshline/production/30s/2026-12-02-english-29/meshline-30s-english29-01.mp4`, sha256 `3864ffdbebcbc91e356a6d054198ecc8179e98448574958ece4ca878214d7350`.
- Thumbnail: `…/meshline-30s-english29-01-thumbnail.png` (the winning frame-zero candidate A, "HOW FAR / APART?"), sha256 `bf912d7b2bf29d01f1a50ef0c06eec14347fdda0dd1d253e06186474b8ff8a70`.
- Format: 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- Checks:
  - full decode OK, no black or freeze;
  - −15.4 LUFS, −2.4 dBTP, voice/bed +18.4 to +24.2 dB;
  - final-MP4 ASR WER 0.0 after number normalisation (base.en and small);
  - captions inside x 100–900 and y 280–460;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. Batches 20–28 and all earlier outputs are untouched.

## Pre-flight
- **Repo, branch, account:** repo `cumbersomeamir/animations`, branch `claude-video/meshline` (synced: `c206c23` was the latest), the existing Meshline Code chat. The mapped account is the assigned Meshline account; commits use the session's noreply identity.
- **Disk and active work:** 58 GB free; no render active; no batch-29 folder. The toolchain from batch 28 was still in the scratchpad.

## Topic (actual history checked; replaced)
- **Requested:** why radio waves can bend around a sharp edge (diffraction).
- **Repeat:** batch 30 (english-28, yesterday) used ITU-R P.526's knife-edge diffraction model, the same mechanism and formula.
- **Replacement, never covered:** how phones measure distance by timing a radio round trip (Wi-Fi RTT ranging). Same genre (radio physics behind offline nearby communication), with a fresh truthful thumbnail.
- **Sources:** Android Developers "Wi-Fi location: ranging with RTT" (round trip × speed of light; typically 1–2 m with three or more access points; peer Wi-Fi Aware devices), "Wi-Fi Aware overview" (direct connection "without any other type of connectivity"), NIST CODATA c (exact).

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only; no claim that Meshline uses RTT or Wi-Fi Aware.
- **Thumbnail art direction:** one dominant subject (a glowing round-trip loop between two bold phone silhouettes), tonal separation, depth (spotlight, shadows, halo, vignette), brand palette only, a 168 px hook. Two frame-zero candidates compared at phone-grid size: A "HOW FAR / APART?" won over B "TIME THE / ROUND TRIP" (larger hook and subject at 160 px). The opening line asks the same question over the same pair.
- **Visual identity kept.** Choreography varied: a glowing loop, a stepping ruler packet, a timer instrument, a dissolve to an access-point positioning view with meeting distance circles.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "HOW FAR / APART?"; two phones, a bright there-and-back loop, a ruler with "? m".
- **Hook:** "How can two phones tell how far apart they are, with no internet?"
- **Superhook:** "They time a radio signal's round trip."
- **Build/proof:** about 30 cm every nanosecond; 20 ns there and back → about 3 m (on screen by 14.6 s); three access points → typically within 1–2 m.
- **Payoff:** "So nearby phones can measure their distance, even offline."
- **CTA:** "Download Meshline for private nearby messages, even offline." + button.

## Final script (74 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–4.02 | How can two phones tell how far apart they are, with no internet? |
| l2 | 4.44–6.65 | They time a radio signal's round trip. |
| l3 | 7.08–11.67 | Radio moves at the speed of light, about thirty centimeters every nanosecond. |
| l4 | 12.10–16.02 | Twenty nanoseconds there and back means about three meters apart. |
| l5 | 16.45–21.15 | With three access points, Wi-Fi timing can place a phone within a meter or two. |
| l6 | 21.58–25.01 | So nearby phones can measure their distance, even offline. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–4.4 | Hook | Bright loop between two phones; ruler "? m"; crossed cloud "no internet". |
| 4.4–7.0 | Round trip | One packet there and back; phones glow; timer 0 → 20 ns. |
| 7.0–12.0 | Speed of light | Close on the ruler: "30 cm" per tick, packet steps 1–10 ns, "time slowed"; readout "1 ns · 30 cm". |
| 12.0–16.0 | Proof | Packet runs the loop with "there"/"back"; 20 ns → "≈ 3 m"; "20 ns ÷ 2 × 30 cm per ns". |
| 16.0–21.3 | Positioning | Dissolve: three numbered access points ping the phone; circles meet; "within 1–2 m, typically". |
| 21.3–25.5 | Payoff | Back to the pair; "≈ 3 m ✓"; "no internet needed". |
| 25.5–30 | CTA | Veil, push, icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **Two-candidate frame zero:** keep both candidates in one source behind an env switch (`FZ=A|B`), compare them with `thumb_grid.py` at 160 px among earlier thumbnails, keep the winner as the default and export only it.
- **Sheet bottom edge:** check cam.y + 920/(60·z) ≤ 40 as well as the top/left/right edges; dissolve in place when another view does not fit.
- **Numbers spoken as words, numerals in captions**; base.en and small both transcribe them as numerals (normalised WER 0.0).

## Reproduce
From `production/30s/2026-12-02-english-29/` (`$S` = the scratchpad with the venvs and models; rebuild with `project/scripts/setup.sh` steps if empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `python3 scripts_captions.py && node captions_check.mjs`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english29-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english29-01-thumbnail.png` (candidate B: `FZ=B node src/render.mjs --thumb <file>`; grid: `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`)

## Next
Await review. Nothing else is queued. No automation was created and nothing was uploaded or published.
