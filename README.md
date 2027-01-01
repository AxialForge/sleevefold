# Sleevefold website

Features, manual, releases, privacy policies and terms of Sleevefold for iPhone and Android: https://axialforge.github.io/sleevefold/

GitHub Pages serves `docs/` from `main`, so every push to `main` is live within minutes.

- `config.json`: the app's name and other facts, used on every page. Changing the name here changes it everywhere.
- Layout: the AxialForge project style from the shopdeck site (`assets/house.css`, a copy). `assets/style.css` adds the demos.
- `content/how.json`: the steps of the animated how-tos. The drawings are `SCENES` in `assets/app.js`. In a text, `[[scan]]` on a line of its own puts one in.
- `content/`: the texts. `assets/`: style and script. `build.py` puts them together in `docs/`.
- Build: `python3 build.py` (needs the `markdown` package). Look at it: `python3 -m http.server -d docs 8123`.
- `base` is the folder the site lives in, such as `/cards/` for a project page on GitHub. Only the "not found" page needs it.
- `noindex` keeps search engines away. It is off since the site went public.

Rules: no real card pictures, logos or Pokémon names in drawings. No trackers, cookies, outside fonts or scripts.
Each privacy text must say the same as its app (Settings, Privacy): `privacy/iphone.md` as `docs/appstore/privacy-policy.md` in the iPhone repo, `privacy/android.md` as `docs/play/privacy-policy.md` in the Android repo.
In a text, `((iPhone))` and `((Android))` mark what only that app has, and `{{root}}` is the way back to the front page. When a feature reaches the other app, change the marks, the table in `content/home.html` and `content/releases.md`.
Never rename a page under `/privacy/` after release: the stores link to it.

## Continue on another computer

**Build.** Needs Python 3.10 or later.

1. `python -m pip install markdown` (last built with Markdown 3.11.5 on Python 3.13)
2. Mac: `python3 build.py`. Windows: `python -X utf8 build.py`; without `-X utf8`, quotes and accents can come out wrong.
3. `python -m http.server -d docs 8123`, then open http://localhost:8123

Edit `content/`, `assets/` and `config.json`, never `docs/`: every build deletes and remakes that folder. Commit `docs/` together with the change.

**Pages.**

| Address | Page | Source |
|---|---|---|
| `/` | Features, with the demos | `content/home.html` |
| `/manual/` | Manual, with animated how-tos | `content/manual.md`, `content/how.json` |
| `/troubleshooting/` | Troubleshooting | `content/troubleshooting.md` |
| `/releases/` | What is new, per app | `content/releases.md` |
| `/legal/` | All policies, terms and notices for both stores | `content/legal.md` |
| `/privacy/` | Chooser, and how the two policies differ | `content/privacy.md` |
| `/privacy/iphone/` | Privacy policy for the App Store | `content/privacy/iphone.md` |
| `/privacy/android/` | Privacy policy for Google Play | `content/privacy/android.md` |
| `/terms/` | Terms of use | `content/terms.md` |
| `/about/` | About, credits, contact | `content/about.md` |
| `404.html` | Page not found | in `build.py` |

**Unfinished.**

- `status` says "In development for iPhone and Android", and there are no store links yet.
- `updated` is the date shown on the privacy and terms pages. Change it when those texts change.
- The app already links to the planned address, so the site must be live before the app is released.

**Take the site down, or go back.** You need to be signed in to GitHub as AxialForge.

- Take it down: in the repo, open Settings, Pages. Beside "Your site is live at", open the menu and choose **Unpublish site**. This removes the site, not the files.
- Go back to an older version: `git revert <commit>`, build, check, and push. Pages then publishes the older text.
- Afterwards open the address in a private window to see that it worked. Copies can stay in caches for some minutes.
- The app links to this site. If it stays down, the links in the app lead nowhere.

`docs/appstore/privacy-policy.md`, named above, is in the app's own repo, not here.
