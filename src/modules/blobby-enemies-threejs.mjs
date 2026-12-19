// Dream Jammers — blobby enemies (from Colin's Dec 17 sketch)
// Blobby and zany, per his call. Two enemies, no model files, no textures:
//
//   createHexSlug(THREE)  — top sketch: long slug body, two hexagon eyes on
//                           stalks, claw arms out front, bubbles trailing off.
//   createMawBlob(THREE)  — bottom sketch: round lumpy body that is mostly
//                           mouth, one big eye, skinny stick arms with
//                           three-finger hands, bubbles trailing off.
//
// Both are purple/red so they pop against the drained gray town, and both
// animate with squash-and-stretch in update(t) — no rigging needed.
// Save "horrific" for the color-drainer boss.
//
// Usage:
//   import { createHexSlug, createMawBlob } from './blobby-enemies-threejs.mjs';
//   const slug = createHexSlug(THREE);
//   slug.group.position.copy(house.getSpawnPointWorld());
//   scene.add(slug.group);
//   // in your render loop:
//   slug.update(clock.getElapsedTime());
//
// Options: bodyColor, accentColor, scale, phase (so a crowd doesn't pulse
// in unison — pass Math.random() * Math.PI * 2 per enemy).

function materials(THREE, bodyColor, accentColor) {
  return {
    body: new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.55 }),
    accent: new THREE.MeshStandardMaterial({
      color: accentColor, emissive: accentColor, emissiveIntensity: 0.55, roughness: 0.4,
    }),
    white: new THREE.MeshStandardMaterial({ color: 0xf5f0ff, roughness: 0.35 }),
    black: new THREE.MeshBasicMaterial({ color: 0x12041f }),
    bubble: new THREE.MeshStandardMaterial({
      color: accentColor, transparent: true, opacity: 0.45, roughness: 0.15,
    }),
  };
}

function sphere(THREE, parent, mat, r, x, y, z, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 16), mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  parent.add(m);
  return m;
}

// A trailing row of shrinking bubbles, like the sketch's dotted wake.
function bubbleTrail(THREE, parent, mat, start, dir, count = 5) {
  const bubbles = [];
  for (let i = 0; i < count; i++) {
    const r = 0.16 * (1 - i / (count + 1)) + 0.03;
    const b = sphere(THREE, parent, mat, r,
      start[0] + dir[0] * i * 0.34,
      start[1] + dir[1] * i * 0.22 + Math.sin(i * 1.7) * 0.06,
      start[2] + dir[2] * i * 0.34);
    bubbles.push(b);
  }
  return bubbles;
}

export function createHexSlug(THREE, options = {}) {
  const {
    bodyColor = 0x7b2ff7, accentColor = 0xff2e63, scale = 1, phase = 0,
  } = options;
  const mat = materials(THREE, bodyColor, accentColor);
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  // Long slug body: overlapping lumps, tall at the head, tapering to a tail.
  // Faces +Z, tail trails to -Z.
  const lumps = [
    [0.62, 0, 0.72, 0.55], [0.58, 0, 0.62, 0.05], [0.52, 0, 0.52, -0.45],
    [0.44, 0, 0.44, -0.9], [0.34, 0, 0.36, -1.3], [0.24, 0, 0.28, -1.65],
  ];
  for (const [r, x, y, z] of lumps) sphere(THREE, body, mat.body, r, x, y, z, 1, 0.92, 1.15);
  // Flat slug foot underneath.
  sphere(THREE, body, mat.accent, 0.6, 0, 0.14, -0.5, 1.05, 0.28, 2.6);
  // Spots down the back.
  for (const [y, z] of [[1.18, 0.1], [1.02, -0.45], [0.84, -0.9], [0.64, -1.3]]) {
    sphere(THREE, body, mat.accent, 0.11, 0.22, y, z, 1, 0.5, 1);
    sphere(THREE, body, mat.accent, 0.09, -0.26, y - 0.08, z - 0.18, 1, 0.5, 1);
  }

  // Hexagon eyes on stalks — the signature. One higher than the other,
  // like the sketch.
  const eyes = [];
  for (const [x, h, r] of [[-0.34, 0.85, 0.34], [0.3, 0.5, 0.28]]) {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, h, 10), mat.body);
    stalk.position.set(x, 1.15 + h / 2, 0.62);
    stalk.rotation.z = -x * 0.5;
    body.add(stalk);
    const eye = new THREE.Group();
    eye.position.set(x * 1.35, 1.25 + h, 0.66);
    const hex = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.14, 6), mat.white);
    hex.rotation.x = Math.PI / 2;
    eye.add(hex);
    sphere(THREE, eye, mat.black, r * 0.42, 0, 0, 0.09, 1, 1, 0.55);
    sphere(THREE, eye, mat.white, r * 0.14, r * 0.16, r * 0.18, 0.16, 1, 1, 0.5);
    body.add(eye);
    eyes.push(eye);
  }

  // Small round "o" mouth.
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.05, 10, 20), mat.black);
  mouth.position.set(0, 0.62, 1.14);
  body.add(mouth);

  // Claw arms reaching out front.
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(s * 0.5, 0.55, 0.75);
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.95, 10), mat.body);
    limb.position.set(s * 0.22, -0.1, 0.35);
    limb.rotation.set(1.15, 0, s * 0.55);
    arm.add(limb);
    // Two curved claw fingers (cones) at the end.
    for (const f of [-0.16, 0.16]) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.42, 10), mat.accent);
      claw.position.set(s * 0.48 + f, -0.28, 0.82);
      claw.rotation.set(1.9, 0, f * 2.2);
      arm.add(claw);
    }
    body.add(arm);
    arms.push(arm);
  }

  const bubbles = bubbleTrail(THREE, group, mat.bubble, [0.35, 1.9, -0.2], [0.55, 0.5, -0.8]);

  group.scale.setScalar(scale);
  return {
    group,
    update(t) {
      const p = t * 3.2 + phase;
      // Inchworm squash-and-stretch: body lengthens, then bunches.
      body.scale.set(1 - Math.sin(p) * 0.06, 1 + Math.sin(p) * 0.09, 1 + Math.cos(p) * 0.1);
      body.position.y = Math.abs(Math.sin(p)) * 0.07;
      eyes[0].rotation.z = Math.sin(t * 1.7 + phase) * 0.14;
      eyes[1].rotation.z = Math.cos(t * 1.9 + phase) * 0.14;
      arms[0].rotation.x = Math.sin(p) * 0.22;
      arms[1].rotation.x = Math.sin(p + Math.PI) * 0.22;
      bubbles.forEach((b, i) => { b.position.y += Math.sin(t * 2.4 + i + phase) * 0.0016; });
    },
  };
}

