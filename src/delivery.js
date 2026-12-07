// 外送挑戰, the delivery challenge. Stop on the square in the hub (where the rice paddies were) and the
// ride offers a 3-minute shift. Orders come one at a time: ride to the shop under the orange light,
// stop to collect, ride to the address under the green light, stop to deliver. Each order pays by
// distance, plus a tip for speed, minus NT$20 for every hard knock with the food on board. The
// shift's takings go to the shared leaderboard API (server/) with the rider's country; the dispatch
// board shows the world's top five with flags. Offline, it keeps the best five in this browser.
// The rules and the places are in src/delivery-mix.js; every shop name is made up.
import * as T from 'three'
import { t as tr, onLang } from './lang.js'
import { SHIFT, STOP_R, HOLD, SPILL, KNOCK, KIOSKS, KIOSK_Z, dist, earn, tip, nextOrder, summary, clock } from './delivery-mix.js'

const KEY='two-shores:delivery-top5',FILL=1.1,PAD=[12,17.2] // the start square's centre [x, z]
const API=new URLSearchParams(location.search).get('api')??'https://api.byhenrytsai.com'
const ORANGE='#ec7a3c',TEAL='#2f7f86',GREEN='#38b07a',INK='#1c2124',CREAM='#f3e9d6'
const FONT='"PingFang TC","Heiti TC","Noto Sans TC",sans-serif'
const flagOf=cc=>/^[A-Z]{2}$/.test(cc)&&cc!=='XX'?String.fromCodePoint(...[...cc].map(c=>0x1f1e6+c.charCodeAt(0)-65)):'🏳'
const place=cc=>{try{return new Intl.DisplayNames([tr('en','zh-Hant')],{type:'region'}).of(cc)}catch{return cc}}
const nt=n=>'NT$'+Math.round(n).toLocaleString('en')
async function call(path,body){
 const r=await fetch(API+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
 if(!r.ok)throw new Error(r.status+' '+await r.text())
 return r.json()
}
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v.filter(e=>typeof e?.score==='number'):[]}catch{return []}}
const make=(tag,css,text)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(text!=null)e.textContent=text;return e}
// Fill an element from parts: plain strings, [text, colour] for a bold coloured word, or '\n' for a line break.
const rich=(e,parts)=>e.replaceChildren(...parts.map(p=>p==='\n'?document.createElement('br'):Array.isArray(p)?make('b','color:'+p[1],p[0]):document.createTextNode(p)))
const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.75})
function canvasTex(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}

