# Ride: live boards, real flight, seasons and nature sound

Status: draft for Henry's approval. Branch `ai/claude/ride-seasons-flight`, cut from `ai/claude/index-redesign` (PR #8, unmerged).

## Intent

Henry wants the 3D ride (`ride.html`) to feel alive and to tell the Taiwan → Brisbane story better:

1. Taiwan's four seasons and their weather in the world, with livelier animation.
2. Take-off and landing that move like a real airliner.
3. A transition that makes the flight feel like 8 hours passed.
4. Nature sounds in the background.
5. When the rider stops in a project square, the board plays that project's screens as an animation instead of the rider just waiting.

Henry's overriding rule: **the experience must be good and must never make people wait long.**

## Goals

- Each project board comes alive the moment the bike stops in its square.
- A first flight that feels like a real trip (about 30 s), and later flights that stay quick (about 12 s). Skip is always available.
- Seasons follow the real date in each hemisphere. Weather changes while you ride.
- Ambient sound fits the place, the season and the weather.

## Non-goals

- Live weather from an API.
- Recorded audio files.
- Real geography or real flight paths.
- Changes to the 2D site, the hero or the leaderboard API.

## Anti-goals (a failure even if it works)

- Anything that holds the rider up longer than today. Exception: the first flight, which can be skipped.
- Opening a new tab the rider did not ask for.
- Downloading large files before the ride starts.
- Dropping frames on a mid-range phone.
- Loud or tiring audio.
- Camera motion that makes people queasy.

## Constraints

- **Dependencies:** no new runtime dependencies. Use three.js 0.184 only. All audio is synthesised with WebAudio, as `src/engine-sound.js` already does.
- **Shared world data:** `src/world.json` is shared with Blender. Leave it alone unless islands.py has to change. Board config goes in a new `src/boards.json`.
- **Brands and privacy:**
  - No real brand names or logos. Blur any that appear in screenshots, such as the logos on the Haofada site.
  - Blur phone numbers.
  - No personal photos and no exact addresses.
- **Language:** all UI text is bilingual through `tr()` from `src/lang.js`.
- **Accessibility settings:**
  - `prefers-reduced-motion`: the flight lands at once, as it does today. Boards show stills. Weather shows as a tint with no falling particles.
  - The Still setting (the 'ride-motion' toggle) stops particles from moving.
- **Rendering:** the ride draws only when `dirty` is set, or at about 30 fps while ambient motion is on. Anything new that animates sets `dirty` only while it is moving.
- **Validation:** check in a browser per AGENTS.md: no console errors, the intro starts, then ride, race and map all work. Also check every new piece on a phone-sized viewport.

## Approaches considered and chosen

| Decision | Options | Chosen | By |
|---|---|---|---|
| How seasons are set | real date / auto-cycle while riding / manual only | **Real date** in each hemisphere, plus a manual switch | Henry |
| Flight length | full every time / short every time / **full the first time, short after** | **Full first (≈30 s), then short (≈12 s), always skippable** | Henry |
| What happens at a pad | auto-open GitHub when the square fills / **don't auto-open** | **Don't auto-open.** The board plays; Enter, E, a click on the board or the Visit button opens GitHub | Henry |
| Board content | **A** long scrolling screenshots plus drawn animations / **B** short screen-recorded videos / **C** Ken Burns on the one existing screenshot | **A** | Henry |
| How to show 8 hours passing | tint the 3D world while the plane is over it / **a separate time-lapse scene** | **Separate time-lapse scene.** The ride uses an orthographic camera looking down, so there is no horizon to show a sun or stars against | Claude |
| Language | JavaScript in the browser / Go compiled to WebAssembly | **JavaScript.** Go stays for the leaderboard API (reasons below) | Claude |
| Sound | recorded CC0 loops / **synthesised** | **Synthesised**: no downloads, no licences to check | Claude |

**Why not Go for the boards (Henry asked):**
- The boards draw in the browser, through three.js and WebGL. Go can only run there compiled to WebAssembly. That adds a runtime of about 2 MB, starts slower, and still has to call JavaScript to reach WebGL.
- What makes the boards fast is how they draw:
  - The scrolling screenshot moves on the GPU by changing the texture offset, so nothing is redrawn.
  - Only the one board in use animates.
  - Images load only when the bike comes near.
- Go stays where it fits: the leaderboard server.

## Delivery

Four PRs, in this order, each on its own branch stacked on the previous one:

1. Boards.
2. Flight and the 8-hour transition.
3. Seasons and weather.
4. Nature sound.

This spec covers all four. Each PR gets its own acceptance packet.

---

## Part 1: live project boards

