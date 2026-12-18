# QA — Werbens English-40 30 s #01 "SOAP / OPERA?" (final export = render 3)

**File:** `videos/werbens/production/30s/2026-12-16-english-40/werbens-30s-english40-01.mp4`
**sha256:** `16515196f6b1d288fee6341e02b99421bf84e6cece8000ff4d77681c70765b75` · 9,942,104 bytes · checked 2026-12-16
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english40-01-thumbnail.png` (1080×1920; sha256 `e9170b0a56e91d3cf391f3490c5619adbcca36111da93b424f0dadaf996729ce`)
- `.jpg` (1080×1920; sha256 `63f9e9de7672bba7eac39751c58ce09a9a18e666125f0fb22150e65c97620c1d`)
- Rendered from the final scene (`build/thumb3/t_0.00.png`). It is byte-identical to the renders before each round of
  frame-review fixes (`build/thumb/`, `build/thumb2/`) and to the final candidate-A render in the 160 px grid
  (`build/candA/t_0.00.png`). Above the logo row it matches frame 0 of the MP4 (PSNR 40.9 dB over y 0–1500; the difference is
  H.264 compression).

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch40 brief:
- verify origins; check the actual delivered history and substitute a verified same-genre topic if the brief repeats one;
- two truthful 160 px thumbnails, the stronger as frame zero, with a strong focal point and sparse large text;
- a hook, animated proof, payoff and a relevant CTA;
- English narration and upper safe-area English captions only; original or licensed music below speech.

**Topic:** the brief's topic, **how the Guinness Book of Records turned pub arguments into brand recall**, is a **repeat** of
#36 English-34 ("WHO'S RIGHT?", `production/30s/2026-12-09-english-34/`, context/50). It was replaced by a same-genre topic that no
delivered episode covers: **why TV dramas are called soap operas**, sponsor-made content built to be come back to and remembered by
the maker's name (`context/56` §2; overlap search over the whole workspace and `context/11` rows 01–41).
**Sources:** cited and quoted in `context/56` §4:
- Wikipedia, "Soap opera" (the term comes from the soap makers' sponsorship; "to be continued");
- Wikipedia, "Ma Perkins" ("sometimes called Oxydol's Own Ma Perkins"; NBC 1933–1949, CBS 1942–1960);
- St. James Encyclopedia of Popular Culture, "Ma Perkins" (encyclopedia.com: P&G's Oxydol; "at least two dozen times per episode");
- Wikipedia, "Guiding Light" (NBC Radio 1937; TV 30 Jun 1952–18 Sep 2009; 72 years in all; P&G sponsor and producer).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~192 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK (0 errors) | PASS |
| Render log | no page errors | `build/render3.log`: video written in 503.6 s, EXIT 0; "PAGE ERRORS/WARNINGS:" lists only Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch40 brief)
**Frame 0** (`qa/frames/f000.jpg`): a 1930s-style radio seen whole from the front on a dark sideboard: a teal rounded cabinet, its
mint-lit grille, an amber dial and two knobs. A plain white soap bar marked SOAP sits on top, with bubbles rising from it.
"SOAP / OPERA?" (white + mint) is set large on the dark striped wall above. There is no intro and no fade. The same image is the
thumbnail, with the app logo row added below.

**Art direction:**
- one strong focal point: the radio with the soap bar on top, "soap" + "radio drama" in one picture;
- tension: the headline asks why a drama is named after soap;
- little text: 2 words;
- truthful: soap makers sponsored daily radio dramas; the radio and soap bar are generic (no brand, logo or packaging);
- palette: navy, teal, mint, white; amber (from the app palette) only for the dial.

**Two candidates, compared at 160 px:**
- **The candidates:** both show the same truthful picture: the radio, its grille lit, and the SOAP bar with bubbles, under
  "SOAP / OPERA?".
  - A: the whole radio from the front, the soap bar on top of it, the headline on the dark wall above.
  - B: low and close on the soap bar on the sideboard, the radio filling the frame behind it.
  - Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone grid.
- **First-pass fixes before the comparison:** the radio sat inside the sideboard so the soap bar floated (radio raised onto the
  top); the word SOAP on the bar's top face read as a loose sheet from B's low angle (moved to the front face); the bright sideboard
  top (now matte).
- **Why A won:**
  - at 160 px the radio's silhouette with the soap bar on top reads at once; in B the radio is cropped into big shapes (grille,
    dial, knobs) and the soap competes with them;
  - A's headline sits on the dark wall; B's sits over the bright grille slats and the dial.
- **Evidence:** `qa/thumbnail-phone-grid.png`. It was rebuilt from the final scene after the stills passes: the candidates then
  differed from the comparison renders only in the lower part of the frame (A: y ≥ 1505, the sideboard under the logo row, where the
  weekday tiles had stood near the lens; B: y ≥ 1148). The headline and focal area are identical, and A still wins. Only the winner
  is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s while the camera pulls back (0.25–0.95 s) to the radio on the sideboard;
- on "TV" (0.74–1.04 s) the radio squashes away and a 1950s-style TV pops up in its place, the soap bar hopping across the swap;
- two figures and a heart on the screen on "drama" (1.09 s); the soap bar hops on "soap" (1.88–2.2 s); a "?" pops on "opera"
  (2.2 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–2.75 s | L1 "Why is a TV drama called a soap opera?" 0.12–2.53 s. Pull back; radio → TV; drama and heart; soap hop; "?". |
| Super hook | 2.75–10.3 s | **L2 (2.85–6.90 s):** the TV swaps back to the radio on "the 1930s" (rewind) with the 1930s chip; the camera trucks left; three sponsor soap bars slide in on "soap makers"; a coin flies from each into the radio on "paid"; the weekday tiles stand up and light M → F on "daily"; rings come out of the grille on "radio dramas". **L3 (7.25–10.19 s):** the sponsor bars slide back out as the camera trucks right to the show card; the card rises on "called"; OXYDOL'S OWN on "Oxydol's"; MA PERKINS and a generic radio-mother pawn on "Ma"; 1933–1960 chip. |
| Build-up | 10.3–14.3 s | **L4 (10.55–14.04 s):** in close on the dial (the card slides out of frame, the weekday tiles fold away); an episode ring appears on "Each" and sweeps; a bubble carrying a small soap bar leaves the grille for each mention, ×1 … ×24; 24+ TIMES on "dozen". |
| Proof | 14.3–21.4 s | **L5 (14.40–17.55 s):** pull back to the wide shot of the whole set; TO BE CONTINUED… slides across on "never ended"; four listeners pop up on "listeners", slip out on "came" and come back on "back"; the weekday tiles stand and light one per day on "each day". **L6 (17.90–21.23 s):** truck right to the card; it flips to P&G'S on "P&G's"; GUIDING LIGHT on "Guiding"; the chip counts 1937 → 2009 from "ran"; the radio turns into a TV as the count passes 1952; 72 YEARS on "72". |
| Payoff | 21.4–26.5 s | **L7 (21.60–23.34 s):** back to the wide shot; the soap bar lifts and stamps down on the TV on "stuck" (bubbles); SOAP OPERA. **L8 (23.70–26.31 s):** the screen's heart beats on "story"; the listeners hop towards the set on "come back" (COME BACK); the card's sponsor line and the soap bar glow on "sign" (SIGN IT). |
| CTA | 26.5–30 s | L9 "Follow Werbens to decode how brands sell." 26.95–29.27 s. The stage sinks (26.55–26.85 s); the logo tile pops up (26.7–27.05 s); the wordmark appears at 27.5 s, then the tagline. |

**Claims** (tagged in `context/56` §4):
- **Question:** L1 / frame 0. The answer is documented (L2, L7).
- **Documented, paraphrased (Wikipedia "Soap opera"; Ma Perkins; Guiding Light):** in the 1930s soap makers sponsored daily radio
  dramas (L2; 1930s chip).
- **Documented, exact (Wikipedia "Ma Perkins"; St. James Encyclopedia):** "sometimes called Oxydol's Own Ma Perkins"; 1933–1960
  (L3; card; chip).
- **Documented, paraphrased (St. James Encyclopedia):** the commercials usually repeated the product name at least two dozen times
  per episode (L4; 24+ TIMES). The 24 bubbles stand for "at least two dozen".
- **Documented, paraphrased (Wikipedia "Soap opera"):** each episode ends with the story "to be continued"; daily serials (L5).
- **Documented, exact (Wikipedia "Guiding Light"):** radio from 1937, TV 1952–2009, 72 years in all; P&G sponsor and producer (L6;
  card; chip; 72 YEARS).
- **Documented (Wikipedia "Soap opera"):** the term comes from the soap makers' sponsorship (L7).
- **Advice:** L8.
- **Illustration:** all props. No Oxydol or P&G logo, box or packaging; no real radio or TV model; no real actor or person (the
  radio mother is a generic pawn). The year chip counts 1937 → 2009 as story numbers.
- **Not claimed anywhere:** that any one show was the first soap opera; the 7,065-episode count; Oxydol sales estimates; actors'
  names; any sales effect of the repetition.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only.
- Spoken forms: "1930s" is read "nineteen thirties", "P&G's" "P and G's", "72" "seventy-two"; L3 "Oxydol's Own, Ma Perkins";
  L7 "The name stuck. Soap opera."
- One new phoneme override: "P and G's" (`dʒˌiːtˌɪkˈɛs` → `dʒˈiːz`).

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **Full-mix pass:** "Why is a TV drama called a soap opera? In the 1930s, soap makers paid for daily radio dramas. One was even called Oxidol's Own, Ma Perkins. Each episode usually named the soap at least two dozen times. The story never ended, so listeners came back each day. P&G's Guiding Light ran for 72 years. The name stuck, soap opera. Give people a story to come back for and sign it. Follow Wurbens to decode how brands sell." Apart from punctuation, the only differences are the spelling "Oxidol's" and the app name.
- **Per-line pass:** L1, L2 and L4–L8 match word for word; L3 "Oxidol's own, Ma Perkins" (spelling only); L9 "Warbins" for "Werbens".
- **Every script word is heard in both passes, except the app name.** "Werbens" is transcribed "Warbins"/"Wurbens". This is the known
  ASR limit with the established brand pronunciation; the caption and the wordmark spell it correctly.
- The AAC stream is bit-identical in all three renders (MD5 `56cb1ae86de4c1c058f7be863201b580`), so the audio checks apply to the
  final file.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 18 groups, each on screen for about 0.9–3.2 s:
- the shortest are L7's "The name stuck:" (21.53–22.42 s) and L8's "to come back for," (24.63–25.58 s), each on screen for as long as
  it is spoken;
- the first group waits for the headline (0.42 s); the CTA group holds to the end.
- Words brighten at their onsets: Whisper timing, plus `WORD_FIX` pins in L2, L3, L4, L6, L8 and L9 read from the pauses and stop
  closures of the envelope.
- `src/qa_caption_cover.mjs` checks that the groups cover every script word in order, with no gap (`qa/caption-coverage.txt`: all
  words covered).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.8 dBFS (astats peak −1.91 dBFS), flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −20.9, music −31.6, foley −37.4 LUFS (pre-mix levels; the mix is then normalised to −15 LUFS).

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley (new types: `bubble`,
`tune`), no loops or samples. Seed 20261216.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames of the final scene and found 0 issues:
- **Captions:** the pill spans x 145–855, y 293–447; the caption lines span x 175–825, y 309–429 (inside the y 280–460 band). At most
  2 lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 147–853, y 330–777, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 232–768, y 1270–1498. None is in y < 300, none is outside the
  safe area, never two at once, no overlaps.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7).
- **Render 1's frame review:** in the payoff the TV's rabbit-ear tips reached the caption pill (about y 405), and soap bubbles rose
  behind the caption ("Give people a story", about 23.7 s; about 26.5 s). The antennas are now shorter (0.17 → 0.12), and the payoff is
  a wider shot.
- **Render 2's band review:** crops of y 220–780 every 3–6 frames showed hook bubbles crossing the pill. Bubbles in flight from frame 0
  crossed it during the pull back (0.6–0.8 s), and bubbles from the soap hop drifted past the right end of "In the 1930s,"
  (3.4–3.8 s). A screen-space guard now fades every bubble out as it rises above y 540 px. It applies from 0.3–0.5 s, once the
  headline clears, so frame 0 is untouched.
- **Final render:** the band crops of the hook (0.4–4.2 s), the dial (11.1–14.2 s) and the payoff (21.7–26.7 s) show the bubbles,
  antenna tips and soap bar below the pill.
  - Left as it is: as the soap bar hops over the radio → TV swap at 20.0 s, its top edge reaches y 445 px for about 3 frames
    (frames 598–601), 15 px into the band. It stays about 30 px below the pill and at the left side of the frame.

## 6. Brand (app.werbens.com; `context/17`, `context/56` §3)
- On 2026-12-16 the live site returned **HTTP 402** (Vercel `DEPLOYMENT_DISABLED`); nothing could be re-measured and it was not
  retried. The last verified snapshot (2026-12-14) and the committed logo were used.
- The dark-navy app theme and app palette are used throughout: teal radio, TV, sideboard trim and pawns; mint grille, glows, bubbles,
  chips and labels; white soap bar, card and pawns; amber from the palette only for the dial, one sponsor bar and the coins.
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Oxydol or P&G logo, box or packaging; no real radio or TV model; no real people.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts*.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0, the headline-to-caption handover, the pull back, the radio → TV swap, drama and heart, the soap hop and "?" (0–2.95 s);
- the TV → radio swap and the 1930s chip, the truck left, the sponsor bars, bubbles, coins, the weekday tiles M → F, the rings
  (2.95–6.95 s);
- the sponsor bars' exit and the truck right, the card rising, OXYDOL'S OWN, MA PERKINS and the radio mother, the 1933–1960 chip
  (6.95–10.4 s);
- the move in on the dial with the card sliding out and the tiles folding away, the episode ring, ×1 … ×24, 24+ TIMES (10.4–14.0 s);
- the pull back to the wide shot with the card sliding back, TO BE CONTINUED…, the listeners popping up, slipping out and coming back,
  the days lighting (14.0–17.5 s);
- the truck right, the card flip to P&G'S, GUIDING LIGHT, the year count, the radio → TV swap at 1952, 72 YEARS (17.5–21.3 s);
- the wide payoff: the soap lift and stamp, SOAP OPERA, the heart beat, COME BACK, SIGN IT (21.3–26.55 s);
- the CTA move and tile (26.55–27.05 s) and the CTA hold to the last frame.

The dense sheets show the main moves every 2–3 frames:
- `qa/cuts.png`: 0.00–2.90 s (frame 0, headline out, the pull back, the swap, drama, soap hop, "?");
- `qa/cuts-b.png`: 10.30–11.70 s and 14.00–15.40 s (into the dial: the card slides out, the tiles fold away, ×1 … ×6; out to the
  wide shot: 24+ TIMES, the card slides back, TO BE CONTINUED… enters);
- `qa/cuts-c.png`: 21.30–22.30 s and 26.40–27.60 s (into the wide payoff and the stamp; SIGN IT, the stage sink, the tile, the
  wordmark).

Objects stay in frame through every move, except as noted below. Seen in motion only, and left as they are:
- at 16.3–16.9 s the outer listeners leave through the frame edges on "came" and come back on "back" (the story beat);
- in the card close-up (18.2–21.3 s) the weekday strip's "M" tile touches the left frame edge, and the soap bar's hop over the 20 s
  swap reaches y 445 px (§5);
- during the camera moves into and out of the dial (10.4–10.9 s, 14.0–14.5 s) the card crosses the right frame edge as it slides;
- 26.70 s: as the stage sinks, one frame (801) is almost empty navy before the logo tile rises (as in English-39).

**Reviews and fixes before the final render** (stills passes `build/st1`–`build/st5`, then renders 1–3):
- frame 0 (before the comparison): the radio raised onto the sideboard; SOAP moved to the bar's front face; a matte sideboard;
- stills passes 1–3: bigger sponsor bars and coins; the weekday tiles lie flat when not in use; listeners moved in; a larger
  radio-mother pawn that leaves before the dial shot; closer card framing; the soap bar's stamp lift applied once;
- render 1's frame review (`build/st4`):
  - the card was clipped at the right edge in the payoff ("GUIDING LIGH") and in the pull back ("OXYD / MA P"), and the outer
    listeners were cut by the frame edges. The pull back and payoff are now one wider shot that holds the whole card and all four
    listeners (outer listeners ±0.24 → ±0.20);
  - the sponsor bars and the card left slivers at the frame edges. The bars now exit left at 7.0 s, and the card slides out of the
    dial shot;
  - ×N / 24+ TIMES sat over the flat weekday tiles. The tiles now fold away in the dial shot;
  - some named bubbles were cut by the frame edges. They now spread over a narrower, lower range;
  - the TV's antenna tips and payoff bubbles came near the pill (§5);
- render 2's band review: the hook bubbles crossed the pill. The caption-band guard was added (`build/st5`, §5).

**Renders:**
- render 1: the first full render; superseded after the frame review (not delivered);
- render 2: superseded after the band review (not delivered);
- render 3: the delivered file.
  - Against render 2 it differs only where the guard fades bubbles: frames 12–39, 47–64 and 84–114 (0.40–3.80 s, the hook) and
    692–734 (23.07–24.47 s, the SOAP OPERA bubbles). 444 frames are identical, and the rest differ only by encoder noise
    (PSNR ≥ 50 dB).
  - Against render 1 it differs in frames 12–114 (shorter antennas, bubbles), 212–220 (the sponsor bars' exit) and 313–806 (the dial
    shot, the wide shots, the card and tiles).
  - The audio is unchanged, and frame 0 is unchanged.

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).
- These could not be read: otrr.org (406), time.com (406) and a VOA museum PDF (404). Every claim rests on the sources in
  `context/56` §4.
- app.werbens.com could not be re-measured today (HTTP 402); the 2026-12-14 snapshot was used (§6).

## 9. Earlier outputs
All 42 earlier Werbens MP4s (including english-39, `werbens-30s-english39-01.mp4`) match their committed git blobs; nothing was
deleted or overwritten.