// ---------- the hub's furniture ----------
function kiosk(k,ground){
 const g=new T.Group(),[x0,x1]=k.x,[z0,z1]=KIOSK_Z,w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2
 g.position.set(cx,ground.height(cx,cz),cz)
 const box=(sx,sy,sz,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
 box(w,2.3,d,0,1.15,0,mat('#e9e1cf'))                       // the cabin
 box(w+.1,.9,.35,0,.45,d/2+.17,mat(k.colour))               // the counter
 box(w-.4,.9,.04,0,1.55,d/2+.01,mat('#3b2a1e'))             // the serving window, dark inside
 box(w+.3,.14,d+.4,0,2.37,0,mat('#5b5f60'))                 // the roof
 // The awning: stripes of the kiosk's colour and cream, sloping out over the counter.
 const stripes=canvasTex(256,64,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?CREAM:k.colour;c.fillRect(i*W/8,0,W/8,H)}})
 const awn=new T.Mesh(new T.PlaneGeometry(w+.2,1.3),new T.MeshStandardMaterial({map:stripes,side:T.DoubleSide,roughness:.8}))
 awn.position.set(0,2.05,d/2+.55);awn.rotation.x=-Math.PI/2+.45;awn.castShadow=true;g.add(awn)
 // The sign over the window, both languages.
 const sign=canvasTex(512,160,(c,W,H)=>{
  c.fillStyle=INK;c.fillRect(0,0,W,H);c.strokeStyle=k.colour;c.lineWidth=10;c.strokeRect(5,5,W-10,H-10)
  c.textAlign='center';c.fillStyle='#fff5dc';c.font=`bold 70px ${FONT}`;c.fillText(k.zh,W/2,86)
  c.fillStyle='#e8c23a';c.font='bold 28px "Helvetica Neue",sans-serif';c.fillText(k.en.toUpperCase(),W/2,134)
 })
 const sh=(w-.2)*160/512
 const s=new T.Mesh(new T.PlaneGeometry(w-.2,sh),new T.MeshBasicMaterial({map:sign,toneMapped:false}))
 s.position.set(0,2.75,d/2+.2);g.add(s)
 box(w-.1,sh+.1,.06,0,2.75,d/2+.15,mat(INK))
 return g
}
// A delivery scooter with a thermal box, nose north, at (x, z).
function scooter(x,z,colour,ground,turn){
 const g=new T.Group();g.position.set(x,ground.height(x,z),z);g.rotation.y=Math.PI/2+turn
 const box=(sx,sy,sz,px,py,pz,m)=>{const o=new T.Mesh(new T.BoxGeometry(sx,sy,sz),m);o.position.set(px,py,pz);o.castShadow=true;g.add(o)}
 const wheel=new T.CylinderGeometry(.22,.22,.12,12).rotateX(Math.PI/2),tyre=mat('#222')
 for(const px of [.55,-.55]){const w=new T.Mesh(wheel,tyre);w.position.set(px,.22,0);w.castShadow=true;g.add(w)}
 box(1.2,.16,.36,0,.36,0,mat('#d9d4c7'))      // floorboard
 box(.5,.42,.4,-.38,.6,0,mat(colour))          // the body over the engine
 box(.48,.08,.3,-.36,.86,0,mat('#2a2a2a'))     // seat
 box(.12,.7,.18,.5,.65,0,mat(colour))          // leg shield and column
 box(.06,.06,.6,.52,1.02,0,mat('#3a3a3a'))     // bars
 box(.5,.46,.5,-.62,1.16,0,mat(colour))        // the thermal box
 box(.52,.06,.52,-.62,1.42,0,mat(CREAM))       // its lid
 return g
}

// ---------- the light over the next stop: a column, and a ring that fills while you wait ----------
function beacon(colour){
 const g=new T.Group();g.visible=false
 const col=new T.Mesh(new T.CylinderGeometry(.55,.9,16,20,1,true),new T.MeshBasicMaterial({color:colour,transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide}))
 col.position.y=8;g.add(col)
 const ring=new T.Mesh(new T.RingGeometry(STOP_R-.25,STOP_R,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:colour,transparent:true,opacity:.85,depthWrite:false}))
 ring.position.y=.06;g.add(ring)
 const fill=new T.Mesh(new T.CircleGeometry(STOP_R-.25,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:colour,transparent:true,opacity:.35,depthWrite:false}))
 fill.position.y=.05;fill.scale.setScalar(1e-3);g.add(fill)
 return {g,col,fill}
}

