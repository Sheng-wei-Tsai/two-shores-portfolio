# Ride: birds, the garbage truck, Brisbane's street life and a delivery game (Parts 5B–6)

Part 5A (start beside HENRY TSAI, aligned lane lines, lower trees) is PR #13. This spec covers the rest of
Henry's request of 2026-12-06: 「台灣特有的鳥類、澳洲特有的鳥類……具有像真性的動物……讓它自然活躍起來」,
「台灣獨有的黃色垃圾車為 NPC，不會被干擾到」, and 「澳洲需要加些什麼」.

## Why

The islands look right but feel empty: apart from the strays, nothing moves unless the rider moves it. Each
island should feel like the place itself. A Taiwanese visitor should recognise a 台灣藍鵲 or hear 垃圾車 music
round the corner. An Australian visitor should see a bin chicken in a wheelie bin, a magpie swooping the
rider in spring, or flying foxes crossing a Brisbane sunset.

## Decisions Henry made (2026-12-06)

- **Birds look:** low-poly but recognisable. They match the world's faceted style and use true proportions,
  plumage colours and markings, so the species reads at a glance. They must still run well on a phone.
- **Garbage truck:** solid, but the rider can't push it. The bike stops against it and the truck never
  moves off its line. If the bike blocks its lane, the truck stops, sounds its horn, and goes on once the
  lane is clear.
- **Australia, all four:** a river ferry, magpie swooping in spring, bin day with flying foxes at dusk, and
  an ice-cream van.
- **Order:** 5A first, then birds (5B), then the truck (5C), then Australia (5D), then the delivery game
  (Part 6). Each part is its own stacked PR.
- **Paddies → delivery game** (later the same day): the rice-paddy block by the start reads as a big
  green blank from the camera. It becomes the hub of a delivery challenge with a world leaderboard
  (score and country code, like the race).

## Goals

- Twelve species, each recognisable from the ride camera, each with its own habits and its own call.
- The animals behave naturally:
  - they walk, peck, hop, perch, preen, take off, fly in flocks and land;
  - they react to the rider: ground birds walk or run off, perched birds flush when the bike revs close;
  - they follow the hour, season and weather the world already has (Part 3).
- The NPC vehicles keep their own route and timetable. The rider can meet them, block them or follow them,
  but never knock them over or push them off course.
- Every sound is synthesised on the shared AudioContext from Part 4. No audio files.

## Non-goals and anti-goals

- No real brands, logos or names:
  - The ferry is not called CityCat (a TransLink name).
  - The van has an invented name.
  - The truck carries no city's emblem.
- Nothing harms an animal:
  - the bike never hits a bird (birds always get out of the way first, as the strays do);
  - the magpie's swoop is a near miss.
- No audio files. No new dependencies.
- No new draw-call explosion: target +30 draw calls for 5B and +12 for 5C/5D together, on screen at once.
- Nothing that makes the visitor wait. Every animal and vehicle is visible within a minute on its island,
  at any real-world time (see "Timetables").

## 5B: Birds

### Species

**Taiwan** (endemic unless noted):

| Species | Look | Where | Habits |
|---|---|---|---|
| 台灣藍鵲 Taiwan blue magpie | Blue body, black hood, red bill and legs, very long white-tipped tail | Trees on the hills and by the ring road | Flocks of 3–6 that follow a leader from tree to tree, the long tail trailing. Harsh "kak-kak". |
| 五色鳥 Taiwan barbet | Green, with a blue, yellow, red and black head | Alone on a high branch in town and park trees | Sits still for long stretches. Hollow "kok-kok-kok". |
| 帝雉 Mikado pheasant | Male deep blue-black with white wing bars, red face, long barred tail | Mountain slopes (`mountain_h` > 2) | Walks and pecks, runs uphill rather than flies. Mostly at dawn and dusk, and in mist. |
| 烏頭翁 Styan's bulbul | Olive-green body, black crown, white cheek, red-orange spot by the bill | Bushes (the new 5A shrubs), lamps, wires | Pairs or threes. Bright chattering song. |
| 小白鷺 Little egret (common, not endemic) | All white, black bill and legs, yellow feet | The harbour shallows and the beach (the paddies become the delivery hub, Part 6) | Wades and stabs at the water. Slow, deep wingbeats. |

**Brisbane**:

| Species | Look | Where | Habits |
|---|---|---|---|
| Australian white ibis ("bin chicken") | White body, bare black head and long down-curved bill | Bins (5D), the beach, the lagoon lawn | Groups of 2–5. Walks, probes the ground, raids bins. |
| Sulphur-crested cockatoo | White, yellow crest | Big trees and lawns | Pairs and groups. Crest flicks up. Raucous screech. |
| Rainbow lorikeet | Blue head, green back, orange chest | Trees, flowering bottlebrush and grevillea | Fast, noisy flocks, biggest at dusk. |
| Laughing kookaburra | Brown and cream, dark eye stripe, big bill | Lamp posts and dead branches | Sits still, drops on prey. Laughs at dawn and dusk. |
| Australian magpie | Black and white | Lawns | Walks and probes, warbles. Swoops in spring (5D). |

