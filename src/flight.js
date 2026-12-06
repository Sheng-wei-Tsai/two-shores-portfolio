// The airliner's trip between the islands as a pure timeline: makeFlight(from, to).at(t) says where
// the plane is, how it is pitched and whether its gear is down. No three.js here, so it can be tested
// on its own (tests/flight.test.mjs).
//
// Modelled on a real airliner: taxi to the runway, a take-off roll, rotation (Airbus: about 3°/s; the
// main wheels leave at about 8° of pitch), gear up once climbing, a climb into the clouds, the cruise
// (shown as a time-lapse), then a straight approach lined up with the runway, a flare that raises the
// nose and slows the sink, main wheels first, the nose lowered, and the rollout to the gate. Times are
// compressed: about 31 s for the first flight, about 12 s after that, boarding included.
export const ALT=9 // cruise height; the cloud layer sits at 8 to 12
const APPROACH=30,APP_H=3,TAXI=3,DEG=Math.PI/180
const FULL={board:3,taxi:1.5,roll:3,climb:2.5,cruise:13,descent:3,rollout:2.5,turn:1.4}
const SHORT={board:1.5,taxi:.4,roll:1.8,climb:1.5,cruise:2.5,descent:1.8,rollout:1.2,turn:.6}
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const smooth=(e0,e1,x)=>{const u=clamp((x-e0)/(e1-e0));return u*u*(3-2*u)}
// Position on a cubic Hermite from p0 to p1 over time T, leaving at v0 and arriving at v1.
const hermite=(t,T,p0,p1,v0,v1)=>{const u=t/T,u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*p0+(u3-2*u2+u)*T*v0+(-2*u3+3*u2)*p1+(u3-u2)*T*v1}

function bezier(P){
 const at=u=>{const v=1-u;return [0,1].map(k=>v*v*v*P[0][k]+3*v*v*u*P[1][k]+3*v*u*u*P[2][k]+u*u*u*P[3][k])}
 const lut=[[0,...at(0)]];let s=0
 for(let i=1;i<=240;i++){const p=at(i/240),q=lut[i-1];s+=Math.hypot(p[0]-q[1],p[1]-q[2]);lut.push([s,...p])}
 return {length:s,at:d=>{ // point at arc length d
  d=clamp(d,0,s);let lo=0,hi=240
  while(hi-lo>1){const m=(lo+hi)>>1;if(lut[m][0]<d)lo=m;else hi=m}
  const a=lut[lo],b=lut[hi],f=(d-a[0])/Math.max(b[0]-a[0],1e-6);return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]
 }}
}

export function makeFlight(from,to,{full=true}={}){
 const P={...(full?FULL:SHORT)}
 const out=Math.sign(from.liftoff-from.park),into=Math.sign(to.park-to.touchdown) // runway directions along x
 const yawOf=dir=>dir<0?Math.PI:0
 // Ground run: taxi a few units, then a roll that accelerates to lift-off speed.
 const roll0=from.park+out*TAXI,rollD=Math.abs(from.liftoff-roll0),vTaxi=TAXI/P.taxi
 const acc=2*(rollD-vTaxi*P.roll)/(P.roll*P.roll),vLift=vTaxi+acc*P.roll
 // Rollout: touchdown speed chosen so the plane stops right at the gate.
 const outD=Math.abs(to.park-to.touchdown),vTouch=2*outD/P.rollout
 P.approach=APPROACH/vTouch
 // Air path: lift-off to the start of a straight approach, lined up with the far runway.
 const app=to.touchdown-into*APPROACH
 const path=bezier([[from.liftoff,from.z],[from.liftoff+out*35,from.z],[app-into*35,to.z],[app,to.z]]),L=path.length
 const d1=.2*L,d2=.8*L,vMid=(d2-d1)/P.cruise
 const height=k=>k<.5?ALT*smooth(0,.22,k):APP_H+(ALT-APP_H)*(1-smooth(.78,1,k))
 const order=['board','taxi','roll','climb','cruise','descent','approach','rollout','turn'],times={}
 let T=0;for(const k of order){times[k]=T;T+=P[k]}

 function air(d){ // position on the air path at arc length d, with the slope for the pitch
  const [x,z]=path.at(d),[ax,az]=path.at(d+1.5),y=height(d/L),y2=height((d+1.5)/L)
  return {x,y,z,yaw:Math.atan2(-(az-z),ax-x),pitch:Math.atan2(y2-y,1.5)+3*DEG}
 }
 function at(t){
  t=clamp(t,0,T)
  let s={x:from.park,y:0,z:from.z,yaw:yawOf(out),pitch:0,gear:1,stairs:false,phase:'board'}
  const p=order.findLast(k=>t>=times[k])??'board',u=t-times[p]
  s.phase=p
  if(p==='board'){s.stairs=true;s.boardU=u/P.board} // the rider climbs the stairs (drawn by the ride)
  else if(p==='taxi')s.x=from.park+out*vTaxi*u
  else if(p==='roll'){
   s.x=roll0+out*(vTaxi*u+.5*acc*u*u)
   s.pitch=8*DEG*smooth(.65,1,u/P.roll) // rotation over the last third of the roll
  }
  else if(p==='climb'||p==='cruise'||p==='descent'){
   const d=p==='climb'?hermite(u,P.climb,0,d1,vLift,vMid):p==='cruise'?d1+vMid*u:hermite(u,P.descent,d2,L,vMid,vTouch)
   Object.assign(s,air(d))
   if(p==='climb')s.pitch=Math.max(s.pitch,8*DEG*(1-smooth(0,1,u/P.climb))) // hold the rotation as it leaves
  }
  else if(p==='approach'){
   const k=u/P.approach,f=.75
   s.x=app+into*APPROACH*k;s.yaw=yawOf(into)
   // A straight descent, then the flare: a cubic that meets the ground with no sink left.
   if(k<f){s.y=APP_H*(1-k);s.pitch=2*DEG}
   else{const v=(k-f)/(1-f),h0=APP_H*(1-f),m=-APP_H*(1-f);s.y=Math.max(0,h0*(2*v**3-3*v*v+1)+m*(v**3-2*v*v+v));s.pitch=(2+3*smooth(0,1,v))*DEG}
  }
  else if(p==='rollout'){
   const k=u/P.rollout
   s.x=to.touchdown+into*outD*(1-(1-k)**2);s.z=to.z;s.yaw=yawOf(into)
   s.pitch=5*DEG*(1-smooth(0,Math.min(.8,P.rollout*.6)/P.rollout,k)) // main wheels first, then the nose comes down
  }
  else{s.x=to.park;s.z=to.z;s.yaw=yawOf(into)+Math.PI*smooth(0,1,u/P.turn)}
  if(p==='approach'||p==='rollout'||p==='turn')s.z=to.z
  // Gear: up one second after lift-off, down again as the descent ends.
  const fold=Math.min(.8,P.climb*.4),gUp=times.climb+Math.min(1,P.climb*.4),gDown=times.approach-Math.min(1.2,P.descent*.5)
  s.gear=t<gUp?1:t<gUp+fold?1-(t-gUp)/fold:t<gDown?0:Math.min(1,(t-gDown)/.8)
  // The time-lapse covers the world while the plane is in or above the clouds.
  s.lapse=p==='cruise'?1:(p==='climb'||p==='descent')?smooth(6.5,8.6,s.y):0
  s.lapseU=clamp((t-times.cruise)/P.cruise)
  return s
 }
 return {T,at,times,phases:P}
}
