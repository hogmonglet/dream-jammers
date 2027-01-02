# Handoff: where the project stands

Written Dec 29, 2026, so a new chat or project can pick this up cold. Read this, then `concept.md` (all decisions, newest at the bottom) and `class-kits.md`.

## What exists
- **The game:** `prototype/dream-jammers.html`. One self-contained three.js file. Cul-de-sac, INKCO, graveyard, carnival, octopus boss, credits.
- **Model viewer:** `prototype/viewer/index.html`, old shapes next to new models.
- **HUD test:** `prototype/hud-test/index.html`. Top corners and bottom left are done from Colin's sketches. Superseded Dec 31: the HUD is in the game (see the end of this file).
- **Blender file:** `art/dream-jammers-models.blend`, every remodeled enemy and weapon plus the Tank.
- **Playable class:** the Tank replaces the gray mannequin. His look, his melee (the Bubble Slap, `blslgame.js`), health pack toss (`blhpgame.js`), bait toss (`blbtgame.js`), bubble dome (`bldmgame.js`), defibrillator ultimate (`blultgame.js`) and body animation and idles (`blanim.js`) are in. His kit is complete except the Bubble Slap upgrade.
- **Second class:** the Warrior cat (`cat.py`, `blct.js`, `ct.json`); `blclass.js` swaps classes with `setClass('tank'|'cat')`, key I. His body, speed, health, training sword and idles (`blcatgame.js`) and dash-slash (`blcatdash.js`, key F) are in. Roaring Meow (`blcatmeow.js`, key G) is in. Seed spit (key B) and Catpple Tree (key Z, hold and release) are in `blcattree.js`; the tree is sculpted by `tree.py` into `tr.json`, and `tview.cjs` renders it alone. `blshow.js` holds the weapon-in-view poses and aim camera; `HPS` in `game.py` holds zombie health scaling.

## Live artifacts (Colin's Claude account)
- Game: https://claude.ai/artifact/EBW646qKcxMWX9qzKbZhYN
- Viewer: https://claude.ai/artifact/7UFM5xfq1dyWNQHLU3qJui
- HUD test: https://claude.ai/artifact/XqefAX8zTnSBrq4gC7Sdj4

## How a model gets made
1. A Python script in `art/blender-source/` sculpts it from distance fields and writes a JSON mesh with painted light and shadow (`bow.py`, `fire.py`, `tank.py` are the newest examples). It needs the `bpy` package.
2. A `bl*.js` file turns the JSON into a three.js object with a `tick()` for its animation.
3. `game.py` patches everything onto `base-build.html.gz` (unzip it first) and writes the finished game. Each patch must match exactly once.
4. `exp.py` collects the models into the `.blend`. It reads `.pkl` files the sculpt scripts produce; those are too big for the repo, so re-run the scripts first.

Paths inside the scripts are `/home/claude/bl` and `/home/claude/branch`. Recreate those folders or change the paths.

## How it gets tested
Colin works from his phone and does not playtest, so everything is checked headlessly with the files in `art/tests/`: a syntax check, one check per weapon, playtest bots, and scripts that take pictures and clips. Send him pictures and clips.

## Working rules
- His sketches are the visual authority. Flag anything invented.
- Fewer, thicker shapes. He rejected the first Root Bow as too busy and wireframe-like.
- Enemy breakdown stays intact on every remodel, and chunks are organic.
- Already-decided enemy tuning must not regress. "Pressure, not punishment."
- Lore text needs his own words.

## Open threads
- Root Bow: "looking better", may want more touch-up. "Root Canal" is a placeholder upgrade name.
- Tank: second pass after Colin's notes on the zipper, bullet holes and proportions. His back is invented; the sheet only shows the front.
- HUD: Colin's review of the in-game pass; ammo corner and the larger digits are stand-ins until he draws them.
- Tank kit: Bubble Slap upgrade.

Low gravity round: `bllowg.js` (`LG`), test `art/tests/lgt.js`. `LG.first` and `LG.every` set which rounds.

Lights Out round: `blhaze.js` (`LO`), test `art/tests/lot.js`. It runs last before the render and overrides fog, light and sky brightness while it is on.

Going back to the color: `blhome.js` (`HOME`: house stems `HMV`, carried light), test `art/tests/hmt.js`. `art/tests/haudio.cjs tour|solo|walk` renders the real game music to a file. Open: a memory for each house, in Colin's words.

