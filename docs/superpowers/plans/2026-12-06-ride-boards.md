# Ride live project boards: implementation plan (Part 1 of 4)

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** stopping in a project square plays an animated board (scrolling screenshots or a drawn animation); GitHub opens only when the rider asks.

**Architecture:** `src/boards.json` holds per-pad board config. `src/board-player.js` draws one live board into a 1024×600 canvas per frame (intro card → screens → outro card, plus a hint strip). `src/pads.js` swaps a board's face to the live canvas while active and back to the static face when the bike leaves. `src/ride.js` drops the auto-open and adds Enter and click-on-board.

**Tech stack:** three.js 0.184, Canvas 2D, playwright-core (dev only, for the screenshot capture), esbuild.

**Spec:** `docs/superpowers/specs/2026-12-06-ride-seasons-flight-design.md` (Part 1)

## Global constraints

- No new runtime dependencies; `playwright-core` is a devDependency used only by `scripts/capture-boards.mjs`.
- `assets/boards/*.webp`: 1024 px wide, ≤4096 px tall, ≤250 KB each, ≤1.5 MB total; fetched only when the bike is within 25 units of the pad.
- Haofada capture: blur the phone number and third-party logos (Snap-on, Würth, LINE).
- UI text bilingual via `tr()`; board hint 「Enter／點看板 → GitHub ↗」 / "Enter / tap board → GitHub ↗"; floor 「停車看介紹」 / "STOP TO PREVIEW".
- Never auto-open a tab. Open only on Enter, E, `#visit` button, or a click/tap on the board.
- Reduced motion: no scrolling; show the stops as stills that change every 3 s.
- Set `dirty` only while a board is animating.

## Review focus

1. Leaving the square before the image arrives: board returns to its static face, no error, no stuck canvas.
2. Popup blocker: Enter or click falls back to the toast + button, as `openPad()` does today.
3. Image 404 or decode failure: static face stays, no console error.
4. Two pads close together (Taiwan pads are 4.6 apart): only the pad under the bike plays; the other returns to static.
5. Language switch while a board plays: hint strip and cards redraw in the new language.

---

### Task 1: Board screenshots and config

**Files:**
- Create: `scripts/capture-boards.mjs`, `src/boards.json`, `assets/boards/<repo>.webp` (six)
- Modify: `package.json` (devDependency `playwright-core`, script `"boards": "node scripts/capture-boards.mjs"`)

**Interfaces — produces `src/boards.json`:**
```json
{ "<repo>": { "kind": "scroll"|"terminal"|"map"|"repos"|"minimap",
              "image": "boards/<repo>.webp",     // scroll only
              "stops": [0, 0.35, 0.7],             // scroll: fractions of image height to pause at
              "url": "https://…", "blur": ["css selector", …] } }  // capture-only fields
```
Scroll pads and URLs: gradland `https://gradland.au/`, ann-hostel-ayutthaya `https://annhostelinayutthaya.vercel.app/en`, rebuild_motor_studio_ecommerce `https://motor-studio-ecommerce.vercel.app/`, bank-rate-radar `https://pcvaw5j25zdp2wkfwloe6i66tq0xdivl.lambda-url.ap-southeast-2.on.aws/`, learnforge `https://learnforge-alpha.vercel.app/?lang=en`, devfolio-advisor `https://devfolio-advisor.vercel.app/demo`. Drawn: neoquest.nvim `terminal`, ozexplore `map`, Sheng-wei-Tsai `repos`, two-shores-portfolio `minimap`.

- [ ] Write the capture script: viewport 1280×800, `reducedMotion:'reduce'`, decline cookie banners, scroll to the bottom and back to trigger lazy images, apply `filter:blur(10px)` to each `blur` selector, full-page shot clipped to 4096×(1280/1024) CSS px, resize to 1024 wide and encode WebP q70 (use Chrome itself: draw into a canvas in a blank page and `toDataURL('image/webp',.7)`, so no image library is needed).
- [ ] Run: `npm run boards`. Expected: six `ok` lines; `ls -l assets/boards` all ≤250 KB, total ≤1.5 MB.
- [ ] Look at each image; check the Haofada one shows no phone number or brand logo. Pick `stops` by eye.
- [ ] Commit: `Boards: full-page screenshots and board config`.

### Task 2: Board player

**Files:** Create `src/board-player.js`.

