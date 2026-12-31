# Plan: move the voice files of the levels to the media bucket (version 1, waits for the owner's OK)

## Why (31 December 2026)
- EdgeOne's build disk was full at `site/` = 1,236 MB. With the smaller voice files it is 1,075 MB (1,156 MB has worked).
- 19,772 of at most 20,000 files: room for one or two levels.
- Of these, 14,858 files (336 MB) are `site/english/audio`.

## What moves, what stays
- Moves: the spoken files, about 14,778 files, 312 MB, to `english/audio/LEVEL/FILE.mp3` in the bucket that has the story book voices (Hong Kong).
- Stays on the site: the songs (80 files, 24 MB). The pages load songs with `fetch` to mix them; that needs a CORS rule on the bucket, and the bucket sends no CORS header now. Spoken files are played by a plain audio player, which needs none.
- After it: `site/` about 763 MB and about 5,000 files. A new level then adds about 3 MB and 3 files to the site.

## Steps
1. **Tool** `tools/level_audio_upload.py`: reads `.cos_credentials` on the owner's Mac (as voice_all.py does); `--dry` only counts; skips what is there already (same MD5), so it can be run again; sets audio/mpeg and one day of cache; never deletes; writes a list of what was uploaded.
2. **Trial with one level** (k-end-marks): the owner runs one command. I check every file (there, same MD5), switch only this level's two pages to the bucket, keep its files on the site. Tests, go live with the owner's OK, the owner listens on their own phone and computer (inside and outside China if they can).
3. **All levels**: the owner runs the command for all. I compare all files with a list (name, size, MD5) in the repo, then switch all pages. Files stay on the site for now. Full tests, go live, compare.
4. **Take the files off the site** only after the live site has worked from the bucket for some days: first a safety copy in the branch `level-audio-archive` (never delete it), then remove them from `main`.
5. **New levels**: `build.py` writes bucket addresses; the owner uploads the voice files of a level with one command before 上线; the go-live check refuses when a file is missing in the bucket.

## Tests
- The site tests answer bucket addresses from the local copy, so they don't need the network.
- New check: every voice address in the pages is in the list, and the bucket has it with the same MD5.

## If something goes wrong
- Trial and step 3: the old files are still on the site; put the old pages back and go live.
- After step 4: the safety copy in `level-audio-archive`.
- When the bucket is not reachable or the Tencent account is in arrears, the levels are silent (the same is true for the story books today). The level itself must go on without sound: tested before the trial.

## Cost
- One child who plays one whole level (lesson and games) loads 3 to 6 MB.
- Prices could not be read on Tencent's own pages from here: the owner checks them in the console before step 2, and sets a spending alarm.
- Arrears (a web search result that quotes Tencent's rules, not read on the page itself): after 1 day the bucket stops, after 15 more days the data may be deleted. So the safety copy in git is a must, and the account needs a little credit and a reminder.
