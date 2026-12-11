"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate B): his portrait (Russell & Sons, Wellcome) + his 1898-9 poverty map + "1 IN 3 / POOR?"; bell from 0.00 s, narration 0.05 s', 0.0),
 (5, 'headline fades', Q['headlineFade']),
 (6, 'a question mark is drawn over the map', Q['question']),
 (7, 'the map fades to grey', Q['grey']),
 (10, 'DIVE into the map, onto Limehouse (dive 4.05-4.47; placed S2 4.35)', T['dive'][0]),
 (12, 'the colours return street by street', Q['reveal']),
 (17, 'pill "street by street"', Q['streetByStreet']),
 (20, 'SLIDE -> the 1898-9 map, sheet 7 (placed S3 7.30)', T['slide'][0]),
 (22, 'a light sweep over the map', Q['coloured']),
 (25, 'camera onto the black streets; key "Lowest class"', Q['black']),
 (30, 'pan to yellow Belgravia; key "Wealthy"', Q['yellow']),
 (34, 'PUSH -> his 1891 table and chart (placed S4 12.10)', T['push'][0]),
 (36, 'camera onto "In poverty, 30.7 per cent", highlighted', Q['count']),
 (39, 'bars A, B, C & D fill', Q['poverty']),
 (42, 'three figures, one ringed; "NEARLY 1 IN 3"', Q['oneInThree']),
 (46, 'PAGE TURN -> his 1892 title (placed S5 17.30)', T['turn'][0]),
 (49, 'a light sweep over the title ("data")', Q['data']),
 (53, '"ENDOWMENT OF OLD AGE" highlighted', Q['oldAge']),
 (56, 'stamp "1908 / PENSION LAW"', Q['law']),
 (60, 'SLIDE -> the lesson page, his portrait (placed S6 22.65)', T['slide2'][0]),
 (61, 'a speech bubble with a question mark', Q['doubt']),
 (64, 'the bubble wobbles', Q['argue']),
 (67, 'tally marks drawn; "COUNT IT"', Q['countIt']),
 (70, 'CTA SLIDE (26.65-27.05) (placed S7 27.05; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
