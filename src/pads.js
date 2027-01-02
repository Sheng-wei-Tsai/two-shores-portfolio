// Project squares: a board about the project and a glowing square in front of it. Stop the bike in
// the square and the board comes alive (src/board-player.js); the ride opens the project (GitHub, or its `link` in world.json) only when asked.
import * as T from 'three'
import { createBoardPlayer } from './board-player.js'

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
 g.fillStyle='#ffc98c';g.font='bold 36px "Helvetica Neue",Arial,sans-serif';g.fillText((p.link||'GitHub')+' ↗',60,552)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}

function floorTexture(p){
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#262b2d';g.fillRect(0,0,512,512)
 g.strokeStyle='#f3e9d6';g.lineWidth=10;g.setLineDash([34,22]);g.strokeRect(22,22,468,468);g.setLineDash([])
 g.fillStyle=p.colour;for(const [x,y] of [[22,22],[430,22],[22,430],[430,430]])g.fillRect(x,y,60,60)
 g.textAlign='center';g.fillStyle='#f3e9d6'
 g.font='bold 74px "PingFang TC","Heiti TC",sans-serif';g.fillText('停車看介紹',256,250)
 g.font='bold 40px "Helvetica Neue",Arial,sans-serif';g.fillText('STOP TO PREVIEW',256,310)
 g.font='bold 60px Arial';g.fillText('↑',256,150)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}

export function createPads(scene,pads,{boards={},base,...live}={}){
 const dark=new T.MeshStandardMaterial({color:0x22282b,roughness:.6}),post=new T.MeshStandardMaterial({color:0x5b6063,roughness:.5,metalness:.4})
 let glow=0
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
  const cfg=boards[p.repo],player=cfg&&createBoardPlayer(p,cfg,live)
  return {...p,group,fill,floor,front,face,board,cfg,player,live:false,flash:0,loading:false,rect:[p.x-2.25,p.x+2.25,p.z-BOARD-.12,p.z-BOARD+.12]}
 })
 return {
  list,
  at:(x,z)=>list.find(p=>Math.abs(x-p.x)<SIZE/2-.15&&Math.abs(z-p.z)<SIZE/2-.15),
  // Returns true while any board is redrawing or a square is still flashing.
  step(dt,on,stopped,x,z){
   let busy=false
   for(const p of list){
    // Fetch a screenshot once the bike is near; a failure just leaves the static face.
    if(p.cfg?.image&&!p.loading&&Math.hypot(x-p.x,z-p.z)<25){
     p.loading=true
     fetch(new URL(p.cfg.image,base)).then(r=>r.ok?r.blob():Promise.reject()).then(createImageBitmap).then(b=>p.player.setImage(b)).catch(()=>p.player.setImage(false))
    }
    const live=!!p.player&&p===on&&(p.live||stopped)
    if(live!==p.live){
     p.live=live
     const map=live?p.player.texture:p.face
     p.front.map=p.front.emissiveMap=map;p.front.needsUpdate=true
     if(live){p.player.play();p.flash=1}else p.player.stop()
     p.front.emissiveIntensity=live?Math.max(.18,.55*glow):.55*glow // a live board reads like a screen by day
     busy=true
    }
    if(p.live&&p.player.step(dt))busy=true
    if(p.flash>0){p.flash=Math.max(0,p.flash-dt/.3);p.fill.visible=p.flash>0;p.fill.scale.z=1;p.fill.material.opacity=.6*p.flash;busy=true}
   }
   return busy
  },
  hit(raycaster){const h=raycaster.intersectObjects(list.map(p=>p.board),false)[0];return h&&list.find(p=>p.board===h.object)},
  relabel(){for(const p of list)p.player?.relabel()},
  night(level){glow=level;for(const p of list){p.front.emissiveIntensity=p.live?Math.max(.18,.55*level):.55*level;p.floor.material.emissiveIntensity=.35*level}}
 }
}
