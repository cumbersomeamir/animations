"""Tensorblue english-30 test: a shop search that still finds "chocolate" when you type "choclate".

Runs the REAL PostgreSQL pg_trgm extension (PostgreSQL 16 from the container's Ubuntu packages) on a throwaway local
cluster: initdb as the `postgres` user, Unix socket only (no TCP listener), deleted afterwards.
  * catalogue: 205 common single-word grocery products (our own list, no brands)
  * queries:   deterministic typos (5 per product): drop a letter, swap two neighbours, double a letter,
               replace a letter with a keyboard neighbour, add a letter (seeded)
  * plain search:   name ILIKE '%query%'                       (what a basic LIKE search box does)
  * trigram search: name % query  ORDER BY similarity(name, query) DESC LIMIT 1   (pg_trgm, default threshold 0.3)
Also records show_trgm() and similarity() for the worked example 'choclate' vs 'chocolate', and checks the documented
example: show_trgm('cat') = {"  c"," ca","at ","cat"}.

usage: python3 trgm_test.py <out_dir>   -> writes trgm-test.json   (needs root to run the postgres user's tools)
"""
import json
import os
import random
import shutil
import subprocess
import sys

PGBIN = '/usr/lib/postgresql/16/bin'
DATA = '/var/lib/postgresql/tb30-trgm-test'
SOCK = DATA + '-sock'
PORT = '54330'
SEED = 20261203

CATALOGUE = """apples apricots artichokes asparagus avocado bacon bagels baguette bananas barley basil beans beef beetroot
biscuits blackberries blueberries bread brie broccoli brownies butter buttermilk cabbage cake camembert candles cantaloupe
carrots cashews cauliflower celery cereal cheddar cherries chicken chickpeas chillies chives chocolate chorizo cinnamon
clementines cocoa coconut cod coffee cookies coriander courgette couscous crackers cranberries cream croissants cucumber
cumin cupcakes custard dates dill doughnuts duck dumplings eggs eggplant espresso fennel feta figs flour garlic gherkins
ginger gnocchi granola grapefruit grapes gravy haddock halloumi ham hazelnuts herbs honey houmous icecream jam jelly kale
ketchup kiwi lamb lasagne leeks lemonade lemons lentils lettuce limes lobster macaroni mackerel mango margarine marmalade
mayonnaise melon milk mince mint mozzarella muesli muffins mushrooms mussels mustard nectarines noodles nutmeg oats olives
onions oranges oregano oysters pancakes paprika parmesan parsley parsnips pasta pastry peaches peanuts pears peas pecans
pepper pesto pickles pineapple pistachios pizza plums popcorn pork porridge potatoes prawns pretzels prunes pumpkin quiche
quinoa radishes raisins raspberries ravioli rhubarb rice risotto rocket rosemary salami salmon salsa sardines sausages
scones shallots shortbread smoothie soup spaghetti spinach sprouts squash steak stock strawberries sugar sultanas sweetcorn
syrup tahini tangerines tea thyme toffee tofu tomatoes tortillas trout tuna turkey turmeric vanilla venison vinegar waffles
walnuts watercress watermelon yoghurt""".split()

KEYS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']


def neighbours(c):
    for r, row in enumerate(KEYS):
        if c in row:
            i = row.index(c)
            out = [row[j] for j in (i - 1, i + 1) if 0 <= j < len(row)]
            for rr in (r - 1, r + 1):
                if 0 <= rr < len(KEYS) and i < len(KEYS[rr]):
                    out.append(KEYS[rr][i])
            return out
    return [c]


def typos(word, rng):
    """five different single-edit typos of a word (interior positions, so the first letter is kept)"""
    out, kinds = [], ['drop', 'swap', 'double', 'neighbour', 'insert']
    for kind in kinds:
        for _ in range(50):
            i = rng.randrange(1, len(word) - 1) if len(word) > 3 else 1
            if kind == 'drop': t = word[:i] + word[i + 1:]
            elif kind == 'swap': t = word[:i] + word[i + 1] + word[i] + word[i + 2:] if i + 1 < len(word) else word
            elif kind == 'double': t = word[:i] + word[i] + word[i:]
            elif kind == 'neighbour': t = word[:i] + rng.choice(neighbours(word[i])) + word[i + 1:]
            else: t = word[:i] + rng.choice('abcdefghijklmnopqrstuvwxyz') + word[i:]
            if t != word and t not in CATALOGUE:
                out.append((kind, t)); break
    return out


def run(*cmd, **kw):
    return subprocess.run(['runuser', '-u', 'postgres', '--', *cmd], check=True, capture_output=True, text=True, **kw)


def psql(sql):
    r = run(f'{PGBIN}/psql', '-h', SOCK, '-p', PORT, '-d', 'shop', '-At', '-F', '\t', '-v', 'ON_ERROR_STOP=1', '-c', sql)
    return [line.split('\t') for line in r.stdout.strip().splitlines()]


