import projects from './projects.json'
import world from './world.json'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { createProps } from './props.js'
import { createEngineSound } from './engine-sound.js'
import { fx, patch, createGrass, createSurf } from './fx.js'
import { createPads } from './pads.js'
import boards from './boards.json'
import { createIntro, createGuide } from './guide.js'
import { createGround } from './ground.js'
import { createRider } from './rider-rig.js'
import { createSkyline } from './skyline.js'
import { createStrays } from './strays.js'
import { createBirds } from './birds.js'
import { createTruck } from './truck.js'
import { createVan } from './van.js'
import { createFerry } from './ferry.js'
import { createBats } from './bats.js'
import { createTruckSound } from './truck-sound.js'
import { musicLevel } from './truck-mix.js'
import { GREENSLEEVES, SIXTEENTH as VAN_SIXTEENTH } from './van-mix.js'
import { createRace } from './race.js'
import { createDelivery } from './delivery.js'
import { createIntro3d, clipWorld, viewSpan } from './intro3d.js'
import { makeFlight } from './flight.js'
import { createTimelapse } from './timelapse.js'
import { monthAt, seasonOf, sunShift, MID, createDirector, treeLook, TREES, PETALS, SEASON_NAMES, STATE_NAMES } from './season.js'
import { createWeather } from './weather.js'
import { createNatureSound } from './nature-sound.js'
import { coastDist, natureMix, jetMix, thunderDelay } from './sound-mix.js'
import { t as tr, onLang, setLang, lang } from './lang.js'
const el=id=>document.getElementById(id), scene=new T.Scene(), canvas=el('world')
const [OX,OZ]=world.australiaOffset,SPLIT=world.split,[TW,AU]=world.islands
// The street file is one long strip; its Brisbane half (x >= SPLIT) sits on the Australian island.
const place=(x,z=0)=>x>=SPLIT?[x+OX,z+OZ]:[x,z]
const islandAt=z=>z<68?0:1
// Quay walls along the Brisbane River get no surf (mirrors notch() in src/blender/islands.py).
const near=(a,b)=>Math.abs(a-b)<.01
const quay=(a,b)=>(near(a[0],b[0])&&(near(a[0],57.2)||near(a[0],48.6)))||(a[0]>57.3&&b[0]>57.3&&a[1]>108&&a[1]<122&&b[1]>108&&b[1]<122)||(near(a[0],76.95)&&near(b[0],76.95))
const sound=createEngineSound()
// Wind, rain, surf, insects, birds and the airliner: built once the first gesture has made the context.
let nature=null,heard=null,jetPhase=null,jetU=0
const shores=world.islands.flatMap(i=>[i.land,i.bank].filter(Boolean))
let startNow=()=>{}
const intro=createIntro({sound,onStart:()=>startNow()})

async function start(){
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.16
const camera=new T.OrthographicCamera(-12,12,7,-7,.1,220)
const hemi=new T.HemisphereLight(0xffe3b8,0x948386,1.8),sun=new T.DirectionalLight(0xffdda8,3.0)
scene.add(hemi,sun,sun.target)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:.1,far:60})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;sun.shadow.bias=-.00015
// The sea round both islands; it follows the camera so it never runs out.
const ocean=new T.Mesh(new T.PlaneGeometry(420,420),new T.MeshStandardMaterial({color:0x4f97a0,roughness:.22,metalness:.05}))
ocean.rotation.x=-Math.PI/2;ocean.position.y=-.2;ocean.receiveShadow=true;scene.add(ocean)
patch(ocean.material,{water:[0,0,.16]})
const loader=new GLTFLoader(),load=(f,on)=>loader.loadAsync(`./assets/${f}.glb`,on)
const ground=createGround(world)
// The bike and Henry come first, on their own: they drop into the empty void (src/intro3d.js)
// while the world downloads behind them.
const [{scene:bikeFile},{scene:rider}]=await Promise.all([load('bike'),load('rider-henry')])
const bike=bikeFile.getObjectByName('Wolf125')
bike.add(...rider.children);scene.add(bike)
const intro3d=createIntro3d({renderer,scene,camera,sun,bike,at:[world.start[0],ground.height(...world.start)+.03,world.start[1]]})
const files=['two-shores','dexing-east-road','islands'],loaded=new Map()
const progress=f=>e=>{loaded.set(f,[e.loaded,e.total||e.loaded*1.2]);let a=0,b=0;for(const [l,t] of loaded.values()){a+=l;b+=t};const k=loaded.size<files.length?a/b*loaded.size/files.length:a/b;intro3d.progress(k);intro.progress(k)}
const [{scene:model},{scene:dexing},{scene:islandFile}]=await Promise.all(files.map(f=>load(f,progress(f))))
// The Dexing East Road block (src/blender/dexing.py) and the islands (src/blender/islands.py) reuse the
// street's materials by name, so everything batches into the same draw calls.
const mats=new Map()
for(const root of [model,dexing,islandFile])root.traverse(o=>{
 if(!o.isMesh)return
 const name=o.material.name
 if(mats.has(name))o.material=mats.get(name);else mats.set(name,o.material)
 if(name==='Dexing road paint')Object.assign(o.material,{transparent:false,alphaTest:.5})
})
// Leaves and rice sway; the river, paddies and lagoon ripple.
const WIND={'Palm leaf':[.13,1.5,4],'Banana leaf':[.1,.8,2],'Banyan leaf':[.1,1.4,3],'Gum leaf':[.1,1.5,3],'Jacaranda bloom':[.1,1.5,3],'Jacaranda crown':[.1,1.5,3],
 'Kapok leaf':[.08,3,3],'Kapok bloom':[.06,3,3],'Cherry leaf':[.1,1.2,2],'Cherry bloom':[.1,1.2,2],'Flame leaf':[.1,2,2],'Flame bloom':[.1,2,2],'Poinciana leaf':[.1,2,2],'Poinciana bloom':[.1,2,2],
 'Tung leaf':[.1,1.5,3],'Tung bloom':[.1,1.5,3],'Sweetgum leaf':[.1,1.5,3],'Frangipani leaf':[.08,1.5,2],'Frangipani bloom':[.08,1.5,2],'Bottlebrush leaf':[.12,1,2],'Bottlebrush bloom':[.12,1,2],'Wattle leaf':[.1,1,2],'Wattle bloom':[.1,1,2],
 'Shrub leaf':[.05,.6,1],'Azalea bloom':[.05,.6,1],'Golden rain leaf':[.1,1.4,3],'Golden rain bloom':[.1,1.4,3],'Golden rain capsule':[.1,1.4,3],'Rice shoots':[.04,0,.25]}
