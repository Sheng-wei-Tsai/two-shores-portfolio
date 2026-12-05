# Two Shores · Henry Tsai

An interactive software engineering portfolio connecting a Taiwan night market and Brisbane riverfront. Explore the street on a Wild Wolf motorcycle or open the English project index for live products, case studies and engineering evidence.

![Two Shores street](assets/two-shores.jpg)

## Selected work

| Project | What to explore | Try it |
| --- | --- | --- |
| Gradland | How AI résumé feedback is evaluated for Australian graduates | [Live product](https://gradland.au/) · [Engineering case study](https://github.com/Sheng-wei-Tsai/gradland-showcase) |
| UNIT 2 Hostel | A booking workflow that models beds, nights and owner approval | [Live product](https://annhostelinayutthaya.vercel.app/en) · [Source](https://github.com/Sheng-wei-Tsai/ann-hostel-ayutthaya) |
| Haofada Motor Studio | Customer enquiries and a motorcycle parts inventory workflow | [Live product](https://motor-studio-ecommerce.vercel.app/) · [Source](https://github.com/Sheng-wei-Tsai/rebuild_motor_studio_ecommerce) |
| NeoQuest | A Neovim learning game that validates real edits | [Plugin and installation](https://github.com/Sheng-wei-Tsai/neoquest.nvim) |

Based in Brisbane, Australia. [Contact Henry](mailto:henrytsaiqut@gmail.com).

## Preview

Run `npm start` with Python 3 installed and open http://127.0.0.1:4173. The committed site runs without a build. The 2D index works without JavaScript.

## Edit

Update `src/projects.json` to change project information. Featured projects use a street coordinate and stop name. The ride and 2D index share this catalogue. Run `npm ci` and `npm run build` after editing the sources. Commit the generated index and ride bundle alongside their sources.

Use the arrow keys or WASD to ride, Shift to boost, E to visit, or the destination menu to jump. Touch controls are available on mobile. Stools, tyres, cones and wheelie bins are physical (cannon-es) and can be knocked over; R resets the street. The engine sound is synthesised in the browser and can be muted. The street uses a self-hosted GLB and Three.js. Henry's rider is built by `src/blender/rider.py` (run `blender -b --python src/blender/rider.py` from the repository root) and exported to `assets/rider-henry.glb`. Add `?debug` to the ride URL to expose `window.ride` for scripted checks. Three.js licensing is in `assets/THREE-LICENSE.txt`.
