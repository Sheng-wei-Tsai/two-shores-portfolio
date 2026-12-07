import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SPECIES, FLOCKS, activity, grounded, flushes, callRate, pickPerch, NESTS, nesting, swoops, swoopPath } from '../src/bird-mix.js'
import { inside } from '../src/ground.js'

const world=JSON.parse(readFileSync(new URL('../src/world.json',import.meta.url)))
const onIsland=(i,x,z)=>[world.islands[i].land,world.islands[i].bank].filter(Boolean).some(p=>inside(p,x,z))

test('five species on each island, every flock at home on its own island',()=>{
 for(const i of [0,1])assert.equal(Object.values(SPECIES).filter(s=>s.island===i).length,5)
 for(const [id,x,z] of FLOCKS)assert.ok(onIsland(SPECIES[id].island,x,z),`${id} at ${x},${z}`)
 for(const id of Object.keys(SPECIES))assert.ok(FLOCKS.some(f=>f[0]===id),`${id} has a flock`)
})

test('day birds by day; the kookaburra keeps its post and laughs at dawn',()=>{
 assert.ok(activity('barbet',{hour:10})>.9);assert.equal(activity('barbet',{hour:23}),0)
 assert.ok(activity('kookaburra',{hour:23})>.5)
 assert.ok(callRate('kookaburra',{hour:6})>3*callRate('kookaburra',{hour:13}))
})

test('pheasants at dawn and in mist; lorikeets gather at dusk',()=>{
 assert.ok(activity('pheasant',{hour:6.5})>activity('pheasant',{hour:13})+.3)
 assert.equal(activity('pheasant',{hour:13,fog:.85}),1)
 assert.ok(activity('lorikeet',{hour:17.5})>activity('lorikeet',{hour:11})+.3)
})

test('nobody feeds on the ground in a storm',()=>{
 for(const id of Object.keys(SPECIES))assert.equal(grounded(id,{rain:1}),false,id)
 for(const id of ['ibis','egret','bulbul','pheasant','magpie'])assert.equal(grounded(id,{rain:0}),true,id)
 assert.equal(grounded('lorikeet',{rain:0}),false)
})

test('the bike: walk off, fly off, or run uphill',()=>{
 assert.equal(flushes('ibis',{dist:2,speed:0}),'fly')
 assert.equal(flushes('ibis',{dist:5,speed:3}),'walk')
 assert.equal(flushes('ibis',{dist:12,speed:8}),'stay')
 assert.equal(flushes('pheasant',{dist:2,speed:0}),'run')
 assert.equal(flushes('barbet',{dist:6,speed:4,perched:true}),'stay')
 assert.equal(flushes('barbet',{dist:3,speed:4,perched:true}),'fly')
 assert.equal(flushes('ibis',{dist:3.5,speed:0,gas:1}),'fly')
})

test('perches: the right kind, in range, never the one it is on',()=>{
 const ps=[{x:0,z:0,kind:'gum'},{x:3,z:0,kind:'shrub'},{x:5,z:0,kind:'lamp'},{x:50,z:0,kind:'jacaranda'}]
 assert.equal(pickPerch(ps,'bulbul',0,0,10).kind,'shrub')
 assert.equal(pickPerch(ps,'barbet',0,0,10,()=>0).kind,'gum')
 assert.equal(pickPerch(ps,'barbet',0,0,10,()=>0,ps[0]),null)
 assert.ok(['lamp','gum'].includes(pickPerch(ps,'kookaburra',0,0,10).kind))
})

test('spring swooping: Aug to Oct only, starts at 15 m, gives up at 30 m',()=>{
 assert.equal(swoops({month:8,dist:12}),true)
 assert.equal(swoops({month:8,dist:20}),false)
 assert.equal(swoops({month:8,dist:25,chasing:true}),true)
 assert.equal(swoops({month:8,dist:31,chasing:true}),false)
 for(const m of [0,3,6,10,11])assert.equal(swoops({month:m,dist:5}),false,String(m))
 for(const m of [7,8,9])assert.equal(nesting(m),true)
})

test('a swoop is a near miss: never lower than half a metre over the helmet, lowest right overhead',()=>{
 let low=Infinity,at=-1
 for(let i=0;i<=200;i++){const [,up]=swoopPath(i/200);if(up<low){low=up;at=i/200}}
 assert.ok(Math.abs(low-.5)<1e-6&&Math.abs(at-.5)<.01)
 assert.ok(swoopPath(.25)[0]<-5,'comes in from behind')
 assert.ok(swoopPath(.75)[0]>5,'goes on ahead')
})

test('the nests are roadside jacarandas in Brisbane',()=>{
 for(const [x,z] of NESTS){assert.ok(onIsland(1,x,z));assert.ok(z>100&&z<115.3)}
})
