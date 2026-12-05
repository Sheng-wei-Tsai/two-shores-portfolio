// Knockable street props: plastic stools, tyres, cones and wheelie bins the bike can push around.
// Physics runs only while something moves, so an idle street costs nothing.
import * as T from 'three'
import * as C from 'cannon-es'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const GROUND = .03 // top of the diorama table

export function clean(g){
 for(const key of Object.keys(g.attributes))if(!['position','normal','uv'].includes(key))g.deleteAttribute(key)
 if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
 return g
}

// Merge meshes into one group per material, centred on their bounding box.
function bake(meshes,{keep=false}={}){
 const box=new T.Box3()
 meshes.forEach(m=>{m.updateWorldMatrix(true,false);box.expandByObject(m)})
 const centre=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
 const toLocal=new T.Matrix4().makeTranslation(-centre.x,-centre.y,-centre.z),byMat=new Map()
 for(const m of meshes){
  const g=clean((m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(toLocal,m.matrixWorld)))
  if(!byMat.has(m.material))byMat.set(m.material,[])
  byMat.get(m.material).push(g)
  if(!keep)m.removeFromParent()
 }
 const group=new T.Group()
 for(const [mat,gs] of byMat){const mesh=new T.Mesh(mergeGeometries(gs),mat);mesh.castShadow=mesh.receiveShadow=true;group.add(mesh)}
 group.position.copy(centre)
 return {group,size}
}

function built(parts){
 const group=new T.Group(),box=new T.Box3()
 for(const [geo,color,y] of parts){
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.7}));mesh.position.y=y;mesh.castShadow=mesh.receiveShadow=true;group.add(mesh)
 }
 box.setFromObject(group)
 const centre=box.getCenter(new T.Vector3());group.children.forEach(m=>m.position.sub(centre))
 return {group,size:box.getSize(new T.Vector3())}
}

