import json
# G2/G4 check: what each friend shows (same as AT41 in games41.js)
AT = {0: ["girl", "bike", "smile"], 1: ["girl", "bike", "fix", "smile"], 2: ["boy", "drum", "smile"], 3: ["girl", "brush", "smile"], 4: ["mouse", "banana"], 5: ["girl", "yellow", "smile"], 7: ["dino", "brush", "banana"]}
IDS = [0, 1, 2, 3, 4, 5, 7]; NAME = {0: "Ava", 1: "Kim", 2: "Ben", 3: "Mia", 4: "Mo", 5: "Lily", 7: "Dino"}
def lit(need): return [k for k in IDS if all(t in AT[k] for t in need)]
L = {}  # audio key -> text
def line(k, t): L[k] = t; return k
G1 = []
for i, (s, w, who, x) in enumerate([
    ("the boy ___ plays the drums", "who", "Ben", "A boy is a person. For a person we use who."),
    ("the clock ___ rings at noon", "which", "the clock", "A clock is a thing. For a thing we use which or that."),
    ("the cat ___ sleeps on the piano", "which", "the cat", "This cat has no name. It is an animal, so we use which or that."),
    ("Dino is the friend ___ likes bananas", "who", "Dino", "Dino has a name and is a friend. For a friend we use who."),
    ("Bolt is the robot ___ forgot everyone", "who", "Bolt", "Bolt has a name and talks like a person. We use who.")]):
    id = "m%d" % i; full = s.replace("___", w)
    G1.append(dict(id=id, tag="a", s=s, w=w, q="Is it a person, or a thing? Tap the memory slot!", qzh="是人，还是东西或动物？点一个记忆槽！", k=line("q1", "Is it a person, or a thing? Tap the memory slot!"), vt=full, ro=["who", "which"], ra=w, xen=x, xzh="人用 who，东西和动物用 which / that。"))
    line("ok_" + id, "Yes! " + full[0].upper() + full[1:] + ".")
    line("x_" + id, x)
G2 = []
for i, (tgt, opts) in enumerate([
    (1, [("the girl who rides a bike", ["girl", "bike"]), ("the girl who fixes bikes", ["girl", "fix"]), ("the friend who smiles", ["smile"])]),
    (3, [("the friend who holds a brush", ["brush"]), ("the girl who smiles", ["girl", "smile"]), ("the girl who holds a brush", ["girl", "brush"])]),
    (5, [("the girl who wears yellow", ["girl", "yellow"]), ("the girl who rides a bike", ["girl", "bike"]), ("the girl who smiles", ["girl", "smile"])]),
    (4, [("the friend who has a banana", ["banana"]), ("the friend who holds a brush", ["brush"]), ("the mouse that has a banana", ["mouse", "banana"])]),
    (0, [("the girl who smiles", ["girl", "smile"]), ("the girl who rides a bike", ["girl", "bike"]), ("the girl who wears orange", ["girl", "bike", "orange"])])]):
    if tgt == 0: AT[0] = AT[0] + ["orange"]
    a = [j for j, o in enumerate(opts) if lit(o[1]) == [tgt]]; assert len(a) == 1, (tgt, [(o[0], lit(o[1])) for o in opts])
    for j, o in enumerate(opts):
        if j != a[0]: assert len(lit(o[1])) != 1, (o, lit(o[1]))
    id = "o%d" % i; who = NAME[tgt]
    G2.append(dict(id=id, tag="b", who=who, o=[[o[0], o[1]] for o in opts], a=a[0], q="Which description lights up only %s? Tap it!" % who, qzh="哪一句只让 %s 亮起来？" % who, k=line("q2_" + id, "Which description lights up only %s? Tap it!" % who), vt=opts[a[0]][0], ro=[o[0] for o in opts], ra=opts[a[0]][0], xen="Look! More than one picture lights up. Find words that fit only %s." % who, xzh="亮了不止一张。找一句只指 %s 的。" % who, xen0="Nobody lights up. Find words that fit %s." % who, xzh0="一张都没亮。" ))
    line("ok_" + id, "Yes! Only %s lights up: %s." % (who, opts[a[0]][0])); line("x_" + id, G2[-1]["xen"]); line("x0_" + id, G2[-1]["xen0"])
