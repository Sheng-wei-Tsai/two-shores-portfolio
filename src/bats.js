// Brisbane's flying foxes at dusk: dark, slow-flapping silhouettes streaming across the sky from the
// east coast over the river toward the west. One instanced mesh; when and how many is src/dusk-mix.js.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { batsAt, MAX } from './dusk-mix.js'

// A flying fox seen from below, flying +x: a small body and two broad wings. The wings rise with
// distance from the body, so scaling the instance's height flaps them (up for +1, down for -1).
function batGeometry(){
 const body=new T.SphereGeometry(.12,6,4).scale(1.9,.8,.8).toNonIndexed()
 const wing=side=>{ // a fan of triangles from the shoulder to the scalloped trailing edge
  const P=[[.05,0,0],[.22,.12,.42],[.02,.2,.62],[-.22,.25,.78],[-.3,.12,.5],[-.25,0,.2]]
  const v=[];for(let i=1;i<P.length-1;i++)for(const k of [0,i,i+1]){const [x,y,z]=P[k];v.push(x,y,z*side)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g
 }
 const strip=g=>{const o=new T.BufferGeometry();o.setAttribute('position',g.attributes.position);o.setAttribute('normal',g.attributes.normal);return o}
 return mergeGeometries([strip(body),strip(wing(1)),strip(wing(-1))])
}

export function createBats({scene}){
 const mesh=new T.InstancedMesh(batGeometry(),new T.MeshStandardMaterial({color:'#2a2320',roughness:.9,side:T.DoubleSide,flatShading:true}),MAX)
 mesh.name='Flying foxes';mesh.frustumCulled=false;mesh.count=0;scene.add(mesh)
 const bats=[],M=new T.Matrix4(),Q=new T.Quaternion(),P=new T.Vector3(),S=new T.Vector3(),E=new T.Euler()
 let spawn=0,clock=0
 // minutes: Brisbane time; season; visible: Brisbane in view; reduced: prefers reduced motion (none fly).
 function step(dt,{minutes,season,visible,reduced}){
  const want=visible&&!reduced?batsAt(minutes,season):0
  if(!want&&!bats.length){mesh.count=0;return false}
  clock+=dt;spawn-=dt
  // Launch from the east coast's trees until enough are up, a few a second.
  if(bats.length<want&&spawn<=0){
   spawn=.15+Math.random()*.35
   bats.push({x:158+Math.random()*8,y:14+Math.random()*10,z:92+Math.random()*110,v:5+Math.random()*2,drift:(Math.random()-.5)*.25,seed:Math.random()*99,beat:2.4+Math.random()*.8})
  }
  for(let i=bats.length-1;i>=0;i--){
   const b=bats[i]
   b.x-=b.v*dt;b.z+=(b.drift+Math.sin(clock*.4+b.seed)*.4)*dt;b.y+=Math.sin(clock*.7+b.seed)*.15*dt
   if(b.x<-5||!visible)bats.splice(i,1)
  }
  for(let i=0;i<bats.length;i++){
   const b=bats[i],flap=Math.sin(clock*b.beat*Math.PI*2+b.seed)
   E.set(Math.sin(clock*.9+b.seed)*.12,Math.PI+b.drift*.4,0) // heading west, rocking a little
   Q.setFromEuler(E);P.set(b.x,b.y,b.z);S.set(1.5,1.5*flap,1.5);M.compose(P,Q,S);mesh.setMatrixAt(i,M)
  }
  mesh.count=bats.length;mesh.instanceMatrix.needsUpdate=true
  return bats.length>0
 }
 return {mesh,step,get count(){return bats.length}}
}
