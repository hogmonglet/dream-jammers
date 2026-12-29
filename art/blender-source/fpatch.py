def F(s):
    def r(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
    r(" const _bp=new V3(),_bq=new V3();"," const BF=BLZ.on?blFloater({root,group,bodyG,cheeks,eyes,lids,pacG,braidG,braids,bsegs,bodyM,cheekM,eyeM,lidM,pacM,coreM:sm(0x8a76ff)}):null;\n const _bp=new V3(),_bq=new V3();")
    r("pp=sg.position}}}","pp=sg.position}}if(BF)BF.braid()}")
    r("lerp(_gr.setRGB(l*.7,l*.7,l*.7),drain)}})}","lerp(_gr.setRGB(l*.7,l*.7,l*.7),drain)}});if(BF)blGray(group,drain)}")
    r("  let killed=false;if(hp<=0){killed=true;die(part==='head'?'headshot':'ragdoll',false)}\n  return{killed,part,knocked:a>12}}","  const tore=!!BF&&part!=='tail'&&BF.hit(point,a,d,drain);\n  let killed=false;if(hp<=0){killed=true;die(part==='head'?'headshot':'ragdoll',false)}\n  return{killed,part,knocked:tore||a>12}}")
    r("  if(shatter){bodyG.visible=false;","  if(shatter){if(BF)BF.all(new V3(0,0,1),.9);bodyG.visible=false;")
    r("  if(flash>0)flash=Math.max(0,flash-dt);if(hitDecay>0)","  if(BF)BF.step(dt);if(flash>0)flash=Math.max(0,flash-dt);if(hitDecay>0)")
    r("  for(const s of bsegs){s.position.y+=(-.5-s.position.y)*Math.min(1,dt*3);s.scale.multiplyScalar(1-dt*.25)}","  for(const s of bsegs){s.position.y+=(-.5-s.position.y)*Math.min(1,dt*3);s.scale.multiplyScalar(1-dt*.25)}if(BF)BF.braid();")
    r(" function dispose(){group.parent&&group.parent.remove(group);for(const s of solid)s.m.dispose()"," function dispose(){if(BF)BF.clear();group.parent&&group.parent.remove(group);for(const s of solid)s.m.dispose()")
    r("isFloater:true,get pacWorld()","isFloater:true,get pieces(){return BF?[BF.left(),BF.n]:null},get pacWorld()")
    # the guard rides in front of the cheeks, and the cheeks puff outward and back instead of over it
    r("  pacG.position.z=.47-.02*s+PAC1.x*.02-.02*charge;pacG.rotation.x=.25*s*-1+PAC1.x*.15;pacG.rotation.z=PAC1.x*.1;","""  if(BF){const pk=clamp(PAC1.x,-1.2,1.6),sk=clamp(s,-.2,1.25);cheeks.forEach((c,i)=>{const sd=i?-1:1,g=.21*(1+.18*s)*puff-.21;c.position.set(sd*(.275+g*.95+.012*sk),-.1,.285-g*.9)});
   pacG.position.z=.545-.012*sk+Math.max(-.012,pk*.02)-.008*charge;pacG.rotation.x=clamp(-.05*sk+pk*.06,-.07,.12);pacG.rotation.z=pk*.1}
  else{pacG.position.z=.47-.02*s+PAC1.x*.02-.02*charge;pacG.rotation.x=.25*s*-1+PAC1.x*.15;pacG.rotation.z=PAC1.x*.1}""")
    return s
