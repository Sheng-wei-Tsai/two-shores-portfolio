// Ten birds, five a side: low-poly but recognisable from the ride camera. Each species is three
// InstancedMeshes (body, legs, wings) and lives in flocks round its home: perched in the trees or on a
// lamp, feeding on the ground, or flying between the two. The natural history (who is out when, who
// comes down to feed, how close the bike may come) is in src/bird-mix.js; this file draws and moves them.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { SPECIES, FLOCKS, activity, grounded, flushes, callRate, pickPerch, NESTS, nesting, swoops, swoopPath } from './bird-mix.js'

// ---------- parts, in the bird's own frame: +x forward, +y up, +z to its right; metres, life size ----------
const COL=new Map(),col=c=>{if(!COL.has(c))COL.set(c,new T.Color(c));return COL.get(c)}
// Colour each triangle by its centroid. paint is a colour or fn(centroid) → colour.
function paint(geo,p){
 geo=geo.index?geo.toNonIndexed():geo
 const pos=geo.attributes.position,n=pos.count,a=new Float32Array(n*3),v=new T.Vector3()
 for(let i=0;i<n;i+=3){
  v.set(0,0,0);for(let k=0;k<3;k++)v.x+=pos.getX(i+k)/3,v.y+=pos.getY(i+k)/3,v.z+=pos.getZ(i+k)/3
  const c=col(typeof p==='function'?p(v.x,v.y,v.z):p);for(let k=0;k<3;k++)a.set([c.r,c.g,c.b],(i+k)*3)
 }
 geo.setAttribute('color',new T.BufferAttribute(a,3));geo.deleteAttribute('uv');return geo
}
// An ellipsoid; paint sees the unit sphere (u forward, v up, w right) before it is stretched and tilted.
function ell([rx,ry,rz],[x,y,z],p,tilt=0,seg=[8,6]){
 const g=paint(new T.SphereGeometry(1,seg[0],seg[1]),p);g.scale(rx,ry,rz);if(tilt)g.rotateZ(tilt);g.translate(x,y,z);return g
}
// A bill (or crest feather) from base, pointing forward and tilted by pitch; droop bends it down.
// paint sees t, 0 at the base and 1 at the tip, and the height above the bill's own axis.
function cone(len,r,[x,y,z],p,{pitch=0,droop=0,sides=5}={}){
 const g=new T.ConeGeometry(r,len,sides);g.translate(0,len/2,0);g.rotateZ(-Math.PI/2)
 const pos=g.attributes.position
 for(let i=0;i<pos.count;i++){const t=pos.getX(i)/len;pos.setY(i,pos.getY(i)-droop*t*t)}
 const out=paint(g,typeof p==='function'?(cx,cy)=>p(cx/len,cy+droop*(cx/len)**2):p)
 if(pitch)out.rotateZ(pitch);out.translate(x,y,z);return out
}
// A tail: a thin slab running back from base, tilted by pitch (+ up); paint sees t 0..1 along it.
function tail(len,w,[x,y,z],p,{pitch=0,taper=.3,th=.012}={}){
 const g=new T.BoxGeometry(len,th,w,6,1,1);g.translate(-len/2,0,0)
 const pos=g.attributes.position
 for(let i=0;i<pos.count;i++){const t=-pos.getX(i)/len;pos.setZ(i,pos.getZ(i)*(1-taper*t))}
 const out=paint(g,typeof p==='function'?cx=>p(-cx/len):p);out.rotateZ(pitch);out.translate(x,y,z);return out
}
const box=(w,h,d,[x,y,z],c)=>{const g=paint(new T.BoxGeometry(w,h,d),c);g.translate(x,y,z);return g}
// The right wing, flat, spreading along +z from the shoulder with the chord running back (-x).
// paint(t, s): t 0 at the shoulder to 1 at the tip, s 0 at the leading edge to 1 at the trailing edge.
function wing(span,chord,p,sweep=.35){
 const tip=[-chord*.55-span*sweep*.5,span],mid=[-span*sweep*.2,span*.55]
 const P=[[0,0],[-chord,0],[-chord*.95,span*.55],tip,[tip[0]+chord*.35,span*.97],mid] // leading edge, trailing edge, tip
 const tri=[[0,1,5],[1,2,5],[2,3,5],[5,3,4]],a=[]
 for(const t of tri)for(const k of t)a.push(P[k][0],0,P[k][1])
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals()
 return paint(g,(x,y,z)=>{const t=z/span,lead=-span*sweep*.2*Math.min(1,t/.55),back=-chord+(chord*.05)*Math.min(1,t/.55);return typeof p==='function'?p(t,T.MathUtils.clamp((lead-x)/Math.max(lead-back,.01),0,1)):p})
}
// Two legs and feet standing on y = 0 below the hip.
function legs(L,c,spread,foot=c,w=.008){
 const out=[]
 for(const z of [-spread,spread])out.push(box(w,L,w,[0,L/2,z],c),box(w*4.5,w*.8,w*2.2,[w*1.2,w*.4,z],foot))
 return out
}

