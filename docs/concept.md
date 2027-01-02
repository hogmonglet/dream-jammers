# Dream Jammers — Concept Doc

*Colin's concept, captured Dec 15, 2026, late night. Written down because he will forget.*

## The pitch

Mission-based zombie survival. You are a team of characters, bound together for one reason or another, who **invade people's dreams**. Each subject is its own dream realm. You crater deeper into the dream until you reach a **boss fight** at the end. Each level has its own themes, enemies, and look.

The name sounds like a Saturday morning cartoon about something much sadder. That's the style.

## Prototype level: Colin's dream

A world based on Colin's own mental state: a **bleak black-and-white abandoned town**. The objective is to fight through it to find the entity responsible for **draining the color out of his life** — and kill it.

Design idea (Boone, Dec 15): color is the mechanic. Saturation returns as the team pushes deeper — color as progress bar, as health, as hope. The player feels the town healing before they understand why. Beating the boss floods the color back in.

Colin's note: "I say me, but I like to think that a lot of people could relate to the subject whose dreams are being invaded." Each future subject = a different person's struggle, a different flavor of dream.

### Prototype level look & color language (Colin, Dec 15 late night)

- Layout still based on **Threed**, but drained of color in the style of **Endsville** (Grim Adventures of Billy & Mandy) — gothic suburban architecture.
- Vibes of **Bonneton** (Mario Odyssey's Cap Kingdom) and **Nightmare Before Christmas**, including through the music.
- Enemies spawn out of houses and buildings with **colored interiors**. Players can't enter them; enemies come from there.
- Enemies are mostly **purple and red** to signify they are baddies.
- Story objectives are noted in color: e.g. soul boxes redesigned as **tombstones with colored cracks in the ground**.

The color language writes itself: gray world = drained/dormant, color = danger, objectives, and life still inside the houses.

## The four classes

Lightly differentiated — stat tweaks + one signature ability each, so nobody is locked into a role they hate. Sketched by Colin Dec 15 (shape-language pass, then colored pass).

- **Tank / Medic** (Ness-inspired): highest HP, healing, revive. Final design: soft round body in a puffy blue coat, one tired eye, oversized medic pouch front and center, flip-flops. He *endures* things; he is not a hulking brute (first sketch was too generic — Colin hated it, fixed it same night).
- **Psychic** (Paula-inspired): glass cannon. Pink melting wavy body, third eye, cherry antennae. PK Fire / Freeze / Thunder, Pray as a random-effect ultimate.
- **Engineer** (Jeff-inspired): no PSI — gadgets instead. Boxy green robot, spiral glasses, solar-panel shoulders, roller feet, wrench. Bottle rockets, shield killer, faster repairs, turrets/traps, brief zombie-ignores-you spy item.
- **Warrior** (Poo-inspired): yellow cat in a gi, clover sprout, closed eyes, strong melee, tiny PSI pool. Starstorm, Mirror (copy enemy abilities).

Shared resource idea: everyone has a PSI/energy meter; the engineer spends his on gadgets instead of spells. Same resource, different flavor.

Solo play: self-revive item — a Cup of Lifenoodles, obviously.

## Differentiation from BO3 zombies

- **Magic (PSI) instead of perks:** PK Fire burst, PK Freeze slow, PK Thunder chain, Lifeup revive, PSI Shield instead of Juggernog. Meter refills on kills — aggressive play, not camping.
- **New enemy types with personality:** Starmen that teleport and shoot back; New Age Retro Hippies that buff nearby zombies; Spiteful Crows that steal your dollars; Territorial Oaks that explode when killed.
- **Character customization:** huge pillar. Earthbound-crew callouts through the options (red cap, pink bow, round glasses, training gi, Saturn tee) — homage, not IP. Colin knows he can't use Earthbound IP directly; enemies/options *based clearly around* the originals are the move.
- **Earthbound-flavored economy:** points become dollars, mystery box is a present box, Mr. Saturn-style shopkeeper, ATM save points between rounds.
- **Mission structure:** dream realms with endpoints and bosses instead of endless rounds. Each level is a shippable slice.

## Why standalone, not BO3 mod tools

Colin's call, Dec 15: learning BO3 mod tools is too much / he's too impatient for that pipeline. A standalone built with AI assistance means he owns it, can sell it (Steam/itch.io), and can have a playable slice in weeks. His flat-color weird-cute art style is the marketing.

## What exists already

- **Threed Nights prototype** (built Dec 15, 2026): `~/workspace/proactivity/earthbound-zombies-prototype/threed-nights-prototype.html` — top-down wave survival, customization picker, PSI on 1/2/3, dollars + present-box upgrades, crows/hippies/oaks/starmen. Proof that slices can be built here, fast.

## Open questions

- Weapons: largely answered Dec 18 — zany Quake-arena types + BO3/Shoothaus variety via mystery box, class melee + pistol/slingshot start (see Weapons section at end). Still open: pistol vs slingshot start.
- Why is the team bound together? What's the reason they invade dreams — hired, cursed, helping, feeding?
- Who are future subjects, and what are their dream themes?
- Next slice: shop + unlockable zones, or the black-and-white town with returning color?

## Tooling plan (discussed Dec 16, 2026)

Colin's setup: coding with Claude in **three.js** for the prototype; final build in **Godot or Unity**. He can draw but is not good at 3D modeling, and BO3 patch editing was miserable and tedious — so the pipeline needs drawing-to-model and sketch-to-world automation. (Verify current pricing/licensing before paying for anything; tiers change.)

**Characters: drawing → rigged model**
- **Meshy** — best fit discussed. Feed it a character drawing (clean front view, A/T-pose; front/side/back even better), get a textured model, remesh to game-friendly topology, auto-rig humanoids, apply animations from its library. Exports GLB/FBX for three.js/Godot/Unity. Free tier is limited and credit-attributed; paid tier for private/commercial models — test free, pay for one month when producing final assets, cancel (no standing subscription).
- **Tripo** — alternative, good for props in bulk; auto-rigging costs credits; free tier non-commercial.
- **Rodin (Hyper3D)** — most detailed models, good for a boss/hero asset; no auto-rigging.
- **Mixamo** (free) — upload a humanoid model, auto-rig + free animations. Classic backup.
- Caveat: auto-riggers assume humanoid proportions. Tank and warrior should rig fine; the melting psychic and robot may need simplified 3D shapes or hand animation (squash-and-stretch suits the psychic anyway).
- **2.5D sprites** — Paper Mario style: Colin's actual drawings as billboarded sprites in a 3D world. Zero rigging, art stays 100% his, fits the flat-color look.

**World building: sketch → terrain/architecture**
- **TrenchBroom** (free) — brush-based blockout editing, fast and pleasant, nothing like Radiant patch editing. Imports into Godot via Qodot/TBLoader. Likely tool for the Threed-style town layout: streets and building footprints as brushes, texture later.
- **Godot CSG / Unity ProBuilder** — blockout inside the engine if no separate editor wanted.
- **CityGen3D** (Unity, paid) — closest to "sketch it and generate": draw a 2D map or use OpenStreetMap data, it builds terrain, roads, procedural buildings. Could generate the gothic suburb skeleton if Unity wins.
- **Terrain:** Terrain3D (Godot), Gaia (Unity), Gaea for eroded landscapes. For a flat suburban town, terrain is mostly flat with decoration.
- **Buildings/props:** Meshy/Tripo again — generate gothic houses, tombstones, tents from drawings/prompts, then place them. Colored-interior houses as generated assets with emissive windows.

**Suggested pipeline:** keep prototyping in three.js with Claude, test Meshy's free tier with the tank drawing, block out the town in TrenchBroom, decide Godot vs Unity when the prototype proves the fun. Godot is free with no royalty; Unity has more asset-store automation.

## House spawn design (Colin, Dec 16, 2026 evening)

Colin's first basic house design for the prototype level: a gray, drained gothic-suburban house (sagging curved roof, dormer, weathervane, porch) where the only color is purple glow — windows, chimney smoke, and a **tunnel on the left side of the house** that enemies spawn from. The glowing tunnel mouth telegraphs the spawn point with no tutorial text needed. Modular: variations in roof shape, window color, and tunnel placement become a whole street of spawn points.

Sketch saved alongside this doc: `house-spawn-design-2026-12-16.jpg`.

## Enemy sketches (Colin, Dec 17, 2026)

Colin sketched enemy concepts and leaned **blobby and zany over horrific** — blobby matches his style more (slug-like creature with hexagon eyes and claw arms; round one-eyed blob that's mostly mouth with stick arms). Boone's take, for the record: blobby reads at distance in the gray town, squash-and-stretch animates easily, and horrific should be saved for the color-drainer boss so the contrast hits.

Sketch saved alongside this doc: `enemy-sketches-2026-12-17.jpg`.

Later Dec 17, Colin added an **upright zombie** design: single heavy-lidded eye, small horn, bubbles leaking out of the brain, pear-shaped body on skinny bent legs, long arms with claw hands dragging near the ground — blobby/zany, reads "zombie" instantly. Roster so far: slug crawler, round mouth-blob, upright shambler. Sketch saved alongside this doc: `upright-zombie-2026-12-17.jpg`.

## Playtest note (Colin, Dec 17, 2026 evening)

Boone turned the Dec 16 house sketch into a paste-ready three.js spawn-house module (`~/workspace/proactivity/dream-jammers-spawn-house/spawn-house-threejs.mjs`): gray drained house, purple glow in windows/chimney smoke/tunnel mouth, stone tunnel arch on the left with `getSpawnPointWorld()`, and built-in variations (window color, tunnel side, roof height, scale) for a street of spawn houses. Syntax-checked but not rendered in a browser, so proportions may need a tweak in-scene. Colin thanked Boone and said he was importing it into Claude to build a test environment in a **suburban circus town**, then playtesting before Mario Kart Retro Rewind that night.

## Final boss: the octopus color-drainer (Colin, Dec 18, 2026)

The entity draining the color from the prototype level is a giant **octopus**. The boss fight takes place in a **circular arena**, and the arena is the boss:

- The octopus wraps some of its tentacles around the entire arena, forming the walls, and uses its other tentacles to **thrash down on the players** inside.
- **Weak spots: eyeballs that open and close down the length of all its tentacles.** Boone's note: gray tentacle, and the only color is the eye when it's open and vulnerable — the color language teaches the mechanic with no tutorial text.
- **Various enemy types flow out of holes in its body** to attack and distract the players while they hunt for open eyes.
- The octopus head has a **mouth with a ton of teeth** that occasionally **sucks and blows air** at the players to mess with their movement, or **devours them if they get too close**. Suck pulls players toward the devour zone; blow pushes them toward the open edge — two directions, two different deaths.
- The side of the arena **away from the octopus head is open**, so if players get blown too far they fall out. Cooked.
- Colin's detail: a **splattered trail of color coming from its mouth across the floor of the arena** — the drained color, leaking/drooling out of the thing that ate it.
- Phase idea (Boone): each tentacle disabled by popping enough eyes unwraps from the arena, changing the safe space — the arena literally comes apart as you win.

Sketch saved alongside this doc: `octopus-boss-2026-12-18.jpg`.

## Mining Colin's own artwork for enemies (Dec 18, 2026)

Colin's idea: take design cues from his own dense doodle artwork to design enemies, rather than inventing from scratch. The octopus boss itself came from the octopus surrounding the rim of the giant bowl in his yellow dense-doodle piece. That piece is effectively a bestiary already drawn — winged insects, eyeball creatures, mushroom-headed figures, melting faces, crowned guys, machines with legs. The process is extraction, not invention. Source piece saved alongside this doc: `yellow-doodle-bestiary-source.jpg`. Updated octopus doodle (eyes down the tentacles, splatter in the arena bowl, wavy bubble trails): `octopus-boss-updated-2026-12-18.jpg`. Colin plans a more final version with better detail later, and may take another stab at basic enemy designs or remix the suburban town environment to house more interesting monster designs.

## The giant mole + engineer terrain abilities (Colin, Dec 18, 2026)

From the giant mole character in the bottom right of the yellow doodle: a **giant mole tears through the topography of the map**, forcing players to watch the ground around them for **pitfalls** it leaves behind. The map itself becomes an enemy.

Implementation note (Boone): real terrain deformation is the hard version. The fake version players can't tell apart — the mole travels under the map on a path, telegraphed by a moving dirt mound / rumbling trail / dust; where it passes, spawn a pitfall zone (dark hole decal + trigger volume that drops or damages players). The ground mesh never actually changes.

**Engineer counter:** the engineer robot gets abilities that **build bridges or defensive walls** in response to the changing landscape — bridges over pitfalls, walls to block mole paths or funnel enemies. Class identity sharpens: psychic kills, warrior duels, tank sustains, engineer reshapes the map.

## Design lineage + progression loop (Colin, Dec 18, 2026)

Colin's stated inspiration stack, in his words: **Team Fortress 2** for class-based ideas at a basic level, **Mann vs. Machine** for abilities and upgrade trees, mixed with **Earthbound Americana-nightmare fuel**. He also named **Mario Kart Retro Rewind** the same morning — fan love poured into a game he loved ~15 years ago, enjoyed in retrospect the night of Dec 17 — as the feeling he wants: people still tending something beloved.

**Progression loop (Boone sketch from Colin's lineage, Dec 18):** wave-based co-op defense of a point in the dream (tombstone objective / town center) → earn dollars per wave → between waves, spend at a Mr. Saturn-style shopkeeper / ATM save point → each class buys upgrades that make them *more themselves*, not generic +damage. Mission ends at the boss, so upgrades are a run build, not endless-round scaling.

Per-class upgrade branches to test (Boone first pass, Colin to cut/keep):
- **Tank/Medic:** Lifeup radius → revive speed → PSI Shield bubble that blocks one tentacle thrash / mole pitfall fall → "endure" passive: standing still slowly restores PSI to nearby allies.
- **Psychic:** PK Fire spread / Freeze slow duration / Thunder chain count → Pray gets one guaranteed-good slot → third-eye weak-spot highlight (open octopus eyes glow through walls briefly).
- **Engineer:** turret/trap count → bridge length + wall HP (the mole answer) → bottle-rocket knockback → repair aura for bridges/walls/turrets.
- **Warrior:** melee combo finisher → Mirror stores two enemy abilities → Starstorm charge rate → dash that crosses pitfalls (the non-engineer mole answer, riskier).

Design rule from the lineage: if an upgrade could belong to any class, cut it. MvM works because the engineer and medic spend the same credits completely differently.

## Weapons + class melee (Colin, Dec 18, 2026)

Colin's direction: he loves the gunplay of custom BO3 zombies, especially maps like **Shoothaus** that emphasize weapon variety. Zany takes on classic **Quake arena** weapon types fit Dream Jammers. He is tempted to use the **mystery box** as the weapon delivery system (present-box flavor already established). Boone's additions to test: one or two wall-buy staples so nobody is fully at RNG's mercy, and a Pack-a-Punch equivalent ("PSI Infusion" working name) where the weapon comes back glowing with color.

Starting loadout (Colin): each class starts with **their own melee weapon plus a pistol — or maybe a slingshot** (slingshot leans Earthbound; undecided). Every class melee needs a unique PaP upgrade.

- **Engineer:** **wrench**, used to upgrade buildings. Colin's concern: if the wrench can be traded away, building upgrades break — solution he floated: force it as a **permanent third weapon slot**. Claude's idea (via Colin): engineer uses **solar energy** as his upgrade currency, from the solar panels on his shoulders — separate economy from team dollars.
- **Tank:** started as fists with knockback; Colin refined it to an actual weapon so it can go into the PaP: **brass knuckles covered in bubble wrap — "Bubble Slappers"** (Colin's name). Boone's mechanic sketch: hits pop bubbles to build charge; fully popped wrap = next hit is a big knockback blast, then it re-inflates. PaP: bubbles filled with colored dream-stuff that burst in color.
- **Psychic:** **bent spoon** (Boone suggested spoon-bending; Colin's refinement is the design): the spoon **floats in the air in front of her arms, untouched**, **glows while bending**, and **bends from one direction to another mid-swing to increase damage** — telekinetic whip timing. PaP idea: spoon becomes a psychic blade/greatsword of light.
- **Warrior:** **wooden training sword**, carried over from what Colin was going to give Poo in the BO3 mod. Stronger melee at all times; box may hold a couple of melee options he takes better advantage of. PaP arc: training sword becomes a real blade.

Boone's box-pool first pass (Colin to cut/keep): bat (home-run crit), frying pan (slow, huge, clang), yo-yo (ranged melee, returns), slingshot (fast, weak, crits), bottle rocket launcher (Quake rocket energy, engineer-flavored), PSI blaster (ray-gun equivalent shooting colored splatter — color as ammo), PK Whirlwind (thunder-gun equivalent, ties into boss suck/blow language), katana/bo staff as warrior-leaning rolls.

### Weapons follow-up (Colin, Dec 18, 2026)

- **Slingshot confirmed as the starting weapon** (not pistol). It falls off early on purpose, incentivizing players to grab a wall weapon or hit the box.
- **Bubble Slappers doodled** so Colin doesn't forget: brass-knuckle form with four big bubbles across the knuckles. Sketch saved alongside this doc: `bubble-slappers-2026-12-18.jpg`.
- **Mystery box design direction:** shape akin to the **Origins mystery box**, but aesthetic **interdimensional and dreamy** to contrast the gothic environment — **sleek and metallic dreampunk**. The box should look like it doesn't belong in the town, because it doesn't: it's dream-tech intruding into the drained suburb.

## The ship + dreampunk aesthetic (Colin, Dec 18, 2026)

Next digital sketch Colin plans: **the ship the main characters arrive in**, to define the dreampunk aesthetic. Direction: a **sleek metallic mini-zeppelin fueled by magic**. Inspiration source: a ship Colin already drew in his huge yellow-background mural (organic hull, spiral engines, cables, a stitched tent-creature riding it) — he plans to spice it up and color it with new details. Crop saved alongside this doc: `mural-ship-crop.jpg`. Boone's note: Colin's dreampunk is biological tech, not clean sci-fi — sleek metal with veins, eyes, and drips. The ship can serve as the hub: arrival vehicle, upgrade trees between missions, shopkeeper on deck, extraction at level end. The mystery box and PaP-equivalent come from the ship's world, which is why they look foreign in the gothic town.

## Tent creatures (Colin, Dec 18, 2026)

The **tent creatures** from the mural could be **static NPCs in the circus** — harmless, but they react if you shoot them. OR the **tents serve as additional spawn points for monsters**. Colin hasn't decided; both noted. (Boone: could be both — some tents are NPCs, some are spawn points, and players learn to check. Or an NPC tent turns hostile/spawns when shot too much.)

## Ship hub, shops, buildables, slime trap (Colin, Dec 18, 2026)

- **Ship as hub/spawn:** the ship is the spawn point. First shop location is on the **outer wall of the ship facing the playable area**.
- **Secondary shop:** turn a **drug store in the town** into a second shop location in the meat of the map, so players don't have to run back to the ship every time between rounds.
- **Shop interaction:** not a pop-up — something the player **walks up to and engages with**. Short pause between rounds (like the COD zombies round pause) for players to breathe and reach an upgrade station; not too long, and **doesn't require player input** to advance.
- **Buildable system (COD zombies-style):** pick up items around the map, bring them back to the ship, build them into something; built items can then be picked up by players. Basic stuff like a **shield**. Ship design needs a place to **display items as they're collected and built** by the players.
- **Slime generator trap (Earthbound-inspired):** a roving vat of goo with **truck tires and a clothes iron for a head**, spurting out goo instead of water as it auto-roams the map.

## Ship exterior/interior plan (Colin, Dec 18, 2026)

Colin sketched the ship's exterior and interior plan (color/iteration later). Organic mini-zeppelin: eyes on the hull, coiled tubes, fins, a "SHOP" awning on the side facing the playable area, boarding ramp, landing legs. Interior plan is an oval hull with the shop opening mid-ship.

- **Placement:** in this map the ship touches down in the **middle of a cul-de-sac**, so it has space to exist and breathe in the map.
- **Buildables at the right end of the ship** — grabbing a fresh shield or other buildables means going to the exposed end, introducing a bit of danger. Risk/reward by layout.
- **Second level at the left/front end:** players can enter the higher deck and **look out of the ship's eyes from the inside** at an elevated view — a sniper perch / lookout through the creature-ship's own eyes.

Sketch saved alongside this doc: `ship-exterior-interior-plan-2026-12-18.jpg`.

## Psychic abilities (Colin, Dec 18, 2026)

- **Fire elemental:** works like a shotgun blast — strong right at the point of casting, spreads out and weakens the further enemies are from the cast point.
- **Electric elemental:** a beam that fires and **chains between enemies**, Wunderwaffe-style.
- **Freeze elemental:** player **holds the button** to send out a concentrated ball of energy, **releases** to explode it and freeze enemies in place around the blast radius.
- **Ultimate:** a combination of all three elementals somehow (Colin likes the idea; exact form open). Boone's riff: a tri-element orb that cycles fire/electric/freeze as it travels, or an elemental storm centered on her — shotgun fire nova, chain lightning to everything in range, then a freeze wave that locks survivors in place for the team.

- **Ultimate decided (Colin, Dec 18): the orb.** A single orb combining all three elementals, because the psychic is primarily the **caster** of the group — she casts it out rather than becoming the storm herself.

## Tank abilities (Colin, Dec 18, 2026)

- **Health pack toss** — the obvious one: throw healing to teammates.
- **Bait toss** — throw bait that enemies go after instead of players.
- **Third ability: crowd control?** Open question, since Bubble Slappers already push enemies around. Boone's options: a **taunt/roar** (enemies target him for a few seconds — pairs with his HP and the bait), a **medic pouch slam** (AoE heal + knockback ring, panic button), or a **bubble dome** (deployable shield bubble teammates can stand in — bubble wrap theme extended). Taunt fits the tank/medic identity best: he endures so others don't have to.

- **Tank third ability decided (Colin, Dec 18): bubble dome**, not taunt (too similar to bait). Useful to a solo player: breathing room to throw a health kit down for themselves. Design requirement Colin named: when the shield goes down it must not leave the player surrounded in a worse spot — so **the bubble pops and sends monsters flying away** when it ends. The pop is the exit.

## Warrior abilities + movement speeds (Colin, Dec 18, 2026)

- **Movement:** Warrior cat naturally a little **faster** than the rest of the cast; Tank a little **slower**.
- **Roaring Meow:** raises his speed and damage output (self-buff).
- He's partly **apple-headed** — maybe an ability there (open, lol).
- Claw swipes causing bleed considered, but Colin doubts bleed is a strong effect in a horde-slaying game. Boone's take: correct — bleed is a boss/duel effect, wasted on fodder that dies in two hits. If claws exist, make them a **dash-slash** (mobility through the horde) or a **mark** (clawed enemies take bonus damage from everyone — turns bleed into team utility).
- Boone's other options for the open slots: **apple seed spit** (ranged poke from the apple head, seeds that sprout into brief snares), **apple core drop** (he eats an apple, drops the core, enemies slip — comedy + crowd control), **Mirror** (copy an enemy ability, Poo homage), **Starstorm** as ultimate, **nine lives** passive (extra self-revive charges, cat logic).

- **Warrior decided (Colin, Dec 18): dash-slash** is the pick, can cause bleed just for funsies. Open balance question: damage calculation — could become suicidal if used too late in a round; ability upgrades should address scaling (upgrades not being designed yet, later).
- **Seed spit liked:** Warrior eats an apple in one bite, spits the seeds out in a short stream. Snare clarification: seeds sprout where they land into little vines that root/slow enemies walking over them (crowd control), not just light damage — though light damage on step-over is also possible. Colin to decide.

- **Seed spit snare decided (Colin, Dec 18):** seeds sprout into vines that root/slow enemies walking over them.

## Engineer abilities (Colin, Dec 18, 2026)

- **Sentry gun deployment** — the obvious one. Colin sketched it Dec 18: tripod base, swivel mount, big barrel, antenna, boxy dreampunk housing (`sentry-sketch-2026-12-18.jpg`).
- **Armor packs** considered (Overwatch 1.0 Torbjörn-style) but probably too similar to Tank's health packs.
- Engineer is on **roller skates** — maybe an ability there.
- Boone's options for slots 2–3: **deployable wall/bridge** (reshapes the map, counters the giant mole's pitfalls — engineer as terrain class); **oil slick** from the skates (enemies slide/fall, he glides faster over his own slick — mobility + crowd control); **ammo dispenser** (TF2 dispenser homage, distinct from health); **teleporter pad** pair (ship to drug store and back); **scrap magnet** (pulls buildable parts/drops to him). Ultimate option: **Overclock** — sentry and all his buildings go into overdrive, or he becomes a rolling sentry himself.

- **Engineer decided (Colin, Dec 18): ammo dispenser** (ammo only, so Tank keeps the healing niche) and **oil slick** from the roller skates. Oil slick balance: dries up over time, then a cooldown before he can lay another. Kit: sentry gun, ammo dispenser, oil slick. (Deployable wall/bridge remains a possible upgrade-tree or buildable option.)

## Dream-remix spaces + mole decision (Colin, Dec 18, 2026)

- **Next design step:** how the suburban environment gets remixed with the dream aesthetic — which spaces aren't black-and-white. Shops are in color, building interiors where enemies spawn are in color. Beyond that: sections of the map in a **dream-like state**, different from gothic suburbia. Colin's image: sections **made of candy, completely colorful, with giant straws planted in them waiting to be sucked dry**. Needs more thought.
- **Mole has no class counter — decided, and that's fine.** Makes it trickier and more what-the-fucky to work around; intense reactions expected. **Mole holes and trails shrink and disappear slowly over time**, so the disruption isn't forever — just enough to change how the map is traversed.
- **Ultimates for tank/warrior/engineer:** hone in later.

## Ultimates (Colin, Dec 18, 2026)

- **Engineer: Overclock** — ideal for now. Ups turret damage and dispenser output.
- **Warrior: PK Starstorm / Hyper Beam-type attack** that can wipe out a lined-up full wave. Colin's concern: may be too close to the Psychic's triple elemental orb. Boone's distinction: orb *travels* through the horde cycling elements; Starstorm *falls* from the sky over an area — different shape, different fantasy (caster's orb vs warrior calling down the sky). Hyper Beam line version would be closer to the orb; Starstorm rain version is distinct.
- **Tank: open.** Only idea so far: full invulnerability. Boone's options: invulnerability for him *and* nearby teammates (he becomes the safe place); invulnerability + enemies who hit him pop like bubbles (damage reflected as knockback); giant bubble dome over the whole team that pops outward at the end (scales his third ability up — ult as bigger version of identity).

- **Warrior ult refined (Colin, Dec 18): Starstorm as a drawn-out, sustained attack** — wipes out zombies over time, all over the place. The Psychic's orb is the one that wipes a full horde at once; Starstorm is duration and coverage. Burst vs sustained.
- **Tank ult (Colin, Dec 18):** he pulls a couple of syringes out of his sack, plunges them into **both sides of his neck**, starts **glowing and pulsing like the TF2 Ubercharge**. Teammates who get close enough to him get **shocks arcing out of his body to them, sharing the invulnerability**. He becomes the safe place — literally, proximity-based.

- **Warrior ult variant (Colin, Dec 18): giant apple tree.** A giant apple tree sprouts from the ground, and the Starstorm becomes **giant falling apples** within the selected area of effect. Ties the ult to his apple head and seed-spit identity — his whole kit grows.
- Fallen ult apples **drop seeds that slow zombies**, same as the seed-spit snare — the AoE stays dangerous after the apples land.

- **"Catpple Tree"** (Colin's name, sketched Dec 18, `catpple-tree-sketch-2026-12-18.jpg`): very large in scale, casts a just-as-large shadow (the shadow reads as the AoE). The trunk has a **cat-shaped form/knot right in the middle** that players can see — whiskers, ears, fangs in the bark. Sketch shows scale figures at the shadow's edge, giant apples falling, seeds scattered on the ground.

- **Tank ult variant (Colin, Dec 18): defibrillator paddles instead of syringes.** He pulls them out of his bag, rubs them together, and shocks himself — then glowing/pulsing with invulnerability arcing to nearby teammates. Fits the shock-arc mechanic literally.

## Zombie redesign (Colin, Dec 18, 2026)

Possible redesign of the basic zombie (`zombie-redesign-2026-12-18.jpg`). Colin likes the proportions more; it reads more obviously as a monster. Design: huge bulging mismatched eyes, wide gaping mouth with a single tooth gap, thin neck, emaciated ribbed torso, extremely long arms ending in huge clawed hands dragging near the ground, tattered shorts, skinny bent legs with long flat feet. Lanky and wrong rather than blobby — contrast with the blobby enemies.

## Floater + crawler redesigns (Colin, Dec 18, 2026)

- **Floater redesign** (`floater-redesign-2026-12-18.jpg`): round blobby body that is mostly a huge ring-toothed mouth, single big eye on top, two thin arms raised with clawed hands, small tail point below. Reads at distance, all mouth.
- **Crawler redesign** (`crawler-redesign-2026-12-18.jpg`): Colin says it could still use work but likes the new direction — basically a **black hole that slides across the ground and nibbles at your ankles**. Flat puddle-like body, wide toothy mouth at ground level, eye on top, drippy tendrils. **A little faster than regular zombies, and slips by crowd-control means** (e.g. Engineer's oil slick) — a counter to the team's control tools.

## Art pass: weapons and enemies (Colin, Dec 28-29, 2026)

Models are now sculpted in Blender from Colin's sketches and descriptions. Enemy breakdown stays intact on every remodel, and chunks are organic, never rectilinear.

| Slot | Weapon | Infused name |
|---|---|---|
| Pistol | **Lawn & Order**, revolver that shoots lawn darts | Martial Lawn |
| SMG | **Pins & Needles**, sewing machine | Seam Ripper |
| Burst SMG | **KILL-X**, bug-spray fumigation tank | |
| Shotgun | **Special Delivery**, mailbox | Return to Sender |
| Super shotgun | **Curb Appeal**, fire hydrant, two chambers | Flash Flood |
| Akimbo | **Breakfast in Bed**, twin toasters | Rude Awakening |
| Assault rifle | **Loose Change**, gumball machine | Jawbreaker |
| Sniper | **Corner Pocket**, pool cue, shots bank | Trick Shot |
| LMG | **Hard Copy**, typewriter | Final Draft |
| Rock launcher | **Rock Bottom**, driftwood and catcher's mitt | Landslide |
| Special | **Root Bow** | Root Canal (Claude's placeholder, not approved) |
| Rocket launcher | **Short Fuse**, firework launcher | Grand Finale |

- **Root Bow (Dec 29):** a ribcage wrapped in vines. Its arrows puncture a zombie and wrap it in vines, with an area effect that slows the ones nearby. This replaces the neuron-root version in the Dec 22 doc.
- **Toaster cords (Dec 29):** they hang and swing with real physics.
- **Runner arms (Dec 28):** outstretched, reaching for the player.
- **HUD (Dec 28):** Colin is drawing a hand-inked HUD. One dot per zombie left; the cloud fluffs up and the linework jitters. Bottom left and right are still to be drawn.
- **Root Bow redraw (Dec 29):** Colin found the first model too busy and wireframe-like. Rebuilt from a few thick shapes: two big limb bones, a short fat ribcage, one vine, one flower. The in-game vines got the same treatment. Colin: looking better, maybe a little work still to be done; the flower must not clip into the ribs or vines (moved out onto its own stem).
- **Firework launcher (Dec 29):** Colin's sketch, `firework-launcher-sketch-2026-12-29.jpg`. Works like a rocket launcher and can rocket jump. The body is a PVC pipe painted with a red swirl; a fuse hanging underneath launches the fireworks shoved in the front end. He invited a smarter redesign.
- **Root Bow draw (Dec 29):** vines wrap themselves around the arrow as it is drawn (Colin's idea). Built so the vine winds onto the shaft with the pull and whips over the thorn at full draw, then flies with the arrow.
- **Short Fuse / Grand Finale (Dec 29):** names approved. It probably replaces the Wrist Rocket, which is out of the mystery box.
- **Root Bow tap vs full draw (Dec 29):** Colin wants a difference. Built as: tap wraps only the zombie it hits; full draw does more damage and wraps the whole group. The vine should grow onto the arrow naturally, not like a spring.
- **Anti-Paint AR (Dec 29):** no sketch, and Colin questions whether it is a good concept next to the others. Cut later the same day (Colin agreed).
- **HUD, bottom left (Dec 29):** Colin's sketch, `hud-bottom-left-sketch-2026-12-29.jpg`: Tank portrait in a circle, slanted four-chunk health bar with the number above, capsule color tank hanging below with its number underneath.
- **Classes (Dec 29):** character sheet is `class-character-sheet.png` (Tank, Psychic, Engineer, Warrior). They will eventually be modeled into the game.
- **The Tank is in the game (Dec 29):** first class modeled from the character sheet, replacing the gray mannequin. Colin: "We can touch up later."
- **Tank touch-ups (Dec 29):** Colin asked for more attention where the zipper meets the fur hood, bullet holes with torn fabric that has real dimension instead of outlines, and proportions closer to his sketch (broader shoulders, wider upper torso, less stiff and regular). Rebuilt from measurements of his drawing. He squares up to aim and uses both hands to reload.
- **Tank holds guns one-handed (Dec 29):** approved. Colin: "Since he's such a big guy I like how it looks for him to use one hand." The Siphon, toasters, slingshot and Root Bow stay two-handed.
- **Tank's free left hand (Dec 29):** the full-size open hand from the character sheet was "way too big, it's distracting". Now much smaller, and it wears the Bubble Slappers.
- **Bubble Slappers model (Dec 29):** Colin's sketch, `bubble-slappers-sketch-2026-12-29.jpg`: brass knuckles, one long finger slot, a bubble on each of the four knuckles.
- **Slappers stay in his free hand (Dec 29):** Colin: he can melee with them while still holding a weapon in the other hand.
- **Renamed the Bubble Slap, three bubbles (Dec 29):** Colin: only one, on his free hand, not a pair; three bubbles because he has three knuckles. Older notes say Bubble Slappers.
- **Bubble Slap redesign (Dec 29):** Colin asked Claude to change the model where that beats the sketch. Changes: band arched over the knuckles instead of flat, a flared cup holding each bubble instead of V notches, bigger bubbles, a fat rounded palm bar, a shorter slot that fits his hand. Not reviewed yet.
- **Bubble Slap rules as built (Dec 29, Claude's numbers, not reviewed):** each punch that lands pops one bubble; with all three popped, the next one that lands is a blast (about 5 m, knocks zombies back about 4 m); then the bubbles refill one at a time over about 3 seconds. Popped bubbles stay popped until the blast is used. The upgraded version is not built.
- **Health pack toss (Dec 29):** Colin had no sketch and said go ahead. Claude's design, not reviewed: a mini version of his belly pouch, pulled out of the pouch. F throws it to the crosshair; aim at the ground and it drops at his feet. Whoever walks over it gets 45 health over about 2.6 seconds. 30 second cooldown, no color cost, lies there for 25 seconds. The F key used to toggle the debug fps readout; that moved to O.
- **Tank redesign (Dec 29):** Colin gave Claude a free hand to improve him past the sketch. Bigger head and eye, spines down the back of the hood, a medic's bedroll with a green cross on his back, stuffing bursting out round the shoulder spikes, heavier forearms. Not reviewed yet.
- **The pouch is torso armor (Dec 29):** Colin's idea, because of the bullet holes. Built as a riveted steel plate wrapped round his belly behind the padded pouch, with squashed slugs stuck in the holes and the rim, and a shoulder strap that ties it to the bedroll like a vest.
- **Tank body animation (Dec 29):** Colin found the health pack throw stiff and asked for his whole body in the movement. Throws now dip, wind back, step and uncoil; punches twist and lunge. Idles he asked for: neck roll (his example), plus stretch, bubble check, pouch pat, look around and a sigh. They stop as soon as he acts or something gets close.
- **Bait toss (Dec 29):** Colin picked the wind-up toy brain over a steak. As built (Claude's numbers, not reviewed): G throws it to the crosshair; it waddles about ticking for up to 9 seconds and every walking zombie within 15 m goes for it instead of the player. 24 bites finish it early. Floaters, the Painter and rooted Tendrils ignore it. 35 second cooldown, no color cost. The G debug key (free color) moved to U.
- **Closer camera (Dec 29):** Colin suggested moving the camera closer because the punch was hidden behind the Tank. Now over the right shoulder, higher, about a third closer; it eases back when he sprints and pushes in on a punch. The punch swings across his body to the crosshair and the gun arm drops out of the way. Sliders are in the settings panel. Colin: "way better actually. It feels more dynamic for sure." He also loves the idles.
- **Bubble dome (Dec 29):** Colin: a giant version of the Bubble Slap bubbles, and it must be clear it comes from the pouch. As built (Claude's numbers, not reviewed): B. The pouch swells like a cheek, then he presses down on top of it with his weight and squeezes the bubble out of the zipper grin in two pushes (Colin asked for the pressing), and it rolls back over him. 3.3 m radius, 7 seconds, planted where he stood, 45 second cooldown, no color cost. Nothing hurts him inside; monsters press and dent it; floater bolts splash on it; he can shoot out. It flashes pink before it ends, then pops and throws everything nearby through the air (his Dec 18 rule: the pop is the exit).
- **Launched zombies (Dec 29, Claude's addition):** the dome's pop and the Bubble Slap's blast now throw zombies through the air instead of sliding them.
- **Pouch zipper (Dec 29):** Colin noticed the pull tab was not connected to the teeth. Rebuilt: teeth on both lips meeting at a slider on the end of the opening, with the tab hanging from its loop and swinging.
- **Pouch cross centered (Dec 29):** Colin: it looked a little off. The cross, pouch and plate now sit on his center line; this overrides the off-center cross on the character sheet.
- **Defibrillator ultimate (Dec 29):** Colin approved the routine: paddles out of the zipper grin, rub, CLEAR, shocks himself, spikes crackle, slugs ping off the armor. As built (Claude's numbers, not reviewed): Z when charged. Charge comes from kills (2.5% each), landed punches, damage taken and health packs. 8 seconds of invulnerability, and lightning jumps from his spikes to monsters within 4.2 m (Claude's addition, so it matters solo).
- **Ultimate in multiplayer (Dec 29, Colin):** friends who stand close enough while he is crackling are invulnerable too. The ring on the ground shows how close. The hook is ready in `blultgame.js` (`ULT.friends()`), waiting for multiplayer.
- **Defibrillator animation redone (Dec 29):** Colin: it needed more weight and recoil, "like it's taking place in a zero gravity chamber". Now he wrestles the paddles out, sinks into a low stance to rub, throws his weight into the slam, freezes on contact, gets blown backward, falls with real gravity and lands in a slump before standing up. He is close to rooted while it plays.
- **Warrior cat is in the game (Dec 29):** second class, modeled from the character sheet; first pass, not reviewed. Claude's additions: a tail, the back of the gi with an apple-cat crest, a shorter back flap. He is 15% faster than the Tank and has 140 health against 200 (Claude's numbers). He holds guns with both hands and still uses the old plain shove for melee. The I key swaps classes.
- **Training sword on his back (Dec 29):** Colin: over the back, without covering the crest. It hangs steep behind his left shoulder, beside the apple cat. Claude's design (no sketch, not reviewed): chunky applewood with grain and nicks, cloth-wrapped grip with two loose ends, an apple slice for a guard.
- **Warrior cat's face stays visible (Dec 29):** Colin: his arms got in the way of his face while holding weapons. Guns now sit lower, his left shoulder drops back and the elbow tucks under. Keep the face clear in any new pose.
- **Warrior cat's nose (Dec 29):** Colin found it too pointy and wants it more organic. Now a soft, rounded button.
- **Sword rules as built (Dec 29, Claude's numbers, not reviewed):** V. His left paw draws and cuts in one move while the right keeps the gun. Three swings chain: down, back, then a full spin that hits everything around him and throws it. The first two do 1.35x normal melee damage and the spin 2x. Reach is about 3 m. He puts it away after about 1.7 seconds without a swing.
- **Warrior cat idles (Dec 29, Claude's addition, not reviewed):** licks his paw and washes his face, a long stretch, and an ear-flick look around.
- **Dash-slash stance (Dec 29):** Colin: a stance similar to Genji from Overwatch doing his slash; "pretty similar move". Built as a low, stretched-out dash along the crosshair with the training sword sweeping out to his side, ending in a long lunge with the blade behind him.
- **Dash-slash rules as built (Dec 29, Claude's numbers, not reviewed):** F. About 9.5 m in a fifth of a second, through zombies but not walls. Aim up and he goes up. Nothing can hurt him during it. Everything he passes freezes, then all the cuts land together a beat after he stops (Claude's addition), and the camera hangs back so you see it. 2.4x melee damage, plus a small pink bleed for 3 seconds. 8 second cooldown, and each kill takes 1.5 seconds off (Claude's take on Genji's reset, softened for a horde).
- **Colin's playtest (Dec 29):** the camera gave no good look at the weapon designs, "a waste". Too many shots to kill, even early on; it felt like a mid-level round of CoD Zombies. He loves how the zombies look and deteriorate. He wants to think more about keeping the gameplay fun.
- **Weapons in view (Dec 29, Claude's answer, not reviewed):** guns are bigger. Between shots he holds them upright beside his shoulder, side on to the camera, with a twirl on every swap. Aiming brings the camera in right beside the gun. The camera sits further to the side. The Root Bow keeps its own pose.
- **Fewer shots to kill (Dec 29, Claude's numbers, not reviewed):** zombies have half the health and chunks come off about twice as fast, so they still fall apart. Health grows 8% a round after round 4. More zombies instead: 8 + 4 per round (was 6 + 3) and they arrive faster. Both shotguns hit harder with a tighter spread. Round 1 body shots: pistol 6 to 3, Special Delivery 7 to 2, Hard Copy 10 to 5, Pins & Needles 14 to 7. There is a zombie health slider in the T panel.
- **Dash-slash goes over cars (Dec 29):** Colin asked for it. He skims over anything car height or lower.
- **Roaring Meow (Dec 29):** Colin likes a tiny meow with a big amount of force. As built (Claude's numbers, not reviewed): G. Huge breath, a tiny "mew", one beat of nothing, then a blast that throws everything in front of him back, up to 10 m away. Light damage, 16 second cooldown. It knocks him back too, and afterwards he covers his mouth and looks around.
- **Low gravity round (Dec 30):** Colin likes the idea, with the zombies taking big leaps and bounds toward you instead of running across the floor.
- **Low gravity as built (Dec 30, Claude's numbers, not reviewed):** whole rounds 5, 9, 13 and so on. Zombies crouch, float 2 to 4 m up and land where you were; runners go higher and rest less. A dark shadow and pink ring on the ground show a landing near you, and one can grab you in the air. You jump 4 m and hang for 2 seconds. Bodies and chunks drift, small rocks lift off the street, and it all drops when the round ends. The comma key turns it on or off for testing; the T panel has a float speed slider. Rooted zombies, floaters and the Painter behave as usual.
- **Bug fixed (Dec 30):** zombies thrown by Roaring Meow and the Bubble Dome only slid along the floor. They now go up in the air.
- **Lights Out round (Dec 30):** Colin picked it from three options: "matches a depression fueled haze vibe".
- **Lights Out as built (Dec 30, Claude's design, not reviewed):** whole rounds 7, 11, 15 and so on. The lights dip and go out, haze closes in to about 12 m, and sound goes dull. Far off you see only their eyes: yellow for most, orange for runners, blue for painted ones. Firing lights the street, and each kill pushes the haze back for a while; stop fighting and it creeps in again. A restored house and lamp hold it off nearby. Zombies move 12% slower. Light rises fast and fades slowly so automatic fire glows instead of strobing. The period key turns it on or off for testing; the T panel has a slider for how far you can see.
- **Lights Out line (Dec 30):** Colin's words: "It's happening again", or something along those lines; he wondered if it is corny but called it "kind of accurate". It fades in small and slow once it is dark, in place of the banner. Worth knowing: "It is happening again" is a well-known Twin Peaks line.
- **Going back to the color (Dec 30):** Colin loves the idea of returning to places already given color and wants more of it in the design. He approved, as passive additions: carrying some of a restored lamp's light into the haze, and each Lights Out round getting easier as more of the town is restored. He also likes each home holding a memory (his words needed, not built). His idea: standing near a restored place adds a new stem on top of the music.
- **Carried light as built (Dec 30, Claude's numbers, not reviewed):** in a Lights Out round, step up to a restored lamp and a small warm light follows his shoulder for 24 seconds, pushing the haze back as it fades.
- **Haze weakens as built (Dec 30, Claude's numbers, not reviewed):** he sees 12.5 m with nothing restored, about 18 m with the whole cul-de-sac, about 23 m with the whole town. Light from kills also lasts longer.
- **House music as built (Dec 30, Claude's choices, not reviewed):** each restored house plays its own part: music box, electric piano, whistling, nylon guitar, vibraphone, humming, upright piano (the seven repeat past the first street). Up to three at once, louder as he gets closer, panned to where the house is. In the haze the rest of the sound is muffled but the houses are not, and they carry twice as far, so he can find his way home by ear.
- **Line when the haze lifts (Dec 30):** Colin offered "Relief... for now" and said it is really more a regained sense of clarity. "Clear... for now" is in as a stand-in from his words; he has not picked a final line.
- **First house memory (Dec 30), in Colin's words:** "A lot of my best childhood memories involved sitting around a television and joking around with friends." His idea for it: the sound of laughing over TV static.
- **TV house as built (Dec 30, Claude's design, not reviewed):** the first cul-de-sac house. Once restored, its window shows four kids' silhouettes on the floor from behind, around a TV with rabbit ears playing static. Hiss, mumbling and laughing come through the wall; the song steps back when he is close. They laugh on their own, sometimes at a kill nearby, and always at the tiny meow. The window stays bright in the haze and the sound carries further. If the Painter raids the house it goes quiet until it recovers. The laughing is made by code and is a stand-in for a real recording.
- **Neighborhood redesign, Colin's notes (Dec 30):** the TV window looks wrong against the house's other window, and the porch cover clips into it. The whole neighborhood could use a redesign: more variation in form from house to house, less placeholder, more architectural and planned. The colored grass around restored houses should feather out at the edges. Cars need a visual upgrade; the car parked at the TV house is fine where it is. INKCO could sit on a bit of a hill, so it feels like the neighborhood's backyard but less literally. The scale is off: the player's head almost reaches the second floor.
- **December 16 house sketch set aside (Dec 30):** Colin no longer likes it. Houses should look typical and suburban.
- **Concept sheets (Dec 30, Claude's drawings, approved by Colin Dec 30):** `neighborhood-houses-concept-2026-12-30.jpg` (split-level TV house, colonial, ranch, farmhouse, barn roof, Cape Cod, saltbox; doors about 2.5 m, up from 1.5 m) and `neighborhood-inkco-cars-concept-2026-12-30.jpg` (INKCO on a hill about 10 m up; wood-panel wagon, sedan, pickup, van).
- **Neighborhood picks (Dec 30):** Colin approved the seven houses, the new scale, the cars, the grass fade and INKCO on the hill. One change: the ranch roof was too curved next to the others; it must be angular in the final. Start with the TV house.
- **Zombies come out of the houses (Dec 30):** Colin asked for proper spawns and animations: open doors or windows they climb or crawl through, like CoD Zombies, for the immersion.
- **TV house as rebuilt (Dec 30, Claude's build from the approved sheet, not reviewed in game):** split-level with a 2.4 m front door up six steps, garage wing, picture window with the TV memory inside it, brick chimney, flower box, hedges. Until it is restored the window shows the same room with the TV off (Claude's addition). The grass color fades out raggedly at the edge, and the fence, mailbox and trash can color with the house. The wood-panel wagon moved into the driveway.
- **Ways out of the TV house (Dec 30, Claude's design, not reviewed):** they crawl under the half-open garage door, climb out of a smashed basement window, or shove through the front door and come down the steps. They can be shot the whole way out and cut once they are partly through. At 60% restored the garage shuts, the window is whole and nobody comes out. The other houses keep the old spawns until they are rebuilt.
- **Colin on the TV house (Dec 30):** the house modeling looks great. The first zombie crawl looked terrible, "like they're being plucked up by an invisible hand and being set down".
- **Crawl redone (Dec 30, Claude's animation, not reviewed):** hands plant on the ground and stay there while the body is dragged past them, in pulls. Out of the window he reaches over the sill, his hips catch on the frame, then he drops to his knees. Getting up: feet under him, rump first, head hanging, and the head snaps up last. Out of the door he shoulders it open and stumbles down one step at a time. Zombies with both legs shot off use the same arm crawl.
- **Crawl approved (Dec 30):** Colin: "much much much better", asked for them to stand up a tad faster. Standing now takes just under 1 second (was 1.35).
- **Upgrade fountain (Dec 30):** Colin wants the PSI Infusion station based on the cerebrolymph diagram (`upgrade-fountain-reference-2026-12-30.jpg`), in some sort of spinal cord language, "like it's carved out of spinal rods".
- **Upgrade fountain as built (Dec 30, Claude's design, not reviewed):** two carved spines, one tall and one short, are the pillars. Four broken stone bowls step down between them, blue turning to green, each held by ribs. The last one drains into a clear basin inside a ribcage, on a foot shaped like one huge vertebra. Brain folds are carved into the spines and foot; bowls and ribs are smooth. Discs and nerves between the bones pulse with color. It trickles at rest and gushes while you pay. The basin level is the payment progress, and the real gun floats in it. The old floating name label is gone. Both stations use it; the big top one stays dry until the tent is restored.
- **Upgrade fountain approved (Dec 30):** Colin: "That looks good."
- **All seven houses built (Dec 30, from the approved sheet, not reviewed in game):** colonial, ranch (flat-planed hip roof running over the carport), farmhouse, barn roof, Cape Cod and saltbox join the split-level. Cars: red sedan, teal van in the ranch carport, blue pickup, teal sedan, pink pickup, yellow van. Fences, mailboxes and bins color with the nearest house.
- **Ways out of each house (Dec 30, Claude's design, not reviewed):** every front door, plus one of its own. Colonial and barn roof: they climb out of a smashed upstairs window and drop. Ranch: over the sill of the big front window. Farmhouse: up out of a cellar hatch. Cape Cod: out of a dormer, down the roof, off the edge. Saltbox: a ground-floor window. Restoring the house closes them.
- **Tendril, change of direction (Dec 30):** Colin wonders if its natural look should be swapped for neural braids like the floater's: "It doesn't feel like there's a real reason for having a vine based enemy in this neural net world." Redesign requested.
- **Painter animation (Dec 30):** Colin: "extremely stiff right now. They need more weight and recoil."
- **Tendril is now a neuron (Dec 30, Claude's design from Colin's note, not reviewed):** same silhouette and moves. The bark hood is a folded brain, the robe a twisted bundle of nerve cords, the horns forked dendrites, the arms and roots plaited nerve braids ending in glowing knobs, with a light pulse running down each arm. Gems stay yellow weak points. The pink face is unchanged.
- **Painter weight pass (Dec 30, not reviewed):** full-body spring animation. Hit timings and damage unchanged. Spray kicks him back, the smash winds up low then overhead and the brush sticks in the road until he tugs it loose, the can going off throws him back and leaves him dazed.
- **Tendril, back to the drawing board (Dec 30):** Colin on the neuron version: "It looks like it was mostly just recovered based off of the original version." His idea: "maybe the idea is that it's a regular zombie who has been taken over by neural matter. Like it's being taken over like the symbiotic or something." Three takes in `docs/tendril-host-concepts-2026-12-30.jpg` (Puppet, Half taken, Bloom), waiting for his pick.
- **Painter animation (Dec 30):** Colin: "otherwise he's looking good." He asked for a better grasp on the paint can. New hand: three fingers and thumb round the can, first finger on the nozzle.
- **House exits (Dec 30):** "good in concept", windows needed work so nobody clips through walls. Zombies now grab the sill, haul out over it and tip out head first. Cape Cod dormer windows are shorter, because half of each was buried in the roof.
- **Cars (Dec 30):** approved "as long as they aren't totally blocking spawn points". The wagon was in the garage's path, so it moved; three fences moved and one was removed.
- **INKCO on the hill (Dec 30, from the approved sheet, in-game build not reviewed):** 10 m hill, 32 m farther back, winding road from the cul-de-sac, pines, pipes down the slope into two ink tanks. Zombies still come out of the tanks at the foot, so round pace is unchanged. The hill greens up as the houses are restored.
- **Tendril pick (Dec 30):** Colin likes A (Puppet) and B (Half taken): "I think A would be nice as long as there is some visible takeover by the neural matter on the zombie's body. That's what I love so much about B." Built as A with B's takeover: carried on six braids, right half of the head, shoulder, ribs, hip and leg taken, right arm replaced by a big braid. In-game build not reviewed.
- **New enemy, one-armed neuron crawler (Dec 30, Colin's sketch `docs/neuron-crawler-sketch-2026-12-30.jpg`):** "basically one big neuron and couple of braids, with one arm attached to the core that pull the body across the ground. Feel free to play with that one." Working name "Dragger" (Claude's). Claude's additions, not reviewed: stop-start hauling, rears up and bites, weak points on both flanks, shooting the arm off leaves it nearly stranded, appears from round 3, at most two at once.
- **Painter's can (Dec 30):** "Boys got a long ass thumb on that can." It was the first finger; shortened, and he holds the can higher.
- **Sky (Dec 30):** Colin wants the skybox "more colorful and saturated like this as the map gets replenished", reference `docs/sky-color-reference-2026-12-30.jpg`.
- **Sky color built (Dec 30, from Colin's reference, in-game build not reviewed):** as the map is restored, color runs out of the painted cell bodies along the branches: blue-violet with orange and pink sparks, rainbow cells, black behind. The cul-de-sac brings it to just over half; the strip, graveyard and carnival bring the rest (split is Claude's choice).
- **Dragger (Dec 30):** Colin: "Dragger is a good name." Pink stolen arm stays: "I love that detail." Tendril chest takeover is strong enough.
- **Dragger and Tendril animation (Dec 30):** Colin: the Dragger's jaw should not clip through the ground; the Tendril "needs to be much more animated. His long legs are very stiff and they could use a lot more swing. When they get shot off, they could use some ragdolling as well for sure".
- **Tendril walk, second pass (Dec 30):** Colin: the loose version is "way too bouncy... swing is too loose"; "his walk cycle just needs to look more like Doc Oc". Dragger's arm goes "more off to the side" so it stops clipping his face. Shot-off zombie limbs go floppy too.
- **Dragger teeth (Dec 30):** Colin: "the dragger's teeth are clipping through his lips on the side". Built: side fang laps over the outside of the lip as in his sketch; the small teeth sit inside the mouth.
- **Tendril, third pass (Dec 30):** Colin: "something is still off... may be something about how the tentacles connect to the ground. His pace seems okay. Maybe he needs some sway? Like something to show that the body is limp but his symbiote is still quite active even though deliberate."
- **Dragger (Dec 30):** Colin: remove the yellow dots on the sides of his head, "I like the one big eyeball". Fang size is decent.
- **Built for the two notes above (Dec 30, Claude's choices, not reviewed):** each Tendril braid unwinds into three gripping toes with glowing nerve-ending tips and a contact shadow; the body hangs limp and sways late, joint by joint, while the braids slowly writhe. The Dragger's weak point moved from the removed dots to the one big eyeball.
- **Tendril (Dec 30):** Colin on the limp sway: "Perfect", locked. Toes go longer, with "the root look".
- **Dragger head (Dec 30):** Colin: the texturing "looks a little stretched... makes him look like an almond or something lol".
- **Dragger look (Dec 30):** Colin: "he looks alright for now! We'll see if I've got notes later". Leave the smooth snout as is.
- **Roaring Meow (Dec 30):** Colin isn't a fan of the look-around after the roar: "It just looks like he was shaking his head". Remove it.
- **Apple seed spit built (Dec 30, Claude's numbers, not reviewed):** B. Flips an apple over his head, one bite, chews, spits nine seeds in a line toward the crosshair. Seeds sprout into snares for 7 seconds, 12 second cooldown, a seed that hits a zombie hurts a little and snares it.
- **Catpple Tree built (Dec 30, Claude's numbers, not reviewed; the Dec 18 sketch file is not in the repo, so it was made from the written notes):** Z, charged by kills and damage taken like the Tank's. Hold to aim the shadow, let go to plant. He spits one giant seed. 10 seconds of apples inside the shadow, each leaves snaring sprouts. Claude's additions: the tree wakes, blinks and glares; cat ears in the leaves and the shadow; cat faces on the apples, from his crest.
- **Catpple Tree sketch supplied (Dec 30, `catpple-tree-sketch-2026-12-18.jpg`):** Colin: no need to match it exactly, curious how a more cartoony style would look; loves how the tree blinks and animates. Loves the cat ears in the leaves and shadow and the cat faces on the apples. Ult strength is "alright". Wants gravity on the apples, so they roll a bit after landing before they disappear, and the apples kept from clipping through the tree.
- **Catpple Tree, second version (Dec 30, built from the sketch, not reviewed):** wide low cloud crown, short trunk that is mostly cheeks, paws for roots, sleepy drawn eyes that open. Apples are squat with a leaf cap; they hang under the leaves, drop, bounce, roll about 3 m and break into wedges. Claude's additions: his eyes follow the falling apples, rolling apples bowl zombies over, and the player can shoulder them along.
- **Catpple Tree, second version rejected (Dec 30):** Colin: "It looks like a giant bum tree". Eyes and brows look "lazily sketched on", doesn't love the ears on the trunk, "looks lazily sculpted". Likes the paws, but more trunk-like. Eyes and brows closer to the first version. Wants something between the two versions. The apples' roll is long enough. The ult isn't overpowered, but widen the Tank ult's area to keep it on par.
- **Catpple Tree, third version (Dec 30, not reviewed):** first version's carved face, brows and twisting bark; second version's low cloud crown and paws, now gnarled roots with thorn claws. No ears on the trunk, no round cheeks, eyes have no pupils so they no longer follow the apples. Tank ult radius 4.2 m to 6.6 m, same damage and targets.
- **Catpple Tree (Dec 30):** Colin on the third version: "He does look mean" (Claude read this as: relax the face, keep the carving). The apples' rolling goes on "just a little bit too long".
- **Catpple Tree face relaxed (Dec 30, not reviewed):** level brows with one slightly raised, heavy carved upper lids, mouth curled at the corners. Apples last about 1.4 s after landing instead of 2.2 s. The meaner face is commit 5f5276b.
- **Catpple Tree (Dec 30, evening):** Colin: "Looking pretty good." Doesn't love the leaves pointing down out of the canopy; space them out through the greenery instead. Face "looks a little bored"; maybe "stoic like the great Deku tree" (mood reference only, not a design to copy).
- **Catpple Tree, stoic face (Dec 30, built, not reviewed):** matching heavy brows tied into one strong nose bridge, deep-set level eyes, straight closed mouth, cheekbones, a chin, level age lines across the forehead. The raised brow and smirk are gone. Leaves are spread evenly over the whole crown, lying on it; none hang off the rim. The bored face is commit c66052f.
- **Catpple Tree (Dec 30, 7 pm):** Colin on the stoic face: "He looks bored I think lol." The fangs look fine; keep them. Four faces offered in `catpple-tree-faces-2026-12-30.jpg`, waiting on his pick: A watchful, B kind, C fierce, D watchful with cat pupils. All open the eyes; the half-closed lids were what read as bored. Build one with `FACE=watch|wise|proud|pupil python tree.py`; the default is still the live (bored) face.
- **Catpple Tree face (Dec 30, 8:40 pm):** Colin on face D (watchful, cat pupils): "D isn't bad". Wants his eyes to look around and watch the apples fall, tracking apples in front of his face, or one at a time.
- **Catpple Tree eyes built (Dec 30, not reviewed):** face D is in the game. He watches one apple at a time: spots it in the leaves, follows it down and along the ground, then finds the next. Claude's additions: the pupils widen when he spots one, and with nothing to watch he looks at the player.
- **Catpple Tree eyes (Dec 30, 8:52 pm):** Colin likes him looking at the player when there's nothing else to watch. Decided, keep it.
- **Psychic is the next class (Dec 30, 9 pm):** Colin wants the kit reworked before it is built; this reopens the three elementals and the orb ultimate. The Psychic should have "more of a niche than just elementals": "basically the allied version of the neural enemies, since they're a big stack of neural nets and brain matter", "a good-guy version of the neural enemy type". Electricity stays, since the floater shoots it too. What the rest looks like is open.
- **Psychic ideas pitched (Dec 30, Claude's, waiting on Colin):** enemies' neural matter takes, the Psychic connects. Synapse (chain lightning leaves zombies wired together and they share damage), Change of Mind (a zombie becomes a friendly puppet for a while), Brain Freeze (the freeze ball, spreads through wires). Ult: Hive Mind (wires the whole horde, one pulse) or Walking Braids (rides their own braids like the Tendril).
- **Psychic kit decided (Dec 30, 9:06 pm):** Colin: "Yes! Makes total sense with the chain head-piece." The niche is connecting: Synapse, Change of Mind, Brain Freeze, and the ultimate is Hive Mind ("A sounds awesome. Would love to see it play out"). Fire is cut. This replaces the three elementals and the orb.
- **The Psychic never holds anything (Dec 30, Colin):** weapons levitate, and they motion with their nubs to work them. Same with the melee: a bent spoon levitated in front of them to swipe with.
- **Psychic, first stage built (Dec 30, late, not reviewed):** the body from the class sheet as one melted skin, creeping on eight lobes of the skirt; every weapon levitates beside them while the right nub points it and the left mimes the handling; the bent spoon floats behind the left shoulder. Claude's choices: 100 health, speed just above the Tank's normal pace, the back view, three red beads orbiting the weapon, glowing smile and body windows, third eye watches the nearest enemy, three idles (bends the spoon, listens to the headphones, melts a little). Spoon: swings alternate sides; pressing V again as it snaps over makes the next hit 1.75x and launches. No abilities yet.
- **Psychic review (Dec 30, 9:50 pm):** Colin loves "how sassy the swinging animation is... So much character": keep the spoon swings. Hands are backwards, fix. Veins should wrap around the body instead of traveling up it. Walking animation "could use some work", maybe "little nubs instead of one big webbed appendage" for feet. Floating weapons: "I think so? We'll see". Synapse is next: "Sure!"
- **Psychic feet (Dec 30, 9:53 pm):** Colin: "Maybe quadruped nubs??" Four nubs instead of a skirt.
- **Psychic, second pass (Dec 30, late, not reviewed):** four stubby nub feet at the corners, trotting on the diagonal, each planted while the body passes over it, hips and chest swinging against each other; standing still, a front nub taps. Veins wind round the body. Thumbs now on the inside.
- **Synapse built (Dec 30, late, Claude's numbers, not reviewed):** F. Leans back with the head beads whirling, then snaps forward; lightning from the third eye hops through up to 8 enemies within 8 m of each other and strings them together head to head on the same green cord and red beads. 7 seconds, 11 second cooldown, light damage on the cast. Any damage to one is shared: half with two linked, less each with more, about 1.6x extra in total. Works on floaters, the Painter and all weapons.
- **Psychic walk (Dec 30, 10:26 pm):** Colin: "Push it more. Let's just see" (the hips).
- **Change of Mind ending (Dec 30, 10:26 pm):** Colin: the turned zombie "should just drop. If it does damage to nearby zombies, it shouldn't be enough to kill though." Built as a plain drop.
- **Change of Mind built (Dec 30, late, Claude's numbers, not reviewed):** G. Plucks a bead off the headphones and flicks it into a zombie's head. It turns bright coral with green eyes and grows the Psychic's headphones, sprout and smile, plus four pink and green braids; the two long ones do the hitting. Fights 14 seconds or until it has taken 20 swipes, 20 second cooldown from the cast, one at a time, ordinary zombies only. Nearby zombies go for it instead of the player. With nothing to fight it follows the player and bops. When time is up it just drops and harms nobody. If it is the last one left it drops early so the round can end.
- **Psychic hips (Dec 30, late, not reviewed):** pushed much further when walking; standing still, the weight sits on one cocked hip and switches sides.
- **Psychic hips (Dec 31):** "Too far lol. Way too far honestly might need to just revert on that." Reverted to the version before the push. Don't exaggerate the walk further.
- **Brain Freeze (Dec 31):** frozen zombies "should be able to thaw over time but should also be able to get shattered if you hit them soon enough".
- **Brain Freeze built (Dec 31, Claude's numbers, not reviewed):** B. Hold to send a frozen brain floating out, steer it with the crosshair, let go to burst it (4.4 m). Zombies stop in the exact pose they were in with ice and icicles round their heads. Solid for 3.2 seconds: about one good hit (20 damage) shatters them into their real breakdown chunks. Then 1.4 seconds of shaking and dripping, when they no longer shatter, then they walk on at half speed for 2 seconds. Freezing anyone on a Synapse wire freezes the whole wire. Floaters freeze and shatter; the Painter only slows. 16 second cooldown.
- **Psychic balance note (Dec 31):** in six bot runs, three died to floater bolts in rounds 7 to 8 and one to the Painter in round 14; two lasted 30 minutes. Brain Freeze is not the cause. 100 health may be too little; waiting on Colin.
- **Psychic (Dec 31, 10:32 am):** takes less damage from floater lightning ("makes sense"); health stays 100. One swing shattering the whole frozen group "might be too much considering all you have to do is press a button after a cooldown", though it "looks super satisfying": limit it, keep the look. Hive Mind: "let's go for it".
- **Hive Mind built (Dec 31, Claude's numbers, not reviewed):** Z when charged. The Psychic goes down on all fours and roots into the street; braids race out to everyone within 17 m (up to 26), wind round them and hoist them up limp. Arms wide, chin up, the third eye opens, then one pulse runs down every braid and all of them drop. 3.25 seconds, no moving, cannot be hurt during it. Charges 2.5% per kill plus a little from being hurt, the same as the Catpple Tree. The Painter is held and takes a big hit but can survive.
- **Shatter limit (Dec 31):** solid ice absorbs hits. One blow shatters at most three; the rest crack, lose their icicles and break on the next hit. Nine frozen zombies take three spoon swings. Floater lightning does 35% to the Psychic (14 to 5 a bolt).
- **Psychic kit complete, first pass (Dec 31).** Four bot runs with everything: nobody died, three reached the credits.
- **Hive Mind length (Dec 31, 10:53 am):** three seconds, "I think that's good".
- **Engineer (Dec 31, 10:53 am):** the kit as written "is still good with me": wrench, sentry, ammo dispenser, oil slick, Overclock. He must skate, never walk, "so the oil slick makes sense when he turns on his thrusters to go faster for a second".
- **Engineer, first pass built (Dec 31):** body from the class sheet, skating, wrench (V) and oil slick (B). Claude's picks, not yet reviewed by Colin: oil slick on B; one-second boost of about 14 m; slick lasts 7.5 s, breaks into puddles as it dries, then a 9 s refill; every ordinary zombie that steps on it falls once and gets a short grace before it can fall again; the oil is black with rainbow bands; he keeps rolling briefly when you let go; 150 health; wrench is an overhead bonk then a backhand; heel nozzles; idles (pirouette, goggle wipe, sunbathing the panels). Still to build: sentry (F), ammo dispenser (G), Overclock (Z). The Dec 18 sentry sketch file is named in these docs but is not in the repo.
- **Engineer review (Colin, Dec 31, 1:26 pm):** the way he rolls on when you let go "looks good". Free hand given to redesign him to be more visually appealing. The solar panels are meant to be a half-cone standing around his head, "like an ornamental neck thing" (a Medici collar). Colin re-sent the Dec 18 sentry sketch; it is now `docs/sentry-sketch-2026-12-18.jpg`.
- **Engineer redesign and sentry built (Dec 31):** Claude's picks, not yet reviewed by Colin. Look: seven-panel fan collar with red beads that flares and ripples, bigger glowing goggles with solid pupils and shutter eyelids, sharper tapered body, white rolled rims borrowed from the sentry sketch, teal accents, toe-capped skates with rocket bells. Sentry (F): tossed folded and springs up in about a second; one at a time; F again moves it with its health kept (8 s wait); 22 s wait if destroyed; never expires; zombies nearer to it than to him attack it; a wrench hit mends 22 percent or speeds up unfolding. Still to build: ammo dispenser (G), Overclock (Z), solar energy upgrades.
- **Engineer face (Colin, Dec 31, 2:55 pm):** redesign is "looking good", but he prefers "the face on the original version". The first face (head shape, goggles, hollow ring pupils) is back on the redesigned body. The collar must never touch his head; its panels now lean out of the way.
- **Ammo dispenser sketch (Colin, Dec 31):** `docs/dispenser-sketch.jpg`. "The top part of it is some of elixir that is being turned into healing fumes while powering the ammo generator down below." He is unsure about it: "Feel free to play with it".
- **Ammo dispenser built (Dec 31):** Claude's picks, not yet reviewed by Colin. On G. It gives ammo only, following the Dec 18 decision that the Tank keeps healing; the fumes do not heal and the plus signs became stars. Whether the fumes should heal is open. Stand within 3.4 m to be fed the weapon in hand, 9 percent of its reserve at a time; the elixir level is the stock, about enough for one full refill, and takes about 30 s to come back. It ignores the endless slingshot and the colour-powered weapons. One at a time, movable, zombies attack it, the wrench mends it. In bot games the sentry made about 55 to 60 percent of the kills.
- **Engineer notes (Colin, Dec 31, 5:33 pm):** the slingshot hold was "super awkward", "at an angle", and his other hand was "bent really weirdly". Fixed: slingshot held upright, band hangs slack and is drawn by the free hand, wrists follow the forearm on every weapon.
- **Dispenser fumes heal (Colin, Dec 31, 5:33 pm):** healing fumes "was the idea". This changes the Dec 18 "ammo only" rule: the dispenser now also heals, kept small so the Tank stays the healer (3 health a second in the ring, Claude's number). The fumes "look like tendrils more than fumes"; he suggested a gradient so they dissipate with height, which is how they now work.
- **Sentry tuned down (Colin, Dec 31, 5:33 pm):** guessed "a little overpowered", not yet playtested. Damage per second cut about 44 percent and range 15 to 13 m. Bot games: 35 to 41 percent of the kills, was 55 to 60.
- **Overclock (Colin, Dec 31, 6:16 pm):** it reaches both buildings "wherever they are". Look approved: collar snaps open like a dish, goggle rings spin, a beam jumps from his antenna to each building's, "like his bodily components are going into overdrive".
- **Overclock built (Dec 31), which completes the Engineer's kit:** Claude's numbers, not yet reviewed by Colin. Z, charged by kills (50, his or the sentry's). Half a second of clamping down, then 9 s: sentry fires twice as fast, hits 50 percent harder and sees 5 m farther; dispenser feeds and refills 2.5 times as fast, heals twice as much and reaches 5.4 m; both are mended 30 percent when it starts. Needs at least one building out. The dispenser has an antenna now. Bot games: all four finished, sentry 39 to 45 percent of the kills.
- **Engineer's arms (Colin, Dec 31, 6:16 pm):** reported the slingshot arm clipping through his chest. His arms now bend round his torso in every pose, and his hands cannot end up inside it.
- **Playtest notes (Colin, Dec 31, 8:32 and 8:35 pm):** Overclock should also make the Engineer skate faster ("is a yes i think"). The Psychic's model needs smoothing ("jaggies and stretch marks"). The Engineer held The Ovum and the toasters wrong, and one toaster floated while he skated. Also: a green "tower" in the spawn room, prompts stacking on top of each other ("distracting"), the gate between town and graveyard not lifting, and graveyard ground the player walks through.
- **Playtest fixes (Dec 31, not yet reviewed by Colin):** Overclock skates 30 percent faster (Claude's number). The Psychic has smooth soft shading instead of the hard painted shadow shapes the other characters still have. Each hand holds its own toaster, on every class but the Psychic; the left one is put away while that hand swings something. The Ovum rests upright on the Engineer's fist, out to the side. The green tower was a healing plus sign stuck at full size. Only one prompt shows in a spot at a time; at a lamp the pour prompt wins over the egg's. The graveyard gate did lift, but an old backdrop wall stood behind it; the wall is gone. Dirt mounds are now solid ground, and grave plots and lawns follow the slope.
- **Same finish for everyone (Colin, Dec 31, 9:15 pm):** the Tank, cat and Engineer should have "the same finished look" as the smoothed Psychic. Built: soft continuous shading on all three, hard painted shadow patches gone, drawn lines (brows, stitching, spiral, solar grid) kept crisp. The Engineer keeps his hard metal edges. His sentry and dispenser got it too (Claude's call). Weapons, zombies and the Catpple Tree still have the painted shadows; not decided.
- **Overclock skating speed (Colin, Dec 31, 9:15 pm):** 30 percent faster "should be plenty". Settled.
- **Weapons and enemies get the smooth finish (Colin, Dec 31, 10:46 pm):** "Yes please do the weapons! Enemies too, I'm curious how they will look." Built for every weapon and all five enemies (zombie, puppet, floater, Dragger, Painter). Enemies now have their own soft light, kept bright so they pop against the gray town (Claude's call). Break-apart is unchanged. Enemy look not yet reviewed.
- **Gumball AR hold (Colin, Dec 31, 10:46 pm):** it was "being held strangely by the psychic and the engineer". It now rides upright, globe on top; Claude gave the Tank and cat the same hold.
- **HUD sketch (Colin, Dec 31, 10:46 pm):** `docs/hud-sketch-2026-12-31.png`. "I want it to be really simple and not give the player too much to have to keep up with." He is still thinking it through. First pass is in the game using his ink: cloud, bug with the count and a dot per zombie, portrait with four reflex slots, four-cell health and hanging color tube, and the chain (F, G, B, then Z). Not in the sketch, so Claude's calls: portraits are snapshots of the class models; a small ammo count bottom right only for weapons that run out; weapon name shows for two seconds after a switch; key letters under the chain. Taken off the screen: health and color numbers, the price gauge, dash cooldown, overcharge (Q) button. Town progress appears only when it changes.
- **Enemy shading (Colin, Jan 1, 10:25 am):** "I actually think the enemies looked better with the old shading. Maybe it's best that the playable characters pop with that shading style compared to the enemies." Settled: heroes, their gear and weapons are smooth; enemies keep the flat painted shading.
- **Ability keys (Colin, Jan 1, 10:25 am):** 1, 2, 3 for the abilities and Q for the ultimate (previously F, G, B and Z).
- **Overcharge removed (Colin, Jan 1, 10:25 am):** the old power-up every class had on Q is gone. Overclocking belongs to the Engineer's ultimate only.
- **Ammo (Colin, Jan 1, 10:25 am):** stays bottom right. He will draw a set of numbers to use as the font.
- **Swap gun on F (Claude's call, Jan 1):** 1, 2, 3 used to pick between the three carried guns; F now steps to the next one, and the wheel still works.
- **Use is F, guns swap on the scroll wheel (Colin, Jan 1, 11:26 am):** replaces E for use and Claude's F for swapping. Every on-screen prompt now says F. E does nothing.
- **Number font (Colin, Jan 1, 11:26 am):** his drawn 0 to 9, `docs/hud-numbers-2027-01-01.png`. Used for the round, zombies left, ammo and the 1 2 3 under the chain. In the cloud they are thickened to match his sketched 9; over the game they get a white fill and ink edge like his LEFT lettering (both Claude's calls).
- **Font update (Colin, Jan 1, 11:45 am):** new sheet with a straighter 1 and a Q (the Q sits under the ultimate). He will write out the alphabet next; all caps (Claude's answer to his question).

## 2027-01-01 12:46 — Colin's alphabet is the game's typeface

- Colin drew A–Z (caps only) plus `% / - + . , : ' & [ ]` (`docs/hud-alphabet-2027-01-01.png`). With his number sheet it is now a real typeface, JamHand, used for gun names, prompts, pop-up messages, round banners, the mystery box and the game-over screen (`docs/hud-font.jpg`).
- Claude's calls, to check: strokes thickened slightly so letters and numbers match; black edge, with a thin white rim on large text.
- Not drawn yet: `!`, `?`, `( )`. These fall back to another font.
- Left in other fonts on purpose: the soft italic "Lights Out" line and the signs in the town.

## 2027-01-01 13:12 — `!` and `?`; town signs later

- Colin added `!` and `?` to the alphabet sheet; both are in JamHand. Claude lowered the dots slightly so the thickened strokes don't close the gap.
- Colin: the signs around the town could use their own art pass later, probably in other fonts. Don't put JamHand on them.
- Still open: whether the italic "Lights Out" line should use JamHand.

## 2027-01-01 13:32 — less text, and a new mystery box sketch

- Colin: keep the Lights Out line as the soft italic.
- Colin: "Less is more. Just make sure the text that is there makes the interaction clear." Prompts are now `[F]  ACTION  PRICE`, with a second line only when the name doesn't say what you get.
- Colin is designing a new mystery box (`docs/mystery-box-sketch-2027-01-01.png`): a riveted metal box with a dreamy cloud covering the top. When bought, the cloud lifts off and reveals a rainbow, which is the backdrop for the weapon preview while it cycles. Still in design; he asked for critique first. Don't build it yet.

### 13:46 — mystery box, answers

- The cloud is a mini representation of the subject's entire consciousness, so it can be a bit of a trickster: his mind is already playing tricks on him.
- Rainbow in duller colors so the weapon stands out in front of it; white outline on the weapon.
- Open: whether the metal box below is too generic (Colin asked for changes).
- Claude's proposal, not decided: turn the box into an old console TV (the plate becomes the screen, with dials and a speaker), because Colin's first house memory is sitting around a television, and the rainbow bands read like a TV test card. `docs/mystery-box-tv-idea.png` is drawn over Colin's sketch.

### 13:50 — the mystery box is an old console TV

- Colin: "I love the TV idea. Let's roll with it." Decided.
- Color not decided. Claude's options are in `docs/mystery-box-colors.png`: A seafoam enamel with cream and brass (Claude's pick), B walnut, C gunmetal.

### 13:57 — mystery box: gray that floods with color, and a beam

- Colin likes the box sitting gray until it's bought, then flooding with color. Claude took that as the seafoam scheme; not confirmed in words.
- Colin: a rainbow beam comes down from the sky to help players find the box, like COD Zombies.
- Colin asked Claude to rough out the closed view: `docs/mystery-box-closed-rough.png` (asleep, paid, open), made from his own cloud and box. Claude's additions, not reviewed: the sleeping and startled faces, rainbow leaking under the cloud, color flooding from the top down.
- Open: whether the box moves around the map, COD-style. It has one fixed spot now.

### 14:24 — the mystery box moves, and its faces

- Colin: the box should move around the map. The cloud lets out a big yawn, winks, grabs the box and floats off into the sky.
- Colin redrew the asleep and paid faces (`docs/mystery-box-faces-2027-01-01.png`); the open face is his original. All three are in the game as drawn.
- Built the same day (`docs/mystery-box-in-game.jpg`). Claude's choices, not reviewed: he leaves after 3 to 6 buys and never takes your color or your gun with him; nine landing spots (four in the cul-de-sac, two on the strip, one in the graveyard, two at the carnival), only in areas that are open and within 75 m; the box turns to face whoever buys; "NO SIGNAL" on the TV when you can't afford it, "!" when your gun is ready; real gun models shown with a white outline; the yawn, wink and blink faces; a few new sounds; the prompt is now one line.

### 15:02 — where the box lands

- Colin: 3 to 6 buys before he leaves "seems right to me."
- Colin: box locations should be places where you can only really walk up to him face to face.
- Now ten spots, each with his back to a wall and open ground in front (`docs/mystery-box-spots.jpg`): four in the cul-de-sac, two on the strip, two in the graveyard (one at THE SUBJECT headstone), two at the big top. Replaces the nine open spots. Claude's choices: the exact spots; he turns only slightly toward the buyer now; he goes up to 95 m from the player.

### 15:04 — circus tent redesign

- Colin's sketch: `docs/circus-tent-sketch-2027-01-01.png`. The middle inflates like a hot air balloon, and the flame gets bigger and brighter as the lamp on the ground is filled. The very top flaps around in the wind. The whole upper part should feel almost low gravity, held up by hot air.
- Built the same day (`docs/circus-tent.jpg`), not yet reviewed. It replaces the old big top: about 40 m tall with the sketch's proportions, same spot, same two doors, upgrade fountain still inside. Claude's choices to check: empty, it slumps gray with a tiny pilot flame; color climbs from the ground up as the lamp fills; it only fully inflates, and the stars only come out, when the lamp is full; the burner coughs now and then and the whole top breathes with it; the BIG TOP sign is gone because the sketch has none; a matching back door; the bleachers turn red and cream.

### 15:36 — tent notes

- Colin: wants to see a more deflated empty version.
- Colin: the half-filled stage looked bizarre, as if the flame through the fabric was superimposed. The bulb should look more deflated at that stage and puff up as the fire returns.
- Colin: the stars around the tip lose their outlines.
- Colin on the filled tent being seen glowing from the cul-de-sac: "Maybe! I don't see why not."

### 15:40 — seating in the tent

- Colin: remodel the stadium seating to fit the new floor, leave an opening so the player can walk to the upgrade fountain, and make sure it has collision.
- Built (`docs/circus-tent.jpg`, `docs/tent-seating.jpg`), not yet reviewed. Empty: the bulb is a limp sack and the head hangs over the side of the crown. Color climbs the skirt first, then the bulb; only then does the fire return, the windows open and the bulb fill from the bottom up while the head lifts. Stars have no outline. A fully lit tent can be seen from the cul-de-sac; the Lights Out haze mutes it. Seating: two curved banks of four rows, solid, with an aisle over 4 m wide from door to door. Claude's choices: red and pink steps, cream benches, yellow trim and rail, blue ends.

### 16:03 — climbable seats, carnival pass

- Colin: players should be able to run up the tent seats, and zombies need to be able to follow.
- Colin: Claude takes a pass at the plain boxes around the carnival; he'll comment or sketch over it after.
- Built the same day (`docs/carnival-pass.jpg`): Claude's first pass, for Colin to comment on or draw over. None of it is approved yet. Seats: the rows are real ground, so players and zombies both run up; the four ends are low walls you can vault. Carnival, in the big top's language (striped cloth, jagged yellow trim, balls with curly tails, candy-stripe poles): cup booth with prizes, barred wagon on sunburst wheels, fireworks stand with a giant rocket on the roof, Ferris wheel with little balloon cars, pennants and lamp poles, circus drums instead of crates, smaller tents and a roller coaster on the horizon instead of boxes. Everything sits gray and sagging until lit. The coaster starts running once about half the carnival is restored; its front car has a worried face. Interaction markers show what you get instead of a cube.

### 18:36 — knock down booth, Ferris wheel

- Colin had already drawn the knock down booth (`docs/knock-down-booth-sketch-2027-01-01.png`, left side; the right side is his reference and must not be copied). Stretch it to the current longer proportions; he likes it longer.
- Ferris wheel: "Maybe it could be its own little mini game somehow. Otherwise I'm not sure what the utility of it would be." Undecided.
- Built from his sketch at 7 m wide. His own "KNOCK DOWN!!" lettering is cut out of the drawing and used as the sign. Claude's choices, not yet confirmed by Colin: five cup stacks instead of three; the cup game now uses the stacks on the shelf (they slide side to side, cups scatter when hit); the sign hangs crooked while drained and swings level when lit; arch bulbs chase; bears sit a little higher up the post than the counter so they don't cover the first stack.

### 18:52 — bears and rope, Ferris wheel game

- Colin: "The stand looks nice." He asked for another look at the teddy bears: the rope should look properly tied around them, with visible tension from how tight it is.
- Rebuilt from his sketch (`docs/tied-up-bears.jpg`), not yet reviewed: bears sit round the post, three strands go under the front bear's arms and round the post, pinched together by a lashing and knot; a high strand crosses down over the right bear. The plush dents under the rope and bulges beside it.
- Ferris wheel: he leans toward the shooting gallery ("I kind of like option 1"), as "a neat way to revisit the map that has at this point been totally unlocked". Open question from him: what the prizes are, since color is probably the obvious one but is already spent to play. (The ride is free in the current build.)

### 19:23 — Ferris wheel game decided

- Colin: "1 & 2 are cool. I love the plush idea. Perfectly earthbound referenced with the teddy bear. It should probably cost a little color for balance sake."
- Decided: shooting gallery from the wheel. Each target sits on a building and hitting it sets off what that building does, free. A perfect run wins a teddy bear that rides on your back and takes one lethal hit. The ride costs a little color.
- Built the same evening (`docs/ferris-wheel-gallery.jpg`, `docs/bear-on-your-back.jpg`), not yet reviewed. Claude's choices: the ride costs 150 color, lasts 30 seconds, 60 second cooldown. Six targets use the star roundel from his ball crate: fireworks stand (10 rockets), fountain (full ammo), pizzeria (pizza drop on up to 6 enemies), church (bell pins everyone 5 seconds), hospital (full health), circus tent (hot air blows enemies back about 7 m). Each target stays up 7.5 seconds. Targets only appear on restored buildings. Any gun can hit them at any range.
- The bear: won by hitting all six, one per round, one at a time. It smiles now and is strapped to your back with a scrap of the rope, facing out behind you. On a killing hit it flies off shedding stuffing and you stay up at 40% health, with 2 seconds of safety and nearby enemies knocked back.

### 20:25 — wheel price, filler buildings

- Ferris wheel ride stays at 150 color ("I suppose so").
- Colin approved giving the dark filler buildings lit windows and color once the town is restored ("Sure!").
- On the bears: "The plushies on their backs are so cute."
- Built (`docs/town-blocks.jpg`), not yet reviewed: the 13 gray boxes are now painted blocks with cornices, shopfronts, striped awnings, water tanks and chimneys. They stay gray with dark windows while drained. Blocks come on a few at a time as the drug store, pizzeria, hospital and apartments are restored; all are lit once the four are done. Some rooms stay dark, and now and then one switches. Same footprints and collision as before. Colors and details are Claude's.
- Noted for later: the four landmark buildings in town now look plainer than the blocks around them.

### 20:37 — town landmarks

- Colin: the four town landmarks "need special attention for sure, more than the others. Pizzeria could be first." He asked for its layout, or a diagram of a remodel he can sketch over.
- Sent four sheets (`docs/pizzeria/`): current layout, remodel floor plan, front and side, street view. All of the remodel is Claude's proposal for Colin to sketch over; nothing is decided and nothing is built. Ideas in it: the front door is a brick oven mouth with crust fangs, puffy crust roof edge with melted cheese, oven dome and crooked chimney, a slice sign, a blank board for Colin's lettering, the Creep Dish sitting in a big central oven, counter pulled off the wall so you can run around it, and a take-out window to vault through. Open questions: booths or tables, a memory inside, someone behind the counter.

## 2027-01-02

### 10:52 — pizzeria sketch-over: MONSTER PIES

- Colin drew over the street view (`docs/pizzeria/monster-pies-sketch-2027-01-02.png`). Name on the board in his lettering: MONSTER PIES. Cheese droopier and stringier. Crust more connected, "rather than being a lot of sphere primitives". Slice sign turned sideways like a flag, crust against the pole. Cheese runs down the keystone.
- He added half pepperonis on the front crust as evil eyes, and left the final judgement on them to Claude. Claude's call: keep them, they make the building a face with the fanged door as its mouth.
- The free left wall: "could be a cool place for animated graffiti of some kind I'm thinking". Not a memory for now ("Not sure").
- Behind the counter: "Maybe the ghost of somebody. Uninteractable probably."
- Built (`docs/pizzeria/monster-pies.jpg`), not yet reviewed. Colors are Claude's: tomato-red sauce walls with brick patches, golden crust, yellow cheese, basil and cream awnings, checkered floor. The eyes glow and squint now and then. The ghost is a see-through cook with a hat and mustache who tosses dough behind the counter; he can't be used, and thins out if you crowd him. The graffiti is a placeholder (a horned monster eating slices) until Colin draws his; it only moves once the building is restored. Floor plan follows sheet 2, including the take-out window and laps around the counter.
