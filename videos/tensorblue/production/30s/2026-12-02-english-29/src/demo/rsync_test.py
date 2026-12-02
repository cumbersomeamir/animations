"""Tensorblue english-29 test: send only the changed bytes after inserting one sentence into a big file.

Python 3 standard library only. OUR OWN implementation of the algorithm in Tridgell & Mackerras, "The rsync algorithm"
(ANU technical report TR-CS-96-05, 1996; rsync.samba.org/tech_report/):
  1. the receiver splits its OLD copy into non-overlapping fixed-size blocks of S bytes;
  2. for each block it computes a weak 32-bit rolling checksum and a strong 128-bit checksum (the paper used MD4;
     MD4 is not in Python's hashlib by default, so we use MD5, also 128-bit) and sends them: 20 bytes per block;
  3. the sender slides a window of S bytes over the NEW file one byte at a time, updating the rolling checksum in O(1)
     (a(k,l), b(k,l), s = a + 2^16 b, as in the paper), and checks weak then strong matches at ANY offset;
  4. it sends "reuse block i" references for matches and literal bytes for everything else.
It is not rsync's code (real rsync could not be installed in this container) and measures only this model.

Also computed, for comparison: a naive FIXED-block compare (block i of the new file vs block i of the old file), which
has to resend every block after the insertion because they all shifted.

Setup: a deterministic ~1 MB plain-text file (seeded words); one 58-byte sentence inserted near the middle; S = 2,048.

usage: python3 rsync_test.py <out_dir>   -> writes rsync-test.json
"""
import hashlib
import json
import os
import random
import sys

M = 1 << 16
S = 2048
SEED = 20261202
SENTENCE = b'Also, please bring the blue folder to Friday\'s meeting. '


def weak(block):
    a = sum(block) % M
    b = sum((len(block) - i) * x for i, x in enumerate(block)) % M
    return a, b


def strong(block):
    return hashlib.md5(block).digest()


def make_file():
    rng = random.Random(SEED)
    words = ('the a report meeting folder budget draft review team update notes plan client invoice design launch '
             'schedule photo trip lunch call email project slide data chart quarter week Monday Friday office').split()
    out = []
    size = 0
    while size < 1_000_000:
        n = rng.randint(6, 14)
        s = ' '.join(rng.choice(words) for _ in range(n)).capitalize() + '. '
        out.append(s)
        size += len(s)
    return ''.join(out).encode()


def signatures(old):
    table = {}
    for i in range(0, len(old), S):
        blk = old[i:i + S]
        a, b = weak(blk)
        table.setdefault((a + (b << 16)), []).append((i // S, strong(blk), len(blk)))
    return table, (len(old) + S - 1) // S


def delta(new, table):
    ops, literal, i, n = [], bytearray(), 0, len(new)
    lit_bytes, refs = 0, 0
    if n >= S:
        a, b = weak(new[0:S])
    while i < n:
        if i + S <= n:
            s = a + (b << 16)
            hit = None
            if s in table:
                st = strong(new[i:i + S])
                for idx, sg, ln in table[s]:
                    if ln == S and sg == st:
                        hit = idx
                        break
            if hit is not None:
                if literal:
                    ops.append(('literal', bytes(literal))); lit_bytes += len(literal); literal = bytearray()
                ops.append(('ref', hit)); refs += 1
                i += S
                if i + S <= n:
                    a, b = weak(new[i:i + S])
                continue
            # roll the window one byte forward (the paper's recurrence)
            out_b, in_b = new[i], new[i + S] if i + S < n else None
            literal.append(out_b)
            if in_b is not None:
                a = (a - out_b + in_b) % M
                b = (b - S * out_b + a) % M
            i += 1
        else:
            literal.extend(new[i:]); i = n
    if literal:
        ops.append(('literal', bytes(literal))); lit_bytes += len(literal)
    return ops, lit_bytes, refs


def rebuild(old, ops):
    out = bytearray()
    for kind, v in ops:
        out += old[v * S:(v + 1) * S] if kind == 'ref' else v
    return bytes(out)


def main(out_dir):
    old = make_file()
    cut = old.find(b'. ', len(old) // 2) + 2                       # insert at a sentence boundary near the middle
    new = old[:cut] + SENTENCE + old[cut:]
    table, nblocks = signatures(old)
    ops, lit, refs = delta(new, table)
    assert rebuild(old, ops) == new, 'reconstruction failed'
    fixed_changed = sum(1 for k in range(0, len(new), S) if new[k:k + S] != old[k:k + S])
    fixed_bytes = sum(len(new[k:k + S]) for k in range(0, len(new), S) if new[k:k + S] != old[k:k + S])
    sig_bytes = nblocks * 20                                         # 4-byte weak + 16-byte strong per block (paper)
    ref_bytes = refs * 4
    res = {
        'what': 'Our own implementation of the 1996 rsync algorithm (weak rolling + strong 128-bit checksum, any-offset search); MD5 stands in for MD4; not rsync\'s code.',
        'block_size': S, 'old_bytes': len(old), 'new_bytes': len(new), 'inserted_bytes': len(SENTENCE), 'insert_at': cut,
        'insert_block': cut // S, 'blocks_in_old': nblocks,
        'rsync': {'literal_bytes': lit, 'reused_blocks': refs, 'reference_bytes': ref_bytes, 'signature_bytes': sig_bytes,
                  'total_bytes': lit + ref_bytes + sig_bytes, 'rebuilt_identical': True},
        'fixed_blocks': {'changed_blocks': fixed_changed, 'resent_bytes': fixed_bytes},
        'whole_file_bytes': len(new),
    }
    res['rsync']['total_pct_of_file'] = round(100 * res['rsync']['total_bytes'] / len(new), 2)
    # what the video shows: the 9 real blocks around the insertion, their real fingerprints, and which were reused
    shown = list(range(res['insert_block'] - 4, res['insert_block'] + 5))
    reused = {v for k, v in ops if k == 'ref'}
    res['shown_blocks'] = [{'index': k, 'fp': strong(old[k * S:(k + 1) * S]).hex()[:4], 'weak': '%08x' % (weak(old[k * S:(k + 1) * S])[0] + (weak(old[k * S:(k + 1) * S])[1] << 16)),
                            'reused': k in reused} for k in shown]
    # real rolling checksums of the sliding window in the NEW file, from the start of the block that holds the insertion
    st = res['insert_block'] * S
    a_, b_ = weak(new[st:st + S]); roll = []
    for k in range(24):
        roll.append('%08x' % (a_ + (b_ << 16)))
        o, i_ = new[st + k], new[st + k + S]
        a_ = (a_ - o + i_) % M; b_ = (b_ - S * o + a_) % M
        assert (a_, b_) == weak(new[st + k + 1:st + k + 1 + S]), 'rolling update mismatch'
    res['rolling_from_insert_block'] = roll
    res['fixed_blocks']['pct_of_file'] = round(100 * fixed_bytes / len(new), 1)
    os.makedirs(out_dir, exist_ok=True)
    json.dump(res, open(os.path.join(out_dir, 'rsync-test.json'), 'w'), indent=1)
    print(json.dumps(res, indent=1))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'out')
