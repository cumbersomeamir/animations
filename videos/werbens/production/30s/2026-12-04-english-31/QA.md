# QA — Werbens English-31 30 s #01 "DON'T BUY THIS?" (final export = render 4)

**File:** `videos/werbens/production/30s/2026-12-04-english-31/werbens-30s-english31-01.mp4`
**sha256:** `418d42fba8434655df08a8f658d4b70fd03d63e59f76e35f9432f93bcad8d556` · 10,299,571 bytes · checked 2026-12-04
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english31-01-thumbnail.png` (1080×1920; sha256 `06a77450280f2171059abc9dc361e003e38515dc4add599d935ad32ec34add37`)
- `.jpg` (sha256 `c3883cd692e3635894dfec291c9bc9a0d9061e5430d144ddce244c395dd7587b`)
- Re-rendered at the start of render 4 (`build/thumb/t_0.00.png`); byte-identical to the exported PNG.

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch31 brief (two frame-0 candidates compared at 160 px; verify the ad; keep the message apart from
unsupported sales claims).
**Topic:** how Patagonia's "Don't Buy This Jacket" ad (The New York Times, Black Friday 2011) made a point about repair and product
life. Not covered before; see `context/47` §2.
**Sources:** cited and quoted in `context/47` §4:
- Patagonia's own PDF of the ad (the primary source for every figure and the pledge);
- Patagonia's story page "Don't Buy This Jacket, Black Friday and the New York Times" (patagonia.com.au);
- Patagonia's Sept. 7, 2011 Common Threads release on PR Newswire.

www.patagonia.com served maintenance pages to automated fetches. No mirrors or archive copies were used.

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~192 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK | PASS |
| Render log | no page errors | `build/render4.log`: video written in 385.8 s, EXIT 0. `build/page-log.txt`: no errors, only 4 Chromium driver performance notices ("GPU stall due to ReadPixels"), the same as in batches 29–30 | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch31 art direction)
**Frame 0** (`qa/frames/f000.jpg`): a teal full-zip fleece lies on a light newspaper page, seen from a high angle, inside dark navy.
"DON'T BUY / THIS?" is set at 210 px on clear dark ground above it. There is no intro and no fade. The same image is the thumbnail,
with the app logo row added on the page below the hem.

**Art direction:**
- one dominant subject: the jacket on the printed page;
- bold contrast: teal on near-white, inside navy;
- a palette restricted to navy, teal, mint and white;
- a 3-word hook, the ad's own headline turned into a question.

**Two candidates, compared at 160 px:**
- **The candidates:** A was a frontal, back-lit jacket on a wire hanger under the headline. B was a high angle onto the same jacket
  lying on a newspaper page. Both were rendered (`CAND=A|B`) and placed at 160 px wide in a phone grid.
- **Why B won:**
  - both headlines read, but B has the boldest contrast;
  - it reads at once as a printed ad, which is the truthful hook;
  - A's jacket sank into the teal floor glow.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- the jacket hops and lands on "jacket" (0.85 s) while the camera rises to top-down over the page;
- on "printed" (2.43–2.95 s), DON'T / BUY / THIS / JACKET is stamped onto the page word by word.

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–3 s | L1 "Don't buy this jacket? Patagonia really printed that." 0.15–3.23 s. The page rises to top-down; the headline is stamped on "printed". |
| Super hook | 3–7 s | L2 "Black Friday 2011, in The New York Times." 3.88–6.66 s. Pull back over a newspaper stack; SALE tags and bags blow past; the date card FRI · NOV 25 · 2011; the stack settles on "Times". |
| Build-up | 7–13.3 s | **L3 (7.28–10.49 s):** the jacket rises onto its hanger; a tank glides in and fills on "135" (135 LITERS). **L4 (11.13–13.18 s):** a balance takes the jacket; scraps fall into the other basket on "two-thirds" and it settles part-way (2/3 ITS WEIGHT). |
| Proof | 13.3–22 s | **L5 (13.68–17.23 s):** pledge card with REPAIR lit on "repair"; a rip; a needle stitches it; a patch on "fix"; a glow on "broken". **L6 (17.71–21.91 s):** a price tag pops on "listed"; its "$" is struck on "no price"; its % OFF sticker drops on "no discount" (NO DISCOUNT); a rail of copies appears on "asked" and thins to one on "buy less"; a lifespan bar grows on "keep it longer". |
| Payoff | 22–26.2 s | L7 "If your product lasts, promise the repair, not just the sale." 22.38–25.65 s. The jacket sinks and a generic product rises onto the bar; a repair tag swings on (PROMISE THE REPAIR); only a small SALE receipt appears on "not just the sale". |
| CTA | 26.2–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s. The stage clears at 26.2 s; the logo tile pops up 26.33–26.69 s; the wordmark appears at 27.55 s. |

**Claims** (tagged in `context/47` §4):
- **Documented in the ad itself (Patagonia's PDF):**
  - the headline;
  - "It's Black Friday";
  - 135 liters of water;
  - "two-thirds its weight in waste" (both figures for the R2 Jacket shown);
  - the Repair pledge (we help you repair / you fix what's broken);
  - "buy less".
- **Documented by the full ad text:** "no price, no discount". The text contains no price figure and no discount; its only "%" is
  "60% recycled polyester".
- **Documented by Patagonia's story page:** The New York Times, Black Friday, first published Nov 25, 2011.
- **Paraphrase:** "keep it longer" for "you won't have to replace it as often".
- **Advice:** L7.
- **Illustration:** all props. The fleece is generic, with no Patagonia logo, label, colour or R2 design. The newspaper has no
  masthead, and the headline words are set in the app's display face.
- **Not claimed anywhere:** any effect of the ad on Patagonia's sales. None of the sources reports one, and the publishing caption
  says so.

**Script correction before delivery:** L6 originally read "The ad made no sales claim." The ad calls the R2 "one of our best sellers"
and "exceptionally durable", so that line was arguable. It was replaced with the checkable "It listed no price, no discount", and the
running render 3 was stopped (`context/47` §4).

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Pauses between lines (`src/words.json`):
- 0.65 s after the hook;
- 0.47–0.64 s between the later lines;
- 1.38 s before the CTA.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **L1, L2, L4, L6 and L7 match the script word for word** (8/8, 7/7, 9/9, 13/13, 11/11).
- **L3 matches as spoken** (6/6): "135" is spoken "a hundred and thirty-five" and written "100 and 35".
- **L5 is 11/12:** "Its pledge" is transcribed "It's pledge", a homophone. The caption shows "Its".
- **L8 is 6/7:** the app name "Werbens" is transcribed "Warbins" (the full-mix pass gives "Wurbins"). This is the same known ASR limit
  with the established brand pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 12 groups, each on screen for 1.08–3.38 s (the shortest is the first half of L1, 0.42–1.50 s). Words brighten at their
onsets (Whisper timing plus `WORD_FIX` pins for L1–L7, read from the voiced segments of the envelope). `WORD_TEXT_FIX` joins
"100 / and / 35" into the caption word "135".

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.9 dBFS (astats peak −1.94 dBFS), LRA 2.0 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −21.0, music −31.7, foley −37.1 LUFS.

It is the same recipe as earlier episodes: one held D-major chord per scene, event-tied piano notes, synthesised foley, no loops or
samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames and found 0 issues:
- **Captions:** the pill spans x 145–855, y 293–447; the caption lines span x 175–825, y 309–429 (inside the y 280–460 band). At most 2
  lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 117–883, y 330–681, never with a caption or a label.
- **Labels:** the big labels span x 132–868, y 574–1456. None is in y < 300, none is under the caption, never two at once, no overlaps.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7):
- The pledge card leaves (15.12–15.42 s) before the close-up would carry it into the band.
- The Black Friday tags pass the band only in the 3.9–4.9 s storm, below the pill.

## 6. Brand (live app.werbens.com, re-checked 2026-12-04; `context/17`, `context/47` §3)
- The saved page snapshot is byte-identical to 2026-12-03.
- The dark-navy app theme and app palette are used on every prop.
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Patagonia logo, colours, product design or ad artwork. No New York Times masthead. No real people or platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts.png`, `qa/cuts-b.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0 and the headline-to-caption handover (0.40–0.53 s);
- the rise to top-down and the stamped headline (0.67–2.93 s);
- the pull back, the storm and the date card (3.87–6.90 s);
- the jacket lifts onto its hanger as the tank glides in (6.90–7.73 s), and the fill and 135 LITERS (7.9–10.7 s);
- the balance, scraps and 2/3 ITS WEIGHT; the balance shrinks out while the camera closes in (11.2–13.93 s);
- pledge card, rip, needle, stitches, patch and glow (13.97–16.77 s);
- the price tag, the struck "$", the dropped sticker and NO DISCOUNT (17.60–20.07 s);
- the rail of copies thins to one; the lifespan bar (20.07–22.27 s);
- the swap to your product, the repair tag, PROMISE THE REPAIR and the receipt (22.27–25.0 s);
- the stage clears (26.33 s) and the CTA holds to the last frame (27.67–29.97 s).

The dense sheets show the main transitions every 4 frames:
- `qa/cuts.png`: 0.40–1.20, 6.90–7.73 and 13.27–13.93 s;
- `qa/cuts-b.png`: 17.60–18.00, 19.80–20.60 and 22.27–23.07 s.

Objects stay in frame through every move and no frame is empty. The outgoing NO DISCOUNT label fades over the incoming rail for about
0.1 s at 20.07 s. At 26.33 s the product is shrinking out and its tag is dropping, about 0.3 s before the CTA tile; both are
transitional.

**Reviews and fixes before the final render** (stills passes `build/s1`–`build/s3`):
- the pledge card left the close-up sooner (it had reached the caption band);
- the empty frame at the 22.7 s swap was filled: the product now pops from 22.55 s;
- the balance scales down while it sinks (it had left a stick on the floor at 13.6 s);
- the scraps fall from lower down (they had started near the band);
- the tank is bigger and more visible;
- the bags use the app palette.

**Renders:**
- render 1: candidates and stills;
- render 2: stills, then stopped when the audio loudnorm failed. Four foley cues lacked synth parameters, which made the SFX stem NaN;
  the parameters were added;
- render 3: the full render, stopped at frame 90+ for the L6 rewrite (§3);
- render 4: the delivered file.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).

## 9. Earlier outputs
All 33 earlier Werbens MP4s (including english-30 `3b2d2e78…`) match their committed git blobs; nothing was deleted or overwritten.
