# QA — Media Diet · 30 s English episode 28 · "Same Switch 2. One battery's glued in. One isn't."

**File:** `videos/media-diet/production/30s/2026-12-01-english-28/media-diet-30s-english28-01.mp4`
**SHA-256:** `5bbe571850bf259c00f429c21b73436e3ee75a11453b1dda18493136293e264d` · 12,410,161 bytes · video ≈ 3.1 Mb/s (x264 CRF 20) ·
audio ≈ 195 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english28-01.jpg` = frame 0 (1080×1920, JPEG q2, SHA-256 `2fe6567cea00d8cadf7b6b7044a25b5244bc9820c4dab5fac79c7f615df5d580`);
mean absolute difference vs the encoded MP4's frame 0: 1.97/255 (JPEG vs the lossless render: 0.88/255; the thumbnail PNG equals the
render's frame 0 exactly). Hook "SAME SWITCH 2." / "ONE BATTERY'S GLUED IN." ink x 198–881, y 371–471; chip "illustration · launch model
(top) vs revised EU model" x 230–850, y 1452–1478 (`thumbnail-english28-01-text-bounds.json`).
Build (all in RAM, see "Disk"): three resumable chunk workers with Chromium temp files on the RAM disk, all 900 PNGs present, continuity
checked at all 14 chunk starts (0 flagged after the fixes below), then `SKIP_FRAMES=1 bash build/build.sh`; thumbnail
`node build/thumb.mjs <RAM path>.png` → JPEG q2.

## First-frame rule
Frame 0 is the finished subject: two opened generic handhelds on a blue teardown mat — the top battery on pink adhesive foam, the bottom
battery under a screwed metal bracket with a screwdriver on one screw — plus the hook "SAME SWITCH 2." / "ONE BATTERY'S GLUED IN." at full
opacity (the spoken first line; "One isn't." follows as a normal caption at 2.50 s) and the illustration chip; voice from 0.05 s.
Thumbnail = the same image.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−1.8 dBTP** (limit ≤ −1.0), LRA 2.0 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **371–488**, x **195–886** | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **204–877**, y **1344–1478**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **10/10 cues OK** (hook cue from frame 0) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | per-line **1.0** on every line (incl. the CTA); full-mix single pass **0.987** ("took" heard as "to" in V4 only in the full pass) | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.0…−19.4 dB RMS; music −35.2…−30.2 dB (10.8–15.8 dB under); foley −57.2…−42.6 dB | measured during QA |
| contact sheets | representative (1 frame/s) + ±2 frames at all 7 cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–3.54 s | two consoles stacked on the mat: pink foam rim around the top battery (gently glowing), four screws and a bracket on the bottom one, a yellow screwdriver spinning on a screw; hook in two large lines (gold/white), then "One isn't." |
| Teardown 3.54–7.30 s | push-in on the revised console: its dark back cover lifts and flies off at "tore down"; "revised EU model" + iFixit chip. |
| Glue 7.30–10.12 s | low close-up: the battery sits on a thick pink foam pad that pulses at "foam glue"; "battery on foam glue". |
| Pry 10.12–13.72 s | a light-blue pry card slides under the left edge, the dropper drips, a wet patch spreads, the battery peels up with pink strands stretching; "pry tools + alcohol" + 2025 teardown chip. |
| Screws 13.72–17.64 s | no foam under the revised battery; the screwdriver backs out four screws one by one (smooth hops between screws), the bracket swings off, the battery lifts out clean over a green ring; "no glue · standard screwdriver". |
| Law 17.64–21.37 s | a generic rulebook lands, the FEB 18 2027 calendar flips up, a battery pops up inside a green ring at "swap"; "user-replaceable by law" + regulation chip. |
| Region 21.37–25.92 s | paper globe turns from the Atlantic to Europe; a paper house pops up at "home fix"; Europe turns green with a pulsing halo at "Europe only"; "Europe only, for now" + Japan/Americas chip. |
| CTA 25.92–30 s | Media Diet sign flips up (flat for ~0.25 s first); caption only. |
| Cuts | 8 shots / 7 cuts on cue boundaries; one idea and at most one large label per shot. |
| Notes | continents on the globe are simplified polygons (Europe reads as a green blob rather than a precise map); the screwdriver handle is cropped by the top edge at the back screws; the bracket and driver exit quickly near the end of the screw shot (smooth, peak frame difference at f509). No clipping of text, missing assets or text over the subject's key part. |

## Disk / staging (operational, recorded honestly)
The root disk has ~9 MB free; the disk checkout was not fetched into or modified, and no cache or earlier output was touched. Everything
for this episode — frames, audio WAVs, encode, QA, thumbnail and Git staging — lives on the RAM disk in a sparse partial clone at
`/dev/shm/repo28`, from which the commits were pushed.

## Fixes during this round
1. Scene (four still passes): consoles stacked for the portrait frame; dropper moved out of the lens; screw shot recentred so all four
   screws are in frame; rulebook shot pulled back; globe tilted and turned so Europe faces the camera; the revised battery carries no
   capacity figure (not stated in the sources).
2. Continuity: the chunk check flagged frame 480 — the screwdriver jumped between screws in one frame. Now it unscrews for 0.27 s and
   hops for 0.13 s with a continuous spin; frames 420–539 re-rendered (old chunk logs kept in /dev/shm/md-e28/old-chunks).
3. Captions: the first QA run found the hook at three lines (rule: ≤ 2). It is now "SAME SWITCH 2." / "ONE BATTERY'S GLUED IN." from
   frame 0, then "One isn't." as its own cue at the spoken pause; frames 0–119 re-rendered and the film rebuilt (0 violations).

## Known limitations (honest)
- The teardown findings are iFixit's, read through The Verge's report (30 Nov 2026) and iFixit's 2025 launch-model teardown; the revised
  model's full procedure may still need opening tools (one secondary report says so) — the narration only says the screwdriver gets the
  battery out.
- The consoles, bracket, tools, rulebook and globe are generic paper illustrations, not Nintendo's exact internal layout.
- Not listened to or watched by a human yet.
