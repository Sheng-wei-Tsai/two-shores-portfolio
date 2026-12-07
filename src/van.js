// Brisbane's ice-cream van: a pastel soft-serve van with a cone on the roof, on its round of the main
// road playing Greensleeves. Customers walk to the hatch and go home with a cone. It drives like the
// garbage truck (src/truck.js); its route and tune are in src/van-mix.js. The name is made up.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { box, slab, createRounds } from './truck.js'
import { ROUTE, STOPS, DEPOT, START } from './van-mix.js'

const MINT='#bfe6d6',PINK='#f4a6be',CREAM='#fff4dc',DARK='#2b2d30',GLASS='#3d5866',WAFER='#d9a25a'
const tint=(g,color)=>{g=g.toNonIndexed();const c=new T.Color(color),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');return g}

// Van frame: +x forward, +z to its right. The hatch is on the left (-z), the kerb side in Australia.
function vanGeometry(){
 return mergeGeometries([
  slab([-2.25,2.2],[.38,.6],.86,DARK),                        // chassis
  slab([1.25,2.3],[.6,1.75],.95,MINT),                        // cab
  slab([2.22,2.32],[1.15,1.7],.86,GLASS),                     // windscreen
  slab([1.4,2.05],[1.2,1.7],.96,GLASS),                       // cab side windows
  slab([2.25,2.36],[.42,.66],.98,DARK),                       // bumper
  box(.05,.14,.26,2.33,.85,-.62,'#fff6d0'),box(.05,.14,.26,2.33,.85,.62,'#fff6d0'),
  slab([-2.3,1.28],[.6,2.45],.95,MINT),                       // box body
  slab([-2.31,1.29],[.62,.82],.96,PINK),                      // skirt stripe
  slab([-2.31,1.29],[2.3,2.46],.96,PINK),                     // roof stripe
  box(2.1,.75,.04,-.55,1.62,-.96,'#2a3a40'),                  // the serving hatch, open
  box(2.3,.06,.5,-.55,2.08,-1.2,PINK),                        // its awning
  box(2.1,.08,.22,-.55,1.22,-1.04,CREAM),                     // the counter
  box(.04,.1,.1,-2.32,2.1,-.8,'#d33a2c'),box(.04,.1,.1,-2.32,2.1,.8,'#d33a2c'),
  // The cone on the roof: a wafer cone and a swirl of soft serve.
  tint(new T.ConeGeometry(.28,.75,10).rotateX(Math.PI).translate(-.3,2.85,0),WAFER),
  tint(new T.SphereGeometry(.34,10,8).translate(-.3,3.3,0),CREAM),
  tint(new T.ConeGeometry(.24,.36,10).translate(-.3,3.68,0),CREAM),
  tint(new T.SphereGeometry(.07,6,5).translate(-.3,3.88,0),'#d3324a'),
 ])
}

// The name board on both sides of the box.
function signGeometry(){
 const c=document.createElement('canvas');c.width=512;c.height=160
 const g=c.getContext('2d')
 g.fillStyle=CREAM;g.fillRect(0,0,512,160)
 g.fillStyle=PINK;for(let x=0;x<512;x+=32){g.beginPath();g.arc(x+16,0,16,0,Math.PI);g.fill()}
 g.fillStyle='#7a3b55';g.textAlign='center';g.textBaseline='middle'
 g.font='italic bold 64px Georgia,"Times New Roman",serif';g.fillText('Lilly Pilly',256,68)
 g.font='600 30px "Helvetica Neue",Arial,sans-serif';g.fillText('SOFT SERVE · 軟冰淇淋',256,126)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const right=new T.PlaneGeometry(2.4,.75).translate(-.5,1.55,.965)
 const left=new T.PlaneGeometry(1.4,.44).rotateY(Math.PI).translate(-.55,2.3,-.965) // above the hatch
 return [mergeGeometries([right,left]),new T.MeshStandardMaterial({map:tex,roughness:.6})]
}

// A cone in the hand on the way home.
const coneItem=()=>mergeGeometries([
 tint(new T.ConeGeometry(.045,.13,7).rotateX(Math.PI),WAFER),
 tint(new T.SphereGeometry(.05,7,5).translate(0,.08,0),'#f7e7c6'),
])

const VAN={name:'Ice-cream van',route:ROUTE,stops:STOPS,depot:DEPOT,start:START,len:4.6,width:1.9,cruise:3.6,
 axles:[1.45,-1.35],track:.8,wheel:.36,kerb:-1,errand:'cone',pickup:[-.55,1.5],item:coneItem,hold:[.16,1.2,.24],
 build(mat){const [sg,sm]=signGeometry();return {meshes:[new T.Mesh(vanGeometry(),mat),new T.Mesh(sg,sm)]}}}

export const createVan=opts=>createRounds(VAN,opts)
