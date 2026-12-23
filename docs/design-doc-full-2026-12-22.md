# DREAM JAMMERS — Full Design Document
*Branch build spec. Written Dec 22, 2026 by Boone at Colin's request: maximum depth, visual design included, existing designs rewritten where a stronger version exists. Colin's sketches remain authority where they exist; this doc is the build target for a separate branch to test how far Claude can go.*

---

## 1. PITCH
Mission-based dream invasion. A team (solo-first, co-op-ready) enters a sleeping subject's mind, where a color-draining entity has turned the dream into a gray zombie town. Players fight round-based hordes, harvest color from enemies, spend it on impossible weapons and stolen instincts, and repaint the town zone by zone until the subject's mind heals enough to confront the entity at its heart.

Prototype mission: the developer's own mental state — a bleak gothic-suburb cul-de-sac, INKCO paint factory looming behind the houses, neural night sky with a hole at the zenith where the ship broke through the psychological barrier.

Tone: EarthBound's domestic surrealism meets Black Ops 3 zombies' round structure, Splatoon's color language, TF2's readable silhouettes. Cute-grotesque. Domestic objects weaponized. Body horror played warm.

## 2. CORE LOOP
1. Survive escalating rounds of zombies/floaters/specials.
2. Drain and kill to harvest **color** (global banked resource).
3. Spend color: dream-weapon ammo, mystery box, egg-lamp reflexes, zone gates.
4. Pour color into zones to **restore** them permanently (visual repaint, music layers, safer spawns).
5. Dream events escalate as restoration grows.
6. Fully restore the town → boss door opens → kill the Draining Entity → endless mode unlocks.

Failure: downed → revive window → death drops banked color as a reclaimable puddle. Team wipe = run ends, restoration resets, meta-progression (unlocked reflexes/weapons in box pool) persists.

## 3. COLOR SYSTEM (the economy)
### 3.1 States
Every enemy/object exists in a color state:
- **Desaturated** (default enemy): mauve-gray, normal stats.
- **Saturated** (Painter/paint-buffed): oversaturated hue, +speed, +HP, chunks tear slower (paint holds body together).
- **Drained** (Siphon-emptied): fully gray, brittle — chunks tear faster, bonus damage, shatters on death into gray shards.
- **Rooted** (Root Bow): neuron roots sprouting, slowed, roots grab neighbors.
- **Inflated** (Inflator): swelling, then pop — area color burst.
States stack visually (saturated + rooted = blue zombie with roots). State machine is combat depth.

### 3.2 Banked color
- Global pool, HUD tank that visibly mixes hues by source (zombie pink, floater blue, Painter saturated blue, zone restoration gold).
- Sources: Siphon drain (primary), stripping paint, color motes from kills (float to player within radius), color storm rain, cracking saturated props.
- Sinks: dream weapons, mystery box (950 color), egg reflexes, gates, PSI Infusion.
- No dollars. One currency.
- Cap grows with restoration (tank upgrades at egg lamps).

### 3.3 Palette law
- Enemies desaturated mauve; heroes/dream-tech saturated; drained fully gray; yellow eyes are the saturated anchor on every enemy.
- Restored zones: warm suburban saturation. Unrestored: cold gray-blue. Industrial zone: TF2 BLU-team greyscale steel even when restored (it repaints to *its* colors, not suburb colors).
- Dreamier zones: naturalistic/grown — neuron trees, fruit lamps, roots through pavement.

## 4. PLAYER
### 4.1 Body
Grey well-jointed humanoid for prototype (elbows, knees, wrists, ankles, spine, neck defined; no stiff limbs). Class skins later. Third-person camera, tune distance/height. Weapons parented to hand bones; recoil moves arm+weapon; reload animates hands; aim from facing.
Animations: idle breathing/weight shift, run with arm swing + knee lift, strafe lean, sprint, jump, land squash, dash pose, crouch, slide pose, downed crawl, revive channel.

### 4.2 Movement
- Sprint, jump (slide-jump preserves momentum).
- **Dash:** burst, FOV kick, trail, i-frames, cooldown.
- **C = crouch** (stationary/walking). **Hold C while sprinting = slide** (BO3): camera dip, shoot while sliding, release to stand.
- Air control moderate; movement tech is a skill ceiling, not an exploit.

