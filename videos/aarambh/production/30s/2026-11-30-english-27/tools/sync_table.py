"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail): real portrait + a house at night; a bolt strikes its pointed rod, gold path into the ground + "GIVE LIGHTNING / A PATH"; crack and thunder from 0.00 s, narration 0.05 s', 0.0),
 (2, 'a second strike on the rod ("burn")', Q['restrike']),
 (6, 'light sweep across the portrait on his name', Q['sweep']),
 (11, 'HARD CUT (flash) to a bolt beside a tabletop spark gap', T['cut']),
 (14, 'the bolt flashes ("giant")', Q['giant']),
 (16, 'the tabletop spark crackles; then "?"', Q['spark']),
 (17, 'PUSH -> his real 1751 plate; gold ring around Fig. 9, the sentry box', Q['ring']),
 (18, 'stamp "1752 / FRANCE"', Q['y52']),
 (24, 'WHIP -> Marly: a tall iron rod on an insulated stand, a man with a wire', T['whip'][0]),
 (29, 'sparks jump to the wire; "SPARKS"', Q['sparks52']),
 (33, 'PAGE TURN -> the 1753 diagram; stamp "1753 PRINTED" on "published"', T['turn'][0]),
 (38, 'the rod rises above the roof; "pointed"; brass point glows', Q['pointed']),
 (40, 'dimension "6–8 ft" above the roof', Q['above']),
 (43, 'the rod goes down into the ground', Q['down']),
 (45, 'dimension "3–4 ft" and "moist ground"', Q['moist']),
 (47, 'PUSH -> the house at night; the strike hits the point (placed S5; ASR stamps "Lightning" late)', Q['hit']),
 (48, 'a gold current runs down the rod', Q['flow'][0]),
 (51, 'rings spread in the earth', Q['earth'][0]),
 (55, '"SAFE" over the lit house', Q['safe']),
 (57, 'SLIDE -> the lesson page; a storm over a house (placed S6)', T['slide'][0]),
 (61, 'the cloud swells ("stop a danger")', Q['stop']),
 (64, 'safe paths fill: rain down the gutter (blue), lightning down the rod (gold)', Q['path']),
 (68, 'card "give it a safe path"', Q['card']),
 (69, 'CTA SLIDE (26.70-27.10) (placed S7 27.10; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