TV house memory: `blmem.js` (`MEM`), test `art/tests/tvt.js`; `haudio.cjs tv` renders its sound. Open: a real laughing recording, and memories for the other houses.

Real houses: `blhouse.js`. `bhSpec(i)` turns a house on (only 0, the split-level, so far); `bhBuild` makes it; `D.ops` lists its exits as paths (time, forward, hip height, lean); `bhAnim` plays them; `bhLawn` is the feathered yard; `bhWagon` the car. Test `art/tests/bht.js`. Next: the other six houses (ranch roof angular), then INKCO on its hill. Watch draw calls: this one house cost about 60.

Crawling: `blcrawl.js`. `crPose` solves arms and legs to points planted in the world, on top of the normal zombie pose; `crDoor` does the steps (`CRF` = footfalls); `crLegless` is the crawl for zombies with no legs. Test `art/tests/crj.js` (checks for pops between poses and sliding hands).

Upgrade fountain: `blfount.js` (`ftBuild`, `ftUpdate`), replaces `psiBuild`. Test `art/tests/ftt.js` runs every weapon through it.

The other six houses and cars: `blhouses.js`. `bhSpec` = lots, solid parts, cars; `bhSix` = the houses; `bhCar`; `bhMixMesh`/`bhPack` fold all plain parts of a house into one draw that slides from drained to colored (7 houses now cost fewer draws than 1 did). New exits in `bhCrawl`: `sill` (climb out and drop, optional `roof` to slide down) and `hatch`. Test `art/tests/bhx.js` runs all 15 exits. The game's render target now has 24-bit depth.

Neuron tendril: `tendril2.py` (mesh, writes `t2.json`), `blt2.js` (rig; `rigTube` takes a twist, `cord`/`pal` make the braid), `bllash2.js` (grab). The older bark version is `tendril.py`/`blt.js`/`bllash.js`. Test `art/tests/tdt.js`.

Painter animation: `blpaint.js`. `paintAnim` sets a target per joint for each state and springs do the rest; `kick(joint, speed)` is a jolt; `stance` is where the feet want to be, and they step there. `paHit` is his flinch, `paFall` a walking footfall. It only moves the body: state timings stay in `updatePainter`. Test `art/tests/pat.js`.

INKCO hill: `blinkco.js`. `ikH(x,z)` is the hill height (used by `tH`), `ikRoad` the road's points, `ikRegs` the walkable strips along it, `ikPlant` the factory's roof and stacks. Everything INKCO moved by `IZ` (-32) and up by `INKCO.y` (10). Test `art/tests/ink.js` walks the player from the street to a station and shuts it down.

Window exits: `art/tests/clip.js` checks every triangle of a zombie that crosses a wall against the window opening. `art/tests/spb.js` lists yard objects in the way of an exit. `art/tests/nan.js` sends a tendril out of every exit (they used to vanish at front doors and leave the round stuck).

Painter's can hand: `painter_hand.py` writes `p2.json`; `blp2.js` puts the can in it.

Taken zombie and crawler: `neuro.py` writes `n.json`; `blneuro.js` has `buildPuppet`, `buildDragger`, `draggerRig` (settings in `DRG`), `makeDragger`. The puppet's braids are the `PU` branches and `stilt` in `blt2.js`. Test `art/tests/neut.js`.

Ground height: INKCO is 10 m up, so world effects must use `tH(x,z)`, never a fixed height. The last block of `game.py` ("nothing may assume the ground is at height 0") rewrites the old fixed heights; `hbAt(zo)` is an enemy's hit centre. Test `art/tests/hillgun.js` fires every gun on the street, the hill and inside.

Sky color: `vivid()` in the sky shader, patched in `game.py` ("the sky comes back to life"). `SKY.v` is how far along it is, `SKY.force` pins it for testing, and the settings panel has a slider. Test `art/tests/skt.js`.

Tendril and Dragger motion (Dec 30): in `blt2.js`, `stilt` draws where a braid wants to be and `whip` makes every point follow on its own spring; `dangle` swings the zombie's own limbs. `rig.sever` turns a shot-off part into loose rope (`d.rag` on the debris piece). In `blneuro.js`, `jawRide` keeps the Dragger's jaw on the road. Tests: `art/tests/sev.js` (every part shot off), `art/tests/jaw.js` (lowest point of the jaw).

