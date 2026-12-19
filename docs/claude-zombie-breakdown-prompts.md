# Claude Prompt Sequence — Primitive Zombie Breakdown

Context: Meshy and Tripo both paywall exports (Dec 19, 2026). Going
primitive-first: Claude builds the zombie from shaped primitives matched to
Colin's turnaround, modular from birth, to prove the damage system. Pretty
mesh swaps in later. Paste these into Claude Code in the repo, in order.
Wait for each step's test scene to work before pasting the next.

## Prompt 1 — Primitive modular zombie

> Build a modular zombie enemy from three.js primitives, based on
> docs/concept.md, docs/ai-modeling-agents-plan.md, and the enemy palette.
> No external model files — shaped spheres, capsules, and boxes only.
>
> Proportions from my turnaround: hot pink skin, huge bulging yellow eyes on
> a narrow head, wide gaping mouth with one tooth, emaciated ribbed torso,
> extremely long arms ending in oversized clawed hands, tattered green
> shorts, skinny bent legs, long flat feet.
>
> Structure: separate part meshes parented at joints — head, torso,
> upperArmL/R, forearmHandL/R, legL/R. Origins at neck, shoulders, elbows,
> hips. Flat materials only, no textures: pink body, yellow eyes, green
> shorts, darker pink for interior/stump caps.
>
> Idle shamble animation by rotating joints. Arms must not clip the floor —
> bend elbows up, zombie arms reach forward/down at an angle, not straight
> down. Test scene: zombie shambling in place, orbit camera. Show me a
> screenshot render so I can check proportions against my drawing.

## Prompt 2 — Hit zones, recoil, limb detach

> Extend the modular zombie with damage. Each part gets a hit zone and its
> own HP. Click to shoot a raycast; report which part was hit.
>
> On hit: part flashes, squashes briefly, pink blob particles burst at the
> hit point, whole zombie recoils away from the shot with spring recovery.
> When a limb's HP hits zero: detach it, it flies off with spin, bounces
> once, fades; stump shows darker pink cap. One arm gone = no grab on that
> side. One leg gone = hop/crawl at reduced speed. Head or torso HP zero =
> death, all parts scatter.
>
> Tune it cartoony and chunky, not realistic. Test scene: click = pistol,
> R = reset zombie.

## Prompt 3 — Chunk clusters + accumulated damage

> Torso and head become chunk clusters: 12-20 pieces filling the torso
> silhouette, 6-8 for the head, flat pink outside, darker pink inside faces,
> seams hidden by matching color. Each body region tracks accumulated
> damage. Past a threshold, chunks in that region start knocking out one
> per hit — detach, fly, bounce, fade, leaving visible notches.
>
> SMG/AR mode (hold mouse): each round places a dark entry/exit decal disc
> and adds region damage; sustained fire on one spot tears chunks out.
> Cap chunk knockouts per second for performance; excess hits are decals
> and particles only.

## Prompt 4 — Shotgun boolean carve

> Shotgun mode (right-click): 8 pellets with spread. Pellets landing within
> a radius merge into one circular carve — knock out every chunk in that
> radius at once, sized by pellet count, plus 40ms hitstop and big recoil.
> If we later move to Godot this becomes true CSG boolean subtraction;
> in three.js the chunk-radius knockout is the stand-in and should read
> the same: one meaty hole, not confetti.

## Tuning checklist (Colin playtests between prompts)
- Proportions vs. turnaround (Prompt 1 screenshot)
- Arms clear the floor in shamble
- Recoil: pistol nudge, shotgun launch
- Limb HP: arm = ~2 pistol hits or 1 close shotgun blast
- Chunk threshold: ~6-10 SMG rounds on one spot before chunks fly
- Death scatter reads funny, not gory

## Localized bullet recoil (Colin, Dec 19, 2026)

Recoil is per-part, not whole-body. Shot in the left shoulder -> left
shoulder kicks backward while the zombie keeps walking/running at the player.
This is a procedural animation layer on top of the walk cycle, independent of
the breakdown coding — build it after Prompt 2, tune it separately.

How it works:
- Each part/joint has a recoil offset (rotation + slight position) that
  springs back to zero over ~150-300ms. Walk animation keeps playing
  underneath; recoil adds on top.
- Hit direction matters: shot from the front pushes the part back; shot
  from the side twists it. Use the bullet direction vector, not just "back".
- Magnitude scales with weapon: pistol = small twitch, SMG = rapid small
  kicks that make the part shudder, shotgun = whole upper body snaps back
  and the zombie staggers (brief speed reduction).
- Neighboring parts get a smaller share (shoulder hit also moves torso and
  upper arm a bit) so it reads as flesh, not a robot joint.
- Head hits snap the head back hardest — reads as a crit even before damage
  numbers. Leg hits buckle that leg briefly, breaking stride.
- Recoil never stops forward motion except shotgun stagger. The horror/comedy
  is that they absorb it and keep coming.

### Claude prompt: localized recoil layer

> Add localized procedural recoil to the modular zombie. Every part has a
> recoil offset applied on top of the walk/shamble animation. When a part
> is hit, apply an impulse along the bullet direction: the struck joint
> rotates/translates away from the shot and springs back over 150-300ms.
> Adjacent parts receive 30% of the impulse. Magnitude by weapon: pistol
> small, SMG rapid shudder, shotgun large snap plus brief stagger (speed
> dip). Head hits recoil most, leg hits buckle stride briefly. Forward
> movement continues during recoil except shotgun stagger. Expose tuning
> values (impulse scale, spring time, neighbor share) at the top of the
> module. Test scene: zombie walks toward camera, click parts to shoot
> them, weapon toggle 1/2/3 for pistol/SMG/shotgun.
