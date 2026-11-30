# 39 — English-26 (2026-11-29 batch 26): "One click out. Next click in." (why a click pen stays out after one click and goes in on the next)

**Output:** `videos/recall/production/30s/2026-11-29-english-26/recall-30s-english26-01.mp4` + separate vertical thumbnail
`recall-30s-english26-01-thumbnail.png` (= frame 0 + Recall pill).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "NEXT EPISODE — English batch 26, authorized 29 November … Produce one new episode in the batch 26 directory. Preserve all earlier
  work, including unfinished batch 25 assets. Verify no batch 26 duplicate exists."
- Topic: "Why a retractable pen stays out after one click and retracts on the next. Use a satisfying cutaway of its cam, tracks and
  spring." If already covered, choose a substantially different question and record the reason. Verify claims against primary sources.
- Strong truthful first frame, one question and tangible mechanism, minimal large text, upper safe-zone English captions, English
  voiceover over original music; hook 0–3, proof to 21, payoff by 27, brief relevant CTA; 30.000 s 1080x1920 H.264/yuv420p + AAC;
  thumbnail and source/QA notes; check disk early; push to claude-video/recall; no Blender, paid APIs or social publishing.
- 2026-11-30 follow-up (batch 27 brief): "If batch 26 is unfinished, finish and push its own MP4 before starting batch 27, using the
  existing checkpoint."

## Order of work (facts)
- Branch equal to the remote at afae875 (E25 final; E25 was complete). No `2026-11-29-english-26` folder existed locally or on the
  remote. Free disk checked first: 27 GB available.
- Source checkpoint d35a69e pushed before the full render; the session then paused; on "Try again" the full render was started from
  that checkpoint (working tree clean, equal to the remote).

## Topic check → topic kept (why)
No delivered episode (F01–E25) covers pens, click mechanisms, rotating cams or return springs. Different from E25 in question, setting
and mechanism (rotating cam stepped into alternating ledges/long channels vs a Y-channel slider on nesting teeth).

## Final script (84 words incl. the CTA, 24.4 s of speech; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98; per-line ASR matched)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | One click out. Next click in. | 1.76 |
| l02 | 2.30 | Same push. So how does the pen know? | 2.08 |
| l03 | 4.95 | Inside, a spring pushes the ink tube up. | 2.24 |
| l04 | 7.55 | A click drives a cam down past ridges. | 2.19 |
| l05 | 10.20 | Slanted teeth turn the cam a little each time. | 2.47 |
| l06 | 13.20 | Let go, and the cam catches on a ledge. The tip stays out. | 3.43 |
| l07 | 17.25 | Click again, it turns into a long channel, and the spring pushes it back in. | 4.31 |
| l08 | 22.15 | Ledge, channel, ledge, channel: out, in, out, in. | 2.65 |
| l09 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |
(l05 was first "Slanted teeth turn it a little each time."; ASR heard "turn at", so "it" became "the cam".)

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-11-29)
- **K. Weisser, US Patent 3,137,276 (filed 1955):** non-rotating push member with "downwardly inclined teeth"; barrel cam of teeth,
  "deep channels 52 and shallow channels 53", shallow channels "intermediate each of said deep channels"; the inclined lug top and the
  "inclination of the bottom of tooth 51" rotate the lug member; "locked in a protracted position by the lower face of the shallow
  channel 53"; retracted "in the upper portion of the deep channel 52"; "the spring 24 urges lug 42 upwardly"; the cartridge "is mounted
  to reciprocate with the lug carrying member".
- **Mitsubishi Pencil, US Patent 5,918,993:** axial force "converted into a rotating force in the circumferential direction"; the rotor
  "rotates through a predetermined angle"; "urged toward the rear of the barrel cylinder by a return spring".
- **Facts vs assumptions:** generic simplified rotating-cam pen; S1's radially shallow channels drawn as short notches ("ledges");
  counts, sizes, travel, speeds, trace and the café pen's tip travel are illustrative; ink-tube rotation not claimed.

## CTA
Same verified wording as E13–E25: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Frame 0 = thumbnail:** the giant cut-away with a lime lug at the top of a long channel, title "ONE CLICK OUT. / NEXT CLICK IN."; the
  hook clicks the giant pen out and in while pulling back to the whole pen (tip visible).
- **Proof:** spring shot (partial press, spring pushes the tube back), a slow click split across three shots (down past the ridges;
  ridges ghosted to show the slanted teeth turning the cam; release into the ledge), the tip out, the second click into a long channel
  and the spring returning everything.
- **Payoff:** a lime line traces one lug's path through four quick clicks (ledge, channel, ledge, channel), then the performer clicks the
  café pen out, in, out, in in time with the words.
- **Preview fixes:** sleeve hid the cam (lugs now stick out past the sleeve; barrel widened), small lugs (bigger lugs and slots),
  dominant pale button (steel blue, shorter), café caption over the face (pen held up beside the face; camera aimed higher), missing tip
  cone (a code comment had swallowed the line), stubby tip (longer metal point).

## Skill adjustments learned this round
- A cylinder mechanism reads best from outside with its moving parts protruding through the slots; ghost the outer part only for the
  one shot that needs to show hidden teeth.
- Build wrapped cam profiles as "band" strips (a bottom/top profile per angle sample, duplicated samples at vertical walls) instead of
  triangulated shapes, so curved faces stay on the cylinder.

## Progress
- 2026-11-29: setup + disk check; topic kept; sources verified; narration (ASR matched); timeline; giant click-pen cut-away + café pen;
  four preview passes; mix −14.59 LUFS, −1.6 dBTP, voice +16.3…+19.0 dB; checkpoint pushed.
- 2026-11-30: full render from the checkpoint (all checks passed); visual review → one framing fix via partial re-render; final QA
  passed; committed and pushed.

## QA summary (verification results; details in the output folder's qa/QA.md)
- Final MP4 sha256 `9d7c20cc…0b57`, 10,566,660 bytes; thumbnail sha256 `0271a420…8dae`.
- 25/25 automated checks pass; narration sync (all 9 lines within 0.1 ms) and caption sync (13 groups, −0.02…+0.05 s) pass.
- H.264 High 1080x1920 yuv420p 30 fps, 900 decoded frames, video/audio/container 30.000000 s, full decode clean; AAC-LC 48 kHz stereo.
- −14.6 LUFS, −1.5 dBTP, LRA 2.3, 0 clipped samples; ASR WER 0.0; caption ink x 207–873, y 342–558; longest static run 26 frames.
- Frame 0 = thumbnail (pill rows excluded: mean abs diff 1.51/255).
- Visual review fix: `pen_click` caption touching the hair and the pen leaving the frame before the cut (camera pulled back; pen lowers
  in the CTA shot); partial re-render of frames 712–822, untouched neighbours md5-identical, re-mux, QA re-run.

## Publishing caption
`production/30s/2026-11-29-english-26/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 2 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-11-29-english-26 && WORKERS=3 ./build.sh`; `TTS=1 ./build.sh` also regenerates narration, word
timings and timeline; `python3 make_caption.py` regenerates the post copy.

## Next
Batch 27 (2026-11-30 brief) after this episode is pushed.
