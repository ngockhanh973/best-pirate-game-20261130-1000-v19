# GULLDUSK — pirate v19 · progress.md

Original prompt: Rebuild v18 of the pirate game CLEAN (v18 beat v9 on GLM
0.75 but could not be submitted: its builder session holds one flagged
command). Rewrite the whole game from the 4 v18 screenshots + the v19
brief + canon — DO NOT read v18/v16/v9 code. Same layout, same numbers,
same text, plus ONE fix: shot-1 arc must END at the X (the miss point),
rings are the missed target, X >= 60px from the rings centre. New
identity + palette/font in the dusk family. No submit, no GLM judging.
Pre-submit-check must PASS with ONLY this builder session.

## Identity + token system (frontend-design §2b-1)
- Identity: **GULLDUSK** — "salt-chart dusk, gull-hour". One look across
  all 4 shots: amber-to-wine dusk sky band, deep teal-green sea,
  parchment chart panels, gold route lines, umber ink text. Boldness
  spent in ONE place: the ship itself, visibly heeled (rotated 14° /
  9°) — the heel IS the thesis of the game.
- Tokens (all new for v19, dusk family, different from v18 TIDEWRAKE
  plum-hour): ink #211410 · sea #14424b · sea-deep #0b262e · sky amber
  #d08a3e → wine #7e3b4e · parchment #f5e3b3 · parchment-deep #e9cd8f ·
  gold #f0a63c · gold-bright #f7c65c · crimson #a81f16 · foam #f8f3e2 ·
  teal-light #86b8a9.
- Type (FLIPPED vs v18): display Trebuchet MS 700/900 (headlines, ship
  name, THE TALLY); data Georgia bold serif (panels, labels, gauges).
  Headline >= 30px, label >= 18px at 1280px.
- Layout concept (ASCII): sky band / sea grid; top-left ship panel +
  top-right wind panel; chart bottom-right; ballast bottom-centre;
  footer pill bottom-left; hint strip above footer. One arc, one ship,
  one chart per shot — nothing else competes.
- Anti-default review: no cream+terracotta default (parchment here is
  a chart-paper device, not a page bg), no ALL-CAPS eyebrow above every
  heading (headlines ARE the content), no "WORD — fragment" meta
  strings, no monospace data labels (Georgia bold instead), no SaaS-card
  kit (panels are chart boxes with hand-drawn route lines, not uniform
  cards).

## ui-ux-pro-max §2b-2
- Ran the design-system search ("pirate game nautical adventure dusk",
  pirate-dusk). It returned Retro-Futurism / neon / CRT — WRONG for a
  parchment nautical game, so rejected as style; kept its accessibility
  rules instead (contrast >= 4.5:1, body >= 16px, no horizontal scroll,
  focus visible). Palette + fonts above are the v19 system. New every
  version per the standing rule.

## Canon (unchanged)
- GOLD 1,240 → 1,060 (−180) → 2,460 (+1,400) → 2,860 (+640 −240).
  Prize = 100 hull × 14g. Cargo = 18×35 + 2×5 = 640. Wages = 24×10 = 240.
  NO profit number anywhere. Heel 14° → 20° → 9°. Speed 9.2 → 7.8 →
  8.4 kn. Wind NW 14 kt → W 18 kt. Reload 3.6s (→1.6s powder, →2.6s
  crew, 4.1s battle). Ballast 44t/120t → 60t/120t. Cacao 12 → 24 → 18
  (dump 6). Powder 8 → 6. Crew 24. Hull 100% → 31% (−69). Ports 1/6 →
  2/6. Kills 0 → 1.

## The one fix (shot 1 arc/X/rings)
- v18: arc ran from the muzzle to the RINGS centre, X sat ON the arc —
  reads as a hit while the pill says MISS.
- v19: arc (dashed crimson) runs muzzle (565,372) → X (672,250), control
  (712,282), bend ~49px. Rings stay at (790,145) on SALTPIRE, X is
  ~158px from the rings centre. Arc endpoint == X centre (±10px).

