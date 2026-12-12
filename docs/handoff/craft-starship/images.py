# Lists the pictures of a ringwatchers.com article (fetched as in prose.py) with their captions, so that
# the ones worth looking at can be handed to sheet.sh.
#
#   python3 -I images.py <scratch>/<slug>.html
#
# Each line is: number, image id with its extension, caption. The pairing is by position in the page's data
# and is sometimes off by one picture, so look at a picture before trusting its caption.
import sys, re, html, json

p = sys.argv[1]
s = open(p, encoding="utf-8", errors="replace").read()
scripts = re.findall(r"<script\b([^>]*)>(.*?)</script>", s, flags=re.S)
big = max(scripts, key=lambda t: len(t[1]))[1]
strs = re.findall(r'"((?:[^"\\]|\\.){20,})"', big)
last = None
n = 0
for t in strs:
    try:
        t2 = json.loads('"' + t + '"')
    except Exception:
        t2 = t
    m = re.match(r"^/api/images/([0-9a-f-]+)-original\.(\w+)$", t2)
    if m:
        last = (m.group(1), m.group(2))
        continue
    if last and ("ourtesy" in t2):
        cap = re.sub(r"<[^>]+>", " ", t2)
        cap = html.unescape(re.sub(r"\s+", " ", cap)).strip()
        n += 1
        print(f"{n:3d} {last[0]}.{last[1]}  {cap[:150]}")
        last = None
