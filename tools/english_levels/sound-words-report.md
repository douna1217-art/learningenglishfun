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
