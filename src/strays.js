// Street cats and 土狗 that wander round their corner of the island. They move with simple physics
// (steering, gravity, a bump when something pushes them), keep out of walls, scatter when the bike
// revs close, and the bike always brakes for them, so nobody gets hurt.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Low-poly parts in the animal's own frame: +x forward, +y up, +z to its right.
function part(geo,x,y,z,color,rz=0){
 geo=geo.toNonIndexed();if(rz)geo.rotateZ(rz);geo.translate(x,y,z)
 const c=new T.Color(color),n=geo.attributes.position.count,a=new Float32Array(n*3)
 for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3)
 geo.setAttribute('color',new T.BufferAttribute(a,3));geo.deleteAttribute('uv');return geo
}
const box=(w,h,d,x,y,z,c,rz)=>part(new T.BoxGeometry(w,h,d),x,y,z,c,rz)
const ear=(r,h,x,y,z,c)=>part(new T.ConeGeometry(r,h,4),x,y,z,c)

// Coats: [main, second, belly/paws]
const CATS={tabby:['#d9893b','#a8551f','#f3dcc0'],calico:['#f2ece2','#d27a33','#2b2522'],tuxedo:['#242222','#242222','#f4f1ea'],grey:['#8d8c8a','#5f5e5c','#dcdad5']}
const DOGS={tan:['#c99a5c','#2a2420','#ecd6b0'],black:['#2a2725','#1d1b1a','#c9a678'],white:['#efe8da','#c58a4a','#f7f2e8']}

function build(kind,coat){
 const [a,b,c]=coat,eye='#1b1a18',body=[],legs=[[],[]],tail=[]
 if(kind==='cat'){
  body.push(box(.46,.18,.2,0,.27,0,a),box(.3,.05,.16,-.02,.18,0,c),box(.09,.181,.205,.06,.27,0,b),box(.09,.181,.205,-.12,.27,0,b))
  body.push(box(.18,.16,.18,.29,.4,0,a),box(.07,.06,.12,.39,.36,0,c),box(.012,.03,.03,.381,.43,-.05,eye),box(.012,.03,.03,.381,.43,.05,eye))
  body.push(ear(.045,.08,.28,.51,-.055,b),ear(.045,.08,.28,.51,.055,b))
  for(const [x,z,s] of [[.15,-.065,0],[-.16,.065,0],[.15,.065,1],[-.16,-.065,1]])legs[s].push(box(.055,.2,.055,x,.1,z,s?c:a),box(.06,.03,.07,x+.01,.015,z,c))
  tail.push(box(.04,.04,.36,0,0,0,b))
 }else{
  body.push(box(.62,.24,.25,0,.43,0,a),box(.42,.06,.2,0,.31,0,c),box(.2,.24,.27,.22,.47,0,a))
  body.push(box(.22,.2,.2,.42,.62,0,a),box(.13,.1,.12,.56,.57,0,c),box(.03,.04,.06,.63,.6,0,eye))
  body.push(box(.012,.035,.035,.531,.66,-.06,eye),box(.012,.035,.035,.531,.66,.06,eye))
  body.push(ear(.05,.12,.4,.77,-.065,b===a?a:b),ear(.05,.12,.4,.77,.065,b===a?a:b))
  for(const [x,z,s] of [[.22,-.08,0],[-.22,.08,0],[.22,.08,1],[-.22,-.08,1]])legs[s].push(box(.08,.32,.08,x,.16,z,a),box(.09,.04,.1,x+.01,.02,z,c))
  tail.push(box(.05,.05,.3,0,0,0,a))
 }
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,flatShading:true})
 const mesh=g=>{const m=new T.Mesh(mergeGeometries(g),mat);m.castShadow=true;m.receiveShadow=true;return m}
 const root=new T.Group(),torso=new T.Group(),legA=mesh(legs[0]),legB=mesh(legs[1]),trunk=mesh(body)
 const tailPivot=new T.Group(),tailMesh=mesh(tail)
 tailMesh.position.set(0,0,0);tailMesh.rotation.y=Math.PI/2;tailMesh.position.x=-.15 // runs back from the pivot
 tailPivot.add(tailMesh);tailPivot.position.set(kind==='cat'?-.22:-.3,kind==='cat'?.32:.52,0)
 torso.add(trunk,tailPivot);root.add(torso,legA,legB)
 return {root,torso,legA,legB,tail:tailPivot}
}

