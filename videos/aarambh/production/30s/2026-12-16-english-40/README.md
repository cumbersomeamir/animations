# Aarambh english-40 30 s #01: Dorothy Vaughan, from human computer to FORTRAN programmer (cover: "COMPUTERS / WERE PEOPLE")

**Final file:** `aarambh-30s-english40-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english40-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic check (replaced):** the brief asked for Katherine Johnson and the orbital calculations she checked for John Glenn. That is already episode 05 (hindi-03, 2026-11-03, `../2026-11-03-hindi-03/`; record `../../../../context/16-production-30s-hindi03-01.md`), so the brief's own rule applied: a different verified topic of the same genre. The replacement is her West Area colleague Dorothy Vaughan, who led the segregated West Area Computers and then became an expert FORTRAN programmer. No delivered episode covers Vaughan, the West Area Computers, the IBM 704 or FORTRAN. Reasoning and claim map: `../../../../context/54-production-30s-english40-01.md`.
- **Accuracy choices:**
  - Everything narrated follows NASA's biography "Dorothy Vaughan" (Margot Lee Shetterly) and NASA History "When the Computer Wore a Skirt: Langley's Computers, 1935–1970".
  - "Computers used to be people": NASA History, "the term 'computer' referred to people, not machines. It was a job title".
  - "In 1949, she became the first Black supervisor": NASA, "In 1949, Dorothy Vaughan was promoted to lead the group, making her the NACA's first black supervisor". Some accounts call the 1949 post "acting"; the video follows NASA.
  - "When that office closed in 1958, she moved to electronic computing, becoming an expert FORTRAN programmer": NASA, segregated facilities "including the West Computing office, were abolished"; she joined the Analysis and Computation Division "on the frontier of electronic computing" and "became an expert FORTRAN programmer".
  - Left out on purpose: that she taught her staff FORTRAN (a film scene; the NASA biography does not say it). The video says only that she learned it.
  - The 1952 cover photo and the 1957 IBM 704 photo show other Langley staff, not Dorothy Vaughan. The cover's headline is general, and her portrait is only placed beside the 704 print, never inside it.
  - The cafeteria drawing (1944) is shown as evidence of segregation at Langley West Area; its "COLORED" and "WHITE" dining-room labels are highlighted.
- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, the 1952 photo of a human computer at her Friden ("COMPUTERS / WERE PEOPLE"); B, her portrait in front of the IBM 704 room ("SHE WAS / THE COMPUTER").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes) in `qa/thumbnail_phone_grid.png`; reasons and measurements are in `qa/thumbnail_candidates.txt`.
  - A was exported as frame 0.
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map and QA: `../../../../context/54-production-30s-english40-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/vaughan-portrait-nasa.jpg` | Header photo of NASA's biography "Dorothy Vaughan" (https://www.nasa.gov/people/dorothy-vaughan/), cropped inside the vignette. Undated; no third-party credit on the page | NASA image (NASA media usage guidelines: generally not subject to U.S. copyright) |
| `assets/computer-friden-1952-nasa.jpg` | NASA LRC-1952-B701_P-74753, "Computer at her work with microscope and the Friden calculating machine", from NASA History "When the Computer Wore a Skirt" | NASA image |
| `assets/ibm704-langley-1957-nasa.jpg` | NASA LRC-1957-B701_P-05391, "IBM 704 Computer Operations", Langley, 16 Dec 1957, photographer NACA/Taub (NASA Image and Video Library) | NASA image |
| `assets/westarea-cafeteria-1944-plan-nasa.jpg`, `assets/westarea-cafeteria-1944-title-nasa.jpg` | NACA drawing LD-13899 sheet 42, "West Area Cafeteria, Bldg. No. 1227", drawn 8-8-44 (NASA Langley Engineering Drawing Files, via NASA History "When the Computer Wore a Skirt"): the floor plan and its title block, cropped, scaled and toned | U.S. government work (NACA), public domain |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (the app's own icon) | — |

- **Archival treatment:** crops only, nothing retouched; the drawing is toned from black-on-white to ink on cream. Highlights are drawn over the print, with boxes measured from ink profiles.
- **Original graphics (marked "ILLUSTRATION" on screen):**
  - a generic desk calculating machine (ten columns of keys, a result register) and a pencil computing sheet;
  - an 80-column punched card with one FORTRAN statement, `Q = 0.5*RHO*V**2` (dynamic pressure), punched column by column in IBM 704 FORTRAN card code (letters as zone + digit, `=` 3-8, `.` 12-3-8, `*` 11-4-8). It is an example, not a card of hers;
  - the stamp, pills, arrow, rings and the lesson panel.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, using the approved Meshline/Recall blend (0.7 af_bella + 0.3 am_puck, en-us, speed 0.98).
  - "1949" and "1958" are spoken as years.
  - The CTA take is byte-identical to the approved one (md5 611764a9…).
- **Music and SFX:** original and procedural (`audio/build_audio.py`).
  - Every sound effect follows a drawn event, with times taken from the renderer (`src/cues.json`): calculator keys, the result register, one keypunch chunk per punched column, the stamp, page turns.
  - Music is ducked under speech.
  - The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

## Rebuild (from this folder)
```bash
npm ci
python -I tools/cutouts.py <download dir>                              # assets/* crops (committed); inputs listed in the script's docstring
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S8.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english40-01.mp4
node src/render.mjs --thumb aarambh-30s-english40-01-thumbnail.png   # thumbnail = frame 0 = candidate A (then saved as RGB)
python tools/asr_words.py aarambh-30s-english40-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
