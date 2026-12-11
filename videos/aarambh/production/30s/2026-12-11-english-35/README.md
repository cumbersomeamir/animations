# Aarambh english-35 30 s #01: Charles Booth, "HE DOUBTED. HE COUNTED." (cover: "1 IN 3 / POOR?")

**Final file:** `aarambh-30s-english35-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english35-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic replacement:** the brief asked for Florence Nightingale's polar-area chart. That chart was already delivered as episode 18 (english-16, `../../../../context/30-production-30s-english16-01.md`, "NOT THE WOUNDS"). Per the brief, this episode uses a fresh angle in the same genre (a Victorian data picture that changed how people saw a problem): Charles Booth's street-by-street poverty survey and maps. Reasoning and claim map in `../../../../context/49-production-30s-english35-01.md`.
- **Accuracy choice:** the 1885 socialist claim was "up to 25% in extreme poverty"; Booth's 30.7% counts everyone "in poverty" (his classes A–D), while his two lowest classes together were 8.4%. The two figures measure different things, so the episode never compares them and never says he "proved them right"; it says he doubted the claims, counted, and found nearly one in three Londoners lived in poverty.
- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, his coloured map as the hero print with the poorest streets ringed and a small portrait ("HE DOUBTED. / HE COUNTED."); B, his portrait as the hero print with the map behind it ("1 IN 3 / POOR?").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, B, was exported. The hook animates the same composition (a question mark is drawn, the map fades to grey), then dives into the map.
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/49-production-30s-english35-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/booth-map-1898-9-sheet1-east-lse-pdm.jpg` | Maps Descriptive of London Poverty, 1898-9, Sheet 1 (Eastern District), LSE Library download (`https://client-files.humap.site/booth/sheet1.jpg`, 8031x10000), crop of Stepney, Limehouse and Bow Common, halved | Public Domain Mark (LSE: "The digitised derivatives on the site are therefore licensed under a Public Domain Mark") |
| `assets/booth-map-1898-9-sheet7-westminster-lse-pdm.jpg` | the same map, Sheet 7 (Inner Western District), crop of Belgravia, Westminster and Pimlico | Public Domain Mark |
| `assets/booth-map-1898-9-sheet7-legend-lse-pdm.png` | Sheet 7's printed colour key (seven classes, black "Lowest class" to yellow "Upper-middle and Upper classes. Wealthy."), halved | Public Domain Mark |
| `assets/booth-1891-labour-life-v2-p21-pdm.jpg` | C. Booth (ed.), Labour and Life of the People, vol. II: London Continued (Williams and Norgate, 1891), p. 21, "Statistics of Poverty": his table for all London ("In poverty, 30·7 per cent") and bar chart; Internet Archive `b24764486_0002` (London School of Hygiene & Tropical Medicine copy, Wellcome/Jisc digitisation), page image n28 | Public Domain Mark |
| `assets/booth-1892-pauperism-title-pd.jpg` | C. Booth, Pauperism, a Picture; and the Endowment of Old Age, an Argument (Macmillan, 1892), title page lines; Internet Archive `pauperismpicture00bootuoft` (University of Toronto copy), page image n6 | public domain (1892; "NOT_IN_COPYRIGHT"); a later library-stamp fragment in the top-right corner is masked with the page's own paper tone |
| `assets/booth-russell-wellcome-m0013547-ccby.jpg` | "Portrait of Charles Booth, Social Reformer", photograph by Russell & Sons, Wellcome Collection M0013547, Wikimedia Commons 1920 px thumbnail, resized to 1280 px | CC BY 4.0, credit: Wellcome Collection |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Archival treatment:** crops of the scans, not retouched (except the masked library stamp above). The colour-reveal in scene 2 is the same map shown first in a grey copy, then its own colours drawn back block by block; the map is never recoloured.
- **Original graphics:** rings, halos, question marks, the three figures, the speech bubble, the tally marks, the "1908 / PENSION LAW" stamp and labels.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. No phoneme overrides; "30.7" is spoken "thirty point seven" and "1908" "nineteen-oh-eight" (TTS text). The CTA take is byte-identical to the approved one.
- **Music and SFX:** original procedural (`audio/build_audio.py`); music is ducked under speech. The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

## Rebuild (from this folder)
```bash
npm ci
python -I tools/cutouts.py <download dir>                              # assets/* crops (committed); inputs listed in the script's docstring
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S7.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english35-01.mp4
node src/render.mjs --thumb aarambh-30s-english35-01-thumbnail.png   # thumbnail = frame 0 = candidate B (then saved as RGB)
python tools/asr_words.py aarambh-30s-english35-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
