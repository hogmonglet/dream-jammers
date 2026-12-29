// No external models, no textures, no outlines. Flat materials.
//
// PROPORTION AUTHORITY: Colin's turnaround sheet (front / three-quarter / side / back).
// Every dimension below is derived from pixel measurements on that sheet:
//   floor y = 606px (relative to the hair tip), body centreline x = 186px (front view)
//   1 px on the sheet = PX world units.  H(py) = height above floor, X(px) = lateral offset.
// If this build and the sheet disagree, change the numbers here, not the sheet.
//
// import { createZombie } from './zombie-modular-threejs.mjs';
// const z = createZombie(THREE);  scene.add(z.group);
// each frame: z.update(time, dt, 'idle' | 'walk');
// z.parts = { root, hips, torso, head, upperArmL, upperArmR, forearmHandL, forearmHandR, legL, legR, shorts }
// Every part is a Group whose origin is its joint (hips, neck, shoulders, elbows).
// Every mesh carries mesh.userData.part = '<partName>' for hit-zone lookups (Prompt 2).
// The zombie faces +z.

// ===================== RECOIL TUNING (localized per-part layer) =====================
// Every number that decides how a hit FEELS lives here. Angles are peak radians, positions peak world units.
const RECOIL = {
  springTime: 0.22,        // seconds for a joint to swing back (spec: 150-300 ms)
  damping: 0.5,            // 0 = rings forever, 1 = no overshoot. ~0.5 gives a little flesh wobble
  neighborShare: 0.3,      // fraction of the impulse the adjacent parts receive
  bodyNudge: 1.0,          // legacy whole-body shove from Prompt 2 (1 = unchanged, 0 = purely per-part)
  twist: 0.45,             // how much a side-on shot twists the part (vs. pushing it back)
  partMul: { head: 1.8, torso: 0.8, upperArmL: 1.2, upperArmR: 1.2, forearmHandL: 1.4, forearmHandR: 1.4, legL: 1.0, legR: 1.0 },
  buckle: { drop: 0.06, flex: 0.5, time: 0.3 },   // leg hit: hips dip and the leg swings forward, breaking stride
  weapon: {
    pistol:  { rot: 0.46, pos: 0.045, jitter: 0.0,  stagger: 0.0,  dip: 0.0  },   // small twitch
    smg:     { rot: 0.15, pos: 0.014, jitter: 0.9, stagger: 0.0,  dip: 0.0  },   // rapid small kicks that stack into a shudder
    shotgun: { rot: 1.40, pos: 0.140, jitter: 0.0,  stagger: 0.55, dip: 0.7  },   // big snap + brief stagger (speed dips by `dip`)
    supershotgun: { rot: 2.1, pos: 0.22, jitter: 0.0, stagger: 0.85, dip: 0.9 },
    melee:   { rot: 0.9,  pos: 0.10, jitter: 0.0,  stagger: 0.5,  dip: 0.8  },   // shove
  },
};
// ===================== SHOTGUN CARVE TUNING (Prompt 4) =====================
// Pellets that land within `mergeRadius` of each other merge into ONE circular carve. Carve radius grows with pellet count.
// Every chunk of that region whose centre is inside the radius is knocked out at once. (Godot: swap for real CSG subtraction.)
const CARVE = {
  mergeRadius: 0.2,       // pellets closer than this to a cluster's first pellet join that cluster (one blast = one hole)
  baseRadius: 0.045,       // radius of a 1-pellet carve
  perPellet: 0.02,        // extra radius per additional pellet
  maxRadius: 0.14,        // cap, so a point-blank blast is one big hole, not the whole torso
  depth: 0.11,            // how far past the hit surface the carve reaches along the shot (front shell only, not through to the back)
  throughRange: 4.0,      // ...and only if the shot started this close (distance along the pellet ray, world units)
  throughPellets: 6,      // this many pellets in one cluster (point blank) punches through and carves the back shell too
  exitRadius: 0.65,       // exit carve radius as a fraction of the entry carve (spec 60-70%)
  exitDepth: 0.32,        // how far along the shot the exit carve can reach
  superMul: 1.55,         // super shotgun: carve radius x this, deeper, longer hitstop
  chunkSlack: 0.035,      // a chunk counts as inside if its centre is within radius + this
  hitstop: 0.04,          // seconds of freeze on a carve (spec: 40 ms)
  kickCap: 28,            // caps the legacy whole-body shove so a full blast launches him but does not teleport him
  power: 1.35,            // how hard knocked-out chunks are thrown
};
const NEIGHBORS = { head: ['torso'], torso: ['head', 'upperArmL', 'upperArmR'], upperArmL: ['torso', 'forearmHandL'], upperArmR: ['torso', 'forearmHandR'],
  forearmHandL: ['upperArmL'], forearmHandR: ['upperArmR'], legL: ['torso'], legR: ['torso'] };
const LEVER_UP = new Set(['head', 'torso']);       // these stick up from their joint, the rest hang down

const PX = 0.00375;                    // world units per sheet pixel (crown to floor ~1.9)
const H = py => (606 - py) * PX;       // sheet y -> height above floor
const X = px => (px - 186) * PX;       // sheet x -> lateral offset from centreline

const PALETTE = {       // desaturated "drained dream" monster palette (Dec 20 turnaround). Heroes / dream-tech stay fully saturated.
  skin: 0xC480A7,        // muted mauve (196,128,167)
  skinDark: 0x98577E,    // creases, chunk interiors, stump caps (152,87,126)
  eye: 0xFBE28D,         // eyes stay saturated yellow (251,226,141)
  shorts: 0x88BAA8,      // soft mint (136,186,168)
  shortsDark: 0x638B7F,
  cord: 0xD3E8E0,
  mouth: 0x5C2B48,
  tooth: 0xF4EAF0,
  hair: 0x4A2440,
};
// per-zombie palette jitter lives inside this muted range (HSL): saturation is clamped so nobody drifts back toward neon
const PALETTE_VARIATION = { hue: 0.03, sat: 0.07, lit: 0.07, skinSat: [0.22, 0.46], shortsHue: 0.05, shortsSat: [0.14, 0.34] };

// Re-fit against the full-resolution sheet (Dec 20): 1 full-res px = 0.00335 world, floor at py 679.
//   waist (narrowest) py 426 -> 0.848, shoulder bar py 318 -> 1.21, shorts top py 456 -> 0.747, chin py 264 -> 1.39
const HIPS = 0.5015, WAIST = 0.3465, SH = 0.361, HEAD_Y = 0.6295;   // hips height; waist above hips; shoulders above waist; head joint above waist
const DIMS = {
  height: H(100),            // crown of skull
  eyeTop: H(51),
  hipHeight: HIPS,
  shoulderHeight: HIPS + WAIST + SH,
  shoulderHalfWidth: 0.19,
  footLength: 106 * PX,
  upperArm: 0.32, forearm: 0.29,
};

// ---- performance + death tuning ----
const QUALITY = { detail: 1, particles: 1, decalMax: 40, merge: true };   // detail scales sphere/cylinder segments; particles scales hit bursts
// Death: every kill ragdolls. slide = launch speed along the shot, lift = upward launch, spin = topple speed, fr = ground friction
const RAGDOLL = { gravity: 20, airDrag: 0.5,
  shotgun: { slide: 7.5, lift: 4.6, spin: 7, fr: 2.6 },
  supershotgun: { slide: 11, lift: 6.2, spin: 9, fr: 2.4 },
  pistol:  { slide: 1.6, lift: 0,   spin: 1.2, fr: 3 },
  smg:     { slide: 1.3, lift: 0,   spin: 1.0, fr: 3 },
  headshot: { slide: 1.4, lift: 0,  spin: 1.0, fr: 3 },
  fadeStart: 3.0, fadeTime: 1.5, sink: 0.6 };   // corpses fade out while sinking, with a puff of colour particles