export function createMawBlob(THREE, options = {}) {
  const {
    bodyColor = 0xff2e63, accentColor = 0x7b2ff7, scale = 1, phase = 0,
  } = options;
  const mat = materials(THREE, bodyColor, accentColor);
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  // Lumpy round body: a ring of bumps around a big open mouth. Faces +Z.
  sphere(THREE, body, mat.body, 0.78, 0, 0.95, -0.12, 1, 1, 0.88);
  const bumps = 9;
  for (let i = 0; i < bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    sphere(THREE, body, mat.body, 0.34,
      Math.cos(a) * 0.62, 0.95 + Math.sin(a) * 0.62, 0.28);
  }
  // The mouth: dark hollow disc ringed with teeth.
  const maw = new THREE.Mesh(new THREE.CircleGeometry(0.5, 28), mat.black);
  maw.position.set(0, 0.92, 0.55);
  body.add(maw);
  const teeth = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.26, 8), mat.white);
    tooth.position.set(Math.cos(a) * 0.46, 0.92 + Math.sin(a) * 0.46, 0.58);
    tooth.rotation.z = a + Math.PI / 2; // point inward
    body.add(tooth);
    teeth.push(tooth);
  }

  // One big eye above the mouth.
  const eye = new THREE.Group();
  eye.position.set(0.08, 1.62, 0.5);
  sphere(THREE, eye, mat.white, 0.27, 0, 0, 0, 1, 1, 0.7);
  sphere(THREE, eye, mat.accent, 0.15, 0, 0, 0.14, 1, 1, 0.55);
  sphere(THREE, eye, mat.black, 0.08, 0, 0, 0.22, 1, 1, 0.5);
  body.add(eye);

  // Skinny stick arms with three-finger hands, waving.
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(s * 0.78, 1.05, 0.05);
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.85, 8), mat.accent);
    limb.position.set(s * 0.42, 0.08, 0);
    limb.rotation.z = s * (Math.PI / 2 - 0.22);
    arm.add(limb);
    const hand = new THREE.Group();
    hand.position.set(s * 0.88, 0.26, 0);
    sphere(THREE, hand, mat.accent, 0.13, 0, 0, 0, 1.15, 0.85, 0.6);
    for (const f of [-0.55, 0, 0.55]) {
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.34, 8), mat.accent);
      finger.position.set(s * 0.14 + Math.sin(f) * 0.12, 0.16 + Math.cos(f) * 0.05, 0);
      finger.rotation.z = -s * 0.5 - f;
      hand.add(finger);
    }
    arm.add(hand);
    body.add(arm);
    arms.push(arm);
  }

  const bubbles = bubbleTrail(THREE, group, mat.bubble, [0.55, 1.95, -0.1], [0.6, 0.45, -0.7], 4);

  group.scale.setScalar(scale);
  return {
    group,
    update(t) {
      const p = t * 2.6 + phase;
      // Bouncy hop with squash on landing.
      const hop = Math.abs(Math.sin(p));
      body.position.y = hop * 0.34;
      body.scale.set(1 + (1 - hop) * 0.1, 1 - (1 - hop) * 0.13, 1 + (1 - hop) * 0.1);
      body.rotation.z = Math.sin(p) * 0.07;
      // Mouth chomps: teeth ring pulses in and out.
      const chomp = 1 + Math.sin(t * 5.2 + phase) * 0.08;
      teeth.forEach((tooth, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        tooth.position.set(Math.cos(a) * 0.46 * chomp, 0.92 + Math.sin(a) * 0.46 * chomp, 0.58);
      });
      eye.position.x = 0.08 + Math.sin(t * 1.3 + phase) * 0.07;
      arms[0].rotation.z = Math.sin(t * 3.4 + phase) * 0.35;
      arms[1].rotation.z = Math.sin(t * 3.4 + phase + Math.PI) * 0.35;
      bubbles.forEach((b, i) => { b.position.y += Math.sin(t * 2.6 + i + phase) * 0.0016; });
    },
  };
}
