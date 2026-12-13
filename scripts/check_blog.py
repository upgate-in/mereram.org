#!/usr/bin/env python3
"""Check the blog: every slug in both languages, sane length, and every quoted
Manas/Chalisa verse line actually present in the source text.

Usage: python3 -I scripts/check_blog.py
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BLOG = os.path.join(ROOT, "src", "content", "blog")
MANAS = os.path.join(ROOT, "src", "data", "manas")
CHALISA = os.path.join(ROOT, "src", "data", "hanuman-chalisa.ts")
# verses quoted from other texts (Gita, Vinay Patrika, stotras …) — checked by hand
ALLOW = os.path.join(ROOT, "scripts", "blog_quote_allowlist.txt")


def norm(s):
    return re.sub(r"[\s।॥,;:!?\"'“”‘’()\-–—.०-९0-9|]+", "", s)


def load_sources():
    texts = []
    for f in sorted(os.listdir(MANAS)):
        if f == "index.json":
            continue
        with open(os.path.join(MANAS, f), encoding="utf-8") as fh:
            d = json.load(fh)
        for g in d["groups"]:
            for u in g["units"]:
                texts.append(norm(u["x"]))
    with open(CHALISA, encoding="utf-8") as fh:
        texts.append(norm(fh.read()))
    if os.path.exists(ALLOW):
        with open(ALLOW, encoding="utf-8") as fh:
            texts.extend(norm(l) for l in fh if l.strip() and not l.startswith("#"))
    return "\n".join(texts)


def front(md):
    m = re.match(r"---\n(.*?)\n---\n(.*)", md, re.S)
    if not m:
        return {}, md
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip().strip('"')
    return meta, m.group(2)


def verse_lines(meta, body):
    out = []
    if meta.get("chaupai"):
        out.append(meta["chaupai"])
    for line in body.splitlines():
        s = line.strip()
        if s.startswith(">"):
            s = s.lstrip("> ").strip()
            if re.search(r"[ऀ-ॿ]", s):
                out.append(s)
    # inline quotes "…॥"
    for q in re.findall(r"[\"“]([ऀ-ॿ][^\"”]*?॥)[\"”]", body):
        out.append(q)
    return out


def main():
    src = load_sources()
    langs = {}
    problems = 0
    for lang in ("hi", "en"):
        d = os.path.join(BLOG, lang)
        for f in sorted(os.listdir(d)) if os.path.isdir(d) else []:
            if not f.endswith(".md"):
                continue
            with open(os.path.join(d, f), encoding="utf-8") as fh:
                meta, body = front(fh.read())
            slug = meta.get("slug", "")
            langs.setdefault(slug, set()).add(lang)
            if f[:-3] != slug:
                print(f"[{lang}] {f}: slug '{slug}' does not match the file name"); problems += 1
            if meta.get("lang") != lang:
                print(f"[{lang}] {f}: lang is '{meta.get('lang')}'"); problems += 1
            words = len(body.split())
            if words < 380:
                print(f"[{lang}] {f}: only {words} words"); problems += 1
            if len(meta.get("description", "")) > 200:
                print(f"[{lang}] {f}: description is {len(meta['description'])} chars")
            for v in verse_lines(meta, body):
                for part in re.split(r"(?<=॥)\s*", v):
                    n = norm(part)
                    if len(n) >= 8 and n not in src:
                        # try each half-line on its own
                        halves = [norm(h) for h in re.split(r"।", part) if len(norm(h)) >= 8]
                        if not halves or any(h not in src for h in halves):
                            print(f"[{lang}] {f}: quote not found in source: {part.strip()}"); problems += 1
    for slug, ls in sorted(langs.items()):
        if ls != {"hi", "en"}:
            print(f"{slug}: only in {sorted(ls)}"); problems += 1
    print(f"{len(langs)} slugs checked, {problems} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
