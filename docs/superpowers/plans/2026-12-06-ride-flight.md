# Ride flight and 8-hour transition: implementation plan (Part 2 of 4)

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** the airliner taxis, rolls, rotates, retracts its gear, climbs into cloud, cruises through a time-lapse of the sky and a clock running 8 h 50 min forward, then lands on a straight approach with a flare, main wheels first, and rolls out to the gate. The full flight (≈30 s) plays once ever; later flights take ≈11 s; Skip or Esc always lands at once.

**Architecture:**
- `src/flight.js` is a pure timeline with no three.js. `makeFlight(from, to, {full})` returns `{T, at(t)}`, and `at(t)` gives the plane's state at time t.
- `src/timelapse.js` is one full-screen shader quad (sky, sun, moon, stars, a sea of cloud) plus a plane silhouette and an HTML clock line, drawn over the world while the plane is above the clouds.
- `src/ride.js` keeps the world clock as real time plus an offset, in the zone of the island the bike is on.
- `src/blender/islands.py` puts the gear under its own `Airliner gear` empty, so the gear can fold.

**Spec:** `docs/superpowers/specs/2026-12-06-ride-seasons-flight-design.md` (Part 2, and decision 1 under "Decisions after the builder check")

## Global constraints

- **Timing:**
  - The full flight runs 30 ± 2 s.
  - The short flight is 12 s or less.
  - The full flight is used once ever, keyed by `localStorage['ride-flown']`.
  - Skip, Esc or E lands at once, at any point.
- **Reduced motion:** no flight and no time-lapse. Land at once, with a toast: 「8 小時 50 分後 · 布里斯本 00:55」 / "8 h 50 min later · Brisbane 00:55".
- **Clock:** the flight adds 530 min to the world clock offset. The clock shows local time for the island the bike is on: Taipei UTC+8, Brisbane UTC+10. Live resets the offset to 0.
- **Dependencies and rendering:** no new dependencies. `dirty` stays set while flying, as it is today.

## Review focus

1. Skip in every phase: the bike ends at the far gate, the plane is parked, the clock has moved forward exactly 530 min once, and the time-lapse is gone.
2. Flying back and forth several times: the offset keeps adding up, the Live button resets it, and the label switches Taipei ↔ Brisbane.
3. The hour slider set by hand, then a flight: the hand-set time also moves forward 530 min.
4. A resize during the time-lapse: the overlay fills the new size.
5. A hidden tab mid-flight: on return no jump bigger than the existing 0.1 s step.

---

### Task 1: Split the gear and rebuild the GLB

- [x] In `src/blender/islands.py`, `G.flush("Airliner", PLANE)` before the main and nose gear calls. Then create `GEAR = empty("Airliner gear", PLANE)` and `G.flush("Gear", GEAR)` after them.
- [x] Run `blender -b --python src/blender/islands.py`. Expected output: `assets/islands.glb` is written, and the node list has `Airliner gear`.
- [x] In `ride.js`:
  - Get `gear = plane.getObjectByName('Airliner_gear')`.
  - Change `batch(plane,stairs)` to `batch(plane,[stairs,gear])`, then add `batch(gear,null)`.
  - Add `setGear(k)`: k = 1 means down, 0 means up. It sets `gear.scale.set(1,k,1)` and `gear.position.y=1.15*(1-k)`, so the gear shrinks into the belly at the height of the body.

### Task 2: The timeline (`src/flight.js`) with tests

**Interfaces:**
- `makeFlight(from, to, {full}) → {T:number, at(t) → {x,y,z,yaw,pitch,gear,lapse,lapseU,stairs,phase}}`. `from` and `to` are `world.json` runway objects.
- `gear`: 1 down, 0 up. `lapse`: 0 to 1, the overlay opacity. `lapseU`: 0 to 1, progress through the cruise.
- Phases and seconds, full / short:
  - board 1 / .6
  - taxi 1.5 / .4, over 3 units
  - roll 3 / 1.8, accelerating to lift-off; pitch rises to 8° over the last 35%
  - climb 2.5 / 1.5
  - cruise 15 / 2.5
  - descent 3 / 1.8
  - approach: 30 units at touchdown speed, flare over the last 25%
  - rollout 2.5 / 1.2
  - turn 1.4 / .6
