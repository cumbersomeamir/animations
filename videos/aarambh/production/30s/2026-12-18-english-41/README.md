# Aarambh english-41 30 s #01: Ellen Swallow Richards and the salt map of Massachusetts water (cover: "SEWAGE IN / CLEAR WATER?")

**Final file:** `aarambh-30s-english41-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english41-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic check (kept):** the brief asked for Ellen Swallow Richards and the Massachusetts water survey. No delivered episode covers Richards, the 1887–1890 survey, chlorine or water testing (searched every context record and batch folder). The nearest episodes are different stories: John Snow's Broad Street pump map (ep20) and Florence Nightingale's mortality diagram (ep18). So the topic is used as briefed.
- **Accuracy choices:**
  - "In 1887, Ellen Swallow Richards helped lead a water survey": MIT News, the 1887 State Board of Health survey was "Led by Ellen H. Swallow Richards, an instructor at the lab". The 1890 report's preface (Thomas M. Drown) says "Associated with me in the direction of the chemical work, during the entire time, has been Mrs. R. H. Richards", so she co-directed it; the video says "helped lead".
  - "The lab measured the salt in over 20,000 samples": MIT News, "the two-year survey analyzed more than 20,000 samples". The salt is measured as chlorine (the 1890 report gives "normal chlorine" in parts per 100,000).
  - "Sea salt blows inland, fading away from the coast": the 1890 report, p. 681: the source of normal chlorine "is mainly the salt of the sea water", carried by wind and rain; the isochlors are close together near the coast and wider apart inland. The map's values run from 2.16 (Nantucket) to .10 (the far west).
  - "Water saltier than normal pointed to sewage": the 1890 report, p. 682: chlorine above the normal level indicates sewage pollution (it marks pollution even after other signs are gone, so it is a pointer, not proof of present danger; hence "pointed to").
  - "It led to America's first state water standards": Science History Institute, the survey "led to the first state water-quality standards in the nation"; MIT News, Massachusetts "established the first water-quality standards ... in the country".
  - Left out on purpose: the Lowell sewage-treatment plant, and calling her MIT's first woman graduate or chemist (both stated variously; not needed).
  - The glass, the salt specks, the sea-salt diagram, the salt gauge and the row of drops are illustrations (dissolved salt is invisible), marked "ILLUSTRATION" where they carry a claim.
- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, an illustrated glass of clear water ("SEWAGE IN / CLEAR WATER?"); B, the 1890 Normal Chlorine map ("A MAP / OF SALT").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes) in `qa/thumbnail_phone_grid.png`; reasons and measurements are in `qa/thumbnail_candidates.txt`.
  - A was exported as frame 0.
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map and QA: `../../../../context/55-production-30s-english41-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/richards-portrait-1912-pd.jpg` | Frontispiece portrait of Ellen H. Richards in Caroline L. Hunt, *The Life of Ellen H. Richards* (Boston: Whitcomb & Barrows, 1912), Science History Institute Digital Collections, work bu08e7l (https://digital.sciencehistory.org/works/bu08e7l); cropped to the oval | Public Domain Mark 1.0 (courtesy of Science History Institute); published 1912 |
| `assets/water-laboratory-1912-pd.jpg` | Plate "The Water Laboratory, showing the famous chlorine map", same book and work; cropped | Public Domain Mark 1.0 (courtesy of Science History Institute); published 1912 |
| `assets/normal-chlorine-map-1890-pd.jpg` | Fold-out "State Board of Health Map of the State of Massachusetts showing Normal Chlorine", in *Examinations by the State Board of Health of the Water Supplies and Inland Waters of Massachusetts, 1887–1890, Part I* (Boston, 1890); Internet Archive b2499649x (London School of Hygiene & Tropical Medicine copy, https://archive.org/details/b2499649x), page n706; downscaled | Public Domain Mark; Massachusetts state report, 1890 |
| `assets/sample-places-map-1890-pd.jpg` | Fold-out "... Map of the State of Massachusetts showing River Basins, and places at which samples of water were collected", same volume, page n6; downscaled | Public Domain Mark; 1890 |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (the app's own icon) | — |

- **Not used:** MIT's own copy of the chlorine map (MIT Dome record marked "may be under copyright"); the 1890 scan of the same map is used instead.
- **Archival treatment:** crops and downscales only, nothing retouched (`tools/cutouts.py`). Highlights and rings are drawn over the prints at boxes measured on the scans (title, ".10", "2.16", "2.39").
- **Original graphics:** the glass of water, the salt specks and lens, the sea-salt diagram (coast, wind arrows, a fading bar; marked "ILLUSTRATION"), the salt gauge with a NORMAL line and a red excess (marked "ILLUSTRATION"), the lesson's row of drops, stamps, pills and rings.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, using the approved Meshline/Recall blend (0.7 af_bella + 0.3 am_puck, en-us, speed 0.98).
  - "1887" is spoken as a year; "20,000" as "twenty thousand".
  - The CTA take is byte-identical to the approved one (md5 611764a9…).
- **Music and SFX:** original and procedural (`audio/build_audio.py`).
  - Every sound effect follows a drawn event, with times taken from the renderer (`src/cues.json`): the drop and ripple, pill clicks, sample-counter ticks, the tide wash, wind under the sea diagram, map paper and highlighter strokes, the gauge filling, the stamps, page turns.
  - Music is ducked under speech.
  - The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

## Rebuild (from this folder)
```bash
npm ci
python -I tools/cutouts.py <download dir>                              # assets/* crops (committed); inputs listed in the script's docstring
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S9.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english41-01.mp4
node src/render.mjs --thumb aarambh-30s-english41-01-thumbnail.png   # thumbnail = frame 0 = candidate A (then saved as RGB)
python tools/asr_words.py aarambh-30s-english41-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
