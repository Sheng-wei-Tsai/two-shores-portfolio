// 環台賽車: stop on the chequered square by the start and the ride offers a race. Yes puts the bike
// on the 環台公路 start line, counts down 3-2-1 and times one lap of the island. The five best times
// go to the shared leaderboard API (server/, a Go service) with the rider's country, and the board
// beside the start line shows the world's top five with flags. Offline, the board falls back to the
// best five laps kept in this browser (localStorage).
import { t as tr, onLang } from './lang.js'
import * as T from 'three'

const KEY='two-shores:race-top5',FILL=1.1,PAD=[-26,9] // pad centre [x, z]
const API=new URLSearchParams(location.search).get('api')??'https://api.byhenrytsai.com' // ?api= for a local server
const flagOf=cc=>/^[A-Z]{2}$/.test(cc)&&cc!=='XX'?String.fromCodePoint(...[...cc].map(c=>0x1f1e6+c.charCodeAt(0)-65)):'🏳'
const place=cc=>{try{return new Intl.DisplayNames([tr('en','zh-Hant')],{type:'region'}).of(cc)}catch{return cc}}
async function call(path,body){
 const r=await fetch(API+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
 if(!r.ok)throw new Error(r.status+' '+await r.text())
 return r.json()
}

// The same Catmull-Rom loop src/blender/islands.py paints: 12 samples per control point.
function loop(ctrl){
 const n=ctrl.length,out=[]
 for(let i=0;i<n;i++){
  const a=ctrl[(i+n-1)%n],b=ctrl[i],c=ctrl[(i+1)%n],d=ctrl[(i+2)%n]
  for(let k=0;k<12;k++){const t=k/12;out.push([0,1].map(j=>.5*(2*b[j]+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t*t*t)))}
 }
 return out
}
const fmt=s=>`${Math.floor(s/60)}:${(s%60).toFixed(2).padStart(5,'0')}`
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v.filter(e=>typeof e?.t==='number'):[]}catch{return []}}

function chequer(size,cells,a,b){
 const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),s=size/cells
 for(let i=0;i<cells;i++)for(let j=0;j<cells;j++){g.fillStyle=(i+j)%2?a:b;g.fillRect(i*s,j*s,s,s)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
const make=(tag,css,text)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(text)e.textContent=text;return e}