const WATER={'Brisbane River glaze':[0,.45,.14],'Paddy water':[0,0,.05],'Lagoon water':[0,0,.1]}
for(const [name,m] of mats)patch(m,{wind:WIND[name]??null,water:WATER[name]??null})
// The market's motorbike shop is 坤鴻機車 now: drop the old lettering for the islands file's.
const old=[];model.traverse(o=>{if(/^Hand-lettered.?trade.?sign.?0*02$|^Gable.?lettering/i.test(o.name))old.push(o)});old.forEach(o=>o.removeFromParent())
// The street file still holds its own copy of the bike; the ride uses assets/bike.glb.
model.getObjectByName('Wolf125')?.removeFromParent()
const riderRoot=bike.children.find(o=>o.name.startsWith('Rider'))
const islandRoot=islandFile.getObjectByName('Islands'),extras=islandRoot.userData
const regions=[islandRoot.getObjectByName('Taiwan'),islandRoot.getObjectByName('Australia')]
const plane=islandRoot.getObjectByName('Airliner'),stairs=plane.getObjectByName('Airliner_stairs'),gear=plane.getObjectByName('Airliner_gear'),clouds=islandRoot.getObjectByName('Clouds')
const boats=islandRoot.getObjectByName('Boats'),letters=[...(islandRoot.getObjectByName('Name_letters')?.children??[])]
model.add(...dexing.children)
{
 const box=new T.Box3(),c=new T.Vector3()
 for(const o of [...model.children]){
  if(o===bike||o.getObjectById(bike.id))continue
  box.setFromObject(o);if(box.isEmpty())continue;box.getCenter(c)
  const [x,z]=place(c.x,c.z);o.position.x+=x-c.x;o.position.z+=z-c.z
  regions[islandAt(z)].attach(o)
 }
}
model.add(...regions)
const glows=new Set()
// Batch objects with the same material into one mesh per region; moving things are batched alone.
function batch(root,skip){
 root.updateWorldMatrix(true,true)
 const local=root.matrixWorld.clone().invert(),batches=new Map(),old=[]
 root.traverse(o=>{
  if(!o.isMesh)return
  for(let p=o.parent;p;p=p.parent)if(p===skip||skip?.includes?.(p))return
  const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
  g.applyMatrix4(new T.Matrix4().multiplyMatrices(local,o.matrixWorld))
  for(const key of Object.keys(g.attributes))if(!['position','normal','uv'].includes(key))g.deleteAttribute(key)
  if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
  const m=o.material;if(!batches.has(m))batches.set(m,[])
  batches.get(m).push(g);old.push(o)
  if(m.name.startsWith('Lamp'))glows.add(m)
 })
 old.forEach(o=>o.removeFromParent())
 for(const [m,items] of batches){
  const mesh=new T.Mesh(mergeGeometries(items),m);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);items.forEach(g=>g.dispose())
 }
}
// Brisbane's wheelie bins out on the kerb of the Queenslanders' street, in pairs: rubbish and recycling.
const BINS=[[32,124,'red'],[32.7,124,'yellow'],[39.8,121.85,'red'],[40.5,121.85,'yellow'],[46.9,121.85,'red'],[47.6,121.85,'yellow']]
const street=createProps(scene,model,place,letters,BINS) // lifts the stools, parked bikes and letters out before batching
for(const region of regions)batch(region,null)
const wheels=[-.74,.78].map(x=>{
 const pivot=new T.Group();pivot.position.set(x,.355,0);bike.add(pivot)
 const parts=bike.children.filter(o=>o.isMesh && /^(Road.tyre|Polished.rim|Drum.hub|Cross-laced.spoke)/i.test(o.name) && ((o.position.x>0)===(x>0)))
 for(const part of parts)pivot.attach(part)
 bike.remove(pivot);return pivot
})
// The front end turns as one piece about the raked steering head: fork, bars, grips, lamp, mirrors,
// front indicators, mudguard and the front wheel.
const STEER_AXIS=new T.Vector3(-.17,.38,0).normalize()
const bars=new T.Group();bars.position.set(.5,1,0);bike.add(bars);bike.updateWorldMatrix(true,true)
{
 const box=new T.Box3(),c=new T.Vector3()
 for(const o of [...bike.children]){
  if(!o.isMesh)continue
  const front=/^(Fork|Gaiter|Grip|Handlebar|Headlight|Fluted|Round.headlamp|Gauge|Speedometer|Chrome.mirror|Mirror.stalk)/i.test(o.name)
   ||/^(Amber.indicator|Indicator.stalk|Rolled.chrome.mudguard)/i.test(o.name)&&bike.worldToLocal(box.setFromObject(o).getCenter(c)).x>.3
  if(front)bars.attach(o)
 }
}
batch(bike,[riderRoot,bars]) // Henry and the front end stay apart so they can move
batch(bars,null)
for(const wheel of wheels){bike.add(wheel);batch(wheel,null)}
bars.attach(wheels[1])
batch(plane,[stairs,gear]);batch(stairs,null);if(gear)batch(gear,null);batch(clouds,null)
// Gear: 1 down, 0 folded up into the belly. (A cached older islands.glb has no gear node.)
const setGear=k=>{if(!gear)return;gear.visible=k>.01;gear.scale.y=Math.max(k,.01);gear.position.y=1.15*(1-k)}
clouds.traverse(o=>{if(o.isMesh)o.castShadow=false})
scene.add(model,plane,clouds);clouds.visible=false
plane.rotation.order='YZX' // heading, then pitch, then bank
bike.rotation.order='YXZ' // heading, then lean about the bike's own axis, then pitch
// Fishing boats rock at their moorings.
const boatList=boats?boats.children.map((b,i)=>{b.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return {b,i,y:b.position.y}}):[]
if(boats)scene.add(boats)
// Grass tufts and surf.
const colliders=JSON.parse(extras.colliders)
const grassColour=n=>(mats.get(n)?.color??new T.Color(.4,.5,.25)).clone().multiplyScalar(1.15)
const grass=createGrass(world,colliders,[grassColour('Island grass • Taiwan'),grassColour('Island grass • Australia')]);scene.add(grass)
const surf=createSurf(world,quay);scene.add(surf)
// The lighthouse sweeps two beams round after dark.
const beam=new T.Group()
if(extras.lighthouse){
 const [lx,ly,lz]=JSON.parse(extras.lighthouse);beam.position.set(lx,ly,lz)
 const cone=new T.ConeGeometry(2.4,18,20,1,true).translate(0,-9,0).rotateZ(Math.PI/2)
 const glow=new T.MeshBasicMaterial({color:0xffe6b0,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
 for(const a of [0,Math.PI]){const m=new T.Mesh(cone,glow);m.rotation.y=a;m.rotation.z=-.06;beam.add(m)}
 beam.userData.glow=glow;beam.visible=false;scene.add(beam)
}
// Project squares: stop in one and its board plays; Enter, E, the button or a tap opens GitHub.
const pads=createPads(scene,world.pads,{boards,base:new URL('./assets/',location.href),still:matchMedia('(prefers-reduced-motion: reduce)').matches,tr,lang:()=>lang,bike:()=>bike.position,world,projects})
// Exhaust puffs: one instanced draw call, scaled to zero when unused.
const PUFFS=24,puffs=new T.InstancedMesh(new T.IcosahedronGeometry(.07,1),new T.MeshStandardMaterial({color:0xf6f1e8,roughness:1,transparent:true,opacity:.45,depthWrite:false}),PUFFS)
puffs.frustumCulled=false;scene.add(puffs)
const puffLife=new Float32Array(PUFFS).fill(1),puffAt=Array.from({length:PUFFS},()=>new T.Vector3()),exhaust=new T.Vector3(-1,.36,.2)
const puffM=new T.Matrix4(),puffQ=new T.Quaternion(),puffS=new T.Vector3()
let puffNext=0,puffClock=0
function stepPuffs(dt,emit){
 puffClock-=dt
 if(emit&&puffClock<=0){puffClock=emit;const i=puffNext++%PUFFS;puffLife[i]=0;bike.localToWorld(puffAt[i].copy(exhaust))}
 let alive=false
 for(let i=0;i<PUFFS;i++){
  const l=puffLife[i]=Math.min(1,puffLife[i]+dt*1.7)
  if(l<1){alive=true;puffAt[i].y+=dt*.4}
  puffS.setScalar(l<1?Math.sin(Math.PI*l)*(.6+l*1.6):0);puffs.setMatrixAt(i,puffM.compose(puffAt[i],puffQ,puffS))
 }
 puffs.instanceMatrix.needsUpdate=true;return alive
}
stepPuffs(0,0)

// ---------- lights: shop bulbs glow all evening, street lamps switch on at dusk ----------
const sources=[-39.5,-29.5,-14.2,-5.4,-.25,5.05,-2.9,22,31].map(x=>{const [wx,wz]=place(x,x===-2.9?.85:x<-20?-1.4:-.42);return {at:new T.Vector3(wx,2.14,wz),kind:'shop'}})
for(const [x,y,z,kind] of JSON.parse(extras.lamps))sources.push({at:new T.Vector3(x,y,z),kind})
const LIGHT={shop:0xff9b48,tungsten:0xffa45a,led:0xe2ecff}
// A small fixed pool of lights follows the camera (a constant count keeps shaders from recompiling):
// point lights for the shop bulbs, downward spotlights for the street lamps' pools on the road.
const bulbPool=Array.from({length:4},()=>{const light=new T.PointLight(0xff9b48,0,6,2);scene.add(light);return {light,source:null}})
const lampPool=Array.from({length:6},()=>{
 const light=new T.SpotLight(0xffa45a,0,10,1.05,.75,1.6);scene.add(light,light.target);return {light,source:null}
})
const streetlamps=['Streetlamp glow','Streetlamp LED'].map(n=>mats.get(n)).filter(Boolean)
const river=mats.get('Brisbane River glaze') // tinted like the sea so the river runs into it
let lampLevel=0,lampOn=false,lampClock=1,shopLevel=0,pooledAt=new T.Vector3(1e9,0,0)
function assignPool(at){
 pooledAt.copy(at)
 const byDistance=list=>list.sort((a,b)=>a.at.distanceToSquared(at)-b.at.distanceToSquared(at))
 const bulbs=byDistance(sources.filter(s=>s.kind==='shop')),lamps=byDistance(sources.filter(s=>s.kind!=='shop'))
 bulbPool.forEach((p,i)=>{p.source=bulbs[i];p.light.position.copy(p.source.at)})
 lampPool.forEach((p,i)=>{
  p.source=lamps[i];p.light.color.setHex(LIGHT[p.source.kind]);p.light.position.copy(p.source.at)
  p.light.target.position.set(p.source.at.x,0,p.source.at.z);p.light.target.updateMatrixWorld()
 })
 applyLights()
}
function applyLights(){
 streetlamps.forEach(m=>m.emissiveIntensity=lampLevel*4)
 for(const p of bulbPool)p.light.intensity=shopLevel
 for(const p of lampPool)p.light.intensity=lampLevel*140
 pads.night(lampLevel);beam.visible=lampLevel>.02;if(beam.userData.glow)beam.userData.glow.opacity=lampLevel*.16
}
// A tube lamp warming up: a couple of stutters, then full brightness.
function stepLamps(dt){
 if(lampClock>=1)return false
 lampClock=Math.min(1,lampClock+dt/(lampOn?.9:.35))
 const c=lampClock
 lampLevel=lampOn?(c<.18?c*2:c<.3?.08:c<.45?.7:c<.55?.25:Math.min(1,.4+c*.6)):1-c
 applyLights();return true
}

// ---------- the light follows the time in Taipei: sky, sun, hemisphere, glow, sea, darkness ----------
const NIGHT=['#373e54','#a4b9ee','#a5c2e9','#615b73',1.1,1.22,3.7,'#132538',1]
const DAWN=['#b6a3a9','#ffb98f','#e8cfe0','#85808f',2.4,1.45,1.4,'#41778f',.55]
const DAY=['#c0c0b2','#fff0d6','#e9ece2','#958f86',3.4,1.22,.3,'#4f9aa6',0]
const GOLD=['#c3b4a0','#ffdaac','#fbe8ce','#a2958d',3.6,1.64,.45,'#4f97a0',.08]
const DUSK=['#9d929b','#ff9c62','#e6c8e4','#787586',2.7,1.55,1.6,'#3c6f86',.55]
// Summer mornings come earlier and evenings later; winter the other way (sunShift in src/season.js).
const keysFor=d=>[[0,NIGHT],[315+d,NIGHT],[375+d,DAWN],[450+d,DAY],[960-d,DAY],[1050-d,GOLD],[1110-d,DUSK],[1170-d,NIGHT],[1440,NIGHT]]
const taipei=()=>{const [h,m]=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Taipei',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':').map(Number);return h*60+m}
const caption=document.querySelector('.caption'),sunOffset=new T.Vector3(),moon=new T.Vector3(7,13,9)
// The world clock: real Taipei time plus what flights have added, in the zone of the island the bike is
// on (0 Taipei UTC+8, 1 Brisbane UTC+10).
let minutes=taipei(),live=true,offset=0,zone=0,swoopSaid=false // swoopSaid: the spring-magpie caption, once a visit
// Season and weather. ?month=1..12 and ?weather=<state> pin them for checking.
const query=new URLSearchParams(location.search),pinMonth=query.has('month')?((+query.get('month')-1)%12+12)%12:null
let forcedSeason=null,wx={cover:0,rain:0,wind:.2,fog:0,flash:0,petals:0,state:'clear'},litWx=wx
const month=i=>forcedSeason!==null?MID[i][forcedSeason]:pinMonth??monthAt(Date.now(),offset,i),season=()=>seasonOf(month(zone),zone)
const director=createDirector();if(query.has('weather'))director.force(query.get('weather'))
const weather=createWeather(scene)
const wrap=m=>((Math.round(m)%1440)+1440)%1440,local=()=>wrap(taipei()+offset+zone*120)
const PLACES=[['Taipei','台北'],['Brisbane','布里斯本']]
let boardFit=1,tilt=0,elev=Math.atan2(16,19),ghost=false,dirty=true,zoom=1,bearing=.40,look=Math.atan2(16,19),focus=new T.Vector3(0,1.2,-.16),heading=.12,speed=0,nearBy=null,last=0,raf=0,lastRender=0
let steer=0,lean=0,leanVel=0,susp=0,suspVel=0,lastGh=0,steepAt=-1e9,pitch=0,pitchVel=0,skidGap=0,henryOut={drive:1,lean:0,rpm:.08,brake:0},shake=0,speedZoom=0,flightZoom=0,view={w:1,h:1},flight=null,planeAt=0,started=false
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
let motion=!reduceMotion&&localStorage.getItem('ride-motion')!=='off',quality=localStorage.getItem('ride-quality')??'high'
const clock=m=>String(Math.floor(m/60)%24).padStart(2,'0')+'∶'+String(m%60).padStart(2,'0')
function lighting(){
 applyTrees()
 const d=sunShift(season()),KEYS=keysFor(d),m=minutes,k=KEYS.findIndex(([t])=>t>m)-1,[ta,a]=KEYS[Math.max(0,k)],[tb,b]=KEYS[Math.max(1,k+1)],f=T.MathUtils.clamp((m-ta)/Math.max(tb-ta,1),0,1)
 const col=i=>new T.Color(a[i]).lerp(new T.Color(b[i]),f),val=i=>T.MathUtils.lerp(a[i],b[i],f),dark=val(8)
 caption.style.color=dark>.5?'#fff1dc':'#242b27';caption.style.textShadow='none'
 // Weather: cloud cover dims the sun and greys the sky and the light; lightning lifts them for a moment.
 const w=wx,grey=c=>{const l=c.r*.3+c.g*.59+c.b*.11;return c.lerp(new T.Color(l,l,l),.6*w.cover)}
 scene.background=grey(col(0)).lerp(new T.Color(1,1,1),.45*w.flash);ocean.material.color.copy(grey(col(7)));river?.color.copy(col(7));sun.color.copy(col(1));hemi.color.copy(grey(col(2)));hemi.groundColor.copy(col(3))
 weather.fog(w.fog,scene.background)
 const sa=(m-360)/720*Math.PI // 0 at 06:00, π at 18:00
 sunOffset.set(-Math.cos(sa)*12-4,4+Math.max(0,Math.sin(sa))*6.5,8.5).lerp(moon,T.MathUtils.smoothstep(dark,.4,.9))
 sun.intensity=val(4)*(1-.8*w.cover);hemi.intensity=val(5)*(1-.15*w.cover)+3*w.flash;litWx={...w}
 glows.forEach(g=>g.emissiveIntensity=val(6));shopLevel=1+13*dark*dark
 surf.material.uniforms.uColor.value.setScalar(1-.72*dark)
 const on=m>=1080-d||m<360+d // street lamps from dusk to dawn (18:00 to 06:00 at the equinox)
 if(on!==lampOn){lampOn=on;lampClock=reduceMotion?.999:0}
 applyLights();fx.uGust.value=.6+1.6*w.wind;seasonLabel()
 el('time').value=m;el('clock').textContent=clock(m);const now=live&&offset===0;el('live').setAttribute('aria-pressed',String(now));el('live').textContent=now?'● Live':'Live';el('livedot').classList.toggle('on',now);tzLabel();dirty=true
}
// The trees' year: colours and bare branches by month, Taiwan's trees by Taiwan's month and Brisbane's by
// Brisbane's (src/season.js). Applied only when a month changes.
let treeKey=''
function applyTrees(){
 const k=month(0)+','+month(1);if(k===treeKey)return;treeKey=k
 for(const [name,t] of Object.entries(TREES)){
  const m=mats.get(name);if(!m)continue
  m.userData.base??=m.color.clone();const l=treeLook(name,month(t.island))
  m.visible=l.visible;m.color.copy(l.color?new T.Color(l.color):m.userData.base)
 }
}
function seasonLabel(){
 const [en,zh]=SEASON_NAMES[season()],[pe,pz]=PLACES[zone],[we,wz]=STATE_NAMES[wx.state]??STATE_NAMES.clear
 el('wx').textContent=tr(`${pe} · ${en} · ${we}`,`${pz} · ${zh} · ${wz}`)
 const on=forcedSeason===null?'auto':String(forcedSeason)
 for(const b of document.querySelectorAll('[data-season]'))b.setAttribute('aria-pressed',String(b.dataset.season===on))
}
for(const b of document.querySelectorAll('[data-season]'))b.onclick=()=>{forcedSeason=b.dataset.season==='auto'?null:+b.dataset.season;lighting()}
onLang(seasonLabel)
function tzLabel(){const [en,zh]=PLACES[zone];document.querySelector('.tz').textContent=tr(en,zh);el('time').setAttribute('aria-label',tr('Time of day in '+en,zh+'時間'))}
onLang(tzLabel)
// A move to the other island turns the clock by the two hours between them.
function setZone(i){if(i!==zone)swoopSaid=false;if(!live)minutes=wrap(minutes+(i-zone)*120);zone=i;if(live)minutes=local();lighting()}
setInterval(()=>{if(live&&!flight&&local()!==minutes){minutes=local();lighting()}},15000)
el('time').oninput=e=>{live=false;minutes=+e.target.value;lighting()}
const goLive=()=>{live=true;offset=0;minutes=local();lighting()}
el('live').onclick=goLive
// The Taipei clock sits top right; clicking it opens the hour slider underneath.
const dial=el('dial'),clockBtn=el('clockbtn')
const showDial=on=>{dial.hidden=!on;clockBtn.setAttribute('aria-expanded',String(on))}
clockBtn.onclick=()=>showDial(dial.hidden)
document.addEventListener('pointerdown',e=>{if(!dial.hidden&&!e.target.closest('.clockwrap'))showDial(false)})
el('time').addEventListener('change',()=>canvas.focus()) // arrows go back to the bike after a drag
for(const b of document.querySelectorAll('[data-setlang]'))b.onclick=()=>{setLang(b.dataset.setlang);canvas.focus()}
onLang(()=>{for(const b of document.querySelectorAll('[data-setlang]'))b.setAttribute('aria-pressed',String(b.dataset.setlang===lang))})
function frame(){
 const {w,h}=view,span=viewSpan(w,h)/zoom*(1+speedZoom+flightZoom)*boardFit
 camera.top=span/2;camera.bottom=-span/2;camera.left=-span*w/(2*h);camera.right=-camera.left;camera.updateProjectionMatrix();dirty=true
}
function resize(){
 const {width:w,height:h}=canvas.getBoundingClientRect();renderer.setPixelRatio(Math.min(devicePixelRatio,quality==='high'?1.65:1));renderer.setSize(w,h,false)
 view={w,h};frame()
}
function applyQuality(){sun.castShadow=quality==='high';grass.visible=quality==='high';resize()}
const zoomLabel=()=>el('zoom').textContent=zoom<1.2?tr('Zoom in +','放大 +'):tr('Wide view −','廣角 −')
el('zoom').onclick=()=>{zoom=zoom<1.2?1.5:1;zoomLabel();frame();canvas.focus()}
// Mouse wheel or trackpad pinch: zoom smoothly between a wide look (0.55) and close up (2.6).
canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=T.MathUtils.clamp(zoom*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),.55,2.6);zoomLabel();frame()},{passive:false})
let drag=null
// Drag to orbit: sideways turns the camera all the way round the rider, up and down tilts it
// between a low look along the street and straight down.
canvas.onpointerdown=e=>{sound.start();drag=[e.clientX,e.clientY,bearing,look];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){bearing=drag[2]-(e.clientX-drag[0])*.006;look=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.005,.32,1.4);dirty=true}}
canvas.onlostpointercapture=()=>drag=null
// A tap or click on a project board (not a drag) opens the project.
const ray=new T.Raycaster();let press=null
canvas.addEventListener('pointerdown',e=>press=[e.clientX,e.clientY])
canvas.addEventListener('pointerup',e=>{
 if(!press||flight||Math.hypot(e.clientX-press[0],e.clientY-press[1])>6)return
 const r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera)
 const p=pads.hit(ray);if(p)openPad(p)
})
let keys=new Set(),touch=new Map()
const key=e=>({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'}[e.key.toLowerCase()]??e.key.toLowerCase())

// ---------- the airliner: parked at one island's gate, flies the bike to the other ----------
const plan=JSON.parse(extras.airliner)
const gateLocal=[plan.door[0],plan.door[1]-.8] // a step clear of the stairs
function park(i){
 const r=world.islands[i].runway;planeAt=i
 plane.position.set(r.park,0,r.z);plane.rotation.set(0,Math.PI,0);stairs.visible=true
}
// Parked facing -x: local (x, z) lands at (park - x, z0 - z).
const parkedAt=(i,[x,z])=>{const r=world.islands[i].runway;return [r.park-x,r.z-z]}
const parked=p=>parkedAt(planeAt,p)
function planeRects(){
 if(flight)return []
 return plan.rects.map(([x0,x1,z0,z1])=>{const [a,c]=parked([x1,z1]),[b,d]=parked([x0,z0]);return [a,b,c,d]})
}

// ---------- where the bike may go ----------
const henry=createRider({bike,root:riderRoot,batch,levers:mats.get('Satin nickel'),ground,bars});riderRoot.removeFromParent()
// The tail lamp brightens when either brake is on.
const ghostMaterial=new T.MeshBasicMaterial({color:0xffc98c,transparent:true,opacity:.55,depthFunc:T.GreaterDepth,depthWrite:false})
const brakeLamp=new T.Mesh(new T.BoxGeometry(.075,.1,.16),new T.MeshStandardMaterial({color:0x5a0d08,emissive:0xff2a12,emissiveIntensity:.15,roughness:.4}))
brakeLamp.position.set(-.905,.83,0);bike.add(brakeLamp)
// Hard braking leaves rubber on the road behind the rear tyre.
const SKIDS=160,skids=new T.InstancedMesh(new T.PlaneGeometry(.34,.085).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x1c1916,transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),SKIDS)
skids.instanceMatrix.setUsage(T.DynamicDrawUsage);skids.frustumCulled=false;scene.add(skids)
{const m=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<SKIDS;i++)skids.setMatrixAt(i,m)}
let skidNext=0
const skidM=new T.Matrix4(),skidQ=new T.Quaternion(),skidP=new T.Vector3(),skidS=new T.Vector3(1,1,1),UPY=new T.Vector3(0,1,0)
function skidMark(){
 bike.localToWorld(skidP.set(-.74,0,0));skidP.y=ground.height(skidP.x,skidP.z)+.012
 skidQ.setFromAxisAngle(UPY,heading);skids.setMatrixAt(skidNext++%SKIDS,skidM.compose(skidP,skidQ,skidS));skids.instanceMatrix.needsUpdate=true
}
const blocks=[...TW.blocks,...AU.blocks,...colliders.rects,...pads.list.map(p=>p.rect)],circles=colliders.circles
const R=.45
function free(x,z){
 if(!ground.rideable(x,z))return false
 for(const r of blocks)if(x>r[0]-R&&x<r[1]+R&&z>r[2]-R&&z<r[3]+R)return false
 for(const r of planeRects())if(x>r[0]-R&&x<r[1]+R&&z>r[2]-R&&z<r[3]+R)return false
 for(const [cx,cz,cr] of circles){const dx=x-cx,dz=z-cz;if(dx*dx+dz*dz<(cr+R)*(cr+R))return false}
 return true
}
const narrow=()=>canvas.clientWidth<650
// At the start the camera looks a little west of the bike, so the HENRY TSAI letters beside it are in frame too.
const startView=(x,z)=>Math.hypot(x-world.start[0],z-world.start[1])<1.5?-4:0
function moveTo(x,z,h=0){
 keys.clear();touch.clear();bike.position.set(x,ground.height(x,z)+.03,z);heading=h;speed=0;steer=lean=leanVel=susp=suspVel=pitch=pitchVel=0;lastGh=ground.height(x,z);focus.x=x+startView(x,z);focus.z=z-(narrow()?1.6:2);dirty=true
 if(planeAt!==islandAt(z))park(islandAt(z)) // the airliner waits wherever the ride starts
 if(zone!==islandAt(z))setZone(islandAt(z))
}
function reset(){race?.cancel();delivery?.cancel();if(flight)land();moveTo(...world.start);bearing=.4;look=Math.atan2(16,19);street.reset()}
function travel(x,z,h=0){race?.cancel();delivery?.cancel(tr('Shift ended','已收工'));if(flight)land();moveTo(x,z,h);canvas.focus()}
const soundButton=el('sound')
const soundLabel=()=>{soundButton.textContent=sound.muted?tr('Sound off','靜音'):tr('Sound on','聲音 開');soundButton.setAttribute('aria-pressed',String(!sound.muted))}
const toggleSound=()=>{sound.toggle();soundLabel()}
soundButton.onclick=()=>{toggleSound();canvas.focus()}
onLang(()=>{soundLabel();zoomLabel();nearBy=null;pads.relabel()})
street.onHit(v=>{sound.thump(v);delivery.knock(v);if(!reduceMotion)shake=Math.min(.5,shake+v*.1);speed*=.95})
el('reset').onclick=()=>{reset();canvas.focus()}
const stops=projects.filter(project=>project.stop).map(project=>{
 const [x,z]=place(project.x,0)
 return {x,z,name:project.stop,title:project.title,text:project.summary,link:'index.html#'+project.id,label:tr('Project details','作品介紹')}
})
const toast=el('toast');let toastTimer=0
let yieldAt=-1e9
function yieldNote(){const t=performance.now();if(t-yieldAt>5000){yieldAt=t;say(tr('🐾 Stopping for the strays','🐾 有貓狗，自動煞車'),2000)}}
function warnSteep(){const t=performance.now();if(t-steepAt>3500){steepAt=t;say(tr('⛰ Too steep to ride up here','⛰ 太陡了，騎不上去'),2400)}}
function say(text,ms=2600){toast.textContent=text;toast.classList.remove('gone');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.add('gone'),ms)}
// Open a project in a new tab; a popup blocker leaves the button on screen to open it with a click.
function openPad(p){
 const w=window.open(p.url,'_blank')
 if(w){w.opener=null;say(tr('↗ '+p.title+' opened in a new tab','↗ 已在新分頁打開 '+p.title))}else say(tr('Press Enter or tap the button to open '+p.title,'按 Enter 或點按鈕打開 '+p.title),4000)
}
const dialog=el('note')
function visit(){
 if(!nearBy||flight)return
 if(nearBy.gate)return board()
 if(nearBy.pad)return openPad(nearBy.pad)
 speed=0;keys.clear();touch.clear();el('shop').textContent=nearBy.name;el('title').textContent=nearBy.title;el('story').textContent=nearBy.text;el('link').hidden=!nearBy.link;if(nearBy.link){el('link').href=nearBy.link;el('link').textContent=nearBy.label+' ↗'}dialog.showModal()
}
el('visit').onclick=visit;el('close').onclick=()=>dialog.close()
const skip=el('skip');skip.onclick=()=>{if(flight)land();canvas.focus()}

