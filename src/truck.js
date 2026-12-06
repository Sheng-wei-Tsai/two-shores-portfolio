// Vehicles on a round: Taiwan's yellow garbage truck (垃圾車) here, Brisbane's ice-cream van in
// src/van.js. Each drives a closed loop of road playing its tune, stops for people who walk out to it
// (with a bag to throw in, or to buy a cone), and is solid: it stops and honks for the rider, and
// nothing pushes it off its route. The driving rules and the truck's tune are in src/truck-mix.js.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { ROUTE, STOPS, DEPOT, inService, control, blockAhead } from './truck-mix.js'

// Vertex-coloured boxes in the vehicle's own frame: +x forward, +y up, +z to its right.
export function box(w,h,d,x,y,z,color){
 const g=new T.BoxGeometry(w,h,d).toNonIndexed(),c=new T.Color(color),n=g.attributes.position.count,a=new Float32Array(n*3)
 for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3)
 g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');g.translate(x,y,z);return g
}
// [x0, x1] along, [y0, y1] up, half width
export const slab=([x0,x1],[y0,y1],hw,c)=>box(x1-x0,y1-y0,hw*2,(x0+x1)/2,(y0+y1)/2,0,c)

const YELLOW='#f2c21b',DARK='#2b2d30',GLASS='#3d5866',WHITE='#f3f1ea',STEEL='#8d9296'
function truckGeometry(){
 return mergeGeometries([
  slab([-2.6,2.55],[.42,.72],.92,DARK),                       // chassis rails
  slab([1.5,2.62],[.72,2.35],1.08,YELLOW),                    // cab
  slab([2.6,2.66],[1.45,2.2],.98,GLASS),                      // windscreen
  slab([1.75,2.45],[1.5,2.15],1.09,GLASS),                    // side windows (both sides)
  slab([2.6,2.72],[.45,.75],1.1,DARK),                        // bumper
  box(.06,.16,.3,2.67,.95,-.75,'#fff6d0'),box(.06,.16,.3,2.67,.95,.75,'#fff6d0'), // headlamps
  slab([-2.35,1.42],[.72,2.62],1.1,YELLOW),                   // compactor body
  slab([-2.36,1.43],[.95,1.12],1.11,WHITE),                   // white band
  slab([-2.36,1.43],[2.5,2.64],1.11,'#d9a90f'),               // roof edge
  slab([-2.78,-2.33],[.72,2.4],1.06,YELLOW),                  // tailgate frame
  slab([-2.8,-2.5],[.8,1.55],.86,'#1c1d1f'),                  // the hopper's mouth
  slab([-3.0,-2.55],[.5,.58],1.0,'#4a4c50'),                  // the step the crew rides on
  box(.04,.12,.08,-2.81,2.25,-.9,'#d33a2c'),box(.04,.12,.08,-2.81,2.25,.9,'#d33a2c'), // tail lamps
  box(.5,.18,.36,2.05,2.45,0,STEEL),                          // speaker mount
  box(.36,.3,.3,2.25,2.6,0,'#d4d6d8'),                        // loudspeaker
 ])
}

// The 「垃圾車」 board on both sides of the body.
function signGeometry(){
 const c=document.createElement('canvas');c.width=512;c.height=160
 const g=c.getContext('2d')
 g.fillStyle='#f6f3ea';g.fillRect(0,0,512,160)
 g.fillStyle='#1f6b3a';g.fillRect(0,0,512,14);g.fillRect(0,146,512,14)
 g.fillStyle='#1d2a24';g.textAlign='center';g.textBaseline='middle'
 g.font='bold 92px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';g.fillText('垃圾車',256,66)
 g.font='600 26px "PingFang TC","Noto Sans TC",sans-serif';g.fillText('請準時倒垃圾 · 資源回收',256,128)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const right=new T.PlaneGeometry(2.7,.84).translate(-.45,1.75,1.115)
 const left=new T.PlaneGeometry(2.7,.84).rotateY(Math.PI).translate(-.45,1.75,-1.115)
 return [mergeGeometries([right,left]),new T.MeshStandardMaterial({map:tex,roughness:.6})]
}

