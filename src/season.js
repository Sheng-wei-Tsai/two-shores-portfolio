// Seasons, weather and the trees' year, as plain data and arithmetic (no three.js), so they can be
// tested on their own (tests/season.test.mjs). Island 0 is Taiwan (UTC+8), island 1 Brisbane (UTC+10):
// the same months, opposite seasons.

// Month 0..11 on an island, from real time plus the minutes flights have added to the world clock.
export const monthAt=(ms,offsetMin,island)=>new Date(ms+(offsetMin+(8+2*island)*60)*60000).getUTCMonth()
// 0 spring, 1 summer, 2 autumn, 3 winter. Taiwan: Mar–May spring; Brisbane: the opposite.
export const seasonOf=(month,island)=>(Math.floor(((month+10)%12)/3)+2*island)%4
// The middle month of each season, per island: a forced season shows this month's trees.
export const MID=[[3,6,9,0],[9,0,3,6]]
// Summer days start earlier and end later; winter the other way (minutes).
export const sunShift=season=>[0,-45,0,45][season]
export const SEASON_NAMES=[['Spring','春'],['Summer','夏'],['Autumn','秋'],['Winter','冬']]

export const STATES=['clear','cloudy','drizzle','rain','storm','mist','windy']
export const STATE_NAMES={clear:['Clear','晴'],cloudy:['Cloudy','多雲'],drizzle:['Drizzle','毛毛雨'],rain:['Rain','下雨'],storm:['Storm','雷雨'],mist:['Mist','起霧'],windy:['Windy','起風']}
// What each state does to the world, 0..1.
export const OUT={
 clear:{cover:0,rain:0,wind:.2,fog:0},
 cloudy:{cover:.6,rain:0,wind:.3,fog:.05},
 drizzle:{cover:.7,rain:.35,wind:.25,fog:.2},
 rain:{cover:.85,rain:.8,wind:.45,fog:.25},
 storm:{cover:1,rain:1,wind:.85,fog:.3},
 mist:{cover:.45,rain:0,wind:.05,fog:.85},
 windy:{cover:.25,rain:0,wind:1,fog:0}
}
// Weights per island and season (the spec's table).
export const WEIGHTS=[
 [{mist:30,drizzle:30,cloudy:25,clear:15},{clear:45,storm:30,cloudy:15,rain:10},{clear:55,cloudy:20,windy:25},{drizzle:40,cloudy:35,clear:15,mist:10}],
 [{clear:60,cloudy:25,storm:15},{clear:45,storm:30,cloudy:15,rain:10},{clear:60,cloudy:30,rain:10},{clear:75,cloudy:20,mist:5}]
]
// Drifting petals and leaves: white tung blossom in a Taiwan spring, red and orange leaves in a Taiwan
// autumn, purple jacaranda in a Brisbane spring.
export const PETALS=[[0xf6f2e8,null,0xd4612c,null],[0x9a7fd6,null,null,null]]

const pick=(row,{island,season,hour},rand,first)=>{
 const w={...row}
 if(hour<13||hour>=18){w.clear=(w.clear??0)+(w.storm??0);delete w.storm} // storms build in the afternoon
 if(island===1&&season===3&&hour>=10){w.clear=(w.clear??0)+(w.mist??0);delete w.mist} // morning mist only
 const items=Object.entries(w).map(([k,v])=>[k,first?v*v:v]) // a visit opens on the season's character
 let r=rand()*items.reduce((a,[,v])=>a+v,0)
 for(const [k,v] of items)if((r-=v)<0)return k
 return items[0][0]
}
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
const BLEND=20

