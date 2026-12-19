// Dream Jammers — spawn house (from Colin's Dec 16 sketch)
// Gray drained gothic house. Only color: purple glow in the windows,
// chimney smoke, and the tunnel mouth enemies spawn from.
//
// Paste-ready for a three.js prototype. No model files, no textures.
//
// Usage:
//   import { createSpawnHouse } from './spawn-house-threejs.mjs';
//   const house = createSpawnHouse(THREE, { windowColor: 0x9b30ff });
//   house.group.position.set(-8, 0, -6);
//   scene.add(house.group);
//   // spawn enemies at house.spawnPoint (world space, after positioning):
//   const p = house.getSpawnPointWorld();
//   // in your render loop:
//   house.update(clock.getElapsedTime());
//
// Variations for a whole street: windowColor, tunnelSide ('left'|'right'),
// roofHeight, bodyColor, scale. Same silhouette family, different houses.

export function createSpawnHouse(THREE, options = {}) {
  const {
    windowColor = 0x9b30ff,   // purple glow — the only color in the house
    tunnelSide = 'left',      // Colin's sketch: tunnel on the left
    roofHeight = 2.2,
    bodyColor = 0x8a8a8a,     // drained gray
    roofColor = 0x4a4a52,
    scale = 1,
  } = options;

  const group = new THREE.Group();
  const side = tunnelSide === 'right' ? 1 : -1;

  const gray = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.95 });
  const darkGray = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.95 });
  const glow = new THREE.MeshStandardMaterial({
    color: windowColor,
    emissive: windowColor,
    emissiveIntensity: 1.6,
  });
  const black = new THREE.MeshBasicMaterial({ color: 0x050208 });

  const box = (w, h, d, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  };

  // --- body ---
  box(4, 3, 3.4, gray, 0, 1.5, 0);

  // --- sagging roof: two sloped slabs, slightly overhanging ---
  const roofLen = Math.hypot(2.4, roofHeight);
  const roofAngle = Math.atan2(roofHeight, 2.4);
  for (const s of [-1, 1]) {
    const slab = box(roofLen, 0.16, 3.9, darkGray, s * 1.2, 3 + roofHeight / 2, 0);
    slab.rotation.z = -s * roofAngle;
  }
  // gable ends (triangles) front and back
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-2, 0); gableShape.lineTo(2, 0); gableShape.lineTo(0, roofHeight);
  gableShape.closePath();
  for (const z of [-1.7, 1.7]) {
    const gable = new THREE.Mesh(new THREE.ShapeGeometry(gableShape), gray);
    gable.position.set(0, 3, z);
    if (z < 0) gable.rotation.y = Math.PI;
    group.add(gable);
  }

  // --- dormer with one glowing window ---
  box(0.9, 0.9, 0.7, gray, -0.9, 3.55, 1.55);
  const dormerRoof = box(1.15, 0.12, 0.95, darkGray, -0.9, 4.05, 1.55);
  dormerRoof.rotation.x = 0.35;
  box(0.5, 0.6, 0.05, glow, -0.9, 3.55, 1.92);

  // --- windows: purple glow, front face ---
  for (const [x, y] of [[-1.3, 1.9], [1.3, 1.9], [1.3, 0.85]]) {
    box(0.65, 0.9, 0.05, glow, x, y, 1.72);
    box(0.07, 0.9, 0.06, darkGray, x, y, 1.73); // mullion cross
    box(0.65, 0.07, 0.06, darkGray, x, y, 1.73);
  }

  // --- porch + steps (front right, away from the tunnel) ---
  box(1.6, 0.18, 0.9, darkGray, 1.1, 2.25, 2.05);       // porch roof
  box(0.12, 2.1, 0.12, gray, 0.45, 1.1, 2.4);           // posts
  box(0.12, 2.1, 0.12, gray, 1.75, 1.1, 2.4);
  box(1.7, 0.16, 1.0, gray, 1.1, 0.28, 2.1);            // deck
  box(1.2, 0.14, 0.4, gray, 1.1, 0.12, 2.75);           // step
  box(0.8, 1.9, 0.06, darkGray, 1.1, 1.25, 1.72);       // door, shut. Nobody enters.

  // --- chimney + purple smoke ---
  box(0.55, 1.5, 0.55, gray, 1.35, 3 + roofHeight * 0.75, -0.6);
  const smokeMat = new THREE.MeshStandardMaterial({
    color: windowColor, emissive: windowColor, emissiveIntensity: 0.7,
    transparent: true, opacity: 0.45,
  });
  const smoke = [];
  for (let i = 0; i < 5; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.22 + i * 0.07, 10, 10), smokeMat.clone());
    puff.position.set(1.35, 3 + roofHeight * 0.75 + 0.9 + i * 0.42, -0.6);
    group.add(puff);
    smoke.push(puff);
  }

  // --- weathervane ---
  const vane = box(0.05, 0.8, 0.05, darkGray, 0, 3 + roofHeight + 0.35, 0.9);
  box(0.7, 0.05, 0.05, darkGray, 0, 3 + roofHeight + 0.65, 0.9);

  // --- THE TUNNEL: stone arch on the side, glowing mouth ---
  // This is the spawn telegraph. Player sees the glow, knows things come out.
  const tunnelX = side * 2.55;
  const arch = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.28, 10, 20, Math.PI),
    gray
  );
  arch.position.set(tunnelX, 0.95, 0.4);
  arch.rotation.y = Math.PI / 2;
  group.add(arch);
  // tunnel walls + black interior disc
  box(1.1, 1.9, 0.3, gray, tunnelX, 0.95, 1.35);
  box(1.1, 1.9, 0.3, gray, tunnelX, 0.95, -0.55);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.95, 24), black);
  mouth.position.set(side * 2.05, 0.95, 0.4);
  mouth.rotation.y = side * Math.PI / 2;
  group.add(mouth);
  // glowing rim so the mouth reads at distance / in the dark
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.06, 8, 28, Math.PI),
    glow
  );
  rim.position.set(side * 3.05, 0.95, 0.4);
  rim.rotation.y = Math.PI / 2;
  group.add(rim);

  // point light in the tunnel mouth — purple spill on the ground
  const tunnelLight = new THREE.PointLight(windowColor, 14, 9, 1.8);
  tunnelLight.position.set(side * 3.2, 1.0, 0.4);
  group.add(tunnelLight);

  group.scale.setScalar(scale);

  // where enemies emerge, in house-local space (just outside the mouth)
  const spawnPoint = new THREE.Vector3(side * 3.6, 0, 0.4);

  return {
    group,
    spawnPoint,
    getSpawnPointWorld() {
      return group.localToWorld(spawnPoint.clone());
    },
    // call when a wave starts/ends: flare the glow so spawns read as events
    setGlowIntensity(v) {
      glow.emissiveIntensity = v;
      tunnelLight.intensity = 14 * (v / 1.6);
    },
    update(t) {
      // smoke drifts up and resets; glow breathes slowly
      smoke.forEach((puff, i) => {
        const cycle = ((t * 0.35 + i * 0.2) % 1);
        puff.position.y = 3 + roofHeight * 0.75 + 0.9 + cycle * 2.1;
        puff.position.x = 1.35 + cycle * 0.5;
        puff.material.opacity = 0.45 * (1 - cycle);
      });
      tunnelLight.intensity = 14 + Math.sin(t * 2.2) * 3;
    },
  };
}
