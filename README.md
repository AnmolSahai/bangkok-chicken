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

- Tap, click or press Space for a small jump. Hold longer to go higher, and keep holding to glide. A meter beside the bird shows this for the first few jumps.
- The same goes for hats. Tap anywhere above a chef to drop onto the hat and bounce. Hold to bounce higher.
- Short-hop from a yellow mark. Tap again as you land on a gold hat to spring onto a higher platform.
- Tap in midair for a wingbeat. Further taps only slow the fall. Swipe or drag down to dive, or press the down arrow.
- The bird vaults cooks and crates by itself and slides under low signs. Tap during a vault to knock the cook out and spring off. Tap under a sign to leap out the far side.
- Any vertical face is a wall. Tap at its foot to run up it, tap while sliding to kick away. A quick kick becomes a somersault and pays extra. Near the top the bird grabs the ledge and pulls itself up.
- Swipe down on the ground to tackle. It knocks out cooks and breaks crates.
- Steam vents burn on a steady beat. Hop them while they burn, or run straight across between bursts.
- Where the street splits, pick a floor. Hold to jump to the walkway, tap to stay on the street, or do nothing and drop downstairs. Some lower floors are basements with stairs back up; others lead to the next roof. A signpost with arrows marks each split.
- Every stage runs through four districts, each with its own scenery, enemies and ways to cross a gap.
- Awnings bounce you, higher if you hold. Jump to catch a zip line and tap to let go. Hold to ride rising wind. Old boards fall just after you step on them.
- Never land on a durian helmet. Jump over it, or slide into it. Ghost festival dancers take two hits. Stay on the ground under a live wire.
- Dive into the floor to slam. It knocks out chefs and smashes woks just ahead. Tap as you land to spring higher.
- Stomps, quick kicks, close calls and slams build a chain. Coins keep it alive. Long chains speed up the run.
- During Chilli Rush, run straight through chefs and thrown food. Gold hats still need a bounce.
- In the duel, land on a durian to knock it back and force the head chef to charge.
- The checkpoint restores one lost heart.

The game never explains itself during a run. "How to play" on the title lists every move, and the practice rooms give hints.

## The flat run (prototype)

`python3 build.py` also writes `dist/run.html`, a rebuild on a flat, side-on plane with five levels. It shares the art in `src/` and nothing else.

| Change | Source |
| --- | --- |
| Jump, glide, flap, auto-hop, bounce, wall kick, and the rules of everything the bird touches | `run/sim.js` |
| The parts a level can be made of | `run/stage.js` in `lay()` |
| The levels, laid out by hand in tiles, with the ideal run the coins follow | `run/levels/1.js` to `5.js` |
| Camera, and what is drawn where | `run/view.js` |
| Renderer: passes, quality levels, materials by colour | `run/gfx/render.js` |
| Shaders: PBR surfaces, sky, bounce light, fog, water, particles, finish | `run/gfx/shaders.js` |
| Sun height, haze and clouds of each district | `run/gfx/sky.js` in `skies` |
| Weather particles | `run/gfx/air.js` |
| Procedural palms, trees, bushes and street clutter | `run/gfx/nature.js` |
| Input, clock, sounds, level picker and saved eggs | `run/play.js`, `run/page.html` and `run/page.css` |

The renderer is plain WebGL 2. Each frame draws a shadow map, a small atmosphere, the scene with physically based materials, one bounce of light gathered in screen space, fog walked through the shadow map, water that refracts and reflects the scene, particles, and bloom with a film curve. It has three quality levels. On Auto it lowers resolution and then effects when frames come late, and the pause card can fix a level by hand. Without WebGL 2 it falls back to the plain canvas painter in `src/fallback.js`.

`node tests/flat.js` plays the ideal run of every level, checks that every press has room for error and that the bird stays on screen both ways up, and sends clumsy players through to look for dead ends and unfair spots. Add a number to test one level: `node tests/flat.js 3`.

