# QA — Media Diet · 30 s English episode 29 · "Same AI. Five times faster?"

**File:** `videos/media-diet/production/30s/2026-12-02-english-29/media-diet-30s-english29-01.mp4`
**SHA-256:** `8cee3f42d87f64a1ddc3dae2bf4f113e5fd55def074f945ffdea5cc5e0da0dde` · 24,020,217 bytes · video ≈ 6.2 Mb/s (x264 CRF 20; dense
die textures and moving beads cost bitrate) · audio ≈ 193 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english29-01.jpg` = frame 0 = frame-zero candidate A (1080×1920, JPEG q2, SHA-256
`d8c6bd142b070c1537b7f4f59669eb3cd2bbfc83d44dcc6f050fd8ec09247646`). The thumbnail PNG is identical to the rendered frame 0 and to the
candidate-A render (mean abs diff 0.0); JPEG vs the encoded MP4's frame 0: 2.68/255 (JPEG vs the lossless render: 1.15/255). Hook
"SAME AI." ink x 276–801, y 357–452; "5× FASTER?" x 184–895, y 495–590; chip "illustration · Amazon Trainium3SR, unveiled 1 Dec 2026"
x 215–866, y 1453–1475 (`thumbnail-english29-01-text-bounds.json`).
Build: dependencies reinstalled after the container restart (see README); three resumable chunk workers on disk, all 900 PNGs present,
continuity checked at all 14 chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame spikes after the fixes below), then
`SKIP_FRAMES=1 bash build/build.sh`; thumbnail `node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two candidates, phone-grid comparison; only A exported)
| | A · "SAME AI. / 5× FASTER?" (exported) | B · "THE CHIP / IS WAITING." (rejected, not exported) |
|---|---|---|
| image | hero cutaway of the SRAM decode chip in action: glowing die, data beads, cyan halo, six token tiles rising single file | accelerator with four HBM stacks, dim die, amber beads trickling |
| hook cap height at 160 px wide | ≈ 15 px | ≈ 15.6 px |
| hook contrast at 160 px (95th vs 20th percentile luminance) | 14.6 : 1 / 18.2 : 1 | 14.8 : 1 / 18.5 : 1 |
| subject zone vs margins (mean relative luminance) | 0.24 vs 0.056 (≈ 4.3×) | 0.066 vs 0.022 (darker; stacks read as brown boxes) |
| mystery | specific (a number promise, answered by Amazon's figures at 18.8–20.6 s) | vaguer |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-24…28 thumbnails, inspected as an image; A was the clearest single subject.
Art direction of A: one dominant subject (the chip, ~85 % of the frame width), bold square silhouette with gold pads against the dark
mat, tonal separation (bright die vs dark surroundings + vignette), depth (elevated three-quarter view, bokeh on the background,
tokens rising toward the hook), restrained palette (navy/violet + cyan + gold accents), hook 150 px in two lines.
The opening pays the promise off: the same chip keeps writing tokens through S1–S2, is named at 4.2 s, and the 5× is shown with Amazon's
numbers by 20.6 s.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−2.0 dBTP** (limit ≤ −1.0), LRA 2.5 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **357–590**, x **184–895** (the 150-px hook reaches y 590) | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **202–877**, y **1341–1478**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **10/10 cues OK** (hook cue from frame 0) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | full-mix single pass **1.0** and per-line **1.0** on every line (incl. the CTA) | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.1…−18.9 dB RMS; music −35.1…−30.4 dB (10.9–15.5 dB under); foley −53.9…−42.4 dB | measured during QA |
| cuts | 8 cuts at 2.60 · 6.32 · 8.47 · 12.10 · 14.27 · 16.66 · 22.44 · 26.07 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| timing rules | hook ends 2.34 s; proof numbers on screen 18.5–20.6 s and spoken 18.8–21.0 s; payoff 22.5–25.8 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–2.60 s | glowing SRAM chip with gold pads on the dark mat inside a cyan halo; token tiles rise single file; hook in two 150-px lines (gold/white). |
| Unveil 2.60–6.32 s | the chip settles onto the mat at "chip" with a ring of light and a token stream; "Trainium3SR" + date chip. |
| Tokens 6.32–8.47 s | six word-piece tiles pop into two rows above the die one by one; "token ≈ a word piece". |
| Every token 8.47–12.10 s | accelerator with four HBM stacks: each token triggers a layer-by-layer sweep and an amber bead flood; a tile rises after each sweep; "every token: read ALL weights". |
| HBM 12.10–14.27 s | close on a layered HBM stack and its bridge, beads crawling; "HBM · beside the chip". |
| SRAM 14.27–16.66 s | close on the SRAM die, banks brighten, beads zip; "SRAM · inside the chip". |
| Proof 16.66–22.44 s | "400+" amber and "2,200" cyan columns rise on the spoken numbers; "400+ → 2,200 tokens/s" + "Amazon's figures · its Ergo model". |
| Payoff 22.44–26.07 s | both chips: prompt card into Trainium3, beads hand off, reply tiles stream from the SRAM chip; "Trainium3 reads the prompt" → "SRAM chip writes the reply" + "limited preview". |
| CTA 26.07–30 s | Media Diet sign flips up; caption only. |
| Notes | in the HBM-sweep shot the rising token tiles pass behind the caption band (captions stay legible on their dark band); the proof chart sits small in the lower middle of the frame; token tiles in the payoff overlap the label area briefly. No clipping of text or missing assets. |

## Fixes during this round
1. Frame zero: first candidates were too close and cluttered (tokens over the hook) → both re-staged as hero shots; A's token stream
   shortened so it stays below the hook; hook width capped at 720 px after the first render put ink at x 919 (rule: ≤ 900).
2. Framing passes: drop-in height reduced; token rows shrunk; HBM close-up camera moved out of the stack; chart column code fixed (a
   comment had swallowed the scaling) and rescaled so "2,200" stays out of the caption band.
3. Full-frame spike scan: one-frame flashes at frames 261/295/330 (die glow and top HBM layer snapping at each token) → smooth pulses;
   the hook text vanished one frame before the first cut (frame 78) → cut moved to 2.60 s; token pop-ins in S2/S8 → grow in; S6 beads
   jumped when their speed ramped → constant speed. Chunks 60–179, 240–479 and 720–779 re-rendered (old chunk logs kept in scratch).
4. Script: V7 "One chip" heard as "ship" → "The new chip writes the reply" (exact on re-check); total speech 28.95 s → 26.75 s.

## Known limitations (honest)
- The 400 → 2,200 tokens/s figures and "nearly 5x" are Amazon's own, for its own Ergo model; not independently benchmarked. The hook asks
  "5× faster?"; the proof states Amazon's exact numbers.
- The chips, die layouts, HBM stacks and token tiles are generic illustrations, not Amazon's hardware; "ans" + "wer" illustrates word
  pieces, not a real tokenizer's output.
- Not listened to or watched by a human yet.
