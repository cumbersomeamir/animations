# 44 · English episode 29 (30 s) — "Same AI. Five times faster?" (Amazon Trainium3SR and the memory wall)

Output: `videos/media-diet/production/30s/2026-12-02-english-29/media-diet-30s-english29-01.mp4` (30.000 s, 1080×1920, 30 fps,
H.264 yuv420p + AAC). Thumbnail `…/thumbnail-english29-01.jpg` = frame 0 (winning frame-zero candidate). Batch 29 (authorised 2 Dec 2026).
Start check: the container had restarted (RAM disk empty, no node_modules/venv/models anywhere); the disk checkout now sat at the remote
tip b8c640d (batch 28 delivered — MP4, thumbnail, docs) with ~59 GB free, so this episode is produced directly in the disk checkout;
nothing unfinished; no batch-29 folder, commit or checkpoint anywhere. Session user videos2@tensorblue.com (CLAUDE.md lists
info@tensorblue.com; noted, unchanged).

## Brief (verbatim essentials)
"Choose a real primary-source hardware announcement within 72 hours of December 2 if possible and show one measurable mechanism. Avoid
repeats, use a clearly dated recent source if needed." "Thumbnail and truthful frame-zero direction: A striking cutaway or extreme
close-up of the actual device in action, paired with one specific three-to-five-word mystery. Give the thumbnail deliberate art
direction: one dominant subject, bold silhouette, tonal separation, strong depth, restrained brand palette and very large 2–5 word hook
readable at 160 px. Make two frame-zero candidates, compare at phone-grid size and export only the winner. The opening scene must pay off
the thumbnail promise." Keep the visual style, branding, sparse upper safe-zone English captions, English VO, original music, app CTA;
one visual idea per shot, purposeful motion, hook 0–3 s, proof by 21 s, payoff by 27 s; verify claims from primary sources; real 30.000 s
1080×1920 H.264/yuv420p AAC MP4; full decode; check captions, cuts, thumbnail and audio; push MP4 + first-frame thumbnail.
No paid APIs, Blender or social publishing.

## Subject (actual), topic-history check and feedback applied
Amazon's Trainium3SR (aboutamazon.com, 1 Dec 2026, inside the window): Trainium3 handles prefill (reading the prompt); a new SRAM-based
chip takes over decode (generating tokens). Amazon's mechanism: for every new token the chip must read all of the model's weights from
memory, so data movement is the bottleneck; even the fastest HBM limits generation; on-chip SRAM largely removes it. Measurement (Amazon):
Ergo > 400 output tokens/s on Trainium3 alone → up to 2,200 with Trainium3SR ("nearly 5x"); limited preview. Candidates compared:
NVIDIA Kyber Galaxy (1 Dec; rejected — no cooling numbers, heat overlaps english-27), Insta360 Ace Pro 3 (1 Dec; rejected — no
measurement). No prior episode covered chips, memory or AI inference speed (SOURCES.md).
Feedback applied ("more powerful, trendy … not hit or miss"): the hottest hardware race (AI chips), a number anyone can feel (same AI,
~5× faster), one physical idea (distance to memory), a vendor-stated before/after as proof.

## Frame zero / thumbnail (two candidates, compared at phone-grid size; only A exported)
- A (winner): hero cutaway of the SRAM decode chip in action — the bare die glowing (cyan SRAM banks around a violet compute band, data
  beads hopping), a cyan halo on the dark mat, six word-piece token tiles rising single file; hook "SAME AI." / "5× FASTER?".
- B (rejected, `?hook=B`, not exported): a conventional accelerator with four HBM stacks, dim die, amber beads trickling; hook
  "THE CHIP" / "IS WAITING.".
- Phone grid: 3 × 2 tiles at 160 × 284 px among the english-24…28 thumbnails. Both hooks: cap height ≈ 15 px at 160 px wide, text
  contrast ≈ 15–18 : 1. Subject separation: A subject-zone mean luminance 0.24 vs margins 0.056 (≈ 4.3×); B 0.066 vs 0.022 (darker,
  stacks read as brown boxes). A is the brighter, bolder silhouette and the more specific mystery → exported.
- Hook size rule for this episode: hook caption up to 150 px (≤ 720 px wide so ink stays inside x 180–900), two lines.
- The opening scene pays the promise off: the same chip keeps writing tokens through S1–S2, the label names it (Trainium3SR), and the
  proof at 16.7–22.4 s shows the 5× with Amazon's numbers.

