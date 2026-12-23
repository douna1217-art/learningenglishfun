# Brief: lesson "Compound sentences: and, but" (g2-compound-sentences), "The Tandem Parade" 双人车大游行

The owner approved this plan. Grade 2 (7-8 years), L.2.1.f "Produce, expand, and rearrange complete simple and compound sentences"; this level is only: COMPOUND sentences with and, but. Known: a complete sentence = who + what they do (level 9), word order (level 11), the words and / but (Grade 1). New: (1) two complete sentences can become one compound sentence 并列句; (2) and adds one more thing 再加一件事; (3) but tells something different or surprising 不一样、想不到; (4) and between two names is still ONE sentence. NOT in this level: or, so, because, when, if (Grade 3); comma rules (the comma is always shown correctly, the voice mentions it ONE time: "We put a comma before and.", never tested).
You make the animated LESSON in P/tbl. The main session makes the games in P/tbg. P = /tmp/claude-0/s/080531626677/scratchpad.

## Start
- Copy P/mpl/map (the last finished lesson, "The Mixed-Up Map") to P/tbl, sources only: no voice/*.mp3, shots*, s4, sF, logs, *.txt logs, *.png, *.jpg, lesson.html, art.html, wb.json, wbm.json. Keep the engine (s.js, build.py, mk.sh, seg.sh, runs.sh, size.sh, play.js, rest.js, look.js, dur.js, est.py, voice/lines.txt + zh.txt + genwb.py ...). Own art file art_bike_lesson.js + bike_lesson.css. Fix every path that names the old folder.
- Shared art: P/tb/bike.js + bike.css, loaded after P/mp/map.js + map.css (keep everything loaded before it). Look at P/tb/sheet.png and sheet.js. DON'T edit the shared files; override in your own art file (names ending in L22) or ask in your report.
  Helpers: tan22(id, x, y, s, riderA, riderB, "and"|"but"|"", {k: "and"|"but" coloured, none = neutral}) the whole tandem (ids idA idB halves, idL joint); half22 one half (class fall22 on #idt: its loose end drops); do22(who, verb) = a rider doing something: draw read sing dance sleep jump drum pie soup clap wave; who: Kim Ben Mia dog cat lion bear monkey duck frog crab parrot bunny; long22([riders]) the very long bike; stre22({p, flags, night}) the street (ground y = 306); pass22() trees that pass by (= riding); class stop22 on a parent stops wheels and trees; sen22(a, t, b, x, y, {col, lit, id, fs, max}) the sentence on three cards; link22, bell22 (class on rings), hide22 (the thing under the cloth: class wig on #id moves it, class on takes the cloth away), sus22("bus"|"train"|"dragon"|"bike") pictures for the guess cards, motor22 (an engine), carr22, flow22, cup22.
  The FIRST sentence is always the LEFT half (orange), the SECOND the RIGHT half (teal); and is green, but is pink. Before the answer all choices are neutral.
  A CSS animation overrides an SVG transform attribute on the same element: put the transform on a wrapping <g>.
- Read /home/user/learningenglishfun/CLAUDE.md first: all its rules hold. Read the copied s.js for format and tone.

## Story: a mystery the child solves WITH compound sentences
The bike parade is today. In the middle of the street stands something big under a purple cloth, and it MOVES a little. What is it? Four cards: a bus, a train, a dragon, a long bike. The child guesses at once (free) and gets a clue after each idea. Every clue is itself a compound sentence and rules something out; the child crosses the wrong cards off (taps them):
- clue 1: "It is long, and it has wheels." → the dragon has no wheels.
- clue 2: "It has wheels, but it has no engine." → the bus and the train have engines (show motor22 when the voice first says engine, 发动机).
- clue 3: "It has a bell, and we can ride it." → the bike is left. (Ring! from under the cloth.)
Reveal: the rabbit (it built it in secret; carrot crumbs may lie around from scene 0, nobody mentions them) pulls off the cloth: a bike for everybody, long22. "The bike is long, and everybody can ride!"

## How a bike shows the grammar
Each half of a tandem carries one complete sentence: a rider (who) doing something (what they do). Both riders pedal → it rides. If one half is no complete sentence ("the red book"), nobody pedals: that half drops, the bike stops. The joint in the middle carries and / but. With and the road goes straight on; with but the road turns a corner and something unexpected is there.

## Scenes (about 7-8 minutes, NOT more than 8.5; the child does something about every 25-30 seconds; one idea at a time). For EVERY new idea: two examples explained fully, in the third the child points out the parts, the fourth the child builds.
0. The street, the parade, the moving cloth, the free guess. Under 45 s.
1. Two complete sentences → one compound sentence. Say what it means first: "A compound sentence is two complete sentences in one." Example 1 "Kim draws. / Mia reads." two single halves ride up, join: "Kim draws, and Mia reads." Labels under the words: sentence 1 / sentence 2 (in their colours, right under the words, never in the middle of the stage). Example 2 "The dog dances, and the cat sings." (who / what they do in each half). Third: the child taps sentence 1, then sentence 2. Fourth: the child drags the back half that is a complete sentence (one complete, one not), and a wrong half really drops.
2. and = one more thing. Two examples, the child rings the bell / adds the second rider in the third, builds the fourth. Then clue 1, cross off.
3. but = something different, a surprise. Two examples (one simply different, one a surprise), the child turns the handlebar in the third, and in the fourth picks the ending that fits but. Then clue 2. Then the rest point (green Continue button at once) with a bike movement game (Pedal! Ring the bell! Hands on the handlebar, turn left!).
4. and or but? Two or three quick ones; the picture and the meaning must allow only ONE of the two (check: would a teacher accept the other one? If yes, change the sentence).
5. Careful! "Kim and Mia read." has and, but only one sentence: who = Kim and Mia. Explain with two examples, then the child sorts two or three: one sentence / two sentences. Pull the bike apart: if both halves can ride alone, it was a compound sentence.
6. Clue 3, last guess, the reveal, look back kindly at the first guess.
7. Two quizzes that act differently, easy to hard, then the summary poster: rows: compound sentence = two complete sentences in one (并列句); and = one more thing; but = something different; "Kim and Mia read." = one sentence; each row first the meaning, then the clue, then an example, lit up one by one as the voice reads. End: everybody rides the long bike in the parade.
DON'T use these sentences, the games ask them: The dog dances but the cat sleeps; the bear sleeps but Ben plays the drum; the lion is big but the duck is small; the monkey eats a pie and the frog jumps; the crab dances and the parrot sings; elephant behind a flower; the dog is tired but it dances; the duck is slow but it wins the race; the cat carries the bear; Kim reads and Mia sings; the duck is little but it is loud; Kim and Mia dance; the dog and the cat sing; Ben eats pie and soup.

## Rules that caught us before
- Drag or tap directly on the stage; tapping always works, too. One or two actions a question.
- No hint before the first answer. A wrong pick: first a funny result, then the reason, then the voice reads the question/sentence again (never only "Listen again"), then pick again.
- ONE fitting answer. Read every wrong choice in the sentence aloud: "Kim draws, and reads a book" is good English, so "reads a book" is NOT a wrong half; "a red book", "in the park" are.
- Every sentence is acted out truly by the riders shown; counts agree.
- Never show something wrong as if it were right.
- A label never covers a face or a figure. Say what a word means before examples. Terms: complete sentence, compound sentence, join, engine. Not: clause, conjunction, subject, predicate. Mo and Bolt are never he/she/it; animals and the bike are "it". No "boss". The voice never says "blank" (pause about 1 s with " ... "). When the voice names a word it lights up.
- A named speaker is on the stage. Mo and Bolt lead the lesson.
- Natural Chinese: 并列句, 完整的句子, 连起来, 再加一件事, 不一样, 想不到; names Kim, Ben, Mia, Mo, Bolt stay in Chinese text.
- Nothing dashed or half transparent. Text only on white or light cards. Narration slow, sentences short and natural (read each aloud: would a teacher say it?). Every answer line is a whole sentence.
- Header "Grade 2 Grammar · Lesson" / 二年级语法, title "The Tandem Parade", zh 并列句：and 和 but, en "Compound Sentences". <title> in the same pattern as the last lesson. LEVEL_ID g2-compound-sentences. Own meta description. The start screen shows the street, a tandem with two riders and the cloth, not what is under it.

## Testing (like a child)
- Every scene at laptop first (wrong tries too), then phone, tablet, wide, with seg.sh in parts of about a minute, at most 2 browsers at a time (the main session is testing too; 4 cores).
- LOOK at screenshots of every step (contact sheets) at phone and laptop: overlap, cut-off, counts, text over art. Fix and re-run.
- No page errors, no sideways scroll at all four sizes. Report the minutes the lesson takes (3 s thinking per question).

## Hand over
Only write in P/tbl. No git, nothing in the repo, no other agents, nothing sent outside except the voice service genwb.py already uses. Stop only your own processes. Leave old files alone rather than deleting them.
Final report: what each scene does, the test numbers you really got per size, what is not tested, wording you're unsure of, the path of lesson.html.