### 4.3 Classes (starting weapon + passive + ultimate)
- **Engineer:** builds neuron turrets/barricades from color; ultimate: ship drops a sentry egg that hatches a friendly floater.
- **Warrior:** melee cleave, dash charges; ultimate: color shockwave slam, drains everything in radius.
- **Psychic:** PSI finger gun start, telekinetic shove; ultimate: dream freeze — horde slows to a crawl, you don't.
- **Tank-Medic:** shield bubble, revive speed; ultimate: mass revive + saturation cleanse.
Class designs articulated later from Colin's sketches; skeleton serves all four.

## 5. WEAPONS
Verb variety is law: every weapon does something no other does.
### 5.1 Mundane (bullet ammo)
- **Slingshot** (start): pebbles, chunk damage, silent.
- **Wrist Rocket** (upgrade): miniature explosives that function as pistol shots — tiny pops, smoke rings.
- **PSI Finger Gun** (psychic/PaP): point, "pew," chunks. Both hands when infused.
- **SMG / Teeth SMG** (pending): teeth are cheap and gross.
- **Shotgun / Super Shotgun:** carve chunks, through-carve, hitstop; super = akimbo shotgun pistols considered.
- **Anti-Paint AR:** paint-pellet rounds chip saturation off buffed enemies at range — soft Painter counter.
- **Typewriter LMG:** belt-fed, letter-shaped rounds, key clacks, carriage-return ding reload, paper trail.
- **Color Wheel Revolver** (pending): six chambers, cycling color effects (drain/root/inflate/sever...).
### 5.2 Dream (spend color)
- **Color Siphon:** Splatoon/EarthBound scrap-industrial, huge bell muzzle, clear rear reservoir mixing drained hues. Drain cone (strip paint → drain to gray/brittle), alt-fire banked-color shockwave. Colin's sketch is authority.
- **Neuron Rail:** spinal column staff (Kid Icarus Uprising staff reference), vertebrae coils, neural bead capacitors, charge glow traveling segment by segment, rising whine. Piercing bolt carves clean circular tunnel through every zombie in line; wound rims glow. Big kickback, slow, small mag.
- **The Ovum:** translucent egg orb, travels slowly, pulsing; tadpole-neuron particles stream inward; zombies dragged and crushed together into a clump as it moves; collapse burst on end/second press. Setup tool.
- **Creep Dish:** mini pizza oven launching fang-crusted pizzas as saw blades; oven ding on ready, sizzle in flight, cheese trails, ricochet severing limbs/heads; reload slides fresh pizza in with a peel.
- **Inflator:** repurposed bicycle pump, hose + pressure gauge, pump-handle fire; zombies inflate, eyes bulge, pop in color burst.
- **Root Bow:** ribcage bow, neuron-spine arrows; puncture + pin (walls/floors/lampposts), roots sprout from punctured body grabbing neighbors, slow-field around stuck arrows. Silent.
### 5.3 Mystery Box
Dreampunk box near ship: sleek metallic, interdimensional, contrasts town. 950 color. Lid opens, light beam, weapon cycles with rising sound, take-or-leave timer. Pool: all box weapons. Box relocates after N uses (later).
### 5.4 PSI Infusion (PaP equivalent)
Infuse weapon with banked color permanently for run: gains hue + second verb (Siphon shockwave+, Rail fork, Ovum double egg, Creep Dish double pizza, Root Bow root-burst).

