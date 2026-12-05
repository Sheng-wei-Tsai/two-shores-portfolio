# Drop-in intro and Taiwan-H identity

## Why

The opening screen reads like a local street sign (巷口 stamp, 從台灣巷口騎到布里斯本). Henry is a software developer and designer; the first two seconds should say that and feel like a crafted 3D piece, in the spirit of bruno-simon.com's opening (a vehicle in an empty space, click, the world appears) without copying its look.

## Goals

- Henry and the scooter fall from the sky into an empty dark void within about a second of opening the page.
- The world appears only after the visitor clicks Start.
- A new logo, a Taiwan silhouette with an H cut out, replaces 巷口 everywhere, and the role line reads "Developer · Designer".

## Non-goals and anti-goals

- No copy of bruno-simon.com's purple grid, neon ring, fonts or layout. Our palette stays warm orange on near-black.
- No skip-intro memory: the drop plays every visit.
- Failure even if it works: the void sits empty for seconds on a phone, the logo is unreadable at favicon size, or the reveal drops frames on mobile.

## Decided with Henry

| Question | Decision |
| --- | --- |
| Logo | Taiwan silhouette with an H as negative space |
| Tagline | "Developer · Designer" |
| Drop timing | Bike and rider in their own small file; they drop at once while the world keeps loading |
| Void | Near-black, a faint floor grid fading into the distance, the orange loading ring on the floor |
| Reveal | The ring sweeps outward and the island appears inside it, bike outward, about 1.2 s; then the camera eases to the ride view |
| Repeat visits | Always play the drop |
| Logo placement in the intro | Flat HTML/SVG overlay, fades out on Start |
| Scope | Both stamps, the guide's opening line (keep the 德行東路 → Brisbane story, drop 巷口), favicon on both pages, 2D index header |

## Approaches considered (reveal, Claude's call)

1. **Radius clip in the shaders (chosen).** The ride already patches every world material (`patch()` for wind and water). Add a `uReveal` radius uniform: fragments farther than it from the start point are discarded, with a thin orange glow at the edge. One uniform, no extra draw calls, the ring and the clip edge stay in step.
2. Scale the world up from the bike. Cheap but distorts buildings and terrain mid-animation.
3. Three.js clipping planes. Planes cut straight lines, not a circle; would need many planes.

## Build outline

- `src/blender/bike.py`: import `assets/two-shores.glb`, keep `Wolf125` without the placeholder rider, export `assets/bike.glb` (target under 1 MB). `two-shores.glb` stays as it is; its copy of the bike is removed at runtime.
- `src/intro3d.js` (new): the void scene (grid, ring, dust puff), the drop (fall, suspension squash, settle), slow orbit while waiting, and the reveal driver.
- `src/ride.js`: load `bike.glb` and `rider-henry.glb` first and start the void render loop; load the world files after; `intro.ready()` when the world is built; Start runs the reveal, then hands over to the normal camera.
- `src/guide.js` and `ride.html`: the overlay becomes logo + "Henry Tsai" + "Developer · Designer" + Start button, laid over a transparent background so the 3D void shows through. The progress still fills the ring, now on the floor in 3D.
- `assets/logo.svg`: the Taiwan-H mark, also the favicon for `ride.html` and `index.html` (via `src/index.template.html`), and the header mark on both pages.

## Left to the builder

Exact fall height and timing, dust look, grid density, the edge-glow width, logo curve details, and how the overlay is laid out on narrow phones.

## Validation

- No console errors; the drop starts before the world has loaded (throttle the network in the browser to check).
- Start is disabled until the world loads; the reveal runs smoothly; the ride, race and map still work after it.
- Desktop and mobile screenshots; the favicon is legible at 16 px.
