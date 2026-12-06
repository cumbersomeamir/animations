# Aarambh english-33 30 s #01: Margaret Knight's paper-bag machine, "HER IDEA. HIS CLAIM."

**Final file:** `aarambh-30s-english33-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english33-01-thumbnail.png` (1080x1920 RGB; it is frame 0)

- **Topic replacement:** the brief suggested Josephine Cochrane and the rack-and-water-jet idea behind her dishwasher. That exact story was already delivered as episode 12 (english-10, `../../../../context/23-production-30s-english10-01.md`: her 1886 patent, wire racks for plates, glasses and knives, soapy jets from a hand pump). Per the brief, this episode replaces it with a substantially different, verified topic in the same genre (a 19th-century inventor, her patent and a practical lesson): Margaret Knight's flat-bottomed paper-bag machine and the 1870 claim she defeated with her records. Reasoning and claim map in `../../../../context/47-production-30s-english33-01.md`.
- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, her 1871 machine (Fig. 1) as light engraved lines with a gold gear train ("WHOSE MACHINE?"); B, the patent's own finished bag (Fig. 9) in kraft colours as one lit object ("HER IDEA. HIS CLAIM.").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, B, was exported. The hook animates the same bag: two real name tags land under it, the machinist's (pencil) and hers (ink).
- **Language:** English narration and English captions (upper safe area, y 300–460).
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/47-production-30s-english33-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/knight-1871-patent-116842-sheet1-nara-pd.jpg` | "Patent Drawing for Margaret E. Knight's Bag Machine", sheet 1 (Figs. 1–2; "Patented Jul 11 1871"; pencil note "Interference declared with Chas. F. Annan, Sep. 13 1870"), U.S. National Archives NAID 12007669, via Wikimedia Commons (page 1), resized to 2000 px wide | public domain (U.S. government record, 1871) |
| `assets/knight-1871-patent-116842-sheet2-nara-pd.jpg` | the same record, sheet 2 (Figs. 3–5), resized to 1600 px wide | public domain |
| `assets/knight-1871-patent-116842-sheet3-nara-pd.jpg` | the same record, sheet 3 (Figs. 6–12: the finished bag and the successive folds), Commons 1920 px thumbnail | public domain |
| `assets/knight-1871-patent-116842-spec-header-uspto-pd.png` | U.S. Patent 116,842, printed specification p. 1, header ("MARGARETT E. KNIGHT, OF BOSTON…", "IMPROVEMENT IN PAPER-BAG MACHINES.", "…Letters Patent No. 116,842, dated July 11, 1871."), USPTO full-image PDF rendered at 100 dpi | public domain (U.S. patent, 1871) |
| `assets/knight-1871-patent-116842-fig9-uspto-pd.png` | the same PDF, drawing sheet 3, Fig. 9 ("a perspective view of the finished bag") | public domain |
| `assets/knight-1912-boston-sunday-post-photo-pd.jpg` | Wikimedia Commons "Margaret knight boston sunday post march 31 1912 p.45.jpg" (photo captioned "Miss Margaret E. Knight at work in her experimenting room", Boston Sunday Post, 31 March 1912), Commons 1280 px thumbnail; the newspaper's headline is cropped off because it is inaccurate ("First Woman Granted an American Patent") | public domain (published 1912) |
| `assets/derived/*.png` | made by `tools/cutouts.py` from the scans above: Fig. 1 as a line mask, Fig. 9 coloured as kraft paper, the pencil note with its contrast raised | public domain (derived) |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Archival treatment:** the kraft colouring of Fig. 9 is an original colouring under the patent's own ink lines. The pencil note's contrast is raised against its paper; its strokes are not retouched. The envelope-style bag in the "couldn't stand up" shot is an original drawing (sources: machine-made bags of the time were envelope-shaped with a V-shaped glued bottom). The gold glow, rings, knife line, highlighter, stamps ("1860s", "1870"), pills and card are original graphics.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. No phoneme overrides; "1871" is spoken "eighteen seventy-one" (TTS text). The CTA take is byte-identical to the approved one.
- **Music and SFX:** original procedural (`audio/build_audio.py`); music is ducked under speech. The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

## Rebuild (from this folder)
```bash
npm ci
python tools/cutouts.py                                                # assets/derived/*.png (committed); needs numpy, scipy, pillow
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S7.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english33-01.mp4
node src/render.mjs --thumb aarambh-30s-english33-01-thumbnail.png   # thumbnail = frame 0 = candidate B (then saved as RGB)
python tools/asr_words.py aarambh-30s-english33-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
