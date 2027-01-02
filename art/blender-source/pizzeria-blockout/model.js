// Pizzeria remodel blockout. Metres. +x right, +z toward the street, origin at the middle of the 11 x 11 footprint.
window.build=(THREE)=>{const G=new THREE.Group();let id=1;const V=THREE.Vector3;
const add=(g,x,y,z,o)=>{o=o||{};const m=new THREE.Mesh(g,null);m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);if(o.s)m.scale.set(...o.s);m.userData={id:o.id||id++,pat:o.pat||0};G.add(m);return m};
const box=(w,h,d,x,y,z,o)=>add(new THREE.BoxGeometry(w,h,d),x,y+h/2,z,o);
const shape=p=>{const s=new THREE.Shape();p.forEach((q,i)=>s[i?'lineTo':'moveTo'](q[0],q[1]));return s};
const arch=(w,y0,ys,n)=>{const r=w/2,p=[[-r,y0]];for(let i=0;i<=n;i++){const a=Math.PI-Math.PI*i/n;p.push([Math.cos(a)*r,ys+Math.sin(a)*r])}p.push([r,y0]);return p};
const ext=(s,d)=>new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:30});
const H=3.8;
// front wall with the oven-mouth door and two arched windows
{const s=shape([[-5.5,0],[5.5,0],[5.5,H],[-5.5,H]]);s.holes.push(new THREE.Path(arch(3.0,0,1.5,30).map(q=>new THREE.Vector2(...q))));for(const k of[-1,1])s.holes.push(new THREE.Path(arch(1.9,.95,1.75,20).map(q=>new THREE.Vector2(q[0]+k*3.95,q[1]))));add(ext(s,.3),0,0,5.2,{pat:1})}
box(.3,H,10.7,-5.35,0,-.15,{pat:2});
// right wall with the take-out window
{const s=shape([[-5.35,0],[5.2,0],[5.2,H],[-5.35,H]]),h=new THREE.Path();[[.2,1.05],[2.8,1.05],[2.8,2.5],[.2,2.5]].forEach((q,i)=>h[i?'lineTo':'moveTo'](...q));s.holes.push(h);const m=add(ext(s,.3),5.5,0,0,{pat:2,r:[0,-Math.PI/2,0]});m.scale.set(1,1,1);}
box(.3,H,1.0,-5.2,0,-5.35);box(7.6,H,.3,1.7,0,-5.35);box(2.6,H-2.4,.3,-3.4,2.4,-5.35);box(2.6,2.4,.1,-3.4,0,-5.4);
box(11,.2,11,0,H-.2,0);box(11,.02,11,0,0,0);
// brick mouth round the door, standing proud of the wall
{const o=arch(5.0,0,1.5,40),n=arch(3.0,0,1.5,40).reverse(),s=shape(o.concat(n));add(ext(s,1.1),0,0,5.5,{pat:3})}
{const s=shape([[-.42,2.95],[.42,2.95],[.58,4.35],[-.58,4.35]]);add(ext(s,1.3),0,0,5.5)}
// crust fangs hanging inside the mouth
for(let i=0;i<9;i++){const a=Math.PI*(.10+.80*i/8);if(i===4)continue;const c=new THREE.ConeGeometry(.19,.60,16);add(c,Math.cos(a)*1.36,1.5+Math.sin(a)*1.36,6.22,{r:[0,0,a+Math.PI/2]})}
// front step
add(new THREE.CylinderGeometry(2.5,2.5,.14,40,1,false,-Math.PI/2,Math.PI),0,.07,6.6,{s:[1,1,.42]});
// puffy crust parapet, all the way round
{const c=(x,z,l,ry)=>{const g=new THREE.CylinderGeometry(.42,.42,l,18,1,true);add(g,x,H+.34,z,{r:[Math.PI/2,0,ry],id:900})};const n=14;
 const P=[];const bump=(x,z,i)=>add(new THREE.SphereGeometry(1,18,12),x,H+.36,z,{s:[.60+.06*Math.sin(i*2.1),.44+.05*Math.sin(i*3.7),.60+.06*Math.cos(i*1.7)],id:900+i});let i=0;for(let k=0;k<=11;k++){const x=-5.5+k;bump(x,5.5,i++);bump(x,-5.5,i++)}for(let k=1;k<11;k++){const z=-5.5+k;bump(-5.5,z,i++);bump(5.5,z,i++)}}
