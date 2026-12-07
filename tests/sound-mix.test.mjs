import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { coastDist, natureMix, jetMix, thunderDelay } from '../src/sound-mix.js'

const world=JSON.parse(readFileSync(new URL('../src/world.json',import.meta.url)))
const shores=world.islands.flatMap(i=>[i.land,i.bank].filter(Boolean))
const [TW]=world.islands
const base={wind:.2,rain:0,season:1,hour:12,coast:30,height:0,duck:0}

test('coast distance: 0 at sea, small near the edge, large inland',()=>{
 assert.equal(coastDist(shores,0,65),0) // the strait between the islands
 const inland=TW.spine[3],edge=TW.land[0],near=[edge[0]+(inland[0]-edge[0])*.1,edge[1]+(inland[1]-edge[1])*.1]
 const dNear=coastDist(shores,...near),dIn=coastDist(shores,...inland)
 assert.ok(dNear>0&&dNear<4,`near ${dNear}`)
 assert.ok(dIn>12,`inland ${dIn}`)
})

test('waves: full at the coast, gone well inland',()=>{
 assert.ok(natureMix({...base,coast:0}).waves>.95)
 assert.ok(natureMix({...base,coast:25}).waves<.05)
 assert.ok(natureMix({...base,coast:8}).waves<natureMix({...base,coast:2}).waves)
})

test('cicadas: summer daytime, not in rain',()=>{
 assert.ok(natureMix({...base,hour:13}).cicadas>.8)
 assert.equal(natureMix({...base,hour:13,season:3}).cicadas,0)
 assert.equal(natureMix({...base,hour:23}).cicadas,0)
 assert.ok(natureMix({...base,hour:13,rain:.8}).cicadas<.05)
})

test('birds: dawn to 10:00, not in rain',()=>{
 assert.ok(natureMix({...base,hour:7}).birds>.8)
 assert.equal(natureMix({...base,hour:15}).birds,0)
 assert.ok(natureMix({...base,hour:7,rain:.8}).birds<.05)
})

test('crickets: warm nights only',()=>{
 assert.ok(natureMix({...base,hour:22}).crickets>.8)
 assert.equal(natureMix({...base,hour:12}).crickets,0)
 assert.equal(natureMix({...base,hour:22,season:3}).crickets,0)
})

test('wind rises with the weather and with height',()=>{
 const calm=natureMix(base).wind
 assert.ok(natureMix({...base,wind:1}).wind>calm+.3)
 assert.ok(natureMix({...base,height:15}).wind>calm+.1)
 assert.ok(natureMix({...base,wind:1,height:30}).wind<=1)
})

test('duck lowers every nature layer',()=>{
 const m=natureMix({...base,hour:7,coast:0,rain:.3,duck:1})
 for(const v of Object.values(m))assert.ok(v<.15,JSON.stringify(m))
})

test('jet: spool-up on the roll, quiet cruise, reverse thrust on rollout',()=>{
 assert.equal(jetMix(null,0).level,0)
 assert.ok(jetMix('roll',1).level>jetMix('roll',0).level+.4)
 assert.ok(jetMix('roll',1).pitch>jetMix('roll',0).pitch)
 assert.ok(jetMix('cruise',.5).level<jetMix('climb',.5).level)
 assert.ok(jetMix('rollout',0).reverse>.5)
 assert.ok(jetMix('rollout',1).reverse<.1)
 for(const p of ['board','taxi','roll','climb','cruise','descent','approach','rollout','turn'])for(const u of [0,.5,1]){
  const j=jetMix(p,u);for(const k of ['level','pitch','reverse'])assert.ok(j[k]>=0&&j[k]<=1,`${p} ${u} ${k} ${j[k]}`)
 }
})

test('thunder comes 0.5 to 3 s after the flash',()=>{
 assert.equal(thunderDelay(0),.5);assert.equal(thunderDelay(1),3)
})
