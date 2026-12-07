// Shader touches shared by the ride: leaves and rice
// swaying in the wind, rippling water, wind-blown grass tufts and surf along the beaches.
import * as T from 'three'

export const fx={uTime:{value:0},uGust:{value:1}} // uGust: the weather's wind on the leaves

// wind: [amplitude, base height, span];
// water: [flow x, flow z, ripple strength].
export function patch(m,{wind=null,water=null}={}){
 const key='fx'+(wind?'w':'')+(water?'r':'')
 m.customProgramCacheKey=()=>key
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,fx)
  if(wind)s.uniforms.uWind={value:new T.Vector3(...wind)}
  if(water)s.uniforms.uFlow={value:new T.Vector3(...water)}
  s.vertexShader=s.vertexShader
   .replace('#include <common>','#include <common>\nuniform float uTime;varying vec3 vFxWorld;'+(wind?'uniform vec3 uWind;uniform float uGust;':''))
   .replace('#include <begin_vertex>','#include <begin_vertex>\n'+(wind?`{vec4 wp=modelMatrix*vec4(transformed,1.);
    float k=clamp((wp.y-uWind.y)/uWind.z,0.,1.5),s=sin(uTime*1.6+wp.x*.35+wp.z*.27)*.65+sin(uTime*2.7+wp.x*.9-wp.z*.4)*.3;
    transformed.x+=s*uWind.x*k*uGust;transformed.z+=s*uWind.x*k*uGust*.5;}`:''))
   .replace('#include <project_vertex>','#include <project_vertex>\nvFxWorld=(modelMatrix*vec4(transformed,1.)).xyz;')
  let f=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uTime;varying vec3 vFxWorld;'+(water?'uniform vec3 uFlow;':''))
  if(water)f=f.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec2 p=vFxWorld.xz-uFlow.xy*uTime;float t=uTime;
    vec2 g=vec2(cos(p.x*.8+t*1.1)*.5+cos((p.x+p.y)*.55-t*.7)*.35+cos(p.x*2.3-p.y*1.7+t*2.)*.15,
                sin(p.y*1.05-t*.9)*.5+cos((p.x-p.y)*.65+t*1.3)*.35+sin(p.y*2.1+p.x*1.3-t*1.8)*.15);
    normal=normalize(normal+(viewMatrix*vec4(g.x*uFlow.z,0.,g.y*uFlow.z,0.)).xyz);}`)
  s.fragmentShader=f
 }
 m.needsUpdate=true
}

function inside(poly,x,z){
 let hit=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [x0,z0]=poly[i],[x1,z1]=poly[j];if((z0>z)!==(z1>z)&&x<x0+(z-z0)*(x1-x0)/(z1-z0))hit=!hit}
 return hit
}
function edgeDist(poly,x,z){
 let best=1e9
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [x0,z0]=poly[j],[x1,z1]=poly[i],dx=x1-x0,dz=z1-z0,t=Math.max(0,Math.min(1,((x-x0)*dx+(z-z0)*dz)/(dx*dx+dz*dz)))
  best=Math.min(best,Math.hypot(x-x0-t*dx,z-z0-t*dz))
 }
 return best
}
const inRect=(r,x,z,pad=0)=>x>r[0]-pad&&x<r[1]+pad&&z>r[2]-pad&&z<r[3]+pad

// Grass tufts on open ground: one instanced draw call, swaying with the same wind.
export function createGrass(world,colliders,colours){
 const blade=new T.BufferGeometry()
 blade.setAttribute('position',new T.Float32BufferAttribute([-.035,0,0,.035,0,0,0,.34,0],3))
 blade.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1],3))
 blade.setAttribute('color',new T.Float32BufferAttribute([.55,.6,.5,.55,.6,.5,1.25,1.2,1],3))
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=s=>{
  s.uniforms.uTime=fx.uTime
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uTime;')
   .replace('#include <project_vertex>',`vec4 mvPosition=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     mvPosition=instanceMatrix*mvPosition;
    #endif
    {float k=position.y/.34,w=sin(uTime*2.1+mvPosition.x*.45+mvPosition.z*.3)*.6+sin(uTime*3.4+mvPosition.x*1.3)*.3+.35;
     mvPosition.x+=w*.11*k*k;mvPosition.z+=w*.05*k*k;}
    mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`)
 }
 mat.customProgramCacheKey=()=>'grass'
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
 const spots=[]
 world.islands.forEach((isl,k)=>{
  const polys=[isl.land,...(isl.bank?[isl.bank]:[])],no=[...isl.roads,...isl.blocks,...(isl.paved??[]),isl.strip,isl.runway.apron,[isl.runway.x0-2,isl.runway.x1+2,isl.runway.z-5,isl.runway.z+5]]
  const xs=polys.flat().map(p=>p[0]),zs=polys.flat().map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
  let n=0,tries=0
  while(n<1500&&tries++<40000){
   const x=x0+rnd()*(x1-x0),z=z0+rnd()*(z1-z0),poly=polys.find(p=>inside(p,x,z))
   if(!poly||edgeDist(poly,x,z)<3.6||no.some(r=>inRect(r,x,z,.8)))continue
   if(k===0&&(z<-7||inRect(world.letters?[world.letters.x-7,world.letters.x+7,world.letters.z-1,world.letters.z+1]:[0,0,0,0],x,z)))continue
   if(k===1&&(z<107.5||(isl.beach&&inside(isl.beach,x,z))||z>180))continue
   if(colliders.rects.some(r=>inRect(r,x,z,.4))||colliders.circles.some(([cx,cz,cr])=>Math.hypot(x-cx,z-cz)<cr+.4))continue
   if(world.pads.some(p=>Math.abs(x-p.x)<2.6&&z>p.z-4.2&&z<p.z+2))continue
   spots.push([x,z,k]);n++
  }
 })
 const PER=5,mesh=new T.InstancedMesh(blade,mat,spots.length*PER),m=new T.Matrix4(),q=new T.Quaternion(),c=new T.Color(),up=new T.Vector3(0,1,0)
 let i=0
 for(const [x,z,k] of spots)for(let b=0;b<PER;b++){
  const a=rnd()*Math.PI*2,r=rnd()*.28,s=.7+rnd()*.7
  q.setFromAxisAngle(up,rnd()*Math.PI);m.compose(new T.Vector3(x+Math.cos(a)*r,0,z+Math.sin(a)*r),q,new T.Vector3(s,s*(.8+rnd()*.5),s))
  mesh.setMatrixAt(i,m);mesh.setColorAt(i,c.copy(colours[k]).multiplyScalar(.85+rnd()*.3));i++
 }
 mesh.receiveShadow=true;mesh.frustumCulled=false
 return mesh
}

// Surf: a band just off every beach where a foam line runs in and out. Quays get none.
export function createSurf(world,quay){
 const pos=[],uv=[],idx=[]
 const strip=(poly,skip)=>{
  let a=0;for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length];a+=p[0]*q[1]-q[0]*p[1]}
  const sign=a>0?1:-1,n=poly.length
  const normals=poly.map((p,i)=>{const q=poly[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [sign*(q[1]-p[1])/l,-sign*(q[0]-p[0])/l]})
  let u=0
  for(let i=0;i<n;i++){
   const p=poly[i],q=poly[(i+1)%n],len=Math.hypot(q[0]-p[0],q[1]-p[1])
   if(skip(p,q)){u+=len;continue}
   const miter=(k,own)=>{
    const prev=normals[(k-1+n)%n],next=normals[k%n],ok=!skip(poly[(k-1+n)%n],poly[k%n])&&!skip(poly[k%n],poly[(k+1)%n])
    if(!ok)return own
    const mx=prev[0]+next[0],mz=prev[1]+next[1],l=Math.hypot(mx,mz)||1,d=Math.max(.5,(mx*next[0]+mz*next[1])/l)
    return [mx/l/d,mz/l/d]
   }
   const ma=miter(i,normals[i]),mb=miter(i+1,normals[i]),base=pos.length/3
   for(const [pt,mm,uu] of [[p,ma,u],[q,mb,u+len]])for(const d of [.7,2.2]){pos.push(pt[0]+mm[0]*d,-.18,pt[1]+mm[1]*d);uv.push(uu,(d-.7)/1.5)}
   idx.push(base,base+1,base+2,base+1,base+3,base+2)
   u+=len
  }
 }
 const [TW,AU]=world.islands
 strip(TW.land,()=>false);strip(AU.land,quay);strip(AU.bank,quay)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:fx.uTime,uColor:{value:new T.Color(1,1,1)}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float uTime;uniform vec3 uColor;varying vec2 vUv;void main(){
   float w=.5+.5*sin(uTime*1.05+vUv.x*.19),edge=.12+.5*w;
   float line=smoothstep(edge-.14,edge,vUv.y)*(1.-smoothstep(edge,edge+.07,vUv.y));
   float wash=(1.-smoothstep(0.,edge,vUv.y))*.3*(1.-w);
   float a=(line*.8+wash)*(.7+.3*sin(vUv.x*2.3+uTime*1.6))*(1.-smoothstep(.8,1.,vUv.y));
   gl_FragColor=vec4(uColor,a*.75);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})
 const mesh=new T.Mesh(g,mat);mesh.renderOrder=1
 return mesh
}
