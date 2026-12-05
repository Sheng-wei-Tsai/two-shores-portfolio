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
  nodes={master,body,sub,lfo,filter}
 }
 return {
  start,
  get muted(){return muted},
  toggle(){muted=!muted;localStorage.setItem('ride-muted',muted?'1':'0');if(!muted)start();return muted},
  update(speed,throttle){
   if(!nodes)return
   const t=ctx.currentTime,rev=Math.min(Math.abs(speed)/7,1.3)+throttle*.12,f=34+rev*62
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
  pause(hidden){if(ctx)hidden?ctx.suspend():ctx.resume()}
 }
}
