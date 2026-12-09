# QA — `recall-30s-english34-01.mp4` (English) + thumbnail

- **File:** `videos/recall/production/30s/2026-12-09-english-34/recall-30s-english34-01.mp4`
- **sha256:** `366e5cde6d6cfbfb0d2e19b64f80b8d9a277710c316be1e19634990af080e557`
- **Size:** 11,210,803 bytes (~3.0 Mb/s, x264 CRF 17 as in earlier episodes; the molecule clouds cost bits)
- **Thumbnail:** `recall-30s-english34-01-thumbnail.png`, 1080x1920 PNG, sha256 `a2a7c0128e4c34a76aef194d05a63dcfa1179373abe6da3c4a9c76b6044483f2`

**Topic note:** kept as requested — no earlier episode explains compression heating (E14 mentions a compressor in one line of the fridge
cycle; see `docs/SOURCES.md`).

**How it was checked:** `qa/qa.py`, `qa/narration_sync.py`, `qa/caption_sync.py`, plus decoded-frame reviews of the contact sheet
(1/s), the boundary sheet (first/last frame of every cut and every caption start), targeted full-size frames, and two phone-grid thumbnail
checks. Raw outputs: `qa_report.json`, `ffprobe.json`, `narration_sync.json`, `caption_sync.json`, `audio_report.json`, `cue_table.json`,
`frame0_candidates_phone_grid.png`, `thumbnail_phone_grid_final.png`. Caption area: ink inside x 100–900, y 230–1500, nothing in
y 0–230; labels inside x 100–900, y 560–1460.

**Result: all 25 automated checks pass, and so do narration sync and caption sync** (re-run on the final MP4 after the partial re-render).

## Thumbnail / frame 0 (brief: two truthful thumbnails at 160 px; the strongest used as frame zero)
| check | result |
|---|---|
| candidates | A — front cut-away of the whole barrel: the piston pressing down on a glowing orange pocket of hot molecules, the lower wall warming, dark upper barrel as title space; B — close-up under the piston, one lime molecule rebounding (trail + speed arrow) among dimmed molecules. Same hook "WHY SO / HOT?" |
| comparison | both at 160 px beside E31–E33 (`frame0_candidates_phone_grid.png`) |
| winner | **A**: one strong focal point (the hot pocket), immediate tension (the piston squeezing it), high contrast (orange/yellow on near-black inside lime barrel edges) and the 3-word hook on clean dark space. B was busy at 160 px (many dots, thin trail). Only A was exported |
| final thumbnail | frame 0 (A) + Recall pill above the hook (y 206–270, as E29–E33); re-checked at 160 px beside E33/E32 (`thumbnail_phone_grid_final.png`) |
| frame 0 = thumbnail | decoded frame 0 vs the thumbnail, pill rows (y 200–280) excluded: mean absolute difference 1.51/255 — compression only |
| title | "WHY SO / HOT?" (= the spoken l01), Fredoka ink up to y 591 (deliberately large); pill captions stay within y 342–465 |
| opening | starts on exactly that frame; the push continues to the bottom and the heat flares |

## Render history (honest)
| step | result | fix |
|---|---|---|
| full render (3 workers) | 25/25 checks, narration sync and caption sync passed first time; WER 0.0 | — |
| visual review | `giant_diesel` (20.72–26.45 s): the cylinder walls glowed red while the molecules were still blue (mixed colour code), and the rolled framing put the cylinder head — the hot pocket and the flame — behind the caption pill | wall glow now rises with the squeeze (0.02 → 0.18 from "until" to "hot"); camera pulled back and lowered so the head sits below the caption band; **partial re-render of frames 622–793** with the same renderer; neighbouring frame files 621 and 794 not rewritten (original render timestamps); layout logs merged (900 entries); re-mux; all QA re-run |

