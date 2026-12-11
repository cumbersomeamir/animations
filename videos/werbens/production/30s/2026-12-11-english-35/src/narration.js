// English-35 script (sources, claim tags and story structure in context/51-english35-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
// english-35: "Movember" = "Mo" + "vember" (moʊ), not Kokoro's "moo" (muːvˈɛmbɚ).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ", "muːvˈɛmbɚ": "moʊvˈɛmbɚ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Why would a charity want your moustache?" },
  { id: "L2", start: 2.2, text: "Movember's rule: on November first, start clean-shaven. Then grow it all month." },
  { id: "L3", start: 7.36, text: "A new moustache gets questions." },
  { id: "L4", start: 9.27, text: "Each answer is a talk about men's health, and a reason to donate." },
  { id: "L5", start: 13.34, text: "Movember's report on 2006: growers had to explain it about twice a day.", say: "Movember's report on two thousand six: growers had to explain it about twice a day." },
  { id: "L6", start: 18.98, text: "By its count, over 3 million people heard the message first hand.", say: "By its count, over three million people heard the message firsthand." },
  { id: "L7", start: 23.12, text: "Make taking part visible. Give people a reason to ask." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line. Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 1: 0.33, 2: 0.52, 3: 0.57 },
  L2: { 3: 3.56, 4: 3.95, 5: 4.24, 6: 4.4, 8: 6.05 },
  L3: { 1: 7.52, 2: 7.77, 3: 8.17, 4: 8.29 },
  L4: { 1: 9.44, 2: 9.86, 3: 10.0, 8: 11.67, 9: 11.86, 10: 11.95, 11: 12.27, 12: 12.4 },
  L5: { 5: 16.7, 6: 16.87, 8: 17.66, 9: 17.84, 10: 17.98, 11: 18.2, 12: 18.27 },
  L6: { 1: 19.3, 2: 19.38, 3: 20.03, 4: 20.3 },
  L7: { 1: 23.42, 2: 23.86, 3: 24.1, 5: 25.03, 6: 25.27, 7: 25.36, 8: 25.86, 9: 26.1 },
  L8: { 5: 28.64, 6: 28.93 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = { L1: { 6: "moustache?" }, L2: { 4: "first," }, L3: { 2: "moustache" } };
