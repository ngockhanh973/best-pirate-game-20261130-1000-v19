# Brine Meridian — GULLDUSK

A pirate game for the make.fun bounty
**“Make the best pirate game”** (`best-pirate-game-20261130-1000`).

You helm the brig **Brine Meridian** across a charted dusk sea: trim the
heel, buy cacao cheap at Copperlaw Reach, dump cargo to level your guns,
and strike the Crimson Sloop for its prize — then tally the voyage.

## Play

Open `game/index.html` in a browser (or serve `game/` over HTTP).

- **W / S** — speed ±0.2 kn · **A / D** — heel ∓1° / ±1°
- **Enter** — sail on / buy the picked offer / tally the voyage
- **1 / 2 / 3** — pick an offer at port (or a next voyage at the tally)
- **C** — dump 6 crates of cacao (heel 20° → 9°)
- **Space** — fire (prize +1,400g, hull 100% → 31%)
- **R** — restart · **Click** — cards, SAIL ON, DUMP banner, rings, voyages

The voyage is canon: gold 1,240 → 1,060 → 2,460 → 2,860; heel 14° →
20° → 9°; wind NW 14 kt → W 18 kt; ballast 44t → 60t of 120t.

## Shots

`screenshots/` holds the four renders (1280×800): sail, port, battle,
tally. The cannon arc in shot 1 ends at the miss mark **X** — short of
the target rings on Saltpire — because the arc bends with the heel.

## Entry

`main.ts` (Node 22, standard library only) mirrors `game/` and
`screenshots/` into `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes
`dossier.json` with the vendored make.fun library in `vendor/`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Identity

**GULLDUSK** — salt-chart dusk. Amber-to-wine sky, deep teal sea,
parchment charts, gold routes, umber ink. Display type Trebuchet MS;
data in Georgia bold. One bold idea per shot: the ship, visibly heeled.
