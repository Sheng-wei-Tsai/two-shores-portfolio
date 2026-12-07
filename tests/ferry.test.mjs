import test from 'node:test'
import assert from 'node:assert/strict'
import { ferryAt, CYCLE, BERTHS, PONTOONS, DWELL, SPIN, SAIL, inService } from '../src/ferry-mix.js'

const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))

test('runs 06:00 to 23:00', () => {
 assert.equal(inService(5.9),false);assert.equal(inService(6),true);assert.equal(inService(22.9),true);assert.equal(inService(23),false)
})

test('one cycle: dwell and spin at A, sail, dwell and spin at B, sail back', () => {
 assert.deepEqual([ferryAt(1).phase,ferryAt(1).at],['dwell',0])
 assert.equal(ferryAt(DWELL+1).phase,'spin')
 assert.equal(ferryAt(DWELL+SPIN+1).phase,'sail')
 const atB=ferryAt(DWELL+SPIN+SAIL+1);assert.deepEqual([atB.phase,atB.at,atB.x,atB.z],['dwell',1,...BERTHS[1]])
 assert.equal(ferryAt(CYCLE-1).phase,'sail')
 assert.ok(Math.abs(CYCLE-2*(DWELL+SPIN+SAIL))<1e-9)
})

test('no jumps: position and heading are continuous through the whole cycle', () => {
 let prev=ferryAt(0)
 for(let t=.05;t<=CYCLE+1e-9;t+=.05){
  const p=ferryAt(t)
  assert.ok(Math.hypot(p.x-prev.x,p.z-prev.z)<.15,`jump at ${t.toFixed(2)}`)
  assert.ok(Math.abs(wrap(p.h-prev.h))<.2,`turn at ${t.toFixed(2)}`)
  prev=p
 }
})

test('it stays in the channel, clear of the pontoons and the bridge', () => {
 for(let t=0;t<CYCLE;t+=.25){
  const p=ferryAt(t),fx=Math.cos(p.h),fz=-Math.sin(p.h)
  for(const [a,o] of [[2.8,1.05],[2.8,-1.05],[-2.8,1.05],[-2.8,-1.05]]){
   const x=p.x+fx*a-fz*o,z=p.z+fz*a+fx*o
   assert.ok(x>48.6&&x<57.2&&z>121.5,`hull corner out at ${t}`)
   for(const [x0,x1,z0,z1] of PONTOONS)assert.ok(!(x>x0+.05&&x<x1-.05&&z>z0&&z<z1),`hull on a pontoon at ${t}`)
  }
 }
})