Tendril walk, second pass (Dec 30): replaces the springy version above. `gait` times the six braids in pairs, `stilt` draws reach / hang / stab, `follow` chases without overshoot. Shot-off arms and legs on every zombie use `limbRag` in `bllimb.js`. Dragger's arm is held out by `DRG.side` and `clear`. Tests: `art/tests/arm.js` (arm through body), `lvl.js` (how level he rides), `limbs.js` (limbs through the road).

Tendril feet and sway (Dec 30): `clawMesh`/`claw`/`clawLimp` in `blt2.js` are the toes; `SW`, `s1`, `s2` in the puppet pose are the limp sway (one sway per walk cycle). Tests: `toe.js` (toes never stretch, even when the enemy is moved), `eye.js` (Dragger weak point).

Tendril roots (Dec 30): `claw` in `blt2.js` now draws three long roots with a side rootlet each; `seedRoots` gives every root its own length and curl, `f.gl` is how far it has crept out. Dragger's folds are carved in `neuro.py` (`g3`, `cw`, `jw`); rerun it to rebuild `n.json`.

Camera on hills (Dec 30): the camera and the gun's aim point now follow the ground under the player (`tH`), so INKCO is no longer seen from shin height. Test: `art/tests/camh.js`; the cat's new abilities: `art/tests/cattest.js`.

Catpple Tree eyes (Dec 30): `trEyes` builds the two slit pupils, `trGaze` picks one apple and follows it (`GZ`). Test: `gz.js`. Faces are presets in `FACES` in `tree.py` (`FACE=watch` is live).

Catpple Tree physics (Dec 30): `appleRoll` in `blcattree.js` (bounce, slope, trunk, walls, other apples, player). `trField`/`trOut` keep things out of the trunk, `trLeaves`/`trUnder` give the hang height. Tests: `apl.js` (clipping and roll distance), `stk.js` (zombies walk round it), `pk.js` (cost per apple).

The Psychic (Dec 30): `psy.py` sculpts `ps.json` (`pview.cjs` renders it alone). `blpsy1.js` is the body: one SkinnedMesh weighted in code onto the shared rig, plus four nub feet (`H.toe`, gait in `PSGAIT`), head-piece springs and the spoon's spine. `blpsy2.js` is play: `psHold`/`psGrip`/`psLeft` levitate the weapon (`PSW`), `PSP` is the spoon, `psyAnim` the poses and idles. `setClass('psy')`, key I cycles. Test `art/tests/pst.js`. If the page won't start, `boot.cjs <file>` prints the real error. `psWrist` keeps the thumbs inside and spreads the twist along the arm. Synapse is `blpsy3.js` (`SYN`): it compares each linked enemy's health frame to frame, so any damage source is shared. Tests `syt.js`, `ftk.js` (feet do not slide). Change of Mind is `blpsy4.js` (`MND`): the turned zombie leaves `ZS` and runs on `mndLive`, then goes back into `ZS` to die in `mndEnd`; `mndFor` makes others chase it (hooked into `baitFor`). Test `mdt.js`. Brain Freeze is `blpsy5.js` (`BFZ`): `bfStep` replaces a frozen zombie's thinking and restores its saved pose, `bfShatter` uses the zombie's own `shatter`. Floaters and the Painter hide their health, so `dmgTap` counts what is dealt to them. Test `bft.js`. Hive Mind is `blpsy6.js` (`HVM`): `hvStep` hangs a held zombie, `hvAt` is the path of a braid, `hvPulse` ends it. Test `hvt.js`. The kit is complete.

