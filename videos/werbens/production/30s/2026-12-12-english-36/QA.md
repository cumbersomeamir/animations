# QA — Werbens English-36 30 s #01 "WHICH IS HER?" (final export = render 2)

**File:** `videos/werbens/production/30s/2026-12-12-english-36/werbens-30s-english36-01.mp4`
**sha256:** `60b1f6d55c983dda612bc1d438ac38ae4dd35a3bac3e48fa7b0447551a9e9cbb` · 8,365,668 bytes · checked 2026-12-12
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english36-01-thumbnail.png` (1080×1920; sha256 `f9d1a1c89fdbeef93546a6e5b1cf2e7aa46e4b39fb1010480f29dad46bb501f1`)
- `.jpg` (sha256 `d314584a3554c0b659ffe8a489fe31427c2e80cf5121a9e64fdf230936e383e9`)
- Re-rendered after render 2 (`build/thumb/t_0.00.png`); byte-identical to the exported PNG and to the candidate-B render
  used in the 160 px comparison.

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch36 brief (verify the original campaign details; check delivered topics for repeats; two truthful
160 px thumbnails, the strongest as frame zero; immediate hook, animated visual proof, payoff, short relevant CTA; English narration
and upper safe-area English captions only; original music under the voice).
**Topic:** Dove Real Beauty Sketches and its two-drawing mechanism, as briefed. No earlier record covers Dove, Real Beauty or a sketch
experiment, so it is not a repeat (`context/52` §2).
**Sources:** cited and quoted in `context/52` §4 — Dove's press release (PR Newswire, 16 April 2013) and AFP via phys.org (20 May 2013).

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~193 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK (0 errors) | PASS |
| Render log | no page errors | `build/render2.log`: video written in 476.9 s, EXIT 0, "PAGE ERRORS/WARNINGS:" lists only Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch36 brief)
**Frame 0** (`qa/frames/f000.jpg`): the two finished pencil sketches of the same (invented) woman side by side on teal easels in
front of a teal curtain — sketch 1 heavier, with dark circles and a down-turned mouth; sketch 2 lighter and smiling. "WHICH IS / HER?"
is set large on clear dark navy above them. There is no intro and no fade. The same image is the thumbnail, with the app logo row added
below.

**Art direction:**
- one strong focal point: the pair of faces, the thing the headline asks about;
- immediate curiosity: the same face drawn two ways, and a direct question;
- spare large text: 3 words, white + mint, with nothing behind them;
- palette: navy, teal, mint, white; the graphite in the app's ink navy on off-white paper.

**Two candidates, compared at 160 px:**
- **The candidates:** A was a wider studio view: both easels in front of the curtain. B was a tight frontal view of the two sketches.
  Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone grid. Before the comparison, sketch 1's first
  shading (zigzags that read as stubble) was redrawn as parallel hatching, with fuller lips and lashes.
- **Why B won:**
  - the faces are about 1.5× the size at 160 px; the darker frowning sketch and the lighter smiling one still read as different;
  - B has one focal point (the pair); in A the curtain and easel legs take space and the faces are small;
  - both headlines read at 160 px.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- number badges 1 and 2 pop over the sketches on "two" (0.9 s) and "sketches" (1.14 s);
- a ≠ sign pops between them on "different?" (2.14 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–2.9 s | L1 "Same woman, two sketches. Why so different?" 0.16–2.47 s. Badges 1 / 2; the ≠ sign. |
| Super hook | 2.9–7.9 s | L2 "In Dove's Real Beauty Sketches, a forensic artist drew women he couldn't see." 3.05–7.46 s. DOVE · 2013 chip; the sketches un-draw to blank paper as the camera pulls back to the studio and the easels part; the curtain opens on "a forensic" (the woman sits on a stool behind it); the pencil flies in on "artist" and taps on "drew"; she hops on "women"; the curtain closes on "couldn't see" (UNSEEN). |
| Build-up | 7.9–14.3 s | **L3 (8.08–10.14 s):** badge 1; her description bubble (a frowning doodle, no words) rises in the gap between the easels on "each woman"; the pencil draws sketch 1 line by line (HERSELF). **L4 (10.87–14.03 s):** badge 2; up over the curtain: a stranger pops up on "stranger" (A STRANGER); they meet on "met"; a clock spins once on "briefly"; she steps aside and the stranger takes the stool; the stranger's bubble (a smiling doodle) on "described"; down to easel 2 as sketch 2 is drawn. |
| Proof | 14.3–24.2 s | **L5 (14.52–18.92 s):** the easels slide together; sketch 2 glows and sparkles on "more beautiful" (MORE BEAUTIFUL) and hops on "happier"; the woman steps out in front; a check pops on sketch 2 on "accurate" (OFTEN MORE / ACCURATE). **L6 (19.40–23.94 s):** crane up; UNILEVER · MAY 2013 chip; phones pop up round the easels from "reported", each playing the two sketches; a wave lights them and the count runs up to 114,000,000+ on "114 million views"; the phones sink. |
| Payoff | 24.2–26.8 s | L7 "Don't just claim it. Let people compare." 24.43–26.60 s. A "!" claim pops on "claim" and bursts on "it"; a viewer steps up on "let" and looks from one sketch to the other; compare arrows on "compare" (COMPARE). |
| CTA | 26.8–30 s | L8 "Follow Werbens to decode how brands sell." 27.14–29.35 s. Badges shrink (26.62–26.8 s); the stage sinks (26.72–27.02 s); the logo tile pops up (26.86–27.22 s); the wordmark appears at 27.62 s. |

**Claims** (tagged in `context/52` §4):
- **Documented (Dove's press release, 16 April 2013):** an FBI-trained forensic artist drew seven women hidden behind a curtain from
  their self-descriptions; each had earlier spent a short time with a stranger, and he then drew from the stranger's description;
  "Most of the sketches drafted from the stranger's point of view showed a more beautiful, happier and frequently more accurate
  portrayal" (L5 says "often more accurate"; the label says OFTEN MORE / ACCURATE).
- **Unilever's own figure, attributed (AFP via phys.org, 20 May 2013):** the film had "been seen more than 114 million times on
  YouTube and other video platforms", citing Unruly Media (L6, said as "Unilever reported", UNILEVER · MAY 2013 chip). The film came out
  in April 2013, so "about a month later".
- **Hook question:** rhetorical framing (L1).
- **Advice:** L7.
- **Illustration:** all props. Both portraits are of one invented woman — no real person and no real sketch from the film; no Dove
  logo, wordmark or campaign art; the bubbles hold doodles, not invented quotes; the phones are illustrative, not one per view.
- **Not claimed anywhere:** sales or brand results; later or larger view counts; the release's survey figures.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. No new phoneme overrides. Pauses between lines (voiced segments): 0.49–0.73 s between L1–L7; 0.53 s before
the CTA.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **Full-mix pass:** every script word is heard, in order: "Same woman, two sketches, why so different? In Dove's real beauty
  sketches, a forensic artist drew women he couldn't see. Sketch one, each woman described herself. Sketch two, a stranger she'd met
  briefly described her. Most strangers' sketches were more beautiful, happier, often more accurate. About a month later, Unilever
  reported over 114 million views. Don't just claim it, let people compare. Follow Wurbans to decode how brands sell." The only
  differences are punctuation, case and the app name.
- **Per-line pass:** L1, L2, L3, L5, L6 and L7 match word for word (7/7, 13/13, 6/6, 10/10, 9/9, 7/7 as the checker counts tokens).
  - L4 8/9: "two:" is written as the digit "2" (same word; the full-mix pass writes "two").
  - L8 6/7: the app name "Werbens" is transcribed "Warbins" (full-mix pass "Wurbans"). This is the same known ASR limit with the
    established brand pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.
- Re-run on the delivered file (render 2): the same transcript as render 1's mix; the decoded sound tracks of the two renders are
  bit-identical (same MD5).

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 13 groups. Most are on screen for 1.4–3.8 s; the two shortest are the first halves of L7 ("Don't just claim it.",
24.33–25.38 s, 1.05 s) and L6 ("About a month later,", 19.30–20.53 s, 1.23 s), four short words each, on screen for as long as they are
spoken. The first group waits for the headline (0.42 s); the CTA group holds from 26.99 s to the end. Words brighten at their onsets
(Whisper timing plus `WORD_FIX` pins for L2 and L4–L8, read from the voiced segments of the envelope). `src/qa_caption_cover.mjs`
checks that the groups cover every script word in order, with no gap (`qa/caption-coverage.txt`: all words covered).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.9 dBFS (astats peak −1.95 dBFS), LRA 2.4 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −20.7, music −31.6, foley −37.9 LUFS.

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley (new types: `pencil`,
`rewind`, `curtain`), no loops or samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames of the final source and found 0 issues:
- **Captions:** the pill spans x 100–900, y 293–447; the caption lines span x 130–870, y 309–429 (inside the y 280–460 band). At most
  2 lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 116–884, y 330–752, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 116–884, y 562–1457. None is in y < 300, none is under the caption,
  never two at once, no overlaps.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7). The
easels, badges, bubbles, the pencil, the pawns, the clock, the claim burst and the arrows stay below the caption pill. In the crane shot
the far phones fade into the navy before the pill (fog from just behind the easels, phones beyond z −1.6 removed).

## 6. Brand (live app.werbens.com, re-checked 2026-12-12; `context/17`, `context/52` §3)
- The saved page snapshot is byte-identical to 2026-12-11.
- The dark-navy app theme and app palette are used throughout (teal easels and curtain, mint rail and accents, white pawns; the
  graphite in the app's ink navy on off-white paper).
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Dove logo, wordmark or campaign art; no real people and no platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts*.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0 and the headline-to-caption handover (0.40–0.53 s); the badges and the ≠ sign (0.9–2.42 s);
- the un-drawing and the pull back to the studio (3.0–4.2 s); the curtain opening, the pencil, the hop and the curtain closing
  (5.0–7.45 s);
- the move to easel 1, her bubble and sketch 1 being drawn (7.5–10.95 s);
- the rise over the curtain, the stranger, the meeting, the clock and the swap (10.95–13.3 s); the descent to easel 2 and sketch 2
  being drawn (13.2–14.8 s);
- the hang, the glow and sparkles, the hop, the woman in front and the check (15.0–19.25 s);
- the crane, the chip, the phones, the wave and the count (19.2–23.9 s); the phones sinking and the descent (23.8–24.6 s);
- the claim, the burst, the viewer, the arrows (25.0–26.6 s); the CTA move and tile (26.6–27.2 s) and the CTA hold to the last frame.

The dense sheets show the main moves every 3–9 frames:
- `qa/cuts.png`: 0.00–0.90 s (frame 0, headline out) and 3.00–4.20 s (un-draw, pull back);
- `qa/cuts-b.png`: 7.53–8.73 s (to easel 1) and 10.87–12.37 s (sketch 1 done, up over the curtain, the stranger);
- `qa/cuts-c.png`: 13.00–14.20 s (clock, swap, the stranger's bubble, down to easel 2) and 14.67–16.47 s (sketch 2 done, the hang, the sparkle);
- `qa/cuts-crane.png`: 19.20–24.57 s (the crane, the chip, the phones, the wave, the count, the descent);
- `qa/cuts-d.png`: 24.60–27.07 s (claim, burst, viewer, arrows, the CTA move and tile; rebuilt from render 2).

Objects stay in frame through every move and no frame is empty. The second easel is partly cut by the frame edge only in the
single-easel shots (by design) and while the camera moves past it.

**Reviews and fixes before the final render** (stills passes `build/st1`–`build/st5`, then renders 1–2):
- frame 0: sketch 1's zigzag shading read as stubble and an old man → parallel hatching, fuller lips, lashes; the hair redrawn with a
  rounded crown and swept fringe; sketch 2's target-like eyes → shaded spiral irises;
- stills passes: the HERSELF label sat on badge 1 and OFTEN MORE / ACCURATE touched the badges (easel and side-by-side shots
  reframed lower); badge 2 was cut by the frame edge in the high shot (reframed so easel 2 is off to the right); the clock was too
  small; the sparkles were faint; the phones read as dark cards (mint-framed screens, bigger and fewer); the claim's fade left a grey
  ghost (it now swells and bursts by scale); the far phones came close to the caption band and lingered during the descent (fog
  tightened, phones beyond z −1.6 removed, they sink earlier);
- render 1's frame review: during the move into the CTA (26.77–26.83 s) badges 1 and 2 rose into the caption band beside the pill,
  and at 26.9 s they floated beside the logo tile, because the camera dropped toward the tile while the stage was still sinking. The
  badges now shrink right after "compare" (26.62–26.8 s) and the camera holds the payoff framing until 26.8 s, so the boards sink out
  of view before it moves to the tile (27.12 s). Render 2 was compared with render 1 frame by frame (PSNR filter): frames 0–752 match exactly (MSE 0.00), frames 753–798 differ by MSE ≤ 1 with no visible change, and frames 799–866 (26.63–28.87 s, the badge exit and the move to the tile) carry the fix (MSE > 1); the decoded sound track is bit-identical (same MD5).

**Renders:**
- render 1: the full render; superseded after the frame review (not delivered);
- render 2: the delivered file. Its sound track is the same mix as render 1 (no timings changed).

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).

## 9. Earlier outputs
All 38 earlier Werbens MP4s (including english-35, `werbens-30s-english35-01.mp4`) match their committed git blobs; nothing was
deleted or overwritten.
