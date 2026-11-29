# QA: meshline-30s-english26-01.mp4 (batch 2026-11-29-english-26)

**SHA-256:** `98061a18ea4696e35dc4736e629cc1d7b9cdd467a8a7e815e538c63eae27d5bc`
**Thumbnail:** `meshline-30s-english26-01-thumbnail.png`, 1080x1920 RGB, the same composition as frame zero ("TURNED SIDEWAYS. / BARELY HEARD."), sha256 `439d0c971163301800dde0db52426c1b2856262832df1f4d76090ee592309a8e`

| Check | Result | Evidence |
|---|---|---|
| Disk / duplicates | Checked first: 25 GB free; no batch-26 folder existed; earlier outputs untouched | `df -h`, `ls` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black/freeze | None (black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | **−15.2 LUFS**, LRA 3.5 LU, **true peak −4.1 dBTP** (no clipping), read from the final MP4 | `qa/loudness.txt` |
| Voice clarity (speech-band voice vs bed) | +19.7 to +26.2 dB on all 7 lines | `qa/voice_balance.json` |
| ASR per line (base.en) | All 7 lines match apart from punctuation and numerals, after two rewrites: "Turned a full" was heard as "Turn to full", so the line now says "At ninety degrees", and lines 2 and 5 were tightened for pacing | `asr_words.json` |
| ASR on the **final MP4** | Raw WER 0.042 with base.en and whisper-small; the only differences are "45" for "forty-five" and "90" for "ninety", so the **number-normalised WER is 0.0**. Decoded audio PCM sha256 `f2cde567…` is the scored take. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json` |
| First frame | Frame 0: a far radio with a vertical antenna sends a vertically wiggling wave (blue ribbon) toward a near radio whose antenna lies sideways, crossed. Title "TURNED SIDEWAYS. / BARELY HEARD.". No logo intro, no fade, no empty setup. The hook audio starts at 0.25 s; the words hand over to the first caption at 0.55 s. | `qa/boundaries/b00.00.png` |
| Caption sync / bounds | Chunks start at the ASR time of their anchor word (−0.05 s); 12 chunks, no overlap. Ink y 332–440 and plate y 306–458 (inside y 280–460); ink x 157–842, plate x 123–877 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Right-side / bottom controls | The receiver sits at about 560–600 px; the room's right wall and the reflection point end left of about 870 px; the instrument plate is x 96–864, values right-aligned at 830. | frames, `src/polar.mjs` |
| Framing | No camera key shows the sheet's left, right or top edge (checked numerically) | `src/polar.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 23 frames at every beat and camera move | `qa/boundary-sheet.png` |

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook:** the vertical wave meets the crossed antenna; "barely hears"; "?".
- **Polarization:** close on the wave: an up-down marker, "up and down"; the far antenna is labelled "set by the antenna".
- **Alignment:** the receiver's antenna turns in the plane of the wave, with a dial showing the angle:
  - 0°: the rod glows, "catches it all", bar full;
  - 45°: "about half", bar at the half mark;
  - 90°: "small leak", coral sliver.
  The words are driven by the same value as the bar.
- **Indoors:** a perspective room appears; a reflected path bounces off the right wall and arrives "twisted". The crossed antenna "hears some" (bar about a quarter).
- **Payoff:** "turn it" with a turning arrow; the antenna rotates toward the wave; "better", bar rising.
- **CTA:** veil and push; icon and wordmark plus a "Download free · Android" button; spoken "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Faint wave:** the first wave was sparse and small; it was rebuilt as a smooth ribbon with field stems and larger amplitude. The first rebuild's tip-to-tip zigzag was replaced by a continuous curve.
2. **Weak hook:** the hook camera was pushed in.
3. **Label collision:** "twisted" collided with the dial angle; moved.
4. **State words out of sync:** the readout said "all" and the label "small leak" while the antenna was still turning; both are now derived from the caught value (blank between states).
5. **ASR / pacing:** see the ASR row.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and 1 frame per second inspected as stills; "listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The camera is 2D (perspective is drawn). The leak and the reflected share are illustrative; only the cos² behaviour (half at 45°) and the indoor cross-polarization coupling come from the ITU-R sources.
