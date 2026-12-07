// A vehicle's tune and its horn, synthesised on the engine's AudioContext: the garbage truck's
// Für Elise and air horn, or the ice-cream van's Greensleeves and ding-dong. The tune plays on a small
// chime voice through a loudspeaker's narrow band, as the speakers on their roofs sound.
// Notes are scheduled a third of a second ahead; after a pause (muted, out of earshot, a hidden tab)
// it picks up from now rather than playing the missed notes in a rush.
import { MELODY, SIXTEENTH, noteHz } from './truck-mix.js'

export function createTruckSound(ctx,{melody=MELODY,sixteenth=SIXTEENTH,horn='air'}={}){
 const gain=v=>{const g=ctx.createGain();g.gain.value=v;return g}
 const filter=(type,f,q=.7)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b}
 // Loudspeaker: a gentle clip, then 450 Hz to 3.2 kHz.
 const pan=ctx.createStereoPanner(),level=gain(0),bus=gain(1),clip=ctx.createWaveShaper(),curve=new Float32Array(256)
 for(let i=0;i<256;i++){const x=i/127.5-1;curve[i]=Math.tanh(x*2.2)/Math.tanh(2.2)}
 clip.curve=curve
 bus.connect(clip).connect(filter('highpass',450)).connect(filter('lowpass',3200)).connect(level).connect(pan).connect(ctx.destination)
 const hornPan=ctx.createStereoPanner();hornPan.connect(ctx.destination)

 // One chime: a sine with a bell partial and a little square for the tinny edge.
 function chime(t,f,dur){
  const ring=Math.min(.7,dur*3.2)
  for(const [mult,type,v,decay] of [[1,'sine',.55,ring],[2.76,'sine',.12,ring*.4],[1,'square',.05,ring*.6]]){
   const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f*mult
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+decay)
   o.connect(g).connect(bus);o.start(t);o.stop(t+decay+.02)
  }
 }
 let next=0,idx=0
 return {
  // playing: on its round and on the island in view; near: 0..1 from musicLevel(); p: pan -1..1.
  update(playing,near,p,muted){
   const t=ctx.currentTime
   level.gain.setTargetAtTime(muted||!playing?0:.16*near,t,.25)
   pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,p)),t,.15)
   if(!playing||muted||ctx.state!=='running'||near<.004){next=0;return}
   if(next<t)next=t+.05
   while(next<t+.35){const [m,len]=melody[idx];if(m)chime(next,noteHz(m),len*sixteenth);next+=len*sixteenth;idx=(idx+1)%melody.length}
  },
  // Two short blasts of a truck's air horn, or the van's ding-dong.
  honk(near,p){
   if(ctx.state!=='running')return
   const t=ctx.currentTime+.02,g=gain(0),lp=filter('lowpass',1400,.8)
   hornPan.pan.setValueAtTime(Math.max(-1,Math.min(1,p)),t)
   if(horn==='chime'){g.connect(hornPan);for(const [s,f] of [[0,1319],[.38,1047]])for(const [mult,v] of [[1,.2],[2.76,.05]]){
    const o=ctx.createOscillator(),e=ctx.createGain();o.frequency.value=f*mult;e.gain.setValueAtTime(0,t+s);e.gain.linearRampToValueAtTime(v*near,t+s+.005);e.gain.exponentialRampToValueAtTime(.001,t+s+1.1)
    o.connect(e).connect(hornPan);o.start(t+s);o.stop(t+s+1.15)};return}
   lp.connect(g).connect(hornPan)
   for(const [s,d] of [[0,.22],[.32,.42]]){
    g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(.22*near,t+s+.02);g.gain.setValueAtTime(.22*near,t+s+d-.04);g.gain.linearRampToValueAtTime(0,t+s+d)
   }
   for(const f of [311,392]){const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(lp);o.start(t);o.stop(t+.8)}
  },
 }
}