## Streams and decode
| check | result |
|---|---|
| video | H.264 High, 1080x1920, yuv420p, 30/1 fps, **900 frames** counted by full decode, 30.000000 s |
| audio | AAC-LC 48 kHz stereo, 30.000000 s |
| container | 30.000000 s |
| full FFmpeg decode | exit 0, empty stderr |
| black frames / static runs | none (luma min/mean/max 31.9/58.7/121.8); longest static run 7 frames (0.23 s) |
| assets | fonts load for every caption; the Recall icon loads (end pill, thumbnail) |

## English narration and audio
| check | result |
|---|---|
| language / voice | English, Kokoro v1.0, established Recall blend af_bella 0.7 + am_puck 0.3, en-us, speed 0.98; generated for this script |
| ASR, final mix | faster-whisper base.en: **WER 0.0**. "Why so hot? Pump a bike tire fast, and the barrel warms up. Inside, air is countless tiny molecules, bouncing off the walls, push the piston down, and each molecule that hits it bounces back faster. Faster molecules mean hotter air. Your push turns into heat, pump fast, and the heat can't escape in time. Diesel engines squeeze air until it's hot enough to light fuel, with no spark plug. Download Recall to turn your study material into lessons." |
| loudness (final MP4) | **−14.6 LUFS**, true peak **−1.5 dBTP**, LRA 2.6 LU, **0 clipped samples** |
| voice over bed | +16.2 … +17.7 dB per line (music ducked ~11 dB and foley ~6 dB under the voice) |
| foley (event log `cue_table.json`) | pump strokes (hook, café), a touch tick, molecule wall pings, piston-hit blips, rising heating tones, the fast plunge, injector hiss, ignition thump; original synthesised score |

## Narration timing (cross-correlation in the decoded final audio)
| line | planned (s) | measured (s) | error | on screen |
|---|---|---|---|---|
| l01 | 0.05 | 0.050 | 0.0 ms | hook_giant (frame 0 = thumbnail; push continues, heat flares) |
| l02 | 2.30 | 2.300 | −0.2 ms | cafe_react (four strokes; touches the warm barrel end) |
| l03 | 5.35 | 5.350 | −0.1 ms | giant_air ("air molecules"; lime molecule bouncing off the walls) |
| l04 | 9.62 | 9.620 | 0.0 ms | giant_bounce (piston moves down; molecule leaves it faster; "faster!") |
| l05 | 14.28 | 14.280 | 0.0 ms | giant_heat (molecules warm blue → orange; "your push", "heat") |
| l06 | 18.08 | 18.080 | −0.1 ms | giant_fast (one plunge; "heat stays in") |
| l07 | 20.82 | 20.820 | 0.0 ms | giant_diesel ("diesel cylinder"; squeeze, spray, "fuel ignites", "no spark plug") |
| l08 | 26.45 | 26.450 | 0.0 ms | cafe_cta (CTA, Recall pill) |

## Captions and layout (renderer box log, all 900 frames)
- All 14 caption groups start within 0.00–0.06 s before their first spoken word and stay until their last; ≤ 2 lines; one headline
  (frame-0 title) plus the current caption; English only; pill caption ink y 342–465; y 0–230 clear; labels inside the central region; no
  overlaps between captions, labels and the brand pill.

## Visual review (decoded frames)
- Contact and boundary sheets: one idea per cut; cool air is blue, warmed air orange/yellow throughout; the featured molecule visibly leaves
  the moving piston faster (arrow flips and grows); the "your push" arrow turns orange as the gas warms; after the fix the diesel shot starts
  dark with blue air, warms with the squeeze, and the hot pocket, spray and flame sit below the caption; nothing vital in the bottom/right UI zone.

## Not verified / limits
- I cannot listen: audio is judged from loudness, peaks, voice-over-bed ratios, ASR and the event log, not by ear.
- I did not watch the MP4 in real time; motion was reviewed from decoded frames and frame-difference statistics.
- Molecule count, speeds, piston speed and the diesel compression are illustrative; the simulation is a simplified model (see
  `docs/SOURCES.md`). The Feynman quotes were read from a mirror; every narrated claim also has a directly read source.
