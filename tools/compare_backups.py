#!/usr/bin/env python3
"""旧备份能不能删？(for the owner's Mac: what do older backup folders hold that the new backup does not?)

  python3 compare_backups.py            # looks for the new backup on the drives (any name) and compares the other learningengli... folders
  python3 compare_backups.py DRIVE

Only reads. A file counts as saved when the same bytes are in learningenglishfun-backup (any name) or in the history of the
git repository this is started in. The rest is listed in ~/Desktop/只有旧备份里有的文件.txt
"""
import collections, hashlib, os, subprocess, sys

SKIP_DIRS = {".git", "node_modules", "__pycache__", ".Trashes", ".Spotlight-V100", ".fseventsd"}
SKIP = {".DS_Store", "Thumbs.db", ".localized"}


def newest(drive):
    """the folder that backup_to_drive.py made, whatever its name is now"""
    try:
        fs = [n for n in os.listdir(drive) if os.path.isfile(os.path.join(drive, n, "website-history.bundle")) and os.path.isdir(os.path.join(drive, n, "media"))]
    except OSError:
        return None
    return max(fs, key=lambda n: os.path.getmtime(os.path.join(drive, n, "website-history.bundle"))) if fs else None


def walk(top):
    for r, ds, ns in os.walk(top):
        ds[:] = [d for d in ds if d not in SKIP_DIRS]
        for n in ns:
            p = os.path.join(r, n)
            if n not in SKIP and not n.startswith("._") and not os.path.islink(p):
                try:
                    yield p, os.path.getsize(p)
                except OSError:
                    pass


def sha(p, size):  # the name git gives to these bytes
    h = hashlib.sha1(b"blob %d\0" % size)
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def in_history(shas):
    try:
        r = subprocess.run(["git", "cat-file", "--batch-check"], input="\n".join(shas) + "\n", capture_output=True, text=True)
        return {l.split()[0] for l in r.stdout.splitlines() if " blob " in l}
    except OSError:
        return set()


def main():
    if len(sys.argv) > 1:
        drives = [sys.argv[1]]
    else:
        drives = [os.path.join("/Volumes", n) for n in sorted(os.listdir("/Volumes"))]
    drives = [d for d in drives if newest(d)]
    if not drives:
        sys.exit("没有找到新备份（里面有 website、media 和 website-history.bundle 的文件夹）。请插上移动硬盘再试。")
    top = drives[0]; NEW = newest(top)
    old = [n for n in sorted(os.listdir(top)) if n.lower().startswith("learningengli") and n != NEW and os.path.isdir(os.path.join(top, n))]
    if not old:
        sys.exit("没有旧的备份文件夹。")
    print("新备份：%s\n旧文件夹：%s\n只检查，不会删除任何东西。请等几分钟…" % (os.path.join(top, NEW), "、".join(old)))
    sizes = collections.defaultdict(list)
    for p, s in walk(os.path.join(top, NEW)):
        sizes[s].append(p)
    known, lines, seen = {}, [], 0
    for n in old:
        rows, bad = [], 0
        for p, s in walk(os.path.join(top, n)):
            seen += 1
            if seen % 1000 == 0:
                print("  看过 %d 个文件" % seen, flush=True)
            if not s:
                continue
            try:
                h = sha(p, s)
            except OSError:
                bad += 1; rows.append((p, s, "读不出来")); continue
            if s in sizes:
                for q in sizes.pop(s):
                    try:
                        known[sha(q, s)] = 1
                    except OSError:
                        pass
            rows.append((p, s, h))
        hist = in_history([h for _, _, h in rows if h not in known and h != "读不出来"])
        only = [(p, s) for p, s, h in rows if h not in known and h not in hist]
        kinds = collections.Counter(os.path.splitext(p)[1].lower() or "没有后缀" for p, _ in only)
        print("\n【%s】一共 %d 个文件，新备份里没有的：%d 个，%.1f MB" % (n, len(rows), len(only), sum(s for _, s in only) / 1e6))
        if only:
            print("   种类：" + "，".join("%s %d 个" % k for k in kinds.most_common(8)))
            groups = collections.Counter(os.sep.join(os.path.relpath(p, os.path.join(top, n)).split(os.sep)[:-1][:2]) or "（最外面）" for p, _ in only)
            for g, c in groups.most_common(8):
                print("   %s：%d 个" % (g, c))
        else:
            print("   新备份里全都有。")
        if bad:
            print("   有 %d 个文件读不出来。" % bad)
        lines += ["", "== %s：%d 个 ==" % (n, len(only))] + ["%9.1f KB  %s" % (s / 1e3, os.path.relpath(p, top)) for p, s in sorted(only)]
    out = os.path.join(os.path.expanduser("~/Desktop") if os.path.isdir(os.path.expanduser("~/Desktop")) else os.getcwd(), "只有旧备份里有的文件.txt")
    with open(out, "w", encoding="utf-8") as f:
        f.write("\n".join(lines).strip() + "\n")
    print("\n检查完成。完整的名单在桌面：只有旧备份里有的文件.txt\n请把上面的结果截图发给 Claude。")


if __name__ == "__main__":
    main()
