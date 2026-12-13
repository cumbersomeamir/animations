// English-37 script (sources, claim tags and story structure in context/53-english37-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Car sales crashed. So how did Hyundai's rise?" },
  { id: "L2", start: 3.32, text: "In January 2009, job fears sent auto sales down 37%.", say: "In January two thousand nine, job fears sent auto sales down thirty-seven percent." },
  { id: "L3", start: 9.12, text: "Hyundai made a promise:" },
  { id: "L4", start: 10.45, text: "buy one, lose your job within a year, and we'll take it back." },
  { id: "L5", start: 14.17, text: "Hyundai credited it for a 14% rise in January sales.", say: "Hyundai credited it for a fourteen percent rise in January sales." },
  { id: "L6", start: 18.57, text: "By its count, fewer than 100 came back, of 435,000 sold.", say: "By its count, fewer than a hundred came back, of four hundred thirty-five thousand sold." },
  { id: "L7", start: 24.22, text: "Find the buyer's fear, and take it off the table." },
  { id: "L8", start: 27.17, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line. Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 7: 2.42 },
  L2: { 6: 6.48, 8: 7.32, 9: 7.62 },
  L5: { 6: 16.18, 7: 16.2, 8: 16.92, 9: 17.04, 10: 17.66 },
  L6: { 3: 19.63, 10: 21.72 },
  L7: { 4: 25.68, 5: 25.8, 6: 26.0, 7: 26.1, 8: 26.22, 9: 26.3 },
  L8: { 3: 28.31, 4: 28.61, 5: 28.81, 6: 29.11 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = {};