- Air path: a Bezier from lift-off to the start of the approach. Height follows a smoothstep up to `ALT=9` over arc 0–.22, and down to 3 over .78–1. Arc length is a Hermite in time, through the knots lift-off, end of climb (.2L), start of descent (.8L) and start of approach.

**Tests** (`tests/flight.test.mjs`, run with `node --test tests/`):
- [x] `full total` is 30 ± 2 s; `short total` is 12 s or less.
- [x] At t = 0 the plane is at `from.park`, y = 0, `stairs` true. At T it is at `to.park`, y = 0, facing yaw π (parked).
- [x] y is never below 0. Gear is 1 at lift-off and at touchdown. Gear is 0 for the whole cruise.
- [x] Pitch at touchdown is 2°–6° (mains first). Pitch is about 0 one second into the rollout.
- [x] `lapse` is 1 in mid-cruise and 0 on the ground.
- [x] Sampled every 1/60 s, no step in x/z larger than 3 units outside the cruise (no teleporting).
- [x] `package.json` gets `"test": "node --test tests/"`.

### Task 3: The time-lapse overlay (`src/timelapse.js`)

**Interfaces:** `createTimelapse(renderer, host) → {draw(fade, minutes, from, to, dt), hide()}`. `minutes` is Taipei-based world minutes; `from` and `to` are island indices.

- [x] A full-screen quad in its own scene and ortho camera, drawn with `autoClear=false` after the world. The shader takes `uFade`, `uSun` (sun elevation, worked out from local minutes), `uScroll` and `uAspect`. It draws:
  - A sky gradient: blue by day, gold near the horizon at sunrise and sunset, navy at night.
  - A sun disc that rises and sets along an arc.
  - A moon.
  - Hashed stars that fade in at night.
  - A cloud sea below the horizon, made of 3 scrolling fbm layers.
- [x] A plane silhouette: a `THREE.Shape` mesh, flying left to right with a slight bob and a blinking light.
- [x] A DOM line `#lapse`: 「台北 14:05 → 布里斯本 00:55」 / "Taipei 14:05 → Brisbane 00:55". Underneath, the running clock and 「飛行中 · 8 小時 50 分」 / "In flight · 8 h 50 min". Its opacity follows `fade`.

### Task 4: Ride wiring

- [x] Replace `BOARD … TURN, ALT`, `bezier`, and the bodies of `board`, `land` and `stepFlight` with `makeFlight`. Keep the bank damping and `flightZoom`.
- [x] Clock:
  - `offset` is a new variable.
  - `local()` returns `(taipei()+offset+zone*120)%1440`, where `zone` is the island the bike is on.
  - The 15 s interval and Live use `local()`.
  - Live sets `offset=0`. The live dot is on only when `live && offset===0`.
  - The label `.tz` becomes 「台北」/Taipei or 「布里斯本」/Brisbane.
- [x] Clock during and after the flight:
  - While the time-lapse plays, the world clock runs from departure to departure+530.
  - `land()` adds 530 to `offset`, or to `minutes` if the time was set by hand. It sets `zone` to the destination and calls `lighting()`.
- [x] `localStorage['ride-flown']='1'` is set when a full flight starts.
- [x] Build: `npm run build` and `npm test` both pass.

### Task 5: Validate and PR

- [x] In the browser, with `ride.html?debug`:
  - A full flight, with screenshots of take-off rotation, gear up, the time-lapse (night and day), approach, flare and touchdown.
  - A second, short flight, timed.
  - Skip in each phase.
  - The five review-focus items.
  - No console errors.
- [x] Regression per AGENTS.md: the intro, riding, race, map and boards still work.
- [x] Push `ai/claude/ride-flight` and open a PR against `ai/claude/ride-seasons-flight` with the acceptance packet.
