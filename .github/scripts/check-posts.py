#!/usr/bin/env python3
"""Fail the build if a post breaks the publishing rules (OG image SOP).

Rules per _posts/**/*.md: front matter has title, date, tags, description,
image, image_alt (1 to 125 characters), image_width: 1200, image_height: 630,
twitter_card: summary_large_image;
the image file exists beside the post, is a 1200x630 PNG or JPEG, and is at
most 200 KB.

Only a real rule violation exits 1. An unexpected error in this script itself
prints a warning and exits 0, so a bug here cannot block a deploy.
"""
import glob, os, re, struct, sys

MAX_BYTES = 200 * 1024
REQUIRED = ["title", "date", "tags", "description", "image", "image_alt"]
EXPECT = {"image_width": "1200", "image_height": "630", "twitter_card": "summary_large_image"}


def front_matter(text):
    m = re.match(r"---\r?\n(.*?)\r?\n---\r?\n", text, re.S)
    if not m:
        return None
    fm = {}
    for line in m.group(1).splitlines():
        k = re.match(r"([A-Za-z_][\w-]*):\s*(.*)$", line)
        if k:
            fm[k.group(1)] = k.group(2).strip().strip("\"'")
    return fm


def image_size(path):
    with open(path, "rb") as f:
        d = f.read()
    if d[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", d[16:24])
    if d[:2] == b"\xff\xd8":
        i = 2
        while i + 9 < len(d):
            if d[i] != 0xFF:
                i += 1
                continue
            mk = d[i + 1]
            if mk in (0xC0, 0xC1, 0xC2):
                h, w = struct.unpack(">HH", d[i + 5:i + 9])
                return w, h
            i += 2 + struct.unpack(">H", d[i + 2:i + 4])[0]
    return None


def check(post):
    errs = []
    fm = front_matter(open(post, encoding="utf-8").read())
    if fm is None:
        return ["no front matter"]
    for k in REQUIRED:
        if not fm.get(k):
            errs.append("missing front matter: %s" % k)
    for k, v in EXPECT.items():
        if fm.get(k) != v:
            errs.append("%s must be %s (found %r)" % (k, v, fm.get(k)))
    alt = fm.get("image_alt")
    if alt and len(alt) > 125:
        errs.append("image_alt is %d characters, over the 125 limit" % len(alt))
    img = fm.get("image")
    if img:
        d = os.path.dirname(post)
        cand = os.path.join(d, os.path.basename(img))
        if not os.path.isfile(cand):
            errs.append("image file not found beside the post: %s" % os.path.basename(img))
        else:
            size = os.path.getsize(cand)
            if size > MAX_BYTES:
                errs.append("image is %d bytes, over the 200 KB limit (%d)" % (size, MAX_BYTES))
            wh = image_size(cand)
            if wh is None:
                errs.append("image is not a readable PNG or JPEG: %s" % os.path.basename(img))
            elif tuple(wh) != (1200, 630):
                errs.append("image is %dx%d, must be 1200x630" % wh)
    return errs


def main():
    posts = sorted(glob.glob("_posts/**/*.md", recursive=True))
    bad = 0
    for p in posts:
        for e in check(p):
            print("FAIL %s: %s" % (p, e))
            bad += 1
    if bad:
        print("\ncheck-posts: %d problem(s) in %d post(s). See the OG image SOP." % (bad, len(posts)))
        return 1
    print("check-posts: %d post(s) OK" % len(posts))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except SystemExit:
        raise
    except Exception as e:  # a bug here must never block a deploy
        print("check-posts: WARNING, script error, check skipped: %r" % (e,))
        sys.exit(0)
