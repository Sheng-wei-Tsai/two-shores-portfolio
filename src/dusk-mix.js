// When Brisbane's flying foxes fly, as plain arithmetic (tests/dusk.test.mjs); src/bats.js draws them.
// At dusk they stream out of the trees in their thousands to feed; here up to 48 at once cross the
// sky from the east coast over the river toward the west.
import { sunShift } from './season.js'

export const MAX=48
// The window in Brisbane minutes: 17:30 to 19:30 at the equinox, later in summer and earlier in winter,
// by the same shift that moves the street lamps (src/season.js).
export const window_=season=>{const d=sunShift(season);return [1050-d,1170-d]}
// How many are up at minute m: a quick build-up, a long peak, a thinning tail.
export function batsAt(m,season){
 const [a,b]=window_(season)
 if(m<a||m>=b)return 0
 const u=(m-a)/(b-a),up=Math.min(1,u/.2),down=Math.min(1,(1-u)/.3)
 return Math.round(MAX*Math.min(up,down))
}
