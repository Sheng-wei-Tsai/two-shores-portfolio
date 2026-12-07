// The river ferry Jacaranda: a low white catamaran with a jacaranda-purple stripe, zigzagging across
// the Brisbane River's south reach between two pontoons, bobbing, with a foam wake behind it. It is on
// the water, so the bike never meets it. The timetable and the sailing are in src/ferry-mix.js; the name
// is made up, with no operator's livery.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { box, slab } from './truck.js'
import { ferryAt, inService, SEA, PONTOONS, CYCLE, NIGHT_T } from './ferry-mix.js'

const WHITE='#f4f3ee',PURPLE='#8a6cc8',DARK='#2b2d30',GREY='#8f9496',DECK='#b9b1a3'

function hullGeometry(){
 const parts=[]
 for(const side of [-.78,.78]){
  parts.push(box(5.1,.5,.5,-.2,0,side,WHITE))                        // a hull
  parts.push(new T.CylinderGeometry(.25,.25,.5,4,1).rotateY(Math.PI/4).scale(1.1,1,1).translate(2.35,0,side)) // its bow
 }
 // the bows are plain white: give them the vertex colours the boxes have
 for(const g of parts)if(!g.attributes.color){const n=g.attributes.position.count,a=new Float32Array(n*3).fill(.95);g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv')}
 const fix=parts.map(g=>g.index?g.toNonIndexed():g)
 return mergeGeometries([...fix,
  slab([-2.7,2.3],[.25,.38],1.05,DECK),                             // deck
  slab([-1.5,1.7],[.38,.82],.95,WHITE),                             // cabin, below the windows
  slab([-1.51,1.71],[.4,.52],.96,PURPLE),                           // the jacaranda stripe
  slab([-1.5,1.7],[1.3,1.48],.95,WHITE),                            // above the windows
  slab([-1.7,1.85],[1.48,1.56],1.0,WHITE),                          // roof
  slab([.75,1.6],[1.56,1.95],.55,WHITE),                            // wheelhouse
  slab([1.6,1.62],[1.62,1.88],.5,'#2c4a63'),                         // its windscreen
  box(.05,.5,2.0,-2.65,.65,0,GREY),                                // stern rail
  box(.08,.08,.08,-1.8,1.6,.9,'#d33a2c'),box(.08,.08,.08,-1.8,1.6,-.9,'#2f9d58'), // nav lights
 ])
}

// "Jacaranda" on both sides of the cabin.
function nameGeometry(){
 const c=document.createElement('canvas');c.width=512;c.height=96
 const g=c.getContext('2d');g.fillStyle=WHITE;g.fillRect(0,0,512,96)
 g.fillStyle='#5d3f9a';g.textAlign='center';g.textBaseline='middle';g.font='italic bold 64px Georgia,"Times New Roman",serif';g.fillText('Jacaranda',256,50)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const right=new T.PlaneGeometry(1.6,.3).translate(.1,.67,.955),left=new T.PlaneGeometry(1.6,.3).rotateY(Math.PI).translate(.1,.67,-.955)
 return [mergeGeometries([right,left]),new T.MeshStandardMaterial({map:tex,roughness:.6})]
}

// A pontoon: a float, a small shelter and a rail along the river side. [x0, x1, z0, z1]; side: which
// way the river is (+1 east).
function pontoonGeometry([x0,x1,z0,z1],side){
 const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,l=z1-z0,edge=side>0?x1-.05:x0+.05,back=side>0?x0+.15:x1-.15
 const g=[box(w,.3,l,cx,SEA+.12,cz,'#9da3a5'),box(w,.04,l,cx,SEA+.29,cz,DECK)]
 for(const z of [z0+.2,z1-.2,cz])g.push(box(.05,.9,.05,edge,SEA+.75,z,GREY))
 g.push(box(.05,.05,l-.4,edge,SEA+1.18,cz,GREY))
 for(const z of [cz-1.2,cz+1.2])g.push(box(.08,2.1,.08,back,SEA+1.35,z,WHITE))
 g.push(box(w+.2,.08,3,cx,SEA+2.42,cz,PURPLE))
 return mergeGeometries(g)
}

export function createFerry({scene}){
 const group=new T.Group();group.name='Ferry';scene.add(group)
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,flatShading:true})
 const boat=new T.Group(),hull=new T.Mesh(hullGeometry(),mat),[ng,nm]=nameGeometry()
 const glass=new T.MeshStandardMaterial({color:'#2c4a63',emissive:'#ffd89a',emissiveIntensity:0,roughness:.3})
 const windows=new T.Mesh(new T.BoxGeometry(3.1,.46,1.92).translate(.1,1.06,0),glass)
 for(const m of [hull,windows,new T.Mesh(ng,nm)]){m.castShadow=m.receiveShadow=true;boat.add(m)}
 group.add(boat)
 const piers=new T.Mesh(mergeGeometries([pontoonGeometry(PONTOONS[0],1),pontoonGeometry(PONTOONS[1],-1)]),mat)
 piers.castShadow=piers.receiveShadow=true;group.add(piers)

 // The wake: two thin bands of foam spreading from the sterns in a V, clear water between, widening and
 // fading over six seconds. Four vertices a row: left band outer and inner edge, right band inner and outer.
 const KEEP=30,EVERY=.2,AGE=KEEP*EVERY
 const pos=new Float32Array(KEEP*4*3),col=new Float32Array(KEEP*4*4),idx=[]
 for(let i=0;i<KEEP-1;i++){const a=i*4,b=a+4;idx.push(a,a+1,b,a+1,b+1,b,a+2,a+3,b+2,a+3,b+3,b+2)}
 const wg=new T.BufferGeometry();wg.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));wg.setAttribute('color',new T.BufferAttribute(col,4).setUsage(T.DynamicDrawUsage));wg.setIndex(idx)
 const wake=new T.Mesh(wg,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide}))
 wake.frustumCulled=false;wake.renderOrder=1;group.add(wake)
 const trail=[];let since=0

 let t=-1,clock=0
 // hour: Brisbane hour; visible: Brisbane in view; reduced: no bobbing.
 function step(dt,{hour,visible=true,reduced=false}){
  group.visible=visible
  if(!visible)return false
  const service=inService(hour)
  if(t<0)t=service?Math.random()*CYCLE:NIGHT_T
  // Out of service it finishes its crossing and stays moored at the west pontoon.
  const p0=ferryAt(t),moored=!service&&p0.at===0&&p0.phase==='dwell'
  if(moored)t=NIGHT_T;else t+=dt
  clock+=dt
  const p=ferryAt(t),bob=reduced?0:Math.sin(clock*1.3)*.035
  boat.position.set(p.x,SEA+.12+bob,p.z);boat.rotation.set(reduced?0:Math.sin(clock*1.1)*.02,p.h,reduced?0:Math.sin(clock*.9)*.015,'YXZ')
  glass.emissiveIntensity=service&&(hour>=17.5||hour<7)?.9:0

  // The wake: lay a sample every 0.2 s while it is under way; age the rest.
  const fx=Math.cos(p.h),fz=-Math.sin(p.h)
  since+=dt
  if(p.moving&&p.phase==='sail'&&since>=EVERY){since=0;trail.unshift({x:p.x-fx*2.7,z:p.z-fz*2.7,h:p.h,age:0});if(trail.length>KEEP)trail.pop()}
  for(const s of trail)s.age+=dt
  while(trail.length&&trail[trail.length-1].age>AGE)trail.pop()
  const n=trail.length
  for(let i=0;i<KEEP;i++){
   const s=trail[Math.min(i,n-1)]
   if(!s){col.fill(0);break}
   const k=s.age/AGE,w=.8+k*2.2,band=.18+k*.35,rx=Math.sin(s.h),rz=Math.cos(s.h),a=i<n?.75*(1-k)**1.5*(i===0?.3:1):0,y=SEA+.02
   const at=d=>[s.x+rx*d,y,s.z+rz*d]
   pos.set([...at(-w),...at(-w+band),...at(w-band),...at(w)],i*12)
   col.set([1,1,1,a,1,1,1,0,1,1,1,0,1,1,1,a],i*16)
  }
  wg.attributes.position.needsUpdate=true;wg.attributes.color.needsUpdate=true
  return p.moving||n>0
 }
 return {group,step,get state(){const p=ferryAt(t);return {x:+p.x.toFixed(1),z:+p.z.toFixed(1),phase:p.phase,at:p.at,t:+t.toFixed(1)}},jump(s){t=s}}
}
