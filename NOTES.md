# Tybee Island Lost Hydrogen Bomb — build notes

Queue story #3 in ~/workspace/story-queue-2.md (user chose all 20 on
2026-12-06). Built for GitHub rendering after Baychimo. Blanket ALWAYS
approval. Full local render NOT run (by instruction). $0 spent.
Other projects/Drive untouched.

## Verified numbers
- Facts verified 2026-12-06 (Wikipedia 1958 Tybee Island mid-air collision,
  Tybee Island, Wassaw Sound; EDN): 5 Feb 1958 ~2 a.m., B-47B from Homestead
  AFB on simulated combat mission collided with F-86L Sabre; Lt. Clarence
  Stewart ejected safely; B-47 fell 38,000 ft to 20,000 ft before Col. Howard
  Richardson regained control; Mark 15 jettisoned at 7,200 ft (altitude, not
  weight) at ~200 knots into Wassaw Sound, no explosion seen; landed Hunter
  AFB, Richardson awarded Distinguished Flying Cross. Bomb: 12 ft, 7,600 lb,
  serial 47782, 400 lb conventional explosives. Core status disputed: Air
  Force says no nuclear capsule/simulated capsule; some sources say
  functional — script states the Air Force position accurately. Search
  6 Feb–16 Apr 1958 (divers, sonar, cable sweeps, blimp), declared lost;
  later searches 2001/2004 found nothing (2004 radiation = natural monazite);
  believed buried 5–15 ft in silt; official status "irretrievably lost".
- Script: 201 words, 17 sentences (SCRIPT.md, facts + sources at top).
- Voice: avocado_v2:vdc_3756, speed 135, English steady tone.
  voice/voice.wav 59.424 s (48 kHz mono), 3.38 words/s. voice/words.json:
  201 words aligned (sentence-scale 0.9244, last word end 59.424 s).
- Total frames: 1783 at 30 fps (59.4 s). Composition TybeeShort,
  1080x1920 base, scale 1.3333 -> 1440x2560 (2K). No captions/labels.
- Shots: 10 (shots.json; flash at frame 206).
  1 hook golden beach today 0-206 | 2 setting B-47 over Atlantic 206-414 |
  3 collision + parachute + plunge 414-645 | 4 release + splash 645-855 |
  5 deadpan sinking underwater 855-976 | 6 keys in muddy pond analogy,
  golden 976-1214 | 7 search boats/divers/blimp 1214-1346 | 8 found nothing,
  declared lost 1346-1417 | 9 capsule/explosives, bomb in silt 1417-1570 |
  10 callback golden beach, families swim/fish 1570-1783.
- Audio: audio/mix.wav exact voice length (59.424 s, 48 kHz stereo);
  integrated -14.01 LUFS (ffmpeg ebur128 cross-check -14.0), true peak
  -1.2 dBTP, LRA 2.5 LU. Music +3 dB / SFX -6 dB per skill. Music dead stop
  at the release sentence (24.3 s), warm return at "Luckily" (28.5 s),
  music-box keys analogy. Stems + cue sheet in audio/ (cues.md).
  Section margins 9.4-12.6 dB.
- TypeScript: tsc --noEmit clean.
- Stills: every shot visually inspected at scale 0.5 (out/stills/,
  out/stills2/, out/stills3/, out/stills4/, local only), 4 fix rounds:
  hook/callback cameras moved over the sea (were inside beach houses),
  plane cameras pulled back, crew heads follow bomber roll, underwater
  teal backdrop + fog (sky was visible), pond camera closer + people on
  near side + keys offset, search cameras over the sound (was inside a
  chimney / tree blob), blimp lowered into frame, marsh moved off the sea.
  Final stills read clearly: golden beach + fisher, B-47 + Mark 15,
  collision sparks + red-tail fighter, plunge, bomb falling to the sound,
  sinking bomb underwater, keys sinking in pond, lighthouse + search boat
  + divers, bomb nose-down in silt, golden callback.
- 5-frame 2K test PASS (out/test-2k/, local only): frames 60, 450, 920,
  1280, 1750 all exactly 1440x2560, non-blank, visually verified.
  Local speed 55-89 s/frame (SwiftShader, shared VM) — GitHub runners
  ~12 s/frame per earlier measurements, expect roughly 25-40 min wall
  clock across 20 parallel ranges.

## World / cast
- Geography compressed: beach town + black/white lighthouse z<-14, sand
  z -12..16, Wassaw Sound z>16 (translucent sea), splash point (6,34),
  silt bed y=-10.5 with mounds/seaweed, analogy pond at PARK (70,-75).
  B-47 (swept wing, 6 pods, bomb bay doors, warning light), F-86 Sabre
  (red tail) clips the wing with sparks and tumbles away, pilot parachutes.
  Mark 15 bomb: bay -> fall -> splash -> sink -> nose-down in silt.
  Search: two boats with sailors, bobbing divers, drifting blimp.
  Beach families + fisher, pond kid + parent with sinking keys.
  Final look values unchanged from template.

## Render path (GitHub)
- Repo: https://github.com/najeebkhan1075/tybee-short (public).
  Everything pushed EXCEPT .github/workflows (gh token lacks workflow scope).
- Workflow file for parent to add via GitHub web UI:
  ~/workspace/tybee-workflow-render.yml
  Adapted from the proven lake-nyos workflow: 20 ranges covering frames
  0-1782 continuously (3x90 + 17x89), ffmpeg install, frames-XX backup
  artifacts uploaded BEFORE encode, image2 encode with -framerate 30
  before -i, per-range -start_number, zero-padded symlink normalisation,
  absolute concat paths, frame-count verification per range, numpy+pillow
  QA (short_qa.py), NO -shortest, final artifact tybee-final.
- When finished: verify exactly 1783 frames, 1440x2560, 30 fps, duration
  and ending; repair from frames-XX backups if stitch loses frames (never
  re-render); deliver numbered mp4 + GitHub Release link; Drive upload to
  "3D 2k shorts" (jibooooo1075@gmail.com) with continuing number + name;
  title/hashtags under same number; start next queue story on GitHub.
