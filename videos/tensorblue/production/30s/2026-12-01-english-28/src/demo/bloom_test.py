"""Tensorblue english-28 test: a Bloom filter answering "is this key stored?" without touching disk.

Python 3 standard library only. OUR OWN implementation of the structure from Bloom (1970), as used by Google's Bigtable
(OSDI 2006: "most lookups for non-existent rows or columns do not need to touch disk") and documented by Apache Cassandra
("The data definitely does not exist in the given file, or the data probably exists").
  * m bits, all 0; each stored key sets k bits chosen by hashing (here: SHA-256 with k different salts, mod m)
  * lookup: if any of the key's k bits is 0 -> definitely not stored (skip disk); if all are 1 -> maybe (read disk)
This is not Bigtable's or Cassandra's code.

Part A (the video's small model): m = 20 bits, k = 3, three stored names; one absent name with a 0 bit; one stored name.
Part B (the measured test): 1,000 stored keys, m = 9,600 bits (1,200 bytes, ~9.6 bits per key), k = 7 (the usual
choice for ~1 % false positives); query all 1,000 stored keys and 10,000 keys that were never stored.

usage: python3 bloom_test.py <out_dir>   -> writes bloom-test.json
"""
import hashlib
import json
import math
import os
import sys


def positions(key, m, k):
    out = []
    for i in range(k):
        h = hashlib.sha256(f'{i}:{key}'.encode()).digest()
        out.append(int.from_bytes(h[:8], 'big') % m)
    return out


class Bloom:
    def __init__(self, m, k):
        self.m, self.k, self.bits = m, k, [0] * m

    def add(self, key):
        for p in positions(key, self.m, self.k):
            self.bits[p] = 1

    def maybe(self, key):
        return all(self.bits[p] for p in positions(key, self.m, self.k))


def small_model():
    m, k = 20, 3
    names = ['ana', 'ben', 'cy']
    b = Bloom(m, k)
    steps = []
    for n in names:
        steps.append({'key': n, 'bits': positions(n, m, k)})
        b.add(n)
    # first absent name (alphabetical candidates) that has a 0 bit, and the first that is a false positive (for the notes)
    absent, fp = None, None
    for cand in ['dev', 'eli', 'fay', 'gus', 'hal', 'ivy', 'jo', 'kai', 'liv', 'max', 'ned', 'oli', 'pia', 'rex', 'sam', 'tom', 'uma', 'vic', 'wes', 'zoe']:
        pos = positions(cand, m, k)
        if absent is None and not b.maybe(cand):
            absent = {'key': cand, 'bits': pos, 'zero_bits': [p for p in pos if not b.bits[p]]}
        if fp is None and b.maybe(cand):
            fp = {'key': cand, 'bits': pos}
    return {'m': m, 'k': k, 'stored': steps, 'bits_after': b.bits, 'absent_query': absent,
            'present_query': {'key': 'ana', 'bits': positions('ana', m, k), 'maybe': b.maybe('ana')},
            'example_false_positive': fp}


def measured():
    n, m, k = 1000, 9600, 7
    b = Bloom(m, k)
    stored = [f'user:{i:05d}' for i in range(n)]
    for s in stored:
        b.add(s)
    missed = sum(not b.maybe(s) for s in stored)
    absent = [f'user:{i:05d}' for i in range(50000, 60000)]          # never stored
    fp = sum(b.maybe(a) for a in absent)
    theory = (1 - math.exp(-k * n / m)) ** k
    return {'stored_keys': n, 'bits': m, 'bytes': m // 8, 'hashes': k, 'bits_set': sum(b.bits),
            'stored_found': n - missed, 'stored_missed': missed,
            'absent_queries': len(absent), 'absent_said_no': len(absent) - fp, 'absent_false_maybe': fp,
            'false_positive_rate_pct': round(100 * fp / len(absent), 2), 'theory_pct': round(100 * theory, 2)}


def main(out_dir):
    res = {'what': 'Our own Bloom filter (Bloom 1970), as used by Bigtable and Cassandra; not their code.',
           'small_model': small_model(), 'measured': measured()}
    sm = res['small_model']
    assert sm['absent_query'] and sm['present_query']['maybe'] and res['measured']['stored_missed'] == 0
    os.makedirs(out_dir, exist_ok=True)
    json.dump(res, open(os.path.join(out_dir, 'bloom-test.json'), 'w'), indent=1)
    print(json.dumps(res, indent=1))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'out')
