import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SHIFT, MAX_SHIFT, MIN_GAP, HOLD, TOP_SPEED, SPILL, HUB, KIOSKS, KIOSK_Z, PICKUPS, DROPS, dist, pay, estimate, tip, earn, nextOrder, summary, clock } from '../src/delivery-mix.js'
import { inside } from '../src/ground.js'

const world=JSON.parse(readFileSync(new URL('../src/world.json',import.meta.url)))
const TW=world.islands[0]
const inRect=([x,z],[x0,x1,z0,z1],pad=0)=>x>=x0-pad&&x<=x1+pad&&z>=z0-pad&&z<=z1+pad

test('pay by distance, a tip by time, NT$20 off a spill, never below nothing',()=>{
 assert.equal(pay(30),45);assert.equal(pay(100),80)
 assert.equal(tip(0,20),40);assert.equal(tip(10,20),20);assert.equal(tip(20,20),0);assert.equal(tip(40,20),0)
 assert.equal(earn({d:100,t:10,est:20,spills:0}),100)
 assert.equal(earn({d:100,t:10,est:20,spills:2}),100-2*SPILL)
 assert.equal(earn({d:30,t:40,est:20,spills:9}),0)
 assert.ok(estimate(50,60)>(50+60)/TOP_SPEED,'the estimate is reachable')
})

test('no shift can earn the ceiling, even at top speed on the shortest orders',()=>{
 let best=0
 for(const p of PICKUPS)for(const q of DROPS){
  const d=dist(p.at,q.at);if(d<MIN_GAP)continue
  // Straight there at top speed, the pick-up already under the wheels, the full tip, two stops.
  best=Math.max(best,(pay(d)+tip(0,1))/(d/TOP_SPEED+2*HOLD))
 }
 assert.ok(best*SHIFT<MAX_SHIFT,`${best*SHIFT}`)
})

test('orders: never the same pick-up twice running, never the same pair, always 30 m or more apart',()=>{
 let last=null,rand=0
 const seq=()=>(rand=(rand*9301+49297)%233280)/233280
 for(let i=0;i<300;i++){
  const o=nextOrder(last,[0,0],seq)
  assert.ok(o.d>=MIN_GAP)
  if(last){assert.notEqual(o.pickup,last.pickup);assert.ok(!(o.pickup===last.pickup&&o.drop===last.drop))}
  assert.ok(o.est>0)
  last=o
 }
})

test('every spot is on Taiwan, out of buildings and blocked ground',()=>{
 const no=[...TW.blocks,...TW.noride]
 for(const s of [...PICKUPS,...DROPS]){
  assert.ok(inside(TW.land,...s.at),s.zh)
  for(const r of no)assert.ok(!inRect(s.at,r,.6),`${s.zh} in ${r}`)
 }
})

test('the hub is paved and ridable, and its kiosks face it',()=>{
 assert.ok(TW.paved.some(r=>r.every((v,i)=>v===HUB[i])))
 assert.ok(!TW.blocks.some(r=>r[0]<HUB[1]&&r[1]>HUB[0]&&r[2]<HUB[3]&&r[3]>HUB[2]),'no block over the yard')
 for(const k of KIOSKS)assert.ok(k.x[0]>=HUB[0]&&k.x[1]<=HUB[1])
 assert.ok(KIOSK_Z[0]>=HUB[2]&&KIOSK_Z[1]<HUB[3])
 for(const p of PICKUPS.filter(p=>inRect(p.at,HUB)))assert.ok(p.at[1]>KIOSK_Z[1]+1,'in front of the counters')
})

test('summary and clock',()=>{
 const s=summary([{d:50,t:5,est:20,spills:1,earned:60},{d:80,t:30,est:20,spills:0,earned:70}])
 assert.deepEqual(s,{orders:2,total:130,tips:30,spills:1})
 assert.equal(clock(180),'3:00');assert.equal(clock(59.2),'1:00');assert.equal(clock(-3),'0:00')
})
