# Ride garbage truck: implementation plan (Part 5C)

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** Taiwan's yellow 垃圾車 drives the main road through the street playing *Für Elise*. It stops
three times for residents carrying out bags. It is solid: it stops and honks for the rider, and nothing
pushes it off its route.

**Spec:** `docs/superpowers/specs/2026-12-06-ride-wildlife-npcs-design.md`, 5C.

**Architecture:**
- **`src/truck-mix.js`** (pure, tested in `tests/truck.test.mjs`):
  - the timetable (06:00–22:00 Taipei time);
  - the route's control points and stops;
  - `blockAhead()` (is the rider or an animal in its lane ahead);
  - `control()` (drive, stop, blocked, depot: speed and honks);
  - the *Für Elise* melody and `musicLevel(dist)`.
- **`src/truck.js`** (three.js):
  - builds the truck in JS: one vertex-coloured body, instanced wheels, the 「垃圾車」 sign and a
    flashing amber beacon;
  - drives the closed Catmull-Rom loop, slowing for curves;
  - runs up to three residents with bags at each stop (instanced);
  - exposes its footprint for `free()` and a kinematic body for the props.
- **`src/truck-sound.js`:** the melody on a tinny chime voice through a loudspeaker band, and the horn.
  Notes are scheduled a little ahead. After a hidden tab, playback restarts from now rather than
  catching up.

## Decisions (my calls, from the spec's "left to the builder")

- **Route:** the main road both ways, through the street, keeping right: eastbound lane z 4.9,
  westbound lane z 2.2.
  - **West end:** the truck turns round in the harbour square. A small paved link `[-108,-104,0.1,6.1]`
    covers the corner.
  - **East end:** the road dead-ends 3 m short of the ring road, so a new paved turning bay (回車道)
    `[35,47,-6,0.1]` is added to `world.json`.
  - It stays off the ring road, so it never gets in the way of a race.
- **Stops:**
  - x −70 eastbound, by the project plaza;
  - x −10 westbound, in the street in front of the shops;
  - x 26 eastbound, by the kiosk.
- **Overnight:** out of service, it drives on to the harbour depot without stopping, parks with the
  beacon off and stays quiet.
- **Music:** *少女的祈禱* is skipped. *Für Elise* only.

## Tasks

- [x] 1. `world.json`: the turning bay and the link, added to `paved` and `flat`. Rebuild `islands.glb`.
- [x] 2. `truck-mix.js` and tests:
  - timetable bounds;
  - blocked: brake, honk once, honk again after 20 s, go 1 s after the lane clears;
  - a stop lasts 20 s;
  - `blockAhead` ahead, beside and behind;
  - the melody opens E5 D♯5 E5.
- [x] 3. `truck.js`: model, route, curve speed, stops, residents, beacon, footprint, kinematic body.
- [x] 4. `truck-sound.js` and wiring in `ride.js`:
  - `free()` respects the truck;
  - the truck stops for strays too;
  - music level by distance, pan by screen side;
  - debug `ride.truck`.
- [x] 5. Validate in the browser:
  - the truck seen driving, turning at both ends and stopping with residents;
  - block it and hear the honk;
  - night parking;
  - no console errors;
  - regression: start, race, map.

  Then open a draft PR against `ai/claude/ride-birds`.

## Review focus

1. The rider parked across the lane in a bend: the truck waits and never drives through the bike.
2. A hidden tab, then return: no burst of notes, and the truck does not jump.
3. A race in progress: the truck is never on the ring road.
4. Mute: no music and no horn.
5. Brisbane in view: the truck's sound is silent and its update is skipped.
