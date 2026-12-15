# QA: meshline-30s-english39-01.mp4 (batch 2026-12-15-english-39)

**MP4 SHA-256:** `35c81f0dece102b2bb97a511ffec1180ec86eaa628269b5bd282341d105b4faf`

**Thumbnail:** `meshline-30s-english39-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("SIGNAL / BURIED") plus the signature.
- SHA-256 `94d8dcb21481923f83722ee0a8bbefadad0eb618354e1e01ef47f3102ec63e82`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 57 GB free. No render was active. Branch synced at `2c16bb7` (batch 38). No batch-39 folder existed, and earlier outputs are untouched. | `df -h`, `git fetch`, `git status` |
| Topic history | The requested subject (more noise when the bandwidth widens) repeats english-30 (row 32, noise power ∝ bandwidth, ITU-R P.372, LTE 5 vs 20 MHz). Replaced with man-made noise: why the same radio hears less in a city (ITU-R P.372-18, city median 9.6 dB above rural). | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.4 LUFS**, LRA 3.3 LU, **true peak −4.3 dBTP** (no clipping) | `qa/loudness.txt` |
| Music under narration | Original synthesised pads and glock glints, ducked under the voice. Glints sit in the gaps after l1 (4.33 s) and l4 (17.05 s); the third is under the CTA. New synthesised cues: a quiet open-squelch hiss under the downtown hook and payoff, ignition-like crackle, and a low mains-like hum. Speech-band voice vs bed: **+20.6 to +28.1 dB** on all 7 lines. | `qa/voice_balance.json`, `audio/mix_e39.py` |
| ASR per line | base.en and whisper-small: all 7 lines match the script. The only differences are punctuation and "MeshLine" casing. One line was re-voiced before this check: base.en heard "they raise the noise floor" as "raised", so l3 now says "they add up. The noise floor rises." | `asr_words.json` |
| ASR on the **final MP4** | **Normalised WER 0.0 for both base.en and whisper-small** (72 reference words; case, punctuation and possessive 's ignored). Scored take: decoded audio PCM sha256 `6fd3303eaa9eed61…`. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json`, `qa/asr_wer_normalised.json` |
| Captions vs script | English only. All 72 words in 13 chunks match the spoken script (case and punctuation normalised). | `qa/captions_vs_script.txt` |
| Caption sync / bounds | 13 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 168–831. Plate: y 306–458 (inside y 280–460), x 134–866 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce A with `FZ=A node src/render.mjs --thumb <file>` |
| First frame and immediate payoff | Frame 0 is the thumbnail composition (title in the caption band): a close-up of the "downtown" lane, a blue call peak sunk inside a tall coral noise band. No logo intro, fade or empty setup. The title clears at 0.3–0.55 s. The panel fades at 1.0–1.35 s as the camera pulls back by 1.3 s to the side view: the caller on a hilltop, blue wavefronts spreading equally down both sides, a downtown listener whose radio throws coral hiss ("lost in hiss ✗" on "drowns" 1.43 s) and an out-of-town listener whose radio plays clear blue arcs ("clear ✓" on "through" 3.63 s). | `qa/boundaries/b00.00–b04.60.png`, `qa/frame0-from-mp4.png` |
| Hook / proof / payoff timing | Hook 0–4.2 s. Sources 4.8–8.5 s: zoom into town; each source throws a burst of static as it is named: "engines" (4.81 s), "power lines" (5.53 s), "electronics" (6.25 s); "radio noise" on "noise" (7.77 s). Lanes 9.1–20.6 s: panel "what each radio hears", the downtown and out-of-town lanes on one dB scale. "faint call" at 9.35 s; the downtown floor climbs 9.96–11.6 s as "they add up"; "buried ✗" on "rises" (11.60 s). Line 4: the out-of-town lane is brought forward (12.95–13.35 s), the readout switches to the P.372 medians, the "×9 noise (+9.6 dB)" bracket appears on "nine" (15.19 s) and the rural bar on "rural" (15.99 s). Line 5: "same call strength" dashed lines on "strong" (18.42 s); "clear ✓" out of town on "grew" (20.12 s). Payoff 21.2–25.0 s: back in town, the listener walks into the park (21.9–23.5 s, "← step away" on "away" 22.15 s), the static around them thins, "engines" and "power lines" are re-tagged as spoken, and the radio turns to a clear voice: "clearer ✓" on "electronics" (24.13 s). CTA 25.6–30 s. | `audio/narration/narration_meta.json`, `asr_words.json` |
| Instrument consistency | The line 4 readout bars use the sourced ratio (city 1.0, rural 1/9.12 = 0.11). The panel's floor step is exactly 9.6 dB on the same dB scale as the call. The call peak has the same level in both lanes, and "buried" / "clear" follow from it sitting under or over each floor. | `src/hiss.mjs` (`CITY`, `SIG`, `DBU`), `research/claims.md` |
| Right-side / bottom controls | Vital content stays left of x ≈ 880. A bright-pixel check (luminance > 170, rows 480–1400) on **all 900 frames** gives content x 16–858 (0 frames over 880). Readout x 96–864 (right column right-aligned at 830). The footer clears all content. | `qa/right_edge_scan.json` |
| Framing | No camera key (13 per candidate, incl. frame zero) or sampled in-between time (0–30 s every 10 ms) shows the sheet's edge (checked numerically with the real easing). | `src/hiss.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b29.95.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 29 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code and compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to the five latest Meshline thumbnails (english-34 to english-38).
- **B "SIGNAL / BURIED" won.**
  - Camera z 1.95 on the downtown lane, which fades out before x 880.
  - One focal point: a large coral noise band with the blue call peak sunk inside it. Signal and noise are shown together.
  - Tension: the call is visibly there but buried.
  - Two short words; a solid graphic block that stands apart from the scene-based neighbours.
