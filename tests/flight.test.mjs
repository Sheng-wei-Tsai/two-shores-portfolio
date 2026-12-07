import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeFlight } from '../src/flight.js'

const world=JSON.parse(readFileSync(new URL('../src/world.json',import.meta.url)))
const [tw,au]=world.islands.map(i=>i.runway)
const deg=r=>r*180/Math.PI
const legs=[['TW→AU full',tw,au,true],['AU→TW full',au,tw,true],['TW→AU short',tw,au,false],['AU→TW short',au,tw,false]]

test('full flight is about 30 s, short flight at most 12 s',()=>{
 for(const [name,a,b,full] of legs){
  const {T}=makeFlight(a,b,{full})
  if(full)assert.ok(Math.abs(T-30)<=2,`${name}: ${T}`);else assert.ok(T<=12,`${name}: ${T}`)
 }
})

test('starts parked at the gate and ends parked at the far gate',()=>{
 for(const [name,a,b,full] of legs){
  const f=makeFlight(a,b,{full}),s=f.at(0),e=f.at(f.T)
  assert.equal(s.x,a.park,name);assert.equal(s.z,a.z,name);assert.equal(s.y,0,name);assert.ok(s.stairs,name)
  assert.ok(Math.abs(e.x-b.park)<1e-6,name);assert.equal(e.z,b.z,name);assert.equal(e.y,0,name)
  assert.ok(Math.abs(Math.cos(e.yaw)+1)<1e-6,`${name}: parks facing -x`)
 }
})

test('never below ground; gear down on the runway, up in the cruise',()=>{
 for(const [name,a,b,full] of legs){
  const f=makeFlight(a,b,{full})
  for(let t=0;t<=f.T;t+=1/60){
   const s=f.at(t)
   assert.ok(s.y>=-1e-9,`${name} y<0 at ${t}`)
   if(s.y===0)assert.equal(s.gear,1,`${name}: gear up on the ground at ${t.toFixed(2)} (${s.phase})`)
   if(s.phase==='cruise')assert.equal(s.gear,0,`${name}: gear down in cruise`)
  }
 }
})

test('lands main wheels first, then lowers the nose',()=>{
 for(const [name,a,b,full] of legs){
  const f=makeFlight(a,b,{full}),td=f.times.rollout
  const touch=f.at(td+1e-4);assert.ok(deg(touch.pitch)>=2&&deg(touch.pitch)<=6,`${name}: pitch at touchdown ${deg(touch.pitch)}`)
  const later=f.at(td+Math.min(1,f.phases.rollout*.8));assert.ok(Math.abs(deg(later.pitch))<.5,`${name}: nose down ${deg(later.pitch)}`)
 }
})

test('time-lapse shows only while above the clouds',()=>{
 for(const [name,a,b,full] of legs){
  const f=makeFlight(a,b,{full})
  assert.equal(f.at(f.times.cruise+f.phases.cruise/2).lapse,1,name)
  assert.equal(f.at(0).lapse,0,name);assert.equal(f.at(f.T).lapse,0,name)
  for(let t=0;t<=f.T;t+=1/30){const s=f.at(t);if(s.lapse>0)assert.ok(s.y>6,`${name}: overlay near the ground at ${t.toFixed(2)}`)}
 }
})

test('no jumps outside the cruise',()=>{
 for(const [name,a,b,full] of legs){
  const f=makeFlight(a,b,{full});let p=f.at(0)
  for(let t=1/60;t<=f.T;t+=1/60){
   const s=f.at(t)
   if(s.phase!=='cruise'&&p.phase!=='cruise')assert.ok(Math.hypot(s.x-p.x,s.z-p.z,s.y-p.y)<1.5,`${name}: jump at ${t.toFixed(2)} (${s.phase})`)
   p=s
  }
 }
})
