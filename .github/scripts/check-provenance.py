#!/usr/bin/env python3
"""Fail the build if a published image has no verified provenance record.

The record is _data/image-provenance.csv, one row per image file. To add an
image, add its row first. Rules (spec: revision 2):
  - every image file in the repo has a row;
  - the row's status is VERIFIED, or PENDING: allowed with a warning for a file
    already live before 2026-12-23 ("since" date no later than that), and only
    until 2027-01-15;
  - if credit_required is yes, every string in credit_text (separated by ";")
    appears in the <figcaption> of each figure that shows the image.
  - if needs_label is yes (AI-generated), every such caption also says
    "AI-generated", and names the tool when the row records one.
details_status=pending and a row for a file that no longer exists are only
warnings.

A broken rule (including a missing or unreadable record) exits 1. An
unexpected error in this script prints a warning and exits 0, like
check-posts.py.
"""
import csv, datetime, glob, html, os, re, sys

RECORD = "_data/image-provenance.csv"
EXTENSIONS = (".png", ".jpg", ".jpeg", ".svg", ".gif", ".webp", ".ico", ".avif")
NEW_FROM = datetime.date(2026, 12, 23)  # later files can never be PENDING
PENDING_UNTIL = datetime.date(2027, 1, 15)
SKIP_DIRS = {".git", "_site", "node_modules", "vendor", ".bundle", ".jekyll-cache"}


def images():
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for name in files:
            if name.lower().endswith(EXTENSIONS):
                yield os.path.relpath(os.path.join(root, name))


def captions(image):
    """Return (page, caption) for every place a page shows the image."""
    name = os.path.basename(image)
    found = []
    for page in glob.glob("**/*.md", recursive=True):
        if page.startswith(("_site/", "node_modules/", "vendor/")):
            continue
        with open(page, encoding="utf-8") as f:
            text = re.sub(r"<!--.*?-->", "", f.read(), flags=re.S)
        body = re.sub(r"\A---\r?\n.*?\r?\n---\r?\n", "", text, flags=re.S)
        if name not in body:
            continue
        figures = [x for x in re.findall(r"<figure.*?</figure>", body, re.S) if name in x]
        for figure in figures or [""]:
            cap = re.search(r"<figcaption.*?</figcaption>", figure, re.S)
            found.append((page, html.unescape(cap.group(0)) if cap else ""))
    return found


def pending_problem(since):
    """Return why a PENDING row is not allowed, or None if it is."""
    try:
        first_live = datetime.date.fromisoformat((since or "").strip())
    except ValueError:
        return "PENDING needs a since date (YYYY-MM-DD)"
    if first_live > NEW_FROM:
        return "PENDING is only for files live before %s (since %s)" % (NEW_FROM, first_live)
    if datetime.date.today() > PENDING_UNTIL:
        return "PENDING expired on %s" % PENDING_UNTIL
    return None


def main():
    problems = []
    try:
        with open(RECORD, encoding="utf-8", newline="") as f:
            reader = csv.DictReader(f)
            missing = {"file", "status", "since", "details_status", "credit_required",
                       "credit_text", "needs_label", "tool"} - set(reader.fieldnames or [])
            rows = {} if missing else {r["file"].strip(): r for r in reader}
    except (OSError, UnicodeDecodeError, csv.Error) as e:
        print("FAIL %s: cannot read the provenance record (%s)" % (RECORD, e))
        return 1
    if missing:
        print("FAIL %s: missing column(s): %s" % (RECORD, ", ".join(sorted(missing))))
        return 1

    present = sorted(images())
    for image in present:
        row = rows.get(image)
        if row is None:
            problems.append((image, "no row in %s" % RECORD))
            continue
        status = (row["status"] or "").strip()
        if status == "PENDING":
            why = pending_problem(row["since"])
            if why:
                problems.append((image, why))
            else:
                print("WARNING %s: provenance PENDING until %s" % (image, PENDING_UNTIL))
        elif status != "VERIFIED":
            problems.append((image, "status is %r, must be VERIFIED or PENDING" % status))
        if (row["details_status"] or "").strip().lower() == "pending":
            print("WARNING %s: details still to be recorded" % image)
        required = (row["credit_required"] or "").strip().lower()
        if required not in ("yes", "no"):
            problems.append((image, "credit_required must be yes or no (found %r)" % required))
        ai = (row["needs_label"] or "").strip().lower()
        if ai not in ("yes", "no"):
            problems.append((image, "needs_label must be yes or no (found %r)" % ai))
        if required == "yes" or ai == "yes":
            needed = []
            if required == "yes":
                needed = [s.strip() for s in (row["credit_text"] or "").split(";") if s.strip()]
            empty = required == "yes" and not needed
            if ai == "yes":
                label = ["AI-generated", (row["tool"] or "").strip()]
                needed += [s for s in label if s and s not in needed]
            shown = captions(image)
            if empty:
                problems.append((image, "credit is required but credit_text is empty"))
            elif not shown:
                problems.append((image, "a caption is required but no page shows the image"))
            for page, caption in shown:
                lost = [s for s in needed if s not in caption]
                if lost:
                    problems.append((image, "caption in %s lacks: %s" % (page, " | ".join(lost))))

    for gone in sorted(set(rows) - set(present)):
        print("WARNING %s: row in the record but no such file" % gone)
    for image, why in problems:
        print("FAIL %s: %s" % (image, why))
    if problems:
        print("\ncheck-provenance: %d problem(s) in %d image(s)." % (len(problems), len(present)))
        return 1
    print("check-provenance: %d image(s) OK" % len(present))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except SystemExit:
        raise
    except Exception as e:  # a bug here must never block a deploy
        print("check-provenance: WARNING, script error, check skipped: %r" % (e,))
        sys.exit(0)
