#!/usr/bin/env python3
"""Build Valmiki Ramayana reader data from the modhare88 extract (MIT).

Usage:
  python3 -I scripts/build_valmiki.py <modhare_valmiki_extract_dir> <out_dir>
"""
import json
import os
import re
import sys

KANDS = [
    ("kanda-01-balakanda.json", "bala-kanda", "बालकाण्ड", "Bala Kanda"),
    ("kanda-02-ayodhyakanda.json", "ayodhya-kanda", "अयोध्याकाण्ड", "Ayodhya Kanda"),
    ("kanda-03-aranyakanda.json", "aranya-kanda", "अरण्यकाण्ड", "Aranya Kanda"),
    ("kanda-04-kishkindhakanda.json", "kishkindha-kanda", "किष्किन्धाकाण्ड", "Kishkindha Kanda"),
    ("kanda-05-sundarakanda.json", "sundara-kanda", "सुन्दरकाण्ड", "Sundara Kanda"),
    ("kanda-06-yuddhakanda.json", "yuddha-kanda", "युद्धकाण्ड", "Yuddha Kanda"),
    ("kanda-07-uttarakanda.json", "uttara-kanda", "उत्तरकाण्ड", "Uttara Kanda"),
]


def norm_src(src: str):
    low = src.lower()
    if low.startswith("govinda"):
        return "Govindarāja (Bhūṣaṇa)"
    if low.startswith("kataka") or low.startswith("kaṭaka"):
        return "Kataka (Amṛtakataka)"
    if low.startswith("maheśvara") or low.startswith("maheshvara"):
        return "Maheśvara Tīrtha (Tattvadīpikā)"
    if low.startswith("śivasahāya") or low.startswith("shivasahaya") or low.startswith("sivasahaya"):
        return "Śivasahāya (Śiromaṇi)"
    if low.startswith("tryambaka"):
        return "Tryambakarāyamakhi (Dharmākūtam)"
    if low.startswith("modern scholar"):
        return "Modern scholarship"
    if "morari" in low or "rambhadr" in low:
        return None
    return src


def main():
    src_dir, out_dir = sys.argv[1:3]
    os.makedirs(out_dir, exist_ok=True)
    index = []
    total = 0
    for f, slug, hi, en in KANDS:
        d = json.load(open(os.path.join(src_dir, f), encoding="utf-8"))
        sargas = []
        for sec in d["sections"]:
            title = re.sub(r"^Sarga \d+:\s*", "", sec["title"]).strip()
            verses = []
            for v in sec["verses"]:
                m = re.search(r"(\d+)\.(\d+)\.(\d+)", v["title"])
                num = int(m.group(3)) if m else v["n"]
                item = {"n": num, "x": v["deva"], "iast": v["iast"], "en": v["en"], "sp": v["spiritual"]}
                cms = [[norm_src(c["src"]), c["en"]] for c in v["commentaries"] if norm_src(c["src"])]
                if cms:
                    item["cm"] = cms
                if v.get("speaker") and "narrator" not in v["speaker"]:
                    item["who"] = v["speaker"]
                verses.append(item)
            verses.sort(key=lambda x: x["n"])
            total += len(verses)
            sargas.append({"n": sec["n"], "title": title, "summary": sec["summary"], "verses": verses})
        sargas.sort(key=lambda x: x["n"])
        summary = d.get("summary", "")
        with open(os.path.join(out_dir, slug + ".json"), "w", encoding="utf-8") as fh:
            json.dump({"slug": slug, "hi": hi, "en": en, "summary": summary, "sargas": sargas},
                      fh, ensure_ascii=False, separators=(",", ":"))
        index.append({"slug": slug, "hi": hi, "en": en, "summary": summary,
                      "sargas": [{"n": s["n"], "title": s["title"], "count": len(s["verses"])} for s in sargas]})
        print(slug, len(sargas), "sargas", sum(len(s["verses"]) for s in sargas), "verses", file=sys.stderr)
    with open(os.path.join(out_dir, "index.json"), "w", encoding="utf-8") as fh:
        json.dump(index, fh, ensure_ascii=False, separators=(",", ":"))
    print("total", total, file=sys.stderr)


if __name__ == "__main__":
    main()
