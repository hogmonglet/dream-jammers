# Dream Jammers

Mission-based dream-invasion horde game. Each subject is a themed realm
ending in a boss. Prototype level: a bleak black-and-white gothic-suburb
town where the color has been drained, and the team hunts the entity
draining it.

Lineage: TF2 class identity + Mann vs. Machine upgrade trees +
Earthbound Americana-nightmare fuel. Enemies are mined from Colin's own
artwork. Original IP — no Earthbound assets or characters.

## Repo layout

- `docs/concept.md` — full concept doc, all decisions to date
- `docs/design-update-2026-12-18.md` — Dec 18 design session, written as a handoff
- `docs/class-kits.md` — all four class kits and ultimates on one sheet
- `src/modules/` — paste-ready three.js modules (no model files, no textures)
  - `spawn-house-threejs.mjs` — gray gothic spawn house, purple tunnel
  - `blobby-enemies-threejs.mjs` — hex-eyed slug + maw blob
  - `ship-threejs.mjs` — arrival ship / hub: spawn, shop, buildables, eye lookout
  - `catpple-tree-threejs.mjs` — Warrior ultimate: apple rain, shadow is the AoE
- `prototype/dream-jammers.html` — the playable build, one self-contained file (three.js comes from a CDN)
- `prototype/viewer/` — old-vs-new model viewer (open `index.html`)
- `prototype/hud-test/` — animated hand-inked HUD test from Colin's sketch
- `art/dream-jammers-models.blend` — every remodeled enemy and weapon in one Blender file
- `art/blender-source/` — scripts that sculpt the models, their game code, and `game.py`, which assembles the build
  from `base-build.html.gz`. Paths inside point at Claude's workspace, so adjust them before rebuilding
- `art/tests/` — headless checks, playtest bots and the capture scripts
- `sketches/` — Colin's design sketches (source art for the modules)

## Status

Playable three.js prototype in an art pass: enemies and most weapons are
remodeled. The Tank is the first class in the game. Start with `docs/handoff.md`.
Final build target undecided (Godot or Unity). The older modules in
`src/modules/` are the first sketches of those pieces.

## Next design step

How the suburban environment gets remixed with the dream aesthetic:
shops and spawn interiors in color, plus dream-state sections distinct
from gothic suburbia (e.g. candy areas with giant straws).
