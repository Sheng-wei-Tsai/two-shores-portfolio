import test from 'node:test'
import assert from 'node:assert/strict'
import { inService, control, blockAhead, MELODY, noteHz, musicLevel, STOPS, ROUTE, STOP_TIME } from '../src/truck-mix.js'

const run=(s,secs,o,dt=.05)=>{let honks=0;for(let t=0;t<secs-1e-9;t+=dt)if(control(s,{dt,...o}))honks++;return honks}

test('runs 06:00 to 22:00 only', () => {
 assert.equal(inService(5.99),false)
 assert.equal(inService(6),true)
 assert.equal(inService(21.9),true)
 assert.equal(inService(22),false)
})

test('blocked: brakes to a stop, honks once, again after 20 s, sets off 1 s after the lane clears', () => {
 const s={mode:'drive',speed:4.2}
 assert.equal(run(s,2,{ahead:2}),1)
 assert.equal(s.speed,0)
 assert.equal(run(s,17,{ahead:2}),0)
 assert.equal(run(s,2,{ahead:2}),1) // 20 s blocked: honks again
 run(s,.9,{ahead:null})
 assert.equal(s.speed,0)
 run(s,.3,{ahead:null})
 assert.ok(s.speed>0)
})

test('something beyond 4 m does not stop it', () => {
 const s={mode:'drive',speed:4.2}
 assert.equal(run(s,1,{ahead:6}),0)
 assert.ok(s.speed>4)
})

test('eases into a stop and waits there 20 s', () => {
 const s={mode:'drive',speed:4.2}
 let d=12
 for(let i=0;i<400&&s.mode==='drive';i++){control(s,{dt:.05,stopIn:d});d-=s.speed*.05}
 assert.equal(s.mode,'stop')
 assert.ok(Math.abs(d)<.5)
 run(s,STOP_TIME-.5,{})
 assert.equal(s.mode,'stop')
 run(s,1,{stopIn:100})
 assert.equal(s.mode,'drive')
})

test('blockAhead sees the lane ahead only', () => {
 const truck={x:0,z:4.9,heading:0}
 assert.ok(Math.abs(blockAhead(truck,2.7+3,4.9)-3)<1e-9) // 3 m past the front bumper
 assert.equal(blockAhead(truck,6,8),null)   // beside, in the other lane's kerb
 assert.equal(blockAhead(truck,-5,4.9),null) // behind
 assert.equal(blockAhead(truck,9,4.9),null)  // too far to matter yet
})

test('Für Elise opens E5 D♯5 E5 and repeats the theme', () => {
 assert.deepEqual(MELODY.slice(0,3).map(n=>Math.round(noteHz(n[0]))),[659,622,659])
 assert.ok(MELODY.length>40)
 assert.equal(musicLevel(0),1)
 assert.equal(musicLevel(60),0)
 assert.ok(musicLevel(20)>musicLevel(40))
})

test('stops lie on the route lanes', () => {
 for(const [x,z] of STOPS)assert.ok(ROUTE.some(([rx,rz])=>Math.abs(rz-z)<.01&&Math.abs(rx-x)<40))
})
