# Brief for the helper: Grade 1 level 2, four games + ending + song. "Who Is the Winner?" (g1-proper-nouns)

Read first: `/home/user/learningenglishfun/CLAUDE.md` (all teaching rules, they are strict), then the finished level 1 games in `P/iag` (P = /tmp/claude-0/s/080531626677/scratchpad), which are your model.

**Your folders:** `P/ibg` (games; I copied iag's sources there, change everything that belongs to level 1) and `P/ibs` (song; copied from ias).
**Do not touch:** the repo, `P/ib/sport.js` (shared art, mine; tell me in your report if you need a change, put game-only art in your own file), `P/ibl` (my lesson), `iag`, `ial`, `ias`, `ia`.
No git, no artifacts, nothing live.

## What the level teaches (L.1.1.b proper nouns, L.1.2.a capitalize names of people)
- common noun: `girl`, `boy`, `teacher`, `farmer`, `doctor`, `baker` = any girl... small letter.
- proper noun: `Mia` = the name of ONE special person, capital first letter, also in the middle or at the end of a sentence.
- NOT here: possessive 's, names of places, holidays, days/months, titles (Mr.).
- Children know from level 1: noun = names a person, place, animal, thing. K: capital for the first word and I.

## Story
Sports Day. A dark blur (`zip40()`) crossed the finish line first, nobody saw who it was. The golden cup has an empty name plate. The winner is the little magpie of level 1 (`pie39`), which has no name of its own. **Never show or mention a bird before the ending**, also not on the start screen.

## Shared art: `P/ib/sport.js` (load it right after ia/town.js; see the pictures in P/ib/sheet.png)
`kid40(name,o)` front, `sid40(name,{run:1})` side, names N40 = Mia Kim Ann (girls) Ben Sam Max (boys); `kidn40`, `wrd40(word,{k:"com"|"pro",big:1})`, `nam40`, `tag40`, `std40({night,empty})` stadium (track y 240-330), `fin40(x)`, `zip40()`, `shr40/shk40(name,{gap:1})` shirts, `spk40({on})` loudspeaker, `cup40(name|"")`, `pho40(0..4)` finish photo that gets clear piece by piece, `sha40` silhouette. From level 1: `ppl39` (teacher farmer doctor baker), `cow39`, `pic39`, `pie39`.

## Four games, 4 rounds each, ONE decision per round (one tap), one continuous mission each
General: opening = one short sentence with the task, play starts at once; no rule before a mistake; a tap is accepted while the voice reads; wrong pick = something funny really happens on the stage, one sentence explains THIS mistake, the sentence/word is read again, child picks again; right pick = no explanation, the game simply goes on; no Next button between rounds; every pick is acted out. Question sentences 3-5 words, no Chinese translation of them; Chinese only small, for how to play and for the explanation. Shuffle positions so the answer is not always in one place.

1. **Loudspeaker** 大喇叭: a player is missing. The big screen shows WHO (picture with that child's name tag, because the child cannot know a name from a face). Two or three loudspeakers with words, e.g. `girl` / `Mia` / `Ben`. Right: only Mia runs out and kicks a ball into the goal. `girl`: Mia, Kim and Ann all rush out and pile up ("Girl can be any girl! Which word is the name of this girl?"). A wrong name: that child comes out, waves, goes back.
   To keep it more than matching: the tag on the screen is shown, then covered (the child must remember), or the loudspeakers must be read. Your choice, but it must be understood at a glance.
2. **T-shirt cannon** T 恤大炮: a shirt with a gap (`shk40("Mia",{gap:1})`), two letter balls m / M. Voice: "Mia". Tap a letter: it goes into the cannon, bang, the shirt flies onto the child. Small letter: the shirt comes out tiny, Mo the mouse wears it and dances. Then the explanation "Mia is a name. A name begins with a capital letter." Never print the wrong form (no "mia" anywhere): the tiny shirt has no text. **One of the four rounds must need the other answer**, otherwise children only tap the big letter: e.g. a shirt for ANY boy with the word `boy` (voice: "This shirt is for any boy.") where the small b is right and a capital makes a giant shirt that covers the boy like a tent.
3. **Catch the Blur** 追黑影: a side view that scrolls, a child runs (`sid40 run`), the blur is ahead. At each gate three lanes with words, tap the lane with the NAME of one person: `boy` `Sam` `teacher`. Right: jumps the hurdle, gets closer. Wrong: foam pool / trampoline bounce back, one sentence why. One round may turn it round ("any person": tap the common noun) if it stays clear. In round 4 the child nearly touches the blur and something falls: a black and white feather (`ftr39`).
4. **My Funny Sports Day** 我的搞笑运动会: the child is the film director. First tap: choose who acts (pig, cow, teacher...; free choice), then the sentence gets its missing first letter IN THE MIDDLE or at the END: "The cow dances with _en." letters `b` / `B`. Verbs that can be drawn (dances with, runs with, jumps with, sings with). The picture shows exactly these two characters doing exactly this. At the end the four scenes play as a film, each sentence is read aloud. Common sense: sports field actions.
Clues between the games (`clu39` style, one tap): after game 1 pho40(1), 2 pho40(2), 3 the feather, 4 a last shadow. After each: one runner says "It is not me!" (Mia, then Ben, then Kim). No clue may say "bird".

## Ending
pho40(3), then tap: pho40(4). It is the little magpie! The loudspeaker calls "Bird!": ten birds fly in ("Me! Me!"). It needs its own name: the child taps one of three (Pip, Dot, Zip: free choice, all right), then one tap m/M style: the first letter for the cup, small or capital (e.g. p / P). Now the loudspeaker calls the name: only ONE bird comes to the podium. Celebration, the name on the cup, the shirt and the party banner. Last: the cup is suddenly gone: "Whose cup is it?" is NOT asked yet; just "Oh no! Where is the cup? See you next time!" (level 3 continues).
Never he/she/it... for Mia, Kim, animals etc. where the names do it as well.

## Song (`P/ibs`): stadium cheer, "stomp stomp clap", about 20 s, plays through without a stop
Singers take turns (girl, then the others), NO harmony, free edge_tts voices, own new tune, strong beat with stomps and claps, cheering crowd at the end. Its text is the rule: e.g. "Girl, girl, any girl! Mia, Mia, one special girl! Boy, boy, any boy! Ben, Ben, one special boy! A name begins with a capital letter..." The child's chosen name is on the big screen in the scene (not sung). Dance matches the style (stomp, clap, wave, a human wave in the stand). Check every word with the recognizer: `cd P/asr; python3 a.py ../ibs/song_plain.mp3 ../ibs/V.wav`.

## Lessons from the review of level 1 (do it right the first time)
- requestAnimationFrame loops count time only while `!paused` (run37, arc34 are already fixed); Pause stops everything incl. voices.
- `note("")` at the start of every pick, so an old explanation never stands beside a new pick.
- No character covers a word or the sign it is about; feet not hidden by cards; the picture that belongs to a sentence is fully visible.
- Start screen gives nothing away.
- Phone: tap targets at least 46 px high, texts at least 13 px.

## Tests (same scripts as in iag, adapt them): all must be 0 fail
fast at phone 390x844, tablet 820x1180, laptop 1366x690, wide 1920x1000; each game once at real speed (SLOW=1), mash.js, pause.js, party.js. Run in parallel (4 cores; I use the machine too: at most 3 at once). No sideways scroll. LOOK at the screenshots of every round, right and wrong, at phone and laptop, and correct what you see.

## Hand back
A short report: files, list of all items and answers, song text, test results with numbers, what you are unsure about, wishes for sport.js. `P/ibg/games.html` must be built (preview with base64 audio) and any step of the top bar / any game card must be able to jump there.
