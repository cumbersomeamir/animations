// English-29 script (sources, claim tags and story structure in context/45-english29-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Why did one bucket of ice water spread to millions?" },
  { id: "L2", start: 3.3, text: "In 2014, each person got soaked and named who was next." },
  { id: "L3", start: 7.65, text: "The named had 24 hours: take the bucket, or donate." },
  { id: "L4", start: 11.55, text: "A name made it personal; the deadline made it urgent." },
  { id: "L5", start: 15.05, text: "And each public video carried the next names." },
  { id: "L6", start: 17.85, text: "In four weeks, donations were 34 times the year before." },
  { id: "L7", start: 21.95, text: "So build the next invitation into every share: a name and a deadline." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read
// from the voiced segments of the narration envelope (build/narration/manifest.json env, 10 ms frames). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L2: { 1: 3.52, 7: 6.02 },
  L6: { 4: 19.5, 5: 19.73, 6: 20.32 },
  L7: { 10: 25.43, 11: 25.55, 12: 25.62 },
};
export const WORD_TEXT_FIX = {};
