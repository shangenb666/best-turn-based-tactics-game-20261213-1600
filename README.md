# best-turn-based-tactics-game-20261213-1600

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) [![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/shangenb666/best-turn-based-tactics-game-20261213-1600/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) [![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/shangenb666/best-turn-based-tactics-game-20261213-1600/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

## 🔥 EMBERLINE

A turn-based tactics campaign with one rule that changes the genre:
**every tile a unit crosses catches fire for 2 turns, and burns whoever
stands on it — friend or foe.** Movement stops being free positioning.
The line you walk is a weapon you draw across the map: kite a Brute
through your own trail, or watch your archer cook on the path your
knight took last turn. Enemies leave trails too, so the safest ground
on the board is the ground nobody has walked yet.

![Map 7, turn 4: move range, burning trails from both sides, turn-order bar](screenshots/1-play.jpg)
![Campaign atlas: 12 maps, 3 chapters, 6 cleared](screenshots/2-atlas.jpg)
![Damage forecast: Mira vs the Brute, counterattack and ember warning](screenshots/3-forecast.jpg)
![Victory audit: 7 turns vs par 8, 34 ember damage, rank S](screenshots/4-audit.jpg)

## Features

- **The ember trail** — every crossed tile burns for exactly 2 turns at
  4 damage per phase tick, for heroes and enemies alike. The hovered
  path preview shows precisely which tiles you are about to set alight
  before you commit; ember tiles carry a visible 2 → 1 countdown.
- **Finite, countable campaign** — 12 maps in 3 chapters (The Burnt
  Fields → The River of Cinders → The Ashen Crown), each with a named
  enemy roster and a par turn count. Clear map 12 and the campaign
  audit is final. No endless mode, no procedural filler.
- **6 named heroes, 6 abilities** — Mira the Warden (Ember Nova),
  Tomas the Lancer (Second Charge), Sera the Ash Archer (Cinder
  Volley), Bram the Pyre Knight (Bulwark), Ilya the Ash Mage (Cinder
  Burst), Noa the Scout (Smoke Step — the one trail that doesn't burn).
  Each has distinct move / range / HP / ATK / DEF.
- **8 enemy types** — Husk, Spearman, Crossbow, Brute, Wraith, Pyre
  Cultist, Iron Hound, and The Ashlord (52 HP, range 1–2) waiting on
  map 12. Enemy AI paths around your embers when it can and through
  them when it must, and its own movement sets the board alight.
- **Real tactics plumbing** — Dijkstra move ranges with per-tile terrain
  costs printed on the overlay, attack-range rings, a turn-order bar,
  and a damage forecast before every strike: damage, hit %, HP
  before → after, counterattack, lethal warnings, terrain and ember
  modifiers. Nothing is committed blind.
- **Terrain that matters** — forest (DEF +2, hit chance 70%), high
  ground (+2 ATK), river (cost 3, DEF −1), shrines (+4 HP per turn),
  roads, and impassable ruins, all textured and legible at a glance.
- **Win/lose audit** — every map ends with a report card: turns vs par,
  enemies felled, heroes standing, weapon damage vs **ember damage**,
  kills by fire alone, tiles burned, what share of the work your own
  trail did, stars (★/36 campaign-wide) and a rank.
- **One static file** — `game/index.html`, canvas rendering, zero
  network requests, no build step, keyboard + mouse.

## How to play

Click a hero, click a blue tile to move (the orange dots are the tiles
that will burn), then click a red-ringed enemy to see the forecast and
click again to strike. Clear every enemy on the map; if all six heroes
fall, the map is lost and can be retried.

| Input | Action |
|---|---|
| Mouse click | Select hero · move · forecast · strike |
| Arrow keys + `Enter` | Move the cursor · confirm tile |
| `Tab` | Cycle to the next hero who hasn't acted |
| `Q` | Use the selected hero's ability (once per map) |
| `W` | Wait (mind burning ground) |
| `E` | End turn — embers tick, then the enemy phase |
| `A` | Campaign atlas |
| `R` | Restart map |
| `Esc` | Cancel forecast |

## How to run

Play it (any static server works; the game is `game/index.html`):

```sh
node serve.ts            # serves game/ at http://localhost:8080
```

Hand it in (clears the output dir's contents, copies `game/` +
`screenshots/` into it and writes `dossier.json` via the vendored
make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshot scenes are staged by the game itself — `?shot=play|atlas|
forecast|audit` sets up one interlocking battle (map 7, turn 4, 4 of 9
felled, 18 ember damage) and its outcome (won on turn 7 vs par 8,
ember damage 34, rank S), so each frame in `screenshots/` is the real
renderer with numbers that agree across shots (see `shots.json`).

## Layout

- `game/index.html` — the whole game (inline CSS/JS, no external requests)
- `main.ts` — entry program: copies deliverables, writes `dossier.json`
- `serve.ts` — tiny local static server for `game/`
- `vendor/makefun-game.ts` — vendored make.fun dossier library (unchanged)
- `screenshots/` — 4 real renders: battle, atlas, forecast, audit
- `shots.json` — the `?shot=` query behind each screenshot

No dependencies, no build step, no network: open the page and mind
where your own fire falls — the trail you drew did the work, for
better or worse. MIT licensed — see `LICENSE`.
