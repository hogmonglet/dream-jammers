# game-side changes the new models need, shared by the game build and the viewer
def P(s):
    def r(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    r("hurry: { hip: 0.72, st: 0.46, lift: 1.45, lean: 0.28, bob: 0.05 } };","""hurry: { hip: 0.72, st: 0.46, lift: 1.45, lean: 0.28, bob: 0.05 },
    heavy: { hip: 0.46, st: 0.6, lift: 0.95, lean: 0.06, bob: 0.045 }, heavyRun: { hip: 0.64, st: 0.52, lift: 1.2, lean: 0.17, bob: 0.07 } };
  // heavies (the Painter): no limp, no dragging foot, no stumbles, no hungry reaching. opts.heavy = body scale, so the feet match the ground speed
  const HVY = opts.heavy || 0; if (HVY) { VAR.limp = 0; VAR.lurch = 0.03; VAR.nextStumble = 1e9; VAR.headTilt *= 0.25; VAR.spread = 0; gait0 = gait = 'heavy'; }""")
    r("gait = k > 1 ? 'hurry' : gait0;","gait = k > 1 ? (HVY ? 'heavyRun' : 'hurry') : gait0;")
    r("clampG(6.2832 * speedNow * GG.st","clampG(6.2832 * speedNow / (HVY || 1) * GG.st");r("(gait === 'drag' ? 0.78 : 1)), 2, 26)","(gait === 'drag' ? 0.78 : 1)), 2, HVY ? 15 : 26)")
    r("if (mode !== 'crawl' && rw > 0.01) AR.forEach","""if (HVY && mode !== 'crawl') {                 // big arms hang wide and swing against the legs
        const sw = Math.cos(ph) * (walk ? (fr > 1 ? 0.5 : 0.3) : 0.05), bend = walk ? (fr > 1 ? 0.75 : 0.4) : 0.3;
        for (const [un, fn, sd] of [['upperArmL', 'forearmHandL', -1], ['upperArmR', 'forearmHandR', 1]]) {
          if (ok(un)) parts[un].rotation.set(0.06 - sd * sw, 0, sd * 0.3); if (ok(fn)) parts[fn].rotation.set(-bend - Math.max(0, sd * sw) * 0.5, 0, -sd * 0.16); ctl[un] = ctl[fn] = true; }
        HS.forEach(h => { h.tx = 0; }); }
      if (mode !== 'crawl' && rw > 0.01 && !HVY) AR.forEach""")
    r("+ tv * side * ARM.twist * (up ? 0.5 : 1), drz = -tz * ARM.swing * (up ? 0.5 : 1) + tv * ARM.twist * 0.4 * (up ? 0.5 : 1);","+ tv * side * ARM.twist * (up ? 0.5 : 1) * (HVY ? 0.25 : 1), drz = (-tz * ARM.swing * (up ? 0.5 : 1) + tv * ARM.twist * 0.4 * (up ? 0.5 : 1)) * (HVY ? 0.25 : 1);")
    r("const wname = hits[0].weapon || 'shotgun', wm","const hv = opts.heavy || 1, wname = hits[0].weapon || 'shotgun', wm")
    r("dd >= -0.04 && dd <= CARVE.depth * dm)","dd >= -0.04 * hv && dd <= CARVE.depth * dm * hv)")
    r("dd > CARVE.depth * dm && dd <= CARVE.exitDepth * dm)","dd > CARVE.depth * dm * hv && dd <= CARVE.exitDepth * dm * hv * 1.2)")
    r("lat <= r2 + CARVE.chunkSlack * 0.3","lat <= r2 + CARVE.chunkSlack * (hv > 1 ? 1 : 0.3)")
    r("lat <= r + CARVE.chunkSlack && dd","lat <= (r + CARVE.chunkSlack) * (hv > 1 ? 1.35 : 1) && dd")
    r("          placeDecal(ctr, first.normal, r * 0.85, first.object);","""          if (!n && opts.organic && c.hits.length >= 4) { const near = nearestChunk(pt, ctr); if (near && near.g.getWorldPosition(V()).distanceTo(ctr) < 0.3 * hv) { popChunk(near, dir, CARVE.power * wm); regDmg[near.region] = TH[pt]; n++; } }   // a solid blast always takes a bite
          if (!(opts.organic && n)) placeDecal(ctr, first.normal, r * 0.85, first.object);""")
    r("placeDecal(ex.point, nn, r2 * 0.85, ex.object); burst","if (!(opts.organic && m)) placeDecal(ex.point, nn, r2 * 0.85, ex.object); burst")
    # ---- vine arms (the Tendril): long curls that sway and reach instead of elbows and claws
    r("if (mode !== 'crawl' && rw > 0.01 && !HVY) AR.forEach","""if (opts.vine && mode !== 'crawl') {
        const T2 = t * 1.5; for (const [un, fn, sd] of [['upperArmL', 'forearmHandL', -1], ['upperArmR', 'forearmHandR', 1]]) {
          const w = T2 + (sd > 0 ? 1.7 : 0), rc = rw * (0.5 + 0.35 * Math.sin(w * 0.9));                 // rc: how far this arm is reaching right now
          if (ok(un)) parts[un].rotation.set(-0.08 - 0.75 * rc + 0.06 * Math.sin(w), sd * -0.35 * rc, sd * (0.35 + 0.07 * Math.sin(w * 0.8)));
          if (ok(fn)) parts[fn].rotation.set(-0.45 * rc + 0.09 * Math.sin(w + 0.9), 0.10 * Math.sin(w * 0.7), sd * (0.10 * Math.sin(w + 1.4)));
          ctl[un] = ctl[fn] = true; }
        HS.forEach((h, i) => { h.tx = 0.22 * Math.sin(T2 * 1.3 + i * 2.1); }); }
      if (mode !== 'crawl' && rw > 0.01 && !HVY && !opts.vine) AR.forEach""")
    r("const blobMats = [new THREE.MeshBasicMaterial({ color: C.skin }), new THREE.MeshBasicMaterial({ color: C.skinDark })];","const blobMats = [new THREE.MeshBasicMaterial({ color: opts.blob ? opts.blob[0] : C.skin }), new THREE.MeshBasicMaterial({ color: opts.blob ? opts.blob[1] : C.skinDark })];")
    # ---- creature rigs (the Tendril): the rig owns the body pose, the ground contact and the corpse's loose parts
    r("    if (!alive) { if (rag) ragStep(dt); return; }","    const RIG = group.userData.rig; if (!alive) { if (rag) ragStep(dt); if (RIG && group.parent) RIG.limp(dt); return; }")
    r("    showRecoil();\n    // springs","    if (RIG) RIG.pose(dt, { mode, atk, ATK });\n    showRecoil();\n    // springs")
    r("    // keep the lowest point on the floor\n","    if (RIG) { RIG.step(dt, { mode, atk, ATK, walk: !!walk, speed: speedNow }); return; }\n    // keep the lowest point on the floor\n")
    r("get moveMul() { return speedMul * moveMul(); }","get rig() { return group.userData.rig || null; }, get moveMul() { return speedMul * moveMul() * (group.userData.rig ? group.userData.rig.surge : 1); }")
    r("group.updateMatrixWorld(true); box.setFromObject(group); root.position.y -=","group.updateMatrixWorld(true); if (group.userData.rig) group.userData.rig.box(box); else box.setFromObject(group); root.position.y -=")
    # goo bursts: a round, uneven splash instead of a cube of dots
    r("const v = dir.clone().multiplyScalar(2.2 + Math.random() * 2).add(V((Math.random() - .5) * 3, 1 + Math.random() * 2.5, (Math.random() - .5) * 3));","const q = V(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1); while (q.lengthSq() > 1) q.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1); q.multiplyScalar(1.1 + Math.random() * 1.1); q.y += 2.1; const v = dir.clone().multiplyScalar(1.6 + Math.random() * Math.random() * 4).add(q); m.position.addScaledVector(q, 0.02 * Math.random());")
    return s
