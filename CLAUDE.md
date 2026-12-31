# Dream Jammers — context for Claude Code

Read `docs/concept.md` first, then `docs/class-kits.md`. Those two files
hold every design decision Colin has made; treat them as source of truth
and don't re-litigate settled calls (they're marked as decided, with
rejected alternatives noted).

For current status, how the build works and open threads, read
`docs/handoff.md`.

## The game in one paragraph

Four-player class-based horde game. The team invades dreams; each
subject is a themed realm ending in a boss. Prototype realm is a drained
black-and-white gothic suburb (shops and spawn interiors in color,
enemies purple/red so they pop) where an octopus entity is draining the
color from Colin's life. Ship is the hub/spawn in a cul-de-sac; first
shop on its outer wall, town drug store is a secondary shop.

## Classes (resource ownership is the identity rule)

- Tank/medic owns health. Bubble Slappers, health pack toss, bait toss,
  bubble dome that pops monsters away on expiry. Ult: defibrillator
  self-shock, invulnerability arcs to nearby teammates.
- Engineer robot (roller skates) owns ammo. Wrench, sentry, ammo-only
  dispenser, oil slick that dries up + cooldown. Ult: Overclock.
- Psychic owns damage by connecting things, glass cannon. Never holds
  weapons, they levitate. Bent spoon melee, Synapse / Change of Mind /
  Brain Freeze. Ult: Hive Mind (burst).
- Warrior cat owns space, fastest (Tank slowest). Training sword,
  Roaring Meow, dash-slash, apple seed spit snare. Ult: Catpple Tree —
  sustained apple rain, shadow is the AoE, fallen apples leave slow seeds.

Everyone starts with class melee (permanent slot) + slingshot.

## Settled calls — do not reopen

- Giant mole pitfalls have NO class counter on purpose; holes shrink and
  disappear over time. Temporary terrain event.
- Tank ult is defibrillator paddles, not syringes. Taunt rejected
  (too similar to bait). Armor packs rejected (steps on Tank).
- Ability upgrade trees are explicitly later. Dash-slash late-round
  scaling is the first known test case.
- Blobby/zany enemies over horrific; save horrific for the boss.
- Original IP only. Earthbound is inspiration, never assets.

## Code conventions

- Prototyping in three.js; final engine undecided (Godot or Unity), so
  keep game logic separable from rendering where practical.
- Modules in `src/modules/` are self-contained: `createX(THREE, options)`
  returns `{ group, update(t, dt), ...helpers }`. No model files, no
  external textures. Follow that shape for new modules.
- Color language: gray = drained, color = danger/objective,
  candy = dream-state. Purple/red enemies against gray town.

## Working with Colin

He designs fast and decides plainly — offer options, he picks. Save his
decisions into `docs/concept.md` as dated entries. Specific reading of
his sketches lands; generic praise doesn't.
