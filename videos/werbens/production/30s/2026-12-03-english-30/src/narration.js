// English-30 script (sources, claim tags and story structure in context/46-english30-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Will it blend? Blendtec tried it on everything." },
  { id: "L2", start: 3.4, text: "In 2006, its founder began blending odd things on camera." },
  { id: "L3", start: 8.0, text: "The first five videos cost $50.", say: "The first five videos cost fifty dollars." },
  { id: "L4", start: 10.65, text: "Six days later: six million views." },
  { id: "L5", start: 13.35, text: "Each episode: same question, new object, a verdict you can see." },
  { id: "L6", start: 17.75, text: "6 years on: over 120 videos, 219 million views.", say: "Six years on: over 120 videos, 219 million views." },
  { id: "L7", start: 22.85, text: "Turn your demo into a question people want answered again." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read
// from the voiced segments of the narration envelope (build/narration/manifest.json env, 10 ms frames). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L1: { 1: 0.42, 2: 0.55 },
  L2: { 1: 3.55, 2: 4.87, 3: 4.96, 4: 5.47, 5: 5.86, 6: 6.25, 7: 6.55, 8: 6.85, 9: 7.03 },
  L3: { 1: 8.15, 2: 8.42, 3: 8.63, 4: 9.02, 5: 9.38 },
  L5: { 1: 13.52, 3: 14.94, 4: 15.18, 5: 15.42, 6: 16.11, 7: 16.17 },
  L6: { 1: 18.0, 3: 19.1, 4: 19.37, 5: 20.12, 6: 20.72, 7: 21.38, 8: 21.92 },
};
export const WORD_TEXT_FIX = {};
