# Brief: lesson "The Midnight Accordion" 半夜的手风琴 (g2-contractions-1), level 16
The owner approved this plan. Grade 2, L.2.2.c: "Use an apostrophe to form contractions and frequently occurring possessives." HERE ONLY the contractions with am, is, are: I'm, he's, she's, it's, you're, we're, they're.
- Known (Grade 1): the pronouns and am / is / are. Review in under 30 seconds.
- New: a contraction 缩写形式 is two words made into one short word; the apostrophe 撇号 stands where a letter was taken out. am loses a, is loses i, are loses a.
- Left: contractions with not (level 17), 's for an owner (level 18). Never use here: isn't, don't, I'll, who's, what's, let's, that's, Mom's hat, its, your, their, his. (Not in the narration or the jokes either.) Uncontracted forms are fine in the narration.
You make the animated LESSON in P/hdl (P = /tmp/claude-0/s/080531626677/scratchpad). It is already a copy of the level 15 lesson engine (sources and its old voice files; P/hcl belongs to another helper who is just finishing it: read it if you like, never change it). Replace the content; use your own ports 9960+. base_page.html is the page it is built from: keep it. The games (P/hdg, P/hds) are made by the main session: don't touch.
Title "The Midnight Accordion", Chinese 缩写形式（am, is, are）.
Read first: /home/user/learningenglishfun/CLAUDE.md, every rule.
Shared art: P/hd/accordion.js + accordion.css, loaded after P/hc/whale.js + whale.css. P/hd/sheet.png shows it, sheet.js how to call it. Don't edit it: extra drawings go to P/hdl/art_accordion_lesson.js. The squeeze is ALWAYS squ33(key, st, ..): st 0 open (I  a m), 1 the letter is out and its place is empty, 2 closed with the apostrophe. Animate between them (the bellows really close, the letter really flies out, the apostrophe really jumps into the empty place). First word blue, second word orange, apostrophe purple, everywhere. A CSS animation on a <g> with a transform attribute replaces that transform: animate an inner <g>.
Characters: Kim, Mo (mouse), Bolt (robot), Grandma (mouse), Dad and Mom and Ben (person17). he = Dad, Ben; she = Mom; it = the drum, the accordion, the owl never; they = two or more. NEVER he / she / it for Mo, Bolt, Grandma, Kim, the apostrophe.

## The mystery
Midnight in the museum of music. An old accordion plays by itself! In the morning some letters lie on the floor: a, i, a. Two questions: WHO plays it, and WHY do letters fall out? The child guesses the player at once (cat, ghost, owl, wind), the guess is remembered. The lesson answers the second question. The FIRST question is never answered and there is no clue that gives it away: the games tell it (crickets live inside; keep this secret, never show cric33 or shad33). Ghost: a friendly bed sheet, nothing scary.

| Part | Place and look | How it is taught, what the child does |
|---|---|---|
| 0 | thriller: hall33 at night, a clock strikes twelve, the accordion plays, letters drop; in the morning (hall33 d) the letters lie there | the mystery, the free guess, half a minute of review (I am, he is, they are) |
| 1 | slow-motion science film: lab33, a film clapper, a big clock, a dry funny scientist voice | I am -> I'm. The two words at the ends, the squeeze in slow motion, a flies out, the apostrophe takes its place. What a contraction and an apostrophe are. A second full example of the whole film from another camera (close-up); the child squeezes the third |
| 2 | family album: album33, warm music, pages really turn | he is -> he's (Dad), she is -> she's (Mom), it is -> it's (the drum). i flies out each time. Two full examples, the child points at the letter that leaves in the third, builds the fourth. Photos of a feeling stand still: "He's happy." Then the rest screen (green 继续 at once) |
| 3 | live sports show: stad33, two loud commentators who talk to each other, a replay | you are -> you're, we are -> we're, they are -> they're: three teams run in. a flies out each time; slow replay of one. The child chooses the letter, then the place of the apostrophe |
| 4 | quiz show in the museum hall in the morning, with instruments as buzzers | mixed: which letter leaves / which short word is it (picture and two words given: she is -> she's) / a whole sentence. One right answer each time |
| 5 | back at midnight, night-watch: Dad with a lamp | the child squeezes three pairs alone (I am, she is, they are), each lights a lamp. Second question answered: "Nobody stole the letters. They leave when two words become one." |
| 6 | summary poster on a big sheet of music | rows: 1 contraction = two words in one 两个词合成一个词. 2 am: a leaves -> I'm. 3 is: i leaves -> he's, she's, it's. 4 are: a leaves -> you're, we're, they're. 5 The apostrophe stands where the letter was. Each row lights up when it is read. LAST SHOT: midnight, the accordion plays again: "But who plays it? Play the games and find out!" |

Each part has its own look, opening sound and way to act; close-ups and wide shots, day and night; characters talk with each other.
Common sense first: would somebody really do this here?
Subject + am / is / are + adjective: the picture stands completely still.
A wrong pick: something funny, one sentence of explanation, the words are read again, pick again. NEVER show a wrong form (Im, hes, theyr'e, a missing apostrophe): a wrong letter bounces back, an apostrophe in a wrong place bounces off BEFORE it lands. Avoid a row of tiles that reads like a wrong word: keep a clear gap between the two words. No picture, label, panel or Chinese line may show the answer before the child has answered (☐ there, in the panel too).
The voice must say "I am" and "I'm" clearly differently. Listen by checking word times; he's / she's / it's / they're must be whole words in the text given to the voice.
The voice never says "blank": it pauses. Voices: Mo m, Bolt t (Jenny), Kim and Grandma as in the older levels, commentators v (Guy) and one more. Narration is slow. Chinese under every line, textbook terms (缩写形式, 撇号). Short, natural sentences.
The child acts about every 25 to 30 seconds. 8 to 9 minutes, hard limit 9.5: cut examples, not places. A tap between two spoken lines must never freeze the lesson (haste.js tests it).

## When done
Voices, all parts at laptop, phone, tablet, wide with tap (drag on phone), haste.js, rest.js, back.js, sideways check, one picture of every step (all.js) that you look at yourself. At most 2 browsers at once: other tests run at the same time; split slow runs into parts of about a minute. After the last change run everything again. No git, no artifacts, no files in /home/user/learningenglishfun. Report shortly: length, test numbers, anything open.
