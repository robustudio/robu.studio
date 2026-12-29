# _src — sources of the hand-built app pages

Folders that start with `_` are not published by GitHub Pages. Everything the visitor sees is the finished
HTML in the repo root; this folder only holds what is needed to change those pages comfortably.

| Folder | Builds | How |
|---|---|---|
| `taksi-hesap/` | `../t-hesap.html` | `node _src/taksi-hesap/build.mjs` (no dependencies) |
| `yip/` | `../yip.html` | `node _src/yip/build.mjs` (no dependencies) |
| `tv-list/` | `../tv-list.html` | `node _src/tv-list/build.mjs` (no dependencies) |
| `pagely/` | `../pagely.html` | `node _src/pagely/build.mjs` (no dependencies) |
| `pigeon/` | `../pigeon.html` | `node _src/pigeon/build.mjs` (no dependencies; the dotted world map is baked by `make-map.mjs` into `map-dots.txt`, Natural Earth public-domain data) |
| `taksi-filo/` | `../taksi-filo.html` | `node _src/taksi-filo/build.mjs` (no dependencies; `taxi.txt` = the Taksi Hesap taxi SVG, screens in `assets/taksi-filo/` come from `Taksi-Filo/store-screenshots/ads/{tr,en}-light`, resized to 520 px) |
| `vardiya-takip/` | `../vardiya-takip.html` | `node _src/vardiya-takip/build.mjs` (no dependencies; screens in `assets/vardiya-takip/` are sample-data screenshots of the app, resized to 520 px; hub tile + card in index.html since 2026-12-24) |
| `shared/` | — | pieces used by several pages (the Noot "ROBU" wordmark font) |

- Words (EN / ES / TR): `<app>/copy.json`. Layout, CSS and motion: `<app>/template.html`.
- Rebuilding without edits reproduces the live page byte for byte.
- Each app page is designed on its own (not from one shared template). The old all-pages generator was retired on
  purpose — do not recreate it; it would overwrite hand-built pages and the hub (`index.html`, the studio's own design).
- Please do not touch `yip/` (the Yip web app, built elsewhere) or `legal/`, `privacy/`, `iplik/` (published legal pages).

Taksi Hesap (T-Hesap) is now called **Taksi Hesap**; the file names (`t-hesap.html`, `legal/t-hesap/`) stay as they are
because store listings link to them.

> **Taksi Hesap Filo page is off the site (2026-12-24)**: the app is not published yet, so `taksi-filo.html`, its hub tile/card and its legal pages were removed. Everything needed to bring it back is kept: `_src/taksi-filo/` (rebuild with `node _src/taksi-filo/build.mjs`; add the three footer legal links + their per-language script lines again), `assets/taksi-filo/`, `assets/hub/filo-*.jpg`, `icons/s/taksi-filo.webp`, and the git history (`git show 2c45e94` and the commit after it). The legal sources are in `robu-legal/taksi-filo/`.

> **Pigeon and Yip are off the site too (2026-12-24)**, same reason (neither app is published): `pigeon.html`, `yip.html`, the `iplik.html` redirect, the Yip web app `yip/app/`, the Yip legal pages `iplik/`, the Pigeon legal pages `legal/pigeon/`, their hub tile/card, their `/legal/` list entries and the hub's "In development" filter chip (no card used it any more) were removed. Kept for bringing them back: `_src/pigeon/`, `_src/yip/`, `assets/pigeon/`, `assets/iplik/`, `assets/hub/`, the icons, and the git history (the commit right after `f680a67`; `git show <commit>^:yip/app` restores the web app). Legal sources: `robu-legal/pigeon/`, `robu-legal/yip/`. The hub text "knitters, and people who still write real letters" (hero_sub) was left as it is. 2026-12-28: the three Yip legal pages in `iplik/` and the Yip section on `/legal/` are back (the app links to them); `yip.html`, the hub card and `yip/app/` stay off. 2026-12-29: `yip.html` is back as a "coming soon" page and `iplik/index.html` redirects to it (the app's share link points to `/iplik/`); the hub card and `yip/app/` stay off.
