# learning-english-fun.com: how we build things

A kids' English and math site. The owner reviews in Chinese: report in Chinese, with short progress lines.

## Working rules
- Develop on the session's `claude/...` branch. Push to `main` only when the owner says 上线 (or the same in other words).
- Go live like this:
  1. `git fetch -q origin main && git merge-base --is-ancestor origin/main HEAD`
  2. `NODE_PATH=/tmp/jsd/node_modules:$(npm root -g) bash tools/run_all_tests.sh`. The last line must be "all checks passed".
  3. `git checkout -q -- tools/audit/`
  4. `git push origin HEAD:main`
  5. Poll the live site with `curl -L` and `?nocache=$RANDOM`.
- The live site is built by Tencent EdgeOne (free edition) from `main`, usually within ten minutes. When the site stays old after a push, the build failed: only the owner can read the build log in the EdgeOne console.
  - The build machine's disk is small, and it holds the whole repo plus a copy of `site/`. On 2026-12-27 it was full ("No space left on device") with `site/` at 1,028 MB and `tools/` at 275 MB. So keep big files that the site does not use off `main`, and move the level audio (388 MB) to the media bucket before many more levels are added; ask the owner first.
  - It was full again on 2026-12-30 with `site/` at 1,236 MB (1,156 MB had worked the day before). So the spoken files of the levels are 32 kbit/s now, the songs stay as they were (the owner compared both by ear). After every `SITE=1` build run `python3 tools/shrink_voice.py LEVEL-ID`. Before that, add its lines with sound words (Achoo, Brrr, Hm, Psst, Zzz, Boom) to `tools/shrink_voice_keep.txt`: they lose too much when they are made smaller ("Shh!" is found by itself). Keep `site/` below 1,150 MB.
  - Two more builds failed on 2026-12-30 with a smaller `site/`. EdgeOne's program (npm package `edgeone`) copies the whole site to `.edgeone/assets`, unless that folder is there already. So the build command in `edgeone.json` MOVES the site there, which needs no second copy (tried with their program: the same files come out). The build starts inside `site/`, so `site/edgeone.json` is the one that counts (the one in the root does the same for a build from the root). With it the build of 2026-12-31 worked in under four minutes, with `site/` at 1,075 MB. Don't delete these files.
  - EdgeOne keeps every deployment, and all of them together may take 5 GB (about 1.1 GB each, so only about four fit). When it is full, the log says "Build artifacts size exceeds the limit. Please delete some deployments to proceed." (2026-12-29). Only the owner can delete old deployments in the console (构建部署); never the one that is live now. Before a push to `main`, wait until the owner says that the oldest one is deleted (on 2026-12-31 the push came first and the build failed; after deleting, 更多 → 重试 on the failed one works without a new push).
  - Other limits per build: 20 minutes, 20,000 files (`site/` has 5,134 since the voice files are packed), 25 MB a file.
  - The math games' original recordings (`tools/voice_clips`) are in the branch `voice-clips-archive`: never delete that branch. Get them back with `git fetch origin voice-clips-archive && git archive FETCH_HEAD tools/voice_clips | tar x`; commit new recordings to that branch, not to `main`.
