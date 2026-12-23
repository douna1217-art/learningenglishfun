# Brief: lesson "Irregular past tense: a new vowel" (g2-irregular-past-1), "The Snow Globe That Remembers" 会重播昨晚的雪花球

The owner approved the UPGRADED plan below (it replaces the sled plan you wrote). Grade 2, L.2.1.d "Form and use the past tense of frequently occurring irregular verbs (e.g., sat, hid, told)". Known from Grade 1: past tense often adds ed. New: 8 irregular verbs, two at a time: sit/sat give/gave (i → a); hide/hid meet/met (long vowel → short vowel); find/found tell/told (learn the whole word); ride/rode write/wrote (i → o). NOT here: went saw ate had made said did took (next level); regular and irregular mixed (Grade 3).
You make the animated LESSON in P/sgl. The main session makes the games in P/sgg. P = /tmp/claude-0/s/080531626677/scratchpad.

## Start
- Copy P/mpl/map (finished lesson "The Mixed-Up Map") to P/sgl, sources only: no voice/*.mp3, shots*, s4, sF, logs, *.txt logs, *.png, *.jpg, lesson.html, art.html, wb.json, wbm.json. Keep the engine (s.js, build.py, mk.sh, seg.sh, runs.sh, size.sh, play.js, rest.js, look.js, dur.js, est.py, voice/lines.txt + zh.txt + genwb.py ...). Own art file art_snow_lesson.js + snow_lesson.css. Fix every path that names the old folder. Use your own port numbers for test servers (another helper is testing P/tbl).
- Shared art: P/sg/snow.js + snow.css, loaded after P/tb/bike.js + bike.css, which come after P/mp/map.js + map.css (keep everything before). Look at P/sg/sheet.png and sheet.js. DON'T edit shared files; override in your own art file (names ending in L23) or ask in your report.
  Helpers: snow23({night, lake, snow, grass, nosky, bare}) the place (ground y = 296); globe23(id, innerScene600x330, {t}) the big glass globe (foot in the middle, 440 × 300), shake23(id, newInner, run) = shake, white storm, new scene; word23(id, ["s","i","t"], x, y, {k: "day"|"night"|"", fs, gap}) a verb with its vowel in a ball (#id-v moves); vb23(t, k, fs) one vowel ball; verbs that really act: sit23(who|[two], on: ball log drum cake bench fence), give23(a, b, thing), hid23(who|[two], tree|box|pot|bed), meet23(a, b|[two]), find23(who, thing), tell23(who, [listeners], story|joke|secret), ride23(who|[two], sled|bike|scooter|fish, {still}), write23(who, note|letter|card|song); thing23(k): cookie bone ball key sock gift hat scarf boots ears note letter card song; sled23([riders]), ears23() the pink hat that looks like long ears, boots23, print23 a big footprint, shad23(html) turns a drawing into a dark shadow, man23 snowman, side23(who) a side view, sun23, moon23, box23. Colours: every day = yellow (D23.day, sun), last night = purple (D23.night, moon).
  A CSS animation overrides an SVG transform attribute on the same element: put the transform on a wrapping <g>.
- Read /home/user/learningenglishfun/CLAUDE.md first: all its rules hold. Read the copied s.js for format and tone.

## The one big idea
A magic snow globe remembers last night. The child SHAKES it: the vowel ball drops out of the verb, a new vowel goes in, day turns into night, and the globe plays what already happened. Every verb pair is taught with this same act: sit (sun, "The cat sits every day." is not needed; keep the present form as the base word on its yellow card) → shake → sat (moon). So the child feels: a new vowel = it already happened.

## Mystery
Last night the red sled disappeared. The globe saw everything, but its memory broke into four pieces. After each verb pair the child mends one piece (drags or taps it into the globe) and sees a SHADOW (shad23) do something. Each piece overturns the last guess, and the child guesses again (free, four cards: the rabbit, the bear, the elephant, the duck):
1. after sat, gave: "Somebody sat on the red sled." The shadow has two long ears. → The rabbit!?
2. after hid, met: "Somebody hid behind a tree." The long ears fall off: they are a hat (ears23)! → Maybe not the rabbit.
3. after found, told: "Somebody found big boots." The shadow puts them on and makes huge footprints. → Big feet, but maybe not a big animal!
4. after rode, wrote: "Somebody wrote a note." On the note: I r_de the red sled. The child puts in the o; the shadow lights up: the DUCK.
From scene 0 the duck stands there without a hat while everybody else has one; nobody mentions it.
The end (the globe plays it, the child lights up each past tense verb): I found big boots. I rode the red sled. I met a little bird. I gave the bird my hat. I told the bird, "Let's go home!" The bird was lost and cold; the duck took it home. The missing sled was a kind deed. (Don't teach "took", "was", "went"; keep them out of the on-screen sentences, say it another way.)

## Scenes (about 8 minutes, at most 8.5; the child acts about every 25-30 seconds; one idea at a time)
0. The snow, big footprints, no sled, the globe, the first free guess. Under 45 s.
1. What past tense means: it already happened; clue words yesterday, last night; every day = sun. Short review: many verbs add ed (bark, barked). Then sit: Mo tries to put ed on it, the ed slides off and runs away (sit and ed never touch, never read as one word). Name: irregular verb 不规则动词 = a verb that does not add ed in the past tense. The child shakes the globe for the first time: sit → sat.
2. sat, gave: ① Last night, the cat sat on a drum. ② Last night, Kim gave the dog a cookie. ③ the child taps the past tense verb: Last night, two birds sat on a fence. ④ the child builds: Last night, Ben gave Mia a scarf. Then piece 1.
3. hid, met: ① Last night, the monkey hid under the bed. ② Last night, Ben met a frog. ③ tap: Last night, two crabs hid in a pot. ④ build: Last night, Kim met a lion. In hide the vowel SOUND changes and the silent e leaves; don't say "the letter i changes". Then piece 2. Then the rest point (green Continue button at once) with movements: Sit! Hide! Ride!
4. found, told: ① Last night, the dog found a bone. ② Last night, the parrot told a joke. ③ tap: Last night, Mia found a key. ④ build: Last night, the frog told Kim a secret. Then piece 3.
5. rode, wrote: ① Last night, Ben rode his bike. ② Last night, Mia wrote a card. ③ tap: Last night, Kim rode a scooter. ④ build: Last night, the octopus wrote a song. (one song; draw one) Then piece 4 and the reveal; look back kindly at the first guess.
6. The film of last night (the child lights the verbs).
7. Two quizzes that act differently, easy to hard, then the summary poster, one row at a time as the voice reads: 1 Past tense 过去式 = it already happened; clue words yesterday, last night. 2 Irregular verb 不规则动词 = no ed. 3 i → a: sit sat, give gave. 4 long vowel → short vowel: hide hid, meet met. 5 learn the whole word: find found, tell told. 6 i → o: ride rode, write wrote. Say once that not every verb changes like this, so these words have to be learned.
Say what a word MEANS when it first comes (all eight verbs are simple, show the action; "deed", "memory" are only in the narration if really needed).
DON'T use these sentences, the games ask them: cat sat on a snowball; I ride a sled; frog hid in a box; I give the dog a bone; the lion sat on a log; Mia hid behind a tree; the cat found a red ball; the bear told a story; two bears sat on a bench; we rode a big sled; we gave the cat a hat; I wrote a note; we met two crabs; the monkey wrote a letter; the lion rode a sled; the crab found a hat; Mia met a snowman; Kim hid in a big boot.

## Rules that caught us before
- Drag or tap directly on the stage; tapping always works, too, also word by word. One or two actions a question.
- No hint before the first answer. A wrong pick: first a funny result, then the reason, then the voice reads the question/sentence again (never only "Listen again"), then pick again.
- ONE fitting answer; read every wrong choice in the sentence aloud (e.g. "wrote" would fit "Ben ___ a story"). Never show sitted, hided or another wrong word, in a card or in the voice. A present form after "Last night," is a wrong choice only if it is also explained.
- Every sentence is acted out truly by the characters shown; counts agree (one lion, two birds). Actions must be plainly visible: riding and running from the side and really travelling.
- A label never covers a face; a label sits right under the word it explains, in the same colour. Answer buttons show only the word.
- Terms: past tense, irregular verb, vowel, silent e. Mo and Bolt are never he/she/it; animals are "it". No "boss". The voice never says "blank" (pause about 1 s with " ... "). When the voice names a word it lights up.
- A named speaker is on the stage. Mo and Bolt lead the lesson.
- Natural Chinese: 过去式, 不规则动词, 元音, 昨晚, 每天; the names Kim, Ben, Mia, Mo, Bolt stay in Chinese text.
- Nothing dashed or half transparent. Text only on white or light cards. Narration slow, sentences short and natural (read each aloud: would a teacher say it?). Every answer line is a whole sentence. No Google Fonts or anything from outside the site.
- Header "Grade 2 Grammar · Lesson" / 二年级语法, title "The Snow Globe That Remembers", zh 不规则过去式（元音变化）, en "Irregular Past Tense: A New Vowel". <title> in the pattern of the last lesson. LEVEL_ID g2-irregular-past-1. Own meta description. The start screen shows the globe with a shadow on the sled, not who it is.

## Testing (like a child)
- Every scene at laptop first (wrong tries too), then phone, tablet, wide, with seg.sh in parts of about a minute, at most 2 browsers at a time (others test too; 4 cores).
- LOOK at screenshots of every step (contact sheets) at phone and laptop: overlap, cut-off, counts, text over art. Fix and re-run.
- No page errors, no sideways scroll at all four sizes. Report the minutes the lesson takes (3 s thinking per question).

## Hand over
Only write in P/sgl. No git, nothing in the repo, no other agents, nothing sent outside except the voice service genwb.py already uses. Stop only your own processes. Leave old files alone rather than deleting them.
Final report: what each scene does, the test numbers you really got per size, what is not tested, wording you're unsure of, the path of lesson.html.