## Where to edit

| Change | Source |
| --- | --- |
| Stage layouts and egg positions | `src/core.js` in `course()` |
| Split levels: which floors a split has, their heights and stairs | `src/core.js` in `split()`; `src/floors.js` for the looks; `src/camera.js` in `levelView()` |
| Thai ornaments: garlands, lettering, kites, the Giant Swing, Wat Arun, barges, tuk-tuks | `src/thai.js` |
| Districts, and what fills the roofs in each one | `src/encounters.js` in `districts` and `patterns` |
| Spacing, difficulty and variety of encounters | `src/encounters.js` in `hopTo()`, `phrase()` and each pattern's `hard` |
| Awnings, zip lines, wind, ropes, lifts, animals | `src/gadgets.js` for the rules, `src/fixtures.js` and `src/critters.js` for the looks |
| Light, weather and backdrop of each district | `src/scenery.js` |
| Walls, ledges, vaults and patrols | `src/moves.js` |
| Jump, glide and bounce timing | `src/core.js` in `fly()`, `trim()`, `hatBelow()`, `bounceTarget()` and `launch9()` |
| The list of moves, and hints in the practice rooms | `src/app.js` in `renderGuide()` and `help()` |
| Controls, HUD, and effects | `src/app.js`, `src/game.html`, `src/extras.css` and `src/audio.js` |
| Chicken and chefs | `src/cast.js` |
| Frame interpolation, springs and pose blending | `src/motion.js` |
| Combo, slam and tempo rules | `src/core.js` in `link()`, `shockwave()`, `pulse()` and `playSpeed()` |
| Camera and rendering | `src/camera.js`, `src/engine.js`, `src/fallback.js` and `src/world.js` |
| Roofs, rooms, landmarks and shared buildings | `src/platforms.js`, `src/skins.js`, `src/interiors.js`, `src/exteriors.js`, `src/diorama.js` and `src/objects.js` |
| Upgrades and saved progress | `src/market.js` |

Encounters are laid out in seconds of running, not pixels, so hats sit one bounce apart at every stage's speed. Each pattern is rated from 1 (a breather) to 3 (a real test). Each district opens gently, builds up, and never puts two hard ideas in a row. `tests/flow.js` checks this against the physics.

Sounds, shaders and every district's scenery are prepared behind the title screen. The simulation runs at 150 steps per second and the display interpolates between steps, so motion stays even at any refresh rate. Tempo changes and impact holds scale the presentation clock only and never alter the physics. The chicken moves along a side-view path. Three.js draws the 3D scene in WebGL, with a Canvas fallback. The browser stores progress locally, so a different browser or site address can have a separate save.

## Tests

Run `node tests/run.js` with Node.js 20 or newer. It checks controls, that the camera keeps the bird in view when it goes back, recovery, walls, ledges, vaults, slides, elevated routes, that every floor of every split can be chosen, survived and left again, style moves, every district part and creature, that neighbouring districts differ and that no jump can skip a required spring, that rows of hats match the bird's bounce, then replays five recorded sequences of presses and releases and the final duel. If the layouts or physics change, run `node tests/solve.js` to search for new routes with all five eggs and three hearts. Routes that still work are kept. It rewrites `tests/routes.jsonl` and fails to find a route if a stage has become impossible.

## Included dependencies

The project includes a prebuilt Three.js 0.160.1 bundle, its entry file and the MIT notice in `vendor/`. Bangers and Nunito and their SIL Open Font License notices are in `assets/fonts/`. The build embeds the notices into the output. Six MP3 effects are in `assets/sounds/`.

Only if the Three.js imports change, rebuild the vendor bundle with the following commands.

```sh
npm install --no-save --package-lock=false three@0.160.1 esbuild@0.28.2
npx esbuild vendor/three-entry.js --bundle --format=iife --global-name=T --minify --outfile=vendor/three.min.js
python3 build.py
```
