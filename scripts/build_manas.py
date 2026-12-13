#!/usr/bin/env python3
"""Build the Shri Ramcharitmanas reader data.

Base text  : Gita Press recension as transcribed by the IIT Kanpur Ramcharitmanas
             project, via bhavykhatri/DharmicData (ODbL).
Explanations: English translation, word meanings, spiritual meaning and commentary
             notes from modhare88/ramcharitmanas (MIT), extracted with
             extract_modhare.py.

The two sources are aligned line by line with a fuzzy, order-preserving match.

Usage:
  python3 -I scripts/build_manas.py <dharmic_ramcharitmanas_dir> <modhare_extract_dir> <out_dir>
"""
import difflib
import json
import os
import re
import sys

KANDS = [
    ("1_बाल_काण्ड_data.json", "kanda-01-balkand.json", "bal-kand", "बालकाण्ड", "Bal Kand"),
    ("2_अयोध्या_काण्ड_data.json", "kanda-02-ayodhyakand.json", "ayodhya-kand", "अयोध्याकाण्ड", "Ayodhya Kand"),
    ("3_अरण्य_काण्ड_data.json", "kanda-03-aranyakand.json", "aranya-kand", "अरण्यकाण्ड", "Aranya Kand"),
    ("4_किष्किन्धा_काण्ड_data.json", "kanda-04-kishkindhakand.json", "kishkindha-kand", "किष्किन्धाकाण्ड", "Kishkindha Kand"),
    ("5_सुंदर_काण्ड_data.json", "kanda-05-sundarkand.json", "sundar-kand", "सुन्दरकाण्ड", "Sundar Kand"),
    ("6_लंका_काण्ड_data.json", "kanda-06-lankakand.json", "lanka-kand", "लंकाकाण्ड", "Lanka Kand"),
    ("7_उत्तर_काण्ड_data.json", "kanda-07-uttarkand.json", "uttar-kand", "उत्तरकाण्ड", "Uttar Kand"),
]

DEV_DIGITS = str.maketrans("0123456789", "०१२३४५६७८९")
NUM_MARK = re.compile(r"[।॥]{1,2}\s*([0-9]+)\s*(\(?\s*[क-ह]\s*\)?)?\s*[।॥]{1,2}")


def mark_no(m):
    """Normalised number from a NUM_MARK match: '57', '57(क)'."""
    n = m.group(1)
    if m.group(2):
        n += "(" + re.sub(r"[()\s]", "", m.group(2)) + ")"
    return n


# Known typos in the source transcription, corrected against the printed Gita Press text.
ERRATA = {'संहेहू': 'संदेहू'}


def fix_errata(text):
    for a, b in ERRATA.items():
        text = text.replace(a, b)
    return text


def norm(s: str) -> str:
    """Normalise Devanagari text for fuzzy comparison across transcriptions."""
    s = re.sub(r"[ङञणनम]्(?=[क-ह])", "ं", s)  # nasal conjunct -> anusvara
    s = s.replace("ँ", "ं").replace("़", "")
    s = s.replace("व", "ब").replace("श", "स").replace("ष", "स").replace("ऋ", "रि")
    s = re.sub(r"[^ऀ-ॣॱ-ॿ]", "", s)  # keep letters/signs only
    s = s.replace("्", "")
    return s


def sim(a: str, b: str) -> float:
    if not a or not b:
        return 0.0
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    if sm.real_quick_ratio() < 0.4:
        return 0.0
    return sm.ratio()


def norm_src(src: str):
    """Canonical commentary label; None for notes attributed to living teachers."""
    low = src.lower()
    if "morari" in low or "bapu" in low or "rambhadr" in low:
        return None
    if low.startswith("mānas pīyūṣa") or low.startswith("manas piyusa"):
        return "Mānas Pīyūṣa"
    if low.startswith("gītā press") or low.startswith("gita press"):
        return "Gītā Press ṭīkā"
    if low.startswith("kathā tradition") or low.startswith("katha tradition"):
        return "Kathā tradition"
    return src


def split_long(line: str):
    """Split a one-line chhand (4 caranas) into its danda-terminated lines."""
    if len(line) > 80 and len(re.findall(r"[।॥]", line)) >= 3:
        parts = [p.strip() for p in re.findall(r"[^।॥]+[।॥]+", line)]
        return [p for p in parts if len(norm(p)) > 3] or [line]
    return [line]


def lines_of(text: str):
    return [l.strip() for l in text.split("\n") if l.strip()]


def split_numbered(text: str):
    """Split a dohā / ślōka / chhand block into units ending with ।।N।। markers."""
    units, cur = [], []
    for line in lines_of(text):
        cur.append(line)
        m = NUM_MARK.search(line)
        if m:
            units.append((cur, mark_no(m)))
            cur = []
    if cur:
        units.append((cur, None))
    return units


