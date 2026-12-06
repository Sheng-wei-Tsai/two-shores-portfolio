// Nature and the airliner, synthesised on the engine's AudioContext: no audio files to download.
// src/sound-mix.js says how loud each layer should be; update() eases the gains there. The slow
// swells (waves, the wind's sweep, the cicadas' chorus) run on LFOs inside the audio graph, so they
// cost no JavaScript per frame and keep an even pace whatever the frame rate.
// The whole nature bus. Measured RMS: a calm day about 0.008, a storm on the beach about 0.026, against
// the engine's 0.023 at idle and 0.055 at speed (about 0.3 of it). The jet peaks near the engine.
const LEVEL=.3

function noiseBuffer(ctx,pink){
 const len=ctx.sampleRate*4,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0)
 let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0
 for(let i=0;i<len;i++){
  const w=Math.random()*2-1
  if(!pink){d[i]=w;continue}
  // Paul Kellet's pink filter: -3 dB per octave, softer than white, like wind and surf.
  b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856
  b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;d[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.11;b6=w*.115926
 }
 return buf
}

export function createNatureSound(ctx){
 const out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination)
 const white=noiseBuffer(ctx,false),pink=noiseBuffer(ctx,true)
 const gain=(v=0)=>{const g=ctx.createGain();g.gain.value=v;return g}
 const filter=(type,f,q=.7)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b}
 const loop=buf=>{const s=ctx.createBufferSource();s.buffer=buf;s.loop=true;s.start(0,Math.random()*3.5);return s}
 const osc=(f,type='sine')=>{const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.start();return o}
 const lfo=(f,depth,param,type)=>osc(f,type).connect(gain(depth)).connect(param) // param ± depth
 const layer=()=>{const g=gain();g.connect(out);return g}

 // Wind: pink noise through a lowpass whose cut-off wanders on two slow LFOs.
 const wind=layer(),windF=filter('lowpass',520,.9)
 lfo(.07,260,windF.frequency);lfo(.031,170,windF.frequency)
 loop(pink).connect(windF).connect(wind)
 // Rain: a bandpassed hiss, plus single drops scheduled in update().
 const rain=layer()
 loop(white).connect(filter('bandpass',2600,.6)).connect(rain)
 const dropLen=Math.floor(ctx.sampleRate*.018),drop=ctx.createBuffer(1,dropLen,ctx.sampleRate),dd=drop.getChannelData(0)
 for(let i=0;i<dropLen;i++)dd[i]=(Math.random()*2-1)*(1-i/dropLen)**6
 // Waves: low surf that swells and draws back every 8–12 s, brighter at the crest.
 const waves=layer(),waveF=filter('lowpass',420,.5),swell=gain(.55)
 const sea=osc(.09);sea.connect(gain(.32)).connect(swell.gain);sea.connect(gain(220)).connect(waveF.frequency)
 lfo(.13,.13,swell.gain)
 loop(pink).connect(waveF).connect(swell).connect(waves)
 // Cicadas (蟬): a narrow band of noise, pulsed fast and swelling as a chorus.
 const cicadas=layer(),buzz=gain(.5),chorus=gain(.6)
 lfo(62,.5,buzz.gain,'square');lfo(.16,.4,chorus.gain)
 loop(white).connect(filter('bandpass',5200,5)).connect(buzz).connect(chorus).connect(cicadas)
 // Crickets: two high tones, each pulsed and gated into chirps at its own pace.
 const crickets=layer()
 for(const [f,rate,gate] of [[4300,30,1.4],[4700,34,1.1]]){
  const pulse=gain(.5),chirp=gain(.5)
  lfo(rate,.5,pulse.gain,'square');lfo(gate,.5,chirp.gain,'square')
  osc(f).connect(pulse).connect(chirp).connect(crickets)
 }
 // Birds: phrases of short rising and falling whistles, placed left or right.
 const birds=layer();birds.gain.value=1
 let birdWait=1,birdLevel=0,drops=0
 function phrase(t,level){
  const n=2+Math.floor(Math.random()*4),f0=2400+Math.random()*1600,pan=ctx.createStereoPanner();pan.pan.value=Math.random()*1.6-.8;pan.connect(birds)
  for(let i=0;i<n;i++){
   const s=t+i*(.09+Math.random()*.08),d=.05+Math.random()*.07,o=ctx.createOscillator(),g=ctx.createGain(),f=f0*(.9+Math.random()*.25)
   o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*1.45,s+d*.6);o.frequency.exponentialRampToValueAtTime(f*1.1,s+d)
   g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.08*level,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+d)
   o.connect(g).connect(pan);o.start(s);o.stop(s+d+.02)
  }
 }
 // The named birds (src/birds.js): one call each, built from short notes. note() is one tone gliding
 // from f0 to f1 over dur, through an optional bandpass; harsh calls add noise for grit.
 const callBus=layer();callBus.gain.value=1
 function note(dest,s,f0,f1,dur,{type='sine',level=1,band=0,q=1,grit=0,attack=.01}={}){
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type
  o.frequency.setValueAtTime(f0,s);o.frequency.exponentialRampToValueAtTime(Math.max(f1,20),s+dur)
  g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(level,s+Math.min(attack,dur*.4));g.gain.exponentialRampToValueAtTime(.001,s+dur)
  let head=o
  if(grit){const n=ctx.createBufferSource(),ng=gain(grit);n.buffer=white;n.start(s,Math.random()*3);n.stop(s+dur+.02);n.connect(ng).connect(g)}
  if(band){const b=filter('bandpass',band,q);o.connect(b);head=b}
  head.connect(g);g.connect(dest);o.start(s);o.stop(s+dur+.02)
 }
 const r=(a,b)=>a+Math.random()*(b-a)
 const CALLS={
  // 台灣藍鵲: a harsh, rasping "kyak-kyak-kyak".
  bluemagpie:(d,t)=>{for(let i=0;i<3+Math.floor(r(0,3));i++)note(d,t+i*.14,1500,1100,.09,{type:'sawtooth',band:1600,q:2,grit:.4,level:.7})},
  // 五色鳥: hollow, steady "ko-ko-ko-ko", like a temple woodblock.
  barbet:(d,t)=>{const f=r(560,640);for(let i=0;i<6+Math.floor(r(0,6));i++)note(d,t+i*.32,f,f*.92,.11,{type:'triangle',level:.9,attack:.005})},
  // 帝雉: a few low, soft clucks.
  pheasant:(d,t)=>{for(let i=0;i<2;i++)note(d,t+i*.22,700,520,.07,{type:'triangle',band:800,q:3,level:.8})},
  // 烏頭翁: a bright three- or four-note phrase, "chi-chi-wee".
  bulbul:(d,t)=>{const f=r(2200,2600);[[1,1.1],[1.05,.95],[.9,1.35],[1.2,1.05]].slice(0,3+Math.floor(r(0,2))).forEach(([a,b],i)=>note(d,t+i*.13,f*a,f*b,.1,{level:.6}))},
  // 小白鷺: a rough, croaking "aaah".
  egret:(d,t)=>note(d,t,420,330,.32,{type:'sawtooth',band:700,q:1.5,grit:.6,level:.6}),
  // 白䴉: a nasal grunt or two.
  ibis:(d,t)=>{for(let i=0;i<1+Math.floor(r(0,2));i++)note(d,t+i*.3,260,210,.18,{type:'sawtooth',band:600,q:2.5,grit:.3,level:.8})},
  // 葵花鳳頭鸚鵡: a loud, grating screech.
  cockatoo:(d,t)=>{note(d,t,1900,1500,.55,{type:'sawtooth',band:2200,q:1.2,grit:1,level:.9,attack:.03});note(d,t,2600,2100,.5,{type:'square',band:2800,q:4,level:.25})},
  // 彩虹吸蜜鸚鵡: shrill, rapid screeches, several birds at once.
  lorikeet:(d,t)=>{for(let i=0;i<4+Math.floor(r(0,5));i++)note(d,t+i*r(.07,.12),r(3600,4600),r(3200,4000),.06,{type:'square',band:4000,q:3,level:.35})},
  // 笑翠鳥: the laugh, a chuckle building to "koo-koo-kaa-kaa" and dying away.
  kookaburra:(d,t)=>{const n=16+Math.floor(r(0,8));let s=t
   for(let i=0;i<n;i++){const k=i/n,up=Math.sin(k*Math.PI),f=700+700*up+(i%2?250:0);note(d,s,f,f*.85,.08,{type:'sawtooth',band:f*1.2,q:2.5,grit:.2,level:.25+.6*up});s+=.13-.05*up}},
  // 澳洲喜鵲: a fluting, warbled carol.
  // A spring swoop going over: the rush of wings past the helmet, then two sharp bill clacks.
  swoop:(d,t)=>{
   const n=ctx.createBufferSource(),b=filter('bandpass',700,1.4),g=ctx.createGain();n.buffer=white
   b.frequency.setValueAtTime(700,t);b.frequency.exponentialRampToValueAtTime(2300,t+.22);b.frequency.exponentialRampToValueAtTime(600,t+.55)
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.4,t+.2);g.gain.exponentialRampToValueAtTime(.001,t+.6)
   n.connect(b).connect(g).connect(d);n.start(t,Math.random()*3);n.stop(t+.62)
   for(const s of [t+.12,t+.21])note(d,s,2600,1700,.03,{type:'square',band:2400,q:3,grit:.8,level:.9,attack:.002})
  },
  magpie:(d,t)=>{let s=t;for(let i=0;i<5+Math.floor(r(0,4));i++){const f=r(700,1900),dur=r(.12,.28);note(d,s,f,f*r(.8,1.3),dur,{type:'triangle',level:.6,attack:.03});note(d,s,f*2,f*2*r(.8,1.2),dur,{level:.15,attack:.03});s+=dur*r(.8,1)}},
 }
 // The jet: a roar whose band rises with the spool, a low rumble and a faint turbine whine.
 const roar=layer(),roarF=filter('bandpass',800,.9),rumble=layer(),whine=layer(),whineO=osc(900,'sawtooth')
 loop(white).connect(roarF).connect(roar)
 loop(pink).connect(filter('lowpass',120,.7)).connect(rumble)
 whineO.connect(filter('lowpass',3500,.7)).connect(whine)

 return {
  // mix: natureMix(); jet: jetMix(); muted: the shared mute
  update(mix,jet,dt,muted){
   const t=ctx.currentTime,to=(g,v,tc)=>g.gain.setTargetAtTime(v,t,tc)
   to(out,muted?0:LEVEL,.1)
   to(wind,.3*mix.wind,1);to(rain,.15*mix.rain,.8);to(waves,.7*mix.waves,1.2)
   to(cicadas,.3*mix.cicadas,1.5);to(crickets,.035*mix.crickets,1.5)
   to(roar,.5*jet.level*(1+.3*jet.reverse),.25);to(rumble,jet.level*(.5+.5*jet.reverse),.3);to(whine,.03*jet.level*jet.pitch,.3)
   roarF.frequency.setTargetAtTime(600+1800*jet.pitch,t,.4);whineO.frequency.setTargetAtTime(900+2300*jet.pitch,t,.6)
   if(muted||ctx.state!=='running')return
   // Drops: up to about 30 a second in a downpour, each a tiny click at its own pitch.
   drops+=dt*mix.rain*30
   for(;drops>=1;drops--){
    const s=ctx.createBufferSource(),g=ctx.createGain()
    s.buffer=drop;s.playbackRate.value=.5+Math.random()*1.3;g.gain.value=(.2+.6*Math.random())*mix.rain
    s.connect(g).connect(rain);s.start(t+Math.random()*Math.max(dt,.02))
   }
   birdLevel=mix.birds
   if(birdLevel>.03&&(birdWait-=dt)<=0){phrase(t,birdLevel);birdWait=(1+3*Math.random())/Math.max(birdLevel,.25)}
  },
  // A bird call: id from src/bird-mix.js, pan -1..1 (left..right on screen), gain 0..1 with distance.
  // alarm: the flock is going up (a louder, quicker version where the species has one).
  call(id,pan,level,alarm=false){
   if(!CALLS[id]||ctx.state!=='running'||level<.02)return
   const p=ctx.createStereoPanner(),g=gain(.22*Math.min(1,level)*(alarm?1.3:1));p.pan.value=Math.max(-1,Math.min(1,pan))
   g.connect(p).connect(callBus);CALLS[id](g,ctx.currentTime+.02)
   setTimeout(()=>p.disconnect(),5000)
  },
  // A roll of thunder `delay` seconds from now; strength 0..1 from the rain.
  thunder(delay,strength){
   const len=Math.floor(ctx.sampleRate*(3+Math.random())),buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0)
   const bumps=Array.from({length:Math.ceil(len/ctx.sampleRate*4)+2},()=>.45+.55*Math.random()) // a rumble that rolls, four times a second
   let brown=0,peak=0
   for(let i=0;i<len;i++){
    const s=i/ctx.sampleRate,k=s*4,j=Math.floor(k),f=k-j,roll=bumps[j]+(bumps[j+1]-bumps[j])*f
    brown=(brown+.02*(Math.random()*2-1))/1.02
    d[i]=brown*Math.min(1,s/.03)*Math.exp(-s/1.3)*roll+(Math.random()*2-1)*.08*Math.exp(-s/.06) // the crack, then the roll
    peak=Math.max(peak,Math.abs(d[i]))
   }
   for(let i=0;i<len;i++)d[i]/=peak
   const src=ctx.createBufferSource(),g=gain(.9*(.5+.5*strength))
   src.buffer=buf;src.connect(filter('lowpass',260+Math.random()*300,.7)).connect(g).connect(out);src.start(ctx.currentTime+delay)
  }
 }
}