// Painters for stripes and spots.
const bars=(n,a,b,from=0)=>t=>t<from?a:Math.floor(t*n)%2?b:a

// Each model: body parts, legs, the wing (span, chord, paint), the hip (pivot for pecking) and the
// shoulder (wing root, right side). The numbers are the bird's own size; SPECIES[id].scale enlarges them.
const MODELS={
 // 台灣藍鵲: deep blue with a black hood, red bill and feet, and a very long white-tipped tail.
 bluemagpie(){
  const L=.045,y=L+.05
  return {hip:[0,L,0],shoulder:[.03,y+.042,.035],
   body:[ell([.1,.052,.052],[0,y,0],u=>u>.35?'#121214':'#2d5cb0'),ell([.042,.042,.04],[.1,y+.045,0],(u,v,w)=>u>.6&&Math.abs(v-.25)<.2&&Math.abs(w)>.55?'#f2d23a':'#121214'),
    cone(.038,.011,[.135,y+.042,0],'#d8342b',{droop:.004}),
    tail(.4,.055,[-.08,y+.01,0],t=>t>.9?'#f1f3f6':t>.82?'#16161a':'#3466b8',{pitch:.08,taper:-.1})],
   legs:legs(L,'#d33a2c',.02),wing:wing(.2,.11,(t,s)=>s>.82?'#e8eef5':t>.7?'#1f2f5a':'#3466b8')}
 },
 // 五色鳥: a chunky green barbet with a blue face, yellow brow and throat and red lores.
 barbet(){
  const L=.025,y=L+.048
  return {hip:[0,L,0],shoulder:[.02,y+.04,.032],
   body:[ell([.075,.05,.048],[0,y,0],(u,v)=>u>.65&&v>-.2?'#d62f2a':'#3f9a35'),
    ell([.042,.04,.04],[.07,y+.04,0],(u,v,w)=>v>.55?'#f0cf2a':v<-.45?'#f0cf2a':u>.75&&v>-.1?'#d62f2a':'#2f7fd0'),
    cone(.032,.015,[.105,y+.038,0],'#3b3936',{droop:.004}),tail(.07,.04,[-.065,y,0],'#3a8a32',{pitch:-.1})],
   legs:legs(L,'#7a8080',.018),wing:wing(.13,.075,(t,s)=>t>.75?'#2c6a2a':'#43a33a')}
 },
 // 帝雉: the male, blue-black with a red face, white bars on the wing and a long barred tail.
 pheasant(){
  const L=.1,y=L+.085
  return {hip:[0,L,0],shoulder:[.04,y+.072,.06],
   body:[ell([.16,.09,.085],[0,y,0],(u,v)=>v>.2?'#25305a':'#1b2140'),
    ell([.04,.045,.04],[.16,y+.08,0],(u,v,w)=>Math.abs(w)>.5&&v>-.4&&u>-.2?'#d9282c':'#1d2546'),
    cone(.035,.013,[.195,y+.075,0],'#c9c6b0',{droop:.008}),
    tail(.5,.06,[-.14,y+.03,0],bars(9,'#e9e6dc','#1b1b20',.08),{pitch:.12,taper:.4})],
   legs:legs(L,'#7d8670',.04,'#6c7360',.012),wing:wing(.3,.16,(t,s)=>s>.55&&s<.72?'#eceae2':'#1f2747')}
 },
 // 烏頭翁: Styan's bulbul, olive above and pale below, with a black cap, white throat and black whisker.
 bulbul(){
  const L=.022,y=L+.04
  return {hip:[0,L,0],shoulder:[.015,y+.032,.028],
   body:[ell([.07,.04,.04],[0,y,0],(u,v)=>v<-.1?'#e6e5dc':'#7c8a46'),
    ell([.032,.032,.03],[.065,y+.032,0],(u,v,w)=>v>.25?'#121212':v<-.25&&Math.abs(w)<.55?'#f6f6f2':Math.abs(w)>.55&&v<.1?'#121212':'#f6f6f2'),
    cone(.018,.007,[.092,y+.03,0],'#1a1a1a'),tail(.085,.04,[-.06,y+.005,0],'#6f7d3c',{pitch:-.05,taper:-.2})],
   legs:legs(L,'#1d1d1d',.014),wing:wing(.12,.065,(t,s)=>s<.25?'#b2c04c':'#74833f')}
 },
 // 小白鷺: white all over, a long S-necked wader on black legs with yellow feet and a black bill.
 egret(){
  const L=.22,y=L+.06
  return {hip:[0,L,0],shoulder:[.04,y+.048,.05],
   body:[ell([.13,.06,.06],[0,y,0],'#fbfbf8'),ell([.065,.022,.022],[.1,y+.06,0],'#fbfbf8',1.1),ell([.05,.02,.02],[.11,y+.15,0],'#fbfbf8',1.9),
    ell([.03,.025,.022],[.14,y+.2,0],(u,v,w)=>u>.4&&v>0&&Math.abs(w)>.5?'#e6c23a':'#fbfbf8'),
    cone(.095,.009,[.165,y+.2,0],'#202020',{pitch:-.15}),tail(.06,.05,[-.12,y,0],'#f4f4f0',{pitch:-.2})],
   legs:legs(L,'#1c1c1c',.025,'#e5c63a',.01),wing:wing(.45,.2,'#f8f8f5',.25)}
 },
 // 澳洲白䴉 (垃圾雞): grubby white with a bare black head and neck, a long curved bill and black plumes.
 ibis(){
  const L=.18,y=L+.08
  return {hip:[0,L,0],shoulder:[.05,y+.064,.065],
   body:[ell([.17,.08,.08],[0,y,0],(u,v)=>u<-.55&&v>-.3?'#1c1c1c':v<-.3?'#d9d6cb':'#ecebe4'),
    ell([.07,.025,.025],[.15,y+.07,0],'#1c1c1c',.9),ell([.035,.032,.03],[.2,y+.14,0],'#151515'),
    cone(.17,.012,[.225,y+.13,0],'#1a1a1a',{droop:.06,pitch:-.25}),tail(.07,.08,[-.15,y+.01,0],'#1e1e1e',{pitch:-.3})],
   legs:legs(L,'#3a2a2a',.03,'#3a2a2a',.012),wing:wing(.55,.22,(t,s)=>t>.82?'#1a1a1a':'#f1f0ea',.3)}
 },
 // 葵花鳳頭鸚鵡: white with a raised sulphur crest and a dark hooked bill.
 cockatoo(){
  const L=.05,y=L+.075,crest=[]
  for(const [p,z] of [[1.9,0],[2.2,-.012],[2.2,.012],[2.5,0]])crest.push(cone(.07,.01,[.1,y+.095,z],'#f3d23a',{pitch:p,sides:4}))
  return {hip:[0,L,0],shoulder:[.03,y+.06,.06],
   body:[ell([.12,.075,.07],[0,y,0],(u,v)=>v<-.4?'#efe9cf':'#f6f4ec'),ell([.055,.052,.05],[.11,y+.06,0],(u,v,w)=>u>.55&&Math.abs(v)<.3&&Math.abs(w)>.3?'#dbe7ef':'#f7f5ee'),
    ...crest,cone(.045,.022,[.155,y+.055,0],'#2c2c2e',{droop:.025}),tail(.16,.07,[-.1,y-.005,0],(t)=>t<.4?'#f1ecd6':'#f6f4ec',{pitch:-.25,taper:.1})],
   legs:legs(L,'#5d5d5d',.025),wing:wing(.42,.17,(t,s)=>s>.6&&t>.5?'#ece6c8':'#f6f4ec')}
 },
 // 彩虹吸蜜鸚鵡: blue head, lime collar, orange breast, blue belly, green back and tail, red bill.
 lorikeet(){
  const L=.02,y=L+.045
  return {hip:[0,L,0],shoulder:[.02,y+.036,.032],
   body:[ell([.07,.045,.042],[0,y,0],(u,v)=>u>.45&&v>.1?'#bfe03a':v<-.4?'#2b3fa4':u>.05&&v<.35?'#ef5a24':'#3aa43a'),
    ell([.035,.034,.032],[.07,y+.035,0],(u,v,w)=>u>.5&&Math.abs(v)<.25&&Math.abs(w)>.4?'#e8452b':'#2e46b8'),
    cone(.022,.01,[.1,y+.033,0],'#e23a2a',{droop:.01}),tail(.13,.035,[-.06,y-.005,0],(t)=>t>.7?'#c9d83a':'#3aa43a',{pitch:-.15,taper:.6})],
   legs:legs(L,'#6d7070',.015),wing:wing(.17,.08,(t,s)=>t>.75?'#2f7f30':'#3aa43a')}
 },
 // 笑翠鳥: a big-headed kingfisher, cream and brown with a dark eye stripe, blue wing spots and a barred tail.
 kookaburra(){
  const L=.03,y=L+.07
  return {hip:[0,L,0],shoulder:[.03,y+.056,.055],
   body:[ell([.11,.07,.068],[0,y,0],(u,v)=>v>.15?'#6b5038':'#efe7d4'),
    ell([.062,.058,.058],[.1,y+.065,0],(u,v,w)=>Math.abs(w)>.55&&v>-.2&&v<.35?'#4a3424':v>.6?'#a8957a':'#f2ecdf'),
    cone(.095,.022,[.15,y+.06,0],(t,h)=>h<-.002?'#d8cdb0':'#2b2622',{droop:.01}),
    tail(.14,.06,[-.1,y+.01,0],bars(6,'#b0622c','#2a1d14'),{pitch:-.2,taper:-.2})],
   legs:legs(L,'#7d7468',.02),wing:wing(.3,.13,(t,s)=>t<.4&&s<.45?'#5f8fb5':t>.7?'#3c2c20':'#5c4430')}
 },
 // 澳洲喜鵲: black and white, white nape and rump, white shoulder, pale bill with a black tip.
 magpie(){
  const L=.065,y=L+.065
  return {hip:[0,L,0],shoulder:[.03,y+.052,.055],
   body:[ell([.12,.065,.062],[0,y,0],(u,v)=>v>.25&&(u>.35||u<-.45)?'#f6f6f4':'#141414'),
    ell([.045,.045,.042],[.11,y+.055,0],(u,v,w)=>u<-.1&&v>-.3?'#f6f6f4':'#141414'),
    cone(.055,.014,[.15,y+.05,0],t=>t>.75?'#1a1a1a':'#cdd1d4',{droop:.006}),
    tail(.13,.065,[-.1,y+.01,0],t=>t<.55?'#f6f6f4':'#141414',{pitch:-.12,taper:-.1})],
   legs:legs(L,'#1d1d1d',.025),wing:wing(.3,.13,(t,s)=>t<.35&&s<.6?'#f6f6f4':'#141414')}
 },
}

