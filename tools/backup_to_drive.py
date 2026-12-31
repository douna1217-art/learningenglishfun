#!/usr/bin/env python3
"""备份整个网站到移动硬盘 (backup of the whole site to an external drive, for the owner's Mac).

  python3 backup_to_drive.py            # asks which drive
  python3 backup_to_drive.py FOLDER     # into this folder

It makes FOLDER/learningenglishfun-backup with
  website/                 the files of the live site (main)
  website-history.bundle   all branches with their history (git clone website-history.bundle FOLDER)
  media/                   the pictures and voices of the story books, which are only in the Tencent bucket
Run it again at any time: it fetches only what is new or changed, and it never deletes anything.
No keys are needed. It does not hold the accounts and learning records (Supabase).
"""
import hashlib, json, os, re, shutil, subprocess, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor
REPO = "https://github.com/douna1217-art/learningenglishfun.git"
HOST = "https://learningenglishfun-media-1463631719.cos.ap-hongkong.myqcloud.com/"
CACHE = os.path.expanduser("~/Library/Caches/learningenglishfun-backup.git")  # removed at the end
LIMIT = int(os.environ.get("BACKUP_LIMIT", "0"))  # for a short test


def choose():
    vs = []
    for n in sorted(os.listdir("/Volumes")) if os.path.isdir("/Volumes") else []:
        p = os.path.join("/Volumes", n)
        if os.path.ismount(p) and not os.path.islink(p) and os.access(p, os.W_OK) and os.stat(p).st_dev != os.stat("/").st_dev and not n.startswith((".", "com.apple")):
            vs.append(p)
    if not vs:
        sys.exit("没有找到可以写入的移动硬盘。请插好硬盘再试。如果在“访达”里能看到它、但不能往里面拷文件，它可能是 Windows 格式（NTFS），Mac 只能读。")
    for i, p in enumerate(vs, 1):
        print("  %d. %s（剩余 %.0f GB）" % (i, os.path.basename(p), shutil.disk_usage(p).free / 1e9))
    a = input("备份到哪一个？输入数字，按回车：").strip()
    if not a.isdigit() or not 1 <= int(a) <= len(vs):
        sys.exit("没有选择，什么都没做。")
    return vs[int(a) - 1]


def git(*a, **k):
    return subprocess.run(["git", "-C", CACHE] + list(a), **k)


