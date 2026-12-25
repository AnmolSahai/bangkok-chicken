# Bangkok Chicken · Rooftop Rush

A one-button browser platformer set in Bangkok. Dodge chefs, bounce off gold hats and find five eggs in each of five stages. This source snapshot builds V9.

## Play and build

After cloning, run the following command from this directory with Python 3.8 or newer.

```sh
python3 build.py
```

Open `dist/index.html` in a browser. The generated HTML includes the game, fonts, sound effects and Three.js. It works offline. The build reads only local files and needs no Python packages. Git ignores the generated page.

To test over HTTP, run `python3 -m http.server 3000 --bind 127.0.0.1 --directory dist` and open [the game](http://127.0.0.1:3000/). The Stages menu offers practice for gold hats, wall kicks and the boss.

## Private deployments

The [deployment workflow](https://github.com/AnmolSahai/bangkok-chicken/actions/workflows/deploy.yml) tests the game and builds it on pull requests and pushes to `main`. After the checks pass on `main`, GitHub Actions publishes the generated game to the private `gh-pages` branch. Its commit message identifies the exact source commit. Failed tests leave the current version in place. The workflow can also be run manually on `main`.

[Download the latest successful build](https://github.com/AnmolSahai/bangkok-chicken/archive/refs/heads/gh-pages.zip) while signed in to GitHub. Extract the ZIP and open `index.html`. The repository is private and GitHub Pages is disabled. Keep development previews behind authentication or on localhost.

To mirror the deployment into a **dedicated** directory served by a private preview, use the commands below from a Git checkout with read access to `origin`. The first command watches for updates and replaces only the preview's `index.html`. Run the second command in a separate terminal for a localhost preview.

```sh
python3 tools/sync_preview.py ../bangkok-preview --watch
python3 -m http.server 3000 --bind 127.0.0.1 --directory ../bangkok-preview
```

The preview checks for new deployments once a minute while the watcher runs. Refresh after deployment to start the new version. Restart the watcher if the preview machine restarts. The GitHub workflow runs independently.

## Controls

- Tap, click or press Space to jump. Hold to glide and release to descend.
- Short-hop from a yellow mark. Tap again as you land on a gold hat to spring onto a higher platform.
- Tap once in midair for a wingbeat. Swipe or drag down to dive, or press the down arrow.
- Tap after gripping a wall to kick off.

## Where to edit

| Change | Source |
| --- | --- |
| Stage layouts and egg positions | `src/core.js` in `course()` |
| Jump, glide and bounce timing | `src/core.js` in `fly()`, `bounceTarget()` and `launch9()` |
| Controls, HUD, and effects | `src/app.js`, `src/game.html`, `src/extras.css` and `src/audio.js` |
| Chicken and chefs | `src/cast.js` |
| Camera and rendering | `src/camera.js`, `src/engine.js`, `src/fallback.js` and `src/world.js` |
| Scenery and objects | `src/interiors.js`, `src/exteriors.js`, `src/platforms.js`, `src/diorama.js` and `src/objects.js` |
| Upgrades and saved progress | `src/market.js` |

The simulation runs at 150 steps per second. The chicken moves along a side-view path. Three.js draws the 3D scene in WebGL, with a Canvas fallback. The browser stores progress locally, so a different browser or site address can have a separate save.

## Tests

Run `node tests/run.js` with Node.js 20 or newer. It checks controls, recovery, walls and elevated routes, then replays five recorded sequences of presses and releases and the final duel. If the layouts or physics change, check whether the saved input sequences in `tests/routes.jsonl` still match the intended paths.

## Included dependencies

The project includes a prebuilt Three.js 0.160.1 bundle, its entry file and the MIT notice in `vendor/`. Bangers and Nunito and their SIL Open Font License notices are in `assets/fonts/`. The build embeds the notices into the output. Six MP3 effects are in `assets/sounds/`.

Only if the Three.js imports change, rebuild the vendor bundle with the following commands.

```sh
npm install --no-save --package-lock=false three@0.160.1 esbuild@0.28.2
npx esbuild vendor/three-entry.js --bundle --format=iife --global-name=T --minify --outfile=vendor/three.min.js
python3 build.py
```
