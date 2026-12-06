# Ride Brisbane life: implementation plan (Part 5D)

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** Brisbane gets its everyday life: a river ferry, spring magpies that swoop, wheelie bins with
ibises, flying foxes at dusk and an ice-cream van playing *Greensleeves*.

**Spec:** `docs/superpowers/specs/2026-12-06-ride-wildlife-npcs-design.md`, 5D.

**Architecture:**
- **`src/truck.js` becomes a generic "rounds vehicle":**
  - it takes a config: route, stops, depot, model, size, kerb side, errand;
  - the garbage truck and the van are two configs;
  - `src/truck-mix.js` keeps `control()` and `blockAhead()`;
  - the van's data goes in `src/van-mix.js` (pure);
  - `src/truck-sound.js` takes a melody and a horn kind.
- **`src/ferry.js`:**
  - the *Jacaranda* catamaran, two pontoons and a foam wake;
  - the timetable and sailing logic are pure, in `src/ferry-mix.js`.
- **`src/bats.js`:** flying foxes as one instanced mesh; the window and density are pure, in
  `src/dusk-mix.js`.
- **Magpie swoop:** inside `src/birds.js`. A nest magpie per nest tree leaves its flock logic while it
  swoops. The rule (months, 15 m / 30 m, 2–3 s) is pure, in `src/bird-mix.js`.
- **Bins:** wheelie bins become physics props in `src/props.js`, with a hinged lid. Ibises are lured to
  them, and the lid opens while one stands at the bin.

## Decisions (my calls)

- **Ferry:**
  - The bridge deck is at road level, so the ferry works the river's south reach (z 121–156) only.
  - It zigzags between a west-bank pontoon by the Queenslanders `(49.4, 126)` and an east-bank
    pontoon by the parkland `(56.4, 149)`.
  - It spins 180° at each berth (catamarans can), then waits 10 s.
  - A crossing takes about 25 s, not the spec's 60 s: the reach is only 25 m, and 60 s would crawl.
  - It runs 06:00–23:00. Overnight it is moored at the west pontoon, dark.
- **Van:**
  - Name: *Lilly Pilly Soft Serve* (invented; lilly pilly is a native shrub).
  - It keeps left, as Australia drives: eastbound lane z 116.85, westbound lane z 119.55.
  - It turns in two new paved turning bulbs: west `[30.5,38.5,121.1,123.4]`, clear of the two
    verge lamps; east `[136,148,113.4,123]`, past the road's end.
  - It never enters the project-pad plaza.
  - Stops:
    - westbound at x 43, by the Queenslanders and the bins;
    - eastbound at x 100, by the big wheel.
  - At each stop, one to three customers walk to the serving hatch and back with a cone.
  - Its "horn" is a ding-dong chime.
  - It runs 06:00–22:00, then parks in the east bulb.
- **Bins:**
  - Six bins, in pairs, on the verge: one pair at the west bulb (z 124) and two by the Queenslanders
    (z 121.85, x 39.8–47.6). Red lids for rubbish, yellow for recycling.
  - They are out every day (spec).
  - An ibis flock lives there.
- **Magpie swoop:**
  - Two nest trees by the main road: the jacarandas at (66.2, 107.4) and (91.2, 107.4). The months are
    August to October, Brisbane time; `?month=9` pins September for checking.
  - It starts within 15 m of the nest and goes on, a pass every 2–3 s, until the bike is 30 m away.
  - Each pass comes in from behind and clears the helmet by half a metre: a bill clack, never a hit.
  - It is off with reduced motion.
  - A caption appears once per visit.
- **Flying foxes:**
  - They fly from 17:30 to 19:30 at the equinox, shifted with `sunShift`.
  - Up to 48 of them, from the east coast across the river toward the west, 14–24 m up.
  - They are off with reduced motion.

## Tasks

- [x] 1. Refactor `truck.js` into a config, with the truck unchanged: `npm test`, and a browser check that
  the truck still drives.
- [x] 2. `van-mix.js` and tests (route on the lanes, stops on the route, Greensleeves opens A C D E).
  Wire the van in; `world.json` gets the two turning bulbs; rebuild `islands.glb`.
- [x] 3. `ferry-mix.js` and tests (berth, spin and sail phases over one cycle; parked overnight).
  `ferry.js` with pontoons and wake.
- [x] 4. Bins in `props.js`; ibis lure; lid opens.
- [x] 5. `dusk-mix.js` and tests (window by season, density ramp); `bats.js`.
- [x] 6. The swoop rule and its tests in `bird-mix.js`; the swoop in `birds.js`, with its sound and caption.
- [x] 7. Validate in the browser:
  - everything above in action, and no console errors;
  - regression: the truck, start, race and map.

  Then open a draft PR against `ai/claude/ride-truck`.

## Review focus

1. The van and the bike in a turning bulb: the van waits and never drives through the bike.
2. A swoop near the bike never hits the rider. Reduced motion: no swoop and no bats.
3. Taiwan in view: nothing in Brisbane updates or plays.
4. Bins knocked over stand back up on reset.
5. A hidden tab, then return: the ferry and van don't jump, and no burst of music.
