# Task for Duet: are all sound words in the grammar levels read right?

The owner's request (2026-12-31): check every sound word (拟声词) in all grammar levels that nobody has checked yet; what is read wrong is corrected first. This goes before the plan of level 3.

**Done before:** Sh, Brrr, Psst, Achoo, Ssss, Fffff, Zzz, Rrrr and Hm were repaired with `fixono.py` in the levels whose text files the main session had.
**Never checked:**
1. **18 old Grade 3 pages**, all their sound words, also Sh and Hm: `g3-abstract-nouns`, `g3-address-commas`, `g3-comparatives`, `g3-conjunctions-2`, `g3-irregular-verbs`, `g3-parts-of-speech`, `g3-plurals` (game and lesson each), `g3-conjunctions-lesson`, `g3-pronoun-agreement-lesson`, `g3-subject-verb-lesson`, `g3-verb-tenses` (game).
2. **All other words** in the other 142 pages: Boing, Eek, Ew, Phew, Whew, Uh, Ah, Aah, Aaah, Argh, Ooh, Oooh, Mmm, Hmm, Wheee, Whoa, Aww, Hic, Ribbit, Baa, Grr, Hee hee, Ding dong, Oops, Splat, Whoosh... `sound-words-worklist.tsv` lists 1,006 spoken lines (page, file, voice, words, text).

## How
- Work on your own branch from `claude/elegant-albattani-xbqeyi`. Nothing goes to `main`.
- `python3 tools/pack_voice.py --unpack LEVEL-ID` gives the single mp3 files; packing again puts them back. The pages hold the time of every spoken word (`"a3k":[["You",110],["can",318]...`, in ms): cut the word out there. For the 18 pages take the text from the page.
- Start with the 157 different pairs of voice and word, one file each; then every file of a pair that is wrong or not clear. Sh, Brrr and the like: every single file.
- Two tests for each cut-out word: (a) a speech recognizer (sherpa-onnx with whisper base.en from the project's GitHub releases): does it write letters ("S H", "H M") or another word? (b) `feel()` and `check()` in `fixono.py`: a breath (Sh, Ssss, Fffff, Psst) has no voice in it, a hum (Hm, Mmm) is low. A recognizer is weak on very short sounds: when the tests disagree, write "not sure", don't guess.
- If your computer cannot reach the voice service (`speech.platform.bing.com`) or get the recognizer, tell me at once which address is refused, and do what works without it. Don't call a word right that you did not test.

## Correcting
- Only the wrong word is replaced, in the same voice, on the same spot; the length of the file and all word times stay the same. Use `fixono.py`; teach it a new word there if it does not know it.
- Don't change texts, pictures or page programs. Songs stay as they are.
- Write 48 kbit/s, then `tools/shrink_voice.py LEVEL-ID`; add the corrected files to `tools/shrink_voice_keep.txt` before. Then `tools/pack_voice.py LEVEL-ID` and `--check`.
- After it: test the corrected word again, and compare the length with the old file.

## Hand over
Commit after every few levels (named paths). `sound-words-report.md`: one row per pair (voice, word, how many files, right / corrected / not sure, what was heard before and after), and the list of the corrected files. First message to me: the 18 old pages. I check your corrections before anything goes live.