def main(out_dir):
    for p in (DATA, SOCK):
        if os.path.exists(p): shutil.rmtree(p)
    os.makedirs(SOCK); shutil.chown(SOCK, 'postgres', 'postgres')
    run(f'{PGBIN}/initdb', '-D', DATA, '-A', 'trust', '--no-instructions', '-E', 'UTF8', '--locale=C')
    run(f'{PGBIN}/pg_ctl', '-D', DATA, '-l', DATA + '/server.log', '-w', '-o', f"-c listen_addresses='' -k {SOCK} -p {PORT}", 'start')
    try:
        run(f'{PGBIN}/createdb', '-h', SOCK, '-p', PORT, 'shop')
        psql('CREATE EXTENSION pg_trgm; CREATE TABLE products (name text); ')
        psql("INSERT INTO products(name) VALUES " + ','.join(f"('{w}')" for w in CATALOGUE) + ';')
        psql('CREATE INDEX products_trgm ON products USING GIN (name gin_trgm_ops);')
        version = psql('SHOW server_version;')[0][0]
        ext = psql("SELECT extversion FROM pg_extension WHERE extname='pg_trgm';")[0][0]
        threshold = psql("SELECT similarity('a','a'); SHOW pg_trgm.similarity_threshold;")[-1][0]   # load the module so its setting exists in this session
        cat_doc = psql("SELECT show_trgm('cat');")[0][0]
        rng = random.Random(SEED)
        qs = [(w, k, t) for w in CATALOGUE for k, t in typos(w, rng)]
        vals = ','.join(f"({i},'{t}','{w}','{k}')" for i, (w, k, t) in enumerate(qs))
        rows = psql(f"""
          WITH q(id, typed, want, kind) AS (VALUES {vals})
          SELECT q.id, q.kind,
                 EXISTS (SELECT 1 FROM products p WHERE p.name ILIKE '%' || q.typed || '%' AND p.name = q.want) AS plain_found,
                 (SELECT p.name FROM products p WHERE p.name % q.typed ORDER BY similarity(p.name, q.typed) DESC, p.name LIMIT 1) = q.want AS trgm_top1,
                 (SELECT count(*) FROM products p WHERE p.name ILIKE '%' || q.typed || '%') AS plain_hits,
                 q.typed, q.want,
                 coalesce((SELECT p.name || ':' || round(similarity(p.name, q.typed)::numeric, 2) FROM products p WHERE p.name % q.typed
                           ORDER BY similarity(p.name, q.typed) DESC, p.name LIMIT 1), '-') AS top
          FROM q ORDER BY q.id;""")
        n = len(rows)
        plain = sum(r[2] == 't' for r in rows)
        trgm = sum(r[3] == 't' for r in rows)
        by_kind = {}
        for r in rows:
            d = by_kind.setdefault(r[1], {'n': 0, 'plain': 0, 'trgm': 0})
            d['n'] += 1; d['plain'] += r[2] == 't'; d['trgm'] += r[3] == 't'
        samples = {}
        for r in rows:                                                 # first success and first miss of each typo kind
            key = (r[1], 'found' if r[3] == 't' else 'missed')
            if key not in samples: samples[key] = {'kind': r[1], 'typed': r[5], 'want': r[6], 'top': r[7], 'found': r[3] == 't'}
        ex = psql("""SELECT show_trgm('choclate'), show_trgm('chocolate'), similarity('chocolate','choclate'),
                            (SELECT count(*) FROM products WHERE name ILIKE '%choclate%'),
                            (SELECT string_agg(name || ':' || round(similarity(name,'choclate')::numeric, 3), ', ' ORDER BY similarity(name,'choclate') DESC)
                               FROM (SELECT name FROM products WHERE name % 'choclate' ORDER BY similarity(name,'choclate') DESC LIMIT 4) s);""")[0]
        plan = '\n'.join(r[0] for r in psql("SET enable_seqscan = off; EXPLAIN SELECT name FROM products WHERE name % 'choclate';"))
    finally:
        run(f'{PGBIN}/pg_ctl', '-D', DATA, '-m', 'fast', 'stop')
        for p in (DATA, SOCK):
            shutil.rmtree(p, ignore_errors=True)
    parse = lambda s: [x.strip('"') for x in s.strip('{}').split(',')]
    res = {
        'what': 'Real PostgreSQL pg_trgm on a throwaway local cluster; our own 205-word catalogue and seeded single-edit typos.',
        'postgres_version': version, 'pg_trgm_version': ext, 'similarity_threshold': threshold, 'seed': SEED,
        'doc_check_show_trgm_cat': cat_doc,
        'catalogue_size': len(CATALOGUE), 'queries': n,
        'plain_ilike_found': plain, 'plain_ilike_found_pct': round(100 * plain / n, 1),
        'trigram_top1_found': trgm, 'trigram_top1_found_pct': round(100 * trgm / n, 1),
        'by_kind': by_kind,
        'example': {'typed': 'choclate', 'want': 'chocolate', 'trigrams_typed': parse(ex[0]), 'trigrams_want': parse(ex[1]),
                    'similarity': float(ex[2]), 'plain_hits': int(ex[3]), 'top_matches': ex[4]},
        'gin_index_plan': plan,
        'samples': list(samples.values()),
    }
    assert res['similarity_threshold'] == '0.3', res['similarity_threshold']
    assert res['doc_check_show_trgm_cat'] == '{"  c"," ca","at ",cat}', res['doc_check_show_trgm_cat']
    os.makedirs(out_dir, exist_ok=True)
    json.dump(res, open(os.path.join(out_dir, 'trgm-test.json'), 'w'), indent=1)
    print(json.dumps(res, indent=1))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'out')