**Behaviour**

- **Start:** the board starts playing when the bike is in a pad square and slow (the existing condition: `pace<.35`, no throttle). It keeps playing while the bike stays in the square, even if the rider throttles gently. It stops when the bike leaves the square: it fades back to the static face over 0.5 s, and next time it restarts from the beginning.
- **No auto-open:** remove the fill-then-open behaviour. GitHub opens only from these:
  - Enter or E.
  - The existing `#visit` button, labelled 「打開 GitHub ↗ / Open on GitHub ↗」.
  - A click or tap on the board mesh (raycast).
  
  Popup handling stays as `openPad()` does today.
- **Floor text** changes to 「停車看介紹」 / 「STOP TO PREVIEW」.
- **The fill:** it becomes a quick 0.3 s flash in the project's colour, as feedback that the board turned on.
- **Hint strip:** a strip along the bottom of the board, always visible while the board plays: 「Enter／點看板 → GitHub ↗」 in the current language.

**Loop**, about 12 s, repeating while the bike is in the square:

1. 0–1.2 s, intro card: the title slides in, then the blurb types out.
2. About 8 s, project screens:
   - Sites with a full-page screenshot: scroll down with eased pauses at 2–3 stops set in `boards.json`.
   - Drawn animations: their own timeline.
3. About 2 s, outro card: the stack, then 「GitHub ↗」.

**Content per pad** (`src/boards.json`, keyed by the `repo` field in `world.json`):