- **A "CITY / HISS" lost.**
  - Close on the downtown listener in a swarm of coral static. At 160 px the static reads as fine texture on a busy line drawing, and the small figure gives no single focal point.
- B is paid off in the hook ("Downtown, a faint call drowns in hiss") and shown in full on lines 3–5. Only B was exported.
- A first pass of B (z 1.45) left the lower half of the panel empty and cropped the panel header. It was reframed closer, and the header and legend were hidden at frame zero, before the choice.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4.2 s):** dusk side view. On the left, a town: blocks with lit windows, a shop window of screens, two utility poles with sagging lines, and a running car. In the middle, a hill with the caller on top. On the right, countryside: trees and a farmhouse. Coral static marks come off the car, the lines and the shop, with a faint coral haze over the town. The downtown radio hisses; the out-of-town radio plays clear. Readout "noise level · same call": downtown (long coral bar, "lost in hiss"), out of town (short bar, "clear ✓").
- **Sources (4.8–8.5 s):** close on town; each source is tagged as spoken and bursts static.
- **Lanes (9.1–20.6 s):** the world dims behind the panel. Two lanes share one dB scale: the downtown floor rises from the rural level (ghost line) to +9.6 dB and buries the call; the out-of-town call stays above its floor. Readout "median man-made noise": city ≈ 9× (+9.6 dB), rural 1×.
- **Payoff (21.2–25.0 s):** the listener steps into the park away from the car, lines and shop; the static thins; "clearer ✓".
- **CTA (25.6–30 s):** veil and push, then icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Topic repeat:** the requested bandwidth-noise subject was english-30; replaced (see `research/claims.md`).
2. **ASR mishearing:** "they raise the noise floor" was heard as "raised" by base.en; l3 was re-worded and re-voiced.
3. **Camera off the sheet:** the lanes camera (y 25.3 at z 1.0) showed the sheet's bottom edge (794 sampled violations); it is now y 24.6–24.62 at z 1.0–1.03.
4. **Caller on the ground:** the figure helper ignored its height, so the caller stood at the hill's foot; it now stands on the hilltop.
5. **Empty panel on line 3:** the out-of-town lane now shows (dimmed) from the start of the panel and is brought forward on line 4, so the comparison is direct.
6. **Too much empty sky in the hook:** the hook camera went from z 1.1 to z 1.2.
7. **Frame-zero B cropping:** reframed (z 1.45 → 1.95) with a soft fade before x 880; the header and legend are hidden at frame zero.
8. **Right-edge scan (9 frames over 880 at 25.4–25.63 s):** the countryside faded back in while the camera was still zoomed on town. It now fades in after the CTA camera settles (25.95–26.35 s). The scan is now 0 frames.
9. **Cropped label:** "downtown" was cut at the left edge during the CTA pull-back; it now fades out at 25.2–25.5 s.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills, plus a pixel scan of all frames. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The ×9 figure is ITU-R P.372-18's median for outdoor city vs rural environments between 0.3 and 250 MHz; real levels vary around it by several dB with time and place. The lanes' call level and noise ripple are illustrative.
