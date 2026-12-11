# QA — `recall-30s-english35-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-11-english-35/recall-30s-english35-01.mp4`
- **sha256:** `5b045cf43c11fa401a9df593b7802b7603365c5e18b5709dfd275bbe874548b6`
- **Size:** 10,972,782 bytes (~2.9 Mb/s, x264 CRF 17 as in earlier episodes)
- **Thumbnail:** `recall-30s-english35-01-thumbnail.png`, 1080x1920 PNG, sha256 `0d3b95c12033579c3a04f8aa5afdaffbfc2a6784e8793236b9a682e82d97923b`

**Topic note:** the requested zipper-slider topic repeats E25 (2026-11-27); it was replaced by the hook-and-loop fastener (see
`docs/SOURCES.md`).

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted decoded frames, and two phone-grid thumbnail
checks. Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (re-run on the final MP4 after the partial re-render).

## Thumbnail / frame 0 (brief: two truthful 160 px cover candidates; the stronger used as frame zero)
| check | result |
|---|---|
| candidates | A — the cut-away mid-peel: the blue loop tape lifting on a diagonal, lime (loaded) hooks with stretched loops at the peel line, title on dark space; B — close-up of one lime hook bent open with its loop at the tip and a lime pull arrow. Same hook "WHY DOES / THIS PEEL?" |
| comparison | both at 160 px beside E32–E34 (`frame0_candidates_phone_grid.png`) |
| winner | **A**: the lifting tape reads at once as "peel" (truthful to the title), the diagonal gives the tension, the title sits on clean space. B had a strong single focal point but read as an unidentified hook at 160 px and its arrow ran through the title. Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (y 206–270, as E29–E34); re-checked at 160 px beside E34/E33 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.44/255 (p99 7) — compression only |
| title | "WHY DOES / THIS PEEL?" (= the spoken l01), Fredoka ink x 210–870, up to y 591 (deliberately large); pill captions stay within y 342–465 |
| opening | starts on exactly that frame; the peel runs on, loops slip off and hooks spring back |

## Render history (honest)
| step | result | fix |
|---|---|---|
| full render (3 workers) | 25/25 checks, narration sync and caption sync passed first time; WER 0.0 | — |
| visual review | `giant_peel` (20.05–26.45 s) opened on flat tape for ~0.7 s (the camera was clamped left of the incoming peel line) | camera clamp widened so the shot opens on the peel; **partial re-render of frames 602–793** with the same renderer; neighbouring frame files 601 and 794 not rewritten (original render timestamps); layout logs merged (900 entries); re-mux; all QA re-run |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 39.3/63.8/122.0); longest static run 19 frames (0.63 s: the sprung-back hook settling before the cut at 16.65 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "Why does this peel? Tug it sideways and it holds. Peel the edge and it rips open. One strip has tiny tough hooks. The other has soft loops. Press them together, and the hooks catch the loops. Pull hard on one hook, and it bends open until the loop slips off. Tug sideways and every hook shares the pull at once. Peel and only the front row takes the pull, so they let go row by row. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 2.8 LU, **0 clipped samples** |
| voice over bed | +16.1 … +20.2 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |
| foley (event log `cue_table.json`) | peel crackle with a click at every hook release (28 releases, timed from the renderer's own release solution in `build/physics.json`), café strap strain and rip, catch clicks, the one-hook strain, rising tone, slip click and spring twang, sideways-pull strain, tag ticks; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | 0.0 ms | hook_giant (frame 0 = thumbnail; the peel runs on) |
| l02 | 2.25 | 2.250 | 0.0 ms | cafe_react (strap tugged sideways and holds; peeled, it rips open) |
| l03 | 6.15 | 6.150 | 0.0 ms | giant_parts ("hooks", "loops") |
| l04 | 9.80 | 9.800 | 0.0 ms | giant_press (loops catch on the crooks; "caught!") |
| l05 | 12.55 | 12.550 | 0.0 ms | giant_one (one hook bends open, the loop slips off; "one hook", "bends open") |
| l06 | 16.75 | 16.750 | 0.0 ms | giant_shear (every hook leans and glows; "every hook pulls") |
| l07 | 20.15 | 20.150 | −0.2 ms | giant_peel (only the peel line glows and lets go; "front row only") |
| l08 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 14 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; pill caption ink y 342–465; y 0–230 clear; labels inside the central region; no
  overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the colour code holds (hooks white-grey, loops blue, lime = carrying the pull); loops are
  threaded on the crooks after the press; the single hook visibly bends open and its loop slips off the tip; in the sideways pull every hook
  is lime at once and none lets go; in the peel only the hooks at the travelling peel line are lime and they let go column after column; the
  café face stays below the caption; nothing vital in the bottom/right UI zone.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- Hook size, count, opening angle and peel angle are illustrative; loops breaking is not shown; no per-hook force or shear/peel ratio is
  claimed (see `docs/SOURCES.md`).
