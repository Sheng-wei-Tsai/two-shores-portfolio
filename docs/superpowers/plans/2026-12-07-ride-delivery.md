# Part 6: 外送挑戰, the delivery challenge — implementation plan

**Spec:** `docs/superpowers/specs/2026-12-06-ride-wildlife-npcs-design.md`, section "Part 6".
**Branch:** `ai/claude/ride-delivery`, stacked on `ai/claude/ride-brisbane` (#16).

## Decisions (my calls, within the spec)

- **The hub** replaces the rice paddies: a paved yard `[-6, 18, 6.1, 26]`, open to the road along its
  north side. The paddies leave `blocks` (so the bike can ride in) and become `hub` and `paved` in
  `world.json`; `islands.py` paves it, drops the paddies and keeps the brick shed.
- Built in `src/delivery.js` (three.js boxes and canvas signs, like the race):
  - four kiosks along the north edge, fronts facing the camera, with made-up names:
    阿嬤滷肉飯, 海風水煎包, 島嶼珍奶, 夜貓鹽酥雞; a striped canopy over their counters;
  - four delivery scooters with thermal boxes in the site's orange and teal, parked along the south edge;
  - the dispatch board (world top five with flags) and the start square 「🛵 接單嗎？ Take orders?」.
- **Spots** (`src/delivery-mix.js`, each where the bike stops, checked with `free()` in the browser):
  - pick-ups: 晨光早餐 and 老街泡沫紅茶 on the main street, two night-market stalls (廟口鹽酥雞,
    阿伯蚵仔煎), and two hub kiosks;
  - drop-offs: 媽祖廟, 燈塔, 漁港, 作品廣場, 機場航廈, 坤鴻機車, 透天厝, 農舍.
- **Pay** per order: NT$30 + NT$5 per 10 m (straight line, pick-up to drop-off); tip up to NT$40 by
  time against an estimate (`(to pick-up + to drop-off) / 5 m/s + 10 s`); 「湯灑了」 −NT$20 per hard knock
  while carrying (a prop hit at ≥ 2.5 m/s, or a wall at ≥ 2.5 m/s). An order never pays below 0.
- Orders: pick-up and drop-off at least 30 m apart; never the same pick-up twice in a row, never the
  same pair twice in a row.
- Stop to collect or deliver: within 2.2 m, slow, for 1 s (a ring fills).
- Marker: a light column (orange pick-up, green drop-off) and an arrow at the screen edge when it is
  off screen. A box sits on the bike's rack while carrying. The pay pops up over the bike.
- Shift: 3:00. Esc, the plane, the map or Brisbane end it. A race and a shift never run together.
- **Ceiling:** `MAX_SHIFT = 3000`. A perfect shift at top speed with the shortest allowed orders earns
  less (test). The server rejects totals above it.
- **Server:** `POST /api/scores {game:"delivery", score}`, `GET /api/leaderboard?game=delivery`.
  Higher first. Redis keys `delivery:scores` and `delivery:cc:<CC>` (scores stored negated so the
  sorted-set order is the same as the race's). Entries are `{score, cc}`. The race's endpoints and
  keys are unchanged. The 60 s rate limit is shared.

## Tasks

- [x] 1. Server: game key, bounds, tests (`cd server && go test ./...`).
- [x] 2. `delivery-mix.js` and `tests/delivery.test.mjs`: pay, tip, spill, ceiling, order picking,
  spots on land and on a drivable surface.
- [x] 3. `world.json` and `islands.py`: the hub; rebuild `islands.glb`.
- [x] 4. `delivery.js` and wiring in `ride.js`: hub, square, board, orders, markers, HUD, summary,
  leaderboard; race and shift exclusive.
- [x] 5. Browser: full shift, spill, leaderboard against `DEV_COUNTRY=TW go run .`, offline fallback,
  race and map regression, no console errors. Draft PR against `ai/claude/ride-brisbane`.
