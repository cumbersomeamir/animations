# QA — `recall-30s-english29-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-02-english-29/recall-30s-english29-01.mp4`
- **sha256:** `6993472867f8ee664cafcd98bd64786cf7ab2e69cca5e682e966916de5ac5572`
- **Size:** 9,060,616 bytes (~2.4 Mb/s, x264 CRF 17 as in earlier episodes)
- **Thumbnail:** `recall-30s-english29-01-thumbnail.png`, 1080x1920 PNG, sha256 `6889c88ac7858c3a1f75959eca20bbdc8a8f7508bf69b144db2d71ddb3c4d13e`

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted frames, and two phone-grid thumbnail checks.
Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (re-run on the final MP4 after the partial re-render).

## Thumbnail / frame 0 (brief: two candidates, compare at phone-grid size, export only the winner)
| check | result |
|---|---|
| candidates | A — diagonal side profile (chuck upper-left, lead to a small glowing point lower-right); B — end-on macro: oversized glowing graphite point framed by three brass jaws in their steel ring. Same title on both |
| comparison | both at 160 px wide in a 3-column grid beside the E26–E28 thumbnails (`frame0_candidates_phone_grid.png`) |
| winner | **B**: one dominant subject, bold round silhouette, strongest tonal contrast (lime-white point vs dark brass/ink), strong depth (point near, jaws behind), restrained palette (ink, graphite, brass, steel, lime), 3-word hook readable at 160 px. A: thin diagonal subject, small glow, subject clipped and touching the title. Only B was exported |
| final thumbnail | frame 0 (B) + Recall pill placed above the hook (y 206–270) so it never touches the subject; re-checked at 160 px beside E27/E28 (`thumbnail_phone_grid_final.png`) — hook and subject both read |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.46/255 (p99 5) — compression only |
| title | "ONE CLICK. / HOW?" (= the spoken l01), Fredoka ink x 213–867, y 354–591 — the frame-0 hook is deliberately extra large for 160 px legibility; pill captions stay within y 342–465 |
| payoff of the promise | the opening shot animates exactly that framing: the click pushes the point toward us, the ring stops, the jaws visibly spread (0.7–0.9 s), then return — the point ends a sliver further out |

## Render history (honest)
| step | result | fix |
|---|---|---|
| full render (3 workers) | 25/25 checks, narration sync and caption sync passed first time | — |
| motion review | longest near-static run 53 frames (1.77 s, under the 2 s check) at the end of the payoff (24.6–26.3 s), after the camera had arrived at the sliver | slow push-in plus a gentle pulse on the lime sliver for the shot's last two seconds; **partial re-render of frames 730–793**; untouched neighbours 729 and 794 byte-identical (md5); layout logs merged (900 entries); re-mux; all QA re-run → longest static run 20 frames |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 28.7/59.5/117.2 — a deliberately dark ink set); longest static run 20 frames (0.67 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "One click how. Each click feeds out the same tiny length of lead. Inside, little jaws grip the lead. A spring pulls them back into a ring that squeezes them shut. Click, jaws, ring, and lead slide forward until the ring hits a stop. The jaws keep going, spring open, and let go. A rubber grip holds the lead while the spring pulls the jaws back. That short-ring travel is the sliver you get. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 2.0 LU, **0 clipped samples** |
| voice over bed | +16.2 … +19.9 dB per line |
| foley (event log `cue_table.json`) | knock clicks, a tink as the ring meets its stop and as the jaws spring open, spring creaks, a slide whisper during the slow press, a click when the ring returns home, payoff blips, café pencil clicks; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | −0.1 ms | hook_giant (frame 0 = thumbnail; the click) |
| l02 | 2.60 | 2.600 | 0.0 ms | cafe_react (three clicks, lime flash at the lead point) |
| l03 | 5.70 | 5.700 | 0.0 ms | giant_jaws ("jaws") |
| l04 | 7.95 | 7.950 | 0.0 ms | giant_ring ("spring", "ring") |
| l05 | 11.40 | 11.400 | 0.0 ms | giant_press (to the stop; "stop") |
| l06 | 15.75 | 15.750 | 0.0 ms | giant_open (jaws spread) |
| l07 | 18.90 | 18.900 | 0.0 ms | giant_return ("rubber grip") |
| l08 | 23.00 | 23.000 | 0.0 ms | payoff ("ring travel" → "sliver") |
| l09 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 12 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; pill caption ink x 213–867, y 342–465; y 0–230 clear; labels inside the central
  region; no overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; the press moves chuck, ring and lead together until the ring meets the stop; the jaws
  spread only after the ring stops; on return the jaws re-enter the ring and push it home while the lead stays (rubber grip glowing);
  the payoff's two lime bands are the same length; nothing vital in the bottom/right UI zone.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- A simplified generic clutch is shown (three jaws; makers use two, three or more); proportions compressed, the lead steps exaggerated;
  no per-click number is claimed (see `docs/SOURCES.md`).
