# Aarambh english-36 30 s #01: László Bíró and the rotating ball (cover: "WHY A / BALL?")

**Final file:** `aarambh-30s-english36-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english36-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic check:** no delivered episode covers Bíró, the ballpoint or a pen (grep over the context history, episodes 01–37), so the briefed topic was kept. Reasoning and claim map in `../../../../context/50-production-30s-english36-01.md`.
- **Accuracy choice:** Bíró did not invent the rolling ball itself (John J. Loud's 1888 U.S. patent 392,046 used one to mark rough surfaces). The narration only says what his 1938 patent describes: a small ball, free to turn in the tip, with the ink sealed behind it so it "will not become dry".
- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, a lit macro ballpoint tip writing on paper with his portrait ("WHY A / BALL?"); B, his own 1938 Fig. 2 with the ball in gold ("THE BALL / THAT WRITES").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, A, was exported. The hook animates the same composition (the ball keeps writing, then glows on "tiny ball").
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/50-production-30s-english36-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/biro-portrait-c1950s-pd-ar.jpg` | Wikimedia Commons "Laszlo biro inventor.jpg" (c. 1950s, Argentina; 1920x2422), cropped to his head, stopping above the mouth (the cigarette holder in the original is left out) | PD-AR-Photo (Argentine photograph, 20+ years since publication) + PD-1996 (US); the Commons source is a 2024 Infobae article, so the original publication is not documented |
| `assets/gb498997-1938-p1-header-pd.jpg` | GB 498,997 "Improved Fountain Pen" (application date June 15, 1938; accepted Jan. 17, 1939), page 1: header, date, opening statement ("… Journalist", "a rotatably mounted small ball"); DPMA's PDF of the 1939 print, rendered at 220 dpi, paper-toned; a later Dutch receipt stamp is left outside the crop | UK Crown copyright (50 years from publication) expired |
| `assets/gb498997-1938-p1-dry-pd.jpg` | the same page: "Owing to the fact that the dye is hermetically closed in the space 5, it will not become dry" | as above |
| `assets/gb498997-1938-sheet-pd.jpg` | the same patent, drawing sheet: Fig. 1 (the pen in section) and Fig. 2 (the ball in the point) | as above |
| `assets/birome-1945-leoplan-ad-pd-ar.jpg` | Wikimedia Commons "Bolígrafo marca birome I.jpg": a Birome advertisement in Revista Leoplán, 1945 ("Seca en el acto"; distributors "Biro, Meyne & Biro"), 1280 px thumbnail, as published | PD-AR (anonymous work, 50 years) + PD-1996 (US) |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Archival treatment:** crops of the scans; the patent pages are paper-toned (grey to ink-on-cream); nothing is retouched. The Fig. 2 ball is tinted gold by a multiply layer drawn over the print, not painted into it.
- **Original graphics:** the hero ballpoint, the fountain-pen nib, the ink drop, the newspaper page (no masthead, no readable text), the finger, the cut-away of the tip (after his Figs., simplified), rings, arrows, air dots, pills and the "REDESIGN / THE TOOL" stamp.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. His name is TTS text "Lahslo Beero" with one phoneme override (`bˈɪɹoʊ` → `bˈiːɹˌoʊ`, in `audio/script.json`); "1938" is spoken "nineteen thirty-eight". The CTA take is byte-identical to the approved one.
- **Music and SFX:** original procedural (`audio/build_audio.py`); music is ducked under speech. The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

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
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english36-01.mp4
node src/render.mjs --thumb aarambh-30s-english36-01-thumbnail.png   # thumbnail = frame 0 = candidate A (then saved as RGB)
python tools/asr_words.py aarambh-30s-english36-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
