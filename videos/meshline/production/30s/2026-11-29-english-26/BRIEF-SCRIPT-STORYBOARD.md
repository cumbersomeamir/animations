# 39: Production 30s, batch 2026-11-29-english-26 (English): "Why a sideways antenna can make someone harder to hear"

## Status: COMPLETE
- Output: `videos/meshline/production/30s/2026-11-29-english-26/meshline-30s-english26-01.mp4`, sha256 `98061a18ea4696e35dc4736e629cc1d7b9cdd467a8a7e815e538c63eae27d5bc`.
- Thumbnail: `…/meshline-30s-english26-01-thumbnail.png` (the frame-zero composition, "TURNED SIDEWAYS. / BARELY HEARD."), sha256 `439d0c971163301800dde0db52426c1b2856262832df1f4d76090ee592309a8e`.
- Format: 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- Checks:
  - full decode OK, no black or freeze;
  - −15.2 LUFS, −4.1 dBTP, voice/bed +19.7 to +26.2 dB;
  - final-MP4 ASR WER 0.0 after number normalisation (raw 0.042: "45"/"90" for spoken numbers);
  - captions inside x 100–900 and y 280–460.
- No human watch-through or listen-through. Batches 20–25 and all earlier outputs are untouched.

## Pre-flight
- **Repo, branch, account:** repo `cumbersomeamir/animations`, branch `claude-video/meshline` (synced: `710aa4b` was the latest), the existing Meshline Code chat. The mapped account is the assigned Meshline account; commits use the session's noreply identity.
- **Disk and duplicates:** 25 GB free; no batch-26 folder existed. Batch 25 was complete, with no unfinished assets.

## Topic (actual history checked; kept)
- **Requested:** why turning a radio antenna sideways can make someone harder to hear (polarization; aligned vs crossed antennas; reflections).
- **Never covered.** Related: reflections in 16 (multipath), used here only for polarization twist.
- **Sources:** ITU-R S.736-3 (definition; cos² alignment term plus leak) and ITU-R P.1238-13 (indoor cross-polarization from reflection and scattering; randomly oriented portable radios).

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only.
- **Visual identity kept.** Choreography varied: the wave comes toward the viewer (drawn perspective, big foreground antenna), an angle dial, and a perspective room with a reflected, twisted path.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "TURNED SIDEWAYS. / BARELY HEARD."; a vertical wave meets a crossed antenna.
- **Hook:** "Turn one radio sideways, and the other may barely hear it. Why?"
- **Superhook:** "Radio waves wiggle one way, set by the antenna."
- **Build/proof:** aligned catches it fully; 45° about half; 90° only a small leak (S1). Indoors, reflections twist the wave, so crossed radios still hear some (S2).
- **Payoff:** "So if a nearby link is weak, try turning your device."
- **CTA:** "Download Meshline for private nearby messages, even offline." + button.

## Final script (71 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–4.18 | Turn one radio sideways, and the other may barely hear it. Why? |
| l2 | 4.76–7.85 | Radio waves wiggle one way, set by the antenna. |
| l3 | 8.43–12.89 | A matching antenna catches it fully. At forty-five degrees, about half. |
| l4 | 13.47–16.27 | At ninety degrees, only a small leak gets through. |
| l5 | 16.85–21.31 | Indoors, reflections twist the wave, so crossed radios still hear some. |
| l6 | 21.89–24.99 | So if a nearby link is weak, try turning your device. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–4.6 | Hook | The vertical wave hits a crossed antenna; "barely hears"; "?". |
| 4.6–8.3 | Polarization | Close on the wave: "up and down"; "set by the antenna". |
| 8.3–16.5 | Alignment | The dial turns 90° → 0° ("catches it all") → 45° ("about half") → 90° ("small leak"); the readout follows. |
| 16.5–21.6 | Indoors | A perspective room; the reflected path arrives "twisted"; the crossed antenna "hears some". |
| 21.6–25.5 | Payoff | "turn it": the antenna rotates; "better". |
| 25.5–30 | CTA | Veil, push, icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **Physically correct view:** for polarization, show the wave travelling toward the viewer so the antenna turns in the polarization plane. Never rotate a rod within the plane that contains the travel direction.
- **Wave drawing:** use one continuous ribbon plus stems; tip-to-tip polylines zigzag.
- **State words:** derive labels and readout words from the same value as the bar; blank them while a transition is in progress.
- **TTS/ASR:** "Turned a full" was heard as "Turn to full"; parallel short phrasing ("At ninety degrees…") is safer.

## Reproduce
From `production/30s/2026-11-29-english-26/` (`$S` = the scratchpad with the venvs and models):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `PY=$S/venv/bin/python bash build.sh`
- `bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english26-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english26-01-thumbnail.png`

## Next
Await review. Nothing else is queued. No automation was created and nothing was uploaded or published.
