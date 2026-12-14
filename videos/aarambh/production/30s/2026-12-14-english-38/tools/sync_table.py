"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate B): his oil cup in section glowing, steam puffing below, oil dripping, his portrait print + "OIL WHILE / IT RUNS"; steam + bell from 0.00 s, narration 0.05 s', 0.0),
 (6, 'OIL-DROP MATCH CUT -> the stopped engine (1.89-2.23; placed S2 2.25)', T['drip'][0]),
 (8, 'a drop lands on the crank pin; pill "STOPPED"; camera pulls back to the whole engine', Q['pullBack']),
 (9, 'STEAM-CLOUD WIPE -> his portrait (3.20-3.58; placed S3 3.60); the print develops', T['puff'][0]),
 (14, 'pill "TRAINED ENGINEER"', Q['engineer']),
 (17, 'SLIDE -> the firebox (6.74-7.06)', T['slide'][0]),
 (18, 'pill "ENGINEER"', Q['discrimination']),
 (19, 'ENGINEER struck through', Q['kept']),
 (23, 'pill "FIREMAN"', Q['fireman']),
 (24, 'an oil can comes in, dripping', Q['oiling']),
 (26, 'PAGE TURN -> his 1872 patent (11.55-11.85; placed S4 11.85)', T['turn'][0]),
 (27, '"Patented July 23, 1872." highlighted', Q['year']),
 (29, '"Improvement" highlighted', Q['improved']),
 (31, 'camera moves onto the cup in his drawing', Q['cup']),
 (32, 'DIVE into the cup -> the cut-away (14.95-15.43)', T['dive'][0]),
 (33, 'steam fills the chest and pushes the piston; "steam presses upon the piston" highlighted', Q['push']),
 (38, 'the valve lifts; "the valve rises" highlighted', Q['lift']),
 (41, 'oil flows down the tube and drips out; "allows the oil" / "to pass out" highlighted', Q['flow']),
 (43, 'steam dies away; the quote leaves', Q['noSteam']),
 (46, 'the spring pushes the piston down, the valve shuts; pill "SPRING SHUTS IT"', Q['spring']),
 (49, 'WHOOSH -> the engine running at dusk (21.09-21.43; placed S7 21.45)', T['whoosh'][0]),
 (52, 'ring on its oil cup; pill "OILED WHILE RUNNING"', Q['ran']),
 (56, 'SLIDE -> the lesson page (23.41-23.73; placed S8 23.75); his portrait', T['slide2'][0]),
 (57, 'the MANUAL / AUTO switch flips to AUTO', Q['automate']),
 (64, 'CTA SLIDE (26.65-27.05) (placed S9 27.05; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
