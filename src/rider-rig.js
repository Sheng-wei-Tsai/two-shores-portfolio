// Henry on the bike, in motion. src/blender/rider.py builds him from rigid capsules; here they are
// regrouped into a waist, a neck, and two-bone arms and legs solved with IK, so his hands stay on the
// grips and his feet find the pegs, the levers or the road. He works a five-speed 打檔車 like a rider
// does: clutch in with the left hand, toe the lever with the left foot, clutch out. He brakes with
// the right hand and right foot, puts his left foot down when he stops, and walks the bike backwards
// with both feet while looking over his shoulder.
import * as T from 'three'

const V=(x,y,z)=>new T.Vector3(x,y,z)
// Joints in the bike's frame: +x forward, +y up, +z the rider's right.
const WAIST=V(-.36,1.1,0),NECK=V(-.27,1.6,0)
const side=s=>({ // s = +1 right, -1 left
 hip:V(-.33,1.05,.11*s),knee:V(0,.98,.205*s),ankle:V(-.07,.53,.2*s),
 shoulder:V(-.26,1.46,.2*s),elbow:V(-.08,1.28,.28*s),hand:V(.33,1.3,.31*s)
})
const HEAD=/^(Head|Ear|Nose|Eye|Brow|Smile|Frame|Bridge|Temple|Hair|Fringe|Crown|Side_hair|Cowlick)/
const TORSO=/^(Tank|Neck|Shoulder|Sling)/
// Gear changes up at these road speeds (m/s); a little lower on the way down.
const UP=[2.2,4,5.8,7.6],SHIFT=.42
const smooth=(a,b,v)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)}
const approach=(v,to,rate,dt)=>v+(to-v)*(1-Math.exp(-rate*dt))

function basis(a,b,pole,out){
 const d=b.clone().sub(a).normalize(),n=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),w=d.clone().cross(n)
 return out.makeBasis(d,n,w)
}
// Bend direction for a two-bone chain: the part of `pole` square to the root→end line.
const bendDir=(a,c,pole)=>{const u=c.clone().sub(a).normalize();return pole.clone().addScaledVector(u,-pole.dot(u)).normalize()}

