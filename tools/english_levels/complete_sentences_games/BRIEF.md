# Brief: lesson "Complete sentences" (g2-complete-sentences), "The Frozen Circus"

The owner approved this plan. Grade 2 (7-8 year olds), L.2.1.f "Produce, expand, and rearrange complete simple and compound sentences"; this level is only: produce complete SIMPLE sentences. Known from Grade 1 (L.1.1.j): saying whole sentences. You make the animated LESSON in P/fcl. The main session makes the games in P/fcg. P = /tmp/claude-0/s/080531626677/scratchpad.

## Start
- Copy P/cpl (the last finished lesson) to P/fcl, sources only: no voice/*.mp3, shots*, logs, *.png, lesson.html, old wbm.json / voice/wb.json. Keep the engine: s.js, your own art file, build.py, all.sh, seg.sh, play.js, scan.js, rest.js, look.js, pause.py, trim.py, genwb.py, voice/lines.txt + zh.txt. Fix every path that names the old folder.
- Shared art: P/fc/circus.js + circus.css, loaded after P/cp/camp.js. See P/fc/sheet.png and sheet.js. DON'T edit the shared files; override in your own art file (names ending in L19) or ask in your report. Helpers: perf19(w,o) (lion, monkey, bear, seal, eleph, dog, dog2, clown, bird, bird2, Kim, Ben, Mia), act19(w, v, {hid, ice, stop, done}) with v = jump, pie, ball, bike, drum, dance, sleep, sing, swim, wave, clap, fly; ice19 (frozen); pose19 / setPose19 (moves, hops, holds the drawing); circus19({y, up}) background; curt19 + open19 (curtain); pair19 / half19 (the two sentence halves as puzzle pieces, who = orange, what = teal), foot19, peanut19, glass19 (clues, magnifying glass), soup19(hot 1/0), sneez19, pool19, cake19, balo19, box19, hat19. A CSS animation overrides an SVG transform attribute on the same element: put the transform on a wrapping <g>.
- Read /home/user/learningenglishfun/CLAUDE.md first: all its rules hold. Read the copied s.js for format and tone.

## Story: a mystery that carries the whole lesson
The big show is about to start. BOOM: a huge gust blows through the tent and breaks every sentence in two. Some performers are frozen (only "who"), some cannot be seen (only "what they do": a hat and gloves). WHO did it? Each performer the child saves gives one clue; the answer only at the end: a baby elephant sneezed. Bolt = ringmaster (red top hat), Mo = detective (magnifying glass). Never show or name the elephant before scene 7, also not on the start screen.

## Scenes (about 7 minutes in all; the child does something about every 30 seconds; one idea at a time, teach then practise at once)
0. A hat dances by itself. Who is that? The child pulls the curtain open; BOOM, the gust; the sentences break; everybody freezes or vanishes. Mo: let's find out who did it. Under a minute.
1. What it means. A complete sentence tells us a whole idea. It has two parts: who or what, and what they do. Show one whole sentence with its two coloured halves (The bear plays the drum.) and Chinese 完整的句子; on a page it begins with a capital letter and ends with a period (one short reminder, it is Grade 1/K).
2. Who or what? "jumps over the box": a hat jumps, nobody can be seen: who? The child drags "The lion" to it: the lion appears. One or two practice questions (one with a thing: "The balloon"/"The ball" rolls). Clue 1: big round footprints.
3. What do they do? "The clown" is frozen, the pie stops in front of the face. The child drags "eats a pie": splat. Practice with one wrong choice that is only another "who" ("the happy monkey") and one that is only a place ("in the tent"). Clue 2: peanut shells. Then the rest point (green Continue button there at once): freeze dance: "Dance! ... Freeze!" for the child in front of the screen.
4. Guess! Three shadows (elephant, giraffe or bear, seal...): who did it? The child picks one; nobody says right or wrong yet ("Good idea, detective! Let's find out."); the pick is shown again in scene 7. (free choice: q.free)
5. What is it like? The second part can also tell us what somebody or something is like: "The soup" is grey and cold; drag "is hot": steam. "The soup is hot." One practice question (The lion / is sleepy). Clue 3: far away: "Toot!"
6. Long is not the same as complete. "The big brown dog in the park" (7 words) is frozen, "Birds fly." (2 words) moves. First guess which one can move, then press the button and see. Say why: the long one never tells us what the dog does. Then the child fixes it: + "sleeps". One more practice (find the complete one of two).
7. Four quizzes, varied ways of acting, easy to hard (what is missing: who, or what they do? / drag the right half / find the complete one of three / fix one). Then the curtain shakes; pull it: the baby elephant, peanut, Achoo! confetti. "The little elephant sneezed!" (a complete sentence, too). Look back at the child's guess, kindly. Then the poster with the elephant's help: rows: complete sentence = a whole idea; Who or what?; What do they do?; What is it like?; Long or short: both parts!; each row lights up as it is read with one short example. End: everybody performs.

## Rules that caught us before
- Drag or tap directly on the stage; tapping always works, too. One or two actions a question.
- No hint before the first answer. A wrong pick: first a funny result that shows the wrong sentence is not complete (stays frozen, nobody appears, sneeze blows it away), then the reason, then the voice reads the question/sentence again (never only "Listen again"), then pick again.
- ONE fitting answer in every choice: check that no other choice makes a good sentence with the half (for example "in the tent" is only a place; "the bear" + "the drum" is no sentence). Choices look clearly different; but the who/what colours must not give the answer away: choices before the answer are all in one neutral colour, they get their colour when they are right.
- No terms subject, predicate, noun phrase, simple/compound sentence. No commands (Jump! is a whole sentence but not for this level). No questions as examples. Don't say a complete sentence "needs a verb"; say "what they do" or "what it is like".
- Don't read or show a broken half as if it were right: it is "not complete yet".
- Pictures, voice and text agree; counts agree ("The dogs" = exactly two; "Birds" = two or more). Every example has a matching animation. If a performer or speaker is named it is on the stage.
- Mo and Bolt are never he/she/it. No "boss". The voice never says "blank" (pause about 1 s with " ... "). Buttons show only the word. When the voice names a half it lights up. Natural Chinese; use 完整的句子, "谁或什么", "做什么", "怎么样"; names Kim, Ben, Mia, Mo, Bolt stay in Chinese text.
- Nothing dashed or half transparent. Text only on white or light cards, never on the striped cloth.
- Header "Grade 2 Grammar · Lesson" / 二年级语法, title "The Frozen Circus", zh 完整的句子, en "Complete Sentences". <title> in the same pattern as the last lesson. LEVEL_ID g2-complete-sentences. Own meta description.

## Voice
Edge TTS with genwb.py (t = Bolt/Jenny, m = Mo/Ana, v, a). Run in parts; it skips finished lines.

## Testing (like a child)
- Every scene at laptop first (wrong tries too), then phone, tablet, wide, with seg.sh in parts of about a minute, at most 2 browsers at a time (the main session is testing too; 4 cores).
- LOOK at screenshots of every step (contact sheets) at phone and laptop: overlap, cut-off, counts, text over art. Fix and re-run.
- No page errors, no sideways scroll at all four sizes. Report the minutes the lesson takes (goal 7-8 with 3 s thinking per question).

## Hand over
Only write in P/fcl. No git, nothing in the repo, no other agents. Stop only your own processes.
Final report: what each scene does, the test numbers you really got per size, what is not tested, wording you're unsure of, the path of lesson.html.