The Engineer (Dec 31): `eng.py` sculpts `en.json` (`pve.cjs` renders it alone). `bleng1.js` is the body: rigid shells on the shared rig, with arms, legs, neck, waist and antenna as live hoses (`enHose`) redrawn each frame. `bleng2.js` is skating (`EK`, `enStroke`, `enFoot`; one turn of `CHA.ph` is a push with each foot), the wrench (`ENW`) and idles. `bleng3.js` is the oil slick (`OSL`): `oilTry` starts the thrusters, `oilLay` drops points, `slipStep` replaces a fallen zombie's thinking. `setClass('eng')`. Tests `egt.js`, `egw.js`. Overclock is `blovc.js` (`OVC`, `ovcTry`, `ovcUpdate`; `EGH.od` drives the overdrive look). Test `oct.js`. The collar is one sculpted gore hung seven times (`H.fan`); each panel clears the head sample points `H.HP` (test `colt.js`). The sentry is `sen.py` -> `se.json` and `blsen.js` (`SEN`): `senTry` places it, `senPose` draws it, `senFor`/`senBit` hook into `baitFor`/`baitBite`, `senWrench` mends it. Test `sent.js`. The dispenser is `dispenser.py` (never name it `dis.py`, it hides a Python module) -> `di.json` and `bldis.js` (`DIS`): `disTry`, `disPose`, `disFume`, `disNeed` (which weapons it feeds). Test `dist.js`; `bot8.js` also reports what the buildings did. The slingshot band is bent per vertex by `slgUpdate` in `blshow.js` (`SLG.d`: 0 slack, 1 drawn); the Engineer's wrists are separate cuffs placed in `H.tick` and `enHand` turns his free hand.

Arms: `H.tor` in `bleng1.js` is his torso as planes; `route` bends each arm hose round it and `enOut` in `bleng2.js` keeps hand targets outside it. `armt.js` measures the gap for every weapon and pose.

Function names: everything shares one scope, so a second `function x()` silently replaces the first and the syntax check does not notice. Search for a name before using it (`ocTry`/`ocUpdate` belong to the older overcharge power-up; `fwUpdate` is the bonus-round fireworks, the Short Fuse uses `fwkUpdate`).

Smooth shells (Dec 31): `psy.py` ends with `wsmooth.py` instead of `wtail.py`. It writes an indexed mesh with normals taken from the sculpt and light/shade as a soft per-vertex blend, read by `psMesh` in `blpsy1.js`. Use it for any character that should lose the cut shadow shapes. Toasters: `ttLH/ttAim/ttHold` in `blshow.js` put the left one in the left hand after the arms are solved. Prompts: text centred on screen goes through `say(owner, fn)` and `TXO`; the first owner to draw in a spot keeps it that frame. Graveyard height is `GRV.g` (terrain plus mounds in `GRV.b`); use `GRV.skin` to lay anything flat on it. Healing plus signs update in `hpxUpdate` for every class.

All four classes plus the sentry and dispenser now build through `wsmooth.py` (`tank.py`, `cat.py`, `eng.py`, `sen.py`, `dispenser.py`, `psy.py`). `CREASE` keeps hard edges on machines. `thin` removes triangles on plain surface only and never moves a colour edge; keep `FINE=1.0;ROUNDS=4`, because anything coarser breaks thin drawn lines. Hoses and beads drawn in code use `enTone`. Triangles on the player: Tank 127k, cat 103k, Psychic 67k, Engineer 174k (seven solar panels).

Smooth finish for loose-triangle models (Dec 31, late): `softSkin` in `blsp.js` blends normals and turns the cut light/shade into a gradient at load, so weapon and enemy files did not change (about 0.4 s more load time). `enmSoft` smooths break-off pieces as one skin. Enemy materials are unlit; `softMat` adds their light and must be used for any new enemy material (it survives `clone`). HUD: `hudart.py` cuts Colin's sketch into `hud.json` (ink in three wobbled copies, white backing, stencils); `blhud.js` draws it. `HUA(i)` gives the place of chain link i; ability icons still live in each ability's file. Weapon rest poses by weapon: `OVR` (Ovum) and `ARR` (AR) in `blshow.js`.

Jan 1: enemies are back on the painted shading (`softMat` and `enmSoft` removed; `softSkin` stays for weapons). Keys go through `keyOf(e)`, which reads number keys by position so Shift+1 is still 1. `ocTry` does nothing while `BLZ.on`. When Colin's drawn digits arrive, put them in `hdig.json` (sets `bd` large, `sd` small), run `hudart.py`, and switch `hudAmmo` from `txt` to `huNum`. Only 9, 2 and 4 are his lettering so far. `art/tests/keyt.cjs` presses every key in a real browser (run it from the build folder).

Number font (Jan 1): done, so ignore the note above about `hdig.json`. `huddig.py` cuts Colin's digits into `hud.json` (`nd` ink, `bd` heavy, `ob`/`of` outline and fill); run it after `hudart.py`. `huOut` draws them over the game. In code `keys.e` still means USE; `keyOf` maps the F key to it.

