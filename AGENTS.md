# Two Shores portfolio: agent notes

Static site: the 2D pages (`index.html`, `zh/`, `work/`, generated from `src/projects.json` and `src/site.json`) and `ride.html` (Three.js ride), plus a Go leaderboard API in `server/` (Vercel, Upstash Redis).

## Commands

- `npm ci`: install three, cannon-es and esbuild.
- `npm run build`: regenerate the 2D pages and bundle `src/ride.js`, `src/site.js` and `src/hero.js` into `assets/`. Commit the output.
- `npm start`: serve on http://127.0.0.1:4173. Open `ride.html?debug` to get `window.ride`.
- `cd server && go test ./...`: leaderboard API tests. `DEV_COUNTRY=TW PORT=3007 go run .` runs it in memory; open `ride.html?api=http://127.0.0.1:3007`.
- `blender -b --python src/blender/<script>.py`: rebuild a GLB (see README). Run from the repository root.

## Rules

- `src/world.json` is shared by the Blender scripts and the ride. After changing it, rebuild `assets/islands.glb` and keep `src/ground.js` in step with `mountain_h` in `src/blender/islands.py`.
- Shop names are fictional; no real brand names or logos.
- Never commit personal photos or an exact home address or house number.
- Validate UI changes in a browser: no console errors, intro starts, ride, race, map.
- Store only a lap time and a country code; no names or other personal data (the IP only as a 60 s rate-limit key).
- GitHub Pages deploys `main` (site) and Vercel deploys `main` (`server/` → api.byhenrytsai.com); work on `ai/<agent>/<task>` branches and open a PR.