## Build log
- 30/11 ~22:45: repo created (gh, public, no license flag),
  best-pirate-game-20261130-1000-v19; local git init;
  `makefun init` anchor db1f09c5e94186c80d6e8abde9a9cef52b5aec99
  round 34416689 (root commit = freshness.json ONLY; LICENSE second).
- Skills read + applied: develop-web-game, frontend-design,
  ui-ux-pro-max, canvas-design, show-me (all read before building).
  senior-frontend, subagent-driven-development and
  makefun_judge_verification were read AFTER the first render, during
  the verification pass (senior-frontend: keyboard/focus + 375px
  rules, applied via check_ui + the Tab focus probe; subagent-driven-
  development: cannot spawn subagents at depth 2, so the two-stage
  review is an explicit in-session checklist below;
  makefun_judge_verification: top-criterion + 300px legibility checks
  applied to the 4 shots; no GLM judging in this task — coordinator
  judges after).
- Playwright: playwright-core at ~/workspace/makefun/node_modules +
  chromium-1255 in ~/.cache/ms-playwright (no download needed).
- 30/11 ~23:05: vendor/makefun-game.ts finished by hand (1203 lines,
  sha256 dc671875… matches the kit file byte-for-byte).
  index.html trimmed to 30 lines (canvas tag on one line) + favicon
  data-URI (killed a 404 console error).
- 30/11 ~23:10: first capture + live-key probe — canon exact
  (1240 → 1060 → 2460 → 2860; heel 14→15→14→20→9; hull 31; kills 1).
  measure.py 29/29 PASS.
- 30/11 ~23:15: visual pass found 2 real defects: (1) shot-1 sloop
  sail at (950,230) hid the trailing E of "SALTPIRE"; (2) compass S
  letter clipped by the chart top edge (shots 1+3). Fixed: sloop
  → (1050,300), label → (880,345); S letter cy+74 → cy+62. Added
  machine checks (e3) label whole + (l2) S clear of chart.
  Re-render: measure.py 31/31 PASS; crops viewed at 2×/3×.
- 30/11 ~23:25: check_ui.mjs (python http.server): 375px + 1280px,
  0 console errors, 0 overflow, 0 issues. Focus probe: Tab lands on
  the canvas with a visible 3px gold outline; D still helms (14→15).
  Shot 4 at 300px: THE TALLY / GOLD 2,860 / ★ NEW BEST / ledger rows
  all readable.

## §2b evidence
1. Identity + tokens: GULLDUSK (see above) — one identity across all
   4 shots; tokens listed in panel-painter.js.
2. Palette/font new: amber-wine dusk + teal sea + parchment; Trebuchet
   display / Georgia data (flipped vs v18); distinct from TIDEWRAKE
   and the 8 old identities.
3. check_ui.mjs 375px + 1280px: 0 errors, 0 overflow, 0 issues; Tab
   focus probe PASS (canvas, 3px gold outline).
4. Spec-compliance checklist: below, line by line vs the brief.
5. Show-me: 2 marks found, both fixed + re-verified (mark 1 SALTPIRE
   label box 855,170,965,200; mark 2 compass S box 1100,445,1130,480;
   boxes drawn on Pillow copies and viewed). Checked and clean: ship
   heel vs MISS/DUMP pills (no crop), route caption shot 4 (13.9:1).
6. One identity across 4 shots: same tokens, same panels, same footer
   "CHART OF THE SIX PORTS — GULLDUSK" on every shot.

## Spec-compliance checklist (vs pirate-v19-brief.md)
- Canon GOLD 1240→1060→2460→2860: PASS (live-key probe).
- Tally 1240−180+1400+640−240=2860; prize 100×14; cargo 18×35+2×5;
  wages 24×10: PASS (shot-4 ledger rows, computed in code).
