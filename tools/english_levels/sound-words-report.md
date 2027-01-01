# Sound words in the 18 old Grade 3 pages: what was heard (2026-12-31, Duet)

How: every spoken line was cut out of the voice packs (tools/pack_voice.py --unpack, in a copy). Where the page has word times (WB, the 9 lessons), every sound word was cut out on its times (fixono's window: start - 30 ms to next word - 40 ms) and tested alone and in its line with sherpa-onnx 2.0.4 + whisper base.en, plus fixono.feel() with the limits of check() for breath and hum words. The 9 game pages have no word times (var WB = {}): their whole lines were heard, and the sound words written on the page were matched to the lines by text.

Not done here: new voice for any word. speech.platform.bing.com is refused (HTTP 403) by this environment's network settings, so the corrections are voiced by the Code session.

Result: no sound word was clearly read as letters. 110 files, 31 pairs of voice and word, are right (list at the end of sound-words-report.tsv). 40 rows are "not sure":
- Ooh in g3-abstract-nouns (games, about 27 lines, e.g. g-w_baby "Ooh! A baby!"): the recognizer writes "Boo" in every one. Please listen to one: if the voice really says "Boo", all of them need the new word.
- Beep (6 lines in the lessons of plurals, address-commas, irregular-verbs): heard as "Beat" or "B".
- Brrr (2 lessons: heard "Buhr"; g3-conjunctions-2 game g-n2_cold2_0: nothing heard before "The water"). Earlier levels got a real brrr from fixono; these did not.
- Ding dong (g3-abstract-nouns-lesson L-bq2ok: "Dane Dung"), Phew (g3-conjunctions-lesson L-a3: "hue"), Achoo (g3-address-commas game g-mo3: "A chute"), Shh (g3-conjunctions-2 game g-n2_wake_0: written "Shhh", no breath test without times).
Also seen, not a sound word: the name Mo is often written "M.O.", "MO" or "Emo" by the recognizer.

911 lines of the 9 pages without word times were heard whole; sound words the recognizer wrote in them: oops 55, beep 33, splash 33, boo 25, oh 15, ha 10, sh 6, wow 5, yum 3, pop 3, boom 2, er 2, munch 2, hooray 1, ding 1, dong 1, boing 1, woof 1, crunch 1, shhh 1, splat 1, whoosh 1.
Not found in any voice line: "ACHOO!" (g3-irregular-verbs) and "Mmm!" (g3-parts-of-speech); they seem to be written on the screen only.

# Part 2 (2027-01-01, Duet): the other pages of sound-words-worklist.tsv

How: the rules of duet-guide.md (2027-01-01). One file for every pair of voice and word in the worklist (214 pairs on 71 of its 123 pages), and more files of the same pair where a pair was unsure. Files were cut straight out of the voice packs in git (no unpacking). Sound words next to each other (Knock, knock, knock; Ding, dong; Uh-oh) were cut and heard as one piece. Game pages without word times were cut at the silences (segs() of fixono.py) and the pieces heard one by one. Breath and hum words: fixono feel() with the limits of check(), own measure beside it.

Result: 254 files, 171 pairs right (list at the end of part 2 in sound-words-report.tsv). 6 wrong, 13 not sure.

Wrong:
- Moo, voice t, g1-common-nouns g-e3_cow_person, g-e3_cow_place, g-e3_cow_thing ("A cow says moo!"): heard "mill" in all three lines; the end of the line cut alone gives "smile", "smell", "mail", never an oo. The same voice says a good Moo in g1-prepositions-time-lesson L-e3, so it is these three files.
- Uh-oh, voice t, g1-commands-exclamations-lesson L-fq2ok, g2-collective-nouns g-i1, g3-suffix-spelling g-i4 (all 3 Uh-oh of the worklist): one syllable of 0.4 s, no break between the two parts, one falling pitch; heard "Oh" alone and in the line.

Not sure (please listen):
- Oink, all 3 files: g2-spelling-oi-oy g-b3 (voice p, "Bye"), g-d1 (p, "Point! Point!"), g-b3b (t, "Link"). On a page about oi, worth a listen.
- Baa, voice a, g2-choose-adjective-adverb-lesson L-d5 and L-gq4ok: "Bye" in both, alone and in the line.
- Quack: g2-reflexive-pronouns-2 g-duckx (m, "Clap! Daddy's a duck!"), g2-contractions-1-lesson L-dq3ok (w, "Quick").
- bang in "crash, bang, boom": g3-sentence-types g-mo3 (m), heard "then".
- Atchoo: g1-articles-lesson L-ds (g), left out of the line, alone "not you".
- Mo (m) words the recognizer leaves out of the line, while other files of the same pair are heard right: Ha ha ha g2-collective-nouns g-mo4, Pop g2-letter-commas-lesson L-aq1ok, aah g2-letter-commas-lesson L-c3 and L-cq2ok.

Settled by hand as right: ssss in g1-plural-nouns g-c2 (2.7 to 3.6 s is all breath, high share 1.0, right after "says"); Hic heard "click" (g1-future-will-lesson L-ab); Oh with a cut shorter than 0.2 s, heard in the line (g1-possessive-nouns-lesson L-a1).

Not sound words (in the worklist): "He" (g1-subject-pronouns-lesson L-c1, L-cq2ok), "the bells ring" (g1-because-so g-q1_fan), "does not tick" (g4-relative-pronouns-1 g-n4_4Ben, level 1, not changed), "a crack" (g4-relative-pronouns-1 g-c2_52). The worklist rows of g2-rearrange-sentences-lesson and g3-verb-tenses-lesson carry the text of other pages; I tested the lines of these pages themselves: all right.

No audio was changed.
