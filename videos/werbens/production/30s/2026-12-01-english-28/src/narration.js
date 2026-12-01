// English-28 script (sources, claim tags and story structure in context/44-english28-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Why would a store close on Black Friday?" },
  { id: "L2", start: 2.5, text: "In 2015 REI shut all 143 stores and paid staff to go outside." },
  { id: "L3", start: 8.8, text: "It said so a month ahead, in late October." },
  { id: "L4", start: 11.65, text: "While others fought for shoppers, its doors stayed closed." },
  { id: "L5", start: 14.95, text: "Within a day, national news had picked it up." },
  { id: "L6", start: 17.6, text: "REI asked people to share their plans outdoors: #OptOutside.", say: "REI asked people to share their plans outdoors: hashtag OptOutside." },
  { id: "L7", start: 22.8, text: "Do the opposite, say why, and give people a way to join." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read
// from the voiced segments of the narration envelope (build/narration/manifest.json env, 10 ms frames). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L2: { 1: 2.72, 2: 3.72, 3: 4.7, 4: 4.98, 5: 5.2, 6: 6.28, 7: 6.71, 8: 6.87, 9: 7.19, 10: 7.49, 11: 7.6, 12: 7.78 },
};
export const WORD_TEXT_FIX = {};
