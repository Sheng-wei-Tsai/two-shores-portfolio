// Taiwan's garbage truck as plain data and arithmetic (no three.js), so it can be tested on its own
// (tests/truck.test.mjs). src/truck.js drives and draws it; src/truck-sound.js plays its music and horn.

// It runs 06:00–22:00 Taipei time, then parks at the harbour depot.
export const SERVICE=[6,22]
export const inService=hour=>hour>=SERVICE[0]&&hour<SERVICE[1]

// A closed loop on the main road, keeping right: east in the lane at z 4.9, round the turning bay at
// the east end, west through the street at z 2.2, round the harbour square and back. [x, z]
export const ROUTE=[
 [-96,4.9],[-70,4.9],[-40,4.9],[0,4.9],[30,4.9],[37,4.9],[41.5,4.3],[44.5,1.5],[45.3,-2],[43,-4.6],
 [39.5,-4.8],[37,-3],[36.3,-.3],[34.6,1.8],[30,2.2],[0,2.2],[-40,2.2],[-70,2.2],[-96,2.2],[-103,1.9],
 [-108,-.4],[-112,-2.2],[-115.2,-5.5],[-115,-9.6],[-112,-12],[-108.2,-10.8],[-106.6,-7],[-107,-2.6],
 [-105.6,1.4],[-102.2,4.4],
]
// Stops [x, z]: by the project plaza (eastbound), in the street before the shops (westbound) and by
// the kiosk (eastbound). Residents walk out from the kerb side.
export const STOPS=[[-70,4.9],[-10,2.2],[26,4.9]]
export const DEPOT=[-113.5,-8] // in the harbour square
export const STOP_TIME=20

// Distance from the truck's front bumper to something in its lane ahead, or null. The truck is at
// (x, z) heading `heading` (forward is (cos h, -sin h)); len and width are its size.
export function blockAhead({x,z,heading,len=5.4,width=2.3},px,pz,reach=4,pad=.5){
 const fx=Math.cos(heading),fz=-Math.sin(heading),ox=px-x,oz=pz-z
 const along=ox*fx+oz*fz-len/2,side=Math.abs(ox*fz-oz*fx)
 return along>-.4&&along<reach&&side<width/2+pad?Math.max(0,along):null
}

// One driving step. s: {mode:'drive'|'stop'|'park', speed, timer, blocked, clear, honks}.
// ahead: distance to the rider or an animal in the lane (null when clear); stopIn: metres to the next
// stop (Infinity when it is not stopping, as out of service); limit: the speed the curve allows.
// Returns true when it honks this step.
export function control(s,{dt,ahead=null,stopIn=Infinity,limit=4.2,cruise=4.2}){
 let honk=false
 if(s.mode==='stop'){s.speed=0;s.timer-=dt;if(s.timer<=0)s.mode='drive';return false}
 if(s.mode==='park'){s.speed=0;return false}
 // The rider (or a stray) in the way: brake hard, honk once, honk again every 20 s, and set off only
 // after the lane has been clear for a full second.
 if(ahead!==null&&ahead<4){
  if(!s.blocked){s.blocked=0;honk=true}
  else if(Math.floor((s.blocked+dt)/20)>Math.floor(s.blocked/20))honk=true
  s.blocked+=dt;s.clear=0
  s.speed=Math.max(0,s.speed-8*dt)
  if(honk)s.honks=(s.honks??0)+1
  return honk
 }
 if(s.blocked){s.clear=(s.clear??0)+dt;if(s.clear<1){s.speed=0;return false};s.blocked=0}
 // Ease into a stop so it arrives at walking pace; otherwise accelerate to what the curve allows.
 const want=Math.min(cruise,limit,Math.sqrt(2*1.2*Math.max(0,stopIn))+.15)
 s.speed=want>s.speed?Math.min(want,s.speed+1.4*dt):Math.max(want,s.speed-3*dt)
 if(stopIn<.25){s.mode='stop';s.timer=STOP_TIME;s.speed=0}
 return false
}

// Für Elise (Beethoven, public domain), the opening theme twice, as Taiwan's trucks play it.
// [midi note or null for a rest, length in sixteenths].
const A=[[76,1],[75,1],[76,1],[75,1],[76,1],[71,1],[74,1],[72,1],[69,2],[null,1],[60,1],[64,1],[69,1],[71,2],[null,1]]
export const MELODY=[...A,[64,1],[68,1],[71,1],[72,2],[null,1],[64,1],...A,[64,1],[72,1],[71,1],[69,4],[null,6]]
export const SIXTEENTH=.15 // seconds
export const noteHz=m=>440*2**((m-69)/12)
// How loud the music is at a distance (metres): it carries a street or two.
export const musicLevel=d=>Math.max(0,1-d/60)**2
