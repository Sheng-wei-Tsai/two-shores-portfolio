# Two Shores · Henry Tsai

An interactive software engineering portfolio connecting a Taiwan night market and Brisbane riverfront. Explore the street on a scooter, or read the 2D site (English and 繁體中文) for live products, case studies and engineering evidence.

![Two Shores street](assets/two-shores.jpg)

## Selected work

Each project has a case study on the site (`work/<id>.html`, and `zh/work/<id>.html` in Chinese).

| Project | Case study |
| --- | --- |
| Gradland | [work/gradland.html](work/gradland.html) |
| UNIT 2 Hostel | [work/ann-hostel-ayutthaya.html](work/ann-hostel-ayutthaya.html) |
| Haofada Motor Studio | [work/rebuild_motor_studio_ecommerce.html](work/rebuild_motor_studio_ecommerce.html) |
| Bank Rate Radar | [work/bank-rate-radar.html](work/bank-rate-radar.html) |
| LearnForge | [work/learnforge.html](work/learnforge.html) |
| OzExplore | [work/ozexplore.html](work/ozexplore.html) |
| Devfolio Advisor | [work/devfolio-advisor.html](work/devfolio-advisor.html) |
| NeoQuest | [work/neoquest.nvim.html](work/neoquest.nvim.html) |

Based in Brisbane, Australia. [Contact Henry](mailto:henrytsaiqut@gmail.com).

## The ride

Open [ride.html](ride.html) (or press Ride the 3D world on the home page). Henry and his scooter drop out of the sky into an empty dark space, and a ring on the floor fills while the world downloads. Start turns the camera to the ride's angle and sweeps the ring outward; the island appears inside it.

### Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Ride · brake / reverse | `W` `S` or `↑` `↓` | ↑ ↓ |
| Steer | `A` `D` or `←` `→` | ↶ ↷ |
| Boost | `Shift` | — |
| Visit a shop · board the plane · start a race | `E` | on-screen button |
| Orbit · tilt the camera | drag sideways · up/down | drag |
| Zoom | scroll or pinch | pinch |
| Map · guide | `M` · `H` or `?` | Map · Guide |
| Reset the street · quit a race or flight | `R` · `Esc` | Reset |

Add `?debug` to the ride URL to expose `window.ride` for scripted checks.

### The world

Two islands in one sea, 台灣 and 澳洲. You ride freely round each, anywhere on land down to the beaches.

- **台灣** has Taiwan's shape. Its north is at the fishing harbour (like 基隆), its south tip (恆春) lies beyond the paddies, and 中央山脈 runs down its east side; the guide's map turns so north is up. It has a 1990s block of arcaded apartments on 德行東路, a market, rice paddies, a neighbourhood temple and night market, the harbour and lighthouse, and a 1990s airport (runway and apron only, so nothing blocks the view). Shop names are fictional.
- **環台公路**, about 470 m, follows the coast all the way round, with cliffs above the east-coast stretch: a double yellow line, red-and-white kerbs on the bends, 慢 painted before the sharpest bends, orange convex mirrors on those corners, a chequered 起點 line on the west coast and 台灣欒樹 in autumn yellow and pink.
- **澳洲** has the Brisbane street, the river crossing, a single row of glass CBD towers, a big wheel, Queenslanders, a lagoon, a swimming beach and a modern airport.
- **Flying:** ride to the stairs of the parked airliner and press `E` (or tap ✈) to fly to the other island; Skip or `Esc` lands at once.
- **Projects:** project squares stand in a plaza on each island. Stop in one and it fills, then opens the project on GitHub in a new tab (`E` or the on-screen button does it at once, and is the fallback if a popup blocker stops the new tab).
- **Strays:** street cats and 土狗 wander, sit and wash, scatter if you rev beside them, and dogs trot over when you stop. The bike always brakes for them by itself, so none ever gets hit.
- **Hills:** climbing slows the bike, letting go rolls it back down, and only the steepest cliffs stop it (a toast says so).
- **Props:** stools, tyres, cones, wheelie bins, the parked bikes and the big HENRY TSAI letters are physical and can be knocked over; `R` resets the street.
- **Time and weather:** the light follows the time in Taipei round the full day, and street lamps are on from 18:00 to 06:00. Click the Taipei clock at the top right to drag in another hour and press Live to go back. Leaves, rice and grass sway, water ripples, surf runs along the beaches, boats rock and the lighthouse sweeps after dark (switch Motion off in Options, or use reduced motion).

### The rider

