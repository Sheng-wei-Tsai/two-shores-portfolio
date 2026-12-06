// Rain, petals and mist for the weather director (src/season.js). The rain and the petals fall in their
// vertex shaders, in a box that stays put in the world and wraps round the camera's focus, so a frame
// costs two draw calls and no CPU work beyond a few uniforms.
import * as T from 'three'

const BOX=new T.Vector3(46,22,46),RAIN=1500,PETALS=220

// A world-fixed grid of seeds wrapped into the box round the focus.
const wrapGLSL=`vec3 wrapBox(vec3 seed,vec3 focus,vec3 box,float fall){
 vec3 p=fract(seed-focus/box-vec3(0.,fall,0.))-.5;return focus+p*box;}`

export function createWeather(scene){
 const time={value:0},focus={value:new T.Vector3()},wind={value:0}
 // Rain: one line per drop, its top end trailing up-wind.
 const seeds=new Float32Array(RAIN*2*3),ends=new Float32Array(RAIN*2)
 for(let i=0;i<RAIN;i++){const s=[Math.random(),Math.random(),Math.random()];for(const e of [0,1]){seeds.set(s,(i*2+e)*3);ends[i*2+e]=e}}
 const rg=new T.BufferGeometry()
 rg.setAttribute('position',new T.BufferAttribute(new Float32Array(RAIN*2*3),3)) // unused; the shader places every drop
 rg.setAttribute('aSeed',new T.BufferAttribute(seeds,3));rg.setAttribute('aEnd',new T.BufferAttribute(ends,1))
 const rainMat=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,
  uniforms:{uTime:time,uFocus:focus,uWind:wind,uBox:{value:BOX},uOpacity:{value:.5}},
  vertexShader:`uniform float uTime,uWind;uniform vec3 uFocus,uBox;attribute vec3 aSeed;attribute float aEnd;varying float vEnd;
   ${wrapGLSL}
   void main(){
    float speed=16.+4.*aSeed.z;vec3 p=wrapBox(aSeed,uFocus,uBox,uTime*speed/uBox.y);
    vec3 dir=normalize(vec3(uWind*7.,-speed,uWind*2.));p-=dir*aEnd*(.9+.5*aSeed.x);vEnd=aEnd;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform float uOpacity;varying float vEnd;void main(){gl_FragColor=vec4(.82,.87,.92,uOpacity*(1.-vEnd*.7));}`})
 const rain=new T.LineSegments(rg,rainMat);rain.frustumCulled=false;rain.renderOrder=5;rain.visible=false
 // Petals and leaves: soft round points that drift, swing and spin down.
 const ps=new Float32Array(PETALS*3);for(let i=0;i<ps.length;i++)ps[i]=Math.random()
 const pg=new T.BufferGeometry()
 pg.setAttribute('position',new T.BufferAttribute(new Float32Array(PETALS*3),3));pg.setAttribute('aSeed',new T.BufferAttribute(ps,3))
 const petalMat=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,
  uniforms:{uTime:time,uFocus:focus,uWind:wind,uBox:{value:new T.Vector3(30,10,30)},uColor:{value:new T.Color()},uSize:{value:6},uOpacity:{value:0}},
  vertexShader:`uniform float uTime,uWind,uSize;uniform vec3 uFocus,uBox;attribute vec3 aSeed;varying float vSpin;
   ${wrapGLSL}
   void main(){
    float t=uTime+aSeed.x*40.;vec3 p=wrapBox(aSeed,uFocus-vec3(uTime*uWind*1.6,0.,0.),uBox,uTime*(.07+.05*aSeed.z));
    p.x+=sin(t*1.3+aSeed.z*20.)*.6;p.z+=cos(t*.9+aSeed.y*20.)*.4;vSpin=sin(t*3.+aSeed.y*9.);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=uSize*(.7+.6*aSeed.z);}`,
  fragmentShader:`uniform vec3 uColor;uniform float uOpacity;varying float vSpin;void main(){
   vec2 c=gl_PointCoord-.5;c.x/=max(.25,abs(vSpin));if(dot(c,c)>.25)discard;
   gl_FragColor=vec4(uColor*(.8+.25*vSpin),uOpacity);}`})
 const petals=new T.Points(pg,petalMat);petals.frustumCulled=false;petals.renderOrder=5;petals.visible=false
 scene.add(rain,petals)
 // The fog is always there (switching it on and off would recompile every material); clear weather
 // pushes it out past the far plane.
 scene.fog=new T.Fog(0xffffff,1e4,1e4+1)

 return {
  // w: the director's output; on: particles allowed (motion on, not reduced); petal: colour or null
  update(dt,w,at,on,petal,pixelRatio){
   time.value+=dt;focus.value.copy(at);wind.value=w.wind
   const drops=on?Math.round(RAIN*w.rain):0
   rain.visible=drops>0;rg.setDrawRange(0,drops*2);rainMat.uniforms.uOpacity.value=.35+.4*w.rain
   petals.visible=on&&petal!==null&&w.petals>.02
   if(petals.visible){petalMat.uniforms.uColor.value.setHex(petal);petalMat.uniforms.uOpacity.value=Math.min(1,w.petals*1.2);petalMat.uniforms.uSize.value=6*pixelRatio;pg.setDrawRange(0,Math.round(PETALS*w.petals))}
   return rain.visible||petals.visible
  },
  // Mist and the grey of heavy rain: linear fog measured from the camera, which sits 50 units from the focus.
  fog(f,color){
   if(f<.01){scene.fog.near=1e4;scene.fog.far=1e4+1;return}
   scene.fog.color.copy(color);scene.fog.near=52-30*f;scene.fog.far=scene.fog.near+160-140*f
  }
 }
}
