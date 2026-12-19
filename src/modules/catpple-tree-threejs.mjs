// Dream Jammers — the Catpple Tree (Warrior cat ultimate, Colin's Dec 18 sketch)
//
// A giant apple tree sprouts in the selected area. Giant apples rain down
// inside its shadow for the duration (sustained, not burst — the Psychic's
// tri-element orb is the burst). Apples that hit the ground drop seeds that
// slow zombies, same as the Warrior's seed-spit snare: sprout, fall, slow.
//
// Per Colin's sketch: very large scale, a just-as-large shadow (the shadow
// IS the AoE telegraph — no UI ring needed, though a faint edge ring is
// included and can be turned off), and a cat-shaped form/knot right in the
// middle of the trunk that players can see: ears, closed eyes, whiskers,
// little fangs in the bark.
//
// Paste-ready for a three.js prototype. No model files, no textures.
//
// Usage:
//   import { createCatppleTree } from './catpple-tree-threejs.mjs';
//   const tree = createCatppleTree(THREE, {
//     onAppleLand: (pos) => damageEnemiesNear(pos, 2.2), // your game logic
//   });
//   tree.group.position.set(x, 0, z);   // where the Warrior planted it
//   scene.add(tree.group);
//   // in your render loop:
//   tree.update(clock.getElapsedTime(), deltaTime);
//   // slow check for a zombie at world position p:
//   if (tree.isInSeedPatch(p)) zombie.speed *= 0.45;
//   // when the ultimate ends and you remove it:
//   scene.remove(tree.group);
//
// Options: scale, aoeRadius, duration (seconds of apple rain),
// appleInterval (seconds between falling apples), seedPatchRadius,
// seedPatchLife (seconds a seed patch keeps slowing), showShadowDisc,
// showEdgeRing, onAppleLand(worldPos), seed (for repeatable layouts).