## 6. ENEMIES
Primitive-modular construction, shared breakdown system: chunks tear out (shotgun carve), decals (SMG/AR), limb detach, localized recoil, through-carve, hitstop, headshot ragdoll, ragdoll deaths, corpse fade.
### 6.1 Zombie
Desaturated mauve, yellow eyes, modular limbs. Stop-and-swipe (readable). Runners: faster, **swipe while moving** (visible wind-up, reduced damage, recovery slowdown — fair, not impossible).
### 6.2 Floater
Frayed neuron, pacifier in mouth, cheek bulges, ring handle. Hovers **above zombie head height** — second threat layer. Sporadic movement: bob, lateral drift, darting reposition. Squash-stretch sucking, axon braid wave, rotating electro-shine crown, electric bolts (held-breath telegraph). Slower than zombies, fires faster than v1. Variants later: rattle (sonic pulses), mobile (multi-point shots).
### 6.3 The Painter (special, every ~3rd round from round 5, max 1)
*Rewrite/strengthening of Colin's design — his sketch/turnaround remains visual authority.*
- **Visual:** 1.6x zombie height, much wider. Gas mask, dark face shield, glowing yellow angry eyes. Cream smock, saturated blue splatters, belt with paint bucket on hook, tattered green shorts, bare feet, huge forearms. Giant brush right hand, spray can left. Painted footprints, dust puffs, rhythmic footstep screen shake. Spawn cue: spray-can shake rattle + bongos fade in.
- **Behavior:** buffer. Center-of-crowd, sprays arcs of saturated blue over zombies/floaters → saturated state. Prioritizes buffing; charges if player close or drains too many painted. Brush smack: big wind-up, heavy damage. Close-range screen spray: blue splatter obscures screen edges ~4s, cooldown, no chain.
- **Counterplay:** Siphon strips paint first. **Spray can is a weak point** — shoot it out of his hand (breakdown mechanic), burst = color explosion + stagger. Root Bow pins him. Anti-paint AR chips his buffs.
- **Restoration role:** raids restored zones to re-drain them. He is the town's anti-healer; killing him mid-raid is the defense beat.
- **Death:** paint explosion saturates nearby zombies one last time (danger) and drops a big color mote (reward). Bongos out.
### 6.4 Expansion enemies
- **The Drainer:** inverse Painter; desaturates zombies into brittle shard husks, drains player tank on hit.
- **Rooted:** root-overgrown zombie, slow, roots grab close players.
- **The Homeowner:** suburban dad zombie, gray-water hose desaturating zones; hose severable.
- **Mirror:** dream-event enemy, player's grey humanoid with player's weapon.

## 7. BORROWED REFLEXES (perk system)
### 7.1 Visual design — egg lamps
Street lamps rebuilt as shrines: **braided neuron-material stem** (frayed axon fibers twisted like rope, slight sway), bent under the weight of a **giant transparent egg** where the bulb should be. Inside each egg, something glows and slowly turns — a gestating reflex, visible as a small bright shape (a hand, a foot, an eye, a heart) suspended in colored fluid. Each reflex = distinct egg color + interior shape + glow pulse rhythm. Warm golden-orange base light from restored lamps; unrestored lamps dim, egg cloudy.
Players navigate by them: "meet at the red egg." Restoration lights them. Painter can crack eggs to deny perks (they regrow over rounds).
### 7.2 Mechanics
Crack egg with color → reflex gestates into player (animation: egg opens, light pours into chest). Reflexes are the subject's stolen instincts, per-mission pool:
- **Chef's Hands:** faster reload/swap.
- **Dancer's Ankles:** double jump, longer slide.
- **Paranoid Eyes:** floaters/specials visible through walls (faint).
- **Marathon Lungs:** sprint stamina/dash cooldown.
- **Thick Skin:** +HP, screen-spray resist.
- **Quick Fingers:** revive/interact speed.
- **Color Drinker:** drain rate+, tank cap+.
- **Deadeye:** crit/headshot chunk bonus.
Max 4 held; death drops one (reclaimable egg on ground).

