# 41 — English-28 (2026-12-01 batch 28): "What pulls it back in?" (how a tape measure locks extended and rewinds when released)

**Output:** `videos/recall/production/30s/2026-12-01-english-28/recall-30s-english28-01.mp4` + separate vertical thumbnail
`recall-30s-english28-01-thumbnail.png` (= frame 0 + Recall pill).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "NEXT EPISODE — English batch 28, authorized 1 December … Create exactly one new episode. Preserve all earlier work. If a prior render
  is still active, finish it before starting this one and keep each batch separate."
- Topic: "How a tape measure locks extended and rewinds when released. Show a cutaway of the blade lock and return spring in the
  established educational style." If repeated, use a substantially different verified topic.
- Truthful striking first frame, immediate hook, one tangible mechanism, sparse large text, depth and motion, upper safe-zone English
  captions, English narration, original music, brief supported CTA; 30.000 s 1080x1920 H.264/yuv420p + AAC; thumbnail and source notes;
  check disk early; full-decode the final file; push; no Blender, paid APIs or social publishing.

## Order of work (facts)
- E27 (in progress when the brief arrived) was finished and pushed first (af01d57); E28's sources were researched in the background
  meanwhile, and the E28 folder was created only after E27 was pushed. Disk checked first (58 GB free).
- Checkpoints pushed early (folder + narration; scene; final previews) — a worker restart and a usage-limit pause happened mid-preview;
  the working tree survived and was checkpointed on resume.

## Topic check → topic kept (why)
No delivered episode (F01–E27) covers tape measures, reels, spiral springs or friction locks. E26's click-pen spring is a different
mechanism (compression spring + rotating cam).

## Final script (85 words incl. the CTA, 23.4 s of speech; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98; per-line ASR matched)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | What pulls it back in? | 1.03 |
| l02 | 2.30 | Lock it, and it stays. Unlock it, and it zips home. | 3.02 |
| l03 | 5.80 | Inside, the steel tape is wound on a reel. | 2.30 |
| l04 | 8.60 | A coiled spring links the reel to the case. | 2.03 |
| l05 | 11.20 | Pulling the tape turns the reel and tensions the spring. | 2.93 |
| l06 | 14.60 | The lock presses a shoe onto the tape, pinching it to the case. | 3.16 |
| l07 | 18.20 | Friction holds it against the spring's pull. | 2.02 |
| l08 | 20.80 | Unlock it, and the spring spins the reel, winding the tape back. | 3.66 |
| l09 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-01)
- **Milwaukee, US 11,092,418:** "extension of the elongate tape causes rotation of the reel which tensions the coil spring storing
  energy within the spring and the coil spring releases energy driving the reel to retract and wind the elongate tape on the reel".
- **Cooper/Apex, US 7,555,845:** the spring "is anchored on one end to the drum 44 and at the other end to a post 48" that "is generally
  not rotatable".
- **Stanley (Rutty), US 3,942,738:** "the shoe 36 engages the top surface of the measuring tape blade 12 so as to force it against the
  bottom wall 37 of the casing to frictionally hold the blade against movement"; released, the tape "under the influence of the spring
  motor 14, automatically recoil[s] into the casing".
- **Stanley-Mabo, US 4,131,244:** a brake "grips the tape against an inner bearing face of the casing" and stops it "against the action
  of the return spring".
- **Facts vs assumptions:** generic simplified power-return tape; spring layouts and brake designs vary; sizes, turns, speeds, arrows
  and the café tape lengths are illustrative.

## CTA
Same verified wording as E13–E27: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Frame 0 = thumbnail:** the cut-away case under the title with the glowing spring and the tape locked out; the hook releases it on
  "back" and the tape zips home in the first 1.5 s.
- **Proof:** reel, spring (inner end on the fixed post, outer end on the drum), pull (coils tighten and glow), lock (slide → link →
  shoe pinching the tape over the anvil), friction vs spring pull (arrows). **Payoff:** unlock → reel spins → tape winds back; then the
  café tape zips home.
- **Preview fixes:** frame 0 cropped the case (reframed under the title, shorter locked tape so the hook returns into view), café
  caption touching the hair (camera aimed higher), reel shot too tight, the case wall hid the shoe (front-on close-ups), the lock slide
  sat on the hidden outer wall (moved to the front edge with a bridge to the link), oversized arrows.

## Skill adjustments learned this round
- For a mechanism inside a box, put the visible control (the lock slide) on the face the camera sees, and link it to the hidden part.
- A shrinking roll reads best with its radius and rotation tied to the tape length (rotation = (2/k)(R_full − R(L))).

## Progress
- 2026-12-01: E27 pushed first; topic kept; sources researched; narration; scene built; three preview passes; mix −14.72 LUFS,
  −1.6 dBTP, voice +16.0…+20.4 dB; checkpoints pushed; full render (all checks passed); one visual fix via partial re-render; final QA
  passed; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- Final MP4 sha256 `6af31ce0…d9fe`, 13,117,978 bytes; thumbnail sha256 `846fe1d0…abc`.
- 25/25 automated checks pass; narration sync (all 9 lines within 0.1 ms) and caption sync (13 groups, 0.00–0.06 s) pass.
- H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s, full decode clean; AAC-LC 48 kHz stereo.
- −14.8 LUFS, −1.5 dBTP, LRA 2.9, 0 clipped samples; ASR WER 0.0; pill captions y 342–465, frame-0 headline y 369–576; longest static
  run 10 frames.
- Frame 0 = thumbnail (pill rows excluded: mean abs diff 1.56/255).
- Visual-review fix: the spring close-up started on a dark drum (base glow added); partial re-render of frames 252–329, neighbours
  md5-identical, re-mux, QA re-run.

## Publishing caption
`production/30s/2026-12-01-english-28/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 3 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-12-01-english-28 && WORKERS=3 ./build.sh`; `TTS=1 ./build.sh` also regenerates narration, word
timings and timeline; `python3 make_caption.py` regenerates the post copy.

## Next
Only on user request.
