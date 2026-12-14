# QA — Werbens English-38 30 s #01 "18 MILLION RETWEETS?" (final export = render 3)

**File:** `videos/werbens/production/30s/2026-12-14-english-38/werbens-30s-english38-01.mp4`
**sha256:** `6beeb0a21b18adbcc29acaa732454adc1e7215d0c16e2ce712c7fdc6a7bd5679` · 10,265,180 bytes · checked 2026-12-14
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english38-01-thumbnail.png` (1080×1920; sha256 `9181e28733910a11e66c2fa8254d00b12008e35b045e488c6eba324b5fe5a0e0`)
- `.jpg` (1080×1920; sha256 `913e4d5dfa764c76528699de21381f473f7254f944d7c5af68c46eb515b262e4`)
- Rendered from the final scene (`build/thumb/t_0.00.png`); byte-identical to the candidate-A render used in the 160 px comparison.
  Above the logo row it matches frame 0 of the MP4 (PSNR 41.6 dB over y 0–1500; the difference is H.264 compression).

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch38 brief (verify the original campaign details; check delivered history for repeats and substitute a
verified new same-genre subject; two truthful 160 px thumbnail concepts, the strongest as frame zero, with one striking focal point and
sparse large text; immediate hook, animated proof, payoff and short relevant CTA; English narration and upper safe-area English
captions only; original or licensed music below speech).
**Topic:** the brief's Old Spice response campaign (personalised video replies) repeats #29 English-27 (context/43, "THE AD
REPLIED?"), so it was replaced by a same-genre case not covered before: **Wendy's "18 million" retweet goal (Twitter, 2017)**
(`context/54` §2).
**Sources:** cited and quoted in `context/54` §4 — Guinness World Records news (9 May 2017), the Wendy's #NuggsForCarter page,
Nation's Restaurant News (14 Apr 2017 and 9 May 2017), TechCrunch (9 May 2017), Fortune (9 May 2017).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~192 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK (0 errors) | PASS |
| Render log | no page errors | `build/render3.log`: video written in 520.0 s, EXIT 0, "PAGE ERRORS/WARNINGS:" lists only Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch38 brief)
**Frame 0** (`qa/frames/f000.jpg`): the whole goal meter, seen from the front. A tall glass tube with a ring every million rises from
a plinth to an "18M" flag just under the headline. Its mint fill stops at a dashed record line with a crown on a bracket, about a fifth
of the way up, and a small carton of amber nuggets sits at its foot. "18 MILLION / RETWEETS?" (white + mint) is set large on clear
dark navy above. There is no intro and no fade. The same image is the thumbnail, with the app logo row added below.

**Art direction:**
- one striking focal point: the tall, mostly empty tube with a small fill at the bottom ("a long way to go");
- tension: the flag sits right under "18 MILLION" and the fill is far below it;
- sparse large text: 3 words, nothing behind them;
- truthful: the meter is to scale (full = 18 million; the fill at the 3.4M record line, the most-retweeted tweet's count when it was
  passed);
- palette: navy, teal, mint, white; amber (from the app palette) only for the nuggets.

**Two candidates, compared at 160 px:**
- **The candidates:** A was a frontal view of the whole meter. B was low and close on the base: a big mint drum of fill and the carton,
  with the crown and record ring pushed up into the headline. Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px
  wide in a phone grid. First-pass fixes before the comparison: A's tube was widened and lifted off the logo row; B's nuggets (which
  read as eggs) were remodelled as lumpy nuggets.
- **Why A won:**
  - at 160 px the long empty tube and the low fill read at once as the gap the headline asks about;
  - in B the big mint drum reads as "full", the opposite of the story, and the crown and ring crowd the headline;
  - both headlines read at 160 px.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- the fill drains to zero (0.62–1.45 s) and a few retweet tokens flick out; the flag folds away (1.05–1.6 s): the story rewinds to
  before the goal was set;
- the carton lid flips (1.5–1.8 s) and the nuggets hop on "nuggets" (1.98 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–2.45 s | L1 "How many retweets for a year of free nuggets?" 0.12–2.31 s. The fill drains and the flag folds; the lid flips and the nuggets hop. |
| Super hook | 2.45–9.2 s | **L2 (2.62–6.17 s):** down at the foot of the meter: TWITTER · APRIL 2017 chip; the teen pawn pops up on "a teen"; a question bubble (retweet token ? carton) on "asked"; the brand pawn pops up on "Wendy's" with a ping. **L3 (6.55–8.54 s):** the 18M reply bubble on "replied"; the camera cranes up the empty tube on "18" (18 MILLION) and the flag pops back up and waves on "million". |
| Build-up | 9.2–15.8 s | **L4 (9.35–12.02 s):** the flag folds as the camera comes back down; the dashed record ring slides round the tube on "record"; RECORD SINCE 2014 chip; the ring glows on "3.4 million" (RECORD: 3.4M). **L5 (12.60–15.42 s):** pull back: the brand hops and cheers through a megaphone; a crowd pops up in a wave and throws retweet tokens into the tube; four generic brand pawns pop up on "other brands" and hop on "joined in"; the fill climbs. |
| Proof | 15.8–22.3 s | **L6 (16.00–17.73 s):** in on the record line; MAY 2017 chip; the fill passes the line on "took" with a confetti burst; the crown arcs onto the teen (NEW RECORD). **L7 (18.35–21.93 s):** crane up the empty tube on "missed"; the flag pops up far above the fill on "18" and the gap glows; the flag folds as the camera comes down; the carton hops across to the teen on "gave him the nuggets"; the nuggets pop with confetti on "anyway" (NUGGETS ANYWAY). |
| Payoff | 22.3–26.55 s | L8 "Give fans a number to chase, cheer them on, and reward the effort." 22.50–25.94 s. Wide on the meter: the 18M bubble pops again on "number" (A NUMBER); the megaphone rings and the crowd hops on "cheer" (CHEER); the carton glows and the nuggets hop on "reward" (REWARD). |
| CTA | 26.55–30 s | L9 "Follow Werbens to decode how brands sell." 26.95–29.27 s. The stage sinks (26.55–26.85 s); the logo tile pops up (26.7–27.05 s); the wordmark appears at 27.55 s, then the tagline. |

**Claims** (tagged in `context/54` §4):
- **The teen's question, paraphrased (Wendy's page; GWR):** "how many retweets for a year of chicken nuggets?" (L1; GWR: "365 days of
  free nuggets").
- **Documented (NRN, 14 Apr 2017; GWR):** April 2017 (April 5); a 16-year-old (L2: "a teen"; not named or shown).
- **Documented, verbatim figure (GWR; NRN):** Wendy's replied "18 Million" (6 April 2017) (L3).
- **Documented, rounded (GWR; NRN):** the record, Ellen DeGeneres's 2014 Oscars selfie, stood at 3,430,249 when it was passed (L4,
  "about 3.4 million"; RECORD SINCE 2014 chip).
- **Documented, paraphrased (NRN, 14 Apr 2017; TechCrunch):** Wendy's urged people on; Amazon, Apple Music, Microsoft, LinkedIn and
  Google joined in (L5).
- **Documented (GWR, 9 May 2017; TechCrunch; Fortune):** in May his tweet took the record, 3,430,500 to 3,430,249 (L6; MAY 2017 chip).
- **Documented (Wendy's page; NRN, 9 May 2017; TechCrunch):** he did not reach 18 million, and Wendy's gave him the year of nuggets
  anyway (L7).
- **Advice:** L8.
- **Illustration:** all props. No Wendy's or Twitter logo, mascot, colours, packaging or post art; no real person, name, handle or
  likeness (the teen is a generic pawn; the hashtag, which contains his name, is not shown); the tokens and crowd are illustrative,
  not one per retweet. The meter is to scale except the pass margin, drawn as 0.09M so it can be seen (the real margin was about 250
  by GWR's count, about 2,000 by Fortune's).
- **Not claimed anywhere:** sales or follower effects for Wendy's; the donation (true, given in the post caption only).

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. One new phoneme override: "retweets" `ɹᵻtwˈiːts → ɹˌiːtwˈiːts` (it was heard as "red tweets").

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **Full-mix pass:** every script word is heard, in order: "How many retweets for a year of free nuggets? In April 2017, a teen asked
  Wendy's just that. Wendy's replied, "18 million." The record then was about 3.4 million. Wendy's cheered him on, and other brands
  joined in. In May, his tweet took the record. He missed 18 million, but Wendy's gave him the nuggets anyway. Give fans a number to
  chase, cheer them on, and reward the effort. Follow Warbins to decode how brands sell." The only differences are punctuation and the
  app name.
- **Per-line pass:** L1–L8 match word for word (9/9, 8/8, 3/3, 6/6, 9/9, 7/7, 10/10, 13/13 as the checker counts tokens; "3.4" is one
  token pair "3" ".4").
  - L9 6/7: the app name "Werbens" is transcribed "Warbins". This is the same known ASR limit with the established brand
    pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.
- The ASR was run on render 3 (`build/asr3.log`); its audio stream is byte-identical to render 2's (MD5 `cfa60572…`).

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 13 groups, each on screen for about 1.4–3.2 s. The shortest is L5's "Wendy's cheered him on," (about 12.5–13.9 s), four
words on screen for as long as they are spoken. The first group waits for the headline (0.42 s); the CTA group holds to the end.
Words brighten at their onsets (Whisper timing plus `WORD_FIX` pins for L2, L4, L8 and L9, read from the voiced segments of the
envelope). `src/qa_caption_cover.mjs` checks that the groups cover every script word in order, with no gap
(`qa/caption-coverage.txt`: all words covered).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.9 dBFS (astats peak −1.87 dBFS), LRA 2.2 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −20.7, music −31.6, foley −37.5 LUFS.

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley (new types: `horn`,
`flagSnap`), no loops or samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames of the final scene and found 0 issues:
- **Captions:** the pill spans x 145–855, y 293–447; the caption lines span x 175–825, y 309–429 (inside the y 280–460 band). At most
  2 lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 120–880, y 330–648, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 171–829, y 574–1494. None is in y < 300, none is outside the safe area,
  never two at once, no overlaps.

The same check on render 2's scene flagged 63 frames: CHEER and REWARD, then centred at y 1440, reached y 1508 at the top of their pop,
past the y 1500 label limit. The three payoff labels were moved to y 1426. Render 3 carries the fix and the re-run is clean.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7). The
18M flag is the only object that sits high in the frame. In render 1 it passed behind the caption pill whenever the camera moved past
it (about 1.9–2.2 s, 8.03–8.23 s, 9.40–9.53 s, 18.8–18.95 s, 19.97–20.07 s) and sank through the frame at 26.6–26.7 s. It now folds
down into the tube top whenever the camera leaves it and pops up again once the camera has arrived, so it never crosses the band. Only
the tube's rim passes behind the pill during the cranes.

## 6. Brand (live app.werbens.com, re-checked 2026-12-14; `context/17`, `context/54` §3)
- The saved page snapshot is byte-identical to 2026-12-13.
- The dark-navy app theme and app palette are used throughout (teal plinth, brand pawn, chips and carton; mint fill, flag, tokens and
  bubbles; white pawns, rings and crown; amber from the palette, darkened, for the nuggets only).
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Wendy's, Twitter or Guinness logo, mascot, colours, packaging or post art; no real people.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts*.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0, the headline-to-caption handover, the drain and flag fold, the lid and nuggets, the move down to the foot (0–3.0 s);
- the chip, the teen, the question bubble, the brand pawn and ping, the reply bubble (3.0–7.45 s);
- the crane up, 18 MILLION, the flag pop, the fold and the move down (7.45–10.0 s); the record ring and RECORD: 3.4M (9.7–12.5 s);
- the pull back over the crowd, the megaphone, the tokens, the brand pawns, the climbing fill (12.4–16.4 s);
- the pass, the confetti, the crown arc and NEW RECORD (16.4–18.45 s);
- the second crane, the flag pop on "18", the fold and the move down (18.3–20.5 s); the carton hand-over and NUGGETS ANYWAY (20.5–22.5 s);
- the payoff (A NUMBER, CHEER, REWARD; 22.9–26.55 s); the CTA move and tile (26.55–27.05 s) and the CTA hold to the last frame.

The dense sheets show the main moves every 3–10 frames:
- `qa/cuts.png`: 0.00–3.00 s (frame 0, headline out, drain, flag fold, lid, the move down);
- `qa/cuts-b.png`: 7.20–10.00 s (the crane up, 18 MILLION, the flag pop, the fold, the move down, the record ring);
- `qa/cuts-c.png`: 12.17–17.33 s (the pull back, the crowd, the tokens, the brands, the climb, MAY 2017, the pass);
- `qa/cuts-d.png`: 17.50–21.83 s (NEW RECORD, the second crane, the flag pop and fold, the hand-over, NUGGETS ANYWAY);
- `qa/cuts-e.png`: 22.17–29.97 s (the payoff labels, the CTA move, tile, wordmark and tagline).

Objects stay in frame through every move and no frame is empty. Seen in motion only, and left as they are:
- the two cranes are quick (about 0.8 s each), so for a few frames mid-move the picture is mostly glass rings;
- the crowd's far brand pawns are small at phone size; the tokens and the climbing fill carry the beat.

**Reviews and fixes before the final render** (stills passes `build/st1`–`build/st6`, then renders 1–3):
- frame 0: A's tube too thin and its base on the logo row; B's nuggets read as eggs → fixed before the comparison;
- stills pass 1: pawns clipped at the frame edges, the crown bracket off-screen, the flag behind the caption pill at 19.0 s, the
  hand-over shot too tight, a weak wide payoff, big chips → new cameras, a base-level payoff with the 18M bubble re-popping on
  "number", chips at 0.042, brand pawns at 0.85, bigger sound rings;
- stills pass 2: the crown arc crossed NEW RECORD → arc lowered; the pass flash too bright → softened; an 18M flag fragment in the
  CTA move → the stage sinks further;
- render 1's frame review: the flag passed behind the caption pill on every camera move past it, and its pop on "18 million" happened
  half hidden behind the pill; 18 MILLION faded in over the two bubbles as they left the frame → the flag folds and pops with the story
  (`flagVis`; the first crane starts at 7.45 s so the flag pops below the band on "million"), 18 MILLION starts at 7.98 s
  (`build/st5`, `build/st6`);
- render 2's DOM check: CHEER and REWARD 8 px past the label limit → y 1426 (§5).

**Renders:**
- render 1: the full render; superseded after the frame review (not delivered);
- render 2: superseded after the DOM check (not delivered). Against render 1, visible changes only in frames 38–67 (the hook fold),
  106–257 (the crane now starts at 7.45 s, so the slow drift before it is slightly quicker; the flag pop), 275–286 (the fold), 485,
  564–577 and 594–603 (the second flag pop and fold) and 800–801 (no flag in the CTA move); everywhere else PSNR ≥ 50 dB (x264
  look-ahead noise only);
- render 3: the delivered file. Against render 2 it differs only in frames 702–792 (23.40–26.40 s, the payoff labels at y 1426); 769 frames are
  identical and the rest differ only by encoder noise (PSNR ≥ 50 dB). The audio stream is byte-identical (MD5 `cfa60572…`).

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).
- The Twitter blog (403), CNBC (403) and CNN Money (503) could not be read; every claim rests on the sources in `context/54` §4.

## 9. Earlier outputs
All 40 earlier Werbens MP4s (including english-37, `werbens-30s-english37-01.mp4`) match their committed git blobs; nothing was
deleted or overwritten.
