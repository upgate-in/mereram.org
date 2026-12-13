#!/usr/bin/env python3
"""Extract verse data from a modhare88 study library (Ramcharitmanas or Valmiki Ramayana).

The libraries (MIT licensed) ship one static HTML page per verse. This script walks
kanda -> section/sarga -> verse pages and writes one compact JSON file per kanda.

Usage:
  python3 -I scripts/extract_modhare.py <library_dir> <out_dir>

Only English fields are kept (the Marathi columns are dropped) to keep data small.
"""
import html
import json
import os
import re
import sys

TAG_RE = re.compile(r"<[^>]+>")
WS_RE = re.compile(r"[ \t]+")


def clean(fragment: str) -> str:
    """HTML fragment -> plain text, keeping <br> as newlines."""
    if fragment is None:
        return ""
    s = re.sub(r"<br\s*/?>", "\n", fragment)
    s = TAG_RE.sub("", s)
    s = html.unescape(s)
    s = WS_RE.sub(" ", s)
    s = "\n".join(line.strip() for line in s.split("\n"))
    return s.strip()


def first(pattern, s, flags=re.S):
    m = re.search(pattern, s, flags)
    return m.group(1) if m else None


def en_paragraphs(block: str) -> str:
    """Return the text of <div class="lang-en">...<p>..</p></div> inside block."""
    if not block:
        return ""
    m = re.search(r'<div class="lang-en">(.*?)</div>\s*(?:<div class="lang-mr">|$)', block, re.S)
    inner = m.group(1) if m else block
    paras = re.findall(r"<p>(.*?)</p>", inner, re.S)
    return "\n\n".join(clean(p) for p in paras if clean(p))


def parse_verse(path: str) -> dict:
    s = open(path, encoding="utf-8").read()
    s = re.sub(r"<style.*?</style>", "", s, flags=re.S)
    s = re.sub(r"<script.*?</script>", "", s, flags=re.S)
    v = {}
    h1 = first(r"<h1>(.*?)</h1>", s)
    v["title"] = clean(first(r'<span class="bl-en lang-en">(.*?)</span>', h1 or "") or h1 or "")
    meta = clean(first(r'<p class="meta">(.*?)</p>', s) or "")
    v["form"] = meta.split("·")[-1].strip() if meta else ""
    sp = first(r'<span class="speaker">(.*?)</span></span>\s*(?:<span class="chandas">|</div>)', s)
    if sp:
        v["speaker"] = clean(first(r'<span class="lang-en">(.*?)</span>', sp + "</span>") or "")
    ch = first(r'<span class="chandas">(.*?)</div>', s)
    if ch:
        en = first(r'<span class="lang-en">(.*?)</span>\s*</span>', ch) or ""
        v["chandas"] = clean(en).replace("Chandas · ", "")
    v["deva"] = clean(first(r'<div class="deva verse-deva">(.*?)</div>', s) or "")
    v["iast"] = clean(first(r'<div class="verse-iast">(.*?)</div>', s) or "")
    trans = first(r'<div class="verse-trans">(.*?)</div>\s*</div>\s*\n', s)
    v["en"] = en_paragraphs(trans or "")
    # word by word (English meaning only)
    words = []
    for art in re.findall(r'<article class="word">(.*?)</article>', s, re.S):
        w = clean(first(r'<span class="deva word-deva">(.*?)</span>', art) or "")
        g = clean(first(r'<span class="word-grammar">(.*?)</span>', art) or "")
        m = clean(first(r'<p class="word-meaning lang-en">(.*?)</p>', art) or "")
        if w and m:
            words.append([w, m, g])
    v["words"] = words
    # spiritual meaning
    i = s.find("Spiritual meaning")
    if i >= 0:
        j = s.find("<h2", i)
        block = s[i:j if j > 0 else len(s)]
        v["spiritual"] = en_paragraphs(block)
    else:
        v["spiritual"] = ""
    # commentaries
    cms = []
    for src, body in re.findall(r'<div class="commentary"><div class="src">(.*?)</div>(.*?)</div></div>(?=<div class="commentary">|\s*\n)', s, re.S):
        t = en_paragraphs(body + "</div>")
        if t:
            cms.append({"src": clean(src), "en": t})
    v["commentaries"] = cms
    return v


def parse_index(path: str) -> dict:
    s = open(path, encoding="utf-8").read()
    s = re.sub(r"<style.*?</style>", "", s, flags=re.S)
    s = re.sub(r"<script.*?</script>", "", s, flags=re.S)
    h1 = first(r"<h1[^>]*>(.*?)</h1>", s) or ""
    title = clean(first(r'<span class="lang-en">(.*?)</span>', h1) or h1)
    k = s.find("</h1>")
    rest = s[k:]
    summ = first(r'<div class="lang-en">(?:<div class="trans-label">English</div>)?(.*?)</div>', rest) or ""
    paras = re.findall(r"<p>(.*?)</p>", summ, re.S) or [summ]
    summary = "\n\n".join(clean(p) for p in paras if clean(p))
    return {"title": title, "summary": summary}


def num(name: str) -> int:
    m = re.search(r"(\d+)", name)
    return int(m.group(1)) if m else 0


def main():
    lib, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    kandas = sorted(d for d in os.listdir(lib) if d.startswith("kanda-"))
    for kd in kandas:
        kpath = os.path.join(lib, kd)
        kinfo = parse_index(os.path.join(kpath, "index.html"))
        secs = sorted((d for d in os.listdir(kpath) if re.match(r"(section|sarga)-\d+", d)), key=num)
        sections = []
        total = 0
        for sd in secs:
            spath = os.path.join(kpath, sd)
            info = parse_index(os.path.join(spath, "index.html"))
            files = sorted((f for f in os.listdir(spath) if f.startswith("verse-")), key=num)
            verses = []
            for f in files:
                v = parse_verse(os.path.join(spath, f))
                v["n"] = num(f)
                verses.append(v)
            total += len(verses)
            sections.append({"dir": sd, "n": num(sd), **info, "verses": verses})
        with open(os.path.join(out, kd + ".json"), "w", encoding="utf-8") as fh:
            json.dump({"dir": kd, **kinfo, "sections": sections}, fh, ensure_ascii=False)
        print(kd, len(sections), "sections", total, "verses", file=sys.stderr)


if __name__ == "__main__":
    main()
