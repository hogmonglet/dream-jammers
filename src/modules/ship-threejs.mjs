// Dream Jammers — arrival ship / hub (from Colin's Dec 18 sketch)
// Organic mini-zeppelin, magic-fueled, touched down in a cul-de-sac.
// This is the dreampunk anchor: warm metal + living hull against the gray town.
//
// Layout, per Colin (Dec 18):
//   - LEFT / FRONT end: boarding ramp + second-level deck where players
//     look out through the ship's eyes from the inside (elevated perch).
//   - MIDDLE, side facing the playable area (+Z): SHOP awning + counter.
//   - RIGHT end: buildables — deliberately the dangerous end to run to.
//   - Player spawn points on/around the ship; first shop on the outer wall.
//
// Paste-ready for a three.js prototype. No model files, no textures
// (the SHOP sign is drawn on a canvas at runtime).
//
// Usage:
//   import { createDreamShip } from './ship-threejs.mjs';
//   const ship = createDreamShip(THREE);
//   ship.group.position.set(0, 0, 0);      // middle of the cul-de-sac
//   scene.add(ship.group);
//   const spawn = ship.getSpawnPointWorld(0);
//   const shop  = ship.getShopPointWorld();
//   const bench = ship.getBuildablePointWorld();   // right / danger end
//   const perch = ship.getEyeLookoutWorld();       // upper deck, front
//   // in your render loop:
//   ship.update(clock.getElapsedTime());
//
// Options: hullColor, accentColor (magic glow), scale, includePad
// (draws the cul-de-sac asphalt disc + curb under the ship).