Henry rides a 打檔車 like the real thing. His arms and legs are jointed and solved with IK: he pulls the clutch and toes the gear lever at each of five shifts (the engine note drops with every change), squeezes the front brake and presses the rear pedal when you brake (the fork dives, the tail lamp lights, and hard stops squeal and leave rubber on the road), leans into corners, puts his left foot down when he stops, and walks the bike backwards with both feet, since a 打檔車 has no reverse gear. The engine sound is synthesised in the browser and can be muted.

### The camera

Nothing is cut away to show the rider. At load the world is rendered straight down into a height map, and each frame the camera looks more steeply down whenever a roof, wall, tree or hill stands between it and him. In the few spots no angle can see into, he shows as a warm outline through whatever covers him.

### 環台賽車 (race)

1. Stop on the chequered square beside the start street. It fills, then asks 「要開始環台賽車嗎？」.
2. 開始 (`E`) puts the bike on the 起點 line and counts down 3-2-1; 不要 (`Esc`) closes the question.
3. Ride one lap. A timer shows seconds to two decimals. The camera swings round to the sea side and follows the rider side-on and low, so the mountains stay behind him.
4. Progress only counts along the road, so a shortcut does not pay. Straying about 28 m from the road, `Esc`, Reset or boarding the plane ends the race.
5. Each finished lap goes to the leaderboard API, which tags it with the rider's country. The 排行榜 board beside the start line shows the world top 5 with flags and the best time from the visitor's country. If the API cannot be reached, the board falls back to the five best times kept in this browser (localStorage).

## Preview

Run `npm start` with Python 3 installed and open http://127.0.0.1:4173. The committed site runs without a build. The 2D pages read fully without JavaScript; with it, the home page adds a 3D hero (`assets/hero.js`): the same drop into the dark void as the ride's opening, then a slow turn on a glowing outline of Taiwan (`src/taiwan-ring.js`) that you can drag. Without WebGL, or before it loads, `assets/hero.jpg` shows instead.

## Leaderboard API

`server/` is a small Go service (standard library only) that stores race times:

| Route | What |
| --- | --- |
| `GET /api/leaderboard` | World top 5, plus the best time from the caller's country |
| `POST /api/times` `{"t": seconds}` | Saves a lap and returns the board with its world and country rank |

- The country comes from Vercel's `X-Vercel-IP-Country` header. Apart from a 60 s rate-limit counter keyed by IP, nothing else about the rider is stored.
- Laps under 40 s or over 30 min are refused, and each IP may post 5 times a minute.
- Times live in Upstash Redis sorted sets (`race:times`, `race:cc:<CC>`), capped at 200 each.
- CORS allows https://byhenrytsai.com, `www` and the local preview.

Run it locally without Redis (in-memory store) and point the ride at it:

```bash
cd server && DEV_COUNTRY=TW PORT=3007 go run .
```

Then open http://127.0.0.1:4173/ride.html?api=http://127.0.0.1:3007. Tests: `cd server && go test ./...`.

## Edit and build

- **Projects:** update `src/projects.json`. Entries with `featured` (1–8, the order on the home page) get a card and a case study from `case.en` and `case.zh`; `image` names a screenshot in `assets/work/`. Street stops (`stop`, `x`) are used by the ride. Site copy in both languages lives in `src/site.json`.
- **World layout:** `src/world.json` holds both islands: the Taiwan outline (`land`), the central range (`spine`), areas kept flat (`flat`), the ring road (`track`), buildings, roads, the airports and the project squares (`pads`). The Blender scripts and the ride both read it.
- **Build:** run `npm ci` once, then `npm run build`. `src/build-index.py` writes `index.html`, `zh/index.html` and every `work/` and `zh/work/` page, and esbuild bundles `src/ride.js`, `src/site.js` and `src/hero.js` into `assets/`. `src/void.js` (the dark floor and the drop) is shared by the ride's opening and the hero. Commit the generated files alongside their sources.

### 3D assets

Each model is built by a Blender script run from the repository root, and exported as a self-hosted GLB:

| Script | Output | What |
| --- | --- | --- |
| `blender -b --python src/blender/rider.py` | `assets/rider-henry.glb` | Henry's rider |
| `blender -b --python src/blender/bike.py` | `assets/bike.glb` | The Wolf125 on its own, so the opening can drop it before the world loads |
| `blender -b --python src/blender/dexing.py` | `assets/dexing-east-road.glb` | The 德行東路 block; signs and tiles painted by `src/blender/dexing_textures.py` (system `python3` with Pillow and macOS Traditional Chinese fonts) |
| `blender -b --python src/blender/islands.py` | `assets/islands.glb` | Both islands, the central range, the ring road, airports, the airliner and the 坤鴻機車 lettering |

