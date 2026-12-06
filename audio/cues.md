# Tybee Island - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 2,852,362 samples = 59.424 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.5 LU, max momentary -7.2 LUFS, max short-term -12.0 LUFS
- Stems: voice -13.5 LUFS, music -24.6 LUFS, sfx -30.4 LUFS (voice gain +6.95 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 4.89 dB, active (>0.1 dB) on 17.59 % of samples, >0.5 dB on 9.73 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.1 LUFS
  Loudness range:
    LRA:         2.6 LU
    Threshold: -34.1 LUFS
    LRA low:   -15.5 LUFS
    LRA high:  -13.0 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-6.88 | -12.2 | -21.7 | -41.4 | -21.7 | 9.4 | 13.8 | 5.0 |
| setting | 6.88-13.78 | -13.4 | -23.9 | -30.5 | -23.0 | 9.6 | 9.6 | 5.2 |
| action | 13.78-24.35 | -13.3 | -23.6 | -37.0 | -23.5 | 10.2 | 13.0 | 7.9 |
| burst (dropout) | 24.35-28.50 | -13.4 | -46.2 | -26.1 | -26.1 | 12.6 | 14.5 | 4.4 |
| return | 28.50-35.89 | -14.0 | -26.0 | -29.1 | -24.8 | 10.8 | 9.7 | 6.4 |
| bowl | 35.89-40.48 | -14.3 | -25.8 | -28.8 | -24.8 | 10.5 | 10.2 | 5.4 |
| consequence | 40.48-52.34 | -14.4 | -24.9 | -38.4 | -24.7 | 10.3 | 10.2 | 5.6 |
| callback | 52.34-59.42 | -15.3 | -26.3 | -40.8 | -26.1 | 10.9 | 11.5 | 7.3 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -11.4, setting -9.4, action -7.5, return -9.2, bowl -10.3, consequence -9.4, callback -12.0, dropout -7.5.

Rides (music only, dB): 5.90-6.50 s -3.0, 23.70-24.30 s -4.0, 58.20-59.10 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 6.90 | 207 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.5 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | South Carolina farm air: breeze, birds, distant chickens (hook-bomber) | -29 | -29.0 | -42.5 | +0.00 |
| 2 | 3.247 | 97.4 | cat_bell | even the cat survived: one soft little bell clink | -16 | -22.0 | -35.5 | +0.20 |
| 3 | 6.878 | 206.3 | family_murmur | Gregg family at home: soft murmur of voices in the garden | -10 | -16.0 | -29.6 | +0.00 |
| 4 | 14.700 | 441.0 | warning_clank | warning light: bomb harness loose, metal clank in the bay | -7 | -13.0 | -26.5 | +0.00 |
| 5 | 24.348 | 730.4 | amb_blast (bed, integrated) | explosion rumble bed through impact and wreckage (impact-deadpan) | -18 | -18.0 | -31.5 | +0.00 |
| 6 | 24.348 | 730.4 | doors_smash | bomb smashes through the bomb-bay doors: tearing rush | -5 | -11.0 | -24.5 | +0.00 |
| 7 | 27.300 | 819.0 | release_clank | emergency release grabbed: heavy metal clank + rattle | -3 | -9.0 | -22.5 | +0.00 |
| 8 | 27.350 | 820.5 | fall_whistle | the bomb falls fifteen thousand feet: descending whoosh | -6 | -12.0 | -25.5 | +0.00 |
| 9 | 28.350 | 850.5 | exploded_hit | conventional explosives detonate: clang + debris thud | -6 | -12.0 | -25.5 | +0.00 |
| 10 | 28.350 | 850.5 | impact_boom | IMPACT: conventional explosives detonate in the garden — deep boom, then quiet | -4 | -10.0 | -23.5 | +0.00 |
| 11 | 28.499 | 855.0 | amb_farm2 (bed, integrated) | quiet farm returns: faint birds (deadpan-analogy-callback) | -30 | -30.0 | -43.5 | +0.00 |
| 12 | 29.200 | 876.0 | house_wreck | house knocked off its foundation: earth thuds + timber + dust whoosh | -5 | -11.0 | -24.5 | +0.00 |
| 13 | 30.522 | 915.7 | groans | a few quiet groans from the family on 'Unluckily...' | -14 | -20.0 | -33.8 | +0.00 |
| 14 | 32.529 | 975.9 | squeeze_creak | a nuclear bomb squeezes its core: low creak + rumble | -9 | -15.0 | -28.5 | +0.00 |
| 15 | 32.900 | 987.0 | hands_strain | squeezing empty hands: soft strain whoosh | -10 | -16.0 | -29.5 | +0.00 |
| 16 | 35.886 | 1076.6 | empty_swell | without the core: breathy swelling of empty hands | -10 | -16.0 | -29.5 | +0.00 |
| 17 | 36.600 | 1098.0 | empty_pop | EMPTY: hands close on nothing — soft pop + thump | -5 | -11.0 | -24.5 | +0.00 |
| 18 | 40.476 | 1214.3 | survived_clank | all six survived: relieved metal clanks of clearing debris | -11 | -17.0 | -30.5 | +0.00 |
| 19 | 43.476 | 1304.3 | chickens_gone | their chickens did not: hushed murmur, feathers settling | -13 | -19.0 | -32.8 | +0.00 |
| 20 | 52.342 | 1570.3 | crater_steps | the crater today: quiet footsteps as visitors pass | -16 | -22.0 | -35.5 | +0.00 |
| 21 | 53.142 | 1594.3 | theatre_step | quiet footstep 2/3 by the crater | -16 | -22.0 | -35.5 | +0.20 |
| 22 | 53.942 | 1618.3 | theatre_step | quiet footstep 3/3 by the crater | -16 | -22.0 | -35.5 | +0.00 |
| 23 | 68.600 | 2058.0 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.5 | +0.30 |