## 8. MAP — Prototype Mission: "Cul-de-Sac"
### 8.1 Layout
- **Spawn: cul-de-sac** — typical suburban siding/roofing houses, drained gray, ship landed center, mystery box nearby, first egg lamp. INKCO factory looming behind houses, visible from spawn.
- **Graveyard** (top): neuron-root trees, gravestones, fog; Root Bow shrine.
- **Drug store** (top-right): shop interior, shelves, pharmacy counter; reflex eggs inside.
- **Circus tent** (center): power switch via back entrance; boss door beneath.
- **West route:** second path, houses, puddle street.
- **Industrial district:** INKCO paint/ink factory, cold BLU-team TF2 greyscale steel; paint puddles outside buff zombies walking through; factory interior connects back to cul-de-sac once power on (loop).
### 8.2 Environmental systems
- **Puddles:** ankle-deep; floater bolts conduct into player standing in them (telegraph: puddle sparks). Paint puddles saturate zombies.
- **Street lamps:** braided neuron stem, glowing fruit bulb spotlight, warm golden orange — glimmers of better psyche through duller parts. Egg lamps are the perk variant.
- **Architecture zones:** suburb (siding/roofing, drained→warm), industrial (greyscale steel), dreamier zones (naturalistic/grown, roots, fruit).
- **Skybox:** neural night sky 4096x2048, zenith hole = ship entry through psychological barrier; hole pulses before dream events; sky lightens over restored zones.

## 9. ZONE RESTORATION
- Each zone: saturation meter filled by draining/killing in zone, lighting egg lamps, surviving rounds.
- Permanent within run. Visual repaint (materials lerp gray→color), lamps warm up, music gains melodic layer, spawn rate eases.
- Painter raids re-drain. Full town restored → boss door (circus tent / INKCO heart) opens.
- HUD: town saturation % + per-zone pips.

## 10. DREAM EVENTS
Every few rounds, frequency scales with restoration. Zenith hole pulses, held-breath sound. 30–60s:
Gravity tilt (world 15°), street stretch, wall-walkers, slow-time bubble, mouth house (feeds on horde/you), color storm (saturating rain, tank fills standing in it), false dawn (floaters silent/fast), mirror round.
Dream fighting back as you heal it. Survivable, unforgettable, never unfair without telegraph.

## 11. MUSIC & SOUND
Layered adaptive score:
- **Between rounds:** backing drums only, sparse.
- **Round start:** sting, intensity ramps fast as spawning resumes.
- **Combat layer:** scales with zombie count/round intensity.
- **Restoration layers:** one melodic instrument per restored zone — soundtrack fills in as town heals.
- **Painter layer:** bongos/hand percussion while alive; hear him before you see him.
- **Dream event:** detuned music-box version of main theme.
SFX: can-shake rattle (Painter spawn), oven ding (Creep Dish), carriage ding (typewriter), Siphon drain slurp, Rail charge whine, Ovum pulse, egg crack, zone-restored chime arpeggio. Placeholder synth acceptable; system is deliverable.

## 12. HUD/UI
Systems work, look to be rehauled (Colin rejected v1 look). Needs: health, color tank (hue-mixing), weapon/ammo or color cost, round, zone saturation, reflex icons (egg colors), dash cooldown, hit direction, Painter bongos indicator optional. Diegetic where possible: tank on Siphon, eggs in world.

## 13. TECH
three.js prototype, final Godot or Unity undecided. Primitive-modular models, Gemini turnarounds as proportion authority, Colin sketches as design authority. Performance target: 14+ zombies + specials, animations + music layers, laptop-playable; perf tiers, ragdoll budget, corpse fade. Tune sliders exposed for every system (charge time, hole radius, pull strength, hover height, buff radius, spawn cadence...).

## 14. BUILD ORDER (branch)
1. Movement/music/character pass (grey jointed humanoid, dash, C crouch/slide, weapon-in-hand, runner moving swipe, floater hover/sporadic/faster, Painter every ~3 rounds, music layers + bongos + drums).
2. Color economy v1 (global bank, dream weapons spend, motes, box takes color).
3. Cul-de-sac restoration v1 (meter, repaint, music layer).
4. Egg lamps + 4 reflexes.
5. Dream events v1 (gravity tilt, color storm).
6. Classes v1.
7. Map build-out + boss.
Art pass throughout; hero articulation when Colin sketches classes.

## 15. DESIGN LAWS
1. Verb variety: no weapon/enemy duplicates another's job.
2. Color is currency, health, and story — one system.
3. Domestic surrealism: pizza ovens, bicycle pumps, typewriters, egg lamps.
4. Readable silhouettes, yellow-eye anchor, palette law.
5. Fair difficulty: telegraphs, wind-ups, recovery — hard, never cheap.
6. The town healing is the emotional core. Protect it.
7. Colin's sketches are authority; this doc serves them.