| Pad | Kind | Source |
|---|---|---|
| Gradland | `scroll` | Full-page capture of https://gradland.au/ |
| UNIT 2 Hostel | `scroll` | Full-page capture of https://annhostelinayutthaya.vercel.app/en |
| Haofada Motor Studio | `scroll` | Full-page capture of https://motor-studio-ecommerce.vercel.app/, with the phone number and the third-party logos (Snap-on, Würth, LINE) blurred at capture |
| Bank Rate Radar, Devfolio Advisor, LearnForge | `scroll` | Full-page captures of their live demos (the same URLs the 2D site's screenshots came from) |
| NeoQuest | `terminal` (drawn) | A Neovim-style terminal: a mission prompt, keystrokes typed, then a 「✓ Mission complete」 banner |
| OzExplore | `map` (drawn) | Simplified Australia outline. Square vector tiles fade in zoom level by zoom level, with deposit dots coloured by commodity |
| All my repositories | `repos` (drawn) | Repo cards (names from `src/projects.json`) dealt into a grid, one by one |
| This world | `minimap` (drawn) | Both islands' `land` polygons from world.json, with a live dot at the bike's real position |

**Assets**

- Format: `assets/boards/<repo>.webp`, 1024 px wide, at most 4096 px tall, quality about 70.
- Size: 250 KB or less each, 1.5 MB or less in total.
- Capture: `scripts/capture-boards.mjs`, which uses playwright-core and the system Chrome. It takes a 1280 px-wide page scaled to 1024, waits for the fonts, then applies blur boxes listed in `boards.json` before taking the shot.
- Generated images are committed, so the build does not need Chrome.

**Rendering**

- Each board keeps its static face as today. When a board turns on, it switches to a live face drawn from a 1024×600 canvas.
- Scroll and pan are drawn by sampling the image texture with a moving offset and repeat. Only the cards and the hint strip are canvas text.
- Drawn kinds redraw their canvas at 30 fps, and only while they are on.
- Images are fetched with `createImageBitmap` when the bike comes within 25 units of a pad, and cached.
- If an image fails to load, the board stays on its static face and nothing errors.

## Part 2: flight and the 8-hour transition

**Real sequence.** Research and sources are listed at the end. Times below are for the full flight; the short flight changes only the cruise.

| Phase | Real-world reference | In the ride |
|---|---|---|
| Board (added at Henry's request) | passengers up the stairs, stairs away | 3 s full, 1.5 s short: the bike rides to the foot of the stairs, climbs them a step at a time (nose up with the stairs), rolls in at the door and is gone; then the stairs go |
| Taxi and line-up | taxi to the runway end | 1.5 s along the runway to the line-up point |
| Take-off roll | thrust up, accelerate to rotation speed | 3 s, speeding up. The engine roar rises (sound arrives in Part 4) |
| Rotation | about 3°/s nose-up, to about 15° | Nose to 12° over 1.5 s (compressed); the main wheels leave as the pitch reaches about 8° |
| Gear up | after a positive climb rate | 1 s after lift-off the gear folds up (needs split gear, see below) |
| Climb and turn | climb, gentle banked turn | Climb at about 10° pitch, a bank of 15° or less, into the cloud layer. The camera zooms out as today |
| Cruise, 8 hours | | Time-lapse scene: about 15 s in full, 2.5 s in short |
| Descent and approach | lined up with the runway on a 3° glideslope; gear down, flaps out | Come out of the cloud already lined up, on a straight 3° path. The gear drops 2 s before touchdown |
| Flare | nose raised a little at very low height, so the sink slows | At about 0.6 units above the ground, pitch +3° and the sink rate eases to near zero |
| Touchdown | main wheels first, then the nose wheel | Mains touch with a small puff (reuse `puffs`); the nose lowers over 0.8 s |
| Rollout | spoilers, reverse thrust, brakes | Slow down over 2.5 s, then the turn and taxi to the gate as today |

- **Full and short:** the full flight is about 30 s and is used once ever (`localStorage['ride-flown']`). After that it is short, about 12 s.
- **Skip:** the Skip button and Esc land at once, as today.
- **Gear:** the plane's gear is baked into the `Airliner` mesh. In `src/blender/islands.py`, put the gear struts and wheels under a separate `Airliner gear` empty, then rebuild `assets/islands.glb`. Gear up means scaling and rotating that group into the belly. `world.json` does not change.

**Time-lapse scene**

- **Where it lives:** a small separate scene and camera, drawn over the world. It crossfades in about 0.6 s as the plane enters the cloud layer, and back out as the plane drops below it.
- **What is in it:**
  - A sky gradient shader whose sun height follows the clock.
  - A sun disc, and a moon disc.
  - About 400 stars that fade in by darkness.
  - A sea of cloud scrolling below.
  - The plane in profile, side-on, moving left to right.
- **Clock line:** 「台北 14:05 → 布里斯本 00:55」, counting the world clock forward 8 h 50 min (Taipei→Brisbane direct averages 8 h 40 min to 8 h 50 min). It is converted to Brisbane local time (UTC+10) on arrival, and back to Taipei time on the return.
- **Sky colours:** the sky passes through whatever the real interval holds. A 14:00 departure gets sunset and night; a 22:00 departure gets night and sunrise. This is consistent with the clock rather than staged.
- **Reduced motion:** no time-lapse. A toast says 「8 小時 50 分後 · 布里斯本 00:55」.

**World clock**

- Today `minutes` is Taipei time and is live by default.
- Proposed model: `offset` (minutes added to real time) plus `zone` (the island the bike is on).
- The flight adds 530 minutes to `offset`. The clock popover shows local time for the island the bike is on.
- 「Live」 resets `offset` to 0.
- `lighting()` reads local minutes for the current island.

## Part 3: seasons and weather

**Season**

- Taken from the month in the clock above, real date plus `offset`, in the island's own time zone.
- Taiwan: Mar–May spring, Jun–Aug summer, Sep–Nov autumn, Dec–Feb winter.
- Brisbane: the same months, but the season is shifted two places, so it is opposite to Taiwan's.
- The clock popover gets a season row: 自動 / 春 / 夏 / 秋 / 冬. Auto is the default; the setting is not stored.

**Sunrise and sunset by season**

- Shift the DAWN, DAY, GOLD and DUSK keys in `KEYS` by season.
- The base table is the equinox. Summer starts about 45 min earlier and ends about 45 min later; winter does the opposite.

**Weather director**

- One state at a time: `clear`, `cloudy`, `drizzle`, `rain`, `storm`, `mist`, `windy`.
- A new state is picked every 2–4 minutes from the season's weights. States blend over 20 s.
- The first state of a visit is weighted toward the season's character, so it reads quickly.

| Island · season | Weights | Extras |
|---|---|---|
| Taiwan spring | mist 30, drizzle 30, cloudy 25, clear 15 | White tung blossom (桐花) petals drifting |
| Taiwan summer | clear 45, storm 30 (only 13:00–18:00, else clear), cloudy 15, rain 10 | Bright, warm light; cicadas (Part 4) |
| Taiwan autumn | clear 55, cloudy 20, windy 25 | Red and orange leaves |
| Taiwan winter | drizzle 40 (northeast monsoon), cloudy 35, clear 15, mist 10 | Cool, grey-blue light, low cloud |
| Brisbane spring | clear 60, cloudy 25, storm 15 | Purple jacaranda petals |
| Brisbane summer | clear 45, storm 30 (afternoon), cloudy 15, rain 10 | Hot, hazy light |
| Brisbane autumn | clear 60, cloudy 30, rain 10 | none |
| Brisbane winter | clear 75, cloudy 20, mist 5 (mornings) | Crisp, deep-blue sky |

**Visuals**

- **Weather output:** each state outputs `cover`, `rain`, `wind`, `fog`, `flash` and `petals`, all from 0 to 1.
- **Light:** `lighting()` multiplies the sun intensity by `1-.7*cover`. It also pulls the background and the hemisphere colours toward a grey of the same brightness, by `cover`.
- **Rain:** one `LineSegments` instance of about 1,500 streaks in a box around the camera focus, slanted by `wind`. Drizzle uses a third of the streaks, shorter and fainter. Small splash rings on flat ground are optional, if they are cheap.
- **Storm:** rain, plus lightning flashes every 6–20 s. A flash lifts the hemisphere light and the background for 120 ms, with a short double flicker, and sends a thunder event to the sound.
- **Mist:** `scene.fog`, tuned to the orthographic camera's depth range.
- **Petals and leaves:** an instanced quad cloud of about 200, drifting with `wind`.
- **Wind:** `wind` drives the speed of the existing wind and water patch and grass sway in `src/fx.js`.
- **Moving particles** exist only while `motion` is on and reduced motion is off. Otherwise the tint and fog still apply.

**Seasonal trees** (added at Henry's request; research by a subagent, sources at the end)

- **Species.** Taiwan: 台灣欒樹 (already built), 木棉, 山櫻花, 鳳凰木, 油桐, 楓香; banyan and betel palm stay evergreen. Brisbane: jacaranda (already built), poinciana, frangipani, bottlebrush, golden wattle; gum and palms stay evergreen.
- **Months shown:**

| Tree | Change by month |
|---|---|
| 台灣欒樹 | yellow flowers Sep–Oct, red capsules Oct–Dec, green crown otherwise |
| 木棉 kapok | red flowers on bare branches Feb–Apr, leaves after |
| 山櫻花 Taiwan cherry | deep pink Jan–Mar, mostly before the leaves |
| 鳳凰木 flame tree | scarlet Jun–Jul |
| 油桐 tung | white "May snow" Apr–May, petals on the ground |
| 楓香 sweetgum | red and orange Nov–Dec, bare Jan–Feb |
| Jacaranda | yellowing and bare Aug–Sep, purple mid-Oct–Nov, green otherwise |
| Poinciana | red Dec–Jan (the same species as 鳳凰木: Jun–Jul in Taiwan, Dec–Jan in Brisbane, the two hemispheres at a glance) |
| Frangipani | mostly bare Jun–Aug, flowers Nov–Apr |
| Bottlebrush | red spikes Sep–Dec |
| Golden wattle | yellow Jul–Sep |

- **How:** built in `islands.py` with the existing `Geo` helpers (flat-shaded low poly, no textures, no alpha leaves). Each species gets its own materials: `<Species> leaf`, `<Species> bloom`, and `<Species> branch` (a few rods inside the crown that show when the leaves are off). At runtime a `SEASON` table maps material name and month to a colour and visibility. It is applied once when the month changes, not every frame.
- **Month:** from the world clock (real date plus `offset`) in the island's zone, the same month the weather uses; the season switch in the popover overrides it, and `?month=1..12` is there for checking.
- **Watch out:** "Jacaranda bloom" is a shared material with the street file. The island jacarandas get their own material name so the street trees do not change by accident. New leaf and bloom materials need entries in the `WIND` table.
- **Prior art checked:** ez-tree (MIT), proctree.js (BSD-3), Sapling (GPL, broken in current Blender), Quaternius packs (CC0, no seasons). None fit the flat low-poly look with cheap per-season switching, so the trees are modelled in-house.

**Clock popover readout**: 「台北 · 冬 · 毛毛雨 12:40」 / 「Brisbane · Summer · Storm 14:40」.

## Part 4: nature sound

- **Where it lives:** a new `src/nature-sound.js`. It shares the engine's `AudioContext`: expose `ctx` from `createEngineSound()`, or move context creation into a tiny shared helper.
- **When it plays:** it starts on the same first gesture. The existing mute ('ride-muted') silences everything.
- **Master level:** the nature master gain is about 0.3 of the engine's level.

**Layers**, each with a gain driven every frame (smoothed):

| Layer | Synthesis | Driven by |
|---|---|---|
| Wind | Pink noise → lowpass with a slow random sweep | Weather `wind`, plus height above sea level |
| Rain | White noise → bandpass, plus random clicks | Weather `rain` |
| Thunder | Low noise burst with a long decay, 0.5–3 s after a flash | Lightning events |
| Waves | Noise → lowpass, with a slow swell envelope (8–12 s) | Distance from the bike to the coast or beach |
| Cicadas | Amplitude-modulated buzz chorus | Summer, daytime, not raining |
| Birds | Short sine chirps and trills at random times | Morning (dawn to 10:00), not raining |
| Crickets | Steady high pulses | Warm nights |
| Jet | Filtered noise and a low rumble, with pitch following thrust | During the flight: spool-up on the roll, quiet in cruise, reverse thrust on rollout |

**Coast distance:** from a precomputed coarse grid built from the `land` polygons, at the same resolution `ground.js` uses, or cheaper.

---

## Review focus (where real users are likely to hit problems)

1. Stopping on a pad, then riding off before the image loads: no error, no stuck live face.
2. A popup blocker with Enter on a pad: falls back to the button exactly as today.
3. Skip pressed in each flight phase: the bike always ends at the far gate, and the clock and season are correct.
4. Reduced motion: no particles, no time-lapse, instant landing, still boards. Still mode: no particles only; flight and boards unchanged.
5. A tab hidden mid-flight or mid-storm: no burst of thunder or catch-up animation on return.

## Decisions after the builder check (Claude's calls, in line with "never wait long")

1. **Short flight is a separately timed sequence, about 12 s total**, shorter than today's 15.6 s. Every phase is compressed (taxi 0.5, roll 1.8, rotate 0.6, climb 1.5, time-lapse 2.5, approach 2.5, flare and touchdown 0.8, rollout 1.2, turn 0.6). The approach keeps the shape (lined up, straight, gear down, flare, mains first), but its slope is drawn steeper than 3° because time is compressed. The full flight uses the same shape with longer phases.
2. **The camera frames the live board.** When a board goes live, the focus eases (1.2 s, the existing focus damping) to a point between the bike and the board, and zoom eases so the board spans about 70% of the narrow screen side. Leaving the square eases back. No shake, no cut.
3. **Still mode only stops ambient motion and particles.** Reduced motion is the setting that lands at once, skips the time-lapse and shows still boards.
4. **Board text follows the language.** English uses `world.json` `blurb`. Chinese uses `projects.json` `case.zh.outcome` for the eight featured projects. For 「All my repositories」 and 「This world」, Claude writes one Chinese line each and flags it in the PR for Henry to check.
5. ~~Trees do not change with the seasons.~~ **Overridden by Henry:** trees change with the seasons, with species typical of each island. See "Seasonal trees" in Part 3.

## Left to the builder

- Exact easing curves, colours and particle counts, within the stated budgets.
- Where the stops sit on each scroll page.
- Whether splash rings make the cut.
- The coast-distance grid resolution.

## Research sources (flight)

- Airbus Safety First, takeoff rotation technique: the standard procedure is about 3°/s to the target pitch; a slower rotation lengthens the take-off run. https://flightsafety.airbus.com/2021/01/18/a-focus-on-the-takeoff-rotation/ and https://flightsafety.airbus.com/2020/03/05/what-about-rotation-technique/
- Boeing figures quoted at 2–3°/s: https://www.pprune.org/tech-log/print-348237-rotation-rate-jets.html
- Taipei → Brisbane direct ≈ 8 h 40 min to 8 h 50 min: https://www.flightconnections.com/flights-from-tpe-to-bne and https://www.airmilescalculator.com/flight-time/tpe-to-bne/
- The 3° glideslope, the flare and mains-first touchdown are standard airliner procedure (general knowledge, not from the searches above).

## Research sources (trees)

- 台灣欒樹: newtalk.tw/news/view/2019-10-18/312665, smiletaiwan.cw.com.tw/article/5564
- 木棉: tai2.ntu.edu.tw (Bombax ceiba)
- 山櫻花: english.taichung.gov.tw/797660/post, gardeningsolutions.ifas.ufl.edu (Taiwan cherry)
- 鳳凰木 / poinciana: future.url.tw/plant/view/414, calyx.com.au/poinciana.html
- 油桐: topics.amcham.com.tw (tung trees), travelking.com.tw (Hakka tung blossom)
- 楓香: digarb.hku.hk/species/liquidambar-formosana (Hong Kong timing; Taiwan unconfirmed)
- Jacaranda: visit.brisbane.qld.au (where to find the jacarandas), brisbane.qld.gov.au (Brisbane's trees)
- Frangipani: calyx.com.au/plumeria.html; bottlebrush: treesandshrubsonline.org (Callistemon viminalis); golden wattle: pmc.gov.au (floral emblem)
- Prior art: github.com/dgreenheck/ez-tree (MIT), github.com/supereggbert/proctree.js (BSD-3), Sapling Tree Gen (GPL-2.0+), quaternius.com (CC0)