### Scale

Real sizes would make the small birds three pixels wide from the ride camera:

- Birds under 30 cm are drawn at 2× life size (barbet, bulbul, lorikeet).
- Mid-size birds are drawn at 1.5× (blue magpie, kookaburra, magpie, cockatoo).
- Large birds are drawn at 1.2× (pheasant, egret, ibis).

My call: readable without looking like toys. Easy to tune in one table.

### Model

- Built in JS like `src/strays.js`: low-poly vertex-coloured primitives merged per part. No textures, no GLB.
- Parts:
  - body with head, bill and legs;
  - left and right wing, each on a pivot;
  - tail on a pivot;
  - legs as two simple sticks.
- Markings are separate coloured facets, for example the blue magpie's white tail tips and the barbet's
  face patches.
- One `InstancedMesh` per species per part. Poses are written into the instance matrices each frame.
- Budget:
  - 3–4 draw calls per species, only for the island in view;
  - about 40 birds per island, at most 25 animated in full near the camera;
  - birds far away only glide or stand.

### Behaviour

Each bird has a state:

| State | What it does |
|---|---|
| perch | Idle head turns, preen, call |
| ground | Walk, peck or probe, hop |
| takeoff | Short rising arc with fast flaps |
| fly | Flap and glide toward a target. A flock follows its leader with a little spacing and jitter. |
| land | Flare, wings out, settle |

Places come from the world:

- **Perches:** tree crown tops. `islands.py` exports them as `perches` in the root extras, next to the
  lamps. Lamp tops (`lamps`) are perches too.
- **Ground spots:** grass, beach, paddy, mountain. Taken from `world.json` and the ground height, like the
  strays.

Reacting to the rider:

- **Ground birds:**
  - bike within 6 m and moving: walk away;
  - within 3 m, or the throttle open: flush to a perch more than 15 m away.
- **Pheasants** run uphill instead of flying.
- **Perched birds** flush when the bike passes within 4 m at speed.
- A flushed flock settles again 20–40 s later.

Time and weather:

- **Night (after dusk):** birds roost, hidden, in trees. The kookaburra keeps its post.
- **Hours of activity:**
  - most species: 05:30–19:00;
  - pheasant: dawn, dusk and mist;
  - lorikeets: their big flocks from 16:30 to dusk.
- **Rain:** few birds on the ground; most perch. Storms send all of them under cover.
- Hours are island-local, from the shared clock (Part 3).

### Calls

- The Part 4 generic chirp layer becomes species calls.
- When a bird within about 25 m calls, its synthesised call plays panned by its screen side and quietened
  by distance.
- Calls follow the bird's own habits, for example the kookaburra laughing at dawn and dusk.
- The total stays inside the nature bus level from Part 4.

### Tests (`tests/birds.test.mjs`, pure logic in `src/bird-mix.js`)

- Activity windows per species, by hour, season and rain.
- The flush rule (distance, speed).
- The flock follows its leader without overlap.
- Perches from the extras.
- Every species is defined for exactly one island.

## 5C: Taiwan's yellow garbage truck (垃圾車)

- **Model:** built in JS (or `islands.py`, whichever is lighter in draw calls; my call at plan time). A
  yellow compactor truck with a cab, a rear hopper and a step, an amber beacon and a speaker on the roof.
  The text 「垃圾車」 is on the side. There is no city emblem.
- **Route:** a loop on Taipei's roads, using the ring road and the street. Three stops, about 20 s each.
- **Music** (both pieces are public domain):
  - Beethoven's *Für Elise* plays as it drives and at its stops, on a chime-like voice.
  - Bądarzewska's *少女的祈禱* is optional, if I can transcribe it accurately.
  - The volume falls with distance.
- **People at stops:** 2–3 simple low-poly residents carrying bags walk out, throw them in the hopper and
  go home. They are in the strays' style and are optional if the budget is tight.
- **Physics:** a kinematic body in the props world, so the bike stops against it and props are shoved.
  - If the bike is within 4 m ahead in its lane, the truck brakes to a stop and honks once.
  - It sets off again once the lane has been clear for 1 s.
  - The rider can't push it, turn it or block it for good: after 20 s blocked, it honks again and waits.
- **Debug:** `ride.truck` (position, state, stop).

## 5D: Brisbane

### River ferry

- A low white-and-blue catamaran named *Jacaranda* (an invented ferry name, no operator branding) on the
  river channel. It shuttles between two pontoons, about 60 s per crossing with 10 s at each
  pontoon.
