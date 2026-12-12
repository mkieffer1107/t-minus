# Reading a ringwatchers.com article as plain text. The site sends the article's words inside a block of
# data in the page, not as HTML, so an ordinary "page to text" tool sees only the table of contents.
#
#   curl -sL -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36" \
#        https://ringwatchers.com/article/<slug> -o <scratch>/<slug>.html
#   python3 -I prose.py <scratch>/<slug>.html <scratch>/<slug>.txt
#
# Keep both files in your scratch folder, never in the repository: the text is the authors' own.
import sys, re, html, json

p = sys.argv[1]
s = open(p, encoding="utf-8", errors="replace").read()
scripts = re.findall(r"<script\b([^>]*)>(.*?)</script>", s, flags=re.S)
big = max(scripts, key=lambda t: len(t[1]))[1]
strs = re.findall(r'"((?:[^"\\]|\\.){25,})"', big)
out = []
for t in strs:
    try:
        t2 = json.loads('"' + t + '"')
    except Exception:
        t2 = t
    if re.search(r"\.(jpg|png|webp|gif)$", t2) or t2.startswith("/api/") or t2.startswith("http") or t2.startswith(":"):
        continue
    t2 = re.sub(r"<[^>]+>", " ", t2)
    t2 = html.unescape(t2)
    t2 = re.sub(r"\s+", " ", t2).strip()
    if len(t2) > 20:
        out.append(t2)
open(sys.argv[2], "w").write("\n\n".join(out))
print(len(out), "paragraphs,", sum(len(x) for x in out), "characters")