## Story and pacing (9 shots, cuts on caption boundaries; the first cut moved from 2.62 to 2.60 s so the hook never vanishes before it)
0–2.60 hook (as above) → 2.60–6.32 the SRAM chip settles onto the mat at "chip", a ring of light, "Trainium3SR" + "Amazon · 1 Dec 2026 ·
illustration" → 6.32–8.47 an answer builds one token tile at a time (Here · 's · the · quick · ans · wer), "token ≈ a word piece" →
8.47–12.10 conventional accelerator: per token, every HBM layer lights in a sweep and amber beads flood into the die before one token pops
out, "every token: read ALL weights" → 12.10–14.27 close on an HBM stack and bridge, beads queue and crawl, "HBM · beside the chip" →
14.27–16.66 close on the SRAM die, banks blaze, beads zip, "SRAM · inside the chip" → 16.66–22.44 proof chart: amber "400+" column
(Trainium3) and cyan "2,200" column (+ SRAM chip) rise on "400" / "2,200", "400+ → 2,200 tokens/s" + "Amazon's figures · its Ergo
model" → 22.44–26.07 payoff: both chips; a prompt card slides into Trainium3, beads hand off to the SRAM chip, reply tokens stream out,
"Trainium3 reads the prompt" → "SRAM chip writes the reply" + "limited preview" → 26.07–30 CTA sign.
Hook ends 2.34 s; proof numbers spoken 18.8–21.0 s and on screen from 18.5 s; payoff 22.5–25.8 s.

## Narration = captions (approved English voice) — 75 words, 26.75 s of speech
| id | start (s) | line |
|---|---|---|
| V1 | 0.05 | Same AI. Five times faster? (hook cue from frame 0: "SAME AI." / "5× FASTER?") |
| V2 | 2.70 | Amazon just unveiled a chip for faster AI answers. |
| V3 | 6.40 | AI writes one token at a time. |
| V4 | 8.55 | For every token, the chip must read all the model's weights. |
| V5 | 12.18 | Memory beside the chip slows it down. Memory inside is far faster. (two cues) |
| V6 | 16.74 | Amazon's model jumped from over 400 to 2,200 tokens a second. |
| V7 | 22.52 | One chip reads your prompt. The new chip writes the reply. (two cues) |
| V8 | 26.15 | Follow Media Diet for the physics behind the headlines. (CTA, ends 29.27) |
Every take transcribed exactly by Whisper medium (V7 first heard "ship" → reworded to "The new chip writes the reply"). ASR map:
"four hundred" → 400, "two thousand two hundred" → 2200, "a.i." → ai.

## Operational
Container restart: dependencies reinstalled in the episode folder (npm: three 0.170.0, @fontsource 5.2.x; venv: kokoro-onnx 0.6.1,
faster-whisper 1.1.1, numpy 2.5.3, pillow 12.3.0, plus requests for the Whisper download; Kokoro files SHA-256-verified; Whisper medium
downloaded). PyAV 19 is incompatible with faster-whisper 1.1.1's file decoding — irrelevant for QA, which already decodes with FFmpeg
and passes arrays. Root disk ~56 GB free; frames and encode on disk; scratch in the session scratchpad.

## QA / limits (final export; details in the output folder's QA.md)
SHA-256 8cee3f42d87f64a1ddc3dae2bf4f113e5fd55def074f945ffdea5cc5e0da0dde (24.0 MB, CRF 20); 900 frames; video/audio/container 30.000 s;
H.264 High yuv420p 1080×1920 30 fps; AAC-LC 48 kHz stereo (eng); full decode clean; −15.1 LUFS / −2.0 dBTP; captions ink y 357–590,
x 184–895; labels x 202–877, y 1341–1478; 0 violations; caption↔speech 10/10; Whisper 1.0 full pass and per line; 14 chunk starts
continuous; full 900-frame spike scan clean. Thumbnail = frame 0 = candidate A as JPEG (SHA-256 d8c6bd14…7646), mean abs diff vs
encoded frame 0 = 2.68/255. Cuts 2.60 · 6.32 · 8.47 · 12.10 · 14.27 · 16.66 · 22.44 · 26.07 s.
Fixes: hook width cap; framing passes; chart scaling bug; spike-scan fixes (smooth pulses, first cut moved to 2.60 s, grow-in tokens,
constant bead speed) with chunks 60–179, 240–479, 720–779 re-rendered; V7 reworded ("ship" → "chip").
Limits: Amazon's own figures for its own model; illustrative chips and tokens; not yet watched or listened to by a human.