export function createProps(scene,model){
 const world=new C.World({gravity:new C.Vec3(0,-9.8,0),allowSleep:true})
 world.broadphase=new C.SAPBroadphase(world)
 world.defaultContactMaterial.friction=.45
 world.defaultContactMaterial.restitution=.2
 const fixed=(sx,sy,sz,x,y,z)=>{const b=new C.Body({type:C.Body.STATIC,shape:new C.Box(new C.Vec3(sx/2,sy/2,sz/2))});b.position.set(x,y,z);world.addBody(b)}
 fixed(56.7,1,12.4,8.66,GROUND-.5,0)   // diorama table top
 fixed(400,1,400,0,-1.19,0)            // studio floor under the table
 fixed(16.2,.25,.18,-.35,.15,.42)      // Taiwan kerb
 fixed(16.8,.25,5.7,0,.13,-2.48)       // arcade pavement
 fixed(10.9,.22,5.45,-14.25,.12,-2.7)  // cinema footpath
 fixed(20,.22,5.45,27,.12,-2.7)        // Brisbane footpath
 fixed(8.4,.9,.1,12.94,.45,.99)        // bridge railings
 fixed(8.4,.9,.1,12.94,.45,6.09)

 const props=[]
 function add({group,size},x,z,{mass=1,shape,yaw=0,y}={}){
  group.position.set(x,y??GROUND+size.y/2+.002,z);group.rotation.y=yaw;scene.add(group)
  const body=new C.Body({mass,shape:shape??new C.Box(new C.Vec3(size.x/2,size.y/2,size.z/2)),linearDamping:.12,angularDamping:.25,sleepSpeedLimit:.15,sleepTimeLimit:.4})
  body.position.copy(group.position);body.quaternion.copy(group.quaternion);world.addBody(body);body.sleep()
  props.push({group,body,home:[group.position.clone(),group.quaternion.clone()]})
 }
 const clone=p=>({group:p.group.clone(),size:p.size})

 // Red plastic stools already standing in the street become physical; one also serves as a template.
 const meshes=[];model.traverse(o=>o.isMesh&&meshes.push(o))
 const seats=meshes.filter(o=>/^Red.?stool.?seat/i.test(o.name)),legs=meshes.filter(o=>/^Stool.?leg/i.test(o.name))
 const pos=o=>o.getWorldPosition(new T.Vector3())
 let stool=null
 for(const seat of seats){
  const s=pos(seat),own=legs.filter(l=>{const p=pos(l);return Math.hypot(p.x-s.x,p.z-s.z)<.4})
  const baked=bake([seat,...own]);if(!stool)stool=baked
  add(baked,baked.group.position.x,baked.group.position.z,{mass:.8})
 }
 const tyreMesh=meshes.find(o=>/^Spare.?tyre/i.test(o.name))
 const tyre=tyreMesh&&bake([tyreMesh],{keep:true})
 const cone=built([[new T.BoxGeometry(.38,.04,.38),0xd9582b,.02],[new T.ConeGeometry(.15,.5,16),0xe8692f,.29],[new T.CylinderGeometry(.095,.11,.07,16),0xf4efe4,.25]])
 const bin=built([[new T.BoxGeometry(.46,.82,.52),0x2f6a45,.41],[new T.BoxGeometry(.5,.06,.58),0xc23b2d,.85],[new T.CylinderGeometry(.06,.06,.5,10).rotateX(Math.PI/2),0x1d1f1f,.06]])
 const coneShape=new C.Cylinder(.05,.19,.54,10)

 if(stool)for(const [x,z,yaw] of [[-9.6,3.1,.3],[-9,3.8,-.5],[2.7,2.5,.2],[3.1,3.1,-.4],[2.4,3.9,.2],[-16.5,4.4,.9]])add(clone(stool),x,z,{mass:.8,yaw})
 if(tyre){
  const t=tyre.size,shape=new C.Cylinder(t.x/2,t.x/2,t.y,12)
  for(const [x,z,level] of [[7.4,1.3,0],[7.4,1.3,1],[4.2,4.6,0]])add(clone(tyre),x,z,{mass:2,shape,y:GROUND+t.y*(level+.5)+.002})
 }
 for(const [x,z] of [[-15,2.5],[-14,2.5],[-13,2.5],[19,3],[19.8,3.6],[20.6,4.2],[33.5,2.8]])add(clone(cone),x,z,{mass:.5,shape:coneShape})
 for(const [x,z,yaw] of [[24.4,.4,0],[25,.4,.1],[32.6,.4,-.1]])add(clone(bin),x,z,{mass:3,yaw})

 // The bike is a kinematic box: it shoves props aside without being stopped by them.
 const bikeBody=new C.Body({type:C.Body.KINEMATIC,shape:new C.Box(new C.Vec3(.95,.55,.26)),allowSleep:false})
 world.addBody(bikeBody)
 const up=new C.Vec3(0,1,0)

 return {
  props,bikeBody,
  onHit(fn){bikeBody.addEventListener('collide',e=>{
   const v=Math.abs(e.contact.getImpactVelocityAlongNormal());if(v<.6||e.body.type!==C.Body.DYNAMIC)return
   // A little hop and spin so props tumble instead of sliding like crates.
   const b=e.body,r=()=>(Math.random()-.5)*v*2.2
   b.velocity.y+=Math.min(3,v*.45);b.angularVelocity.set(b.angularVelocity.x+r(),b.angularVelocity.y+r()*.5,b.angularVelocity.z+r())
   fn(v)
  })},
  // Returns true when anything moved, so the caller knows to render.
  step(dt,bike,speed,heading){
   const moving=Math.abs(speed)>.01
   bikeBody.position.set(bike.position.x,.6,bike.position.z)
   bikeBody.quaternion.setFromAxisAngle(up,heading)
   bikeBody.velocity.set(Math.cos(heading)*speed,0,-Math.sin(heading)*speed)
   const active=props.some(p=>p.body.sleepState!==C.Body.SLEEPING)
   if(!moving&&!active)return false
   world.step(1/60,dt,4)
   for(const p of props){
    if(p.body.position.y<-2)p.body.sleep() // fell off the table: leave it lying on the floor
    p.group.position.copy(p.body.position);p.group.quaternion.copy(p.body.quaternion)
   }
   return true
  },
  reset(){
   for(const p of props){
    const [pos,quat]=p.home
    p.body.position.copy(pos);p.body.quaternion.copy(quat);p.body.velocity.setZero();p.body.angularVelocity.setZero();p.body.sleep()
    p.group.position.copy(pos);p.group.quaternion.copy(quat)
   }
  }
 }
}