---

## 16. MAP EXPOSITION (for build fidelity)
Context Claude needs to construct pieces correctly. Fiction first, then construction notes.

### 16.1 What INKCO is
INKCO is the paint/ink factory looming behind the cul-de-sac houses, visible from spawn. In the dream's logic, INKCO is where the town's color went: the Draining Entity industrialized the theft. Color drained from the suburb is piped into INKCO, processed into saturated paint, and shipped back out to buff the horde via the Painter. The factory is the dream's wound and its engine.
- Exterior: cold BLU-team TF2 greyscale steel, riveted panels, smokestacks venting colored smoke (the only saturated thing in the sky besides the zenith hole), giant INKCO sign with one letter flickering, paint puddles outside the loading doors that saturate zombies walking through them.
- Interior: vats of saturated paint (zombies emerge from vats as a spawn type), conveyor belts with paint cans, pipes running color like blood through transparent sections, catwalks, the Painter's "office" (a corner with brushes, smocks on hooks, a cot). Power switch connection: factory power feeds the circus tent and town lamps; turning power on opens the INKCO-to-cul-de-sac shortcut loop.
- Restoration: INKCO does not repaint warm like the suburb. Restoring it means shutting it down section by section — vats drain, stacks stop, sign dies letter by letter. Its "healed" state is quiet, rusted, harmless.
- Boss connection: the Draining Entity's heart is under INKCO / circus tent (decide at build). The factory is its body; the tent is its mouth.

### 16.2 Zones and buyable doors
Doors cost color. Each door opens a zone with its own spawners, egg lamps, restoration meter.
1. **Cul-de-sac (start):** ship, mystery box, first egg lamp, houses with front doors/windows/roofs as spawns. Restoration: houses repaint warm, lawns green, lamps golden.
2. **West street:** barricade door. Puddle street (floater conduction), drainage pipes, more houses. Restoration: puddles clear, streetlights warm.
3. **Graveyard:** iron gate. Neuron-root trees, ground-rise spawns, fog. Root Bow shrine. Restoration: flowers, fireflies, fog thins.
4. **Drug store:** storefront door. Interior shelves, pharmacy counter, back-room egg lamp. Restoration: neon sign relights, shelves restock color.
5. **Circus tent (center):** power via back entrance. Tent flap spawns, calliope music layer, boss door beneath. Restoration: tent stripes regain color, string lights.
6. **INKCO yard + interior:** loading door. Paint puddles, vat spawns, catwalks. Shortcut loop to cul-de-sac once power on.

### 16.3 Spawner system
- Spawners are zoned: each belongs to a zone, activates when zone unlocked; round budget distributes across open zones weighted by player presence.
- Aesthetic spawn types, each with animation + sound cue (players learn spawn language):
  - **Front door walk-out:** door creaks open, zombie shuffles out like he lives there. Suburban horror.
  - **Window vault:** glass crash, zombie climbs through, shards.
  - **Drainage pipe crawl:** wet scraping, zombie unfolds out of pipe mouth.
  - **Roof hop-off:** silhouette on roofline, drop with dust puff.
  - **Ground rise (graveyard):** dirt mound, hand first, pull-up.
  - **Vat emergence (INKCO):** saturated zombie climbs out of paint vat, dripping (starts saturated).
  - **Tent flap:** flap rustle, zombie in clown-adjacent colors (desaturated, wrong).
  - **Sewer grate:** grate clangs, arms first.
- Spawn protection: brief rise/vault animation where zombie is vulnerable but not yet attacking — fair, readable.
- Floaters spawn from zenith hole / high windows, descending to hover height.

### 16.4 Why context helps construction
Every piece should answer: what was this place in the subject's life, what did the draining do to it, what does healing look like? Houses = safety drained. Drug store = help/medication. Graveyard = death fear. Circus tent = performance/joy corrupted. INKCO = the industrial theft of color. Build pieces that tell that story in silhouette and palette before any text does.
