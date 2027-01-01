# Website for the card app

Not published. It goes online only after the name is cleared, the release audit is passed and the owner says yes.

- `config.json`: the app's name and other facts, used on every page. Changing the name here changes it everywhere.
- Layout: the AxialForge project style from the shopdeck site (`assets/house.css`, a copy). `assets/style.css` adds the demos.
- `content/how.json`: the steps of the animated how-tos. The drawings are `SCENES` in `assets/app.js`. In a text, `[[scan]]` on a line of its own puts one in.
- `content/`: the texts. `assets/`: style and script. `build.py` puts them together in `docs/`.
- Build: `python3 build.py` (needs the `markdown` package). Look at it: `python3 -m http.server -d docs 8123`.
- `base` is the folder the site lives in, such as `/cards/` for a project page on GitHub. Only the "not found" page needs it.
- `noindex` keeps search engines away. Set it to false when the site goes public.

Rules: no real card pictures, logos or Pokémon names in drawings. No trackers, cookies, outside fonts or scripts.
The privacy text must say the same as the app (Settings, Privacy) and `docs/appstore/privacy-policy.md`.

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
| `/privacy/` | Privacy policy | `content/privacy.md` |
| `/terms/` | Terms of use | `content/terms.md` |
| `/about/` | About, credits, contact | `content/about.md` |
| `404.html` | Page not found | in `build.py` |

**Unfinished.**

- The site is not online. Before that: trademark clearance of the name, the release audit, and the owner's yes.
- `noindex` is still on. Turn it off when the site goes public.
- `status` says "Coming to the App Store", and there is no store link yet.
- `updated` is the date shown on the privacy and terms pages. Change it when those texts change.
- The app already links to the planned address, so the site must be live before the app is released.

**Take the site down, or go back.** You need to be signed in to GitHub as AxialForge.

- Take it down: in the repo, open Settings, Pages. Beside "Your site is live at", open the menu and choose **Unpublish site**. This removes the site, not the files.
- Go back to an older version: `git revert <commit>`, build, check, and push. Pages then publishes the older text.
- Afterwards open the address in a private window to see that it worked. Copies can stay in caches for some minutes.
- The app links to this site. If it stays down, the links in the app lead nowhere.

`docs/appstore/privacy-policy.md`, named above, is in the app's own repo, not here.
