# Plan: move the voice files of the levels to the media bucket (version 2, checked by the helper, waits for the owner's OK)

## Why (31 December 2026)
- 19,772 of at most 20,000 files on the site: room for one or two levels. This is the hard limit.
- EdgeOne's build disk was full twice on 30 December 2026. Fewer files on the site also make every build smaller and faster.
- `site/english/audio` has 14,858 files (336 MB): 14,778 spoken files and 80 songs.

## What moves, what stays
- Moves: all of it, songs too, to `english/audio/LEVEL/FILE.mp3` in the bucket that has the story book voices (Hong Kong).
- Stays: the levels `g3-dialogue` (about 225 files). Its "robot voice" is loaded with `fetch`, which needs a CORS rule on the bucket, and the bucket sends no CORS header now. Everything else is played by a plain audio player, which needs none.
- After it: `site/` about 740 MB and about 5,150 files. A new level then adds only its pages, about 3 MB and 2 files.

## Steps
1. **Tools**
   - `tools/level_audio_upload.py`, run by the owner on their Mac, reads `.cos_credentials` there (as voice_all.py does). `--dry` only counts. It skips what is there already (same MD5), never deletes, and never overwrites another recording.
   - One place for the address, used by every `build.py`, old and new. Three kinds of pages must be switched: the list `AUDIO = {...}` (148 pages), `AUDIO_DIR + key` (8 pages: g3-comparatives, g3-irregular-verbs, g3-parts-of-speech, g3-plurals), and the second table in the game g3-verb-tenses (317 files).
   - A re-recorded line gets a new name (short MD5 in the address), so nobody hears the old voice with a new page, and going back is safe.
   - When a file fails or takes longer than about 4 seconds, the page tries the site's own copy once (while it is still there), and it does not wait long again after two failures.
2. **Trial with one level** (k-end-marks): the owner runs one command. I check that every file is there with the same MD5, then switch only this level's two pages; its files stay on the site. Tests, go live with the owner's OK. Then the owner listens on a phone, also in mainland China and on mobile data if possible: the short words in the games must come at once.
3. **All levels**: the owner runs the command for all, every file is checked, then all pages are switched. The files stay on the site. Full tests, go live, compare.
4. **Take the files off the site** after some days without trouble: first a safety copy in the branch `level-audio-archive` (never delete it), then remove them from `main`. Ask the owner first, and check that this branch does not start an EdgeOne build of its own.
5. **New levels**: before 上线 the owner uploads the voice files of the level with one command; the go-live check refuses a page whose file is missing in the bucket or whose address still points to the site.

## Tests
- The site tests answer bucket addresses from the local copy (`git archive` from `level-audio-archive`), so they need no network.
- One level of every generation is played through with all sound blocked: it must go on to the end.
- Go-live check of the bucket: new and changed files each time, all files on request.

## If something goes wrong
- Steps 2 and 3: the files are still on the site; put the old pages back and go live.
- After step 4: change the address in one place to another bucket that is filled from the safety copy. Putting 14,600 files back on the site would run into the file limit again.
- The bucket cannot be reached, or the Tencent account is in arrears: levels and story books are silent together, the pages go on without sound (tried on seven pages). A web search result that quotes Tencent's rules says: stopped after 1 day, data may be deleted after 15 more days. So: safety copy in git, a little credit, and an alarm for a low balance.
- Hotlink protection, if the owner wants it: decide before the trial, it also silences previews outside the site.

## Cost
- A child who plays one whole level (lesson and games) loads 3 to 6 MB. 1,000 whole levels are about 5 GB.
- Prices could not be read on Tencent's own pages from here. The owner looks them up in the console before step 2.
