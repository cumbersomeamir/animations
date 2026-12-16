"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate A): the 1952 NASA photo of a Langley computer at her Friden calculating machine + "COMPUTERS / WERE PEOPLE"; room tone + bell from 0.00 s, narration 0.05 s', 0.0),
 (5, 'PUNCHED-CARD WIPE -> the IBM 704 room, Langley 1957 (NASA photo)', T['wipe'][0]),
 (8, 'ring on the 704 console; pill "IBM 704"', Q['mach']),
 (10, 'SLIDE -> her portrait (3.57-3.93; placed S2 3.95)', T['slide'][0]),
 (10, 'light sweep across her portrait', Q['dorothy']),
 (17, 'pill "1949"', Q['year']),
 (21, 'pill "FIRST BLACK SUPERVISOR"', Q['first']),
 (24, 'PAGE TURN -> NACA drawing of the West Area Cafeteria, 1944', T['turn'][0]),
 (26, '"COLORED" + "DINING ROOM" highlighted', Q['segregated']),
 (28, '"WHITE" + "DINING ROOM" highlighted', Q['white']),
 (30, 'RISE -> computing sheet + calculating machine (12.52-12.88; placed S4 12.90)', T['rise'][0]),
 (32, 'pencil rows begin on the computing sheet', Q['research']),
 (37, 'result register rolls to 4730625 (keys 2-1-7-5 pressed from %.2f)' % (Q['calc'] - 0.9), Q['calc'] + 0.05),
 (39, 'WHIP PAN -> 1958 (16.47-16.83; placed S5 16.85): the 1944 drawing', T['whip'][0]),
 (42, 'stamp "ABOLISHED 1958"', Q['closed']),
 (45, 'the IBM 704 print slides in with her small portrait', Q['moved']),
 (48, 'ring on the 704 console', Q['electronic']),
 (50, 'DIVE into the console -> the punched card (21.25-21.65; placed S6 21.65); one column punched per character', T['dive'][0]),
 (53, 'pill "FORTRAN"; camera pulls back to the whole card', Q['fortran']),
 (56, 'PAGE DROP -> the lesson page (23.75-24.15; placed S7 24.15); her portrait', T['turn2'][0]),
 (61, 'arrow from the calculating machine to the punched card; "NEW TOOL"', Q['tool']),
 (62, 'gold ring on the new tool', Q['learn']),
 (64, 'CTA SLIDE (26.65-27.05; placed S8 27.05)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