export function createCatppleTree(THREE, options = {}) {
  const {
    scale = 1,
    aoeRadius = 9,          // the shadow's radius = where apples can fall
    duration = 8,           // sustained rain, drawn out vs. the orb's burst
    appleInterval = 0.55,
    seedPatchRadius = 1.6,
    seedPatchLife = 6,
    showShadowDisc = true,  // fake shadow so the AoE reads even without
                            // shadow-casting lights in the scene
    showEdgeRing = true,
    onAppleLand = null,
    seed = 7,
  } = options;

  // Small deterministic RNG so a given seed always rains the same pattern.
  let rngState = seed >>> 0 || 1;
  const rand = () => {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  const group = new THREE.Group();
  group.scale.setScalar(scale);

  const barkMat = new THREE.MeshStandardMaterial({ color: 0x6b4a35, roughness: 0.95 });
  const barkDarkMat = new THREE.MeshStandardMaterial({ color: 0x54382a, roughness: 1 });
  const leafMats = [0x3f9e4d, 0x54b45a, 0x2f8a44, 0x6cc465].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, flatShading: true }),
  );
  const appleMat = new THREE.MeshStandardMaterial({ color: 0xd92b2b, roughness: 0.35 });
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x4a3220, roughness: 1 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf2e6cf, roughness: 0.85 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x241a14, roughness: 0.9 });

  const add = (parent, mesh, x = 0, y = 0, z = 0) => {
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const ball = (parent, r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const m = add(parent, new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat), x, y, z);
    m.scale.set(sx, sy, sz);
    return m;
  };

  // --- shadow / AoE telegraph: a huge soft disc on the ground.
  // Apples only fall inside aoeRadius, so the shade edge is honest.
  if (showShadowDisc) {
    const disc = add(
      group,
      new THREE.Mesh(
        new THREE.CircleGeometry(aoeRadius, 48),
        new THREE.MeshBasicMaterial({ color: 0x10151f, transparent: true, opacity: 0.34, depthWrite: false }),
      ),
      0, 0.03, 0,
    );
    disc.rotation.x = -Math.PI / 2;
  }
  if (showEdgeRing) {
    const ring = add(
      group,
      new THREE.Mesh(
        new THREE.RingGeometry(aoeRadius - 0.14, aoeRadius, 64),
        new THREE.MeshBasicMaterial({ color: 0x9fe870, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }),
      ),
      0, 0.045, 0,
    );
    ring.rotation.x = -Math.PI / 2;
  }

  // --- trunk: thick, tapered, a little gnarled. Tree body grows in via
  // treeBody scale so the shadow can exist before the tree finishes sprouting.
  const treeBody = new THREE.Group();
  group.add(treeBody);

  const trunk = add(
    treeBody,
    new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.1, 7.5, 12), barkMat),
    0, 3.75, 0,
  );
  trunk.castShadow = true;
  // roots gripping the ground
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3;
    const root = add(
      treeBody,
      new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.6, 8), barkDarkMat),
      Math.cos(a) * 1.9, 0.55, Math.sin(a) * 1.9,
    );
    root.rotation.z = Math.cos(a) * 1.15;
    root.rotation.x = -Math.sin(a) * 1.15;
    root.castShadow = true;
  }
  // a couple of branches reaching into the canopy
  for (const [x, z, rz, rx] of [[-2.2, 0.4, 0.85, 0.15], [2.3, -0.3, -0.8, -0.1], [0.4, 2.0, 0.1, -0.85]]) {
    const branch = add(
      treeBody,
      new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 4.6, 9), barkMat),
      x, 8.4, z,
    );
    branch.rotation.z = rz;
    branch.rotation.x = rx;
    branch.castShadow = true;
  }

  // --- the cat knot, front (+Z) of the trunk, mid-height where players see it
  const face = new THREE.Group();
  face.position.set(0, 3.1, 1.55);
  treeBody.add(face);
  ball(face, 0.95, barkMat, -0.72, 0, 0, 1, 0.88, 0.55);   // left cheek
  ball(face, 0.95, barkMat, 0.72, 0, 0, 1, 0.88, 0.55);    // right cheek
  ball(face, 0.55, barkMat, 0, 0.55, 0.1, 1.25, 0.8, 0.55); // brow
  for (const side of [-1, 1]) {
    const ear = add(face, new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 4), barkDarkMat), side * 0.95, 1.25, -0.05);
    ear.rotation.z = -side * 0.28;
    // closed, content eye: a thin curved sliver (flattened torus arc)
    const eye = add(
      face,
      new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.055, 8, 16, Math.PI), darkMat),
      side * 0.68, 0.38, 0.52,
    );
    eye.rotation.z = Math.PI; // arc opening upward = happy closed eye
    // little fang under each cheek
    const fang = add(face, new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.5, 8), creamMat), side * 0.55, -0.85, 0.42);
    fang.rotation.x = Math.PI;
    // whiskers: three per side, fanned
    for (let i = 0; i < 3; i++) {
      const whisker = add(
        face,
        new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.5, 5), creamMat),
        side * 1.55, 0.12 - i * 0.22, 0.45,
      );
      whisker.rotation.z = Math.PI / 2 + side * (0.22 - i * 0.2);
    }
  }
  const nose = add(face, new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.32, 4), darkMat), 0, 0.12, 0.62);
  nose.rotation.x = Math.PI / 2;

  // --- canopy: clustered flat-shaded blobs, wide enough to justify the shadow
  const canopy = new THREE.Group();
  canopy.position.y = 10.2;
  treeBody.add(canopy);
  const blobs = [
    [0, 0.8, 0, 4.6], [-3.8, 0, 0.6, 3.4], [3.9, 0.1, -0.4, 3.5],
    [-1.9, 1.6, -1.6, 3.0], [2.1, 1.7, 1.4, 3.1], [0.2, -0.7, 3.2, 2.9],
    [-0.4, -0.6, -3.3, 2.9], [-5.6, -0.9, -1.2, 2.3], [5.7, -0.8, 1.1, 2.4],
    [0, 2.6, 0, 3.2],
  ];
  blobs.forEach(([x, y, z, r], i) => {
    const b = ball(canopy, r, leafMats[i % leafMats.length], x, y, z, 1.12, 0.72, 1.05);
    b.castShadow = true;
  });

  // one apple shape, reused for canopy apples and the falling ones
  function makeApple(r) {
    const apple = new THREE.Group();
    const body = ball(apple, r, appleMat, 0, 0, 0, 1, 0.92, 1);
    body.castShadow = true;
    const stem = add(apple, new THREE.Mesh(new THREE.CylinderGeometry(r * 0.07, r * 0.1, r * 0.55, 6), stemMat), 0, r * 1.05, 0);
    stem.rotation.z = 0.25;
    const leaf = ball(apple, r * 0.42, leafMats[1], r * 0.42, r * 1.12, 0, 1.25, 0.28, 0.6);
    leaf.rotation.z = -0.5;
    return apple;
  }
  // giant apples hanging in the canopy, as sketched
  for (const [x, y, z, r] of [[-3.4, -1.5, 2.2, 1.05], [2.8, -0.6, 2.6, 1.2], [5.2, -1.8, 0.6, 0.9], [-5.4, -2.0, 0.9, 0.85], [0.6, 0.9, 3.4, 0.95]]) {
    const a = makeApple(r);
    a.position.set(x, y, z);
    canopy.add(a);
  }

  // --- falling apples + seed patches (the slow field left behind)
  const falling = [];   // { mesh, vy }
  const patches = [];   // { mesh, x, z, bornAt }
  let startedAt = null;
  let lastDropAt = -Infinity;
  let growth = 0;

  function dropApple() {
    // uniform inside the shadow, but not through the trunk
    let x = 0, z = 0, d = 0;
    do {
      const a = rand() * Math.PI * 2;
      d = Math.sqrt(rand()) * (aoeRadius - 0.8);
      x = Math.cos(a) * d;
      z = Math.sin(a) * d;
    } while (d < 2.4);
    const apple = makeApple(0.85 + rand() * 0.35);
    apple.position.set(x, 10.5 + rand() * 1.5, z);
    apple.rotation.y = rand() * Math.PI * 2;
    group.add(apple);
    falling.push({ mesh: apple, vy: 0 });
  }

  function landApple(apple, t) {
    const { x, z } = apple.position;
    group.remove(apple);
    // seed patch: scattered seeds + little sprouts, like seed-spit vines
    const patch = new THREE.Group();
    patch.position.set(x, 0, z);
    const soil = add(
      patch,
      new THREE.Mesh(
        new THREE.CircleGeometry(seedPatchRadius, 24),
        new THREE.MeshBasicMaterial({ color: 0x2e7d32, transparent: true, opacity: 0.4, depthWrite: false }),
      ),
      0, 0.06, 0,
    );
    soil.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 7; i++) {
      const a = rand() * Math.PI * 2;
      const d = rand() * seedPatchRadius * 0.85;
      const sx = Math.cos(a) * d, sz = Math.sin(a) * d;
      ball(patch, 0.13, stemMat, sx, 0.1, sz, 1, 0.75, 1); // seed
      const sprout = add(patch, new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.65, 6), leafMats[i % leafMats.length]), sx, 0.38, sz);
      sprout.rotation.z = (rand() - 0.5) * 0.7;
    }
    group.add(patch);
    patches.push({ mesh: patch, x, z, bornAt: t });
    if (onAppleLand) {
      const world = new THREE.Vector3();
      patch.getWorldPosition(world);
      onAppleLand(world);
    }
  }

  function update(t, dt = 1 / 60) {
    if (startedAt === null) startedAt = t;
    const age = t - startedAt;

    // sprout in fast with a little overshoot, then settle
    growth = Math.min(1, age / 0.9);
    const eased = 1 + 2.2 * Math.pow(growth - 1, 3) + 1.2 * Math.pow(growth - 1, 2); // easeOutBack-ish
    treeBody.scale.set(0.6 + 0.4 * eased, Math.max(0.02, eased), 0.6 + 0.4 * eased);
    canopy.rotation.y = Math.sin(t * 0.35) * 0.03;         // gentle sway
    canopy.position.y = 10.2 + Math.sin(t * 0.9) * 0.12;   // breathing canopy

    // sustained rain for the duration, once the tree is up
    if (age > 0.7 && age < duration && t - lastDropAt >= appleInterval) {
      lastDropAt = t;
      dropApple();
    }
    for (let i = falling.length - 1; i >= 0; i--) {
      const f = falling[i];
      f.vy += 26 * dt; // heavy fruit, falls like it means it
      f.mesh.position.y -= f.vy * dt;
      f.mesh.rotation.x += dt * 1.4;
      if (f.mesh.position.y <= 0.85) {
        falling.splice(i, 1);
        landApple(f.mesh, t);
      }
    }
    // seed patches expire so the slow field is temporary, not a floor
    for (let i = patches.length - 1; i >= 0; i--) {
      const p = patches[i];
      const patchAge = t - p.bornAt;
      if (patchAge > seedPatchLife) {
        group.remove(p.mesh);
        patches.splice(i, 1);
      } else if (patchAge > seedPatchLife - 1) {
        const s = Math.max(0.01, seedPatchLife - patchAge);
        p.mesh.scale.set(s, s, s);
      }
    }
  }

  // worldPos: THREE.Vector3-like {x, z}. True if inside the shadow AoE.
  function isInAoe(worldPos) {
    const local = group.worldToLocal(new THREE.Vector3(worldPos.x, 0, worldPos.z));
    return Math.hypot(local.x, local.z) <= aoeRadius;
  }
  // True if standing in a live seed patch (apply your slow multiplier).
  function isInSeedPatch(worldPos) {
    const local = group.worldToLocal(new THREE.Vector3(worldPos.x, 0, worldPos.z));
    return patches.some((p) => Math.hypot(local.x - p.x, local.z - p.z) <= seedPatchRadius);
  }

  return {
    group,
    update,
    isInAoe,
    isInSeedPatch,
    getAoeRadius: () => aoeRadius * scale,
    getSeedPatchCount: () => patches.length,
    isFinished: (t) => startedAt !== null && t - startedAt > duration && falling.length === 0,
  };
}