// Residents: a body (skin, hair, trousers), a shirt tinted per person, two legs and a bag.
function residentParts(){
 const body=mergeGeometries([box(.2,.2,.2,0,1.52,0,'#d9a77f'),box(.21,.08,.21,0,1.64,0,'#1d1b1a'),box(.24,.2,.34,0,.78,0,'#3b4150'),
  box(.1,.42,.1,0,1.12,-.22,'#d9a77f'),box(.1,.42,.1,0,1.12,.22,'#d9a77f')])
 const shirt=box(.26,.5,.38,0,1.13,0,'#ffffff')
 const leg=box(.12,.7,.12,0,-.35,0,'#3b4150') // hangs from the hip
 const bag=mergeGeometries([box(.32,.36,.3,0,0,0,'#f2c6d0'),box(.08,.1,.12,0,.22,0,'#f2c6d0')])
 return {body,shirt,leg,bag}
}
const SHIRTS=['#3d7fb8','#c9503c','#e6dcc4','#5d8a4e','#8a5aa0','#d98a2b']

// The garbage truck: Taiwan keeps right, so its kerb is on its right (+1); the residents throw their
// bags into the hopper at the back.
const TRUCK={name:'Garbage truck',route:ROUTE,stops:STOPS,depot:DEPOT,start:[-62,4.9],len:5.4,width:2.3,cruise:4.2,
 axles:[1.95,-1.05,-1.9],track:.93,wheel:.46,kerb:1,errand:'bag',pickup:[-3.25,0],
 build(mat){
  const body=new T.Mesh(truckGeometry(),mat),[sg,sm]=signGeometry()
  const beacon=new T.MeshStandardMaterial({color:'#ff9a1a',emissive:'#ff8a00',emissiveIntensity:0,roughness:.4})
  const lamp=new T.Mesh(new T.CylinderGeometry(.12,.14,.2,8),beacon);lamp.position.set(1.75,2.47,0)
  return {meshes:[body,new T.Mesh(sg,sm),lamp],beacon}
 }}

// ground: height(); free(x, z): where a person may stand; mover: a kinematic body in the props world.
export const createTruck=opts=>createRounds(TRUCK,opts)

