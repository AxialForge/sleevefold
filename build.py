import html, json, pathlib, re, shutil
import markdown
R = pathlib.Path(__file__).parent; C = json.loads((R / "config.json").read_text(encoding="utf-8")); OUT = R / "docs"
# Address, name, source, description. The first list is the menu at the top, the second the pages reached from Legal.
TABS = [("", "Features", "home.html", "Scan and sort your trading cards on iPhone and Android"), ("manual", "Manual", "manual.md", "How to use every part of the app"),
        ("troubleshooting", "Troubleshooting", "troubleshooting.md", "What to do when something doesn't work"), ("releases", "Releases", "releases.md", "What is new on iPhone and Android"),
        ("legal", "Legal", "legal.md", "Privacy policies, terms and notices for both stores"), ("about", "About", "about.md", "Requirements, price, credits and contact")]
LEGAL = [("privacy", "Privacy", "privacy.md", "The privacy policies for iPhone and Android"), ("privacy/iphone", "Privacy policy for iPhone", "privacy/iphone.md", "What stays on your iPhone, and what doesn't"),
         ("privacy/android", "Privacy policy for Android", "privacy/android.md", "What stays on your Android phone, and what doesn't"), ("terms", "Terms", "terms.md", "The rules for using the app")]
ROOT = lambda path: "../" * len(path.split("/")) if path else ""
CHIP = {"iPhone": "ios", "Android": "android"}
def fill(s, path=""):
    """{{name}} comes from config.json, {{root}} is the way back to the front page, ((iPhone)) marks what only one app has."""
    s = re.sub(r"\{\{(\w+)\}\}", lambda m: ROOT(path) if m[1] == "root" else str(C[m[1]]), s)
    return re.sub(r"\(\((iPhone|Android)\)\)", lambda m: f'<span class="os {CHIP[m[1]]}">{m[1]}</span>', s)
def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
def page(path, tab, body, text):
    up = ROOT(path)
    link = lambda p: up + (p + "/" if p else "") or "./"
    nav = "".join(f'<a href="{link(p)}"{" aria-current=page" if p == path else " aria-current=true" if p == "legal" and path in [x[0] for x in LEGAL] else ""}>{t}</a>' for p, t, _, _ in TABS)
    title = C["name"] + (": " + text if not path else ", " + tab[0].lower() + tab[1:])
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(text)}">
{'<meta name="robots" content="noindex">' if C["noindex"] else ""}<meta name="color-scheme" content="light dark"><meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' 'unsafe-inline'; script-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'">
<link rel="icon" href="{up}assets/icon.svg"><link rel="stylesheet" href="{up}assets/house.css"><link rel="stylesheet" href="{up}assets/style.css"><script src="{up}assets/app.js" defer></script>
</head>
<body>
<a class="skip" href="#page">Skip to the page</a>
<header class="top"><div class="in"><a class="brand" href="{link("")}"><img src="{up}assets/icon.svg" alt="">{C["name"]}</a><nav aria-label="Pages">{nav}</nav></div></header>
<main id="page" tabindex="-1">{body}</main>
<footer><div class="in"><span>© 2026 {C["developer"]}</span><a href="{link("manual")}">Manual</a><a href="{link("troubleshooting")}">Troubleshooting</a><a href="{link("releases")}">Releases</a><a href="{link("legal")}">Legal</a><a href="{link("privacy")}">Privacy</a><a href="{link("terms")}">Terms</a><a href="{link("about")}#contact">Contact</a><span class="r">No cookies, trackers or outside fonts.</span>
<p class="fine">{C["name"]} is unofficial. It is not affiliated with, endorsed by or sponsored by any card publisher or grading company.</p></div></footer>
</body></html>
'''
HOW = json.loads((R / "content" / "how.json").read_text(encoding="utf-8"))
def how(m):
    d = HOW[m[1]]
    return f'<figure class="how" data-how="{m[1]}"><div class="stagebox" aria-hidden="true"></div><figcaption><strong>{d["title"]}</strong><ol>' + "".join(f"<li>{x}</li>" for x in d["steps"]) + "</ol></figcaption></figure>"
def text_page(md, tab, path):
    src = fill((R / "content" / md).read_text(encoding="utf-8"), path); h = markdown.markdown(src, extensions=["tables", "sane_lists"])
    h = re.sub(r"<p>\[\[(\w+)\]\]</p>", how, h)
    h = re.sub(r"<h([23])>(.*?)</h\1>", lambda m: f'<h{m[1]} id="{slug(re.sub("<.*?>", "", m[2]))}">{m[2]}</h{m[1]}>', h).replace("<table>", '<div class="scroll"><table class="tbl">').replace("</table>", "</table></div>")
    heads = re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', h); first, *rest = re.split(r"(?=<h2 )", h)
    toc = '<nav class="toc" aria-label="On this page"><ul>' + "".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in heads) + "</ul></nav>"
    find = f'<div class="find"><label for="q">Search the {tab.lower()} page</label><input id="q" type="search" autocomplete="off" placeholder="{"backup" if tab == "Manual" else "glare"}"><p id="hits" role="status"></p></div>' if tab in ("Manual", "Troubleshooting") else ""
    return f'<div class="pagehead"><div class="in">{first}{find}</div></div><div class="in cols">{toc}<div class="text">' + "".join(f'<section class="part">{r}</section>' for r in rest) + "</div></div>"
if OUT.exists(): shutil.rmtree(OUT)
shutil.copytree(R / "assets", OUT / "assets"); (OUT / ".nojekyll").write_text("")
def put(p, text): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(text, encoding="utf-8", newline="\n")
for path, tab, src, text in TABS + LEGAL:
    body = re.sub(r"(?m)^\s*\[\[(\w+)\]\]$", how, fill((R / "content" / src).read_text(encoding="utf-8"), path)) if src.endswith(".html") else text_page(src, tab, path)
    put(OUT / path / "index.html", page(path, tab, body, text))
put(OUT / "404.html", page("404", "Not found", '<div class="pagehead"><div class="in"><h1>This page doesn\'t exist</h1><p>Pick a page at the top to go on.</p></div></div>', "Page not found").replace('../', C["base"]))
print("built", len(TABS + LEGAL), "pages for", C["name"])
