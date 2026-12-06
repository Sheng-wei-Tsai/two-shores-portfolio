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
   g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.16*level,s+.012);g.gain.exponentialRampToValueAtTime(.001,s+d)
   o.connect(g).connect(pan);o.start(s);o.stop(s+d+.02)
  }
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
