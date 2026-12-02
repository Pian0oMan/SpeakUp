# DICTIONARY: English meanings of single words, from Wiktionary (free, no key needed).
#
# DeepL is great at translating SENTENCES, but weak at single words
# (it turned "nada" into "nothing nothing", and "que" into "because").
# A real dictionary knows every meaning of a word, its part of speech,
# and which verb a conjugated form comes from ("llamo" -> form of "llamar").
#
# Wiktionary writes its definitions in English, so this is used when the
# user wants translations in English.
import hashlib
import html
import re
from functools import lru_cache
from urllib.parse import quote, urlencode

import requests

API = "https://en.wiktionary.org/api/rest_v1/page/definition/{}"
# Wikimedia asks every app to say who it is: a name, a version, and where to find it.
# Apps that don't are slowed down or blocked.
HEADERS = {"User-Agent": "SpeakUp/1.0 (language-learning school project; https://github.com/Pian0oMan/SpeakUp)"}
LANGUAGE_CODES = {"English": "en", "Spanish": "es", "French": "fr", "German": "de",
                  "Japanese": "ja", "Chinese": "zh", "Russian": "ru"}
# "first-person singular present indicative of llamar" -> the word after " of " is the base word
FORM_OF = re.compile(r"(singular|plural|participle|gerund|infinitive|feminine|masculine|form|tense|imperative)"
                     r"[^;]*? of ([^\s,;.()]+)\s*$", re.I)


def clean(definition):
    """Definitions are bits of HTML: turn them into plain text."""
    text = re.sub(r"<[^>]+>", "", definition)
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


@lru_cache(maxsize=5000)  # remember lookups: each word is only fetched once
def fetch_entries(word, code):
    """Wiktionary's entries for a word in one language (or None)."""
    for spelling in dict.fromkeys([word, word.lower(), word.capitalize()]):  # German nouns are capitalized
        try:
            response = requests.get(API.format(quote(spelling)), headers=HEADERS, timeout=4)
        except requests.RequestException:
            return None
        if response.ok and response.json().get(code):
            return response.json()[code]
    return None


PARSE_API = "https://en.wiktionary.org/w/api.php"
SECTION_NAMES = {"English": "English", "Spanish": "Spanish", "French": "French", "German": "German",
                 "Japanese": "Japanese", "Chinese": "Chinese", "Russian": "Russian"}


@lru_cache(maxsize=5000)
def recording(word, language):
    """A REAL PERSON saying this word. Returns a link to an audio file, or None.
    1. Wiktionary / Lingua Libre: openly licensed, every language
    2. Japanese only: Jisho, then JapanesePod101 (the same sources the Yomitan
       dictionary uses; unofficial, so they could stop working one day)"""
    url = wiktionary_recording(word, language)
    if not url and language == "Japanese":
        url = jisho_recording(word) or japanesepod_recording(word)
    return url


@lru_cache(maxsize=64)  # whole pages are big, so only the last few are kept
def wiktionary_page(spelling):
    """A word's whole Wiktionary page, as HTML ("" if there's no page).
    If Wiktionary doesn't answer, this raises an error, and the failure isn't remembered."""
    response = requests.get(PARSE_API, headers=HEADERS, timeout=5, params={
        "action": "parse", "page": spelling, "prop": "text", "format": "json", "formatversion": 2})
    return response.json().get("parse", {}).get("text", "")


def wiktionary_sections(word, language):
    """The part of the word's page about ONE language (a page can have English, Spanish, ...
    sections, each starting with <h2 id="Spanish">). One section per spelling that has one:
    deck words are saved in lowercase, but German nouns are capitalized ("Hund"), so both are tried."""
    section_name = SECTION_NAMES.get(language)
    if not section_name or not word or " " in word.strip() or len(word) > 30:
        return
    word = word.strip()
    for spelling in dict.fromkeys([word, word.capitalize()]):
        page = wiktionary_page(spelling)
        section = next((part for part in page.split('<h2 id="') if part.startswith(section_name + '"')), "")
        if section:
            yield section


def wiktionary_recording(word, language):
    try:
        for section in wiktionary_sections(word, language):
            files = re.findall(r'src="(//upload\.wikimedia\.org/[^"]+\.(?:mp3|ogg|oga|opus|wav))"', section)
            if files:
                # MP3 plays in every browser (Safari doesn't play .ogg), so prefer it
                best = next((f for f in files if f.endswith(".mp3")), files[0])
                return "https:" + best
    except (requests.RequestException, ValueError):
        pass
    return None


