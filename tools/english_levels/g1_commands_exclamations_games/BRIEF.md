# Brief: games, ending, teaser and song for Grade 1 level 20 (g1-commands-exclamations, "The Hill That Snores")
Read first: /home/user/learningenglishfun/CLAUDE.md (all rules, above all "Teaching rules"), then the approved plan tools/english_levels/grade1-l20-plan.md (sections Rule, Games, Ending, Teaser, Song).
P = /tmp/claude-0/s/080531626677/scratchpad.
- Shared art is ready: P/hum/hum.js + hum.css (prefix 64; looks: P/hum/a.png, b.png; `node sh.js list.txt out.png HEIGHT` with NODE_PATH=$(npm root -g) draws a sheet). Use it, don't change it (tell me if something is wrong). Your own art goes into art64n.js and games64n.css in P/humg.
  hum64({R,L,f,look,hat,hot,front,sit}) = the giant; pot64, bus64, trn64, gte64, fot64, ex64, wds64, pl64, twn64, sgn64, frw64, snk64, gry64; SFX.snr64/roar64/ex64/gig64/zzp64.
- Model for the code: P/rockg (level 19 games, the newest and best) and P/rocks (song). Copy what you need to P/humg and P/hums (small files, not the mp3s of level 19; drop its E*/F*/Q*/T* folders). Take over its build, start screen, preview question picker, tests, fixes.
- Finished = P/humg/games.html (preview, base64 audio) with 4 games x 4 rounds, ending, free choices, teaser, song.
Hard rules, often missed before:
- A task sentence is short and names the tap; play starts at once; teaching only after a mistake (funny thing first, one sentence why, the question is read again, same question goes on, the place to tap waves). No Next stops within a mission. A right answer gets no explanation.
- One tap (or one drag) per decision; a tap is accepted while the voice reads. One fitting answer only. No hint before the first answer. Chinese only for how to play and the grammar after a mistake, small and gray; it must not give away the answer. Example sentences: no Chinese.
- Wrong forms are never shown or read as sentences. In game 1 all word buttons are small letters without a capital hint.
- Sizes: Hum is huge beside bus, train, houses and children (the friends reach at most to Hum's knee, about 0.3 to 0.45 of their usual size when Hum is whole on the stage). Hands really touch what they lift, hug, pull. "Lift the bus": the bus is up in both hands. "Pull the train": the rope runs unbroken from the hook (62,-20) into the hands. "Clap your hands": hands really meet.
- What is saved stays: little tree in the hat, bus and train follow, birds above; the same things are used at the beach.
- Hum, Mo, Bolt, Mia, Ben, animals: never he/she/it in any line. Mo is a gray mouse. Cats, dogs, farm animals on four legs.
- Voices (genwb.py): Jenny (t) -16% explains and asks; characters only short fun lines. Hum has a very soft voice (use Roger or Christopher, quiet, slow, volume down), so lines of Hum are whispers. After the voices: python3 P/ono/fixono.py or tools/english_levels/fixono.py for sound words, then P/asr recognizer (one process at a time, I use it too: check with pgrep first).
- Nothing dashed or half transparent, no gradients needed, ES2017, no outside resources, words "blank" and "boss" never.
- Colours of parts: PR64 (command green, exclamation red, verb orange, what a violet, adjective teal, noun blue).
- Song: ska, about 20 s, one singer at a time, no harmony, clear voices, offbeat guitar, brass, walking bass; soft lines really softer; plays through; everybody does what the words say, each mark (. or !) is seen at the end of the line. Say "Sh!" as a real sound.
- Teaser for level 21: Hum finds a tiny seed in the hat; on it stand the words "The cat naps."; a sprout says "More!".
Tests before handing over: fast tests laptop, wide, phone, tablet; one real-speed run on phone and laptop; touch test; no sideways scroll at 390x844, 820x1180, 1366x690, 1920x1000; look at EVERY round before, wrong, right (contact sheets) with your own eyes; song through the recognizer. At most 2 browsers at once (I run some, too). Long runs in the background with a log.
Do not commit, do not touch the repo, do not call paid services. When done, report: what is there, test numbers as they really came out, what you are unsure about. Under 400 words.
