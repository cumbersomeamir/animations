# QA — Werbens English-33 30 s #01 "WRAP RAGE?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-12-06-english-33/werbens-30s-english33-01.mp4`
**sha256:** `876b246a2904613134a41c8bffb883693a8fd4bf7e61f6a4af4c844f3674e81e` · 6,227,237 bytes · checked 2026-12-06
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english33-01-thumbnail.png` (1080×1920; sha256 `ffff71313af73e64345f5eaa6e4f512cccab6abed876af9762676484a213ffd3`)
- `.jpg` (sha256 `5f67054e73fc9f802c47b9c4495704022b091b21a2f25350ba4c7ee8a065996c`)
- Re-rendered at the start of render 2 (`build/thumb/t_0.00.png`); byte-identical to the exported PNG and to the candidate-A render
  used in the 160 px comparison.

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch33 brief (verify the campaign; check actual delivery history and replace a repeat with a substantially
different verified same-genre topic; two frame-0 concepts compared at 160 px).
**Topic:** the brief named Share a Coke (names on bottles). That repeats #27 English-25 "FIND YOUR NAME?" (2026-11-27), so it was
replaced by a same-genre packaging topic not covered before: Amazon's Frustration-Free Packaging (2008). See `context/49` §2.
**Sources:** cited and quoted in `context/49` §4 — four Amazon press releases (Nov 2008, Nov 16 2009, Dec 5 2013, Nov 21 2017).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~193 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render2.log`: video written in 323.2 s, EXIT 0, "PAGE ERRORS/WARNINGS:" empty. `build/page-log.txt`: only 4 Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch33 art direction)
**Frame 0** (`qa/frames/f000.jpg`): a sealed clear clamshell pack stands on a dark-navy bench — a printed card backer with a hang slot,
a generic teal speaker trapped in the plastic bubble and tied down by two wire ties — with open scissors jammed into the right edge of
its sealed rim. "WRAP / RAGE?" is set large on clear dark ground above. There is no intro and no fade. The same image is the
thumbnail, with the app logo row added below.

**Art direction:**
- one strong focal point: the pack and the scissors read as one silhouette against navy;
- immediate visual tension: the blades are stuck in the plastic; the product is trapped behind it and tied down;
- spare large text: 2 words, white + mint, with nothing behind them;
- palette: navy, teal, mint, white plastic and steel.

**Two candidates, compared at 160 px:**
- **The candidates:** A was frontal, the whole pack with the scissors jammed in its rim. B was a low three-quarter close-up from the
  right on the blades biting the rim. Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone grid. A
  first pass put B's pack behind the headline; both were reframed so the headline sits on dark navy before the comparison.
- **Why A won:**
  - A's pack and scissors read as one clear shape; in B the logo row covers the blades and the frame edge cuts off the handles;
  - A shows the whole problem at once (sealed shell, wire ties, scissors that cannot get in);
  - both headlines read at 160 px.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- the blades bite and slip three times on "Need scissors to open it?" (0.5, 0.98, 1.4 s) while the camera pushes in;
- on "wrap" the scissors jump out of the rim (3.03 s); on "rage" the pack shakes inside amber/mint burst lines (3.29 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–3.9 s | L1 "Need scissors to open it? Amazon called that wrap rage." 0.15–3.51 s. Bites and slips; pull back; the scissors jump out; burst + shake. |
| Super hook | 3.9–7.6 s | L2 "In 2008, it launched Frustration-Free Packaging." 3.98–7.36 s. 2008 chip; the scissors slide away; an open cardboard box rises beside the pack on "launched" and glows on "Frustration-Free Packaging". |
| Build-up | 7.6–15.4 s | **L3 (7.78–11.49 s):** crane up as 19 small boxes pop up in rows (19 PRODUCTS); push in as the clamshell splits off on "clamshells" and the wire ties snap on "wire" and "ties". **L4 (11.98–15.12 s):** the product lies down in the box; lid on "easy"; tear strip on "open"; recycling mark on "recyclable"; the box hops on "cardboard box". |
| Proof | 15.4–22.95 s | **L5 (15.58–18.80 s):** seal on "Certified"; label on "ship"; an extra box swings in, stops on "No" and folds flat on "extra box" (NO EXTRA BOX). **L6 (19.23–22.81 s):** crane back as a wall of shipping boxes rises (BY 2017; 307 MILLION) and folds flat on "avoided". |
| Payoff | 22.95–26.35 s | L7 "Open your own package. If it takes scissors, fix it." 23.28–26.04 s. A taped package slides in; scissors arrive on "scissors"; on "fix it" they fold and drop, the tape peels, the pull tab opens the lid (NO SCISSORS). |
| CTA | 26.35–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.32 s. The stage clears at 26.35 s; the logo tile pops up 26.48–26.84 s; the wordmark appears at 27.55 s. |

**Claims** (tagged in `context/49` §4):
- **Documented (Nov 2008 release):** launched in the U.S. with 19 bestselling products; targets "clamshells" and "plastic-coated wire
  ties"; "an easy-to-open, recyclable cardboard box".
- **Documented (Nov 2017 release):** "ends customer 'wrap rage'"; "products ship in their original packaging, eliminating the need for
  an additional shipping box"; certification for products that pass Amazon's testing; "avoided 307 million shipping boxes" to date.
- **Wording kept to the source:** L6 says "Amazon counted" (Amazon's own cumulative figure for its packaging innovations, as of Nov
  2017 — shown as BY 2017), not an independent or Frustration-Free-only measure.
- **Advice:** L7.
- **Illustration:** all props. Generic pack, speaker, scissors, boxes; the check seal is a generic mark, not Amazon's "Certified
  Frustration-Free" logo. No Amazon logo, smile arrow, box print or real product.
- **Not claimed anywhere:** any sales, review-score, injury or time-to-open effect. None of the sources gives one.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Pauses between lines (`src/words.json`): 0.45–0.52 s between L1–L7; 1.02 s before the CTA.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **L1, L2, L4, L5, L6 and L7 match the script word for word** (10/10, 6/6, 8/8, 9/9, 5/5, 10/10).
- **L3 8/9 as spoken:** "clamshells" is written as two tokens ("clam shells"); every word is there.
- **L8 6/7:** the app name "Werbens" is transcribed "Wurbens" (the full-mix pass gives "Wurbans"). This is the same known ASR limit
  with the established brand pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.
- Render 1's mix gave the same transcript (render 2 only moved the 19 small-box pops).

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 12 groups, each on screen for 1.26–4.03 s (the shortest is the first half of L1, 0.42–1.68 s, after the headline
clears). Words brighten at their onsets (Whisper timing plus `WORD_FIX` pins for L1–L7, read from the voiced segments of the
envelope).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.9 dBFS (astats peak −1.93 dBFS), LRA 2.1 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −20.8, music −31.6, foley −37.4 LUFS.

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley, no loops or samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames and found 0 issues:
- **Captions:** the pill spans x 128–872, y 293–447; the caption lines span x 158–842, y 309–429 (inside the y 280–460 band). At most 2
  lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 203–797, y 330–777, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 188–812, y 574–1456. None is in y < 300, none is under the caption,
  never two at once, no overlaps.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7): the
