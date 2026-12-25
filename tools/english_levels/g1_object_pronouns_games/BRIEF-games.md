# Brief for the helper: Grade 1 level 7, four games + ending + song. "Help Me!" 《泡泡里是谁？》 (g1-object-pronouns)
P = /tmp/claude-0/s/080531626677/scratchpad. Read first: `/home/user/learningenglishfun/CLAUDE.md` (strict, also the newest rules: the answer itself causes what happens; everybody who should do the verb is seen doing it; things that work together touch each other), the plan `/home/user/learningenglishfun/tools/english_levels/grade1-l7-plan.md` (approved; the four games, found things, ending and song are described there) and `P/if/BRIEF-games.md` (general rules, tests, hand back).
Model: the finished level 6 games in `P/ifg` and the song in `P/ifs` (+ `P/asr/a.py` = recognizer).
**Your folders:** `P/igg` (copy the sources of ifg, no old sounds or pictures) and `P/igs` (copy of ifs). Do not touch: the repo, `P/ig` (my shared art; wishes into the report), `P/igl` (my lesson), older folders. No git, no artifacts, nothing live. Never delete with wildcards.
In igg/build.py load after ../if/walkie.js: `../ig/bubble.js`, then your own art; css `../ig/bubble.css`. Own tag prefix `t-1b` + a..d, page title "Help Me!", subtitle "人称代词（宾格） · 一年级语法".

## Teaches: object pronouns after the verb
me, you, him, her, it, us, them. him = king, Grandpa, Dad, wizard, farmer, boy; her = queen, Mom, Grandma, captain, girl; it = things only; them = a group; Kim, Mia, Ben only say me / us / you. NOT here: my, your, his; "to him", "with her". `her` is only an object here. Never show or say a wrong sentence ("helps he"): a wrong word never joins the verb, it bounces off.
Explanations use: pronoun, verb, "after the verb", "gets the action", speaker, listener, "one man", "one woman", "one thing", "more than one".

## Shared art `P/ig/bubble.js` (pictures: P/ig/a.png, b.png; `CSS=all.css BASE=ifl/lesson.html JS=bubble.js node sheet.js a.txt a.png`)
act48(verb, a, b, {flip, still}) a does it, b gets it: hugs, helps, splashes, pulls, pushes, calls (b also "girls", "boys", "ducks", "friends"); game 4: a wrong pick simply plays act48(verb, b, a). per48(w,{L:[x,y],R:[x,y],arm,face,wet,foam}) person whose hands reach a place; snt48(subject, verb, object, {fs, hide, hot, end}) sentence card; bbl48(r, inside), inb48(r, w) somebody in a bubble; hil48(w,h) foam hill; wig48(), drp48(), cart48(w); prn47("him") pronoun card in its colour; dsh48() = Grandpa at the dishes; SFX.bub48, pop48, wat48, tug48.
SECRET: Grandpa in an apron with pink gloves and a foam crown is the solution of my lesson (he is in the foggy bubble). In the games he may appear only in the ending. Why there are so many bubbles (dishwasher with one WHOLE bottle of soap) is found out in your ending.

## Games: exactly as in the plan, 4 rounds each, one tap per round, one mission, no Next stops
Opening = one short task sentence. After a mistake: something funny, one sentence of explanation, the sentence is read again, pick again. Nothing semi-transparent or dashed. The four games must look different (roofs at day, foam street, steep street at sunset, film studio) and play differently.
Game 1 "Help her!" / "Catch it!" / "Help them!" / "Help him!": bubbles float, but slowly, tap areas at least 60 px on the phone. Game 3: make the speaker plain to see (speech tail from the mouth; three tails for "us"). Game 4: the question "Who gets the action?" is read each time; the two people stand clearly apart; doing it reversed is the funny part, then "She pulls him. Him comes after the verb: he gets the action."

## Ending, song
As in the plan. Song: 1960s soul with hand claps, sung floating in bubbles over the town at night, about 20 s, singers in turns, no harmony, free voices, every line right in the recognizer, alone AND in the mix. The matching picture is on the stage while a line is sung. Teaser for level 8: "My plate!" "Your plate?" and one little red shoe under the plate.

## Voices
Jenny ('t', -16%) reads every task, question, explanation and right answer. Characters: at most a short fun line now and then.

## Hand back
Fast at 4 sizes, every game once SLOW with wrong picks, mash, pause, party, jump; at most 2 browsers (1 while the site check `P/full3.log` is still running, i.e. as long as its last line is not "all checks passed" or "SOME CHECKS FAILED"); every command under 5 minutes, parts in parallel. LOOK at every round, right and wrong, phone and laptop. Build `P/igg/games.html`. Short report.
