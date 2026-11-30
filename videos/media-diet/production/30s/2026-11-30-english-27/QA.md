# QA — Media Diet · 30 s English episode 27 · "A thousand-degree fire. Ten minutes. Still walking."

**File:** `videos/media-diet/production/30s/2026-11-30-english-27/media-diet-30s-english27-01.mp4`
**SHA-256:** `a3d7767209ba58241795e702b784ba4bf3bc98389a0098ede6ec9271bb5a9fc0` · 25,146,328 bytes · video ≈ 6.7 Mb/s (x264 CRF 20; flickering
flames cost bitrate) · audio stream tagged `eng`
**Thumbnail:** `thumbnail-english27-01.jpg` = frame 0 (1080×1920, JPEG q2, SHA-256 `4d360ba33a34adc80ffc120d38e81ce006e31ed012fe29cb0c3ddd8203c61e52`);
mean absolute difference vs the encoded MP4's frame 0: 1.90/255 (JPEG vs the lossless render: 0.99/255). Hook "1,000°C FIRE. 10 MINUTES."
/ "STILL WALKING." ink x 199–878, y 372–469; chip "illustration · Suzhou fire-station test, 25 Nov 2026" x 240–841, y 1453–1475.
Build (all in RAM, see "Disk"): three resumable chunk workers with Chromium temp files on the RAM disk, all 900 PNGs present, continuity
checked at all 14 chunk starts (0 glitches; higher frame-to-frame values come from the animated flames), then
`SKIP_FRAMES=1 bash build/build.sh`; thumbnail `node build/thumb.mjs <RAM path>.png` → JPEG q2.

## First-frame rule
Frame 0 is the finished subject: a suited paper robot dog walking out of tall flames with embers in the air, plus the hook
"1,000°C FIRE. 10 MINUTES. / STILL WALKING." (= first narration line) at full opacity and the illustration/date chip; voice from 0.05 s,
fire roar and crackle from 0.0 s. Thumbnail = the same image.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−1.8 dBTP** (limit ≤ −1.0), LRA 2.0 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **372–488**, x **191–887** | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **205–877**, y **1341–1476**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **8/8 cues OK** (hook cue from frame 0) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | full-mix single pass **1.0** and per-line **1.0** on every line (incl. the CTA) | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.7…−20.0 dB RMS; music −35.8…−29.5 dB (9.4–15.1 dB under); foley −52.7…−42.6 dB | measured during QA |
| contact sheets | representative (1 frame/s) + ±2 frames at all 7 cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–3.23 s | suited dog walking out of the flames in front of a brick wall; hook in two large lines (gold/white). |
| Test 3.23–7.13 s | wide yard: burning pile, the dog walks across; "≈ 1,000 °C · 10 min" + developer chip. |
| Battery 7.13–11.0 s | the suit fades to translucent; the battery pack glows cyan, flashes red at "200"; "Li-ion danger ≈ 200 °C". |
| Suit 11.0–15.3 s | a suit swatch with a yellow ruler; a generic heavy-lift rocket rises behind; "a 6 mm suit" + Long March 5 chip. |
| Layers 15.3–18.97 s | cutaway beside the fire: orange heat arrows in, gold arrows reflected, a shrinking leak arrow, char layer glowing; "reflect · block · char". |
| Result 18.97–23.0 s | outside thermometer rises to the top; battery thermometer stays near the bottom; "battery bay ≈ 45 °C" + motors/unverified chip. |
| Payoff 23.0–25.9 s | a firefighter in the same silver fabric appears beside the dog; "next: firefighters' gear" + rubber-feet chip. |
| CTA 25.9–30 s | Media Diet sign flips up (flat for ~0.25 s first); caption only. |
| Cuts | 8 shots / 7 cuts on cue boundaries; one idea and at most one large label per shot. |
| Notes | the thermometers' OUTSIDE/BATTERY tags sit low and are small (the large label carries the result); the suit swatch reads as a layered slab more than fabric; the firefighter pops in ~0.2 s after the cut. No clipping of text, missing assets or text overlap seen. |

## Disk / staging (operational, recorded honestly)
The container restarted with the root disk at ~11.8 MB free; the disk checkout was not fetched into or modified, and no cache or earlier
output was touched. Everything for this episode — frames, audio WAVs, encode, QA, thumbnail and Git staging — lives on the RAM disk in a
sparse partial clone at `/dev/shm/repo27`, from which the commits were pushed.

## Fixes during this round
1. Script: tightened from 30.1 s to 26.7 s of speech (shorter battery and payoff lines); every final take transcribed exactly.
2. Scene (three still passes): hook camera pulled back to include the head; x-ray fixed (the suit material stays transparent-capable so
   the battery shows through); swatch and rocket re-staged; the cutaway shot straight-on; the payoff framed with dog and firefighter.
3. Honesty: illustration chip; developers' figures marked unverified; the rubber-feet failure stated on screen.

## Known limitations (honest)
- The figures (≈1,000 °C, 10 min, battery bay ≈ 45 °C, motors ≈ 70 °C) are the developers', reported by Science and Technology Daily
  and SCMP; not independently verified. The Chinese original and SCMP were read through attributed relays (see SOURCES.md).
- The dog, suit, layers, rocket and firefighter are generic paper reconstructions; the layer cross-section is illustrative.
- Not listened to or watched by a human yet.
