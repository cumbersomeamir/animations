// English-27 script (sources, claim tags and story structure in context/43-english27-30s-01.md).
// Voice: established Meshline/Recall Kokoro config — style blend af_bella 0.7 + am_puck 0.3, speed 0.98, en-us.
export const VOICE_BLEND = [["af_bella", 0.7], ["am_puck", 0.3]];
export const SPEED = 0.98;
export const LANG_VOICE = "af_bella";
// Kokoro renders "Werbens" as wˈɜːbənz; established override = "WER-bens"; general rhotic ɜː → ɜɹ (context/11 list).
export const PHONEME_OVERRIDES = { "wˈɜːbənz": "wˈɜɹbɛnz", "ɜː": "ɜɹ" };
export const NARRATION = [
  { id: "L1", start: 0.12, text: "What if an ad answered your comment?" },
  { id: "L2", start: 2.25, text: "In 2010, Old Spice did, with personal video replies." },
  { id: "L3", start: 6.6, text: "Writers picked comments, wrote answers, and the ad's star read them on camera." },
  { id: "L4", start: 11.5, text: "Many took 10 to 15 minutes, start to finish." },
  { id: "L5", start: 14.45, text: "Big names came first, to spread the word and invite comments." },
  { id: "L6", start: 18.3, text: "They made 186 replies in two and a half days." },
  { id: "L7", start: 22.15, text: "Answer fast, in public, and every reply invites more." },
  { id: "L8", start: 27.0, text: "Follow Werbens to decode how brands sell." },
];
// Word-onset corrections (seconds, absolute; keys = Whisper token index) where Whisper's cross-attention times drift: read
// from the voiced segments of the narration envelope (build/narration/manifest.json env, 10 ms frames). Applied by src/words_fix.mjs.
export const WORD_FIX = {
  L3: { 3: 8.05, 4: 8.31 },
  L5: { 4: 15.94, 5: 16.19 },
  L6: { 3: 19.94, 4: 20.47, 5: 20.71 },
  L7: { 2: 23.05 },
};
export const WORD_TEXT_FIX = { L3: { 7: "ad's" } }; // Whisper drops the apostrophe in "ad's"