// ---------- the guide ----------
const gateOf=i=>{const [x,z]=parkedAt(i,gateLocal);return [x,z,0]}
const markers=[
 {icon:'★',zh:'起點',en:'Start · HENRY TSAI',at:[...world.start,0]},
 {icon:'🏁',zh:'環台賽車',en:'Round-Taiwan race',at:[-26,6.4,Math.PI/2]},
 {icon:'⚓',zh:'漁港燈塔',en:'Harbour and lighthouse',at:[-112,-6,Math.PI]},
 {icon:'🏮',zh:'廟口夜市',en:'Night market',at:[-94,13.7,Math.PI]},
 {icon:'▦',zh:'作品廣場',en:'Project plaza',at:[-64,8,Math.PI]},
 {icon:'🛵',zh:'坤鴻機車',en:'Motorbike shop',at:[3.5,2.65,0]},
 {icon:'✈',zh:'台灣機場',en:'Taiwan airport',at:gateOf(0)},
 {icon:'✈',zh:'布里斯本機場',en:'Brisbane airport',at:gateOf(1)},
 {icon:'🌉',zh:'布里斯本河',en:'Brisbane River',at:[...place(22,2.65),0]},
 {icon:'▦',zh:'布里斯本作品',en:'Brisbane projects',at:[121.5,124.5,0]},
 {icon:'🎡',zh:'摩天輪',en:'Big wheel',at:[98,117.5,0]},
 {icon:'🌴',zh:'潟湖',en:'Lagoon',at:[126,137.5,0]},
 {icon:'🏖',zh:'海灘',en:'Beach',at:[104,190,0]}
]
const guide=createGuide({world,pads:world.pads,stops,markers,travel,
 player:()=>flight?{x:plane.position.x,z:plane.position.z,heading:flight.yaw}:{x:bike.position.x,z:bike.position.z,heading},
 options:{
  sound:{label:()=>sound.muted?tr('Off','關'):tr('On','開'),run:toggleSound},
  quality:{label:()=>quality==='high'?tr('High','高'):tr('Low','低'),run:()=>{quality=quality==='high'?'low':'high';localStorage.setItem('ride-quality',quality);applyQuality()}},
  live:{label:()=>live&&offset===0?tr(PLACES[zone][0]+' time ● Live',PLACES[zone][1]+'時間 ● Live'):tr('Manual · back to Live','手動 · 回到 Live'),run:goLive},
  motion:{label:()=>motion?tr('Wind and water on','風和水 開'):tr('Still','靜止'),run:()=>{motion=!motion;localStorage.setItem('ride-motion',motion?'on':'off');dirty=true}},
  respawn:{run:()=>travel(...world.start)},
  reset:{run:reset}
 }})
