import projects from './projects.json'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { createProps } from './props.js'
import { createEngineSound } from './engine-sound.js'
const el=id=>document.getElementById(id), scene=new T.Scene(), canvas=el('world')
async function start(){
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.16
const camera=new T.OrthographicCamera(-12,12,7,-7,.1,120)
const hemi=new T.HemisphereLight(0xffe3b8,0x948386,1.8),sun=new T.DirectionalLight(0xffdda8,3.0)
scene.add(hemi,sun,sun.target)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-14,right:14,top:13,bottom:-13,near:.1,far:50})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;sun.shadow.bias=-.00015
const floor=new T.Mesh(new T.PlaneGeometry(240,240),new T.MeshStandardMaterial({color:0xffffff,roughness:1}))
floor.rotation.x=-Math.PI/2;floor.position.y=-.69;floor.receiveShadow=true;scene.add(floor)
const loader=new GLTFLoader()
const [{scene:model},{scene:rider}]=await Promise.all([loader.loadAsync('./assets/two-shores.glb'),loader.loadAsync('./assets/rider-henry.glb')])
const bike=model.getObjectByName('Wolf125')
// Swap the placeholder rider baked into the street file for Henry (src/blender/rider.py).
bike.children.find(o=>o.name.startsWith('Rider'))?.removeFromParent()
bike.add(...rider.children)
const glows=new Set()
// Batch objects with the same material separately for the street and the moving scooter.
function batch(root,skip){
 root.updateWorldMatrix(true,true)
 const local=root.matrixWorld.clone().invert(),batches=new Map(),old=[]
 root.traverse(o=>{
  if(!o.isMesh)return
  for(let p=o.parent;p;p=p.parent)if(p===skip)return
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
const street=createProps(scene,model) // lifts the stools out before the street is batched
batch(model,bike)
const wheels=[-.74,.78].map(x=>{
 const pivot=new T.Group();pivot.position.set(x,.355,0);bike.add(pivot)
 const parts=bike.children.filter(o=>o.isMesh && /^(Road.tyre|Polished.rim|Drum.hub|Cross-laced.spoke)/i.test(o.name) && ((o.position.x>0)===(x>0)))
 for(const part of parts)pivot.attach(part)
 bike.remove(pivot);return pivot
})
batch(bike,null)
for(const wheel of wheels){bike.add(wheel);batch(wheel,null)}
scene.add(model)
bike.rotation.order='YXZ' // heading, then lean about the bike's own axis, then pitch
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
const sound=createEngineSound()
const bulbs=[-14.2,-5.4,-.25,5.05,-2.9,22,31].map(x=>{let l=new T.PointLight(0xff9b48,7,6,2);l.position.set(x,2.14,x===-2.9?.85:-.42);scene.add(l);return l})
const phases=[
 ['#c3b4a0','#ffdaac','#fbe8ce','#a2958d',3.6,1.64,.45],
 ['#9d929b','#ff9c62','#e6c8e4','#787586',2.7,1.55,1.6],
 ['#373e54','#a4b9ee','#a5c2e9','#615b73',1.1,1.22,3.7]
]
const caption=document.querySelector('.caption');
let dirty=true,zoom=1,bearing=.40,focus=new T.Vector3(0,2.90,-.16),heading=.12,speed=0,near='',last=0,raf=0
let steer=0,lean=0,pitch=0,shake=0,speedZoom=0,view={w:1,h:1}
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
function lighting(){
 const t=+el('time').value/100, k=t<.5?0:1,f=t<.5?t*2:t*2-1,a=phases[k],b=phases[k+1]
 const col=i=>new T.Color(a[i]).lerp(new T.Color(b[i]),f),val=i=>T.MathUtils.lerp(a[i],b[i],f)
 caption.style.color=t>.6?'#fff1dc':'#242b27';caption.style.textShadow='none';
 scene.background=col(0);floor.material.color.copy(col(0));sun.color.copy(col(1));hemi.color.copy(col(2));hemi.groundColor.copy(col(3))
 sun.position.set(sun.target.position.x-8+12*t,12-6*t,8+4*t);sun.intensity=val(4);hemi.intensity=val(5)
 glows.forEach(m=>m.emissiveIntensity=val(6));bulbs.forEach(l=>l.intensity=1+13*t*t)
 const minutes=17*60+Math.round(t*240);el('clock').textContent=String(Math.floor(minutes/60)).padStart(2,'0')+'∶'+String(minutes%60).padStart(2,'0');dirty=true
}
function frame(){
 const {w,h}=view,span=Math.max(w<650?9.4:14.9,(w<650?12.4:21.5)*h/w)/zoom*(1+speedZoom)
 camera.top=span/2;camera.bottom=-span/2;camera.left=-span*w/(2*h);camera.right=-camera.left;camera.updateProjectionMatrix();dirty=true
}
function resize(){
 const {width:w,height:h}=canvas.getBoundingClientRect();renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(w,h,false)
 view={w,h};frame()
}
el('time').oninput=lighting
el('zoom').onclick=()=>{zoom=zoom===1?1.5:1;el('zoom').textContent=zoom===1?'Zoom in +':'Wide view −';resize()}
let drag=null
canvas.onpointerdown=e=>{sound.start();drag=[e.clientX,bearing];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){bearing=T.MathUtils.clamp(drag[1]-(e.clientX-drag[0])*.006,-.85,.9);dirty=true}}
canvas.onlostpointercapture=()=>drag=null
let keys=new Set(),touch=new Map()
const key=e=>({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'}[e.key.toLowerCase()]??e.key.toLowerCase())
function moveTo(x){
 keys.clear();touch.clear();bike.position.set(x,.03,2.65);heading=0;speed=0;steer=lean=pitch=0;focus.x=x;dirty=true
}
function reset(){moveTo(.4);bearing=.4;street.reset()}
const soundButton=el('sound')
const soundLabel=()=>{soundButton.textContent=sound.muted?'Sound off':'Sound on';soundButton.setAttribute('aria-pressed',String(!sound.muted))}
if(soundButton){soundButton.onclick=()=>{sound.toggle();soundLabel();canvas.focus()};soundLabel()} // absent if a cached page predates it
street.onHit(v=>{sound.thump(v);if(!reduceMotion)shake=Math.min(.5,shake+v*.1);speed*=.95})
el('jump').onchange=e=>{if(e.target.value!==''){moveTo(Number(e.target.value));e.target.value='';canvas.focus()}}
el('reset').onclick=reset
const stops=projects.filter(project=>project.stop).map(project=>({
 x:project.x, name:project.stop, title:project.title, text:project.summary,
 link:'index.html#'+project.id, label:'Project details'
}))
const dialog=el('note')
function visit(){if(!near)return;speed=0;keys.clear();touch.clear();el('shop').textContent=near.name;el('title').textContent=near.title;el('story').textContent=near.text;el('link').hidden=!near.link;if(near.link){el('link').href=near.link;el('link').textContent=near.label+' ↗'}dialog.showModal()}
el('visit').onclick=visit;el('close').onclick=()=>dialog.close()
window.onkeydown=e=>{if(dialog.open||e.ctrlKey||e.metaKey||e.altKey||(e.target===el('time') && e.key.startsWith('Arrow')) || e.target===el('jump'))return;const k=key(e);if(['w','a','s','d','shift'].includes(k)){if(k!=='shift')e.preventDefault();keys.add(k);sound.start()}if(k==='e'&&!e.repeat)visit();if(k==='r')reset()}
window.onkeyup=e=>keys.delete(key(e))
for(const b of document.querySelectorAll('[data-drive]')){
 b.onpointerdown=e=>{e.preventDefault();sound.start();b.setPointerCapture(e.pointerId);touch.set(e.pointerId,b.dataset.drive)}
 b.onlostpointercapture=e=>touch.delete(e.pointerId)
}
function clear(){keys.clear();touch.clear();speed=0;last=0}
window.addEventListener('blur',clear)
// Keep the bike on the tarmac: the market kerb and the bridge railings sit further from the shops.
function laneMin(x){
 const inside=(a,b)=>T.MathUtils.smoothstep(x,a-.5,a+.5)-T.MathUtils.smoothstep(x,b-.5,b+.5)
 return .45+Math.max(.4*inside(-9.1,8.4),.9*inside(8.1,17.2))
}
function update(now){
 raf=0;if(document.hidden)return
 const dt=last?Math.min((now-last)/1000,.10):0;last=now
 const held=k=>keys.has(k)||[...touch.values()].includes(k),turn=+held('a')-+held('d')
 const gas=+held('w')-+held('s'),boost=keys.has('shift')?1:0,top=7+2.6*boost
 // Throttle pulls hardest from low speed, the brake bites before reverse, and the bike coasts down.
 let accel
 if(gas>0)accel=speed<0?10:speed>top?-2.5:(6.2+2.5*boost)*(1-speed/top)+.4
 else if(gas<0)accel=speed>.05?-11:-3*Math.max(0,1+speed/2.4)
 else accel=-Math.sign(speed)*Math.min(Math.abs(speed)/Math.max(dt,1e-3),1.5+.1*speed*speed)
 const before=speed;speed=T.MathUtils.clamp(speed+accel*dt,-2.4,9.6)
 // Steering eases in, grips best at mid speed and leans the bike into the turn.
 steer=T.MathUtils.damp(steer,turn,10,dt)
 const pace=Math.abs(speed),grip=T.MathUtils.clamp(pace/1.8,0,1)*(1-.4*T.MathUtils.clamp((pace-4)/5,0,1))
 const yaw=steer*2.1*grip*(speed<0?-1:1)
 const moving=pace>.012
 if(moving){
  for(const wheel of wheels)wheel.rotation.z-=speed*dt/.355
  heading+=yaw*dt
  const x=bike.position.x=T.MathUtils.clamp(bike.position.x+Math.cos(heading)*speed*dt,-18.40,35.85)
  bike.position.z=T.MathUtils.clamp(bike.position.z-Math.sin(heading)*speed*dt,laneMin(x),5.52)
 }
 const leanTo=T.MathUtils.clamp(-Math.atan(speed*yaw/9.8)*1.7,-.5,.5)
 const pitchTo=dt?T.MathUtils.clamp((speed-before)/dt*.012,-.07,.09):0
 lean=T.MathUtils.damp(lean,leanTo,7,dt);pitch=T.MathUtils.damp(pitch,pitchTo,6,dt)
 const settling=Math.abs(lean-leanTo)>.0005||Math.abs(pitch-pitchTo)>.0005
 bike.rotation.set(lean,heading,pitch);bike.position.y=.03+Math.abs(pitch)*.76 // keep both wheels above the road
 if(moving||settling)dirty=true
 if(street.step(dt,bike,speed,heading))dirty=true
 if(stepPuffs(dt,gas>0?.05:moving?.18:0))dirty=true
 sound.update(speed,gas>0?1:0)
 const s=stops.find(s=>Math.abs(bike.position.x-s.x)<2.25 && bike.position.z<3.25)
 if(s!==near){near=s;el('visit').hidden=!s;if(s)el('visit').textContent='Explore '+s.name+'  ↗'}
 const x=bike.position.x
 el('district').textContent=x<8.8?'Taiwan market':x<17?'River crossing':'Brisbane'
 el('meter').style.setProperty('--progress',((x+18.4)/54.25*100)+'%')
 const narrow=canvas.clientWidth<650
 // The camera looks ahead of the bike and pulls back a little at speed.
 const target=new T.Vector3(bike.position.x+Math.cos(heading)*speed*.32,narrow?1.60:2.90,(narrow?.62:.10)-Math.sin(heading)*speed*.15)
 if(focus.distanceToSquared(target)>.00001){focus.lerp(target,1-Math.exp(-4*dt));dirty=true}
 const zoomTo=reduceMotion?0:Math.min(pace/9,1)*.12
 if(Math.abs(speedZoom-zoomTo)>.0005){speedZoom=T.MathUtils.damp(speedZoom,zoomTo,2,dt);frame()}
 shake=Math.max(0,shake-dt*2.5);if(shake)dirty=true
 if(dirty){
  sun.position.x+=focus.x-sun.target.position.x;sun.target.position.x=focus.x
  camera.position.set(focus.x+Math.sin(bearing)*25,focus.y+12,focus.z+Math.cos(bearing)*25);camera.lookAt(focus)
  if(shake)camera.position.add(new T.Vector3(Math.random()-.5,Math.random()-.5,0).multiplyScalar(shake*.3))
  renderer.render(scene,camera);dirty=false
 }
 raf=requestAnimationFrame(update)
}
if(new URLSearchParams(location.search).has('debug'))window.ride={street,bike,get speed(){return speed}} // for manual and scripted checks
new ResizeObserver(resize).observe(canvas);resize();lighting();reset();el('loading').hidden=true
document.addEventListener('visibilitychange',()=>{clear();sound.pause(document.hidden);if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){dirty=true;raf=requestAnimationFrame(update)}})
requestAnimationFrame(update)
}
start().catch(e=>{console.error(e);el('loading').textContent='3D is unavailable on this device.';el('still').hidden=false})
