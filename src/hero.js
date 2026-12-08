// The 2D site's hero: Henry and the bike drop into the same dark void as the ride's opening, then
// turn slowly on a glowing outline of Taiwan; drag to spin them. The still image (assets/hero.jpg)
// stays when WebGL is missing; once the first frame is drawn the canvas fades in over it and the
// image fades out, so touches reach the canvas. Off screen it pauses.
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { createVoidFloor, createDrop } from './void.js'
import { createTaiwanRing } from './taiwan-ring.js'

const stage=document.getElementById('hero')
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
const gl=document.createElement('canvas').getContext('webgl2')
if(stage&&gl)start().catch(()=>{}) // any failure leaves the still image in place

async function start(){
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');stage.prepend(canvas)
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'})
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,120)
 scene.add(new T.HemisphereLight(0xffe3b8,0x6f6470,1.9))
 const sun=new T.DirectionalLight(0xffdda8,3);sun.position.set(-4,10,8.5);scene.add(sun)
 const rim=new T.DirectionalLight(0xff9a5a,1.6);rim.position.set(6,3,-7);scene.add(rim)

 const base=new URL('./',import.meta.url),loader=new GLTFLoader()
 const [{scene:bikeFile},{scene:rider}]=await Promise.all(['bike','rider-henry'].map(f=>loader.loadAsync(new URL(f+'.glb',base).href)))
 const bike=bikeFile.getObjectByName('Wolf125');bike.add(...rider.children);scene.add(bike)
 const floor=createVoidFloor();floor.uniforms.uProgress.value=1;floor.uniforms.uRing.value=99;scene.add(floor.mesh,createTaiwanRing()) // the round ring moves far off; Taiwan takes its place
 const fall=createDrop({still,onLand:floor.ripple})

 const focus=new T.Vector3(0,.45,0),ELEV=.75,CAM=40
 let bearing=2,spin=still?0:.18,drag=null,size=[0,0],visible=false,raf=0,last=0
 function fit(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(w===size[0]&&h===size[1])return
  size=[w,h];renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false)
  const span=5;camera.top=span/2;camera.bottom=-span/2;camera.left=-span*w/(2*h);camera.right=-camera.left;camera.updateProjectionMatrix()
 }
 function draw(dt){
  fit();fall.step(dt);floor.step(dt);fall.pose(bike,0,0,0)
  if(!drag)bearing+=dt*spin
  const flat=Math.cos(ELEV)*CAM
  camera.position.set(Math.sin(bearing)*flat,focus.y+Math.sin(ELEV)*CAM,Math.cos(bearing)*flat);camera.lookAt(focus)
  renderer.render(scene,camera)
 }
 function tick(now){
  raf=0;const dt=last?Math.min((now-last)/1000,.05):0;last=now
  draw(dt)
  if(!stage.classList.contains('live'))stage.classList.add('live')
  // Reduced motion draws only when something changes (a drag); otherwise keep going while on screen.
  if(visible&&(!still||drag))raf=requestAnimationFrame(tick)
 }
 const run=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)run()}).observe(stage)
 document.addEventListener('visibilitychange',()=>{visible=!document.hidden&&stage.getBoundingClientRect().bottom>0;if(visible)run()})

 // Drag sideways to spin; a flick keeps turning and eases back to the slow orbit.
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,b:bearing,t:performance.now()};canvas.setPointerCapture(e.pointerId);run()})
 canvas.addEventListener('pointermove',e=>{
  if(!drag)return
  const b=drag.b-(e.clientX-drag.x)*.012,now=performance.now()
  spin=(b-bearing)/Math.max((now-drag.t)/1000,.016);drag.t=now;bearing=b;if(still)run()
 })
 canvas.addEventListener('lostpointercapture',()=>{drag=null;if(still)spin=0;else{spin=T.MathUtils.clamp(spin,-6,6);ease()}})
 function ease(){if(drag||still)return;spin+=(.18-spin)*.04;if(Math.abs(spin-.18)>.01)setTimeout(ease,16)}
 run()
}
