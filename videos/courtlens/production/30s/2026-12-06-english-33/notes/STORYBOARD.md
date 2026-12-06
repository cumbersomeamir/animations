# Storyboard: english-33 "Not our area?" (30.000 s, 1080x1920)

**Central object:** a police-station counter that shoves your complaint back out. Proof follows on a map whose
jurisdiction lines stop mattering, a sheet that gets written down with a free copy, and a letter posted to the SP. The
payoff returns to the counter, where the complaint comes back as an FIR. There is one idea per shot and one short label
per beat; the voice carries the detail.

## Thumbnail / frame zero: two candidates compared at 160 px [CREATIVE DECISION + VERIFIED CHECK]
- **Brief:** one strong focal point, immediate visual tension, spare large text; the winner is the exact opening frame.
- **Shared hook:** both candidates use "NOT OUR AREA?" (two lines at 150 px; glyph top y≈300), so the test isolates
  the subject.
- **Candidate A (WINNER):**
  - a big navy police-station front with a "POLICE" sign, a red beacon glow and an officer silhouette behind the glass
  - your white "COMPLAINT" sheet shoved out of the counter slot, with motion lines and a red ✕
- **Candidate B:** a big navy map pin with a phone glyph on a faint street grid; a red dashed jurisdiction line; a small
  station across the line; a red ✕ on the line.
- **Comparison:**
  - Both were downscaled to 160×284 and placed in a 3×2 grid with the episode 29–32 thumbnails, then viewed ×3.
  - Measured on the 160 px versions:

    | Measure | A (final) | B |
    |---|---|---|
    | Headline contrast | 0.84 | 0.85 |
    | Subject RMS contrast | **0.516** | 0.314 |
    | Dark-silhouette pixels | **6991** | 4304 |

- **Decision: A.**
  - At 160 px it reads at once as "the police are turning my complaint away": POLICE, a pushed-out sheet and an ✕.
  - B reads as a location pin; its boundary line and small station are weak at phone-grid size.
- **Fixes to A before the decision:**
  - the ✕ covered the "COMPLAINT" header (moved onto the sheet body)
  - the motion lines sat on the ledge (moved below the station)
  - a gold badge dot was added to the officer's cap
- **Exported:** only A (`courtlens-30s-english33-01-thumbnail.png`, byte-identical to the A render). B is not
  exported; its frame-zero code path stays behind `VARIANT=B`.

## Beats
| Time (s) | Beat | Voice | Visual / motion | Label |
|---|---|---|---|---|
| 0–1.9 | Hook (frame 0 = thumbnail) | "Police say: not our area?" | The station; the complaint shoved out; a red ✕; the beacon pulses red/cyan | caption "NOT OUR AREA?" (large) |
| 1.9–6.25 | Superhook (opening payoff) | "Your phone is stolen across town, and the nearest station turns you away." | The sheet rewinds into the slot; a phone pops in, then zips away, leaving a dashed outline and ✕; on "turns you away" the station shoves the complaint back out (the frame-zero state) | chip |
| 6.25–8.2 | Proof: law | "India's new criminal law says:" | Stamp slam: INDIA · BNSS 2023 / SECTION 173 | — |
| 8.2–12.7 | Proof: any station | "you can report a crime like theft at any police station, wherever it happened." | A tilted city map with three stations and red dashed jurisdiction lines; the theft pin drops across town; each station lights up ✓; on "wherever" the lines dissolve | ANY STATION |
| 12.7–15.65 | Proof: record + copy | "They must write it down, and give you a free copy." | An "FIR" sheet is handwritten line by line; "YOUR COPY" peels off with a swinging ₹0 tag | FREE COPY |
| 15.65–21.85 | Proof: if refused | "Still refused? Send it in writing, by post, to the Superintendent of Police." | The COMPLAINT gets a red ✕; it folds into an envelope; the envelope drops into a red Indian pillar post box; an "SP" shield pops; the letter flies along a dotted arc to it ✓ | POST TO THE SP |
| 21.85–26.75 | Payoff | "Turned away? Ask for a zero FIR, right there." | "ZERO FIR, PLEASE." bubble; the complaint goes into the slot and comes back out as an FIR, lifting toward you ✓; the beacon turns cyan | RIGHT THERE |
| 26.75–30.0 | CTA | "Follow Courtlens for everyday Indian law explained." | The Courtlens icon, arc, "Follow Courtlens / Everyday Indian law, explained" (unchanged) | caption |

**Sound:** the original synthesized pad (chords change at each scene and at the SP badge), a very low distant two-tone
under the hook, plus SFX on the actions:
- slot paper, phone pop and whoosh, the shove (whoosh, paper, thud)
- stamp thud
- pin pop, three station pings, dissolve whoosh, chord
- pen scratch, copy paper, chord
- refused thud, fold paper, post-box tap, badge pop, letter whoosh, chord
- bubble pop, slot paper in/out, chord

The voice is ducked over the music.