- It leaves a foam wake (a shader strip like the boats') and bobs on the water.
- It sits on the water, so it needs no collision with the bike.

### Magpie swooping (Brisbane spring: August to October)

- Two "nest trees" by the roads. When the bike rides within 15 m, the nearest magpie dives at the rider
  from behind: a near miss above the head, with a bill-clack and wing-whoosh sound. It repeats every 2–3 s
  until the bike is 30 m away.
- A one-line caption appears the first time: 「春天的澳洲喜鵲在護巢！」 / "Spring magpie defending its nest!"
- In other months, the magpies just forage on the lawns.

### Bin day and flying foxes

- **Bins:**
  - A row of wheelie bins on the kerb of the residential street: dark green bodies, red lids for rubbish,
    yellow lids for recycling.
  - They are physics props: the bike knocks them over, and they stand back up on reset.
  - Ibises visit the bins and tip a lid.
  - The bins are out every day (my call: a real once-a-week bin day would hide them six days in seven).
- **Flying foxes:**
  - At dusk (Brisbane 17:30–19:30, shifted with the season's sun hours), a stream of 30–60 dark, slowly
    flapping silhouettes crosses the sky from the river toward the west.
  - One instanced mesh.

### Ice-cream van

- A pastel soft-serve van with an invented name and a cone on the roof.
- It plays *Greensleeves* (traditional, public domain) on approach, Australia's ice-cream-van tune.
- It drives Brisbane's roads with two stops, solid like the truck and with the same block-and-honk rule
  (a chime instead of a horn).

## Timetables

Visitors arrive at any real-world hour, so a strictly real timetable would hide most of this most of the
time. My call:

- The truck and the ice-cream van run 06:00–22:00 island time, and park at a depot overnight.
- The ferry runs 06:00–23:00.
- The flying foxes, the lorikeet flocks and the magpie swooping keep their true hours and seasons, since
  those are what make them real. `?month=` and the clock popover reach them at once.

## Performance and safety

- Everything animated is updated only for the island in view, with distant birds simplified.
- Reduced motion:
  - birds stand or perch without flying past the camera;
  - the flying foxes and swooping are off;
  - the vehicles still drive, slowly.
- Still mode is unchanged: the frame loop runs, only rendering slows.
- Phones keep 30 fps at the low quality setting (checked in the browser at 375×812).
- Hidden tab: the scheduled sounds stop with the context (Part 4). No burst of calls or music on return.

## What's left to the builder

- Exact geometry of each bird, within the look column above.
- Route coordinates and stop positions, from `world.json` roads.
- Whether the truck model is built in JS or in Blender.
- The exact melody voicing, as long as it is recognisable.

## Part 6: 外送挑戰, the delivery challenge

Henry: 「我不知道這一大塊是什麼……用什麼小遊戲來增加遊戲體驗讓人會更想要待在這個網站，也可以用排行的方式來記錄資料」.
He chose the delivery challenge and a world leaderboard with flags.

### The hub (replaces the rice paddies, Taiwan `blocks[1]`, x −6…18, z 11…26)

- A paved yard, open to the road, so the bike rides in.
- A row of small food kiosks with invented names, a canopy, and four parked delivery scooters with
  thermal boxes. The colours are this site's own: no pink panda, no green "Eats".
- A dispatch board shows the world top five, like the race board.
- A start square, like the race's: 「🛵 接單嗎？ Take orders?」.
- The brick shed stays.
- The egret moves to the harbour (5B).

### Play

- Stopping on the square asks 「開始外送？ Start a 3-minute shift?」. Yes starts a 3:00 clock.
- Each order:
  1. **Pick-up:** a shop or stall somewhere on Taiwan (the street shops, the night market, the kiosks)
     is marked by a light column and an edge-of-screen arrow. Stop there 1 s to collect, and a box
     appears on the bike.
  2. **Drop-off:** an address (a 透天厝 door, the temple, the harbour office, the lighthouse, the
     project plaza…) is marked the same way. Stop there to deliver.
- **Pay per order:** NT$ base by distance, a speed tip by time against an estimate, minus 「湯灑了」
  (soup spilt) for every hard knock (props, letters, scooters, walls). The amount pops up over the bike.
- Orders come one at a time, and the next is dispatched as the last is delivered.
- At 0:00 the shift ends with a summary: orders, NT$, tips, spills. The total goes on the leaderboard.
- Esc or flying away abandons the shift.
- A race and a shift can't run at once.

### Leaderboard

- The same Go API as the race (`server/`), keyed by game:
  - `POST /api/scores {game:"delivery", score}`
  - `GET /api/leaderboard?game=delivery`
- Higher is better.
- It stores the score and the country code only, with the same 60 s IP rate-limit key and no names.
- The server rejects impossible totals, above what a perfect 3-minute shift could earn.
- The race keeps its endpoints unchanged.
- Offline, the best five stay in the browser, as the race does.

### Tests

- Pure order logic in `src/delivery-mix.js`:
  - pay by distance and time;
  - spill penalty;
  - no repeat pick-up and drop-off pair in a row;
  - every address is reachable on land.
- Go tests for the new game key, the bounds and the rate limit.