// Where they live, in ride ground coordinates [x, z] (each wanders a few metres round home).
const HOMES=[
 ['cat','tabby',-31,1.4],['cat','tuxedo',-12,1.3],['dog','tan',2,5.2],['cat','grey',-96,13.6],
 ['dog','black',-92,22.3],['cat','calico',-112,-9],['dog','white',-8,9.4],['dog','tan',-56,24],
 ['cat','tabby',26,18],['cat','calico',-74,26],['dog','black',22,8.5],['cat','grey',-58,13],
 ['dog','white',121,128],['cat','tuxedo',35,129.5],['dog','tan',96,118.6]
]

export function createStrays({scene,ground,free}){
 const group=new T.Group();group.name='Strays';scene.add(group)
 const list=[]
 for(const [kind,coat,hx,hz] of HOMES){
  let x=hx,z=hz
  for(let r=0;!free(x,z)&&r<6;r+=.5)for(let a=0;a<6.28&&!free(x,z);a+=.5){x=hx+Math.cos(a)*r;z=hz+Math.sin(a)*r}
  if(!free(x,z))continue
  const m=build(kind,(kind==='cat'?CATS:DOGS)[coat]);group.add(m.root)
  const cat=kind==='cat'
  list.push({...m,cat,home:[x,z],x,z,y:0,vx:0,vz:0,vy:0,heading:Math.random()*6.28,state:'sit',timer:1+Math.random()*4,target:null,gait:Math.random()*6,r:cat?.22:.32,
   walk:cat?.55:.75,run:cat?2.6:2.2,roam:cat?3.5:5,seed:Math.random()*100})
  m.root.position.set(x,ground.height(x,z),z)
 }
 const pick=a=>{for(let k=0;k<8;k++){const ang=Math.random()*6.28,d=Math.random()*a.roam,x=a.home[0]+Math.cos(ang)*d,z=a.home[1]+Math.sin(ang)*d;if(free(x,z))return [x,z]}return a.home}

 // Distance along the bike's path to the nearest animal in it (moving forward or back), or null.
 function ahead(x,z,heading,speed){
  const dx=Math.cos(heading),dz=-Math.sin(heading),dir=speed<-.02?-1:1
  let best=null
  for(const a of list){
   const ox=a.x-x,oz=a.z-z,along=(ox*dx+oz*dz)*dir,side=Math.abs(ox*dz-oz*dx)
   if(along>0&&along<6&&side<.55+a.r){const d=along-(dir>0?.8:.75)-a.r;if(best===null||d<best)best=d}
  }
  return best
 }

 function step(dt,{x:bx,z:by},speed,heading,gas,clock){
  if(!dt)return false
  let busy=false
  const bdx=Math.cos(heading),bdz=-Math.sin(heading)
  for(const a of list){
   const ox=a.x-bx,oz=a.z-by,dist=Math.hypot(ox,oz)
   if(dist>40&&a.state!=='flee')continue // (a flee always finishes, wherever the bike is) // far away: stay put until the bike comes back
   busy=true
   a.timer-=dt
   // A bike coming at them fast, or revving right beside them: scatter away from it.
   const coming=speed>1.2&&dist<5&&(ox*bdx+oz*bdz)>0,revving=gas>0&&dist<2.6
   if((coming||revving)&&a.state!=='flee'){a.state='flee';a.timer=1.2+Math.random()*.8;if(a.cat&&a.y<.01)a.vy=1.6}
   if(a.timer<=0){
    if(a.state==='flee'||a.state==='walk'||a.state==='visit'){a.state='sit';a.timer=2+Math.random()*5;a.from=null}
    else if(!a.cat&&dist<6&&Math.abs(speed)<.2&&Math.random()<.5){a.state='visit';a.timer=4} // dogs come to say hello
    else{a.state='walk';a.target=pick(a);a.timer=6}
   }
   // Desired velocity for the state; the animal accelerates toward it (no instant turns).
   let wx=0,wz=0
   if(a.state==='flee'){const fx=a.x-(a.from?.[0]??bx),fz=a.z-(a.from?.[1]??by),k=a.run/Math.max(Math.hypot(fx,fz),.01);wx=fx*k;wz=fz*k}
   else if(a.state==='walk'){const tx=a.target[0]-a.x,tz=a.target[1]-a.z,d=Math.hypot(tx,tz);if(d<.3){a.timer=0}else{wx=tx/d*a.walk;wz=tz/d*a.walk}}
   else if(a.state==='visit'){const d=dist-1.9;if(d>.1){wx=-ox/dist*a.walk;wz=-oz/dist*a.walk}}
   for(const b of list){if(b===a)continue;const sx=a.x-b.x,sz=a.z-b.z,d=Math.hypot(sx,sz),min=a.r+b.r+.15;if(d<min&&d>1e-4){wx+=sx/d*(min-d)*6;wz+=sz/d*(min-d)*6}}
   const acc=a.state==='flee'?9:3
   a.vx+=T.MathUtils.clamp(wx-a.vx,-acc*dt,acc*dt);a.vz+=T.MathUtils.clamp(wz-a.vz,-acc*dt,acc*dt)
   // The bike is solid: push them out of it and give them a gentle shove, never a hit.
   const along=T.MathUtils.clamp(ox*bdx+oz*bdz,-.75,.8),cx=bx+bdx*along,cz=by+bdz*along,px=a.x-cx,pz=a.z-cz,pd=Math.hypot(px,pz),reach=.42+a.r
   if(pd<reach){const nx=pd>1e-4?px/pd:-bdz,nz=pd>1e-4?pz/pd:bdx;a.x=cx+nx*reach;a.z=cz+nz*reach;a.vx=nx*1.6+bdx*speed*.5;a.vz=nz*1.6+bdz*speed*.5;if(a.y<.01)a.vy=1.3;a.state='flee';a.timer=1}
   // Move, sliding along walls instead of walking into them.
   const nx=a.x+a.vx*dt,nz=a.z+a.vz*dt
   if(free(nx,nz)){a.x=nx;a.z=nz}else if(free(nx,a.z)){a.x=nx;a.vz*=-.3}else if(free(a.x,nz)){a.z=nz;a.vx*=-.3}else{a.vx*=-.4;a.vz*=-.4;if(a.state==='walk')a.timer=0}
   a.vy-=9.8*dt;a.y=Math.max(0,a.y+a.vy*dt);if(a.y===0)a.vy=0
   // Face where they're going; the trot is the two diagonal leg pairs stepping in turn.
   const v=Math.hypot(a.vx,a.vz)
   if(v>.08)a.heading+=Math.atan2(Math.sin(Math.atan2(-a.vz,a.vx)-a.heading),Math.cos(Math.atan2(-a.vz,a.vx)-a.heading))*Math.min(1,dt*8)
   else if(a.state==='visit'){const want=Math.atan2(-(by-a.z),bx-a.x);a.heading+=Math.sin(want-a.heading)*Math.min(1,dt*3)}
   a.gait+=dt*(v*(a.cat?14:11))
   const stride=Math.min(v/a.walk,1.6)*(a.cat?.05:.07),lift=Math.min(v/a.walk,1.4)*(a.cat?.025:.035)
   a.legA.position.set(Math.sin(a.gait)*stride,Math.max(0,Math.cos(a.gait))*lift,0)
   a.legB.position.set(-Math.sin(a.gait)*stride,Math.max(0,-Math.cos(a.gait))*lift,0)
   const sitting=a.state==='sit'||(a.state==='visit'&&v<.1),t=clock+a.seed
   // Sitting: haunches down and head up; cats flick the tail, dogs wag it (fast when visiting).
   a.torso.rotation.z=T.MathUtils.damp(a.torso.rotation.z,sitting?.32:0,6,dt)
   a.torso.position.y=T.MathUtils.damp(a.torso.position.y,sitting?(a.cat?-.06:-.1):Math.abs(Math.sin(a.gait))*.012,6,dt)
   a.tail.rotation.set(0,a.cat?Math.sin(t*1.3)*.45:Math.sin(t*(a.state==='visit'?16:6))*.6,a.cat?-.9-Math.sin(t*.7)*.2:-1.1)
   a.root.position.set(a.x,ground.height(a.x,a.z)+a.y,a.z);a.root.rotation.y=a.heading
  }
  return busy
 }
 // Something big coming (the garbage truck): animals within r of (x, z) run from it.
 function scare(x,z,r=4){for(const a of list)if(Math.hypot(a.x-x,a.z-z)<r&&a.state!=='flee'){a.state='flee';a.timer=1.4+Math.random()*.6;a.from=[x,z]}}
 return {group,list,ahead,step,scare}
}