# ---------- PHONETICS: how a word sounds (shown in the word popup) ----------
IPA = re.compile(r'<span class="IPA[^"]*">([^<]+)</span>')


def wiktionary_ipa(word, language):
    """park -> /pɑɹk/ : the word's sounds in the International Phonetic Alphabet.
    Wiktionary lists one line per accent: for English, the American one is picked
    ("General American" or "US"), otherwise the first one."""
    for section in wiktionary_sections(word, language):
        found = []  # (the line's text, its IPA)
        for line in re.findall(r"<li>(.*?)</li>", section, re.S):
            # "/.../" only: "-ɑːk" is a rhyme, not the whole word
            ipa = next((match for match in IPA.findall(line) if match.startswith("/")), None)
            if ipa:
                found.append((clean(line), html.unescape(ipa)))
        if found:
            american = next((ipa for text, ipa in found
                             if "General American" in text or re.search(r"\bUS\b", text)), None)
            return american if language == "English" and american else found[0][1]
    return None


HIRAGANA = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん" \
           "がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゔ"
ROMAJI = dict(zip(HIRAGANA, (
    "a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho "
    "ma mi mu me mo ya yu yo ra ri ru re ro wa o n "
    "ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po vu").split()))
SMALL_Y = {"ゃ": "a", "ゅ": "u", "ょ": "o"}                       # きゃ -> kya, しゃ -> sha
SMALL_VOWELS = {"ぁ": "a", "ぃ": "i", "ぅ": "u", "ぇ": "e", "ぉ": "o"}  # ファ -> fa, ティ -> ti
LONG = {"a": "ā", "i": "ī", "u": "ū", "e": "ē", "o": "ō"}           # コーヒー -> kōhī


def romaji(kana):
    """こうえん -> kouen, コーヒー -> kōhī, まっちゃ -> matcha, げんいん -> gen'in"""
    # Katakana -> hiragana (each katakana letter is 96 places after its hiragana twin)
    text = "".join(chr(ord(char) - 0x60) if "ァ" <= char <= "ヶ" else char for char in kana)
    syllables = []
    double = False  # after っ: the next sound is doubled (がっこう -> gakkou)
    for char in text:
        last = syllables[-1] if syllables else ""
        if char == "っ":
            double = True
        elif char == "ー":
            if last[-1:] in LONG:
                syllables[-1] = last[:-1] + LONG[last[-1]]
        elif char in SMALL_Y and len(last) > 1:
            stem = last[:-1]  # "ki" -> "k", "shi" -> "sh"
            syllables[-1] = stem + ("" if stem.endswith(("sh", "ch", "j")) else "y") + SMALL_Y[char]
        elif char in SMALL_VOWELS and last:
            stem = "w" if last == "u" else "y" if last == "i" else last[:-1]  # ウィ -> wi, イェ -> ye
            syllables[-1] = stem + SMALL_VOWELS[char]
        else:
            if char in SMALL_Y:  # on its own (nothing before it to join)
                sound = "y" + SMALL_Y[char]
            else:
                sound = ROMAJI.get(char) or SMALL_VOWELS.get(char) or char
            if double and sound[0] not in "aiueon":
                sound = ("t" if sound.startswith("ch") else sound[0]) + sound
            if last == "n" and sound[0] in "aiueoy":
                syllables[-1] = "n'"  # げんいん: gen'in, not ge-nin
            syllables.append(sound)
            double = False
    return "".join(syllables)


KANA_ENDING = re.compile(r"(.*[^぀-ゟ])([぀-ゟ]*)")  # 食べた -> 食 + べた


def jisho_reading(word):
    """公園 -> こうえん. Conjugated words work too: Jisho finds the dictionary form
    (食べた -> 食べる, たべる) and the ending is swapped back (たべた).
    None = Jisho doesn't know it. Network trouble raises an error (so it isn't remembered)."""
    if KANA_ONLY.match(word):
        return word
    data = requests.get("https://jisho.org/api/v1/search/words", params={"keyword": word},
                        headers=HEADERS, timeout=5).json()
    forms = [form for result in data.get("data", [])[:5] for form in result.get("japanese", [])
             if form.get("word") and form.get("reading")]
    for form in forms:
        if form["word"] == word:
            return form["reading"]
    split = KANA_ENDING.fullmatch(word)
    for form in forms if split else []:
        base = KANA_ENDING.fullmatch(form["word"])
        if base and base.group(1) == split.group(1) and form["reading"].endswith(base.group(2)):
            return form["reading"][:len(form["reading"]) - len(base.group(2))] + split.group(2)
    return None


