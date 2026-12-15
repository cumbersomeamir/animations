# Aarambh english-39 30 s #01: Maria Telkes and the Dover Sun House, heated by sunshine stored in salt (cover: "SUNSHINE / AT NIGHT?")

**Final file:** `aarambh-30s-english39-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english39-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic check (kept):** the brief asked for Maria Telkes and the Dover Sun House. No earlier episode covers Telkes, solar heating, Glauber's salt or the Sun House (grep over the context, episodes 01–40), so the topic was kept. It is the same genre as the recent run: an overlooked inventor and a practical energy idea, documented by the National Inventors Hall of Fame, the USPTO, PBS American Experience and her own patents. The reasoning and claim map are in `../../../../context/53-production-30s-english39-01.md`.
- **Accuracy choices:**
  - The house was a collaboration. Telkes designed the heating system, the architect was Eleanor Raymond and the funder was Amelia Peabody, and it was built on Peabody's estate in Dover, Massachusetts. The narration says "Maria Telkes heated a Massachusetts house this way", which describes her system and does not claim she built the house. The caption note names all three.
  - The mechanism follows PBS and Lemelson-MIT:
    - sunlit collector panels behind the second-floor south windows heated air;
    - fans blew it past drums of Glauber's salt (sodium sulfate decahydrate), which melts at about 90 °F and stores heat;
    - at night the salt recrystallized and gave the heat back.
  - Her own wording is shown as a print from her 1946 application (U.S. 2,595,905): Glauber's salt "is particularly suited for use in the heating of houses; it has a melting point of 90° F." The container drawn in her 1951 application (U.S. 2,677,664, "Composition of Matter for the Storage of Heat") is shown as patent evidence.
  - "It warmed a family for two and a half winters" follows PBS: "for two and a half New England winters, silently and successfully kept its occupants warm". Its later failure is in the caption note: the salt separated permanently into solid and liquid layers and leaked from its corroded metal containers (PBS, USPTO), and the USPTO says the experiment had proved unsuccessful by 1954. The video does not claim lasting success.
  - Her surname is pronounced the Hungarian way, "Telkesh", in the narration. The captions spell it "Telkes".
- **Thumbnail art direction:**
  - Two frame-0 candidates were made:
    - A: a glowing jar of salt on night snow ("SUNSHINE / AT NIGHT?").
    - B: her portrait print beside the jar ("STORED / SUNSHINE").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes) in `qa/thumbnail_phone_grid.png`. The measurements and reasons are in `qa/thumbnail_candidates.txt`.
  - A was exported as frame 0. A match cut then turns the jar into the container drawn in her 1951 patent.
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map and QA: `../../../../context/53-production-30s-english39-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/telkes-portrait-1956-loc-nywts.jpg` | Wikimedia Commons "Maria Telkes NYWTS.jpg" (960 px standard thumbnail), cropped inside the print. "Dr. Maria Telkes half-length portrait, facing front", 4 September 1956, New York World-Telegram & Sun staff photographer; Library of Congress Prints and Photographs, NYWT&S collection (cph.3c13268) | No known copyright restrictions: a work for hire by a NYWT&S staff photographer made before 1968, donated to the Library of Congress. This is per the Commons file page; loc.gov itself refused the automated request (403) and was not worked around. |
| `assets/us2677664-1951-sheet-pd.png` | U.S. Patent 2,677,664, M. Telkes, "Composition of Matter for the Storage of Heat", filed Feb. 19, 1951, patented May 4, 1954: the drawing sheet (Fig. 1 heat-storage bin of containers; Figs. 2–3 containers of Na₂SO₄ + H₂O + borax). Taken from the USPTO scan as served by Google Patents, cropped, halved with Lanczos and toned | U.S. patent, public domain |
| `assets/us2595905-1946-glauber-quote-pd.png` | U.S. Patent 2,595,905, M. Telkes, "Radiant Energy Heat Transfer Device", application Aug. 29, 1946, patented May 6, 1952, column 2: "…found that the substance known as Glauber's salt, the deca-hydrate of sodium sulfate, is particularly suited for use in the heating of houses; it has a melting point of 90° F., and a relatively high heat of fusion of 103 B. t. u. per pound." Five lines cropped and toned; ink fragments of the neighbouring lines and column are blanked | U.S. patent, public domain |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (the app's own icon) | — |

- **Archival treatment:** these are crops. The patent pages are toned from black-on-white to ink on cream, and nothing is retouched. Highlights are drawn over the prints, with boxes measured from ink row and column profiles.
- **Original graphics:**
  - the glowing jar (a metaphor for her heat store, not a historical object);
  - the house in section, marked "ILLUSTRATION": a simplified cut-away after the published descriptions, not the actual plans. It shows the collector glass and black absorber, the duct loop, the fans, a bin of six salt drums between the ground-floor rooms, and the family;
  - the south front in winter, with 18 dark upper-storey panels after the PBS description;
  - sky, sun, moon, snow, the winter badges, the lesson panel and the pills.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, using the approved Meshline/Recall blend (0.7 af_bella + 0.3 am_puck, en-us, speed 0.98).
  - "1948" is spoken "nineteen forty-eight".
  - "Telkes" is spoken "Telkesh".
  - "Glauber's" uses a phoneme override (GLOU-bers).
  - The CTA take is byte-identical to the approved one (md5 611764a9…).
- **Music and SFX:** original and procedural (`audio/build_audio.py`).
  - Every sound effect follows a drawn event, with times taken from the renderer (`src/cues.json`).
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
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english39-01.mp4
node src/render.mjs --thumb aarambh-30s-english39-01-thumbnail.png   # thumbnail = frame 0 = candidate A (then saved as RGB)
python tools/asr_words.py aarambh-30s-english39-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