### JamHand typeface (2027-01-01)

`art/blender-source/jamfont.py` cuts the alphabet and number sheets in `docs/` into `jamhand.ttf`; rerun it, then `game.py`, when a sheet changes. `game.py` embeds the font and loads it with FontFace. Lowercase maps to caps. It replaces Permanent Marker, which was never embedded.

### Mystery box (2027-01-01)

`art/blender-source/blbox.js` replaces the old box (the old meshes stay hidden in `MB.g`). Settings are in `MBX`: `stay` (fewest and most buys before he leaves), `spots`, `max` (how far he'll go from the player), `RC` (rainbow colors). `FACES` holds the face drawings, measured against the front lobe. `boxPic(i)` photographs a gun model and cuts the white outline. `navBake(x,z,r)` can now rebake a small patch. Stress test: `node probe.cjs boxt.js` in `art/tests` (wants `bad: []`).

### Big top (2027-01-01)

`art/blender-source/bltent.js`. `TNT.k` (0 to 1) follows the tent lamp and drives everything in `tentUpdate`; set `TNT.force` to preview a fill level. Skirt and crown are static with shader sway; the balloon skin, tail and smoke are rebuilt each frame (about 1.2 ms in the headless browser). Outer skin hides when the player is inside, inner skin is back-faces only, so the camera never gets blocked. Check the doors with `node probe.cjs tentdoors.js`.
- Tent fill order lives in `bltent.js` as one 0-to-1 queue (`s` on each material): skirt to .40, bulb to .60, head to .78, tail to .93. `TNT.SA/S0/S1` set the seating aisle and radii for both the model and the collision. `node probe.cjs tentseats.js` walks a player in from both doors and into every bench.

### Carnival pass (2027-01-01)

`art/blender-source/blcarn.js`. Each stand is an `item()` with its own fill uniforms, driven by that stand's lamp in `carnUpdate`; grounds, horizon and coaster follow the whole carnival (`Z4.eff`). `CARN.force` previews a level. Shared shader and mesh helpers come from the tent (`TNT.K`). Seats are ground height through `seatH` in `bltent.js`, called from `TERR.ext`. Zone is about 184k triangles plus 62k for the tent. Chase test: `seatz.js`.

## Knock down booth (Jan 1, 18:36)

- Built in `blcarn.js` (block "KNOCK DOWN!!"); `boothUpdate` runs the cup game visuals, scattering cups and the swinging sign.
- `signcut.py` cuts the lettering out of the sketch and writes `knocksign.json` (texture and outline), which `game.py` embeds.
- The booth's collision stops feet but lets shots pass over the counter (top is set to ground + 1.25 in `boothUpdate`).
- Bears: `blcarn.js` solves the rope as tight loops against the bodies and post, then dents the plush under it. Carnival meshes paint stripes wherever `q.x` is above 5, so the bears use negative `q.x` values.
- Ferris wheel gallery and bear: `blgal.js` (`GAL`, `BEAR`), test `art/tests/gal.js`. The rider's car and the bear mesh are built in `blcarn.js` (`CARN.car`, `CARN.bearGeo`). During the ride `z34Update` shows every zone and pushes the fog out. `S.dead` is a property with a setter, which is how the bear catches every kind of death.
- Town filler blocks: `blfill.js` (`FILL`), one merged mesh whose windows are drawn in the shader; `fillUpdate` follows `Z2.eff`.
- Open: the drug store, hospital and apartments are still the old plain boxes.

## MONSTER PIES (Jan 2)

- The pizzeria is drawn in `blpie.js` (inside `carnBuild`, so it can use that file's shape helpers) and animated by `pieUpdate` in `blpieup.js`. Collision is a block in `game.py`. `piesign.py` cuts the lettering out of the sketch.
- Inside walls are one-sided and always visible; the outside top half (`b.top`) hides while the player is in the room.
- The graffiti is a 4 x 3 sheet of 12 frames drawn on a canvas in `blpie.js`; swap that canvas for Colin's art when he sends it.
- Test: `art/tests/pie.js`. Tests that force the town open must call `gateLift()`, or the path map is never baked and zombies stop at walls.
- Still to do: drug store, hospital, apartments.
