"""Build src/data/chaupais.json from scripts/chaupai_source.py and the Manas data.
Run: python3 -I scripts/build_chaupais.py"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from chaupai_source import ITEMS  # noqa: E402

KANDS = ['bal-kand', 'ayodhya-kand', 'aranya-kand', 'kishkindha-kand', 'sundar-kand', 'lanka-kand', 'uttar-kand']
data = {k: json.load(open(os.path.join(ROOT, 'src/data/manas', f'{k}.json'))) for k in KANDS}
FIX = {'संहेहू': 'संदेहू'}

def norm(s):
    s = re.sub(r'[^ऀ-ॿ]', '', s)
    s = re.sub(r'[।॥०-९़]', '', s)
    return s.replace('ँ', 'ं')

def find(key):
    nk = norm(key)
    for k in KANDS:
        for g in data[k]['groups']:
            for u in g['units']:
                if norm(u['x']).startswith(nk) or nk in norm(u['x']):
                    return k, g['id'], u
    raise SystemExit('not found: ' + key)

out = []
for i, (keys, hi, en) in enumerate(ITEMS):
    lines, loc, typ = [], None, 'c'
    for key in keys:
        k, gid, u = find(key)
        loc = loc or (k, gid)
        typ = u['t']
        for ln in u['x'].split('\n'):
            ln = re.sub(r'॥\s*[०-९]+\s*(\(?\s*[क-ह]\s*\)?)?\s*॥\s*$', '॥', ln.strip())
            for a, b in FIX.items():
                ln = ln.replace(a, b)
            lines.append(ln)
    out.append({'n': i + 1, 'k': loc[0], 'kh': data[loc[0]]['hi'], 'ke': data[loc[0]]['en'], 'g': loc[1], 't': typ, 'l': lines, 'hi': hi, 'en': en})

json.dump(out, open(os.path.join(ROOT, 'src/data/chaupais.json'), 'w'), ensure_ascii=False, indent=0)
print(len(out), 'chaupais')
