# Builds static/js/emoji-data.js: every emoji for the emoji picker, with English AND
# Japanese names, so search works in both ("cat" or "猫").
#
# Run it from the project folder:  python tools/build_emoji.py
# (Only needed again to update the list, e.g. for a newer Unicode version.)
#
# Where it comes from (downloaded each time the script runs):
#   - Unicode's official list of emoji, in picker order, with groups:  emoji-test.txt
#   - CLDR's names + keywords for each emoji, in English and Japanese (used by phones' keyboards)
import json
import os
import re

import requests

UNICODE_LIST = "https://unicode.org/Public/emoji/15.1/emoji-test.txt"
CLDR = "https://cdn.jsdelivr.net/npm/cldr-annotations{kind}-full@45.0.0/annotations{Kind}/{lang}/annotations.json"
# Newer emoji show up as empty boxes on older phones and computers, so only these:
NEWEST_VERSION = 14.0
SKIN_TONES = re.compile("[\U0001F3FB-\U0001F3FF]")  # the picker shows the default (yellow) ones only
GROUP_ICONS = {
    "Smileys & Emotion": "😀", "People & Body": "👋", "Animals & Nature": "🐶", "Food & Drink": "🍔",
    "Travel & Places": "✈️", "Activities": "⚽", "Objects": "💡", "Symbols": "🔣", "Flags": "🏁",
}
OUT = os.path.join(os.path.dirname(__file__), "..", "static", "js", "emoji-data.js")


def download(url):
    response = requests.get(url, headers={"User-Agent": "emoji-list-builder/1.0"}, timeout=30)
    response.raise_for_status()
    return response


def names(lang):
    """emoji -> {"tts": [name], "default": [keywords]}, from CLDR (single emoji + combined ones)"""
    found = {}
    for kind in ("", "-derived"):
        data = download(CLDR.format(kind=kind, Kind="Derived" if kind else "", lang=lang)).json()
        found.update(data["annotationsDerived" if kind else "annotations"]["annotations"])
    return found


def main():
    english, japanese = names("en"), names("ja")
    groups, group = [], None
    for line in download(UNICODE_LIST).text.splitlines():
        if line.startswith("# group:"):
            name = line.split(":", 1)[1].strip()
            group = None if name == "Component" else {"name": name, "icon": GROUP_ICONS[name], "lines": []}
            if group:
                groups.append(group)
            continue
        # e.g. "1F600   ; fully-qualified     # 😀 E1.0 grinning face"
        match = re.match(r"[0-9A-F ]+; fully-qualified\s+# (\S+) E(\d+\.\d+) (.+)$", line)
        if not group or not match:
            continue
        emoji, version, name = match.group(1), float(match.group(2)), match.group(3)
        if version > NEWEST_VERSION or SKIN_TONES.search(emoji):
            continue
        key = emoji.replace("️", "")  # CLDR leaves out the invisible "show as emoji" mark
        en, ja = english.get(key, {}), japanese.get(key, {})
        ja_name = (ja.get("tts") or [""])[0]
        # Search words: the keywords, minus anything already in the names (search looks there too)
        both_names = f"{name} {ja_name}".lower()
        words = [word.lower() for word in [*en.get("default", []), *ja.get("default", [])]]
        words = [word for word in dict.fromkeys(words) if word not in both_names]
        fields = [emoji, name, ja_name, " ".join(words)]
        assert not any(bad in field for field in fields for bad in ("\t", "\n", "`", "${", "\\"))
        group["lines"].append("\t".join(fields))

    with open(OUT, "w", encoding="utf-8", newline="\n") as file:
        file.write("// EVERY EMOJI, for the emoji picker. emoji.js loads this file the first time the picker\n"
                   "// opens (so it doesn't slow down the page). MADE BY tools/build_emoji.py from Unicode's\n"
                   "// emoji list and CLDR's English + Japanese names: don't edit it, run the script again.\n"
                   "// One line per emoji: the emoji, its English name, its Japanese name, and more search words.\n"
                   "const EMOJI_GROUPS = [\n")
        for group in groups:
            file.write(f"  {{ name: {json.dumps(group['name'])}, icon: {json.dumps(group['icon'], ensure_ascii=False)},"
                       f" list: `{chr(10).join(group['lines'])}` }},\n")
        file.write("];\n")
    count = sum(len(group["lines"]) for group in groups)
    print(f"{count} emoji in {len(groups)} groups -> {os.path.normpath(OUT)} ({os.path.getsize(OUT) // 1024} KB)")


if __name__ == "__main__":
    main()
