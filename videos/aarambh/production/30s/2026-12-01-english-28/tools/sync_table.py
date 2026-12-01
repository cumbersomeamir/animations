"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail): the real swan-neck flask (Wellcome), clear liquid, gold dust settling in its bend + his portrait + "WHY DID IT / STAY CLEAR?"; twinkles from 0.05 s, narration 0.05 s', 0.0),
 (4, 'light sweep across his portrait (hook)', Q['sweep']),
 (11, 'HARD CUT (flash) to the question scene', T['cut']),
 (11, 'portrait chip appears (question scene)', Q['name']),
 (17, '"AIR?" (air wisps drift toward an open flask)', Q['airQ']),
 (20, '"DUST?" (gold dust brightens)', Q['dustQ']),
 (23, 'PUSH -> cream page: a flask on a lamp', T['push'][0]),
 (24, 'the broth boils', Q['boil']),
 (28, 'stamp "1861 / PARIS"', Q['st61']),
 (31, 'the neck glows and bends into an S; "bent neck"', Q['bend'][0]),
 (34, 'DIVE into the neck; air flows all the way through (placed S4; ASR stamps "Air" late)', Q['airIn']),
 (40, 'dust drifts in and settles in the low bend', Q['dustSet']),
 (44, '"DUST STOPS HERE"', Q['dustPill']),
 (45, 'PAGE TURN -> the real flask (Wellcome), dust in its bend', T['turn'][0]),
 (48, 'the clear liquid glows; "CLEAR"', Q['clear']),
 (49, 'WHIP -> the neck snaps; dust falls straight in', Q['snap']),
 (56, '"DAY 1"', Q['day1']),
 (58, '"DAY 2"', Q['day2']),
 (60, 'the broth is murky; "SPOILED"', Q['spoil']),
 (61, 'SLIDE -> the lesson page; AIR and DUST cards pinned together', T['slide'][0]),
 (65, '"?" over the cards ("real cause")', Q['mix']),
 (67, 'a bent divider separates the cards', Q['sep']),
 (69, 'DUST ringed: "CAUSE"; AIR "cleared"; card "separate the suspects"', Q['verdict']),
 (70, 'CTA SLIDE (26.70-27.10) (placed S7 27.10; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
