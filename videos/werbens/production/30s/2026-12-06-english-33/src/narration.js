// English-33 script (sources, claim tags and story structure in context/49-english33-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Need scissors to open it? Amazon called that wrap rage." },
  { id: "L2", start: 3.95, text: "In 2008, it launched Frustration-Free Packaging.", say: "In two thousand eight, it launched Frustration-Free Packaging." },
  { id: "L3", start: 7.75, text: "It started with 19 products, no clamshells or wire ties." },
  { id: "L4", start: 11.95, text: "Just an easy-to-open, recyclable cardboard box." },
  { id: "L5", start: 15.55, text: "Certified items ship as they are. No extra box." },
  { id: "L6", start: 19.2, text: "Amazon counted 307 million boxes avoided.", say: "Amazon counted three hundred seven million boxes avoided." },
  { id: "L7", start: 23.25, text: "Open your own package. If it takes scissors, fix it." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line (5 ms RMS frames; scratchpad e32/segs.py). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 5: 1.8, 6: 2.44, 7: 2.745, 8: 3.03, 9: 3.29 },
  L2: { 1: 4.12, 5: 6.55, 6: 6.78 },
  L3: { 1: 7.96, 6: 9.88, 7: 10.18, 8: 10.49, 9: 10.62 },
  L4: { 6: 14.18, 7: 14.68 },
  L5: { 1: 16.15, 6: 17.65, 7: 17.85, 8: 18.3 },
  L6: { 1: 19.95, 2: 20.49, 4: 21.8, 5: 22.1 },
  L7: { 3: 24.07, 8: 25.62, 9: 25.75 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = {};