export function createDreamShip(THREE, options = {}) {
  const {
    hullColor = 0x2e7f7a,     // dreampunk teal metal — color the town lost
    bellyColor = 0xc9a86a,    // warm brass underside / trim
    accentColor = 0xff5da2,   // magic pink: crystal, eye rims, bubbles
    scale = 1,
    includePad = true,
  } = options;

  const group = new THREE.Group();
  group.scale.setScalar(scale);

  const hullMat = new THREE.MeshStandardMaterial({ color: hullColor, roughness: 0.45, metalness: 0.55 });
  const brassMat = new THREE.MeshStandardMaterial({ color: bellyColor, roughness: 0.35, metalness: 0.8 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2b2b33, roughness: 0.8, metalness: 0.3 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf2e6cf, roughness: 0.9 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: accentColor, emissive: accentColor, emissiveIntensity: 1.4,
  });
  const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xf7f3e8, roughness: 0.25 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x14101c, roughness: 0.2 });

  const add = (mesh, x = 0, y = 0, z = 0) => {
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };
  const box = (w, h, d, mat, x, y, z) =>
    add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), x, y, z);
  const ball = (r, mat, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const m = add(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat), x, y, z);
    m.scale.set(sx, sy, sz);
    return m;
  };

  // --- cul-de-sac pad: the most normal place in America, magic zeppelin parked in it
  if (includePad) {
    const asphalt = new THREE.MeshStandardMaterial({ color: 0x55555c, roughness: 1 });
    const pad = add(new THREE.Mesh(new THREE.CylinderGeometry(9.5, 9.5, 0.12, 40), asphalt), 0, 0.06, 0);
    pad.receiveShadow = true;
    const curb = add(new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.16, 8, 48),
      new THREE.MeshStandardMaterial({ color: 0x9a9aa2, roughness: 1 })), 0, 0.14, 0);
    curb.rotation.x = Math.PI / 2;
  }

  // --- hull: oval zeppelin body, long axis = X. Front (eyes/ramp) at -X,
  //     buildables/danger end at +X, shop faces +Z.
  const hull = ball(2.6, hullMat, 0, 3.4, 0, 2.05, 1, 1.05);   // ~10.7 long, 5.2 tall
  ball(2.45, brassMat, 0.2, 2.75, 0, 1.95, 0.82, 0.98);        // brass belly
  // hull ribs (the segmented look in the sketch)
  for (const x of [-3.4, -1.7, 0, 1.7, 3.4]) {
    const rib = add(new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.07, 8, 40), brassMat), x, 3.4, 0);
    rib.rotation.y = Math.PI / 2;
    rib.scale.set(1, 1, 1.05);
  }
  // portholes along the side
  for (const x of [-2.6, -0.9, 2.6, 4.0]) {
    const ring = add(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 8, 20), brassMat), x, 3.9, 2.62);
    ball(0.27, glowMat, x, 3.9, 2.6, 1, 1, 0.35);
    ring.rotation.x = 0.15;
  }

  // --- EYES at the front (-X): the lookout looks out through these.
  const pupils = [];
  for (const [y, z, r] of [[4.15, 1.15, 0.72], [4.35, -0.85, 0.55], [3.35, 1.85, 0.42]]) {
    ball(r, eyeWhite, -4.85, y, z, 0.55, 1, 1);
    const rim = add(new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, 0.07, 8, 28), glowMat), -5.05, y, z);
    rim.rotation.y = Math.PI / 2;
    const pupil = ball(r * 0.42, pupilMat, -5.28, y, z, 0.4, 1, 1);
    pupil.userData.home = { y, z };
    pupils.push(pupil);
  }

  // --- trunk / pipe from the face to a bubble chimney (sketch, far left)
  const pipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-5.1, 3.3, 0.9),
    new THREE.Vector3(-6.1, 3.0, 1.1),
    new THREE.Vector3(-6.7, 3.7, 1.2),
    new THREE.Vector3(-6.8, 4.5, 1.2),
  ]);
  add(new THREE.Mesh(new THREE.TubeGeometry(pipeCurve, 24, 0.26, 10), brassMat));
  const chimney = add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.3, 0.7, 14), darkMat), -6.8, 4.85, 1.2);
  chimney.rotation.z = 0.06;
  // magic bubbles drifting out of the chimney
  const bubbleMat = new THREE.MeshStandardMaterial({
    color: accentColor, emissive: accentColor, emissiveIntensity: 0.8,
    transparent: true, opacity: 0.55,
  });
  const bubbles = [];
  for (let i = 0; i < 7; i++) {
    const b = ball(0.14 + (i % 3) * 0.07, bubbleMat.clone(), -6.8, 5.3 + i * 0.45, 1.2);
    b.userData.phase = i / 7;
    bubbles.push(b);
  }

  // --- coiled tubes on top (the big loops in the sketch)
  for (const [x, r, tilt] of [[-1.5, 1.25, 0.25], [0.7, 1.05, -0.2], [2.6, 0.8, 0.35]]) {
    const coil = add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.3, 12, 32), brassMat), x, 5.9, -0.3);
    coil.rotation.set(0.35, tilt, 0.15);
    const coil2 = add(new THREE.Mesh(new THREE.TorusGeometry(r * 0.72, 0.24, 12, 28), hullMat), x + 0.25, 6.15, -0.15);
    coil2.rotation.set(0.5, tilt + 0.3, -0.1);
  }

  // --- fins: top sail + side fins + tail fins with the diamond crystal
  const fin = (x, y, z, len, wid, rx, ry, rz) => {
    const f = add(new THREE.Mesh(new THREE.ConeGeometry(wid, len, 4), hullMat), x, y, z);
    f.scale.z = 0.16;
    f.rotation.set(rx, ry, rz);
    return f;
  };
  fin(1.2, 7.1, -0.6, 3.4, 1.15, 0, 0, -1.15);          // top sail, swept back
  fin(3.4, 3.6, 2.9, 2.6, 0.85, 1.25, 0, -0.5);        // side fin, shop side
  fin(3.4, 3.6, -2.9, 2.6, 0.85, -1.25, 0, -0.5);      // side fin, far side
  fin(6.3, 4.6, 0, 3.0, 0.95, 0, 0, -1.35);            // tail fin up
  fin(6.3, 2.4, 0, 3.0, 0.95, 0, 0, -1.8);             // tail fin down
  const crystal = add(new THREE.Mesh(new THREE.OctahedronGeometry(0.55), glowMat.clone()), 7.15, 3.5, 0);
  crystal.scale.set(1.5, 0.75, 0.4);

  // --- landing legs
  for (const [x, z] of [[-3.2, 1.5], [-3.2, -1.5], [3.2, 1.5], [3.2, -1.5]]) {
    const leg = add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 2.1, 10), darkMat), x, 1.15, z);
    leg.rotation.z = x < 0 ? 0.14 : -0.14;
    leg.rotation.x = z > 0 ? -0.14 : 0.14;
    ball(0.34, brassMat, x * 1.06, 0.22, z * 1.12, 1.25, 0.45, 1.25); // foot pad
  }

  // --- boarding ramp, front-left, with the triangle markings from the sketch
  const ramp = box(3.4, 0.18, 1.9, brassMat, -6.15, 1.15, -0.4);
  ramp.rotation.z = 0.52;
  for (const [dx, dz] of [[-0.8, 0.35], [0.15, -0.3], [0.95, 0.3]]) {
    const triShape = new THREE.Shape();
    triShape.moveTo(-0.22, -0.18); triShape.lineTo(0.22, -0.18); triShape.lineTo(0, 0.24);
    triShape.closePath();
    const tri = new THREE.Mesh(new THREE.ShapeGeometry(triShape), glowMat);
    tri.position.set(dx, 0.11, dz);
    tri.rotation.x = -Math.PI / 2;
    ramp.add(tri);
  }
  // hatch the ramp leads to
  box(0.16, 1.9, 1.5, darkMat, -5.05, 2.75, -0.4);

  // --- SHOP: awning + counter on the +Z wall, mid-ship (first shop location)
  const awning = new THREE.Group();
  awning.position.set(0.6, 4.35, 2.55);
  group.add(awning);
  const canopy = new THREE.Mesh(
    new THREE.CylinderGeometry(1.9, 1.9, 3.6, 18, 1, true, 0, Math.PI * 0.62),
    new THREE.MeshStandardMaterial({ color: 0xb8452f, roughness: 0.85, side: THREE.DoubleSide })
  );
  canopy.rotation.set(0, 0, Math.PI / 2);
  canopy.rotation.y = Math.PI / 2;
  canopy.position.set(0, 0.25, 0.55);
  awning.add(canopy);
  for (let i = 0; i < 7; i++) {  // scalloped edge
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 10), creamMat);
    s.position.set(-1.62 + i * 0.54, -0.62, 2.18);
    s.scale.set(1, 0.75, 0.5);
    awning.add(s);
  }
  // SHOP sign (canvas text, no font files needed)
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 160;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f2e6cf'; ctx.fillRect(0, 0, 512, 160);
    ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = 10; ctx.strokeRect(8, 8, 496, 144);
    ctx.fillStyle = '#2b2b33';
    ctx.font = 'bold 96px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('SHOP', 256, 86);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.78, 0.1),
      new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), roughness: 0.8 })
    );
    sign.position.set(0.6, 5.35, 2.95);
    sign.rotation.x = -0.12;
    group.add(sign);
  }
  // counter stall under the awning
  box(3.3, 0.18, 1.25, brassMat, 0.6, 1.95, 3.55);                 // counter top
  box(3.0, 1.55, 1.0, darkMat, 0.6, 1.1, 3.45);                    // stall body
  for (const dx of [-1.55, 1.55]) box(0.14, 2.6, 0.14, darkMat, 0.6 + dx, 2.5, 4.05); // posts
  for (let i = 0; i < 4; i++) ball(0.17, glowMat, -0.55 + i * 0.75, 2.25, 3.55);     // goods on counter

  // --- BUILDABLES at the right (+X) end: bench + shield taking shape.
  //     Parts appear here as players collect them — the progress museum.
  const bench = box(2.4, 0.2, 1.2, darkMat, 5.6, 1.35, 1.9);
  bench.rotation.y = -0.35;
  for (const [dx, dz] of [[-0.95, 0.4], [0.95, 0.4], [-0.95, -0.4], [0.95, -0.4]]) {
    box(0.14, 1.3, 0.14, brassMat, 5.6 + dx, 0.68, 1.9 + dz);
  }
  const shield = add(new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.14, 24), brassMat), 5.35, 2.15, 1.75);
  shield.rotation.set(0.35, -0.35, 0);
  ball(0.22, glowMat, 5.35, 2.28, 1.92, 1, 1, 0.6);                // shield boss
  box(0.9, 0.55, 0.65, creamMat, 6.35, 1.72, 2.15);                // crate of parts
  const dangerLamp = ball(0.16, glowMat.clone(), 5.6, 3.15, 1.9);
  box(0.08, 1.7, 0.08, darkMat, 5.6, 2.3, 1.9);                    // lamp post

  // --- upper-deck eye lookout marker (front, second level).
  //     Interior perch: position your camera/player here to look out the eyes.
  const lookoutRing = add(new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.06, 8, 28), glowMat), -4.55, 4.2, 0.15);
  lookoutRing.rotation.y = Math.PI / 2;

  // --- anchors (local space; use the *World helpers after positioning)
  const anchors = {
    spawnPoints: [
      new THREE.Vector3(-7.6, 0.2, -0.4),   // foot of the ramp
      new THREE.Vector3(-6.4, 0.2, 2.2),
      new THREE.Vector3(-6.4, 0.2, -3.0),
      new THREE.Vector3(-2.5, 0.2, 5.2),    // near the shop
    ],
    shopPoint: new THREE.Vector3(0.6, 1.6, 4.7),        // stand here to buy
    buildablePoint: new THREE.Vector3(5.6, 1.4, 3.3),   // danger end
    eyeLookout: new THREE.Vector3(-4.55, 4.2, 0.15),    // inside, behind the eyes
    rampTop: new THREE.Vector3(-4.9, 2.4, -0.4),
  };
  const toWorld = (v) => { group.updateMatrixWorld?.(true); return group.localToWorld(v.clone()); };

  // --- idle life: breathing hull, wandering pupils, rising bubbles, pulsing crystal
  function update(t) {
    const breathe = 1 + Math.sin(t * 0.9) * 0.012;
    hull.scale.set(2.05, breathe, 1.05 * breathe);
    for (let i = 0; i < pupils.length; i++) {
      const p = pupils[i];
      p.position.y = p.userData.home.y + Math.sin(t * 0.6 + i * 1.7) * 0.09;
      p.position.z = p.userData.home.z + Math.cos(t * 0.45 + i * 2.3) * 0.11;
    }
    for (const b of bubbles) {
      const k = (t * 0.14 + b.userData.phase) % 1;
      b.position.y = 5.3 + k * 3.2;
      b.position.x = -6.8 + Math.sin((k + b.userData.phase) * 9) * 0.28 - k * 0.7;
      b.material.opacity = 0.55 * (1 - k);
    }
    crystal.rotation.y = t * 0.8;
    crystal.material.emissiveIntensity = 1.25 + Math.sin(t * 2.2) * 0.45;
    dangerLamp.material.emissiveIntensity = 1.1 + Math.sin(t * 3.4) * 0.7; // danger end blinks
    awning.rotation.x = Math.sin(t * 1.3) * 0.015;
  }

  return {
    group,
    anchors,
    update,
    getSpawnPointWorld: (i = 0) => toWorld(anchors.spawnPoints[i % anchors.spawnPoints.length]),
    getShopPointWorld: () => toWorld(anchors.shopPoint),
    getBuildablePointWorld: () => toWorld(anchors.buildablePoint),
    getEyeLookoutWorld: () => toWorld(anchors.eyeLookout),
  };
}
