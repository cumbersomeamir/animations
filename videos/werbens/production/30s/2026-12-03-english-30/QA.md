# QA — Werbens English-30 30 s #01 "WILL IT BLEND?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-12-03-english-30/werbens-30s-english30-01.mp4`
**sha256:** `3b2d2e7811956705ce1d1572d7a276023cd025865881f7ce79d9b02824da09db` · 8,802,847 bytes · checked 2026-12-03
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english30-01-thumbnail.png` (1080×1920; sha256 `379229b31b52a5ea2841b6fc09d606e478cf99f100c87689e0a929b0803688e7`)
- `.jpg` (sha256 `98039cbc5894e2559a9a6113b03b409607e22d4ebd50299bda268fed41c0f2b9`)
- Re-rendered before render 2: byte-identical to the exported PNG.

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch30 brief (thumbnail art direction, two candidates compared at 160 px).
**Topic:** how Blendtec's *Will It Blend?* turned a demo into a repeatable series (not covered before; see `context/46` §2).
**Sources:** Blendtec's own pages, cited in `context/46` §4:
- the About page;
- the blog post "Q&A with Tom Dickson – Part 2" (Jan 4, 2013);
- the Will It Blend? page.

www.willitblend.com did not resolve and was not worked around.

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~194 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render2.log`: video written in 450.5 s; `build/page-log.txt`: no errors, only 4 Chromium driver performance notices ("GPU stall due to ReadPixels"), the same as in batch 29 | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch30 art direction)
**Frame 0** (`qa/frames/f000-firstframe.png`): an ordinary phone hangs tilted over an open blender jar, back-lit by a large mint halo.
"WILL IT / BLEND?" is set at 210 px on clear dark ground above it. There is no intro and no fade. The same image is the thumbnail, with
the app logo row added.

**Art direction:**
- one dominant subject: the phone over the jar;
- a bold dark silhouette against the halo;
- high contrast;
- a palette restricted to navy, teal, mint and white;
- a 3-word hook.

**Two candidates, compared at 160 px:**
- **The candidates:** A (3/4 from above, softer halo) and B (frontal, strongly back-lit). Both framings were solved with a projection
  script so that the hook band stays clear. Both were rendered and placed at 160 px wide in a phone grid next to the previous
  thumbnails.
- **Why A lost:** it was busier (the tripod camera intruded at the right edge) and its silhouette was weaker.
- **The winner:** B is the only exported cover; the A/B comparison images stayed in the scratchpad.
- **Refinements from the first round:**
  - the jar read as a mug, so it got a blender-style grip and a taller jar;
  - the phone was made bigger;
  - the camera prop was moved out of frame 0.
- **Evidence:** `qa/thumbnail-phone-grid.png` shows the delivered cover at 160 px among the five previous covers. "WILL IT BLEND?" reads
  in full.

**Payoff of the thumbnail:**
- the phone drops into the jar on "blend?" (0.42–0.62 s);
- the blades spin, it breaks into shards and grey dust fills the jar with a puff of smoke;
- a golf ball, marbles and a can arc in on "tried", "it" and "everything".

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–3 s | L1 "Will it blend? Blendtec tried it on everything." 0.15–2.58 s; the drop on "blend?". |
| Super hook | 3–7.5 s | L2 "In 2006, its founder began blending odd things on camera." 3.43–7.49 s. Pull back to the set: the clapperboard with 2006 claps; the founder figure appears on "founder"; the blender runs; a rake handle is chewed down on "odd things"; REC on "camera". |
| Build-up | 7.5–13.3 s | **L3 (8.03–10.17 s):** five tiles fly out of the camera lens on "first five videos"; the $50 tag swings in on "$50". **L4 (10.68–12.88 s):** six day tiles light; views stream into the tiles (6M VIEWS). |
| Proof | 13.3–22.6 s | **L5 (13.38–17.28 s):** the WILL IT BLEND? card, pulsing on "same question" (SAME QUESTION); the carousel turns to a new object; it drops; the dust shows the verdict on "see". **L6 (17.78–22.38 s):** the five tiles lead the camera to the wall, which grows from "6" and is complete on "120 videos"; it glows on "219 million views" (219M VIEWS). |
| Payoff | 22.6–26.25 s | L7 "Turn your demo into a question people want answered again." 22.88–26.10 s. The wall sweeps away as the camera cranes down; the blender sinks and your product rises; a WILL IT …? card on "question"; people gather; a loop arrow on "answered again" (REPEATABLE). |
| CTA | 26.25–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s; the props clear at 26.25 s; the logo tile pops up 26.38–26.74 s; the wordmark appears at 27.55 s. |

**Claims** (tagged in `context/46` §4):
- **Documented on Blendtec's pages:**
  - 2006, and the founder blending things on camera;
  - five videos on a $50 budget;
  - six million views six days later;
  - "Six years, 120+ videos, and 219 million views later" (as reported by Tom Dickson, Jan 2013).
