# Ride seasons, weather and seasonal trees: implementation plan (Part 3 of 4)

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** each island shows its own season from the world clock's date: the sun keeps seasonal hours, a weather director picks mist, drizzle, rain, storms, wind or clear skies from the season's weights, and the trees change through the year with species typical of Taiwan and Brisbane.

**Architecture:**
- `src/season.js` is pure (no three.js): month and season per island, the weather director, and the tree look per material and month. Tested in `tests/season.test.mjs`.
- `src/weather.js` draws rain, petals and leaves (shader-animated, one draw call each), and drives the fog. `lighting()` in `ride.js` applies cover and lightning flashes.
- `src/blender/islands.py` gets new species, each on its own leaf / bloom / branch materials. The ride sets colour and `material.visible` per month, once when the month changes.

**Spec:** `docs/superpowers/specs/2026-12-06-ride-seasons-flight-design.md`, Part 3 and "Seasonal trees".

## Global constraints

- **Season:**
  - Taiwan: Mar–May spring, Jun–Aug summer, Sep–Nov autumn, Dec–Feb winter.
  - Brisbane: the opposite season for the same months.
  - The month comes from the real date plus the clock `offset`, in the island's zone.
- **Season switch** in the clock popover: 自動 / 春 / 夏 / 秋 / 冬. Auto is the default and the choice is not stored. A forced season uses that season's middle month on each island.
- **Sun hours:** DAWN and DAY start 45 min earlier in summer and 45 min later in winter; GOLD, DUSK and NIGHT shift the other way.
- **Weather:** a new state every 2–4 min, blended over 20 s. Weights are the spec's table. Storms only 13:00–18:00 (otherwise clear). Brisbane winter mist only before 10:00.
- **Particles:** only while `motion` is on and reduced motion is off. Tint and fog always apply. Lightning flashes only with motion on.
- **Trees:** no new GLB files, no textures. The jacaranda's island material is renamed so the street's "Jacaranda bloom" does not change.

## Review focus

1. A hidden tab mid-storm: no burst of flashes or catch-up on return (dt stays capped at 0.1 s).
2. A flight to the other island: the trees, weather and sun hours switch to that island's season on landing.
3. A forced season, then Auto: trees, weather weights and sun hours all return to the real month.
4. Reduced motion or Still: no rain streaks or petals, but the grey sky and fog still show.
5. Phones: rain and petals keep 30 fps or better at the low quality setting.

---

### Task 1: `src/season.js` with tests

**Interfaces:**
- `monthAt(ms, offsetMin, island) → 0..11`: `ms` is `Date.now()`; island 0 is UTC+8, island 1 is UTC+10.
- `seasonOf(month, island) → 0..3` (spring, summer, autumn, winter).
- `MID=[[3,6,9,0],[9,0,3,6]]`: the middle month per island and season.
- `sunShift(season) → minutes`: summer −45, winter +45, otherwise 0.
- `WEIGHTS[island][season]`: the spec's table. `OUT[state] → {cover,rain,wind,fog}`.
- `createDirector(rand=Math.random)` returns `{step(dt,{island,season,hour,motion}) → {state,cover,rain,wind,fog,flash,petals,thunder}, force(state)}`.
- `treeLook(name, month) → {visible, color|null}`, from `TREES`: material name → island and rules.

**Tests:**
- [x] `monthAt`: 2026-12-31 20:00 UTC is January in Brisbane and still December in Taipei.
- [x] `seasonOf`: Taiwan July is summer (1); Brisbane July is winter (3).
- [x] Every weights row sums to 100.
- [x] Storm is never picked at 09:00 (1,000 draws).
- [x] Blend: 10 s after a change, `cover` is between the old and new values.
- [x] Flash is 0 with motion off. In a storm with motion on, a flash comes within 20 s.
- [x] `treeLook`:
  - Jacaranda crown purple in October, hidden in September.
  - Poinciana bloom visible in December; flame tree (鳳凰木) bloom visible in June and hidden in December.
  - Kapok leaf hidden in March.

### Task 2: Weather in the world (`src/weather.js`, `ride.js`)

- [x] `createWeather(scene)` returns `{update(dt,w,focus,motion,petalColor)}`:
  - Rain: `LineSegments` of 1,500 streaks in a 36×18×36 box round the focus. The fall is done in the vertex shader. The draw range follows `rain`, and the slant follows `wind`.
  - Petals: `Points` of 220, round in the shader, drifting and spinning down. The colour comes from the season extras.
- [x] Fog: `scene.fog` is always a `T.Fog`. With `fog` 0 it sits beyond the far plane, so toggling it never recompiles the materials.
- [x] `lighting()` applies the weather:
  - sun intensity × (1 − .7·cover);
  - background and hemisphere colours pulled toward a grey of the same brightness, by .6·cover;
  - a flash lifts the hemisphere and the background.
- [x] Wind: a global `fx.uGust` multiplies the leaf sway.
- [x] Re-light only when the mix changes by more than .01, or while a flash is on.
- [x] `KEYS` shift by `sunShift(season)`.

### Task 3: Seasonal trees in Blender

- [x] New builders in `islands.py`, made with `Geo` only:
  - Taiwan: `kapok`, `cherry`, `flame`, `tung` (with a ground petal disc), `sweetgum`.
  - Brisbane: `flame` (as poinciana, on its own materials), `frangipani`, `bottlebrush`, `wattle`.
  - Bare branches go inside crowns that can lose their leaves.
- [x] Jacarandas on the island use "Jacaranda crown" plus "Jacaranda branch".
- [x] Mix the new species into `plant()`'s kinds. The number of random draws per tree stays the same, so positions and colliders do not move.
- [x] Rebuild `assets/islands.glb`. Expect a size increase under 10% (actual: 5.48 → 6.14 MB, +12%; blooms use 8-face specks).

### Task 4: Apply the trees and the season row

- [x] `ride.js`:
  - Gather the tree materials by name.
  - On a month or island change, apply `treeLook`: colour from the base, plus `material.visible`.
  - Add `WIND` entries for the new leaves and blooms.
- [x] Clock popover:
  - A season row (自動 / 春 / 夏 / 秋 / 冬).
  - A readout line 「台北 · 冬 · 毛毛雨」 / "Brisbane · Summer · Storm".
  - `?month=1..12` and `?weather=<state>` for checks.

### Task 5: Validate and PR

- [x] `npm test` and `npm run build` pass.
- [x] Screenshots of each island in all four seasons. Each weather state forced once.
- [x] Review focus items. No console errors.
- [x] Regression: the intro, ride, race, map, boards and flight.
- [x] Push `ai/claude/ride-seasons` and open a PR against `ai/claude/ride-flight`.
