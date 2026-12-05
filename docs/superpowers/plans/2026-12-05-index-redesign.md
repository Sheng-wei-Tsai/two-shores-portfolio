# 2D site redesign: implementation plan

> For agentic workers: use superpowers:executing-plans. Steps use checkboxes.

**Goal:** A dark, minimal, bilingual 2D site with a 3D drop hero, eight featured projects with screenshots and a case-study page each.

**Architecture:** `src/build-index.py` renders every page from `src/projects.json` and `src/site.json` (copy in both languages) into static HTML. Two small bundles: `assets/site.js` (scroll reveal, card glow) and `assets/hero.js` (three.js drop hero), both optional. The void floor and drop physics move from `src/intro3d.js` into `src/void.js` so the ride and the hero share them.

**Tech stack:** Python 3 (stdlib only), esbuild, three.js, headless Chrome for screenshots.

**Spec:** `docs/superpowers/specs/2026-12-05-index-redesign-design.md`

## Global constraints

- Every page reads fully with JavaScript off; scripts only add motion and the 3D.
- Case-study text only states what the repo's README, docs or code say.
- No web fonts; colours `#0e1114`, `#f3e9d6`, `#9aa0a6`, `#ec7a3c`, `#ffb36b`.
- Keep `id="work"` on the home page (the ride links to `index.html#work`); keep each project's `stop` and `x` (the ride uses them).
- No real brand names or logos; no personal photos or house numbers.

## Review focus

1. JavaScript or WebGL off: hero still image and all text show; no layout jump when the canvas replaces the image.
2. A slow phone: projects are readable before `hero.js` arrives; the hero pauses off screen.
3. Chinese pages: every link points at the Chinese twin, `lang="zh-Hant"` set, nothing left in English except names and stack.
4. Case links: live, source and evidence URLs open the right repo or site (private Gradland source → showcase repo).
5. The ride still works after the `void.js` extraction (intro drop, reveal, race, map).

---

### Task 1: content
- [ ] Read the eight READMEs; add `featured`, `image`, `links` and `case.{en,zh}` (`title`, `kicker`, `outcome`, `problem`, `built[]`, `decisions[]`) to `src/projects.json`; add `bank-rate-radar`.
- [ ] `src/site.json`: header, hero, about, skills, contact copy in `en` and `zh`.

### Task 2: screenshots
- [ ] Headless Chrome at 1440×900 for the six live sites → `assets/work/<id>.jpg` (≤ 180 KB each).

### Task 3: generator, styles, motion
- [ ] `build-index.py` writes `index.html`, `zh/index.html`, `work/<id>.html`, `zh/work/<id>.html`.
- [ ] New `assets/site.css`; `src/site.js` → `assets/site.js`.
- [ ] `npm run build` regenerates everything.

### Task 4: hero
- [ ] `src/void.js` exports `createVoidFloor()` and `createDrop()`; `src/intro3d.js` uses them.
- [ ] `src/hero.js` → `assets/hero.js`: canvas over the still image `assets/hero.jpg`; drop, slow orbit, drag to spin; pause off screen.

### Task 5: ride square
- [ ] `src/world.json`: ozexplore square on the Taiwan row; respace the row.

### Task 6: validate and PR
- [ ] Desktop/mobile, EN/中文, JS off; Lighthouse; ride regression; README; PR.