- **Interpretation:** L5 (the format).
- **Advice:** L7.
- **Illustration:** all props, the generic founder figure (not a likeness) and the generic blender (no Blendtec design).

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Pauses between lines (`src/words.json`):
- 0.85 s after the hook;
- 0.50–0.54 s between the later lines;
- 0.93 s before the CTA.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **L1–L7 match the script word for word.** The tool reports 8/8, 9/9, 5/5, 6/6, 11/11, 6/6 and 10/10. Its normaliser counts numbers
  and "$50" differently, and Whisper writes "6 million" and "6 years" as digits.
- **L8 is 6/7:** the app name "Werbens" is transcribed "Warbins" (the full-mix pass gives "Wurbans"). This is the same known ASR limit
  with the established brand pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 12 groups, each on screen for 1.78–3.21 s. Words brighten at their onsets (Whisper timing plus `WORD_FIX` pins for L1,
L2, L3, L5 and L6, read from the voiced segments of the envelope).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −2.0 dBFS (astats peak −1.96 dBFS), LRA 2.5 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −20.9, music −31.7, foley −36.7 LUFS.

It is the same recipe as earlier episodes: held pads, piano cued to events, synthesised foley, no loops. The one new sound is a
synthesised blender motor.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames and found 0 issues:
- **Captions:** the pill spans x 145–855, y 293–447; the caption lines span x 175–825, y 309–429 (inside the y 280–460 band). At most 2
  lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 143–857, y 330–777, never with a caption or a label.
- **Labels:** the big labels span x 153–847, y 574–1456. None is in y < 300, none is under the caption, never two at once, no overlaps.

**Scene objects behind the caption pill:** these are not measured by the DOM check, so render 2 handles them separately (§7):
- **Wall tiles:** no wall tile appears behind the pill. Each tile's appearance and collapse is gated by its projected top edge along
  the camera path (`bandTimes` in `src/scene_frame.part.js`).
- **The five tiles:** they cross the band only during the 17.67–17.73 s caption swap, while the pill is fading.

## 6. Brand (live app.werbens.com, re-checked 2026-12-03; `context/17`, `context/46` §3)
- The saved page snapshot is byte-identical to 2026-12-02.
- Dark-navy app theme and the app palette are used on every prop.
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Blendtec logo, colours, jar design or footage, and no real people, videos or platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts.png`, `qa/cuts-b.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0; the drop (0.43–0.73 s); shards, dust and puffs (1.3 s); the odd things (1.8–2.3 s);
- pull back to the set, clapperboard, founder, rake, REC (3.5–7.7 s);
- the founder exits; the five tiles leave the lens (7.8–8.8 s); the $50 tag; the day tiles; 6M VIEWS (9.5–12.2 s);
- the format loop: card, SAME QUESTION, carousel, verdict (13.8–17.1 s);
- the five tiles to the wall; growth; 219M VIEWS (17.2–22.4 s), every second frame 17.20–18.47 s in `qa/cuts.png`;
- the wall sweeps away; the swap to your product (22.27–23.53 s), every second frame in `qa/cuts-b.png`;
- card, people, loop, REPEATABLE (24.2–26.3 s);
- CTA (26.3–29.97 s).

Objects stay in frame through every move, no assets are missing, and the ending holds to the last frame.

**Render 1 was rejected after review** (kept in the scratchpad, not committed; sha256 66586e6f…). Its stream checks passed: 30.000 s,
900 frames, 0 decode errors, −15.0 LUFS, DOM 0 issues, ASR as above. The problems were:
- **17.65–17.85 s:** a nearly empty frame. The camera crossed from the jar to the wall before the five tiles arrived, and the wall
  only started at 18.05 s; 18.2–18.4 s showed a thin row of five.
- **About 18.9–19.5 s and 22.8–26.3 s:** wall tiles sat behind the semi-transparent caption pill. The text stayed readable, but the
  grey not-yet-spoken words lost contrast.

**What render 2 changed:**
1. **The five tiles lead the camera.** They drop in earlier (`wallIn` 17.15–17.9 s) and come down into frame ahead of the camera
   (from 17.47 s).
2. **The wall grows from "6".** The inner ring comes first (`wall` 17.6–20.3 s, growth by distance^1.5), and the camera pulls back
   sooner (W1 at 19.9 s), so the wall is complete on "120 videos".
3. **Each wall tile is gated by the caption band.** It may not appear while the camera puts its top edge in the band (y < 470 px).
   It collapses just before the crane down to the payoff would carry it there: a top-down sweep, all gone by 23.2 s.
4. **The foley follows the new beats.** The wall-in whoosh moved to 17.3 s and the plinks to 17.85 s onward; the mix was
   re-normalised to −15.0 LUFS.

Render 2 is the delivered file.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).

## 9. Earlier outputs
All 32 earlier Werbens MP4s (including english-29 `93c0e3bc…`) match their committed git blobs; nothing was deleted or overwritten.