def pretty(line: str) -> str:
    """Display form: '।।' -> '॥', numbers in Devanagari digits."""
    def rep(m):
        n = mark_no(m)
        n = re.sub(r"\((.)\)", r" (\1)", n)
        return "॥" + n.translate(DEV_DIGITS) + "॥"
    line = NUM_MARK.sub(rep, line)
    line = line.replace("।।", "॥")
    return line


def flatten_units(blocks):
    units = []
    for b in blocks:
        typ, text = b["type"], b["content"]
        if typ == "चौपाई":
            for line in lines_of(text):
                units.append({"t": "c", "lines": [line]})
        elif typ == "छंद":
            ls = lines_of(text)
            step = 4 if len(ls) % 4 == 0 else len(ls)
            for i in range(0, len(ls), step):
                units.append({"t": "ch", "lines": ls[i:i + step]})
        elif typ == "श्लोक":
            for ls, no in split_numbered(text):
                units.append({"t": "sh", "lines": ls, "no": no})
        else:  # दोहा/सोरठा
            for ls, no in split_numbered(text):
                units.append({"t": "d", "lines": ls, "no": no})
    return units


def dharmic_groups(blocks):
    """Group units Gita Press style: chaupais (+chhand) closed by numbered doha N."""
    units = flatten_units(blocks)
    first_c = next(i for i, u in enumerate(units) if u["t"] == "c")
    last_no = 0
    for i, u in enumerate(units):
        if u["t"] == "d" and u.get("no"):
            last_no = int(re.match(r"\d+", u["no"]).group(0))
        elif (u["t"] == "d" and not u.get("no") and i > first_c and units[i - 1]["t"] == "c"
              and i + 1 < len(units) and units[i + 1]["t"] == "c"):
            u["no"] = str(last_no + 1)
            u["inferred"] = True
            last_no += 1
            print(f"  inferred doha number {u['no']} for: {u['lines'][0][:40]}", file=sys.stderr)
    groups = []
    if first_c > 0:
        groups.append({"id": "mangalacharan", "units": units[:first_c]})
    cur = None
    for u in units[first_c:]:
        if u["t"] == "d" and u.get("no"):
            base = re.match(r"\d+", u["no"]).group(0)
            if cur is None:
                cur = {"id": None, "units": []}
            if cur["id"] is not None and cur["id"] != base:
                groups.append(cur)
                cur = {"id": None, "units": []}
            cur["units"].append(u)
            cur["id"] = base
        else:
            if cur is not None and cur["id"] is not None:
                groups.append(cur)
                cur = None
            if cur is None:
                cur = {"id": None, "units": []}
            cur["units"].append(u)
    if cur and cur["units"]:
        if cur["id"] is None:
            cur["id"] = "samapan"
        groups.append(cur)
    return groups


SUPPLEMENT = {}


