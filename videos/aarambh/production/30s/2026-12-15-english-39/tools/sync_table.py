"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate A): a glass jar of salt glowing with stored sunlight on night snow under the moon + "SUNSHINE / AT NIGHT?"; wind, shimmer + bell from 0.00 s, narration 0.05 s', 0.0),
 (10, 'MATCH CUT -> the container drawn in her 1951 patent (2.33-2.73; placed S2 2.75); camera pulls back to the drawing sheet', T['match'][0]),
 (10, '"STORAGE OF HEAT" highlighted in the title', Q['store']),
 (13, 'ring on Fig. 3; pill "GLAUBER\'S SALT"', Q['salt']),
 (14, 'SLIDE -> her 1956 portrait (3.92-4.28; placed S3 4.30)', T['slide'][0]),
 (15, 'pill "1948"', Q['year']),
 (16, 'light sweep across her portrait', Q['maria']),
 (20, 'pill "DOVER, MASSACHUSETTS"', Q['mass']),
 (24, 'SUN-RAY REVEAL -> the house in section, by day (9.15-9.63; placed S4 9.65)', T['rays'][0]),
 (24, 'sunlight on the glazed collector; the absorber glows', Q['sunlit']),
 (27, 'warm air dots start moving round the duct loop', Q['air']),
 (29, 'fans turning', Q['fans']),
 (33, 'ring on the bin of salt drums', Q['drums']),
 (35, 'pill "GLAUBER\'S SALT"', Q['glauber']),
 (38, 'her 1946 patent text in (zoom into the bin from 14.30); "Glauber\'s salt" highlighted', W[38]['start'] - 0.1),
 (39, 'the crystals melt into a warm liquid; "melting point of 90 F." highlighted', Q['melted']),
 (40, '"heating of houses" highlighted', W[40]['start'] - 0.1),
 (43, 'SUNSET in-scene (16.40-16.98; placed S6 17.00): sky to night, sun sets, moon rises, camera pulls out', T['sunset'][0]),
 (44, 'night: the family in the rooms', Q['night']),
 (46, 'the liquid crystallizes again', Q['crystallized']),
 (48, 'warm air flows from the bin into both rooms', Q['giving']),
 (51, 'rooms glow warm', Q['back']),
 (52, 'SNOW WHITE-OUT -> the south front in winter (20.00-20.48; placed S7 20.50)', T['snow'][0]),
 (53, 'winter badge 1 fills', Q['warmed']),
 (57, 'winter badge 2 fills', Q['two']),
 (60, 'winter badge 3 half-fills', Q['half']),
 (62, 'PAGE TURN -> the lesson page (23.00-23.40; placed S8 23.40); her portrait', T['turn'][0]),
 (63, 'the jar fills from the sun', Q['save']),
 (69, 'the jar glows out toward the moon', Q['scarce']),
 (70, 'CTA SLIDE (26.65-27.05) (placed S9 27.05; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
