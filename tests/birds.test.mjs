import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SPECIES, FLOCKS, activity, grounded, flushes, callRate, pickPerch } from '../src/bird-mix.js'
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
