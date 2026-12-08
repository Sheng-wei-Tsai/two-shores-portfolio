// The hero's glowing floor line in the shape of Taiwan, in place of the void's round ring. The coast
// is the same rounded outline as assets/logo.svg (src/logo.py), laid along the bike: the island's
// long axis on x, its southern tip ahead of the front wheel. A small distance field baked once at
// start keeps the line sharp and the glow soft at any zoom without per-pixel work on the coastline.
import * as T from 'three'

// Coastline points, longitude and latitude, clockwise from the northern tip (as in src/logo.py).
const COAST=[[121.54,25.30],[121.62,25.22],[121.74,25.14],[121.86,25.10],[122.00,25.01],[121.86,24.82],[121.83,24.62],[121.86,24.56],[121.75,24.35],[121.62,24.00],[121.55,23.70],[121.45,23.35],[121.35,23.08],[121.15,22.75],[120.98,22.52],[120.90,22.32],[120.87,21.97],[120.71,21.97],[120.63,22.22],[120.59,22.36],[120.42,22.50],[120.27,22.62],[120.18,22.85],[120.10,23.00],[120.12,23.30],[120.15,23.55],[120.25,23.85],[120.36,24.10],[120.53,24.30],[120.70,24.55],[120.92,24.82],[121.02,24.98],[121.15,25.08],[121.30,25.15],[121.42,25.22]]

// The outline on the floor (x, z in metres), centred on the bike, LENGTH long tip to tip.
export function taiwanOutline({length=4.5,steps=6}={}){
 const c=Math.cos(23.6*Math.PI/180)
 let p=COAST.map(([lo,la])=>[(lo-121)*c,-(la-23.6)]) // east = +x, north = -z
 // Turn the north–south axis (northern tip to southern tip) onto +x, then scale and centre.
 const [n,s]=[p[0],p[16]],a=Math.atan2(s[1]-n[1],s[0]-n[0])
 p=p.map(([x,z])=>[x*Math.cos(-a)-z*Math.sin(-a),x*Math.sin(-a)+z*Math.cos(-a)])
 const xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),k=length/(Math.max(...xs)-Math.min(...xs))
 const cx=(Math.max(...xs)+Math.min(...xs))/2,cz=(Math.max(...zs)+Math.min(...zs))/2
 p=p.map(([x,z])=>[(x-cx)*k,(z-cz)*k])
 // Round it with a closed Catmull–Rom spline, as the logo does.
 const out=[],m=p.length
 for(let i=0;i<m;i++){
  const p0=p[(i-1+m)%m],p1=p[i],p2=p[(i+1)%m],p3=p[(i+2)%m]
  for(let j=0;j<steps;j++){
   const t=j/steps,t2=t*t,t3=t2*t
   out.push([0,1].map(d=>.5*(2*p1[d]+(-p0[d]+p2[d])*t+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*t2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*t3)))
  }
 }
 return out
}

const vert=`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const frag=`uniform sampler2D uDist;uniform float uSize,uRange;varying vec2 vP;
void main(){
 float d=texture2D(uDist,vP/uSize+.5).r*uRange;
 float band=1.-smoothstep(.03,.03+fwidth(d)*1.5,d);
 gl_FragColor=vec4(vec3(1.,.70,.42)*(band+exp(-d*5.)*.45),1.);
}`

export function createTaiwanRing({length=4.5,res=256,range=1}={}){
 const pts=taiwanOutline({length})
 const xs=pts.map(q=>q[0]),zs=pts.map(q=>q[1])
 const size=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs))+2*range
 // Distance from each texel to the nearest point on the coastline, clamped to range.
 const data=new Uint8Array(res*res),n=pts.length
 for(let j=0;j<res;j++){
  const z=((j+.5)/res-.5)*size
  for(let i=0;i<res;i++){
   const x=((i+.5)/res-.5)*size;let best=range*range
   for(let s=0;s<n;s++){
    const [ax,az]=pts[s],[bx,bz]=pts[(s+1)%n],ex=bx-ax,ez=bz-az
    const t=Math.max(0,Math.min(1,((x-ax)*ex+(z-az)*ez)/(ex*ex+ez*ez))),dx=x-ax-ex*t,dz=z-az-ez*t,dd=dx*dx+dz*dz
    if(dd<best)best=dd
   }
   data[j*res+i]=Math.round(Math.sqrt(best)/range*255)
  }
 }
 const tex=new T.DataTexture(data,res,res,T.RedFormat,T.UnsignedByteType)
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 const mesh=new T.Mesh(new T.PlaneGeometry(size,size).rotateX(-Math.PI/2),new T.ShaderMaterial({
  uniforms:{uDist:{value:tex},uSize:{value:size},uRange:{value:range}},vertexShader:vert,fragmentShader:frag,
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}))
 mesh.position.y=.012;mesh.renderOrder=-1
 return mesh
}
