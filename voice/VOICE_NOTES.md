# Voice notes — Mars Bluff

- Voice: `avocado_v2:vdc_3756` (tts `--voice default`), speed 135, English.
- Text: `spoken_text.txt` — 232 words, 20 sentences.
- Raw: `voice_raw135.wav`, 69.705667 s, 24 kHz mono.
- `voice.wav`: 48 kHz mono, duration used for timings 69.706 s.
- Pace: 232 / 69.706 ≈ 3.33 words/s (within 55–70 s, near the top).
- Total frames at 30 fps: 2091.
- `words.json` / `sentences.json` from `make_words.py`: 20 sentences
  re-synthesised at the same voice/speed (sum 75.447 s), scaled by 0.9239 to
  the full voice duration; words distributed proportionally to character
  length with 0.04 s gaps. Estimated timings, not real STT: sentence starts
  are reliable anchors, within-sentence word boundaries are estimates.
- Key anchors: dropped 2.177 s, cat 6.096 s, playhouse 13.082 s,
  birdcage 23.920 s, loose 26.440 s, release 32.392 s, fell 35.129 s,
  exploded 38.083 s, Luckily 41.221 s, Unluckily 44.111 s, squeezes 48.200 s,
  empty 53.035 s, chickens 58.915 s, apologised 61.394 s, final crater
  64.747 s.