export function createRace({scene,world,ground,host,say,moveTo}){
 const track=world.islands[0].track,P=loop(track.ctrl),N=P.length,S0=track.start*12,LEAD=3
 const dir=i=>{const a=P[(i+N-1)%N],b=P[(i+1)%N],d=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/d,(b[1]-a[1])/d]}
 // Which side of the road the sea is on: the loop's winding decides it.
 let area=0;for(let i=0;i<N;i++){const a=P[i],b=P[(i+1)%N];area+=a[0]*b[1]-b[0]*a[1]}
 const outward=i=>{const [tx,tz]=dir(i);return area>0?[tz,-tx]:[-tz,tx]}

 // ---- the square by the start street ----
 const pad=new T.Group();pad.position.set(PAD[0],ground.height(...PAD)+.025,PAD[1]);scene.add(pad)
 const base=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.MeshStandardMaterial({map:chequer(256,8,'#1d1f22','#f1ece0'),roughness:.8}))
 base.rotation.x=-Math.PI/2;base.receiveShadow=true;pad.add(base)
 const fill=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.MeshBasicMaterial({color:0xe8c23a,transparent:true,opacity:.55,depthWrite:false}))
 fill.rotation.x=-Math.PI/2;fill.position.y=.006;fill.scale.set(1,1e-3,1);pad.add(fill)
 const pole=new T.Mesh(new T.CylinderGeometry(.04,.04,3,6),new T.MeshStandardMaterial({color:0x8d8f8c}));pole.position.set(1.2,1.5,-1.2);pole.castShadow=true;pad.add(pole)
 const flag=new T.Mesh(new T.PlaneGeometry(1.1,.72).translate(.55,0,0),new T.MeshStandardMaterial({map:chequer(64,4,'#1d1f22','#f1ece0'),side:T.DoubleSide}));flag.position.set(1.24,2.6,-1.2);pad.add(flag)
 // A sign behind the square, so a first visit knows the race is there: it asks, and shows the record.
 const invite=document.createElement('canvas');invite.width=512;invite.height=300
 const inviteTex=new T.CanvasTexture(invite);inviteTex.colorSpace=T.SRGBColorSpace
 const stand=new T.Group();stand.position.set(-.6,0,-2.1);pad.add(stand)
 const card=new T.Mesh(new T.PlaneGeometry(3.4,2),new T.MeshBasicMaterial({map:inviteTex,toneMapped:false}));card.position.y=2.55;stand.add(card)
 const cardBack=new T.Mesh(new T.BoxGeometry(3.58,2.18,.08),new T.MeshStandardMaterial({color:0x2c3a35}));cardBack.position.set(0,2.55,-.05);cardBack.castShadow=true;stand.add(cardBack)
 for(const x of [-1.4,1.4]){const p=new T.Mesh(new T.BoxGeometry(.09,1.6,.09),new T.MeshStandardMaterial({color:0x6d706c}));p.position.set(x,.8,-.05);p.castShadow=true;stand.add(p)}
 function drawInvite(){
  const g=invite.getContext('2d'),best=(shared?shared.top:load())[0]
  g.fillStyle='#183029';g.fillRect(0,0,512,300);g.strokeStyle='#e8c23a';g.lineWidth=8;g.strokeRect(6,6,500,288)
  g.textAlign='center';g.fillStyle='#fff5dc';g.font='bold 72px "PingFang TC","Heiti TC",sans-serif';g.fillText('🏁 要比賽嗎？',256,88)
  g.fillStyle='#e8c23a';g.font='bold 40px "Helvetica Neue",sans-serif';g.fillText('RACE ROUND TAIWAN?',256,142)
  g.fillStyle='#f3e9d6';g.font='bold 30px "PingFang TC","Helvetica Neue",sans-serif';g.fillText('停在格子上 · Stop on the square',256,196)
  g.fillStyle='#c9bfa6';g.font='26px "PingFang TC","Helvetica Neue",sans-serif'
  g.fillText(best?`${shared?'世界紀錄 World record':'最佳 Best'} ${fmt(best.t)} ${best.cc?flagOf(best.cc):''}`:'繞島一圈 · One lap of the island',256,250)
  inviteTex.needsUpdate=true
 }

 // ---- leaderboard by the start line, on the inland side, facing the sea where the camera rides ----
 const board=document.createElement('canvas');board.width=512;board.height=440
 const boardTex=new T.CanvasTexture(board);boardTex.colorSpace=T.SRGBColorSpace
 const sign=new T.Group()
 const [sx,sz]=P[S0],[ox,oz]=outward(S0),[tx,tz]=dir(S0),bx=sx-ox*5.4+tx*4,bz=sz-oz*5.4+tz*4
 sign.position.set(bx,ground.height(bx,bz),bz);sign.rotation.y=Math.atan2(ox,oz)
 const face=new T.Mesh(new T.PlaneGeometry(4.2,3.61),new T.MeshBasicMaterial({map:boardTex,toneMapped:false}));face.position.y=3.25;sign.add(face)
 const back=new T.Mesh(new T.BoxGeometry(4.4,3.81,.12),new T.MeshStandardMaterial({color:0x2c3a35}));back.position.set(0,3.25,-.07);back.castShadow=true;sign.add(back)
 for(const x of [-1.8,1.8]){const p=new T.Mesh(new T.BoxGeometry(.12,1.4,.12),new T.MeshStandardMaterial({color:0x6d706c}));p.position.set(x,.7,-.07);p.castShadow=true;sign.add(p)}
 scene.add(sign)
 let shared=null // the last board the API sent: {top:[{t,cc}], country, best}
 function drawBoard(highlight=-1){
  const g=board.getContext('2d'),top=shared?shared.top:load()
  g.fillStyle='#183029';g.fillRect(0,0,512,440);g.strokeStyle='#e8c23a';g.lineWidth=8;g.strokeRect(8,8,496,424)
  g.fillStyle='#f3e9d6';g.textAlign='center';g.font='bold 44px "PingFang TC","Heiti TC",sans-serif';g.fillText('環台賽車 排行榜',256,68)
  g.font='21px "Helvetica Neue",sans-serif';g.fillStyle='#c9bfa6';g.fillText(shared?'ROUND-TAIWAN · WORLD TOP 5':'ROUND-TAIWAN · TOP 5 ON THIS DEVICE',256,102)
  for(let i=0;i<5;i++){
   const y=158+i*48,e=top[i]
   if(i===highlight){g.fillStyle='#e8c23a40';g.fillRect(30,y-36,452,46)}
   g.fillStyle=i===0&&e?'#e8c23a':'#f3e9d6';g.font='bold 38px ui-monospace,Menlo,monospace'
   g.textAlign='left';g.fillText(`${i+1}.`,48,y)
   if(e?.cc){g.font='34px "Apple Color Emoji","Segoe UI Emoji",sans-serif';g.fillText(flagOf(e.cc),112,y);g.font='bold 24px ui-monospace,Menlo,monospace';g.fillText(e.cc==='XX'?'':e.cc,160,y-4)}
   g.font='bold 38px ui-monospace,Menlo,monospace';g.textAlign='right';g.fillText(e?`${e.t.toFixed(2)} s`:'—',462,y)
  }
  if(shared){
   g.textAlign='center';g.fillStyle='#c9bfa6';g.font='22px "PingFang TC","Helvetica Neue",sans-serif'
   const cc=shared.country,who=cc==='XX'?'你的國家 Your country':`${flagOf(cc)} ${place(cc)}`
   g.fillText(shared.best?`${who} 最佳 best ${shared.best.t.toFixed(2)} s`:`${who}：還沒有紀錄 · no laps yet`,256,412)
  }
  boardTex.needsUpdate=true;drawInvite()
 }
 const refresh=()=>call('/api/leaderboard').then(b=>{shared=b;drawBoard()}).catch(e=>console.warn('leaderboard offline:',e.message))
 refresh()
 drawBoard()

 // ---- on screen: the question, the countdown and the lap clock ----
 const mid='position:absolute;left:50%;transform:translateX(-50%);z-index:5;font-family:"PingFang TC","Helvetica Neue",sans-serif'
 const ask=make('div',mid+';top:34%;background:#f8f4eb;border:1px solid #78786c;border-top:4px solid #e8c23a;border-radius:8px;padding:18px 22px;text-align:center;box-shadow:0 8px 30px #0005;color:#263830;min-width:280px')
 ask.setAttribute('role','dialog');ask.hidden=true
 const yes=make('button','background:#25483e;color:#fff5dc;border-color:#557467;margin-right:8px'),no=make('button',''),q=make('div','font-size:20px;font-weight:600;margin-bottom:6px'),sub=make('div','font-size:13px;margin-bottom:14px')
 ask.append(q,sub,yes,no)
 onLang(()=>{ask.setAttribute('aria-label',tr('Race','環台賽車'));yes.textContent=tr('Start (E)','開始 (E)');no.textContent=tr('No (Esc)','不要 (Esc)');q.textContent=tr('🏁 Race round Taiwan?','🏁 要開始環台賽車嗎？');sub.textContent=tr('One lap of the island · the best 5 times go on the board','繞島一圈 · 前 5 名上排行榜')})
 const big=make('div',mid+';top:28%;font-size:88px;font-weight:800;color:#fff5dc;text-shadow:0 4px 18px #000a;pointer-events:none;white-space:nowrap');big.hidden=true
 const clock=make('div',mid+';top:120px;background:#1c2124e6;color:#f3e9d6;padding:8px 16px;border-radius:20px;font:600 18px ui-monospace,Menlo,monospace;pointer-events:none');clock.hidden=true
 host.append(ask,big,clock)

 let state='idle',level=0,armed=true,t=0,count=0,prog=0,run=0,hold=0
 const nearest=(x,z,from,span)=>{let best=from,bd=1e9;for(let k=-span;k<=span;k++){const i=(from+k+N)%N,d=(P[i][0]-x)**2+(P[i][1]-z)**2;if(d<bd){bd=d;best=i}}return [best,Math.sqrt(bd)]}
 function start(){
  ask.hidden=true;state='count';count=3.4;t=0;run=0;prog=(S0-LEAD+N)%N;refresh()
  const [x,z]=P[prog],[dx,dz]=dir(prog);moveTo(x,z,Math.atan2(-dz,dx))
  big.style.fontSize='88px';big.hidden=false;clock.hidden=false;clock.textContent='⏱ 0:00.00'
 }
 function decline(){ask.hidden=true;state='idle'}
 function stop(msg){state='idle';big.hidden=true;clock.hidden=true;ask.hidden=true;if(msg)say(msg,2600)}
 function finish(){
  const e={t:+t.toFixed(2),at:Date.now()},top=[...load(),e].sort((a,b)=>a.t-b.t),rank=top.indexOf(e)
  try{localStorage.setItem(KEY,JSON.stringify(top.slice(0,5)))}catch{}
  if(!shared)drawBoard(rank<5?rank:-1)
  state='done';hold=4.5
  big.style.fontSize='54px';big.textContent=`🏁 ${e.t.toFixed(2)} s`;big.hidden=false
  const offline=()=>{say(rank===0?tr('🏆 New record!','🏆 新紀錄！'):rank<5?tr(`No. ${rank+1} on the board`,`第 ${rank+1} 名`):tr('Finished. Have another go?','完成！再試一次？'),4200)}
  call('/api/times',{t:e.t}).then(r=>{
   shared=r;drawBoard(r.rank<=5?r.rank-1:-1)
   const cc=r.country,mine=cc==='XX'?'':' · '+tr(`${flagOf(cc)} No. ${r.countryRank} in ${place(cc)}`,`${flagOf(cc)} ${place(cc)}第 ${r.countryRank} 名`)
   say(r.rank===1?tr('🏆 World record!','🏆 世界第一！')+mine:tr(`🌏 World No. ${r.rank}`,`🌏 世界第 ${r.rank} 名`)+mine,5200)
  }).catch(()=>{if(shared)drawBoard();offline()})
 }
 yes.onclick=start;no.onclick=decline

 return {
  rect:(()=>{const r=sign.rotation.y,hx=2.2*Math.abs(Math.cos(r))+.1,hz=2.2*Math.abs(Math.sin(r))+.1;return [bx-hx,bx+hx,bz-hz,bz+hz]})(), // the board's footprint
  board, // the leaderboard canvas, for scripted checks
  get racing(){return state==='count'||state==='race'},
  get frozen(){return state==='count'||state==='ask'},
  key(k){ // true when the race used the key
   if(state==='ask'){if(k==='e'||k==='enter'){start();return true}if(k==='escape'){decline();return true}return ['w','a','s','d'].includes(k)}
   if(this.racing&&k==='escape'){stop(tr('Race abandoned','已離開賽車'));return true}
   if(this.racing&&k==='r')return true // no respawning mid-race
   return false
  },
  cancel(){if(state!=='idle')stop()},
  // Camera azimuth for the chase: from the sea side of the road, square to the direction of travel.
  bearing(x,z){if(!this.racing)return null;const [vx,vz]=outward(nearest(x,z,prog,8)[0]);return Math.atan2(vx,vz)},
  step(dt,{x,z,pace,gas}){
   flag.rotation.y=Math.sin(performance.now()/420)*.3 // the flag flutters; ambient frames show it
   if(state==='idle'){
    // The square fills while the bike stands on it, then asks.
    const on=Math.abs(x-PAD[0])<1.4&&Math.abs(z-PAD[1])<1.4
    if(!on)armed=true
    const to=on&&armed&&pace<.35&&gas<=0?Math.min(1,level+dt/FILL):Math.max(0,level-dt*2)
    if(to===level)return false
    level=to;fill.scale.set(1,Math.max(level,1e-3),1);fill.position.z=1.3*(1-level)
    if(level>=1){level=0;fill.scale.set(1,1e-3,1);armed=false;state='ask';ask.hidden=false;yes.focus()}
    return true
   }
   if(state==='ask')return false
   if(state==='done'){if((hold-=dt)<=0){big.hidden=true;clock.hidden=true;state='idle'}return false}
   if(state==='count'){
    count-=dt;const n=Math.ceil(count-.4)
    big.textContent=n>0?String(n):'GO!'
    if(count<=.4){state='race';t=0}
    return true
   }
   // Racing. The GO! lingers a moment.
   if(count>-1){count-=dt;if(count<=0&&!big.hidden)big.hidden=true}
   t+=dt;clock.textContent='⏱ '+fmt(t)
   // Progress only counts along the road, a few metres at a time, so cutting across does not pay.
   const [i,d]=nearest(x,z,prog,6)
   if(d<9){const s=(i-prog+N)%N;if(s>0&&s<N/2){run+=s;prog=i}}
   if(run>=N+LEAD)finish()
   else if(d>28)stop(tr('Too far off the course','離開賽道太遠'))
   return true
  },
 }
}
