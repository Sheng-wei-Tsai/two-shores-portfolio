// Brisbane's ice-cream van as plain data (no three.js), so it can be tested on its own
// (tests/van.test.mjs). src/van.js builds it; src/truck.js drives it, as it drives the garbage truck.

// Australia keeps left: east in the lane at z 117.45, west at z 119.65 (both fit the narrow bridge
// deck, z 116.45..120.65). It turns in a paved bulb at each end of the main road: clockwise round the
// west one beside the Queenslanders, and round the east one past the road's end, swinging wide of
// the verge lamps at each bulb's mouth. [x, z]
// Points round a circle of radius r about (cx, cz), from deg0 to deg1 (increasing: clockwise as seen
// from above, x east and z south), every `step` degrees.
const arc=(cx,cz,r,deg0,deg1,step=15)=>{const out=[];for(let d=deg0;d<=deg1+1e-9;d+=step){const a=d*Math.PI/180;out.push([+(cx+r*Math.cos(a)).toFixed(2),+(cz+r*Math.sin(a)).toFixed(2)])}return out}
export const ROUTE=[
 [39.5,117.45],[60,117.45],[100,117.45],[133,117.45],
 [136.5,117.3],[139,116.8],...arc(143,118.5,3.1,235,485),[139,120],[136.5,119.7],[134,119.65],
 [100,119.65],[60,119.65],[42,119.65],
 [39.5,119.8],[37.4,120.7],...arc(34.6,119,3,55,300),[38,117.2],
]
// Stops [x, z]: westbound by the Queenslanders and their bins, eastbound by the big wheel.
// Customers walk out from the kerb side (the van's left).
export const STOPS=[[43,119.65],[100,117.45]]
export const DEPOT=[143,115.4] // the east bulb
export const START=[70,117.45]
export const PAVED=[[30.5,38.5,121.1,123.4],[136,148,113.4,123]] // the two bulbs, also in world.json

// Greensleeves (traditional, public domain), the tune Australia's ice-cream vans play.
// [midi note or null for a rest, length in sixteenths]; it is in 6/8.
export const GREENSLEEVES=[
 [69,2],[72,4],[74,2],[76,3],[77,1],[76,2],[74,4],[71,2],[67,3],[69,1],[71,2],
 [72,4],[69,2],[69,3],[68,1],[69,2],[71,4],[68,2],[64,4],[69,2],
 [72,4],[74,2],[76,3],[77,1],[76,2],[74,4],[71,2],[67,3],[69,1],[71,2],
 [72,3],[71,1],[69,2],[68,3],[66,1],[68,2],[69,6],[69,4],[null,8],
]
export const SIXTEENTH=.13 // seconds
