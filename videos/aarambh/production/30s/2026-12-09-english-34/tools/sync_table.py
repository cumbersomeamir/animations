"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate A): the lit dish, a fluffy mould, the nearest colonies already fading + "WHAT KILLED / THE GERMS?"; shimmer from 0.00 s, narration 0.05 s', 0.0),
 (2, 'the colonies around the mould keep dissolving (fizz)', Q['dissolve']),
 (4, 'headline fades', Q['dissolve'] + 0.84),
 (6, 'his portrait (IWM TR 1468) pops in', Q['portrait']),
 (9, 'DIVE into the dish, onto the mould (dive 3.65-4.07; placed S2 3.95)', T['dive'][0]),
 (10, 'gold ring around the cleared zone', Q['around']),
 (13, 'pill "mould"', Q['mouldLabel']),
 (15, 'his 1929 Fig. 1 photograph lands', Q['fig1']),
 (18, '"Staphylococci undergoing lysis." highlighted', Q['lysis']),
 (20, 'SLIDE -> Fleming at his bench (IWM D 17801) (placed S3 7.60)', T['slide'][0]),
 (25, 'pill "a chance observation"', Q['chance']),
 (27, 'his 1929 paper (title, name) lands', Q['title']),
 (30, '"ALEXANDER FLEMING" highlighted', Q['author']),
 (32, 'PUSH -> the broth flask (placed S4 11.85)', T['push'][0]),
 (33, 'the mould spreads over the broth', Q['grow']),
 (37, 'the broth turns bright yellow', Q['broth']),
 (39, 'DIVE (a drop) -> his Fig. 2 test plate', T['drop'][0]),
 (41, 'the penicillin strip lit', Q['strip']),
 (42, 'the germ streaks swept one by one toward the strip', Q['test']),
 (46, 'his naming line lands', Q['named']),
 (48, '"penicillin" highlighted', Q['pen']),
 (49, 'PAGE TURN -> 1940 (placed S5 17.60)', T['turn'][0]),
 (50, 'stamp "1940 / OXFORD"', Q['y1940']),
 (54, 'the broth pours down into the vial', Q['concentrate']),
 (58, 'the vial glows', Q['medicine']),
 (59, 'SLIDE -> the lesson page, Fleming holding a dish (placed S6 22.00)', T['slide2'][0]),
 (62, 'the dish in his hand ringed', Q['odd']),
 (66, 'card "don\'t ignore it"', Q['ignore']),
 (69, 'the card flips to "test it"', Q['testit']),
 (71, 'CTA SLIDE (26.65-27.05) (placed S7 27.05; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
