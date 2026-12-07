# Ride birds: implementation plan (Part 5B)

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** ten species, five per island. Each looks like itself from the ride camera, lives where it would,
keeps its own hours, flees the bike its own way, and calls in its own voice.

**Architecture:**
- **`src/bird-mix.js`** (pure, no three.js):
  - the species table: island, scale, habitat, flock size, flight speed, wingbeat;
  - flock homes;
  - `activity()`, `grounded()`, `flushes()`, `callRate()` and perch picking.
  - Tested in `tests/birds.test.mjs`.
- **`src/birds.js`** (three.js):
  - builds each species from vertex-coloured low-poly parts (body with head, bill, tail and markings,
    one wing, legs), three `InstancedMesh`es per species;
  - runs the flocks: perch, ground, fly, hidden;
  - calls `onCall(id, x, y, z)` when a bird calls.
- **`src/nature-sound.js`** gains `call(id, pan, gain)`: one synthesised call per species.
- **`src/blender/islands.py`** exports `perches` in the root extras: `[x, z, top, kind]` for every tree.
  The top is measured from the builder's own vertices.

**Spec:** `docs/superpowers/specs/2026-12-06-ride-wildlife-npcs-design.md`, 5B.

## Global constraints

- No textures, no files, no dependencies.
- Draw calls:
  - three per species, about 30 in all;
  - only the island in view is visible, except during a flight.
- Birds never touch the bike. Ground birds walk off at 6 m and flush at 3 m, or sooner if the bike is fast
  or revving.
- Hours are island-local (`minutes` from the shared clock). The season is `seasonOf(month, island)`.
- Reduced motion: no flushing past the camera. Birds walk or perch only, and flocks relocate while far
  from the camera.

## Review focus

1. A hidden tab, then return: `dt` is capped, so no flock teleports or flies at 100× speed.
2. Flying to the other island: that island's birds are there and active by its own hour, and the other
   island's are hidden.
3. Storm: no bird on the ground. At night only the kookaburra is out.
4. Mute: no calls. Calls do not stack up while the tab is hidden (the context is suspended).
5. Phone (375×812): 30 fps or better with all birds of one island on screen.

---

### Task 1: perches from Blender

- [x] `grow(fn, x, z, s, *a)` in `islands.py` runs a tree builder and records `[x, z, top, fn.__name__]`
  from the new vertices.
  - Used by `plant()`, the 欒樹 rows, the jacaranda rows and the palms.
  - Shrubs are recorded with kind `shrub` (for the bulbul).
- [x] `ROOT["perches"] = json.dumps(PERCHES)`. Rebuild `islands.glb`.

### Task 2: `src/bird-mix.js` with tests

**Interfaces:**
- `SPECIES[id]`: `{island, scale, habitat, perch: 'tree'|'lamp'|'shrub'|null, flock: [min, max],
  speed, beat, runner?}`.
- `FLOCKS`: `[id, x, z, radius]` homes.
- `activity(id, {hour, season, rain, fog})` → 0..1, the share of the flock that is out.
- `grounded(id, {rain})` → whether ground foraging is allowed.
- `flushes(id, {dist, speed, gas, perched})` → `'stay' | 'walk' | 'fly' | 'run'`.
- `callRate(id, {hour, season})` → calls per minute while out.

**Tests:**
- [x] Every species belongs to one island. Every flock home is on its species' island.
- [x] Barbet: out at 10:00, hidden at 23:00. Kookaburra: out at 23:00, and its call rate at 06:00 is
  more than 3× its rate at 13:00.
- [x] Pheasant: more out at 06:30 than 13:00, and fully out in mist.
- [x] Lorikeets: more out at 17:30 than 11:00.
- [x] Storm (rain 1): `grounded` is false for all. At rain 0 the ground feeders are grounded.
- [x] Flush:
  - ibis at 2 m and a stopped bike → `fly`;
  - ibis at 5 m with the bike at 3 m/s → `walk`;
  - pheasant at 2 m → `run`;
  - perched barbet at 6 m → `stay`;
  - perched at 3 m with the bike at 4 m/s → `fly`.

### Task 3: `src/birds.js`

- [x] Part builders:
  - `paint(geo, fn)` colours each face by its centroid;
  - an ellipsoid body and head, a cone or curved bill, tail, wing and legs;
  - per-species marking functions.
- [x] Ten species models. Compare each against reference photos at ride-camera size.
- [x] Flocks:
  - homes, members with offsets;
  - states `perch`, `ground`, `fly`, `hidden`;
  - flights along a raised quadratic arc;
  - flapping, gliding for the large birds, flaring on landing;
  - pecking, hopping or walking, head-turn yaw, preening.
- [x] Rider response per `flushes()`. A flushed flock picks a spot at least 15 m away and settles after
  20–40 s.
- [x] `step(dt, {bike, speed, gas, hour, season(i), rain, fog, island, reduced})`.
  - Only the visible island is simulated in full.
  - The other island's flocks are frozen and hidden.

### Task 4: calls and wiring

- [x] `nature.call(id, pan, gain)` synthesises the ten calls (recipes in the code comments).
  - The generic Part 4 chirps drop to half: they are the far-off songbirds.
- [x] `ride.js`:
  - create the birds after the strays;
  - step them;
  - route `onCall` with a distance gain and a screen-side pan;
  - debug `ride.birds`.

### Task 5: validate and PR

- [ ] `npm test` and `npm run build` pass.
- [ ] Browser:
  - each species seen and screenshotted at its home;
  - flush by riding at an ibis flock and a perched barbet;
  - storm, night and the other island;
  - mute;
  - phone fps;
  - no console errors.
- [ ] Regression: start, race, map, flight, boards.
- [ ] Push `ai/claude/ride-birds` and open a draft PR against `ai/claude/ride-start-view`.
