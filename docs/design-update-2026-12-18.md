# Dream Jammers — Design Update, Dec 18, 2026

*Handoff doc for Claude: everything Colin designed today (Friday Dec 18, 2026), to update the prototype with the new ideas. Full concept doc: `dream-jammers-concept.md` in this folder.*

## Inspiration lineage (named by Colin today)

- **Team Fortress 2** — class-based design at a basic level.
- **Mann vs. Machine** — abilities and upgrade trees. The loop: defend, earn dollars per wave, spend between waves at the shopkeeper, each class buying upgrades that make them more themselves.
- **Earthbound Americana-nightmare fuel** — the flavor over all of it.
- **Custom BO3 zombies maps like Shoothaus** — weapon variety emphasis.
- **Quake Arena** — zany takes on classic weapon types.
- Underneath it: the Retro Rewind / TF2 feeling of people pouring love into a game for 15 years. That's the longevity Colin wants to build toward.

**Design rule (Colin approved):** each class should feel defined in their upgrade trees. If an upgrade could belong to any class, cut it.

Example upgrade directions:
- Tank/Medic: shield, revive speed/range.
- Psychic: PK branches (Fire/Freeze/Thunder), weak-spot highlight.
- Engineer: bridges/walls (the mole answer, below), building upgrades.
- Warrior: Mirror, Starstorm, pitfall dash.

## Final boss: the octopus color-drainer

The entity draining the color from the prototype level is a giant **octopus**. Circular arena, and the arena is the boss:

- Tentacles wrap around the entire arena forming the walls; other tentacles **thrash down** on players inside.
- **Weak spots: eyeballs that open and close down the length of all tentacles.** Gray tentacle, color only in the open eye — color language teaches the mechanic.
- **Enemy types flow out of holes in its body** to attack/distract while players hunt open eyes.
- Head has a **mouth with a ton of teeth** that **sucks and blows air** to mess with movement, or **devours** players who get too close. Suck = toward devour zone; blow = toward open edge.
- The arena side **away from the head is open** — blown too far = fall out of the dream. Cooked.
- **Splattered trail of color from its mouth across the arena floor** — the drained color drooling back out.
- Phase idea: each tentacle disabled by popping enough eyes unwraps from the arena, changing the safe space.
- Origin: Colin took the boss from the octopus surrounding the rim of the giant bowl in his yellow mural drawing. Sketches: `octopus-boss-2026-12-18.jpg`, `octopus-boss-updated-2026-12-18.jpg`. A more final detailed version comes later.

## Mining Colin's own artwork for enemies

Design cues come from Colin's existing dense doodle artwork — extraction, not invention. The yellow mural piece is a bestiary already drawn: winged insects, eyeball creatures, mushroom-headed figures, melting faces, crowned guys, machines with legs, tent creatures, the giant mole, the ship. Source: `yellow-doodle-bestiary-source.jpg`. Colin may take another stab at basic enemy designs or remix the suburban town environment to house more interesting monster designs.

## The giant mole + engineer terrain abilities

- From the giant mole in the bottom right of the mural: a **giant mole tears through the map's topography**, leaving **pitfalls** players must watch for. The map itself is an enemy.
- Implementation: fake it. Mole travels under the map telegraphed by a moving dirt mound/rumbling/dust; where it passes, spawn a pitfall zone (dark hole decal + trigger volume). No real terrain deformation needed.
- **Engineer counter:** abilities that **build bridges or defensive walls** responding to the changing landscape — bridges over pitfalls, walls blocking mole paths or funneling enemies.
- Class identity: psychic kills, warrior duels, tank sustains, engineer reshapes the map.

## Weapons

- **Starting loadout:** class melee weapon + **slingshot** (confirmed, not pistol). Slingshot falls off early on purpose — incentivizes wall weapons or the box.
- **Weapon delivery: the mystery box** (Colin is tempted to just do the box; present-box flavor). Plus possibly 1–2 wall-buy staples so nobody is fully at RNG's mercy.
- **Box design:** shape akin to the **Origins mystery box**, aesthetic **interdimensional/dreamy, sleek metallic dreampunk**, contrasting the gothic environment. It looks foreign in the town because it's dream-tech intruding into the drained suburb.
- **Pack-a-Punch equivalent** exists; every weapon needs a unique upgrade. Working name idea: "PSI Infusion" — weapon comes back glowing with color.
- Box pool direction: zany Quake classics in Earthbound flavor — bat (knockback, home-run crit), frying pan (slow, huge, clang), yo-yo (ranged melee, hits twice), bottle rocket launcher (Quake rocket energy), PSI blaster (ray-gun equivalent shooting colored splatter), PK Whirlwind (thunder-gun equivalent, blows enemies back).
- **Warrior** is melee-oriented: stronger melee at all times, gets better value from a couple of melee options in the box (katana, bo staff); guns he rolls are usable but unremarkable.

