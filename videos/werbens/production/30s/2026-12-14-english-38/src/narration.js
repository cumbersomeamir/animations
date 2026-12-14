// English-38 script (sources, claim tags and story structure in context/54-english38-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
// english-38: "retweets" G2P ɹᵻtwˈiːts was heard as "red tweets" → full first vowel ɹˌiː
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ", "ɹᵻtwˈiːts": "ɹˌiːtwˈiːts" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "How many retweets for a year of free nuggets?" },
  { id: "L2", start: 2.62, text: "In April 2017, a teen asked Wendy's just that.", say: "In April twenty seventeen, a teen asked Wendy's just that." },
  { id: "L3", start: 6.55, text: "Wendy's replied: 18 million.", say: "Wendy's replied: eighteen million." },
  { id: "L4", start: 9.35, text: "The record then was about 3.4 million.", say: "The record then was about three point four million." },
  { id: "L5", start: 12.6, text: "Wendy's cheered him on, and other brands joined in." },
  { id: "L6", start: 16.0, text: "In May, his tweet took the record." },
  { id: "L7", start: 18.35, text: "He missed 18 million, but Wendy's gave him the nuggets anyway.", say: "He missed eighteen million, but Wendy's gave him the nuggets anyway." },
  { id: "L8", start: 22.5, text: "Give fans a number to chase, cheer them on, and reward the effort." },
  { id: "L9", start: 26.95, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read from the
// voiced segments of each line. Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L2: { 2: 3.19 },
  L4: { 3: 10.38, 4: 10.62, 5: 11.03 },
  L8: { 10: 24.95, 11: 25.3, 12: 25.41 },
  L9: { 3: 28.2, 4: 28.59, 5: 28.72, 6: 28.98 },
};
// Whisper tokens spelled differently from the script (relabelled so the caption aligns to the script words)
export const WORD_TEXT_FIX = {};