pack, the open box lid, the extra box (it now swings in low from the right), the wall of boxes (8 rows; top at about y 720) and the
payoff lid (opens partway, tipped toward the camera) all stay below the caption pill (bottom 447).

## 6. Brand (live app.werbens.com, re-checked 2026-12-06; `context/17`, `context/49` §3)
- The saved page snapshot is byte-identical to 2026-12-05.
- The dark-navy app theme and app palette are used throughout (teal / mint / white props; amber only in the "rage" burst; kraft for
  the cardboard).
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Amazon logo, smile arrow, box print or certification logo. No real products, people or platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts.png`, `qa/cuts-b.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0 and the headline-to-caption handover (0.40–0.53 s); the three bites and the push in (0.5–1.43 s);
- the pull back, the jam and the burst (1.77–3.4 s); the 2008 chip and the scissors sliding away (4.13–4.9 s);
- the box rising and glowing (5.6–6.1 s); the crane up as the 19 boxes pop in (7.63–8.8 s);
- the push in, the shell splitting off (9.83–10.53 s), the ties snapping and the product popping free (10.7–11.2 s);
- the product lying down in the box, lid, tear strip, recycling mark and hop (12.2–14.4 s);
- the seal and the label (15.6–16.77 s); the extra box swinging in, stopping, folding flat and sliding away (17.3–18.5 s);
- the wall rising, 307 MILLION, BY 2017 and the wall folding flat (19.6–22.6 s);
- the swap to your own package (23.0–23.4 s); the scissors, tape peel, pull tab and lid (24.97–26.4 s);
- the CTA tile (26.6 s) and the CTA hold to the last frame (27.0–29.97 s).

The dense sheets show the main transitions every 1–7 frames:
- `qa/cuts.png`: 0.40–1.20, 7.63–8.80 and 9.83–10.53 s;
- `qa/cuts-b.png`: 17.50–18.50, 22.00–23.40 and 25.60–27.00 s.

Objects stay in frame through every move and no frame is empty. At 22.6 s, as the wall's last flat boxes vanish, the glowing product
box is the only object for a few frames while the camera starts to push in; this is transitional.

**Reviews and fixes before the final render** (stills passes `build/s1`–`build/s6`, then render 1):
- both frame-0 candidates were reframed (B's pack sat behind the headline); the scissors were made 10 % larger and steeper so the
  handles stay in frame;
- the super-hook shot clipped the box at the right edge (camera target moved left);
- the 19 boxes hid behind the pack in the crane shot (bigger, further back, higher crane);
- the freed product sank with the card at 11.6 s (it now follows a fixed copy of the pack's place);
- the extra box crossed the caption band at 17.4 s (a lower path from the right and a wider camera);
- a nearly empty frame at 19.5 s (the wall now starts on "Amazon" while the camera cranes back); the wall's top sat under the label
  (8 rows) and the BY 2017 chip covered the box (moved to y 1690);
- render 1's frame review found a mostly empty crane frame at 7.6–8.6 s (the boxes now pop from "started" through "19 products" and
  the crane lands at 8.55 s) and the payoff lid rising into the NO SCISSORS label at 26.2 s (the lid now opens partway, the camera
  eases back and the label ends at 26.05 s). A trial with the lid flopped further back made it taller on screen and was not kept.

**Renders:**
- render 1: the full render; superseded after the frame review (not delivered);
- render 2: the delivered file.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).

## 9. Earlier outputs
All 35 earlier Werbens MP4s (including english-32 `1694669f…`) match their committed git blobs; nothing was deleted or overwritten.
