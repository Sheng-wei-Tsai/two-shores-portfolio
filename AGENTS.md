# Two Shores portfolio: agent notes

Static site: `index.html` (2D project index) and `ride.html` (Three.js ride). No server code.

## Commands

- `npm ci`: install three, cannon-es and esbuild.
- `npm run build`: regenerate `index.html` and bundle `src/ride.js` into `assets/ride.js`. Commit both.
- `npm start`: serve on http://127.0.0.1:4173. Open `ride.html?debug` to get `window.ride`.
- `blender -b --python src/blender/<script>.py`: rebuild a GLB (see README). Run from the repository root.

## Rules

- `src/world.json` is shared by the Blender scripts and the ride. After changing it, rebuild `assets/islands.glb` and keep `src/ground.js` in step with `mountain_h` in `src/blender/islands.py`.
- Shop names are fictional; no real brand names or logos.
- Never commit personal photos or an exact home address or house number.
- Validate UI changes in a browser: no console errors, intro starts, ride, race, map.
- GitHub Pages deploys `main`; work on `ai/<agent>/<task>` branches and open a PR.