el('guidebtn').onclick=()=>guide.toggle('home');el('mapbtn').onclick=()=>guide.toggle('map')

const hint=el('drivehint')
window.onkeydown=e=>{
 if(!started||dialog.open||e.ctrlKey||e.metaKey||e.altKey)return
 const k=key(e)
 // Arrows always ride, even when a button or the hour slider kept focus after a click.
 if(e.key.startsWith('Arrow')&&!guide.isOpen){e.preventDefault();if(e.target!==canvas)canvas.focus()}
 if(guide.isOpen){if(k==='escape'){e.preventDefault();guide.close()}else if(k==='m')guide.toggle('map');else if(k==='h'||k==='?')guide.toggle('home');return}
 if(k==='m'){guide.open('map');clear();return}
 if(k==='h'||k==='?'){guide.open('home');clear();return}
 if(k==='l'){toggleSound();return}
 if(flight){if(k==='escape'||k==='e')land();return}
 if(race.key(k)||delivery.key(k)){e.preventDefault();return}
 if(['w','a','s','d','shift'].includes(k)){if(k!=='shift')e.preventDefault();keys.add(k);sound.start();hint.classList.add('gone')}if((k==='e'||(e.key==='Enter'&&!e.target.closest?.('button,a,input,select,textarea')))&&!e.repeat)visit();if(k==='r')reset()
}
window.onkeyup=e=>keys.delete(key(e))
for(const b of document.querySelectorAll('[data-drive]')){
 b.onpointerdown=e=>{e.preventDefault();sound.start();b.setPointerCapture(e.pointerId);touch.set(e.pointerId,b.dataset.drive)}
 b.onlostpointercapture=e=>touch.delete(e.pointerId)
}
function clear(){keys.clear();touch.clear();speed=0;last=0}
window.addEventListener('blur',clear)

