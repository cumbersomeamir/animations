// English-36 script (sources, claim tags and story structure in context/52-english36-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Same woman, two sketches. Why so different?" },
  { id: "L2", start: 3.02, text: "In Dove's Real Beauty Sketches, a forensic artist drew women he couldn't see." },
  { id: "L3", start: 8.04, text: "Sketch one: each woman described herself." },
  { id: "L4", start: 10.82, text: "Sketch two: a stranger she'd met briefly described her." },
  { id: "L5", start: 14.49, text: "Most strangers' sketches were more beautiful, happier, often more accurate." },
  { id: "L6", start: 19.37, text: "About a month later, Unilever reported over 114 million views.", say: "About a month later, Unilever reported over one hundred fourteen million views." },
  { id: "L7", start: 24.4, text: "Don't just claim it. Let people compare." },
  { id: "L8", start: 27.06, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line. Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L2: { 7: 5.86, 8: 6.37, 9: 6.62 },
  L4: { 4: 12.48, 5: 12.82, 6: 12.98 },
  L5: { 2: 15.47, 3: 15.95, 4: 16.2, 5: 16.36, 7: 17.88, 8: 18.11, 9: 18.39 },
  L6: { 5: 21.45, 6: 21.93, 7: 22.22 },
  L7: { 4: 25.5, 5: 25.7, 6: 25.95 },
  L8: { 3: 28.2, 4: 28.5, 5: 28.7, 6: 29.0 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = { L4: { 1: "two:" } };
