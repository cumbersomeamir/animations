# Aarambh english-38 30 s #01: Elijah McCoy and the oil cup that worked while engines ran (cover: "OIL WHILE / IT RUNS")

**Final file:** `aarambh-30s-english38-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english38-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic check (replaced):** the brief suggested Garrett Morgan and his three-position traffic signal. That is episode 09 (english-07, record 20), and it had already been suggested again once and replaced (episode 13, Gideon Sundback). So it was replaced again, this time with Elijah McCoy and his first patent, U.S. 129,843 (July 23, 1872), "Improvement in Lubricators for Steam-Engines". It fits the same genre: an overlooked Black inventor and a transport-safety and reliability improvement, documented by the National Inventors Hall of Fame and by his own patent. No earlier episode covers McCoy, lubricators or locomotives (grep over the context, episodes 01–39). The reasoning and claim map are in `../../../../context/52-production-30s-english38-01.md`.
- **Accuracy choices:**
  - The patent says "Improvement", and lubricators existed before 1872. So the narration says "His 1872 patent improved the oil cup", not that he invented it.
  - "trained as an engineer in Scotland" and "discrimination kept him a railroad fireman, oiling engines" follow the NIHF page. That page says he studied mechanical engineering in Edinburgh, that "widespread discrimination prevented him from finding work as a mechanical engineer", and that he worked as a fireman for the Michigan Central Railroad, where his duties included lubricating the engine's moving parts.
  - The mechanism follows the patent's own sentence: "When the steam presses upon the piston the valve rises and allows the oil … to pass out". The spring then forces the rod down and closes the valve. That sentence is shown as a print from page 2.
  - "Engines could be oiled while they ran" follows NIHF: "made it possible to lubricate engines while they ran".
  - The popular "the real McCoy" story is left out: NIHF only says "historians believe" it.
- **Thumbnail art direction:**
  - Two frame-0 candidates were made:
    - A: a stopped steam engine with an oil can at its running gear ("STOPPED / TO OIL?").
    - B: his oil cup in section, glowing and dripping, beside his portrait print ("OIL WHILE / IT RUNS").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes) in `qa/thumbnail_phone_grid.png`. The measurements and reasons are in `qa/thumbnail_candidates.txt`.
  - B was exported as frame 0. A's art is reused as the problem shot ("To be oiled."), reached by an oil-drop match cut.
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map and QA: `../../../../context/52-production-30s-english38-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/mccoy-portrait-c1895-pd.jpg` | Wikimedia Commons "Elijah McCoy c1895.jpg", 1280 px thumbnail, cropped inside the print (the archive's handwritten margin note is left out). Commons describes it as a scan from the Collections of The Henry Ford (accession 96.0.32.48), from an original cabinet card in the Burton Historical Collection, Detroit Public Library (ID bh009592); photographer unknown; 1904 cabinet card from Sexton & Maxwell, St. Louis; dated c. 1895 | Public domain in the US (published before January 1, 1931), per the Commons file page |
| `assets/us129843-1872-p1-pd.png` | U.S. Patent 129,843, E. McCoy, "Improvement in Lubricators for Steam-Engines", patented July 23, 1872, page 1 (header and drawing). Taken from the USPTO scan as served by Google Patents (`patentimages.storage.googleapis.com/.../US129843.pdf`), halved with Lanczos and toned | U.S. patent, public domain |
| `assets/us129843-1872-p2-steam-quote-pd.png` | the same patent, page 2: "When the steam presses upon the piston the valve rises and allows the oil or other lubricating material used to pass out." Three lines cropped and toned; ink fragments of the neighbouring lines are blanked | U.S. patent, public domain |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (the app's own icon) | — |

- **Archival treatment:** these are crops. The patent pages are toned from black-on-white to ink on cream, and nothing is retouched. Highlights are drawn over the prints, with boxes measured from ink row and column profiles.
- **Original graphics:**
  - the locomotive (a generic 4-4-0, not a specific engine), the oil can, the firebox and shovel;
  - the oil-cup cut-away, drawn after his Fig. 1 with his letters A, B, C, D, E, G, b, d, e and marked "ILLUSTRATION · AFTER HIS 1872 DRAWING";
  - the steam, oil drops, the dusk landscape, the MANUAL / AUTO switch and the pills.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, using the approved Meshline/Recall blend (0.7 af_bella + 0.3 am_puck, en-us, speed 0.98).
  - "1872" is spoken "eighteen seventy-two".
  - "Elijah McCoy" needs no override.
  - The CTA take is byte-identical to the approved one.
- **Music and SFX:** original and procedural (`audio/build_audio.py`).
  - Every sound effect follows a drawn event: times come from the renderer (`src/cues.json`), and the coal and drip sounds follow the drawn loops.
  - Music is ducked under speech.
  - The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

## Rebuild (from this folder)
```bash
npm ci
python -I tools/cutouts.py <download dir>                              # assets/* crops (committed); inputs listed in the script's docstring; needs numpy, scipy, poppler-utils
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S9.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english38-01.mp4
node src/render.mjs --thumb aarambh-30s-english38-01-thumbnail.png   # thumbnail = frame 0 = candidate B (then saved as RGB)
python tools/asr_words.py aarambh-30s-english38-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
