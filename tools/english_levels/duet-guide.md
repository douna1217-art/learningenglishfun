# Guide for the second session ("Duet"): how to make levels that Donna accepts

Read CLAUDE.md first (all rules), then this page. The coordinating session gives the tasks and checks every piece; Donna decides. Nothing goes to `main` from here.

## Steps (a new step starts when two pieces in a row needed only small changes)
1. **Plans** of levels, one at a time.
2. **Shared art** of a level: characters and scenes drawn from an approved plan.
3. **One game** of a level, then all four games.
4. **A lesson**, then a whole level.

For every piece the coordinating session sends back: what was good, what must change and why. Add each new correction to the list at the end of this page, so it happens only once.

## A plan is ready when all of this is true
- [ ] Standard, known, new, left for later, difference from every level on the site with the same topic.
- [ ] The rule as one or two short questions the child can ask in the same order every time ("Look before: to, for, with? whom. No? Look after..."). Try the steps on EVERY question; one wrong result means the steps are wrong.
- [ ] Every lesson scene: strange start, what the child does (a different action each time), the rule, the question that leads on.
- [ ] Every question of every game is written out: sentence, answer, why a child would hesitate, what the picture shows when right, what it shows when wrong.
- [ ] Exactly one answer fits (say every option aloud in the sentence).
- [ ] A wrong pick shows the wrong MEANING: "The girl feeds the dog who fixes bikes" shows a dog with a wrench.
- [ ] The picture does not give the answer before the pick; position, length or habit don't either (mix the directions).
- [ ] The four games are played in different ways, and one game's result is used in the next.
- [ ] For a mystery: a table of all friends and all clues; any two clues still leave two friends.
- [ ] Time and cause make sense: who did it, when, why, would somebody really do this?
- [ ] Not used before: `grep -ril "WORD" tools/english_levels site/english` for the idea, the song style and the title.
- [ ] No phonics; no he/she for named friends; no Chinese in the narration; no translation of example sentences; one singing voice.

## Good and bad
| Bad | Why | Better |
|---|---|---|
| Read a sentence, tap one of three cards, five times | a worksheet | everybody who fits the sentence comes and sits down; two on one chair, it tips over |
| A letter buried a year ago speaks of a kite stuck today | impossible | the box was buried last evening |
| "rides a bike": a girl stands beside a wheel | the verb is not seen | she sits on the bike, feet on the pedals, the wheels turn |
| Two rabbits fall out of a hat for "whose his kite" | the joke has nothing to do with the rule | his and whose want the same chair, only one can sit |
| who = first card three times in a row | solved by position | change sides |

## Before you build pages (from step 2 on)
- Look at the newest finished level (k_end_marks) for build, voices and checks; don't start from an old level.
- Work in your own branch, only in the folder of your level. Relative paths in scripts, no paths of your own machine.
- Look at screenshots of every scene and every round, right and wrong, at 390x844, 820x1180, 1366x690, 1920x1000. Write what you saw, not that it "should work".
- Hand over: branch and commit, what is done, what is missing, what you are unsure about.

## Corrections so far
1. 2026-12-31, levels 1 and 2: eight games were all "read and tap a card"; story time was impossible; verbs not visible; a rule broken by our own sentence (the mouse THAT has a banana, but Mo has a name).
- 2026-12-31, art of level 2 (art2.js): good: one object, hands reach their things and a list proves it. To change: a thing in the hand never covers a face; tool, hand, head and wheel stay apart; nothing ends below the stage; who walks moves the feet; the action fills the stage (small pictures get tiny on a phone).
- 2026-12-31 (owner): English grammar only. No comparison with Chinese in plans, lessons or games, and no Chinese sentence on the stage. Show a rule with two English sentences whose pictures differ. The summary poster has a picture in every row.
- **A wrong word never stays in the sentence** (the owner's rule, 2026-12-31, for every level from now on): it goes into the gap, shakes, and falls out, and the gap is empty again while the voice explains the mistake (`.drp4` in `tools/english_levels/g4_relative_pronouns_1/v3/lesson4.css`).
- **A gap is never read as "underscore"**: in the text for the voice every gap (`___`, any length) becomes a pause of one second; `scan.js` stops the build when an underscore is left.
- **Never ask for a word when half of the answer is already there**: if "with" is lit in the sentence, "with ___" gives whom away. Let the child choose "with whom", "with who" or "who".
- **Words the picture lights up are lit in the text below, too, in the same colour** (the lamp "to" is yellow, so "to" in the caption has the yellow ground).
- **A name beside a thing is misread as the one who gets it**: show who lends or gives what to whom with the giver, the thing and an arrow. A dog has a long muzzle and hanging ears, so that nobody takes it for a cat.
- **The child does every step of a task**: if a sentence has two pairs, the child ties both; the game never does the second one alone. The happy ending (the kite comes free) starts only after the sentence has been read, so that the picture agrees with the words.

## Sound words: what the recognizer writes for a good recording (checked 2027-01-01)
The main session made the same lines again, and compared a real "Boo" with "Ooh". These are right, not "not sure":
- Ana's "Ooh!" is written "Boo" or "poo"; the sound itself is different from her real "Boo" (no low hum before it).
- "Beep" is written "Beat", "B" or "Pete"; "Phew" is written "few" or "hue"; "Ding dong" cut in two gives nonsense, so test it as one piece.
- A repaired Brrr is about 0.7 seconds long, a hum (low 1.0), written "Buh", "Buhr" or nothing. The spelled one is written "B.R.R.".
Mark as wrong: letters with dots or spaces ("S. H."), a word with other sounds (not only a changed first or last consonant), or silence where a word should be.
