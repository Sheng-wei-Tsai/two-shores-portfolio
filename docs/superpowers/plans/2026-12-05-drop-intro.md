# Drop-in intro and Taiwan-H identity: implementation plan

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** Henry and the scooter drop into a dark void at once; Start sweeps a ring outward that reveals the world; a Taiwan-H logo replaces 巷口.

**Architecture:** The void lives in the main scene and uses the main orthographic camera, so the reveal hands over seamlessly. `src/intro3d.js` owns the void (floor grid and ring shader, light curtain, drop, orbit, reveal) and its own render loop until the reveal ends; `ride.js` skips its update loop while `intro3d.active`. The world is hidden until Start, then every non-bike material gets a cylinder clip (`discard` beyond `uReveal`, orange glow at the edge).

**Tech stack:** Three.js, esbuild, Blender 4 (Python), plain HTML/CSS.

**Spec:** `docs/superpowers/specs/2026-12-05-drop-intro-design.md`

## Global constraints

- No copy of bruno-simon.com's purple grid, neon ring, fonts or layout; warm orange `#ffb36b` on near-black `#0e1114`.
- Tagline exactly "Developer · Designer". No 巷口 anywhere on either page.
- Drop plays every visit; `prefers-reduced-motion` skips the fall and the sweep (the world cuts in).
- Shop names fictional; no personal photos or house numbers.

## Review focus

1. Slow network: the bike must drop while the world is still loading; Start stays disabled until the world is built.
2. Resizing the window during the void keeps the bike framed.
3. After the reveal, ride, race, map, flight and the ghost outline behave as before (no clip left on any material).
4. Bike parts that share a material with the world (levers use the street's Satin nickel) never disappear.
5. 3D unavailable: the overlay still shows the 2D index link.

---

### Task 1: `assets/bike.glb`

**Files:** Create `src/blender/bike.py`, `assets/bike.glb`.

- [ ] Script imports `assets/two-shores.glb`, keeps the `Wolf125` hierarchy minus its `Rider*` child, deletes everything else, exports `assets/bike.glb` (glTF binary, same exporter options as `kit.py`).
- [ ] Run `blender -b --python src/blender/bike.py`; expect a file under 1 MB whose root holds `Wolf125`.
- [ ] Commit.

### Task 2: void, drop and reveal

**Files:** Create `src/intro3d.js`. Modify `src/ride.js` (loading order, bike source, update gate, clip patch, Start), `src/guide.js` (`createIntro` without the ring).

**Interfaces (Produces):**
- `export const viewSpan=(w,h)=>number`: the ortho span now in `frame()`; `frame()` uses it.
- `export function createIntro3d({renderer,scene,camera,sun,bike,at:[x,y,z]})` returns `{active, progress(f), hold(objects), reveal({focus,bearing,elev}):Promise<void>}`.
- `export function clipWorld(scene,keep)`: adds the reveal clip to every material in `scene` not under `keep`; materials shared with `keep` are cloned for `keep` first. Shares `reveal.uReveal` / `reveal.uRevealAt` uniforms from `intro3d.js`.

- [ ] `ride.js`: load `bike` + `rider-henry` first, place the bike at `world.start`, start `createIntro3d`; then load the three world files (progress → `intro3d.progress`). Remove `Wolf125` from the street model. Move `createGround` above the loads.
- [ ] `update()` returns early (re-queuing itself) while `intro3d.active`.
- [ ] Before `renderer.compile`: `clipWorld(scene,bike)`; after it, `intro3d.hold(world objects)`.
- [ ] Start: overlay fades, `await intro3d.reveal({focus,bearing,elev})` with the pose `reset()` gives, then `startNow()`.
- [ ] Verify in the browser with network throttling: drop before load; Start disabled until load; reveal ~1.2 s; ride, race and map work; no console errors.
- [ ] Commit.

### Task 3: Taiwan-H logo and copy

**Files:** Create `assets/logo.svg`. Modify `ride.html` (intro overlay, header, guide line, favicon), `src/index.template.html` (header mark, favicon), regenerate `index.html`.

- [ ] Logo: Taiwan outline from `world.json` `land` simplified to an SVG path, an H knocked out as negative space; orange on transparent; readable at 16 px.
- [ ] Intro overlay: logo, "Henry Tsai", "Developer · Designer", Start button; transparent background so the void shows.
- [ ] Guide line rewritten without 巷口, keeping the 德行東路 → Brisbane story.
- [ ] `npm run build`; check both pages; commit.

### Task 4: validate and ship

- [ ] Desktop and mobile screenshots; favicon check; README intro paragraph updated; PR; merge after checks pass.
