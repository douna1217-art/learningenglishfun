# Level 3 Abstract nouns: lesson source

Built on top of the live Level 5 lesson page (`site/english/g3-verb-tenses-lesson.html`): `build.py` keeps its player, captions and tasks, and swaps in `art_ab.js` (the Magic Noun Box) and `scenes_ab.js` (the lesson).

Run inside a scratch copy of this folder:
1. `python3 mklines.py` → lines.txt
2. `python3 genwb.py` (needs `pip install edge-tts`) → mp3 + wb.json
3. `python3 pause.py`
4. `python3 build.py` → abstract.html preview (one file); `SITE=1 python3 build.py` → site page + audio
5. `node play.js` (SIZE=phone,tablet,laptop,wide) plays it through like a child.
