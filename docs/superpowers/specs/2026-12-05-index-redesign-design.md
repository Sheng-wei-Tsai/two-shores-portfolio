# 2D site redesign

## Why

The 2D index (`index.html`) feels plain next to the new ride. Henry wants it impressive but minimal and clean, and it should show his best work from the last two years to hiring teams in Australia.

## Goals

- A dark, minimal page that matches the ride's new identity (Taiwan-H mark, warm orange on near-black), with a live 3D hero where Henry and the bike drop into a ring.
- Eight featured projects, each with a real screenshot and its own case-study page.
- English and 繁體中文 versions with a toggle.
- Still fully readable without JavaScript or WebGL.

## Non-goals and anti-goals

- No framework migration; GitHub Pages keeps serving static files.
- No invented facts in case studies: only what each repo's README, docs and code say.
- No real brand names or logos (the old "Wild Wolf motorcycle" copy goes).
- Failure even if it works: text or projects wait for the 3D to load, the page feels busy, or the mobile hero is janky.

## Decided with Henry

| Question | Decision |
| --- | --- |
| Feel | Dark, live 3D hero, big type, clean grid, subtle motion |
| Hero | The bike and Henry drop into the ring like the ride intro, then orbit slowly; drag to spin. A still render shows first and stays without JS/WebGL |
| Featured | Gradland, UNIT 2 Hostel, Haofada Motor Studio, Bank Rate Radar, LearnForge, ozexplore, Devfolio Advisor, NeoQuest.nvim (this order). The ride's project squares match: ozexplore gets a square |
| Card visuals | Real screenshots of each live site in a dark frame; NeoQuest and ozexplore get a styled terminal or map snippet |
| Depth | A case-study page per featured project |
| Case content | Drafted from each repo's README/docs/code; Henry reviews in the PR |
| Other sections | About (Taipei → Brisbane) with a skills strip; contact |
| Language | Full English and 繁體中文 versions with a toggle |

## Approach (Claude's call; one sensible way)

Keep the existing Python generator (`src/build-index.py`) and extend it to write every page from data. Alternatives dropped: Astro or Next.js would add a build toolchain and a framework for eight static pages; a client-side language switch would break the no-JavaScript rule and hide the Chinese pages from search.

## Design

- **Pages:** `index.html`, `zh/index.html`, `work/<id>.html`, `zh/work/<id>.html`. Each page links its other-language twin (header toggle EN · 中文, plus `hreflang` alternates).
- **Data:** `src/projects.json` gains `featured` order, `image`, and per-language case-study fields (problem, what was built, key decisions, evidence links); the rest stay in a folded "More" list.
- **Home layout:** header (mark, name, Work · About · Ride · Contact, EN/中文) → hero (headline, "Developer · Designer", one line of intro, Ride the 3D world → / See work ↓; 3D canvas beside on desktop, above on mobile) → numbered project grid (screenshot, title, one-line outcome, stack chips) → about + skills strip → contact → footer.
- **Case page:** title, live/source/evidence links, hero screenshot, problem → what I built → decisions → stack, next/previous project.
- **Hero 3D:** a separate bundle `assets/hero.js` (three.js, `bike.glb`, `rider-henry.glb`), loaded after first paint; it reuses the void floor and drop from `src/intro3d.js` (shared pieces extracted, not copied). Pauses when off screen; reduced motion shows the bike already standing.
- **Motion:** CSS only plus one small script: fade-up on scroll, a soft orange glow following the cursor on cards, hover lift. Nothing moves with `prefers-reduced-motion`.
- **Type and colour:** system sans (no web-font download) with a monospace accent for labels; near-black `#0e1114`, text `#f3e9d6`, muted `#9aa0a6`, accent `#ec7a3c`/`#ffb36b`.
- **Screenshots:** captured from the live sites at 1440×900 in the browser, saved as compressed images under `assets/work/`.

## Left to the builder

Exact spacing, card hover details, terminal/map snippet styling for NeoQuest and ozexplore, the Chinese wording (natural, not literal), image compression settings, and where ozexplore's square sits on the Taiwan street.

## Validation

- No console errors; pages render and read fully with JavaScript disabled.
- Hero: still image first, 3D fades in, drop plays, drag spins; off-screen pauses.
- Every link works (live, source, evidence, language twins, ride).
- Desktop and mobile screenshots of home and one case page in both languages; Lighthouse performance and accessibility checked on the home page.
