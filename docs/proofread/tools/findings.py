"""Print every finding of the consistency reports that names a file of one batch.

usage (from the repository root): python3 docs/proofread/tools/findings.py <batch>
A batch is a name from docs/proofread/lesson-batches.txt or figure-batches.txt.
"""
import glob
import os
import re
import sys

if len(sys.argv) != 2:
    sys.exit(__doc__)
batch = sys.argv[1]
paths = []
for listing in ("lesson-batches.txt", "figure-batches.txt"):
    for line in open(f"docs/proofread/{listing}", encoding="utf-8"):
        parts = line.split()
        if parts and parts[0] == batch:
            paths.append(parts[-1])
if not paths:
    sys.exit(f"no batch called {batch}")

# A report names a file by its path, or by its name with or without the extension.
names = set()
for path in paths:
    stem = os.path.splitext(os.path.basename(path))[0]
    names.add(stem)
    lesson = re.match(r"\d+[a-z]?-(.+)", stem)
    if lesson:  # drawings are called <lesson-id>-<name>.svg
        for svg in glob.glob(os.path.join(os.path.dirname(path), "figures", lesson.group(1) + "-*.svg")):
            names.add(os.path.basename(svg))
pattern = re.compile("|".join(sorted((re.escape(n) for n in names), key=len, reverse=True)))

reports = ["docs/proofread/reports/consistency-engines.md", "docs/proofread/reports/consistency-vehicles.md"]
reports += sorted(glob.glob("docs/proofread/reports/consistency-constants-parts/*.md"))
reports += sorted(glob.glob("docs/proofread/reports/consistency-vehicles-parts/*.md"))
skip = re.compile(r"^#+ .*(Checked and consistent|consistent lists|Sources|Method|Scope|How to cite|Severity|hand back)", re.I)
total = 0
for report in reports:
    if report.endswith("SUBBRIEF.md"):
        continue
    text = open(report, encoding="utf-8").read()
    blocks = re.split(r"(?m)^(?=#{2,3} |- \*\*N\d+\. )", text)
    skipping_section = False
    for block in blocks:
        head = block.split("\n", 1)[0]
        if head.startswith("## "):
            skipping_section = bool(skip.match(head))
        if skipping_section or skip.match(head) or not pattern.search(block):
            continue
        total += 1
        print(f"\n━━━ {report.replace('docs/proofread/reports/', '')}\n{block.strip()}")
print(f"\n{total} findings name a file of {batch}: {', '.join(sorted(n for n in names if not n.endswith('.svg')))}")
