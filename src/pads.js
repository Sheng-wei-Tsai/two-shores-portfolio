// Project squares: a board about the project and a glowing square in front of it. Stop the bike in
// the square and it fills; when it is full the ride opens the project on GitHub.
import * as T from 'three'

const SIZE=3.2,BOARD=3.3 // square side; board distance behind the square's centre

function wrap(ctx,text,width){
 const lines=[];let line=''
 for(const word of text.split(' ')){const next=line?line+' '+word:word;if(ctx.measureText(next).width>width&&line){lines.push(line);line=word}else line=next}
 if(line)lines.push(line);return lines
}

function boardTexture(p){
 const c=document.createElement('canvas');c.width=1024;c.height=600
 const g=c.getContext('2d')
 g.fillStyle='#1f2427';g.fillRect(0,0,1024,600)
 g.fillStyle=p.colour;g.fillRect(0,0,22,600);g.fillRect(0,0,1024,10)
 g.fillStyle='#f3e9d6';g.font='bold 104px "Helvetica Neue",Arial,sans-serif';g.fillText(p.title,60,132,920)
 g.fillStyle='#e2d8c6';g.font='50px "Helvetica Neue",Arial,sans-serif'
 wrap(g,p.blurb,910).slice(0,3).forEach((l,i)=>g.fillText(l,60,230+i*66))
 g.fillStyle=p.colour==='#2b2f33'?'#ffc98c':p.colour;g.font='bold 40px ui-monospace,Menlo,monospace';g.fillText(p.stack.toUpperCase(),60,480,920)
 g.fillStyle='#ffc98c';g.font='bold 36px "Helvetica Neue",Arial,sans-serif';g.fillText('GitHub ↗',60,552)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}

function floorTexture(p){
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#262b2d';g.fillRect(0,0,512,512)
 g.strokeStyle='#f3e9d6';g.lineWidth=10;g.setLineDash([34,22]);g.strokeRect(22,22,468,468);g.setLineDash([])
 g.fillStyle=p.colour;for(const [x,y] of [[22,22],[430,22],[22,430],[430,430]])g.fillRect(x,y,60,60)
 g.textAlign='center';g.fillStyle='#f3e9d6'
 g.font='bold 74px "PingFang TC","Heiti TC",sans-serif';g.fillText('停車開啟',256,250)
 g.font='bold 36px "Helvetica Neue",Arial,sans-serif';g.fillText('STOP HERE TO OPEN',256,310)
 g.font='bold 60px Arial';g.fillText('↑',256,150)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}

export function createPads(scene,pads){
 const dark=new T.MeshStandardMaterial({color:0x22282b,roughness:.6}),post=new T.MeshStandardMaterial({color:0x5b6063,roughness:.5,metalness:.4})
 const list=pads.map(p=>{
  const group=new T.Group();group.position.set(p.x,0,p.z);scene.add(group)
  const map=floorTexture(p)
  const floor=new T.Mesh(new T.PlaneGeometry(SIZE,SIZE).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map,roughness:.8,emissive:0xffffff,emissiveMap:map,emissiveIntensity:0}))
  floor.position.y=.018;floor.receiveShadow=true;group.add(floor)
  // The fill grows from the board's edge towards the rider.
  const fillGeo=new T.PlaneGeometry(SIZE-.3,SIZE-.3).rotateX(-Math.PI/2).translate(0,0,(SIZE-.3)/2)
  const fill=new T.Mesh(fillGeo,new T.MeshBasicMaterial({color:p.colour,transparent:true,opacity:.6,depthWrite:false}))
  fill.position.set(0,.024,-(SIZE-.3)/2);fill.scale.z=.001;fill.visible=false;group.add(fill)
  const face=boardTexture(p)
  const front=new T.MeshStandardMaterial({map:face,roughness:.55,emissive:0xffffff,emissiveMap:face,emissiveIntensity:0})
  const board=new T.Mesh(new T.BoxGeometry(4.4,2.6,.14),[dark,dark,dark,dark,front,dark])
  board.position.set(0,2.15,-BOARD);board.castShadow=board.receiveShadow=true;group.add(board)
  for(const x of [-1.9,1.9]){const leg=new T.Mesh(new T.BoxGeometry(.12,.9,.12),post);leg.position.set(x,.45,-BOARD);leg.castShadow=true;group.add(leg)}
  return {...p,group,fill,floor,front,level:0,opened:false,rect:[p.x-2.25,p.x+2.25,p.z-BOARD-.12,p.z-BOARD+.12]}
 })
 return {
  list,
  at:(x,z)=>list.find(p=>Math.abs(x-p.x)<SIZE/2-.15&&Math.abs(z-p.z)<SIZE/2-.15),
  // Returns true while any square is still animating.
  step(dt,on,stopped){
   let busy=false
   for(const p of list){
    const to=p===on&&stopped&&!p.opened?1:p===on&&p.opened?1:0
    const before=p.level
    p.level=to>p.level?Math.min(1,p.level+dt/1.2):Math.max(0,p.level-dt*2.5)
    if(p!==on)p.opened=false
    if(p.level!==before){busy=true;p.fill.visible=p.level>0;p.fill.scale.z=Math.max(.001,p.level)}
   }
   return busy
  },
  night(level){for(const p of list){p.front.emissiveIntensity=.55*level;p.floor.material.emissiveIntensity=.35*level}}
 }
}
