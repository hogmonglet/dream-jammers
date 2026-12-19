# Dream Jammers — AI Modeling Agents & Prompts Plan

Goal: a standard zombie (and later every enemy) built as modular body parts that take
chunky, cartoony bullet damage — shotgun blasts knock chunks off, well-placed shots
detach arms/legs, hits cause physical recoil. Prototype in three.js, final build in Godot.

## The pipeline at a glance

1. **Colin (art director)** — turnarounds, color, final say. Already done for zombie/floater.
2. **Image-to-3D agent (Meshy / Tripo)** — turn each turnaround into a base mesh.
3. **Claude (three.js prototype coder)** — modular part system, hit zones, detach logic,
   recoil, particles, in the existing prototype.
4. **Boone (design/docs)** — specs, palettes, prompts, repo sync.
5. **Godot phase (later)** — Claude or Colin ports the proven feel; Godot physics/ragdoll
   replace hand-rolled three.js systems.

## Step 1 — Image-to-3D prompts (Meshy)

Feed the front view first, side view as reference. One enemy at a time.

**Zombie prompt:**
> Stylized cartoon zombie monster, hot pink skin, huge bulging yellow eyes, wide gaping
> mouth with one tooth, emaciated ribbed torso, extremely long arms ending in oversized
> clawed hands, tattered green shorts, skinny bent legs with long flat feet. Clean
> silhouette, flat colors, toon shading, game-ready low-poly, T-pose, arms slightly
> away from body, full body, neutral background.

**Floater prompt:**
> Stylized cartoon floating monster, round mint-green furry body that is mostly a huge
> circular mouth with yellow triangular teeth and pink gums, one big yellow eye on top,
> two thin arms raised with clawed hands, small tail point below. Flat colors, toon
> shading, game-ready low-poly, full body, neutral background.

Settings that matter: symmetry ON for the zombie, OFF for the floater's mouth ring if it
warps. Export GLB. If the mesh comes back as one fused blob, that's fine — Step 2 splits it.

## Step 2 — Modular split (the key idea)

Do NOT rig one fused mesh and hope. The zombie is built as parts:

- head, torso, upperArmL, forearmHandL, upperArmR, forearmHandR, legL, legR, shorts
- Each part: own mesh, own hit zone (capsule/box collider), own HP pool
- Parts parented to a simple skeleton or nested groups at the joints
  (shoulder, elbow, hip, neck) so animation = rotating groups, no skinning needed
  for the prototype. Squash-and-stretch on parts sells the cartoon feel.

If Meshy returns a fused mesh, ask Claude to help split by vertex groups in Blender
(head/torso/limbs by height and distance from centerline) or rebuild parts from
primitives matched to the turnaround proportions. Primitives-first is honestly fine
for proving the damage feel.

## Step 3 — Claude prompt: modular zombie + damage (three.js)

Paste into Claude Code in the repo:

> Build a modular zombie enemy for our three.js prototype, based on
> docs/concept.md and the palette in docs/. Requirements:
>
> 1. Body built from separate part meshes parented at joints: head, torso,
>    upperArmL/R, forearmHandL/R, legL/R. Hot pink body (#FF4FA3-ish, check
>    palette doc), yellow eyes, green shorts. Match the turnaround proportions:
>    huge claw hands, emaciated torso, long flat feet.
> 2. Each part has a hit zone and its own HP. A raycast hit reports which part
>    was struck and the hit point/direction.
> 3. On hit: part flashes, squashes briefly (scale pulse), pink blob particles
>    burst at hit point, and the whole zombie recoils away from shot direction
>    with spring recovery. Add 40ms hitstop on shotgun hits.
> 4. When a limb's HP hits zero: detach that part mesh, give it velocity and
>    spin as a simple physics object that bounces once and fades, cap the stump
>    with a darker pink disc. One arm gone = grab attack disabled on that side.
>    One leg gone = zombie hops/crawls at reduced speed. Head HP zero or torso
>    HP zero = death: all parts detach and scatter.
> 5. Shotgun = multiple pellets, each pellet rolls its own hit part, so a close
>    blast can strip an arm and chunk the torso in one shot.
> 6. Keep it in one module file, export a createZombie() that returns the group
>    plus an applyHit(part, point, direction, damage) function. No external
>    physics engine — simple velocity/gravity integration is fine.
>
> Show me a test scene: zombie shambling toward camera, click to shoot,
> shotgun toggle. Tune recoil so it feels cartoony and chunky, not realistic.

## Step 4 — Claude prompt: floater variant

> Same modular damage system as the zombie, applied to the floater: round
> mint-green body, huge ring mouth with yellow teeth, one big eye, thin claw
> arms. Parts: body, eye, armL, armR. Eye is a weak point (3x damage).
> Arms detach like zombie limbs. Body chunks show pink gum material underneath.
> It floats and bobs; recoil makes it spin slightly when hit off-center.

## Step 5 — Feel tuning checklist (Colin playtests, Claude adjusts)

