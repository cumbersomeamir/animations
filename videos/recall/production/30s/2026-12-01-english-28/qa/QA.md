# QA — `recall-30s-english28-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-01-english-28/recall-30s-english28-01.mp4`
- **sha256:** `6af31ce03831f898719771a8551ff008288be56c1c24332449f477d60e69d9fe`
- **Size:** 13,117,978 bytes (~3.5 Mb/s, x264 CRF 17 as in earlier episodes; the fine roll rings cost bits)
- **Thumbnail:** `recall-30s-english28-01-thumbnail.png`, 1080x1920 PNG, sha256 `846fe1d0a0304eb240a1fd5362ed4dd6d38b4d8526ea020e67346ac3e14a5abc`

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start) and targeted frames. Raw outputs: `qa_report.json`,
`ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`. Caption area: ink inside x 100–900,
y 230–1500, nothing in y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (re-run on the final MP4 after the partial re-render).

## Render history (honest)
| step | result | fix |
|---|---|---|
| full render (3 workers) | 25/25 checks, narration sync and caption sync passed first time | — |
| visual review of the boundary sheet | the first ~0.4 s of `giant_spring` (8.40–8.84 s) showed a dark drum: the dark steel spring only lit up as "spring" was spoken | a faint base glow on the spring for the whole shot; **partial re-render of frames 252–329** (the shot) with the same renderer; untouched neighbours 251 and 330 byte-identical (md5); layout logs merged (900 entries); re-mux; all QA re-run |

## First frame (batch rule)
| check | result |
|---|---|
| frame 0 content | giant lime tape measure with its front plate cut away under the title: the wound tape roll on the reel, the glowing lime spiral spring inside, the tape locked out through the mouth with the lock slide on the front edge; title "WHAT PULLS / IT BACK IN?" (= the spoken l01) at full opacity; no logo intro, no fade |
| title bounds | Fredoka title ink x 207–873, y 369–576 (renderer box log, frame 0) — the frame-0 headline at 112 px, slightly lower than recent titles (y ≈ 387–558) because the words are short; inside the QA caption area |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, Recall-pill rows (y 1395–1475) excluded: mean absolute difference 1.56/255 (p99 10, the fine roll rings) — compression only |
| hook | on "back" (0.47 s) the lock lets go (click 0.55 s), the tape zips home and the hook clacks at 1.50 s; narrator starts at 0.05 s (measured 0.050 s) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 58.0/92.7/122.6); longest static run 10 frames (0.33 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "what pulls it back in. Lock it and it stays. Unlock it and it zips home. Inside, the steel tape is wound on a reel. A coiled spring links the reel to the case. Pulling the tape turns the reel and tensions the spring. The lock presses a shoe onto the tape, pinching it to the case. Friction holds it against the spring's pull. Unlock it and the spring spins the reel, winding the tape back. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.8 LUFS**, true peak **−1.5 dBTP**, LRA 2.9 LU, **0 clipped samples** |
| voice over bed | +16.0 … +20.4 dB per line |
| foley (event log `cue_table.json`) | tape whirs (slow when the reel turns gently, fast on every zip home), lock/unlock clicks, the shoe's thunk, a rising spring creak on "tensions", hook clacks, ticks on tags, arrow whooshes; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.1 ms | hook_giant (frame 0 + title; unlock, zip home) |
| l02 | 2.30 | 2.300 | 0.0 ms | cafe_react (pull, lock, let go — it stays; unlock — zips home) |
| l03 | 5.80 | 5.800 | 0.0 ms | giant_reel ("reel") |
| l04 | 8.60 | 8.600 | 0.0 ms | giant_spring ("spring", "fixed post") |
| l05 | 11.20 | 11.200 | 0.0 ms | giant_pull (reel turns, coils tighten and glow) |
| l06 | 14.60 | 14.600 | 0.0 ms | giant_lock ("lock", "shoe"; shoe pinches the tape) |
| l07 | 18.20 | 18.200 | 0.0 ms | friction ("friction", "spring pull") |
| l08 | 20.80 | 20.800 | 0.0 ms | giant_release (unlock, reel spins, tape winds back, hook clack 23.9) → cafe_zip at 24.75 |
| l09 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 13 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; caption ink x 207–873, y 342–576 (the lowest point is the frame-0 headline;
  pill captions stay within y ≈ 342–465); y 0–230 clear; labels inside the central region; no overlaps between captions, labels and the
  brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the roll's radius and the reel's rotation follow the tape length; the spring's coils
  tighten as the reel turns and loosen on the way back; the lock slide, link and shoe move together; the hook returns into the mouth at
  each zip; café, performer and tape stay consistent; nothing vital in the bottom/right UI zone.
- After the fix: the spring is visible from the first frame of its close-up.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- A simplified generic power-return tape is shown; spring layout and brake designs vary by maker; sizes, turns, speeds and arrows are
  illustrative (see `docs/SOURCES.md`).