// ---------- the flight: board, take off west, cross the sea, land heading east, turn round at the gate ----------
// The timeline is src/flight.js; the cruise is drawn as a time-lapse (src/timelapse.js). The first flight
// ever plays in full (about 31 s), later ones short (about 12 s); Skip, Esc or E lands at once.
const lapse=createTimelapse(renderer,canvas.parentElement,tr);let lapseOn=false
const FLIGHT=530 // TPE → BNE, 8 h 50 min
const angleDamp=(a,b,k,dt)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*(1-Math.exp(-k*dt))
function board(){
 race.cancel();delivery.cancel(tr('Shift ended: you flew off','飛走了，已收工')) // boarding the plane ends a race or a shift
 const fromI=planeAt,from=world.islands[fromI].runway,to=world.islands[1-fromI].runway
 const full=localStorage.getItem('ride-flown')!=='1';localStorage.setItem('ride-flown','1')
 const {x,z}=bike.position
 flight={t:0,fromI,to,path:makeFlight(from,to,{full}),dep:minutes,yaw:Math.PI,bank:0,start:[x,z],h:heading,focus:new T.Vector3(),lapse:0,lapseU:0,arrived:false}
 nearBy=null;el('visit').hidden=true;skip.hidden=false
 speed=0;keys.clear();touch.clear()
 if(reduceMotion)land()
}
// The clock moves on 8 h 50 min, once per flight, into the destination's zone.
function arrive(f){
 if(f.arrived)return;f.arrived=true
 if(live)offset+=FLIGHT;else minutes=wrap(minutes+FLIGHT)
 setZone(1-f.fromI)
}
function land(){ // also used to skip: put the bike at the far gate
 const f=flight,to=f?1-f.fromI:planeAt
 if(f)arrive(f)
 flight=null;jetPhase=null;flightZoom=0;frame();clouds.visible=false;bike.visible=true;skip.hidden=true;setGear(1);lapse.hide();lapseOn=false
 park(to);const [x,z]=parked(gateLocal);moveTo(x,z,0)
 if(f)say(tr(`8 h 50 min later · ${PLACES[to][0]} ${clock(minutes)}`,`8 小時 50 分後 · ${PLACES[to][1]} ${clock(minutes)}`),3600)
}
// Boarding: ride to the foot of the stairs, up them a step at a time, and in through the door.
const STAIR_RUN=2.56,STAIR_TOP=1.4
function stepBoarding(f,u,dt){
 const [fx,fz]=parked([plan.door[0],plan.door[1]+.9]),gy=ground.height(fx,fz)+.03
 let x,y=gy,z,pitchB=0,v=0;bike.visible=true
 if(u<.3){ // a curve that ends square to the stairs
  const k=T.MathUtils.smoothstep(u/.3,0,1),[sx,sz]=f.start,cx=fx,cz=fz+1.6
  const q=1-k;x=q*q*sx+2*q*k*cx+k*k*fx;z=q*q*sz+2*q*k*cz+k*k*fz
  const tx=2*q*(cx-sx)+2*k*(fx-cx),tz=2*q*(cz-sz)+2*k*(fz-cz)
  if(Math.hypot(tx,tz)>.01)f.h=angleDamp(f.h,Math.atan2(-tz,tx),10,dt)
  v=Math.hypot(fx-f.start[0],fz-f.start[1])/(.3*f.path.phases.board)
 }else if(u<.85){ // eight steps up
  const k=(u-.3)/.55;f.h=angleDamp(f.h,Math.PI/2,10,dt)
  x=fx;z=fz-STAIR_RUN*k;y=gy+STAIR_TOP*k+.04*Math.abs(Math.sin(k*8*Math.PI))
  pitchB=Math.atan2(STAIR_TOP,STAIR_RUN)*T.MathUtils.smoothstep(k,0,.1)*(1-T.MathUtils.smoothstep(k,.9,1))
  v=STAIR_RUN/(.55*f.path.phases.board)
 }else{ // across the landing and in at the door
  const k=(u-.85)/.15;x=fx;z=fz-STAIR_RUN-.8*k;y=gy+STAIR_TOP;f.h=Math.PI/2;v=.8/(.15*f.path.phases.board)
  bike.visible=k<.6
 }
 bike.position.set(x,y,z);bike.rotation.set(0,f.h,pitchB);bike.updateMatrixWorld(true)
 for(const wheel of wheels)wheel.rotation.z-=v*dt/.355
 henryOut=henry.update(dt,{speed:v,gas:1,steer:0,lean:0,rise:0})
 sound.update(v,1,.25+.15*(u>.3&&u<.85))
 f.focus.set(x,y+1.2,z-2)
}
function stepFlight(dt){
 const f=flight;f.t+=dt
 if(f.t>=f.path.T){land();return false}
 const s=f.path.at(f.t)
 jetPhase=s.phase;jetU=(f.t-f.path.times[s.phase])/f.path.phases[s.phase]
 stairs.visible=s.stairs
 if(s.phase==='board')stepBoarding(f,s.boardU,dt)
 else{
  bike.visible=false;sound.update(0,0)
  f.focus.set(s.x,s.y+2.4,s.z-2)
 }
 // Bank into turns, only in the air.
 let bank=0
 if(s.phase==='climb'||s.phase==='cruise'||s.phase==='descent'){let turn=s.yaw-f.yaw;turn=Math.atan2(Math.sin(turn),Math.cos(turn));bank=T.MathUtils.clamp(-turn/Math.max(dt,1e-3)*.35,-.55,.55)}
 f.yaw=s.yaw;f.bank=T.MathUtils.damp(f.bank,bank,3,dt)
 plane.position.set(s.x,s.y,s.z);plane.rotation.set(f.bank,s.yaw,s.pitch);setGear(s.gear)
 clouds.visible=s.y>3
 const air=s.phase==='climb'||s.phase==='cruise'||s.phase==='descent'
 const zoomTo=s.phase==='board'?0:air?1.3:.35
 if(Math.abs(flightZoom-zoomTo)>.002){flightZoom=T.MathUtils.damp(flightZoom,zoomTo,1.6,dt);frame()}
 // The time-lapse and its clock; the world clock jumps once the cruise is over.
 f.lapse=s.lapse;f.lapseU=s.lapseU
 if(s.lapseU>0&&!f.arrived)el('clock').textContent=clock(wrap(f.dep+(FLIGHT+(1-2*f.fromI)*120)*s.lapseU))
 if(s.lapseU>=1)arrive(f)
 return true
}

