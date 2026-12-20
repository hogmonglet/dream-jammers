# Dream Jammers — HUD Prototype Spec

For Claude. Colin's concept sketch: hud-concept-2026-12-20.jpg (ask Colin to
attach it; proportion/style authority for the HUD like the zombie turnaround
is for the zombie). Build after breakdown mechanics (Prompts 2-4 in
docs/claude-zombie-breakdown-prompts.md). Prototype in three.js test scene.

## Core idea

The game takes place inside someone's mind. The player looks through a
fisheye lens into the dream: the whole view sits inside an oval frame, HUD
elements styled into the corners outside/over the lens edge. One screenshot
should be identifiable as Dream Jammers.

## Layout (from Colin's sketch)

- **Top-left: Round count.** Big hand-drawn-style numeral ("ROUND 10"),
  tally marks as decoration beside it. Numeral is the readable element;
  tallies are flavor, cap them so Round 30+ stays clean.
- **Top-right: Zombies Left.** Label + big numeral (22), small zombie-face
  icon. **Dot cluster = one dot per zombie left** (Colin, Dec 20): the dots are not decoration, they are the count made visible. Each kill removes one dot, so the cluster visibly thins as the round drains. At high counts dots shrink/arrange in a grid so 50+ still fits the corner; the numeral remains authoritative.
- **Bottom-left: Health.** Class icon in a badge (sketch shows a fluffy
  one-eyed creature for the class) + numeric health (200/200). Add a bar or
  fill behind the number for at-a-glance reading; number stays authoritative.
- **Bottom-right: Weapon + ammo.** Weapon name label (PISTOL), simple weapon
  silhouette icon, ammo as mag/reserve (8/72).

Typography: hand-drawn display style for labels/numerals (marker/brush feel),
high contrast against the gray town. Color language matches the game: gray
world, saturated color = information/danger/life. HUD accents use enemy
palette colors (hot pink, yellow, mint) sparingly so they pop.

## Fisheye frame

- Oval vignette frame over the 3D view; corners outside the oval are dark
  and hold the HUD elements.
- Lens distortion of the 3D scene itself is a **separate adjustable setting**
  (slider 0-100%, default low ~20%). Full fisheye in first person causes
  motion sickness; the oval frame stays even at 0% distortion.
- Frame edge can carry subtle dreampunk metal trim / rivets to match the
  ship and mystery box aesthetic. Keep it thin; the town is the picture.

## Neuron cloud sky

- Sky filled with neuron cloud families: branching dendrite shapes with
  cell bodies (soma + nucleus) as cloud masses, flat style matching the
  town, gray/pale against darker sky at start.
- Animated behaviors (prototype at least the first):
  1. Slow idle drift + occasional light pulse traveling down a branch.
  2. Round start: a visible firing wave across the sky.
  3. Zone cleared / power on: color returns to nearby neurons.
  4. Boss phase: firing rate escalates with boss HP loss.
- The sky is a mood readout for the subject's brain. It should never
  distract from gameplay readability at street level.

## States to prototype

- Health low: bottom-left badge pulses, oval frame edges tint pink/red,
  subtle heartbeat scale on the frame. No full-screen red wash.
- Ammo empty / reloading: ammo numeral flashes, weapon icon dims.
- Round transition: ROUND numeral scales/pops, neuron firing wave.
- Zombies Left hits 0: counter flips to a brief "CLEAR" state.
- Damage direction indicator: arc flash on the oval frame edge toward the
  attacker. (Fits the frame; standard in shooters.)

## Claude prompt: HUD prototype

> Build the Dream Jammers HUD from docs/hud-spec.md in our three.js test
> scene, using Colin's attached sketch as style authority. Oval fisheye
> frame with corner elements: Round top-left with tally decoration,
> Zombies Left top-right, health badge + number bottom-left, weapon name/
> icon/ammo bottom-right. Hand-drawn display typography, palette colors as
> accents on dark corners. Lens distortion as an adjustable slider
> (default low), frame stays at 0%. Neuron cloud sky: flat branching
> neuron shapes with cell bodies, slow drift, light pulses traveling down
> branches, firing wave on round change. Keyboard controls to test states:
> H = take damage, R = reload/empty, N = next round, Z = decrement zombies
> left. Show me a screenshot at 16:9 and at a phone aspect ratio so we can
> check corner readability on both.
