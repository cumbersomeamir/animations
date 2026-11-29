# QA — Media Diet · 30 s English episode 26 · "Fourteen hundred tonnes. Five centimeters to spare."

**File:** `videos/media-diet/production/30s/2026-11-29-english-26/media-diet-30s-english26-01.mp4`
**SHA-256:** `c872a2c24b8ea9793cf67fbba96be6cb8a825bfc07e1f24edf54a1c6c33d1a5a` · 30,801,235 bytes · video ≈ 8.2 Mb/s (x264 CRF 20; the large
paper-grain surfaces of the pit cost bitrate) · audio stream tagged `eng`
**Thumbnail:** `thumbnail-english26-01.jpg` = frame 0 (1080×1920, JPEG q2, SHA-256 `6717bea8737dbff7d1100ff7cf4e57527482f7cd01187c7d843a121c0297f808`);
mean absolute difference vs the encoded MP4's frame 0: 1.84/255 (JPEG vs the lossless render: 1.47/255). Hook "1,400 TONNES." /
"5 CM TO SPARE." ink x 199–879, y 345–509; chip "illustration · ITER tokamak pit, 26 Nov 2026" x 283–797, y 1453–1476.
Build (all in RAM, see "Disk"): three resumable chunk workers with Chromium temp files on the RAM disk, all 900 PNGs present, continuity
checked at all 14 chunk starts (0 glitches), then `SKIP_FRAMES=1 bash build/build.sh`; thumbnail `node build/thumb.mjs <RAM path>.png` → JPEG q2.

## First-frame rule
Frame 0 is the finished subject: the paper sector module hanging from the crane rig above the ring of installed modules and the slot it
must fill, plus the hook "1,400 TONNES. / 5 CM TO SPARE." (= first narration line) at full opacity and the illustration/date chip; voice
from 0.05 s, crane hum from 0.0 s. Thumbnail = the same image.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−1.9 dBTP** (limit ≤ −1.0), LRA 1.9 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **345–509**, x **194–887** | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **202–878**, y **1342–1476**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **10/10 cues OK** (hook cue from frame 0) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | per-line **1.0** on every line (incl. the CTA); full-mix single pass **0.988** — the word tally counts one "3" short in the single pass although the transcript contains "below 3 cm" (bag-of-words quirk); no word is mis-heard | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.9…−20.3 dB RMS; music −35.4…−30.0 dB (9.6–14.7 dB under); foley −54.6…−41.8 dB | measured during QA |
| contact sheets | representative (1 frame/s) + ±2 frames at all 9 cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–3.24 s | the module hangs from the crane rig above the ring and its slot; hook in two large lines (gold/white). |
| Wide 3.24–6.82 s | the crane over the ring of six installed modules and the central solenoid; "7th of 9 sector modules" + ITER chip. |
| Question 6.82–9.52 s | top view: the hanging wedge turns to line up with the 40° slot; "a wedge into a wedge". |
| Geometry 9.52–11.63 s | gold lines along the slot's side faces converge on the centre; "slices narrow inward". |
| Offset 11.63–16.47 s | the module shifts outward (×10, labelled); cyan gaps open on both sides; "14 cm out → ≈ 5 cm each side" + geometry chip. |
| Sway 16.47–18.3 s | side view: the hanging module sways between amber arrows and settles; "swing: 10–15 mm". |
| Descent 18.3–21.22 s | the module lowers into the slot; "never below 3 cm". |
| Ring 21.22–22.91 s | wide top view: seven of nine modules in place; "7 of 9 in place · 280°". |
| Payoff 22.91–26.21 s | a green arrow and in-pit tables slide the module inward into the ring; "within 0.5 mm". |
| CTA 26.21–30 s | Media Diet sign flips up in front of the pit (flat for ~0.15 s first); caption only. |
| Cuts | 10 shots / 9 cuts on cue boundaries; one idea and at most one large label per shot. |
| Notes | the D-shaped coil hints sit inside the wedge blocks and are barely visible, so modules read as plain wedges; the crane beam briefly enters the top views at the S3 start; the in-pit tables are small. No clipping of text, missing assets or text overlap seen. |

## Disk / staging (operational, recorded honestly)
The container restarted with the root disk at ~14.5 MB free; the disk checkout was not fetched into or modified, and no cache or earlier
output was touched. Everything for this episode — frames, audio WAVs, encode, QA, thumbnail and Git staging — lives on the RAM disk in a
sparse partial clone at `/dev/shm/repo26`, from which the commits were pushed.

## Fixes during this round
1. Script: "ITER" (heard "Iter"/"IDER") moved on screen; "slide it home" (heard "slide at home") became "nudge it into place"; the
   mechanism line was split for pacing; every final take checked.
2. Scene (four still passes): a module-orientation bug (bodies built 180° from their coils) fixed; the cryostat wall lowered and opened
   toward the camera; coils slimmed; geometry lines drawn on top; gap glows made into thin slivers on the slot faces; cameras pulled back.
3. Honesty: illustration chip on the hook; the ×10 offset and the sin 20° geometry stated on screen; ITER's measured 48 mm noted in SOURCES.

## Known limitations (honest)
- Proportions, the crane rig and the ×10 offset are illustrative; the module, coils and pit are generic paper reconstructions.
- The 48 mm clearance is ITER's measurement; "≈ 5 cm per side from 14 cm × sin 20°" is a first-principles check that matches it.
- Not listened to or watched by a human yet.
