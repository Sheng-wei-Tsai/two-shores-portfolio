import { test } from 'node:test'
import assert from 'node:assert/strict'
import { monthAt, seasonOf, WEIGHTS, createDirector, treeLook, OUT } from '../src/season.js'

// A seeded random source, so the director is repeatable.
const seeded=(s=1)=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6d2b79f5|0)>>>0)/2**32

test('month in each island\'s own zone',()=>{
 const ms=Date.UTC(2026,11,31,20,0) // 31 Dec 20:00 UTC: 04:00 1 Jan in Taipei, 06:00 1 Jan in Brisbane
 assert.equal(monthAt(ms,0,0),0);assert.equal(monthAt(ms,0,1),0)
 const ms2=Date.UTC(2026,11,31,14,30) // 22:30 in Taipei, 00:30 1 Jan in Brisbane
 assert.equal(monthAt(ms2,0,0),11);assert.equal(monthAt(ms2,0,1),0)
 assert.equal(monthAt(ms2,120,0),0,'an offset of two hours moves Taipei into January')
})

test('seasons are opposite on the two islands',()=>{
 assert.equal(seasonOf(6,0),1);assert.equal(seasonOf(6,1),3) // July
 assert.equal(seasonOf(3,0),0);assert.equal(seasonOf(3,1),2) // April
 assert.equal(seasonOf(11,0),3);assert.equal(seasonOf(0,1),1) // December, January
})

test('every weights row sums to 100',()=>{
 for(const island of WEIGHTS)for(const row of island)assert.equal(Object.values(row).reduce((a,b)=>a+b,0),100)
})

test('no storm in the morning, no Brisbane winter mist after 10:00',()=>{
 const d=createDirector(seeded(7))
 for(let i=0;i<1000;i++){d.reset();const w=d.step(0,{island:0,season:1,hour:9,motion:true});assert.notEqual(w.state,'storm')}
 for(let i=0;i<1000;i++){d.reset();const w=d.step(0,{island:1,season:3,hour:14,motion:true});assert.notEqual(w.state,'mist')}
})

test('states blend over 20 s',()=>{
 const d=createDirector(seeded(3)),ctx={island:0,season:3,hour:12,motion:true}
 d.force('clear');d.step(0,ctx);d.force('rain');d.step(10,ctx)
 const w=d.step(0,ctx);assert.ok(w.cover>OUT.clear.cover&&w.cover<OUT.rain.cover,`cover ${w.cover}`)
 d.step(11,ctx);assert.equal(d.step(0,ctx).cover,OUT.rain.cover)
})

test('lightning only in a storm with motion on',()=>{
 const ctx={island:0,season:1,hour:15,motion:false},d=createDirector(seeded(5));d.force('storm')
 let flashes=0;for(let t=0;t<60;t+=1/30)if(d.step(1/30,ctx).flash>0)flashes++
 assert.equal(flashes,0)
 ctx.motion=true;let first=-1,thunder=0
 for(let t=0;t<40;t+=1/30){const w=d.step(1/30,ctx);if(w.flash>0&&first<0)first=t;if(w.thunder)thunder++}
 assert.ok(first>=0&&first<=20.5,`first flash at ${first}`);assert.ok(thunder>=1)
})

test('tree looks by month',()=>{
 assert.equal(treeLook('Jacaranda crown',9).visible,true);assert.equal(treeLook('Jacaranda crown',9).color,null) // October: its own purple
 assert.equal(treeLook('Jacaranda crown',8).visible,false) // September: bare
 assert.notEqual(treeLook('Jacaranda crown',1).color,null) // February: green leaves
 assert.equal(treeLook('Poinciana bloom',11).visible,true);assert.equal(treeLook('Poinciana bloom',0).visible,true)
 assert.equal(treeLook('Poinciana bloom',5).visible,false)
 assert.equal(treeLook('Azalea bloom',2).visible,true);assert.equal(treeLook('Azalea bloom',6).visible,false) // 杜鵑: March, not July
 assert.equal(treeLook('Flame bloom',5).visible,true);assert.equal(treeLook('Flame bloom',11).visible,false)
 assert.equal(treeLook('Kapok leaf',2).visible,false);assert.equal(treeLook('Kapok bloom',2).visible,true)
 assert.deepEqual(treeLook('Gum leaf',4),{visible:true,color:null}) // not in the table: unchanged
})
