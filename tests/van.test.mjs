import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { ROUTE, STOPS, DEPOT, START, PAVED, GREENSLEEVES } from '../src/van-mix.js'
import { noteHz } from '../src/truck-mix.js'

const world=JSON.parse(readFileSync(new URL('../src/world.json',import.meta.url)))
const AU=world.islands[1]
const inRect=([x,z],[x0,x1,z0,z1],pad=0)=>x>=x0-pad&&x<=x1+pad&&z>=z0-pad&&z<=z1+pad

test('keeps left: east in the northern lane, west in the southern', () => {
 const east=ROUTE.filter(p=>p[1]===117.45),west=ROUTE.filter(p=>p[1]===119.65)
 assert.ok(east.length>=4&&west.length>=4)
 for(let i=1;i<east.length;i++)assert.ok(east[i][0]>east[i-1][0]&&east[i][1]===117.45)
 for(let i=1;i<west.length;i++)assert.ok(west[i][0]<west[i-1][0]&&west[i][1]===119.65)
})

test('both lanes fit the bridge deck with the van 1.9 m wide', () => {
 for(const z of [117.45,119.65])assert.ok(z-.95>=116.45&&z+.95<=120.65)
})

test('every route point is on the main road or in a turning bulb, and the bulbs are paved in world.json', () => {
 const main=[AU.roads[0],AU.roads[1],[48.6,77,115.3,121.1]] // east road, west road, the bridge and the street strip
 for(const p of ROUTE)assert.ok(main.some(r=>inRect(p,r))||PAVED.some(r=>inRect(p,r)),String(p))
 for(const r of PAVED)assert.ok(AU.paved.some(q=>q.every((v,i)=>Math.abs(v-r[i])<1e-9)),String(r))
})

test('stops, start and depot lie on the route', () => {
 for(const p of [...STOPS,START,DEPOT])assert.ok(ROUTE.some(([x,z])=>Math.abs(z-p[1])<.01&&Math.abs(x-p[0])<45),String(p))
})

test('Greensleeves opens A4 C5 D5 E5 F5 E5 and lasts about half a minute', () => {
 assert.deepEqual(GREENSLEEVES.slice(0,6).map(n=>Math.round(noteHz(n[0]))),[440,523,587,659,698,659])
 const len=GREENSLEEVES.reduce((s,[,l])=>s+l,0)
 assert.ok(len*.13>10&&len*.13<40)
})