**Interfaces — produces:**
- `createBoardPlayer(pad, cfg, {still, lang:()=>string, tr, bike:()=>{x,z}, world, projects})` → `{canvas, texture, play(), stop(), step(dt) → boolean (true if redrawn), setImage(ImageBitmap)}`.
- Timeline (seconds, loops): 0–1.2 intro card (title slides in from left, blurb types out); 1.2–9.2 screens; 9.2–11.2 outro (stack, then 「GitHub ↗」 / "GitHub ↗"); hint strip along the bottom 70 px all the time.
- `scroll`: draw the image region `[0, y, 1024, 530]` where `y` eases between `stops` (2.2 s move, pause for the rest); before the image arrives draw the static face colours with a pulsing "loading" bar. `still` → jump between stops every 3 s.
- `terminal`: dark terminal, mission text 「Mission 3: delete the word under the cursor」, typed keystrokes `dw`, then 「✓ Mission complete」 in green.
- `map`: simplified Australia outline (polygon of ~20 points, hand-written in the file), 4×4 then 8×8 then 16×16 tiles fading in, deposit dots in three colours.
- `repos`: titles from `src/projects.json` (`title`) dealt into a 3×3 grid of cards, one every 0.4 s.
- `minimap`: both islands' `land` polygons from `world.json` scaled to fit, a dot at `bike()` position, pad squares as small coloured marks.
- Card text by language: English `pad.blurb`; Chinese `cfg.zh` (from `projects.json` `case.zh.outcome`, copied into `boards.json` as `zh`; Claude writes `zh` for Sheng-wei-Tsai and two-shores-portfolio).
- Redraw at most every 1/30 s; set `texture.needsUpdate=true` when redrawn.

- [ ] Implement; keep each kind a small function `draw<Kind>(g, t, …)`.
- [ ] Commit: `Boards: canvas player for scrolling screenshots and drawn animations`.

### Task 3: Pads use the player

**Files:** Modify `src/pads.js`.

**Interfaces:**
- Consumes `createBoardPlayer` (Task 2), `src/boards.json`.
- `createPads(scene, pads, {boards, base, still, tr, lang, bike, world, projects})` returns `{list, at(x,z), step(dt, on, stopped, x, z) → boolean, night(level), hit(raycaster) → pad|null, relabel()}`.
- Each list entry keeps `board` (the mesh) and gains `player`, `live:boolean`.

- [ ] `floorTexture`: 「停車看介紹」 / "STOP TO PREVIEW".
- [ ] `step`: start loading a pad's image when `hypot(x-p.x, z-p.z) < 25` (once, `createImageBitmap(await (await fetch(url)).blob())`, errors swallowed). The pad `on` with `stopped` becomes live: swap the front material's `map` and `emissiveMap` to `player.texture`, `player.play()`, flash the fill to 1 and fade it out over 0.3 s. A live pad stays live while `on===p`; when it is not, fade back to the static face over 0.5 s, `player.stop()`. Return true while any player redraws or any fade runs.
- [ ] Remove `opened` and the fill-to-open logic.
- [ ] `hit(raycaster)`: intersect the board meshes, return the pad.
- [ ] `relabel()`: redraw floor textures and live hint after a language change.
- [ ] Commit: `Boards: pads play the board while the bike stands in the square`.

### Task 4: Ride wiring

**Files:** Modify `src/ride.js` (around lines 157, 330, 344–354, 396–398, 552–559).

- [ ] Pass the new options to `createPads`; `import boards from './boards.json'` (esbuild bundles JSON).
- [ ] Delete the auto-open (`if(pad&&pad.level>=1&&!pad.opened)…`).
- [ ] Keys: `Enter` behaves like `e` (`visit()`), except when a dialog or the guide has focus.
- [ ] Click/tap: on `pointerup` with < 6 px movement, raycast from the pointer; if `pads.hit()` returns a pad, `openPad(pad)`.
- [ ] Visit button label for pads: `tr('↗ Open '+title+' on GitHub (Enter)','↗ 在 GitHub 打開 '+title+'（Enter）')`.
- [ ] `onLang` → `pads.relabel()`.
- [ ] Camera framing: while a pad is live, the focus target becomes the midpoint of the bike and the board (`p.z-3.3`, height 1.5) and `zoom` eases toward a value where the board spans ≈70% of the narrow side; restore the previous zoom when the board stops.
- [ ] `npm run build`. Expected: no esbuild errors.
- [ ] Commit: `Boards: no auto-open; Enter, E, the button or a tap on the board opens GitHub`.

### Task 5: Validate and PR

- [ ] `npm start`; open `ride.html?debug`. For each of the 10 pads: `ride.moveTo(x, z+0.2, 0)`, wait 3 s, screenshot the board. Expected: animation visible, no console errors, no failed requests other than none.
- [ ] Review-focus checks 1–5 by script (`moveTo` in and out quickly; block the image URL with route interception; switch language mid-play).
- [ ] Reduced motion (emulate) and a 390×844 phone viewport: stills, readable hint.
- [ ] Regression per AGENTS.md: intro starts, ride, race, map, flight.
- [ ] Push branch, open PR against `ai/claude/index-redesign` with the acceptance packet.