def main():
    global SUPPLEMENT
    dharmic_dir, modhare_dir, out_dir = sys.argv[1:4]
    sup = os.path.join(os.path.dirname(os.path.abspath(__file__)), "manas_supplement.json")
    SUPPLEMENT = {k: v for k, v in json.load(open(sup, encoding="utf-8")).items() if not k.startswith("_")}
    os.makedirs(out_dir, exist_ok=True)
    index = []
    for dfile, mfile, slug, hi, en in KANDS:
        blocks = json.load(open(os.path.join(dharmic_dir, dfile), encoding="utf-8"))
        blocks = blocks + SUPPLEMENT.get(dfile, [])
        mod = json.load(open(os.path.join(modhare_dir, mfile), encoding="utf-8"))
        groups = dharmic_groups(blocks)

        # flatten modhare verses -> lines
        mverses = []
        for sec in mod["sections"]:
            for v in sec["verses"]:
                v["_sec"] = sec["n"]
                mverses.append(v)
        mlines = []  # (norm, verse_idx)
        for vi, v in enumerate(mverses):
            for l in v["deva"].split("\n"):
                if l.strip():
                    for piece in split_long(l.strip()):
                        mlines.append((norm(piece), vi))

        # flatten dharmic units -> lines
        dl = []  # (norm, (gi, ui))
        for gi, g in enumerate(groups):
            for ui, u in enumerate(g["units"]):
                for l in u["lines"]:
                    dl.append((norm(l), (gi, ui)))

        # greedy order-preserving alignment with re-sync
        j = 0
        misses = 0
        matched = 0
        unit_map = {}  # (gi,ui) -> list of verse idx
        for nl, key in dl:
            best, bk = 0.0, -1
            for k in range(j, min(j + 14, len(mlines))):
                s = sim(nl, mlines[k][0])
                if s > best:
                    best, bk = s, k
            if best < 0.6 and misses >= 2:
                for k in range(j, min(j + 600, len(mlines))):
                    s = sim(nl, mlines[k][0])
                    if s > best and s >= 0.78:
                        best, bk = s, k
                        break
            if best >= 0.6 and bk >= 0:
                vi = mlines[bk][1]
                lst = unit_map.setdefault(key, [])
                if vi not in lst:
                    lst.append(vi)
                j = bk + 1
                misses = 0
                matched += 1
            else:
                misses += 1

        # assign each modhare verse to the LAST dharmic unit that maps to it
        owner = {}
        for key in sorted(unit_map):
            for vi in unit_map[key]:
                owner[vi] = key
        per_unit = {}
        for vi, key in owner.items():
            per_unit.setdefault(key, []).append(vi)

        # section headings (prasang) -> first group containing that section's verses
        sec_first_group = {}
        for vi, key in owner.items():
            sn = mverses[vi]["_sec"]
            gi = key[0]
            if sn not in sec_first_group or gi < sec_first_group[sn]:
                sec_first_group[sn] = gi
        sections = []
        for sec in mod["sections"]:
            if sec["n"] in sec_first_group:
                t = re.sub(r"^Section \d+:\s*", "", sec["title"])
                sections.append({"g": sec_first_group[sec["n"]], "title": t, "summary": sec["summary"]})
        sections.sort(key=lambda s: s["g"])

        out_groups = []
        unmatched_units = 0
        total_units = 0
        for gi, g in enumerate(groups):
            cno = 0
            units = []
            for ui, u in enumerate(g["units"]):
                total_units += 1
                lines = [pretty(l) for l in u["lines"]]
                item = {"t": u["t"], "x": "\n".join(lines)}
                if u["t"] == "c":
                    cno += 1
                    if cno % 2 == 0:
                        item["x"] = item["x"].rstrip("॥").rstrip() + "॥" + str(cno // 2).translate(DEV_DIGITS) + "॥"
                if u.get("no"):
                    item["no"] = u["no"]
                vis = sorted(per_unit.get((gi, ui), []))
                if not unit_map.get((gi, ui)):
                    unmatched_units += 1
                tr = []
                for vi in vis:
                    v = mverses[vi]
                    if u["t"] == "d" and "Soraṭhā" in v.get("form", "") + v.get("title", ""):
                        item["t"] = "s"
                    if u["t"] == "ch" and v.get("chandas"):
                        item["ch"] = v["chandas"]
                    tr.append({
                        "iast": v["iast"],
                        "en": v["en"],
                        "sp": v["spiritual"],
                        "cm": [[norm_src(c["src"]), c["en"]] for c in v["commentaries"] if norm_src(c["src"])],
                        "w": [[w[0], w[1]] for w in v["words"]],
                        "who": v.get("speaker", ""),
                    })
                if tr:
                    item["tr"] = tr
                units.append(item)
            gid = g["id"]
            out_groups.append({"id": gid, "units": units})

        # labels for navigation: first line of each group
        meta_groups = []
        for g in out_groups:
            first = next((u["x"].split("\n")[0] for u in g["units"] if u["t"] in ("c", "d", "s", "ch", "sh")), "")
            meta_groups.append({"id": g["id"], "first": first})

        for g in out_groups:
            for u in g["units"]:
                u["x"] = fix_errata(u["x"])
        data = {
            "slug": slug, "hi": hi, "en": en, "summary": mod.get("summary", ""),
            "sections": sections, "groups": out_groups,
        }
        with open(os.path.join(out_dir, slug + ".json"), "w", encoding="utf-8") as fh:
            json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
        index.append({"slug": slug, "hi": hi, "en": en, "summary": mod.get("summary", ""),
                      "groups": meta_groups, "sections": [{"g": s["g"], "title": s["title"]} for s in sections]})
        ids = [g["id"] for g in out_groups]
        nums = [int(i) for i in ids if i.isdigit()]
        gaps = [n for n in range(1, max(nums) + 1) if n not in nums]
        if gaps:
            print(f"  !! {slug}: missing doha groups {gaps[:20]}", file=sys.stderr)
        print(f"{slug}: groups={len(out_groups)} first={ids[:3]} last={ids[-3:]} lines={len(dl)} matched={matched} "
              f"({matched*100//max(1,len(dl))}%) unmatched_units={unmatched_units}/{total_units} "
              f"modhare_verses_used={len(owner)}/{len(mverses)}", file=sys.stderr)
    with open(os.path.join(out_dir, "index.json"), "w", encoding="utf-8") as fh:
        json.dump(index, fh, ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    main()
