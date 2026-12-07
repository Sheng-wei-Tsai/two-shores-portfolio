// The dark void shared by the ride's opening (src/intro3d.js) and the 2D site's hero (src/hero.js):
// the floor with its fading grid, loading ring and landing ripple, and the bike's drop from the sky.
import * as T from 'three'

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

// The floor, centred on its own origin. uProgress fills the loading ring; uSweep and uRing drive
// the ride's reveal; step() moves the landing ripple outward.
export function createVoidFloor(){
 const uniforms={uProgress:{value:0},uRing:{value:2.6},uWave:{value:-1},uFade:{value:1},uSweep:{value:0}}
 const mesh=new T.Mesh(new T.PlaneGeometry(160,160).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms,vertexShader:floorVert,fragmentShader:floorFrag,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}))
 mesh.position.y=.01;mesh.renderOrder=-1
 return {mesh,uniforms,
  ripple(){if(uniforms.uWave.value<0)uniforms.uWave.value=0},
  step(dt){if(uniforms.uWave.value>=0){uniforms.uWave.value+=dt*10;if(uniforms.uWave.value>9)uniforms.uWave.value=-1}}}
}

// The fall: a short wait, gravity, a bounce or two, and the suspension squashing on each landing.
// pose() puts an object at (x, y + drop, z), spinning a little on the way down.
export function createDrop({height=15,gravity=34,delay=.35,still=false,onLand}={}){
 let t=0,phase=still?'rest':'wait',vy=0,drop=still?0:height,squash=0,squashV=0
 return {
  get drop(){return drop},get resting(){return phase==='rest'},
  step(dt){
   t+=dt
   if(phase==='wait'&&t>delay)phase='fall'
   if(phase==='fall'){
    vy-=gravity*dt;drop+=vy*dt
    if(drop<=0){drop=0;squashV+=vy*.045;onLand?.();if(vy<-4)vy*=-.27;else{vy=0;phase='rest'}}
   }
   squashV+=(-squash*260-squashV*13)*dt;squash=Math.max(-.22,squash+squashV*dt)
  },
  land(){drop=0;vy=0;phase='rest'},
  pose(o,x,y,z){o.position.set(x,y+drop,z);o.rotation.set(0,drop/height*2.6,0);o.scale.set(1-squash*.45,1+squash,1-squash*.45)}
 }
}
