// English-34 script (sources, claim tags and story structure in context/50-english34-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Why would a brewery publish a book of records?" },
  { id: "L2", start: 2.65, text: "Guinness's managing director argued about Europe's fastest game bird." },
  { id: "L3", start: 7.15, text: "No reference book had the answer." },
  { id: "L4", start: 9.15, text: "In 1954, he had a promotion idea: a book to settle pub arguments.", say: "In nineteen fifty-four, he had a promotion idea: a book to settle pub arguments." },
  { id: "L5", start: 14.65, text: "Fact-finding twins Norris and Ross McWhirter compiled it." },
  { id: "L6", start: 18.45, text: "By 1974, it had sold nearly 24 million copies.", say: "By nineteen seventy-four, it had sold nearly twenty-four million copies." },
  { id: "L7", start: 23.15, text: "Find what your customers argue about. Publish the answer." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line (5 ms RMS frames; scratchpad e32/segs.py). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 1: 0.36, 2: 0.5, 3: 0.6, 4: 1.11, 5: 1.44, 6: 1.5 },
  L2: { 1: 3.06, 2: 3.44, 3: 3.82, 4: 4.17, 5: 4.89, 6: 5.465, 7: 5.94, 8: 6.15 },
  L3: { 3: 8.04, 4: 8.17, 5: 8.26 },
  L4: { 1: 9.33, 6: 11.5, 9: 12.79, 11: 13.39 },
  L5: { 5: 16.45, 6: 16.8, 7: 17.52, 8: 17.8 },
  L6: { 1: 18.68 },
  L7: { 3: 23.98, 4: 24.4, 7: 25.75 },
  L8: { 5: 28.64, 6: 28.93 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = { L5: { 6: "McWhirter" } };
