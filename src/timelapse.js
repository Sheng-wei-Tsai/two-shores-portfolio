// The cruise as a time-lapse: while the airliner is above the clouds, a sky drawn in one shader (sky
// gradient, sun, moon, stars, a sea of cloud in perspective) covers the world, a plane silhouette
// flies across it and a clock line counts the 8 h 50 min. The sky follows the clock, so a 14:00
// departure sees the sun set and a 22:00 departure sees it rise.
import * as T from 'three'

const vertexShader='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'
const fragmentShader=`
uniform float uFade,uElev,uSunX,uScroll,uAspect,uTime;varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
void main(){
 vec2 p=vUv;float H=.36;
 float day=smoothstep(-.12,.28,uElev),dusk=1.-smoothstep(0.,.32,abs(uElev+.03));
 float h=clamp((p.y-H)/(1.-H),0.,1.);
 vec3 top=mix(vec3(.015,.025,.08),vec3(.20,.43,.78),day),low=mix(vec3(.05,.07,.17),vec3(.64,.79,.93),day);
 top=mix(top,vec3(.27,.25,.47),dusk*.55);low=mix(low,vec3(1.,.56,.30),dusk);
 vec3 col=mix(low,top,pow(h,.65));
 // Stars, twinkling, gone by day.
 vec2 sp=vec2(p.x*uAspect,p.y)*150.;vec2 c=floor(sp);float r=hash(c);
 col+=vec3(step(.986,r)*smoothstep(.45,0.,length(fract(sp)-.5))*(1.-day)*smoothstep(H,H+.12,p.y)*(.55+.45*sin(uTime*2.5+r*60.)));
 // Sun and its glow; the moon on the other side of the sky.
 vec2 sun=vec2(uSunX,H+uElev*.6),d=(p-sun)*vec2(uAspect,1.);float sd=length(d);
 col+=vec3(1.,.9,.7)*smoothstep(.05,.04,sd)*step(H,sun.y+.05);
 col+=vec3(1.,.62,.32)*exp(-sd*5.)*.55*smoothstep(-.2,.05,uElev);
 vec2 moon=vec2(uSunX-1.,H-uElev*.6),md=(p-moon)*vec2(uAspect,1.);
 col=mix(col,vec3(.93,.92,.86),smoothstep(.034,.028,length(md))*(1.-day)*step(H,moon.y+.03));
 // A sea of cloud below the horizon, in perspective, drifting past.
 if(p.y<H+.03){
  float z=1./(H+.03-p.y+.015);vec2 q=vec2((p.x-.5)*uAspect*z*.55+uScroll,z*.9);
  float n=fbm(q*.55),n2=fbm(q*1.3+7.);
  vec3 lit=mix(vec3(.13,.15,.24),vec3(.96,.97,.99),day);lit=mix(lit,vec3(1.,.74,.52),dusk*.8);
  vec3 shade=lit*mix(.55,.8,day);
  vec3 cloud=mix(shade,lit,smoothstep(.35,.75,n*.7+n2*.3));
  col=mix(col,cloud,smoothstep(H+.03,H-.02,p.y));
 }
 gl_FragColor=vec4(col,uFade);
}`

// An airliner in profile, nose to the right, one unit long.
function planeShape(){
 const s=new T.Shape()
 s.moveTo(-.5,.02);s.lineTo(.36,.02);s.quadraticCurveTo(.5,.02,.5,-.02);s.quadraticCurveTo(.48,-.06,.36,-.06)
 s.lineTo(-.38,-.06);s.lineTo(-.5,-.02)
 s.lineTo(-.5,.02);s.lineTo(-.47,.16);s.lineTo(-.41,.16);s.lineTo(-.33,.02) // tail fin
 const wing=new T.Shape();wing.moveTo(.06,-.03);wing.lineTo(-.12,-.03);wing.lineTo(-.22,-.12);wing.lineTo(-.16,-.12);wing.closePath()
 const engine=new T.Shape();engine.moveTo(.08,-.07);engine.lineTo(-.04,-.07);engine.lineTo(-.04,-.1);engine.lineTo(.08,-.1);engine.closePath()
 return [s,wing,engine]
}