// loose arms: spring stiffness k / damping c (lower k = floppier), plus how much torso twist, sway and hip bounce throw them around
const LOOSE = { upper: { k: 26, c: 3.2 }, fore: { k: 20, c: 2.6 }, twist: 2.2, swing: 1.4, bounce: 0.7 };
// Siphon-drained zombies are brittle: these scale how much easier chunks tear out, carves widen and limbs let go at drain = 1
const BRITTLE = { thresh: 0.75, dmg: 1.5, carve: 0.6, limb: 2.2 };
const GEO = new Map();
const gc = (k, f) => { let g = GEO.get(k); if (!g) { g = f(); GEO.set(k, g); } return g; };
const sg = (n, min) => Math.max(min, Math.round(n * QUALITY.detail));
function createZombie(THREE, opts = {}) {
  const C = PALETTE;
  const mat = c => (opts.toon
    ? new THREE.MeshToonMaterial({ color: c })
    : new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
  const mats = {};
  const M = (k, pn = 'x') => { const id = pn + ':' + k; return mats[id] || (mats[id] = mat(C[k])); };

  // ---- per-zombie variation: gait, lurch, sway, arm swing, palette ----
  let sd0 = (opts.seed != null ? opts.seed : Math.random() * 1e9) >>> 0;
  const rnd = () => { sd0 = (sd0 * 1664525 + 1013904223) >>> 0; return sd0 / 4294967296; };
  const VAR = { speed: 0.82 + rnd() * 0.4, lurch: 0.12 + rnd() * 0.4, o1: rnd() * 6.28, o2: rnd() * 6.28, skew: (rnd() - 0.5) * 1.3, limp: (rnd() < 0.35 ? (rnd() - 0.5) * 0.7 : (rnd() - 0.5) * 0.16),
    arm: 0.5 + rnd() * 1.3, spread: (rnd() - 0.5) * 0.22, sway: 0.01 + rnd() * 0.045, swayF: 0.5 + rnd() * 0.8, headTilt: (rnd() - 0.5) * 0.35, nextStumble: 1 + rnd() * 5, stumbling: 0,
    hue: (rnd() - 0.5) * 2 * PALETTE_VARIATION.hue, sat: (rnd() - 0.5) * 2 * PALETTE_VARIATION.sat, lit: (rnd() - 0.5) * 2 * PALETTE_VARIATION.lit, shortsHue: (rnd() - 0.5) * 2 * PALETTE_VARIATION.shortsHue };
  const group = new THREE.Group();
  const parts = {};
  const mk = (name, parent, x = 0, y = 0, z = 0) => {
    const g = new THREE.Group(); g.name = name; g.position.set(x, y, z); parent.add(g); parts[name] = g; return g;
  };
  const tag = (m, part) => { m.userData.part = part; return m; };

  // --- primitive helpers -------------------------------------------------
  const ell = (part, r, sx, sy, sz, key, x, y, z) => {
    const m = tag(new THREE.Mesh(gc('S' + sg(20, 8) + ':' + sg(14, 5), () => new THREE.SphereGeometry(1, sg(20, 8), sg(14, 5))), M(key, part.name)), part.name);
    m.scale.set(r * sx, r * sy, r * sz); m.position.set(x, y, z); m.userData.key = key; part.add(m); return m;
  };
  const Y = new THREE.Vector3(0, 1, 0);
  // tapered cylinder between two points (local space of `part`)
  const seg = (part, a, b, r0, r1, key) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
    const m = tag(new THREE.Mesh(gc('C' + r1 + ',' + r0 + ',' + len + ',' + sg(10, 5), () => new THREE.CylinderGeometry(r1, r0, len, sg(10, 5), 1)), M(key, part.name)), part.name);
    m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(Y, d.normalize()); m.userData.key = key; part.add(m); return m;
  };
  const cone = (part, a, b, r, key) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
    const m = tag(new THREE.Mesh(gc('K' + r + ',' + len + ',' + sg(8, 4), () => new THREE.ConeGeometry(r, len, sg(8, 4))), M(key, part.name)), part.name);
    m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(Y, d.normalize()); m.userData.key = key; part.add(m); return m;
  };

  // ======================= HIERARCHY =======================
  const root = mk('root', group);
  const hips = mk('hips', root, 0, HIPS, 0);                 // pelvis joint
  const torso = mk('torso', hips, 0, WAIST, 0);                 // origin at the narrow waist (h ~ 1.0)
  const head = mk('head', torso, 0, HEAD_Y, 0.09);               // origin at the neck / skull join
  const upperArmL = mk('upperArmL', torso, -DIMS.shoulderHalfWidth, SH, -0.07);   // shoulders
  const upperArmR = mk('upperArmR', torso, DIMS.shoulderHalfWidth, SH, -0.07);
  const forearmHandL = mk('forearmHandL', upperArmL, 0, -DIMS.upperArm, 0);           // elbows
  const forearmHandR = mk('forearmHandR', upperArmR, 0, -DIMS.upperArm, 0);
  const legL = mk('legL', hips, -0.105, 0, 0);                  // hips
  const legR = mk('legR', hips, 0.105, 0, 0);
  const shorts = mk('shorts', hips, 0, 0, 0);

  // ======================= TORSO =======================
  // Paper-thin from the side (depth ~0.17 at the ribs), wide shoulder bar from the front.
  // (the rib cage is built from chunks, see CHUNK CLUSTERS below)
  ell(torso, 0.08, 0.6, 1.7, 0.5, 'skin', 0, -0.04, 0);                      // waist (very thin)
  ell(torso, 0.09, 1.2, 1.1, 0.7, 'skin', 0, -0.27, 0);                      // pelvis (under the shorts)
  seg(torso, [-0.245, SH, -0.045], [0.245, SH, -0.045], 0.03, 0.03, 'skin');       // shoulder bar
  for (const s of [-1, 1]) ell(torso, 0.045, 1, 1, 0.9, 'skin', s * 0.245, SH, -0.045);
  seg(torso, [0, SH + 0.02, -0.04], [0, HEAD_Y, 0.09], 0.028, 0.024, 'skin');         // long thin neck, tilted forward
  // collar bones + ribs + sternum in darker pink (the sheet's shading lines)
  for (const s of [-1, 1]) seg(torso, [s * 0.01, SH - 0.02, 0.066], [s * 0.19, SH + 0.02, 0.055], 0.009, 0.009, 'skinDark');
  seg(torso, [0, SH - 0.03, 0.074], [0, 0.08, 0.06], 0.007, 0.007, 'skinDark');
  for (let i = 0; i < 4; i++) {
    const rib = tag(new THREE.Mesh(new THREE.TorusGeometry(0.105 - i * 0.006, 0.006, 6, 18, Math.PI), M('skinDark', 'torso')), 'torso');
    rib.position.set(0, 0.27 - i * 0.05, 0.062); rib.rotation.z = Math.PI; rib.scale.set(1, 0.45, 1); rib.userData.key = 'skinDark'; torso.add(rib);
  }
  // back: spine bumps + shoulder blades
  for (let i = 0; i < 7; i++) ell(torso, 0.013, 1, 1, 1, 'skinDark', 0, 0.02 + i * 0.045, -0.15);
  for (const s of [-1, 1]) ell(torso, 0.06, 0.9, 1.5, 0.3, 'skinDark', s * 0.1, 0.26, -0.15);

  // ======================= CHUNK CLUSTERS (Prompt 3) =======================
  // Torso = 16 chunks (4 rows x 2 columns x front/back shells), head = 8 chunks. Flat pink outside,
  // darker pink inside faces + a dark core behind, so a knocked-out chunk leaves a visible notch.
  const chunksT = [], chunksH = [];
  const chunk = (parent, list, region, c, r, core) => {
    const g = new THREE.Group(); g.name = parent.name; g.position.set(c[0], c[1], c[2]); parent.add(g);
    const body = tag(new THREE.Mesh(gc('CS' + sg(14, 6), () => new THREE.SphereGeometry(1, sg(14, 6), sg(10, 4))), M('skin', parent.name)), parent.name);
    body.scale.set(r[0], r[1], r[2]); body.userData.key = 'skin'; g.add(body);
    const inward = new THREE.Vector3(core[0] - c[0], core[1] - c[1], core[2] - c[2]).normalize();
    const ext = 1 / Math.sqrt((inward.x / r[0]) ** 2 + (inward.y / r[1]) ** 2 + (inward.z / r[2]) ** 2);   // ellipsoid radius along `inward`
    const disc = tag(new THREE.Mesh(gc('CD' + sg(14, 6), () => new THREE.CircleGeometry(1, sg(14, 6))), M('skinDark', parent.name)), parent.name);   // dark inside face
    disc.visible = false; disc.scale.setScalar(Math.min(...r) * 0.85);   // inner face only shows once the chunk is torn out
   g.userData.isChunk = true; disc.position.copy(inward).multiplyScalar(ext * 1.03);
    disc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), inward); g.add(disc);
    const ch = { g, body, disc, region, part: parent.name, out: false }; body.userData.ch = ch; disc.userData.ch = ch; list.push(ch); return ch;
  };
  { const rows = [0.28, 0.21, 0.14, 0.07], hw = [0.19, 0.15, 0.13, 0.08], core = [0, 0.17, 0], zc = [0.04, 0.04, 0.035, 0.025], zr = [0.08, 0.08, 0.07, 0.04], zs = [-0.05, -0.045, -0.03, -0.01];   // chest is deep and sits back, waist is thin (sheet side view)
    rows.forEach((y, i) => { for (const sd of [-1, 1]) for (const fz of [1, -1]) {
      chunk(torso, chunksT, (i < 2 ? 'chest' : 'ribs') + (sd < 0 ? 'L' : 'R'), [sd * hw[i] * 0.5, y, fz * zc[i] + zs[i]], [hw[i] * 0.5 + 0.03, 0.075, zr[i]], core);
    } });
    ell(torso, 0.1, 1.2, 1.9, 0.35, 'skinDark', 0, 0.17, 0);                  // dark core visible through notches
    // shading details (ribs, collar bones, spine, shoulder blades) ride on the nearest chunk so they fly off with it
    for (const m of torso.children.slice()) {
      if (!m.isMesh || m.userData.key !== 'skinDark' || m.userData.ch) continue;
      const side = m.position.z >= 0 ? 1 : -1; let best = null, bd = 1e9;
      for (const c of chunksT) { if (Math.sign(c.g.position.z) !== side) continue; const d = Math.hypot(c.g.position.x - m.position.x, c.g.position.y - m.position.y); if (d < bd) { bd = d; best = c; } }
      if (!best) continue;
      m.position.z += side * 0.012; m.position.sub(best.g.position); best.g.add(m); m.userData.ch = best;
    } }

  // ======================= HEAD =======================
  // narrow skull, huge bulging eyes on top-front, wide gaping mouth, one tooth.
  const hcore = [0, 0.19, 0.0];                                                   // skull = 8 chunks around a dark core
  [['headTop', [0, 0.31, 0.015], [0.105, 0.085, 0.095]], ['headTop', [0, 0.25, 0.06], [0.1, 0.08, 0.06]],
   ['headBack', [0, 0.24, -0.06], [0.12, 0.1, 0.07]], ['headBack', [0, 0.1, -0.06], [0.11, 0.09, 0.07]],
   ['headL', [-0.085, 0.19, 0.0], [0.075, 0.13, 0.1]], ['headR', [0.085, 0.19, 0.0], [0.075, 0.13, 0.1]],
   ['headL', [-0.055, 0.12, 0.065], [0.08, 0.1, 0.065]], ['headR', [0.055, 0.12, 0.065], [0.08, 0.1, 0.065]]]
    .forEach(([rg, c, r]) => chunk(head, chunksH, rg, c, r, hcore));
  ell(head, 0.1, 0.9, 1.5, 0.7, 'skinDark', 0, 0.19, 0);
  ell(head, 0.06, 1.25, 0.85, 1.0, 'skin', 0, -0.02, 0.075);                   // jutting chin
  const eyeL = ell(head, 0.08, 1, 1.05, 0.95, 'eye', -0.115, 0.35, 0.05); // eyes (right one slightly bigger, as drawn)
  const eyeR = ell(head, 0.098, 1, 1.05, 0.95, 'eye', 0.115, 0.365, 0.05);
  const mouth = tag(new THREE.Mesh(new THREE.CircleGeometry(0.1, 24), M('mouth', 'head')), 'head');   // gaping mouth
  mouth.scale.set(1.2, 1.15, 1); mouth.position.set(0, 0.12, 0.14); head.add(mouth);
  const lip = tag(new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.013, 8, 28), M('skinDark', 'head')), 'head');
  lip.scale.set(1.2, 1.15, 1); lip.position.set(0, 0.12, 0.14); head.add(lip);
  cone(head, [-0.03, 0.035, 0.145], [-0.03, 0.095, 0.145], 0.024, 'tooth');   // the one tooth, rising from the lower lip
  const hairBase = [0, 0.33, -0.02];
  [[-0.07, 0.25], [0.0, 0.3], [0.07, 0.23]].forEach(([dx, len]) => seg(head, hairBase, [dx, 0.33 + len, -0.02 - Math.abs(dx) * 0.2], 0.007, 0.002, 'hair'));

  // ======================= ARMS =======================
  // Very long: shoulder to fingertip ~1.2 (hands hang well past the knees). Hands oversized, 4 claws + thumb.
  const finger = (hand, ang, len, side) => {
    const f = new THREE.Group(); f.position.set(side * 0.03, -0.1, 0); f.rotation.z = ang; f.name = hand.name; hand.add(f); (hand.userData.fingers || (hand.userData.fingers = [])).push({ f, ang, tip: null });
    seg(f, [0, 0, 0], [0, -len, 0], 0.03, 0.021, 'skin');
    const tip = new THREE.Group(); tip.position.set(0, -len, 0); tip.rotation.set(-0.3, 0, ang * 1.25); f.add(tip); hand.userData.fingers[hand.userData.fingers.length - 1].tip = tip;
    const m = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.021, len * 0.9, 8), M('skin', hand.name)), hand.name);
    m.position.y = -len * 0.45; tip.add(m);
    const claw = tag(new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.085, 6), M('skinDark', hand.name)), hand.name);
    claw.position.y = -len * 0.9 - 0.035; claw.rotation.x = Math.PI; tip.add(claw);
  };
  const buildArm = (up, fore, side) => {
    ell(up, 0.04, 1, 1, 1, 'skin', 0, 0, 0);                                                // shoulder cap joins the bar
    seg(up, [0, 0, 0], [0, -DIMS.upperArm, 0], 0.03, 0.022, 'skin');                      // thin upper arm
    ell(up, 0.032, 1, 2.2, 0.95, 'skin', 0, -0.1, 0);                                       // slight bicep
    ell(up, 0.034, 1, 1, 1, 'skin', 0, -DIMS.upperArm, 0);                                  // elbow knob
    seg(fore, [0, 0, 0], [0, -DIMS.forearm, 0], 0.05, 0.022, 'skin');                        // forearm tapers to a thin wrist
    ell(fore, 0.062, 1, 1.9, 0.95, 'skin', 0, -0.075, 0);                                    // big muscular upper forearm (sheet)
    const hand = new THREE.Group(); hand.name = fore.name; hand.position.set(0, -DIMS.forearm, 0); fore.add(hand); hand.userData.hand = true;
    ell(hand, 0.09, 1.0, 1.2, 0.45, 'skin', 0, -0.06, 0).userData.part = fore.name;   // palm
    [-0.58, -0.2, 0.2, 0.58].forEach((a, i) => finger(hand, a, 0.12 + (i === 1 || i === 2 ? 0.03 : 0), 0));
    finger(hand, side * 1.0, 0.09, 0);                                                  // thumb
  };
  buildArm(upperArmL, forearmHandL, -1);
  buildArm(upperArmR, forearmHandR, 1);

  // ======================= LEGS =======================
  // Skinny, knee bent forward, long flat splayed feet.
  const buildLeg = (leg, side) => {
    seg(leg, [0, 0, 0], [0, -0.218, 0.06], 0.064, 0.04, 'skin');                        // thigh
    ell(leg, 0.036, 1, 1, 1, 'skin', 0, -0.218, 0.06);                                   // knee
    const knee = new THREE.Group(); knee.position.set(0, -0.218, 0.06); leg.add(knee); leg.userData.knee = knee;                       // knee joint: shin + foot hang off it
    seg(knee, [0, 0, 0], [0, -0.209, -0.072], 0.034, 0.024, 'skin');                // shin
    const ankle = new THREE.Group(); ankle.position.set(0, -0.209, -0.072); ankle.rotation.y = side * 0.6; knee.add(ankle); leg.userData.ankle = ankle; ell(ankle, 0.03, 1, 1, 1, 'skin', 0, 0, 0);   // ankle joint at the shin end; the foot hangs off it, so it cannot separate
    const foot = new THREE.Group(); foot.name = leg.name; foot.position.set(0, -0.033, 0.105); ankle.add(foot);
    ell(foot, 0.1, 0.95, 0.6, 2.0, 'skin', 0, 0, 0).userData.part = leg.name;           // long flat foot (~0.4 long)
    for (let i = 0; i < 3; i++) ell(foot, 0.026, 1, 0.9, 1, 'skin', (i - 1) * 0.045, -0.002, 0.2 - Math.abs(i - 1) * 0.015);
    leg.rotation.z = side * 0.08;
  };
  buildLeg(legL, -1); buildLeg(legR, 1); const kneeL = legL.userData.knee, kneeR = legR.userData.knee, ankleL = legL.userData.ankle, ankleR = legR.userData.ankle;

  // ======================= SHORTS =======================
  // Short, puffy, tattered: waist h~0.84, hem h~0.52 (sheet: ~0.32 tall, bulging at the hips), ragged hem, drawstring.
  const prof = [[0.19, 0.22], [0.215, 0.15], [0.248, 0.06], [0.25, -0.02], [0.238, -0.09]].map(([r, y]) => new THREE.Vector2(r, y));
  const tube = tag(new THREE.Mesh(new THREE.LatheGeometry(prof, 16), M('shorts', 'shorts')), 'shorts');
  tube.scale.z = 0.55; shorts.add(tube);
  const band = tag(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.013, 6, 24), M('shortsDark', 'shorts')), 'shorts');
  band.rotation.x = Math.PI / 2; band.scale.set(1, 0.55, 1); band.position.y = 0.215; shorts.add(band);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, len = 0.04 + ((i * 37) % 7) * 0.01;
    const t = tag(new THREE.Mesh(new THREE.ConeGeometry(0.036, len, 4), M('shorts', 'shorts')), 'shorts');
    t.rotation.x = Math.PI; t.position.set(Math.cos(a) * 0.238 * 0.99, -0.09 - len / 2 + 0.01, Math.sin(a) * 0.238 * 0.55 * 0.99); shorts.add(t);
  }
  for (const sd of [-1, 1]) { seg(shorts, [sd * 0.03, 0.2, 0.15], [sd * 0.05, -0.12, 0.155], 0.009, 0.009, 'cord'); ell(shorts, 0.014, 1, 2.2, 1, 'cord', sd * 0.05, -0.14, 0.155); }

  if (opts.build) opts.build({ THREE, parts, chunksT, chunksH, M, ell, seg, cone, tag, mk, gc, group, torso, head, hips, shorts, upperArmL, upperArmR, forearmHandL, forearmHandR, legL, legR, mouth, lip, refs: opts.refs });
  // ======================= DAMAGE LAYER (Prompt 2) =======================
  // Each part has its own HP. Flash, squash, blob burst and spring recoil on every hit.
  // Limbs detach (fly, spin, bounce once, fade) leaving a dark-pink stump cap.
  // One arm gone = no grab on that side. One leg gone = hop (slow). Both legs gone = crawl (slower).
  // Head or torso at zero = death: everything scatters.
  const HP_MAX = { head: 40, torso: 110, upperArmL: 34, upperArmR: 34, forearmHandL: 26, forearmHandR: 26, legL: 42, legR: 42 };
  const hp = { ...HP_MAX };
  const ROUTE = { shorts: 'torso', hips: 'torso', root: 'torso' };          // shorts hits count as torso
  const STUMP = { upperArmL: 0.058, upperArmR: 0.058, forearmHandL: 0.05, forearmHandR: 0.05, legL: 0.066, legR: 0.066, head: 0.04 };
  // ---- draw-call diet: static meshes of each rigid part are baked into one mesh per material ----
  if (QUALITY.merge) {
    const partSet = new Set(Object.values(parts)), MK = new Set(['skin', 'skinDark', 'shorts', 'shortsDark', 'cord', 'hair', 'bark', 'barkD', 'barkL', 'vine', 'leaf', 'horn', 'hollow', 'tooth', 'tface', 'tfaceD']);
    const tmp = new THREE.Matrix4();
    for (const pg of partSet) {
      const bucket = new Map(), dead = [];
      const walk = (node, mat) => { for (const ch of node.children.slice()) {
        if (ch.isGroup) { if (partSet.has(ch) || ch.userData.isChunk) continue; walk(ch, tmp.clone().copy(mat).multiply((ch.updateMatrix(), ch.matrix))); continue; }
        if (!ch.isMesh || ch.userData.ch || !MK.has(ch.userData.key) || !ch.userData.part) continue;
        ch.updateMatrix();
        const k = ch.material.uuid + '|' + ch.userData.part; let b = bucket.get(k); if (!b) { b = { mat: ch.material, part: ch.userData.part, key: ch.userData.key, items: [] }; bucket.set(k, b); }
        b.items.push({ g: ch.geometry, m: mat.clone().multiply(ch.matrix) }); dead.push(ch); } };
      walk(pg, new THREE.Matrix4());
      for (const b of bucket.values()) {
        if (b.items.length < 2) continue;
        const pos = [], nor = [];
        for (const it of b.items) { const g = it.g.index ? it.g.toNonIndexed() : it.g, nm = new THREE.Matrix3().getNormalMatrix(it.m), pa = g.attributes.position, na = g.attributes.normal, v = new THREE.Vector3();
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(it.m); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); } }
        const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
        const mm = new THREE.Mesh(bg, b.mat); mm.userData.part = b.part; mm.userData.key = b.key; mm.userData.merged = true; pg.add(mm);
        for (const it of b.items) { /* originals removed below */ }
        for (const d of dead) if (d.material === b.mat && d.userData.part === b.part && d.parent) d.parent.remove(d);
      }
    }
  }
  // ---- intact skin: until a zombie is first hit, its 24 chunks are drawn as ONE baked mesh per material (24 draw calls -> ~3).
  //      The first hit swaps the individual chunks back in. Chunks stay raycastable while hidden.
  const intactMeshes = []; let intactOn = false;
  if (QUALITY.merge) {
    const bucket = new Map();
    for (const c of chunksT.concat(chunksH)) { c.g.updateMatrix();
      for (const ch of c.g.children) { if (!ch.isMesh || ch === c.disc) continue; ch.updateMatrix();
        const k = c.g.parent.name + '|' + ch.material.uuid; let b = bucket.get(k); if (!b) { b = { mat: ch.material, par: c.g.parent, items: [] }; bucket.set(k, b); }
        b.items.push({ g: ch.geometry, m: c.g.matrix.clone().multiply(ch.matrix) }); } }
    for (const b of bucket.values()) { const pos = [], nor = [], col = [];
      for (const it of b.items) { const g = it.g.index ? it.g.toNonIndexed() : it.g; { const ca = g.attributes.color, n = g.attributes.position.count; for (let i = 0; i < n * 3; i++) col.push(ca ? ca.array[i] : 1); } const nm = new THREE.Matrix3().getNormalMatrix(it.m), pa = g.attributes.position, na = g.attributes.normal, v = new THREE.Vector3();
        for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(it.m); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); } }
      const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      if (b.mat.vertexColors) bg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const mm = new THREE.Mesh(bg, b.mat); mm.userData.intact = true; b.par.add(mm); intactMeshes.push(mm); }
    for (const c of chunksT.concat(chunksH)) c.g.visible = false;
    intactOn = true;
  }
  function splitIntact() { if (!intactOn) return; intactOn = false; for (const m of intactMeshes) m.visible = false; for (const c of chunksT.concat(chunksH)) if (!c.out) c.g.visible = true; }
  const hsl = {}, PV = PALETTE_VARIATION;
  for (const id in mats) { const k = id.split(':')[1], c = mats[id].color;
    if (k === 'skin' || k === 'skinDark') { c.offsetHSL(VAR.hue, VAR.sat, VAR.lit * (k === 'skinDark' ? 0.7 : 1)); c.getHSL(hsl); c.setHSL(hsl.h, Math.min(PV.skinSat[1], Math.max(PV.skinSat[0], hsl.s)), hsl.l); }
    else if (k === 'shorts' || k === 'shortsDark') { c.offsetHSL(VAR.shortsHue, VAR.sat, VAR.lit); c.getHSL(hsl); c.setHSL(hsl.h, Math.min(PV.shortsSat[1], Math.max(PV.shortsSat[0], hsl.s)), hsl.l); } }
  const allMeshes = [], matsOf = {};
  group.traverse(o => {
    if (!o.isMesh || !o.userData.part) return;
    if (o.userData.key === 'eye' || o.userData.key === 'gem' || o.userData.key === 'gemL') o.material.userData.nopaint = true;
    allMeshes.push(o); (matsOf[o.userData.part] = matsOf[o.userData.part] || new Set()).add(o.material);
    o.material.userData.base = o.material.color.clone();
  });
  const WHITE = new THREE.Color(0xffffff);
  let paintK = 0; const PCOL = new THREE.Color(0.1, 0.22, 1.0);
  function recolor() { for (const n in matsOf) for (const m of matsOf[n]) { if (!m.userData.orig) m.userData.orig = m.userData.base.clone(); const o = m.userData.orig; let r = o.r, g = o.g, b = o.b; if (paintK > 0 && !m.userData.nopaint) { const k = paintK * 0.7; r += (PCOL.r - r) * k; g += (PCOL.g - g) * k; b += (PCOL.b - b) * k; } const y = r * 0.3 + g * 0.59 + b * 0.11; m.userData.base.setRGB(r + (y - r) * drain, g + (y - g) * drain, b + (y - b) * drain); m.color.copy(m.userData.base); } if (opts.onDrain) opts.onDrain(group, drain); }
  const gone = new Set(), flash = {}, sq = {}, debris = [], blobs = [];
  const rec = { x: 0, z: 0, vx: 0, vz: 0 }, tilt = { x: 0, z: 0, vx: 0, vz: 0 };
  let alive = true, mode = 'normal', speedMul = 1;
  const grab = { L: true, R: true };
  const decalGeo = gc('D', () => new THREE.CircleGeometry(1, 10)), decals = [], Zaxis = new THREE.Vector3(0, 0, 1);
  const decalMat = new THREE.MeshBasicMaterial({ color: 0x34182a, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });
  const regDmg = {}, TH = { torso: 30, head: 22 };       // accumulated region damage before chunks start coming out
  let budget = 2, holdK = 1;                                        // chunk knock-out budget (refills 6 per second) so SMG fire stays cheap
  const capGeo = gc('CAP', () => new THREE.SphereGeometry(1, 10, 7)), blobGeo = gc('BLOB', () => new THREE.SphereGeometry(1, 6, 4));
  const blobMats = [new THREE.MeshBasicMaterial({ color: opts.blob ? opts.blob[0] : C.skin }), new THREE.MeshBasicMaterial({ color: opts.blob ? opts.blob[1] : C.skinDark })];
  const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

  function placeDecal(point, normal, radius, obj) {
    const scene = group.parent; if (!scene || !obj) return;
    const m = new THREE.Mesh(decalGeo, decalMat); m.scale.setScalar(radius);
    m.quaternion.setFromUnitVectors(Zaxis, normal); m.position.copy(point).addScaledVector(normal, 0.005); scene.add(m);
    const holder = obj.userData.ch ? obj.userData.ch.g : (parts[obj.userData.part] || obj); holder.attach(m);
    decals.push(m); if (decals.length > QUALITY.decalMax) { const o = decals.shift(); o.parent && o.parent.remove(o); }
  }
  function nearestChunk(part, point) {
    const list = part === 'torso' ? chunksT : chunksH, lp = parts[part].worldToLocal(point.clone()); let best = null, bd = 1e9;
    for (const c of list) { if (c.out) continue; const d = c.g.position.distanceToSquared(lp); if (d < bd) { bd = d; best = c; } }
    return best;
  }
  function popChunk(c, dir, power = 1) {
    const scene = group.parent; if (!scene || c.out) return; c.out = true; c.disc.visible = true;
    group.updateMatrixWorld(true);
    c.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; } });
    scene.attach(c.g);
    const wp = c.g.getWorldPosition(V()), cp = parts[c.part].getWorldPosition(V()), out = wp.sub(cp).normalize();
    const v = dir.clone().setY(0).normalize().multiplyScalar(3 + 2 * power).add(out.multiplyScalar(1.8)).add(V((Math.random() - .5) * 1.5, 3.5 + Math.random() * 2.5, (Math.random() - .5) * 1.5));
    debris.push({ g: c.g, v, w: V((Math.random() - .5) * 22, (Math.random() - .5) * 22, (Math.random() - .5) * 22), t: 0, bounced: false });
  }
  function burst(point, dir, n) {
    const scene = group.parent; if (!scene) return;
    n = Math.ceil(n * QUALITY.particles); if (blobs.length > 28) n = Math.min(n, 2);
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(blobGeo, blobMats[i % 3 === 0 ? 1 : 0]), r = 0.022 + Math.random() * 0.04;
      m.scale.setScalar(r); m.position.copy(point); scene.add(m);
      const q = V(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1); while (q.lengthSq() > 1) q.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1); q.multiplyScalar(1.1 + Math.random() * 1.1); q.y += 2.1; const v = dir.clone().multiplyScalar(1.6 + Math.random() * Math.random() * 4).add(q); m.position.addScaledVector(q, 0.02 * Math.random());
      blobs.push({ m, v, t: 0, life: 0.45 + Math.random() * 0.35, r });
    }
  }
  function markGone(name) {
    gone.add(name); hp[name] = 0;
    parts[name].traverse(o => { if (o !== parts[name] && o.isGroup && HP_MAX[o.name] != null) { gone.add(o.name); hp[o.name] = 0; } });
  }
  function refreshMode() {
    grab.L = !gone.has('upperArmL') && !gone.has('forearmHandL');
    grab.R = !gone.has('upperArmR') && !gone.has('forearmHandR');
    const legs = (gone.has('legL') ? 1 : 0) + (gone.has('legR') ? 1 : 0);
    mode = legs === 0 ? 'normal' : legs === 1 ? 'hop' : 'crawl';
    speedMul = [1, 0.45, 0.2][legs];
  }
  function detach(name, dir, power = 1, fromDeath = false) {
    const g = parts[name], scene = group.parent; if (!g || !scene || g.userData.detached) return;
    group.updateMatrixWorld(true);
    g.userData.detached = true; markGone(name);
    const par = g.parent, R = STUMP[name] || 0.05;
    if (par && STUMP[name]) {                                   // stump cap on the body, cut cap on the piece
      const cap = new THREE.Mesh(capGeo, M('skinDark', par.name)); cap.scale.set(R, R * 0.55, R); cap.position.copy(g.position); par.add(cap);
      const cap2 = new THREE.Mesh(capGeo, M('skinDark', name)); cap2.scale.set(R, R * 0.5, R); cap2.position.set(0, -0.004, 0); g.add(cap2);
    }
    g.scale.set(1, 1, 1);
    g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; } });
    scene.attach(g);
    const wp = g.getWorldPosition(V()), tp = parts.torso.getWorldPosition(V()).setY(0);
    const out = wp.clone().sub(tp.clone().setY(wp.y)); out.y = 0; if (out.lengthSq() < 1e-4) out.set(Math.random() - .5, 0, Math.random() - .5); out.normalize();
    const v = dir.clone().setY(0).normalize().multiplyScalar(3.2 * power).add(out.multiplyScalar(2.2 * power)).add(V(0, 5.2 + Math.random() * 2, 0));
    const w = V((Math.random() - .5) * 20, (Math.random() - .5) * 20, (Math.random() - .5) * 20);
    debris.push({ g, v, w, t: 0, bounced: false });
    if (!fromDeath) refreshMode();
  }
  let rag = null, drain = 0;
  function startRagdoll(dir, style) {
    const R = RAGDOLL[style] || RAGDOLL.pistol, q = group.getWorldQuaternion(new THREE.Quaternion()).invert();
    const dl = dir.clone().setY(0).normalize().applyQuaternion(q), r = () => Math.random() - 0.5, J = [], fly = R.slide * 0.1 + R.lift;
    const add = (n, key, rest, k, c, v0) => { if (!gone.has(n)) J.push({ o: parts[n], key, rest, k, c, v: v0 }); };
    const sx = () => (Math.random() < 0.5 ? -1 : 1), U = Math.random;                                  // each corpse settles into its own sprawl
    add('torso', 'x', 0.1 + U() * 0.4, 16, 3.4, 2.5 * dl.z + r() * 2); add('torso', 'z', (U() - 0.5) * 0.5, 16, 3.4, -2.5 * dl.x + r() * 2); add('torso', 'y', (U() - 0.5) * 0.8, 12, 3, r() * 3);
    add('upperArmL', 'z', -(1.3 + U() * 0.5), 14, 3.4, -7 - fly); add('upperArmR', 'z', 1.3 + U() * 0.5, 14, 3.4, 7 + fly);
    add('upperArmL', 'x', (U() - 0.5) * 1.1, 14, 3.4, r() * 8); add('upperArmR', 'x', (U() - 0.5) * 1.1, 14, 3.4, r() * 8);
    add('forearmHandL', 'x', -0.2 - U() * 0.5, 12, 2.8, r() * 8); add('forearmHandR', 'x', -0.2 - U() * 0.5, 12, 2.8, r() * 8);
    add('head', 'x', (U() - 0.4) * 0.6, 10, 2.6, r() * 5); add('head', 'z', (U() - 0.5) * 0.9, 10, 2.6, r() * 5);
    add('legL', 'x', 0.05 + U() * 0.5, 15, 3.2, r() * 5 + fly); add('legR', 'x', 0.05 + U() * 0.5, 15, 3.2, r() * 5 - fly); add('legL', 'z', 0.25 + U() * 0.4, 15, 3.2, 0); add('legR', 'z', -(0.2 + U() * 0.4), 15, 3.2, 0);
    rag = { twist: (Math.random() - 0.5) * 1.2, qy: new THREE.Quaternion(), axis: new THREE.Vector3(dl.z, 0, -dl.x).normalize(), th: 0, w: R.spin, landed: false, J, t: 0, faded: false, slide: dl.clone().multiplyScalar(R.slide), h: 0, vy: R.lift, air: R.lift > 0, fr: R.fr, hit: R };
    if (R.lift > 0) rag.th = 0.15;
  }
  function ragStep(dt) {
    dt = Math.min(dt, 1 / 30); rag.t += dt;
    if (rag.th < Math.PI / 2 || rag.w < 0) {                                  // topple away from the shot, one soft bounce
      rag.w += 22 * Math.sin(Math.min(rag.th, Math.PI / 2) + 0.25) * dt; rag.th += rag.w * dt;
      if (rag.th >= Math.PI / 2) { rag.th = Math.PI / 2; if (!rag.landed && !rag.air) { rag.landed = true; for (const j of rag.J) j.v += (Math.random() - 0.5) * 10; } rag.w = Math.abs(rag.w) > 1.5 ? -rag.w * 0.22 : 0; }
    }
    root.quaternion.setFromAxisAngle(rag.axis, rag.th); { const k = Math.min(1, rag.th / (Math.PI / 2)); rag.qy.setFromAxisAngle(V(0, 1, 0), rag.twist * k * k * (3 - 2 * k)); root.quaternion.premultiply(rag.qy); }   // lie at an angle to the shot, not dead straight
    root.position.x += rag.slide.x * dt; root.position.z += rag.slide.z * dt;
    rag.slide.multiplyScalar(Math.max(0, 1 - (rag.air ? RAGDOLL.airDrag : rag.fr) * dt));
    for (const j of rag.J) { j.v += (-j.k * (j.o.rotation[j.key] - j.rest) - j.c * j.v) * dt; j.o.rotation[j.key] += j.v * dt; }   // floppy joints
    group.updateMatrixWorld(true); if (group.userData.rig) group.userData.rig.box(box); else box.setFromObject(group); root.position.y -= box.min.y - group.position.y;
    if (rag.air) {                                                            // launched: ballistic arc, then a hard landing with one bounce
      rag.vy -= RAGDOLL.gravity * dt; rag.h += rag.vy * dt;
      if (rag.h <= 0) { rag.h = 0; if (rag.vy < -3) { rag.vy = -rag.vy * 0.25; rag.slide.multiplyScalar(0.7); for (const j of rag.J) j.v += (Math.random() - 0.5) * 14; } else { rag.air = false; rag.landed = true; } }
      root.position.y += rag.h;
    }
    const fs = RAGDOLL.fadeStart, ft = RAGDOLL.fadeTime;
    if (rag.t > fs) {
      if (!rag.faded) { rag.faded = true; group.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; } });
        const c0 = parts.torso.getWorldPosition(V()); burst(c0, V(0, 1, 0), 22); }
      const u = Math.min(1, (rag.t - fs) / ft), o = 1 - u * u;
      group.traverse(m => { if (m.isMesh) m.material.opacity = o; });
      root.position.y -= u * RAGDOLL.sink;                                     // sinks into the ground as it fades
      if (rag.t > fs + ft) { rag = null; opts.onCorpseGone && opts.onCorpseGone(); dispose(); }
    }
  }
  function die(dir, style, weapon) {
    alive = false; mode = 'dead'; kneeL.rotation.x = kneeR.rotation.x = ankleL.rotation.x = ankleR.rotation.x = 0; speedMul = 0;
    if (style === 'headshot') {                                               // bullet headshot: head pops off, body ragdolls
      const hp0 = parts.head.getWorldPosition(V());
      detach('head', dir, 1.7, true);
      const d = debris[debris.length - 1]; if (d) { d.v.y += 4; d.w.multiplyScalar(1.3); }
      burst(hp0.add(V(0, -0.15, 0)), V(0, 1, 0), 16); startRagdoll(dir, 'headshot');
    } else startRagdoll(dir, weapon === 'supershotgun' ? 'supershotgun' : weapon === 'shotgun' ? 'shotgun' : weapon === 'smg' ? 'smg' : 'pistol');   // everything else: ragdoll, launched by the killing shot
    opts.onDeath && opts.onDeath(style === 'headshot' ? 'headshot' : 'ragdoll');
  }
  // ---- localized recoil: each joint has its own rotation + position spring, driven on top of the walk cycle ----
  const RJ = ['head', 'torso', 'upperArmL', 'upperArmR', 'forearmHandL', 'forearmHandR', 'legL', 'legR'], RS = {}, base = {};
  for (const n of RJ) { RS[n] = { r: V(), rv: V(), p: V(), pv: V() }; base[n] = { pos: parts[n].position.clone(), rot: parts[n].rotation.clone() }; }
  let hold = 0, stagger = 0, staggerDip = 0, buckle = { t: 0, side: 0 }, hipDrop = { x: 0, v: 0 };
  function recoilImpulse(part, dirLocal, w, share) {
    const rs = RS[part]; if (!rs || !ok(part)) return;
    const om = 2 * Math.PI / RECOIL.springTime, m = (RECOIL.partMul[part] || 1) * share;
    const r = LEVER_UP.has(part) ? V(0, 1, 0) : V(0, -1, 0);
    const a = r.clone().cross(dirLocal);                                         // axis that swings the far end along the bullet
    const ang = w.rot * m * om;
    rs.rv.addScaledVector(a, ang);
    rs.rv.y += dirLocal.x * RECOIL.twist * ang * (LEVER_UP.has(part) ? 1 : 0.6);   // side shots twist
    if (w.jitter) { rs.rv.x += (Math.random() - 0.5) * w.jitter * ang; rs.rv.z += (Math.random() - 0.5) * w.jitter * ang; }
    rs.pv.addScaledVector(dirLocal, w.pos * m * om);
  }
  function applyRecoil(part, dir, weaponName) {
    const w = RECOIL.weapon[weaponName] || RECOIL.weapon.pistol;
    const q = group.getWorldQuaternion(new THREE.Quaternion()).invert(), dl = dir.clone().normalize().applyQuaternion(q);
    recoilImpulse(part, dl, w, 1);
    for (const nb of NEIGHBORS[part] || []) recoilImpulse(nb, dl, w, RECOIL.neighborShare);
    if (w.stagger > stagger) { stagger = w.stagger; staggerDip = w.dip; }
    if (part === 'legL' || part === 'legR') { buckle.t = RECOIL.buckle.time; buckle.side = part === 'legL' ? -1 : 1; hipDrop.v -= RECOIL.buckle.drop * 2 * Math.PI / RECOIL.springTime; }
  }
  function stepRecoil(dt) {
    const om = 2 * Math.PI / RECOIL.springTime, k = om * om, c = 2 * RECOIL.damping * om, h = Math.min(dt, 1 / 30);
    for (const n of RJ) { const rs = RS[n];
      rs.rv.addScaledVector(rs.r, -k * h).addScaledVector(rs.rv, -c * h); rs.r.addScaledVector(rs.rv, h);
      rs.pv.addScaledVector(rs.p, -k * h).addScaledVector(rs.pv, -c * h); rs.p.addScaledVector(rs.pv, h); }
    hipDrop.v += (-k * hipDrop.x - c * hipDrop.v) * h; hipDrop.x += hipDrop.v * h;
    stagger = Math.max(0, stagger - dt); buckle.t = Math.max(0, buckle.t - dt);
  }
  function showRecoil() {                                                   // added AFTER the walk pose, so the walk keeps playing underneath
    for (const n of RJ) { if (!ok(n)) continue; const o = parts[n], rs = RS[n];
      if (n === 'legL' || n === 'legR') { o.rotation.y = base[n].rot.y; o.rotation.z = base[n].rot.z; }
      o.rotation.x += rs.r.x; o.rotation.y += rs.r.y; o.rotation.z += rs.r.z;
      o.position.copy(base[n].pos).add(rs.p); }
    if (buckle.t > 0) { const f = Math.sin(Math.min(1, buckle.t / RECOIL.buckle.time) * Math.PI), leg = buckle.side < 0 ? legL : legR;
      if (ok(leg.name)) leg.rotation.x += f * RECOIL.buckle.flex; }
    hips.position.y += hipDrop.x;
  }
  function damage(part, amount, point, dir, hit) {
    part = ROUTE[part] || part;
    if (!alive || gone.has(part) || hp[part] == null) return null;
    splitIntact(); if (hit && hit.object && hit.object.userData.gem) amount *= GEMW.mul;
    hp[part] = Math.max(0, hp[part] - amount * ((part === 'head' || part === 'torso') ? 1 : 1 + BRITTLE.limb * drain));   // brittle: limbs let go easier
    flash[part] = 0.14; sq[part] = sq[part] || { x: 0, v: 0 }; sq[part].x = Math.min(0.42, 0.18 + amount * 0.014); sq[part].v = 0;
    const q = group.getWorldQuaternion(new THREE.Quaternion()).invert();
    const dl = dir.clone().setY(0).normalize().applyQuaternion(q), k = 2 + amount * 0.12;
    const bn = RECOIL.bodyNudge, kk = hit && hit.carve ? 2 + Math.min(amount, CARVE.kickCap) * 0.12 : k; rec.vx += dl.x * kk * bn; rec.vz += dl.z * kk * bn; tilt.vx += dl.z * (kk + 1) * bn; tilt.vz += -dl.x * (kk + 1) * bn;
    applyRecoil(part, dir, (hit && hit.weapon) || (hit && hit.kind === 'shotgun' ? 'shotgun' : 'pistol'));
    burst(point, dir, hit && hit.carve ? 14 : 7 + Math.floor(amount * 0.5));
    const res = { part, hp: hp[part], max: HP_MAX[part], destroyed: false, killed: false, region: null, knocked: false };
    if (hit && hit.object && !hit.carve) {                                           // dark entry + exit decals (carves get one big decal instead)
      placeDecal(hit.point, hit.normal, 0.012 + amount * 0.0012, hit.object);
      if (hit.exit) placeDecal(hit.exit.point, hit.exit.normal, 0.02 + amount * 0.002, hit.exit.object);
    }
    if ((part === 'torso' || part === 'head') && !(hit && hit.carve)) {              // accumulated region damage -> chunks come out
      const c = nearestChunk(part, point);
      if (c) { res.region = c.region; regDmg[c.region] = (regDmg[c.region] || 0) + amount * (1 + BRITTLE.dmg * drain);
        if (regDmg[c.region] >= TH[part] * (1 - BRITTLE.thresh * drain) * holdK && budget >= 1) { budget -= 1; popChunk(c, dir, 1); res.knocked = true; } }
    }
    if (hp[part] <= 0) { res.destroyed = true; if (part === 'head' || part === 'torso') { res.killed = true; die(dir, part === 'head' && !(hit && hit.kind === 'shotgun') ? 'headshot' : 'ragdoll', (hit && hit.weapon) || (hit && hit.kind === 'shotgun' ? 'shotgun' : 'pistol')); } else detach(part, dir, 1); }
    res.object = hit && hit.object; res.amount = amount; opts.onHit && opts.onHit(res);
    return res;
  }
  // Shotgun blast: `hits` = the raycast() results of every pellet that landed. Returns one summary.
  const wglows = []; let RING_G = null;
  function stepWGlows(dt) {
    for (let i = wglows.length - 1; i >= 0; i--) {
      const w = wglows[i]; w.t += dt; const k = Math.pow(Math.max(0, 1 - w.t / 7), 1.4);
      for (const e of w.mats) e.m.color.copy(e.base).lerp(w.col, k);
      for (const rg of w.rings) rg.material.opacity = 0.95 * k;
      if (w.t > 7) { for (const rg of w.rings) rg.parent && rg.parent.remove(rg); wglows.splice(i, 1); }
    }
  }
  // Neuron Rail: a clean cylinder straight through the body along `dir` (front shell AND back shell), glowing rims, rings at entry/exit
  function railPierce(org, dir, r, dmg, col, cK) {
    if (!alive) return null;
    splitIntact(); group.updateMatrixWorld(true);
    const lat = p => { const o = p.clone().sub(org), d = o.dot(dir); return { d, l: o.addScaledVector(dir, -d).length() }; };
    const tp = ok('torso') ? lat(parts.torso.getWorldPosition(V())) : null, hd = ok('head') ? lat(parts.head.getWorldPosition(V())) : null;
    const inT = !!tp && tp.l < 0.3 + r * 0.7, inH = !!hd && hd.l < 0.17 + r * 0.7, limbs = [];
    for (const n of ['upperArmL', 'upperArmR', 'forearmHandL', 'forearmHandR', 'legL', 'legR']) { if (!ok(n)) continue; const q = lat(parts[n].getWorldPosition(V())); if (q.l < 0.1 + r * 0.6) limbs.push([n, q]); }
    if (!inT && !inH && !limbs.length) return null;
    const w = { t: 0, col: new THREE.Color(col), mats: [], rings: [] }; let chunks = 0;
    for (const [list, pt] of [[chunksT, 'torso'], [chunksH, 'head']]) for (const ch of list) {
      if (ch.out) continue;
      const q = lat(ch.g.getWorldPosition(V()));
      if (q.l <= r + CARVE.chunkSlack) { popChunk(ch, dir, 1 + cK); regDmg[ch.region] = TH[pt]; chunks++; }
      else if (q.l <= r * 1.5 + 0.045) ch.g.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material = o.material.clone(); w.mats.push({ m: o.material, base: o.material.color.clone() }); o.material.color.copy(w.col); } });
    }
    const body = inT ? parts.torso : parts.head, ctr = inT ? tp.d : hd.d, half = inT ? 0.22 : 0.13;
    if (inT || inH) for (const s of [-1, 1]) {
      const ring = new THREE.Mesh(RING_G || (RING_G = new THREE.TorusGeometry(1, 0.06, 6, 28)), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
      ring.scale.setScalar(Math.max(0.05, r * 1.05)); ring.quaternion.setFromUnitVectors(Zaxis, dir); ring.position.copy(org).addScaledVector(dir, ctr + s * half);
      group.parent.add(ring); body.attach(ring); w.rings.push(ring);
    }
    wglows.push(w);
    let killed = false;
    for (const [n, q] of limbs) damage(n, 999, org.clone().addScaledVector(dir, q.d), dir, { kind: 'bullet', weapon: 'pistol' });
    if (inH) { const r2 = damage('head', dmg, org.clone().addScaledVector(dir, hd.d), dir, { carve: true, weapon: 'shotgun' }); if (r2 && r2.killed) killed = true; }
    if (inT && alive) { const r2 = damage('torso', dmg, org.clone().addScaledVector(dir, tp.d - 0.2), dir, { carve: true, weapon: 'shotgun' }); if (r2 && r2.killed) killed = true; }
    return { chunks, killed, d: ctr };
  }
  function blast(hits, perPellet = 9) {
    if (!alive || !hits || !hits.length) return null;
    splitIntact();
    group.updateMatrixWorld(true);
    const dir = V(); hits.forEach(h => dir.add(h.dir)); dir.normalize();
    const by = {};
    for (const h of hits) { const pt = ROUTE[h.part] || h.part; if (gone.has(pt) || hp[pt] == null) continue; (by[pt] = by[pt] || []).push(h); }
    const hv = opts.heavy || 1, wname = hits[0].weapon || 'shotgun', wm = wname === 'supershotgun' ? CARVE.superMul : 1, dm = 1 + (wm - 1) * 0.6;
    const out = { pellets: hits.length, parts: {}, carves: [], killed: false, hitstop: CARVE.hitstop * (wm > 1 ? 1.7 : 1) };
    for (const pt in by) {
      const list = by[pt];
      if (pt === 'torso' || pt === 'head') {                                        // merge pellets into carves
        const clusters = [];
        for (const h of list) { const c = clusters.find(k => k.seed.distanceTo(h.point) < CARVE.mergeRadius); if (c) c.hits.push(h); else clusters.push({ seed: h.point.clone(), hits: [h] }); }
        for (const c of clusters) {
          const ctr = V(); c.hits.forEach(h => ctr.add(h.point)); ctr.multiplyScalar(1 / c.hits.length);
          const bc = 1 + BRITTLE.carve * drain, r = Math.min(CARVE.maxRadius * wm * bc, (CARVE.baseRadius + CARVE.perPellet * (c.hits.length - 1)) * wm * bc);
          let n = 0; const first = c.hits.reduce((a, b) => a.point.distanceTo(ctr) < b.point.distanceTo(ctr) ? a : b);
          for (const ch of (pt === 'torso' ? chunksT : chunksH)) {
            if (ch.out) continue;
            const off = ch.g.getWorldPosition(V()).sub(ctr), dd = off.dot(dir), lat = off.addScaledVector(dir, -dd).length();   // carve = a cylinder along the shot
            if (lat <= (r + CARVE.chunkSlack) * (hv > 1 ? 1.35 : 1) && dd >= -0.04 * hv && dd <= CARVE.depth * dm * hv) { popChunk(ch, dir, CARVE.power * wm); regDmg[ch.region] = TH[pt]; n++; }
          }
          if (!n && opts.organic && c.hits.length >= 4) { const near = nearestChunk(pt, ctr); if (near && near.g.getWorldPosition(V()).distanceTo(ctr) < 0.3 * hv) { popChunk(near, dir, CARVE.power * wm); regDmg[near.region] = TH[pt]; n++; } }   // a solid blast always takes a bite
          if (!(opts.organic && n)) placeDecal(ctr, first.normal, r * 0.85, first.object);                  // one big dark hole mark, not 8 pin-pricks
          const cv = { part: pt, radius: r, pellets: c.hits.length, chunks: n, exit: null };
          if (c.hits.length >= CARVE.throughPellets * (wm > 1 ? 0.8 : 1) && c.hits.reduce((a, h) => a + (h.distance || 0), 0) / c.hits.length <= CARVE.throughRange) {                              // point blank: punch through, carve the back shell at ~65% radius
            const r2 = r * CARVE.exitRadius; let m = 0;
            for (const ch of (pt === 'torso' ? chunksT : chunksH)) {
              if (ch.out) continue;
              const off = ch.g.getWorldPosition(V()).sub(ctr), dd = off.dot(dir), lat = off.addScaledVector(dir, -dd).length();
              if (lat <= r2 + CARVE.chunkSlack * (hv > 1 ? 1 : 0.3) && dd > CARVE.depth * dm * hv && dd <= CARVE.exitDepth * dm * hv * 1.2) { popChunk(ch, dir, CARVE.power * 1.15); regDmg[ch.region] = TH[pt]; m++; }
            }
            const rcx = new THREE.Raycaster(ctr.clone().addScaledVector(dir, -0.02), dir.clone()), hs = rcx.intersectObjects(allMeshes.filter(o => o.userData.part === pt && !(o.userData.ch && o.userData.ch.out)), false);
            const ex = hs.filter(h => h.distance < CARVE.exitDepth + 0.1).pop();
            if (ex) { const nn = ex.face ? ex.face.normal.clone().transformDirection(ex.object.matrixWorld).normalize() : dir.clone(); if (nn.dot(dir) < 0) nn.negate(); if (!(opts.organic && m)) placeDecal(ex.point, nn, r2 * 0.85, ex.object); burst(ex.point, dir, 12); }
            cv.exit = { radius: r2, chunks: m };
          }
          out.carves.push(cv);
        }
      }
      const r = damage(pt, list.reduce((a, h) => a + (h.object && h.object.userData.gem ? GEMW.mul : 1), 0) * perPellet, list[0].point, dir, { kind: 'shotgun', weapon: wname, carve: true });
      if (r) { out.parts[pt] = r; if (r.killed) out.killed = true; }
    }
    hold = Math.max(hold, out.hitstop);                                           // hitstop: freeze the zombie for 40 ms
    return out;
  }
  function raycast(raycaster) {
    const list = allMeshes.filter(m => !gone.has(m.userData.part) && !(m.userData.ch && m.userData.ch.out));
    const hits = raycaster.intersectObjects(list, false), h = hits[0]; if (!h) return null;
    const P = h.object.userData.part, dirv = raycaster.ray.direction.clone();
    const nrm = x => x.face ? x.face.normal.clone().transformDirection(x.object.matrixWorld).normalize() : dirv.clone().negate();
    const n = nrm(h); if (n.dot(dirv) > 0) n.negate();
    let ex = null;
    for (let i = hits.length - 1; i > 0; i--) { const q = hits[i], dd = q.distance - h.distance;
      if (q.object.userData.part === P && dd > 0.03 && dd < 0.6) { const en = nrm(q); if (en.dot(dirv) < 0) en.negate(); ex = { point: q.point, normal: en, object: q.object }; break; } }
    return { part: ROUTE[P] || P, point: h.point, normal: n, object: h.object, distance: h.distance, dir: dirv, exit: ex };
  }
  function updateFx(dt) {
    budget = Math.min(2, budget + dt * 6);
    for (let i = blobs.length - 1; i >= 0; i--) {
      const b = blobs[i]; b.t += dt; b.v.y -= 12 * dt; b.m.position.addScaledVector(b.v, dt);
      if (b.m.position.y < 0.02) { b.m.position.y = 0.02; b.v.multiplyScalar(0.3); }
      b.m.scale.setScalar(b.r * Math.max(0.05, 1 - b.t / b.life));
      if (b.t >= b.life) { b.m.parent && b.m.parent.remove(b.m); blobs.splice(i, 1); }
    }
    const bx = new THREE.Box3();
    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i], g = d.g; d.t += dt;
      d.v.y -= 22 * dt; g.position.addScaledVector(d.v, dt);
      g.rotation.x += d.w.x * dt; g.rotation.y += d.w.y * dt; g.rotation.z += d.w.z * dt;
      bx.setFromObject(g);
      if (bx.min.y < 0 && d.v.y < 0) {
        g.position.y -= bx.min.y;
        if (!d.bounced) { d.v.y = -d.v.y * 0.55; d.v.x *= 0.65; d.v.z *= 0.65; d.w.multiplyScalar(0.6); d.bounced = true; }
        else { d.v.set(0, 0, 0); d.w.multiplyScalar(0.2); }
      }
      if (d.t > 1.3) { const o = Math.max(0, 1 - (d.t - 1.3) / 0.7); g.traverse(m => { if (m.isMesh) m.material.opacity = o; }); }
      if (d.t > 2.0) { g.parent && g.parent.remove(g); g.traverse(m => { if (m.isMesh) m.material.dispose(); }); debris.splice(i, 1); }
    }
  }
  function dispose() {
    for (const b of blobs) b.m.parent && b.m.parent.remove(b.m); blobs.length = 0;
    for (const d of debris) d.g.parent && d.g.parent.remove(d.g); debris.length = 0;
    group.parent && group.parent.remove(group);
  }

  // ======================= ANIMATION =======================
  const box = new THREE.Box3(), ok = n => !gone.has(n);
  const ATK = { wind: 0.45, swipe: 0.10, follow: 0.34 }; let atk = null, frantic = 1, speedNow = -1, gaitW = 0, gait0 = rnd() < 0.4 ? 'drag' : 'shamble', gait = gait0, dragSide = rnd() < 0.5 ? 0 : 1; const AR = [-1, 1].map(side => ({ side, u: Math.random(), P: 1.0 + Math.random() * 0.8, bx: 0, bz: 0 })); const GAITS = { shamble: { hip: 0.55, st: 0.6, lift: 1.0, lean: 0, bob: 0.03 }, drag: { hip: 0.5, st: 0.62, lift: 1.0, lean: 0.1, bob: 0.025 }, hurry: { hip: 0.72, st: 0.46, lift: 1.45, lean: 0.28, bob: 0.05 },
    heavy: { hip: 0.46, st: 0.6, lift: 0.95, lean: 0.06, bob: 0.045 }, heavyRun: { hip: 0.64, st: 0.52, lift: 1.2, lean: 0.17, bob: 0.07 } };
  // heavies (the Painter): no limp, no dragging foot, no stumbles, no hungry reaching. opts.heavy = body scale, so the feet match the ground speed
  const HVY = opts.heavy || 0; if (HVY) { VAR.limp = 0; VAR.lurch = 0.03; VAR.nextStumble = 1e9; VAR.headTilt *= 0.25; VAR.spread = 0; gait0 = gait = 'heavy'; }
  const clampG = (v, a, b) => Math.max(a, Math.min(b, v));
  const HS = [-1, 1].map(side => ({ side, x: 0, vx: 0, z: 0, vz: 0, tx: 0.15, cl: 0.3, pax: null, paz: null, wvx: 0, wvz: 0, fs: [] }));
  let ap = Math.random() * 6, reachW = 0; const ctl = {}, PRON = 2.7;   // PRON: forearms rolled over so the palms face down
  function startAttack(sp) { const L = ok('upperArmL'), R = ok('upperArmR'); atk = { t: 0, sp: sp || 1, side: L && R ? (Math.random() < 0.5 ? -1 : 1) : L ? -1 : R ? 1 : 0 }; }
  function cancelAttack() { atk = null; }
  let ph = Math.random() * 6; const looseS = {}, looseP = { ty: 0, tz: 0, hy: 0 }, clamp3 = (v, a, b) => Math.max(a, Math.min(b, v));
  const moveMul = () => hold > 0 ? 0 : stagger > 0 ? 1 - staggerDip * Math.min(1, stagger / 0.15) : 1;
  function update(t, dt, state = 'idle') {
    if (wglows.length) stepWGlows(dt);
    if (hold > 0) { hold -= dt; return; }                                         // hitstop: everything on this zombie is frozen
    updateFx(dt);
    const RIG = group.userData.rig; if (!alive) { if (rag) ragStep(dt); if (RIG && group.parent) RIG.limp(dt); return; }
    const walk = state === 'walk' ? 1 : 0, k = walk ? 1 : 0.4;
    stepRecoil(dt);
    VAR.nextStumble -= dt; if (VAR.nextStumble < 0) { VAR.stumbling = 0.35; VAR.nextStumble = 2.5 + Math.random() * 5.5; }
    let sm = 1; if (VAR.stumbling > 0) { VAR.stumbling -= dt; sm = 0.25; }                           // uneven lurching gait: random stumbles + speed wobble
    const lur = 1 + VAR.lurch * (Math.sin(ph * 0.8 + VAR.o1) * 0.6 + Math.sin(ph * 1.9 + VAR.o2) * 0.4);
    const GG = GAITS[gait], useGait = mode === 'normal' && speedNow >= 0, stepping = useGait && speedNow > 0.05;
    if (useGait) {   // cadence = ground speed / stride, so a planted foot moves back at exactly the speed the body moves forward
      const rate = stepping ? clampG(6.2832 * speedNow / (HVY || 1) * GG.st / (0.88 * Math.sin(GG.hip) * (gait === 'drag' ? 0.78 : 1)), 2, HVY ? 15 : 26) * (1 + (lur - 1) * 0.35) : 1.2;
      ph += dt * rate;
    } else ph += dt * (walk ? 4.2 : 1.6) * VAR.speed * lur * sm * (mode === 'normal' ? 1 : mode === 'hop' ? 0.85 : 0.6) * moveMul();
    const s = Math.sin(ph + VAR.skew * Math.sin(ph)), c = Math.cos(ph);
    hips.position.y = HIPS + Math.abs(s) * 0.018 * (0.5 + walk);
    hips.rotation.set(0, -s * 0.1 * k, s * 0.035 * k);
    torso.rotation.set(0.05 + Math.sin(ph * 2) * 0.015, s * 0.12 * k, -s * 0.05 * k);
    head.rotation.set(0.12 + Math.sin(ph * 1.7) * 0.05, Math.sin(ph * 0.5) * 0.18, Math.sin(ph * 0.5 + 1) * 0.12 + VAR.headTilt);
    torso.rotation.z += Math.sin(t * VAR.swayF + VAR.o1) * VAR.sway; hips.rotation.y += Math.sin(t * VAR.swayF * 0.7 + VAR.o2) * VAR.sway;   // idle sway
    // arms: out and down like the sheet, small swing opposite the legs
    if (ok('upperArmL')) upperArmL.rotation.set(0.1 + c * 0.2 * k * VAR.arm, 0, -0.2 + VAR.spread);
    if (ok('upperArmR')) upperArmR.rotation.set(0.1 - c * 0.2 * k * VAR.arm, 0, 0.2 - VAR.spread);
    if (ok('forearmHandL')) forearmHandL.rotation.set(0.0 + Math.sin(ph - 0.9) * 0.18 * k * VAR.arm, 0, -0.28);
    if (ok('forearmHandR')) forearmHandR.rotation.set(0.0 - Math.sin(ph - 0.9) * 0.18 * k * VAR.arm, 0, 0.28);
    {   // ---- hungry reaching (walk/run) and the attack swipe; layered over the base pose above
      ctl.upperArmL = ctl.upperArmR = ctl.forearmHandL = ctl.forearmHandR = false; HS.forEach(h => { h.tx = 0.15; h.cl = 0.3; });
      const rw = (reachW += ((walk && !atk ? 1 : 0) - reachW) * Math.min(1, dt * 5)), fr = frantic;
      ap += dt * (walk ? 1 : 0.3) * moveMul() * (0.8 + 0.2 * fr);
      if (HVY && mode !== 'crawl') {                 // big arms hang wide and swing against the legs
        const sw = Math.cos(ph) * (walk ? (fr > 1 ? 0.5 : 0.3) : 0.05), bend = walk ? (fr > 1 ? 0.75 : 0.4) : 0.3;
        for (const [un, fn, sd] of [['upperArmL', 'forearmHandL', -1], ['upperArmR', 'forearmHandR', 1]]) {
          if (ok(un)) parts[un].rotation.set(0.06 - sd * sw, 0, sd * 0.3); if (ok(fn)) parts[fn].rotation.set(-bend - Math.max(0, sd * sw) * 0.5, 0, -sd * 0.16); ctl[un] = ctl[fn] = true; }
        HS.forEach(h => { h.tx = 0; }); }
      if (opts.vine && mode !== 'crawl') {
        const T2 = t * 1.5; for (const [un, fn, sd] of [['upperArmL', 'forearmHandL', -1], ['upperArmR', 'forearmHandR', 1]]) {
          const w = T2 + (sd > 0 ? 1.7 : 0), rc = rw * (0.5 + 0.35 * Math.sin(w * 0.9));                 // rc: how far this arm is reaching right now
          if (ok(un)) parts[un].rotation.set(-0.08 - 0.75 * rc + 0.06 * Math.sin(w), sd * -0.35 * rc, sd * (0.35 + 0.07 * Math.sin(w * 0.8)));
          if (ok(fn)) parts[fn].rotation.set(-0.45 * rc + 0.09 * Math.sin(w + 0.9), 0.10 * Math.sin(w * 0.7), sd * (0.10 * Math.sin(w + 1.4)));
          ctl[un] = ctl[fn] = true; }
        HS.forEach((h, i) => { h.tx = 0.22 * Math.sin(T2 * 1.3 + i * 2.1); }); }
      if (mode !== 'crawl' && rw > 0.01 && !HVY && !opts.vine) AR.forEach((a, i) => {                // target-seeking with bad coordination: reach, grasp, drop, each arm on its own uneven clock
        const side = a.side, un = i ? 'upperArmR' : 'upperArmL', fn = i ? 'forearmHandR' : 'forearmHandL';
        a.u += dt * (walk ? 1 : 0.3) * moveMul() / a.P;
        if (a.u >= 1) { a.u -= 1; a.P = (1.0 + Math.random() * 0.8) * (fr > 1 ? 1.15 : 1.7); a.bx = (Math.random() - 0.5) * 0.16; a.bz = (Math.random() - 0.5) * 0.16; }   // every cycle it aims a little wrong
        const u = a.u; let ux, uz, fx;
        const hh = HS[i];
        // arms stay stretched out at the player the whole time; the hands grab forward and back, never up and down
        const run = fr > 1 ? 1 : 0, lead = i === (dragSide ? 1 : 0) ? 1 : 0, up = (run ? -1.62 : -1.36) - torso.rotation.x * 0.6 - 0.14 * lead + a.bx, out = side * (run ? 0.03 : 0.05) + a.bz * 0.6;
        const tw = Math.sin(ap * (run ? 9 : 5) + i * 2.4) * 0.03;
        if (u < 0.13) { ux = up + 0.20; uz = out + side * 0.05; fx = -0.62; hh.tx = -0.15; hh.cl = 0.55; }                         // elbow cocks back
        else if (u < 0.34) { ux = up - 0.10; uz = out - side * 0.03; fx = -0.04; hh.tx = 0.10; hh.cl = -0.45; }                 // lunge: arm dead straight, claws wide open
        else if (u < 0.46) { ux = up - 0.04; uz = out - side * 0.03; fx = -0.16; hh.tx = 0.45; hh.cl = 1.1; }                    // claws snap shut on nothing
        else { ux = up + tw; uz = out; fx = -0.20 + tw; hh.tx = 0.05; hh.cl = 0.12 + tw * 5; }                                  // keep reaching, fingers twitching
        if (ok(un)) { const q = parts[un]; q.rotation.x += (ux - q.rotation.x) * rw; q.rotation.z += (uz - q.rotation.z) * rw; }
        if (ok(fn)) { const f = parts[fn]; f.rotation.x += (fx - f.rotation.x) * rw; f.rotation.z += (side * 0.04 - f.rotation.z) * rw; f.rotation.y = side * PRON * rw; }
      });
      if (atk) {
        atk.t += dt * (atk.sp || 1); const T = atk.t, tw = ATK.wind, ts = ATK.swipe, tf = ATK.follow;
        if (T > tw + ts + tf) atk = null;
        else {
          const w = Math.min(1, T / tw), e = 1 - (1 - w) * (1 - w), sw = clamp3((T - tw) / ts, 0, 1), f = clamp3((T - tw - ts) / tf, 0, 1), fe = f * f * (3 - 2 * f), sd = atk.side;
          const tremble = T < tw ? Math.sin(T * 60) * 0.03 * w : 0;
          const phase = T < tw ? 0 : T < tw + ts ? 1 : 2;
          // torso: twist and lean back through the wind-up, lunge across on the swipe, settle in the follow-through
          const ty = phase === 0 ? sd * 0.4 * e : phase === 1 ? sd * (0.4 - 0.95 * sw) : -sd * 0.55 * (1 - fe), tx = phase === 0 ? -0.2 * e : phase === 1 ? -0.2 + 0.55 * sw : 0.35 * (1 - fe);
          torso.rotation.y += ty; torso.rotation.x += tx; head.rotation.x += tx * 0.5;
          const env = Math.min(1, T / 0.15) * (1 - fe), oN = sd < 0 ? ['upperArmR', 'forearmHandR', 1] : ['upperArmL', 'forearmHandL', -1];
          if (sd !== 0) {
            const [un, fn] = sd < 0 ? ['upperArmL', 'forearmHandL'] : ['upperArmR', 'forearmHandR'], u = parts[un], fo = parts[fn];
            // wind-up pose (arm hauled back and out), swipe pose (arm thrown forward and across the body)
            const wx = 0.75 + tremble, wz = sd * 1.5, sx = -1.5, sz = -sd * 0.55, wfx = -1.0, sfx = -0.15;
            let ux, uz, fx;
            if (phase === 0) { ux = u.rotation.x + (wx - u.rotation.x) * e; uz = u.rotation.z + (wz - u.rotation.z) * e; fx = fo.rotation.x + (wfx - fo.rotation.x) * e; }
            else if (phase === 1) { const q = sw * sw * (3 - 2 * sw); ux = wx + (sx - wx) * q; uz = wz + (sz - wz) * q; fx = wfx + (sfx - wfx) * q; }
            else { const ox = Math.sin(f * Math.PI) * 0.18; ux = sx + (u.rotation.x - sx) * fe - ox; uz = sz + (u.rotation.z - sz) * fe; fx = sfx + (fo.rotation.x - sfx) * fe; }
            u.rotation.x = ux; u.rotation.z = uz; fo.rotation.x = fx; fo.rotation.z = sd * 0.15;
            const hh2 = HS[sd < 0 ? 0 : 1]; if (phase === 0) { hh2.tx = 0.7; hh2.cl = 0.9; } else if (phase === 1) { hh2.tx = -0.95; hh2.cl = -0.7; } else { hh2.tx = -0.95 * (1 - fe) + 0.15 * fe; hh2.cl = -0.7 * (1 - fe) + 0.3 * fe; }
            ctl[un] = ctl[fn] = true;
          }
          const on = oN[0], ofn = oN[1];                                           // the free arm braces forward
          if (sd !== 0) { if (ok(on)) { const o2 = parts[on]; o2.rotation.x += (-0.9 - o2.rotation.x) * env; } }
        }
      }
    }
    if (mode !== 'normal') kneeL.rotation.x = kneeR.rotation.x = ankleL.rotation.x = ankleR.rotation.x = 0;
    if (mode === 'normal' && useGait) {
      gaitW += ((stepping ? 1 : 0) - gaitW) * Math.min(1, dt * 6);
      const ci = ph / 6.2832;
      [[legL, kneeL, ankleL, 0], [legR, kneeR, ankleR, 1]].forEach(([leg, kn, an, side]) => {
        if (!ok(leg.name)) return;
        const drag = gait === 'drag' && dragSide === side, H = GG.hip * (drag ? 0.55 : 1) * (1 + (side ? -VAR.limp : VAR.limp)), c = (((ci + side * 0.5) % 1) + 1) % 1;
        let hip, k2, phi;
        if (c < GG.st) { const u = c / GG.st; hip = -H * (1 - 2 * u); k2 = 0.12 * Math.sin(u * Math.PI) + (u > 0.75 ? Math.pow((u - 0.75) / 0.25, 2) * 0.5 : 0); phi = u < 0.25 ? -0.28 * (1 - u / 0.25) : u < 0.7 ? 0 : 0.6 * Math.pow((u - 0.7) / 0.3, 1.3); }   // foot pitch: heel strike, flat, heel lifts   // plant, then push off
        else { const u = (c - GG.st) / (1 - GG.st), e = u * u * (3 - 2 * u); hip = H * (1 - 2 * e); k2 = Math.sin(Math.PI * Math.pow(u, 0.7)) * 1.05 * GG.lift * (drag ? 0.2 : 1); phi = drag ? 0.75 : 0.6 * (1 - e) - 0.28 * e; }   // lift, swing through, reach
        leg.rotation.x = hip * gaitW; kn.rotation.x = 0.06 + (k2 - 0.06) * gaitW; an.rotation.x = phi * gaitW - leg.rotation.x - kn.rotation.x;   // ankle cancels the leg so the sole stays level
      });
      hips.position.y -= GG.bob * gaitW * Math.abs(Math.cos(ph)); torso.rotation.x += GG.lean * gaitW + (VAR.stumbling > 0 ? 0.18 : 0);
      if (gait === 'drag') { hips.rotation.z += (dragSide ? -1 : 1) * 0.08 * gaitW; torso.rotation.z += (dragSide ? 1 : -1) * 0.07 * gaitW; }
    } else if (mode === 'normal') {
      const a = s * 0.22 * k * (walk ? 1.5 : 0.6);
      if (ok('legL')) legL.rotation.x = a * (1 + VAR.limp) + Math.sin(ph * 2 + VAR.o2) * 0.04 * VAR.lurch; if (ok('legR')) legR.rotation.x = -a * (1 - VAR.limp);
    } else if (mode === 'hop') {
      const left = ok('legL'), leg = left ? legL : legR, hop = Math.abs(Math.sin(ph * 1.2));
      leg.rotation.x = -0.15 + Math.sin(ph * 1.2) * 0.4 * (0.5 + walk);
      hips.position.y += hop * 0.07 * (0.6 + walk); hips.rotation.z += left ? 0.1 : -0.1;
      torso.rotation.z += left ? 0.16 : -0.16; torso.rotation.x += 0.12;
      if (ok('upperArmL')) upperArmL.rotation.x += 0.3 * hop; if (ok('upperArmR')) upperArmR.rotation.x += 0.3 * hop;
    } else if (mode === 'crawl') {
      hips.position.y = 0.16 + Math.abs(s) * 0.015;
      torso.rotation.set(1.2, s * 0.08, 0); head.rotation.x = -0.75 + Math.sin(ph) * 0.05;
      if (ok('upperArmL')) { upperArmL.rotation.set(-1.45 + c * 0.45, 0, -0.45); }
      if (ok('upperArmR')) { upperArmR.rotation.set(-1.45 - c * 0.45, 0, 0.45); }
      if (ok('forearmHandL')) forearmHandL.rotation.set(-0.4, 0, 0.25); if (ok('forearmHandR')) forearmHandR.rotation.set(-0.4, 0, -0.25);
    }
    {                                                                           // loose arms: the pose above is only a target; the arms follow it on springs and swing with the torso
      const ARM = LOOSE, tv = (torso.rotation.y - looseP.ty) / Math.max(dt, 1e-3), tz = (torso.rotation.z - looseP.tz) / Math.max(dt, 1e-3), hy = (hips.position.y - looseP.hy) / Math.max(dt, 1e-3);
      looseP.ty = torso.rotation.y; looseP.tz = torso.rotation.z; looseP.hy = hips.position.y;
      const dtc = Math.min(dt, 1 / 40);
      for (const [n, side, up] of [['upperArmL', -1, null], ['upperArmR', 1, null], ['forearmHandL', -1, 'upperArmL'], ['forearmHandR', 1, 'upperArmR']]) {
        if (!ok(n)) { looseS[n] = null; continue; }
        const o = parts[n], T = { x: o.rotation.x, z: o.rotation.z }; let s = looseS[n];
        if (!s) s = looseS[n] = { x: T.x, vx: 0, z: T.z, vz: 0 };
        if (ctl[n]) { s.x = T.x; s.z = T.z; s.vx = s.vz = 0; continue; }                 // attack swipe drives these joints directly
        const fa = up ? ARM.fore : ARM.upper, drx = (up ? 0 : -hy * ARM.bounce) + tv * side * ARM.twist * (up ? 0.5 : 1) * (HVY ? 0.25 : 1), drz = (-tz * ARM.swing * (up ? 0.5 : 1) + tv * ARM.twist * 0.4 * (up ? 0.5 : 1)) * (HVY ? 0.25 : 1);
        s.vx += (-fa.k * (s.x - T.x) - fa.c * s.vx + drx) * dtc; s.x += s.vx * dtc;
        s.vz += (-fa.k * (s.z - T.z) - fa.c * s.vz + drz) * dtc; s.z += s.vz * dtc;
        o.rotation.x = clamp3(s.x, -2.4, 1.6); o.rotation.z = clamp3(s.z, side < 0 ? -1.3 : -0.45, side < 0 ? 0.45 : 1.3);
      }
    }
    {   // hands: the wrist is its own spring, aimed by the pose but dragged by the forearm's motion, so it lags, flops and overshoots. Fingers curl on staggered springs.
      const dtc = Math.min(dt, 1 / 40);
      HS.forEach((h, i) => {
        const un = i ? 'upperArmR' : 'upperArmL', fn = i ? 'forearmHandR' : 'forearmHandL'; if (!ok(fn)) return;
        const fo = parts[fn], hand = h.hand || (h.hand = fo.children.find(c => c.userData.hand)); if (!hand) return;
        const ax = (ok(un) ? parts[un].rotation.x : 0) + fo.rotation.x, az = (ok(un) ? parts[un].rotation.z : 0) + fo.rotation.z;
        const wx = h.pax === null ? 0 : (ax - h.pax) / Math.max(dt, 1e-3), wz = h.paz === null ? 0 : (az - h.paz) / Math.max(dt, 1e-3); h.pax = ax; h.paz = az;
        h.wvx += (wx - h.wvx) * Math.min(1, dt * 18); h.wvz += (wz - h.wvz) * Math.min(1, dt * 18);
        const tx = h.tx - clamp3(0.075 * h.wvx, -0.7, 0.7), tz = -h.side * 0.08 - clamp3(0.06 * h.wvz, -0.4, 0.4);
        h.vx += (-46 * (h.x - tx) - 4.0 * h.vx) * dtc; h.x += h.vx * dtc; h.vz += (-46 * (h.z - tz) - 4.0 * h.vz) * dtc; h.z += h.vz * dtc;
        hand.rotation.x = clamp3(h.x, -1.2, 1.0); hand.rotation.z = clamp3(h.z, -0.6, 0.6);
        const F = hand.userData.fingers || []; for (let j = 0; j < F.length; j++) {
          const fg = F[j], fs = h.fs[j] || (h.fs[j] = { c: h.cl, v: 0 }), k = 60 + j * 16;
          fs.v += (-k * (fs.c - h.cl) - 0.8 * Math.sqrt(k) * fs.v) * dtc; fs.c += fs.v * dtc;
          fg.f.rotation.x = -0.12 - 0.7 * fs.c; if (fg.tip) fg.tip.rotation.x = -0.3 - 0.9 * fs.c; fg.f.rotation.z = fg.ang * (1 + 0.3 * (1 - clamp3(fs.c, -0.6, 1)));
        }
      });
    }
    if (RIG) RIG.pose(dt, { mode, atk, ATK });
    showRecoil();
    // springs: positional recoil + torso tilt, part squash, part flash
    const sp = (o, kx, c2, dt2, key, vkey) => { o[vkey] += (-kx * o[key] - c2 * o[vkey]) * dt2; o[key] += o[vkey] * dt2; };
    sp(rec, 90, 10, dt, 'x', 'vx'); sp(rec, 90, 10, dt, 'z', 'vz'); sp(tilt, 110, 8, dt, 'x', 'vx'); sp(tilt, 110, 8, dt, 'z', 'vz');
    root.position.x = rec.x; root.position.z = rec.z;
    torso.rotation.x += tilt.x; torso.rotation.z += tilt.z; head.rotation.x += tilt.x * 0.6;
    for (const n in sq) { const q = sq[n]; q.v += (-220 * q.x - 14 * q.v) * dt; q.x += q.v * dt; if (ok(n)) parts[n].scale.set(1 + q.x, 1 - q.x * 0.8, 1 + q.x); }
    for (const n in flash) {
      flash[n] = Math.max(0, flash[n] - dt); const f = flash[n] / 0.14;
      if (matsOf[n]) for (const m of matsOf[n]) if (m.userData.base) m.color.copy(m.userData.base).lerp(WHITE, f);
    }
    if (RIG) { RIG.step(dt, { mode, atk, ATK, walk: !!walk, speed: speedNow }); return; }
    // keep the lowest point on the floor
    group.updateMatrixWorld(true);
    let minY = 1e9;
    const lowParts = mode === 'crawl' ? [group] : [legL, legR].filter(l => ok(l.name));
    for (const o of lowParts) { box.setFromObject(o); minY = Math.min(minY, box.min.y - group.position.y); }
    if (minY < 1e8) root.position.y -= minY;
  }
  // Siphon shockwave on a brittle zombie: most chunks tear out, limbs let go, then the body ragdolls with a big launch
  function shatter(dir) {
    if (!alive) return;
    for (const [list, pt] of [[chunksT, 'torso'], [chunksH, 'head']]) for (const ch of list) if (!ch.out && Math.random() < 0.75) { popChunk(ch, dir, CARVE.power * 1.5); regDmg[ch.region] = TH[pt]; }
    for (const n of ['upperArmL', 'upperArmR', 'legL', 'legR']) if (!gone.has(n) && Math.random() < 0.55) detach(n, dir, 1.4);
    damage('torso', 999, parts.torso.getWorldPosition(V()), dir, { carve: true, kind: 'shotgun', weapon: 'supershotgun' });
  }
  update(0, 0, 'idle');

  return {
    group, parts, update, startAttack, cancelAttack, setFrantic: k => { frantic = k; gait = k > 1 ? (HVY ? 'heavyRun' : 'hurry') : gait0; }, setSpeed: v => { speedNow = v; }, setGait: g => { gait0 = g === 'hurry' ? gait0 : g; gait = g; }, get gait() { return gait; }, palette: C, dims: DIMS, eyes: { eyeL, eyeR },
    hp, hpMax: HP_MAX, damage, raycast, detach, dispose, grab, regionDamage: regDmg,
    chunkCounts: () => ({ torso: [chunksT.filter(c => !c.out).length, chunksT.length], head: [chunksH.filter(c => !c.out).length, chunksH.length] }),
    get decals() { return decals.length; }, get ragdoll() { return !!rag; },
    get alive() { return alive; }, get mode() { return mode; }, get speedMul() { return speedMul; }, get rig() { return group.userData.rig || null; }, get moveMul() { return speedMul * moveMul() * (group.userData.rig ? group.userData.rig.surge : 1); }, get staggering() { return stagger > 0; },
    // Siphon drain: 0 = normal muted palette, 1 = fully gray (monsters drained by the Siphon)
    setDrain: (k) => { drain = k; recolor(); }, setPaint: (k) => { paintK = k; recolor(); }, setHold: (k) => { holdK = k; }, scaleHp: (f) => { for (const n in hp) if (hp[n] > 0) hp[n] = Math.max(1, hp[n] * f); },
    get drain() { return drain; }, shatter, recoil: (part, dir, weapon) => applyRecoil(part, dir, weapon), blast, railPierce, get frozen() { return hold > 0; }, recoilState: RS,
  };
}



// ============================ constants & helpers ============================
const PINK='#F860B0',YEL='#F8E088',MINT='#48D8A8',INK='#07070d',PALE='#e9ebf2',DANGER='#ff3d7a';
