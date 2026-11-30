# QA — `recall-30s-english26-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-11-29-english-26/recall-30s-english26-01.mp4`
- **sha256:** `9d7c20cc3a9c2ab78c8e330ea583e918e4899280c80f11bd4f693bcedac80b57`
- **Size:** 10,566,660 bytes (~2.8 Mb/s, x264 CRF 17 as in earlier episodes)
- **Thumbnail:** `recall-30s-english26-01-thumbnail.png`, 1080x1920 PNG, sha256 `0271a4200624bec305dd890cc7e76760cc751782c036f0334a0d2dd491898dae`

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start) and targeted frames. Raw outputs: `qa_report.json`,
`ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`. Caption area: ink inside x 100–900,
y 230–1500, nothing in y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (re-run on the final MP4 after the partial re-render).

## Render history (honest)
| step | result | fix |
|---|---|---|
| source checkpoint d35a69e; session paused; resumed on "Try again" | the full render had not started; the working tree was clean and equal to the remote | full render started from the checkpoint |
| full render (3 workers, ~6.5–8 min each) | 25/25 checks, narration sync and caption sync passed first time | — |
| visual review of the boundary sheet + frames | `pen_click` (23.71–26.45 s): the caption pill touched the performer's hair, and the pen started lowering at 25.6 s so it slid out of the bottom of the frame before the cut | camera pulled back and aimed slightly higher; the pen now lowers inside the CTA shot (26.45–27.3 s). Stills previewed, then **partial re-render of frames 712–822** with the same renderer; untouched neighbours 711 and 823 byte-identical (md5; frame 822 also identical because the pen pose there is the same in both versions); layout logs merged (900 entries); re-mux; all QA re-run |

## First frame (batch rule)
| check | result |
|---|---|
| frame 0 content | giant click-pen cut-away: lime barrel cut in half, beige ridged sleeve with a lime lug at the top of a long channel, steel-blue push button, spring below; title "ONE CLICK OUT. / NEXT CLICK IN." (= the spoken l01) at full opacity; no logo intro, no fade |
| title bounds | Fredoka title ink x 207–873, y 387–558 (renderer box log, frame 0) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, Recall-pill rows (y 1395–1475) excluded: mean absolute difference 1.51/255 (p99 6) — compression only |
| hook | the giant pen clicks out (snap at 0.20 s, lugs catch at 0.52 s), the camera pulls back to the whole pen, then it clicks in (1.15 s; tip gone by 1.56 s); narrator starts at 0.05 s (measured 0.050 s) |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 43.6/92.2/123.1); longest static run 26 frames (0.87 s, the held tip shot) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "One click out, next click in. Same push, so how does the pen know? Inside, a spring pushes the ink tube up. A click drives a cam down past ridges. Slanted teeth turn the cam a little each time. Let go and the cam catches on a ledge. The tip stays out. Click again, it turns into a long channel, and the spring pushes it back in. Ledge channel, ledge channel, out in, out in. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 2.3 LU, decoded peak 0.84, **0 clipped samples** |
| voice over bed | +16.3 … +19.0 dB per line |
| foley (event log `cue_table.json`) | pen snaps on every press/catch/top-out, cam slides on each turn and slide, spring rings when the spring pushes, ticks on tags, alternating blips in the path trace, small snaps for the café pen; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.1 ms | hook_giant (frame 0 + title; click out, pull back, click in) |
| l02 | 2.30 | 2.300 | 0.0 ms | pen_react (café pen clicked out and in; raised brow) |
| l03 | 4.95 | 4.950 | 0.0 ms | giant_spring ("spring"; partial press, spring pushes the tube back) |
| l04 | 7.55 | 7.550 | 0.0 ms | giant_press ("cam", "ridges"; lugs driven below the ridges) |
| l05 | 10.20 | 10.200 | 0.0 ms | giant_turn (ridges ghosted; "slanted teeth" turn the cam) |
| l06 | 13.20 | 13.200 | 0.0 ms | giant_ledge ("ledge") → tip_out at 15.65 |
| l07 | 17.25 | 17.250 | 0.0 ms | giant_channel ("long channel") → giant_retract at 19.88 (spring returns, tip goes in) |
| l08 | 22.15 | 22.150 | 0.0 ms | path_trail ("ledge", "channel"; traced path) → pen_click at 23.71 (out, in, out, in) |
| l09 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 13 caption groups start within −0.02…+0.05 s of their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; caption ink x 207–873, y 342–558; y 0–230 clear; labels inside the central
  region; no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the lug path is consistent (down past the ridges, turn, up a slanted end into the next
  opening; ledge holds the tip out, long channel lets it go in); the ghosted shot shows the button's slanted teeth on the lugs' slanted
  tops; the trace alternates ledge/channel; café, performer and pen stay consistent; nothing vital in the bottom/right UI zone.
- After the fix: the caption clears the performer's hair in `pen_click`, and the pen stays in frame until the cut.
- Known, kept: the brand pill fades in over the top of the performer's hair at the very start of the CTA dolly (same CTA camera and pill
  as E13–E25); it clears as the camera pulls back.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- The pen is a generic simplified rotating-cam model; counts, sizes, travel, speeds, the trace and the café pen's tip travel are
  illustrative (see `docs/SOURCES.md`).
