// How loud each sound layer should be, as plain arithmetic (no Web Audio), so it can be tested on its
// own (tests/sound-mix.test.mjs). src/nature-sound.js turns these 0..1 levels into gains.
import { inside, edgeDist } from './ground.js'

const clamp=v=>Math.min(1,Math.max(0,v))
const smooth=(e0,e1,x)=>{const t=clamp((x-e0)/(e1-e0));return t*t*(3-2*t)}
// 1 between hours a and b, fading over f hours on each side.
const between=(h,a,b,f)=>smooth(a-f,a,h)*(1-smooth(b,b+f,h))

// Distance to the nearest shoreline from a point on land; 0 at sea, on the pier or on the bridge.
// About 50 polygon edges, so it is cheap enough to work out every frame without a grid.
export function coastDist(shores,x,z){
 let d=0
 for(const p of shores)if(inside(p,x,z))d=Math.max(d,edgeDist(p,x,z))
 return d
}

// wind, rain: the weather director's mix; season 0..3 (spring..winter); hour 0..24; coast: coastDist;
// height above the sea; duck 0..1 lowers everything while the rider is in the plane.
export function natureMix({wind,rain,season,hour,coast,height,duck=0}){
 const dry=1-smooth(.15,.6,rain),keep=1-.9*duck
 return {
  wind:clamp(.15+.7*wind+height/40)*keep,
  rain:clamp(rain)*keep,
  waves:(1-smooth(1,22,coast))*keep,
  cicadas:season===1?between(hour,9,18,1.5)*dry*keep:0, // 蟬: a summer day
  birds:between(hour,5.5,10,.75)*dry*(season===3?.5:1)*keep, // the dawn chorus, thinner in winter
  crickets:season===3?0:clamp(smooth(19,20,hour)+1-smooth(4,5,hour))*dry*keep // warm nights
 }
}

// The airliner's engines per flight phase (src/flight.js), u 0..1 through the phase. level is
// loudness, pitch the spool (turbine speed), reverse the extra roar of reverse thrust after touchdown.
export function jetMix(phase,u){
 const r=(level,pitch,reverse=0)=>({level,pitch,reverse})
 switch(phase){
  case 'board':return r(.12,.15) // idling at the stand
  case 'taxi':return r(.2+.05*u,.25)
  case 'roll':return r(.25+.75*smooth(0,.4,u),.3+.7*smooth(0,.5,u)) // take-off thrust
  case 'climb':return r(1-.25*u,1)
  case 'cruise':return r(.22,.6) // a muffled hum above the clouds
  case 'descent':return r(.35,.5)
  case 'approach':return r(.4,.5)
  case 'rollout':return r(.25+.6*(1-u),.45+.4*(1-u),(1-u)**2)
  case 'turn':return r(.15*(1-u)+.05,.2)
  default:return r(0,0)
 }
}

// Sound is slower than light: the thunder rolls in 0.5 to 3 s after the flash.
export const thunderDelay=r=>.5+2.5*r
