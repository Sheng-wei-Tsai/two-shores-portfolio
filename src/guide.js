// The opening screen and the guide: a dark tabbed panel (home, controls, map, projects, options,
// how it's built), in the spirit of Bruno Simon's dashboard. The markup lives in ride.html; lists
// that come from the world data are built here with DOM calls.
const el=id=>document.getElementById(id)
function h(tag,attrs={},...kids){
 const n=document.createElement(tag)
 for(const [k,v] of Object.entries(attrs))k==='style'?Object.assign(n.style,v):n.setAttribute(k,v)
 n.append(...kids);return n
}

// ---------- opening screen: ring fills while the world downloads, click opens a circle onto it ----------
export function createIntro({onStart,sound}){
 const root=el('intro'),bar=el('ringbar'),go=el('begin'),mute=el('introsound')
 const L=2*Math.PI*52
 bar.style.strokeDasharray=L;bar.style.strokeDashoffset=L
 const label=()=>{mute.textContent=sound.muted?'🔇':'🔊';mute.setAttribute('aria-label',sound.muted?'Sound off':'Sound on')}
 mute.onclick=()=>{sound.toggle();label()};label()
 let shown=0
 return {
  progress(f){shown=Math.max(shown,Math.min(f,1));bar.style.strokeDashoffset=L*(1-shown)},
  ready(){
   this.progress(1);root.classList.add('ready');go.disabled=false
   go.replaceChildren(h('span',{lang:'zh-Hant'},'點擊開始'),' · Click to start');go.focus()
   const begin=()=>{
    go.onclick=null;window.removeEventListener('keydown',key);sound.start()
    const t0=performance.now(),{width,height}=root.getBoundingClientRect(),R=Math.hypot(width,height)/2+20
    const step=now=>{
     const k=Math.min((now-t0)/900,1),r=(1-(1-k)**3)*R
     root.style.maskImage=root.style.webkitMaskImage=`radial-gradient(circle at 50% 50%, transparent ${r}px, #000 ${r+2}px)`
     if(k<1)requestAnimationFrame(step);else{root.hidden=true;onStart()}
    }
    requestAnimationFrame(step)
   }
   const key=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();begin()}}
   go.onclick=begin;window.addEventListener('keydown',key)
  },
  fail(){root.classList.add('ready');go.hidden=true;el('introfail').hidden=false}
 }
}

