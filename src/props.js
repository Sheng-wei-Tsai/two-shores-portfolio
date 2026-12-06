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

// A Brisbane wheelie bin: dark green body on two wheels, and a lid (red for rubbish, yellow for
// recycling) hinged at the back, so an ibis can tip it open. The front faces -z (the road).
function wheelie(lidColor){
 const group=new T.Group(),m=c=>new T.MeshStandardMaterial({color:c,roughness:.75})
 const body=new T.Mesh(new T.BoxGeometry(.58,.9,.68),m(0x2f5a3c));body.position.y=-.03
 const lid=new T.Mesh(new T.BoxGeometry(.62,.05,.74),m(lidColor));lid.position.set(0,.025,-.36)
 const hinge=new T.Group();hinge.position.set(0,.42,.36);hinge.add(lid)
 const wheels=new T.Mesh(new T.CylinderGeometry(.1,.1,.66,10).rotateZ(Math.PI/2),m(0x1d1f1f));wheels.position.set(0,-.38,.3)
 for(const o of [body,lid,wheels]){o.castShadow=o.receiveShadow=true}
 group.add(body,hinge,wheels)
 return {group,size:new T.Vector3(.62,.96,.74),lid:hinge}
}

// `place(x,z)` maps the street file's strip coordinates to the world (its Brisbane half sits on the
// Australian island).
// bins: [[x, z, 'red'|'yellow']] wheelie bins on the island ground (world coordinates).
export function createProps(scene,model,place=(x,z)=>[x,z],letters=[],bins=[]){
 const world=new C.World({gravity:new C.Vec3(0,-9.8,0),allowSleep:true})
 world.broadphase=new C.SAPBroadphase(world)
 world.defaultContactMaterial.friction=.45
 world.defaultContactMaterial.restitution=.2
 // cannon-es sizes a body's broadphase box when it is created, so flag it again after moving it.
 const ground=new C.Material('ground'),tyres=new C.Material('tyres')
 // Scooters grip the road, so a shove tips them over instead of sliding the whole row.
 world.addContactMaterial(new C.ContactMaterial(tyres,ground,{friction:1,restitution:.05}))
 world.addContactMaterial(new C.ContactMaterial(tyres,tyres,{friction:.3,restitution:.1}))
 const fixed=(sx,sy,sz,x,y,z)=>{const [wx,wz]=place(x,z),b=new C.Body({type:C.Body.STATIC,material:ground,shape:new C.Box(new C.Vec3(sx/2,sy/2,sz/2))});b.position.set(wx,y,wz);b.aabbNeedsUpdate=true;world.addBody(b)}
 fixed(50.9,1,12.4,-16.55,GROUND-.5,0)  // Taiwan street: Dexing East Road to the market
 fixed(20,1,12.4,27,GROUND-.5,0)       // Brisbane street
 fixed(8.4,1,5.1,12.94,GROUND-.5,3.56) // bridge deck
 const land=new C.Body({type:C.Body.STATIC,material:ground,shape:new C.Box(new C.Vec3(300,.5,300))})
 land.position.set(20,-.5,60);land.aabbNeedsUpdate=true;world.addBody(land) // island grass
 fixed(16.2,.25,.18,-.35,.15,.42)      // Taiwan kerb
 fixed(16.8,.25,5.7,0,.13,-2.48)       // arcade pavement
 fixed(10.9,.22,5.45,-14.25,.12,-2.7)  // cinema footpath
 fixed(22.25,.22,5.45,-30.795,.12,-2.7) // Dexing East Road arcade
 fixed(20,.22,5.45,27,.12,-2.7)        // Brisbane footpath
 fixed(8.4,.9,.1,12.94,.45,.99)        // bridge railings
 fixed(8.4,.9,.1,12.94,.45,6.09)

 const props=[]
 function add({group,size},x,z,{mass=1,shape,yaw=0,y,material}={}){
  group.position.set(x,y??GROUND+size.y/2+.002,z);group.rotation.y=yaw;scene.add(group)
  const body=new C.Body({mass,shape:shape??new C.Box(new C.Vec3(size.x/2,size.y/2,size.z/2)),material,linearDamping:.12,angularDamping:.25,sleepSpeedLimit:.15,sleepTimeLimit:.4})
  body.position.copy(group.position);body.quaternion.copy(group.quaternion);body.aabbNeedsUpdate=true;world.addBody(body);body.sleep()
  props.push({group,body,home:[group.position.clone(),group.quaternion.clone()]})
  return body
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
 // Breakfast-shop stools out in the Dexing East Road arcade, on the raised footpath.
 if(stool)for(const [x,z,yaw] of [[-41.2,-1.8,.2],[-40,-1.8,-.3],[-38.6,-1.8,.5]])add(clone(stool),x,z,{mass:.8,yaw,y:.222+stool.size.y/2})
 // Parked scooters nose-in at the kerb: knock the end one and the row goes over like dominoes.
 const holders=[];model.traverse(o=>!o.isMesh&&/^Parked.?scooter/i.test(o.name)&&holders.push(o))
 for(const h of holders){
  const parts=[];h.traverse(o=>o.isMesh&&parts.push(o))
  // A scooter on its stand balances on its tyres: a narrow box for the wheels and body, and a wide
  // one up at the handlebars, where each falling scooter catches the next.
  const baked=bake(parts),{y:tall,z:long}=baked.size
  const body=add(baked,baked.group.position.x,baked.group.position.z,{mass:6,material:tyres,shape:new C.Box(new C.Vec3(.12,tall/2,long/2))})
  body.addShape(new C.Box(new C.Vec3(.33,.06,.08)),new C.Vec3(0,tall/2-.34,-(long/2-.38)))
 }
 if(tyre){
  const t=tyre.size,shape=new C.Cylinder(t.x/2,t.x/2,t.y,12)
  for(const [x,z,level] of [[7.4,1.3,0],[7.4,1.3,1],[4.2,4.6,0]])add(clone(tyre),x,z,{mass:2,shape,y:GROUND+t.y*(level+.5)+.002})
 }
 for(const [x,z] of [[-15,2.5],[-14,2.5],[-13,2.5],[19,3],[19.8,3.6],[20.6,4.2],[33.5,2.8]])add(clone(cone),...place(x,z),{mass:.5,shape:coneShape})
 for(const [x,z,yaw] of [[24.4,.4,0],[25,.4,.1],[32.6,.4,-.1]])add(clone(bin),...place(x,z),{mass:3,yaw})

 // Brisbane's bins out on the kerb: knock them over and they stand back up on reset.
 const wheelies=bins.map(([x,z,lid])=>{const w=wheelie(lid==='yellow'?0xe8c23a:0xc23b2d);const body=add(w,x,z,{mass:3,y:w.size.y/2+.002});return {x,z,lid:w.lid,body,open:0}})

 // HENRY TSAI: each letter stands on the island grass (top at y 0) and topples when ridden into.
 for(const letter of letters){
  const baked=bake([letter])
  add(baked,baked.group.position.x,baked.group.position.z,{mass:2.2,y:baked.size.y/2+.002})
 }

 // The bike is a kinematic box: it shoves props aside without being stopped by them.
 const bikeBody=new C.Body({type:C.Body.KINEMATIC,shape:new C.Box(new C.Vec3(.95,.55,.26)),allowSleep:false})
 world.addBody(bikeBody)
 const up=new C.Vec3(0,1,0),movers=[]

 return {
  props,bikeBody,bins:wheelies,
  // Lids: open (0..1) for the bins an ibis is at, while the bin stands; they ease open and shut.
  lids(dt,at){for(const b of wheelies){const up=b.body.quaternion.vmult(new C.Vec3(0,1,0)).y>.9,want=up&&at(b)?1:0;b.open+=(want-b.open)*Math.min(1,dt*(want?3:5));b.lid.rotation.x=b.open*.7}},
  onHit(fn){bikeBody.addEventListener('collide',e=>{
   const v=Math.abs(e.contact.getImpactVelocityAlongNormal());if(v<.6||e.body.type!==C.Body.DYNAMIC)return
   // A hop, a tip away from the bike and a little spin, so props tumble instead of sliding like crates.
   // Heavy props (scooters) hop less and tip more, so a parked row falls like dominoes.
   const b=e.body,heavy=b.mass>4,r=()=>(Math.random()-.5)*v*(heavy?.6:2.2)
   const vx=bikeBody.velocity.x,vz=bikeBody.velocity.z,len=Math.hypot(vx,vz)||1,tip=v*(heavy?.6:.4)
   b.velocity.y+=Math.min(3,v*.45)/(heavy?4:1)
   b.angularVelocity.set(b.angularVelocity.x+vz/len*tip+r(),b.angularVelocity.y+r()*.5,b.angularVelocity.z-vx/len*tip+r())
   fn(v)
  })},
  // A kinematic box that drives through the props (the garbage truck): half extents in metres.
  // set(x, z, heading, speed) each frame; the props are shoved aside as it passes.
  mover(hx,hy,hz){
   const body=new C.Body({type:C.Body.KINEMATIC,shape:new C.Box(new C.Vec3(hx,hy,hz)),allowSleep:false})
   world.addBody(body);const m={moving:false,set(x,z,h,v){body.position.set(x,hy,z);body.quaternion.setFromAxisAngle(up,h);body.velocity.set(Math.cos(h)*v,0,-Math.sin(h)*v);m.moving=v>.01}}
   movers.push(m);return m
  },
  // Returns true when anything moved, so the caller knows to render.
  step(dt,bike,speed,heading){
   const moving=Math.abs(speed)>.01||movers.some(m=>m.moving)
   bikeBody.position.set(bike.position.x,.6,bike.position.z)
   bikeBody.quaternion.setFromAxisAngle(up,heading)
   bikeBody.velocity.set(Math.cos(heading)*speed,0,-Math.sin(heading)*speed)
   const active=props.some(p=>p.body.sleepState!==C.Body.SLEEPING)
   if(!moving&&!active)return false
   world.step(1/60,dt,4)
   for(const p of props){
    if(p.body.position.y<-2)p.body.sleep() // fell off the world: leave it
    p.group.position.copy(p.body.position);p.group.quaternion.copy(p.body.quaternion)
   }
   return true
  },
  reset(){
   for(const p of props){
    const [pos,quat]=p.home
    p.body.position.copy(pos);p.body.quaternion.copy(quat);p.body.velocity.setZero();p.body.angularVelocity.setZero();p.body.aabbNeedsUpdate=true;p.body.sleep()
    p.group.position.copy(pos);p.group.quaternion.copy(quat)
   }
  }
 }
}