const NAMES=[['Taipei','台北'],['Brisbane','布里斯本']]
const hhmm=m=>{m=((Math.round(m)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}

export function createTimelapse(renderer,host,tr){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={uFade:{value:0},uElev:{value:0},uSunX:{value:.5},uScroll:{value:0},uAspect:{value:1},uTime:{value:0}}
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:true,depthTest:false,depthWrite:false}))
 sky.frustumCulled=false;scene.add(sky)
 const body=new T.MeshBasicMaterial({color:0x59627a,transparent:true,depthTest:false})
 const plane=new T.Mesh(new T.ShapeGeometry(planeShape()),body);plane.renderOrder=1;plane.frustumCulled=false;scene.add(plane)
 const light=new T.Mesh(new T.CircleGeometry(.012,10),new T.MeshBasicMaterial({color:0xff4030,transparent:true,depthTest:false}));light.renderOrder=2;light.position.set(-.44,.16,0);plane.add(light)
 // The clock line: plain text nodes only.
 const line=document.createElement('div');line.id='lapse';line.setAttribute('aria-live','off')
 line.style.cssText='position:absolute;left:0;right:0;top:18%;text-align:center;color:#fff6e4;font:600 15px/1.5 system-ui,sans-serif;letter-spacing:.04em;text-shadow:0 1px 8px #0008;pointer-events:none;opacity:0'
 const route=document.createElement('div'),elapsed=document.createElement('div'),note=document.createElement('div')
 elapsed.style.cssText='font:700 44px/1.2 ui-monospace,Menlo,monospace;margin-top:6px';note.style.opacity='.8'
 line.append(route,elapsed,note);host.appendChild(line)
 let time=0,size=new T.Vector2()

 return {
  // fade 0..1; u 0..1 through the cruise; dep: departure minutes in the origin's local time; from/to: island index
  draw(fade,u,dep,from,to,dt){
   time+=dt
   renderer.getSize(size);const aspect=size.x/Math.max(size.y,1)
   // Local time where the plane is: the origin's clock, sliding into the destination's zone on the way.
   const zone=(to-from)*120,m=dep+(530+zone)*u,sa=(m-360)/1440*Math.PI*2,elev=Math.sin(sa)
   uniforms.uFade.value=fade;uniforms.uElev.value=elev;uniforms.uSunX.value=((((m-360)%1440)+1440)%1440)/720 // 0..1 by day, 1..2 by night (the moon's turn)
   uniforms.uScroll.value+=dt*.6;uniforms.uAspect.value=aspect;uniforms.uTime.value=time
   const day=T.MathUtils.smoothstep(elev,-.12,.28)
   body.color.set(0x59627a).lerp(new T.Color(0xe9edf2),day);body.opacity=fade;light.material.opacity=fade*(Math.sin(time*6)>.6?1:.15)
   const s=Math.min(.55,.9/aspect)
   plane.scale.set(s/aspect*1.0,s,1);plane.position.set(-.1+.08*Math.sin(time*.3),-.02+.015*Math.sin(time*1.3),0);plane.rotation.z=.02*Math.sin(time*1.1)
   const [a,b]=[NAMES[from],NAMES[to]],arr=dep+530+zone
   route.textContent=tr(`${a[0]} ${hhmm(dep)}  →  ${b[0]} ${hhmm(arr)}`,`${a[1]} ${hhmm(dep)}  →  ${b[1]} ${hhmm(arr)}`)
   const e=Math.round(530*u);elapsed.textContent=String(Math.floor(e/60)).padStart(2,'0')+':'+String(e%60).padStart(2,'0')+' / 08:50'
   note.textContent=tr('In flight · 8 h 50 min','飛行中 · 8 小時 50 分')
   line.style.opacity=String(fade)
   const auto=renderer.autoClear;renderer.autoClear=false;renderer.render(scene,camera);renderer.autoClear=auto
  },
  hide(){line.style.opacity='0';uniforms.uFade.value=0}
 }
}
