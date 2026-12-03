# 43: Production 30s, batch 2026-12-03-english-30 (English): "Why listening to a narrower slice hears a weaker signal"

## Status: COMPLETE
- Output: `videos/meshline/production/30s/2026-12-03-english-30/meshline-30s-english30-01.mp4`, sha256 `989b80c0e4ecfa5f93f0407c062e0c33b2456017efe6a34c5c143a965cb940ea`.
- Thumbnail: `…/meshline-30s-english30-01-thumbnail.png` (the winning frame-zero candidate A, "CUT THE / NOISE"), sha256 `52d023e9752000dcd5c4a5ad6530ef5b5af1d14ce919b9544550b54dbb8ea55e`.
- Format: 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- Checks:
  - full decode OK, no black or freeze;
  - −15.2 LUFS, −4.3 dBTP, voice/bed +21.5 to +23.5 dB;
  - final-MP4 ASR WER 0.0 after number normalisation (base.en and small);
  - captions inside x 100–900 and y 280–460;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. Batches 20–29 and all earlier outputs are untouched.

## Pre-flight
- **Repo, branch, account:** repo `cumbersomeamir/animations`, branch `claude-video/meshline` (synced: `e5333d4` was the latest), the existing Meshline Code chat. The mapped account is the assigned Meshline account; commits use the session's noreply identity.
- **Disk and active work:** 58 GB free; no render active; no batch-30 folder. The toolchain from batch 28 was still in the scratchpad.

## Topic (actual history checked; kept)
- **Requested:** why a radio receiver can hear a weak signal by listening to a narrower slice of spectrum (noise bandwidth), with one legitimate communication example.
- **Never covered as a core.** Adjacent: english-25 explained Bluetooth LE Coded's error-correcting code; english-08 used "bandwidth" as data capacity. Here the mechanism is thermal noise power ∝ bandwidth (kTb), and the example is LTE channel widths.
- **Sources:** Rec. ITU-R P.372-18 (fa = pn/(k T0 b); Pn = Fa + B − 204 dBW) and 3GPP TS 36.101 V20.1.0 (Table 7.3.1-1: band 1 −100 dBm at 5 MHz vs −94 dBm at 20 MHz; Annex A.3.2: 25 vs 100 resource blocks).

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only; no claim that Meshline uses LTE or any filter.
- **Thumbnail art direction:** one dominant subject (a bright beam through a narrow lit slit in a black wall), high contrast, depth (light behind and below the slit, shadows, halo, vignette), brand palette only, a 168 px hook. A "CUT THE / NOISE" won over B "LISTEN / TO LESS" at 160 px (larger subject). The opening scene pays it off within 3.3 s: the slit opens (noise floods, "lost in noise"), then closes ("heard").
- **Visual identity kept.** New choreography: falling noise streaks, an adjustable lit slit, a beam whose width is the message's spectrum and whose brightness is power per slice, a signal-vs-noise readout with model-driven state words.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "CUT THE / NOISE"; the beam through the lit slit; the phone shows "✓".
- **Hook:** "How can a radio hear a fainter signal? Listen to less."
- **Superhook:** "Noise covers every frequency, like a steady hiss."
- **Build/proof:** a wider slice lets in more noise; a quarter of the slice lets in a quarter of the noise; LTE phones must hear signals four times fainter on 5 MHz than 20 (proof by 20.7 s).
- **Payoff:** "So narrow listening hears weaker signals, if the message fits."
- **CTA:** "Download Meshline for private nearby messages, even offline." + button.

## Final script (72 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–3.31 | How can a radio hear a fainter signal? Listen to less. |
| l2 | 4.15–7.00 | Noise covers every frequency, like a steady hiss. |
| l3 | 7.83–10.77 | Listen to a wider slice, and more noise gets in. |
| l4 | 11.60–14.57 | A quarter of the slice lets in a quarter of the noise. |
| l5 | 15.40–20.65 | LTE phones must hear signals four times fainter on five megahertz than twenty. |
| l6 | 21.49–25.01 | So narrow listening hears weaker signals, if the message fits. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–3.6 | Hook + immediate payoff | Beam through the lit slit; the slit opens, noise floods, "lost in noise"; "Listen to less": it closes, "heard". |
| 4.1–7.3 | Noise everywhere | "noise at every frequency" bracket, "frequency →", "signal", "receiver filter". |
| 7.8–11.1 | Wider slice | Slit ×4 ("slice"); noise bar ×4; "lost in noise". |
| 11.6–14.9 | Proof | "a quarter": noise bar to a quarter; "heard". |
| 15.4–21 | LTE example | "20 MHz" heard → 4× fainter: lost → "5 MHz", same faint power: heard. |
| 21.5–25 | Payoff | Too narrow: "message cut" → reopened: "fits", "heard". |
| 25.5–30 | CTA | Veil, push, icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **Truthful metaphor:** the beam's width is the spectrum the message needs and its brightness is power per slice, so the LTE 20 → 5 MHz step keeps the same brightness at a quarter of the power, as in the 3GPP table.
- **Frame-zero close-ups:** when frame zero zooms in, ease the camera out before the readout appears so the subject never sits under it.
- **Labels over bright subjects:** use dark tag plates.

## Reproduce
From `production/30s/2026-12-03-english-30/` (`$S` = the scratchpad with the venvs and models; rebuild with `project/scripts/setup.sh` steps if empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `python3 scripts_captions.py && node captions_check.mjs`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english30-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english30-01-thumbnail.png` (candidate B: `FZ=B node src/render.mjs --thumb <file>`; grid: `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`)

## Next
Await review. Nothing else is queued. No automation was created and nothing was uploaded or published.