@lru_cache(maxsize=5000)
def phonetics(word, language):
    """How a word sounds:
    phonetics("公園", "Japanese") -> {"reading": "こうえん", "romaji": "kouen"}
    phonetics("park", "English")  -> {"ipa": "/pɑɹk/"}
    {} = not found. If a dictionary site doesn't answer, this raises an error instead."""
    word = word.strip()
    if not word or len(word) > 30:
        return {}
    if language == "Japanese":
        reading = jisho_reading(word)
        return {"reading": reading, "romaji": romaji(reading)} if reading else {}
    ipa = wiktionary_ipa(word, language)
    return {"ipa": ipa} if ipa else {}


# ---------- Japanese-only audio sources ----------
KANA_ONLY = re.compile(r"^[぀-ヿー]+$")  # hiragana / katakana, nothing else
# JapanesePod101 sends this exact "audio not available" clip for words it doesn't have.
# Its fingerprint (SHA-256) lets us recognize it and skip it.
JAPANESEPOD_MISSING = "ae6398b5a27bc8c0a771df6c907ade794be15518174773c58c7c7ddd17098906"


def jisho_recording(word):
    """Jisho's search page has a hidden <audio id="audio_猫:ねこ"> for words it has audio for."""
    try:
        page = requests.get(f"https://jisho.org/search/{quote(word)}", headers=HEADERS, timeout=5).text
    except requests.RequestException:
        return None
    for term, reading, src in re.findall(r'<audio id="audio_([^":]*):([^"]*)"[^>]*>\s*<source src="([^"]+)"', page):
        if word in (term, reading):  # the exact word, not just a similar search result
            return "https:" + src if src.startswith("//") else src
    return None


def japanese_reading(word):
    """猫 -> ねこ (JapanesePod101 needs the kana reading). Kana words are their own reading."""
    try:
        return jisho_reading(word)
    except (requests.RequestException, ValueError):
        return None


def japanesepod_recording(word):
    """JapanesePod101's professional recordings, looked up by kanji + kana."""
    reading = japanese_reading(word)
    if not reading:
        return None
    url = ("https://assets.languagepod101.com/dictionary/japanese/audiomp3.php?"
           + urlencode({"kanji": word, "kana": reading}))
    try:
        response = requests.get(url, headers=HEADERS, timeout=6)
    except requests.RequestException:
        return None
    if not response.ok or hashlib.sha256(response.content).hexdigest() == JAPANESEPOD_MISSING:
        return None  # they don't have this word
    return url


def lookup(word, language, follow_base=True):
    """e.g. lookup("nada", "Spanish") ->
    {"part": "Pronoun", "meanings": ["nothing, zero, zilch"], "form_of": None, "base": None, ...}
    lookup("llamo", "Spanish") ->
    {"form_of": "first-person singular present indicative of llamar",
     "base": "llamar", "base_meanings": ["to call", "to name"], ...}"""
    code = LANGUAGE_CODES.get(language)
    if not code or not word or " " in word.strip() or len(word) > 30:
        return None
    entries = fetch_entries(word.strip(), code)
    if not entries:
        return None
    for entry in entries:
        if entry.get("partOfSpeech") == "Romanization":
            continue  # e.g. "nada" as Japanese romaji: not a real meaning
        meanings = [clean(d.get("definition", "")) for d in entry.get("definitions", [])]
        meanings = [m for m in meanings if m][:3]
        if not meanings:
            continue
        result = {"part": entry.get("partOfSpeech"), "meanings": meanings,
                  "form_of": None, "base": None, "base_meanings": []}
        # A conjugated / plural / ... form: also get the meaning of the base word
        match = FORM_OF.search(meanings[0])
        if match and follow_base:
            base = lookup(match.group(2), language, follow_base=False)
            if base:
                # Only the base word's FIRST meaning: it's the main one (later ones can be
                # rare or slang, e.g. "amigo" has a vulgar second meaning)
                result.update(form_of=meanings[0], base=match.group(2), base_meanings=base["meanings"][:1])
        return result
    return None