### Class melee weapons (permanent tool slot)

Every class has a permanent **third weapon/tool slot** that can't be traded away, so identity items are never lost:

- **Engineer: wrench** — builds, upgrades, repairs buildings. **Solar energy as his upgrade currency** (Claude's idea, from the solar panels on his shoulders), separate from team dollars.
- **Tank: Bubble Slappers** — brass knuckles covered in bubble wrap. Actual weapon so it can go in the PaP. Mechanic idea: hits pop bubbles building charge; fully popped = next hit is a big knockback blast, wrap re-inflates over seconds. PaP: bubbles filled with colored dream-stuff, explode in color. Sketch: `bubble-slappers-2026-12-18.jpg`.
- **Psychic: bent spoon** — floats in the air in front of her arms, untouched. It bends from one direction to another as it's swung to up the damage, and **glows while bending**. Timing mechanic idea: swing again at peak bend for bonus damage. PaP: spoon becomes a psychic greatsword of light.
- **Warrior: wooden training sword** — like Colin was going to give Poo in the BO3 mod. PaP: training sword becomes a real blade.

## The ship + dreampunk aesthetic

- Next digital sketch Colin plans: **the ship the main characters arrive in**, to define what dreampunk actually looks like. Direction: **sleek metallic mini-zeppelin fueled by magic**.
- Inspiration: a ship already in the yellow mural (organic hull, spiral engines, cables, stitched tent-creature riding it) — spice up and color with new details. Crop: `mural-ship-crop.jpg`.
- Colin's dreampunk is **biological tech**, not clean sci-fi: sleek metal with veins, eyes, drips.
- Ship as hub: arrival vehicle, upgrade trees between missions, shopkeeper on deck, extraction at level end. Box and PaP machine come from the ship's world.
- Visual language so far: gray = drained world; color = danger/objectives/life; sleek metallic dreampunk = dream-tech intrusion.
- **Dreampunk definition is on the menu for the weekend.** Colin is also getting together with a friend to discuss ideas.

## Tent creatures

- The mural's **tent creatures** could be **static NPCs in the circus** — harmless, react if shot.
- OR **tents serve as additional spawn points for monsters**.
- Undecided. Possible both: some tents NPCs, some spawn points; or an NPC tent turns hostile/spawns when shot too much.

## Ship hub, shops, buildables, slime trap (added later Dec 18)

- **Ship = hub and spawn point.** First shop on the **outer wall of the ship facing the playable area**.
- **Secondary shop:** a **drug store in the town** becomes a second shop in the meat of the map so players don't run back to the ship between every round.
- **Shop is walk-up, not a pop-up.** Short pause between rounds (COD zombies-style) to breathe and reach an upgrade station; not too long, no player input required to advance.
- **Buildables (COD zombies-style):** collect items around the map, bring them to the ship, build them into usable items (e.g. a shield) that players can pick up. Ship needs display space for items as they're collected/built.
- **Slime generator trap (Earthbound-inspired):** roving vat of goo, truck tires, clothes iron for a head, spurting goo as it auto-roams.

## Ship plan sketch (added later Dec 18)

Colin sketched ship exterior + interior plan (`ship-exterior-interior-plan-2026-12-18.jpg`): organic mini-zeppelin, hull eyes, coiled tubes, fins, SHOP awning facing playable area, boarding ramp, landing legs; oval interior plan.

- Ship touches down in the **middle of a cul-de-sac** for breathing room in the map.
- **Buildables at the right end of the ship** — grabbing a shield/buildable is exposed/dangerous by layout.
- **Second level at left/front end:** higher deck where players **look out through the ship's eyes** at an elevated view.

## Psychic abilities (added later Dec 18)

- **Fire:** shotgun-blast shape — strongest at cast point, spreads and weakens with distance.
- **Electric:** beam that chains between enemies (Wunderwaffe-style).
- **Freeze:** hold button to send out a concentrated energy ball, release to explode and freeze enemies in the blast radius.
- **Ultimate:** combination of all three elementals (exact form open).
- **Ultimate form decided: the orb** — she casts a combined tri-element orb; she's primarily the caster of the group.

## Tank abilities (added later Dec 18)

- Health pack toss. Bait toss (enemies chase bait instead of players).
- Third ability open: crowd control of some kind, but Bubble Slappers already push enemies. Options: taunt/roar, medic pouch slam (AoE heal + knockback), bubble dome shield.
- **Tank third ability decided: bubble dome** (not taunt — too similar to bait). Solo-useful breathing room for a self health kit. Requirement: on expiry the bubble **pops and sends monsters flying**, so the player isn't left surrounded.

## Warrior + speeds (added later Dec 18)

- Warrior naturally a little faster than the cast; Tank a little slower.
- **Roaring Meow:** self-buff, speed + damage up.
- Apple-headed — possible ability there, open. Claw bleed considered but probably weak in a horde game; alternatives: dash-slash, mark-for-team-damage, apple seed spit, apple core slip trap, Mirror, Starstorm ult, nine lives passive.
- **Warrior: dash-slash decided** (bleed for funsies; late-round scaling/suicide risk to be addressed by ability upgrades, designed later). **Seed spit liked:** eats apple in one bite, spits seeds in a short stream; snare = seeds sprout into vines rooting/slowing enemies who walk over them.

## Engineer abilities (added later Dec 18)

- Seed spit snare confirmed for Warrior.
- **Engineer: sentry gun deployment** (sketched Dec 18, `sentry-sketch-2026-12-18.jpg`). Armor packs considered but too similar to Tank health packs. Roller skates may factor in.
- Options for other slots: deployable wall/bridge (counters mole pitfalls), oil slick from skates, ammo dispenser, teleporter pads, scrap magnet; ult: Overclock.
- **Engineer kit decided: sentry gun, ammo dispenser (ammo only — Tank keeps healing), oil slick** (dries up over time, cooldown before reuse).

## Dream-remix spaces + mole (added later Dec 18)

- Next design step: dream-remix sections of the suburb — fully colorful dream-state areas distinct from gothic suburbia (e.g. candy sections with giant straws planted, waiting to be sucked dry), beyond the color shops and spawn interiors.
- **Mole intentionally has no class counter** — trickier/what-the-fucky is the point; holes and trails shrink and disappear over time, temporarily changing traversal.
- Tank/warrior/engineer ultimates: later.

## Ultimates (added later Dec 18)

- **Engineer: Overclock** (turret damage + dispenser output up).
- **Warrior: PK Starstorm/Hyper Beam-type** wave-wipe; concern it's close to Psychic orb — Starstorm-as-rain is distinct from orb-as-traveling.
- **Tank: open**, full invulnerability is the only idea so far; options: team invulnerability aura, hit-him-and-pop reflection, giant team bubble dome.
- **Warrior ult: Starstorm, drawn-out/sustained** (zombies wiped over time, everywhere); Psychic orb is the instant horde-wipe. Burst vs sustained.
- **Tank ult:** syringes from his sack plunged into both sides of his neck, glowing/pulsing TF2-Ubercharge-style; teammates close to him get shocks arcing from his body sharing the invulnerability.
- **Warrior ult variant:** giant apple tree sprouts; Starstorm becomes giant falling apples in the selected AoE.
- Fallen apples drop seeds that slow zombies (same snare as seed spit).
- **Catpple Tree** sketched (`catpple-tree-sketch-2026-12-18.jpg`): huge scale, huge shadow (= AoE telegraph), cat-shaped knot/form in the trunk players can see.
- **Tank ult variant:** defibrillator paddles from his bag, rubbed together, shocks himself; invulnerability arcs to nearby teammates.

## Zombie redesign (added later Dec 18)

Possible basic-zombie redesign (`zombie-redesign-2026-12-18.jpg`): bulging mismatched eyes, gaping mouth, emaciated torso, very long arms with huge claw hands, tattered shorts, skinny legs. Proportions read more obviously as a monster.

## Floater + crawler redesigns (added later Dec 18)

- Floater (`floater-redesign-2026-12-18.jpg`): round body, huge ring-toothed mouth, one big eye, thin claw arms raised.
- Crawler (`crawler-redesign-2026-12-18.jpg`): black-hole puddle that slides along the ground nibbling ankles; a little faster than regular zombies; slips past crowd control (oil slick etc.). Still needs work per Colin, direction liked.
