// The ground under the bike: which land you can ride on, and how high the Taiwan hills (中央山脈) are.
// mountainH mirrors mountain_h() in src/blender/islands.py, and height() interpolates the same
// 2 m grid and triangles the Blender mesh is built from, so the wheels sit on the hills you see.
const COAST=1.1,STEP=2,GX=-146,GZ=-58,NX=116,NZ=55,MAX_SLOPE=1.5

export function inside(poly,x,z){
 let hit=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [x0,z0]=poly[i],[x1,z1]=poly[j];if((z0>z)!==(z1>z)&&x<x0+(z-z0)*(x1-x0)/(z1-z0))hit=!hit}
 return hit
}
export function edgeDist(poly,x,z){
 let best=1e9
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [x0,z0]=poly[j],[x1,z1]=poly[i],dx=x1-x0,dz=z1-z0
  const t=Math.max(0,Math.min(1,((x-x0)*dx+(z-z0)*dz)/(dx*dx+dz*dz)))
  best=Math.min(best,Math.hypot(x-x0-t*dx,z-z0-t*dz))
 }
 return best
}
function segDist(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)}
const smooth=(e0,e1,v)=>{const t=Math.max(0,Math.min(1,(v-e0)/(e1-e0)));return t*t*(3-2*t)}

export function createGround(world){
 const [TW]=world.islands
 function mountainH(x,z){
  if(!inside(TW.land,x,z))return 0
  const sp=TW.spine;let s=1e9
  for(let i=0;i<sp.length-1;i++)s=Math.min(s,segDist(x,z,sp[i],sp[i+1]))
  const ridge=17*Math.exp(-((s/13)**2))
  const hills=2.6*(Math.sin(x*.23+1.3)*Math.cos(z*.31)+.6*Math.sin(x*.41-z*.17))
  const c=Math.min(...TW.flat.map(r=>Math.hypot(Math.max(r[0]-x,0,x-r[1]),Math.max(r[2]-z,0,z-r[3]))))
  return Math.max(0,(ridge+hills*Math.min(1,ridge/6)+1.5)*smooth(10.5,20,edgeDist(TW.land,x,z))*smooth(3,13,c))
 }
 const H=new Float32Array(NX*NZ)
 for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++)H[i*NZ+j]=mountainH(GX+i*STEP,GZ+j*STEP)
 function height(x,z){
  const i=Math.floor((x-GX)/STEP),j=Math.floor((z-GZ)/STEP)
  if(i<0||j<0||i>=NX-1||j>=NZ-1)return 0
  const h0=H[i*NZ+j],h1=H[(i+1)*NZ+j],h2=H[(i+1)*NZ+j+1],h3=H[i*NZ+j+1]
  if(Math.max(h0,h1,h2,h3)<.05)return 0 // flat cells have no hill mesh, only the island ground
  const u=(x-GX)/STEP-i,v=(z-GZ)/STEP-j
  return u>=v?h0+u*(h1-h0)+v*(h2-h1):h0+u*(h2-h3)+v*(h3-h0)
 }
 const slope=(x,z)=>Math.hypot(height(x+1,z)-height(x-1,z),height(x,z+1)-height(x,z-1))/2
 // Land is rideable up to a little short of the waterline, except where the street's own
 // buildings stand and on cliffs steeper than about 56 degrees; gentler hills just slow the bike.
 const shores=world.islands.flatMap(i=>[i.land,i.bank].filter(Boolean))
 const tracks=world.islands.flatMap(i=>i.ride) // roads, pier and bridge that leave the land
 const noride=world.islands.flatMap(i=>i.noride??[])
 function rideable(x,z){
  if(noride.some(r=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3]))return false
  if(tracks.some(p=>inside(p,x,z)))return true
  return shores.some(p=>inside(p,x,z)&&edgeDist(p,x,z)>COAST)&&slope(x,z)<MAX_SLOPE
 }
 // True where the hill itself is what stops the bike, so the ride can say why.
 const tooSteep=(x,z)=>height(x,z)>.1&&slope(x,z)>=MAX_SLOPE
 return {height,rideable,tooSteep}
}
