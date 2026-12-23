# Brief: lesson "Expanding sentences" (g2-expand-sentences), "The Wish Machine"

The owner approved this plan. Grade 2 (7-8 year olds), L.2.1.f "Produce, expand, and rearrange complete simple and compound sentences"; this level is only: EXPAND simple sentences with details. Known: common adjectives (L.1.1.f), common prepositions (L.1.1.i), some expanding (L.1.1.j), a complete sentence has two parts (the level before this one). New: choosing details on purpose, putting them in the right place, adding two details and still having a complete sentence. NOT in this level: moving a detail to the front (next level), and / but sentences, because / when clauses, adverbs that tell how.
You make the animated LESSON in P/wml. The main session makes the games in P/wmg. P = /tmp/claude-0/s/080531626677/scratchpad.

## Start
- Copy P/fcl (the last finished lesson, "The Frozen Circus") to P/wml, sources only: no voice/*.mp3, shots*, logs, *.png, *.jpg, lesson.html, wb.json, wbm.json. Keep the engine (s.js, build.py, seg.sh, allsizes.sh, play.js, rest.js, look.js, dur.js, voice/lines.txt + zh.txt ...). Make your own art file art_wish_lesson.js + wish_lesson.css. Fix every path that names the old folder. The voice maker is P/fcg/genwb.py (copy it into voice/).
- Shared art: P/wm/wish.js + wish.css, loaded after P/fc/circus.js + circus.css (keep those: perf19, act19, cake19 ... are used). Look at P/wm/sheet.png and sheet.js. DON'T edit the shared files; override in your own art file (names ending in L20) or ask in your report.
  Helpers: pup20({c: W B K P U Y, fluffy, stripes, spots, mud, arm, face}) dog; frog20({arm, face, hat, c}); drag20({arm, face, fire, fly, hat}) the dragon (tiny = small scale); mach20(id, {word, face}) the machine with pull20(id, on) (lever), machFace20(id, "work" | "oops" | ""), machWord20(id, t); poof20(x, y, s) (put it in to make something appear); wbox20(id, {paw, smoke, lock}) the locked box: class on on #idT opens the lid; cream20(id, x, y, w) cream on a card, class on wipes it off; scene20("party" | "pond" | "park" | "beach" | "kitchen" | "bed" | "garden", {night}); bed20 / bedF20 / book20; cake20(lit); moon20, pin20, brush20 (icons for when, where, what kind); word20 (a word that walks), bub20, door20. Colours D20: kind pink, where green, when purple; use them for the three details everywhere (icon + colour), but choices BEFORE the answer are all in one neutral colour.
  A CSS animation overrides an SVG transform attribute on the same element: put the transform on a wrapping <g>.
- Read /home/user/learningenglishfun/CLAUDE.md first: all its rules hold. Read the copied s.js for format and tone.

## Story: a mystery that carries the whole lesson
It is Mia's birthday. The Wish Machine makes exactly what a sentence says, and it GUESSES everything the sentence does not say. It has made a big locked box: it smokes and shakes. The wish card on it says "A dragon comes." and three details are covered with whipped cream. Is the dragon scary or friendly? The child votes at once (free choice), learns one kind of detail at a time, wipes off one blob of cream after each, gets one clue and may change the vote. Answer only at the end: "A tiny dragon comes to the party at night." It is tiny, and it comes at night to light the birthday candles. Mo = the one who makes the wishes, Bolt = takes care of the machine. Never show the dragon before the last scene, also not on the start screen (only the box, smoke, and after clue 1 a small paw).

## Scenes (about 7 minutes, NOT more than 8; the child does something about every 25-30 seconds; one idea at a time, teach then practise at once)
0. The box shakes and smokes. The card. Vote: scary or friendly? (q.free) Under 45 s.
1. Why details? The child pulls the lever: "A dog comes to the party." Three pulls, three different dogs; the last one is bigger than the house. "The sentence did not say what kind of dog. So the machine guessed!" Then the words: a detail makes a sentence clearer; when we add details, we EXPAND the sentence. (detail 细节, expand 扩写) Say what the words mean before the examples.
2. What kind? Add small: "A small dog comes to the party." The giant dog shrinks with a poof. Two more examples with their own animation (for example The dog barks → The fluffy dog barks; Mia eats soup → Mia eats hot soup), then practice (look at Mia's wish picture, choose the detail that fits; wrong ones really happen, too: the dog turns striped). Clue 1: wipe: "tiny" → a small paw comes out.
3. Where does it go? The word that tells what kind goes BEFORE the noun: the green frog. The child drags "green" to its place; in the wrong place the machine hiccups. Say noun and adjective once each (known from Grade 1).
4. Where? "The frog jumps." Nobody said where: it jumps into the cake! Add "in the pond". Another example, practice (choose the detail that tells where among: a where, a when, a what kind). Clue 2: "to the party".
   Then the rest point (green Continue button there at once), a short movement game, e.g. "Be a tiny frog! Be a huge frog! Jump in the pond!"
5. When? "Mia eats soup." → "Mia eats soup at night." The sky goes dark and the stars come out. Another example (in the morning), practice (which one tells when?). Clue 3: "at night". Vote again: why does it come at night? (three pictures, free)
6. Two details: "The boy reads." → "The little boy reads." → "The little boy reads in bed." Each detail changes the picture. Then the child builds one: The dog runs → brown → in the park. "It is longer, and it is clearer, and it is still complete."
7. Three quizzes with different ways of acting, easy to hard. Then night falls, the box opens: the tiny dragon flies out and lights the candles. "A tiny dragon comes to the party at night." Look back kindly at the child's vote. The child blows the candles out (tap). Then the summary poster: rows: detail / expand = makes a sentence clearer; What kind? (before the noun); Where?; When?; two details; each row first the meaning, then the clue, then an example, lit up one by one as the voice reads. End: a party.

## Rules that caught us before
- Drag or tap directly on the stage; tapping always works, too. One or two actions a question. Tell the child to look at the picture when the picture decides.
- No hint before the first answer. A wrong pick: first a funny result, then the reason, then the voice reads the question/sentence again (never only "Listen again"), then pick again.
- ONE fitting answer in every choice. Check each wrong choice in the sentence: "The dog runs at night" is a good sentence, so the QUESTION (Where?) or the PICTURE must rule it out clearly. Choices look clearly different.
- Every sentence with a detail must be true of the picture: small dog = really small next to the others, one dog = one dog, "at night" = dark sky. Counts agree.
- Never show a wrong word order as if it were right ("the frog green"): the machine hiccups at once and the word jumps back out.
- Terms: noun, adjective, detail, expand, complete sentence. Not: prepositional phrase, adverb, predicate, subject. Mo and Bolt are never he/she/it; the machine is "it". No "boss". The voice never says "blank" (pause about 1 s with " ... "). Buttons show only the word. When the voice names a detail it lights up. Numbers are not adjectives.
- Natural Chinese; 细节, 扩写, 形容词, 名词, "什么样的？", "在哪里？", "什么时候？"; names Kim, Ben, Mia, Mo, Bolt stay in Chinese text.
- Nothing dashed or half transparent. Text only on white or light cards. Narration is slow, sentences short and natural (read each aloud: would a teacher say it?).
- Header "Grade 2 Grammar · Lesson" / 二年级语法, title "The Wish Machine", zh 扩写句子, en "Expanding Sentences". <title> in the same pattern as the last lesson. LEVEL_ID g2-expand-sentences. Own meta description.

## Testing (like a child)
- Every scene at laptop first (wrong tries too), then phone, tablet, wide, with seg.sh in parts of about a minute, at most 2 browsers at a time (the main session is testing too; 4 cores).
- LOOK at screenshots of every step (contact sheets) at phone and laptop: overlap, cut-off, counts, text over art. Fix and re-run.
- No page errors, no sideways scroll at all four sizes. Report the minutes the lesson takes (3 s thinking per question).

## Hand over
Only write in P/wml. No git, nothing in the repo, no other agents. Stop only your own processes. Leave old files alone rather than deleting them.
Final report: what each scene does, the test numbers you really got per size, what is not tested, wording you're unsure of, the path of lesson.html.