export function createDirector(rand=Math.random){
 let state=null,from=OUT.clear,blend=BLEND,timer=0,key='',forced=null,nextFlash=0,flashT=1
 const mix=()=>{const k=smooth(blend/BLEND),to=OUT[state],o={};for(const c of ['cover','rain','wind','fog'])o[c]=from[c]+(to[c]-from[c])*k;return o}
 const go=(s,snap)=>{from=snap?OUT[s]:mix();state=s;blend=snap?BLEND:0;timer=120+120*rand()}
 return {
  // dt in seconds; ctx: {island, season, hour (0..24), motion}
  step(dt,ctx){
   const k=ctx.island+':'+ctx.season
   if(forced&&state!==forced)go(forced,state===null)
   else if(!forced&&(state===null||k!==key))go(pick(WEIGHTS[ctx.island][ctx.season],ctx,rand,true),true) // a new place or season: start there
   else if(!forced&&(timer-=dt)<=0)go(pick(WEIGHTS[ctx.island][ctx.season],ctx,rand,false),false)
   key=k;blend=Math.min(BLEND,blend+dt)
   const o=mix()
   // Lightning: a double flicker about every 6–20 s in a storm, only with motion on.
   let flash=0,thunder=false
   if(ctx.motion&&o.rain>.9&&state==='storm'){
    if((nextFlash-=dt)<=0){nextFlash=6+14*rand();flashT=0;thunder=true}
   }else nextFlash=Math.min(nextFlash,6+14*rand())
   if(flashT<.3){const t=flashT;flash=t<.06?1:t<.09?.2:t<.14?.8:Math.max(0,.8*(1-(t-.14)/.16));flashT+=dt;if(!ctx.motion)flash=0}
   const petals=PETALS[ctx.island][ctx.season]===null?0:Math.max(0,.8-o.rain*.6)*(.6+.4*o.wind)
   return {state,...o,flash,thunder,petals}
  },
  force(s){forced=s&&OUT[s]?s:null},
  reset(){state=null;key=''}
 }
}

// The trees' year, per material. Rules are for months 1..12 (a range like '12-1' wraps the new year):
// '' keeps the colour from Blender, '-' hides the material (bare branches show), '#rrggbb' recolours.
// `rest` applies to months no rule names. Taiwan materials use Taiwan's month, Brisbane's Brisbane's.
export const TREES={
 // Taiwan
 'Golden rain bloom':{island:0,rest:'-','9-10':''}, // 台灣欒樹: yellow flowers
 'Golden rain capsule':{island:0,rest:'-','10-11':'','12':'#a0673f'}, // red capsules ripening brown
 'Kapok leaf':{island:0,'12-4':'-'}, // 木棉: bare in winter, then red flowers on bare branches
 'Kapok bloom':{island:0,rest:'-','2-4':''},
 'Cherry leaf':{island:0,'1-2':'-'}, // 山櫻花: deep pink before the leaves
 'Cherry bloom':{island:0,rest:'-','1-3':''},
 'Flame leaf':{island:0,'1-3':'#9ba450'}, // 鳳凰木: scarlet in early summer, thin and yellowing in winter
 'Flame bloom':{island:0,rest:'-','6-7':''},
 'Tung bloom':{island:0,rest:'-','4-5':''}, // 油桐: "May snow", petals on the ground
 'Tung petals':{island:0,rest:'-','4-5':''},
 'Azalea bloom':{island:0,rest:'-','3-4':''}, // 杜鵑: the low bushes by the start flower in spring
 'Sweetgum leaf':{island:0,'11':'#d4702e','12':'#b83a2a','1-2':'-','3':'#8e8a5c'}, // 楓香: red, bare, new leaves
 // Brisbane
 'Jacaranda crown':{island:1,rest:'#5f8a3e','8':'#b4a64c','9':'-','10-11':''}, // yellowing, bare, purple
 'Poinciana leaf':{island:1,'8-9':'#9ba450'},
 'Poinciana bloom':{island:1,rest:'-','12-1':''},
 'Frangipani leaf':{island:1,'6-8':'-'},
 'Frangipani bloom':{island:1,rest:'-','11-4':''},
 'Bottlebrush bloom':{island:1,rest:'-','9-12':''},
 'Wattle bloom':{island:1,rest:'-','7-9':''}
}
const inRange=(spec,m)=>spec.split(',').some(r=>{const [a,b=a]=r.split('-').map(Number);return a<=b?m>=a&&m<=b:m>=a||m<=b})
// month 0..11 → {visible, color: '#rrggbb' or null for Blender's own colour}
export function treeLook(name,month){
 const t=TREES[name];if(!t)return {visible:true,color:null}
 const m=month+1,key=Object.keys(t).find(k=>k!=='island'&&k!=='rest'&&inRange(k,m)),v=key?t[key]:t.rest??''
 return {visible:v!=='-',color:v.startsWith('#')?v:null}
}
