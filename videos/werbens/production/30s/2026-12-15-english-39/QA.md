# QA — Werbens English-39 30 s #01 "10,000 FANS / A NEW SET?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-12-15-english-39/werbens-30s-english39-01.mp4`
**sha256:** `9ec8f2248b387bf7544544a5d241d9d469d87efd4d1a185660b6702b3fd23b79` · 16,107,816 bytes · checked 2026-12-15
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english39-01-thumbnail.png` (1080×1920; sha256 `4ddd512bc69f5ccd1cc7526126c663ee4a01895b528c530b4fe7baa9f1b9fd10`)
- `.jpg` (1080×1920; sha256 `60cbfe7cf35174d908f1b718d9247ad4e4da026ebbe4bd110e2f5315c69e08dc`)
- Rendered from the final scene (`build/thumb2/t_0.00.png`). It is byte-identical to the render before the sign fix
  (`build/thumb/t_0.00.png`) and to the candidate-B render used in the 160 px comparison (`build/candB/t_0.00.png`). Above the logo row
  it matches frame 0 of the MP4 (PSNR 40.4 dB over y 0–1500; the difference is H.264 compression).

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch39 brief:
- verify the actual programme rules; check actual prior deliveries and substitute a fresh same-genre angle if needed;
- two truthful 160 px thumbnails, the stronger as frame zero, with a strong focal point and little text;
- an immediate hook, animated proof, payoff and a relevant app CTA;
- English voiceover and upper safe-area English captions only; original or licensed music below narration.

**Topic:** the brief's topic, **how the LEGO Ideas vote threshold turns fans into participants in product development**, is not a
repeat. No delivered episode covers LEGO Ideas, crowdsourced product ideas, a supporter threshold or fan designers (`context/55` §2).
**Sources:** cited and quoted in `context/55` §4:
- Wikipedia, "Lego Ideas";
- the LEGO help topic on what happens after 10,000 supporters (read as a web-search summary; lego.com returned 403);
- Brickset, 14 Jul 2026 (third 2025 review: 3 of 75 passed);
- Brickset, 27 Apr 2026 (146 qualified; context only);
- Brickset, 23 Jun 2025 (a fan designer's royalty payments).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~192 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK (0 errors) | PASS |
| Render log | no page errors | `build/render2.log`: video written in 724.0 s, EXIT 0, "PAGE ERRORS/WARNINGS:" lists only Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch39 brief)
**Frame 0** (`qa/frames/f000.jpg`): a low three-quarter view close on a fan's brick-built house on a round plinth at the support
station. The house is white bricks with a teal gable roof, a studded ridge, an amber door and teal-framed windows. Small fan pawns
crowd behind it, a heart flies up, and the corner of the ♥ counter sign shows at the top right. "10,000 FANS / A NEW SET?" (white +
mint) is set large on dark navy above. There is no intro and no fade. The same image is the thumbnail, with the app logo row added
below.

**Art direction:**
- one strong focal point: the big brick house, "a fan's idea";
- tension: the headline asks whether 10,000 fans can turn this into a real set;
- little text: 5 words;
- truthful: a fan design and its supporters, the documented 10,000 threshold;
- palette: navy, teal, mint, white; amber (from the app palette) only for the door and chimney.

**Two candidates, compared at 160 px:**
- **The candidates:** both show the same truthful picture: the house on its plinth at the support station, fan pawns round it,
  hearts flying to a sign that reads ♥ 10,000.
  - A: the whole support station from the front, with the sign big under the headline and the house small in the crowd.
  - B: low and close on the house, with the sign almost out of frame.
  - Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone grid.
- **First-pass fixes before the comparison:**
  - the stepped roof read as a stack of plates → a gable roof;
  - stations behind cluttered the frame → a pillar and divider walls;
  - A's sign collided with the headline → new camera;
  - B's roof sat under the headline → camera lowered.
- **Why B won:**
  - at 160 px the big house reads at once;
  - in A it is a small object among pawns, and A repeats "10,000" on the sign right under the headline.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- the camera pulls back fast (0.25–0.95 s) to the crowd round the house. The sign folds away while the camera moves (0.28–0.42 s)
  and pops back with ♥ 10,000 at the end of "ten thousand" (0.86–1.08 s), below the caption pill;
- hearts fly from the crowd into the sign (from 0.5 s); the crowd hops in a wave on "fans" (1.1 s);
- a dashed ghost box pops round the house on "turn an idea" (1.69 s), then a "?" on "real set" (2.93 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–3.6 s | L1 "Can 10,000 fans turn an idea into a real set?" 0.12–3.43 s. Pull back to the crowd and the ♥ 10,000 sign; ghost box and "?". |
| Super hook | 3.6–10.2 s | **The spin (3.25–4.3 s):** the sign folds, the camera cranes up and the table spins 270° through REVIEW and PRODUCTION to POST. **L2 (3.85–7.07 s):** LEGO IDEAS chip on "LEGO"; five fan pawns pop up behind empty plinths on "fans"; four models drop onto the plinths on "post"; the house drops last on "own"; a sparkle on "designs". **L3 (7.45–9.97 s):** a quarter turn to SUPPORT; the sign pops back with ♥ 0; the crowd pops up in a wave on "Other fans"; hearts fly in on "vote" and the count climbs. |
| Build-up | 10.2–14.3 s | **L4 (10.35–13.97 s):** the count reaches 10,000 on "10,000" (burst, sign and plinth glow, crowd hop). Closer on the sign. On "goes to LEGO review" the sign folds and the table turns to REVIEW. |
| Proof | 14.3–22.75 s | **L5 (14.40–18.39 s):** the scan light sweeps the desk of 75 small models on "Few get picked"; THIRD 2025 REVIEW chip on "one recent round". On "3", 72 models dim and sink and 3 rise on lifts. Checks pop on "3", "of", "75" (3 OF 75); the three glow on "passed". **L6 (18.80–22.55 s):** a quarter turn to PRODUCTION. Team pawns pop up on "designers"; two bricks fly onto the house on "finish"; a sparkle on "winners". The box folds up round the house and the lid drops on "and the fan"; the fan pops up; coins fly to the fan on "earns a royalty" (ROYALTY). |
| Payoff | 22.75–26.55 s | L7 "Let fans pitch and prove demand, but keep the final call." 22.95–26.46 s. The camera cranes up over the whole turning table: POST glows and its models hop on "pitch" (PITCH); SUPPORT glows, its crowd hops and the sign pops back on "prove" (PROVE); REVIEW glows and its team hops on "final call" (FINAL CALL). |
| CTA | 26.55–30 s | L8 "Follow Werbens to decode how brands sell." 26.95–29.27 s. The stage sinks (26.55–26.85 s); the logo tile pops up (26.7–27.05 s); the wordmark appears at 27.55 s, then the tagline. |

**Claims** (tagged in `context/55` §4):
- **Question built on the documented threshold:** L1 / frame 0. The answer (L5) is "not automatically".
- **Documented, paraphrased (Wikipedia):** fans submit their own set ideas on LEGO Ideas (L2); other users support them, counted as
  votes (L3).
- **Documented (Wikipedia; LEGO help-page summary):** at 10,000 supporters a project becomes eligible for, and is "considered to be in",
  LEGO review (L4).
- **Documented, exact (Brickset, 14 Jul 2026):** in the third 2025 review period, 3 of the 75 projects that qualified passed (L5;
  THIRD 2025 REVIEW chip; 3 OF 75). The desk shows exactly 75 models, and 3 pass.
- **Documented, paraphrased (Wikipedia, citing LEGO's guidelines; Brickset, 23 Jun 2025):** LEGO set designers develop the chosen
  projects, and the fan designer receives a royalty (L6). The 1% figure is given in the post caption only.
- **Advice:** L7.
- **Illustration:** all props. No LEGO logo, minifigure, real set, box art or packaging; the brick models are generic original shapes;
  no real fan designer, project or person. The hearts and crowd are illustrative, not one per vote, and the sign's count is a story
  number.
- **Not claimed anywhere:**
  - the staged time limits, the ten copies and the credit (true; post caption only);
  - the 146-project record round;
  - any sales figure or project name.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only.
- Spoken forms: "LEGO" is read "Lego", "10,000" "ten thousand", "3 of 75" "three of seventy-five".
- No new phoneme override.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **Full-mix pass:** "Can 10,000 fans turn an idea into a real set? On LEGO Ideas, fans post their own set designs. Other fans vote to support the ones they want. At 10,000 supporters, the idea goes to LEGO Review. If you get picked in one recent round, three of 75 passed, LEGO designers finish the winners, and the fan earns a royalty. Let fans pitch and prove demand, but keep the final call. Follow Warbans to decode how brands sell." Apart from punctuation and the app name, the only difference is "If you" for "Few" (below).
- **Per-line pass:** L2–L7 match word for word (9/9, 9/9, 8/8, 9/9, 11/11, 11/11 as the checker counts tokens). L1 8/9 ("Content," for "Can"); L8 6/7 ("Warbins" for "Werbens").
- **Every script word is heard by at least one of the two passes.** The two known gaps:
  - "Few" at the start of L5: the per-line pass hears "Few get picked". The full pass writes "If you get picked", a near-homophone
    at the sentence start. The same happens on the voice stem alone (no music or foley), so the mix is not masking it. The scan
    foley was moved to start after "Few" anyway (14.75 s). The caption shows "Few get picked:".
  - "Can" in L1: the full pass hears it; the per-line pass writes "Content,".
  - The app name "Werbens" is transcribed "Warbins"/"Warbans". This is the known ASR limit with the established brand pronunciation;
    the caption and the wordmark spell it correctly.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 16 groups, each on screen for about 0.9–3.2 s. The shortest is L3's "Other fans vote" (7.38–8.27 s), three words on
screen for as long as they are spoken. The first group waits for the headline (0.42 s); the CTA group holds to the end.
- Words brighten at their onsets: Whisper timing, plus `WORD_FIX` pins in all eight lines read from the voiced segments of the
  envelope.
- `src/qa_caption_cover.mjs` checks that the groups cover every script word in order, with no gap (`qa/caption-coverage.txt`: all
  words covered).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.7 dBFS (astats peak −1.70 dBFS), LRA 2.0 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −20.9, music −31.8, foley −38.0 LUFS.

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley (new types:
`spinWhirl`, `scan`), no loops or samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames of the final scene and found 0 issues:
- **Captions:** the pill spans x 145–855, y 293–447; the caption lines span x 175–825, y 309–429 (inside the y 280–460 band). At most
  2 lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 117–883, y 330–631, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 263–752, y 1270–1494. None is in y < 300, none is outside the
  safe area, never two at once, no overlaps.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7).
- In render 1, the ♥ counter sign (big white digits) passed behind the caption pill three times as the camera moved past it:
  0.53–1.2 s (the hook pull back), 3.47–3.6 s (the crane into the spin) and 13.33–13.47 s (the turn to REVIEW).
- It now folds away before each of those moves and pops back once the camera has arrived (`signVis`), so its digits never cross the
  band. The hook pull back was also shortened (0.25–0.95 s), so the sign is back on "ten thousand".
- Only the dark top of the central pillar passes behind the pill during the cranes and turns.

## 6. Brand (app.werbens.com; `context/17`, `context/55` §3)
- On 2026-12-15 the live site returned **HTTP 402** (Vercel `DEPLOYMENT_DISABLED`); nothing could be re-measured and it was not
  retried. The last verified snapshot (2026-12-14, byte-identical to 12-13 and 12-12) and the committed logo were used.
- The dark-navy app theme and app palette are used throughout: teal table, pillar, plinths, roof and team pawns; mint glows, hearts,
  sign and chips; white pawns, bricks and checks; amber from the palette only for the door, chimney and coins.
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No LEGO logo, minifigure, set, box art or packaging; no real people.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts*.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0, the headline-to-caption handover, the pull back with the sign folded, the sign pop, the hearts, the crowd wave, the ghost
  box and "?" (0–3.25 s);
- the crane and the 270° spin with the sign folded (3.25–4.3 s); POST: chip, fans, models dropping, the house (4.3–7.08 s);
- the quarter turn to SUPPORT, the sign pop at ♥ 0, the crowd, the hearts and the count to 10,000, burst and glow (7.08–12.9 s);
- the sign fold and the turn to REVIEW (12.9–14.05 s); the scan, the chip, 72 sink and 3 rise, checks, 3 OF 75, the glow
  (14.05–18.4 s);
- the turn to PRODUCTION, team pawns, bricks, the box fold and lid, the fan, coins, ROYALTY (18.4–22.6 s);
- the crane over the table, PITCH, PROVE (with the sign pop), FINAL CALL (22.6–26.55 s); the CTA move and tile (26.55–27.05 s) and
  the CTA hold to the last frame.

The dense sheets show the main moves every 2–4 frames:
- `qa/cuts.png`: 0.00–3.87 s (frame 0, headline out, the pull back, the sign pop, ghost box, "?", the crane into the spin);
- `qa/cuts-b.png`: 12.67–14.53 s and 18.27–19.67 s (the sign fold and the turn to REVIEW; the turn to PRODUCTION);
- `qa/cuts-c.png`: 26.17–28.10 s (FINAL CALL, the stage sink, the tile, the wordmark and tagline).

Objects stay in frame through every move. Seen in motion only, and left as they are:
- mid-turn, a divider wall sweeps across the frame for a few frames (about 3.8 s, 13.5 s and 18.9 s): it is how the turntable
  separates the stations;
- 26.63–26.70 s: as the stage sinks, the tops of the divider walls cross the frame as a thin cross for a few frames, then one or two
  frames are almost empty navy before the logo tile rises;
- at REVIEW the lower part of the frame is the empty table top until 3 OF 75 appears there;
- at PRODUCTION a coin that lands by the fan touches the right frame edge at about 22.0 s.

**Reviews and fixes before the final render** (stills passes `build/st1`–`build/st7`, then renders 1–2):
- frame 0: the stepped roof, the clutter from the other stations, A's sign against the headline and B's roof under the headline
  were fixed before the comparison;
- stills passes 1–6:
  - big labels moved off the sign, the desk and the box (the 10,000 label dropped; the rest at y 1426);
  - the five-plinth arc and the review desk narrowed for portrait (11 × 7 cells, two empty = 75 models);
  - the sign framed below the caption pill, and the review framing lowered so the team pawns' heads clear it;
  - the production team pawns moved to the back corners and the fan to the front-right corner;
  - a larger "?" beside the ghost box;
- render 1's frame review: the sign crossed the caption pill three times (§5) → `signVis` fold/pop and a shorter hook pull back
  (`build/st7`). The hook hearts now launch at 0.5 s, so they land on the sign after it is back. Render 1's ASR flagged "Few" → the
  scan foley starts 0.3 s later (the result did not change; §4).

**Renders:**
- render 1: the full render; superseded after the frame review (not delivered);
- render 2: the delivered file. Against render 1 it differs only where the sign now folds and pops and where the hook pull back is faster:
  frames 3–6 and 9–92 (0.10–3.07 s: the sign's old glow pulse, the fold, the faster pull back, the pop), 97–241 (3.23–8.03 s: the sign
  folded through the spin and POST, the pop at SUPPORT), 327–341 (10.90–11.37 s: the hit pulse now scales the sign's frame with its
  face) and 390–739 (13.00–24.63 s: the sign folded from the turn to REVIEW until PROVE; render 1 showed it, often small in the
  background). 84 frames are identical and the rest differ only by encoder noise (PSNR ≥ 50 dB). The audio is the new mix (the scan
  foley 0.3 s later, the sign ticks and hook-heart plinks moved with the sign; MD5 of the AAC stream `5ddd1e35…`). Frame 0 is
  unchanged.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).
- These could not be read: ideas.lego.com (HTTP 202, empty body), lego.com (403), help.ideas.lego.com (no response),
  brickfanatics.com (403) and gizmodo.com (403). The LEGO help page was read only as a web-search summary. Every claim rests on the
  sources in `context/55` §4.
- app.werbens.com could not be re-measured today (HTTP 402); the 2026-12-14 snapshot was used (§6).

## 9. Earlier outputs
All 41 earlier Werbens MP4s (including english-38, `werbens-30s-english38-01.mp4`) match their committed git blobs; nothing was
deleted or overwritten. A work-in-progress commit (65f6ffe) was pushed during render 2 after a container restart killed the first
attempt at render 2 at frame ~390; render 2 was then run again from the start.
