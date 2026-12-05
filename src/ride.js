import projects from './projects.json'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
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
const {scene:model}=await new GLTFLoader().loadAsync('./assets/two-shores.glb')
const bike=model.getObjectByName('Wolf125')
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
const bulbs=[-14.2,-5.4,-.25,5.05,-2.9,22,31].map(x=>{let l=new T.PointLight(0xff9b48,7,6,2);l.position.set(x,2.14,x===-2.9?.85:-.42);scene.add(l);return l})
const phases=[
 ['#c3b4a0','#ffdaac','#fbe8ce','#a2958d',3.6,1.64,.45],
 ['#9d929b','#ff9c62','#e6c8e4','#787586',2.7,1.55,1.6],
 ['#373e54','#a4b9ee','#a5c2e9','#615b73',1.1,1.22,3.7]
]
const caption=document.querySelector('.caption');
let dirty=true,zoom=1,bearing=.40,focus=new T.Vector3(0,2.90,-.16),heading=.12,speed=0,near='',last=0,raf=0
function lighting(){
 const t=+el('time').value/100, k=t<.5?0:1,f=t<.5?t*2:t*2-1,a=phases[k],b=phases[k+1]
 const col=i=>new T.Color(a[i]).lerp(new T.Color(b[i]),f),val=i=>T.MathUtils.lerp(a[i],b[i],f)
 caption.style.color=t>.6?'#fff1dc':'#242b27';caption.style.textShadow='none';
 scene.background=col(0);floor.material.color.copy(col(0));sun.color.copy(col(1));hemi.color.copy(col(2));hemi.groundColor.copy(col(3))
 sun.position.set(sun.target.position.x-8+12*t,12-6*t,8+4*t);sun.intensity=val(4);hemi.intensity=val(5)
 glows.forEach(m=>m.emissiveIntensity=val(6));bulbs.forEach(l=>l.intensity=1+13*t*t)
 const minutes=17*60+Math.round(t*240);el('clock').textContent=String(Math.floor(minutes/60)).padStart(2,'0')+'∶'+String(minutes%60).padStart(2,'0');dirty=true
}
function resize(){
 const {width:w,height:h}=canvas.getBoundingClientRect();renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(w,h,false)
 const span=Math.max(w<650?9.4:14.9,(w<650?12.4:21.5)*h/w)/zoom
 camera.top=span/2;camera.bottom=-span/2;camera.left=-span*w/(2*h);camera.right=-camera.left;camera.updateProjectionMatrix();dirty=true
}
el('time').oninput=lighting
el('zoom').onclick=()=>{zoom=zoom===1?1.5:1;el('zoom').textContent=zoom===1?'Zoom in +':'Wide view −';resize()}
let drag=null
canvas.onpointerdown=e=>{drag=[e.clientX,bearing];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){bearing=T.MathUtils.clamp(drag[1]-(e.clientX-drag[0])*.006,-.85,.9);dirty=true}}
canvas.onlostpointercapture=()=>drag=null
let keys=new Set(),touch=new Map()
const key=e=>({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'}[e.key.toLowerCase()]??e.key.toLowerCase())
function moveTo(x){
 keys.clear();touch.clear();bike.position.set(x,.03,2.65);heading=0;speed=0;focus.x=x;dirty=true
}
function reset(){moveTo(.4);bearing=.4}
el('jump').onchange=e=>{if(e.target.value!==''){moveTo(Number(e.target.value));e.target.value='';canvas.focus()}}
el('reset').onclick=reset
const stops=projects.filter(project=>project.stop).map(project=>({
 x:project.x, name:project.stop, title:project.title, text:project.summary,
 link:'index.html#'+project.id, label:'Project details'
}))
const dialog=el('note')
function visit(){if(!near)return;speed=0;keys.clear();touch.clear();el('shop').textContent=near.name;el('title').textContent=near.title;el('story').textContent=near.text;el('link').hidden=!near.link;if(near.link){el('link').href=near.link;el('link').textContent=near.label+' ↗'}dialog.showModal()}
el('visit').onclick=visit;el('close').onclick=()=>dialog.close()
window.onkeydown=e=>{if(dialog.open||e.ctrlKey||e.metaKey||e.altKey||(e.target===el('time') && e.key.startsWith('Arrow')) || e.target===el('jump'))return;const k=key(e);if('wasd'.split('').includes(k)){e.preventDefault();keys.add(k)}if(k==='e'&&!e.repeat)visit();if(k==='r')reset()}
window.onkeyup=e=>keys.delete(key(e))
for(const b of document.querySelectorAll('[data-drive]')){
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touch.set(e.pointerId,b.dataset.drive)}
 b.onlostpointercapture=e=>touch.delete(e.pointerId)
}
function clear(){keys.clear();touch.clear();speed=0;last=0}
window.addEventListener('blur',clear)
function update(now){
 raf=0;if(document.hidden)return
 const dt=last?Math.min((now-last)/1000,.10):0;last=now
 const held=k=>keys.has(k)||[...touch.values()].includes(k),turn=+held('a')-+held('d')
 const gas=+held('w')-+held('s')
 speed=T.MathUtils.damp(speed,gas>0?5.4:gas<0?-2.6:0,gas?2.6:4.3,dt)
 if(Math.abs(speed)>.012){
  for(const wheel of wheels)wheel.rotation.z-=speed*dt/.355
  heading+=turn*1.6*T.MathUtils.clamp(speed,-1,1)*dt
  bike.position.x=T.MathUtils.clamp(bike.position.x+Math.cos(heading)*speed*dt,-18.40,35.85)
  bike.position.z=T.MathUtils.clamp(bike.position.z-Math.sin(heading)*speed*dt,1.57,5.52);dirty=true
 }
 bike.rotation.y=heading
 const lean=T.MathUtils.damp(bike.rotation.x,turn*Math.min(Math.abs(speed)/3,1)*.10,6,dt)
 if(Math.abs(lean-bike.rotation.x)>.0001)dirty=true;bike.rotation.x=lean
 const s=stops.find(s=>Math.abs(bike.position.x-s.x)<2.25 && bike.position.z<3.25)
 if(s!==near){near=s;el('visit').hidden=!s;if(s)el('visit').textContent='Explore '+s.name+'  ↗'}
 const x=bike.position.x
 el('district').textContent=x<8.8?'Taiwan market':x<17?'River crossing':'Brisbane'
 el('meter').style.setProperty('--progress',((x+18.4)/54.25*100)+'%')
 const narrow=canvas.clientWidth<650
 const target=new T.Vector3(bike.position.x,narrow?1.60:2.90,narrow?.62:.10)
 if(focus.distanceToSquared(target)>.00001){focus.lerp(target,1-Math.exp(-4*dt));dirty=true}
 if(dirty){sun.position.x+=focus.x-sun.target.position.x;sun.target.position.x=focus.x;camera.position.set(focus.x+Math.sin(bearing)*25,focus.y+12,focus.z+Math.cos(bearing)*25);camera.lookAt(focus);renderer.render(scene,camera);dirty=false}
 raf=requestAnimationFrame(update)
}
new ResizeObserver(resize).observe(canvas);resize();lighting();reset();el('loading').hidden=true
document.addEventListener('visibilitychange',()=>{clear();if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){dirty=true;raf=requestAnimationFrame(update)}})
requestAnimationFrame(update)
}
start().catch(e=>{console.error(e);el('loading').textContent='3D is unavailable on this device.';el('still').hidden=false})
