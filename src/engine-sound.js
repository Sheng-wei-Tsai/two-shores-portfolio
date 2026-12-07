// A synthesised single-cylinder putt: no audio files to download.
// Browsers allow audio only after a user gesture, so start() is called from the first key or tap.
export function createEngineSound(){
 let ctx=null,nodes=null,muted=localStorage.getItem('ride-muted')==='1'
 function start(){
  if(ctx||muted)return
  ctx=new AudioContext()
  const master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination)
  const body=ctx.createOscillator();body.type='sawtooth'
  const sub=ctx.createOscillator();sub.type='square'
  const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=380;filter.Q.value=3
  const pulse=ctx.createGain();pulse.gain.value=.55
  const lfo=ctx.createOscillator();lfo.type='square'
  const depth=ctx.createGain();depth.gain.value=.45
  lfo.connect(depth).connect(pulse.gain)
  body.connect(filter);sub.connect(filter);filter.connect(pulse).connect(master)
  for(const o of [body,sub,lfo])o.start()
  // Tyre squeal: looping noise through a narrow band, silent until the brakes lock.
  const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0)
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1
  const noise=ctx.createBufferSource();noise.buffer=buf;noise.loop=true
  const squeal=ctx.createBiquadFilter();squeal.type='bandpass';squeal.frequency.value=2300;squeal.Q.value=9
  const skid=ctx.createGain();skid.gain.value=0
  noise.connect(squeal).connect(skid).connect(ctx.destination);noise.start()
  nodes={master,body,sub,lfo,filter,skid,squeal}
 }
 return {
  start,
  get ctx(){return ctx}, // shared with src/nature-sound.js
  get muted(){return muted},
  toggle(){muted=!muted;localStorage.setItem('ride-muted',muted?'1':'0');if(!muted)start();return muted},
  // rpm (0..1.2) comes from the gearbox: it climbs through each gear and drops at every shift.
  update(speed,throttle,rpm){
   if(!nodes)return
   const t=ctx.currentTime,rev=(rpm??Math.min(Math.abs(speed)/7,1.3))+throttle*.12,f=30+rev*78
   nodes.body.frequency.setTargetAtTime(f,t,.06);nodes.sub.frequency.setTargetAtTime(f/2,t,.06)
   nodes.lfo.frequency.setTargetAtTime(f/2.3,t,.06);nodes.filter.frequency.setTargetAtTime(260+rev*820,t,.08)
   nodes.master.gain.setTargetAtTime(muted?0:.035+rev*.06,t,.12)
  },
  thump(strength){
   if(!ctx||muted)return
   const t=ctx.currentTime,len=Math.floor(ctx.sampleRate*.14),buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**3
   const src=ctx.createBufferSource(),band=ctx.createBiquadFilter(),gain=ctx.createGain()
   src.buffer=buf;band.type='bandpass';band.frequency.value=160+Math.random()*120;gain.gain.value=Math.min(.5,strength*.12)
   src.connect(band).connect(gain).connect(ctx.destination);src.start(t)
  },
  clunk(){
   if(!ctx||muted)return
   const t=ctx.currentTime,len=Math.floor(ctx.sampleRate*.05),buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**4
   const src=ctx.createBufferSource(),band=ctx.createBiquadFilter(),gain=ctx.createGain()
   src.buffer=buf;band.type='bandpass';band.frequency.value=700;band.Q.value=2;gain.gain.value=.22
   src.connect(band).connect(gain).connect(ctx.destination);src.start(t)
  },
  skid(level){
   if(!nodes)return
   const t=ctx.currentTime
   nodes.skid.gain.setTargetAtTime(muted?0:level*.09,t,.04);nodes.squeal.frequency.setTargetAtTime(2000+level*700,t,.1)
  },
  pause(hidden){if(ctx)hidden?ctx.suspend():ctx.resume()}
 }
}
