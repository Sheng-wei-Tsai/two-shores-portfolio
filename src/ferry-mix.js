// The river ferry Jacaranda as plain data and arithmetic (no three.js), so it can be tested on its own
// (tests/ferry.test.mjs). src/ferry.js draws it, its two pontoons and its wake.
//
// The bridge deck sits at road level, so the ferry works the river's south reach (z 121..156,
// x 48.6..57.2). It zigzags between a west-bank pontoon by the Queenslanders and an east-bank one by
// the parkland, as the cross-river ferries do: alongside, 10 s for passengers, a spin on the spot (a
// catamaran can) and away.

export const SERVICE=[6,23]
export const inService=hour=>hour>=SERVICE[0]&&hour<SERVICE[1]
export const SEA=-.2 // water level
// Where it lies alongside each pontoon [x, z], heading along the river.
export const BERTHS=[[51,126.5],[54.8,148.5]]
// Pontoons [x0, x1, z0, z1], against the quays.
export const PONTOONS=[[48.6,49.8,124,129],[56,57.2,146,151]]
export const DWELL=10,SPIN=5,SAIL=24
export const CYCLE=2*(DWELL+SPIN+SAIL)

const smooth=u=>u*u*(3-2*u)
const MID=52.9 // mid-channel: room to spin (the hull is 5.6 by 2.1 m, so its corners reach 3 m from its centre)
// A Hermite curve from (ax, az) to (bx, bz), both headed along the river in direction dir (+1 south,
// -1 north), as u goes 0..1.
function leg(u,[ax,az],[bx,bz],dir){
 const k=26*dir // tangent length along the river
 const h00=2*u**3-3*u**2+1,h10=u**3-2*u**2+u,h01=-2*u**3+3*u**2,h11=u**3-u**2
 const d00=6*u**2-6*u,d10=3*u**2-4*u+1,d01=-6*u**2+6*u,d11=3*u**2-2*u
 return {x:h00*ax+h01*bx,z:h00*az+h10*k+h01*bz+h11*k,dx:d00*ax+d01*bx,dz:d00*az+d10*k+d01*bz+d11*k}
}
// Heading for a direction (dx, dz): forward is (cos h, -sin h), as everywhere in the ride.
const head=(dx,dz)=>Math.atan2(-dz,dx)
const SOUTH=-Math.PI/2,NORTH=Math.PI/2

// Where the ferry is t seconds into its cycle: {x, z, h, phase: 'dwell'|'spin'|'sail', at: berth index
// or -1, moving}. t = 0: just in at A, heading north. Then: dwell, ease out to mid-channel and spin to
// face south, sail to B, dwell, ease out and spin to face north, sail back.
const PHASES=[['dwell',DWELL,0,NORTH],['spin',SPIN,0,NORTH],['sail',SAIL,1,SOUTH],['dwell',DWELL,1,SOUTH],['spin',SPIN,1,SOUTH],['sail',SAIL,0,NORTH]]
export function ferryAt(t){
 t=((t%CYCLE)+CYCLE)%CYCLE
 for(const [phase,dur,arg,h0] of PHASES){
  if(t<dur){
   const u=t/dur,[bx,bz]=BERTHS[arg]
   if(phase==='sail'){ // from mid-channel off the other berth to alongside this one
    const [,fz]=BERTHS[1-arg],dir=h0===SOUTH?1:-1,p=leg(smooth(u),[MID,fz],[bx,bz],dir)
    return {x:p.x,z:p.z,h:head(p.dx,p.dz),phase,at:-1,moving:true,u}
   }
   if(phase==='dwell')return {x:bx,z:bz,h:h0,phase,at:arg,moving:false,u}
   // Spin: the first 40 % eases sideways out to mid-channel, the rest turns on the spot.
   const out=smooth(Math.min(1,u/.4)),turn=smooth(Math.max(0,(u-.4)/.6))
   return {x:bx+(MID-bx)*out,z:bz,h:h0+Math.PI*turn,phase,at:arg,moving:true,u}
  }
  t-=dur
 }
}
// Time into the cycle at which it lies at A, ready to moor for the night (the end of the dwell there).
export const NIGHT_T=DWELL*.5
