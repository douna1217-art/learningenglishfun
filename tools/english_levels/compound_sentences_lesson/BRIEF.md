# Rework of the level 12 lesson (compound sentences with and, but): "Bolt's channel show"
Owner's words: "the lesson is a bit boring, always the same style, can it be more varied?" and "nobody would read or draw on a parade float; think about common sense when you make things". The teaching itself was praised: keep it (order, explanations, labels, question types, wrong-answer explanations, poster), change the SCENES and the sentences that don't fit.

Read first: /home/user/learningenglishfun/CLAUDE.md (all Teaching rules and Look and feel, above all "Every lesson is varied" and "Common sense first"); then tbl/s.js, tbl/art_bike_lesson.js, tbl/bike_lesson.css, tbl/build.py, tbl/mk.sh, all1.sh, seg.sh, rest.js. P = /tmp/claude-0/s/080531626677/scratchpad.
Work ONLY in P/tbl (the lesson; its last version is saved in P/tbl.floats). Shared art: P/tb/bike.js + bike.css and P/ch/chan.js + chan.css (made for you, see P/ch/sheet.png and P/ch/sheet.js). You may not edit tb, ch, tbg, sg, sgl, sgg or the repo; put extra drawings and fixes in P/tbl/art_bike_lesson.js. Load chan.js after bike.js and chan.css after bike.css in tbl/build.py. No git, no messages to the owner, no artifacts.

## The thread
Title stays "The Float Parade" 并列句：and 和 but. Before the parade Bolt and Mo watch TV: Bolt holds a remote control (rem24). Each new part is another channel: Bolt presses, 1.5 s of TV snow and the channel card (chan24: number, English name, Chinese name), then the new world fills the whole stage. Mo is curious and asks, Bolt answers (voices m and t as now; Bolt = Jenny). Something is hidden under a cloth in the parade street: three clues, one per channel, as now (bus, train, dragon, long bike; the answer: the rabbit made a long bike for everybody).

| Part | Teaches | Channel | How the child acts |
|---|---|---|---|
| 0 | the mystery, "every clue is a compound sentence" | 1 Detective Night 侦探之夜: the street at night, torch24 over hide22; Bolt with the detective hat (hat24) | moves the torch (drag or tap) and finds three things: a carrot crumb, a wheel, a star on the cloth; then guesses (vote) |
| 1 | two complete sentences in one | 2 Float Parade 花车游行 (floats, by day, flags) as now | taps sentence one, sentence two; hooks the right float on |
| 2 | and = one more thing | 3 The Big Concert 大音乐会 (conc24): one friend on stage, the light of stage two goes on, the second friend joins, a second layer of music starts, more bars | taps the dark stage to call the next friend; puts the parts in order |
| 3 | but = something different, a surprise | 4 The Magic Show 魔术表演 (mag24, cur24, top hat on Bolt, wand): first half in front, "but ...", drum roll, the curtain goes up | taps the wand / pulls the curtain; picks what is behind it |
| rest | | the exercise break, as now (two riders on a bike pedalling is fine) | |
| 4 | and or but? | 5 Parade News 游行新闻 (news24): two screens side by side, Mo is the reporter at the desk with the microphone; same → and, different → but; the word plugs into the strip between the screens (link22 at (300, 214)) | compares the two screens, drags or taps the word |
| 5 | one sentence or two? | 6 Comic Book 漫画书 (comic24, scis24): one sentence = one picture; two sentences = two pictures | cuts with the scissors: two sentences come apart cleanly; one sentence will not cut (the scissors bounce, the page shakes, "The frog" alone is not a sentence) |
| 6 | last clue, the surprise | back to channel 1's street, now it is morning; the cloth flies away; everybody rides the long bike (hands on the handlebars) | taps the picture, then the cloth |
| 7 | two quiz questions, the poster | 7 Quiz Show 抢答节目 (quiz24, buz24): lights, applause; then the poster as now; then the float parade party | presses the big buttons |

Every channel has its own short opening sound (2 to 5 notes with the SFX helpers) and its own camera: at least one close-up (one friend or one thing about 1.6 to 2 times bigger) and one wide shot per part. No two parts may use the same background. Friends in the concert, magic show and so on stand on that stage, not on floats. Keep the sentence row at the top and the labels right under the words.

## Sentences (common sense: the action fits the place)
On floats only parade things: dance, sing, jump, play the drum, wave, wave a flag ("flag"), hold a balloon ("bal"), blow bubbles ("bub") (do22 / W22).
- Part 1: **Kim dances.** / **Mia sings.** → **Kim dances, and Mia sings.** (instead of draws / reads). Second example: **The dog jumps, and the cat waves a flag.** (who / does labels). Points out: Ben plays the drum, and the monkey dances (keep). Fourth: **The bear blows bubbles, and** ... [the frog jumps. / the red balloon.] (instead of Mia sings / the red book).
- Part 2: The lion sings, and the duck dances (keep). **The monkey sings, and the bear plays the drum.** (instead of soup / pie). The cat sings → **and the frog dances.** Order: **Mia sings, and Ben dances.** Clue one keep.
- Part 3: The cat is small, but the bear is big (keep; the bear is behind the curtain). **The lion sings loudly, but the duck sleeps!** (keep; behind the curtain the duck sleeps in a small bed: draw the bed). The bear wants a pie, but the monkey has it (keep; tap the wand instead of a steering wheel). Instead of Kim is hot / Ben is cold: **The box is big, but** ... [**the gift is small.** / the hat is big, too.] (a big magic box opens, a tiny gift; wrong pick: a big hat: "That is the same! But tells something different."). Engine word and clue two keep.
- Part 4: The frog jumps, and the bear jumps, too (keep, both in the park). The duck can swim, but the cat can't (keep: the duck in a pond, the cat on the shore shaking its head, nothing on a float).
- Part 5 (comic, places that fit): Kim and Mia read (one sentence, a picture of two children on a bench or a rug). The bear and the lion dance. **Kim draws, and Mia reads.** is fine here (two pictures at home). The frog and the monkey dance. The cat sleeps, and the dog reads (the cat on a cushion).
- Part 7: Mia sings, and the bear dances (keep), Kim likes the rain, but Ben does not (keep, outside in the rain with an umbrella each or without). Poster row 1: **Kim dances, and Mia sings.** with its float picture; the other rows keep.
- "Great driving!" → "Great work!". a0: Mo and Bolt watch TV before the parade: write it naturally.
Check every other line the same way. Chinese in real textbook Chinese; names stay in the Chinese text. Mo, Bolt and animals are never he/she/it in the narration, except "it" for things.

## Limits
About 8 to 9 minutes. Short natural sentences. Nothing dashed or semi-transparent. ES2017. Pause/Play, Back, Again, the rest point with the green 继续 button, tap AND drag everywhere, wrong pick explained and the sentence read again: all as now. Reset everything a channel changed when the child goes Back or replays.

## When done
Run voices (mk.sh), all1.sh for laptop, phone, tablet and wide (own ports), rest.js, sideways check; look at every -end picture yourself in contact sheets (node ../sgg/sheets.js SIZE WIDTH REGEX OUT.png shots3) and judge: is it varied? does it make sense in real life? do picture, words and sound agree? Fix, then report shortly: what changed, test numbers, anything not done. Another agent is working in sgl at the same time: at most 3 browsers at once, and split slow runs.
