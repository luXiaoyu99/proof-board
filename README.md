# Proof Board

<img src="app/src/assets/icon.svg" alt="Proof Board icon" width="112">

[English](README.md) · [Русский](app/docs/README.ru.md) · [Español](app/docs/README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8)
[![CI](https://github.com/luXiaoyu99/proof-board/actions/workflows/ci.yml/badge.svg)](https://github.com/luXiaoyu99/proof-board/actions/workflows/ci.yml)
[![License MIT](https://img.shields.io/badge/License-MIT-22A669)](LICENSE)

Create image review boards with coordinate-based comments. Everything runs in your browser.

![Proof Board screenshot](app/docs/images/preview.jpg)

## What you get

- **Pinned comments**: write comments as CSV (`x,y,text`), where `x` and `y` are percentages from the left and top edges (0–100). Each comment becomes a numbered pin on the image.
- **A version you can verify**: the board shows the SHA-256 of the image file, so everyone can check they review the same version.
- **Two files to share**: `proof.html` (a self-contained board with pins and a comment list) and `proof.json` (version name, image hash, comments).
- **Images**: PNG, JPEG, WebP or GIF up to 20 MiB; up to 10,000 comment rows.
- **Local by design**: nothing is uploaded. Saving a project in this browser is optional and happens only when you ask.
- **Comfortable to use**: English, Russian and Spanish; light, dark or system theme; installable and works offline.

## Quick start

Node.js 22+ is the only requirement; there is nothing to install.

- Windows: double-click `app\command\Start.cmd`
- macOS: double-click `app/command/Start.command`, or run `sh app/command/start.sh`
- Any system with `make`: `make start`

Open <http://127.0.0.1:8813/>, or press `O` in the launcher window to open it in your default browser.

The app is static: `index.html` sits in the repository root, so GitHub Pages can publish it straight from the `main` branch (Settings → Pages → Deploy from a branch → `main` / root).

## Comment format

```csv
x,y,text
25,30,Clarify the headline
70,75,Make the button larger
```

`x` is the distance from the left edge and `y` from the top edge, both in percent. Text may be quoted if it contains commas.

## Configuration

| Setting | Default | Notes |
|---|---|---|
| `PORT` | `8813` | Free port for the local server |
| Image size | 20 MiB | PNG, JPEG, WebP, GIF |
| CSV | 4 million characters, 10,000 rows | |

## Develop

```text
index.html  sw.js  README.md  LICENSE  Makefile   web entry, service worker (must stay in the root), docs
app/
  command/   launchers (Start.cmd, Start.bat, Start.command, start.sh) and clean.mjs
  server/    local server and the open-in-browser helper
  src/       the web app: js/, css/, assets/ (icons), manifest
  tests/     Node.js tests
  docs/      translations, screenshot, notes
```

```sh
make test        # all tests (Node.js 22+)
make clean       # list caches and logs; make clean-apply deletes them
```

## License

[MIT](LICENSE)