AT[0] = ["girl", "bike", "smile", "orange"]
G3 = [
    dict(id="w0", a1="Mia is a girl.", a2="She paints flowers.", o=["who", "which"], a=0, res="Mia is the girl who paints flowers.", lab="WELD", q="She goes away. Which word takes its place? Tap it!", qzh="she 走了，哪个词来代替它？", x="Mia is a person. For a person we use who."),
    dict(id="w1", a1="This is the box.", a2="It ticks.", o=["who", "which"], a=1, res="This is the box which ticks.", lab="WELD", q="It goes away. Which word takes its place? Tap it!", qzh="it 走了，哪个词来代替它？", x="A box is a thing. For a thing we use which or that."),
    dict(id="w2", a1="The cake is gone.", a2="Mo made it.", o=["who", "which"], a=1, res="The cake which Mo made is gone.", lab="WELD", q="It goes away. Which word takes its place? Tap it!", qzh="it 走了，哪个词来代替它？", x="A cake is a thing. For a thing we use which or that."),
    dict(id="w3", out="The boy who plays the drums ___ my brother.", o=["is", "are"], a=0, res="The boy who plays the drums is my brother.", lab="IS / ARE", q="Is or are? Tap it!", qzh="is 还是 are？", x="Look at the boy. The words who plays the drums tell us about him. One boy, so is."),
    dict(id="w4", find=1, o=["Kim is the girl who fixes bikes.", "Kim is the girl who she fixes bikes."], a=1, res="Kim is the girl who fixes bikes.", lab="CHECK", q="One sentence is broken. Tap the broken one!", qzh="有一句坏了，点坏的那一句！", x="This one is right. Look again: who and she cannot stand together."),
]
for it in G3:
    it.update(tag="c", k=line("q3_" + it["id"], it["q"]), vt=it["res"], ro=it["o"], ra=it["o"][it["a"]], xen=it["x"], xzh="再看一看！")
    line("ok_" + it["id"], "Yes! " + it["res"]); line("x_" + it["id"], it["x"])
G4 = []
for i, (tgt, head, opts) in enumerate([
    (1, "the girl", [("who rides a bike", ["girl", "bike"]), ("who fixes bikes", ["girl", "fix"]), ("who smiles", ["girl", "smile"])]),
    (2, "the boy", [("which plays the drums", None), ("who plays the drums", ["boy", "drum"]), ("who rides a bike", ["boy", "bike"])]),
    (4, "the mouse", [("that holds a brush", ["mouse", "brush"]), ("that plays the drums", ["mouse", "drum"]), ("that has a banana", ["mouse", "banana"])]),
    (5, "the girl", [("which wears yellow", None), ("who smiles", ["girl", "smile"]), ("who wears yellow", ["girl", "yellow"])]),
    (7, "Dino is the friend", [("who pressed the button", ["dino"]), ("which pressed the button", None), ("who rides a bike", ["dino", "bike"])])]):
    who = NAME[tgt]; O = []
    for t, need in opts:
        L1 = lit(need) if need else []
        if need is None: x = ("%s is a friend. For a friend we use who, not which." % who) if tgt != 4 else "A mouse is an animal: which or that."
        elif L1 == [tgt]: x = None
        elif len(L1) > 1: x = "More than one friend lights up. Add words that fit only %s." % who
        else: x = "Nobody lights up. %s doesn't do that. Look at the picture again." % who
        O.append([t, need, x, "再想一想！"])
    a = [j for j, o in enumerate(O) if o[2] is None]; assert len(a) == 1, (who, O)
    id = "c%d" % i
    G4.append(dict(id=id, tag="d", head=head, who=who, o=O, a=a[0], q="Make Bolt light up only %s! Tap the ending." % who, qzh="让 Bolt 只认出 %s！点一个结尾。" % who, k=line("q4_" + id, "Make Bolt light up only %s! Tap the ending." % who), vt=head + " " + opts[a[0]][0], ro=[o[0] for o in opts], ra=opts[a[0]][0]))
    line("ok_" + id, "Yes! " + head[0].upper() + head[1:] + " " + opts[a[0]][0] + ".")
    for j, o in enumerate(O):
        if o[2]: line("x%d_%s" % (j, id), o[2])
line("fin1", "Bolt's memory slots are full of friends and things!"); line("fin2", "Bolt can find every friend now!"); line("fin3", "The welding machine works! Now help Bolt with the last clue.")
line("song_plain", "Who for people, which for things! That can join them too! The girl who fixes bikes, the box that ticks. Just one, just one, the one who is you!")
D = dict(G1=G1, G2=G2, G3=G3, G4=G4, X={})
json.dump(D, open("data.json", "w"), ensure_ascii=False)
open("lines.txt", "w").write("".join("%s|t|%s\n" % (k, t) for k, t in L.items()))
print(len(L), "lines", [len(D[g]) for g in ["G1", "G2", "G3", "G4"]])
