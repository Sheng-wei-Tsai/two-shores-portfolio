// The opening: Henry and his Wolf125 drop out of the sky into an empty dark space while the world
// downloads. A faint grid and a loading ring lie on the floor. Start sends the ring sweeping out
// across the floor, and the island appears inside it, from the bike out to the horizon.
//
// The void shares the ride's scene and orthographic camera, so the hand-over is seamless: the
// world is simply hidden until Start, then clipped to a growing circle by clipWorld()'s shader patch.
import * as T from 'three'

// The ride's orthographic view height for a canvas w × h (before zoom).
export const viewSpan=(w,h)=>Math.max(w<650?9.4:14.9,(w<650?12.4:21.5)*h/w)

// Shared by every clipped material: nothing farther than uReveal from uRevealAt is drawn.
export const clip={uReveal:{value:0},uRevealAt:{value:new T.Vector2()}}
const DONE=5e4 // past this the clip and the edge glow are off

// Give every material in the scene (except those under `keep`, the bike) the reveal clip and an
// orange glow along the cut. Materials the bike shares with the world are cloned for the bike first.
export function clipWorld(scene,keep){
 const mine=new Set();keep.traverse(o=>mine.add(o))
 const mats=o=>o.material?[o.material].flat():[]
 const world=new Set();scene.traverse(o=>{if(!mine.has(o))mats(o).forEach(m=>world.add(m))})
 keep.traverse(o=>{if(mats(o).some(m=>world.has(m)))o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone()})
 const MAIN=/void\s+main\s*\(\s*\)\s*\{/
 for(const m of world){
  if(m.isRawShaderMaterial)continue
  const before=m.onBeforeCompile,key=m.customProgramCacheKey
  m.onBeforeCompile=(s,r)=>{
   before.call(m,s,r);Object.assign(s.uniforms,clip)
   s.vertexShader=s.vertexShader.replace(MAIN,`varying vec3 vRevealW;
void main(){
 {vec4 w=vec4(position,1.);
 #ifdef USE_INSTANCING
  w=instanceMatrix*w;
 #endif
 vRevealW=(modelMatrix*w).xyz;}`)
   const f=s.fragmentShader.replace(MAIN,`uniform float uReveal;uniform vec2 uRevealAt;varying vec3 vRevealW;
void main(){
 float revealD=distance(vRevealW.xz,uRevealAt);if(revealD>uReveal)discard;`),end=f.lastIndexOf('}')
   s.fragmentShader=f.slice(0,end)+' gl_FragColor.rgb+=vec3(1.,.5,.18)*smoothstep(.6,0.,uReveal-revealD)*step(uReveal,1e4)*.7;\n'+f.slice(end)
  }
  m.customProgramCacheKey=()=>key.call(m)+'|reveal'
  m.needsUpdate=true
 }
 clip.uReveal.value=DONE
}

const VOID=new T.Color(0x0e1114)
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
const TURN=still?.01:.7,SWEEP=still?.01:1.5 // seconds
const ease=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2
const floorVert=`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
// A faint 2 m grid fading out with distance, the loading arc, a ripple where the bike lands, and
// (once the sweep starts) nothing inside the ring, where the world now shows.
const floorFrag=`uniform float uProgress,uRing,uWave,uFade,uSweep;varying vec2 vP;
float grid(vec2 p){vec2 g=abs(fract(p-.5)-.5)/fwidth(p);return 1.-min(min(g.x,g.y),1.);}
void main(){
 float r=length(vP);
 if(uSweep>.5&&r<uRing-.03)discard;
 float wave=uWave<0.?0.:exp(-abs(r-uWave)*3.)*max(0.,1.-uWave/9.);
 float g=grid(vP/2.)*(.07+wave*.5)*smoothstep(30.,3.,r-uSweep*uRing);
 float dots=(1.-smoothstep(.05,.09,length(fract(vP/2.+.5)-.5)*2.))*.18*smoothstep(30.,3.,r-uSweep*uRing);
 float a=fract(atan(vP.x,vP.y)/6.2831853+.5);
 float d=abs(r-uRing),band=1.-smoothstep(.03,.03+fwidth(r)*1.5,d);
 float lit=uSweep>.5?1.:step(a,uProgress);
 vec3 col=vec3(.62,.68,.74)*(g+dots)+vec3(1.,.70,.42)*(band*(.12+.88*lit)+exp(-d*5.)*.45*lit);
 gl_FragColor=vec4(col*uFade,1.);
}`

export function createIntro3d({renderer,scene,camera,sun,bike,at}){
 const [x,y,z]=at
 const group=new T.Group();group.position.set(x,y-.03,z);scene.add(group)
 const floorU={uProgress:{value:0},uRing:{value:2.6},uWave:{value:-1},uFade:{value:1},uSweep:{value:0}}
 const floor=new T.Mesh(new T.PlaneGeometry(160,160).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:floorU,vertexShader:floorVert,fragmentShader:floorFrag,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}))
 floor.position.y=.01;floor.renderOrder=-1;group.add(floor)

 // Everything but the bike, the lights and the void stays hidden until Start.
 const keep=new Set([bike,group,sun.target]),held=new Set()
 function hold(){for(const o of scene.children)if(!keep.has(o)&&!o.isLight&&o.visible){o.visible=false;held.add(o)}}
 hold()

 const voidBg=VOID.clone();let sky=null
 const focus=new T.Vector3(x,y+.55,z),HEIGHT=15,GRAVITY=34
 let bearing=.4+2.4,elev=.6,zoom=2.3,phase=still?'idle':'wait',clock=0,vy=0,drop=still?0:HEIGHT,squash=0,squashV=0,progress=0,shown=0
 let goal=null,from=null,done=null,size=[0,0]
 const api={active:true,hold,progress(f){progress=Math.max(progress,Math.min(f,1))},reveal}

 function fit(){
  const c=renderer.domElement,w=c.clientWidth,h=c.clientHeight
  if(w===size[0]&&h===size[1])return
  size=[w,h];renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(w,h,false)
  const s=viewSpan(w,h);camera.top=s/2;camera.bottom=-s/2;camera.left=-s*w/(2*h);camera.right=-camera.left
 }
 function step(dt){
  clock+=dt
  // The fall: gravity, a bounce or two, the suspension squashing on each landing.
  if(phase==='wait'&&clock>.35)phase='fall'
  if(phase==='fall'){
   vy-=GRAVITY*dt;drop+=vy*dt
   if(drop<=0){
    drop=0;squashV+=vy*.045
    if(floorU.uWave.value<0)floorU.uWave.value=0
    if(vy<-4)vy*=-.27;else{vy=0;phase='idle'}
   }
  }
  squashV+=(-squash*260-squashV*13)*dt;squash=Math.max(-.22,squash+squashV*dt)
  if(floorU.uWave.value>=0){floorU.uWave.value+=dt*10;if(floorU.uWave.value>9)floorU.uWave.value=-1}
  bike.position.set(x,y+drop,z)
  bike.rotation.set(0,drop/HEIGHT*2.6,0)
  bike.scale.set(1-squash*.45,1+squash,1-squash*.45)
  shown+=(progress-shown)*Math.min(1,dt*6);floorU.uProgress.value=shown
  // A slow turn round the bike while it waits.
  if(phase!=='reveal')bearing+=dt*(still?0:.09)
  else{
   // First the camera swings to the ride's own angle, which already looks over the nearby
   // roofs; then the ring sweeps out while the camera pulls back to the ride's zoom.
   const t=clock-from.t,turn=ease(Math.min(t/TURN,1)),k=T.MathUtils.clamp((t-TURN*.75)/SWEEP,0,1),e=ease(k)
   bearing=from.bearing+(goal.bearing-from.bearing)*turn;elev=from.elev+(goal.elev-from.elev)*turn
   const R=2.6+250*k*k
   clip.uReveal.value=R;floorU.uRing.value=R
   floorU.uFade.value=1-T.MathUtils.smoothstep(k,.55,1)
   zoom=from.zoom+(1-from.zoom)*e;focus.lerpVectors(from.focus,goal.focus,turn)
   voidBg.lerpColors(VOID,sky??VOID,T.MathUtils.smoothstep(k,.05,.7))
   if(k>=1)finish()
  }
 }
 function finish(){
  clip.uReveal.value=DONE;group.removeFromParent();camera.zoom=1;camera.updateProjectionMatrix()
  bike.scale.set(1,1,1);bike.position.y=y;if(sky)scene.background=sky
  api.active=false;done()
 }
 function reveal(to){
  return new Promise(resolve=>{
   done=resolve;goal=to
   const d=Math.atan2(Math.sin(to.bearing-bearing),Math.cos(to.bearing-bearing));bearing=to.bearing-d
   from={t:clock,bearing,elev,zoom,focus:focus.clone()}
   clip.uRevealAt.value.set(x,z);clip.uReveal.value=2.6
   for(const o of held)o.visible=true;held.clear()
   floorU.uSweep.value=1;phase='reveal'
   if(drop>0){drop=0;vy=0}
  })
 }
 let last=0
 function tick(now){
  if(!api.active)return
  const dt=last?Math.min((now-last)/1000,.05):0;last=now
  fit();step(dt)
  if(!api.active)return
  // The ride's lighting() may set the sky any time; keep it for the reveal and show the void.
  if(scene.background!==voidBg){sky=scene.background;scene.background=voidBg}
  const CAM=50,flat=Math.cos(elev)*CAM
  camera.position.set(focus.x+Math.sin(bearing)*flat,focus.y+Math.sin(elev)*CAM,focus.z+Math.cos(bearing)*flat);camera.lookAt(focus)
  camera.zoom=zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld()
  sun.target.position.copy(focus);sun.position.copy(focus).add(new T.Vector3(-4,10,8.5))
  renderer.render(scene,camera)
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
 return api
}
