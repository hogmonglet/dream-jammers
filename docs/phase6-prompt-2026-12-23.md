Phase 6 — feel, balance, cul-de-sac completion. Read docs/sketch-bible.md and docs/design-update-2026-12-23.md in repo first; they are current authority.

1. MOVEMENT: BO3 slide chaining — slide->jump preserves momentum (currently halts), slide->slide builds speed, topography surfing. Sliders: chain retention, max chained speed. Dash remap off X: implement double-tap direction AND shift-tap, toggle in settings, report which tests better headless (input latency).
2. STARTING LOADOUT: slingshot/pistol only at spawn, for difficulty scaling test. Box 950 unchanged.
3. BASIC WEAPONS: AR, SMG, shotgun, sniper, typewriter LMG, akimbo pistols into box pool + wall-buys. Signature if time: Root Bow (pin + roots grab neighbors), anti-paint AR, wrist rocket.
4. HUD REHAUL: slim color ruler + number, house pips (x/7), reflex slots, round = dream depth. Tank stays on back. Clean, readable, no clutter. Screenshot HUD at rest/combat/low color.
5. CUL-DE-SAC COMPLETION: hybrid gate 5/7 houses lifts barricade (greybox strip beyond ok), 7/7 bonus + fireworks. INKCO above-ground pipes to drain spawners, ink puddles in topographic lows (buff zombies, conduct bolts, shrink as nearby houses restore), gentle lot hills/dips, pour lamps limp->straighten/brighten (droop on raid), grey cloud cover clearing with restoration %.
6. FLOATER: replace starry mane with blueish-purple neuron braids branching from central mass, crawl/jolt animation.

Report format as before: what works, fps comparison, drift/inventions list, screenshots (slide chain, HUD, gate lift, pipes/puddles, floater braids, clouds 0% vs 100%).
7. PLAYER ANIMATION: currently stiff vs bouncy enemies. Bigger strides, more bounce per step, body bob up/down with movement, squash-stretch on land/dash/slide, lean into turns/strafe, arms swing exaggerated. Match enemy bouncier vibe. Sliders: stride length, bob amplitude/frequency.
8. OBSTACLES/TRAINING GEOMETRY: cars, fire hydrants, mailboxes, fences, trash cans in cul-de-sac — vaultable (mantle/vault animation), zombie pathing trains around them, slide-under where apt. Restored houses get colored cars; unrestored grey.
9. ROOTS/VINES: neuron-roots shimmer blue-purple like skybox paths; graveyard overgrown, cul-de-sac lawn roots, carnival vines; INKCO roots severed/blackened. Shimmer brightens with restoration.
10. MYSTERY BOX TIMING: weapons cycle/disappear too quickly. Slow cycle, longer final weapon display window to grab (COD-like ~8-10s), slider for display time.
11. OVUM: gravity orb actively crushes/disintegrates zombies — voxel breakdown under gravity, not just squash-stretch. Ink-painted zombie eyes stay yellow.
12. NEURON RAIL AUDIO: currently ear-rapey, Colin turns volume down. Keep charge build+sustain at max, but soften: lower peak, roll off harsh highs, add body/thump. Audit all weapon volumes against each other.