The scripts share `src/blender/kit.py`. `assets/two-shores.glb` holds the original street (its copy of the bike is removed at load). `python3 src/logo.py` draws `assets/logo.svg`, the Taiwan-with-an-H mark used as the logo and favicon.

### Source map

| File | Role |
| --- | --- |
| `src/ride.js` | Ride entry point: loading, bike physics, camera, input, flight, guide wiring |
| `src/rider-rig.js` | Henry's IK rig and gear, brake and foot-down animation |
| `src/ground.js` | Terrain height and where the bike may ride (mirrors `mountain_h` in `islands.py`) |
| `src/skyline.js` | Height map and the camera's clear-view angle |
| `src/race.js` | Race pad, countdown, lap timing, chase-camera bearing and leaderboard board |
| `src/strays.js` | Cats and dogs |
| `src/pads.js` | Project squares |
| `src/props.js` | Knockable street props (cannon-es) |
| `src/fx.js` | Wind, water, grass and surf shaders |
| `src/intro3d.js` | Opening void: the drop, the loading ring and the reveal sweep (clips every world material to a growing circle) |
| `src/guide.js` | Opening overlay (logo, name, Start), guide and map |
| `src/lang.js` | English / 繁體中文 switch: `t(en, zh)` for strings built in code; `data-l` pairs in `ride.html` |
| `src/engine-sound.js` | Synthesised engine sound |
| `server/` | Go leaderboard API (`api.go` routes, `store.go` Redis and in-memory stores) |

## Hosting

GitHub Pages serves the `main` branch at https://byhenrytsai.com (`CNAME`). DNS is at Porkbun: the apex has GitHub Pages' four A and AAAA records, and `www` is a CNAME to `sheng-wei-tsai.github.io`.

The leaderboard API runs on Vercel as the `two-shores-leaderboard` project (root directory `server`, Go preset) at https://api.byhenrytsai.com, a Porkbun CNAME to Vercel. Its Upstash Redis database (free plan) is connected through the Vercel Marketplace, which sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Production refuses to start without them. Pushes to `main` redeploy it; to deploy by hand, run `vercel deploy --prod` from the repository root.

Three.js licensing is in `assets/THREE-LICENSE.txt`.

### Public project screenshots

The [showcase workflow](.github/workflows/showcase.yml) runs on Monday and Thursday
at 00:37 UTC, or manually via Actions on main. It uses a fresh signed-out Chrome
context per project. Only the reviewed sites in `scripts/showcase-policy.mjs`
with a matching public URL in both JSON lists are eligible. Never add authenticated
pages, personal photos, private dashboards or examples with real customer data.
The business card example, Coffee Encyclopedia, NeoQuest and OzExplore remain curated.

Run `DRY_RUN=1 npm run boards` to check without writing, or
`npm run boards -- gradland` to refresh one cover and its scrolling 3D board.
The same cover is used in the gallery, service examples and case studies.
Minor pixel noise is ignored. A failed capture keeps that project's images and
marks the run failed. Other passing updates can still publish after tests.
Review the job summary for filenames. Disable the workflow and revert its image
commit to roll back an incorrect capture.

### New projects

The Monday/Thursday workflow re-lists public owner projects created from
2026-12-19 UTC. Empty repositories, forks, archived or disabled projects,
duplicates and projects tagged `portfolio-hide` are excluded. The next scan
removes automatically listed entries that are no longer eligible. Previous
public Git history cannot be recalled. The curated collection remains manual.
The latest list uses a public name, creation date, language and short description.
A live URL never enrolls an unknown site into the screenshot job.

Run `python3 scripts/discover.py` with gh signed in, then `npm run build`.
Use `python3 -m unittest discover -s _catalog` for the catalog regression tests.
The separate Mac job runs `_catalog/private_preview.py` outside the website.
Its HTML index and inventory are private. Never publish that folder.
The SVGs are templates based on metadata, not product screenshots.

The Mac LaunchAgent passes `--publish` to its local copy of the preview script.
Only changes in the set of recognized workflow categories trigger a GitHub
workflow dispatch. The payload contains sorted fixed category numbers only.
The public build renders illustrative SVGs from a fixed bilingual vocabulary.
Matching projects share a diagram. Unknown projects stay local. A Mac with
a signed-in gh session is needed for this scan, not for public discovery.

Six reviewed anonymous concepts use synthetic examples. Their fixed artwork is in
`assets/work/concepts`. Codes 10 through 15 are selected using a private
`curated.json` file beside the local preview inventory. Keep this map on the Mac.
A reviewed project that is archived, deleted or no longer private drops out
of the anonymous section on the next successful Mac scan. Never add repository
names, credentials, external assets or live data to these templates.
