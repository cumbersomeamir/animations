# Aarambh english-37 30 s #01: Chien-Shiung Wu and the fall of parity (cover: "MIRROR / BROKEN")

**Final file:** `aarambh-30s-english37-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english37-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic check:** no delivered episode covers Wu, parity, cobalt-60 or symmetry (grep over the context history, episodes 01–38), so the briefed topic was kept. Reasoning and claim map in `../../../../context/51-production-30s-english37-01.md`.
- **Accuracy choices:**
  - The narration credits "Chien-Shiung Wu and colleagues": the experiment was hers with Ambler, Hayward, Hoppes and Hudson at the National Bureau of Standards (NBS), after Lee and Yang proposed the test.
  - "Near absolute zero" (NIST: "about 0.003 K"); "more shot out opposite the spin" is NIST's wording of the result.
  - The electron streams and counters are illustrative (the real detector was a single anthracene counter above the source, read with the field reversed); the 22% / 78% split drawn in the animation is not a measured number.
  - The notebook heading "PARITY NOT CONSERVED!" was added by Ralph Hudson (NIST SP 958, Fig. 1 caption); the README and the caption say so.
- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, a spinning cobalt-60 nucleus beside a cracked standing mirror, its reflection spinning the other way ("MIRROR / BROKEN"); B, her portrait as the hero print with a mirror shard ("SHE TESTED / THE MIRROR").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, A, was exported. The hook animates the same composition (the nucleus and its reflection spin, electrons stream, light runs down the glass).
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/51-production-30s-english37-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/wu-portrait-aip-esva-ccby.jpg` | Wikimedia Commons "Informal portrait of Chien-shiung Wu.jpg" (AIP Emilio Segrè Visual Archives, Segrè Collection), 1280 px thumbnail, cropped to head and shoulders | CC BY 4.0; credit line "AIP Emilio Segrè Visual Archives, Segrè Collection" (licence read from the Commons file page; the AIP repository page returned 403 to this session) |
| `assets/nbs-1957-team-apparatus-pd.jpg` | NIST, "The Fall of Parity" (https://www.nist.gov/pml/fall-parity): NBS photograph, physicists assembling the low-temperature apparatus (1957), as published | U.S. government work (NBS), public domain in the US |
| `assets/nbs-1957-apparatus-sketch-pd.png` | NIST, "The Reversal of Parity Law in Nuclear Physics" (https://www.nist.gov/pml/fall-parity/reversal-parity-law-nuclear-physics): NBS sketch of the apparatus (specimen, counter, magnet poles, liquid helium and nitrogen), drawing only, 2x Lanczos, paper-toned | U.S. government work (NBS), public domain in the US |
| `assets/ambler-notebook-p90-1956-12-27-pd.jpg` | NIST SP 958 pp. 111–115 (2001), Fig. 1 (https://nvlpubs.nist.gov/nistpubs/sp958-lide/111-115.pdf): page 90 of Ernest Ambler's NBS notebook, Dec. 27, 1956; the PDF's embedded 1-bit image, inverted back to ink on paper, halved, toned | U.S. government work (NBS staff notebook; NIST publication), public domain in the US |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Archival treatment:** crops of the published images; the sketch and the notebook are toned (ink on cream); nothing is retouched. Highlights are drawn over the prints (boxes measured from ink row/column profiles).
- **Typeset, not scanned:** the 1957 paper's header (journal, title, authors) is set in type from the bibliographic record (Phys. Rev. 105, 1413, published Feb. 15, 1957); the APS site was not reachable for a scan.
- **Original graphics:** the cobalt-60 nuclei (sphere, spin ring, spin arrow), the electron streams, the mirror panes and crack, the spinning tops, the counters and bars, the temperature readout, the shatter, pills and the TRUSTED / TESTED card and stamp.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. Her name is TTS text "Chen-Shoong Woo" (no phoneme override); "1956" is spoken "nineteen fifty-six"; "cobalt-60" is spoken "cobalt sixty". The CTA take is byte-identical to the approved one.
- **Music and SFX:** original procedural (`audio/build_audio.py`); the counter clicks use the arrival times the renderer exports (`src/cues.json` "hits"), one click per drawn electron. Music is ducked under speech. The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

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
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english37-01.mp4
node src/render.mjs --thumb aarambh-30s-english37-01-thumbnail.png   # thumbnail = frame 0 = candidate A (then saved as RGB)
python tools/asr_words.py aarambh-30s-english37-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
