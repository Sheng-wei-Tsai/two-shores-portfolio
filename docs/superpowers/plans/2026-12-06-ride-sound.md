# Ride nature sound: implementation plan (Part 4 of 4)

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** the world sounds like where you are: wind, rain and thunder follow the weather, waves rise near the coast, cicadas in a summer day, birds in the morning, crickets on warm nights, and the airliner's engines spool up, cruise and reverse on landing.

**Architecture:**
- `src/sound-mix.js` is pure (no Web Audio): layer levels from weather, season, hour, coast distance and height; the jet's level and pitch per flight phase; the thunder delay; the coast distance. Tested in `tests/sound-mix.test.mjs`.
- `src/nature-sound.js` builds the layers on the engine's `AudioContext` (all synthesised, no files) and applies the levels with `setTargetAtTime`. Slow swells (waves, wind sweep) run on LFO oscillators inside the audio graph, so they cost no JavaScript per frame.
- `src/engine-sound.js` exposes `get ctx()`. `ride.js` creates the nature sound once the context exists and feeds it every frame.

**Spec:** `docs/superpowers/specs/2026-12-06-ride-seasons-flight-design.md`, Part 4.

## Global constraints

- No audio files and no new dependencies.
- One `AudioContext`, created on the first gesture as today. Mute (`'ride-muted'`) silences nature and jet too; hidden tab suspends the context as today.
- Nature master level is about 0.3 of the engine's level (checked by measuring RMS with an `AnalyserNode` in the browser).
- Thunder plays 0.5–3 s after a flash. Flashes only happen with motion on, so Still and reduced motion get no thunder.

## Review focus

1. Muted at load, then unmuted: nature starts with the engine, no error before the context exists.
2. Hidden tab mid-storm: no burst of thunder on return (thunder is scheduled on the audio clock, which is suspended with the tab).
3. Skip mid-flight: the jet stops at once, no stuck roar.
4. Flight to the other island: the birds, cicadas and crickets follow the new island's season and hour.
5. Still mode: sound is unchanged (the frame loop still runs; only rendering slows).

---

### Task 1: `src/sound-mix.js` with tests

**Interfaces:**
- `coastDist(shores, x, z) → number`: 0 at sea or on the pier/bridge; otherwise the distance to the nearest edge of the land polygon under the point. Computed directly from the polygons (about 50 segments, cheaper than a grid). `edgeDist` is exported from `ground.js`.
- `natureMix({wind, rain, season, hour, coast, height, duck}) → {wind, rain, waves, cicadas, birds, crickets}`, each 0..1. `duck` (0..1) lowers everything while in the plane.
- `jetMix(phase, u) → {level, pitch, reverse}`: `phase` from `flight.at()`, `u` 0..1 through that phase; `phase` null → level 0.
- `thunderDelay(r) → .5 + 2.5r` seconds.

**Tests:**
- [x] `coastDist`: 0 in the sea, small on the beach, larger in the middle of Taiwan.
- [x] Waves: 1 at the coast, about 0 25 units inland.
- [x] Cicadas: on at 13:00 in summer, off in winter, off at 23:00, off in heavy rain.
- [x] Birds: on at 07:00, off at 15:00, off in rain.
- [x] Crickets: on at 22:00 in summer, off at 12:00, off in winter.
- [x] Wind: rises with weather wind and with height.
- [x] Jet: roll level rises with `u`; cruise is quieter than climb; rollout `reverse` > 0 at the start; no flight is 0.
- [x] `thunderDelay` stays in 0.5–3 s.

### Task 2: `src/nature-sound.js` and engine `ctx`

- [x] `createNatureSound(ctx) → {update(mix, jet, dt, muted), thunder(delay, strength)}`.
- [x] Shared buffers: 4 s white noise and 4 s pink noise (Kellet filter), looped.
- [x] Layers:
  - Wind: pink → lowpass, its frequency swept by a 0.07 Hz LFO.
  - Rain: white → bandpass 2.5 kHz, plus short drop clicks scheduled at a rate set by `rain`.
  - Waves: pink → lowpass 450 Hz, gain swelled by two slow LFOs (0.09 and 0.13 Hz, about 8–12 s).
  - Cicadas: white → bandpass 5 kHz, amplitude pulsed at about 60 Hz, chorus swell 0.15 Hz.
  - Crickets: 4.3 kHz sine pulsed at 30 Hz, gated at about 1.5 Hz.
  - Birds: 2–5 chirps per phrase, sine sweeps between 2.4 and 4.5 kHz, a phrase every 1–4 s at full level.
  - Thunder: a 3–4 s low noise burst (lowpass 200 Hz) with a crack at the start and a rumbling decay.
  - Jet: white → bandpass (600–2,400 Hz by pitch), a pink rumble below 120 Hz, and a faint turbine whine (900–3,200 Hz).
- [x] `engine-sound.js`: add `get ctx(){return ctx}`.

### Task 3: Wire into `ride.js`

- [x] After the weather step: build the mix from `wx`, `season()`, `minutes/60`, `coastDist` at the focus, height (`ground.height` or the plane's `y`), and `duck` while flying.
- [x] `wx.thunder` → `nature.thunder(thunderDelay(Math.random()), wx.rain)`.
- [x] `stepFlight` stores the phase and phase-u; no flight → jet 0. Skip / land zero the jet in the same frame.
- [x] Debug API: `nature` (levels) and `sound`.

### Task 4: Validate and PR

- [x] `npm test` and `npm run build` pass.
- [x] Browser: context `running` after a gesture; levels read back per scene (beach, inland, summer noon, morning, night, storm with thunder, flight phases); RMS of nature vs engine about 0.3; mute → 0; no console errors.
- [x] Regression: intro, ride, race, map, boards, flight, seasons.
- [x] Push `ai/claude/ride-sound` and open a draft PR against `ai/claude/ride-seasons`.