// cfg: name, route [[x, z]], stops, depot, start, len, width, cruise, axles, track, wheel radius,
// kerb (+1 right, -1 left), errand ('bag' thrown in or 'cone' bought), pickup [along, out to the kerb]
// where people come to, build(mat) -> {meshes, beacon?}, item(mat)? -> what they carry home, hold [x, y, z].
export function createRounds(cfg,{scene,ground,free,mover}){
 const LEN=cfg.len,WIDTH=cfg.width,CRUISE=cfg.cruise,AXLES=cfg.axles,bag=cfg.errand==='bag'
 const group=new T.Group();group.name=cfg.name;scene.add(group)
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,flatShading:true})
 const truck=new T.Group(),built=cfg.build(mat),beaconMat=built.beacon
 for(const m of built.meshes){m.castShadow=m.receiveShadow=true;truck.add(m)}
 const wheelGeo=new T.CylinderGeometry(cfg.wheel,cfg.wheel,.3,12).rotateX(Math.PI/2)
 const wheels=new T.InstancedMesh(wheelGeo,new T.MeshStandardMaterial({color:'#202122',roughness:.9,flatShading:true}),AXLES.length*2)
 wheels.castShadow=true;wheels.frustumCulled=false;truck.add(wheels)
 group.add(truck)

 // The route: a closed curve sampled every metre, with the speed each bend allows.
 const curve=new T.CatmullRomCurve3(cfg.route.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal')
 const L=curve.getLength(),N=Math.ceil(L),pts=[],yaw=[]
 for(let i=0;i<N;i++){const p=curve.getPointAt(i/N),t=curve.getTangentAt(i/N);pts.push(p);yaw.push(Math.atan2(-t.z,t.x))}
 const at=s=>{s=((s%L)+L)%L;const f=s/L*N,i=Math.floor(f)%N,j=(i+1)%N,u=f-Math.floor(f);return {x:pts[i].x+(pts[j].x-pts[i].x)*u,z:pts[i].z+(pts[j].z-pts[i].z)*u,h:yaw[i]+Math.atan2(Math.sin(yaw[j]-yaw[i]),Math.cos(yaw[j]-yaw[i]))*u}}
 const turn=(a,b)=>Math.abs(Math.atan2(Math.sin(b-a),Math.cos(b-a)))
 const limitAt=new Float32Array(N)
 for(let i=0;i<N;i++){let worst=0;for(let k=1;k<=8;k++)worst=Math.max(worst,turn(yaw[(i+k)%N],yaw[(i+k+3)%N]));limitAt[i]=T.MathUtils.clamp(CRUISE*(1-worst/1.1),1.5,CRUISE)}
 const nearest=([x,z])=>{let b=0,d=1e9;for(let i=0;i<N;i++){const e=Math.hypot(pts[i].x-x,pts[i].z-z);if(e<d){d=e;b=i}}return b/N*L}
 const stopS=cfg.stops.map(nearest),depotS=nearest(cfg.depot)
 const ahead=(from,to)=>((to-from)%L+L)%L

 // Residents and their bags (up to three at a stop).
 const parts=residentParts(),MAX=3
 const inst=(g,m,n)=>{const im=new T.InstancedMesh(g,m,n);im.frustumCulled=false;im.castShadow=true;group.add(im);return im}
 const pBody=inst(parts.body,mat,MAX),pShirt=inst(parts.shirt,new T.MeshStandardMaterial({roughness:.8,flatShading:true}),MAX)
 const pLeg=inst(parts.leg,mat,MAX*2),pBag=inst(cfg.item?.(mat)??parts.bag,mat,MAX),HOLD=cfg.hold??[0,.62,.3]
 const people=Array.from({length:MAX},(_,i)=>({i,on:false}))
 SHIRTS.slice(0,MAX).forEach((c,i)=>pShirt.setColorAt(i,new T.Color(c)))

 const s={mode:'drive',speed:0,timer:0},state={s:0,served:-1,stop:-1,parked:false}
 let honk=0,beat=0,first=true

 function spawnResidents(p){
  const fx=Math.cos(p.h),fz=-Math.sin(p.h),rx=-fz*cfg.kerb,rz=fx*cfg.kerb // forward, and out to the kerb
  const [pa,po]=cfg.pickup,hop=[p.x+fx*pa+rx*po,p.z+fz*pa+rz*po],n=(bag?2:1)+Math.floor(Math.random()*2)
  let made=0
  for(const m of people){
   if(made>=n)break
   for(let k=0;k<20;k++){ // the kerb side first; where shops front it, from across the street
    const side=k<10?1:-1,out=side*(3.2+Math.random()*3),along=-3+Math.random()*5,x=p.x+rx*out+fx*along,z=p.z+rz*out+fz*along
    if(!free(x,z))continue
    Object.assign(m,{on:true,home:[x,z],x,z,to:hop,phase:'out',wait:made*(bag?1.6:2.4)+Math.random(),gait:0,toss:0,yaw:0,bag})
    pShirt.setColorAt(m.i,new T.Color(SHIRTS[Math.floor(Math.random()*SHIRTS.length)]))
    made++;break
   }
  }
  pShirt.instanceColor.needsUpdate=true
 }
 const M=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),ONE=new T.Vector3(1,1,1),Y=new T.Vector3(0,1,0),Z=new T.Matrix4().makeScale(0,0,0),A=new T.Matrix4()
 function stepPeople(dt,p,bike){
  let busy=false
  for(const m of people){
   if(!m.on){pBody.setMatrixAt(m.i,Z);pShirt.setMatrixAt(m.i,Z);pLeg.setMatrixAt(m.i*2,Z);pLeg.setMatrixAt(m.i*2+1,Z);pBag.setMatrixAt(m.i,Z);continue}
   busy=true
   if(m.wait>0){m.wait-=dt}
   else if(m.phase==='toss'){m.toss+=dt/(bag?.6:2.6);if(m.toss>=1){m.phase='home';m.bag=!bag;m.to=m.home}} // thrown in, or a cone bought
   else{
    const dx=m.to[0]-m.x,dz=m.to[1]-m.z,d=Math.hypot(dx,dz)
    const waitForBike=Math.hypot(bike.x-m.x-dx/d*.6,bike.z-m.z-dz/d*.6)<1 // let the rider pass
    if(d<.15){if(m.phase==='out'){m.phase='toss';m.toss=0}else m.on=false}
    else if(!waitForBike){const v=Math.min(d,1.15*dt);m.x+=dx/d*v;m.z+=dz/d*v;m.gait+=dt*7;m.yaw=Math.atan2(-dz,dx)}
   }
   if(m.phase==='toss')m.yaw=bag?Math.atan2(-(p.z-m.z),p.x-m.x):Math.atan2(-(m.to[1]-m.home[1]),m.to[0]-m.home[0])
   const y=ground.height(m.x,m.z),swing=Math.sin(m.gait)*.45*(m.phase==='toss'||m.wait>0?0:1)
   Q.setFromAxisAngle(Y,m.yaw);V.set(m.x,y,m.z);M.compose(V,Q,ONE)
   pBody.setMatrixAt(m.i,M);pShirt.setMatrixAt(m.i,M)
   for(const [k,side] of [[0,-.09],[1,.09]]){A.makeTranslation(0,.7,side).multiply(new T.Matrix4().makeRotationZ(k?swing:-swing));pLeg.setMatrixAt(m.i*2+k,A.premultiply(M))}
   // The bag hangs at the side, then flies in an arc into the hopper.
   if(!m.bag)pBag.setMatrixAt(m.i,Z)
   else if(m.phase==='toss'&&bag){
    const t=m.toss,hx=m.to[0]+(p.x-m.to[0])*.12,hz=m.to[1]+(p.z-m.to[1])*.12
    V.set(m.x+(hx-m.x)*t,y+.9+1.1*Math.sin(t*Math.PI)+.2*t,m.z+(hz-m.z)*t);A.compose(V,Q,ONE);pBag.setMatrixAt(m.i,A)
   }else{A.makeTranslation(...HOLD).premultiply(M);pBag.setMatrixAt(m.i,A)}
  }
  for(const im of [pBody,pShirt,pLeg,pBag])im.instanceMatrix.needsUpdate=true
  return busy
 }

 // Footprint test: is (x, z) within r of the truck's box?
 let pose={x:0,z:0,h:0}
 const inside=(x,z,r=0)=>{const fx=Math.cos(pose.h),fz=-Math.sin(pose.h),ox=x-pose.x,oz=z-pose.z;return Math.abs(ox*fx+oz*fz)<LEN/2+r&&Math.abs(ox*fz-oz*fx)<WIDTH/2+r}
 const nearPerson=(x,z,r)=>people.some(m=>m.on&&Math.hypot(m.x-x,m.z-z)<r)

 // hour: Taipei hour; bike {x, z}; others: [{x, z}] strays to stop for; reduced: drive slowly.
 // Returns {busy, honk, playing, x, z, stopped} for the caller (render, horn, music).
 function step(dt,{hour,bike,others=[],scare=null,reduced=false,visible=true}){
  const service=inService(hour)
  if(first){ // place it: in service just short of the start, out of service at the depot
   first=false;state.s=service?nearest(cfg.start):depotS
   if(!service){s.mode='park';state.parked=true}
  }
  if(!service&&state.parked)s.mode='park'
  if(service&&s.mode==='park'){s.mode='drive';state.parked=false}
  const p0=at(state.s);pose={x:p0.x,z:p0.z,h:p0.h}
  // In its way: the rider or a stray ahead in its lane, or the rider anywhere against its sides.
  let block=null
  // Send an animal in the lane off to the nearer kerb, running ahead and out on a diagonal (so it slides
  // past a kerbside pole rather than pinning itself on it): scared from a point behind it, across the axis.
  const scareOff=(p,o)=>{
   const fx=Math.cos(p.h),fz=-Math.sin(p.h),rx=-fz,rz=fx,ox=o.x-p.x,oz=o.z-p.z,along=ox*fx+oz*fz-1.5,sgn=Math.sign(ox*rx+oz*rz)||1
   scare?.(p.x+fx*along-rx*sgn*.6,p.z+fz*along-rz*sgn*.6)
  }
  // The rider counts within half a metre of its sides; an animal only within 30 cm (one at the kerb is fine).
  for(const o of [bike,...others]){const d=blockAhead({x:p0.x,z:p0.z,heading:p0.h,len:LEN,width:WIDTH},o.x,o.z,o===bike?4:6,o===bike?.5:.3);if(d===null)continue;if(o!==bike){scareOff(p0,o);if(d>=4)continue}if(block===null||d<block)block=d}
  if(inside(bike.x,bike.z,.5))block=0
  // The next stop it has not just served, or the depot after hours.
  let stopIn=Infinity,target=-1
  if(service){stopS.forEach((ss,i)=>{const d=ahead(state.s,ss);if(i===state.served&&(d<2||d>L-30))return;if(d<stopIn){stopIn=d;target=i}})}
  else{stopIn=ahead(state.s,depotS)}
  const was=s.mode
  const honked=dt>0&&control(s,{dt,ahead:block,stopIn,limit:limitAt[Math.floor(state.s/L*N)%N],cruise:reduced?2.4:CRUISE})
  if(was!=='stop'&&s.mode==='stop'){
   if(!service){s.mode='park';state.parked=true}
   else{state.served=target;state.s=stopS[target];spawnResidents(at(state.s))}
  }
  state.s=(state.s+s.speed*dt)%L
  const p=at(state.s);pose={x:p.x,z:p.z,h:p.h}
  truck.position.set(p.x,ground.height(p.x,p.z),p.z);truck.rotation.y=p.h
  // Wheels roll with the distance driven; the beacon flashes while it is on its round.
  beat+=dt
  const spin=state.s/cfg.wheel
  for(let i=0;i<AXLES.length*2;i++){const x=AXLES[i>>1],z=i&1?cfg.track:-cfg.track;A.makeRotationZ(-spin).setPosition(x,cfg.wheel,z);wheels.setMatrixAt(i,A)}
  wheels.instanceMatrix.needsUpdate=true
  if(beaconMat)beaconMat.emissiveIntensity=state.parked?0:(Math.sin(beat*9)>0?2.4:.2)
  mover?.set(p.x,p.z,p.h,s.speed)
  const people_=stepPeople(dt,p,bike)
  if(honked)honk++
  return {busy:visible&&(s.speed>.01||people_),honk:honked,playing:service&&!state.parked,x:p.x,z:p.z,stopped:s.mode==='stop'}
 }

 return {group,step,
  // For the bike: may it move to (x, z)? It can always move out if it is already inside (never trapped).
  blocks:(x,z,r=.45,fromX,fromZ)=>(inside(x,z,r)&&!inside(fromX,fromZ,r))||(nearPerson(x,z,.55)&&!nearPerson(fromX,fromZ,.55)),
  get state(){return {x:+pose.x.toFixed(1),z:+pose.z.toFixed(1),mode:s.mode,speed:+s.speed.toFixed(2),stop:state.served,honks:honk,people:people.filter(m=>m.on).length,s:+state.s.toFixed(1),L:+L.toFixed(1)}},
  // Scripted checks: jump along the route.
  jump(x,z){state.s=nearest([x,z]);s.mode='drive';s.speed=0;state.parked=false},
 }
}
