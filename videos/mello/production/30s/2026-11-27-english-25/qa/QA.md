# QA: mello-30s-english25-01.mp4 (English) + thumbnail

Files:
- **Video:** `videos/mello/production/30s/2026-11-27-english-25/mello-30s-english25-01.mp4`, sha256 `d3e085c549b4dc6017e28ce88578731cce3f9be3bf3ed1b44de780049fcbc4c9`, 7,399,108 bytes.
- **Thumbnail:** `videos/mello/production/30s/2026-11-27-english-25/mello-30s-english25-01-thumbnail.png`, 1080x1920 PNG, sha256 `e05d6de44577f812eb90c5534128c57a72c87eb9d64f0b2d3701ef73358376c1`. It reads "STUCK / HALFWAY?" (2 words) above the frame-0 composition.

Rendered from scratch in this session with the approved renderer (`project/render.mjs`, then `src/audio.py` and an ffmpeg mux, as in `project/build.sh`; the thumbnail comes from `project/thumbnail.mjs`). Earlier MP4s are untouched.

Render history:
- **Render 1:** passed all 17 checks, but frame review found the "why" and payoff captions shrunk to about 55 px: long single lines ("So at first, count what you've done.") were auto-fitted to 800 px. It was not delivered and is kept outside the repo.
- **Render 2 (this file):** those four captions are split into two short lines each (88 px). Nothing else changed.
- The repeated batch-25 brief (29 Nov) was satisfied from this work; no second episode was made.

## First frame (`context/10` section 9)
- Frame 0 (`frames/beat_open_frame0_t00.00.jpg`) shows the approved performer slumped against a tall glass tube that is exactly half full (5 of 10 gold balls; a gold ring at halfway), ball 6 hanging in his hand.
- The caption "Stuck / halfway through?" (3 words) is fully visible at frame 0 at 100 px, inside y 280–460.
- No logo intro, no fade from black. The hook audio starts at 0.15 s. The thumbnail is the same composition.

## Technical checks (all 17 passed; evidence in this folder)
| Check | Result | Evidence |
|---|---|---|
| Codecs | H.264 High, yuv420p; AAC-LC 48 kHz stereo | `ffprobe.json` |
| Size / rate / frames | 1080x1920; r_frame_rate = avg_frame_rate = 30/1; 900 frames counted | `ffprobe.json` |
| Duration | video 30.000 s, audio 30.000 s, container 30.000 s | `qa-report.json` |
| Full decode | `ffmpeg -v error -xerror -i … -f null -` returned 0 with empty stderr | `decode.txt` |
| Loudness / clipping | −16.0 LUFS integrated, −1.5 dBTP true peak (no clipping) | `qa-report.json` |
| Voice vs soothing bed | voice stem −15.3 LUFS, bed −28.3 LUFS (**13.0 dB under**); the bed ducks −8 dB under speech | `qa-report.json → mix_stats` |
| Motion | every second moves (minimum mean frame difference 0.038, at 29–30 s); 0 identical consecutive frames | `qa-report.json` |
| Shot cuts | planned cuts at frames 47 / 135 / 287 / 429 / 597 / 732 are exactly the six largest frame changes (15.4 / 24.6 / 22.2 / 60.4 / 20.2 / 15.2) | `qa-report.json`, `transitions.jpg` |
| No jump between cuts | the largest non-cut change is 13.3 (the card fading in), below the softest cut (15.2) | `qa-report.json` |
| Safe zones | 300 sampled frames, **0 issues** | `layout.json` |
| English intelligibility | faster-whisper **large-v3-turbo, language en**, per line, on the final MP4: **CER 0.000, WER 0.000** | `asr.json` |
| CTA | "Take a mindful break with Mello." 26.60–28.32 s; lock-up from 26.3 s | `narration-timing.md` |

- **Safe zones:** captions inside x 100–900, y 280–460. The study card and the counter tag are never behind caption text, in the right rail, in the bottom zone or past the left margin. His head is never behind caption text.
- **Audio:** the established narrator (Kokoro-82M v1.0, 0.7 × af_bella + 0.3 × am_puck, en-us, speed 0.98), synthesized fresh; English only. **No listen-through:** checked by ASR, loudness, true peak and stems only. ASR punctuates the hook "Stuck halfway through." with a full stop; whether it sounds like a question needs a human ear.
- **Alignment examples:**
  - his arm sags on "sag" (2.75 s), and the middle of the tube dims on "middle" (3.45 s);
  - the start and end bars rise on "start"/"end" (7.7 / 8.25 s), the middle bars on "middle" (8.95 s);
  - the ring is on "20% done" (11.2 s), then on "20% left" at "the smaller number" (13.2 s);
  - "3 done" (15.35 s) flips to "3 left" on "what's left" (17.0 s);
  - "5 done" (21.15 s) flips to "4 left" just after "past halfway" (22.75 s);
  - the tube fills at about 26 s.

## Visual review (frames I looked at)
- **Render 1:** `contact-sheet.jpg`, `transitions.jpg`.
- **Render 2:** `contact-sheet.jpg`, and full-resolution caption crops at 15.4 / 17.1 / 21.4 / 23.4 s.
- **Both:** frame 0 and the thumbnail.
- **During the iterations:** about 40 stills, plus a 300-sample audit before and after the S7 reframe (0 issues both times).
- **Findings:**
  - the tube, balls, tag and halfway ring read clearly;
  - the U-shaped proofreading bars and the 20%/80% card are direction-only illustrations of the cited findings (`context/35`);
  - the lock-up sits above his head; the full tube glows gold.

## Known limitations
- No listen-through (see above).
- Koo & Fishbach 2012 was read as an abstract; the Bonezzi study details come from Emanuel 2019's description. No effect sizes are shown, and no failed replications turned up in my searches ("none found", not "none exist").
- The card shows as a translucent grey panel for about 0.25 s as it fades in at the start of S3 (4.5–4.75 s).
- The user's video-review folder is not reachable from this cloud session. The MP4 and thumbnail are delivered as chat attachments and on the branch.
