# Aarambh english-32 30 s #01: Mary Anning and the stones in the ichthyosaur's belly, "WHAT'S INSIDE?"

**Final file:** `aarambh-30s-english32-01.mp4`
- 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo
- sha256: see `qa/sha256.txt`

**Thumbnail:** `aarambh-30s-english32-01-thumbnail.png` (1080x1920; it is frame 0)

- **Thumbnail art direction:**
  - Two frame-0 candidates were made: A, a rib-cage close-up of Conybeare's 1824 Ichthyosaurus restoration with one glowing gold stone inside ("STONES IN ITS BELLY"); B, Buckland's large coprolite as one giant lit subject with a glowing crack ("WHAT'S INSIDE?").
  - They were compared at phone-grid size (160 px wide, beside the last four episodes): `qa/thumbnail_phone_grid.png`, with the measurements and reasons in `qa/thumbnail_candidates.txt`.
  - Only the winner, B, was exported. The hook animates the same stone: it sinks into the skeleton's rib cage on "inside ichthyosaur skeletons", and it is broken open at 10.9 s.
- **Language:** English narration and English captions.
- **Topic and angle change:** Mary Anning was briefed. Her first ichthyosaur skeleton was already delivered as episode 21 (english-19, `../../../../context/33-production-30s-english19-01.md`: the cliff skeleton, "monster or crocodile", Joseph's skull and Mary's body, the name Ichthyosaurus, Home's 1814 skull plate). Per the brief, this episode keeps Mary Anning and the ichthyosaur but takes a materially different, verified angle: the "bezoar stones" she found inside ichthyosaur skeletons, which Buckland identified in 1829 as fossil dung (coprolites), showing what the animals ate. None of ep 21's story, mechanism or frame-0 idea is reused. Reasoning and claim map in `../../../../context/46-production-30s-english32-01.md`.
- **Rules:** made under the 2026-11-11 rules, the 2026-11-15 first-frame addendum and the 2026-11-17 feedback addendum (`../../../../context/25-feedback-2026-11-11-story-rules.md`).

**Records:**
- Topic check, story structure, script, sources, claim map, QA: `../../../../context/46-production-30s-english32-01.md`
- Publishing caption (matches the final transcript): `publishing-caption.txt`

**Assets:**

| file | source | licence |
|---|---|---|
| `assets/buckland-1829-coprolites-p223-pd.jpg` | W. Buckland, "On the Discovery of Coprolites, or Fossil Faeces, in the Lias at Lyme Regis, and in other Formations" (read 6 Feb 1829), *Transactions of the Geological Society of London*, 2nd ser., vol. 3, p. 223 (crop: title, byline, read date, first paragraph). Scan: Internet Archive `transactionsofge23geol` (California Academy of Sciences Library), leaf n242 | public domain (published 1829; author d. 1856) |
| `assets/buckland-1829-coprolites-p224-anning-pd.jpg` | the same paper, p. 224 (crop: "the skill and industry of Miss Mary Anning", "Miss Anning informs me ... within the ribs or near the pelvis of almost every perfect skeleton"). Internet Archive, leaf n243 | public domain |
| `assets/buckland-1829-coprolites-plate28-pd.jpg` | the same paper, Pl. XXVIII "Coprolites and Sections of Coprolites from the Lias at Lyme Regis", lithographed by G. Scharf, printed by C. Hullmandel. Biodiversity Heritage Library page 36239898 (digitised by the California Academy of Sciences) | public domain (1829; Scharf d. 1860, Hullmandel d. 1850) |
| `assets/buckland-1829-coprolites-plate29-pd.jpg` | the same paper, Pl. XXIX "Coprolites from the Lias at Lyme Regis containing Scales of Fishes and large undigested Bones". BHL page 36239900 | public domain |
| `assets/conybeare-1824-ichthyosaurus-restoration-pl49-detail-pd.jpg` | W. D. Conybeare, Pl. XLIX "Restoration of the Plesiosaurus dolichodeirus and Ichthyosaurus communis", fig. 6 (right half of the fold-out: rib cage, fore-paddle, skull), *Trans. Geol. Soc. London*, 2nd ser., vol. 1 (1824); drawn by Conybeare, lithographed by G. Scharf. Internet Archive `transactionsofge210geol`, leaf n620 | public domain (published 1824) |
| `assets/mary-anning-portrait-before-1842-nhm-pd.jpg` | Wikimedia Commons "Mary Anning painting.jpg" (Natural History Museum, London; before 1842; artist uncertain), the same file as episode 21 | public domain (`{{PD-old}}` on Commons) |
| `assets/derived/*.png` | cut-outs made by `tools/cutouts.py` from the plates above (paper removed; the 1824 engraving as a line mask) | public domain (derived) |
| `assets/aarambh-icon.png` | `videos/aarambh/assets/icon.png` (app's own icon) | — |

- **Portrait:** a different Commons version (B. J. Donne's 1847 copy) was considered, but Commons' image server refused this session's downloads; the NHM original (the earlier painting Donne copied) is used instead.
- **Archival treatment:** the stone in the opening is a cut-out of Pl. XXIX fig. 1 (a large coprolite with fish scales on its surface); the "broken open" shot parts that stone and shows Pl. XXVIII fig. 12 (a cut section of another coprolite, with fish-scale sections), so it is illustrative rather than one specimen. The ringed marks on Pl. XXIX figs 4–5 are the ichthyosaur vertebrae named in Buckland's plate explanation. The gold tint, glow, crack line, rings, arrows, highlighter and labels are original graphics. The engraved skeleton is drawn light-on-dark in the opening and in the "smaller ichthyosaur" shot.
- **Fonts:** Fraunces and Inter via `@fontsource` 5.3.0 (SIL OFL); JetBrains Mono (system).
- **Voice:** Kokoro-82M ONNX v1.0, approved Meshline/Recall blend 0.7 af_bella + 0.3 am_puck, en-us, speed 0.98. Phoneme overrides: "ichthyosaur" as IK-thee-uh-sor and "bezoar" as BEE-zor; "1829" is spoken "eighteen twenty-nine" (TTS text).
- **Music and SFX:** original procedural (`audio/build_audio.py`); music is ducked under speech. The WAV is normalised to −15 LUFS with a −2.0 dBTP ceiling.

## Rebuild (from this folder)
```bash
npm ci
python tools/cutouts.py                                                # assets/derived/*.png (committed); needs numpy, scipy, pillow
python audio/tts_kokoro.py <kokoro-v1.0.onnx> <voices-v1.0.bin>        # English narration -> audio/narration/S1..S8.wav
python tools/place_vo.py                                               # build/vo_timing.wav (narration at script.json starts)
python tools/asr_words.py build/vo_timing.wav qa/asr_words_narration.json --models <cache>   # word timings (committed)
node src/render.mjs --candidates                                       # both frame-0 candidates -> build/cand (comparison only)
node src/render.mjs --cues && python audio/build_audio.py              # needs numpy + scipy (education/pilot-01/requirements-audio.txt)
node src/render.mjs --out build/video.mp4
ffmpeg -y -i build/video.mp4 -i build/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -t 30 -movflags +faststart aarambh-30s-english32-01.mp4
node src/render.mjs --thumb aarambh-30s-english32-01-thumbnail.png   # thumbnail = frame 0 = candidate B (saved as RGB)
python tools/asr_words.py aarambh-30s-english32-01.mp4 qa/asr_words_final.json --models <cache>  # ASR QA (tiny.en; small cross-check in qa/)
node src/render.mjs --capbounds && bash tools/qa.sh && python tools/sync_table.py   # caption bounds, ffprobe/decode/loudness/first frame/contact sheets, sync table
```
