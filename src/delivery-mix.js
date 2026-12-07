// 外送挑戰, the delivery challenge, as plain data and arithmetic (no three.js), so it can be tested on
// its own (tests/delivery.test.mjs). src/delivery.js builds the hub, runs the shift and draws it.
// All shop names are made up.

export const SHIFT=180 // seconds
export const MAX_SHIFT=3000 // NT$: more than a perfect shift can earn (tested); the server's ceiling too
export const MIN_GAP=30 // metres between an order's pick-up and its drop-off
export const STOP_R=2.2,HOLD=1 // stop within this many metres, this many seconds, to collect or deliver
export const SPILL=20 // NT$ off for each hard knock while carrying: 湯灑了
export const KNOCK=2.5 // m/s: a knock this hard spills
export const TOP_SPEED=9.6 // the bike's top speed with boost, m/s (src/ride.js)

// The hub where the paddies were: a paved yard open to the road along its north side.
export const HUB=[-6,18,6.1,26]
// Four kiosks along the hub's north edge [x0, x1], fronts facing the camera (south).
export const KIOSKS=[
 {zh:'阿嬤滷肉飯',en:"Grandma's braised pork rice",x:[-5,-1.8],colour:'#c8552d'},
 {zh:'海風水煎包',en:'Sea-breeze pan buns',x:[-1.4,1.8],colour:'#2f7f86'},
 {zh:'島嶼珍奶',en:'Island bubble tea',x:[2.2,5.4],colour:'#8b5a2b'},
 {zh:'夜貓鹽酥雞',en:'Night-owl fried chicken',x:[5.8,9],colour:'#d49a2a'},
]
export const KIOSK_Z=[10.2,12.6]
// Where the bike stops [x, z]. Pick-ups are food shops; drop-offs are addresses round Taiwan.
export const PICKUPS=[
 {zh:'晨光早餐',en:'Morning Light breakfast',at:[-39.7,1.4]},
 {zh:'老街泡沫紅茶',en:'Old Street tea shop',at:[-26.7,1.4]},
 {zh:'廟口鹽酥雞',en:'Temple-gate fried chicken',at:[-100,13.7]},
 {zh:'阿伯蚵仔煎',en:"Uncle's oyster omelette",at:[-86.5,13.7]},
 {zh:'阿嬤滷肉飯',en:"Grandma's braised pork rice",at:[-3.4,14]},
 {zh:'海風水煎包',en:'Sea-breeze pan buns',at:[0.2,14]},
]
export const DROPS=[
 {zh:'媽祖廟',en:'Mazu temple',at:[-92,20.5]},
 {zh:'燈塔',en:'Lighthouse',at:[-116,-10]},
 {zh:'漁港',en:'Fishing harbour',at:[-119,-2]},
 {zh:'作品廣場',en:'Project plaza',at:[-64,11]},
 {zh:'機場航廈',en:'Airport terminal',at:[-21,25]},
 {zh:'坤鴻機車',en:'Motorbike shop',at:[3.5,2.65]},
 {zh:'透天厝',en:'Townhouse',at:[16,-4]},
 {zh:'農舍',en:'Farm shed',at:[22,18]},
]

export const dist=([ax,az],[bx,bz])=>Math.hypot(bx-ax,bz-az)
// Pay for an order of d metres, pick-up to drop-off: NT$30 and NT$5 a 10 m.
export const pay=d=>30+5*Math.round(d/10)
// Seconds an order should take from the moment it is given: there to the pick-up, then on.
export const estimate=(toPickup,d)=>(toPickup+d)/5+10
// The tip: NT$40 for an instant delivery, falling to nothing at the estimate, in NT$5 steps.
export const tip=(t,est)=>5*Math.round(8*Math.max(0,Math.min(1,1-t/est)))
// What an order earns: never below nothing.
export const earn=({d,t,est,spills})=>Math.max(0,pay(d)+tip(t,est)-SPILL*spills)

// The next order: a pick-up other than the last one, a drop-off at least MIN_GAP from it, and never
// the same pair twice in a row. bike [x, z]; rand for tests.
export function nextOrder(last,bike,rand=Math.random){
 const ps=PICKUPS.filter(p=>p!==last?.pickup)
 const pairs=[]
 for(const p of ps)for(const q of DROPS)if(dist(p.at,q.at)>=MIN_GAP&&!(last&&p===last.pickup&&q===last.drop))pairs.push([p,q])
 const [pickup,drop]=pairs[Math.floor(rand()*pairs.length)]
 const d=dist(pickup.at,drop.at)
 return {pickup,drop,d,est:estimate(dist(bike,pickup.at),d)}
}

// The shift's summary from its orders [{d, t, est, spills, earned}].
export function summary(orders){
 const s={orders:orders.length,total:0,tips:0,spills:0}
 for(const o of orders){s.total+=o.earned;s.tips+=tip(o.t,o.est);s.spills+=o.spills}
 return s
}

export const clock=s=>{s=Math.max(0,Math.ceil(s));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
