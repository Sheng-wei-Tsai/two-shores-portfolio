// The birds' natural history as plain data and arithmetic (no three.js), so it can be tested on its own
// (tests/birds.test.mjs). src/birds.js draws and moves them. Island 0 is Taiwan, island 1 Brisbane.
// Hours are the island's own (0..24); seasons are 0 spring, 1 summer, 2 autumn, 3 winter.

// scale: drawn size against life (small birds are drawn larger, or they would be specks from the camera).
// habitat: where they feed on the ground (null: they never come down). perch: what they land on.
// speed: cruising flight in m/s; beat: wingbeats a second; glide: share of a flight spent gliding.
export const SPECIES={
 // Taiwan
 bluemagpie:{island:0,zh:'台灣藍鵲',en:'Taiwan blue magpie',scale:1.5,habitat:'grass',perch:'tree',flock:[4,6],speed:7,beat:5,glide:.45},
 barbet:{island:0,zh:'五色鳥',en:'Taiwan barbet',scale:2,habitat:null,perch:'tree',flock:[1,1],speed:8,beat:9,glide:.1},
 pheasant:{island:0,zh:'帝雉',en:'Mikado pheasant',scale:1.2,habitat:'mountain',perch:null,flock:[1,3],speed:9,beat:8,glide:.5,runner:true},
 bulbul:{island:0,zh:'烏頭翁',en:"Styan's bulbul",scale:2,habitat:'grass',perch:'shrub',flock:[2,3],speed:8,beat:10,glide:.15},
 egret:{island:0,zh:'小白鷺',en:'Little egret',scale:1.2,habitat:'shore',perch:null,flock:[2,3],speed:6,beat:3,glide:.3},
 // Brisbane
 ibis:{island:1,zh:'澳洲白䴉（垃圾雞）',en:'Australian white ibis',scale:1.2,habitat:'grass',perch:'tree',flock:[3,5],speed:7,beat:3.5,glide:.4},
 cockatoo:{island:1,zh:'葵花鳳頭鸚鵡',en:'Sulphur-crested cockatoo',scale:1.5,habitat:'grass',perch:'tree',flock:[3,5],speed:8,beat:5,glide:.35},
 lorikeet:{island:1,zh:'彩虹吸蜜鸚鵡',en:'Rainbow lorikeet',scale:2,habitat:null,perch:'tree',flock:[5,8],speed:11,beat:12,glide:0},
 kookaburra:{island:1,zh:'笑翠鳥',en:'Laughing kookaburra',scale:1.5,habitat:'grass',perch:'lamp',flock:[1,2],speed:8,beat:6,glide:.3},
 magpie:{island:1,zh:'澳洲喜鵲',en:'Australian magpie',scale:1.5,habitat:'grass',perch:'tree',flock:[2,3],speed:8,beat:6,glide:.25},
}

// Flock homes: [species, x, z, radius]. Each flock keeps within its radius of home.
export const FLOCKS=[
 ['bulbul',-36,19,10],['bulbul',-22,22,10],['barbet',18,20,16],['barbet',-112,14,14],
 ['bluemagpie',22,24,20],['pheasant',-20,-34,9],['pheasant',20,-36,9],['egret',-114,6,9],
 ['ibis',125,146,9],['ibis',112,190,12],['ibis',42,125,7],['cockatoo',76,170,14],['lorikeet',104,165,22],
 ['kookaburra',100,118,16],['kookaburra',64,160,10],['magpie',88,158,12],['magpie',130,168,12],
]

const clamp=v=>Math.max(0,Math.min(1,v))
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)}
// 1 between from and to, easing in and out over `ramp` hours.
const between=(h,from,to,ramp=.75)=>smooth(from-ramp,from,h)*(1-smooth(to,to+ramp,h))

// The share of the flock that is out and about (the rest roost unseen in the trees).
export function activity(id,{hour,season=1,rain=0,fog=0}){
 const day=between(hour,5.5,18.5)
 let a
 switch(id){
  case 'pheasant':a=Math.max(between(hour,5,8.5),between(hour,16,19),fog>.5?1:0,.25*day);break
  case 'kookaburra':a=Math.max(day,.6);break // keeps its post through the night
  case 'lorikeet':a=Math.max(.55*day,between(hour,16.5,18.8,.5),.8*between(hour,5.5,8));break
  case 'egret':a=day;break
  default:a=day*(season===3?.8:1)
 }
 return rain>.9?a*(id==='kookaburra'?1:.35):a // storms send most under cover
}

// Whether they feed on the ground now: never in heavy rain, never for birds that do not come down.
export const grounded=(id,{rain=0})=>SPECIES[id].habitat!==null&&rain<.5

// What the bike makes them do. dist in metres, speed in m/s (signed), gas > 0 when revving.
export function flushes(id,{dist,speed,gas=0,perched}){
 const v=Math.abs(speed),sp=SPECIES[id]
 if(perched)return dist<4&&v>3||dist<2?'fly':'stay'
 const close=dist<3||(gas>0&&dist<4)||(v>5&&dist<6)
 if(close)return sp.runner?'run':'fly'
 if(dist<6&&v>.5)return 'walk'
 return 'stay'
}

// Calls a minute while out. Kookaburras laugh at dawn and dusk; barbets call through the warm months.
export function callRate(id,{hour,season=1}){
 switch(id){
  case 'kookaburra':return 6*Math.max(between(hour,5,7,.5),between(hour,17.5,19.5,.5))+.4
  case 'barbet':return season===3?.6:2.5
  case 'bulbul':return 3*(.4+.6*between(hour,5.5,9))
  case 'lorikeet':return 4*(.5+.5*between(hour,16.5,18.8,.5))
  case 'cockatoo':return 1.5
  case 'bluemagpie':return 1.2
  case 'magpie':return 2*(.3+.7*between(hour,4.5,7.5,.5))
  case 'pheasant':return .3
  default:return .4
 }
}

// Pick a perch for a species within r of (x, z), not the one it is on; null when none is in range.
export function pickPerch(perches,id,x,z,r,rand=Math.random,not=null){
 const want=SPECIES[id].perch
 const fits=k=>want==='shrub'?k==='shrub':want==='lamp'?k==='lamp'||k==='gum':k!=='shrub'&&k!=='lamp'
 const ok=perches.filter(p=>p!==not&&fits(p.kind)&&Math.hypot(p.x-x,p.z-z)<r)
 return ok.length?ok[Math.floor(rand()*ok.length)]:null
}

// Spring swooping: in Brisbane from August to October a magpie nesting by the main road dives at a
// passing cyclist from behind, clacks its bill and misses (always: it is a warning, nobody is hurt).
// Nests [x, z] in two of the roadside jacarandas.
export const NESTS=[[66.2,107.4],[91.2,107.4]]
export const nesting=month=>month>=7&&month<=9 // 0-based: Aug, Sep, Oct
// Whether the nest's magpie is after the bike: it starts within 15 m of the nest and keeps at it,
// a pass every two or three seconds, until the bike is 30 m away.
export const swoops=({month,dist,chasing=false})=>nesting(month)&&dist<(chasing?30:15)
// One pass round the bike, in the bike's frame, as phase u goes 0..1: from up and off to the side, round
// behind, low over the helmet (half a metre clear) at u = 0.5, up ahead and back round.
// Returns [along (+ ahead), up (above the helmet), out (to the side)].
export function swoopPath(u){
 const a=u*Math.PI*2
 return [-6*Math.sin(a),.5+1.75*(1+Math.cos(a)),.25+1.5*(1+Math.cos(a))]
}
