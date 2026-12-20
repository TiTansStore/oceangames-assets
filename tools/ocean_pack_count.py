#!/usr/bin/env python3
"""Count the unique single games inside Ocean Pack (بكج اوشن).

Input: one or more JSON files saved from Salla `products_list` (format light)
for the offline categories (ألعاب أوفلاين 365938331, بكجات أوفلاين 1314382021),
all pages. Duplicates across files are fine.

Rules:
- Only products with status "sale". Skip Ocean Pack itself and the
  "اطلب لعبتك" request product.
- A product whose description has a «الألعاب» section counts every game listed
  there (bundles, trilogies). Items under an «أونلاين فقط» heading are skipped.
- Any other product counts as one game: its English title from the name
  (between "|" and " - حساب/نسخة/بلايستيشن").
- Titles are normalised (editions, DLC, punctuation, roman numerals) and the
  ALIASES map merges known spellings, so each game is counted once.

Usage: ocean_pack_count.py page1.json [page2.json ...] [--list]
Prints JSON: {"count": N, "rounded": N//10*10, "products": P}
"""
import html
import json
import re
import sys

SKIP_IDS = {1940328167, 608048384}  # Ocean Pack, اطلب لعبتك

EDITION_WORDS = [
    "digital deluxe edition", "deluxe edition", "gold edition", "complete edition",
    "game of the year edition", "goty edition", "enhanced edition", "definitive edition",
    "devout edition", "vault edition", "director's cut", "directors cut", "remastered",
    "remaster", "intergrade", "(deluxe)", "(gold)", "(complete)", "+ dlc", "dlc",
    "special edition", "scholar of the first sin", "shadow of the erdtree",
    "phantom liberty", "أعلى نسخة",
]

ALIASES = {
    "dark souls": "dark souls 1",
    "the witcher": "the witcher 1",
    "witcher 1": "the witcher 1",
    "resident evil hd": "resident evil 1 remake",
    "resident evil": "resident evil 1 remake",
    "resident evil 0 hd": "resident evil 0",
    "resident evil 2 remake": "resident evil 2 remake",
    "resident evil 3 remake": "resident evil 3 remake",
    "resident evil 4 remake": "resident evil 4 remake",
    "call of duty black ops 1": "call of duty black ops",
    "the last of us part 1": "the last of us part 1",
    "the last of us part 2": "the last of us part 2",
    "spiderman": "marvels spiderman",
    "marvels spiderman": "marvels spiderman",
    "spiderman miles morales": "marvels spiderman miles morales",
    "miles morales": "marvels spiderman miles morales",
    "spiderman 2": "marvels spiderman 2",
    "hollow knight silksong": "silksong",
    "silksong": "silksong",
    "little nightmares 1": "little nightmares",
    "persona 3 portable": "persona 3",
    "persona 4 golden": "persona 4",
    "persona 5 royal": "persona 5",
    "final fantasy 7 rebirth": "final fantasy 7 rebirth",
    "final fantasy 7 remake": "final fantasy 7 remake",
    "beamngdrive": "beamng",
    "beamng drive": "beamng",
    "hitman world of assassination": "hitman",
    "nierautomata": "nier automata",
    "control resonant": "control resonant",
    "elden ring": "elden ring",
    "tomb raider the last revelation": "tomb raider 4 the last revelation",
    "tomb raider chronicles": "tomb raider 5 chronicles",
}

ROMAN = {"i": "1", "ii": "2", "iii": "3", "iv": "4", "v": "5", "vi": "6", "vii": "7"}


def norm(title: str) -> str:
    t = html.unescape(title).lower()
    t = re.sub(r"\(\d{4}\)", lambda m: " " + m.group(0)[1:-1] + " ", t)  # (1998) -> 1998
    for w in EDITION_WORDS:
        t = t.replace(w, " ")
    t = t.replace("’", "'").replace("&", " ")
    t = re.sub(r"[^a-z0-9δ\s]", "", t.replace("-", " ").replace(":", " "))
    words = [ROMAN.get(w, w) for w in t.split()]
    t = " ".join(words).strip()
    # "resident evil 2 1998" style classic entries keep their year; remakes are marked "remake"
    return ALIASES.get(t, t)


def games_section(desc: str):
    m = re.search(r"<summary>الألعاب[^<]*</summary><div class=\"og-acc__body\">(.*?)</div></details>", desc or "", re.S)
    if not m:
        return None
    body = m.group(1)
    out = []
    # split by headings to skip online-only groups
    parts = re.split(r"(<h[34][^>]*>.*?</h[34]>|<p[^>]*><strong>.*?</strong></p>)", body, flags=re.S)
    skip = False
    for part in parts:
        if re.match(r"<(h[34]|p)", part or ""):
            skip = "أونلاين فقط" in part
            continue
        if skip:
            continue
        for li in re.findall(r"<li>(.*?)</li>", part, re.S):
            strong = re.match(r"\s*<strong>(.*?)</strong>", li, re.S)
            name = strong.group(1) if strong else li
            name = re.sub(r"<[^>]+>", "", name).strip().rstrip(":").strip()
            if "|" in name:  # "عربي | English"
                name = name.split("|", 1)[1].strip()
            out.append(name)
    return out


def english_title(name: str):
    m = re.search(r"\|\s*(.*?)\s+-\s+(حساب|نسخة|بلايستيشن)", name)
    return m.group(1) if m else None


def main(argv):
    files = [a for a in argv if not a.startswith("--")]
    products = {}
    for f in files:
        data = json.load(open(f, encoding="utf-8"))
        for p in (data if isinstance(data, list) else data.get("data", [])):
            products[p["id"]] = p
    games = {}
    used = 0
    for pid, p in sorted(products.items()):
        if pid in SKIP_IDS or p.get("status") != "sale":
            continue
        used += 1
        listed = games_section(p.get("description"))
        titles = listed if listed else [english_title(p["name"])]
        for t in titles:
            if not t:
                print(f"WARN no title: {pid} {p['name']}", file=sys.stderr)
                continue
            key = norm(t)
            if key and re.search(r"[a-z0-9]", key):
                games.setdefault(key, t)
            else:
                print(f"WARN non-latin title skipped: {pid} {t}", file=sys.stderr)
    if "--list" in argv:
        for k in sorted(games):
            print(f"{k}\t{games[k]}", file=sys.stderr)
    n = len(games)
    print(json.dumps({"count": n, "rounded": n // 10 * 10, "products": used}))


if __name__ == "__main__":
    main(sys.argv[1:])