// ---------- the guide ----------
export function createGuide({world,pads,stops,markers,player,travel,options}){
 const wrap=el('guide'),tabs=[...wrap.querySelectorAll('[data-tab]')],pages=[...wrap.querySelectorAll('[data-page]')]
 const canvas=el('mapcanvas')
 let current='home',timer=0,opener=null
 function show(tab){
  current=tab
  for(const t of tabs)t.setAttribute('aria-selected',String(t.dataset.tab===tab))
  for(const p of pages)p.hidden=p.dataset.page!==tab
  clearInterval(timer)
  if(tab==='map'){draw();timer=setInterval(draw,200)}
  if(tab==='options')refresh()
 }
 function open(tab=current){opener=document.activeElement;wrap.hidden=false;show(tab);wrap.querySelector(`[data-tab="${tab}"]`).focus()}
 function close(){wrap.hidden=true;clearInterval(timer);(opener?.focus?opener:el('world')).focus()}
 const go=(x,z,heading)=>{close();travel(x,z,heading)}
 tabs.forEach(t=>t.onclick=()=>show(t.dataset.tab))
 wrap.querySelector('.shut').onclick=close
 wrap.onclick=e=>{if(e.target===wrap)close()}
 wrap.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>show(b.dataset.goto))

 // Projects: the GitHub squares, then the shops on the street.
 const list=wrap.querySelector('.projects')
 for(const p of pads)list.append(h('li',{},h('span',{class:'dot',style:{background:p.colour}}),
  h('div',{},h('b',{},p.title),h('small',{},p.blurb)),
  Object.assign(h('button',{},'前往 Go'),{onclick:()=>go(p.x,p.z+2.6,Math.PI/2)}),
  h('a',{class:'btn',href:p.url,target:'_blank',rel:'noopener'},'GitHub ↗')))
 for(const s of stops)list.append(h('li',{},h('span',{class:'dot'}),
  h('div',{},h('b',{},s.title),h('small',{},'On the street · ',h('span',{lang:'zh-Hant'},s.name))),
  Object.assign(h('button',{},'前往 Go'),{onclick:()=>go(s.x,s.z+2.65,0)}),
  h('a',{class:'btn',href:s.link},'Details ↗')))

 // Options mirror the ride's settings.
 const opts=[...wrap.querySelectorAll('[data-opt]')]
 function refresh(){for(const b of opts){const o=options[b.dataset.opt];if(o.label)b.textContent=o.label()}}
 opts.forEach(b=>b.onclick=()=>{options[b.dataset.opt].run();refresh();if(['respawn','reset'].includes(b.dataset.opt))close()})

 // ---------- map ----------
 const places=wrap.querySelector('.places')
 for(const m of markers)places.append(Object.assign(h('button',{},m.icon+' ',h('span',{lang:'zh-Hant'},m.zh),' '+m.en),{onclick:()=>go(...m.at)}))
 // The map turns so Taiwan's north points up (the island lies tilted in the world; see world.json).
 const B={x0:-150,x1:166,z0:-82,z1:214},A=2.1,CA=Math.cos(A),SA=Math.sin(A),CX=(B.x0+B.x1)/2,CZ=(B.z0+B.z1)/2
 const turn=(x,z)=>[(x-CX)*CA-(z-CZ)*SA,(x-CX)*SA+(z-CZ)*CA]
 let fit={s:1,ox:0,oy:0},hover=null,hoverPad=null
 const T={clamp:(v,a,b)=>Math.min(b,Math.max(a,v))}
 const S=(x,z)=>{const [u,v]=turn(x,z);return [u*fit.s+fit.ox,v*fit.s+fit.oy]}
 const poly=(g,pts)=>{g.beginPath();pts.forEach(([x,z],i)=>i?g.lineTo(...S(x,z)):g.moveTo(...S(x,z)));g.closePath()}
 const rect=(g,[x0,x1,z0,z1])=>{poly(g,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]);g.fill()}
 const line=(g,pts,closed)=>{g.beginPath();pts.forEach(([x,z],i)=>i?g.lineTo(...S(x,z)):g.moveTo(...S(x,z)));if(closed)g.closePath();g.stroke()}
 // The ring road's centre line, the same Catmull-Rom curve the island builder and src/strays.js use.
 const ring=(()=>{const c=world.islands[0].track?.ctrl??[],n=c.length,out=[]
  for(let i=0;i<n;i++){const [a,b,d,e]=[c[(i+n-1)%n],c[i],c[(i+1)%n],c[(i+2)%n]];for(let k=0;k<6;k++){const t=k/6
   out.push([0,1].map(j=>.5*(2*b[j]+(-a[j]+d[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(-a[j]+3*b[j]-3*d[j]+e[j])*t*t*t)))}}
  return out})()
 function draw(){
  const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2)
  if(!r.width)return
  canvas.width=r.width*dpr;canvas.height=r.height*dpr
  const g=canvas.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0)
  // Fit the turned islands (not the whole sea box) into the canvas.
  const pts=world.islands.flatMap(i=>[...i.land,...(i.bank??[])]).map(([x,z])=>turn(x,z))
  const u0=Math.min(...pts.map(p=>p[0]))-12,u1=Math.max(...pts.map(p=>p[0]))+12,v0=Math.min(...pts.map(p=>p[1]))-12,v1=Math.max(...pts.map(p=>p[1]))+12
  const s=Math.min(r.width/(u1-u0),r.height/(v1-v0));fit={s,ox:(r.width-(u1-u0)*s)/2-u0*s,oy:(r.height-(v1-v0)*s)/2-v0*s}
  g.fillStyle='#22414b';g.fillRect(0,0,r.width,r.height)
  g.strokeStyle='#2c5160';g.lineWidth=1
  for(let y=6;y<r.height;y+=18){g.beginPath();for(let x=0;x<r.width;x+=6)g.lineTo(x,y+Math.sin(x*.05)*2);g.stroke()}
  const [TW,AU]=world.islands
  g.strokeStyle='#d9c79a';g.lineWidth=Math.max(2,fit.s*3);g.lineJoin='round';g.lineCap='round'
  for(const p of [TW.land,AU.land,AU.bank]){poly(g,p);g.stroke()}
  g.fillStyle='#6f8f57';poly(g,TW.land);g.fill()
  // 中央山脈 down the middle of Taiwan.
  g.save();poly(g,TW.land);g.clip();g.strokeStyle='#55734a';g.lineWidth=fit.s*30;line(g,TW.spine);g.strokeStyle='#41593b';g.lineWidth=fit.s*14;line(g,TW.spine);g.restore()
  g.fillStyle='#9a9a62';poly(g,AU.land);g.fill();poly(g,AU.bank);g.fill()
  if(AU.beach){g.fillStyle='#e6d6a6';poly(g,AU.beach);g.fill()}
  // 環台公路
  if(ring.length){g.strokeStyle='#3b3d3f';g.lineWidth=Math.max(3,fit.s*4.4);line(g,ring,true);g.strokeStyle='#e8c23a';g.lineWidth=1;line(g,ring,true)}
  for(const isl of world.islands){
   g.fillStyle='#3b3d3f';for(const q of isl.roads)rect(g,q);rect(g,isl.strip)
   g.fillStyle='#b7ae9c';for(const q of isl.paved??[])rect(g,q)
   const rw=isl.runway;g.fillStyle='#2e3133';rect(g,[rw.x0,rw.x1,rw.z-3.5,rw.z+3.5]);rect(g,rw.apron)
   g.strokeStyle='#e9e4d6';g.lineWidth=1;g.setLineDash([4,4]);line(g,[[rw.x0+3,rw.z],[rw.x1-3,rw.z]]);g.setLineDash([])
   g.fillStyle='#c9c0ad';for(const q of isl.blocks.slice(1))rect(g,q)
  }
  const a=TW.runway,b=AU.runway
  g.strokeStyle='#f3e9d688';g.setLineDash([6,6]);g.lineWidth=1.5;g.beginPath()
  g.moveTo(...S(a.liftoff,a.z));g.bezierCurveTo(...S(a.liftoff-30,a.z),...S(b.touchdown-30,b.z),...S(b.touchdown,b.z));g.stroke();g.setLineDash([])
  g.textAlign='center';g.fillStyle='#f3e9d6';g.font='bold 15px "PingFang TC","Helvetica Neue",sans-serif'
  g.fillText('台灣 Taiwan',...S(-130,48));g.fillText('澳洲 Brisbane',...S(108,74))
  g.font='bold 12px "PingFang TC",sans-serif';g.fillText('▲ 北 N',r.width-30,22)
  for(const p of pads){g.save();g.translate(...S(p.x,p.z));g.rotate(Math.PI/4);g.fillStyle=p.colour;g.fillRect(-4,-4,8,8);g.strokeStyle='#f3e9d6';g.lineWidth=1;g.strokeRect(-4,-4,8,8);g.restore()}
  g.font='13px "Apple Color Emoji","PingFang TC",sans-serif';g.textBaseline='middle'
  for(const m of markers){const [mx,my]=S(m.at[0],m.at[1]);g.fillStyle=m===hover?'#ffc98c':'#1c2124e0';g.beginPath();g.arc(mx,my,11,0,7);g.fill();g.fillStyle='#f3e9d6';g.fillText(m.icon,mx,my+1)}
  const tip=hover??hoverPad
  if(tip){
   const t=tip.zh?tip.icon+' '+tip.zh+' · '+tip.en:'▦ '+tip.title,at=tip.at??[tip.x,tip.z],[ax,ay]=S(at[0],at[1])
   g.font='bold 13px "PingFang TC","Helvetica Neue",sans-serif';const w=g.measureText(t).width+16,tx=T.clamp(ax,w/2+4,r.width-w/2-4)
   g.fillStyle='#f3e9d6';g.fillRect(tx-w/2,ay-38,w,22);g.fillStyle='#1c2124';g.fillText(t,tx,ay-27)
  }
  g.textBaseline='alphabetic'
  const {x,z,heading}=player()
  g.save();g.translate(...S(x,z));g.rotate(A-heading);g.fillStyle='#ff7a45';g.strokeStyle='#fff';g.lineWidth=2
  g.beginPath();g.moveTo(10,0);g.lineTo(-6,7);g.lineTo(-3,0);g.lineTo(-6,-7);g.closePath();g.fill();g.stroke();g.restore()
 }
 const near=(px,py,x,z,d)=>{const [sx,sy]=S(x,z);return Math.hypot(sx-px,sy-py)<d}
 canvas.onclick=e=>{
  const r=canvas.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top
  const m=markers.find(m=>near(px,py,m.at[0],m.at[1],13)),p=!m&&pads.find(p=>near(px,py,p.x,p.z,9))
  if(m)go(...m.at);else if(p)go(p.x,p.z+2.6,Math.PI/2)
 }
 canvas.onpointermove=e=>{
  const r=canvas.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top
  hover=markers.find(m=>near(px,py,m.at[0],m.at[1],13))??null
  hoverPad=hover?null:pads.find(p=>near(px,py,p.x,p.z,9))??null
  canvas.style.cursor=hover||hoverPad?'pointer':'default';draw()
 }
 canvas.onpointerleave=()=>{hover=hoverPad=null;draw()}
 return {open,close,get isOpen(){return !wrap.hidden},toggle(tab){if(!wrap.hidden&&current===tab)close();else open(tab)}}
}