- **Voice files are packed** (all levels, 2026-12-31): `tools/pack_voice.py LEVEL-ID` puts all lines of a page into one file (14,858 files became 219; songs stay single), after the `SITE=1` build and `shrink_voice.py`. The page keeps its addresses (`audio/LEVEL/L-a0.mp3`); the program `tools/english_level_kit/voice-pack.js` stands in the page and fetches single lines by byte range. After a change of that program run `--refresh`. `--unpack` gives the single files back unchanged.
- Backup for the owner: `tools/backup_to_drive.py` copies the repository and the story books' pictures and voices (about 22,400 files, 5.5 GB, only in the Tencent bucket) to an external drive. It can be run again and fetches only what is new.
- **No phonics (自然拼读) for now** (the owner's standing rule, 2026-12-29): no levels, games or plans about letter sounds or sound spellings (sh, ch, th, silent e, ai/ay, vowel teams) in any grade, until the owner asks for them. Grade 1 ends with level 23.
- Discuss new games, big redesigns and new books in chat first. The owner previews every new game before it goes live.
- **Always work together with a helper agent**, on every job (the owner's standing rule): split the work at the start, and if the main session made a part alone, a helper checks it.
- Build every new level together with a helper agent: the main session makes the animated lesson and the shared art, the helper makes the four games and the song from a written brief (the approved plan, the shared art, the game rules below). Then each checks the other's part.
- **Give the second session ("Duet") work it can do, and train it** (the owner's standing rule, 2026-12-31): the main session hands out the tasks, checks every piece and sends back what was good and what must change. Its guide, steps and list of corrections: `tools/english_levels/duet-guide.md`.
- Test like a real child before handing over:
  - type key by key, drag, click through the whole flow;
  - at phone 390×844, tablet 820×1180 and laptop 1366×690;
  - send screenshots.
- Never `git add -A` on the whole repo; add named paths. Keep the repo root clean; previews go in the scratchpad.
- Commands for the owner's terminal must be ONE line starting `cd /Users/nadou/Desktop/learningenglishfun && ...`.
- Never ask the owner to paste keys in chat; keys go only into hidden prompts in their terminal.
- ES2017 only. Original games only. Stop and ask when the owner says 停止 or stop.

## Look and feel
- Never use Google Fonts: they are blocked in mainland China. Every page loads the site's own fonts (`<link href="/fonts/fonts.css" rel="stylesheet">`). Don't load scripts, styles or pictures from other outside sites that are blocked there either. `tools/local_fonts_test.js` checks the fonts.
- Nothing dashed or semi-transparent, except a dashed outline where a ten or hundred was moved.
- The pet stays visible top-left. Keep the frog's colour. Keep the 🔔 button. Don't change the homepage hero.
- The holiday 春节 is always "Chinese New Year" (or "Spring Festival"), in every lesson, game, song and book. Never use the name with "Lunar".
- The site stays English-focused: books get no Chinese labels, and Chinese text uses natural school-textbook terms.

## Teaching rules (lessons and games)
- Plan every level from its grade's standard, and from the grades around it. Each plan says:
  - which standard it covers (code and wording, checked against a source);
  - what children already know from the grade before (review it briefly, don't teach it again);
  - what is new in this grade;
  - what is left for the next grade, and how it differs from any level on the site with the same topic.
  The Grade 2 plan is in `tools/english_levels/grade2-plan.md`.
- Every plan, from its first version, is built to be engaging:
  - the lesson opens with a question or mystery the child wants solved, gives clues along the way, lets the child guess and act, and answers it at the end;
  - **every scene of the lesson makes the child curious, not only the opening** (the owner's standing rule): it starts with something strange, hidden or unexpected, the child guesses or tries first, then the answer comes and shows the rule, and the scene ends with a new question that leads into the next one;
  - the games are fun and highly interactive: the child acts directly on the stage, every pick (wrong ones too) makes something happen, and the four games play differently.
- **Every lesson is varied**: never one place and one kind of shot from start to end. Each lesson changes between at least three or four kinds of scene (for example a detective film, a concert, a magic show, a news broadcast, a comic page, a quiz show), each with its own look, sound and way for the child to act. Use close-ups and wide shots, day and night, and let the characters talk to each other instead of one voice explaining. The scene must fit the idea it teaches, and one story holds the lesson together.
- **Common sense first**: before drawing or writing anything, ask "would somebody really do this here?". The action, the place and the things in the picture must belong together, in lessons, games and songs. On a parade float people sing, dance, play the drum, wave a flag or blow bubbles; they don't read, draw, sleep or eat soup there, and nobody draws or reads on a bike. If a sentence doesn't fit the place, change the sentence or the place. Animals may act like people, but in places that fit. **Cause and effect are real, too** (a lamp cannot pop corn, a hot stove with a pot can): check every "because" and "so" with "does this really happen?".
- **Nobody asks for a thing they already have.** Before a character says "Bring me that umbrella!", check the picture: the hands are empty, and it is plain why the near one won't do (it is torn, a crab lives in it).
- **Before, during and after an event look like real life** (the owner's rule):
  - before the show nobody stands on the stage in front of the guests: the actors get ready in the dressing room behind the stage (`dre60` in `moon.js`), the others wait on the grass or in their seats;
  - after the show people eat, drink and rest somewhere else (a table in the garden, `out60`), never on the stage. Nobody eats, sleeps or combs the hair on a stage;
  - the picture shows the time with something that cannot be misread: the closed curtain, the lamps and the song, the board "The End" and the empty seats. A small thing like flowers on the floor is never the clue. Pictures to choose from differ at first sight.
- **No long waiting in a game**: when the child has to wait for a moment, it comes after about two seconds, and something moves meanwhile (the curtain shakes), so nobody thinks that the game is broken.
- **Cats and dogs are pets: they walk, run and stand on four legs** (from the side) or sit (from the front), most of all beside people. Never upright on two legs (`qud46`, `sit46` in `tools/english_levels/shared/quad.js`).
- **The grammar rule is taught clearly** (the owner's rule: "students need clear grammar rules"). A story, a clue or a funny picture never replaces the rule. For every point the lesson:
  - names it with the textbook term (preposition, noun, conjunction);
  - says the meaning in one plain sentence;
  - shows how the sentence is built, with an example whose parts are lit up and labelled (before + the show = preposition + noun), and where the words stand;
  - says how to choose between words that are easy to mix up ("Is the show over? Then: after");
  - has the rule on the screen as a formula while the voice says it, with the grammar explanation in small Chinese letters, and once more on the summary poster.
- **English grammar only, no comparison with Chinese** (the owner's rule, 2026-12-31): a lesson, game or plan never explains a rule by saying how Chinese does it, and no Chinese sentence stands on the stage. Show the rule with two English sentences instead (the relative clause moves from the boy to the girl, and the red hat goes with it).
- Teach before asking, one thing at a time, then practise it right away. Go from easy to hard and mix everything at the end.
- **Games practise, the lesson teaches** (for every new game; the levels made before level 14 stay as they are):
  - a game never teaches the rule again before the child has tried. Its opening is one short sentence that says the task (what to do, not the rule), and play starts at once;
  - teaching comes only after a mistake: first something funny happens, then one sentence explains this mistake, the voice reads the sentence again, and the child tries again. A right answer gets no explanation: the game simply goes on;
  - a game must not feel like a worksheet (read, choose one of two, press Next, again and again). The four or five sentences are one continuous mission with a goal and an ending, without a "next question" stop between them, and every right or wrong pick changes what happens in the story;
  - the four games of a level are played in really different ways (steer, chase, build, search...). The grammar is how the child moves the game forward, not a question that blocks it.
- **In a game the answer itself causes what happens**: sentence, choice and action belong together. A frog that eats the fly with the word "He" has nothing to do with "The king sings"; on the walkie-talkie "She sings!" really brings the queen on the stage. Test: if any other sentence could stand there and the game would play the same, change the game.
- **Things that work together touch each other**: a rope runs unbroken from the hook of the cart into the hands of the one who pulls, a hand holds the thing it carries, wheels stand on the road, also while they move.
- **Everybody who should do the verb is seen doing it**, the right answer first of all (She waves: the queen's hand is up and moves). Look at the picture of every round before handing over.
- **"Sit down" looks like sitting, never like kneeling** (the owner's rule): the body rests on a real seat (log, stool, chair), the knees are bent in front, the lower legs hang down to the feet on the ground (`sit64` in level 20). When everybody is told to do something, everybody in the picture does it (nobody stays standing), and they do it after the words, not before.
- The whole side or thing that looks like the answer can be tapped, not only its middle, and the words name exactly what the child sees (a cloud is not called "the hill"). A game must be understood at a glance and answered with one tap: no separate "check" or "light" button after the choice, and a tap is accepted at any time, also while the voice is still reading. When the pick is right, the missing letter or mark appears in the word or sentence at once, small letters as well as capital letters.
- **Every place the child can tap says on the picture what it means** (a sign "Now", a sign "Later"), and the task sentence names the tap ("Now? Tap Dino! Later? Tap the bag!"). After a mistake it must be plain that the same question goes on: the explanation says what to do, and the place to tap waves.
- **The child understands why** (the owner's rule): a game first shows the situation (who, where, what for: "Dino goes to school. What does Dino need now?"), and after the pick one short sentence gives the reason, cause and result ("It rains now. Dino needs the umbrella now!"). What is prepared early pays off later in the game. Signs and labels on the stage are in English only.
- No hints before the child answers. A wrong pick is explained, then the voice reads the sentence again (never only "Listen again"), then the child picks again.
- Keep each game question to one or two actions. The child's effort goes into the grammar, not into working the machine.
- Chinese is only for how to play and for the grammar explanations, in small gray letters. **Example and question sentences get no Chinese translation**, in lessons (inside a Chinese caption the example stays in English) and in games, also not after a right answer. The picture must show what the sentence means, so check every sentence against its picture.
- **Pictures, narration and on-screen text must always agree.** If the narration says "two children", exactly two children appear. Count words in sentences and signs ("two foxes") must match the number drawn, and the answer explanations must say the same number.
- **Sizes agree with the words, too**: "as big as a house" means the same height on the same ground, side by side; "a little bed" is really little beside the one who sleeps in it. Far things are drawn smaller than near things of the same kind (the flag beyond the river is smaller than the flag on our side).
- Every example sentence gets a matching animation and picture.
- **What the narration says is heard, too**: when it says "music", "the music stops", "somebody sings" or "boom", the child hears it at that moment. In musical chairs the music plays first and stops exactly when the voice says so (`mus46` in `tools/english_levels/shared/break.js`).
- The action itself must be easy to see: a verb like chase, follow, run or walk needs characters drawn from the side (`side21`, `chase21`, `walk21`) with moving legs, who really travel, one behind the other. A front view that only tilts or hops is not enough.
- A sentence with am, is or are + adjective has no action, so its picture stands completely still, like a photo (no blinking, no waving). Only a sentence with an action verb moves.
- **The picture shows an adjective at first sight** (the owner's rule), also small and on a phone: shy = both hands really cover the face, red cheeks, a peek through; big = beside something small. A changed mouth or look alone is not enough. Move close to the face when the feeling is in the face.
- Follow what pictures usually mean: a gray or faded picture means long ago, a colorful one means now. Never show the past in color next to a gray today. If something loses its color in the story, let the child watch it happen.
- A label or explanation sits right under the words it explains ("Who or what?" under "The bear"), in the same colour, never in the middle of the stage.
- **Learned words stay on the screen** (the owner's rule for vocabulary groups): each new word of a group flies to the side and stays there with the earlier ones (teacher, farmer, doctor, baker); at the end of the group all pictures with their words appear together and are read once more.
- **The words at the side belong to the part that is being taught now**: when the scene or the topic changes, the side starts empty again. Words from an earlier part are not carried over; if the new part has nothing to collect, no board appears.
- One example is not enough for a new idea: explain it fully with two examples, then let the child point out the parts in a third, then build a fourth.
- Explain a rule one case at a time, each with its own example. For instance, the y rule:
  - vowel + y → just add s (toy → toys);
  - consonant + y → change y to i and add es (baby → babies).
- **One grown-up woman's voice teaches** (Jenny, -16%): she reads every explanation, question, answer and rule in the lesson. Mo and the other characters may say a short fun line now and then (at most one in a scene), never the grammar.
- **The break in a lesson is one step**: the question stands on the lesson page, and one tap on "I am ready! Go on! 继续" plays straight on into the next scene. No second Next button, and no way back over the start page.
- **Sound words are heard as sounds, never spelled** (the owner's standing rule: find them yourself and give them the right sound, without being asked):
  - the voice spells "Sh!" as "S, H" and "Hm" as "H, M", and reads "Brrr", "Psst", "Achoo", "Ssss", "Fffff" wrongly too;
  - every new `build.py` starts with the check from `g1_dates_games/build.py`: `tools/english_levels/fixono.py` finds every sound word, puts the real sound into the mp3 (no time changes), cuts it out and listens to it alone. A wrong or unknown sound word stops the build;
  - an unknown one ("Pfft") is taught to `fixono.py` first. Sound words that are real words (Moo, Boom, Vroom) are checked with the speech recognizer.
- Narration is slow. One Pause/Play toggle sits below the stage.
- Narration never says "blank" for a gap in a sentence: the voice pauses there (about one second) instead.
- **A wrong word never stays in the sentence** (the owner's rule, 2026-12-31, for every level from now on): it goes into the gap, shakes, and falls out, and the gap is empty again while the voice explains the mistake (`.drp4` in `tools/english_levels/g4_relative_pronouns_1/v3/lesson4.css`).
- **A gap is never read as "underscore"**: in the text for the voice every gap (`___`, any length) becomes a pause of one second; `scan.js` stops the build when an underscore is left.
- **Never ask for a word when half of the answer is already there**: if "with" is lit in the sentence, "with ___" gives whom away. Let the child choose "with whom", "with who" or "who".
- **Words the picture lights up are lit in the text below, too, in the same colour** (the lamp "to" is yellow, so "to" in the caption has the yellow ground).
- **A name beside a thing is misread as the one who gets it**: show who lends or gives what to whom with the giver, the thing and an arrow. A dog has a long muzzle and hanging ears, so that nobody takes it for a cat.
- Each game item has only ONE answer in its tray that fits.
- Use academic language in narration, rules, questions and explanations: apostrophe, singular noun, plural noun, suffix, silent e, consonant, vowel. A cartoon nickname (like Hook) is said once, when the character is introduced. Chinese uses the textbook terms too (撇号, 单数名词, 后缀).
- Answer buttons and boxes show only the rule, never a worked example (that gives the answer away). Practise one suffix at a time; don't mix suffixes in one round.
- In spelling questions, show only the base word (stop), never "stop + ed": children read it as the right spelling. The suffix sits on its own (a tail, a wagon label).
- Choices shown side by side must look clearly different (colours included).
- Numbers are not adjectives. Use only pronouns that were taught.
- Every lesson ends with a summary poster (like Level 4's "Bolt's TIME MAP"): one row per idea; each row first says what it means, then its clue words, then the rule with an example, lit up one by one as the narration reads it. It goes at the end of the lesson, not in the game. **The poster is pretty and has pictures** (the owner's rule): a title bar with the characters, and in every row a small colorful picture of the example, the rule in colored labels and the example sentence, never rows of text only (`pstG4` in `tools/english_levels/g4_relative_pronouns_1/v3/lesson4.js`).
- The games of a level end with a party: a song of about 20 seconds made from the level's own rule, with its own tune, and the characters sing and dance. The song plays through to the end without stopping: a stop that waits for a tap looks like the end of the song.
- **Songs take turns in style**: each new level's party song has a different style from the ones before it (for example disco, rock and roll, samba, funk clap-along, hip-hop beat, reggae, country hoedown, marching band). Always happy, with a strong beat children want to dance to. The dance and the scene match the style.

## Page layout for English Skills levels (lesson + game pages)
Reuse `tools/english_level_kit/`.
- **Wide screens** (min-width 900px and landscape):
  - picture on the left, text and questions on the right;
  - the stage is as big as the screen height allows;
  - copy `wide-game.css` into game pages and `wide-lesson.css` into lesson pages;
  - phones and tablets keep the single column.
- **Start screen**: use `hero.py` (CSS from `hero.css`, JS from `hero.js`).
  - The screen is centred, full width, dark purple with turning rays and twinkling stars.
  - The level's own characters sit on the left.
  - On the right: a big outlined title, the four games as numbered cards, a yellow Start button with a glowing ring, and "Watch the lesson".
  - The Start button must not move: the glow is a box-shadow, so automated clicks work.
- Check every new page for no sideways scroll at all three sizes, and at 1920×1000.
