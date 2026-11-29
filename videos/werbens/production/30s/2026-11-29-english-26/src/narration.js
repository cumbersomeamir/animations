// English-26 script (sources, claim tags and story structure in context/42-english26-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "mˈɪtʃɪlˌɪn": "mˈɪʃəlɪn", "ɜː": "ɜɹ" }; // english-26: "Michelin" → MISH-uh-lin
export const NARRATION = [
  { id: "L1", start: 0.12, text: "Why did a tyre company give away a guidebook?" },
  { id: "L2", start: 2.9, text: "In 1900, the Michelin brothers made one free for motorists." },
  { id: "L3", start: 7.5, text: "Roads were rough and unsigned, so it listed fuel, garages, food and beds." },
  { id: "L4", start: 12.55, text: "Easier trips mean more trips." },
  { id: "L5", start: 14.55, text: "And for tyre makers, more miles mean more tyres wearing out." },
  { id: "L6", start: 18.6, text: "Later, stars marked restaurants worth a special journey." },
  { id: "L7", start: 22.2, text: "Don't just sell the product. Give people a reason to use it." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read
// from the voiced segments of the narration envelope (build/narration/manifest.json env, 10 ms frames). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L2: { 1: 3.03 },
  L3: { 10: 10.94, 11: 11.32, 12: 11.5 },
  L6: { 1: 19.28 },
};
export const WORD_TEXT_FIX = {}; // Whisper writes "tyre(s)" as "tire(s)"; captions use the script words (same length, alignment unaffected)
