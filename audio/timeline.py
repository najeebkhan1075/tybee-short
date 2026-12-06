# Tybee Island picture/sound timeline. DUR is the measured
# voice.wav duration; every beat is anchored to words.json (sentence-by-sentence
# estimated timings) and sentences.json (exact sentence starts).
import json
import os
import wave

FPS = 30
_HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(_HERE)
VOICE = os.path.join(ROOT, "voice", "voice.wav")


def _voice_dur():
    with wave.open(VOICE, "rb") as w:
        return w.getnframes() / w.getframerate()


DUR = _voice_dur()                       # 67.599 s (measured)
TOTAL = int(round(DUR * FPS))
fr = lambda f: f / FPS

WORDS = json.load(open(os.path.join(ROOT, "voice", "words.json"), encoding="utf-8"))


def word_start(word, occurrence=0):
    """start time of the n-th occurrence of a word in words.json"""
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["start"])


def word_end(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["end"])


# sentence starts (exact, from sentences.json) -- the reliable anchors
SENT = {0: 0.0, 1: 3.247, 2: 6.878, 3: 8.4, 4: 13.784,
        5: 15.991, 6: 21.484, 7: 24.348, 8: 28.499, 9: 30.322,
        10: 32.529, 11: 35.886, 12: 40.476, 13: 43.476, 14: 44.861,
        15: 47.232, 16: 52.342}

# ---- anchors from the narration (words.json / sentences.json) ----
# Legacy names kept so music.py / sfx.py / mix.py need no structural changes.
HOOK_END = SENT[2]                       # 6.972  hook -> setting ("Mars Bluff, South Carolina...")
SETTING_END = SENT[4]                    # 14.094 bomber appears ("Above them, a B-47 bomber...")
HOOP = SENT[4]
SLIP = 14.7                           # 24.335 warning light ("Then a warning light...")
BURST_SENT = SENT[7]                    # 36.415 "It landed in the Greggs' garden..."
BURST = 27.3                           # word "release": emergency release grabbed
NOWARN = SENT[5]                         # 26.760 Kulka crawls in
BLAST = 28.35                           # word "exploded"
WALL = 29.2                              # house wrecked / debris settling
GALLONS = SENT[7]                       # 33.224 bomb smashes through doors, falls
WAVE = 27.35                            # word "fell": falling whistle
TEA = 3.247                              # word "cat"
WAKE = SENT[13]                          # 58.545 "Their chickens did not."
SNAP = 28.35                              # impact: conventional explosives detonate
DIED2 = SENT[8]
LUCKILY = SENT[8]                       # 41.221 deadpan
UNLUCKY = SENT[9]                       # 44.111
VAT = SENT[10]                           # 47.384 explanation ("A nuclear bomb squeezes...")
HOOPS = 32.9                             # word "squeezes"
STRAIN = 32.9
BALLOON = SENT[11]                       # 51.205 "Without the core..." empty-hands analogy
POP = 36.6                             # word "empty"
AFTER = SENT[12]                         # 56.257 consequence ("All six Greggs survived...")
CENTURY = SENT[15]                       # 59.984 investigation/apology/payment
THEATRE = SENT[16]                       # 64.544 callback ("The crater is still there...")
STILL = SENT[16]
END = DUR

# music dropout: silent from the impact sentence through the deadpan start
QUAKE = BURST_SENT
DROPOUT_START = QUAKE
RETURN = LUCKILY
CRASH = SNAP
BOWL_ANALOGY = BALLOON
LAKE = THEATRE

# music sections (name, start, end) — also the mix level-automation sections.
# "action" is the 2 s build into the burst (snare roll into the dead stop);
# the burst itself is the dropout.
SECTIONS = [
    ("hook", 0.0, HOOK_END),
    ("setting", HOOK_END, SETTING_END),
    ("action", SETTING_END, QUAKE),
    ("dropout", QUAKE, RETURN),
    ("return", RETURN, BOWL_ANALOGY),
    ("bowl", BOWL_ANALOGY, AFTER),
    ("consequence", AFTER, LAKE),
    ("callback", LAKE, DUR),
]


def words(path):
    return json.load(open(path, encoding="utf-8"))