def website(d):
    """The drive is slow and GitHub hangs up on slow readers, so git works in a folder on the Mac first."""
    print("第 1 步：网站和关卡（GitHub）。先下载到电脑，再写到移动硬盘…", flush=True)
    bundle = os.path.join(d, "website-history.bundle")
    os.makedirs(os.path.dirname(CACHE), exist_ok=True)
    if not os.path.isdir(CACHE):
        if shutil.disk_usage(os.path.dirname(CACHE)).free < 4e9:
            sys.exit("电脑自己的硬盘剩余空间不到 4 GB（需要临时放一下）。请先腾出空间，再运行一次。")
        subprocess.run(["git", "init", "-q", "--bare", CACHE], check=True)
    if os.path.exists(bundle) and git("rev-parse", "-q", "--verify", "refs/heads/main", capture_output=True).returncode:
        git("fetch", "-q", bundle, "+refs/heads/*:refs/heads/*")
    net = ["-c", "http.version=HTTP/1.1", "-c", "gc.auto=0"]
    main_ref, everything = "+refs/heads/main:refs/heads/main", "+refs/heads/*:refs/heads/*"

    def pull(*what):
        for k in range(6):
            if git(*net, "fetch", "--progress", *what).returncode == 0:
                return
            print("  网络断了，自动再试（第 %d 次）…" % (k + 2), flush=True)
            time.sleep(5 + 5 * k)
        sys.exit("第 1 步没有成功。请把同一行命令再运行一次，它会接着做。还是不行就截图发给 Claude。")

    if git("rev-parse", "-q", "--verify", "refs/heads/main", capture_output=True).returncode:
        pull("--depth", "1", REPO, main_ref)
    for n in ("60", "300"):
        if shallow():
            pull("--deepen", n, REPO, main_ref)
    if shallow():
        pull("--unshallow", REPO, main_ref)
    pull(REPO, everything)

    print("  写到移动硬盘：历史…", flush=True)
    h = hashlib.sha256()
    q = subprocess.Popen(["git", "-C", CACHE, "bundle", "create", "-q", "-", "--branches"], stdout=subprocess.PIPE)
    with open(bundle + ".part", "wb") as f:
        for b in iter(lambda: q.stdout.read(1 << 20), b""):
            h.update(b)
            f.write(b)
        f.flush()
        os.fsync(f.fileno())
    ok = q.wait() == 0
    g = hashlib.sha256()
    with open(bundle + ".part", "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            g.update(b)
    if not ok or g.digest() != h.digest():
        sys.exit("历史文件没有写好。请把同一行命令再运行一次。")
    os.replace(bundle + ".part", bundle)

    print("  写到移动硬盘：网站文件…", flush=True)
    top, listing = os.path.join(d, "website"), os.path.join(d, "website-files.json")
    try:
        old = json.load(open(listing, encoding="utf-8"))
    except (OSError, ValueError):
        old = {}
    new, todo = {}, []
    for r in git("ls-tree", "-r", "-l", "-z", "refs/heads/main", capture_output=True, check=True).stdout.decode("utf-8").split("\0"):
        if r:
            meta, name = r.split("\t", 1)
            mode, kind, sha, size = meta.split()
            if kind == "blob":
                new[name] = sha
                f = os.path.join(top, *name.split("/"))
                if old.get(name) != sha or not os.path.exists(f) or os.path.getsize(f) != int(size):
                    todo.append((sha, f))
    q = subprocess.Popen(["git", "-C", CACHE, "cat-file", "--batch"], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
    for i, (sha, f) in enumerate(todo, 1):
        q.stdin.write(sha.encode() + b"\n")
        q.stdin.flush()
        n = int(q.stdout.readline().split()[2])
        data = q.stdout.read(n)
        q.stdout.read(1)
        os.makedirs(os.path.dirname(f), exist_ok=True)
        with open(f, "wb") as o:
            o.write(data)
        if i % 2000 == 0 or i == len(todo):
            print("  %d / %d" % (i, len(todo)), flush=True)
    q.stdin.close()
    q.wait()
    json.dump(new, open(listing, "w", encoding="utf-8"))


def shallow():
    return git("rev-parse", "--is-shallow-repository", capture_output=True, text=True).stdout.strip() == "true"


def addresses(site):
    out = set()
    pat = re.compile(re.escape(HOST) + r"[^\"'`<>\s)\\]+")
    for r, _, ns in os.walk(site):
        for n in ns:
            if n.endswith((".html", ".js", ".json", ".css")):
                out.update(u.split("?")[0].split("#")[0] for u in pat.findall(open(os.path.join(r, n), encoding="utf-8", errors="ignore").read()))
    return sorted(u for u in out if re.search(r"\.[a-z0-9]{2,4}$", u))


def get(a):
    url, f = a
    part = f + ".part"
    os.makedirs(os.path.dirname(f), exist_ok=True)
    had = os.path.exists(f) and os.path.getsize(f) > 0
    c = ["curl", "-sSfR", "--retry", "4", "--connect-timeout", "20", "--max-time", "300", "-w", "%{http_code}", "-o", part] + (["-z", f] if had else []) + [url]
    for k in range(3):
        r = subprocess.run(c, capture_output=True, text=True)
        if r.returncode == 0 and r.stdout == "304":
            if os.path.exists(part):
                os.remove(part)
            return "same", ""
        if r.returncode == 0 and r.stdout == "200" and os.path.exists(part) and os.path.getsize(part) > 0:
            os.replace(part, f)
            return "new", ""
        time.sleep(2 + 4 * k)
    return "bad", url + "  " + r.stderr.strip()[-120:]


def main():
    top = sys.argv[1] if len(sys.argv) > 1 else choose()
    if not os.path.isdir(top):
        sys.exit("没有这个文件夹：" + top)
    d = os.path.join(top, "learningenglishfun-backup")
    # the owner may have given the folder another name: it is the one with the history file in it
    made = [os.path.join(top, n) for n in os.listdir(top) if os.path.isfile(os.path.join(top, n, "website-history.bundle"))]
    if made and d not in made:
        d = max(made, key=lambda x: os.path.getmtime(os.path.join(x, "website-history.bundle")))
    if not LIMIT and shutil.disk_usage(top).free < 12e9 and not os.path.isdir(os.path.join(d, "media")):
        sys.exit("硬盘剩余空间不到 12 GB，请先腾出空间。")
    os.makedirs(d, exist_ok=True)
    print("备份到：" + d)
    website(d)
    us = addresses(os.path.join(d, "website", "site"))
    us = us[:LIMIT] if LIMIT else us
    print("第 2 步：故事书的图片和声音，共 %d 个文件。请不要拔硬盘，也不要让电脑睡眠。" % len(us), flush=True)
    jobs = [(u, os.path.join(d, "media", *urllib.parse.unquote(u[len(HOST):]).split("/"))) for u in us]
    n = {"new": 0, "same": 0, "bad": 0}
    bad = []
    with ThreadPoolExecutor(8) as e:
        for i, (k, m) in enumerate(e.map(get, jobs), 1):
            n[k] += 1
            if m:
                bad.append(m)
            if i % 500 == 0 or i == len(jobs):
                print("  %d / %d" % (i, len(jobs)), flush=True)
    size = sum(os.path.getsize(f) for _, f in jobs if os.path.exists(f))
    print("新下载 %d 个，已经有的 %d 个，失败 %d 个，一共 %.1f GB。" % (n["new"], n["same"], n["bad"], size / 1e9))
    if bad:
        open(os.path.join(d, "failed.txt"), "w", encoding="utf-8").write("\n".join(bad) + "\n")
        sys.exit("有文件没有下载成功，名单在 failed.txt。请把同一行命令再运行一次，它只会补缺少的。")
    shutil.rmtree(CACHE, ignore_errors=True)
    print("备份完成！请在“访达”里推出硬盘，再拔下来。")


main()