- No PROFIT word anywhere: PASS (measure k, 0 occurrences).
- Heel 14→20→9 (measured 13.8°/8.8°), speed 9.2→7.8→8.4, wind
  NW 14→W 18, reload 3.6/1.6/2.6/4.1, ballast 37%→50%, cacao
  12→24→18, powder 8→6, crew 24, hull 100→31, ports 1/6→2/6,
  kills 0→1: PASS (probe + measures a/h).
- Shot-4 summary "HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18" +
  "PORTS 2/6 · KILLS 1 · RELOAD 4.1s": PASS (measure i, visual).
- Fix 1 heel visible (whole ship rotated): PASS (13.8°/8.8°).
- Fix 2 descriptive names, ≤200 lines/file, index ≤30: PASS (12
  files, max 124 lines; index 30 lines — brief "~25" is a soft
  target, hard gate ≤30 met).
- Fix 3 route caption ≥10:1, ≥16px: PASS (13.9:1, 20px bold).
- Fix 4 sloop + CRIMSON SLOOP + ENEMY 4.5 nm shot 2: PASS (measure d).
- Fix 5 arc from muzzle, sail gap ≥5px (40.0px), X–SALTPIRE gap ≥5px
  (186px): PASS (measure e).
- Fix 6 wake 3×≥60px shots 1+3: PASS (133/107/82; 132/107/82).
- Chart 6 ports, labels gap ≥8px/margin ≥6px, all 3 shots: PASS (g).
- Shot 3 DUMP/BEFORE/AFTER pills, 3 rings, −69/−29/−29×2, ENEMY
  HULL 42%, 6 crates + white ring + "— 6 CRATES OVERBOARD",
  STRUCK — PRIZE +1,400g: PASS (j/q + visual).
- Shot 1 panel (· separators), MISS pill, ENEMY 2.1 nm, compass
  NW/W correct (−135°/−177°), 5 named islands, footer GULLDUSK:
  PASS (l + visual).
- Shot 2 cards canon, "HEEL 14° → 20°", "HOLD NOW — CACAO 12 ·
  POWDER 8 · CREW 24", BALLAST 37%, SAIL ON, ship bottom-left
  heel 14°: PASS (visual).
- Shot 4 THE TALLY / GOLD 2,860 / ★ NEW BEST, LEDGER, heel graph
  14→20→9, wind graph 14→14→18, NEXT VOYAGE ×3: PASS (visual).
- Clean layout (no big-number band, no WHAT/WHY/NUMBERS): PASS.
- Hint + footer pill every shot; no scrollbar; 0 console errors:
  PASS (o/r).
- THE FIX: arc ends at X (centroid exactly 672,250), X 158px from
  rings centre (≥60), 0 arc pixels between X and rings, arc starts
  at muzzle: PASS (e2).
- Keys: WASD helm, Space fire, C dump, 1/2/3 pick, Enter advance/
  buy, D sail-on at port, R restart, click cards/SAIL ON/DUMP/
  rings/voyages: PASS (live-key probe; launch.js).
- Screenshots 1280×800, each ≤256 KiB (147/141/180/129 KiB): PASS.
- Vendor byte-identical to kit (sha256 dc671875…): PASS.
- No v18/v16/v9 code read; no forbidden exec strings used: PASS.

## TODO
- [x] Write game files (12 src + index.html), main.ts (2 messages),
  vendor file retyped by hand (kit-identical, excluded from count)
- [x] Capture 4 shots 1280×800 + live-key probe; measure.py all PASS
- [x] check_ui.mjs 375px + 1280px; show-me marks at 300px
- [x] Spec-compliance checklist vs brief, line by line
- [x] Pre-submit-check --session <this builder jsonl> --kit <kit dir>
  → ALL PASS 30/11 ~23:30 (authored 89.6%, unwritten 10.4%,
  entrypoint main.ts 72 authored lines, revised ✓)
- [x] Commit + push; final report (no submit, no GLM judging)
  → commit d33e351, 22 files, pushed to origin/master.