- Recoil distance vs. weapon type (pistol nudge, shotgun launch)
- Squash amount and recovery time per part
- Particle count/size per hit; chunk color = part color, darker inside
- Limb HP: arm should take ~2 pistol hits or 1 close shotgun blast
- Death scatter: parts fly, bounce, fade — funny, not gory
- Sound later: wet pop per chunk, cartoon boing on limb detach

## Step 6 — Godot migration (when prototype feel is proven)

- Each part becomes a MeshInstance3D + Area3D hit zone in a zombie scene
- Detach = reparent part to a RigidBody3D with impulse
- Ragdoll on death via PhysicalBone3D
- Particles via GPUParticles3D, squash via AnimationPlayer or code tweens
- Claude prompt for this phase gets written once the three.js feel is locked,
  using the prototype numbers as the spec.

## Who does what

| Task | Owner |
|---|---|
| Turnarounds, color, taste calls | Colin |
| Base meshes from art | Meshy/Tripo |
| Modular system, damage, recoil code | Claude (prompts above) |
| Specs, palettes, prompts, repo docs | Boone |
| Playtest feel, tune numbers | Colin + Claude |
| Final engine build | Godot, later |

## Chunk carving: holes through the body (Colin, Dec 19, 2026)

Beyond limbs flying off, Colin wants actual chunks taken out of the base model:
a meaty shotgun blast carves a circular chunk out of head/torso based on pellet
spread; SMG/AR rounds punch smaller circular slices clean through the body where
bullets pass. Options, cheapest to most real:

1. **Decal + dark disc (fake, prototype):** on hit, place a dark pink/black circle
   decal at entry (and exit) point, slightly inset, plus particle burst. Reads as
   a hole from most angles, zero geometry cost. Fails at silhouette edges — a shot
   through the edge of the torso still shows solid outline.
2. **CSG boolean subtraction (real holes):** subtract a cylinder/sphere along the
   bullet path from the part mesh. True see-through holes, silhouette breaks
   correctly. three.js: three-bvh-csg library. Godot: CSGShape3D subtraction
   built in, or pre-fractured meshes. Cost: each boolean rebuilds geometry —
   fine for shotgun blasts and occasional AR hits on a few enemies, risky at
   SMG rates across a horde. Mitigation: cap active holes per enemy (oldest
   fill back in / merge), only carve on parts above a size threshold, pool
   geometry updates to once per frame.
3. **Voxel / metaball body (full destruction):** body as voxel grid or SDF,
   bullets delete voxels/spheres. Total freedom, huge scope. Not for v1.
4. **Pre-fractured chunks (middle ground):** model torso/head as a cluster of
   chunk pieces with seams hidden by flat color; hits knock out the nearest
   chunk piece, which flies off as debris. No booleans, fast, very cartoony,
   chunk size fixed by modeling. Pairs perfectly with modular limbs.

**Recommended path:** prototype with (1) decals + (4) pre-fractured torso/head
chunks in three.js to prove the feel fast. In Godot, test (2) CSG subtraction
for shotgun carves (low rate, big payoff) while SMG/AR use decals + small
chunk knockouts. Shotgun spread mapping: pellets that hit within a radius
merge into one carve circle sized by pellet count — one meaty hole, not confetti.

### Claude prompt: chunk carving prototype

> Extend the modular zombie: torso and head are clusters of chunk pieces
> (roughly 12-20 chunks for torso, 6-8 for head) with seams hidden by flat
> pink material. A bullet hit knocks out the chunk nearest the hit point —
> it detaches, flies with spin, bounces, fades — leaving a visible notch.
> Shotgun pellets landing within a small radius merge: knock out all chunks
> in that radius as one big circular carve. SMG/AR rounds knock out single
> small chunks and place a dark entry/exit decal so it reads as punched
> through. Cap chunk knockouts per enemy per second for performance; excess
> hits fall back to decals + particles. Keep the cartoony recoil and squash
> from the base system. Test scene: click = AR round, right-click = shotgun.

### DECIDED damage layers (Colin, Dec 19, 2026)

Three layers working together, exactly as Colin described:

1. **Shotgun = boolean subtraction.** Pellets merge into one circular carve
   through head/torso, sized by how many pellets land in the radius. Real
   see-through hole, silhouette breaks. Low fire rate keeps CSG cost sane.
2. **SMG/AR = decals.** Entry/exit dark circles + particle burst per round.
   Cheap enough for full-auto across a horde, reads as punched through.
3. **Accumulated damage = pre-fractured chunks reveal.** Each body region
   tracks total damage taken (decal hits count). Past a threshold, chunks in
   that region start knocking out — the body visibly comes apart where it's
   been shot the most, even from small-arms fire. So SMG fire doesn't carve
   instantly, but sustained fire on one spot eventually tears chunks out.

Escalation reads clearly in play: peppered with decals → chunks start flying →
shotgun deletes a circle → limbs detach → death scatter.