export function createDelivery({scene,ground,host,say,bike,camera,canvas}){
 const hub=new T.Group();hub.name='Delivery hub';scene.add(hub)
 const rects=[] // no-ride footprints [x0, x1, z0, z1] for src/ride.js
 for(const k of KIOSKS){hub.add(kiosk(k,ground));rects.push([k.x[0]-.1,k.x[1]+.1,KIOSK_Z[0],KIOSK_Z[1]+.35])}
 for(const [x,c,turn] of [[-1.5,ORANGE,.1],[.6,TEAL,-.12],[2.7,ORANGE,.05],[4.8,TEAL,-.08]])hub.add(scooter(x,24.3,c,ground,turn))
 rects.push([-2.2,5.5,23.6,25])

 // ---- the start square and the sign behind it ----
 const pad=new T.Group();pad.position.set(PAD[0],ground.height(...PAD)+.025,PAD[1]);hub.add(pad)
 const padTex=canvasTex(256,256,(c,W,H)=>{c.fillStyle=ORANGE;c.fillRect(0,0,W,H);c.fillStyle=CREAM;c.fillRect(16,16,W-32,H-32);c.font='150px "Apple Color Emoji","Segoe UI Emoji",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('🛵',W/2,H/2+8)})
 const base=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.MeshStandardMaterial({map:padTex,roughness:.8}));base.rotation.x=-Math.PI/2;base.receiveShadow=true;pad.add(base)
 const padFill=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.MeshBasicMaterial({color:ORANGE,transparent:true,opacity:.55,depthWrite:false}))
 padFill.rotation.x=-Math.PI/2;padFill.position.y=.006;padFill.scale.set(1,1e-3,1);pad.add(padFill)
 const invite=document.createElement('canvas');invite.width=512;invite.height=300
 const inviteTex=new T.CanvasTexture(invite);inviteTex.colorSpace=T.SRGBColorSpace
 const stand=new T.Group();stand.position.set(0,0,-2.2);pad.add(stand)
 const card=new T.Mesh(new T.PlaneGeometry(3.4,2),new T.MeshBasicMaterial({map:inviteTex,toneMapped:false}));card.position.y=2.55;stand.add(card)
 const cardBack=new T.Mesh(new T.BoxGeometry(3.58,2.18,.08),mat('#2c3a35'));cardBack.position.set(0,2.55,-.05);cardBack.castShadow=true;stand.add(cardBack)
 for(const x of [-1.4,1.4]){const p=new T.Mesh(new T.BoxGeometry(.09,1.6,.09),mat('#6d706c'));p.position.set(x,.8,-.05);p.castShadow=true;stand.add(p)}
 rects.push([PAD[0]-1.9,PAD[0]+1.9,PAD[1]-2.45,PAD[1]-2.05])

 // ---- the dispatch board: the world's top five shifts ----
 const board=document.createElement('canvas');board.width=512;board.height=440
 const boardTex=new T.CanvasTexture(board);boardTex.colorSpace=T.SRGBColorSpace
 const [bx,bz]=[15.9,12.6],sign=new T.Group();sign.position.set(bx,ground.height(bx,bz),bz);sign.rotation.y=-.3;hub.add(sign) // behind the square, east of the sign
 const face=new T.Mesh(new T.PlaneGeometry(4.2,3.61),new T.MeshBasicMaterial({map:boardTex,toneMapped:false}));face.position.y=3.25;sign.add(face)
 const back=new T.Mesh(new T.BoxGeometry(4.4,3.81,.12),mat('#2c3a35'));back.position.set(0,3.25,-.07);back.castShadow=true;sign.add(back)
 for(const x of [-1.8,1.8]){const p=new T.Mesh(new T.BoxGeometry(.12,1.4,.12),mat('#6d706c'));p.position.set(x,.7,-.07);p.castShadow=true;sign.add(p)}
 rects.push([bx-2.1,bx+2.1,bz-.8,bz+.8])

 let shared=null // the last board the API sent: {top:[{score,cc}], country, best}
 function drawInvite(){
  const g=invite.getContext('2d'),best=(shared?shared.top:load())[0]
  g.fillStyle='#2a1d14';g.fillRect(0,0,512,300);g.strokeStyle=ORANGE;g.lineWidth=8;g.strokeRect(6,6,500,288)
  g.textAlign='center';g.fillStyle='#fff5dc';g.font=`bold 72px ${FONT}`;g.fillText('🛵 接單嗎？',256,88)
  g.fillStyle=ORANGE;g.font='bold 40px "Helvetica Neue",sans-serif';g.fillText('TAKE ORDERS?',256,142)
  g.fillStyle=CREAM;g.font=`bold 30px ${FONT}`;g.fillText('停在格子上 · Stop on the square',256,196)
  g.fillStyle='#c9bfa6';g.font=`26px ${FONT}`
  g.fillText(best?`${shared?'世界紀錄 World record':'最佳 Best'} ${nt(best.score)} ${best.cc?flagOf(best.cc):''}`:'外送三分鐘 · A 3-minute shift',256,250)
  inviteTex.needsUpdate=true
 }
 function drawBoard(highlight=-1){
  const g=board.getContext('2d'),top=shared?shared.top:load()
  g.fillStyle='#2a1d14';g.fillRect(0,0,512,440);g.strokeStyle=ORANGE;g.lineWidth=8;g.strokeRect(8,8,496,424)
  g.fillStyle=CREAM;g.textAlign='center';g.font=`bold 44px ${FONT}`;g.fillText('外送挑戰 排行榜',256,68)
  g.font='21px "Helvetica Neue",sans-serif';g.fillStyle='#c9bfa6';g.fillText(shared?'DELIVERY · WORLD TOP 5':'DELIVERY · TOP 5 ON THIS DEVICE',256,102)
  for(let i=0;i<5;i++){
   const y=158+i*48,e=top[i]
   if(i===highlight){g.fillStyle='#ec7a3c40';g.fillRect(30,y-36,452,46)}
   g.fillStyle=i===0&&e?ORANGE:CREAM;g.font='bold 38px ui-monospace,Menlo,monospace'
   g.textAlign='left';g.fillText(`${i+1}.`,48,y)
   if(e?.cc){g.font='34px "Apple Color Emoji","Segoe UI Emoji",sans-serif';g.fillText(flagOf(e.cc),112,y);g.font='bold 24px ui-monospace,Menlo,monospace';g.fillText(e.cc==='XX'?'':e.cc,160,y-4)}
   g.font='bold 38px ui-monospace,Menlo,monospace';g.textAlign='right';g.fillText(e?nt(e.score):'—',462,y)
  }
  if(shared){
   g.textAlign='center';g.fillStyle='#c9bfa6';g.font=`22px ${FONT}`
   const cc=shared.country,who=cc==='XX'?'你的國家 Your country':`${flagOf(cc)} ${place(cc)}`
   g.fillText(shared.best?`${who} 最佳 best ${nt(shared.best.score)}`:`${who}：還沒有紀錄 · no shifts yet`,256,412)
  }
  boardTex.needsUpdate=true;drawInvite()
 }
 drawBoard()
 call('/api/leaderboard?game=delivery').then(b=>{shared=b;drawBoard()}).catch(e=>console.warn('delivery board offline:',e.message))

 // ---- on the bike: the box on the rack ----
 const parcel=new T.Group();parcel.visible=false;bike.add(parcel)
 const pbox=new T.Mesh(new T.BoxGeometry(.46,.42,.46),mat(ORANGE));pbox.position.set(-.82,1.27,0);pbox.castShadow=true;parcel.add(pbox)
 const plid=new T.Mesh(new T.BoxGeometry(.48,.05,.48),mat(CREAM));plid.position.set(-.82,1.5,0);parcel.add(plid)

 // ---- the markers over the next stop ----
 const pick=beacon(ORANGE),drop=beacon(GREEN);scene.add(pick.g,drop.g)

 // ---- on screen ----
 const mid='position:absolute;left:50%;transform:translateX(-50%);z-index:5;font-family:"PingFang TC","Helvetica Neue",sans-serif'
 const ask=make('div',mid+`;top:30%;background:#f8f4eb;border:1px solid #78786c;border-top:4px solid ${ORANGE};border-radius:8px;padding:18px 22px;text-align:center;box-shadow:0 8px 30px #0005;color:#263830;min-width:280px;max-width:min(92vw,380px)`)
 ask.hidden=true
 const askTitle=make('div','font-weight:700;font-size:20px;margin-bottom:4px'),askText=make('div','font-size:14px;color:#55605a;margin-bottom:12px;line-height:1.45')
 const btn=css=>make('button','font:600 15px inherit;padding:8px 16px;border-radius:6px;cursor:pointer;margin:0 4px;'+css)
 const yes=btn(`background:${ORANGE};color:#fff;border:0`),no=btn('background:transparent;color:#263830;border:1px solid #78786c')
 ask.append(askTitle,askText,yes,no)
 const hud=make('div',mid+`;top:124px;display:flex;gap:10px;align-items:center;background:${INK}e6;color:${CREAM};padding:7px 8px 7px 16px;border-radius:20px;font:600 16px ui-monospace,Menlo,monospace;white-space:nowrap`);hud.hidden=true
 const hudText=make('span'),quit=make('button',`font:600 13px inherit;background:#ffffff1a;color:${CREAM};border:0;border-radius:12px;padding:3px 9px;cursor:pointer`,'✕')
 hud.append(hudText,quit)
 const order=make('div',mid+`;top:166px;background:#f8f4ebf0;color:#263830;border-left:5px solid ${ORANGE};border-radius:6px;padding:6px 14px;font-size:15px;box-shadow:0 4px 14px #0003;white-space:nowrap;pointer-events:none`);order.hidden=true
 const arrow=make('div','position:absolute;z-index:5;width:44px;height:44px;margin:-22px 0 0 -22px;pointer-events:none;display:flex;align-items:center;justify-content:center');arrow.hidden=true
 const arrowHead=make('div',`width:0;height:0;border-left:13px solid transparent;border-right:13px solid transparent;border-bottom:24px solid ${ORANGE};filter:drop-shadow(0 2px 3px #0006)`)
 const arrowDist=make('div','position:absolute;top:44px;font:700 12px ui-monospace,Menlo,monospace;color:#fff;text-shadow:0 1px 3px #000;white-space:nowrap')
 arrow.append(arrowHead,arrowDist)
 const end=make('div',mid+`;top:26%;background:#f8f4eb;border:1px solid #78786c;border-top:4px solid ${ORANGE};border-radius:8px;padding:16px 24px;text-align:center;box-shadow:0 8px 30px #0005;color:#263830;min-width:260px;pointer-events:none`);end.hidden=true
 const endTitle=make('div','font-weight:700;font-size:22px;margin-bottom:6px'),endTotal=make('div','font:800 34px ui-monospace,Menlo,monospace;color:#c75a1f'),endLine=make('div','font-size:14px;color:#55605a;margin-top:4px')
 end.append(endTitle,endTotal,endLine)
 host.append(ask,hud,order,arrow,end)

 function label(){
  askTitle.textContent=tr('🛵 Start a 3-minute shift?','🛵 開始外送？')
  rich(askText,tr(['Collect at the ',['orange','#c75a1f'],' light, deliver at the ',['green','#23865a'],'. Stop on each for a second.','\n','Fast pays tips; knocks spill the soup.'],
   ['到',['橘色','#c75a1f'],'光柱取餐，送到',['綠色','#23865a'],'光柱，各停一秒。','\n','送得快有小費，撞到東西湯會灑。']))
  yes.textContent=tr('Start (E)','開始 (E)');no.textContent=tr('Not now (Esc)','先不要 (Esc)')
  quit.setAttribute('aria-label',tr('End shift','收工'))
 }

 // ---- the shift ----
 let state='idle',level=0,armed=true,left=0,job=null,done=[],wait=0,since=0,cool=0,hold=0
 const P=new T.Vector3()
 function showOrder(){
  const s=job.stage==='pickup'?job.pickup:job.drop,c=job.stage==='pickup'?ORANGE:GREEN
  order.style.borderLeftColor=c;arrowHead.style.borderBottomColor=c
  order.textContent=job.stage==='pickup'?tr(`🥡 Collect: ${s.en}`,`🥡 取餐：${s.zh}`):tr(`📦 Deliver to: ${s.en}`,`📦 送到：${s.zh}`)
 }
 label();onLang(()=>{label();if(job)showOrder()})
 function put(b,[x,z]){b.g.position.set(x,ground.height(x,z),z);b.g.visible=true;b.fill.scale.setScalar(1e-3)}
 function dispatch(){
  job={...nextOrder(job,[bike.position.x,bike.position.z]),stage:'pickup',t:0,spills:0}
  put(pick,job.pickup.at);drop.g.visible=false;parcel.visible=false;wait=0;showOrder()
 }
 function start(){
  ask.hidden=true;end.hidden=true;state='shift';left=SHIFT;done=[];job=null;hud.hidden=false;order.hidden=false
  dispatch();say(tr('🛵 Shift started: 3 minutes!','🛵 開工！三分鐘'),2200);canvas.focus()
 }
 function decline(){ask.hidden=true;state='idle';canvas.focus()}
 function clear(){job=null;pick.g.visible=drop.g.visible=false;parcel.visible=false;hud.hidden=order.hidden=arrow.hidden=true}
 function stop(msg){if(state==='idle')return;state='idle';clear();ask.hidden=end.hidden=true;if(msg)say(msg,2600)}
 // A number that floats up off the bike and fades.
 function popup(text,colour){
  bike.updateMatrixWorld();P.set(0,2.6,0).applyMatrix4(bike.matrixWorld).project(camera)
  const r=canvas.getBoundingClientRect(),h=host.getBoundingClientRect()
  const e=make('div',`position:absolute;z-index:6;left:${(P.x*.5+.5)*r.width+r.left-h.left}px;top:${(-P.y*.5+.5)*r.height+r.top-h.top}px;transform:translate(-50%,-50%);font:800 20px "PingFang TC","Helvetica Neue",sans-serif;color:${colour};text-shadow:0 2px 4px #000a,0 0 2px #000;pointer-events:none;transition:transform 1.4s ease-out,opacity 1.4s ease-in;white-space:nowrap`,text)
  host.append(e);requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transform='translate(-50%,-180%)';e.style.opacity='0'}))
  setTimeout(()=>e.remove(),1500)
 }
 function deliver(){
  const o={d:job.d,t:job.t,est:job.est,spills:job.spills};o.earned=earn(o);done.push(o)
  const t=tip(o.t,o.est)
  popup(`+${nt(o.earned)}${t?tr(` 💨 tip ${t}`,` 💨 小費 ${t}`):''}`,'#ffd36b')
  dispatch()
 }
 function finish(){
  state='done';hold=6;const s=summary(done);clear()
  endTitle.textContent=tr('🛵 Shift over!','🛵 下班了！');endTotal.textContent=nt(s.total)
  endLine.textContent=tr(`${s.orders} orders · tips ${nt(s.tips)} · ${s.spills} spills`,`${s.orders} 單 · 小費 ${nt(s.tips)} · 灑了 ${s.spills} 次`)
  end.hidden=false
  if(s.total<1){say(tr('No deliveries this time. Have another go?','這次沒送到，再試一次？'),3600);return}
  const e={score:s.total,at:Date.now()},top=[...load(),e].sort((a,b)=>b.score-a.score),rank=top.indexOf(e)
  try{localStorage.setItem(KEY,JSON.stringify(top.slice(0,5)))}catch{}
  if(!shared)drawBoard(rank<5?rank:-1)
  const offline=()=>say(rank===0?tr('🏆 Your best shift!','🏆 個人最佳！'):rank<5?tr(`No. ${rank+1} on this device`,`本機第 ${rank+1} 名`):tr('Have another go?','再跑一趟？'),4200)
  call('/api/scores',{game:'delivery',score:s.total}).then(r=>{
   shared=r;drawBoard(r.rank<=5?r.rank-1:-1)
   const cc=r.country,mine=cc==='XX'?'':' · '+tr(`${flagOf(cc)} No. ${r.countryRank} in ${place(cc)}`,`${flagOf(cc)} ${place(cc)}第 ${r.countryRank} 名`)
   say((r.rank===1?tr('🏆 World record!','🏆 世界第一！'):tr(`🌏 World No. ${r.rank}`,`🌏 世界第 ${r.rank} 名`))+mine,5200)
  }).catch(err=>{console.warn('delivery score not sent:',err.message);if(shared)drawBoard();offline()})
 }
 yes.onclick=start;no.onclick=decline;quit.onclick=()=>{stop(tr('Shift ended','已收工'));canvas.focus()}

 // An off-screen stop gets an arrow at the edge of the view pointing its way, with the distance.
 function pointAt([x,z],near){
  P.set(x,ground.height(x,z)+1,z).project(camera)
  if(Math.abs(P.x)<.92&&Math.abs(P.y)<.88){arrow.hidden=true;return}
  const r=canvas.getBoundingClientRect(),h=host.getBoundingClientRect(),k=Math.max(Math.abs(P.x)/.86,Math.abs(P.y)/.8)
  arrow.style.left=`${(P.x/k*.5+.5)*r.width+r.left-h.left}px`;arrow.style.top=`${(-P.y/k*.5+.5)*r.height+r.top-h.top}px`
  arrowHead.style.transform=`rotate(${Math.atan2(P.x,P.y)}rad)`;arrowDist.textContent=`${Math.round(near)} m`;arrow.hidden=false
 }

 return {
  rects,
  board, // the leaderboard canvas, for scripted checks
  get active(){return state==='shift'||state==='ask'},
  get frozen(){return state==='ask'},
  // For checks: where the shift stands.
  get state(){return {state,left:+left.toFixed(1),stage:job?.stage??null,pickup:job?.pickup.zh??null,drop:job?.drop.zh??null,at:job?(job.stage==='pickup'?job.pickup.at:job.drop.at):null,spills:job?.spills??0,orders:done.length,total:summary(done).total}},
  key(k){ // true when the shift used the key
   if(state==='ask'){if(k==='e'||k==='enter'){start();return true}if(k==='escape'){decline();return true}return ['w','a','s','d'].includes(k)}
   if(state==='shift'&&k==='escape'){stop(tr('Shift ended','已收工'));return true}
   if(state==='shift'&&k==='r')return true // no warping home mid-shift
   return false
  },
  cancel(msg){stop(msg)},
  jump(s){if(state==='shift')left=s}, // for checks: skip to s seconds left
  // A hard knock with food on board spills some: once per knock, not once per frame of it.
  knock(v){if(state!=='shift'||job?.stage!=='drop'||v<KNOCK||cool>0)return;cool=.6;job.spills++;popup(tr(`💦 Spilt! −${nt(SPILL)}`,`💦 湯灑了！−${nt(SPILL)}`),'#ff8a7a')},
  // blocked: the race is on, so the square stays dark.
  step(dt,{x,z,pace,gas,blocked=false}){
   if(state==='idle'){
    // The square fills while the bike stands on it, then asks.
    const on=!blocked&&Math.abs(x-PAD[0])<1.4&&Math.abs(z-PAD[1])<1.4
    if(!on)armed=true
    const to=on&&armed&&pace<.35&&gas<=0?Math.min(1,level+dt/FILL):Math.max(0,level-dt*2)
    if(to===level)return false
    level=to;padFill.scale.set(1,Math.max(level,1e-3),1);padFill.position.z=1.3*(1-level)
    if(level>=1){level=0;padFill.scale.set(1,1e-3,1);armed=false;state='ask';ask.hidden=false;yes.focus()}
    return true
   }
   if(state==='ask')return false
   if(state==='done'){if((hold-=dt)<=0){end.hidden=true;state='idle'}return false}
   // On shift.
   left-=dt;cool-=dt;since+=dt;job.t+=dt
   if(left<=0){finish();return true}
   const b=job.stage==='pickup'?pick:drop,at=job.stage==='pickup'?job.pickup.at:job.drop.at,near=dist([x,z],at)
   wait=near<STOP_R&&pace<.35?wait+dt:Math.max(0,wait-dt*3)
   b.fill.scale.setScalar(Math.max(1e-3,Math.min(1,wait/HOLD)))
   b.col.material.opacity=.16+.08*Math.sin(since*4)
   if(wait>=HOLD){
    wait=0
    if(job.stage==='pickup'){job.stage='drop';pick.g.visible=false;put(drop,job.drop.at);parcel.visible=true;showOrder();popup(tr('🥡 Got it!','🥡 取餐！'),'#ffe6c8')}
    else deliver()
   }
   pointAt(at,near)
   hudText.textContent=`🛵 ${clock(left)} · ${nt(summary(done).total)} · ${tr(`${done.length} done`,`${done.length} 單`)}`
   return true
  },
 }
}