// How far a crown spreads round its perch point, by tree, so the birds sit on the canopy, not in the air.
const CROWN={shrub:.35,bottlebrush:.6,palm:.7,banana:.6,betel:.5,banyan:1.8,jacaranda:1.4,gum:1.1,luan:1.1,poinciana:1.4,kapok:1.2,lamp:.18}
const crown=k=>CROWN[k]??1
const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a))

// perches: [{x, z, y: top, kind}]; stand(habitat, x, z): may a bird of that habitat stand there;
// onCall(id, x, y, z, alarm): a bird calls (src/nature-sound.js plays it); lures: {species: [[x, z]]}
// places a species is drawn to on the ground (the ibises to the wheelie bins); onSwoop(): a nesting
// magpie has started on the bike (src/ride.js says so).
export function createBirds({scene,ground,perches,stand,onCall=()=>{},lures={},onSwoop=()=>{}}){
 const group=new T.Group();group.name='Birds';scene.add(group)
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.8,flatShading:true})
 const wingMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.8,flatShading:true,side:T.DoubleSide})
 const species={}
 for(const id of Object.keys(SPECIES)){
  const flocks=FLOCKS.filter(f=>f[0]===id),n=flocks.reduce((s,f)=>s+SPECIES[id].flock[1],0)+(id==='magpie'?NESTS.length:0),m=MODELS[id]()
  // Folded, a wing reaches from the shoulder to just short of the body's rear end.
  const box3=g=>new T.Box3().setFromBufferAttribute(g.attributes.position),span=box3(m.wing).max.z
  m.foldK=T.MathUtils.clamp((m.shoulder[0]-box3(m.body[0]).min.x*.9)/span,.25,.55)
  const inst=(geos,mt,count)=>{const g=mergeGeometries(geos),im=new T.InstancedMesh(g,mt,count);im.frustumCulled=false;im.castShadow=true;im.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(im);return im}
  const body=inst(m.body,mat,n),leg=inst(m.legs,mat,n),wings=inst([m.wing],wingMat,n*2)
  body.name=`Bird ${id}`;species[id]={id,sp:SPECIES[id],m,body,leg,wings,n,meshes:[body,leg,wings]}
 }

 // Flocks and their members. A member is off (roosting unseen), sitting (on a perch or the ground), or flying.
 const flocks=[];const slotOf={}
 for(const [id,hx,hz,r] of FLOCKS){
  const sp=SPECIES[id],count=sp.flock[0]+Math.floor(Math.random()*(sp.flock[1]-sp.flock[0]+1))
  slotOf[id]=slotOf[id]??0
  const members=[]
  for(let i=0;i<sp.flock[1];i++)members.push({idx:slotOf[id]++,u:i<count?(i+.5)/count:2,mode:'off',x:hx,y:0,z:hz,yaw:Math.random()*TAU,want:0,pitch:0,peck:0,open:0,flick:0,
   flap:0,phase:Math.random()*TAU,act:Math.random()*3,walk:null,fl:null,seed:Math.random()*100,slot:null,leaving:false})
  flocks.push({id,sp,S:species[id],home:[hx,hz],r,members,spot:null,timer:0,ready:false})
 }

 // The spring nest guards: a magpie in each nest tree, drawn with the magpies' meshes after the flocks.
 const guards=NESTS.map(([x,z])=>{
  const p=perches.reduce((b,q)=>Math.hypot(q.x-x,q.z-z)<Math.hypot(b.x-x,b.z-z)?q:b),slot=[p.x,p.y-.08,p.z]
  const m={idx:slotOf.magpie++,mode:'off',x:p.x,y:p.y,z:p.z,yaw:Math.random()*TAU,want:0,pitch:0,peck:0,open:0,flick:0,flap:0,phase:0,act:1,walk:null,fl:null,seed:Math.random()*100,slot,leaving:false,sw:null}
  return {id:'magpie',sp:SPECIES.magpie,S:species.magpie,home:[x,z],r:0,members:[m],spot:{x:p.x,y:p.y,z:p.z,perch:p},m}
 })

 // ---------- where a flock can be ----------
 function groundSpot(f,bike,away=0){
  // Most visits to a lure: one bird right beside it, the rest about.
  const near=(lures[f.id]??[]).filter(([x,z])=>Math.hypot(x-f.home[0],z-f.home[1])<f.r+4&&(!away||Math.hypot(x-bike.x,z-bike.z)>=away))
  if(near.length&&Math.random()<.6){
   const [lx,lz]=near[Math.floor(Math.random()*near.length)],side=Math.random()<.5?-1:1
   if(stand(f.sp.habitat,lx+side*.6,lz))return {x:lx+side*.6,z:lz,y:ground.height(lx+side*.6,lz),perch:null,lure:[lx,lz],side}
  }
  for(let k=0;k<30;k++){
   const a=Math.random()*TAU,d=Math.sqrt(Math.random())*(f.r+(away?10:0)),x=f.home[0]+Math.cos(a)*d,z=f.home[1]+Math.sin(a)*d
   if(away&&Math.hypot(x-bike.x,z-bike.z)<away)continue
   if(stand(f.sp.habitat,x,z))return {x,z,y:ground.height(x,z),perch:null}
  }
  return null
 }
 function perchSpot(f,bike,away=0){
  if(!f.sp.perch)return null
  const ok=perches.filter(p=>!away||Math.hypot(p.x-bike.x,p.z-bike.z)>=away)
  const p=pickPerch(ok,f.id,f.home[0],f.home[1],f.r+(away?15:0),Math.random,f.spot?.perch)
  return p&&{x:p.x,z:p.z,y:p.y,perch:p}
 }
 function newSpot(f,cond,bike,away=0){
  const g=grounded(f.id,cond)&&f.sp.habitat
  const first=g&&(!f.sp.perch||Math.random()<.55)?groundSpot:perchSpot,second=first===groundSpot?perchSpot:(g?groundSpot:()=>null)
  return first(f,bike,away)??second(f,bike,away)
 }
 // A place for one member at the spot: spread over the canopy top, along the lamp head, or on the ground.
 function slot(f,i){
  const s=f.spot,big=f.sp.scale<1.4
  if(s.perch){
   const R=crown(s.perch.kind),a=Math.random()*TAU,rr=R*Math.sqrt(Math.random())*.85
   if(s.perch.kind==='lamp')return [s.x+(i%2?.12:-.12),s.y,s.z]
   return [s.x+Math.cos(a)*rr,s.y-.08-(rr/R)**2*R*.45,s.z+Math.sin(a)*rr]
  }
  if(s.lure&&i===0)return [s.x,ground.height(s.x,s.z),s.z] // the one at the bin
  for(let k=0;k<8;k++){
   const a=Math.random()*TAU,d=(big?.5:.25)+Math.random()*(big?1.6:.8),x=s.x+Math.cos(a)*d,z=s.z+Math.sin(a)*d
   if(stand(f.sp.habitat,x,z))return [x,ground.height(x,z),z]
  }
  return [s.x,ground.height(s.x,s.z),s.z]
 }

 // ---------- flight: a raised quadratic arc from where the bird is to `to` ----------
 function fly(f,m,to,delay=0,leaving=false){
  const from=[m.x,m.y,m.z],d=Math.hypot(to[0]-from[0],to[1]-from[1],to[2]-from[2])
  const apex=Math.max(from[1],to[1])+Math.min(1.5+.1*d,8)
  m.fl={from,to,t:-delay,dur:Math.max(.7,d/f.sp.speed),cy:2*apex-(from[1]+to[1])/2}
  m.mode='fly';m.leaving=leaving;m.walk=null
 }
 // Off into the sky (away from the bike and never toward the camera, which sits to the south) or back from it.
 function skyPoint(f,bike){
  const s=f.spot??{x:f.home[0],y:0,z:f.home[1]}
  let a=Math.atan2(s.z-bike.z,s.x-bike.x)+rnd(-.6,.6);if(Math.sin(a)>.3)a=Math.atan2(.3,Math.cos(a))
  return [s.x+Math.cos(a)*35,s.y+14,s.z+Math.sin(a)*35]
 }
 function relocate(f,spot,bike,{instant=false}={}){
  f.spot=spot
  f.members.forEach((m,i)=>{
   if(m.mode==='off')return
   const to=m.slot=slot(f,i)
   if(instant){m.x=to[0];m.y=to[1];m.z=to[2];m.mode='sit'}else fly(f,m,to,i*rnd(.05,.25))
  })
 }

 // ---------- matrices ----------
 const M=new T.Matrix4(),R=new T.Matrix4(),A=new T.Matrix4(),B=new T.Matrix4(),Z=new T.Matrix4().makeScale(0,0,0)
 const q=new T.Quaternion(),Y=new T.Vector3(0,1,0),P=new T.Vector3(),S=new T.Vector3()
 function draw(f,m){
  const {S:sp,sp:info}=f,{m:mod}=sp,i=m.idx
  if(m.mode==='off'){sp.body.setMatrixAt(i,Z);sp.leg.setMatrixAt(i,Z);sp.wings.setMatrixAt(i*2,Z);sp.wings.setMatrixAt(i*2+1,Z);return}
  const k=info.scale;q.setFromAxisAngle(Y,m.yaw);P.set(m.x,m.y,m.z);S.set(k,k,k);R.compose(P,q,S)
  const [hx,hy]=mod.hip
  // Body: pitched about the hip (pecking, climbing, flaring to land).
  A.makeTranslation(hx,hy,0).multiply(B.makeRotationZ(m.pitch)).multiply(M.makeTranslation(-hx,-hy,0));A.premultiply(R)
  sp.body.setMatrixAt(i,A)
  const tucked=m.mode==='swoop'||m.mode==='fly'&&m.fl.t>.06&&m.fl.t<.94
  if(tucked)sp.leg.setMatrixAt(i,Z);else sp.leg.setMatrixAt(i,R)
  // Wings: folded along the back (open 0) or spread and beating (open 1).
  const [sx,sy,sz]=mod.shoulder,open=m.open,fold=-Math.PI/2*(1-open)*.97,scale=mod.foldK+(1-mod.foldK)*open
  const flap=open*m.flap,ridge=(1-open)*.25 // folded, the two wings meet in a low ridge along the back
  for(const side of [1,-1]){
   B.makeTranslation(sx,sy,sz*side*(.4+.6*open))
   B.multiply(M.makeScale(scale,scale,scale*side)).multiply(M.makeRotationX(ridge)).multiply(M.makeRotationY(fold)).multiply(M.makeRotationX(flap))
   B.premultiply(A);sp.wings.setMatrixAt(i*2+(side>0?0:1),B)
  }
 }

 // ---------- the step ----------
 // bike: {x, z}; speed m/s; gas > 0 revving; hour 0..24 on the island in view; season; rain; fog;
 // island 0 or 1 (the one in view); reduced: prefers reduced motion; still: no idle fidgeting; started.
 // month 0..11 and heading: for the spring swoops.
 function step(dt,{bike,speed=0,gas=0,hour,season,rain=0,fog=0,island,reduced=false,still=false,started=true,month=0,heading=0}){
  for(const S of Object.values(species))for(const mesh of S.meshes)mesh.visible=S.sp.island===island
  if(!dt&&flocks.every(f=>f.ready))return false
  let busy=false
  const cond={hour,season,rain,fog}
  for(const f of flocks){
   if(f.sp.island!==island)continue
   const sp=f.sp,share=activity(f.id,cond),g=grounded(f.id,cond)
   const far=Math.hypot(f.home[0]-bike.x,f.home[1]-bike.z)>f.r+45
   // First sight, or a flock out of view while reduced motion is on: just put them there.
   if(!f.ready){
    f.ready=true;f.spot=newSpot(f,cond,bike);f.timer=rnd(25,70)
    if(f.spot)f.members.forEach(m=>{if(m.u<share){m.mode='sit'}});if(f.spot)relocate(f,f.spot,bike,{instant:true})
    f.members.forEach(m=>draw(f,m));continue
   }
   if(!dt)continue
   f.timer-=dt
   // The spot no longer suits them (rain on the ground birds), or it is time to move on.
   const wrong=f.spot&&!f.spot.perch&&!g
   if(f.timer<=0||wrong||!f.spot){
    const next=newSpot(f,cond,bike);f.timer=rnd(25,70)
    if(next){
     if(reduced&&!far&&!wrong){f.timer=rnd(10,20)} // they stay put while you can see them
     else relocate(f,next,bike,{instant:far})
    }else if(f.spot){f.spot=null;f.members.forEach(m=>{if(m.mode!=='off'){if(far||reduced)m.mode='off';else fly(f,m,skyPoint(f,bike),rnd(0,.4),true)}})}
   }
   // Coming out and going in with the hour: arrive from the sky, leave into it.
   if(f.spot)for(const m of f.members){
    const want=m.u<share
    if(want&&m.mode==='off'){
     m.slot=slot(f,m.idx)
     if(far||reduced){[m.x,m.y,m.z]=m.slot;m.mode='sit'}else{[m.x,m.y,m.z]=skyPoint(f,bike);fly(f,m,m.slot,rnd(0,2))}
    }else if(!want&&m.mode==='sit'&&Math.random()<dt*.2){
     if(far||reduced)m.mode='off';else fly(f,m,skyPoint(f,bike),0,true)
    }
   }
   // The bike: nearest bird decides for the flock (a flock goes up together).
   if(started&&f.spot){
    let near=Infinity
    for(const m of f.members)if(m.mode==='sit')near=Math.min(near,Math.hypot(m.x-bike.x,m.z-bike.z))
    if(near<12){
     const r=flushes(f.id,{dist:near,speed,gas,perched:!!f.spot.perch})
     if(r==='fly'&&!reduced){
      const next=newSpot(f,cond,bike,15)
      onCall(f.id,f.spot.x,f.spot.y+1,f.spot.z,true)
      if(next){relocate(f,next,bike);f.timer=rnd(20,40)}
      else{f.spot=null;f.timer=rnd(20,40);f.members.forEach(m=>{if(m.mode==='sit')fly(f,m,skyPoint(f,bike),rnd(0,.3),true)})}
     }else if(r==='run'||r==='walk'||(r==='fly'&&reduced&&!f.spot.perch)){
      const v=r==='run'?3.2:sp.scale<1.4?.55:.8
      for(const m of f.members)if(m.mode==='sit'&&!m.walk&&Math.hypot(m.x-bike.x,m.z-bike.z)<(r==='walk'?6:7)){
       const a=Math.atan2(m.z-bike.z,m.x-bike.x)+rnd(-.4,.4);m.walk={dx:Math.cos(a)*v,dz:Math.sin(a)*v,t:r==='run'?rnd(1.6,2.4):rnd(1,1.8)}
      }
     }
    }
   }
   // Calls: a Poisson clock per flock, only while they are out and within earshot.
   const out=f.members.filter(m=>m.mode!=='off')
   if(out.length&&Math.hypot((f.spot?.x??f.home[0])-bike.x,(f.spot?.z??f.home[1])-bike.z)<45&&Math.random()<callRate(f.id,cond)/60*Math.sqrt(out.length)*dt){
    const m=out[Math.floor(Math.random()*out.length)];onCall(f.id,m.x,m.y+.3,m.z,false)
   }
   for(const m of f.members){
    if(m.mode==='off'){draw(f,m);continue}
    if(m.mode==='fly'){busy=true;stepFlight(f,m,dt)}else stepSit(f,m,dt,still,reduced)
    if(Math.hypot(m.x-bike.x,m.z-bike.z)<40&&(m.mode==='fly'||m.walk))busy=true
    draw(f,m)
   }
  }
  // The nest guards: out by day in the nesting months, after the bike while it is near their nest.
  if(island===1)for(const g of guards){
   const m=g.m,out=nesting(month)&&activity('magpie',cond)>.5&&rain<.9
   if(!out&&!m.sw&&m.mode!=='fly'){m.mode='off';draw(g,m);continue}
   if(m.mode==='off'){[m.x,m.y,m.z]=m.slot;m.mode='sit'}
   const dist=Math.hypot(g.home[0]-bike.x,g.home[1]-bike.z)
   if(!m.sw&&m.mode==='sit'&&started&&!reduced&&swoops({month,dist})){m.sw={u:0,dur:rnd(2.2,3),from:[m.x,m.y,m.z],passed:false};m.mode='swoop';onSwoop()}
   if(m.sw){busy=true;stepSwoop(g,m,dt,bike,heading,month,reduced)}
   else if(m.mode==='fly'){busy=true;stepFlight(g,m,dt)}
   else stepSit(g,m,dt,still,reduced)
   draw(g,m)
  }
  for(const S of Object.values(species)){S.body.instanceMatrix.needsUpdate=true;S.leg.instanceMatrix.needsUpdate=true;S.wings.instanceMatrix.needsUpdate=true}
  return busy
 }

 function stepFlight(f,m,dt){
  const fl=m.fl,sp=f.sp
  fl.t+=dt/fl.dur
  if(fl.t<0){m.open=T.MathUtils.damp(m.open,.25,6,dt);m.flap=-.6;return} // crouching to take off
  const t=Math.min(fl.t,1),u=1-t,[ax,ay,az]=fl.from,[bx,by,bz]=fl.to
  const x=ax+(bx-ax)*t,z=az+(bz-az)*t,y=u*u*ay+2*u*t*fl.cy+t*t*by
  const dy=2*u*(fl.cy-ay)+2*t*(by-fl.cy),dh=Math.hypot(bx-ax,bz-az)||1
  if(Math.hypot(bx-ax,bz-az)>.05)m.yaw+=wrapA(Math.atan2(-(bz-az),bx-ax)-m.yaw)*Math.min(1,dt*10)
  m.x=x;m.y=y;m.z=z
  const landing=t>.86,taking=t<.12
  m.pitch=landing?T.MathUtils.damp(m.pitch,.55,10,dt):T.MathUtils.clamp(Math.atan2(dy,dh)*.35,-.4,.4)
  m.open=T.MathUtils.damp(m.open,1,12,dt)
  // Gliding: the big birds hold their wings out for part of each stretch of the flight.
  const glide=!taking&&!landing&&((fl.t*fl.dur*.6+m.seed)%1)<sp.glide
  if(landing)m.flap=T.MathUtils.damp(m.flap,-1.05,10,dt)
  else if(glide)m.flap=T.MathUtils.damp(m.flap,-.12,8,dt)
  else{m.phase+=dt*sp.beat*TAU*(taking?1.35:1);m.flap=-.15+Math.sin(m.phase)*.85}
  if(fl.t>=1){
   if(m.leaving){m.mode='off';m.leaving=false}
   else{m.mode='sit';m.act=rnd(.3,1.2);m.want=m.yaw;m.flap=0}
   m.fl=null
  }
 }

 // A swoop: round the bike in its own frame (src/bird-mix.js swoopPath), easing in from wherever the
 // bird was over the first third; a pass every two or three seconds until the bike is out of range.
 const HEAD=2.1 // top of the rider's helmet above the bike's origin
 function stepSwoop(g,m,dt,bike,heading,month,reduced){
  const s=m.sw,dist=Math.hypot(g.home[0]-bike.x,g.home[1]-bike.z);s.u+=dt/s.dur
  if(dist>40){m.sw=null;fly(g,m,m.slot);return} // the bike jumped away (the map): straight home
  if(s.u>=1){
   if(!reduced&&swoops({month,dist,chasing:true})){s.u-=1;s.dur=rnd(2.2,3);s.from=null;s.passed=false}
   else{m.sw=null;fly(g,m,m.slot);return}
  }
  const [al,up,out]=swoopPath(s.u),fx=Math.cos(heading),fz=-Math.sin(heading),rx=Math.sin(heading),rz=Math.cos(heading)
  let x=bike.x+fx*al+rx*out,y=bike.y+HEAD+up,z=bike.z+fz*al+rz*out
  if(s.from){const w=Math.min(1,s.u/.33),k=w*w*(3-2*w);x=s.from[0]+(x-s.from[0])*k;y=s.from[1]+(y-s.from[1])*k;z=s.from[2]+(z-s.from[2])*k}
  const dx=x-m.x,dy=y-m.y,dz=z-m.z,dh=Math.hypot(dx,dz)
  if(dh>1e-4)m.yaw+=wrapA(Math.atan2(-dz,dx)-m.yaw)*Math.min(1,dt*12)
  m.pitch=T.MathUtils.clamp(Math.atan2(dy,dh)*.5,-.5,.5)
  m.x=x;m.y=y;m.z=z;m.open=T.MathUtils.damp(m.open,1,12,dt)
  // Wings: beat on the way round, held half-closed in the dive and the pass.
  if(s.u>.3&&s.u<.62)m.flap=T.MathUtils.damp(m.flap,-.35,10,dt)
  else{m.phase+=dt*g.sp.beat*TAU*1.2;m.flap=-.15+Math.sin(m.phase)*.85}
  if(!s.passed&&s.u>=.47){s.passed=true;onCall('swoop',x,y,z,true)}
 }

 function stepSit(f,m,dt,still,reduced){
  const sp=f.sp,small=sp.scale>=2,onGround=f.spot&&!f.spot.perch
  m.open=T.MathUtils.damp(m.open,m.flick>0?.55:0,m.flick>0?14:9,dt);m.flick-=dt
  if(m.flick<=0)m.flap=T.MathUtils.damp(m.flap,0,8,dt);else m.flap=-.5
  // Walking or running off from the bike, sliding round anything they may not stand on.
  if(m.walk){
   const w=m.walk,nx=m.x+w.dx*dt,nz=m.z+w.dz*dt
   if(stand(sp.habitat,nx,nz)){m.x=nx;m.z=nz;m.y=ground.height(nx,nz)}else w.t=0
   m.want=Math.atan2(-w.dz,w.dx);m.phase+=dt*(sp.runner&&Math.hypot(w.dx,w.dz)>2?16:9)
   m.pitch=Math.sin(m.phase)*.06;w.t-=dt
   if(w.t<=0){m.walk=null;m.slot=[m.x,m.y,m.z]}
  }else if(!still){
   // Idle: look about, peck, hop or stroll on the ground; turn, preen and shake out a wing on a perch.
   m.act-=dt
   if(m.act<=0){
    const r=Math.random()
    if(onGround&&r<.45){m.peck=rnd(.25,.45)}
    else if(onGround&&r<.7&&!reduced){
     const a=m.yaw+rnd(-1,1),d=small?rnd(.08,.2):rnd(.2,.6),nx=m.x+Math.cos(a)*d,nz=m.z-Math.sin(a)*d
     if(stand(sp.habitat,nx,nz)&&Math.hypot(nx-f.spot.x,nz-f.spot.z)<2.5){m.want=a;m.walk={dx:(nx-m.x)/(small?.2:1.4),dz:(nz-m.z)/(small?.2:1.4),t:small?.2:1.4,stroll:true}}
    }else if(!onGround&&r<.12){m.flick=.35}
    else m.want=m.yaw+rnd(-1.3,1.3)
    m.act=small?rnd(.6,2.2):rnd(1.2,4)
   }
   if(m.peck>0){m.peck-=dt;m.pitch=-Math.sin(Math.min(1,m.peck/.35)*Math.PI)*(onGround?.75:.35)}
   else m.pitch=T.MathUtils.damp(m.pitch,0,8,dt)
  }
  // Small birds hop when they stroll; the big ones bob as they walk.
  if(m.walk?.stroll&&small)m.y=ground.height(m.x,m.z)+Math.sin(Math.max(0,m.walk.t)/.2*Math.PI)*.05
  m.yaw+=wrapA(m.want-m.yaw)*Math.min(1,dt*(small?14:5))
 }

 const debug={flocks,species,guards:()=>guards.map(({m})=>({mode:m.mode,x:+m.x.toFixed(1),y:+m.y.toFixed(1),z:+m.z.toFixed(1),u:m.sw?+m.sw.u.toFixed(2):null})),
  // Where each species' birds are right now (for scripted checks).
  where:id=>flocks.filter(f=>f.id===id).flatMap(f=>f.members.filter(m=>m.mode!=='off').map(m=>({x:+m.x.toFixed(1),y:+m.y.toFixed(1),z:+m.z.toFixed(1),mode:m.mode,perch:f.spot?.perch?.kind??null})))}
 return {group,step,...debug}
}
