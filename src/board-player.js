// A live project board: one 1024x600 canvas that loops an intro card, the project's screens and an
// outro card, with a hint strip along the bottom. Screens are either a full-page screenshot that
// scrolls between stops, or a small drawn animation for projects without a site to show.
import * as T from 'three'

const W=1024,H=600,STRIP=64,VIEW=H-STRIP
const INTRO=1.8,SCREENS=8,OUTRO=2,LOOP=INTRO+SCREENS+OUTRO
const FONT='"Helvetica Neue","PingFang TC","Heiti TC",Arial,sans-serif',MONO='ui-monospace,Menlo,monospace'
const ease=u=>u<0?0:u>1?1:u*u*(3-2*u)
const out=u=>u<0?0:u>1?1:1-(1-u)**3

// Word wrap for English, character wrap for Chinese.
function wrap(g,text,width){
 const cjk=/[　-鿿]/.test(text),parts=cjk?[...text]:text.split(' '),lines=[];let line=''
 for(const p of parts){const next=line?line+(cjk?'':' ')+p:p;if(g.measureText(next).width>width&&line){lines.push(line);line=p}else line=next}
 if(line)lines.push(line);return lines
}

export function createBoardPlayer(pad,cfg,{still,tr,lang,bike,world,projects}){
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H
 const g=canvas.getContext('2d')
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 let t=0,playing=false,image=null,acc=1,frozen=-1
 const accent=pad.colour==='#2b2f33'?'#ffc98c':pad.colour

 function intro(u){
  g.fillStyle='#1f2427';g.fillRect(0,0,W,VIEW)
  g.fillStyle=pad.colour;g.fillRect(0,0,18,VIEW)
  const slide=still?1:out(u/.45)
  g.fillStyle='#f3e9d6';g.font=`bold 96px ${FONT}`;g.fillText(pad.title,60-(1-slide)*700,130,920)
  g.fillStyle=accent;g.fillRect(60,160,220*slide,8)
  const blurb=lang()==='zh'?cfg.zh||pad.blurb:pad.blurb
  g.font=`44px ${FONT}`;g.fillStyle='#e2d8c6'
  const lines=wrap(g,blurb,900).slice(0,4),total=lines.join('').length
  let shown=still?total:Math.floor(total*ease((u-.35)/1.2))
  lines.forEach((l,i)=>{if(shown<=0)return;g.fillText(l.slice(0,shown),60,250+i*62);shown-=l.length})
 }
 function outro(u){
  g.fillStyle='#1f2427';g.fillRect(0,0,W,VIEW)
  g.fillStyle=pad.colour;g.fillRect(0,0,18,VIEW)
  const a=still?1:out(u/.5)
  g.globalAlpha=a;g.fillStyle='#9aa0a6';g.font=`bold 30px ${MONO}`;g.fillText(tr('BUILT WITH','使用技術'),60,150)
  g.fillStyle=accent;g.font=`bold 58px ${MONO}`;wrap(g,pad.stack.toUpperCase(),900).slice(0,2).forEach((l,i)=>g.fillText(l,60,230+i*72))
  g.globalAlpha=still?1:out((u-.6)/.5);g.fillStyle='#ffc98c';g.font=`bold 64px ${FONT}`;g.fillText((pad.link||'GitHub')+' ↗',60,430)
  g.globalAlpha=1
 }
 function strip(){
  g.fillStyle='#14181a';g.fillRect(0,VIEW,W,STRIP)
  g.fillStyle=accent;g.fillRect(0,VIEW,W,4)
  g.fillStyle='#f3e9d6';g.font=`bold 32px ${FONT}`;g.textAlign='center'
  g.fillText(tr('Enter / tap the board → ','Enter／點看板 → ')+(pad.link||'GitHub')+' ↗',W/2,VIEW+44);g.textAlign='left'
 }
 function label(){ // the project's name stays in a corner while its screens play
  g.font=`bold 28px ${FONT}`;const w=g.measureText(pad.title).width+36
  g.fillStyle='rgba(20,24,26,.82)';g.fillRect(16,16,w,48);g.fillStyle=accent;g.fillRect(16,16,6,48)
  g.fillStyle='#f3e9d6';g.fillText(pad.title,34,50)
 }

 // ---- screens ----
 function scroll(u){
  if(image===false){intro(9);return} // the screenshot failed to load: keep the project card up
  if(!image){
   g.fillStyle='#262b2d';g.fillRect(0,0,W,VIEW)
   g.fillStyle=accent;g.globalAlpha=.35+.25*Math.sin(t*5);g.fillRect(60,VIEW/2-6,(W-120)*((t*.4)%1),12);g.globalAlpha=1
   return
  }
  const h=image.height,stops=(cfg.stops||[0]).map(s=>Math.min(s*h,Math.max(0,h-VIEW))),n=stops.length,seg=SCREENS/n
  let i=Math.min(n-1,Math.floor(u/seg)),y
  if(still)y=stops[Math.floor(t/3)%n]
  else{const k=u-i*seg,from=stops[i===0?0:i-1];y=from+(stops[i]-from)*ease(k/1.4)}
  g.drawImage(image,0,y,W,VIEW,0,0,W,VIEW)
  label()
 }
 const draw={scroll,terminal,map,repos,minimap}[cfg.kind]||scroll

 function terminal(u){
  g.fillStyle='#0d1117';g.fillRect(0,0,W,VIEW)
  g.fillStyle='#161b22';g.fillRect(0,0,W,54)
  ;['#ff5f56','#ffbd2e','#27c93f'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(34+i*28,27,9,0,7);g.fill()})
  g.fillStyle='#8b949e';g.font=`24px ${MONO}`;g.fillText('nvim — neoquest',130,35)
  g.font=`30px ${MONO}`
  const row=(y,num,text,col='#c9d1d9')=>{g.fillStyle='#484f58';g.fillText(String(num).padStart(2),24,y);g.fillStyle=col;g.fillText(text,84,y)}
  g.fillStyle='#d2a8ff';g.fillText(tr('Chapter 3 · Mission 2','第 3 章 · 任務 2'),84,110)
  g.fillStyle='#8b949e';g.fillText(tr('Delete the word "slow" in one motion','用一個動作刪掉 "slow"'),84,150)
  const done=u>3.4
  row(230,1,'local speed = {')
  row(272,2,done?'  "fast",':'  "slow", "fast",')
  row(314,3,'}')
  if(!done&&Math.floor(t*2)%2===0){g.fillStyle='rgba(201,209,217,.85)';g.fillRect(84+g.measureText('  "').width,248,g.measureText('s').width,32)}
  const typed=u<1.6?'':u<2.4?'d':u<3.4?'dw':''
  g.fillStyle='#161b22';g.fillRect(0,VIEW-56,W,56);g.fillStyle='#8b949e';g.font=`26px ${MONO}`;g.fillText(done?'-- NORMAL --':'-- NORMAL --  '+typed,24,VIEW-20)
  if(done){
   const a=out((u-3.4)/.4);g.globalAlpha=a
   g.fillStyle='rgba(46,160,67,.18)';g.fillRect(84,360,700,90);g.strokeStyle='#2ea043';g.lineWidth=3;g.strokeRect(84,360,700,90)
   g.fillStyle='#3fb950';g.font=`bold 40px ${MONO}`;g.fillText(tr('✓ Mission complete  +40 XP','✓ 任務完成  +40 XP'),110,418)
   g.globalAlpha=1
  }
 }

 // Simplified outline of Australia and Tasmania, [longitude, latitude].
 const AUS=[[113.6,-22.5],[114.2,-26],[115,-30],[115.6,-33.5],[117.9,-35.1],[121,-33.8],[124,-32.9],[126,-32.3],[129,-31.6],[131.2,-31.5],[134.2,-32.8],[135.9,-34.8],[137.6,-33],[137.8,-35.5],[139.5,-35.9],[140.6,-38],[143.5,-38.8],[146.3,-39.1],[148.2,-37.8],[150,-37.5],[150.8,-34.2],[152.5,-32.4],[153.6,-28.6],[153.1,-25.5],[150.8,-22.6],[149.3,-21],[146.3,-19],[145.4,-15.2],[143.6,-14],[142.5,-10.7],[141.6,-13],[141.5,-16],[140.6,-17.5],[139.3,-17.3],[137.5,-16.2],[135.9,-15],[135.5,-14.4],[136.8,-12.2],[135,-12.2],[132.6,-11.5],[131,-12.2],[130.1,-13.1],[129.5,-14.9],[128.1,-15.2],[126.7,-13.9],[125.2,-14.6],[123.6,-16.3],[122.2,-17.9],[121.1,-19.5],[118.8,-20.3],[116.7,-20.6],[114.6,-21.8]]
 const TAS=[[144.6,-40.7],[148.3,-40.9],[148.3,-42.2],[147,-43.6],[145.3,-42.4]]
 const mx=lon=>200+(lon-112)*15.5,my=lat=>40+(-10-lat)*13.6
 const outline=new Path2D();for(const poly of [AUS,TAS]){poly.forEach(([a,b],i)=>i?outline.lineTo(mx(a),my(b)):outline.moveTo(mx(a),my(b)));outline.closePath()}
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
 const COMMODITY=[['#e0b04a','Gold','金'],['#d0703c','Copper','銅'],['#a0645a','Iron ore','鐵礦']]
 const dots=[];while(dots.length<70){const x=200+rnd()*640,y=40+rnd()*480;if(g.isPointInPath(outline,x,y))dots.push([x,y,Math.floor(rnd()*3),rnd()])}
 const tileOrder=[4,8,16].map(n=>Array.from({length:n*n},(_,i)=>[i%n,Math.floor(i/n),rnd()]))
 function map(u){
  g.fillStyle='#10202a';g.fillRect(0,0,W,VIEW)
  g.save();g.clip(outline);g.fillStyle='#2a3a33';g.fillRect(0,0,W,VIEW)
  const level=still?2:Math.min(2,Math.floor(u/2.2)),local=still?9:u-level*2.2
  for(let l=0;l<=level;l++){const n=[4,8,16][l],s=640/n
   for(const [i,j,r] of tileOrder[l]){const a=l<level?1:ease((local-r*1.4)/.4);if(a<=0)continue
    g.globalAlpha=a*(.25+.1*l);g.strokeStyle='#8fb3a0';g.lineWidth=1.5;g.strokeRect(200+i*s,40+j*s*.75,s,s*.75)}}
  g.globalAlpha=1;g.restore()
  g.strokeStyle='#c8d6cf';g.lineWidth=2.5;g.stroke(outline)
  for(const [x,y,c,r] of dots){const a=still?1:ease((u-1.2-r*5)/.3);if(a<=0)continue;g.globalAlpha=a;g.fillStyle=COMMODITY[c][0];g.beginPath();g.arc(x,y,5+3*(1-a),0,7);g.fill()}
  g.globalAlpha=1;g.font=`26px ${FONT}`
  COMMODITY.forEach(([col,en,zh],i)=>{g.fillStyle=col;g.beginPath();g.arc(840,330+i*44,9,0,7);g.fill();g.fillStyle='#e2d8c6';g.fillText(tr(en,zh),860,339+i*44)})
  g.fillStyle='#9aa0a6';g.font=`24px ${MONO}`;g.fillText('z '+(4+level)+' · '+tr('vector tiles','向量圖磚'),760,470)
  label()
 }

 const titles=(projects||[]).map(p=>[p.title,(p.stack||'').split('·')[0].trim()]).slice(0,12)
 function repos(u){
  g.fillStyle='#161a1d';g.fillRect(0,0,W,VIEW)
  const cols=4,cw=228,ch=120
  titles.forEach(([name,stack],i)=>{
   const a=still?1:out((u-i*.4)/.5);if(a<=0)return
   const x=36+(i%cols)*(cw+14),y=86+Math.floor(i/cols)*(ch+16)+(1-a)*60
   g.globalAlpha=a;g.fillStyle='#232a2e';g.fillRect(x,y,cw,ch);g.fillStyle=accent;g.fillRect(x,y,cw,4)
   g.fillStyle='#f3e9d6';g.font=`bold 24px ${FONT}`;g.fillText(wrap(g,name,cw-28)[0],x+14,y+44)
   g.fillStyle='#9aa0a6';g.font=`20px ${MONO}`;g.fillText(stack.slice(0,18),x+14,y+92)
  })
  g.globalAlpha=1;label()
 }

 // Both islands, fitted to the board, with the bike where it really is now.
 const isles=world?.islands||[]
 const pts=isles.flatMap(i=>i.land),x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),z0=Math.min(...pts.map(p=>p[1])),z1=Math.max(...pts.map(p=>p[1]))
 const sc=Math.min((W-120)/(x1-x0),(VIEW-100)/(z1-z0)),px=x=>60+(x-x0)*sc,pz=z=>70+(z-z0)*sc
 function minimap(u){
  g.fillStyle='#16303b';g.fillRect(0,0,W,VIEW)
  for(const isle of isles){g.beginPath();isle.land.forEach(([x,z],i)=>i?g.lineTo(px(x),pz(z)):g.moveTo(px(x),pz(z)));g.closePath();g.fillStyle='#5f7d4e';g.fill();g.strokeStyle='#d9cfa8';g.lineWidth=2;g.stroke()}
  const [a,b]=isles.map(i=>i.runway)
  if(a&&b){g.setLineDash([10,10]);g.lineDashOffset=-t*30;g.strokeStyle='rgba(243,233,214,.7)';g.lineWidth=2;g.beginPath();g.moveTo(px(a.x1),pz(a.z));g.quadraticCurveTo(px((a.x1+b.x0)/2+40),pz((a.z+b.z)/2-30),px(b.x0),pz(b.z));g.stroke();g.setLineDash([])}
  for(const p of world?.pads||[]){g.fillStyle=p.colour;g.fillRect(px(p.x)-4,pz(p.z)-4,8,8)}
  const pos=bike?.();if(pos){const r=8+4*Math.sin(t*4);g.fillStyle='rgba(236,122,60,.35)';g.beginPath();g.arc(px(pos.x),pz(pos.z),r+8,0,7);g.fill();g.fillStyle='#ec7a3c';g.beginPath();g.arc(px(pos.x),pz(pos.z),8,0,7);g.fill()}
  g.fillStyle='#f3e9d6';g.font=`bold 30px ${FONT}`
  for(const isle of isles){const xs=isle.land.map(p=>p[0]),zs=isle.land.map(p=>p[1]);g.fillText(isle.name,px(Math.max(...xs))+12,pz((Math.min(...zs)+Math.max(...zs))/2)+10)}
  label()
 }

 function render(){
  const u=t%LOOP
  if(u<INTRO)intro(u);else if(u<INTRO+SCREENS)draw(u-INTRO);else outro(u-INTRO-SCREENS)
  strip();texture.needsUpdate=true
 }
 return {
  canvas,texture,
  get playing(){return playing},
  play(){t=0;acc=1;frozen=-1;playing=true},
  stop(){playing=false},
  setImage(bmp){image=bmp;acc=1},
  relabel(){acc=1;frozen=-1},
  // Returns true when the canvas was redrawn (at most 30 times a second).
  step(dt){
   if(!playing)return false
   t+=dt;acc+=dt
   if(still){const k=Math.floor(t/3);if(k===frozen)return false;frozen=k;render();return true} // a new still every 3 s
   if(acc<1/30)return false
   acc=0;render();return true
  }
 }
}