export function createRider({bike,root,batch,levers:leverMaterial,ground,bars}){
 const rig=new T.Group();rig.name='Rider rig';bike.add(rig);bike.updateWorldMatrix(true,true)
 const parts=[];root.traverse(o=>{if(o.isMesh)parts.push(o)})
 const take=test=>parts.filter(o=>test(o.name))
 const M=new T.Matrix4()
 // A limb segment: its frame has +x along the bone, so stretching is scale.x.
 function segment(a,b,pole,meshes,parent=rig){
  const g=new T.Group();parent.add(g);g.position.copy(a);g.quaternion.setFromRotationMatrix(basis(a,b,pole,M))
  g.updateWorldMatrix(true,false);for(const m of meshes)g.attach(m);batch(g,null)
  g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return g
 }
 function pose(g,a,b,pole,stretch=1){g.position.copy(a);g.quaternion.setFromRotationMatrix(basis(a,b,pole,M));g.scale.set(stretch,1,1)}

 // Torso pivots at the waist and carries the head; the seat of the shorts stays put.
 const torso=new T.Group();rig.add(torso);torso.position.copy(WAIST);torso.rotation.order='YZX'
 const head=new T.Group();torso.add(head);head.position.copy(NECK).sub(WAIST);head.rotation.order='YZX'
 rig.updateWorldMatrix(true,true)
 take(n=>HEAD.test(n)).forEach(m=>head.attach(m));batch(head,null)
 take(n=>TORSO.test(n)).forEach(m=>torso.attach(m));batch(torso,head)
 const seat=new T.Group();rig.add(seat);take(n=>/^Shorts_seat/.test(n)).forEach(m=>seat.attach(m));batch(seat,null)
 for(const g of [torso,head,seat])g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})

 const FWD=V(1,0,0),DOWN=V(0,-1,0)
 const limbs=[1,-1].map(s=>{
  const j=side(s),tag=s>0?'R':'L',of=re=>take(n=>re.test(n)&&n.endsWith('_'+tag))
  const kneePole=V(1,0,.25*s),elbowPole=V(-.3,-1,.6*s)
  const knee=bendDir(j.hip,j.ankle,kneePole),elbow=bendDir(j.shoulder,j.hand,elbowPole)
  return {s,j,kneePole,elbowPole,
   thigh:segment(j.hip,j.knee,knee,of(/^Shorts_leg/)),
   shin:segment(j.knee,j.ankle,knee,[...of(/^Knee/),...of(/^Shin/),...of(/^Sock/)]),
   foot:segment(j.ankle,j.ankle.clone().add(FWD),DOWN.clone().negate(),[...of(/^Shoe/),...of(/^Sole/)]),
   upper:segment(j.shoulder,j.elbow,elbow,of(/^Upper_arm/)),
   fore:segment(j.elbow,j.hand,elbow,[...of(/^Forearm/),...of(/^Hand/)]),
   thighLen:j.hip.distanceTo(j.knee),shinLen:j.knee.distanceTo(j.ankle),
   upperLen:j.shoulder.distanceTo(j.elbow),foreLen:j.elbow.distanceTo(j.hand),
   down:0,ankle:j.ankle.clone()}
 })
 const [R,L]=limbs

 // Levers the hands and feet work: clutch (left hand), front brake (right hand),
 // gear lever (left toe) and rear brake pedal (right foot).
 // The hand levers ride on the bars and turn with them.
 function lever(at,size,offset,parent=rig){
  const g=new T.Group();g.position.copy(at);if(parent!==rig)g.position.sub(parent.position);parent.add(g)
  const m=new T.Mesh(new T.BoxGeometry(...size).translate(...offset),leverMaterial);m.castShadow=true;g.add(m);return g
 }
 const hands=bars??rig
 const clutch=lever(V(.4,1.31,-.2),[.022,.018,.17],[0,0,-.085],hands),brakeLever=lever(V(.4,1.31,.2),[.022,.018,.17],[0,0,.085],hands)
 const shifter=lever(V(-.1,.44,-.27),[.19,.02,.022],[.095,0,0]),pedal=lever(V(-.12,.43,.27),[.2,.02,.022],[.1,0,0])

 // Two-bone IK in the rig frame; lengths stretch a little when a foot has to reach the road.
 const tmp=V(0,0,0),mid=V(0,0,0)
 function solve(a,c,l1,l2,pole,maxStretch){
  let d=a.distanceTo(c),k=1
  if(d>(l1+l2)*.999)k=Math.min(maxStretch,d/((l1+l2)*.999))
  const A=l1*k,B=l2*k;d=Math.min(Math.max(d,Math.abs(A-B)+1e-4),(A+B)*.9999)
  const u=tmp.copy(c).sub(a).normalize(),v=bendDir(a,c,pole)
  const cos=(A*A+d*d-B*B)/(2*A*d),sin=Math.sqrt(Math.max(0,1-cos*cos))
  mid.copy(a).addScaledVector(u,A*cos).addScaledVector(v,A*sin)
  const end=a.clone().addScaledVector(u,d)
  return {mid:mid.clone(),end,bend:v,k}
 }

 // State.
 let gear=1,shiftT=-1,shiftUp=true,queued=0,brake=0,clutchIn=0,phase=0
 let torsoPitch=0,torsoVel=0,yaw=0,headYaw=0,headPitch=0,last=null,lastSpeed=0
 let roll=0,bob=0,bobVel=0,glance=0,glanceT=2,clock=0
 const world=V(0,0,0),local=V(0,0,0)

 // Where a foot would stand on the ground beside the bike (rig frame), lifted by `lift`.
 function groundPoint(x,z,lift){
  world.set(x,0,z);bike.localToWorld(world)
  world.y=ground.height(world.x,world.z)+.097+lift
  return rig.worldToLocal(local.copy(world)).clone()
 }

 function update(dt,{speed,gas,steer,lean=0,rise=0}){
  clock+=dt
  const pace=Math.abs(speed),accel=dt?(speed-lastSpeed)/dt:0;lastSpeed=speed
  const reversing=speed<-.05||(gas<0&&pace<.05)
  // ---------- gearbox ----------
  let clunk=false
  if(shiftT<0){
   if(gear<5&&gas>0&&speed>UP[gear-1]){shiftUp=true;shiftT=0}
   else if(gear>1&&speed<UP[gear-2]*.7){shiftUp=false;shiftT=0}
  }
  let c=0,toe=0
  if(shiftT>=0){
   shiftT+=dt/SHIFT;const s=shiftT
   c=smooth(0,.25,s)*(1-smooth(.72,1,s))
   toe=Math.sin(Math.PI*Math.min(1,Math.max(0,(s-.22)/.48)))*(shiftUp?1:-1)
   if(s>=.5&&!queued){gear+=shiftUp?1:-1;queued=1;clunk=true}
   if(s>=1){shiftT=-1;queued=0}
  }
  clutchIn=approach(clutchIn,reversing||pace<.3&&gas<=0?1:c,18,dt)
  const lo=gear>1?UP[gear-2]*.6:0,hi=UP[gear-1]??10.5
  const rpm=reversing||pace<.3?.08:Math.min(1.15,Math.max(0,(pace-lo)/(hi-lo)))*(1-.55*c)+.08
  brake=approach(brake,gas<0&&speed>.05?1:0,16,dt)

  // ---------- feet: pegs, levers, or the road ----------
  const stopL=!reversing&&(gas<=0&&pace<.9||pace<.3)&&!(gas>0&&pace>.5)
  L.down=approach(L.down,reversing||stopL?1:0,9,dt)
  R.down=approach(R.down,reversing?1:0,9,dt)
  if(reversing)phase+=Math.max(0,-speed)*dt/.72*Math.PI*2
  for(const limb of limbs){
   const {s,j}=limb,left=s<0
   // On the peg: the left toe works the gear lever, the right foot the rear brake.
   const peg=j.ankle.clone(),pitch=left?toe*.4:-.22*brake
   peg.y+=left?(toe>0?.06*toe:.035*toe):-.03*brake
   let target=peg,footPitch=pitch
   if(limb.down>.001){
    let gx=-.04,lift=0
    if(reversing){const p=phase+(left?0:Math.PI),A=.17;gx=-.06-A*Math.cos(p);lift=Math.max(0,-Math.sin(p))*.08}
    const g=groundPoint(gx,.4*s,lift)
    target=peg.lerp(g,limb.down);footPitch=pitch*(1-limb.down)
   }
   const hip=j.hip,leg=solve(hip,target,limb.thighLen,limb.shinLen,limb.kneePole,1.28)
   pose(limb.thigh,hip,leg.mid,leg.bend,leg.k);pose(limb.shin,leg.mid,leg.end,leg.bend,leg.k)
   limb.foot.position.copy(leg.end);limb.foot.rotation.set(0,0,footPitch)
  }
  shifter.rotation.z=toe>0?.4*toe:.3*toe;pedal.rotation.z=-.25*brake

  // ---------- body: lurch under braking, sink back under power, look where he is going ----------
  const want=T.MathUtils.clamp(accel*.028,-.32,.16)
  torsoVel+=((want-torsoPitch)*70-torsoVel*9)*dt;torsoPitch+=torsoVel*dt
  yaw=approach(yaw,reversing?-.42:0,5,dt)
  headPitch=approach(headPitch,reversing?-.1:-torsoPitch*.6,8,dt)
  // Weight into the corner: with the bike at speed, against it (bike leant, body upright) at walking pace.
  const k=smooth(1,3.5,pace)
  roll=approach(roll,lean*(.22*k-.45*(1-k)),6,dt)
  // The seat bounces him over the road; bumps push him down a moment late; standing still he breathes.
  if(dt){bobVel+=(-bob*170-bobVel*10-rise*9)*dt+(Math.random()-.5)*pace*.02*dt*60;bob=T.MathUtils.clamp(bob+bobVel*dt,-.035,.035)}
  const breath=Math.sin(clock*1.8)*.014*(1-k)
  // At a stop he glances about now and then.
  if(pace<.2&&!reversing){if((glanceT-=dt)<=0){glance=glance?0:[-.75,.6,-.35,.8][Math.floor(Math.random()*4)];glanceT=glance?1+Math.random():2+Math.random()*3}}else glance=0
  headYaw=approach(headYaw,reversing?-1.15:steer*.4+glance,reversing||glance?4:6,dt)
  torso.position.y=WAIST.y+bob
  torso.rotation.set(roll,yaw,torsoPitch+breath);head.rotation.set(-(lean+roll)*.7,headYaw,headPitch-breath*.5)

  // ---------- hands stay on the grips; elbows take up the lurch ----------
  torso.updateMatrix()
  for(const limb of limbs){
   const {s,j}=limb,shoulder=j.shoulder.clone().sub(WAIST).applyMatrix4(new T.Matrix4().makeRotationFromEuler(torso.rotation)).add(torso.position)
   const pull=s<0?clutchIn:brake,hand=j.hand.clone();hand.x-=.025*pull
   if(bars)hand.sub(bars.position).applyQuaternion(bars.quaternion).add(bars.position) // follow the grips round
   const arm=solve(shoulder,hand,limb.upperLen,limb.foreLen,limb.elbowPole,1.12)
   pose(limb.upper,shoulder,arm.mid,arm.bend,arm.k);pose(limb.fore,arm.mid,arm.end,arm.bend,arm.k)
  }
  clutch.rotation.y=.34*clutchIn;brakeLever.rotation.y=-.34*brake

  const key=[L.down,R.down,torsoPitch,torsoVel,yaw,headYaw,headPitch,clutchIn,brake,toe,roll,bob,bars?.quaternion.y??0].map(v=>v.toFixed(3)).join()
  const busy=key!==last;last=key
  return {busy,clunk,rpm,gear,drive:1-.85*c,brake,lean:-.13*(L.down-R.down)}
 }
 return {update,get gear(){return gear},get shifting(){return shiftT>=0}}
}