function update(now){
 raf=0;if(document.hidden)return
 if(intro3d.active){last=now;raf=requestAnimationFrame(update);return} // the opening draws itself
 const dt=last?Math.min((now-last)/1000,.10):0;last=now
 if(stepLamps(dt))dirty=true
 // Wind, water, boats and the lighthouse keep the world moving even when the bike stands still.
 const ambient=motion&&started
 if(ambient){
  fx.uTime.value+=dt
  for(const {b,i,y} of boatList){const t=fx.uTime.value;b.position.y=y+Math.sin(t*1.3+i*2)*.06;b.rotation.x=Math.sin(t*1.1+i)*.05;b.rotation.y=Math.sin(t*.4+i)*.04}
  if(beam.visible)beam.rotation.y+=dt*.7
 }
 // Weather: the director picks and blends; the light follows when the mix has moved.
 if(started){
  const was=wx.state,on=motion&&!reduceMotion
  wx=director.step(dt,{island:zone,season:season(),hour:minutes/60,motion:on})
  if(wx.state!==was||wx.flash||litWx.flash||Math.abs(wx.cover-litWx.cover)>.01||Math.abs(wx.fog-litWx.fog)>.01||Math.abs(wx.wind-litWx.wind)>.02)lighting()
  weather.update(dt,wx,focus,on,PETALS[zone][season()],renderer.getPixelRatio())
  if(wx.thunder&&nature)nature.thunder(thunderDelay(Math.random()),wx.rain)
 }
 let target
 if(flight&&stepFlight(dt)){
  dirty=true;target=flight.focus
 }else{
 const held=k=>keys.has(k)||[...touch.values()].includes(k),turn=+held('a')-+held('d')
 let gas=+held('w')-+held('s');const boost=keys.has('shift')?1:0,top=7+2.6*boost
 // A cat or dog in the way: the bike brakes for it by itself, then only creeps until it moves off.
 const gap=strays.ahead(bike.position.x,bike.position.z,heading,speed||gas*.01)
 if(gap!==null&&Math.abs(speed)>.4&&gap<.5+speed*speed/16+Math.abs(speed)*.2){gas=speed>0?-1:1;yieldNote()}
 if(race.frozen||delivery.frozen)gas=0 // the race (or shift) question and the countdown hold the bike on the line
 // Throttle pulls hardest from low speed, the brake bites before reverse, and the bike coasts down.
 let accel
 // A 打檔車 has no reverse gear: backing up is walking it with both feet, so it stays slow.
 if(gas>0)accel=speed<0?10:speed>top?-2.5:((6.2+2.5*boost)*(1-speed/top)+.4)*henryOut.drive // the clutch cuts drive mid-shift
 else if(gas<0)accel=speed>.05?-11:-2.2*Math.max(0,1+speed/1.3)
 else accel=-Math.sign(speed)*Math.min(Math.abs(speed)/Math.max(dt,1e-3),1.5+.1*speed*speed)
 accel-=6.9*Math.sin(tilt) // hills: climbing slows the bike, and it rolls back down if you let go
 const before=speed;speed=T.MathUtils.clamp(speed+accel*dt,-1.3,9.6)
 if(gap!==null&&speed>0)speed=Math.min(speed,gap<.15?0:gap<1.2?.45:speed)
 if(race.frozen||delivery.frozen)speed=0
 // Steering eases in, grips best at mid speed and leans the bike into the turn.
 steer=T.MathUtils.damp(steer,turn,10,dt)
 const pace=Math.abs(speed),grip=T.MathUtils.clamp(pace/1.8,0,1)*(1-.4*T.MathUtils.clamp((pace-4)/5,0,1))
 const yaw=steer*2.1*grip*(speed<0?-1:1)
 const moving=pace>.012
 // The bars turn a lot at walking pace and only a little at speed, as on a real bike.
 bars.quaternion.setFromAxisAngle(STEER_AXIS,steer*T.MathUtils.lerp(.55,.08,T.MathUtils.clamp(pace/5,0,1)))
 // Pulling at a slope the engine cannot climb: say so rather than just stopping.
 if(gas>0&&tilt>.3&&speed<.8&&speed<=before)warnSteep()
 if(moving){
  for(const wheel of wheels)wheel.rotation.z-=speed*dt/.355
  heading+=yaw*dt
  // Free roam: slide along kerbs, walls and trees instead of stopping dead.
  const {x,z}=bike.position,nx=x+Math.cos(heading)*speed*dt,nz=z-Math.sin(heading)*speed*dt
  if(go(nx,nz))bike.position.set(nx,bike.position.y,nz)
  else{
   if(ground.tooSteep(nx,nz))warnSteep()
   if(go(nx,z)){bike.position.x=nx;speed*=1-2*dt}
   else if(go(x,nz)){bike.position.z=nz;speed*=1-2*dt}
   else{if(Math.abs(speed)>2.5){sound.thump(Math.abs(speed)*.5);delivery.knock(Math.abs(speed));if(!reduceMotion)shake=Math.min(.4,shake+.15)}speed*=-.2}
  }
 }
 const leanTo=T.MathUtils.clamp(-Math.atan(speed*yaw/9.8)*1.7,-.5,.5)+henryOut.lean // and onto his foot when he stops
 // Suspension: the fork dives under braking and squats under power, then springs back and settles.
 const pitchTo=dt?T.MathUtils.clamp((speed-before)/dt*.012,-.1,.09):0
 // Lean and pitch are springs, so the bike rolls into a turn, overshoots a touch and settles.
 if(dt){
  leanVel+=((leanTo-lean)*60-leanVel*12)*dt;lean+=leanVel*dt
  pitchVel+=((pitchTo-pitch)*95-pitchVel*10)*dt;pitch+=pitchVel*dt
 }
 const settling=Math.abs(lean-leanTo)>.0005||Math.abs(pitch-pitchTo)>.0005||Math.abs(pitchVel)>.002||Math.abs(leanVel)>.002||Math.abs(suspVel)>.002
 // On the hills the bike sits on the slope and tips with it along its heading.
 const {x:bx,z:bz}=bike.position,ch=Math.cos(heading)*.6,sh=Math.sin(heading)*.6,gh=ground.height(bx,bz)
 tilt=Math.atan2(ground.height(bx+ch,bz-sh)-ground.height(bx-ch,bz+sh),1.2)
 // Springs soak up the road: a buzz that grows with speed, a dip when the ground rises, and the
 // single cylinder shaking the bike a little at idle.
 const rise=dt?(gh-lastGh)/dt:0;lastGh=gh
 if(dt){suspVel+=(-susp*220-suspVel*14-rise*12)*dt+(Math.random()-.5)*pace*.012*dt*60;susp=T.MathUtils.clamp(susp+suspVel*dt,-.04,.04)}
 const idle=pace<.3&&!reduceMotion?Math.sin(last*.37)*.0016:0
 bike.rotation.set(lean,heading,pitch+tilt);bike.position.y=gh+.03+Math.abs(pitch)*.76+susp+idle // keep both wheels above the road
 bike.updateMatrixWorld(true)
 henryOut=henry.update(dt,{speed,gas,steer,lean,rise})
 if(started&&strays.step(dt,bike.position,speed,heading,gas,performance.now()/1000))dirty=true
 if(birds.step(dt,{bike:bike.position,speed,gas,hour:minutes/60,season:season(),rain:wx.rain,fog:wx.fog,island:zone,reduced:reduceMotion,still:!motion,started,month:month(zone),heading}))dirty=true
 // An ibis at a bin tips its lid open.
 if(zone===1){
  const open=new Set()
  for(const i of birds.where('ibis'))if(i.mode==='sit'){let best=null,bd=.75;for(const b of street.bins){const d=Math.hypot(i.x-b.x,i.z-b.z);if(d<bd){bd=d;best=b}}if(best)open.add(best)}
  street.lids(dt,b=>open.has(b))
 }
 // Flying foxes cross Brisbane's sky at dusk.
 if(bats.step(dt,{minutes,season:season(),visible:zone===1,reduced:reduceMotion}))dirty=true
 // The river ferry runs on Brisbane time while Brisbane is in view.
 if(ferry.step(dt,{hour:minutes/60,visible:zone===1,reduced:reduceMotion})&&Math.hypot(bike.position.x-53,bike.position.z-138)<90)dirty=true
 // The garbage truck (Taipei time) and the ice-cream van (Brisbane time) run only while their island is in view.
 for(const r of rounds){
  const out=zone===r.zone?r.v.step(dt,{hour:minutes/60,bike:bike.position,others:strays.list,scare:(x,z)=>strays.scare(x,z,3),reduced:reduceMotion}):null
  const near=out?Math.hypot(out.x-bike.position.x,out.z-bike.position.z):1e9
  if(out?.busy&&near<60)dirty=true
  if(!r.sound&&sound.ctx)r.sound=createTruckSound(sound.ctx,r.tune)
  if(r.sound){
   const pan=out?((out.x-focus.x)*Math.cos(bearing)-(out.z-focus.z)*Math.sin(bearing))/18:0
   r.sound.update(started&&!!out?.playing,musicLevel(near),pan,sound.muted)
   if(out?.honk&&started&&!sound.muted)r.sound.honk(Math.max(.2,musicLevel(near)),pan)
  }
 }
 if(henryOut.busy)dirty=true
 if(henryOut.clunk)sound.clunk()
 brakeLamp.material.emissiveIntensity=.15+henryOut.brake*3.2
 // Locking up from speed: rubber on the road and a squeal.
 const skidding=henryOut.brake>.5&&speed>3
 sound.skid(skidding?Math.min(1,(speed-3)/5):0)
 if(skidding&&(skidGap-=speed*dt)<=0){skidGap=.16;skidMark()}
 if(moving||settling)dirty=true
 if(street.step(dt,bike,speed,heading))dirty=true
 if(stepPuffs(dt,gas>0?.05:moving?.18:0))dirty=true
 sound.update(speed,gas>0?1:0,henryOut.rpm)
 const {x,z}=bike.position
 // A project board plays while the bike stands in its square.
 const pad=pads.at(x,z)
 if(pads.step(dt,pad,pace<.35&&gas<=0,x,z))dirty=true
 // The race and a delivery shift never run together: each square stays dark while the other is on.
 if(!delivery.active&&race.step(dt,{x,z,pace,gas}))dirty=true
 if(delivery.step(dt,{x,z,pace,gas,blocked:race.racing||race.frozen}))dirty=true
 let s=pad?{pad,name:'↗ '+pad.title}:stops.find(s=>Math.abs(x-s.x)<2.25&&z-s.z<3.25&&z-s.z>-1)
 const [gx,gz]=parked(gateLocal)
 if(!s&&Math.hypot(x-gx,z-gz)<2.4)s={gate:true,name:'✈ '+tr(['Fly to Taiwan','Fly to Brisbane'][1-planeAt]+' (E)','飛往'+world.islands[1-planeAt].name+'（E）')}
 if(s?.name!==nearBy?.name){nearBy=s;el('visit').hidden=!s;if(s)el('visit').textContent=s.gate?s.name:s.pad?tr('↗ Open '+s.pad.title+(s.pad.link?'':' on GitHub')+' (Enter)',(s.pad.link?'↗ 打開 ':'↗ 在 GitHub 打開 ')+s.pad.title+'（Enter）'):tr('Explore '+s.name+'  ↗','逛逛 '+s.name+'  ↗')}
 const isl=world.islands[islandAt(z)],xs=isl.land.map(p=>p[0]),x0=Math.min(...xs),x1=Math.max(...xs)
 el('district').textContent=tr(['Taiwan','Brisbane'][islandAt(z)],isl.name);el('district').lang=lang==='zh'?'zh-Hant':'en'
 el('meter').style.setProperty('--progress',T.MathUtils.clamp((x-x0)/(x1-x0)*100,0,100)+'%')
 const n=narrow()
 // The camera looks ahead of the bike and pulls back a little at speed.
 target=new T.Vector3(x+startView(x,z)+Math.cos(heading)*speed*.32,(n?.9:1.2)+ground.height(x,z),z-(n?1.6:2)-Math.sin(heading)*speed*.15)
 const zoomTo=reduceMotion?0:Math.min(pace/9,1)*.12
 if(Math.abs(speedZoom-zoomTo)>.0005){speedZoom=T.MathUtils.damp(speedZoom,zoomTo,2,dt);frame()}
 // A live board: look between the bike and the board and close in until the board reads.
 const live=pad?.live?pad:null
 if(live)target.set(live.x,2.1+ground.height(x,z),(z+live.z-3.3)/2-.3)
 const {w:vw,h:vh}=view,fit=live?Math.min(1,Math.max(6.6,(4.4/(vw<vh?.8:.62))*vh/vw)/(viewSpan(vw,vh)/zoom)):1
 if(Math.abs(boardFit-fit)>.0005){boardFit=T.MathUtils.damp(boardFit,fit,2.2,dt);frame()}
 }
 // Sound of the place: where the rider is (in the plane once boarded), the weather, season and hour.
 if(!nature&&sound.ctx)nature=createNatureSound(sound.ctx)
 if(nature&&started){
  const inPlane=jetPhase&&jetPhase!=='board',p=inPlane?plane.position:bike.position
  heard={mix:natureMix({wind:wx.wind,rain:wx.rain,season:season(),hour:minutes/60,coast:coastDist(shores,p.x,p.z),height:p.y,duck:inPlane?1:0}),jet:jetMix(jetPhase,jetU)}
  nature.update(heard.mix,heard.jet,dt,sound.muted)
 }
 if(focus.distanceToSquared(target)>.00001){focus.lerp(target,1-Math.exp(-(flight?3:4)*dt));dirty=true}
 // The camera looks about 40° down, and climbs (up to about 80°) whenever a roof, wall or tree
 // would stand between it and the rider; it settles back slowly once the view is clear.
 // Racing: the camera swings round to the sea side of the road and looks across at the rider, low,
 // so the mountains stay behind him; the climb below still lifts it over anything in the way.
 const chase=flight?null:race.bearing(bike.position.x,bike.position.z)
 if(chase!==null&&!drag){const d=Math.atan2(Math.sin(chase-bearing),Math.cos(chase-bearing));if(Math.abs(d)>.001){bearing+=d*(1-Math.exp(-2.2*dt));dirty=true}}
 const BASE=chase!==null?.5:look,reach=flight?BASE:skyline.clearAngle(bike.position.x,bike.position.y+.05,bike.position.z,bearing,BASE,1.57),need=Math.min(reach,1.4)
 ghost=reach>1.4 // under an arcade or hard against a wall: no angle sees him
 if(Math.abs(elev-need)>.001){elev=T.MathUtils.damp(elev,need,need>elev?6:drag?12:1.5,dt);dirty=true}
 shake=Math.max(0,shake-dt*2.5);if(shake)dirty=true
 // Ambient motion alone renders at about 30 frames a second.
 if(dirty||(ambient&&now-lastRender>32)){
  if(focus.distanceToSquared(pooledAt)>9)assignPool(focus)
  sun.target.position.set(focus.x,0,focus.z);sun.position.copy(sun.target.position).add(sunOffset)
  ocean.position.x=focus.x;ocean.position.z=focus.z
  const CAM=50,flat=Math.cos(elev)*CAM
  camera.position.set(focus.x+Math.sin(bearing)*flat,focus.y+Math.sin(elev)*CAM,focus.z+Math.cos(bearing)*flat);camera.lookAt(focus)
  if(shake)camera.position.add(new T.Vector3(Math.random()-.5,Math.random()-.5,0).multiplyScalar(shake*.3))
  camera.updateMatrixWorld()
  if(!(flight?.lapse>=1))renderer.render(scene,camera) // the time-lapse covers the whole view
  if(flight?.lapse>0){lapse.draw(flight.lapse,flight.lapseU,flight.dep,flight.fromI,1-flight.fromI,dt);lapseOn=true}else if(lapseOn){lapse.hide();lapseOn=false}
  caption.style.opacity=String(1-(flight?.lapse??0))
  dirty=false;lastRender=now
  // Where nothing can show him, draw his outline through whatever covers him (only the covered part).
  if(ghost&&!flight){
   const swap=[];bike.traverse(o=>{if(o.isMesh){swap.push([o,o.material]);o.material=ghostMaterial}})
   renderer.autoClear=false;renderer.render(bike,camera);renderer.autoClear=true
   for(const [o,m] of swap)o.material=m
  }
 }
 raf=requestAnimationFrame(update)
}
const race=createRace({scene,world,ground,host:canvas.parentElement,say,moveTo});blocks.push(race.rect)
const delivery=createDelivery({scene,ground,host:canvas.parentElement,say,bike,camera,canvas});blocks.push(...delivery.rects)
if(new URLSearchParams(location.search).has('debug'))window.ride={street,bike,plane,moveTo,board,free,ground,henry,scene,pads,guide,camera,renderer,setTime:m=>{live=false;minutes=m;lighting()},director,setSeason:s=>{forcedSeason=s;lighting()},get wx(){return wx},sound,get nature(){return nature},get heard(){return heard},get month(){return [month(0),month(1)]},mats,get speed(){return speed},get flight(){return flight},get skyline(){return skyline},get elev(){return elev},get strays(){return strays},get birds(){return birds},get truck(){return truck},get van(){return van},get ferry(){return ferry},get bats(){return bats},race,delivery} // for manual and scripted checks
park(0);new ResizeObserver(resize).observe(canvas);applyQuality();lighting();lampClock=1;lampLevel=lampOn?1:0;applyLights();reset()
const strays=createStrays({scene,ground,free})
// Birds land on the trees Blender planted (their tops measured there) and on the street lamps.
const perches=[...JSON.parse(extras.perches??'[]').map(([x,z,y,kind])=>({x,z,y,kind})),...JSON.parse(extras.lamps).filter(l=>l[3]!=='shop').map(([x,y,z])=>({x,z,y:y+.12,kind:'lamp'}))]
// Ground birds keep off the lanes the garbage truck and the ice-cream van drive.
const LANES=[[-110,47,1,6.1],[28,148,116.4,120.7]],onLane=(x,z)=>LANES.some(([x0,x1,z0,z1])=>x>x0&&x<x1&&z>z0&&z<z1)
const stand=(h,x,z)=>h==='mountain'?ground.height(x,z)>2:h==='shore'?(c=>c>.4&&c<3)(coastDist(shores,x,z))&&ground.height(x,z)<1:free(x,z)&&!onLane(x,z)
const birds=createBirds({scene,ground,perches,stand,lures:{ibis:BINS.map(([x,z])=>[x,z])},
 onSwoop:()=>{if(!swoopSaid){swoopSaid=true;say(tr('🐦 Spring magpie defending its nest!','🐦 春天的澳洲喜鵲在護巢！'),3200)}},onCall:(id,x,y,z,alarm)=>{
 if(!nature||!started||sound.muted)return
 const d=Math.hypot(x-bike.position.x,z-bike.position.z),level=Math.max(0,1-d/45)**1.5
 nature.call(id,((x-focus.x)*Math.cos(bearing)-(z-focus.z)*Math.sin(bearing))/18,level,alarm) // pan: left or right of the screen
}})
const truck=createTruck({scene,ground,free,mover:street.mover(2.75,1.3,1.15)})
const van=createVan({scene,ground,free,mover:street.mover(2.3,1.3,.95)})
const ferry=createFerry({scene}),bats=createBats({scene})
const rounds=[{v:truck,zone:0,tune:{},sound:null},{v:van,zone:1,tune:{melody:GREENSLEEVES,sixteenth:VAN_SIXTEENTH,horn:'chime'},sound:null}]
// The bike against the truck, the van and the people at their stops (it can always back out of them).
const go=(x,z)=>free(x,z)&&!truck.blocks(x,z,.45,bike.position.x,bike.position.z)&&!van.blocks(x,z,.45,bike.position.x,bike.position.z)
const skyline=createSkyline(renderer,scene,{x0:-150,x1:166,z0:-82,z1:214},[bike,plane,clouds,skids,puffs,strays.group,birds.group,truck.group,van.group,ferry.group,bats.mesh])
document.addEventListener('visibilitychange',()=>{clear();sound.pause(document.hidden);if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){dirty=true;raf=requestAnimationFrame(update)}})
clipWorld(scene,bike)
renderer.compile(scene,camera)
intro3d.hold() // the world stays hidden until Start
requestAnimationFrame(update)
startNow=async()=>{
 // Sweep the world in, ending on the pose the ride's camera starts from.
 reset();const {x,z}=bike.position
 focus.set(x+startView(x,z),(narrow()?.9:1.2)+ground.height(x,z),z-(narrow()?1.6:2))
 elev=Math.min(skyline.clearAngle(x,bike.position.y+.05,z,bearing,look,1.57),1.4)
 await intro3d.reveal({focus:focus.clone(),bearing,elev})
 document.body.classList.remove('intro')
 started=true;dirty=true;canvas.focus();say(matchMedia('(pointer:coarse)').matches?tr('Tap Guide for help · Map to jump anywhere','點「說明」看操作 · 「地圖」快速移動'):tr('Press H for the guide · M for the map','按 H 打開說明書 · M 看地圖'),4200)
}
intro3d.progress(1);intro.ready()
}
start().catch(e=>{console.error(e);intro.fail()})
