// Nothing should stand between the camera and the rider. Instead of cutting holes in buildings,
// the camera climbs: once at load the world is rendered straight down into a height map, and each
// frame clearAngle() works out how steeply the camera must look down to see over whatever stands
// between it and the bike.
import * as T from 'three'

const SIZE=1024

export function createSkyline(renderer,scene,bounds,hide){
 const {x0,x1,z0,z1}=bounds
 const camera=new T.OrthographicCamera(x0,x1,-z0,-z1,.1,400)
 camera.position.set(0,200,0);camera.rotation.x=-Math.PI/2;camera.updateMatrixWorld()
 // Heights to 1/255 m: whole metres in red, the fraction in green.
 const material=new T.ShaderMaterial({
  vertexShader:`varying float vY;
   void main(){
    vec4 w=vec4(position,1.);
    #ifdef USE_INSTANCING
     w=instanceMatrix*w;
    #endif
    w=modelMatrix*w;vY=w.y;gl_Position=projectionMatrix*viewMatrix*w;
   }`,
  fragmentShader:`varying float vY;
   void main(){float h=clamp(vY,0.,255.);gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.);}`,
  side:T.DoubleSide
 })
 const target=new T.WebGLRenderTarget(SIZE,SIZE)
 const was={override:scene.overrideMaterial,target:renderer.getRenderTarget(),shadow:renderer.shadowMap.autoUpdate,bg:scene.background,fog:scene.fog,clear:renderer.getClearColor(new T.Color()),alpha:renderer.getClearAlpha()}
 const hidden=hide.filter(o=>o.visible);hidden.forEach(o=>o.visible=false)
 Object.assign(scene,{overrideMaterial:material,background:null,fog:null});renderer.shadowMap.autoUpdate=false
 renderer.setRenderTarget(target);renderer.setClearColor(0,0);renderer.clear();renderer.render(scene,camera)
 const px=new Uint8Array(SIZE*SIZE*4);renderer.readRenderTargetPixels(target,0,0,SIZE,SIZE,px)
 Object.assign(scene,{overrideMaterial:was.override,background:was.bg,fog:was.fog});renderer.shadowMap.autoUpdate=was.shadow
 renderer.setRenderTarget(was.target);renderer.setClearColor(was.clear,was.alpha);hidden.forEach(o=>o.visible=true);target.dispose();material.dispose()
 const H=new Float32Array(SIZE*SIZE)
 for(let i=0;i<SIZE*SIZE;i++)H[i]=px[i*4]+px[i*4+1]/255
 // Thin things (lamp posts, poles, trunks) should not make the camera jump: a min filter about
 // 1 m wide wipes them out and leaves buildings, walls and tree crowns.
 const R=1,tmp=new Float32Array(SIZE*SIZE)
 for(const [a,b,step] of [[H,tmp,1],[tmp,H,SIZE]])
  for(let i=0;i<SIZE*SIZE;i++){
   const c=step===1?i%SIZE:Math.floor(i/SIZE);let m=a[i]
   for(let k=-R;k<=R;k++){if(c+k<0||c+k>=SIZE)continue;m=Math.min(m,a[i+k*step])}
   b[i]=m
  }
 function height(x,z){
  const i=Math.floor((x-x0)/(x1-x0)*SIZE),j=Math.floor((z1-z)/(z1-z0)*SIZE)
  return i<0||j<0||i>=SIZE||j>=SIZE?0:H[j*SIZE+i]
 }
 // The smallest downward look (radians) from the camera's side (azimuth `bearing`) that sees the
 // point (x, y, z) over everything in front of it; never less than `base`, never more than `max`.
 function clearAngle(x,y,z,bearing,base,max){
  const dx=Math.sin(bearing),dz=Math.cos(bearing)
  let need=Math.tan(base)
  for(let d=.4;d<46;d+=d<8?.25:.6){
   const h=height(x+dx*d,z+dz*d)-y
   if(h>0)need=Math.max(need,h/d)
  }
  return Math.min(max,Math.atan(need)+(need>Math.tan(base)?.05:0)) // a few degrees spare
 }
 return {height,clearAngle}
}