// melted cheese under the crust, dripping down the front and both sides
{const drip=(L,seed)=>{const p=[[0,.30]];const n=Math.round(L/.9);for(let i=0;i<n;i++){const x0=L*i/n,w=L/n,d=.28+.75*Math.abs(Math.sin(i*2.3+seed))*(i%2?.45:1);for(let k=0;k<=10;k++){const u=k/10,y=-Math.pow(Math.sin(Math.PI*u),.55)*d;p.push([x0+w*u,y])}}p.push([L,.30]);return shape(p)};
 add(ext(drip(11.5,1),.12),-5.75,H-.12,5.52,{id:801});add(ext(drip(11.3,4),.12),5.52,H-.12,5.6,{r:[0,Math.PI/2,0],id:802});add(ext(drip(11.3,7),.12),-5.52,H-.12,-5.6,{r:[0,-Math.PI/2,0],id:803})}
// window awnings, sills, and take-out shelf
const awn=(x,z,w,ry)=>{const g=new THREE.Group();const n=Math.round(w/.36);for(let i=0;i<n;i++){const s=shape([[0,0],[.95,-.55],[.95,-.80],[0,-.10]]);const m=add(ext(s,w/n),0,0,0,{id:700+i%2+(ry?2:0)});m.position.set(x+(ry?0:-w/2+w*i/n),ry?2.95:3.05,z+(ry?w/2-w*i/n:0));m.rotation.y=ry?Math.PI/2+Math.PI/2:-Math.PI/2;if(ry){m.rotation.y=0;m.position.z=z-w/2+w*i/n}else{m.position.x+=w/n}}};
awn(-4.0,5.52,2.3,0);awn(4.0,5.52,2.3,0);awn(5.52,1.5,3.0,1);
for(const k of[-1,1]){box(2.3,.14,.4,k*3.95,.80,5.6);box(.07,1.75,.08,k*3.95,.95,5.3);box(1.9,.07,.08,k*3.95,1.72,5.3);box(2.1,.5,.45,k*3.95,.28,5.75)}
box(.55,.1,2.9,5.72,.95,1.5);
// oven dome breaking through the back of the roof, with a crooked chimney
add(new THREE.SphereGeometry(3.0,40,20,0,Math.PI*2,0,Math.PI/2),.6,H+.1,-2.1,{s:[1,.80,1],pat:4});add(new THREE.TorusGeometry(3.02,.18,10,50),.6,H+.16,-2.1,{r:[Math.PI/2,0,0]});
for(const[x,y,w,h,r]of[[2.05,5.55,1.15,1.5,-.10],[2.22,6.95,1.0,1.4,.07]])add(new THREE.BoxGeometry(w,h,w),x,y+h/2-.1,-2.9,{r:[0,0,r],pat:5});box(1.45,.24,1.45,2.16,8.20,-2.9);add(new THREE.CylinderGeometry(.34,.34,.5,18),2.16,8.68,-2.9);
// smoke
[[2.3,9.5,.42],[2.0,10.15,.60],[2.55,10.95,.78],[1.9,11.75,.62]].forEach(([x,y,r])=>add(new THREE.SphereGeometry(r,22,14),x,y,-2.9));
// sign board over the mouth: blank, for his lettering
{const p=[],q=[];for(let i=0;i<=30;i++){const x=-3.1+6.2*i/30,c=.55*(1-Math.pow(x/3.1,2));p.push([x,5.55+c+.0]);q.unshift([x,4.45+c*.7])}add(ext(shape(p.concat(q)),.22),0,0,5.75,{id:950});}
for(const k of[-2.2,2.2])box(.12,.9,.12,k,4.0,5.75);
// slice sign on a pole at the front left corner
add(new THREE.CylinderGeometry(.09,.09,6.3,14),-6.15,3.15,6.0);add(new THREE.SphereGeometry(.17,14,10),-6.15,6.38,6.0);box(1.9,.1,.1,-7.0,6.0,5.95);
{const s=shape([[-1.0,1.05],[0,-1.55],[1.0,1.05]]);add(ext(s,.18),-7.15,4.55,5.91,{id:960,r:[0,0,.10]});for(const[x,y,r]of[[-.42,.62,.24],[.36,.45,.26],[-.05,-.15,.24]])add(new THREE.CylinderGeometry(r,r,.26,22),-7.15+x,4.55+y,6.0,{r:[Math.PI/2,0,0]});
 for(let i=0;i<5;i++)add(new THREE.SphereGeometry(.27,16,12),-8.2+i*.5+.02,5.66+.05*i,6.0,{id:970+i})}
return G};
